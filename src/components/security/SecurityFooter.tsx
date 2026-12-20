import Link from "next/link";

const quickLinks = [
  { label: "Home (Main)", href: "/" },
  { label: "CCTV & Security", href: "/security" },
  { label: "Products Catalog", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const securityServices = [
  "CCTV Camera Installation",
  "IP Camera Systems",
  "HD Surveillance Systems",
  "Video Door Phones",
  "Access Control Systems",
  "Biometric Attendance",
  "Intruder Alarm Systems",
  "Annual Maintenance (AMC)",
];

const socials = [
  { icon: "fab fa-facebook-f", label: "Facebook", href: "#" },
  { icon: "fab fa-instagram", label: "Instagram", href: "#" },
  { icon: "fab fa-linkedin-in", label: "LinkedIn", href: "#" },
  { icon: "fab fa-youtube", label: "YouTube", href: "#" },
  { icon: "fab fa-whatsapp", label: "WhatsApp", href: "https://wa.me/919626904991" },
];

export default function SecurityFooter() {
  return (
    <footer className="relative bg-[#03060e] border-t border-cyan-500/15 pt-20 pb-10 overflow-hidden">
      {/* Ambient cyber top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[2px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent pointer-events-none" />
      <div className="absolute -bottom-40 left-1/4 w-[480px] h-[300px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center">
              <div className="bg-white/95 rounded-xl px-3.5 py-2 shadow-[0_0_24px_rgba(6,182,212,0.18)] border border-cyan-400/25">
                <img
                  src="/images/smart-iot-solutions.png"
                  alt="Smart IoT Solutions"
                  className="h-11 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Smart IoT Solutions engineers high-precision CCTV surveillance, biometric access control, perimeter automation, and smart security ecosystems for homes, enterprises, and industries across South India.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  title={s.label}
                  className="w-9 h-9 rounded-lg bg-slate-900/90 border border-white/10 hover:border-cyan-400/60 hover:bg-cyan-500/15 text-slate-400 hover:text-cyan-300 flex items-center justify-center transition-all duration-200"
                >
                  <i className={`${s.icon} text-xs`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-cyan-300 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/40 group-hover:bg-cyan-400 transition" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 mb-6">
              Security Services
            </h4>
            <ul className="space-y-3">
              {securityServices.map((srv) => (
                <li key={srv}>
                  <a
                    href="#services"
                    className="text-sm text-slate-400 hover:text-cyan-300 transition-colors inline-flex items-center gap-2 group"
                  >
                    <i className="fas fa-chevron-right text-[9px] text-cyan-500/60 group-hover:translate-x-0.5 transition-transform"></i>
                    {srv}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 mb-6">
              Contact Command
            </h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                  <i className="fas fa-phone-alt fa-flip-horizontal text-xs"></i>
                </span>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    Direct Line &amp; Support
                  </div>
                  <a href="tel:+919626904991" className="text-slate-200 font-semibold hover:text-cyan-300 transition">
                    +91 96269 04991
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                  <i className="fas fa-envelope text-xs"></i>
                </span>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    Email
                  </div>
                  <a
                    href="mailto:info@smartsolutioniot.com"
                    className="text-slate-200 hover:text-cyan-300 transition break-all"
                  >
                    info@smartsolutioniot.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                  <i className="fas fa-map-marker-alt text-xs"></i>
                </span>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    Coimbatore HQ
                  </div>
                  <p className="text-slate-300 leading-relaxed text-xs mt-0.5">
                    Experience Center: RS Puram, Coimbatore - 641002 &amp; Tech Park, Coimbatore - 641062, Tamil Nadu
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Smart IoT Solutions. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-cyan-300 transition">
              About Company
            </Link>
            <span className="text-slate-700">|</span>
            <Link href="/products" className="hover:text-cyan-300 transition">
              Equipment Catalog
            </Link>
            <span className="text-slate-700">|</span>
            <Link href="/contact" className="hover:text-cyan-300 transition">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
