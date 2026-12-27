import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: { absolute: "NeyaFluid — Équipements pour l'industrie et le bâtiment" },
  description:
    "Depuis Casablanca, NeyaFluid fournit des équipements de plomberie, de chauffage, de pompage et de bâtiment aux professionnels au Maroc. Devis sur demande.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
