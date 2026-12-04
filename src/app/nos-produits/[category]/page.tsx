import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { PageIntro } from "@/components/motion/PageIntro";
import { Reveal } from "@/components/motion/reveal";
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
    <section className="bg-paper py-16 sm:py-20">
      <div className="page-shell">
        <nav aria-label="Fil d'Ariane" className="text-sm text-muted">
          <Link href="/nos-produits" className="inline-flex items-center gap-2 font-semibold text-navy hover:underline">
            <ArrowLeft aria-hidden="true" size={16} />
            Catalogue
          </Link>
          {sector ? (
            <>
              <span aria-hidden="true"> · </span>
              <Link href={`/solutions#${sector.id}`} className="hover:text-navy hover:underline">
                {sector.name}
              </Link>
            </>
          ) : null}
        </nav>
        <div className="mt-8">
          <PageIntro
            eyebrow={sector?.name ?? "Catalogue"}
            title={category.name}
            lede={`${articleLabel(products.length)}. Le chiffrage se demande pour chaque référence.`}
          />
        </div>
        {sector && sector.categories.length > 1 ? (
          <ul className="mt-6 flex flex-wrap gap-2">
            {sector.categories.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/nos-produits/${item.id}`}
                  aria-current={item.id === category.id ? "page" : undefined}
                  className={`inline-flex border px-3 py-1.5 text-sm ${
                    item.id === category.id ? "border-navy bg-navy text-white" : "border-line bg-white text-navy"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
        <Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
