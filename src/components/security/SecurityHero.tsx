"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const SecurityHeroCanvas = dynamic(() => import("./SecurityHeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(6,182,212,0.16),transparent_50%)] cyber-grid-bg" />
  ),
});

export default function SecurityHero() {
  const [spotlight, setSpotlight] = useState({ x: 65, y: 40 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-[94vh] flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden bg-[#040711]"
    >
      {/* Interactive Mouse-Following Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, rgba(6, 182, 212, 0.12), transparent 55%)`,
        }}
      />

      {/* Interactive 3D Three.js CCTV PTZ Camera + Radar + Cyber Grid */}
      <SecurityHeroCanvas />

      {/* Dark Gradient Overlays for Crisp Text Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#040711]/95 via-[#040711]/75 lg:via-[#040711]/60 to-transparent pointer-events-none z-[2]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#040711] via-[#040711]/75 to-transparent pointer-events-none z-[2]"
      />

      {/* Foreground Content */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 max-w-2xl">
            {/* Live Telemetry Pill */}
            <div className="sec-hero-enter inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 backdrop-blur-md mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Smart IoT Solutions · Surveillance Engineering
              </span>
            </div>

            {/* Bold Futuristic Headline */}
            <h1 className="sec-hero-enter-delay-1 font-heading text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-white leading-[1.08] tracking-tight mb-6">
              Intelligent{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500">
                CCTV &amp; Advanced
              </span>{" "}
              Security Systems
            </h1>

            {/* Supporting Description */}
            <p className="sec-hero-enter-delay-2 text-slate-300 text-base sm:text-lg leading-relaxed mb-9 max-w-xl">
              Precision-engineered IP surveillance, 4K night-vision optics, biometric access control, and unified smart perimeter defense—designed, installed, and supported by Coimbatore&apos;s trusted security specialists across South India.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="sec-hero-enter-delay-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
              <a
                href="#services"
                className="sec-glow-btn inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600 text-slate-950 font-bold text-sm uppercase tracking-wider"
              >
                <span>Explore Our Solutions</span>
                <i className="fas fa-arrow-right text-xs"></i>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-cyan-400/35 bg-slate-900/65 hover:bg-cyan-500/15 hover:border-cyan-300 text-white font-semibold text-sm uppercase tracking-wider backdrop-blur-md transition-all duration-200"
              >
                <i className="fas fa-shield-alt text-cyan-400 text-sm"></i>
                <span>Get a Free Consultation</span>
              </a>
            </div>

            {/* Live Spec Metrics Bar */}
            <div className="sec-hero-enter-delay-3 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10">
              <div className="rounded-xl bg-slate-900/55 border border-white/10 px-3.5 py-3 backdrop-blur-sm">
                <div className="font-mono text-xs text-cyan-400 font-bold">4K ULTRA-HD</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Color Night Optics</div>
              </div>
              <div className="rounded-xl bg-slate-900/55 border border-white/10 px-3.5 py-3 backdrop-blur-sm">
                <div className="font-mono text-xs text-cyan-400 font-bold">24/7 REMOTE</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Mobile Live View</div>
              </div>
              <div className="rounded-xl bg-slate-900/55 border border-white/10 px-3.5 py-3 backdrop-blur-sm">
                <div className="font-mono text-xs text-cyan-400 font-bold">250+ SITES</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Projects Delivered</div>
              </div>
              <div className="rounded-xl bg-slate-900/55 border border-white/10 px-3.5 py-3 backdrop-blur-sm">
                <div className="font-mono text-xs text-cyan-400 font-bold">8+ YEARS</div>
                <div className="text-[11px] text-slate-400 mt-0.5">South India Trust</div>
              </div>
            </div>
          </div>

          {/* Right HUD Telemetry Overlay (complements the 3D Three.js PTZ Camera behind it) */}
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-[480px] flex flex-col justify-end items-end pointer-events-none">
            <div className="sec-glass rounded-2xl p-4 sm:p-5 w-full sm:w-auto sm:min-w-[270px] border border-cyan-400/25 shadow-[0_15px_45px_rgba(0,0,0,0.6)] pointer-events-auto">
              <div className="flex items-center justify-between gap-4 mb-3 pb-2.5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300 font-bold">
                    PTZ-OPTIC // LIVE TRACKING
                  </span>
                </div>
                <span className="font-mono text-[10px] text-slate-400">IP67 · IR</span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="font-mono text-sm font-bold text-white">360°</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Pan Scan</div>
                </div>
                <div className="border-x border-white/10">
                  <div className="font-mono text-sm font-bold text-cyan-300">AI</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Motion Alert</div>
                </div>
                <div>
                  <div className="font-mono text-sm font-bold text-white">24/7</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">NVR Sync</div>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 mt-3 pt-2.5 border-t border-white/5 flex items-center gap-2">
                <i className="fas fa-mouse-pointer text-cyan-400 text-[10px]"></i>
                Move cursor to test interactive PTZ lens tracking
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
