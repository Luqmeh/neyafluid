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
    <section className="page-gutter py-6">
      <h1 className="text-2xl font-semibold tracking-tight">À propos</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        NeyaFluid met à disposition des professionnels du matériel de plomberie, de chauffage et d&apos;équipement
        technique. La sélection se fait à partir du catalogue, et le devis est établi à la demande.
      </p>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {points.map((point) => (
          <li key={point.title} className="grid gap-1 py-4 sm:grid-cols-[14rem_minmax(0,42rem)] sm:gap-6">
            <h2 className="text-sm font-semibold">{point.title}</h2>
            <p className="text-sm leading-relaxed text-muted">{point.text}</p>
          </li>
        ))}
      </ul>
      <address className="mt-6 text-sm not-italic leading-relaxed">
        {site.addressLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
        <a href={`tel:${site.phoneTel}`} className="mt-2 block font-medium text-blue">
          {site.phoneDisplay}
        </a>
      </address>
      <Link href="/contact" className="btn btn-primary mt-5">
        Demander un devis
      </Link>
    </section>
  );
}
