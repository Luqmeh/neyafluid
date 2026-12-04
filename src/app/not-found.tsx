import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/motion/PageIntro";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Page introuvable",
  description: "Cette page n'existe pas sur le site NeyaFluid.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <div className="page-shell">
        <PageIntro
          eyebrow="Erreur 404"
          title="Page introuvable"
          lede="Cette adresse ne correspond à aucune page. Revenez à l'accueil ou ouvrez le catalogue pour demander un devis."
        />
        <Reveal>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-orange">
            Retour à l&apos;accueil
          </Link>
          <Link href="/solutions" className="btn btn-line">
            Voir les solutions
          </Link>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
