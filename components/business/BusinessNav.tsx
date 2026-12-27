"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getBusinessDepartments } from "@/lib/data/business";
import { useLang } from "@/lib/hooks/useLang";

export function BusinessNav() {
  const pathname = usePathname();
  const [lang] = useLang();
  const departments = getBusinessDepartments(lang);

  return (
    <nav className="sticky top-[68px] lg:top-[96px] z-30 bg-white border-b border-[#eeeeee]">
      <div className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20">
        <div className="mx-auto max-w-[1760px] flex items-end overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {departments.map((dept) => {
            const href = `/business/${dept.id}`;
            const isActive =
              pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={dept.id}
                href={href}
                className={`shrink-0 relative px-4 sm:px-6 py-4 text-[14px] font-semibold tracking-[-0.02em] transition-colors whitespace-nowrap border-b-2 ${
                  isActive
                    ? "border-brand text-brand"
                    : "border-transparent text-[#666666] hover:text-black"
                }`}
              >
                <span>{dept.label}</span>
                <span
                  className={`hidden sm:inline ml-2 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
                    isActive ? "text-brand" : "text-[#999999]"
                  }`}
                >
                  {dept.labelEn}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
