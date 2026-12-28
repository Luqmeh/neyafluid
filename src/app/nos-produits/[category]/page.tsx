import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { PageIntro } from "@/components/layout/PageIntro";
import { articleLabel, getCategories, getCategory, getProductsForCategory } from "@/lib/catalogue";
import { sectorForCategory } from "@/lib/sectors";
import { pageMetadata } from "@/lib/site";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return getCategories().map((category) => ({ category: category.id }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: categoryId } = await params;
  const category = getCategory(categoryId);
  if (!category) return { title: "Catalogue" };
  return pageMetadata(
    category.name,
    `${category.name} : ${articleLabel(category.count)} au catalogue NeyaFluid. Devis sur demande.`,
    `/nos-produits/${category.id}`,
  );
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categoryId } = await params;
  const category = getCategory(categoryId);
  if (!category) notFound();
  const products = getProductsForCategory(category.id);
  const sector = sectorForCategory(category.id);

  return (
    <>
      <PageIntro
        kicker="Catalogue"
        title={category.name}
        lead={`${articleLabel(products.length)}. Le chiffrage se demande pour chaque référence.`}
        crumbs={[
          { href: "/", label: "Accueil" },
          { href: "/nos-produits", label: "Catalogue" },
          ...(sector ? [{ href: `/solutions#${sector.id}`, label: sector.name }] : []),
          { label: category.name },
        ]}
      />
      <section className="page-gutter page-section">
        {sector && sector.categories.length > 1 ? (
          <ul className="mb-6 flex flex-wrap gap-2">
            {sector.categories.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/nos-produits/${item.id}`}
                  aria-current={item.id === category.id ? "page" : undefined}
                  className={`inline-flex rounded-md border px-2.5 py-1 text-sm ${
                    item.id === category.id ? "border-[#006a9a] bg-[#006a9a] font-medium text-white" : "border-line text-muted hover:bg-well"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
        <ul className="cols-wide grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
