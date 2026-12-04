import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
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
    <section className="bg-paper py-12 sm:py-16">
      <div className="page-shell">
        <nav aria-label="Fil d'Ariane" className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted">
          <Link href="/nos-produits" className="font-semibold text-navy hover:underline">
            Catalogue
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/nos-produits/${product.categoryId}`} className="hover:text-navy hover:underline">
            {product.categoryName}
          </Link>
        </nav>
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <Reveal>
          <article>
            {product.image ? (
              <div className="bg-white px-6 py-8">
                <ImageReveal className="flex min-h-80 items-center justify-center overflow-hidden">
                  <SeriesPhoto image={product.image} width={420} />
                </ImageReveal>
                {product.image.series ? <p className="mt-4 text-xs leading-relaxed text-muted">{seriesDisclaimer}</p> : null}
                {product.image.credit ? <p className="mt-1 text-xs text-muted">Source : {product.image.credit}</p> : null}
              </div>
            ) : (
              <p className="border border-line bg-white px-4 py-3 text-center text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted">
                Photo non disponible
              </p>
            )}
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-orange-ink">
              <Link href={`/nos-marques/${product.brandId}`} className="hover:underline">
                {product.brand}
              </Link>
            </p>
            {product.brandDetail ? <p className="mt-1 text-sm text-muted">{product.brandDetail}</p> : null}
            <h1 className="mt-3 break-words font-display text-4xl font-semibold leading-[0.95] text-navy sm:text-6xl">
              {product.name}
            </h1>
            {product.detail ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{product.detail}</p> : null}
            {product.referenceList.length > 0 ? (
              <div className="mt-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                  {product.referenceList.length > 1 ? "Références" : "Référence"}
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {product.referenceList.map((reference, index) => (
                    <li
                      key={`${reference}-${index}`}
                      className="break-words border border-line bg-white px-3 py-1.5 text-sm text-ink"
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
          </Reveal>
          <Reveal delay={0.08}>
            <QuotationForm productName={product.name} heading="Demander un devis" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
