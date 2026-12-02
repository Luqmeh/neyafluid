import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/brands/BrandMark";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { QuotationForm } from "@/components/quote/QuotationForm";
import { articleLabel, getAllProducts, getBrands, getCategories, getProduct } from "@/lib/catalogue";
import { getSectors } from "@/lib/sectors";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const highlights = [
  ["chaudieres-electriques", "chaudiere-electrique-unmak-uek"],
  ["ballons-preparateurs-ecs", "ballon-preparateur-kodsan-simple-serpentin"],
  ["pompes-circulateurs", "circulateur-baico-cpd-25-60-180"],
  ["tubes-raccords-ppr", "tube-ppr-niron-pn20"],
] as const;

export default function HomePage() {
  const sectors = getSectors();
  const categories = getCategories();
  const brands = getBrands();
  const products = getAllProducts();
  const photos = highlights.flatMap(([category, slug]) => {
    const product = getProduct(category, slug);
    return product?.image ? [product] : [];
  });

  return (
    <>
      <section className="bg-white">
        <div className="page-shell grid items-end gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.85fr)] lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">Casablanca · Devis sur demande</p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[0.98] tracking-tight text-navy sm:text-6xl lg:text-7xl">
              NEYAFLUID
              <span className="mt-3 block text-3xl font-medium tracking-normal text-navy sm:text-4xl">Industriel &amp; Bâtiment</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Équipements de plomberie, de chauffage, de pompage et de réseaux pour les professionnels. Le catalogue se
              consulte ici. Le chiffrage se demande à NeyaFluid, sans vente en ligne.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/solutions" className="btn btn-orange">
                Découvrir nos solutions
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <Link href="/contact" className="btn btn-line">
                Demander un devis
              </Link>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-4 border-t border-navy pt-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            {[
              [String(sectors.length), "secteurs"],
              [String(categories.length), "familles"],
              [String(products.length), "articles"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-3xl font-semibold text-navy">{value}</dt>
                <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-line bg-paper" aria-labelledby="secteurs-titre">
        <div className="page-shell py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="secteurs-titre" className="font-display text-3xl font-semibold text-navy sm:text-4xl">
              Choisir un secteur
            </h2>
            <Link href="/solutions" className="text-sm font-semibold text-navy underline underline-offset-4">
              Toutes les solutions
            </Link>
          </div>
          <ol className="mt-8 border-t border-navy">
            {sectors.map((sector, index) => (
              <li key={sector.id} className="border-b border-line">
                <Link
                  href={`/solutions#${sector.id}`}
                  className="grid gap-3 py-6 transition hover:bg-white sm:grid-cols-[4rem_1fr_auto] sm:items-baseline sm:gap-6 sm:px-2"
                >
                  <span className="font-display text-sm text-orange-ink">0{index + 1}</span>
                  <span>
                    <span className="block font-display text-2xl font-semibold text-navy">{sector.name}</span>
                    <span className="mt-1 block text-sm text-muted">{sector.categories.map((item) => item.name).join(" · ")}</span>
                  </span>
                  <span className="text-sm text-ink">{articleLabel(sector.count)}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white" aria-labelledby="familles-titre">
        <div className="page-shell py-16 sm:py-20">
          <h2 id="familles-titre" className="font-display text-3xl font-semibold text-navy sm:text-4xl">
            Familles du catalogue
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Les huit familles qui ont des articles. La climatisation et les pompes à chaleur ne figurent pas au catalogue.
          </p>
          <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
            {categories.map((category) => (
              <li key={category.id} className="border-t border-line">
                <Link href={`/nos-produits/${category.id}`} className="flex items-baseline justify-between gap-6 py-4">
                  <span className="font-display text-lg font-semibold text-navy">{category.name}</span>
                  <span className="shrink-0 text-sm text-muted">{articleLabel(category.count)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {photos.length > 0 ? (
        <section className="border-y border-line bg-paper" aria-labelledby="photos-titre">
          <div className="page-shell py-16 sm:py-20">
            <h2 id="photos-titre" className="font-display text-3xl font-semibold text-navy sm:text-4xl">
              Photographies du catalogue
            </h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {photos.map((product) => (
                <li key={product.id}>
                  <Link href={`/nos-produits/${product.categoryId}/${product.slug}`} className="block bg-white">
                    <span className="flex h-48 items-center justify-center px-4">
                      {product.image ? <SeriesPhoto image={product.image} width={240} /> : null}
                    </span>
                    <span className="block border-t border-line px-4 py-4">
                      <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-orange-ink">
                        {product.brand}
                      </span>
                      <span className="mt-1 block font-display text-base font-semibold leading-snug text-navy">{product.name}</span>
                      {product.image?.series ? (
                        <span className="mt-2 block text-xs leading-relaxed text-muted">{seriesDisclaimer}</span>
                      ) : null}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="bg-white" aria-labelledby="marques-titre">
        <div className="page-shell py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="marques-titre" className="font-display text-3xl font-semibold text-navy sm:text-4xl">
              Marques au catalogue
            </h2>
            <Link href="/nos-marques" className="text-sm font-semibold text-navy underline underline-offset-4">
              Annuaire des marques
            </Link>
          </div>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {brands.map((brand) => (
              <li key={brand.id}>
                <Link href={`/nos-marques/${brand.id}`} className="flex items-center justify-between gap-6 py-4">
                  <span className="flex min-w-0 items-center gap-4">
                    <BrandMark brand={brand} height={28} />
                    <span className="truncate font-display text-xl font-semibold text-navy">{brand.name}</span>
                  </span>
                  <span className="shrink-0 text-sm text-muted">{articleLabel(brand.count)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-paper" aria-labelledby="societe-titre">
        <div className="page-shell grid gap-8 py-16 sm:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <h2 id="societe-titre" className="font-display text-3xl font-semibold text-navy sm:text-4xl">
            NeyaFluid, à Casablanca
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-ink">
              NeyaFluid met à disposition des professionnels du matériel de plomberie, de chauffage, de pompage, de
              réseaux PPR et des meubles de salle de bain. Le magasin est à Bernoussi. Chaque chiffrage est établi sur
              demande.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {site.addressLines.join(", ")}. Téléphone {site.phoneDisplay}.
            </p>
            <Link href="/a-propos" className="mt-6 inline-flex text-sm font-semibold text-navy underline underline-offset-4">
              À propos de NeyaFluid
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white" aria-labelledby="devis-titre">
        <div className="page-shell grid items-start gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div>
            <h2 id="devis-titre" className="font-display text-3xl font-semibold text-navy sm:text-4xl">
              Demander un devis
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Appelez le {site.phoneDisplay}, écrivez sur WhatsApp, ou préparez le message ci-contre. Rien n&apos;est
              envoyé tant que vous ne validez pas dans WhatsApp.
            </p>
          </div>
          <QuotationForm heading="Votre demande" />
        </div>
      </section>
    </>
  );
}
