import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "À propos",
  "NeyaFluid, à Bernoussi, Casablanca, fournit des équipements de plomberie, de chauffage, de pompage et de réseaux. Devis sur demande.",
  "/a-propos",
);

const points = [
  {
    title: "Équipements techniques",
    text: "Plomberie, chauffage, pompes et réseaux pour les chantiers et les installations.",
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
    <>
      <PageIntro
        kicker="Notre entreprise"
        title="NeyaFluid à Casablanca"
        lead="NeyaFluid fournit aux professionnels au Maroc des équipements de plomberie, de chauffage, de pompage et de bâtiment. Le catalogue se consulte, et le devis est établi sur demande."
        crumbs={[
          { href: "/", label: "Accueil" },
          { label: "À propos" },
        ]}
      />
      <section className="page-gutter page-section">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <Image src="/landing/magasin.jpg" alt="" width={1472} height={1104} className="h-full w-full object-cover" />
            <p className="bg-white px-3 py-2 text-xs text-muted">Visuel illustratif, pas une photo du magasin.</p>
          </div>
          <div>
            <p className="section-kicker">Le magasin</p>
            <h2 className="section-title">Un point de contact à Bernoussi</h2>
            <p className="page-lead">
              NeyaFluid met à disposition des professionnels du matériel de plomberie, de chauffage et d&apos;équipement
              technique. La sélection se fait à partir du catalogue, et le devis est établi à la demande.
            </p>
            <address className="mt-6 text-sm not-italic leading-relaxed">
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <a href={`tel:${site.phoneTel}`} className="mt-2 block font-semibold text-blue">
                {site.phoneDisplay}
              </a>
            </address>
          </div>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {points.map((point) => (
            <li key={point.title} className="fact-card">
              <h2 className="text-base font-extrabold">{point.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{point.text}</p>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="btn btn-primary mt-8">
          Demander un devis
        </Link>
      </section>
    </>
  );
}
