"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  ExternalLink,
  Globe,
  MapPin,
  Menu,
  X,
  Zap,
} from "lucide-react";
import { type Lang } from "@/lib/translations";
import { useLang } from "@/lib/hooks/useLang";

const LANG_OPTIONS: { code: Lang; label: string; short: string }[] = [
  { code: "ko", label: "한국어", short: "KR" },
  { code: "en", label: "English", short: "EN" },
  { code: "zh", label: "中文", short: "ZH" },
  { code: "ja", label: "日本語", short: "JA" },
];

interface SubMenuItem {
  label: string;
  href: string;
  external?: boolean;
}

interface NavCategory {
  id: string;
  label: string;
  href: string;
  matchPrefix?: string;
  items: SubMenuItem[];
}

const MENU_DATA: Record<
  Lang,
  {
    categories: NavCategory[];
    contactBtn: string;
    sitemapTitle: string;
    closeLabel: string;
    openMenuLabel: string;
  }
> = {
  ko: {
    contactBtn: "문의하기",
    sitemapTitle: "전체 메뉴",
    closeLabel: "닫기",
    openMenuLabel: "전체 메뉴 열기",
    categories: [
      {
        id: "company",
        label: "회사정보",
        href: "/company",
        matchPrefix: "/company",
        items: [
          { label: "회사개요", href: "/company#overview" },
          { label: "CEO 인사말", href: "/company#ceo" },
          { label: "비전 · 핵심가치", href: "/company#vision" },
          { label: "범진 그룹", href: "/company#group" },
          { label: "연혁", href: "/company#history" },
          { label: "찾아오시는 길", href: "/company#location" },
        ],
      },
      {
        id: "business",
        label: "사업소개",
        href: "/business",
        matchPrefix: "/business",
        items: [
          { label: "전자사업부 (ODM/OEM)", href: "/business/electronics" },
          { label: "금형 · 사출사업부", href: "/business/molding" },
          { label: "스타트업 랩", href: "/business/startup" },
        ],
      },
      {
        id: "tech",
        label: "기술 · 공정",
        href: "/#capabilities",
        items: [
          { label: "핵심 기술력", href: "/#capabilities" },
          { label: "제조 프로세스", href: "/#process" },
        ],
      },
      {
        id: "global",
        label: "글로벌 · 고객사",
        href: "/#operations",
        items: [
          { label: "글로벌 네트워크", href: "/#operations" },
          { label: "주요 고객사", href: "/#clients" },
        ],
      },
      {
        id: "recruit",
        label: "인재채용 · 문의",
        href: "/#contact",
        items: [
          { label: "비즈니스 문의", href: "/#contact" },
          {
            label: "채용정보",
            href: "https://bumjin.career.greetinghr.com/ko/home",
            external: true,
          },
        ],
      },
    ],
  },
  en: {
    contactBtn: "Contact",
    sitemapTitle: "All Menu",
    closeLabel: "Close",
    openMenuLabel: "Open full menu",
    categories: [
      {
        id: "company",
        label: "Company",
        href: "/company",
        matchPrefix: "/company",
        items: [
          { label: "Overview", href: "/company#overview" },
          { label: "CEO Message", href: "/company#ceo" },
          { label: "Vision & Core Values", href: "/company#vision" },
          { label: "Bumjin Group", href: "/company#group" },
          { label: "History", href: "/company#history" },
          { label: "Location", href: "/company#location" },
        ],
      },
      {
        id: "business",
        label: "Business",
        href: "/business",
        matchPrefix: "/business",
        items: [
          { label: "Electronics (ODM/OEM)", href: "/business/electronics" },
          { label: "Mold & Injection", href: "/business/molding" },
          { label: "Startup Lab", href: "/business/startup" },
        ],
      },
      {
        id: "tech",
        label: "Tech & Process",
        href: "/#capabilities",
        items: [
          { label: "Core Capabilities", href: "/#capabilities" },
          { label: "Manufacturing Process", href: "/#process" },
        ],
      },
      {
        id: "global",
        label: "Global & Clients",
        href: "/#operations",
        items: [
          { label: "Global Network", href: "/#operations" },
          { label: "Key Partners", href: "/#clients" },
        ],
      },
      {
        id: "recruit",
        label: "Careers & Contact",
        href: "/#contact",
        items: [
          { label: "Business Inquiry", href: "/#contact" },
          {
            label: "Careers",
            href: "https://bumjin.career.greetinghr.com/ko/home",
            external: true,
          },
        ],
      },
    ],
  },
  zh: {
    contactBtn: "联系我们",
    sitemapTitle: "全部菜单",
    closeLabel: "关闭",
    openMenuLabel: "打开全部菜单",
    categories: [
      {
        id: "company",
        label: "公司信息",
        href: "/company",
        matchPrefix: "/company",
        items: [
          { label: "公司概要", href: "/company#overview" },
          { label: "CEO致辞", href: "/company#ceo" },
          { label: "愿景 · 核心价值", href: "/company#vision" },
          { label: "凡真集团", href: "/company#group" },
          { label: "发展历程", href: "/company#history" },
          { label: "交通指南", href: "/company#location" },
        ],
      },
      {
        id: "business",
        label: "业务介绍",
        href: "/business",
        matchPrefix: "/business",
        items: [
          { label: "电子事业部 (ODM/OEM)", href: "/business/electronics" },
          { label: "模具 · 注塑事业部", href: "/business/molding" },
          { label: "初创实验室", href: "/business/startup" },
        ],
      },
      {
        id: "tech",
        label: "技术 · 工艺",
        href: "/#capabilities",
        items: [
          { label: "核心技术力", href: "/#capabilities" },
          { label: "制造流程", href: "/#process" },
        ],
      },
      {
        id: "global",
        label: "全球 · 客户",
        href: "/#operations",
        items: [
          { label: "全球网络", href: "/#operations" },
          { label: "主要客户", href: "/#clients" },
        ],
      },
      {
        id: "recruit",
        label: "人才招聘 · 咨询",
        href: "/#contact",
        items: [
          { label: "业务咨询", href: "/#contact" },
          {
            label: "招聘信息",
            href: "https://bumjin.career.greetinghr.com/ko/home",
            external: true,
          },
        ],
      },
    ],
  },
  ja: {
    contactBtn: "お問い合わせ",
    sitemapTitle: "全メニュー",
    closeLabel: "閉じる",
    openMenuLabel: "全メニューを開く",
    categories: [
      {
        id: "company",
        label: "会社情報",
        href: "/company",
        matchPrefix: "/company",
        items: [
          { label: "会社概要", href: "/company#overview" },
          { label: "CEOご挨拶", href: "/company#ceo" },
          { label: "ビジョン · コアバリュー", href: "/company#vision" },
          { label: "ボムジングループ", href: "/company#group" },
          { label: "沿革", href: "/company#history" },
          { label: "アクセス", href: "/company#location" },
        ],
      },
      {
        id: "business",
        label: "事業紹介",
        href: "/business",
        matchPrefix: "/business",
        items: [
          { label: "電子事業部 (ODM/OEM)", href: "/business/electronics" },
          { label: "金型 · 射出成形事業部", href: "/business/molding" },
          { label: "スタートアップラボ", href: "/business/startup" },
        ],
      },
      {
        id: "tech",
        label: "技術 · 工程",
        href: "/#capabilities",
        items: [
          { label: "コア技術力", href: "/#capabilities" },
          { label: "製造プロセス", href: "/#process" },
        ],
      },
      {
        id: "global",
        label: "グローバル · 顧客",
        href: "/#operations",
        items: [
          { label: "グローバルネットワーク", href: "/#operations" },
          { label: "主要取引先", href: "/#clients" },
        ],
      },
      {
        id: "recruit",
        label: "採用 · お問い合わせ",
        href: "/#contact",
        items: [
          { label: "ビジネス相談", href: "/#contact" },
          {
            label: "採用情報",
            href: "https://bumjin.career.greetinghr.com/ko/home",
            external: true,
          },
        ],
      },
    ],
  },
};

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [lang, setLang] = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [sitemapOpen, setSitemapOpen] = useState(false);
  const [nowOpen, setNowOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const menu = MENU_DATA[lang];
  const activeLangOption =
    LANG_OPTIONS.find((o) => o.code === lang) ?? LANG_OPTIONS[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setSitemapOpen(false);
    setLangOpen(false);
  }, [pathname]);

  const isTransparent = isHome && !scrolled && !megaOpen && !sitemapOpen;

  const isCatActive = (cat: NavCategory) => {
    if (cat.matchPrefix) return pathname.startsWith(cat.matchPrefix);
    return false;
  };

  return (
    <>
      <header
        onMouseLeave={() => {
          setMegaOpen(false);
          setActiveCategory(null);
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? "bg-white/[0.04] backdrop-blur-2xl border-b border-white/15"
            : "bg-white border-b border-[#eeeeee]"
        }`}
      >
        <nav className="mx-auto max-w-[1920px] px-4 sm:px-6 lg:px-12 xl:px-20 h-[68px] lg:h-[96px] flex items-center justify-between gap-4">
          {/* Original Bumjin Company Icon */}
          <Link href="/" className="shrink-0 flex items-center">
            <Image
              src={isTransparent ? "/bumjin-logo-dark.png" : "/bumjin%20icon.jpg"}
              alt="Bumjin Electronics"
              width={160}
              height={48}
              priority
              className="h-8 sm:h-9 lg:h-10 w-auto object-contain transition-opacity duration-200"
            />
          </Link>

          {/* Desktop GNB (5 columns, whitespace-nowrap so zero wrapping) */}
          <ul
            className="hidden lg:grid grid-cols-5 w-full max-w-[760px] h-full"
            onMouseEnter={() => setMegaOpen(true)}
          >
            {menu.categories.map((cat) => {
              const active = isCatActive(cat) || activeCategory === cat.id;
              return (
                <li
                  key={cat.id}
                  onMouseEnter={() => {
                    setMegaOpen(true);
                    setActiveCategory(cat.id);
                  }}
                  className="h-full flex items-center justify-center"
                >
                  <Link
                    href={cat.href}
                    className={`relative px-2 xl:px-4 h-full flex items-center whitespace-nowrap text-[14px] xl:text-[15px] font-semibold tracking-[-0.02em] transition-colors ${
                      isTransparent
                        ? active
                          ? "text-white"
                          : "text-white/90 hover:text-white"
                        : active
                          ? "text-brand"
                          : "text-black hover:text-brand"
                    }`}
                  >
                    {cat.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-2 right-2 h-[2px] bg-brand"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right utilities: BUMJIN NOW + Language + Sitemap */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSitemapOpen(false);
                setNowOpen(true);
              }}
              className={`hidden sm:inline-flex items-center gap-1.5 text-[13px] xl:text-[14px] font-bold tracking-tight whitespace-nowrap transition-colors ${
                isTransparent
                  ? "text-white hover:text-brand"
                  : "text-brand hover:text-black"
              }`}
            >
              <Zap className="size-4 fill-brand text-brand shrink-0" />
              <span>BUMJIN NOW</span>
            </button>

            {/* Language selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className={`flex items-center gap-1 text-[13px] font-semibold px-2.5 py-1.5 transition-colors whitespace-nowrap ${
                  isTransparent
                    ? "text-white/90 hover:text-white"
                    : "text-black hover:text-brand"
                }`}
              >
                <Globe className="size-3.5 opacity-75" />
                <span>{activeLangOption.short}</span>
                <ChevronDown className="size-3 opacity-75" />
              </button>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 top-full mt-2 bg-white border border-[#eeeeee] shadow-lg overflow-hidden z-50 min-w-[130px]"
                >
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      type="button"
                      key={opt.code}
                      onClick={() => {
                        setLang(opt.code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-[#f7f7f7] flex items-center justify-between ${
                        lang === opt.code
                          ? "text-brand bg-brand-tint/40 font-semibold"
                          : "text-black"
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="text-[11px] text-[#999999]">
                        {opt.short}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Sitemap / Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setSitemapOpen(!sitemapOpen)}
              aria-label={sitemapOpen ? menu.closeLabel : menu.openMenuLabel}
              className={`p-2 transition-colors ${
                isTransparent
                  ? "text-white hover:bg-white/10"
                  : "text-black hover:bg-[#f7f7f7]"
              }`}
            >
              {sitemapOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </nav>

        {/* OCI-Style Full-Width White Mega Menu Dropdown (Red Active Column) */}
        <AnimatePresence>
          {megaOpen && !sitemapOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="hidden lg:block bg-white border-t border-[#eeeeee] border-b border-[#eeeeee] shadow-[0_24px_48px_rgba(0,0,0,0.08)]"
            >
              <div className="mx-auto max-w-[1920px] px-12 xl:px-20 flex justify-center">
                <div className="grid grid-cols-5 w-full max-w-[960px]">
                  {menu.categories.map((cat) => {
                    const isHovered = activeCategory === cat.id;
                    return (
                      <div
                        key={cat.id}
                        onMouseEnter={() => setActiveCategory(cat.id)}
                        className={`py-8 px-5 transition-colors duration-200 border-r last:border-r-0 border-[#eeeeee] ${
                          isHovered
                            ? "bg-brand text-white"
                            : "bg-white text-black"
                        }`}
                      >
                        <Link
                          href={cat.href}
                          onClick={() => setMegaOpen(false)}
                          className={`block text-[14px] font-bold mb-4 transition-colors ${
                            isHovered
                              ? "text-white"
                              : "text-black hover:text-brand"
                          }`}
                        >
                          {cat.label}
                        </Link>
                        <ul className="space-y-2.5">
                          {cat.items.map((item) => (
                            <li key={item.label}>
                              {item.external ? (
                                <a
                                  href={item.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => setMegaOpen(false)}
                                  className={`inline-flex items-center gap-1 text-[13px] transition-colors ${
                                    isHovered
                                      ? "text-white/95 hover:underline"
                                      : "text-[#555555] hover:text-brand"
                                  }`}
                                >
                                  <span>{item.label}</span>
                                  <ExternalLink className="size-3 opacity-75" />
                                </a>
                              ) : (
                                <Link
                                  href={item.href}
                                  onClick={() => setMegaOpen(false)}
                                  className={`block text-[13px] transition-colors ${
                                    isHovered
                                      ? "text-white/95 hover:underline"
                                      : "text-[#555555] hover:text-brand"
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* OCI-Style BUMJIN NOW Slide-Over Quick Drawer */}
      <AnimatePresence>
        {nowOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNowOpen(false)}
              className="fixed inset-0 z-50 bg-black/50"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[520px] bg-white shadow-[0_0_50px_rgba(0,0,0,0.2)] flex flex-col overflow-y-auto"
            >
              <div className="px-6 sm:px-8 py-6 border-b border-[#eeeeee] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="size-5 fill-brand text-brand" />
                  <span className="text-[18px] font-bold tracking-tight text-black">
                    BUMJIN NOW
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setNowOpen(false)}
                  aria-label={menu.closeLabel}
                  className="w-10 h-10 rounded-full border border-[#eeeeee] flex items-center justify-center text-black hover:border-brand hover:text-brand transition-colors"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-7 flex-1">
                <div className="border-b border-[#eeeeee] pb-6">
                  <div className="flex items-center justify-between text-[13px] mb-2">
                    <span className="font-semibold text-black">
                      {lang === "ko" ? "글로벌 생산 역량" : "Global Capacity"}
                    </span>
                    <span className="text-[#999999]">Since 1991 · 8 Sites</span>
                  </div>
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <span className="text-[40px] font-semibold leading-none text-black">
                      50M+
                    </span>
                    <span className="text-[13px] font-semibold text-brand">
                      ▲ {lang === "ko" ? "연간 출하량 · 6개국 거점" : "Annual Units · 6 Countries"}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-[13px] font-semibold text-black">
                    {lang === "ko" ? "주요 자료 다운로드" : "Downloads"}
                  </p>
                  <a
                    href="https://drive.google.com/file/d/1AgTHbT-8cOA8aY0oUcxPmB6OSDs0g3Fw/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-[#f7f7f7] hover:bg-brand hover:text-white px-5 h-[56px] text-[14px] font-medium transition-colors"
                  >
                    <span>Brochure Download</span>
                    <Download className="size-4 shrink-0" />
                  </a>
                  <a
                    href="https://drive.google.com/file/d/1OMeKEWeAUa3uC3UYUXJz3uirCXcg57UE/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-[#f7f7f7] hover:bg-brand hover:text-white px-5 h-[56px] text-[14px] font-medium transition-colors"
                  >
                    <span>CES2025 Catalogue</span>
                    <Download className="size-4 shrink-0" />
                  </a>
                </div>

                <div className="space-y-3">
                  <p className="text-[13px] font-semibold text-black">
                    {lang === "ko" ? "주요 사업부 바로가기" : "Business Divisions"}
                  </p>
                  <div className="divide-y divide-[#eeeeee] border-y border-[#eeeeee]">
                    {[
                      {
                        label:
                          lang === "ko"
                            ? "전자사업부 (사운드바 · 스피커 ODM/OEM)"
                            : "Electronics Division (ODM/OEM)",
                        href: "/business/electronics",
                      },
                      {
                        label:
                          lang === "ko"
                            ? "금형 · 사출사업부 (정밀 금형 · 사출)"
                            : "Mold & Injection Division",
                        href: "/business/molding",
                      },
                      {
                        label:
                          lang === "ko"
                            ? "스타트업 랩 (개발 · 양산 지원)"
                            : "Startup Lab",
                        href: "/business/startup",
                      },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setNowOpen(false)}
                        className="py-4 flex items-center justify-between text-[14px] text-black hover:text-brand transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="size-4 shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 border-t border-[#eeeeee] divide-x divide-[#eeeeee] text-[13px] font-semibold">
                <Link
                  href="/#contact"
                  onClick={() => setNowOpen(false)}
                  className="py-4 flex items-center justify-center gap-1 hover:bg-brand hover:text-white transition-colors"
                >
                  <span>{lang === "ko" ? "문의하기" : "Inquiry"}</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
                <a
                  href="https://bumjin.career.greetinghr.com/ko/home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-center gap-1 hover:bg-brand hover:text-white transition-colors"
                >
                  <span>{lang === "ko" ? "채용안내" : "Careers"}</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
                <Link
                  href="/company#location"
                  onClick={() => setNowOpen(false)}
                  className="py-4 flex items-center justify-center gap-1 hover:bg-brand hover:text-white transition-colors"
                >
                  <span>{lang === "ko" ? "오시는길" : "Location"}</span>
                  <MapPin className="size-3.5" />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Full Sitemap / Mobile Menu Drawer */}
      <AnimatePresence>
        {sitemapOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[68px] lg:top-[96px] z-40 bg-white overflow-y-auto border-t border-[#eeeeee]"
          >
            <div className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-20 py-10 lg:py-16">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#eeeeee]">
                <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#999999]">
                  {menu.sitemapTitle}
                </p>
                <div className="flex flex-wrap items-center gap-2 sm:hidden">
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      type="button"
                      key={opt.code}
                      onClick={() => setLang(opt.code)}
                      className={`text-[12px] font-semibold px-3 py-1 border transition-colors ${
                        lang === opt.code
                          ? "bg-brand text-white border-brand"
                          : "border-[#eeeeee] text-black"
                      }`}
                    >
                      {opt.short}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
                {menu.categories.map((cat, idx) => (
                  <div key={cat.id}>
                    <p className="text-[12px] font-bold text-brand mb-2 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </p>
                    <Link
                      href={cat.href}
                      onClick={() => setSitemapOpen(false)}
                      className="block text-[18px] font-bold text-black hover:text-brand transition-colors mb-4 pb-3 border-b border-[#eeeeee]"
                    >
                      {cat.label}
                    </Link>
                    <ul className="space-y-3">
                      {cat.items.map((item) => (
                        <li key={item.label}>
                          {item.external ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setSitemapOpen(false)}
                              className="inline-flex items-center gap-1.5 text-[14px] text-[#555555] hover:text-black transition-colors"
                            >
                              <span>{item.label}</span>
                              <ExternalLink className="size-3.5 text-[#999999]" />
                            </a>
                          ) : (
                            <Link
                              href={item.href}
                              onClick={() => setSitemapOpen(false)}
                              className="block text-[14px] text-[#555555] hover:text-brand transition-colors"
                            >
                              {item.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
