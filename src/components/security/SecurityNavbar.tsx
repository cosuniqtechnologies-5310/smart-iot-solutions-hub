"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SecurityNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/82 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.05)] py-2.5">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <img
            src="/images/smart-iot-solutions.png"
            alt="Smart IoT Solutions"
            className="h-10 sm:h-11 w-auto object-contain"
          />
          <div className="hidden xl:flex flex-col border-l border-slate-200 pl-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-sky-600 font-bold">
              3D Villa Experience
            </span>
            <span className="text-xs text-slate-600 font-medium">
              CCTV Security &amp; Smart Home Automation
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[0.85rem] font-semibold text-slate-700 hover:text-sky-600 transition-colors relative py-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-sky-500 hover:after:w-full after:transition-all"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href="tel:+919626904991"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50 text-slate-800 text-xs font-bold tracking-wide transition shadow-xs"
          >
            <i className="fas fa-phone-alt fa-flip-horizontal text-sky-600 text-[11px]"></i>
            <span>+91 96269 04991</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#ca9740] to-[#dfb45e] text-white font-bold text-xs uppercase tracking-wider shadow-[0_6px_18px_rgba(202,151,64,0.35)] hover:shadow-[0_10px_24px_rgba(202,151,64,0.48)] hover:-translate-y-0.5 transition"
          >
            <span>Free Site Visit</span>
            <i className="fas fa-arrow-right text-[10px]"></i>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
          className="lg:hidden w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-800 flex items-center justify-center cursor-pointer hover:bg-slate-50 transition"
        >
          <i className={`fas ${mobileOpen ? "fa-times" : "fa-bars"} text-lg`}></i>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-2xl border-t border-slate-200 px-6 py-5 shadow-xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-semibold text-slate-700 hover:text-sky-600 border-b border-slate-100 transition"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="tel:+919626904991"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs font-bold"
            >
              <i className="fas fa-phone-alt fa-flip-horizontal text-sky-600"></i>
              +91 96269 04991
            </a>
            <a
              href="https://wa.me/919626904991"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#ca9740] to-[#dfb45e] text-white font-bold text-xs uppercase tracking-wider"
            >
              <i className="fab fa-whatsapp text-sm"></i>
              WhatsApp Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
