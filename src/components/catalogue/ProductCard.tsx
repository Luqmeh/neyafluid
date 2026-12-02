import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CatalogueProduct } from "@/lib/catalogue";
import { quoteWhatsAppUrl } from "@/lib/site";
import { SeriesPhoto, seriesDisclaimer } from "./SeriesPhoto";

export function ProductCard({ product }: { product: CatalogueProduct }) {
  const href = `/nos-produits/${product.categoryId}/${product.slug}`;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white">
      <Link
        href={href}
        aria-label={`Voir la fiche ${product.name}`}
        className="flex h-44 items-center justify-center rounded-t-2xl bg-paper px-6"
      >
        {product.image ? (
          <SeriesPhoto image={product.image} width={220} />
        ) : (
          <p className="text-center text-xs font-medium uppercase tracking-[0.16em] text-muted">Photo non disponible</p>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-ink">{product.brand}</p>
        <h2 className="mt-2 break-words font-display text-lg font-semibold leading-snug text-navy">
          <Link href={href} className="hover:underline">
            {product.name}
          </Link>
        </h2>
        {product.image?.series ? <p className="mt-2 text-xs text-muted">{seriesDisclaimer}</p> : null}
        {product.detail ? <p className="mt-3 text-sm leading-relaxed text-muted">{product.detail}</p> : null}
        {product.references ? <p className="mt-3 text-sm text-ink">{product.references}</p> : null}
        <Link href={href} className="mt-5 text-sm font-semibold text-navy underline decoration-line underline-offset-4">
          Voir la fiche
        </Link>
        <a
          href={quoteWhatsAppUrl(product.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-orange px-4 py-2.5 text-sm font-semibold text-navy transition hover:bg-[#cc8a3d]"
        >
          Demander un devis
          <span className="sr-only">, ouvre WhatsApp dans un nouvel onglet</span>
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>
    </article>
  );
}
