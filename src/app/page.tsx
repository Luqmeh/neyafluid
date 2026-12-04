import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { BrandMark } from "@/components/brands/BrandMark";
import { articleLabel, getBrands, getProduct, type CatalogueProduct } from "@/lib/catalogue";
import { getSectors } from "@/lib/sectors";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const featuredPairs = [
  ["chaudieres-electriques", "chaudiere-electrique-unmak-uek"],
  ["pompes-circulateurs", "circulateur-baico-cpd-25-60-180"],
  ["ballons-preparateurs-ecs", "ballon-preparateur-kodsan-simple-serpentin"],
  ["tubes-raccords-ppr", "tube-ppr-niron-pn20"],
] as const;

const sectorPhotos: Record<string, readonly [string, string]> = {
  "chauffage-eau-chaude": ["chaudieres-electriques", "chaudiere-electrique-unmak-uek"],
  pompage: ["pompes-circulateurs", "circulateur-baico-cpd-25-60-180"],
  reseaux: ["tubes-raccords-ppr", "tube-ppr-niron-pn20"],
};

function productOrNull(category: string, slug: string): CatalogueProduct | null {
  return getProduct(category, slug);
}

export default function HomePage() {
  const sectors = getSectors();
  const featured = featuredPairs.flatMap(([category, slug]) => {
    const product = productOrNull(category, slug);
    return product ? [product] : [];
  });
  const brands = getBrands();

  return (
    <div className="px-4 py-6 sm:px-6">
      <section className="grid items-center gap-6 border-b border-line pb-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <p className="text-xs font-semibold tracking-wide text-blue uppercase">NeyaFluid — {site.tagline}</p>
          <h1 className="mt-2 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Le matériel professionnel, consultable puis chiffré sur demande
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            Chauffage, pompage, réseaux et salle de bain pour les professionnels à Casablanca. Le catalogue se consulte
            ici. Il n&apos;y a pas de vente en ligne.
          </p>
          <form action="/nos-produits" className="mt-5 flex max-w-xl flex-col gap-2 sm:flex-row">
            <label className="min-w-0 flex-1">
              <span className="sr-only">Rechercher dans le catalogue</span>
              <input name="q" type="search" placeholder="Article, marque ou référence" className="field h-10" />
            </label>
            <button type="submit" className="btn btn-primary h-10">
              Rechercher
            </button>
          </form>
          <Link href="/nos-produits" className="mt-3 inline-flex text-sm font-medium text-blue hover:underline">
            Découvrir les produits
          </Link>
        </div>
        {featured[0]?.image ? (
          <figure className="rounded-lg bg-well p-6">
            <div className="flex aspect-[4/3] items-center justify-center">
              <SeriesPhoto image={featured[0].image} width={480} className="max-h-full max-w-full object-contain" />
            </div>
            <figcaption className="mt-3 text-xs text-muted">
              <span className="font-medium text-ink">{featured[0].name}</span>
              {featured[0].image.series ? <span className="mt-1 block">{seriesDisclaimer}</span> : null}
            </figcaption>
          </figure>
        ) : null}
      </section>

      <section className="py-8" aria-labelledby="secteurs-titre">
        <h2 id="secteurs-titre" className="text-base font-semibold">
          Quatre secteurs
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {sectors.map((sector) => {
            const pair = sectorPhotos[sector.id];
            const photo = pair ? productOrNull(pair[0], pair[1]) : null;
            return (
              <li key={sector.id}>
                <Link href={`/solutions#${sector.id}`} className="product-card block h-full overflow-hidden">
                  <span className="flex h-28 items-center justify-center bg-well p-3">
                    {photo?.image ? (
                      <SeriesPhoto image={photo.image} width={180} className="max-h-full max-w-full object-contain" />
                    ) : (
                      <span className="text-xs text-muted">Photo non disponible</span>
                    )}
                  </span>
                  <span className="block p-3">
                    <span className="block text-sm font-semibold">{sector.name}</span>
                    <span className="mt-1 block text-xs text-muted">{articleLabel(sector.count)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-t border-line py-8" aria-labelledby="vedettes-titre">
        <div className="flex items-end justify-between gap-3">
          <h2 id="vedettes-titre" className="text-base font-semibold">
            Articles en vue
          </h2>
          <Link href="/nos-produits" className="text-sm font-medium text-blue hover:underline">
            Tout le catalogue
          </Link>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {featured.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line py-8" aria-labelledby="marques-titre">
        <div className="flex items-end justify-between gap-3">
          <h2 id="marques-titre" className="text-base font-semibold">
            Fabricants
          </h2>
          <Link href="/nos-marques" className="text-sm font-medium text-blue hover:underline">
            Toutes les marques
          </Link>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {brands.map((brand) => (
            <li key={brand.id}>
              <Link href={`/nos-marques/${brand.id}`} className="product-card flex h-full flex-col justify-center p-3">
                <span className="flex h-10 items-center">
                  {brand.logo ? <BrandMark brand={brand} height={28} /> : <span className="text-sm font-semibold">{brand.name}</span>}
                </span>
                {brand.logo ? <span className="mt-2 text-sm font-medium">{brand.name}</span> : null}
                <span className="mt-1 text-xs text-muted">{articleLabel(brand.count)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-6 border-t border-line py-8 lg:grid-cols-2">
        <div>
          <h2 className="text-base font-semibold">NeyaFluid à Casablanca</h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
            NeyaFluid met à disposition du matériel de plomberie, de chauffage, de pompage, de réseaux PPR et des meubles
            de salle de bain. Le magasin est à Bernoussi. Chaque chiffrage est établi sur demande.
          </p>
          <Link href="/a-propos" className="mt-3 inline-flex text-sm font-medium text-blue hover:underline">
            À propos de NeyaFluid
          </Link>
        </div>
        <div className="rounded-lg bg-well p-5">
          <h2 className="text-base font-semibold">Demander un devis</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {site.phoneDisplay}. Le message part seulement lorsque vous l&apos;envoyez dans WhatsApp.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/contact" className="btn btn-primary">
              Préparer un devis
            </Link>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              WhatsApp
              <span className="sr-only">, nouvel onglet</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
