import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { BrandMark } from "@/components/brands/BrandMark";
import { HydraulicExperience } from "@/components/home/hydraulic/HydraulicExperience";
import { familyOrder, type FamilyView } from "@/components/home/hydraulic/model";
import { articleLabel, getCategory, getProductsForCategory, getBrands } from "@/lib/catalogue";
import { getSectors } from "@/lib/sectors";
import { quoteWhatsAppUrl, site } from "@/lib/site";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  description:
    "NeyaFluid présente, sur un schéma illustratif, ses familles de chauffage, d'eau chaude, de pompage et de réseaux. Catalogue séparé, devis sur demande.",
  alternates: { canonical: "/" },
};

const approach = [
  {
    title: "Sélection des équipements",
    text: "Le catalogue réunit des familles de chauffage, d'eau chaude, de pompage, de réseaux et de salle de bain.",
  },
  {
    title: "Solutions pour les professionnels",
    text: "L'offre s'adresse aux clients professionnels. Le magasin est à Bernoussi, Casablanca.",
  },
  {
    title: "Demandes de devis",
    text: "Le chiffrage se prépare sur demande. Le message part lorsque vous l'envoyez, par WhatsApp ou par téléphone.",
  },
] as const;

function families(): FamilyView[] {
  return familyOrder.flatMap((categoryId) => {
    const category = getCategory(categoryId);
    if (!category) return [];
    const brands = [...new Set(getProductsForCategory(categoryId).map((product) => product.brand))];
    return [
      {
        categoryId,
        name: category.name,
        countLabel: articleLabel(category.count),
        href: `/nos-produits/${categoryId}`,
        quoteHref: quoteWhatsAppUrl(category.name),
        brands,
      },
    ];
  });
}

export default function HomePage() {
  const sectors = getSectors();
  const manufacturers = getBrands().filter((brand) => brand.id !== "neyafluid");

  return (
    <div className={`hydro ${mono.variable}`}>
      <HydraulicExperience families={families()} />

      <section className="hydro-block hydro-reveal" aria-labelledby="entreprise-titre">
        <p className="hydro-kicker text-[#5c6b7a]">Présentation</p>
        <h2 id="entreprise-titre" className="hydro-title max-w-xl">
          {site.name} — {site.tagline}
        </h2>
        <p className="hydro-lead mt-4">
          NeyaFluid fournit, depuis Casablanca, des équipements de plomberie, de chauffage, de pompage et de bâtiment à
          une clientèle professionnelle au Maroc. Chaque devis est établi sur demande.
        </p>
        <Link href="/a-propos" className="hydro-link hydro-more">
          Découvrir l&apos;entreprise
        </Link>
      </section>

      <section className="hydro-block hydro-reveal" aria-labelledby="domaines-titre">
        <p className="hydro-kicker text-[#5c6b7a]">Domaines</p>
        <h2 id="domaines-titre" className="hydro-title">
          Quatre domaines d&apos;activité
        </h2>
        <ul className="hydro-matrix sm:grid-cols-2">
          {sectors.map((sector) => (
            <li key={sector.id}>
              <Link href={`/solutions#${sector.id}`} className="hydro-cell">
                <span className="text-base font-semibold tracking-[-0.01em]">{sector.name}</span>
                <span className="mt-2 block text-sm leading-relaxed text-[#3e4c5c]">{sector.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="hydro-block hydro-reveal" aria-labelledby="marques-titre">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="hydro-kicker text-[#5c6b7a]">Marques</p>
            <h2 id="marques-titre" className="hydro-title">
              Fabricants du catalogue
            </h2>
          </div>
          <Link href="/nos-marques" className="hydro-link">
            Toutes les marques
          </Link>
        </div>
        <ul className="hydro-matrix grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {manufacturers.map((brand) => (
            <li key={brand.id}>
              <Link href={`/nos-marques/${brand.id}`} className="hydro-cell min-h-28">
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

      <section className="hydro-block hydro-reveal" aria-labelledby="approche-titre">
        <p className="hydro-kicker text-[#5c6b7a]">Approche</p>
        <h2 id="approche-titre" className="hydro-title max-w-xl">
          Du repérage au devis
        </h2>
        <ol className="mt-8 grid gap-8 lg:grid-cols-3">
          {approach.map((item, index) => (
            <li key={item.title} className="hydro-step">
              <p className="hydro-kicker text-[#1d7ec8]">0{index + 1}</p>
              <h3 className="mt-3 text-base font-semibold tracking-[-0.01em]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3e4c5c]">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="hydro-block hydro-reveal" aria-labelledby="contact-titre">
        <p className="hydro-kicker text-[#5c6b7a]">Contact</p>
        <h2 id="contact-titre" className="hydro-title">
          Échanger avec NeyaFluid
        </h2>
        <div className="mt-8 grid gap-8 border-t border-[#d7dee6] pt-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <address className="not-italic text-sm leading-relaxed">
            <a href={`tel:${site.phoneTel}`} className="text-2xl font-semibold tracking-[-0.03em] text-[#0e2744]">
              {site.phoneDisplay}
            </a>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block font-medium hover:underline">
              wa.me/212661641260
              <span className="sr-only">, nouvel onglet</span>
            </a>
            <span className="mt-4 block text-[#3e4c5c]">
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </address>
          <Link href="/contact" className="btn btn-primary h-10 px-4">
            Demander un devis
          </Link>
        </div>
      </section>
    </div>
  );
}
