"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import type { CatalogueProduct } from "@/lib/catalogue";
import { seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { landingWhatsAppUrl } from "./contact";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function TrendingRail({ products }: { products: CatalogueProduct[] }) {
  const trackRef = useRef<HTMLUListElement>(null);

  function scrollByCard(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const distance = card ? card.getBoundingClientRect().width + 16 : track.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * distance, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section id="selection" className="nf-trend" aria-labelledby="selection-title">
      <style>{`
        .nf-trend { background: var(--secondary); padding: 4.5rem 0 5rem; scroll-margin-top: 6rem; }
        .nf-trend-inner { width: min(80rem, calc(100% - 2.5rem)); margin-inline: auto; }
        .nf-trend-head { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 1.25rem 2rem; }
        .nf-trend-kicker { margin: 0; font-size: 0.875rem; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--primary); }
        .nf-trend h2 { margin: 0.7rem 0 0; max-width: 18ch; font-size: clamp(1.9rem, 4vw, 2.6rem); font-weight: 300; letter-spacing: 0.025em; line-height: 1.15; text-transform: uppercase; text-wrap: balance; }
        .nf-trend-lead { margin: 0.9rem 0 0; max-width: 38rem; font-size: 1.05rem; line-height: 1.6; color: var(--muted-foreground); }
        .nf-trend-tools { display: flex; align-items: center; gap: 0.6rem; }
        .nf-trend-tools a { font-size: 0.8rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--primary); }
        .nf-trend-tools a:hover { text-decoration: underline; }
        .nf-trend-arrow { display: inline-flex; width: 2.6rem; height: 2.6rem; align-items: center; justify-content: center; border: 1px solid var(--border); border-radius: 0.35rem; background: var(--card); color: var(--foreground); cursor: pointer; }
        .nf-trend-arrow:hover { border-color: var(--primary); color: var(--primary); }
        .nf-trend-track { display: flex; gap: 1rem; margin: 2.4rem 0 0; padding: 0.2rem 0 0.6rem; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: thin; list-style: none; }
        .nf-trend-track li { flex: 0 0 min(17.5rem, 78vw); scroll-snap-align: start; }
        .nf-trend-card { display: flex; height: 100%; flex-direction: column; overflow: hidden; border: 1px solid var(--border); border-radius: 0.45rem; background: var(--card); }
        .nf-trend-photo { position: relative; display: flex; aspect-ratio: 1; align-items: center; justify-content: center; padding: 1.15rem; background: #e7f2f6; }
        .nf-trend-photo img { width: auto; height: auto; max-width: 100%; max-height: 100%; object-fit: contain; transition: transform 0.45s ease; }
        .nf-trend-card:hover .nf-trend-photo img { transform: scale(1.04); }
        .nf-trend-body { display: flex; flex: 1; flex-direction: column; padding: 1.05rem 1.1rem 1.15rem; }
        .nf-trend-brand { margin: 0; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--primary); }
        .nf-trend-body h3 { margin: 0.4rem 0 0; font-size: 1.05rem; font-weight: 600; line-height: 1.3; }
        .nf-trend-body h3 a:hover { color: var(--primary); }
        .nf-trend-series { margin: 0.45rem 0 0; font-size: 0.78rem; line-height: 1.4; color: var(--muted-foreground); }
        .nf-trend-actions { display: flex; flex-wrap: wrap; gap: 0.85rem 1.1rem; margin-top: auto; padding-top: 1rem; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
        .nf-trend-actions a { display: inline-flex; align-items: center; gap: 0.35rem; }
        .nf-trend-actions a:hover { text-decoration: underline; }
        @media (min-width: 640px) {
          .nf-trend-inner { width: min(80rem, calc(100% - 4rem)); }
        }
        @media (min-width: 1024px) {
          .nf-trend-track li { flex-basis: calc((100% - 3rem) / 4.2); }
        }
        @media (max-width: 639px) {
          .nf-trend { padding: 2.5rem 0 3rem; }
          .nf-trend h2 { font-size: 1.75rem; }
          .nf-trend-lead { font-size: 0.98rem; }
          .nf-trend-track { margin-top: 1.4rem; }
          .nf-trend-photo { aspect-ratio: 4 / 3; padding: 0.8rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .nf-trend-photo img, .nf-trend-card:hover .nf-trend-photo img { transition: none; transform: none; }
        }
      `}</style>

      <div className="nf-trend-inner">
        <div className="nf-trend-head">
          <div>
            <p className="nf-trend-kicker">Sélection</p>
            <h2 id="selection-title">Équipements à découvrir</h2>
            <p className="nf-trend-lead">
              Quelques articles du catalogue. Consultation sans vente en ligne. Chaque devis est établi sur demande.
            </p>
          </div>
          <div className="nf-trend-tools">
            <Link href="/nos-produits">Tout le catalogue</Link>
            <button type="button" className="nf-trend-arrow" aria-label="Produits précédents" onClick={() => scrollByCard(-1)}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" className="nf-trend-arrow" aria-label="Produits suivants" onClick={() => scrollByCard(1)}>
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <ul ref={trackRef} className="nf-trend-track">
          {products.map((product) => {
            const image = product.image;
            if (!image) return null;
            const href = `/nos-produits/${product.categoryId}/${product.slug}`;
            return (
              <li key={product.id}>
                <article className="nf-trend-card">
                  <Link href={href} className="nf-trend-photo" aria-label={`Voir le produit ${product.name}`}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      sizes="(max-width: 640px) 78vw, 296px"
                    />
                  </Link>
                  <div className="nf-trend-body">
                    <p className="nf-trend-brand">{product.brand}</p>
                    <h3>
                      <Link href={href}>{product.name}</Link>
                    </h3>
                    {image.series ? <p className="nf-trend-series">{seriesDisclaimer}</p> : null}
                    <div className="nf-trend-actions">
                      <Link href={href}>Voir le produit</Link>
                      <a href={landingWhatsAppUrl(product.name)} {...external}>
                        <MessageCircle className="size-4" aria-hidden="true" />
                        Demander un devis
                      </a>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
