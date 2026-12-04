import type { Metadata } from "next";
import Link from "next/link";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { featuredPhotos, galleryPhotos, heroPhoto, photoForSector, storyPhoto, type EditorialPhoto } from "@/components/home/editorial";
import { Reveal } from "@/components/motion/reveal";
import { QuotationForm } from "@/components/quote/QuotationForm";
import { articleLabel, getBrands } from "@/lib/catalogue";
import { BrandMark } from "@/components/brands/BrandMark";
import { getSectors } from "@/lib/sectors";
import { quoteWhatsAppUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const principles = [
  {
    index: "01",
    title: "Sélection de produits",
    text: "Le catalogue rassemble les familles qui ont des articles : chauffage et eau chaude, pompage, réseaux PPR et meubles de salle de bain.",
  },
  {
    index: "02",
    title: "Solutions techniques",
    text: "Le matériel se consulte par métier, puis par famille. La climatisation et les pompes à chaleur ne figurent pas au catalogue.",
  },
  {
    index: "03",
    title: "Accompagnement professionnel",
    text: "Chaque chiffrage se demande à NeyaFluid. Le site permet de préparer la demande. Il n'y a pas de vente en ligne.",
  },
];

function Caption({ photo }: { photo: EditorialPhoto }) {
  return (
    <figcaption className="mt-3 max-w-md text-sm leading-relaxed text-muted">
      <span className="block text-ink">{photo.brand}</span>
      <span className="mt-1 block font-display text-2xl font-medium leading-tight text-ink">{photo.name}</span>
      {photo.image.series ? <span className="mt-2 block text-xs">{seriesDisclaimer}</span> : null}
      {photo.image.credit ? <span className="mt-1 block text-xs">Source : {photo.image.credit}</span> : null}
    </figcaption>
  );
}

export default function HomePage() {
  const sectors = getSectors();
  const hero = heroPhoto();
  const featured = featuredPhotos();
  const gallery = galleryPhotos();
  const story = storyPhoto();
  const brands = getBrands().filter((brand) => brand.logo);

  return (
    <>
      <section className="page-shell grid items-end gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <p className="text-sm uppercase tracking-[0.18em] text-muted">Casablanca</p>
          <h1 className="mt-4 font-display text-6xl font-medium leading-[0.96] text-ink sm:text-7xl lg:text-8xl">
            Industriel &amp; Bâtiment
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            Équipements de plomberie, de chauffage, de pompage et de réseaux pour les professionnels. Le catalogue se
            consulte ici. Le chiffrage se demande à NeyaFluid, sans vente en ligne.
          </p>
          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <Link href="/nos-produits" className="underline underline-offset-4">
              Voir le catalogue
            </Link>
            <Link href="/contact" className="underline underline-offset-4">
              Demander un devis
            </Link>
          </div>
        </div>
        {hero ? (
          <figure className="lg:col-span-7">
            <Link href={hero.href} className="photo-frame flex min-h-80 items-center justify-center px-8 py-12">
              <SeriesPhoto image={hero.image} width={720} />
            </Link>
            <Caption photo={hero} />
          </figure>
        ) : null}
      </section>

      <section className="border-t border-line" aria-labelledby="secteurs-titre">
        <div className="page-shell py-16 sm:py-24">
          <Reveal>
            <h2 id="secteurs-titre" className="max-w-xl font-display text-5xl font-medium leading-[1.02] sm:text-6xl">
              Quatre façons d&apos;entrer dans le catalogue
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
              Les familles sont rangées par métier. Chaque secteur mène vers ses articles.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {sectors.map((sector) => {
              const photo = photoForSector(sector.id);
              return (
                <article key={sector.id} id={sector.id} className="scroll-mt-28">
                  {photo ? (
                    <Link href={`/solutions#${sector.id}`} className="photo-frame flex min-h-72 items-center justify-center px-8 py-10">
                      <SeriesPhoto image={photo.image} width={480} />
                    </Link>
                  ) : (
                    <div className="flex min-h-72 items-end bg-cream px-8 py-8">
                      <p className="max-w-xs font-display text-3xl font-medium leading-tight">
                        Sans photographie publiée
                      </p>
                    </div>
                  )}
                  <h3 className="mt-5 font-display text-4xl font-medium">
                    <Link href={`/solutions#${sector.id}`} className="hover:underline">
                      {sector.name}
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{sector.text}</p>
                  <p className="mt-3 text-sm text-muted">{articleLabel(sector.count)}</p>
                  <ul className="mt-4 space-y-1 text-sm">
                    {sector.categories.map((category) => (
                      <li key={category.id}>
                        <Link href={`/nos-produits/${category.id}`} className="underline underline-offset-4">
                          {category.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {photo?.image.series ? <p className="mt-3 max-w-md text-xs leading-relaxed text-muted">{seriesDisclaimer}</p> : null}
                  {photo?.image.credit ? <p className="mt-1 text-xs text-muted">Source : {photo.image.credit}</p> : null}
                  {!photo ? (
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-muted">
                      Ce cadre n&apos;est pas une photographie de produit.
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="vedettes-titre">
        <div className="page-shell py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="vedettes-titre" className="font-display text-5xl font-medium sm:text-6xl">
              Quelques articles
            </h2>
            <Link href="/nos-produits" className="text-sm underline underline-offset-4">
              Tout le catalogue
            </Link>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {featured.map((photo) => (
              <article key={photo.href}>
                <Link href={photo.href} className="photo-frame flex min-h-80 items-center justify-center px-8 py-10">
                  <SeriesPhoto image={photo.image} width={420} />
                </Link>
                <Caption photo={photo} />
                <div className="mt-3 flex flex-wrap gap-4 text-sm">
                  <Link href={photo.href} className="underline underline-offset-4">
                    Voir la fiche
                  </Link>
                  <a href={quoteWhatsAppUrl(photo.name)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    Demander un devis
                    <span className="sr-only">, ouvre WhatsApp dans un nouvel onglet</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="page-shell grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.16em] text-muted">NeyaFluid</p>
            <h2 className="mt-3 font-display text-5xl font-medium leading-[1.02] sm:text-6xl">À Casablanca, pour les professionnels</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              NeyaFluid met à disposition du matériel de plomberie, de chauffage, de pompage, de réseaux PPR et des
              meubles de salle de bain. Le magasin est à Bernoussi. Chaque chiffrage est établi sur demande.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {site.addressLines.join(", ")}. {site.phoneDisplay}.
            </p>
            <Link href="/a-propos" className="mt-6 inline-flex text-sm underline underline-offset-4">
              À propos de NeyaFluid
            </Link>
          </Reveal>
          {story ? (
            <figure>
              <Link href={story.href} className="photo-frame flex min-h-80 items-center justify-center px-8 py-12">
                <SeriesPhoto image={story.image} width={560} />
              </Link>
              <Caption photo={story} />
            </figure>
          ) : null}
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="demarche-titre">
        <div className="page-shell py-16 sm:py-24">
          <h2 id="demarche-titre" className="font-display text-5xl font-medium sm:text-6xl">
            La démarche
          </h2>
          <ol className="mt-12 grid gap-12 md:grid-cols-3">
            {principles.map((item) => (
              <li key={item.index}>
                <p className="font-display text-5xl font-medium text-muted">{item.index}</p>
                <h3 className="mt-4 font-display text-3xl font-medium">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="galerie-titre">
        <div className="page-shell py-16 sm:py-24">
          <h2 id="galerie-titre" className="font-display text-5xl font-medium sm:text-6xl">
            Photographies
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
            Autres visuels vérifiés du catalogue. La légende précise lorsqu&apos;il s&apos;agit d&apos;un visuel de série.
          </p>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
            {gallery.map((photo, index) => (
              <li key={photo.href} className={index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5"}>
                <Link href={photo.href} className="photo-frame flex min-h-64 items-center justify-center px-6 py-8">
                  <SeriesPhoto image={photo.image} width={index === 0 ? 640 : 420} />
                </Link>
                <Caption photo={photo} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {brands.length > 0 ? (
        <section className="border-t border-line">
          <div className="page-shell py-16 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-5xl font-medium">Marques avec logo</h2>
              <Link href="/nos-marques" className="text-sm underline underline-offset-4">
                Toutes les marques
              </Link>
            </div>
            <ul className="mt-10 grid gap-10 sm:grid-cols-3">
              {brands.map((brand) => (
                <li key={brand.id}>
                  <Link href={`/nos-marques/${brand.id}`} className="block">
                    <span className="flex h-24 items-center">
                      <BrandMark brand={brand} height={42} />
                    </span>
                    <span className="mt-3 block font-display text-3xl font-medium">{brand.name}</span>
                    <span className="mt-1 block text-sm text-muted">{articleLabel(brand.count)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="border-t border-line" aria-labelledby="devis-titre">
        <div className="page-shell grid items-start gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 id="devis-titre" className="font-display text-5xl font-medium leading-[1.02] sm:text-6xl">
              Demander un devis
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
              Appelez le {site.phoneDisplay}, écrivez sur WhatsApp, ou préparez le message. Rien n&apos;est envoyé tant
              que vous ne validez pas dans WhatsApp.
            </p>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex text-sm underline underline-offset-4">
              Écrire sur WhatsApp
              <span className="sr-only">, nouvel onglet</span>
            </a>
          </div>
          <QuotationForm heading="Votre demande" />
        </div>
      </section>
    </>
  );
}
