import type { Metadata } from "next";
import Link from "next/link";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { photoForSector } from "@/components/home/editorial";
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
    <section className="pb-20">
      <div className="page-shell py-16 sm:py-24">
        <PageIntro
          eyebrow="Solutions"
          title="Trouver le matériel par métier"
          lede="Les familles du catalogue sont rangées en quatre secteurs. Chaque article se consulte, puis se chiffre sur demande."
        />
        <div className="mt-16 space-y-20">
          {sectors.map((sector) => {
            const photo = photoForSector(sector.id);
            return (
              <article key={sector.id} id={sector.id} className="scroll-mt-28 grid items-end gap-8 border-t border-line pt-10 lg:grid-cols-2">
                {photo ? (
                  <figure>
                    <div className="photo-frame flex min-h-72 items-center justify-center px-8 py-10">
                      <SeriesPhoto image={photo.image} width={520} />
                    </div>
                    {photo.image.series ? <p className="mt-3 text-xs leading-relaxed text-muted">{seriesDisclaimer}</p> : null}
                  </figure>
                ) : (
                  <div className="flex min-h-72 items-end bg-cream px-8 py-8">
                    <p className="max-w-xs text-sm leading-relaxed text-muted">
                      Sans photographie publiée. Ce cadre n&apos;est pas une photographie de produit.
                    </p>
                  </div>
                )}
                <div>
                  <h2 className="font-display text-5xl font-medium leading-[1.02]">{sector.name}</h2>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-muted">{sector.text}</p>
                  <p className="mt-3 text-sm text-muted">{articleLabel(sector.count)}</p>
                  <ul className="mt-8 space-y-3">
                    {sector.categories.map((category) => (
                      <li key={category.id}>
                        <Link href={`/nos-produits/${category.id}`} className="font-display text-2xl font-medium hover:underline">
                          {category.name}
                          <span className="ml-3 font-sans text-sm font-normal text-muted">{articleLabel(category.count)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-16 flex flex-wrap gap-6 text-sm">
          <Link href="/nos-produits" className="underline underline-offset-4">
            Ouvrir le catalogue
          </Link>
          <Link href="/contact" className="underline underline-offset-4">
            Demander un devis
          </Link>
        </div>
      </div>
    </section>
  );
}
