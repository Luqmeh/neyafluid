import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable",
  description: "Cette page n'existe pas sur le site NeyaFluid.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <div className="page-shell">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">Erreur 404</p>
        <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold text-navy sm:text-5xl">Page introuvable</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          Cette adresse ne correspond à aucune page. Revenez à l&apos;accueil ou ouvrez le catalogue pour demander un
          devis.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white"
          >
            Retour à l&apos;accueil
          </Link>
          <Link
            href="/nos-produits"
            className="inline-flex items-center justify-center rounded-full border border-navy px-5 py-3 text-sm font-semibold text-navy"
          >
            Voir le catalogue
          </Link>
        </div>
      </div>
    </section>
  );
}
