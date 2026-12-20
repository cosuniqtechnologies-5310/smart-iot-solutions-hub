import type { Metadata } from "next";
import "./security.css";
import SecurityNavbar from "@/components/security/SecurityNavbar";
import VillaSecurityHero from "@/components/security/VillaSecurityHero";

export const metadata: Metadata = {
  title: "3D Smart Villa — CCTV Security & Home Automation | Smart IoT Solutions",
  description:
    "Interactive sunlit 3D luxury villa showcasing 4K CCTV surveillance, perimeter IR sensors, automated sliding gates, motorized curtains, smart lighting, digital locks, and climate control.",
};

export default function SecurityLandingPage() {
  return (
    <div className="security-page min-h-screen font-body">
      <SecurityNavbar />
      <main>
        <VillaSecurityHero />
      </main>
    </div>
  );
}
