"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Wind,
  CloudRain,
  Smartphone,
  Activity,
  type LucideIcon,
} from "lucide-react";
import type { SuccessCase } from "@/types/business";

const ICON_MAP: Record<string, LucideIcon> = {
  Wind,
  CloudRain,
  Smartphone,
  Activity,
};

function CaseCard({ item, index }: { item: SuccessCase; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const Icon = ICON_MAP[item.icon] ?? Wind;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group border border-[#eeeeee] p-7 bg-white hover:border-brand transition-colors flex items-start justify-between gap-5 min-w-0"
    >
      <div className="min-w-0">
        <span className="block text-[12px] font-bold text-brand mb-2 tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="text-[17px] font-semibold text-black group-hover:text-brand transition-colors mb-1.5 leading-snug break-keep">
          {item.title}
        </h3>
        <p className="text-[14px] font-light text-[#666666] leading-relaxed break-keep">
          {item.subtitle}
        </p>
      </div>
      <div className="w-12 h-12 shrink-0 bg-[#f7f7f7] group-hover:bg-brand-tint flex items-center justify-center transition-colors">
        <Icon className="size-5 text-brand stroke-[1.5]" />
      </div>
    </motion.div>
  );
}

export function SuccessCases({ cases }: { cases: SuccessCase[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {cases.map((item, i) => (
        <CaseCard key={item.id} item={item} index={i} />
      ))}
    </div>
  );
}
