"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Check,
  Download,
  FileText,
  Lock,
  Mail,
  RefreshCw,
  ShieldAlert,
  Trash2,
  UserCheck,
  UserX,
} from "lucide-react";
import type {
  AdminEthicsReport,
  EthicsReportStatus,
} from "@/lib/ethics-store";

interface EmailConfigInfo {
  configured: boolean;
  provider: "resend" | "smtp" | "none";
  notifyEmail: string;
}

const STATUS_META: Record<
  EthicsReportStatus,
  { label: string; badgeCls: string }
> = {
  received: {
    label: "접수 완료",
    badgeCls: "bg-red-50 text-red-700 border-red-200",
  },
  investigating: {
    label: "조사 중",
    badgeCls: "bg-amber-50 text-amber-700 border-amber-200",
  },
  resolved: {
    label: "조치 완료",
    badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  closed: {
    label: "종결",
    badgeCls: "bg-gray-100 text-gray-600 border-gray-200",
  },
};

export function EthicsManager({
  onNotify,
  onCountChange,
}: {
  onNotify: (msg: string, type: "success" | "error") => void;
  onCountChange?: (receivedCount: number) => void;
}) {
  const [reports, setReports] = useState<AdminEthicsReport[]>([]);
  const [emailConfig, setEmailConfig] = useState<EmailConfigInfo>({
    configured: false,
    provider: "none",
    notifyEmail: "legal@bumjin.net",
  });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | EthicsReportStatus>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showSetupGuide, setShowSetupGuide] = useState(false);

  // Editable draft for selected report
  const [draftStatus, setDraftStatus] =
    useState<EthicsReportStatus>("received");
  const [draftReply, setDraftReply] = useState("");
  const [draftNote, setDraftNote] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchReports = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ethics-admin/reports", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      const list: AdminEthicsReport[] = data.reports ?? [];
      setReports(list);
      if (data.emailConfig) setEmailConfig(data.emailConfig);
      onCountChange?.(list.filter((r) => r.status === "received").length);

      setSelectedId((prev) => {
        if (prev && list.some((r) => r.caseId === prev)) return prev;
        return list[0]?.caseId ?? null;
      });
    } catch {
      onNotify("제보 목록을 불러오지 못했습니다.", "error");
    } finally {
      setLoading(false);
    }
  }, [onCountChange, onNotify]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const selected = reports.find((r) => r.caseId === selectedId) ?? null;

  useEffect(() => {
    if (!selected) return;
    setDraftStatus(selected.status);
    setDraftReply(selected.adminReply || "");
    setDraftNote(selected.internalNote || "");
  }, [selected]);

  async function handleSaveReport() {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch("/api/ethics-admin/reports", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseId: selected.caseId,
          status: draftStatus,
          adminReply: draftReply,
          internalNote: draftNote,
        }),
      });
      if (!res.ok) throw new Error("Update failed");
      const data = await res.json();
      const updated: AdminEthicsReport = data.report;
      setReports((prev) => {
        const next = prev.map((r) =>
          r.caseId === updated.caseId ? updated : r
        );
        onCountChange?.(next.filter((r) => r.status === "received").length);
        return next;
      });
      onNotify(
        `${selected.caseId} 처리 상태와 답변이 저장되었습니다.`,
        "success"
      );
    } catch {
      onNotify("저장에 실패했습니다.", "error");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(caseId: string) {
    if (!window.confirm(`${caseId} 제보 내역과 첨부파일을 영구 삭제할까요?`)) {
      return;
    }
    try {
      const res = await fetch(
        `/api/ethics-admin/reports?caseId=${encodeURIComponent(caseId)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Delete failed");
      setReports((prev) => {
        const next = prev.filter((r) => r.caseId !== caseId);
        onCountChange?.(next.filter((r) => r.status === "received").length);
        setSelectedId(next[0]?.caseId ?? null);
        return next;
      });
      onNotify(`${caseId} 제보가 삭제되었습니다.`, "success");
    } catch {
      onNotify("삭제에 실패했습니다.", "error");
    }
  }

  const filtered =
    filter === "all" ? reports : reports.filter((r) => r.status === filter);

  const counts = {
    all: reports.length,
    received: reports.filter((r) => r.status === "received").length,
    investigating: reports.filter((r) => r.status === "investigating").length,
    done: reports.filter(
      (r) => r.status === "resolved" || r.status === "closed"
    ).length,
  };

  return (
    <div className="max-w-6xl space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-[20px] font-bold text-gray-900 mb-1">
            윤리경영 제보 관리 (사이버 신문고)
          </h2>
          <p className="text-[12px] text-gray-500">
            <code>/ethics</code>에서 접수된 제보를 검토하고 상태 및 공식 답변을
            등록합니다. 등록된 답변은 제보자의 &apos;제보결과 조회&apos;에 즉시
            반영됩니다.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchReports}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-gray-200 hover:border-gray-400 text-[12px] font-semibold text-gray-700 transition-colors"
        >
          <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>새로고침</span>
        </button>
      </div>

      {/* Email Notification Status Banner */}
      <div className="bg-white border border-gray-200 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-[12px]">
            <Mail className="size-4 text-[#C0392B] shrink-0" />
            <span className="font-bold text-gray-900">
              자동 알림 수신 메일: {emailConfig.notifyEmail}
            </span>
            {emailConfig.configured ? (
              <span className="px-2 py-0.5 text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                연동 완료 ({emailConfig.provider.toUpperCase()})
              </span>
            ) : (
              <span className="px-2 py-0.5 text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                SMTP / Resend 환경변수 설정 필요
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setShowSetupGuide((v) => !v)}
            className="text-[11px] font-semibold text-gray-500 hover:text-gray-900 underline underline-offset-4"
          >
            {showSetupGuide ? "설정 안내 접기" : "이메일 발송 설정 방법 보기"}
          </button>
        </div>

        {showSetupGuide && (
          <div className="mt-3 pt-3 border-t border-gray-100 text-[12px] text-gray-600 space-y-2">
            <p>
              프로젝트 루트의 <code>.env.local</code> (또는 Vercel Environment
              Variables)에 아래 중 한 가지 방식을 입력하고 서버를 재시작하면
              신고 접수 즉시 <strong>{emailConfig.notifyEmail}</strong>로 자동
              메일이 발송됩니다.
            </p>
            <pre className="bg-gray-900 text-gray-100 p-3 text-[11px] overflow-x-auto leading-relaxed">{`# [방법 1] 사내 SMTP 서버 사용 시
ETHICS_NOTIFY_EMAIL=legal@bumjin.net
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_USER=legal@bumjin.net
SMTP_PASS=앱비밀번호

# [방법 2] Resend API 사용 시 (Vercel 배포 권장)
ETHICS_NOTIFY_EMAIL=legal@bumjin.net
RESEND_API_KEY=re_xxxxxxxxxxxxx`}</pre>
          </div>
        )}
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "전체 제보", value: counts.all, accent: "text-gray-900" },
          {
            label: "신규 접수 (미검토)",
            value: counts.received,
            accent: "text-[#C0392B]",
          },
          {
            label: "조사 진행 중",
            value: counts.investigating,
            accent: "text-amber-600",
          },
          {
            label: "조치 완료 · 종결",
            value: counts.done,
            accent: "text-emerald-700",
          },
        ].map((k) => (
          <div
            key={k.label}
            className="bg-white border border-gray-200 px-4 py-3.5"
          >
            <p className="text-[11px] font-semibold text-gray-400">{k.label}</p>
            <p className={`text-[24px] font-bold mt-1 tabular-nums ${k.accent}`}>
              {k.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: "all", label: "전체" },
            { id: "received", label: "접수 완료" },
            { id: "investigating", label: "조사 중" },
            { id: "resolved", label: "조치 완료" },
            { id: "closed", label: "종결" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 py-1.5 text-[12px] font-semibold border transition-colors ${
              filter === tab.id
                ? "bg-gray-900 text-white border-gray-900"
                : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Split Master-Detail */}
      {loading && reports.length === 0 ? (
        <div className="bg-white border border-gray-200 p-12 text-center text-[13px] text-gray-400">
          제보 내역을 불러오는 중입니다...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-gray-200 p-12 text-center space-y-2">
          <ShieldAlert className="size-8 text-gray-300 mx-auto" />
          <p className="text-[14px] font-semibold text-gray-700">
            접수된 윤리경영 제보가 없습니다.
          </p>
          <p className="text-[12px] text-gray-400">
            <code>/ethics#report</code>에서 제보가 접수되면 이곳에 즉시
            표시됩니다.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left List */}
          <div className="lg:col-span-5 bg-white border border-gray-200 divide-y divide-gray-100 max-h-[680px] overflow-y-auto">
            {filtered.map((r) => {
              const active = r.caseId === selectedId;
              const st = STATUS_META[r.status] ?? STATUS_META.received;
              return (
                <button
                  key={r.caseId}
                  type="button"
                  onClick={() => setSelectedId(r.caseId)}
                  className={`w-full text-left p-4 transition-colors ${
                    active
                      ? "bg-red-50/50 border-l-2 border-l-[#C0392B]"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-mono font-bold text-[#C0392B]">
                      {r.caseId}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-gray-100 text-gray-600">
                        {r.mode === "anon" ? "익명" : "실명"}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold border ${st.badgeCls}`}
                      >
                        {st.label}
                      </span>
                    </div>
                  </div>
                  <p className="text-[13px] font-bold text-gray-900 truncate">
                    {r.subject}
                  </p>
                  <p className="text-[11px] text-gray-500 mt-1 truncate">
                    {r.type} · {r.site}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-1">
                    {new Date(r.submittedAt).toLocaleString("ko-KR")}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Detail & Action Panel */}
          {selected && (
            <div className="lg:col-span-7 bg-white border border-gray-200 p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-gray-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[12px] font-mono font-bold text-[#C0392B]">
                      {selected.caseId}
                    </span>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold border ${
                        STATUS_META[selected.status].badgeCls
                      }`}
                    >
                      {STATUS_META[selected.status].label}
                    </span>
                    <span className="text-[11px] text-gray-400">
                      {selected.emailStatus === "sent"
                        ? `✓ ${selected.emailTo} 메일 발송됨`
                        : selected.emailStatus === "failed"
                        ? "⚠ 메일 발송 실패"
                        : `• ${selected.emailTo} 메일 설정 대기`}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-bold text-gray-900">
                    {selected.subject}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(selected.caseId)}
                  className="inline-flex items-center gap-1 text-[11px] text-red-500 hover:text-red-700 border border-red-200 px-2.5 py-1.5"
                >
                  <Trash2 className="size-3.5" />
                  <span>삭제</span>
                </button>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-gray-50 border border-gray-200 p-4 text-[12px]">
                <div>
                  <span className="text-gray-400 block text-[10px] font-bold uppercase">
                    제보 유형
                  </span>
                  <span className="font-semibold text-gray-900">
                    {selected.type}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[10px] font-bold uppercase">
                    대상 사업장
                  </span>
                  <span className="font-semibold text-gray-900">
                    {selected.site}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[10px] font-bold uppercase">
                    접수 일시
                  </span>
                  <span className="text-gray-800">
                    {new Date(selected.submittedAt).toLocaleString("ko-KR")}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[10px] font-bold uppercase">
                    제보자 정보
                  </span>
                  {selected.mode === "anon" ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-gray-700">
                      <UserX className="size-3.5 text-[#C0392B]" />
                      익명 제보 (신원 비공개)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-semibold text-gray-900">
                      <UserCheck className="size-3.5 text-emerald-600" />
                      {selected.reporterName} · {selected.reporterEmail}
                      {selected.reporterPhone
                        ? ` (${selected.reporterPhone})`
                        : ""}
                    </span>
                  )}
                </div>
              </div>

              {/* Detail Content */}
              <div>
                <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                  제보 상세 내용
                </p>
                <div className="bg-gray-50 border border-gray-200 p-4 text-[13px] text-gray-800 leading-[1.75] whitespace-pre-wrap">
                  {selected.detail}
                </div>
              </div>

              {/* Private Evidence Attachments */}
              {selected.files.length > 0 && (
                <div>
                  <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Lock className="size-3 text-[#C0392B]" />
                    <span>첨부 증빙 자료 ({selected.files.length}건 · 관리자 전용)</span>
                  </p>
                  <div className="space-y-1.5">
                    {selected.files.map((f) => (
                      <a
                        key={f.storedName}
                        href={`/api/ethics-admin/file?caseId=${encodeURIComponent(
                          selected.caseId
                        )}&file=${encodeURIComponent(f.storedName)}`}
                        className="flex items-center justify-between px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-[12px] transition-colors"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <FileText className="size-3.5 text-[#C0392B] shrink-0" />
                          <span className="truncate font-medium text-gray-900">
                            {f.originalName}
                          </span>
                          <span className="text-gray-400 shrink-0">
                            ({(f.size / 1024).toFixed(1)} KB)
                          </span>
                        </span>
                        <Download className="size-3.5 text-gray-500 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Admin Action Form */}
              <div className="pt-4 border-t border-gray-200 space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    처리 상태
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(
                      ["received", "investigating", "resolved", "closed"] as const
                    ).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setDraftStatus(st)}
                        className={`py-2 text-[12px] font-semibold border transition-colors ${
                          draftStatus === st
                            ? "bg-gray-900 text-white border-gray-900"
                            : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                        }`}
                      >
                        {STATUS_META[st].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    제보자 공개 답변 (제보결과 조회 화면에 표시)
                  </label>
                  <textarea
                    rows={4}
                    value={draftReply}
                    onChange={(e) => setDraftReply(e.target.value)}
                    placeholder="제보자가 접수번호와 비밀번호로 조회할 때 보게 될 윤리경영사무국의 공식 답변을 입력하세요..."
                    className="w-full bg-white border border-gray-300 text-[13px] p-3 focus:outline-none focus:border-gray-900 resize-y"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    내부 조사 메모 (관리자 전용 · 제보자 비공개)
                  </label>
                  <textarea
                    rows={2}
                    value={draftNote}
                    onChange={(e) => setDraftNote(e.target.value)}
                    placeholder="담당자 배정, 조사 메모 등 내부 기록용..."
                    className="w-full bg-gray-50 border border-gray-200 text-[12px] p-3 focus:outline-none focus:border-gray-900 resize-y"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleSaveReport}
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-[#C0392B] hover:bg-red-700 text-white text-[13px] font-bold px-5 py-2.5 transition-colors disabled:opacity-60"
                >
                  <Check className="size-4" />
                  <span>{saving ? "저장 중..." : "처리 상태 및 답변 저장"}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
