"use client";

import { useState } from "react";

export default function SecurityContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "CCTV Camera Installation",
    propertyType: "Residential Building / Villa",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Smart IoT Solutions, I would like a free security consultation.\nName: ${formData.name || "Visitor"}\nPhone: ${formData.phone || "N/A"}\nService: ${formData.service}\nProperty: ${formData.propertyType}\nDetails: ${formData.message || "Requesting site inspection & quote."}`
  );

  return (
    <section
      id="contact"
      className="relative py-24 lg:py-28 bg-[#050914] overflow-hidden border-t border-cyan-500/15"
    >
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[520px] h-[520px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 left-0 w-[460px] h-[460px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top CTA Banner */}
        <div className="sec-glass rounded-3xl p-8 sm:p-10 lg:p-12 mb-12 relative overflow-hidden border border-cyan-400/25">
          <div className="absolute inset-0 cyber-grid-bg-fine opacity-60 pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-400 font-bold mb-3">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                FREE SITE SURVEY &amp; SYSTEM DESIGN
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                Secure Your World With{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400">
                  Smarter Surveillance
                </span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Speak directly with our security engineers in Coimbatore for a complimentary site inspection, blind-spot camera blueprint, and transparent quotation across South India.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 w-full lg:w-auto shrink-0">
              <a
                href="#security-quote-form"
                className="sec-glow-btn inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider"
              >
                <span>Get a Free Quote</span>
                <i className="fas fa-arrow-down text-xs"></i>
              </a>
              <a
                href="https://wa.me/919626904991"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl border border-emerald-400/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-bold text-xs sm:text-sm uppercase tracking-wider transition"
              >
                <i className="fab fa-whatsapp text-base"></i>
                <span>WhatsApp Now</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Details + Interactive Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Info Column */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="sec-glass rounded-2xl p-6 sm:p-7 flex-grow flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-xl font-bold text-white mb-2">
                  Direct Security Command
                </h3>
                <p className="text-slate-400 text-sm mb-7 leading-relaxed">
                  Reach Smart IoT Solutions by phone, WhatsApp, or visit our Coimbatore Experience Center for live hardware demonstrations.
                </p>

                <div className="space-y-5">
                  <a
                    href="tel:+919626904991"
                    className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/70 border border-white/10 hover:border-cyan-400/40 transition group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shrink-0 group-hover:scale-105 transition">
                      <i className="fas fa-phone-alt fa-flip-horizontal"></i>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                        Call Direct
                      </div>
                      <div className="text-base font-bold text-white mt-0.5">
                        +91 96269 04991
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        Rapid response for installations &amp; AMC support
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/919626904991"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/70 border border-white/10 hover:border-emerald-400/40 transition group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-105 transition">
                      <i className="fab fa-whatsapp text-lg"></i>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                        WhatsApp Desk
                      </div>
                      <div className="text-base font-bold text-white mt-0.5">
                        +91 96269 04991
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        Share floor plans or site photos for instant estimates
                      </div>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/70 border border-white/10">
                    <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 shrink-0">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                        Address &amp; Experience Center
                      </div>
                      <div className="text-sm font-semibold text-white mt-0.5">
                        RS Puram, Coimbatore, Tamil Nadu 641002
                      </div>
                      <div className="text-xs text-slate-400 mt-1">
                        Office: No. 123, 1st Floor, Tech Park, Coimbatore - 641062
                      </div>
                      <div className="text-xs text-cyan-300 mt-1.5">
                        info@smartsolutioniot.com · hello@smartiotsolutions.in
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-2">
                  <i className="fas fa-globe-asia text-cyan-400"></i>
                  Serving Tamil Nadu, Karnataka &amp; Kerala
                </span>
                <span className="font-mono text-cyan-400">24/7 AMC</span>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div
              id="security-quote-form"
              className="sec-glass rounded-2xl p-6 sm:p-8 lg:p-9 h-full border border-cyan-500/25"
            >
              <div className="mb-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-400 font-bold">
                  CONSULTATION REQUEST
                </span>
                <h3 className="font-heading text-2xl font-bold text-white mt-1">
                  Book Your Free Security Audit
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm mt-1">
                  Share your requirements and our engineering team will contact you within 24 hours.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-2xl bg-cyan-500/10 border border-cyan-400/40 p-8 text-center my-6">
                  <div className="w-14 h-14 mx-auto rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300 text-2xl mb-4">
                    <i className="fas fa-check"></i>
                  </div>
                  <h4 className="font-heading text-xl font-bold text-white mb-2">
                    Consultation Request Logged
                  </h4>
                  <p className="text-slate-300 text-sm max-w-md mx-auto mb-6">
                    Thank you, <span className="text-cyan-300 font-semibold">{formData.name}</span>. Our Smart IoT Solutions engineering team will reach out shortly, or connect immediately via WhatsApp.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/919626904991?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition"
                    >
                      <i className="fab fa-whatsapp text-base"></i>
                      Send Details on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer px-5 py-3 rounded-xl border border-white/15 text-slate-300 hover:text-white text-xs font-semibold uppercase tracking-wider transition"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="sec-name"
                        className="block font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="sec-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your full name"
                        className="w-full rounded-xl bg-slate-950/80 border border-white/15 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="sec-phone"
                        className="block font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="sec-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl bg-slate-950/80 border border-white/15 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="sec-email"
                        className="block font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="sec-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="w-full rounded-xl bg-slate-950/80 border border-white/15 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="sec-property"
                        className="block font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-1.5"
                      >
                        Property / Sector
                      </label>
                      <select
                        id="sec-property"
                        value={formData.propertyType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            propertyType: e.target.value,
                          })
                        }
                        className="w-full rounded-xl bg-slate-950/90 border border-white/15 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 px-4 py-3 text-sm text-white outline-none transition cursor-pointer"
                      >
                        <option>Residential Building / Villa</option>
                        <option>Commercial Office</option>
                        <option>Retail Shop / Showroom</option>
                        <option>Industrial Facility</option>
                        <option>School / College</option>
                        <option>Hospital / Clinic</option>
                        <option>Warehouse / Logistics</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="sec-service"
                      className="block font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-1.5"
                    >
                      Required Security Solution
                    </label>
                    <select
                      id="sec-service"
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full rounded-xl bg-slate-950/90 border border-white/15 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 px-4 py-3 text-sm text-white outline-none transition cursor-pointer"
                    >
                      <option>CCTV Camera Installation</option>
                      <option>IP Camera &amp; NVR Surveillance System</option>
                      <option>HD Surveillance &amp; DVR Upgrade</option>
                      <option>Video Door Phone &amp; Intercom</option>
                      <option>Access Control &amp; Biometric Attendance</option>
                      <option>Intruder Alarm &amp; Smart Perimeter Security</option>
                      <option>Annual Maintenance Contract (AMC)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="sec-message"
                      className="block font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-1.5"
                    >
                      Project Requirements *
                    </label>
                    <textarea
                      id="sec-message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Approximate camera count, site location, or security goals..."
                      className="w-full rounded-xl bg-slate-950/80 border border-white/15 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none resize-none transition"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="sec-glow-btn cursor-pointer flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider"
                    >
                      <span>Request Free Quote</span>
                      <i className="fas fa-paper-plane text-xs"></i>
                    </button>
                    <a
                      href={`https://wa.me/919626904991?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-cyan-500/30 bg-slate-900/75 hover:bg-cyan-500/15 text-cyan-200 font-semibold text-xs uppercase tracking-wider transition"
                    >
                      <i className="fab fa-whatsapp text-emerald-400 text-base"></i>
                      <span>Quick WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
