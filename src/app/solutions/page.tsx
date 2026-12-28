import type { Metadata } from "next";
import Link from "next/link";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { PageIntro } from "@/components/layout/PageIntro";
import { articleLabel, getProduct } from "@/lib/catalogue";
import { getSectors } from "@/lib/sectors";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Nos activités",
  "Activités NeyaFluid : chauffage et eau chaude, pompage et réseaux. Devis sur demande.",
  "/solutions",
);

const sectorPhotos: Record<string, readonly [string, string]> = {
  "chauffage-eau-chaude": ["chaudieres-electriques", "chaudiere-electrique-unmak"],
  pompage: ["pompes-circulateurs", "circulateur-wilo-tops"],
  reseaux: ["tubes-cuivre", "tube-cuivre"],
};

export default function SolutionsPage() {
  const sectors = getSectors().filter((sector) => sector.count > 0);

  return (
    <>
      <PageIntro
        kicker="Nos activités"
        title="Les domaines du catalogue"
        lead="Les familles du catalogue sont rangées par activité. Chaque article se consulte, puis se chiffre sur demande."
        crumbs={[
          { href: "/", label: "Accueil" },
          { label: "Nos activités" },
        ]}
      />
      <section className="page-gutter page-section">
        <div className="space-y-4">
          {sectors.map((sector) => {
            const pair = sectorPhotos[sector.id];
            const photo = pair ? getProduct(pair[0], pair[1]) : null;
            return (
              <article key={sector.id} id={sector.id} className="surface scroll-mt-28 grid gap-5 p-5 sm:grid-cols-[12rem_1fr]">
                <div className="plate flex h-36 items-center justify-center p-3">
                  {photo?.image ? (
                    <SeriesPhoto image={photo.image} width={180} className="max-h-full max-w-full object-contain" />
                  ) : (
                    <p className="text-center text-xs text-muted">Photo non disponible</p>
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-extrabold">{sector.name}</h2>
                  <p className="mt-1 text-sm text-muted">{sector.text}</p>
                  <p className="mt-1 text-xs text-muted">{articleLabel(sector.count)}</p>
                  {photo?.image?.series ? <p className="mt-2 text-[11px] text-muted">{seriesDisclaimer}</p> : null}
                  <ul className="mt-3 space-y-1">
                    {sector.categories.map((category) => (
                      <li key={category.id}>
                        <Link href={`/nos-produits/${category.id}`} className="text-sm text-blue hover:underline">
                          {category.name}
                          <span className="ml-2 text-muted">{articleLabel(category.count)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
