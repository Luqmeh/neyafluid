"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import type { CatalogueImage } from "@/lib/product-images";
import { TechnicalField } from "./TechnicalField";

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
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
  };
  const item = {
    hidden: { y: 36 },
    show: { y: 0, transition: { duration: 0.85, ease } },
  };

  return (
    <section className="hero-stage relative overflow-hidden bg-[#071422] text-white">
      <TechnicalField />
      <div className="page-shell relative grid min-h-[calc(100dvh-5rem)] items-end gap-10 py-12 lg:grid-cols-12 lg:py-16">
        <motion.div variants={parent} initial="hidden" animate="show" className="lg:col-span-7 lg:pb-8">
          <motion.p variants={item} className="text-xs font-semibold uppercase tracking-[0.28em] text-orange">
            Casablanca · Devis sur demande
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-4 font-display text-[18vw] font-semibold leading-[0.82] tracking-[-0.045em] sm:text-8xl lg:text-[8.4rem]"
          >
            NEYA
            <span className="block">FLUID</span>
          </motion.h1>
          <motion.p variants={item} className="mt-5 max-w-xl font-display text-2xl font-medium text-white/90 sm:text-3xl">
            Industriel &amp; Bâtiment
          </motion.p>
          <motion.p variants={item} className="mt-4 max-w-md text-base leading-relaxed text-white/72">
            Équipements de plomberie, de chauffage, de pompage et de réseaux pour les professionnels. Le catalogue se
            consulte ici. Le chiffrage se demande à NeyaFluid, sans vente en ligne.
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/solutions" className="btn btn-orange">
              Découvrir nos solutions
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Demander un devis
            </Link>
          </motion.div>
        </motion.div>

        {photo ? (
          <figure className="hero-frame relative lg:col-span-5 lg:mb-10">
            <Link href={photo.href} className="photo-mask block bg-white/8 px-6 py-8">
              <span className="flex min-h-64 items-center justify-center">
                <SeriesPhoto image={photo.image} width={560} />
              </span>
            </Link>
            <figcaption className="mt-4 max-w-sm text-xs leading-relaxed text-white/72">
              <span className="font-semibold uppercase tracking-[0.16em] text-orange">{photo.brand}</span>
              <span className="mt-1 block font-display text-lg font-semibold text-white">{photo.name}</span>
              {photo.image.series ? <span className="mt-1 block">{seriesDisclaimer}</span> : null}
            </figcaption>
          </figure>
        ) : null}

        <motion.dl
          variants={item}
          initial="hidden"
          animate="show"
          className="grid grid-cols-3 gap-4 border-t border-white/20 pt-5 lg:col-span-12"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-4xl font-semibold sm:text-5xl">{stat.value}</dt>
              <dd className="mt-1 text-[0.68rem] uppercase tracking-[0.16em] text-white/60">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
