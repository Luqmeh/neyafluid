import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section id="accueil" className="bg-white">
      <div className="page-shell grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-24">
        <div className="rise max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">Industriel &amp; Bâtiment</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-navy sm:text-5xl lg:text-6xl">
            Des solutions techniques fiables pour vos projets.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            NeyaFluid approvisionne les professionnels en plomberie, chauffage, pompes et équipements techniques.
            Parcourez les familles de produits, puis demandez un devis adapté à votre chantier.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#produits"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-soft"
            >
              Découvrir nos produits
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full border border-navy px-5 py-3 text-sm font-semibold text-navy transition hover:bg-paper"
            >
              Nous contacter
            </Link>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative min-h-[22rem] overflow-hidden rounded-[1.75rem] bg-paper ring-1 ring-line sm:min-h-[28rem]"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e6ebf0_1px,transparent_1px),linear-gradient(to_bottom,#e6ebf0_1px,transparent_1px)] bg-[size:2rem_2rem]" />
          <div className="absolute inset-6 border border-navy/10" />
          <span className="absolute left-10 top-10 h-2 w-2 bg-navy" />
          <span className="absolute right-10 top-10 h-2 w-2 bg-navy" />
          <span className="absolute bottom-16 left-10 h-2 w-2 bg-navy" />
          <span className="absolute bottom-16 right-10 h-2 w-2 bg-navy" />
          <div className="absolute left-12 right-12 top-1/2 flex -translate-y-1/2 flex-col gap-5">
            <span className="h-2.5 w-[72%] rounded-full bg-mark" />
            <span className="ml-auto h-2.5 w-[54%] rounded-full bg-orange" />
            <span className="h-2.5 w-[64%] rounded-full bg-navy" />
            <span className="h-3 w-3 rounded-[2px] bg-mark-green" />
          </div>
          <p className="absolute bottom-6 left-6 right-6 text-[0.65rem] font-medium uppercase leading-relaxed tracking-[0.12em] text-navy/55 sm:bottom-7 sm:left-10 sm:right-10 sm:text-[0.7rem] sm:tracking-[0.18em]">
            Plomberie · Chauffage · Pompage
          </p>
        </div>
      </div>
    </section>
  );
}
