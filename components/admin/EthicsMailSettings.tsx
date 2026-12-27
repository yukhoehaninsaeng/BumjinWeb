"use client";

import { useEffect, useState } from "react";
import { Check, Lock, Mail, Send, ShieldCheck } from "lucide-react";
import type { MailProvider, SafeEthicsMailConfig } from "@/lib/ethics-mail-config";

export function EthicsMailSettings({
  onNotify,
}: {
  onNotify: (msg: string, type: "success" | "error") => void;
}) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);

  const [enabled, setEnabled] = useState(true);
  const [provider, setProvider] = useState<MailProvider>("smtp");
  const [notifyEmail, setNotifyEmail] = useState("legal@bumjin.net");
  const [fromEmail, setFromEmail] = useState(
    "범진 윤리경영사무국 <legal@bumjin.net>"
  );
  const [smtpHost, setSmtpHost] = useState("");
  const [smtpPort, setSmtpPort] = useState(587);
  const [smtpSecure, setSmtpSecure] = useState(false);
  const [smtpUser, setSmtpUser] = useState("");
  const [smtpPass, setSmtpPass] = useState("");
  const [hasSmtpPass, setHasSmtpPass] = useState(false);
  const [resendApiKey, setResendApiKey] = useState("");
  const [hasResendApiKey, setHasResendApiKey] = useState(false);
  const [testResult, setTestResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/admin/ethics-mail", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((cfg: SafeEthicsMailConfig | null) => {
        if (!cfg) return;
        setEnabled(cfg.enabled);
        setProvider(cfg.provider);
        setNotifyEmail(cfg.notifyEmail || "legal@bumjin.net");
        setFromEmail(cfg.fromEmail || "");
        setSmtpHost(cfg.smtpHost || "");
        setSmtpPort(cfg.smtpPort || 587);
        setSmtpSecure(Boolean(cfg.smtpSecure));
        setSmtpUser(cfg.smtpUser || "");
        setHasSmtpPass(Boolean(cfg.hasSmtpPass));
        setHasResendApiKey(Boolean(cfg.hasResendApiKey));
      })
      .catch(() => onNotify("메일 설정을 불러오지 못했습니다.", "error"))
      .finally(() => setLoading(false));
  }, [onNotify]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/admin/ethics-mail", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled,
          provider,
          notifyEmail,
          fromEmail,
          smtpHost,
          smtpPort: Number(smtpPort) || 587,
          smtpSecure,
          smtpUser,
          smtpPass,
          resendApiKey,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "저장 실패");
      if (data.config) {
        setHasSmtpPass(Boolean(data.config.hasSmtpPass));
        setHasResendApiKey(Boolean(data.config.hasResendApiKey));
      }
      setSmtpPass("");
      setResendApiKey("");
      onNotify("윤리경영 자동 메일 설정이 저장되었습니다.", "success");
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : "메일 설정 저장에 실패했습니다.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleTestSend() {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/admin/ethics-mail/test", { method: "POST" });
      const data = await res.json();
      if (res.ok && data.ok) {
        setTestResult({
          ok: true,
          message: `${data.result?.to || notifyEmail}로 테스트 메일이 정상 발송되었습니다.`,
        });
        onNotify("테스트 메일 발송 완료!", "success");
      } else {
        setTestResult({
          ok: false,
          message: data.error || "테스트 메일 발송에 실패했습니다.",
        });
        onNotify("테스트 메일 발송 실패", "error");
      }
    } catch {
      setTestResult({
        ok: false,
        message: "네트워크 오류로 테스트 발송에 실패했습니다.",
      });
    } finally {
      setTesting(false);
    }
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="text-[20px] font-bold text-gray-900 mb-1">
          윤리경영 자동 메일 설정
        </h2>
        <p className="text-[12px] text-gray-500">
          사이버 신문고(<code>/ethics</code>)에 신규 제보가 접수될 때 자동으로
          알림 메일을 발송할 수신 주소와 SMTP / API 연동을 설정합니다.
        </p>
      </div>

      {/* Separation of Duties Notice */}
      <div className="bg-gray-900 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Lock className="size-4 text-red-400 shrink-0 mt-0.5" />
          <div className="text-[12px] leading-relaxed">
            <p className="font-bold text-white mb-0.5">
              제보 내역 열람은 별도 보안 경로로 분리되어 있습니다
            </p>
            <p className="text-gray-400">
              기밀 보호를 위해 일반 웹사이트 관리자에서는 제보 내용을 열람할 수
              없습니다. 윤리경영사무국 담당자는 전용 경로(
              <code className="text-gray-200">/ethics-admin</code>)에서 별도
              비밀번호로 로그인하세요.
            </p>
          </div>
        </div>
        <a
          href="/ethics-admin"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center justify-center gap-1.5 bg-white text-gray-900 hover:bg-red-600 hover:text-white text-[12px] font-bold px-4 py-2 transition-colors whitespace-nowrap"
        >
          <ShieldCheck className="size-3.5" />
          <span>전용 페이지 이동</span>
        </a>
      </div>

      {loading ? (
        <div className="bg-white border border-gray-200 p-10 text-center text-[13px] text-gray-400">
          설정을 불러오는 중입니다...
        </div>
      ) : (
        <form
          onSubmit={handleSave}
          className="bg-white border border-gray-200 p-6 space-y-5"
        >
          {/* Enable Switch */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <Mail className="size-4 text-[#C0392B]" />
              <div>
                <p className="text-[13px] font-bold text-gray-900">
                  신규 제보 자동 메일 알림
                </p>
                <p className="text-[11px] text-gray-400">
                  제보가 등록되는 즉시 아래 수신 이메일로 요약 안내를 발송합니다.
                </p>
              </div>
            </div>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={enabled}
                onChange={(e) => setEnabled(e.target.checked)}
                className="w-4 h-4 accent-[#C0392B]"
              />
              <span className="text-[12px] font-semibold text-gray-800">
                {enabled ? "사용 중" : "중지됨"}
              </span>
            </label>
          </div>

          {/* Notify & From Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-500 tracking-[2px] uppercase">
                알림 수신 이메일 (TO)
              </label>
              <input
                type="email"
                required
                value={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.value)}
                placeholder="legal@bumjin.net"
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-[13px] px-3 py-2.5 focus:outline-none focus:border-red-400"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-500 tracking-[2px] uppercase">
                발신자 표시 (FROM)
              </label>
              <input
                type="text"
                value={fromEmail}
                onChange={(e) => setFromEmail(e.target.value)}
                placeholder="범진 윤리경영사무국 <legal@bumjin.net>"
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-[13px] px-3 py-2.5 focus:outline-none focus:border-red-400"
              />
            </div>
          </div>

          {/* Provider Selection */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 tracking-[2px] uppercase block">
              발송 방식
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: "smtp", label: "사내 SMTP 서버" },
                  { id: "resend", label: "Resend API" },
                  { id: "disabled", label: "발송 안 함" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setProvider(opt.id)}
                  className={`py-2.5 text-[12px] font-semibold border transition-colors ${
                    provider === opt.id
                      ? "bg-gray-900 text-white border-gray-900"
                      : "bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-400"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* SMTP Config */}
          {provider === "smtp" && (
            <div className="space-y-4 p-4 bg-gray-50 border border-gray-200">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    SMTP Host
                  </label>
                  <input
                    type="text"
                    value={smtpHost}
                    onChange={(e) => setSmtpHost(e.target.value)}
                    placeholder="예: smtp.office365.com 또는 mail.bumjin.net"
                    className="w-full bg-white border border-gray-200 text-[12.5px] px-3 py-2 focus:outline-none focus:border-red-400"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    Port
                  </label>
                  <input
                    type="number"
                    value={smtpPort}
                    onChange={(e) => setSmtpPort(Number(e.target.value))}
                    placeholder="587"
                    className="w-full bg-white border border-gray-200 text-[12.5px] px-3 py-2 focus:outline-none focus:border-red-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    SMTP 계정 (User)
                  </label>
                  <input
                    type="text"
                    value={smtpUser}
                    onChange={(e) => setSmtpUser(e.target.value)}
                    placeholder="legal@bumjin.net"
                    className="w-full bg-white border border-gray-200 text-[12.5px] px-3 py-2 focus:outline-none focus:border-red-400"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    SMTP 비밀번호 {hasSmtpPass && "(저장됨 · 변경 시만 입력)"}
                  </label>
                  <input
                    type="password"
                    value={smtpPass}
                    onChange={(e) => setSmtpPass(e.target.value)}
                    placeholder={
                      hasSmtpPass ? "•••••••• (기존 비밀번호 유지)" : "SMTP 앱 비밀번호"
                    }
                    className="w-full bg-white border border-gray-200 text-[12.5px] px-3 py-2 focus:outline-none focus:border-red-400"
                  />
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-[12px] text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={smtpSecure}
                  onChange={(e) => setSmtpSecure(e.target.checked)}
                  className="w-3.5 h-3.5 accent-[#C0392B]"
                />
                <span>SSL/TLS 직접 암호화 사용 (포트 465 사용 시 체크)</span>
              </label>
            </div>
          )}

          {/* Resend Config */}
          {provider === "resend" && (
            <div className="space-y-2 p-4 bg-gray-50 border border-gray-200">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
                Resend API Key {hasResendApiKey && "(저장됨 · 변경 시만 입력)"}
              </label>
              <input
                type="password"
                value={resendApiKey}
                onChange={(e) => setResendApiKey(e.target.value)}
                placeholder={
                  hasResendApiKey
                    ? "re_•••••••• (기존 키 유지)"
                    : "re_xxxxxxxxxxxxx"
                }
                className="w-full bg-white border border-gray-200 text-[12.5px] px-3 py-2 focus:outline-none focus:border-red-400"
              />
              <p className="text-[11px] text-gray-400">
                Vercel 환경에서 별도 SMTP 서버 없이 안정적으로 메일을 발송할 때
                사용합니다.
              </p>
            </div>
          )}

          {testResult && (
            <div
              className={`p-3.5 text-[12px] border font-medium ${
                testResult.ok
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              {testResult.message}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#C0392B] hover:bg-red-700 text-white text-[13px] font-bold px-5 py-2.5 transition-colors disabled:opacity-60"
            >
              <Check className="size-4" />
              <span>{saving ? "저장 중..." : "자동 메일 설정 저장"}</span>
            </button>
            <button
              type="button"
              onClick={handleTestSend}
              disabled={testing}
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 border border-gray-300 text-gray-800 text-[13px] font-semibold px-4 py-2.5 transition-colors disabled:opacity-60"
            >
              <Send className="size-3.5" />
              <span>{testing ? "발송 중..." : "테스트 메일 발송"}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
