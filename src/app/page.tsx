import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/brands/BrandMark";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { HomeHero } from "@/components/home/HomeHero";
import { ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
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
  const [hero, ...gallery] = photos;

  return (
    <>
      <HomeHero
        stats={[
          { value: String(sectors.length), label: "secteurs" },
          { value: String(categories.length), label: "familles" },
          { value: String(products.length), label: "articles" },
        ]}
        photo={
          hero?.image
            ? {
                href: `/nos-produits/${hero.categoryId}/${hero.slug}`,
                name: hero.name,
                brand: hero.brand,
                image: hero.image,
              }
            : null
        }
      />

      <section className="border-y border-line bg-paper" aria-labelledby="secteurs-titre">
        <div className="page-shell py-16 sm:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="secteurs-titre" className="font-display text-3xl font-semibold text-navy sm:text-5xl">
                Choisir un secteur
              </h2>
              <Link href="/solutions" className="text-sm font-semibold text-navy underline underline-offset-4">
                Toutes les solutions
              </Link>
            </div>
          </Reveal>
          <Stagger className="mt-8 border-t border-navy">
            {sectors.map((sector, index) => (
              <StaggerItem key={sector.id} className="border-b border-line">
                <Link
                  href={`/solutions#${sector.id}`}
                  className="sector-row grid gap-3 py-6 sm:grid-cols-[4rem_1fr_auto] sm:items-baseline sm:gap-6"
                >
                  <span className="font-display text-sm text-orange-ink">0{index + 1}</span>
                  <span>
                    <span className="block font-display text-2xl font-semibold text-navy sm:text-3xl">{sector.name}</span>
                    <span className="mt-1 block text-sm text-muted">{sector.categories.map((item) => item.name).join(" · ")}</span>
                  </span>
                  <span className="text-sm text-ink">{articleLabel(sector.count)}</span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-white" aria-labelledby="familles-titre">
        <div className="page-shell py-16 sm:py-24">
          <Reveal>
            <h2 id="familles-titre" className="font-display text-3xl font-semibold text-navy sm:text-5xl">
              Familles du catalogue
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Les huit familles qui ont des articles. La climatisation et les pompes à chaleur ne figurent pas au catalogue.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-x-10 md:grid-cols-2">
            {categories.map((category) => (
              <StaggerItem key={category.id} className="border-t border-line">
                <Link href={`/nos-produits/${category.id}`} className="flex items-baseline justify-between gap-6 py-4">
                  <span className="font-display text-lg font-semibold text-navy">{category.name}</span>
                  <span className="shrink-0 text-sm text-muted">{articleLabel(category.count)}</span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {gallery.length > 0 ? (
        <section className="border-y border-line bg-paper" aria-labelledby="photos-titre">
          <div className="page-shell py-16 sm:py-24">
            <Reveal>
              <h2 id="photos-titre" className="max-w-2xl font-display text-3xl font-semibold text-navy sm:text-5xl">
                Photographies du catalogue
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-4 lg:grid-cols-2">
              {gallery.map((product, index) => (
                <li key={product.id} className={index === 0 ? "lg:row-span-2" : ""}>
                  <ImageReveal className="h-full overflow-hidden bg-white">
                    <Link href={`/nos-produits/${product.categoryId}/${product.slug}`} className="block h-full">
                      <span className={`flex items-center justify-center px-6 ${index === 0 ? "min-h-72 py-10" : "min-h-48 py-6"}`}>
                        {product.image ? <SeriesPhoto image={product.image} width={index === 0 ? 420 : 240} /> : null}
                      </span>
                      <span className="block border-t border-line px-5 py-4">
                        <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-orange-ink">
                          {product.brand}
                        </span>
                        <span className="mt-1 block font-display text-base font-semibold leading-snug text-navy">{product.name}</span>
                        {product.image?.series ? (
                          <span className="mt-2 block text-xs leading-relaxed text-muted">{seriesDisclaimer}</span>
                        ) : null}
                      </span>
                    </Link>
                  </ImageReveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="bg-white" aria-labelledby="marques-titre">
        <div className="page-shell py-16 sm:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="marques-titre" className="font-display text-3xl font-semibold text-navy sm:text-5xl">
                Marques au catalogue
              </h2>
              <Link href="/nos-marques" className="text-sm font-semibold text-navy underline underline-offset-4">
                Annuaire des marques
              </Link>
            </div>
          </Reveal>
          <Stagger className="mt-8 divide-y divide-line border-y border-line">
            {brands.map((brand) => (
              <StaggerItem key={brand.id}>
                <Link href={`/nos-marques/${brand.id}`} className="flex items-center justify-between gap-6 py-4">
                  <span className="flex min-w-0 items-center gap-4">
                    <BrandMark brand={brand} height={28} />
                    <span className="truncate font-display text-xl font-semibold text-navy">{brand.name}</span>
                  </span>
                  <span className="shrink-0 text-sm text-muted">{articleLabel(brand.count)}</span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="border-t border-line bg-paper" aria-labelledby="societe-titre">
        <div className="page-shell grid gap-8 py-16 sm:py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <Reveal>
            <h2 id="societe-titre" className="font-display text-3xl font-semibold text-navy sm:text-5xl">
              NeyaFluid, à Casablanca
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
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
          </Reveal>
        </div>
      </section>

      <section className="bg-navy" aria-labelledby="devis-titre">
        <div className="page-shell grid items-start gap-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <Reveal>
            <h2 id="devis-titre" className="font-display text-3xl font-semibold text-white sm:text-5xl">
              Demander un devis
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Appelez le {site.phoneDisplay}, écrivez sur WhatsApp, ou préparez le message ci-contre. Rien n&apos;est
              envoyé tant que vous ne validez pas dans WhatsApp.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <QuotationForm heading="Votre demande" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
