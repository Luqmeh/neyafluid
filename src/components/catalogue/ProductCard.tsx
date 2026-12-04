import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CatalogueProduct } from "@/lib/catalogue";
import { quoteWhatsAppUrl } from "@/lib/site";
import { SeriesPhoto, seriesDisclaimer } from "./SeriesPhoto";

export function ProductCard({ product, showCategory = false }: { product: CatalogueProduct; showCategory?: boolean }) {
  const href = `/nos-produits/${product.categoryId}/${product.slug}`;

  return (
    <article className="product-card flex h-full flex-col border-t border-navy/15 bg-white">
      <Link href={href} aria-label={`Voir la fiche ${product.name}`} className="product-media block bg-paper">
        {product.image ? (
          <span className="flex h-52 items-center justify-center px-5">
            <SeriesPhoto image={product.image} width={200} />
          </span>
        ) : (
          <span className="flex h-14 items-center justify-center px-4 text-center text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted">
            Photo non disponible
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col px-5 py-4">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-orange-ink">
          <Link href={`/nos-marques/${product.brandId}`} className="hover:underline">
            {product.brand}
          </Link>
          {showCategory ? <span className="font-normal text-muted"> · {product.categoryName}</span> : null}
        </p>
        <h2 className="mt-2 break-words font-display text-2xl font-semibold leading-snug text-navy">
          <Link href={href} className="hover:underline">
            {product.name}
          </Link>
        </h2>
        {product.image?.series ? <p className="mt-2 text-xs leading-relaxed text-muted">{seriesDisclaimer}</p> : null}
        {product.detail ? <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{product.detail}</p> : null}
        {product.references ? <p className="mt-3 text-sm text-ink">{product.references}</p> : null}
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 text-sm font-semibold">
          <Link href={href} className="text-navy underline decoration-line underline-offset-4">
            Voir la fiche
          </Link>
          <a
            href={quoteWhatsAppUrl(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-navy"
          >
            Demander un devis
            <span className="sr-only">, ouvre WhatsApp dans un nouvel onglet</span>
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}
