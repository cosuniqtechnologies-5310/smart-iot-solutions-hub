"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import type { TourStage } from "./VillaSecurityCanvas";

const VillaSecurityCanvas = dynamic(() => import("./VillaSecurityCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-amber-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-sky-700">
        <div className="w-10 h-10 rounded-full border-2 border-sky-200 border-t-sky-600 animate-spin" />
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
          Loading 3D Villa Tour...
        </span>
      </div>
    </div>
  ),
});

const STAGES: {
  id: TourStage;
  num: string;
  label: string;
  icon: string;
  detail: string;
}[] = [
  {
    id: "exterior",
    num: "01",
    label: "Exterior & CCTV",
    icon: "fas fa-video",
    detail: "4K CCTV Cameras · Perimeter IR Fence · Solar & Pool",
  },
  {
    id: "gate",
    num: "02",
    label: "Smart Gate",
    icon: "fas fa-torii-gate",
    detail: "Automated Sliding Gate · Photocell Safety · Video Intercom",
  },
  {
    id: "living",
    num: "03",
    label: "Living & Smart TV",
    icon: "fas fa-tv",
    detail: "4K Smart TV · Surround Audio · Smart AC · Voice Hub",
  },
  {
    id: "kitchen",
    num: "04",
    label: "Smart Kitchen",
    icon: "fas fa-utensils",
    detail: "Smart Fridge · Induction · Pendant Lights · Gas Sensor",
  },
  {
    id: "bedroom",
    num: "05",
    label: "Master Suite",
    icon: "fas fa-bed",
    detail: "Motorized Curtains · Mood Lighting · Smart Climate",
  },
];

export default function VillaSecurityHero() {
  const [activeStage, setActiveStage] = useState<TourStage>("exterior");
  const [autoTour, setAutoTour] = useState(true);
  const [gateOpen, setGateOpen] = useState(false);
  const [curtainsOpen, setCurtainsOpen] = useState(true);
  const [lightsOn, setLightsOn] = useState(true);
  const [tvOn, setTvOn] = useState(true);

  const currentMeta = STAGES.find((s) => s.id === activeStage) ?? STAGES[0];

  const handleSelectStage = (stage: TourStage) => {
    setActiveStage(stage);
    setAutoTour(false);
  };

  return (
    <section className="relative min-h-screen lg:h-screen w-full overflow-hidden bg-gradient-to-br from-[#e8f4ff] via-[#f9fcff] to-[#fdf6ea] flex flex-col justify-between pt-20 pb-4 lg:pt-20 lg:pb-5">
      {/* Full-Viewport Interactive 3D Smart Villa Exterior-to-Interior Tour */}
      <div className="absolute inset-0 z-0">
        <VillaSecurityCanvas
          activeStage={activeStage}
          autoTour={autoTour}
          onStageChange={setActiveStage}
          gateOpen={gateOpen}
          curtainsOpen={curtainsOpen}
          lightsOn={lightsOn}
          tvOn={tvOn}
        />
      </div>

      {/* Subtle Left Vignette only where text sits (leaves 3D Villa crystal clear!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[42%] z-[1] bg-gradient-to-r from-white/88 via-white/55 to-transparent"
      />

      {/* Minimal, Crisp Hero Content */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 my-auto pointer-events-none">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Left Compact Text Block */}
          <div className="max-w-md pointer-events-auto">
            <div className="sec-hero-enter inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-200 bg-white/95 shadow-xs mb-3.5">
              <span className="w-2 h-2 rounded-full bg-sky-600 animate-pulse" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-sky-700">
                Smart IoT Solutions · 3D Villa Tour
              </span>
            </div>

            <h1 className="sec-hero-enter-delay-1 font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-[#0c121e] leading-[1.1] tracking-tight mb-3">
              Smart Security &amp;{" "}
              <span className="text-[#b88224]">Home Automation</span>
            </h1>

            <p className="sec-hero-enter-delay-2 text-slate-700 text-sm sm:text-[0.95rem] leading-relaxed mb-5 font-medium">
              4K CCTV, automated gates, smart TV &amp; living, modular kitchen automation, curtains, and lighting—all in one intelligent villa.
            </p>

            {/* Clean Compact CTAs */}
            <div className="sec-hero-enter-delay-3 flex flex-wrap items-center gap-2.5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0c121e] hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-wider shadow-md transition"
              >
                <span>Free Consultation</span>
                <i className="fas fa-arrow-right text-[10px]"></i>
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white/95 hover:border-[#ca9740] text-[#0c121e] font-bold text-xs uppercase tracking-wider shadow-xs transition"
              >
                <span>Products</span>
              </Link>
              <a
                href="https://wa.me/919626904991"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Smart IoT Solutions"
                title="WhatsApp Us"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 shadow-xs transition"
              >
                <i className="fab fa-whatsapp text-lg"></i>
              </a>
            </div>
          </div>

          {/* Floating Live Room Caption Pill (Top-Right over 3D View) */}
          <div className="pointer-events-auto lg:self-start mt-2 lg:mt-0">
            <div className="sec-glass-bright rounded-2xl px-4 py-2.5 shadow-md flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center text-xs shrink-0">
                <i className={currentMeta.icon}></i>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-bold text-sky-700 uppercase tracking-wider">
                    {currentMeta.num} · {currentMeta.label}
                  </span>
                  {autoTour && (
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 font-mono text-[9px] font-bold uppercase">
                      Auto Pan
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-600 font-medium">
                  {currentMeta.detail}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sleek Single-Row Bottom Cinematic Pan-Shot & Device Control Bar */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 mt-4 lg:mt-0">
        <div className="sec-glass-bright rounded-2xl p-2.5 sm:p-3 shadow-[0_12px_36px_rgba(15,23,42,0.1)] flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-2.5">
          {/* Pan-Shot Tour Chapters */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoTour((prev) => !prev)}
              title={autoTour ? "Pause Auto Pan Tour" : "Resume Auto Pan Tour"}
              className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                autoTour
                  ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
                  : "bg-white border-slate-300 text-slate-700 hover:border-sky-400"
              }`}
            >
              <i className={`fas ${autoTour ? "fa-pause" : "fa-play"} text-[9px]`}></i>
              <span>{autoTour ? "Auto Pan" : "Play Tour"}</span>
            </button>

            <span className="hidden sm:inline-block w-[1px] h-5 bg-slate-200 mx-0.5" />

            {STAGES.map((stage) => {
              const isActive = activeStage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleSelectStage(stage.id)}
                  className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold transition ${
                    isActive
                      ? "bg-[#0c121e] text-white shadow-sm"
                      : "bg-slate-100/90 text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                  }`}
                >
                  <i className={`${stage.icon} text-[10px] ${isActive ? "text-[#dfb45e]" : "text-slate-500"}`}></i>
                  <span>{stage.label}</span>
                </button>
              );
            })}
          </div>

          {/* Live Smart Device Toggles */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setGateOpen((p) => !p)}
              className={`cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                gateOpen
                  ? "bg-amber-100 border-amber-300 text-amber-900"
                  : "bg-white border-slate-200 text-slate-700 hover:border-amber-300"
              }`}
            >
              <i className={`fas ${gateOpen ? "fa-lock-open" : "fa-lock"} text-[10px] text-[#b88224]`}></i>
              <span>Gate</span>
            </button>

            <button
              type="button"
              onClick={() => setCurtainsOpen((p) => !p)}
              className={`cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                curtainsOpen
                  ? "bg-sky-100 border-sky-300 text-sky-900"
                  : "bg-white border-slate-200 text-slate-700 hover:border-sky-300"
              }`}
            >
              <i className="fas fa-person-booth text-[10px] text-sky-600"></i>
              <span>Curtains</span>
            </button>

            <button
              type="button"
              onClick={() => setLightsOn((p) => !p)}
              className={`cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                lightsOn
                  ? "bg-amber-50 border-amber-300 text-amber-900"
                  : "bg-white border-slate-200 text-slate-500"
              }`}
            >
              <i className={`fas fa-lightbulb text-[10px] ${lightsOn ? "text-amber-500" : "text-slate-400"}`}></i>
              <span>Lights</span>
            </button>

            <button
              type="button"
              onClick={() => setTvOn((p) => !p)}
              className={`cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                tvOn
                  ? "bg-sky-50 border-sky-300 text-sky-900"
                  : "bg-white border-slate-200 text-slate-500"
              }`}
            >
              <i className={`fas fa-tv text-[10px] ${tvOn ? "text-sky-600" : "text-slate-400"}`}></i>
              <span>Smart TV</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
