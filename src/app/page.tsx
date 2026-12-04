import type { Metadata } from "next";
import Link from "next/link";
import { BrandWall } from "@/components/home/BrandWall";
import { FeaturedReel } from "@/components/home/FeaturedReel";
import { HomeHero } from "@/components/home/HomeHero";
import { SectorPanels } from "@/components/home/SectorPanels";
import { featureSlides, sectorShowcases } from "@/components/home/showcases";
import { Reveal } from "@/components/motion/reveal";
import { QuotationForm } from "@/components/quote/QuotationForm";
import { articleLabel, getAllProducts, getBrands, getCategories } from "@/lib/catalogue";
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
  const showcases = sectorShowcases();
  const slides = featureSlides(highlights);
  const hero = slides[0] ?? null;

  return (
    <>
      <HomeHero
        stats={[
          { value: String(sectors.length), label: "secteurs" },
          { value: String(categories.length), label: "familles" },
          { value: String(products.length), label: "articles" },
        ]}
        photo={hero ? { href: hero.href, name: hero.name, brand: hero.brand, image: hero.image } : null}
      />

      <section className="bg-paper" aria-labelledby="secteurs-titre">
        <div className="page-shell flex flex-wrap items-end justify-between gap-4 py-14 sm:py-20">
          <h2 id="secteurs-titre" className="max-w-xl font-display text-4xl font-semibold leading-[0.95] text-navy sm:text-6xl">
            Quatre secteurs
          </h2>
          <Link href="/solutions" className="text-sm font-semibold text-navy underline underline-offset-4">
            Toutes les solutions
          </Link>
        </div>
        <SectorPanels sectors={showcases} />
      </section>

      <section className="bg-white" aria-labelledby="vedettes-titre">
        <div className="page-shell py-16 sm:py-24">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">Sélection</p>
            <h2 id="vedettes-titre" className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-[0.95] text-navy sm:text-6xl">
              Articles en image
            </h2>
          </Reveal>
          <div className="mt-12">
            <FeaturedReel products={slides} />
          </div>
        </div>
      </section>

      <section className="bg-paper" aria-labelledby="familles-titre">
        <div className="page-shell py-16 sm:py-24">
          <Reveal>
            <h2 id="familles-titre" className="max-w-3xl font-display text-4xl font-semibold leading-[0.95] text-navy sm:text-6xl">
              Familles du catalogue
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Les huit familles qui ont des articles. La climatisation et les pompes à chaleur ne figurent pas au catalogue.
            </p>
          </Reveal>
          <ol className="mt-12">
            {categories.map((category, index) => (
              <li key={category.id} className="border-t border-navy/15">
                <Link
                  href={`/nos-produits/${category.id}`}
                  className="grid items-baseline gap-3 py-5 sm:grid-cols-[4rem_1fr_auto]"
                >
                  <span className="font-display text-sm text-orange-ink">0{index + 1}</span>
                  <span className="font-display text-2xl font-semibold text-navy sm:text-4xl">{category.name}</span>
                  <span className="text-sm text-muted">{articleLabel(category.count)}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white" aria-labelledby="marques-titre">
        <div className="page-shell py-16 sm:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="marques-titre" className="max-w-xl font-display text-4xl font-semibold leading-[0.95] text-navy sm:text-6xl">
                Marques au catalogue
              </h2>
              <Link href="/nos-marques" className="text-sm font-semibold text-navy underline underline-offset-4">
                Annuaire des marques
              </Link>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              Seuls les logos disponibles sont affichés. Les autres noms restent typographiques.
            </p>
          </Reveal>
          <div className="mt-12">
            <BrandWall brands={brands} />
          </div>
        </div>
      </section>

      <section className="bg-paper" aria-labelledby="societe-titre">
        <div className="page-shell grid gap-8 py-16 sm:py-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="societe-titre" className="font-display text-4xl font-semibold leading-[0.95] text-navy sm:text-6xl">
              NeyaFluid, à Casablanca
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.08}>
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

      <section className="panel-navy bg-[#071422]" aria-labelledby="devis-titre">
        <div className="page-shell grid items-start gap-10 py-16 sm:py-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="devis-titre" className="font-display text-4xl font-semibold leading-[0.95] text-white sm:text-6xl">
              Demander un devis
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Appelez le {site.phoneDisplay}, écrivez sur WhatsApp, ou préparez le message ci-contre. Rien n&apos;est
              envoyé tant que vous ne validez pas dans WhatsApp.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.08}>
            <QuotationForm heading="Votre demande" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
