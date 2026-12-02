import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { QuotationForm } from "@/components/quote/QuotationForm";
import { getProduct, getProductParams } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/site";

type ProductPageProps = {
  params: Promise<{ category: string; product: string }>;
};

export function generateStaticParams() {
  return getProductParams();
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { category, product: slug } = await params;
  const product = getProduct(category, slug);
  if (!product) return { title: "Produit" };
  const description = product.detail
    ? `${product.name}, ${product.brand}. ${product.detail} Devis sur demande.`
    : `${product.name}, ${product.brand}. Devis sur demande.`;
  return pageMetadata(product.name, description, `/nos-produits/${category}/${slug}`);
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { category, product: slug } = await params;
  const product = getProduct(category, slug);
  if (!product) notFound();

  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="page-shell">
        <Link href="/nos-produits" className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:underline">
          <ArrowLeft aria-hidden="true" size={16} />
          Retour au catalogue
        </Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">
          <Link href={`/nos-produits/${product.categoryId}`} className="hover:underline">
            {product.categoryName}
          </Link>
        </p>
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <article>
            <div className="flex min-h-56 items-center justify-center rounded-3xl bg-white px-8 py-10">
              {product.image ? (
                <SeriesPhoto image={product.image} width={360} />
              ) : (
                <p className="text-center text-xs font-medium uppercase tracking-[0.16em] text-muted">Photo non disponible</p>
              )}
            </div>
            {product.image?.series ? <p className="mt-3 text-xs text-muted">{seriesDisclaimer}</p> : null}
            {product.image?.credit ? <p className="mt-1 text-xs text-muted">Source : {product.image.credit}</p> : null}
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-orange-ink">{product.brand}</p>
            {product.brandDetail ? <p className="mt-1 text-sm text-muted">{product.brandDetail}</p> : null}
            <h1 className="mt-3 break-words font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
              {product.name}
            </h1>
            {product.detail ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{product.detail}</p> : null}
            {product.referenceList.length > 0 ? (
              <div className="mt-6">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-navy">
                  {product.referenceList.length > 1 ? "Références" : "Référence"}
                </h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {product.referenceList.map((reference, index) => (
                    <li
                      key={`${reference}-${index}`}
                      className="break-words rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink"
                    >
                      {reference}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {!product.detail && product.referenceList.length === 0 ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                Les caractéristiques de cet article se demandent avec le devis.
              </p>
            ) : null}
          </article>
          <QuotationForm productName={product.name} heading="Demander un devis" />
        </div>
      </div>
    </section>
  );
}
