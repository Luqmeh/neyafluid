import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/brands/BrandMark";
import { articleLabel, getBrands } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Nos marques",
  "Marques présentes dans le catalogue NeyaFluid. Consultez les articles de chaque fabricant, puis demandez un devis.",
  "/nos-marques",
);

export default function BrandsPage() {
  const brands = getBrands();

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="page-shell">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">Nos marques</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
          Marques du catalogue
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Ces noms figurent dans les documents du catalogue. Seuls les logos disponibles sont affichés. Le logo de
          l&apos;entreprise reste celui de NeyaFluid.
        </p>
        <ul className="mt-12 border-t border-navy">
          {brands.map((brand) => (
            <li key={brand.id} className="border-b border-line">
              <Link href={`/nos-marques/${brand.id}`} className="flex items-center justify-between gap-6 py-5">
                <span className="flex min-w-0 items-center gap-5">
                  {brand.logo ? (
                    <span className="flex h-10 w-28 shrink-0 items-center sm:w-36">
                      <BrandMark brand={brand} height={32} />
                    </span>
                  ) : null}
                  <span className="min-w-0">
                    <span className="block font-display text-2xl font-semibold text-navy">{brand.name}</span>
                    {brand.detail ? <span className="mt-1 block text-sm text-muted">{brand.detail}</span> : null}
                  </span>
                </span>
                <span className="shrink-0 text-sm text-ink">{articleLabel(brand.count)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
