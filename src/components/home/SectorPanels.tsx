import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { Reveal } from "@/components/motion/reveal";
import type { SectorShowcase } from "./showcases";

function Graphic({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 480 560" className="h-full w-full" aria-hidden="true">
      <rect width="480" height="560" fill={id === "pompage" ? "#071422" : "#f3f0ea"} />
      <g fill="none" stroke={id === "pompage" ? "rgb(255 255 255 / 28%)" : "#0c2340"} strokeWidth="1.2">
        <circle cx="250" cy="250" r="90" />
        <circle cx="250" cy="250" r="150" />
        <path d="M40 460 H440" />
        <path d="M70 80 V480" />
        <path d="M150 140 H390" />
      </g>
      <path d="M70 430 C 180 430, 220 180, 430 160" fill="none" stroke="#c47d32" strokeWidth="2" />
    </svg>
  );
}

export function SectorPanels({ sectors }: { sectors: SectorShowcase[] }) {
  return (
    <div>
      {sectors.map((sector, index) => {
        const dark = index === 1;
        const wide = index === 2;
        const photo = sector.photo ? (
          <figure>
            <Link href={sector.photo.href} className={`block ${index === 0 ? "photo-mask" : ""} bg-white/80 px-6 py-8`}>
              <span className={`flex items-center justify-center ${wide ? "min-h-52" : "min-h-72"}`}>
                <SeriesPhoto image={sector.photo.image} width={wide ? 640 : 520} />
              </span>
            </Link>
            <figcaption className={`mt-3 max-w-md text-xs leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>
              <span className="font-semibold uppercase tracking-[0.14em] text-orange">{sector.photo.brand}</span>
              <span className={`mt-1 block font-display text-base font-semibold ${dark ? "text-white" : "text-navy"}`}>
                {sector.photo.name}
              </span>
              {sector.photo.image.series ? <span className="mt-1 block">{seriesDisclaimer}</span> : null}
            </figcaption>
          </figure>
        ) : (
          <figure>
            <div className="min-h-72">
              <Graphic id={sector.id} />
            </div>
            <figcaption className="mt-3 max-w-sm text-xs leading-relaxed text-muted">
              Composition graphique. Ce dessin n&apos;est pas une photographie de produit.
            </figcaption>
          </figure>
        );

        const copy = (
          <div className={`flex h-full flex-col justify-end px-6 py-10 sm:px-10 lg:px-12 ${dark ? "panel-navy bg-[#071422] text-white" : "bg-white text-navy"}`}>
            <p className="font-display text-sm text-orange">0{index + 1}</p>
            <h3 className="mt-3 max-w-md font-display text-4xl font-semibold leading-[0.95] sm:text-5xl">
              <Link href={`/solutions#${sector.id}`}>{sector.name}</Link>
            </h3>
            <p className={`mt-4 max-w-md text-base leading-relaxed ${dark ? "text-white/72" : "text-muted"}`}>{sector.text}</p>
            <p className={`mt-3 text-sm ${dark ? "text-white/60" : "text-ink"}`}>{sector.countLabel}</p>
            <ul className="mt-8 space-y-2">
              {sector.categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/nos-produits/${category.id}`}
                    className="group inline-flex items-baseline gap-3 text-lg font-semibold"
                  >
                    <span className="underline decoration-transparent underline-offset-4 group-hover:decoration-current">
                      {category.name}
                    </span>
                    <span className={`text-sm font-normal ${dark ? "text-white/55" : "text-muted"}`}>{category.countLabel}</span>
                    <ArrowUpRight aria-hidden="true" size={16} className="translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );

        return (
          <Reveal key={sector.id}>
            <article id={sector.id} className={`scroll-mt-28 ${dark ? "" : "bg-paper"}`}>
              {wide ? (
                <div className="page-shell grid items-end gap-10 py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
                  {photo}
                  {copy}
                </div>
              ) : (
                <div className={`grid lg:min-h-[36rem] lg:grid-cols-2 ${index === 1 ? "" : ""}`}>
                  <div className={`flex items-center px-4 py-10 sm:px-8 lg:px-12 ${index === 1 ? "lg:order-2" : ""}`}>
                    <div className="w-full">{photo}</div>
                  </div>
                  {copy}
                </div>
              )}
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
