"use client";

import { useEffect, useRef, useState } from "react";
import type { HeroStat } from "@/types/business";

function CountUp({ value }: { value: string }) {
  const [displayed, setDisplayed] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const numMatch = value.match(/\d+/);
          if (!numMatch) {
            setDisplayed(value);
            return;
          }
          const target = parseInt(numMatch[0], 10);
          const suffix = value.replace(/\d+/, "");
          const duration = 1000;
          const steps = 36;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + increment, target);
            setDisplayed(Math.round(current) + suffix);
            if (current >= target) clearInterval(timer);
          }, duration / steps);
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{displayed}</span>;
}

export function StatsBand({ stats }: { stats: HeroStat[] }) {
  return (
    <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      {stats.map((stat) => (
        <div key={stat.label} className="hero-glass-card p-5 sm:p-6 min-w-0">
          <p
            className="font-light text-white leading-none tracking-tight"
            style={{ fontSize: "clamp(28px, 3vw, 42px)" }}
          >
            <CountUp value={stat.value} />
          </p>
          <p className="mt-2.5 text-[12px] font-semibold tracking-[0.12em] text-white/70 uppercase break-keep">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
