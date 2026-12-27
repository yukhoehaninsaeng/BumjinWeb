import nodemailer from "nodemailer";
import type { EthicsReport } from "@/lib/ethics-store";
import { readEthicsMailConfig } from "@/lib/ethics-mail-config";

export const ETHICS_NOTIFY_EMAIL =
  process.env.ETHICS_NOTIFY_EMAIL || "legal@bumjin.net";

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
}): Promise<EmailDeliveryResult> {
  const cfg = readEthicsMailConfig();
  const to = cfg.notifyEmail || ETHICS_NOTIFY_EMAIL;

  if (!cfg.enabled || cfg.provider === "disabled") {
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
        cfg.fromEmail || "Bumjin Ethics Hotline <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cfg.resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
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
      const from = cfg.fromEmail || `범진 윤리경영사무국 <${cfg.smtpUser}>`;
      await transporter.sendMail({
        from,
        to,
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
    `[Ethics Mailer] Mail settings incomplete. Target=${to}, Subject=${payload.subject}`
  );
  return {
    status: "pending_config",
    provider: "none",
    to,
    error: "웹 관리자(/webadmin777)의 '윤리 메일 설정'에서 SMTP 또는 Resend API를 설정해 주세요.",
  };
}

export async function sendEthicsNotificationEmail(
  report: EthicsReport
): Promise<EmailDeliveryResult> {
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
    `• 접수일시: ${report.submittedAt}`,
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
    "※ 윤리경영 전용 관리 페이지(/ethics-admin)에서 상세 확인 및 처리 상태·답변을 등록하실 수 있습니다.",
  ].join("\n");

  const html = `
    <div style="font-family: 'Malgun Gothic', -apple-system, sans-serif; max-width: 640px; margin: 0 auto; color: #111; border: 1px solid #e5e5e5;">
      <div style="height: 4px; background: #E51923;"></div>
      <div style="padding: 28px 32px;">
        <p style="font-size: 11px; letter-spacing: 0.14em; color: #E51923; font-weight: 700; margin: 0 0 6px;">BUMJIN ETHICS HOTLINE</p>
        <h2 style="margin: 0 0 18px; font-size: 20px;">신규 윤리경영 제보 접수 안내</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 20px;">
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666; width: 120px;">접수번호</td><td style="padding: 8px 0; border-top: 1px solid #eee; font-weight: 700;">${escapeHtml(report.caseId)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">접수일시</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(report.submittedAt)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">제보방식</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(modeLabel)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">제보유형</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(report.type)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">대상사업장</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(report.site)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">제보자 정보</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${escapeHtml(reporterBlockText)}</td></tr>
          <tr><td style="padding: 8px 0; border-top: 1px solid #eee; color: #666;">첨부 증빙</td><td style="padding: 8px 0; border-top: 1px solid #eee;">${report.files.length}건 (윤리경영 전용 페이지에서 확인)</td></tr>
        </table>
        <div style="background: #f8f9fb; border: 1px solid #e5e5e5; padding: 16px 20px; margin-bottom: 18px;">
          <p style="font-size: 13px; font-weight: 700; margin: 0 0 8px;">${escapeHtml(report.subject)}</p>
          <p style="font-size: 13px; line-height: 1.7; margin: 0; white-space: pre-wrap;">${escapeHtml(report.detail)}</p>
        </div>
        <p style="font-size: 12px; color: #666; margin: 0;">
          윤리경영 전용 관리 페이지(<code>/ethics-admin</code>)에서 처리 상태를 변경하고 제보자 조회 답변을 등록할 수 있습니다.
        </p>
      </div>
    </div>
  `;

  return dispatchEmail({ subject, text, html });
}

export async function sendTestEthicsEmail(): Promise<EmailDeliveryResult> {
  const now = new Date().toLocaleString("ko-KR");
  return dispatchEmail({
    subject: "[범진 윤리경영] 자동 메일 알림 연동 테스트",
    text: `범진그룹 윤리경영 사이버 신문고 자동 메일 알림 테스트입니다.\n발송 시각: ${now}\n정상적으로 수신되었다면 메일 설정이 완료된 것입니다.`,
    html: `
      <div style="font-family: 'Malgun Gothic', sans-serif; max-width: 520px; border: 1px solid #e5e5e5;">
        <div style="height: 4px; background: #E51923;"></div>
        <div style="padding: 24px 28px;">
          <h3 style="margin: 0 0 12px;">윤리경영 자동 메일 알림 연동 테스트</h3>
          <p style="font-size: 13px; color: #444; line-height: 1.7;">
            범진그룹 사이버 신문고의 신규 제보 자동 알림 메일 테스트입니다.<br/>
            이 메일이 정상적으로 수신되었다면 <strong>자동 메일 설정이 정상 연동</strong>된 것입니다.
          </p>
          <p style="font-size: 12px; color: #888; margin-top: 16px;">발송 시각: ${escapeHtml(now)}</p>
        </div>
      </div>
    `,
  });
}
