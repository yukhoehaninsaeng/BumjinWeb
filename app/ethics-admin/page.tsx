"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";

export default function EthicsAdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/ethics-admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.push("/ethics-admin/dashboard");
      } else {
        const data = await res.json();
        setError(data.error ?? "로그인에 실패했습니다.");
      }
    } catch {
      setError("네트워크 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0f1116] flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Image
            src="/bumjin-logo-dark.png"
            alt="Bumjin Electronics"
            width={140}
            height={42}
            className="h-9 w-auto object-contain mx-auto mb-4"
          />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/15 text-[11px] font-bold tracking-[0.16em] uppercase text-red-400">
            <ShieldCheck className="size-3.5" />
            <span>ETHICS OFFICE ONLY</span>
          </div>
        </div>

        <div className="bg-white border border-gray-200 border-t-[3px] border-t-[#E51923] p-8 shadow-2xl">
          <div className="flex items-center gap-2 mb-1">
            <Lock className="size-4 text-[#E51923]" />
            <h1 className="text-[18px] font-bold text-gray-900">
              윤리경영 제보 관리 로그인
            </h1>
          </div>
          <p className="text-[12px] text-gray-500 mb-6">
            윤리경영사무국 · 법무팀(legal@bumjin.net) 전용 보안 페이지입니다.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="ethics-pw"
                className="block text-[10px] font-bold text-gray-500 tracking-[2px] uppercase mb-2"
              >
                전용 비밀번호
              </label>
              <input
                id="ethics-pw"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="윤리관리자 전용 비밀번호"
                className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-[13px] px-4 py-3 focus:outline-none focus:border-black transition-colors"
                required
                autoFocus
              />
            </div>

            {error && (
              <p className="text-[12px] text-red-600 bg-red-50 px-3 py-2 border border-red-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#E51923] hover:bg-[#c8141d] text-white text-[13px] font-bold py-3 transition-colors disabled:opacity-60"
            >
              {loading ? "인증 확인 중..." : "윤리관리자 로그인"}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
            <span>일반 홈페이지 관리자와 권한 분리됨</span>
            <Link href="/ethics" className="hover:text-gray-800 underline">
              윤리경영 홈
            </Link>
          </div>
        </div>

        <p className="text-center text-[10px] text-gray-600 mt-6 tracking-wider">
          BUMJIN ETHICS OFFICE · CONFIDENTIAL
        </p>
      </div>
    </div>
  );
}
