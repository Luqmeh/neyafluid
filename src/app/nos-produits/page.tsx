import { FamilyGrid } from "@/components/catalogue/FamilyGrid";
import { getCategories } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Nos produits",
  "Familles d'équipements NeyaFluid : chauffage, plomberie, pompes, tubes PPR et meubles de salle de bain. Devis sur demande.",
  "/nos-produits",
);

export default function CataloguePage() {
  const categories = getCategories();

  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="page-shell">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">Catalogue</p>
        <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold text-navy sm:text-5xl">Nos produits</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {categories.length} familles sont proposées. Choisissez une famille pour voir les articles, puis demandez un
          devis. Il n&apos;y a pas de commande en ligne.
        </p>
        <FamilyGrid categories={categories} />
      </div>
    </section>
  );
}
