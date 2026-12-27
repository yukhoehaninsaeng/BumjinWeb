"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  KeyRound,
  LogOut,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { EthicsManager } from "@/components/admin/EthicsManager";

type TabKey = "reports" | "security";

export function EthicsAdminDashboard() {
  const [tab, setTab] = useState<TabKey>("reports");
  const [unreadCount, setUnreadCount] = useState(0);
  const [toast, setToast] = useState<{
    msg: string;
    type: "success" | "error";
  } | null>(null);

  // Password Change State
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwSaving, setPwSaving] = useState(false);

  function showToast(msg: string, type: "success" | "error") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }

  async function handleLogout() {
    await fetch("/api/ethics-admin/logout", { method: "POST" });
    window.location.href = "/ethics-admin";
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showToast("새 비밀번호 확인이 일치하지 않습니다.", "error");
      return;
    }
    if (newPassword.length < 6) {
      showToast("새 비밀번호는 6자 이상으로 지정해 주세요.", "error");
      return;
    }
    setPwSaving(true);
    try {
      const res = await fetch("/api/ethics-admin/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "비밀번호 변경에 실패했습니다.", "error");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      showToast("윤리경영 전용 비밀번호가 안전하게 변경되었습니다.", "success");
    } catch {
      showToast("네트워크 오류가 발생했습니다.", "error");
    } finally {
      setPwSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F4F4] flex flex-col">
      {/* Dedicated Top Bar */}
      <header className="bg-[#0f1116] text-white border-b border-white/10 px-6 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <Image
            src="/bumjin-logo-dark.png"
            alt="Bumjin Electronics"
            width={110}
            height={32}
            className="h-7 w-auto object-contain"
          />
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/10 text-[11px] font-bold tracking-[0.14em] uppercase text-red-400">
            <ShieldCheck className="size-3.5" />
            <span>ETHICS OFFICE</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/ethics"
            target="_blank"
            className="text-[12px] text-gray-300 hover:text-white transition-colors hidden sm:inline"
          >
            윤리경영 페이지 보기 ↗
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-[12px] text-gray-300 hover:text-white border border-white/20 px-3 py-1.5 transition-colors"
          >
            <LogOut className="size-3.5" />
            <span>로그아웃</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-52 shrink-0 bg-white border-r border-gray-200 p-3">
          <nav className="space-y-1">
            <button
              type="button"
              onClick={() => setTab("reports")}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 text-[13px] font-semibold transition-colors ${
                tab === "reports"
                  ? "bg-[#E51923] text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <span className="flex items-center gap-2">
                <ShieldAlert className="size-4" />
                <span>제보 내역 관리</span>
              </span>
              {unreadCount > 0 && (
                <span
                  className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
                    tab === "reports"
                      ? "bg-white text-[#E51923]"
                      : "bg-[#E51923] text-white"
                  }`}
                >
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setTab("security")}
              className={`w-full flex items-center gap-2 px-3 py-2.5 text-[13px] font-semibold transition-colors ${
                tab === "security"
                  ? "bg-[#E51923] text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <KeyRound className="size-4" />
              <span>전용 비밀번호 설정</span>
            </button>
          </nav>

          <div className="mt-6 pt-4 border-t border-gray-100 px-2 text-[11px] text-gray-400 leading-relaxed space-y-1.5">
            <p className="font-semibold text-gray-600">독립 보안 포털</p>
            <p>
              본 페이지의 제보 내역과 첨부파일은 일반 홈페이지 관리자(
              <code>/webadmin777</code>)와 완전히 분리되어 보호됩니다.
            </p>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 overflow-y-auto">
          {tab === "reports" && (
            <EthicsManager
              onNotify={showToast}
              onCountChange={setUnreadCount}
            />
          )}

          {tab === "security" && (
            <div className="max-w-lg space-y-5">
              <div>
                <h2 className="text-[20px] font-bold text-gray-900 mb-1">
                  윤리경영 전용 비밀번호 설정
                </h2>
                <p className="text-[12px] text-gray-500">
                  <code>/ethics-admin</code> 로그인에 사용되는 전용 비밀번호를
                  변경합니다. 변경 즉시 새 비밀번호가 적용됩니다.
                </p>
              </div>

              <form
                onSubmit={handleChangePassword}
                className="bg-white border border-gray-200 p-6 space-y-4"
              >
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                    현재 비밀번호
                  </label>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="현재 사용 중인 비밀번호"
                    className="w-full bg-gray-50 border border-gray-300 text-[13px] px-3.5 py-2.5 focus:outline-none focus:border-black"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                    새 비밀번호 (6자 이상)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="새 전용 비밀번호"
                    className="w-full bg-gray-50 border border-gray-300 text-[13px] px-3.5 py-2.5 focus:outline-none focus:border-black"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                    새 비밀번호 확인
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="새 비밀번호 다시 입력"
                    className="w-full bg-gray-50 border border-gray-300 text-[13px] px-3.5 py-2.5 focus:outline-none focus:border-black"
                  />
                </div>

                <button
                  type="submit"
                  disabled={pwSaving}
                  className="inline-flex items-center gap-2 bg-[#E51923] hover:bg-[#c8141d] text-white text-[13px] font-bold px-5 py-2.5 transition-colors disabled:opacity-60"
                >
                  <Check className="size-4" />
                  <span>{pwSaving ? "변경 중..." : "비밀번호 변경 저장"}</span>
                </button>
              </form>
            </div>
          )}
        </main>
      </div>

      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 text-[13px] font-semibold shadow-xl border ${
            toast.type === "success"
              ? "bg-white border-emerald-200 text-emerald-700"
              : "bg-white border-red-200 text-red-700"
          }`}
        >
          {toast.type === "success" ? (
            <Check className="size-4" />
          ) : (
            <AlertCircle className="size-4" />
          )}
          <span>{toast.msg}</span>
        </div>
      )}
    </div>
  );
}
