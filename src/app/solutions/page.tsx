import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { articleLabel, getProduct } from "@/lib/catalogue";
import { getSectors } from "@/lib/sectors";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Solutions",
  "Quatre secteurs NeyaFluid : chauffage et eau chaude, pompage, réseaux PPR et salle de bain. Devis sur demande.",
  "/solutions",
);

const sectorPhotos: Record<string, readonly [string, string]> = {
  "chauffage-eau-chaude": ["chaudieres-electriques", "chaudiere-electrique-unmak-uek"],
  pompage: ["pompes-circulateurs", "circulateur-baico-cpd-25-60-180"],
  reseaux: ["tubes-raccords-ppr", "tube-ppr-niron-pn20"],
};

export default function SolutionsPage() {
  const sectors = getSectors();

  return (
    <section className="page-gutter py-6">
      <h1 className="text-2xl font-semibold tracking-tight">Solutions</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Les familles du catalogue sont rangées en quatre secteurs. Chaque article se consulte, puis se chiffre sur demande.
      </p>
      <div className="mt-6 space-y-4">
        {sectors.map((sector) => {
          const pair = sectorPhotos[sector.id];
          const photo = pair ? getProduct(pair[0], pair[1]) : null;
          return (
            <article key={sector.id} id={sector.id} className="scroll-mt-24 grid gap-4 rounded-lg border border-line p-4 sm:grid-cols-[11rem_1fr]">
              <div className={`plate flex h-36 items-center justify-center ${sector.id === "salle-de-bain" ? "overflow-hidden p-0" : "p-3"}`}>
                {sector.id === "salle-de-bain" ? (
                  <Image
                    src="/landing/salle-de-bain.jpg"
                    alt=""
                    width={1472}
                    height={1104}
                    className="h-full w-full object-cover"
                  />
                ) : photo?.image ? (
                  <SeriesPhoto image={photo.image} width={180} className="max-h-full max-w-full object-contain" />
                ) : (
                  <p className="text-center text-xs text-muted">Photo non disponible</p>
                )}
              </div>
              <div>
                <h2 className="text-lg font-semibold">{sector.name}</h2>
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
  );
}
