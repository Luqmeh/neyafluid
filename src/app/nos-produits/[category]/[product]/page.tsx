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
        <Reveal className="mt-10">
          <p className="text-sm text-muted">
            <Link href={`/nos-marques/${product.brandId}`} className="hover:underline">
              {product.brand}
            </Link>
            {product.brandDetail ? <span> · {product.brandDetail}</span> : null}
          </p>
          <h1 className="mt-3 max-w-4xl break-words font-display text-5xl font-medium leading-[1.02] text-ink sm:text-6xl">
            {product.name}
          </h1>
          {product.detail ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{product.detail}</p> : null}
          {!product.detail && product.referenceList.length === 0 ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Les caractéristiques de cet article se demandent avec le devis.
            </p>
          ) : null}
        </Reveal>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
          <Reveal>
            {product.image ? (
              <figure>
                <div className="photo-frame px-6 py-10">
                  <ImageReveal className="flex min-h-80 items-center justify-center overflow-hidden">
                    <SeriesPhoto image={product.image} width={640} />
                  </ImageReveal>
                </div>
                {product.image.series ? <p className="mt-4 text-xs leading-relaxed text-muted">{seriesDisclaimer}</p> : null}
                {product.image.credit ? <p className="mt-1 text-xs text-muted">Source : {product.image.credit}</p> : null}
              </figure>
            ) : (
              <p className="bg-cream px-6 py-16 text-center font-display text-2xl font-medium text-muted">
                Photo non disponible
              </p>
            )}
            {product.referenceList.length > 0 ? (
              <div className="mt-6">
                <h2 className="text-sm text-muted">{product.referenceList.length > 1 ? "Références" : "Référence"}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {product.referenceList.map((reference, index) => (
                    <li key={`${reference}-${index}`} className="break-words border border-line px-3 py-1.5 text-sm text-ink">
                      {reference}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </Reveal>
          <Reveal delay={0.08}>
            <QuotationForm productName={product.name} heading="Demander un devis" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
