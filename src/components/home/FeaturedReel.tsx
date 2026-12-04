"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { quoteWhatsAppUrl } from "@/lib/site";
import type { FeatureSlide } from "./showcases";

const ease = [0.22, 1, 0.36, 1] as const;

export function FeaturedReel({ products }: { products: FeatureSlide[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = products.length;

  useEffect(() => {
    if (reduce || paused || count < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), 7000);
    return () => window.clearInterval(timer);
  }, [reduce, paused, count]);

  if (count === 0) return null;
  const product = products[index];

  function step(direction: number) {
    setIndex((current) => (current + direction + count) % count);
  }

  const frame = (
    <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
      <figure>
        <Link href={product.href} className="block overflow-hidden bg-white px-6 py-10">
          <span className="flex min-h-72 items-center justify-center">
            <SeriesPhoto image={product.image} width={640} />
          </span>
        </Link>
        {product.image.series ? <p className="mt-3 max-w-lg text-xs leading-relaxed text-muted">{seriesDisclaimer}</p> : null}
      </figure>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-ink">{product.brand}</p>
        <h3 className="mt-3 font-display text-4xl font-semibold leading-[0.95] text-navy sm:text-6xl">{product.name}</h3>
        {product.detail ? <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">{product.detail}</p> : null}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={product.href} className="btn btn-line">
            Voir la fiche
          </Link>
          <a href={quoteWhatsAppUrl(product.name)} target="_blank" rel="noopener noreferrer" className="btn btn-orange">
            Demander un devis
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {reduce ? (
        frame
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={product.href}
            initial={{ y: 28 }}
            animate={{ y: 0 }}
            exit={{ y: -18 }}
            transition={{ duration: 0.55, ease }}
          >
            {frame}
          </motion.div>
        </AnimatePresence>
      )}
      {count > 1 ? (
        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="font-display text-sm text-navy">
            0{index + 1}
            <span className="text-muted"> / 0{count}</span>
          </p>
          <div className="flex gap-2">
            <button type="button" className="btn btn-line px-3 py-3" onClick={() => step(-1)} aria-label="Article précédent">
              <ArrowLeft aria-hidden="true" size={16} />
            </button>
            <button type="button" className="btn btn-line px-3 py-3" onClick={() => step(1)} aria-label="Article suivant">
              <ArrowRight aria-hidden="true" size={16} />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
