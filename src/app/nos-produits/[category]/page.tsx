import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { getCategories, getCategory, getProductsForCategory } from "@/lib/catalogue";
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
    `${category.name} : ${category.count} ${category.count > 1 ? "articles" : "article"} au catalogue NeyaFluid. Devis sur demande.`,
    `/nos-produits/${category.id}`,
  );
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categoryId } = await params;
  const category = getCategory(categoryId);
  if (!category) notFound();
  const products = getProductsForCategory(category.id);

  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="page-shell">
        <Link href="/nos-produits" className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:underline">
          <ArrowLeft aria-hidden="true" size={16} />
          Retour au catalogue
        </Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">Famille</p>
        <h1 className="mt-3 max-w-3xl break-words font-display text-4xl font-semibold text-navy sm:text-5xl">
          {category.name}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {products.length} {products.length > 1 ? "articles" : "article"}. Le chiffrage se demande pour chaque
          référence.
        </p>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
