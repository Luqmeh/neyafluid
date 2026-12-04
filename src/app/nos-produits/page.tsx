import { CatalogueExplorer } from "@/components/catalogue/CatalogueExplorer";
import { PageIntro } from "@/components/motion/PageIntro";
import { Reveal } from "@/components/motion/reveal";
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
    <section className="bg-paper py-16 sm:py-24">
      <div className="page-shell">
        <PageIntro
          eyebrow="Catalogue"
          title="Nos produits"
          lede="Recherchez un article, une famille ou une marque. Le chiffrage se demande ensuite. Il n'y a pas de commande en ligne."
        />
        <Reveal className="mt-10">
          <CatalogueExplorer products={products} categories={categories} brands={brands} />
        </Reveal>
      </div>
    </section>
  );
}
