"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ChevronDown,
  ChevronRight,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
} from "lucide-react";

import { FactoryGlobeMap, FACTORIES } from "@/components/ui/factory-globe-map";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { translations, type Lang } from "@/lib/translations";
import { useLang } from "@/lib/hooks/useLang";
import { useAdminContent } from "@/lib/hooks/useAdminContent";
import type { GlobalSiteItem, ClientItem } from "@/lib/content-store";

/* ─── helpers ─── */

function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <h2
      className="inline-block font-semibold leading-[1.2] tracking-[-0.03em] text-black break-keep"
      style={{ fontSize: "clamp(28px, 3.6vw, 56px)" }}
    >
      {title}
      <span className="heading-accent-mark" aria-hidden="true" />
    </h2>
  );
}

function CircleCTA({
  href,
  label,
  external,
  light = false,
  isLink = false,
}: {
  href: string;
  label: string;
  external?: boolean;
  light?: boolean;
  isLink?: boolean;
}) {
  const content = (
    <>
      <span className="break-keep">{label}</span>
      <span
        className={`btn-circle-icon w-10 h-10 sm:w-11 sm:h-11 rounded-full border shrink-0 flex items-center justify-center transition-all duration-200 ${
          light ? "border-white/40 text-white" : "border-[#dddddd] text-black"
        }`}
      >
        <ArrowRight className="size-4" />
      </span>
    </>
  );

  const cls = `btn-circle-cta inline-flex items-center gap-3.5 text-[15px] sm:text-[16px] font-semibold transition-colors ${
    light ? "text-white hover:text-brand" : "text-black hover:text-brand"
  }`;

  if (isLink) {
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cls}
    >
      {content}
    </a>
  );
}

/* ─── Right-side Minimal Vertical Progress Rail ─── */

const SECTION_NAV: { id: string; labels: Record<Lang, string> }[] = [
  { id: "hero", labels: { ko: "메인", en: "Main", zh: "首页", ja: "メイン" } },
  { id: "about", labels: { ko: "비전", en: "Vision", zh: "愿景", ja: "ビジョン" } },
  { id: "solutions", labels: { ko: "사업영역", en: "Business", zh: "业务", ja: "事業" } },
  { id: "capabilities", labels: { ko: "핵심기술", en: "Tech", zh: "技术", ja: "技術" } },
  { id: "operations", labels: { ko: "글로벌거점", en: "Global", zh: "全球", ja: "グローバル" } },
  { id: "process", labels: { ko: "제조공정", en: "Process", zh: "工艺", ja: "工程" } },
  { id: "clients", labels: { ko: "고객사", en: "Clients", zh: "客户", ja: "顧客" } },
  { id: "contact", labels: { ko: "문의안내", en: "Contact", zh: "联系", ja: "問合せ" } },
];

function SectionPagination({
  activeId,
  lang,
}: {
  activeId: string;
  lang: Lang;
}) {
  const isDarkHero = activeId === "hero";
  const activeIdx = Math.max(
    0,
    SECTION_NAV.findIndex((s) => s.id === activeId)
  );
  const currentNum = String(activeIdx + 1).padStart(2, "0");
  const totalNum = String(SECTION_NAV.length).padStart(2, "0");

  return (
    <aside
      aria-label="Section pagination"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
    >
      <span
        className={`text-[11px] font-mono font-semibold tabular-nums tracking-wider transition-colors ${
          isDarkHero ? "text-white" : "text-black"
        }`}
      >
        {currentNum}
      </span>

      <div className="flex flex-col items-end gap-1">
        {SECTION_NAV.map((sec) => {
          const active = activeId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={sec.labels[lang]}
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className={`text-[11px] font-semibold whitespace-nowrap transition-opacity duration-200 ${
                  isDarkHero
                    ? "text-white/85"
                    : "text-[#666666] group-hover:text-black"
                } opacity-0 group-hover:opacity-100`}
              >
                {sec.labels[lang]}
              </span>
              <span
                className={`block w-[2px] rounded-full transition-all duration-200 ${
                  active
                    ? "h-6 bg-brand"
                    : isDarkHero
                      ? "h-3 bg-white/25 group-hover:bg-white/75"
                      : "h-3 bg-[#dddddd] group-hover:bg-black/60"
                }`}
              />
            </a>
          );
        })}
      </div>

      <span
        className={`text-[11px] font-mono tabular-nums tracking-wider transition-colors ${
          isDarkHero ? "text-white/40" : "text-[#aaaaaa]"
        }`}
      >
        {totalNum}
      </span>
    </aside>
  );
}

/* ─── HERO VIDEO — Full-Bleed Acoustic Video + Bottom Horizon Dock ─── */

const HERO_COPY: Record<Lang, { tag: string; headline: string; body: string }> =
  {
    ko: {
      tag: "Since 1991 — BUMJIN",
      headline: "고객과 범진人의 동행으로\n미래를 여는 제조 파트너",
      body: "1991년 창립 이래 전자(사운드바·스피커 ODM/OEM)부터 정밀 금형·사출, R&D, 스타트업 완제품 양산까지 원스톱 제조 솔루션을 제공합니다.",
    },
    en: {
      tag: "Since 1991 — BUMJIN",
      headline: "Your One-Stop\nManufacturing Partner",
      body: "Since 1991, Bumjin delivers vertically integrated manufacturing — from audio electronics ODM/OEM and precision molding to R&D and startup mass production.",
    },
    zh: {
      tag: "1991年创立 — 范振 (BUMJIN)",
      headline: "与客户及范振人同行\n共创未来的制造伙伴",
      body: "自1991年创立以来，范振提供涵盖音响电子ODM/OEM、精密模具与注塑、研发及初创产品量产的一站式全球制造服务。",
    },
    ja: {
      tag: "1991年創業 — 範珍 (BUMJIN)",
      headline: "顧客と範珍人の同行で\n未来を拓く製造パートナー",
      body: "1991年の創業以来、音響電子ODM/OEMから精密金型・射出成形、研究開発・スタートアップ製品量産までワンストップ製造ソリューションを提供します。",
    },
  };

const HERO_DOCK_COPY: Record<
  Lang,
  {
    capLabel: string;
    sitesValue: string;
    sitesLabel: string;
    sinceLabel: string;
    elecTitle: string;
    moldTitle: string;
    careers: string;
    location: string;
  }
> = {
  ko: {
    capLabel: "글로벌 누적 양산",
    sitesValue: "6개국 · 8거점",
    sitesLabel: "글로벌 제조 네트워크",
    sinceLabel: "원스톱 ODM / OEM",
    elecTitle: "전자사업부 · 사운드바/스피커 ODM",
    moldTitle: "금형 · 사출사업부 & 스타트업 랩",
    careers: "채용",
    location: "오시는길",
  },
  en: {
    capLabel: "Cumulative Production",
    sitesValue: "6 Countries · 8 Sites",
    sitesLabel: "Global Manufacturing",
    sinceLabel: "One-Stop ODM / OEM",
    elecTitle: "Electronics · Audio ODM/OEM",
    moldTitle: "Mold & Injection / Startup Lab",
    careers: "Careers",
    location: "Location",
  },
  zh: {
    capLabel: "累计量产规模",
    sitesValue: "6国 · 8大基地",
    sitesLabel: "全球制造网络",
    sinceLabel: "一站式 ODM / OEM",
    elecTitle: "电子事业部 · 音响 ODM/OEM",
    moldTitle: "模具 · 注塑事业部 & 初创实验室",
    careers: "招聘",
    location: "交通指南",
  },
  ja: {
    capLabel: "累計量産実績",
    sitesValue: "6カ国 · 8拠点",
    sitesLabel: "グローバル製造拠点",
    sinceLabel: "ワンストップ ODM / OEM",
    elecTitle: "電子事業部 · 音響 ODM/OEM",
    moldTitle: "金型 · 射出成形 & スタートアップラボ",
    careers: "採用",
    location: "アクセス",
  },
};

function HeroVideo({ lang }: { lang: Lang }) {
  const c = HERO_COPY[lang];
  const d = HERO_DOCK_COPY[lang];
  const heroT = translations[lang].hero;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between bg-[#0b0d12] text-white overflow-hidden"
    >
      {/* Original Background Video */}
      <video
        src="/Bumjin_Web_video_720p.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Directional dark gradient: clear left readability, open right video visibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/25 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none" />

      {/* Main Hero Copy Container */}
      <div className="relative z-10 flex-1 flex items-center mx-auto w-full max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20 pt-[112px] pb-12 lg:pt-[148px] lg:pb-16">
        <div className="min-w-0 max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-white/85 mb-5">
            <span aria-hidden="true" className="bumjin-leaf-dot" />
            <span>{c.tag}</span>
          </p>

          <h1
            className="font-bold text-white leading-[1.15] tracking-[-0.03em] mb-6 whitespace-pre-line break-keep"
            style={{ fontSize: "clamp(28px, 4.4vw, 64px)" }}
          >
            {c.headline}
          </h1>

          <p className="text-white/80 text-[15px] sm:text-[17px] lg:text-[19px] leading-[1.7] font-light max-w-xl mb-9 break-keep">
            {c.body}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <CircleCTA href="#contact" label={heroT.cta1} light />
          </div>
        </div>
      </div>

      {/* Bottom Horizon Dock (Full-Width Architectural Bar) */}
      <div className="relative z-10 w-full bg-black/55 backdrop-blur-2xl border-t border-white/15">
        <div className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            {/* Zone 1: Key Figures */}
            <div className="lg:col-span-5 py-4 sm:py-5 lg:pr-8 flex items-center justify-between sm:justify-start gap-5 sm:gap-8">
              <div className="min-w-0">
                <p className="text-[22px] sm:text-[26px] font-semibold leading-none tracking-tight tabular-nums">
                  50M<span className="text-brand">+</span>
                </p>
                <p className="text-[12px] text-white/60 mt-1.5 whitespace-nowrap">
                  {d.capLabel}
                </p>
              </div>

              <span aria-hidden="true" className="h-8 w-px bg-white/15 shrink-0" />

              <div className="min-w-0">
                <p className="text-[18px] sm:text-[22px] font-semibold leading-none tracking-tight tabular-nums whitespace-nowrap">
                  {d.sitesValue}
                </p>
                <p className="text-[12px] text-white/60 mt-1.5 whitespace-nowrap">
                  {d.sitesLabel}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="hidden sm:block h-8 w-px bg-white/15 shrink-0"
              />

              <div className="hidden sm:block min-w-0">
                <p className="text-[22px] sm:text-[26px] font-semibold leading-none tracking-tight tabular-nums">
                  1991
                </p>
                <p className="text-[12px] text-white/60 mt-1.5 whitespace-nowrap">
                  {d.sinceLabel}
                </p>
              </div>
            </div>

            {/* Zone 2: Core Divisions */}
            <div className="lg:col-span-4 py-4 sm:py-5 lg:px-8 flex flex-col justify-center gap-2.5">
              <Link
                href="/business/electronics"
                className="group flex items-center justify-between gap-3 text-[13px] sm:text-[14px] text-white/90 hover:text-brand transition-colors"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[11px] font-mono text-white/40 group-hover:text-brand transition-colors">
                    01
                  </span>
                  <span className="truncate font-medium">{d.elecTitle}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-white/50 group-hover:text-brand transition-colors" />
              </Link>
              <Link
                href="/business/molding"
                className="group flex items-center justify-between gap-3 text-[13px] sm:text-[14px] text-white/90 hover:text-brand transition-colors"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[11px] font-mono text-white/40 group-hover:text-brand transition-colors">
                    02
                  </span>
                  <span className="truncate font-medium">{d.moldTitle}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-white/50 group-hover:text-brand transition-colors" />
              </Link>
            </div>

            {/* Zone 3: Resources & Quick Utilities */}
            <div className="lg:col-span-3 py-4 sm:py-5 lg:pl-8 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1 sm:flex-initial">
                <a
                  href="https://drive.google.com/file/d/1AgTHbT-8cOA8aY0oUcxPmB6OSDs0g3Fw/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-brand px-3.5 h-[40px] text-[12px] sm:text-[13px] font-medium transition-colors whitespace-nowrap"
                >
                  <span>Brochure</span>
                  <Download className="size-3.5 shrink-0" />
                </a>
                <a
                  href="https://drive.google.com/file/d/1OMeKEWeAUa3uC3UYUXJz3uirCXcg57UE/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-brand px-3.5 h-[40px] text-[12px] sm:text-[13px] font-medium transition-colors whitespace-nowrap"
                >
                  <span>CES 2025</span>
                  <Download className="size-3.5 shrink-0" />
                </a>
              </div>

              <div className="flex lg:flex-col items-center lg:items-end gap-3 lg:gap-1 text-[12px] text-white/65 shrink-0">
                <a
                  href="https://bumjin.career.greetinghr.com/ko/home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>{d.careers}</span>
                  <ArrowUpRight className="size-3 shrink-0" />
                </a>
                <Link
                  href="/company#location"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap"
                >
                  <MapPin className="size-3 shrink-0" />
                  <span>{d.location}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── COMPANY / VISION (OCI 3-Column Editorial) ─── */

function CompanySection({ lang }: { lang: Lang }) {
  const t = translations[lang].company;

  return (
    <section
      id="about"
      className="bg-white py-20 lg:py-28 border-b border-[#eeeeee]"
    >
      <div className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20">
        <div className="mx-auto max-w-[1760px]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
            <FadeIn className="min-w-0">
              <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#999999] mb-3">
                {t.label}
              </p>
              <SectionHeading title={t.heading} />
              <p className="mt-2 text-[20px] sm:text-[24px] font-semibold text-brand break-keep">
                {t.headingAccent}
              </p>
            </FadeIn>

            <FadeIn delay={0.08} className="lg:col-span-2 min-w-0 space-y-8">
              <p className="text-black text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.75] font-light break-keep">
                {t.body}
              </p>
              <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                <CircleCTA href="#contact" label={t.inquiryLink} />
                <CircleCTA
                  href="/company"
                  label={translations[lang].business.more}
                  isLink
                />
              </div>
            </FadeIn>
          </div>

          {/* Responsive 5-Stat Grid (zero text overlap on mobile/tablet/desktop) */}
          <div className="mt-14 lg:mt-20 border-t-2 border-black pt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8">
            {t.stats.map((s, i) => (
              <FadeIn
                key={s.label}
                delay={i * 0.04}
                className="min-w-0 border-b sm:border-b-0 lg:border-r lg:last:border-r-0 border-[#eeeeee] pb-5 sm:pb-0 lg:pr-6"
              >
                <p
                  className="font-light text-black leading-none tracking-tight"
                  style={{ fontSize: "clamp(26px, 3vw, 46px)" }}
                >
                  {s.value}
                </p>
                <p className="text-[14px] font-semibold text-black mt-3 break-keep">
                  {s.label}
                </p>
                {s.sub && (
                  <p className="text-[12px] text-[#999999] mt-1 break-keep">
                    {s.sub}
                  </p>
                )}
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── BUSINESS AREAS (Staggered Interactive Cards) ─── */

const BUSINESS_LINKS = [
  "/business/electronics",
  "/business/molding",
  "/company#affiliate-2",
  "/business/startup",
];

const BUSINESS_DETAILS: Record<
  Lang,
  { highlights: string[]; tags: string[] }[]
> = {
  ko: [
    {
      highlights: [
        "11.1.4ch Dolby Atmos 사운드바 · AV 리시버 양산",
        "SMD 7라인(월 230M pcs) · 80% 자동화 생산라인",
        "스피커 드라이버 연 6,000만 개 자체 생산 CAPA",
      ],
      tags: ["#DolbyAtmos", "#SMD 7라인", "#연6,000만드라이버"],
    },
    {
      highlights: [
        "금형연구소 연 300벌 제작 · 리드타임 25~60일",
        "160T~3,200T 초대형 TOC 사출기 80대 (한·멕·헝)",
        "E-MOLD 고광택 · 3D 냉각 코어 · 반도체 FOUP",
      ],
      tags: ["#최대3,200T", "#사출기80대", "#E-MOLD"],
    },
    {
      highlights: [
        "1~5F 멀티미디어연구소 · 완전무향실 · Klippel 계측",
        "Audio SoC SW · HDMI 2.1 · Fine Box/Abaqus 해석",
        "독자 무선 오디오 브랜드 TONN 기획·개발",
      ],
      tags: ["#완전무향실", "#AudioSoC", "#TONN"],
    },
    {
      highlights: [
        "개발투자 검토 → 제품설계 → 금형·사출 → 완제품 양산",
        "IoT·AI 스마트 가전 및 하드웨어 스타트업 전담 지원",
        "웨이븐 공기청정기·스마트 우산 등 다수 양산 성공",
      ],
      tags: ["#OneStop턴키", "#IoT·AI", "#양산지원"],
    },
  ],
  en: [
    {
      highlights: [
        "11.1.4ch Dolby Atmos soundbars & Hi-Fi AV receivers",
        "7 SMT lines (230M pcs/mo) · 80% automated assembly",
        "60M speaker drivers/yr in-house production capacity",
      ],
      tags: ["#DolbyAtmos", "#7SMTLines", "#60MDrivers"],
    },
    {
      highlights: [
        "300 precision molds/yr · 25–60 day lead time",
        "80 injection machines (160T–3,200T TOC) across 3 hubs",
        "E-MOLD high-gloss, 3D cooling cores & semiconductor FOUP",
      ],
      tags: ["#UpTo3200T", "#80Machines", "#EMOLD"],
    },
    {
      highlights: [
        "Dedicated Multimedia R&D · Full anechoic & Klippel lab",
        "In-house Audio SoC SW, HDMI 2.1 & Abaqus simulation",
        "Proprietary wireless audio brand TONN",
      ],
      tags: ["#AnechoicLab", "#AudioSoC", "#TONN"],
    },
    {
      highlights: [
        "Investment review → design → tooling → mass production",
        "Dedicated manufacturing partner for IoT & AI startups",
        "Proven track record from prototype to global shipment",
      ],
      tags: ["#OneStopTurnkey", "#IoT_AI", "#StartupLab"],
    },
  ],
  zh: [
    {
      highlights: [
        "11.1.4ch Dolby Atmos 条形音箱与 Hi-Fi AV 功放量产",
        "7条 SMT 产线（月2.3亿点）· 80% 自动化组装",
        "年产 6,000 万扬声器单元自研产能",
      ],
      tags: ["#DolbyAtmos", "#SMT7产线", "#6000万单元"],
    },
    {
      highlights: [
        "精密模具年产 300 套 · 交期 25~60 天",
        "160T~3,200T 大型 TOC 注塑机 80 台（韩·墨·匈）",
        "E-MOLD 高光注塑 · 3D 冷却模仁 · 半导体 FOUP",
      ],
      tags: ["#3200T注塑", "#80台设备", "#EMOLD"],
    },
    {
      highlights: [
        "多媒体研发中心 · 全消声室 · Klippel 精密测量",
        "Audio SoC 软件 · HDMI 2.1 · 声学仿真自研",
        "自有无线音频品牌 TONN",
      ],
      tags: ["#全消声室", "#AudioSoC", "#TONN"],
    },
    {
      highlights: [
        "开发投资 → 产品设计 → 模具注塑 → 整机量产",
        "专注 IoT·AI 智能硬件初创企业一站式量产",
        "多款智能净化器与穿戴设备成功量产案例",
      ],
      tags: ["#一站式量产", "#IoT_AI", "#初创支持"],
    },
  ],
  ja: [
    {
      highlights: [
        "11.1.4ch Dolby Atmos サウンドバー・AVレシーバー量産",
        "SMD 7ライン（月2.3億pcs）・80% 自動化ライン",
        "スピーカードライバー年6,000万個の自社生産体制",
      ],
      tags: ["#DolbyAtmos", "#SMD7ライン", "#年6000万個"],
    },
    {
      highlights: [
        "金型研究所 年300型製作・納期25〜60日",
        "160T〜3,200T 大型TOC射出機80台（韓・墨・洪）",
        "E-MOLD高光沢・3D冷却コア・半導体FOUP対応",
      ],
      tags: ["#最大3200T", "#射出機80台", "#EMOLD"],
    },
    {
      highlights: [
        "マルチメディアR&D・完全無響室・Klippel精密計測",
        "Audio SoC SW・HDMI 2.1・音響シミュレーション自社開発",
        "自社ワイヤレスオーディオブランド TONN",
      ],
      tags: ["#完全無響室", "#AudioSoC", "#TONN"],
    },
    {
      highlights: [
        "開発投資検討 → 設計 → 金型・射出 → 完成品量産",
        "IoT・AIハードウェアスタートアップ専任支援",
        "スマート家電など多数の量産化実績",
      ],
      tags: ["#ワンストップ", "#IoT_AI", "#量産支援"],
    },
  ],
};

function BusinessSection({ lang }: { lang: Lang }) {
  const t = translations[lang].business;
  const details = BUSINESS_DETAILS[lang];
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section
      id="solutions"
      className="bg-white py-20 lg:py-28 border-b border-[#eeeeee]"
    >
      <div className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20">
        <div className="mx-auto max-w-[1760px]">
          {/* 3-Column Header */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
            <FadeIn className="min-w-0">
              <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#999999] mb-3">
                {t.label}
              </p>
              <SectionHeading title={t.heading} />
            </FadeIn>

            <FadeIn delay={0.08} className="lg:col-span-2 min-w-0 space-y-6">
              <p className="text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.7] font-light text-black break-keep">
                {t.subtitle}
              </p>
              <CircleCTA href="/business" label={t.more} isLink />
            </FadeIn>
          </div>

          {/* Responsive Staggered Grid */}
          <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {t.areas.map((area, i) => {
              const isActive = activeIdx === i;
              const detail = details[i];
              const offsetClass =
                i === 0
                  ? "lg:col-start-2"
                  : i === 1
                    ? "lg:col-start-3"
                    : i === 2
                      ? "lg:col-start-1"
                      : "lg:col-start-2";

              return (
                <div
                  key={area.label}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveIdx(isActive ? -1 : i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIdx(isActive ? -1 : i);
                    }
                  }}
                  className={`${offsetClass} min-w-0 min-h-[280px] lg:min-h-[360px] p-7 sm:p-9 flex flex-col justify-between cursor-pointer transition-all duration-300 border ${
                    isActive
                      ? "bg-[#15171c] text-white border-[#15171c]"
                      : "bg-[#f7f7f7] text-black border-[#eeeeee] hover:border-black/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <span
                        className={`block text-[12px] font-bold tracking-[0.14em] mb-2 tabular-nums ${
                          isActive ? "text-brand" : "text-[#999999]"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3
                        className={`text-[22px] sm:text-[26px] xl:text-[30px] leading-[1.25] tracking-[-0.02em] break-keep ${
                          isActive
                            ? "font-semibold text-white"
                            : "font-light text-black"
                        }`}
                      >
                        {area.title}
                      </h3>
                      <p
                        className={`text-[12px] uppercase tracking-[0.1em] mt-2 ${
                          isActive ? "text-white/55" : "text-[#999999]"
                        }`}
                      >
                        {area.titleSub}
                      </p>
                    </div>

                    <span
                      className={`w-11 h-11 rounded-full border shrink-0 flex items-center justify-center transition-colors ${
                        isActive
                          ? "bg-brand border-brand text-white"
                          : "border-[#cccccc] text-black"
                      }`}
                    >
                      {isActive ? (
                        <Minus className="size-4" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </span>
                  </div>

                  {isActive ? (
                    <div className="mt-6 space-y-5">
                      <p className="text-[14px] leading-[1.65] font-light text-white/80 break-keep">
                        {area.desc}
                      </p>

                      {detail && (
                        <ul className="space-y-2 border-t border-white/15 pt-4">
                          {detail.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2 text-[13px] text-white/95 leading-snug break-keep"
                            >
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <div className="flex flex-wrap gap-1.5">
                          {detail?.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 text-[11px] font-medium border border-white/25 text-white/85"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={BUSINESS_LINKS[i] ?? "/business"}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[13px] font-semibold text-brand hover:text-white transition-colors whitespace-nowrap"
                        >
                          <span>{t.more}</span>
                          <ArrowUpRight className="size-4" />
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-8 pt-5 border-t border-[#e5e5e5] flex items-center justify-between gap-3">
                      <span className="text-[12px] text-[#777777] font-medium truncate">
                        {detail?.tags.join("  ")}
                      </span>
                      <span className="text-[12px] font-semibold text-black shrink-0">
                        {lang === "ko" ? "상세 보기 +" : "Expand +"}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CAPABILITIES (OCI ESG-Style Interactive Category Tabs) ─── */

function TechnologySection({ lang }: { lang: Lang }) {
  const t = translations[lang].technology;
  const [tab, setTab] = useState<"acoustic" | "manufacturing" | "certification">(
    "acoustic"
  );

  const pillars: {
    key: "acoustic" | "manufacturing" | "certification";
    title: string;
  }[] = [
    { key: "acoustic", title: t.tabs.acoustic },
    { key: "manufacturing", title: t.tabs.manufacturing },
    { key: "certification", title: t.tabs.certification },
  ];

  const items = t.items.filter((c) => c.category === tab);

  return (
    <section
      id="capabilities"
      className="bg-white py-20 lg:py-28 border-b border-[#eeeeee]"
    >
      <div className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20">
        <div className="mx-auto max-w-[1760px]">
          <FadeIn>
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#999999] mb-3">
              {t.label}
            </p>
            <SectionHeading title={t.heading} />
          </FadeIn>

          {/* OCI ESG Split: Col 1 Large Category Tabs, Col 2-3 Capability Cards */}
          <div className="mt-10 lg:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start">
            <div className="flex flex-wrap lg:flex-col gap-x-6 gap-y-3 pb-6 lg:pb-0 border-b lg:border-b-0 border-[#eeeeee]">
              {pillars.map((p, idx) => {
                const active = tab === p.key;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setTab(p.key)}
                    className={`text-left transition-colors flex items-baseline gap-3 ${
                      active
                        ? "text-brand font-semibold"
                        : "text-[#999999] font-light hover:text-black"
                    }`}
                    style={{ fontSize: "clamp(20px, 2.2vw, 34px)" }}
                  >
                    <span className="text-[13px] font-bold tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="break-keep">{p.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {items.map((cap, idx) => (
                <div
                  key={cap.id}
                  className="border border-[#eeeeee] bg-[#f7f7f7] p-6 sm:p-8 flex flex-col justify-between min-w-0"
                >
                  <div>
                    <span className="inline-block text-[12px] font-bold text-brand mb-3 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-[18px] sm:text-[20px] font-semibold text-black mb-3 leading-snug break-keep">
                      {cap.title}
                    </h3>
                    <p className="text-[14px] text-[#555555] leading-[1.7] font-light break-keep">
                      {cap.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── GLOBAL OPERATIONS (OCI 3-Column Split + FactoryGlobeMap) ─── */

function GlobalSection({
  lang,
  globalSites,
}: {
  lang: Lang;
  globalSites?: GlobalSiteItem[] | null;
}) {
  const t = translations[lang].global;
  const locations =
    globalSites && globalSites.length > 0 ? globalSites : t.locations;
  const [selectedFactoryId, setSelectedFactoryId] = useState<string | null>(null);

  return (
    <section
      id="operations"
      className="bg-white py-20 lg:py-28 border-b border-[#eeeeee]"
    >
      <div className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20">
        <div className="mx-auto max-w-[1760px]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14 items-start">
            <div className="min-w-0">
              <FadeIn>
                <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#999999] mb-3">
                  {t.label}
                </p>
                <SectionHeading title={t.heading} />
                <p className="mt-2 text-[20px] sm:text-[24px] font-semibold text-brand break-keep">
                  {t.headingAccent}
                </p>
                <p className="mt-5 text-[#555555] text-[15px] sm:text-[16px] leading-[1.7] font-light break-keep">
                  {t.subtitle}
                </p>
              </FadeIn>

              {/* Clickable Facility Rows synced with Globe */}
              <div className="mt-8 border-t border-[#eeeeee] divide-y divide-[#eeeeee]">
                {locations.map((loc, i) => {
                  const factoryId = FACTORIES[i]?.id ?? null;
                  const isSelected =
                    factoryId !== null && selectedFactoryId === factoryId;
                  return (
                    <button
                      type="button"
                      key={i}
                      onClick={() =>
                        setSelectedFactoryId(isSelected ? null : factoryId)
                      }
                      className={`w-full text-left py-3.5 px-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 transition-colors ${
                        isSelected ? "bg-[#f7f7f7]" : "hover:bg-[#fafafa]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            isSelected || loc.type === "hq"
                              ? "bg-brand"
                              : "bg-black"
                          }`}
                        />
                        <span
                          className={`text-[14px] font-semibold break-keep ${
                            isSelected ? "text-brand" : "text-black"
                          }`}
                        >
                          {loc.city}
                        </span>
                      </div>
                      <span className="text-[12px] text-[#666666] sm:text-right pl-4 sm:pl-0 break-keep">
                        {loc.role}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <FadeIn
              delay={0.1}
              className="lg:col-span-2 w-full min-w-0 border border-[#eeeeee] bg-[#f7f7f7] p-3 sm:p-5"
            >
              <FactoryGlobeMap
                mapHint={t.mapHint}
                lang={lang}
                selectedFactoryId={selectedFactoryId}
                onSelectFactory={setSelectedFactoryId}
              />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── PROCESS (OCI Split Carousel + Responsive Stepper) ─── */

function ProcessSection({ lang }: { lang: Lang }) {
  const t = translations[lang].process;
  const [activeIdx, setActiveIdx] = useState(0);
  const current = t.steps[activeIdx] ?? t.steps[0];

  const handlePrev = () =>
    setActiveIdx((prev) => (prev === 0 ? t.steps.length - 1 : prev - 1));
  const handleNext = () =>
    setActiveIdx((prev) => (prev === t.steps.length - 1 ? 0 : prev + 1));

  return (
    <section
      id="process"
      className="bg-white py-20 lg:py-28 border-b border-[#eeeeee]"
    >
      <div className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20">
        <div className="mx-auto max-w-[1760px]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-end">
            <FadeIn className="min-w-0">
              <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#999999] mb-3">
                {t.label}
              </p>
              <SectionHeading title={t.heading} />
            </FadeIn>

            <div className="lg:col-span-2 flex flex-wrap items-center justify-between gap-4">
              <CircleCTA href="#contact" label={t.cta} />
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous step"
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#dddddd] flex items-center justify-center text-black hover:bg-brand hover:border-brand hover:text-white transition-colors"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next step"
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#dddddd] flex items-center justify-center text-black hover:bg-brand hover:border-brand hover:text-white transition-colors"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Step Selector */}
            <div className="divide-y divide-[#eeeeee] border-y border-[#eeeeee]">
              {t.steps.map((step, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full py-4 px-3 flex items-center justify-between gap-3 text-left transition-colors ${
                      active ? "bg-[#f7f7f7]" : "hover:bg-[#fafafa]"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`text-[13px] font-bold tabular-nums shrink-0 ${
                          active ? "text-brand" : "text-[#999999]"
                        }`}
                      >
                        {step.step}
                      </span>
                      <span
                        className={`text-[15px] break-keep ${
                          active
                            ? "font-semibold text-black"
                            : "font-light text-[#666666]"
                        }`}
                      >
                        {step.title}
                      </span>
                    </div>
                    {active && <span className="w-2 h-2 bg-brand shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Active Split Detail Card */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-12 border border-[#eeeeee] min-h-[320px]">
              <div className="md:col-span-5 bg-[#0b0d12] text-white p-7 sm:p-9 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold tracking-[0.15em] uppercase text-white/60">
                    STEP {current.step} / 0{t.steps.length}
                  </span>
                  <span aria-hidden="true" className="bumjin-leaf-dot" />
                </div>
                <p className="text-[64px] sm:text-[84px] font-light leading-none tracking-tight my-6">
                  {current.step}
                </p>
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-brand">
                  {current.titleEn}
                </p>
              </div>

              <div className="md:col-span-7 bg-white p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <h3 className="text-[24px] sm:text-[30px] font-semibold text-black leading-[1.3] tracking-[-0.02em] break-keep">
                    {current.title}
                  </h3>
                  <p className="mt-5 text-[15px] sm:text-[17px] leading-[1.7] font-normal text-black break-keep">
                    {current.body}
                  </p>
                  <p className="mt-4 text-[14px] leading-[1.7] font-light text-[#666666] break-keep">
                    {current.detail}
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-[#eeeeee]">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-black hover:text-brand transition-colors"
                  >
                    <span>{t.cta}</span>
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CLIENTS (OCI IR 3-Column Dashboard + Real Client Logos) ─── */

const CLIENT_PARTNERS = [
  { name: "SAMSUNG", img: "/images/clients/samsung.png", width: 168, height: 30 },
  { name: "DENON", img: "/images/clients/denon.png", width: 144, height: 34 },
  { name: "YAMAHA", img: "/images/clients/yamaha.png", width: 148, height: 37 },
  {
    name: "Linkplay Technology Inc.",
    img: "/images/clients/linkplay.png",
    width: 176,
    height: 36,
  },
];

function ClientsSection({
  lang,
  clients,
  images,
}: {
  lang: Lang;
  clients?: ClientItem[] | null;
  images?: Record<string, string>;
}) {
  const t = translations[lang].clients;
  const hasAdminClients = clients && clients.length > 0;

  const baseItems = hasAdminClients
    ? clients!.map((c) => {
        const defaultMatch = CLIENT_PARTNERS.find(
          (p) =>
            p.name.toLowerCase().includes(c.id.toLowerCase()) ||
            c.name.toLowerCase().includes(p.name.split(" ")[0].toLowerCase())
        );
        return {
          key: c.id,
          img: images?.[c.id] ?? defaultMatch?.img,
          name: c.name,
          width: defaultMatch?.width ?? 160,
          height: defaultMatch?.height ?? 36,
        };
      })
    : CLIENT_PARTNERS.map((c) => ({
        key: c.name,
        img: c.img,
        name: c.name,
        width: c.width,
        height: c.height,
      }));

  const halfTrack = [...baseItems, ...baseItems, ...baseItems];

  return (
    <section
      id="clients"
      className="bg-white py-20 lg:py-28 border-b border-[#eeeeee]"
    >
      <div className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20">
        <div className="mx-auto max-w-[1760px]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
            <FadeIn className="min-w-0">
              <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#999999] mb-3">
                {t.label}
              </p>
              <SectionHeading title={t.heading} />
              <p className="mt-2 text-[18px] sm:text-[22px] font-semibold text-brand break-keep">
                {t.headingAccent}
              </p>
            </FadeIn>

            <div className="lg:col-span-2 space-y-8 min-w-0">
              <p className="text-[16px] sm:text-[18px] leading-[1.7] font-light text-black break-keep">
                {t.subtitle}
              </p>

              {/* 3 Key Partner Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {t.stats.map((item) => (
                  <div
                    key={item.label}
                    className="border-t-2 border-black pt-4 min-w-0"
                  >
                    <p
                      className="font-light text-black leading-none"
                      style={{ fontSize: "clamp(26px, 2.8vw, 40px)" }}
                    >
                      {item.value}
                    </p>
                    <p className="text-[13px] text-[#666666] mt-2 break-keep">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Continuous Client Logo Marquee */}
      <div className="mt-14 relative bg-[#f7f7f7] border-y border-[#eeeeee] overflow-hidden py-8 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#f7f7f7] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#f7f7f7] to-transparent z-10"
        />

        <div className="animate-client-marquee items-center">
          {[0, 1].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center shrink-0">
              {halfTrack.map((c, idx) => (
                <div
                  key={`${loopIdx}-${c.key}-${idx}`}
                  className="flex items-center justify-center px-8 sm:px-14 shrink-0"
                >
                  {c.img ? (
                    <Image
                      src={c.img}
                      alt={c.name}
                      width={c.width}
                      height={c.height}
                      className="h-7 sm:h-9 w-auto object-contain select-none"
                    />
                  ) : (
                    <span className="text-[16px] font-bold tracking-[0.12em] text-black whitespace-nowrap">
                      {c.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT (OCI Section 7 Cards + Sharp Inquiry Form) ─── */

function FormField({
  label,
  id,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="block text-black text-[12px] font-semibold mb-2"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full h-11 bg-white border border-[#dddddd] text-black text-[14px] px-4 focus:outline-none focus:border-black transition-colors placeholder:text-[#999999]"
      />
    </div>
  );
}

function ContactSection({ lang }: { lang: Lang }) {
  const t = translations[lang].contact;
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [ndaAccepted, setNdaAccepted] = useState(false);

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);
    setSubmitting(true);

    const form = e.currentTarget;
    const fd = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: String(fd.get("fname") || ""),
          lastName: String(fd.get("lname") || ""),
          company: String(fd.get("company") || ""),
          email: String(fd.get("email") || ""),
          phone: String(fd.get("phone") || ""),
          category: String(fd.get("category") || ""),
          brief: String(fd.get("brief") || ""),
          ndaAccepted,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSubmitError(
          data.error ||
            (lang === "ko"
              ? "문의 접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요."
              : "Failed to submit your inquiry. Please try again.")
        );
        return;
      }
      form.reset();
      setNdaAccepted(false);
      setSubmitted(true);
    } catch {
      setSubmitError(
        lang === "ko"
          ? "네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요."
          : "Network error. Please try again later."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20">
        <div className="mx-auto max-w-[1760px]">
          <FadeIn>
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#999999] mb-3">
              {t.label}
            </p>
            <SectionHeading title={`${t.heading} ${t.headingAccent}`} />
          </FadeIn>

          {/* OCI 3-Column Equal Inquiry Cards */}
          <div className="mt-10 lg:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8">
            <a
              href="mailto:odm_sales@bumjin.net"
              className="group border border-[#eeeeee] p-7 flex items-center justify-between gap-4 hover:border-brand transition-colors min-w-0"
            >
              <div className="min-w-0">
                <h3 className="text-[18px] font-semibold text-black group-hover:text-brand mb-2">
                  {lang === "ko" ? "비즈니스 이메일" : "Business Inquiry"}
                </h3>
                <p className="text-[14px] text-[#666666] break-all">
                  odm_sales@bumjin.net
                </p>
              </div>
              <div className="w-14 h-14 shrink-0 bg-[#f7f7f7] group-hover:bg-brand-tint flex items-center justify-center transition-colors">
                <Mail className="size-6 text-brand stroke-[1.5]" />
              </div>
            </a>

            <div className="border border-[#eeeeee] p-7 flex items-center justify-between gap-4 min-w-0">
              <div className="min-w-0">
                <h3 className="text-[18px] font-semibold text-black mb-2">
                  {lang === "ko" ? "대표전화" : "Direct Phone"}
                </h3>
                <div className="text-[13px] text-[#666666] space-y-1">
                  {t.phones.map((p) => (
                    <p key={p.dept} className="break-keep">
                      <span className="text-[#999999] mr-2">{p.dept}</span>
                      {p.num}
                    </p>
                  ))}
                </div>
              </div>
              <div className="w-14 h-14 shrink-0 bg-[#f7f7f7] flex items-center justify-center">
                <Phone className="size-6 text-brand stroke-[1.5]" />
              </div>
            </div>

            <a
              href="https://bumjin.career.greetinghr.com/ko/home"
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-[#eeeeee] p-7 flex items-center justify-between gap-4 hover:border-brand transition-colors min-w-0"
            >
              <div className="min-w-0">
                <h3 className="text-[18px] font-semibold text-black group-hover:text-brand mb-2">
                  {lang === "ko" ? "인재채용 안내" : "Careers"}
                </h3>
                <p className="text-[14px] text-[#666666] break-keep">
                  {t.address}
                </p>
              </div>
              <div className="w-14 h-14 shrink-0 bg-[#f7f7f7] group-hover:bg-brand-tint flex items-center justify-center transition-colors">
                <ExternalLink className="size-6 text-brand stroke-[1.5]" />
              </div>
            </a>
          </div>

          {/* 3-Column Split: NDA + Downloads Left, Form Right */}
          <div className="mt-14 pt-14 border-t border-[#eeeeee] grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
            <div className="space-y-6 min-w-0">
              <p className="text-[15px] sm:text-[16px] leading-[1.7] font-light text-[#333333] break-keep">
                {t.subtitle}
              </p>

              <div className="flex flex-col gap-2.5">
                <a
                  href="https://drive.google.com/file/d/1AgTHbT-8cOA8aY0oUcxPmB6OSDs0g3Fw/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-5 py-3.5 bg-[#f7f7f7] border border-[#eeeeee] text-black text-[13px] font-semibold hover:bg-brand hover:text-white hover:border-brand transition-colors"
                >
                  <span>Brochure Download</span>
                  <Download className="size-4 shrink-0" />
                </a>
                <a
                  href="https://drive.google.com/file/d/1OMeKEWeAUa3uC3UYUXJz3uirCXcg57UE/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-5 py-3.5 bg-[#f7f7f7] border border-[#eeeeee] text-black text-[13px] font-semibold hover:bg-brand hover:text-white hover:border-brand transition-colors"
                >
                  <span>CES2025 Catalogue</span>
                  <Download className="size-4 shrink-0" />
                </a>
              </div>

              <div className="p-6 border border-[#eeeeee] bg-[#f7f7f7]">
                <p className="text-[11px] text-brand font-bold tracking-[0.18em] uppercase mb-2">
                  NDA POLICY
                </p>
                <p className="text-[#555555] text-[13px] leading-[1.7] break-keep">
                  {t.ndaBox}
                </p>
              </div>
            </div>

            <div className="lg:col-span-2 min-w-0">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-20 px-6 border border-[#eeeeee] bg-[#f7f7f7]">
                  <div className="w-14 h-14 rounded-full bg-brand text-white flex items-center justify-center mb-5">
                    <BadgeCheck className="size-7" />
                  </div>
                  <h3 className="text-[24px] font-semibold text-black mb-2">
                    {t.form.successTitle}
                  </h3>
                  <p className="text-[#555555] text-[14px] leading-relaxed max-w-sm">
                    {t.form.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-[13px] font-semibold text-black border border-[#dddddd] bg-white hover:border-black px-5 py-2.5 transition-colors"
                  >
                    {lang === "ko" ? "추가 문의 작성하기" : "Send Another Inquiry"}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  className="space-y-5 bg-white border border-[#eeeeee] p-6 sm:p-9"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      label={t.form.firstName}
                      id="fname"
                      placeholder={t.form.firstNamePlaceholder}
                      required
                    />
                    <FormField
                      label={t.form.lastName}
                      id="lname"
                      placeholder={t.form.lastNamePlaceholder}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      label={t.form.company}
                      id="company"
                      placeholder={lang === "ko" ? "(주)파트너사" : "Company Name"}
                      required
                    />
                    <FormField
                      label={t.form.email}
                      id="email"
                      type="email"
                      placeholder="example@company.com"
                      required
                    />
                  </div>
                  <FormField
                    label={t.form.phone}
                    id="phone"
                    type="tel"
                    placeholder="+82 10 1234 5678"
                  />

                  <div>
                    <label
                      htmlFor="category"
                      className="block text-black text-[12px] font-semibold mb-2"
                    >
                      {t.form.category}
                    </label>
                    <select
                      id="category"
                      name="category"
                      className="w-full h-11 bg-white border border-[#dddddd] text-black text-[14px] px-4 focus:outline-none focus:border-black transition-colors"
                      required
                    >
                      <option value="">{t.form.categoryPlaceholder}</option>
                      <option value="electronics">
                        {lang === "ko"
                          ? "전자부문 (사운드바 · 스피커 ODM/OEM)"
                          : "Electronics (Audio ODM/OEM)"}
                      </option>
                      <option value="molding">
                        {lang === "ko"
                          ? "금형 · 성형부문 (정밀금형 · 사출성형)"
                          : "Mold & Molding"}
                      </option>
                      <option value="rnd">
                        {lang === "ko"
                          ? "자사브랜드 · R&D 협력"
                          : "Own Brand & R&D"}
                      </option>
                      <option value="startup">
                        {lang === "ko"
                          ? "스타트업부문 (개발·양산 지원)"
                          : "Startup Support"}
                      </option>
                      <option value="other">
                        {lang === "ko" ? "기타 일반문의" : "General Inquiry"}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="brief"
                      className="block text-black text-[12px] font-semibold mb-2"
                    >
                      {t.form.brief}
                    </label>
                    <textarea
                      id="brief"
                      name="brief"
                      rows={4}
                      placeholder={t.form.briefPlaceholder}
                      className="w-full bg-white border border-[#dddddd] text-black text-[14px] p-4 focus:outline-none focus:border-black transition-colors resize-none placeholder:text-[#999999]"
                      required
                    />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={ndaAccepted}
                      onChange={(e) => setNdaAccepted(e.target.checked)}
                      required
                      className="mt-1 w-4 h-4 accent-brand shrink-0"
                    />
                    <span className="text-[#555555] text-[13px] leading-relaxed break-keep">
                      {t.form.ndaCheck}
                    </span>
                  </label>

                  {submitError && (
                    <div className="p-3.5 text-[13px] bg-red-50 border border-red-200 text-red-700">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 text-[14px] font-semibold text-white bg-brand hover:bg-brand-hover py-4 transition-colors disabled:opacity-60"
                  >
                    <span>
                      {submitting
                        ? lang === "ko"
                          ? "문의 전송 중..."
                          : "Sending..."
                        : t.form.submit}
                    </span>
                    <ChevronRight className="size-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER (OCI White Editorial Footer + Original Bumjin Icon) ─── */

function Footer({ lang }: { lang: Lang }) {
  const t = translations[lang].footer;
  const [familyOpen, setFamilyOpen] = useState(false);

  return (
    <footer className="bg-white border-t border-[#eeeeee]">
      <div className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20 py-10 lg:py-12">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          {/* Left: Original Bumjin Icon + Affiliate Info */}
          <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12 min-w-0">
            <Link href="/" className="shrink-0">
              <Image
                src="/bumjin%20icon.jpg"
                alt="Bumjin Electronics"
                width={150}
                height={44}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <div className="space-y-4 text-[13px] text-[#666666] min-w-0">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-black font-semibold mb-1">
                    {lang === "ko"
                      ? "범진전자(주)"
                      : "Bumjin Electronics Co., Ltd."}
                  </p>
                  <p className="text-[12px] leading-relaxed break-keep">
                    {lang === "ko"
                      ? "경기도 수원시 권선구 산업로 155번길 217(고색동)"
                      : "217, Saneop-ro 155beon-gil, Suwon-si"}
                    <br />
                    TEL. 031-493-9415
                  </p>
                </div>
                <div>
                  <p className="text-black font-semibold mb-1">
                    {lang === "ko" ? "범진아이엔디(주)" : "Bumjin I&D Co., Ltd."}
                  </p>
                  <p className="text-[12px] leading-relaxed break-keep">
                    {lang === "ko"
                      ? "경기도 수원시 권선구 산업로 174-14 (고색동)"
                      : "174-14, Saneop-ro, Gwonseon-gu, Suwon-si"}
                    <br />
                    TEL. 031-676-1461
                  </p>
                </div>
                <div>
                  <p className="text-black font-semibold mb-1">
                    {lang === "ko" ? "범진시엔엘(주)" : "Bumjin C&L Co., Ltd."}
                  </p>
                  <p className="text-[12px] leading-relaxed break-keep">
                    {lang === "ko"
                      ? "경기도 수원시 권선구 산업로 155번길 217(고색동)"
                      : "217, Saneop-ro 155beon-gil, Suwon-si"}
                    <br />
                    TEL. 031-493-9415
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#eeeeee] text-[12px]">
                <a
                  href="#contact"
                  className="text-black font-semibold underline underline-offset-4 hover:text-brand"
                >
                  {lang === "ko" ? "개인정보처리방침 · NDA" : "Privacy & NDA"}
                </a>
                <Link
                  href="/ethics"
                  className="text-black font-semibold underline underline-offset-4 hover:text-brand"
                >
                  {lang === "ko" ? "윤리경영 · 사이버 신문고" : "Ethics & Hotline"}
                </Link>
                <span className="text-[#999999]">
                  © {new Date().getFullYear()} {t.copyright}
                </span>
              </div>
            </div>
          </div>

          {/* Right: OCI-Style 240px Bottom-Bordered Upward Family Site Dropdown */}
          <div className="relative w-full sm:w-[240px] shrink-0">
            <button
              type="button"
              onClick={() => setFamilyOpen(!familyOpen)}
              className="w-full h-11 border-b border-[#eeeeee] flex items-center justify-between text-[14px] font-semibold text-black hover:text-brand transition-colors"
            >
              <span>{lang === "ko" ? "계열사 · 패밀리 사이트" : "Family Site"}</span>
              <ChevronDown
                className={`size-4 transition-transform ${
                  familyOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {familyOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-1 bg-white border border-[#eeeeee] shadow-lg py-2 z-20">
                {[
                  {
                    label: lang === "ko" ? "범진전자" : "Bumjin Electronics",
                    href: "/company#affiliate-0",
                  },
                  {
                    label: lang === "ko" ? "범진IND" : "Bumjin I&D",
                    href: "/company#affiliate-1",
                  },
                  {
                    label: lang === "ko" ? "범진C&L" : "Bumjin C&L",
                    href: "/company#affiliate-2",
                  },
                  {
                    label: "Groupware",
                    href: "http://grw.bumjin.net",
                    external: true,
                  },
                  {
                    label: "Bumjin Recruit",
                    href: "https://bumjin.career.greetinghr.com/ko/home",
                    external: true,
                  },
                ].map((item) =>
                  item.external ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setFamilyOpen(false)}
                      className="flex items-center justify-between px-4 py-2.5 text-[13px] text-[#333333] hover:bg-[#f7f7f7] hover:text-brand"
                    >
                      <span>{item.label}</span>
                      <ExternalLink className="size-3" />
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setFamilyOpen(false)}
                      className="block px-4 py-2.5 text-[13px] text-[#333333] hover:bg-[#f7f7f7] hover:text-brand"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── PAGE ─── */

export default function Page() {
  const [lang] = useLang();
  const adminContent = useAdminContent();
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + window.innerHeight * 0.35;
      for (let i = SECTION_NAV.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_NAV[i].id);
        if (el && el.offsetTop <= pos) {
          setActiveSection(SECTION_NAV[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-white text-black min-h-screen">
      <SiteHeader />
      <SectionPagination activeId={activeSection} lang={lang} />
      <main>
        <HeroVideo lang={lang} />
        <CompanySection lang={lang} />
        <BusinessSection lang={lang} />
        <TechnologySection lang={lang} />
        <GlobalSection lang={lang} globalSites={adminContent?.global} />
        <ProcessSection lang={lang} />
        <ClientsSection
          lang={lang}
          clients={adminContent?.clients}
          images={adminContent?.images}
        />
        <ContactSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
