import Link from "next/link";
import type { CatalogueProduct } from "@/lib/catalogue";
import { quoteWhatsAppUrl } from "@/lib/site";
import { SeriesPhoto, seriesDisclaimer } from "./SeriesPhoto";

export function ProductCard({
  product,
  showCategory = false,
  layout = "grid",
}: {
  product: CatalogueProduct;
  showCategory?: boolean;
  layout?: "grid" | "list";
}) {
  const href = `/nos-produits/${product.categoryId}/${product.slug}`;
  const list = layout === "list";

  return (
    <article className={`product-card flex h-full ${list ? "flex-row" : "flex-col"}`}>
      <Link
        href={href}
        aria-label={`Voir le produit ${product.name}`}
        className={`flex shrink-0 items-center justify-center ${list ? "w-28 sm:w-36" : "aspect-square w-full p-4"}`}
      >
        {product.image ? (
          <SeriesPhoto image={product.image} width={list ? 140 : 320} className="max-h-full max-w-full object-contain" />
        ) : (
          <span className="px-3 text-center text-xs text-muted">Photo non disponible</span>
        )}
      </Link>
      <div className={`flex min-w-0 flex-1 flex-col ${list ? "p-3" : "p-3.5"}`}>
        <p className="inline-flex w-fit rounded-full bg-[#1570c5] px-2 py-0.5 text-[11px] font-semibold tracking-[0.08em] text-white uppercase">
          <Link href={`/nos-marques/${product.brandId}`} className="hover:underline">
            {product.brand}
          </Link>
          {showCategory ? <span className="font-normal normal-case tracking-normal text-white/80"> · {product.categoryName}</span> : null}
        </p>
        <h2 className="mt-1.5 line-clamp-2 text-[0.95rem] font-semibold leading-snug text-ink">
          <Link href={href} className="hover:text-blue">
            {product.name}
          </Link>
        </h2>
        {product.detail ? <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{product.detail}</p> : null}
        {product.image?.series ? <p className="mt-1.5 text-[11px] leading-snug text-muted">{seriesDisclaimer}</p> : null}
        <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-3 text-xs font-medium">
          <Link href={href} className="text-blue hover:underline">
            Voir le produit
          </Link>
          <a href={quoteWhatsAppUrl(product.name)} target="_blank" rel="noopener noreferrer" className="text-ink hover:underline">
            Demander un devis
            <span className="sr-only">, ouvre WhatsApp dans un nouvel onglet</span>
          </a>
        </div>
      </div>
    </article>
  );
}
