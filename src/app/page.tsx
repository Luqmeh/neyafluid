import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/brands/BrandMark";
import { HeroComposition, SectorMotif } from "@/components/home/CorporateVisuals";
import { getBrands } from "@/lib/catalogue";
import { getSectors } from "@/lib/sectors";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  description: site.description,
  alternates: { canonical: "/" },
};

const approach = [
  {
    title: "Sélection des équipements",
    text: "Le catalogue réunit des équipements de chauffage, d'eau chaude, de pompage, de réseaux et de salle de bain. Il sert à repérer les familles avant toute demande.",
  },
  {
    title: "Solutions pour les professionnels",
    text: "NeyaFluid s'adresse aux clients professionnels, pour les chantiers et les installations. Le magasin est à Bernoussi, Casablanca.",
  },
  {
    title: "Demandes de devis et accompagnement commercial",
    text: "Le chiffrage se prépare avec NeyaFluid, sur demande. Le message est envoyé par vos soins, depuis WhatsApp ou par téléphone.",
  },
] as const;

export default function HomePage() {
  const sectors = getSectors();
  const manufacturers = getBrands().filter((brand) => brand.id !== "neyafluid");

  return (
    <div>
      <section className="grid items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:py-16">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-blue uppercase">
            {site.name} — {site.tagline}
          </p>
          <h1 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
            L&apos;équipement des professionnels du bâtiment.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            NeyaFluid fournit, depuis Casablanca, des équipements de plomberie, de chauffage, de pompage et de bâtiment à
            une clientèle professionnelle au Maroc.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Link href="/a-propos" className="btn btn-primary h-10 px-4">
              Découvrir l&apos;entreprise
            </Link>
            <Link href="/nos-produits" className="btn btn-line h-10 px-4">
              Accéder au catalogue
            </Link>
          </div>
        </div>
        <div className="corp-visual overflow-hidden rounded-xl border border-line">
          <HeroComposition />
        </div>
      </section>

      <section className="corp-section border-t border-line px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="entreprise-titre">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">L&apos;entreprise</p>
            <h2 id="entreprise-titre" className="mt-3 text-2xl font-semibold tracking-tight text-balance">
              {site.name} — {site.tagline}
            </h2>
          </div>
          <div className="max-w-xl">
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              NeyaFluid est un fournisseur d&apos;équipements de plomberie, de chauffage, de pompage et de bâtiment. Le
              magasin est au quartier Bernoussi, à Casablanca. L&apos;activité s&apos;adresse aux professionnels au Maroc.
              Chaque devis est établi sur demande.
            </p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="border-t border-line pt-3">
                <dt className="text-xs text-muted">Siège d&apos;activité</dt>
                <dd className="mt-1 text-sm font-medium">Casablanca</dd>
              </div>
              <div className="border-t border-line pt-3">
                <dt className="text-xs text-muted">Clientèle</dt>
                <dd className="mt-1 text-sm font-medium">Professionnels</dd>
              </div>
              <div className="border-t border-line pt-3">
                <dt className="text-xs text-muted">Chiffrage</dt>
                <dd className="mt-1 text-sm font-medium">Sur demande</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="corp-section border-t border-line px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="activites-titre">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">Nos activités</p>
            <h2 id="activites-titre" className="mt-3 text-2xl font-semibold tracking-tight">
              Quatre domaines d&apos;intervention
            </h2>
          </div>
          <Link href="/solutions" className="text-sm font-medium text-blue hover:underline">
            Présentation des activités
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {sectors.map((sector) => (
            <li key={sector.id}>
              <Link href={`/solutions#${sector.id}`} className="corp-panel flex h-full flex-col overflow-hidden">
                <span className="block h-36">
                  <SectorMotif id={sector.id} />
                </span>
                <span className="flex flex-1 flex-col p-4">
                  <span className="text-sm font-semibold">{sector.name}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">{sector.text}</span>
                  <span className="mt-4 text-xs font-medium text-blue">Voir le domaine</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="corp-section border-t border-line px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="approche-titre">
        <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">Notre approche</p>
        <h2 id="approche-titre" className="mt-3 max-w-xl text-2xl font-semibold tracking-tight text-balance">
          Une relation commerciale claire, du repérage au devis.
        </h2>
        <ol className="mt-8 grid gap-4 lg:grid-cols-3">
          {approach.map((item, index) => (
            <li key={item.title} className="corp-panel p-5">
              <p className="text-xs font-semibold tracking-wide text-blue">0{index + 1}</p>
              <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="corp-section border-t border-line px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="marques-titre">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">Nos marques</p>
            <h2 id="marques-titre" className="mt-3 text-2xl font-semibold tracking-tight">
              Les fabricants du catalogue
            </h2>
          </div>
          <Link href="/nos-marques" className="text-sm font-medium text-blue hover:underline">
            Toutes les marques
          </Link>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Ces fabricants figurent dans le catalogue NeyaFluid. Le logo est affiché lorsqu&apos;il est disponible.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {manufacturers.map((brand) => (
            <li key={brand.id}>
              <Link href={`/nos-marques/${brand.id}`} className="corp-panel flex h-full min-h-24 flex-col justify-center p-4">
                {brand.logo ? (
                  <span className="flex h-8 items-center">
                    <BrandMark brand={brand} height={26} />
                  </span>
                ) : null}
                <span className={`text-sm font-semibold ${brand.logo ? "mt-3" : ""}`}>{brand.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="corp-section px-4 pb-12 sm:px-6 sm:pb-16" aria-labelledby="catalogue-titre">
        <div className="overflow-hidden rounded-xl border border-line bg-well">
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:p-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-blue uppercase">Catalogue</p>
              <h2 id="catalogue-titre" className="mt-3 text-2xl font-semibold tracking-tight text-balance">
                Consulter le catalogue complet
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                Les familles d&apos;équipements se consultent dans un catalogue séparé. Le devis se demande ensuite, à part.
              </p>
            </div>
            <Link href="/nos-produits" className="btn btn-primary h-10 px-4">
              Découvrir le catalogue
            </Link>
          </div>
        </div>
      </section>

      <section className="corp-section border-t border-line px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="contact-titre">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">Contact</p>
            <h2 id="contact-titre" className="mt-3 text-2xl font-semibold tracking-tight">
              Échanger avec NeyaFluid
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Pour une demande de devis ou une question commerciale, le téléphone et WhatsApp restent les canaux directs.
            </p>
          </div>
          <div className="corp-panel p-5 sm:p-6">
            <address className="not-italic">
              <p className="text-xs text-muted">Téléphone</p>
              <a href={`tel:${site.phoneTel}`} className="mt-1 block text-lg font-semibold text-blue">
                {site.phoneDisplay}
              </a>
              <p className="mt-4 text-xs text-muted">WhatsApp</p>
              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex font-medium hover:underline">
                wa.me/212661641260
                <span className="sr-only">, nouvel onglet</span>
              </a>
              <p className="mt-4 text-xs text-muted">Adresse</p>
              <p className="mt-1 text-sm leading-relaxed">
                {site.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </address>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <Link href="/contact" className="btn btn-primary h-10 px-4">
                Demander un devis
              </Link>
              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line h-10 px-4">
                Écrire sur WhatsApp
                <span className="sr-only">, nouvel onglet</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
