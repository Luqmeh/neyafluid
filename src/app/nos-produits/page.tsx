import { CatalogueExplorer } from "@/components/catalogue/CatalogueExplorer";
import { getAllProducts, getBrands, getCategories } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Nos produits",
  "Catalogue NeyaFluid : chauffage, pompage, tubes PPR et meubles de salle de bain. Recherche par famille et par marque. Devis sur demande.",
  "/nos-produits",
);

export default function CataloguePage() {
  const products = getAllProducts();
  const categories = getCategories().map((category) => ({ id: category.id, name: category.name }));
  const brands = getBrands().map((brand) => ({ id: brand.id, name: brand.name }));

  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="page-shell">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">Catalogue</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
          Nos produits
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Recherchez un article, une famille ou une marque. Le chiffrage se demande ensuite. Il n&apos;y a pas de
          commande en ligne.
        </p>
        <div className="mt-10">
          <CatalogueExplorer products={products} categories={categories} brands={brands} />
        </div>
      </div>
    </section>
  );
}
