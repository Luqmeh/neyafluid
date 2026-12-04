import type { Metadata } from "next";
import Link from "next/link";
import { SectorPanels } from "@/components/home/SectorPanels";
import { sectorShowcases } from "@/components/home/showcases";
import { PageIntro } from "@/components/motion/PageIntro";
import { Reveal } from "@/components/motion/reveal";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Solutions",
  "Quatre secteurs NeyaFluid : chauffage et eau chaude, pompage, réseaux PPR et salle de bain. Devis sur demande.",
  "/solutions",
);

export default function SolutionsPage() {
  const sectors = sectorShowcases();

  return (
    <section className="bg-paper pb-16 sm:pb-20">
      <div className="page-shell py-16 sm:py-20">
        <PageIntro
          eyebrow="Solutions"
          title="Trouver le matériel par métier"
          lede="Les familles du catalogue sont rangées en quatre secteurs. Chaque article se consulte, puis se chiffre sur demande."
        />
      </div>
      <SectorPanels sectors={sectors} />
      <Reveal className="page-shell mt-16">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/nos-produits" className="btn btn-orange">
            Ouvrir le catalogue
          </Link>
          <Link href="/contact" className="btn btn-line">
            Demander un devis
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
