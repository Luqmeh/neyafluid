import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/catalogue/ProductCard";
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
    <section className="page-gutter page-section">
      <nav aria-label="Fil d'Ariane" className="text-sm text-muted">
        <Link href="/nos-produits" className="hover:text-blue">
          Catalogue
        </Link>
        {sector ? (
          <>
            <span aria-hidden="true"> / </span>
            <Link href={`/solutions#${sector.id}`} className="hover:text-blue">
              {sector.name}
            </Link>
          </>
        ) : null}
      </nav>
      <h1 className="page-title mt-3">{category.name}</h1>
      <p className="mt-2 text-sm text-muted">{articleLabel(products.length)}. Le chiffrage se demande pour chaque référence.</p>
      {sector && sector.categories.length > 1 ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {sector.categories.map((item) => (
            <li key={item.id}>
              <Link
                href={`/nos-produits/${item.id}`}
                aria-current={item.id === category.id ? "page" : undefined}
                className={`inline-flex rounded-md border px-2.5 py-1 text-sm ${
                  item.id === category.id ? "border-[#f0a030] bg-[#f0a030] font-medium text-ink" : "border-line text-muted hover:bg-well"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <ul className="cols-wide mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
