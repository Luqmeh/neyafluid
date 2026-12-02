import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "À propos",
  "NeyaFluid, à Bernoussi, Casablanca, fournit des équipements de plomberie, de chauffage, de pompage et de réseaux. Devis sur demande.",
  "/a-propos",
);

const points = [
  {
    title: "Équipements techniques",
    text: "Plomberie, chauffage, pompes, réseaux PPR et meubles de salle de bain pour les chantiers et les installations.",
  },
  {
    title: "Professionnels au Maroc",
    text: "Le magasin est à Bernoussi, Casablanca. L'offre s'adresse aux clients professionnels.",
  },
  {
    title: "Devis sur demande",
    text: "Le site permet de repérer les familles et les articles. Chaque chiffrage est préparé avec NeyaFluid. Il n'y a pas de vente en ligne.",
  },
];

export default function AboutPage() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="page-shell grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">À propos</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
            NeyaFluid, fournisseur d&apos;équipements
          </h1>
        </header>
        <div>
          <p className="text-lg leading-relaxed text-ink">
            NeyaFluid met à disposition des professionnels du matériel de plomberie, de chauffage et d&apos;équipement
            technique. La sélection se fait à partir du catalogue, et le devis est établi à la demande.
          </p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {points.map((point) => (
              <li key={point.title} className="grid gap-2 py-5 sm:grid-cols-[12rem_1fr] sm:gap-8">
                <h2 className="font-display text-base font-semibold text-navy">{point.title}</h2>
                <p className="text-sm leading-relaxed text-muted">{point.text}</p>
              </li>
            ))}
          </ul>
          <address className="mt-8 not-italic text-sm leading-relaxed text-ink">
            {site.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a href={`tel:${site.phoneTel}`} className="mt-3 block font-semibold text-navy">
              {site.phoneDisplay}
            </a>
          </address>
          <Link href="/contact" className="btn btn-orange mt-8">
            Demander un devis
          </Link>
        </div>
      </div>
    </section>
  );
}
