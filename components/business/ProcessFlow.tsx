"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ProcessFlowItem } from "@/types/business";

function FlowCell({
  item,
  index,
  compact,
}: {
  item: ProcessFlowItem;
  index: number;
  compact: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="relative border-r border-b border-[#eeeeee] bg-white hover:bg-[#f7f7f7] transition-colors p-6 lg:p-7 min-w-0 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-5">
          <span className="text-[13px] font-bold text-brand tabular-nums">
            {item.step}
          </span>
          <span className="w-2 h-2 bg-[#eeeeee]" />
        </div>
        <h4
          className={`font-semibold text-black leading-snug break-keep ${
            compact ? "text-[15px]" : "text-[17px] mb-2"
          }`}
        >
          {item.title}
        </h4>
        {item.description && (
          <p className="text-[13px] sm:text-[14px] font-light text-[#555555] leading-[1.7] mt-2.5 break-keep">
            {item.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export function ProcessFlow({
  items,
  compact = false,
}: {
  items: ProcessFlowItem[];
  compact?: boolean;
}) {
  const cols = compact
    ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6"
    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={`grid ${cols} border-l border-t border-[#eeeeee]`}>
      {items.map((item, i) => (
        <FlowCell key={item.step} item={item} index={i} compact={compact} />
      ))}
    </div>
  );
}
