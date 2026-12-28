import Link from "next/link";
import { CatalogueExplorer } from "@/components/catalogue/CatalogueExplorer";
import { PageIntro } from "@/components/layout/PageIntro";
import { getAllProducts, getBrands, getCategories } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Nos produits",
  "Catalogue NeyaFluid : chauffage, pompage, tubes et équipements de bâtiment. Recherche par famille et par marque. Devis sur demande.",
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
  const brandStrip = getBrands().filter((brand) => brand.id !== "a-confirmer");

  return (
    <>
      <PageIntro
        kicker="Catalogue complet"
        title="Tous nos produits"
        lead="Explorez les familles du catalogue — chauffage, eau chaude, pompage, réseaux et équipements de bâtiment. Le chiffrage se demande ensuite. Il n'y a pas de commande en ligne."
        crumbs={[
          { href: "/", label: "Accueil" },
          { label: "Catalogue" },
        ]}
        actions={
          <>
            <Link href="/contact" className="btn btn-primary">
              Demander un devis
            </Link>
            <span className="inline-flex items-center rounded-full border border-white/25 px-3 py-2 text-sm">
              {products.length} articles au catalogue
            </span>
          </>
        }
      />
      <section className="border-b border-line bg-[#e7eef6] py-5">
        <div className="page-gutter">
          <p className="text-xs font-bold tracking-[0.16em] text-muted uppercase">Nos marques</p>
          <ul className="brand-strip mt-3 flex gap-2 pb-1">
            {brandStrip.map((brand) => (
              <li key={brand.id} className="shrink-0">
                <Link href={`/nos-marques/${brand.id}`} className="brand-chip min-h-12 min-w-0 px-4 text-sm">
                  {brand.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="page-gutter page-section">
        <CatalogueExplorer products={products} categories={categories} brands={brands} initialQuery={q ?? ""} />
      </section>
    </>
  );
}
