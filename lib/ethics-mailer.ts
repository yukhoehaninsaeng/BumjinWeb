import nodemailer from "nodemailer";
import type { EthicsReport } from "@/lib/ethics-store";
import { readEthicsMailConfig } from "@/lib/ethics-mail-config";

export const ETHICS_NOTIFY_EMAIL =
  process.env.ETHICS_NOTIFY_EMAIL || "legal@bumjin.net";
export const CONTACT_NOTIFY_EMAIL =
  process.env.CONTACT_NOTIFY_EMAIL || "odm_sales@bumjin.net";

export interface EmailDeliveryResult {
  status: "sent" | "pending_config" | "failed";
  provider: "resend" | "smtp" | "none";
  to: string;
  error?: string;
}

export function getEmailConfigStatus() {
  const cfg = readEthicsMailConfig();
  const readyResend =
    cfg.enabled && cfg.provider === "resend" && Boolean(cfg.resendApiKey);
  const readySmtp =
    cfg.enabled &&
    cfg.provider === "smtp" &&
    Boolean(cfg.smtpHost && cfg.smtpUser && cfg.smtpPass);
  return {
    configured: readyResend || readySmtp,
    provider: readyResend ? "resend" : readySmtp ? "smtp" : "none",
    notifyEmail: cfg.notifyEmail || ETHICS_NOTIFY_EMAIL,
  };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function dispatchEmail(payload: {
  subject: string;
  text: string;
  html: string;
  toOverride?: string;
  fromOverride?: string;
  replyTo?: string;
  enabledOverride?: boolean;
}): Promise<EmailDeliveryResult> {
  const cfg = readEthicsMailConfig();
  const to = (payload.toOverride || cfg.notifyEmail || ETHICS_NOTIFY_EMAIL).trim();
  const recipients = to
    .split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const isEnabled =
    payload.enabledOverride !== undefined ? payload.enabledOverride : cfg.enabled;

  if (!isEnabled || cfg.provider === "disabled") {
    return {
      status: "pending_config",
      provider: "none",
      to,
      error: "자동 메일 발송이 비활성화되어 있습니다.",
    };
  }

  if (cfg.provider === "resend" && cfg.resendApiKey) {
    try {
      const from =
        payload.fromOverride ||
        cfg.fromEmail ||
        "Bumjin Notification <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cfg.resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: recipients.length ? recipients : [to],
          ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
          subject: payload.subject,
          text: payload.text,
          html: payload.html,
        }),
      });
      if (!res.ok) {
        const errText = await res.text();
        return {
          status: "failed",
          provider: "resend",
          to,
          error: `Resend HTTP ${res.status}: ${errText.slice(0, 180)}`,
        };
      }
      return { status: "sent", provider: "resend", to };
    } catch (err) {
      return {
        status: "failed",
        provider: "resend",
        to,
        error: err instanceof Error ? err.message : "Resend delivery failed",
      };
    }
  }

  if (cfg.provider === "smtp" && cfg.smtpHost && cfg.smtpUser && cfg.smtpPass) {
    try {
      const port = Number(cfg.smtpPort || 587);
      const secure = cfg.smtpSecure || port === 465;
      const transporter = nodemailer.createTransport({
        host: cfg.smtpHost,
        port,
        secure,
        auth: {
          user: cfg.smtpUser,
          pass: cfg.smtpPass,
        },
      });
      const from =
        payload.fromOverride ||
        cfg.fromEmail ||
        `범진전자 알림 <${cfg.smtpUser}>`;
      await transporter.sendMail({
        from,
        to: recipients.length ? recipients.join(", ") : to,
        ...(payload.replyTo ? { replyTo: payload.replyTo } : {}),
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
      });
      return { status: "sent", provider: "smtp", to };
    } catch (err) {
      return {
        status: "failed",
        provider: "smtp",
        to,
        error: err instanceof Error ? err.message : "SMTP delivery failed",
      };
    }
  }

  console.info(
    `[Mail Dispatcher] Mail settings incomplete. Target=${to}, Subject=${payload.subject}`
  );
  return {
    status: "pending_config",
    provider: "none",
    to,
    error: "웹 관리자(/webadmin777)의 '자동 메일 설정'에서 SMTP 또는 Resend API를 설정해 주세요.",
  };
}

function getSiteBaseUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "");
  const raw = (configured || "https://bumjin-web.vercel.app").trim();
  return raw.replace(/\/+$/, "");
}

function formatKstDateTime(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    const formatted = d.toLocaleString("ko-KR", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    return `${formatted} (KST)`;
  } catch {
    return iso;
  }
}

export async function sendEthicsNotificationEmail(
  report: EthicsReport
): Promise<EmailDeliveryResult> {
  const baseUrl = getSiteBaseUrl();
  const adminUrl = `${baseUrl}/ethics-admin`;
  const ethicsUrl = `${baseUrl}/ethics`;
  const submittedKst = formatKstDateTime(report.submittedAt);

  const modeLabel =
    report.mode === "anon" ? "익명 제보 (신원 비공개)" : "실명 제보";
  const subject = `[범진 윤리경영 사이버신문고] 신규 제보 접수 (${report.caseId})`;

  const reporterBlockText =
    report.mode === "named"
      ? `제보자: ${report.reporterName || "-"} / 연락처: ${report.reporterPhone || "-"} / 이메일: ${report.reporterEmail || "-"}`
      : "제보자: 익명 제보 (인적사항 비공개)";

  const text = [
    "범진그룹 사이버 신문고에 신규 윤리경영 제보가 접수되었습니다.",
    "",
    `• 접수번호: ${report.caseId}`,
    `• 접수일시: ${submittedKst}`,
    `• 제보방식: ${modeLabel}`,
    `• 제보유형: ${report.type}`,
    `• 대상사업장: ${report.site}`,
    `• ${reporterBlockText}`,
    `• 첨부파일: ${report.files.length}건`,
    "",
    `[제목] ${report.subject}`,
    "",
    "[상세 내용]",
    report.detail,
    "",
    `▶ 윤리경영 전용 관리 페이지 바로가기: ${adminUrl}`,
    `▶ 범진전자 홈페이지: ${baseUrl}`,
  ].join("\n");

  const html = `
    <div style="font-family: 'Malgun Gothic', -apple-system, sans-serif; max-width: 640px; margin: 0 auto; color: #111; border: 1px solid #e5e5e5; background: #ffffff;">
      <div style="height: 4px; background: #E51923;"></div>
      <div style="padding: 28px 32px;">
        <p style="font-size: 11px; letter-spacing: 0.14em; color: #E51923; font-weight: 700; margin: 0 0 6px;">BUMJIN ETHICS HOTLINE</p>
        <h2 style="margin: 0 0 18px; font-size: 20px;">신규 윤리경영 제보 접수 안내</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 20px;">
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666; width: 120px;">접수번호</td><td style="padding: 8px 0; border-top: 1px solid #eee; font-weight: 700;">${escapeHtml(report.caseId)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">접수일시</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(submittedKst)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">제보방식</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(modeLabel)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">제보유형</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(report.type)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">대상사업장</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(report.site)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">제보자 정보</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(reporterBlockText)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">첨부 증빙</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${report.files.length}건 (윤리경영 전용 페이지에서 확인)</td></tr>
        </table>
        <div style="background: #f8f9fb; border: 1px solid #e5e5e5; padding: 16px 20px; margin-bottom: 22px;">
          <p style="font-size: 13px; font-weight: 700; margin: 0 0 8px;">${escapeHtml(report.subject)}</p>
          <p style="font-size: 13px; line-height: 1.7; margin: 0; white-space: pre-wrap;">${escapeHtml(report.detail)}</p>
        </div>

        <table role="presentation" cellspacing="0" cellpadding="0" style="margin: 0 0 18px;">
          <tr>
            <td style="background: #E51923; border-radius: 3px;">
              <a href="${escapeHtml(adminUrl)}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 12px 22px; font-size: 13px; font-weight: 700; color: #ffffff; text-decoration: none;">
                윤리경영 전용 관리 페이지 바로가기 &rarr;
              </a>
            </td>
            <td style="width: 10px;"></td>
            <td style="background: #f3f4f6; border: 1px solid #d1d5db; border-radius: 3px;">
              <a href="${escapeHtml(baseUrl)}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 11px 18px; font-size: 13px; font-weight: 600; color: #111827; text-decoration: none;">
                웹사이트 바로가기
              </a>
            </td>
          </tr>
        </table>

        <p style="font-size: 12px; color: #666; line-height: 1.6; margin: 0;">
          위 버튼을 눌러 윤리경영 전용 관리 페이지(<code>/ethics-admin</code>)에서 처리 상태를 변경하고 제보자 조회 답변을 등록할 수 있습니다.<br/>
          윤리경영 포털: <a href="${escapeHtml(ethicsUrl)}" style="color: #E51923; text-decoration: underline;">${escapeHtml(ethicsUrl)}</a>
        </p>
      </div>
    </div>
  `;

  return dispatchEmail({ subject, text, html });
}

export async function sendTestEthicsEmail(): Promise<EmailDeliveryResult> {
  const baseUrl = getSiteBaseUrl();
  const adminUrl = `${baseUrl}/ethics-admin`;
  const now = formatKstDateTime(new Date().toISOString());

  return dispatchEmail({
    subject: "[범진 윤리경영] 자동 메일 알림 연동 테스트",
    text: [
      "범진그룹 윤리경영 사이버 신문고 자동 메일 알림 테스트입니다.",
      `발송 시각: ${now}`,
      "정상적으로 수신되었다면 메일 설정이 완료된 것입니다.",
      "",
      `▶ 윤리경영 전용 관리 페이지: ${adminUrl}`,
      `▶ 범진전자 웹사이트: ${baseUrl}`,
    ].join("\n"),
    html: `
      <div style="font-family: 'Malgun Gothic', sans-serif; max-width: 540px; border: 1px solid #e5e5e5; background: #ffffff;">
        <div style="height: 4px; background: #E51923;"></div>
        <div style="padding: 24px 28px;">
          <p style="font-size: 11px; letter-spacing: 0.14em; color: #E51923; font-weight: 700; margin: 0 0 6px;">BUMJIN ETHICS HOTLINE</p>
          <h3 style="margin: 0 0 12px; font-size: 18px;">윤리경영 자동 메일 알림 연동 테스트</h3>
          <p style="font-size: 13px; color: #444; line-height: 1.7; margin: 0 0 20px;">
            범진그룹 사이버 신문고의 신규 제보 자동 알림 메일 테스트입니다.<br/>
            이 메일이 정상적으로 수신되었다면 <strong>자동 메일 설정이 정상 연동</strong>된 것입니다.
          </p>
          <table role="presentation" cellspacing="0" cellpadding="0" style="margin: 0 0 18px;">
            <tr>
              <td style="background: #E51923; border-radius: 3px;">
                <a href="${escapeHtml(adminUrl)}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 11px 20px; font-size: 13px; font-weight: 700; color: #ffffff; text-decoration: none;">
                  윤리경영 전용 관리 페이지 바로가기 &rarr;
                </a>
              </td>
              <td style="width: 10px;"></td>
              <td style="background: #f3f4f6; border: 1px solid #d1d5db; border-radius: 3px;">
                <a href="${escapeHtml(baseUrl)}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 10px 16px; font-size: 13px; font-weight: 600; color: #111827; text-decoration: none;">
                  웹사이트 바로가기
                </a>
              </td>
            </tr>
          </table>
          <p style="font-size: 12px; color: #888; margin: 0;">발송 시각: ${escapeHtml(now)}</p>
        </div>
      </div>
    `,
  });
}

export interface ContactInquiryPayload {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone?: string;
  category: string;
  brief: string;
  ndaAccepted: boolean;
}

const CONTACT_CATEGORY_LABELS: Record<string, string> = {
  electronics: "전자부문 (사운드바 · 스피커 ODM/OEM)",
  molding: "금형 · 성형부문 (정밀금형 · 사출성형)",
  rnd: "자사브랜드 · R&D 협력",
  startup: "스타트업부문 (개발·양산 지원)",
  other: "기타 일반문의",
};

export async function sendContactInquiryEmail(
  inquiry: ContactInquiryPayload
): Promise<EmailDeliveryResult> {
  const cfg = readEthicsMailConfig();
  const baseUrl = getSiteBaseUrl();
  const now = formatKstDateTime(new Date().toISOString());
  const fullName = `${inquiry.lastName} ${inquiry.firstName}`.trim();
  const categoryLabel =
    CONTACT_CATEGORY_LABELS[inquiry.category] || inquiry.category;

  const subject = `[범진전자 홈페이지 문의] ${inquiry.company} — ${categoryLabel}`;
  const replyHref = `mailto:${encodeURIComponent(inquiry.email)}?subject=${encodeURIComponent(`Re: [범진전자] ${inquiry.company} 문의 회신`)}`;

  const text = [
    "범진전자 공식 웹사이트를 통해 신규 비즈니스 문의가 접수되었습니다.",
    "",
    `• 접수일시: ${now}`,
    `• 문의부문: ${categoryLabel}`,
    `• 회사/기관명: ${inquiry.company}`,
    `• 담당자명: ${fullName}`,
    `• 이메일: ${inquiry.email}`,
    `• 연락처: ${inquiry.phone || "-"}`,
    `• NDA 동의: ${inquiry.ndaAccepted ? "동의함" : "미동의"}`,
    "",
    "[프로젝트 / 문의 내용]",
    inquiry.brief,
    "",
    `▶ 범진전자 웹사이트: ${baseUrl}`,
  ].join("\n");

  const html = `
    <div style="font-family: 'Malgun Gothic', -apple-system, sans-serif; max-width: 640px; margin: 0 auto; color: #111; border: 1px solid #e5e5e5; background: #ffffff;">
      <div style="height: 4px; background: #E51923;"></div>
      <div style="padding: 28px 32px;">
        <p style="font-size: 11px; letter-spacing: 0.14em; color: #E51923; font-weight: 700; margin: 0 0 6px;">BUMJIN BUSINESS INQUIRY</p>
        <h2 style="margin: 0 0 18px; font-size: 20px;">신규 비즈니스 문의 접수 안내</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 20px;">
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666; width: 120px;">접수일시</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(now)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">문의부문</td><td style="padding: 8px 0; border-top: 1px solid #eee; font-weight: 700;">${escapeHtml(categoryLabel)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">회사/기관명</td><td style="padding: 8px 0; border-top: 1px solid #eee; font-weight: 700;">${escapeHtml(inquiry.company)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">담당자명</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">이메일</td><td style="padding: 8px 0; border-top: 1px solid #eee;"><a href="mailto:${escapeHtml(inquiry.email)}" style="color: #E51923; text-decoration: none;">${escapeHtml(inquiry.email)}</a></td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">연락처</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(inquiry.phone || "-")}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">NDA 동의</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${inquiry.ndaAccepted ? "동의함" : "미동의"}</td></tr>
        </table>
        <div style="background: #f8f9fb; border: 1px solid #e5e5e5; padding: 16px 20px; margin-bottom: 22px;">
          <p style="font-size: 12px; font-weight: 700; color: #555; margin: 0 0 8px;">프로젝트 / 문의 내용</p>
          <p style="font-size: 13px; line-height: 1.7; margin: 0; white-space: pre-wrap;">${escapeHtml(inquiry.brief)}</p>
        </div>

        <table role="presentation" cellspacing="0" cellpadding="0" style="margin: 0 0 18px;">
          <tr>
            <td style="background: #E51923; border-radius: 3px;">
              <a href="${replyHref}" style="display: inline-block; padding: 12px 22px; font-size: 13px; font-weight: 700; color: #ffffff; text-decoration: none;">
                문의자에게 바로 답장하기 &rarr;
              </a>
            </td>
            <td style="width: 10px;"></td>
            <td style="background: #f3f4f6; border: 1px solid #d1d5db; border-radius: 3px;">
              <a href="${escapeHtml(baseUrl)}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 11px 18px; font-size: 13px; font-weight: 600; color: #111827; text-decoration: none;">
                웹사이트 바로가기
              </a>
            </td>
          </tr>
        </table>

        <p style="font-size: 12px; color: #666; line-height: 1.6; margin: 0;">
          메일 클라이언트에서 <strong>답장(Reply)</strong>을 누르시면 문의자 이메일(${escapeHtml(inquiry.email)})로 바로 회신됩니다.
        </p>
      </div>
    </div>
  `;

  return dispatchEmail({
    subject,
    text,
    html,
    toOverride: cfg.contactNotifyEmail || CONTACT_NOTIFY_EMAIL,
    fromOverride: cfg.contactFromEmail || undefined,
    replyTo: inquiry.email,
    enabledOverride: cfg.contactEnabled,
  });
}

export async function sendTestContactEmail(): Promise<EmailDeliveryResult> {
  const cfg = readEthicsMailConfig();
  const baseUrl = getSiteBaseUrl();
  const now = formatKstDateTime(new Date().toISOString());

  return dispatchEmail({
    subject: "[범진전자] 홈페이지 비즈니스 문의 자동 메일 테스트",
    text: [
      "범진전자 공식 홈페이지 문의하기(/#contact) 자동 메일 알림 테스트입니다.",
      `발송 시각: ${now}`,
      "정상적으로 수신되었다면 비즈니스 문의 자동 메일 설정이 완료된 것입니다.",
      "",
      `▶ 범진전자 웹사이트: ${baseUrl}`,
    ].join("\n"),
    html: `
      <div style="font-family: 'Malgun Gothic', sans-serif; max-width: 540px; border: 1px solid #e5e5e5; background: #ffffff;">
        <div style="height: 4px; background: #E51923;"></div>
        <div style="padding: 24px 28px;">
          <p style="font-size: 11px; letter-spacing: 0.14em; color: #E51923; font-weight: 700; margin: 0 0 6px;">BUMJIN BUSINESS INQUIRY</p>
          <h3 style="margin: 0 0 12px; font-size: 18px;">비즈니스 문의 자동 메일 알림 테스트</h3>
          <p style="font-size: 13px; color: #444; line-height: 1.7; margin: 0 0 20px;">
            범진전자 홈페이지 문의하기(<code>/#contact</code>)의 자동 알림 메일 테스트입니다.<br/>
            이 메일이 정상적으로 수신되었다면 <strong>문의하기 자동 메일이 정상 연동</strong>된 것입니다.
          </p>
          <table role="presentation" cellspacing="0" cellpadding="0" style="margin: 0 0 18px;">
            <tr>
              <td style="background: #E51923; border-radius: 3px;">
                <a href="${escapeHtml(baseUrl)}/#contact" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 11px 20px; font-size: 13px; font-weight: 700; color: #ffffff; text-decoration: none;">
                  문의하기 페이지 바로가기 &rarr;
                </a>
              </td>
              <td style="width: 10px;"></td>
              <td style="background: #f3f4f6; border: 1px solid #d1d5db; border-radius: 3px;">
                <a href="${escapeHtml(baseUrl)}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 10px 16px; font-size: 13px; font-weight: 600; color: #111827; text-decoration: none;">
                  웹사이트 바로가기
                </a>
              </td>
            </tr>
          </table>
          <p style="font-size: 12px; color: #888; margin: 0;">발송 시각: ${escapeHtml(now)}</p>
        </div>
      </div>
    `,
    toOverride: cfg.contactNotifyEmail || CONTACT_NOTIFY_EMAIL,
    fromOverride: cfg.contactFromEmail || undefined,
    enabledOverride: cfg.contactEnabled,
  });
}
