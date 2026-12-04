import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable",
  description: "Cette page n'existe pas sur le site NeyaFluid.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">Page introuvable</h1>
      <p className="mt-2 max-w-xl text-sm text-muted">
        Cette adresse ne correspond à aucune page. Revenez à l&apos;accueil ou ouvrez le catalogue.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href="/" className="btn btn-primary">
          Retour à l&apos;accueil
        </Link>
        <Link href="/nos-produits" className="btn btn-line">
          Voir les produits
        </Link>
      </div>
    </section>
  );
}
