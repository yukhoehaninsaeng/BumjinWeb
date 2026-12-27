"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  FileText,
  Info,
  Lock,
  Mail,
  MapPin,
  Paperclip,
  Phone,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UserCheck,
  UserX,
} from "lucide-react";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { useLang } from "@/lib/hooks/useLang";
import { getEthicsTranslations } from "@/lib/data/ethics-translations";

const SUB_NAV_IDS = ["charter", "code", "protection", "report", "lookup"];

interface PublicEthicsResult {
  caseId: string;
  mode: "named" | "anon";
  type: string;
  site: string;
  subject: string;
  status: "received" | "investigating" | "resolved" | "closed";
  adminReply: string;
  submittedAt: string;
  updatedAt?: string;
  fileCount: number;
  emailStatus?: "sent" | "pending_config" | "failed";
  emailTo?: string;
}

function getStatusText(
  status: PublicEthicsResult["status"],
  isKo: boolean
): string {
  const map = isKo
    ? {
        received: "접수 완료 · 윤리경영사무국 비공개 검토 중",
        investigating: "사실확인 조사 진행 중",
        resolved: "조치 완료 · 결과 안내",
        closed: "처리 종결",
      }
    : {
        received: "Received · Under Confidential Review",
        investigating: "Fact-Finding Investigation in Progress",
        resolved: "Action Completed · Result Provided",
        closed: "Case Closed",
      };
  return map[status] ?? map.received;
}

function FadeIn({
  children,
  delay = 0,
  className,
  y = 20,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SubNav({
  active,
  items,
}: {
  active: string;
  items: { id: string; label: string }[];
}) {
  return (
    <nav className="sticky top-[68px] lg:top-[96px] z-30 bg-white border-b border-[#eeeeee]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="flex items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`shrink-0 px-4 sm:px-5 py-4 text-[13px] font-semibold tracking-tight whitespace-nowrap transition-colors border-b-2 ${
                active === id
                  ? "border-brand text-brand"
                  : "border-transparent text-[#666666] hover:text-black"
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function PageHero({
  eyebrow,
  title,
  subtitle,
  ctaReport,
  ctaLookup,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaReport: string;
  ctaLookup: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <div
      ref={ref}
      className="relative bg-gray-950 pt-36 pb-16 lg:pt-44 lg:pb-24 flex items-end overflow-hidden border-b border-white/10"
    >
      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto max-w-7xl px-6 lg:px-10 w-full"
      >
        <p className="inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-gray-400 mb-4">
          <span aria-hidden="true" className="w-3 h-[2px] bg-red-600 inline-block" />
          <span>{eyebrow}</span>
        </p>
        <h1
          className="font-bold text-white leading-[1.08] tracking-tight mb-5 whitespace-pre-line break-keep"
          style={{ fontSize: "clamp(36px, 5.4vw, 68px)" }}
        >
          {title}
        </h1>
        <p className="text-gray-400 text-[14px] lg:text-[16px] leading-relaxed max-w-2xl mb-8 break-keep">
          {subtitle}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#report"
            className="inline-flex items-center gap-2 bg-brand hover:bg-[#c8141d] text-white text-[13px] sm:text-[14px] font-semibold px-6 py-3.5 transition-colors"
          >
            <span>{ctaReport}</span>
            <ArrowRight className="size-4" />
          </a>
          <a
            href="#lookup"
            className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white text-[13px] sm:text-[14px] font-semibold px-6 py-3.5 transition-colors"
          >
            <Search className="size-4" />
            <span>{ctaLookup}</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default function EthicsPage() {
  const [lang] = useLang();
  const t = getEthicsTranslations(lang);
  const [activeSection, setActiveSection] = useState("charter");
  const [codeTab, setCodeTab] = useState<"prohibited" | "stakeholders" | "global">(
    "prohibited"
  );

  // Report Form State
  const [reportMode, setReportMode] = useState<"named" | "anon">("anon");
  const [reportType, setReportType] = useState("");
  const [reportSite, setReportSite] = useState("");
  const [reporterName, setReporterName] = useState("");
  const [reporterPhone, setReporterPhone] = useState("");
  const [reporterEmail, setReporterEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [detail, setDetail] = useState("");
  const [pin, setPin] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedCase, setSubmittedCase] = useState<PublicEthicsResult | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Lookup State
  const [lookupId, setLookupId] = useState("");
  const [lookupPin, setLookupPin] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupResult, setLookupResult] = useState<PublicEthicsResult | null>(
    null
  );
  const [lookupError, setLookupError] = useState(false);

  useEffect(() => {
    const els = SUB_NAV_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-28% 0px -60% 0px" }
    );
    els.forEach((el) => observer.observe(el!));
    return () => observer.disconnect();
  }, []);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    setFiles((prev) => {
      const next = [...prev];
      incoming.forEach((f) => {
        if (!next.some((x) => x.name === f.name && x.size === f.size)) {
          next.push(f);
        }
      });
      return next.slice(0, 5);
    });
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      const fd = new FormData();
      fd.append("mode", reportMode);
      fd.append("type", reportType || t.report.types[0]);
      fd.append("site", reportSite || t.report.sites[0]);
      fd.append("subject", subject.trim());
      fd.append("detail", detail.trim());
      fd.append("pin", pin.trim());
      if (reportMode === "named") {
        fd.append("reporterName", reporterName.trim());
        fd.append("reporterPhone", reporterPhone.trim());
        fd.append("reporterEmail", reporterEmail.trim());
      }
      files.forEach((f) => fd.append("files", f));

      const res = await fetch("/api/ethics/report", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "제보 접수에 실패했습니다.");
        return;
      }

      const result: PublicEthicsResult = {
        caseId: data.caseId,
        mode: data.mode,
        type: data.type,
        site: data.site,
        subject: data.subject,
        status: data.status || "received",
        adminReply: "",
        submittedAt: data.submittedAt,
        fileCount: data.fileCount ?? files.length,
        emailStatus: data.emailStatus,
        emailTo: data.emailTo,
      };
      setSubmittedCase(result);
      setLookupId(result.caseId);
      setLookupPin(pin.trim());
    } catch {
      setSubmitError("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(false);
    setLookupResult(null);
    setLookupLoading(true);
    try {
      const res = await fetch("/api/ethics/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseId: lookupId.trim().toUpperCase(),
          pin: lookupPin.trim(),
        }),
      });
      if (!res.ok) {
        setLookupError(true);
        return;
      }
      const data = await res.json();
      if (data.report) {
        setLookupResult(data.report);
      } else {
        setLookupError(true);
      }
    } catch {
      setLookupError(true);
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <SiteHeader />
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        ctaReport={t.hero.ctaReport}
        ctaLookup={t.hero.ctaLookup}
      />
      <SubNav active={activeSection} items={t.subNav} />

      <main>
        {/* ─── SECTION 1: ETHICS CHARTER ─── */}
        <section
          id="charter"
          className="bg-white scroll-mt-[132px] lg:scroll-mt-[156px]"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-24 pb-16 lg:pt-32 lg:pb-24">
            <FadeIn>
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-gray-400 mb-8">
                {t.charter.eyebrow}
              </p>
            </FadeIn>
            <FadeIn delay={0.06}>
              <h2
                className="font-black text-gray-900 leading-[1.08] tracking-tight mb-8 break-keep"
                style={{ fontSize: "clamp(34px, 5vw, 72px)" }}
              >
                {t.charter.headlineLine1}
                <br />
                <span className="text-brand">{t.charter.headlineLine2}</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.12} className="max-w-2xl">
              <p className="text-gray-600 text-[15px] sm:text-[16px] leading-[1.8] break-keep">
                {t.charter.intro}
              </p>
            </FadeIn>

            {/* 4 Pillars Hairline Grid */}
            <div className="mt-16">
              <p className="inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-gray-500 mb-7">
                <span aria-hidden="true" className="w-3 h-[2px] bg-brand inline-block" />
                <span>{t.charter.principlesEyebrow}</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-t border-gray-200 bg-white">
                {t.charter.principles.map((p) => (
                  <div
                    key={p.num}
                    className="p-7 border-r border-b border-gray-200 hover:bg-[#F8F9FB] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-[12px] font-bold text-brand tracking-wider mb-5 tabular-nums">
                        {p.num}
                      </p>
                      <h3 className="text-[18px] font-bold text-gray-900 mb-1.5 leading-snug break-keep">
                        {p.title}
                      </h3>
                      <p className="text-[11px] font-medium text-gray-400 tracking-wide mb-5">
                        {p.en}
                      </p>
                    </div>
                    <p className="text-[13px] text-gray-600 leading-[1.75] pt-4 border-t border-gray-100 break-keep">
                      {p.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Speak Up Transition Band */}
          <div className="border-y border-gray-200 bg-[#F8F9FB]">
            <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 lg:py-16">
              <div className="grid lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-9">
                  <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-brand mb-3">
                    <span aria-hidden="true" className="w-3 h-[2px] bg-brand inline-block" />
                    <span>{t.charter.bannerEyebrow}</span>
                  </p>
                  <p
                    className="font-bold text-gray-900 leading-[1.3] tracking-tight break-keep"
                    style={{ fontSize: "clamp(20px, 2.2vw, 30px)" }}
                  >
                    {t.charter.bannerText}
                  </p>
                  <p className="text-[13.5px] text-gray-500 mt-2.5 break-keep">
                    {t.charter.bannerSub}
                  </p>
                </div>
                <div className="lg:col-span-3 lg:text-right">
                  <a
                    href="#report"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-[13px] font-semibold text-white bg-black hover:bg-brand transition-colors"
                  >
                    <span>{t.charter.bannerBtn}</span>
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 2: CODE OF CONDUCT & PRACTICAL GUIDELINES ─── */}
        <section
          id="code"
          className="bg-white py-24 lg:py-32 border-b border-[#eeeeee] scroll-mt-[132px] lg:scroll-mt-[156px]"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <FadeIn>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-gray-400 mb-3">
                  {t.code.eyebrow}
                </p>
                <h2
                  className="font-bold text-gray-900 leading-[1.15] tracking-tight break-keep"
                  style={{ fontSize: "clamp(28px, 3.4vw, 48px)" }}
                >
                  {t.code.title}
                </h2>
              </FadeIn>
              <p className="text-[14px] sm:text-[15px] text-gray-500 max-w-md leading-relaxed break-keep">
                {t.code.subtitle}
              </p>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-[#eeeeee] pb-5 mb-10">
              {(
                [
                  { key: "prohibited", label: t.code.tabs.prohibited },
                  { key: "stakeholders", label: t.code.tabs.stakeholders },
                  { key: "global", label: t.code.tabs.global },
                ] as const
              ).map((item) => {
                const active = codeTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setCodeTab(item.key)}
                    className={`px-5 py-2.5 text-[13px] font-semibold border transition-colors ${
                      active
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-600 border-gray-200 hover:border-black hover:text-black"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Tab 1: 6 Zero-Tolerance Practical Guidelines (Otoki-inspired) */}
            {codeTab === "prohibited" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {t.code.prohibitedItems.map((item) => (
                  <div
                    key={item.num}
                    className="border border-gray-200 bg-white hover:border-black/30 p-7 flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <span className="inline-block text-[12px] font-bold text-brand mb-3 tabular-nums">
                        RULE {item.num}
                      </span>
                      <h3 className="text-[18px] font-bold text-gray-900 mb-3 leading-snug break-keep">
                        {item.title}
                      </h3>
                      <p className="text-[13.5px] text-gray-600 leading-[1.75] break-keep">
                        {item.desc}
                      </p>
                    </div>
                    <p className="mt-5 pt-4 border-t border-gray-100 text-[12px] font-medium text-gray-500 break-keep">
                      <span className="text-brand font-bold mr-1.5">·</span>
                      {item.example}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 2: Stakeholder Behavioral Norms (Hyundai/SK-inspired) */}
            {codeTab === "stakeholders" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {t.code.stakeholderItems.map((st) => (
                  <div
                    key={st.num}
                    className="border border-gray-200 bg-[#FAFAFA] p-7 sm:p-8"
                  >
                    <div className="flex items-baseline justify-between gap-2 pb-4 mb-5 border-b border-gray-200">
                      <div className="flex items-baseline gap-3">
                        <span className="text-[13px] font-bold text-brand tabular-nums">
                          {st.num}
                        </span>
                        <h3 className="text-[20px] font-bold text-gray-900">
                          {st.target}
                        </h3>
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gray-400">
                        {st.en}
                      </span>
                    </div>
                    <ul className="space-y-3">
                      {st.rules.map((r) => (
                        <li
                          key={r}
                          className="flex items-start gap-2.5 text-[14px] text-gray-700 leading-[1.7] break-keep"
                        >
                          <CheckCircle2 className="size-4 text-brand shrink-0 mt-1 stroke-[1.75]" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 3: Global Manufacturing Compliance */}
            {codeTab === "global" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {t.code.globalItems.map((g) => (
                  <div
                    key={g.num}
                    className="border border-gray-200 bg-white p-7 sm:p-8 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="text-[12px] font-bold text-brand tabular-nums">
                          {g.num}
                        </span>
                        <span className="px-2.5 py-1 text-[11px] font-semibold bg-[#F8F9FB] border border-gray-200 text-gray-700">
                          {g.badge}
                        </span>
                      </div>
                      <h3 className="text-[19px] font-bold text-gray-900 mb-3 break-keep">
                        {g.title}
                      </h3>
                      <p className="text-[14px] text-gray-600 leading-[1.75] break-keep">
                        {g.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ─── SECTION 3: WHISTLEBLOWER PROTECTION & PROCESS ─── */}
        <section
          id="protection"
          className="bg-[#F8F9FB] py-24 lg:py-32 border-b border-[#eeeeee] scroll-mt-[132px] lg:scroll-mt-[156px]"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <FadeIn className="mb-12">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-gray-400 mb-3">
                {t.protection.eyebrow}
              </p>
              <h2
                className="font-bold text-gray-900 leading-[1.15] tracking-tight mb-4 break-keep"
                style={{ fontSize: "clamp(28px, 3.4vw, 48px)" }}
              >
                {t.protection.title}
              </h2>
              <p className="text-[15px] text-gray-600 max-w-2xl leading-relaxed break-keep">
                {t.protection.subtitle}
              </p>
            </FadeIn>

            {/* 3 Protection Pillars */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-14">
              {t.protection.pillars.map((pillar, idx) => {
                const Icon =
                  idx === 0 ? Lock : idx === 1 ? ShieldCheck : UserCheck;
                return (
                  <div
                    key={pillar.num}
                    className="bg-white border border-gray-200 border-t-2 border-t-brand p-7 sm:p-8"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[12px] font-bold text-brand tabular-nums">
                        PROTECTION {pillar.num}
                      </span>
                      <Icon className="size-5 text-gray-900 stroke-[1.6]" />
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gray-400 mb-1">
                      {pillar.en}
                    </p>
                    <h3 className="text-[20px] font-bold text-gray-900 mb-3 break-keep">
                      {pillar.title}
                    </h3>
                    <p className="text-[14px] text-gray-600 leading-[1.75] break-keep">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* 4-Step Investigation Process */}
            <div className="mb-14">
              <p className="inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-gray-500 mb-6">
                <span aria-hidden="true" className="w-3 h-[2px] bg-brand inline-block" />
                <span>{t.protection.processEyebrow}</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-t border-gray-200 bg-white">
                {t.protection.processSteps.map((s) => (
                  <div
                    key={s.step}
                    className="p-6 sm:p-7 border-r border-b border-gray-200"
                  >
                    <p className="text-[11px] font-bold text-brand tracking-[0.14em] mb-3">
                      {s.step}
                    </p>
                    <h4 className="text-[17px] font-bold text-gray-900 mb-2.5 break-keep">
                      {s.title}
                    </h4>
                    <p className="text-[13px] text-gray-600 leading-[1.7] break-keep">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Offline Channels + Product Inquiry Separation Notice (SK Best Practice) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-8 bg-white border border-gray-200 p-6 sm:p-8">
                <p className="text-[12px] font-bold tracking-[0.12em] uppercase text-gray-500 mb-5">
                  {t.protection.channelsEyebrow}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {t.protection.channels.map((ch, idx) => {
                    const Icon = idx === 0 ? Mail : idx === 1 ? Phone : MapPin;
                    return (
                      <div key={ch.label} className="min-w-0">
                        <div className="flex items-center gap-2 text-[12px] font-semibold text-gray-500 mb-1.5">
                          <Icon className="size-3.5 text-brand shrink-0" />
                          <span>{ch.label}</span>
                        </div>
                        <p className="text-[14px] font-bold text-gray-900 break-words">
                          {ch.value}
                        </p>
                        <p className="text-[12px] text-gray-500 mt-1 break-keep">
                          {ch.note}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-4 bg-gray-950 text-white p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-brand text-[12px] font-bold uppercase tracking-[0.12em] mb-3">
                    <Info className="size-4" />
                    <span>NOTICE</span>
                  </div>
                  <h4 className="text-[16px] font-bold text-white mb-2 break-keep">
                    {t.protection.noticeTitle}
                  </h4>
                  <p className="text-[13px] text-gray-400 leading-relaxed break-keep">
                    {t.protection.noticeBody}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/10">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white hover:text-brand transition-colors"
                  >
                    <span>{t.protection.noticeLinkLabel}</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 4: CYBER ETHICS HOTLINE (ONLINE REPORT) ─── */}
        <section
          id="report"
          className="bg-white py-24 lg:py-32 border-b border-[#eeeeee] scroll-mt-[132px] lg:scroll-mt-[156px]"
        >
          <div className="mx-auto max-w-5xl px-6 lg:px-10">
            <FadeIn className="mb-10">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-gray-400 mb-3">
                {t.report.eyebrow}
              </p>
              <h2
                className="font-bold text-gray-900 leading-[1.15] tracking-tight mb-3 break-keep"
                style={{ fontSize: "clamp(28px, 3.4vw, 46px)" }}
              >
                {t.report.title}
              </h2>
              <p className="text-[15px] text-gray-600 leading-relaxed break-keep">
                {t.report.subtitle}
              </p>
            </FadeIn>

            {submittedCase ? (
              <div className="border border-gray-200 border-t-2 border-t-brand bg-[#F8F9FB] p-8 sm:p-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-brand text-white flex items-center justify-center shrink-0">
                    <BadgeCheck className="size-6" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-brand">
                      {t.report.successEyebrow}
                    </p>
                    <h3 className="text-[22px] font-bold text-gray-900">
                      {t.report.successTitle}
                    </h3>
                  </div>
                </div>

                <p className="text-[14px] text-gray-600 leading-relaxed mb-6 break-keep">
                  {t.report.successBody}
                </p>

                <div className="bg-white border border-gray-200 p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gray-400 mb-1">
                      {t.report.caseIdLabel}
                    </p>
                    <p className="text-[28px] font-extrabold tracking-wider text-gray-900 tabular-nums">
                      {submittedCase.caseId}
                    </p>
                  </div>
                  <div className="text-[13px] text-gray-600 space-y-1 sm:text-right">
                    <p>
                      <span className="text-gray-400 mr-2">{t.report.typeLabel}</span>
                      <strong className="text-gray-900">{submittedCase.type}</strong>
                    </p>
                    <p>
                      <span className="text-gray-400 mr-2">{t.report.siteLabel}</span>
                      <strong className="text-gray-900">{submittedCase.site}</strong>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#lookup"
                    onClick={() => {
                      setLookupResult(submittedCase);
                      setLookupError(false);
                    }}
                    className="inline-flex items-center gap-2 bg-black hover:bg-brand text-white text-[13px] font-semibold px-6 py-3 transition-colors"
                  >
                    <Search className="size-4" />
                    <span>{t.report.goLookupBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedCase(null);
                      setSubject("");
                      setDetail("");
                      setPin("");
                      setFiles([]);
                      setAgreed(false);
                    }}
                    className="inline-flex items-center gap-2 border border-gray-300 hover:border-black text-gray-800 text-[13px] font-semibold px-5 py-3 transition-colors"
                  >
                    <span>{t.report.newReportBtn}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitReport}
                className="border border-gray-200 bg-white p-6 sm:p-10 space-y-6"
              >
                {/* Named vs Anonymous Toggle */}
                <div>
                  <label className="block text-[12px] font-semibold text-gray-900 mb-2.5">
                    {t.report.modeLabel}
                    <span className="text-brand ml-0.5">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setReportMode("anon")}
                      className={`px-4 py-3.5 border text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-colors ${
                        reportMode === "anon"
                          ? "bg-black text-white border-black"
                          : "bg-[#FAFAFA] text-gray-700 border-gray-200 hover:border-black"
                      }`}
                    >
                      <UserX className="size-4" />
                      <span>{t.report.modeAnon}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setReportMode("named")}
                      className={`px-4 py-3.5 border text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-colors ${
                        reportMode === "named"
                          ? "bg-black text-white border-black"
                          : "bg-[#FAFAFA] text-gray-700 border-gray-200 hover:border-black"
                      }`}
                    >
                      <UserCheck className="size-4" />
                      <span>{t.report.modeNamed}</span>
                    </button>
                  </div>

                  {reportMode === "anon" && (
                    <div className="mt-3 p-4 bg-[#F8F9FB] border-l-2 border-l-brand text-[12.5px] text-gray-600 leading-relaxed flex items-start gap-2.5">
                      <Lock className="size-4 text-brand shrink-0 mt-0.5" />
                      <span className="break-keep">{t.report.anonBanner}</span>
                    </div>
                  )}
                </div>

                {/* Named Reporter Fields */}
                {reportMode === "named" && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                    <div>
                      <label
                        htmlFor="r-name"
                        className="block text-[12px] font-semibold text-gray-900 mb-2"
                      >
                        {t.report.nameLabel}
                        <span className="text-brand ml-0.5">*</span>
                      </label>
                      <input
                        id="r-name"
                        type="text"
                        required
                        value={reporterName}
                        onChange={(e) => setReporterName(e.target.value)}
                        placeholder={t.report.namePlaceholder}
                        className="w-full h-11 border border-gray-300 px-3.5 text-[14px] focus:outline-none focus:border-black"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="r-phone"
                        className="block text-[12px] font-semibold text-gray-900 mb-2"
                      >
                        {t.report.contactLabel}
                      </label>
                      <input
                        id="r-phone"
                        type="tel"
                        value={reporterPhone}
                        onChange={(e) => setReporterPhone(e.target.value)}
                        placeholder={t.report.contactPlaceholder}
                        className="w-full h-11 border border-gray-300 px-3.5 text-[14px] focus:outline-none focus:border-black"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="r-email"
                        className="block text-[12px] font-semibold text-gray-900 mb-2"
                      >
                        {t.report.emailLabel}
                        <span className="text-brand ml-0.5">*</span>
                      </label>
                      <input
                        id="r-email"
                        type="email"
                        required
                        value={reporterEmail}
                        onChange={(e) => setReporterEmail(e.target.value)}
                        placeholder={t.report.emailPlaceholder}
                        className="w-full h-11 border border-gray-300 px-3.5 text-[14px] focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>
                )}

                {/* Violation Type & Site */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="r-type"
                      className="block text-[12px] font-semibold text-gray-900 mb-2"
                    >
                      {t.report.typeLabel}
                      <span className="text-brand ml-0.5">*</span>
                    </label>
                    <select
                      id="r-type"
                      required
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value)}
                      className="w-full h-11 bg-white border border-gray-300 px-3.5 text-[13.5px] focus:outline-none focus:border-black"
                    >
                      <option value="">
                        {lang === "ko" ? "유형을 선택하세요..." : "Select category..."}
                      </option>
                      {t.report.types.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="r-site"
                      className="block text-[12px] font-semibold text-gray-900 mb-2"
                    >
                      {t.report.siteLabel}
                      <span className="text-brand ml-0.5">*</span>
                    </label>
                    <select
                      id="r-site"
                      required
                      value={reportSite}
                      onChange={(e) => setReportSite(e.target.value)}
                      className="w-full h-11 bg-white border border-gray-300 px-3.5 text-[13.5px] focus:outline-none focus:border-black"
                    >
                      <option value="">
                        {lang === "ko" ? "대상 사업장 선택..." : "Select site..."}
                      </option>
                      {t.report.sites.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="r-subject"
                    className="block text-[12px] font-semibold text-gray-900 mb-2"
                  >
                    {t.report.subjectLabel}
                    <span className="text-brand ml-0.5">*</span>
                  </label>
                  <input
                    id="r-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.report.subjectPlaceholder}
                    className="w-full h-11 border border-gray-300 px-4 text-[14px] focus:outline-none focus:border-black"
                  />
                </div>

                {/* Detail */}
                <div>
                  <label
                    htmlFor="r-detail"
                    className="block text-[12px] font-semibold text-gray-900 mb-2"
                  >
                    {t.report.detailLabel}
                    <span className="text-brand ml-0.5">*</span>
                  </label>
                  <textarea
                    id="r-detail"
                    rows={5}
                    required
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    placeholder={t.report.detailPlaceholder}
                    className="w-full border border-gray-300 p-4 text-[14px] leading-relaxed focus:outline-none focus:border-black resize-y"
                  />
                </div>

                {/* Evidence File Attachment */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label className="text-[12px] font-semibold text-gray-900 inline-flex items-center gap-1.5">
                      <Paperclip className="size-3.5 text-brand" />
                      <span>{t.report.fileLabel}</span>
                    </label>
                    <span className="text-[11px] text-gray-400">
                      {t.report.fileHint}
                    </span>
                  </div>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragActive(false);
                      addFiles(e.dataTransfer.files);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border border-dashed p-5 text-center cursor-pointer transition-colors ${
                      dragActive
                        ? "border-brand bg-brand-tint/30"
                        : "border-gray-300 bg-[#FAFAFA] hover:border-black"
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.xlsx,.hwp,.zip"
                      onChange={(e) => addFiles(e.target.files)}
                      className="hidden"
                    />
                    <Upload className="size-5 mx-auto text-gray-500 mb-1.5" />
                    <p className="text-[13px] font-medium text-gray-800">
                      {t.report.fileDrop}
                    </p>
                  </div>

                  {files.length > 0 && (
                    <ul className="mt-2.5 space-y-1.5">
                      {files.map((f, idx) => (
                        <li
                          key={`${f.name}-${idx}`}
                          className="flex items-center justify-between gap-2 px-3 py-2 bg-[#F8F9FB] border border-gray-200 text-[12px]"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <FileText className="size-3.5 text-brand shrink-0" />
                            <span className="truncate font-medium text-gray-900">
                              {f.name}
                            </span>
                            <span className="text-gray-400 shrink-0">
                              ({formatBytes(f.size)})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setFiles((prev) => prev.filter((_, i) => i !== idx));
                            }}
                            aria-label="Remove file"
                            className="text-gray-400 hover:text-brand p-1"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Lookup PIN */}
                <div className="bg-[#F8F9FB] border border-gray-200 p-5">
                  <label
                    htmlFor="r-pin"
                    className="block text-[12px] font-semibold text-gray-900 mb-2"
                  >
                    {t.report.pinLabel}
                    <span className="text-brand ml-0.5">*</span>
                  </label>
                  <input
                    id="r-pin"
                    type="password"
                    required
                    minLength={4}
                    maxLength={12}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder={t.report.pinPlaceholder}
                    className="w-full sm:max-w-xs h-11 bg-white border border-gray-300 px-3.5 text-[14px] focus:outline-none focus:border-black"
                  />
                  <p className="text-[12px] text-gray-500 mt-2 break-keep">
                    {t.report.pinHint}
                  </p>
                </div>

                {/* Agreement */}
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    required
                    className="mt-1 w-4 h-4 accent-brand shrink-0"
                  />
                  <span className="text-[13px] text-gray-600 leading-relaxed break-keep">
                    {t.report.agreeLabel}
                  </span>
                </label>

                {submitError && (
                  <div className="p-4 bg-red-50 border border-red-200 text-[13px] text-red-700 font-medium">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand hover:bg-[#c8141d] text-white text-[14px] font-semibold py-4 transition-colors disabled:opacity-60"
                >
                  <span>
                    {submitting
                      ? lang === "ko"
                        ? "안전하게 접수 중..."
                        : "Submitting..."
                      : t.report.submitBtn}
                  </span>
                  <ArrowRight className="size-4" />
                </button>
              </form>
            )}
          </div>
        </section>

        {/* ─── SECTION 5: CHECK REPORT STATUS (SK-STYLE CASE LOOKUP) ─── */}
        <section
          id="lookup"
          className="bg-[#F8F9FB] py-20 lg:py-28 scroll-mt-[132px] lg:scroll-mt-[156px]"
        >
          <div className="mx-auto max-w-5xl px-6 lg:px-10">
            <FadeIn className="mb-8">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-gray-400 mb-3">
                {t.lookup.eyebrow}
              </p>
              <h2
                className="font-bold text-gray-900 leading-[1.15] tracking-tight mb-3 break-keep"
                style={{ fontSize: "clamp(26px, 3vw, 40px)" }}
              >
                {t.lookup.title}
              </h2>
              <p className="text-[14.5px] text-gray-600 leading-relaxed break-keep">
                {t.lookup.subtitle}
              </p>
            </FadeIn>

            <form
              onSubmit={handleLookup}
              className="bg-white border border-gray-200 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-4 items-end">
                <div>
                  <label
                    htmlFor="lookup-id"
                    className="block text-[12px] font-semibold text-gray-900 mb-2"
                  >
                    {t.lookup.caseIdLabel}
                  </label>
                  <input
                    id="lookup-id"
                    type="text"
                    required
                    value={lookupId}
                    onChange={(e) => setLookupId(e.target.value)}
                    placeholder={t.lookup.caseIdPlaceholder}
                    className="w-full h-11 border border-gray-300 px-3.5 text-[14px] uppercase focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lookup-pin"
                    className="block text-[12px] font-semibold text-gray-900 mb-2"
                  >
                    {t.lookup.pinLabel}
                  </label>
                  <input
                    id="lookup-pin"
                    type="password"
                    required
                    value={lookupPin}
                    onChange={(e) => setLookupPin(e.target.value)}
                    placeholder={t.lookup.pinPlaceholder}
                    className="w-full h-11 border border-gray-300 px-3.5 text-[14px] focus:outline-none focus:border-black"
                  />
                </div>
                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="h-11 px-6 bg-black hover:bg-brand text-white text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap disabled:opacity-60"
                >
                  <Search className="size-4" />
                  <span>{lookupLoading ? "..." : t.lookup.searchBtn}</span>
                </button>
              </div>

              <p className="mt-3 text-[12px] text-gray-400 break-keep">
                {t.lookup.demoTip}
              </p>

              {lookupError && (
                <div className="mt-5 p-4 bg-red-50 border border-red-200 text-[13px] text-red-700 font-medium">
                  {t.lookup.notFound}
                </div>
              )}

              {lookupResult && (
                <div className="mt-6 pt-6 border-t border-gray-200 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-brand">
                        {lookupResult.caseId}
                      </span>
                      <h3 className="text-[18px] font-bold text-gray-900 mt-0.5">
                        {lookupResult.subject}
                      </h3>
                    </div>
                    <span className="px-3 py-1.5 bg-[#F8F9FB] border border-brand/30 text-brand text-[12px] font-bold">
                      {getStatusText(lookupResult.status, lang === "ko")}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#F8F9FB] border border-gray-200 p-4 text-[13px]">
                    <div>
                      <span className="block text-[11px] text-gray-400 mb-0.5">
                        {t.lookup.dateLabel}
                      </span>
                      <span className="font-semibold text-gray-900">
                        {new Date(lookupResult.submittedAt).toLocaleString(
                          lang === "ko" ? "ko-KR" : "en-US"
                        )}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-gray-400 mb-0.5">
                        {t.lookup.typeLabel}
                      </span>
                      <span className="font-semibold text-gray-900 break-keep">
                        {lookupResult.type}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-gray-400 mb-0.5">
                        {t.lookup.siteLabel}
                      </span>
                      <span className="font-semibold text-gray-900 break-keep">
                        {lookupResult.site}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-gray-400 mb-0.5">
                        {t.lookup.modeLabel}
                      </span>
                      <span className="font-semibold text-gray-900">
                        {lookupResult.mode === "anon"
                          ? t.report.modeAnon
                          : t.report.modeNamed}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 border border-gray-200 border-l-2 border-l-black bg-white">
                    <p className="text-[12px] font-bold text-gray-900 mb-1.5">
                      {t.lookup.replyTitle}
                    </p>
                    <p className="text-[13.5px] text-gray-600 leading-relaxed whitespace-pre-wrap break-keep">
                      {lookupResult.adminReply || t.lookup.replyBody}
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* Footer matching /company */}
      <footer className="bg-gray-950 border-t border-white/5 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <Image
            src="/bumjin-logo-dark.png"
            alt="Bumjin Electronics"
            width={140}
            height={42}
            className="h-7 w-auto object-contain opacity-85"
          />
          <p className="text-gray-500 text-[11px]">
            © {new Date().getFullYear()} Bumjin Electronics Co., Ltd.
          </p>
          <Link
            href="/"
            className="flex items-center gap-1.5 text-[12px] text-gray-400 hover:text-white transition-colors"
          >
            {t.footer.mainHome}
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
