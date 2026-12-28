import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/brands/BrandMark";
import { PageIntro } from "@/components/layout/PageIntro";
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
    <>
      <PageIntro
        kicker="Catalogue"
        title="Nos marques"
        lead="Ces noms figurent dans les documents du catalogue. Seuls les logos disponibles sont affichés."
        crumbs={[
          { href: "/", label: "Accueil" },
          { label: "Nos marques" },
        ]}
      />
      <section className="page-gutter page-section">
        <ul className="cols-brands grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {brands.map((brand) => (
            <li key={brand.id}>
              <Link href={`/nos-marques/${brand.id}`} className="product-card flex h-full flex-col p-4">
                <span className="flex h-12 items-center">
                  {brand.logo ? <BrandMark brand={brand} height={32} /> : <span className="text-base font-semibold">{brand.name}</span>}
                </span>
                {brand.logo ? <span className="mt-3 text-sm font-semibold">{brand.name}</span> : null}
                {brand.detail ? <span className="mt-1 text-xs text-muted">{brand.detail}</span> : null}
                <span className="mt-2 text-xs text-muted">{articleLabel(brand.count)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
