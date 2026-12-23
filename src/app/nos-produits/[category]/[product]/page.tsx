import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { ProductSpecs } from "@/components/catalogue/ProductSpecs";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { QuotationForm } from "@/components/quote/QuotationForm";
import { getProduct, getProductParams, getProductsForCategory } from "@/lib/catalogue";
import { pageMetadata, quoteWhatsAppUrl } from "@/lib/site";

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
  const related = getProductsForCategory(product.categoryId)
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  return (
    <section className="page-gutter py-6">
      <nav aria-label="Fil d'Ariane" className="text-sm text-muted">
        <Link href="/nos-produits" className="hover:text-blue">
          Catalogue
        </Link>
        <span aria-hidden="true"> / </span>
        <Link href={`/nos-produits/${product.categoryId}`} className="hover:text-blue">
          {product.categoryName}
        </Link>
      </nav>
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-[minmax(0,46rem)_minmax(20rem,1fr)]">
        <figure>
          {product.image ? (
            <div className="plate flex aspect-square items-center justify-center p-8">
              <SeriesPhoto image={product.image} width={640} className="max-h-full max-w-full object-contain" />
            </div>
          ) : (
            <p className="plate flex aspect-square items-center justify-center text-xs text-muted">
              Photo non disponible
            </p>
          )}
          {product.image?.series ? <p className="mt-3 text-xs leading-relaxed text-muted">{seriesDisclaimer}</p> : null}
          {product.image?.credit ? <p className="mt-1 text-xs text-muted">Source : {product.image.credit}</p> : null}
        </figure>
        <div>
          <p className="text-[11px] font-medium tracking-wide text-muted uppercase">
            <Link href={`/nos-marques/${product.brandId}`} className="hover:text-blue">
              {product.brand}
            </Link>
          </p>
          {product.brandDetail ? <p className="mt-1 text-sm text-muted">{product.brandDetail}</p> : null}
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">{product.name}</h1>
          {product.series ? <p className="mt-1 text-sm text-muted">Série {product.series}</p> : null}
          <p className="mt-2 text-sm">
            <Link href={`/nos-produits/${product.categoryId}`} className="text-blue hover:underline">
              {product.categoryName}
            </Link>
          </p>
          {product.detail ? <p className="mt-4 text-sm leading-relaxed text-muted">{product.detail}</p> : null}
          {product.referenceList.length > 0 && !product.variantTable ? (
            <div className="mt-4">
              <h2 className="text-xs font-semibold tracking-wide text-muted uppercase">
                {product.referenceList.length > 1 ? "Références" : "Référence"}
              </h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {product.referenceList.map((reference, index) => (
                  <li key={`${reference}-${index}`} className="rounded-md border border-line px-2.5 py-1 text-sm">
                    {reference}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {!product.detail &&
          product.referenceList.length === 0 &&
          product.highlights.length === 0 &&
          !product.specs &&
          !product.variantTable ? (
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Les caractéristiques de cet article se demandent avec le devis.
            </p>
          ) : null}
          <a href={quoteWhatsAppUrl(product.name)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5">
            Demander un devis
            <span className="sr-only">, ouvre WhatsApp dans un nouvel onglet</span>
          </a>
        </div>
      </div>
      <ProductSpecs highlights={product.highlights} specs={product.specs} variantTable={product.variantTable} />
      <div className="mt-8 max-w-3xl">
        <QuotationForm productName={product.name} heading="Demander un devis" />
      </div>
      {related.length > 0 ? (
        <div className="mt-10 border-t border-line pt-6">
          <h2 className="text-base font-semibold">Dans la même famille</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
            {related.map((item) => (
              <li key={item.id}>
                <ProductCard product={item} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
