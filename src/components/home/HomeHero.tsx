"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import type { CatalogueImage } from "@/lib/product-images";

const ease = [0.22, 1, 0.36, 1] as const;

type HeroPhoto = {
  href: string;
  name: string;
  brand: string;
  image: CatalogueImage;
};

export function HomeHero({
  stats,
  photo,
}: {
  stats: { value: string; label: string }[];
  photo: HeroPhoto | null;
}) {
  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
  };
  const item = {
    hidden: { y: 26 },
    show: { y: 0, transition: { duration: 0.75, ease } },
  };

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="hero-wash" aria-hidden="true" />
      <div className="page-shell relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.9fr)] lg:py-28">
        <motion.div variants={parent} initial="hidden" animate="show" className="max-w-2xl">
          <motion.p variants={item} className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">
            Casablanca · Devis sur demande
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-navy sm:text-6xl lg:text-7xl"
          >
            NEYAFLUID
            <span className="mt-3 block text-3xl font-medium tracking-normal sm:text-4xl">Industriel &amp; Bâtiment</span>
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Équipements de plomberie, de chauffage, de pompage et de réseaux pour les professionnels. Le catalogue se
            consulte ici. Le chiffrage se demande à NeyaFluid, sans vente en ligne.
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/solutions" className="btn btn-orange">
              Découvrir nos solutions
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link href="/contact" className="btn btn-line">
              Demander un devis
            </Link>
          </motion.div>
          <motion.dl variants={item} className="mt-10 grid grid-cols-3 gap-4 border-t border-navy pt-5">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-3xl font-semibold text-navy">{stat.value}</dt>
                <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {photo ? (
          <figure className="relative">
            <Link href={photo.href} className="hero-photo block bg-paper px-6 py-8">
              <span className="flex min-h-56 items-center justify-center">
                <SeriesPhoto image={photo.image} width={520} />
              </span>
            </Link>
            <figcaption className="mt-3 text-xs leading-relaxed text-muted">
              <span className="font-semibold uppercase tracking-[0.14em] text-orange-ink">{photo.brand}</span>
              <span className="mt-1 block font-display text-base font-semibold text-navy">{photo.name}</span>
              {photo.image.series ? <span className="mt-1 block">{seriesDisclaimer}</span> : null}
            </figcaption>
          </figure>
        ) : null}
      </div>
    </section>
  );
}
