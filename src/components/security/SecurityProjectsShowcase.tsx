"use client";

import { useState } from "react";
import Link from "next/link";

interface InstallationItem {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Perimeter & Gates";
  region: string;
  image: string;
  systems: string[];
  summary: string;
}

const installations: InstallationItem[] = [
  {
    id: "villa-perimeter-cctv",
    title: "Luxury Villa Surveillance & Smart Perimeter",
    category: "Residential",
    region: "Coimbatore & Ooty",
    image: "/images/sol_luxury_villa.jpg",
    systems: ["4K IP CCTV", "Video Door Phone", "Automated Gate"],
    summary:
      "Multi-zone outdoor night-vision camera grid integrated with remote smartphone viewing and motorized entry security.",
  },
  {
    id: "corporate-access-monitoring",
    title: "Corporate Office Access Control & Surveillance",
    category: "Commercial",
    region: "Bangalore & Coimbatore",
    image: "/images/sol_office.jpg",
    systems: ["Biometric Access", "NVR Surveillance", "Structured Cabling"],
    summary:
      "Multi-floor IP dome camera architecture paired with biometric attendance terminals and centralized NVR storage.",
  },
  {
    id: "site-deployment-real",
    title: "Field-Executed Residential Security Integration",
    category: "Residential",
    region: "South India",
    image: "/images/real/real-images-1.jpeg",
    systems: ["HD Cameras", "Clean Concealed Wiring", "Mobile Remote View"],
    summary:
      "On-site engineered installation with weather-sealed conduit routing, blind-spot elimination, and instant mobile alerts.",
  },
  {
    id: "perimeter-gate-defense",
    title: "Motorized Gate & Boom Barrier Entry Security",
    category: "Perimeter & Gates",
    region: "Chennai & Coimbatore",
    image: "/images/hero_gate_1786093948118.png",
    systems: ["Gate Operators", "Photocell Safety", "License/Entry Cameras"],
    summary:
      "Automated swing/sliding gate and boom barrier deployment synchronized with dedicated entry-point surveillance cameras.",
  },
  {
    id: "commercial-hub-security",
    title: "Enterprise Complex & Retail Monitoring",
    category: "Commercial",
    region: "Tamil Nadu & Karnataka",
    image: "/images/auto_office_1786094016416.png",
    systems: ["PTZ Tracking", "Multi-Channel NVR", "24/7 AMC Support"],
    summary:
      "Wide-area surveillance engineered for high-footfall lobbies, parking bays, and retail perimeters with continuous recording.",
  },
  {
    id: "estate-complete-security",
    title: "Gated Estate & Villa Security Ecosystem",
    category: "Perimeter & Gates",
    region: "Mysuru & Kerala",
    image: "/images/auto_villa_1786093987554.png",
    systems: ["Intruder Sensors", "IP Bullet Cameras", "Smart Locks"],
    summary:
      "Unified residential security combining perimeter motion sensors, smart digital locks, and high-definition outdoor optics.",
  },
];

const filters = ["All", "Residential", "Commercial", "Perimeter & Gates"] as const;

export default function SecurityProjectsShowcase() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const visibleItems =
    activeFilter === "All"
      ? installations
      : installations.filter((item) => item.category === activeFilter);

  return (
    <div>
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12">
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold shadow-[0_0_24px_rgba(6,182,212,0.35)]"
                  : "bg-slate-900/80 text-slate-300 border border-white/10 hover:border-cyan-400/45 hover:text-cyan-200"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="sec-glass sec-glass-hover group rounded-2xl overflow-hidden flex flex-col"
          >
            {/* Image Viewport */}
            <div className="relative h-60 sm:h-64 overflow-hidden bg-slate-950">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070d1c] via-[#070d1c]/25 to-transparent" />

              {/* Subtle Hover Scan Bar */}
              <div className="sec-scan-bar pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-cyan-400/25 to-transparent opacity-0" />

              {/* Badges */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#040711]/85 backdrop-blur-md border border-cyan-400/35 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-widest">
                  {item.category}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#040711]/75 backdrop-blur-md border border-white/15 text-slate-200 text-[10px] font-medium flex items-center gap-1.5">
                  <i className="fas fa-map-marker-alt text-cyan-400 text-[9px]"></i>
                  {item.region}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="font-heading text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-2.5 leading-snug">
                {item.title}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-5 flex-grow">
                {item.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                {item.systems.map((sys) => (
                  <span
                    key={sys}
                    className="px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-200 font-mono text-[10px] font-medium"
                  >
                    {sys}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Link to Full Projects Page */}
      <div className="mt-10 text-center">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl border border-cyan-500/30 bg-slate-900/70 hover:bg-cyan-500/15 hover:border-cyan-400 text-cyan-200 hover:text-white text-xs font-bold uppercase tracking-widest transition"
        >
          <span>View Complete Project Portfolio</span>
          <i className="fas fa-arrow-right text-[10px]"></i>
        </Link>
      </div>
    </div>
  );
}
