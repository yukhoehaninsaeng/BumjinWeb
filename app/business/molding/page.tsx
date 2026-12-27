"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  getBusinessDepartments,
  getBusinessSectionLabels,
} from "@/lib/data/business";
import { ProductGrid } from "@/components/business/ProductGrid";
import { ContactBand } from "@/components/business/ContactBand";
import { useAdminContent } from "@/lib/hooks/useAdminContent";
import { useLang } from "@/lib/hooks/useLang";

function Reveal({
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
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function MoldingPage() {
  const [lang] = useLang();
  const adminContent = useAdminContent();
  const staticDept = getBusinessDepartments(lang).find(
    (d) => d.id === "molding"
  )!;
  const labels = getBusinessSectionLabels(lang);
  const adminOverride =
    lang === "ko" ? adminContent?.business?.molding : undefined;
  const images = adminContent?.images ?? {};

  const dept = {
    ...staticDept,
    ...(adminOverride ?? {}),
    products: (adminOverride?.products ?? staticDept.products ?? []).map(
      (p) => ({
        ...p,
        image: images[p.id] ?? undefined,
      })
    ),
    tags: adminOverride?.tags ?? staticDept.tags ?? [],
  };

  return (
    <div className="mx-auto max-w-[1920px] px-5 sm:px-8 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-[1760px]">
        {/* Overview — OCI 3-Column Editorial Grid */}
        <section className="py-16 lg:py-24 border-b border-[#eeeeee]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
            <div className="min-w-0">
              <Reveal>
                <p className="text-[12px] font-bold tracking-[0.16em] uppercase text-brand mb-4">
                  {staticDept.index} &mdash; {staticDept.labelEn}
                </p>
                <h2
                  className="font-semibold text-black leading-[1.18] tracking-[-0.03em] break-keep"
                  style={{ fontSize: "clamp(30px, 3.8vw, 56px)" }}
                >
                  {dept.title.split("\n").map((line, i, arr) => (
                    <span key={i}>
                      {line}
                      {i < arr.length - 1 && <br />}
                    </span>
                  ))}
                  <span className="heading-accent-mark" aria-hidden="true" />
                </h2>
              </Reveal>
            </div>

            <div className="lg:col-span-2 min-w-0">
              <Reveal delay={0.08}>
                <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#999999] mb-4">
                  {dept.tagline}
                </p>
                <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-light text-black leading-[1.75] mb-7 break-keep">
                  {dept.description}
                </p>
                {dept.tags && dept.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {dept.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 border border-[#dddddd] bg-[#f7f7f7] text-[12px] font-semibold text-black"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </Reveal>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        {dept.products && dept.products.length > 0 && (
          <section className="py-16 lg:py-24 border-b border-[#eeeeee]">
            <Reveal>
              <div className="flex items-center gap-6 mb-10">
                <h3
                  className="font-semibold text-black shrink-0 tracking-[-0.02em]"
                  style={{ fontSize: "clamp(24px, 2.6vw, 36px)" }}
                >
                  {labels.capabilities}
                  <span className="heading-accent-mark" aria-hidden="true" />
                </h3>
                <div className="flex-1 h-px bg-[#eeeeee]" />
              </div>
            </Reveal>
            <ProductGrid products={dept.products} columns={2} />
          </section>
        )}

        {/* Contact */}
        <section className="py-16 lg:py-24">
          <Reveal>
            <ContactBand contacts={dept.contacts} />
          </Reveal>
        </section>
      </div>
    </div>
  );
}
