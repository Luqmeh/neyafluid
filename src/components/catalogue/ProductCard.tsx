import Link from "next/link";
import type { CatalogueProduct } from "@/lib/catalogue";
import { quoteWhatsAppUrl } from "@/lib/site";
import { SeriesPhoto, seriesDisclaimer } from "./SeriesPhoto";

export function ProductCard({ product, showCategory = false }: { product: CatalogueProduct; showCategory?: boolean }) {
  const href = `/nos-produits/${product.categoryId}/${product.slug}`;

  return (
    <article className="product-card flex h-full flex-col">
      <Link href={href} aria-label={`Voir la fiche ${product.name}`} className="product-media block">
        {product.image ? (
          <span className="flex h-56 items-center justify-center px-6 py-6">
            <SeriesPhoto image={product.image} width={280} />
          </span>
        ) : (
          <span className="flex h-28 items-center justify-center px-4 text-center font-display text-lg font-medium text-muted">
            Photo non disponible
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-sm text-muted">
          <Link href={`/nos-marques/${product.brandId}`} className="hover:underline">
            {product.brand}
          </Link>
          {showCategory ? <span> · {product.categoryName}</span> : null}
        </p>
        <h2 className="mt-1 break-words font-display text-3xl font-medium leading-tight text-ink">
          <Link href={href} className="hover:underline">
            {product.name}
          </Link>
        </h2>
        {product.image?.series ? <p className="mt-2 text-xs leading-relaxed text-muted">{seriesDisclaimer}</p> : null}
        {product.detail ? <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{product.detail}</p> : null}
        {product.references ? <p className="mt-3 text-sm text-ink">{product.references}</p> : null}
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4 text-sm">
          <Link href={href} className="underline underline-offset-4">
            Voir la fiche
          </Link>
          <a href={quoteWhatsAppUrl(product.name)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            Demander un devis
            <span className="sr-only">, ouvre WhatsApp dans un nouvel onglet</span>
          </a>
        </div>
      </div>
    </article>
  );
}
