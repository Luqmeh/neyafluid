import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { LandingPage } from "@/components/landing/LandingPage";
import "./landing.css";
import "./brand.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-landing-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "NeyaFluid — Équipements pour l'industrie et le bâtiment" },
  description:
    "Depuis Casablanca, NeyaFluid fournit des équipements de plomberie, de chauffage, de pompage et de bâtiment aux professionnels au Maroc. Devis sur demande.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className={`nf-landing ${mono.variable}`}>
      <LandingPage />
    </div>
  );
}
