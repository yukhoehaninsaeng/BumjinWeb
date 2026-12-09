"use client";

import { motion } from "framer-motion";
import { getBusinessHeroCopy } from "@/lib/data/business";
import { useLang } from "@/lib/hooks/useLang";
import { StatsBand } from "./StatsBand";

export function BusinessHero() {
  const [lang] = useLang();
  const copy = getBusinessHeroCopy(lang);

  return (
    <section className="relative bg-[#0b0d12] overflow-hidden">
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="absolute -left-24 top-1/3 w-[520px] h-[520px] rounded-full bg-brand/15 blur-[130px] pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-[420px] h-[420px] rounded-full bg-spark/10 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20 pt-[108px] pb-16 lg:pt-[152px] lg:pb-24">
        <div className="mx-auto max-w-[1760px]">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 text-white/85 text-[12px] font-semibold tracking-[0.18em] uppercase mb-5"
          >
            <span aria-hidden="true" className="bumjin-leaf-dot" />
            <span>{copy.badge}</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-white font-semibold leading-[1.15] tracking-[-0.03em] mb-6 break-keep"
            style={{ fontSize: "clamp(30px, 4.6vw, 64px)" }}
          >
            {copy.line1}
            <br />
            {copy.line2}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="text-white/75 text-[15px] sm:text-[17px] lg:text-[18px] font-light leading-[1.75] max-w-2xl break-keep"
          >
            {copy.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <StatsBand stats={copy.stats} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
