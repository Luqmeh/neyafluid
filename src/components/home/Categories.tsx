import { Bath, Cylinder, Droplets, Fan, Flame, Gauge, Heater, Waypoints, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { CategoryCard } from "@/lib/catalogue";

const descriptions: Record<string, string> = {
  "chaudieres-electriques": "Chaudières électriques pour les installations de chauffage.",
  "ballons-preparateurs-ecs": "Préparateurs et ballons pour l'eau chaude sanitaire.",
  "vases-expansion-pressomats": "Vases d'expansion, pressomats et accessoires de maintien de pression.",
  "pompes-circulateurs": "Circulateurs et pompes pour les circuits d'eau et de chauffage.",
  "pompes-relevage": "Pompes de relevage pour les installations d'évacuation.",
  "tubes-raccords-ppr": "Tubes et raccords PPR pour les réseaux d'eau et de chauffage.",
  chauffage: "Équipements et accessoires pour les installations de chauffage.",
  "meubles-salle-de-bain": "Meubles de salle de bain, présentés à part des équipements techniques.",
};

const icons: Record<string, LucideIcon> = {
  "chaudieres-electriques": Flame,
  "ballons-preparateurs-ecs": Cylinder,
  "vases-expansion-pressomats": Gauge,
  "pompes-circulateurs": Fan,
  "pompes-relevage": Droplets,
  "tubes-raccords-ppr": Waypoints,
  chauffage: Heater,
  "meubles-salle-de-bain": Bath,
};

export function Categories({ categories }: { categories: CategoryCard[] }) {
  return (
    <section id="produits" className="scroll-mt-24 bg-paper py-20 sm:py-24">
      <div className="page-shell">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">Nos produits</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">Les familles du catalogue</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Les familles ci-dessous correspondent aux articles déjà recensés. Le chiffrage se fait sur devis, sans
            commande en ligne.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = icons[category.id] ?? Waypoints;
            return (
              <li key={category.id}>
                <Link
                  href={`/nos-produits/${category.id}`}
                  className="block h-full rounded-2xl border border-line bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:border-navy/15 motion-reduce:transform-none"
                >
                  <span className="flex items-center justify-between text-navy">
                    <span className="font-display text-sm tracking-[0.18em] text-orange-ink">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon aria-hidden="true" size={18} />
                  </span>
                  <span className="mt-6 block font-display text-xl font-semibold leading-snug text-navy">
                    {category.name}
                  </span>
                  <span className="mt-3 block text-sm leading-relaxed text-muted">
                    {descriptions[category.id] ?? category.name}
                  </span>
                  <span className="mt-6 block text-xs font-medium uppercase tracking-[0.14em] text-navy/60">
                    {category.count} {category.count > 1 ? "articles" : "article"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 text-sm text-muted">
          <Link href="/contact" className="font-semibold text-navy underline-offset-4 hover:underline">
            Demander un devis
          </Link>{" "}
          pour préciser les références utiles à votre projet.
        </p>
      </div>
    </section>
  );
}
