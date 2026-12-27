import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "윤리경영 제보 관리 — 범진전자",
  robots: "noindex, nofollow",
};

export default function EthicsAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
