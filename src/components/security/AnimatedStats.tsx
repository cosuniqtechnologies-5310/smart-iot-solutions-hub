"use client";

import { useEffect, useRef, useState } from "react";
import { REVIEWS } from "@/data/reviews";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
  sublabel: string;
  icon: string;
}

const stats: StatItem[] = [
  {
    target: 250,
    suffix: "+",
    label: "Projects Delivered",
    sublabel: "Across Homes & Enterprises",
    icon: "fas fa-shield-alt",
  },
  {
    target: 8,
    suffix: "+",
    label: "Years of Trust",
    sublabel: "Engineering Excellence Since 2019",
    icon: "fas fa-award",
  },
  {
    target: 50,
    suffix: "+",
    label: "Builder & Brand Partners",
    sublabel: "Across South India",
    icon: "fas fa-building",
  },
  {
    target: REVIEWS.length,
    suffix: "+",
    label: "5-Star Google Reviews",
    sublabel: "Verified Customer Feedback",
    icon: "fas fa-star",
  },
];

export default function AnimatedStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setCounts(stats.map((s) => s.target));
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1200;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(stats.map((s) => Math.round(s.target * eased)));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started]);

  return (
    <div
      ref={ref}
      className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-14"
    >
      {stats.map((stat, idx) => (
        <div
          key={stat.label}
          className="sec-glass rounded-2xl p-6 text-center relative overflow-hidden group hover:border-cyan-400/40 transition-colors"
        >
          <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-60 group-hover:opacity-100 transition" />
          <div className="w-11 h-11 mx-auto rounded-xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center text-cyan-400 text-base mb-4">
            <i className={stat.icon}></i>
          </div>
          <div className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {counts[idx]}
            <span className="text-cyan-400">{stat.suffix}</span>
          </div>
          <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-1.5">
            {stat.label}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">{stat.sublabel}</div>
        </div>
      ))}
    </div>
  );
}
