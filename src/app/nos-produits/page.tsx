import { CatalogueExplorer } from "@/components/catalogue/CatalogueExplorer";
import { getAllProducts, getBrands, getCategories } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Nos produits",
  "Catalogue NeyaFluid : chauffage, pompage, tubes PPR et meubles de salle de bain. Recherche par famille et par marque. Devis sur demande.",
  "/nos-produits",
);

type CataloguePageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function CataloguePage({ searchParams }: CataloguePageProps) {
  const { q } = await searchParams;
  const products = getAllProducts();
  const categories = getCategories().map((category) => ({ id: category.id, name: category.name }));
  const brands = getBrands().map((brand) => ({ id: brand.id, name: brand.name }));

  return (
    <section className="px-4 py-6 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">Produits</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Recherchez un article, une famille ou une marque. Le chiffrage se demande ensuite. Il n&apos;y a pas de commande en ligne.
      </p>
      <h2 className="mt-6 border-t border-line pt-5 text-base font-semibold">Tous les produits</h2>
      <div className="mt-4">
        <CatalogueExplorer products={products} categories={categories} brands={brands} initialQuery={q ?? ""} />
      </div>
    </section>
  );
}
