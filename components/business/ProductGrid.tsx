"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Speaker,
  Mic2,
  MonitorSpeaker,
  Radio,
  Monitor,
  Settings2,
  Sparkles,
  Layers,
  PenTool,
  Wind,
  CloudRain,
  Smartphone,
  Activity,
  type LucideIcon,
} from "lucide-react";
import type { Product } from "@/types/business";

const ICON_MAP: Record<string, LucideIcon> = {
  Speaker,
  Mic2,
  MonitorSpeaker,
  Radio,
  Monitor,
  Settings2,
  Sparkles,
  Layers,
  PenTool,
  Wind,
  CloudRain,
  Smartphone,
  Activity,
};

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const Icon = ICON_MAP[product.icon] ?? Speaker;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
      className="group bg-white border-r border-b border-[#eeeeee] flex flex-col min-w-0"
    >
      {/* Image area */}
      <div className="relative aspect-[4/3] bg-[#f7f7f7] overflow-hidden border-b border-[#eeeeee]">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon className="size-12 text-[#cccccc] transition-colors duration-300 group-hover:text-brand" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-1.5 min-w-0">
        <p className="text-[11px] font-semibold text-brand tracking-[0.08em] uppercase">
          {product.nameEn}
        </p>
        <h3 className="text-[17px] font-semibold text-black leading-snug break-keep">
          {product.name}
        </h3>
        <p className="text-[13px] text-[#666666] font-light leading-[1.65] break-keep">
          {product.description}
        </p>
      </div>
    </motion.div>
  );
}

export function ProductGrid({
  products,
  columns = 2,
}: {
  products: Product[];
  columns?: 2 | 3;
}) {
  return (
    <div
      className={`grid border-l border-t border-[#eeeeee] ${
        columns === 3
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          : "grid-cols-1 sm:grid-cols-2"
      }`}
    >
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} />
      ))}
    </div>
  );
}
