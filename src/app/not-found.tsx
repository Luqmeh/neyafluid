import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: "Page introuvable",
  description: "Cette page n'existe pas sur le site NeyaFluid.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageIntro
        kicker="Erreur"
        title="Page introuvable"
        lead="Cette adresse ne correspond à aucune page. Revenez à l'accueil ou ouvrez le catalogue."
        crumbs={[
          { href: "/", label: "Accueil" },
          { label: "Page introuvable" },
        ]}
      />
      <section className="page-gutter page-section">
        <div className="flex flex-wrap gap-2">
          <Link href="/" className="btn btn-primary">
            Retour à l&apos;accueil
          </Link>
          <Link href="/nos-produits" className="btn btn-line">
            Voir les produits
          </Link>
        </div>
      </section>
    </>
  );
}
