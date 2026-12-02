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

export function FamilyGrid({ categories }: { categories: CategoryCard[] }) {
  return (
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category, index) => {
        const Icon = icons[category.id] ?? Waypoints;
        return (
          <li key={category.id}>
            <Link
              href={`/nos-produits/${category.id}`}
              className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:border-navy/15 motion-reduce:transform-none"
            >
              <span className="flex items-center justify-between text-navy">
                <span className="font-display text-sm tracking-[0.18em] text-orange-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Icon aria-hidden="true" size={18} />
              </span>
              <span className="mt-6 font-display text-xl font-semibold leading-snug text-navy">{category.name}</span>
              <span className="mt-3 text-sm leading-relaxed text-muted">
                {descriptions[category.id] ?? category.name}
              </span>
              <span className="mt-6 text-xs font-medium uppercase tracking-[0.14em] text-navy/60">
                {category.count} {category.count > 1 ? "articles" : "article"}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
