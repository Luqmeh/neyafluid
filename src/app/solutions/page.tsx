import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { PageIntro } from "@/components/motion/PageIntro";
import { articleLabel } from "@/lib/catalogue";
import { getSectors } from "@/lib/sectors";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Solutions",
  "Quatre secteurs NeyaFluid : chauffage et eau chaude, pompage, réseaux PPR et salle de bain. Devis sur demande.",
  "/solutions",
);

export default function SolutionsPage() {
  const sectors = getSectors();

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="page-shell">
        <PageIntro
          eyebrow="Solutions"
          title="Trouver le matériel par métier"
          lede="Les familles du catalogue sont rangées en quatre secteurs. Chaque article se consulte, puis se chiffre sur demande."
        />
        <Stagger className="mt-14 space-y-16">
          {sectors.map((sector, index) => (
            <StaggerItem key={sector.id} id={sector.id} className="scroll-mt-28 border-t border-navy pt-8">
            <article>
              <p className="font-display text-sm text-orange-ink">0{index + 1}</p>
              <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">{sector.name}</h2>
                <p className="text-sm text-muted">{articleLabel(sector.count)}</p>
              </div>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{sector.text}</p>
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {sector.categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/nos-produits/${category.id}`}
                      className="flex items-baseline justify-between gap-6 py-4 hover:text-navy"
                    >
                      <span className="font-display text-xl font-semibold text-navy">{category.name}</span>
                      <span className="shrink-0 text-sm text-muted">{articleLabel(category.count)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-16">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/nos-produits" className="btn btn-orange">
            Ouvrir le catalogue
          </Link>
          <Link href="/contact" className="btn btn-line">
            Demander un devis
          </Link>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
