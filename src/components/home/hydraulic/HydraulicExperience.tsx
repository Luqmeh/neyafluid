"use client";

import { useState } from "react";
import Link from "next/link";
import { Schematic } from "./Schematic";
import { durationFor, equipment, familyOrder, type EquipId, type FamilyView } from "./model";
import "./hydraulic.css";

const legend = [
  { label: "Chauffage", color: "#e8891a" },
  { label: "Eau chaude sanitaire", color: "#e25a48" },
  { label: "Eau froide PPR", color: "#3d9adf" },
  { label: "Relevage", color: "#5c6d7c" },
];

export function HydraulicExperience({ families }: { families: FamilyView[] }) {
  const [selectedId, setSelectedId] = useState<EquipId | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [technical, setTechnical] = useState(false);

  const family = families.find((item) => item.categoryId === selectedCategory) ?? null;
  const mark = equipment.find((item) => item.id === selectedId) ?? null;

  function selectEquipment(id: EquipId) {
    const item = equipment.find((entry) => entry.id === id);
    setSelectedId(id);
    setSelectedCategory(item?.categoryId ?? null);
  }

  function selectFamily(categoryId: string) {
    setSelectedCategory(categoryId);
    setSelectedId(null);
  }

  function reset() {
    setSelectedId(null);
    setSelectedCategory(null);
  }

  return (
    <section id="installation" className="hydro-stage" aria-labelledby="schema-titre" style={{ ["--flow-duration" as string]: durationFor("nominal") }}>
          <p className="hydro-kicker text-[#0b5e8c]"><span className="hydro-mark" aria-hidden="true" />Installation illustrative</p>
          <h2 id="schema-titre" className="hydro-title mt-3 max-w-3xl text-balance sm:text-[2.35rem]">
            Lire les familles hydrauliques sur une même installation.
          </h2>
          <p className="hydro-lead mt-4">
            Chauffage, eau chaude, pompage et réseaux PPR, dessinés ensemble. Le tracé n&apos;est pas une installation
            testée et ne garantit aucune compatibilité.
          </p>

          <div className="mt-7 flex flex-wrap gap-2" role="toolbar" aria-label="Familles du catalogue">
            {familyOrder.map((categoryId) => {
              const item = families.find((familyItem) => familyItem.categoryId === categoryId);
              if (!item) return null;
              return (
                <button
                  key={categoryId}
                  type="button"
                  className="hydro-chip shrink-0"
                  aria-pressed={selectedCategory === categoryId}
                  onClick={() => selectFamily(categoryId)}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="flex flex-wrap gap-2">
            <button type="button" className="hydro-toggle" aria-pressed={!selectedId && !selectedCategory} onClick={reset}>
              Installation complète
            </button>
            <button type="button" className="hydro-toggle" aria-pressed={!technical} onClick={() => setTechnical(false)}>
              Schéma
            </button>
            <button type="button" className="hydro-toggle" aria-pressed={technical} onClick={() => setTechnical(true)}>
              Technique
            </button>
            </div>
          </div>

          <div className="hydro-bench">
            <div>
            <div className="md:hidden">
              <Schematic layout="stack" technical={technical} selectedId={selectedId} selectedCategory={selectedCategory} onSelect={selectEquipment} />
            </div>
            <div className="hidden md:block">
              <Schematic layout="wide" technical={technical} selectedId={selectedId} selectedCategory={selectedCategory} onSelect={selectEquipment} />
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 border-t border-[#c5d0da] px-4 py-3 text-xs tracking-wide text-[#3e4c5c]">
              {legend.map((item) => (
                <li key={item.label} className="inline-flex items-center gap-2">
                  <span className="inline-block h-1.5 w-3.5" style={{ background: item.color }} />
                  {item.label}
                </li>
              ))}
            </ul>
            </div>

        <aside id="hydro-panel" key={`${selectedCategory ?? "all"}-${selectedId ?? "none"}`} className="hydro-panel" aria-live="polite">
          <p className="hydro-kicker text-[#0b5e8c]">{mark ? "Repère" : "Famille"}</p>
          <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em]">{family ? family.name : "Installation complète"}</h3>
          {mark ? <p className="mt-1 text-sm text-[#3e4c5c]">{mark.label}</p> : null}
          <p className="mt-3 text-sm leading-relaxed text-[#3e4c5c]">
            {family
              ? "Les articles de cette famille se consultent dans le catalogue. Le schéma ne publie pas de caractéristiques techniques."
              : "Sélectionnez un équipement ou une famille pour isoler son circuit. Les autres repères s'estompent."}
          </p>
          {family ? (
            <dl className="hydro-facts text-sm">
              <div>
                <dt className="hydro-kicker text-[#3e4c5c]">Catalogue</dt>
                <dd className="mt-1 font-medium">{family.countLabel}</dd>
              </div>
              {family.brands.length > 0 ? (
                <div>
                  <dt className="hydro-kicker text-[#3e4c5c]">Marques présentes</dt>
                  <dd className="mt-1">{family.brands.join(" · ")}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
          <p className="mt-4 text-xs leading-relaxed text-[#3e4c5c]">
            Schéma illustratif. Il ne décrit pas une installation essayée, un stock, ni une compatibilité entre appareils.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <Link href={family?.href ?? "/nos-produits"} className="btn btn-primary h-10">
              {family ? "Explorer la famille" : "Accéder au catalogue"}
            </Link>
            {family ? (
              <a href={family.quoteHref} target="_blank" rel="noopener noreferrer" className="btn btn-line h-10">
                Demander un devis
                <span className="sr-only">, nouvel onglet</span>
              </a>
            ) : null}
          </div>
        </aside>
      </div>
    </section>
  );
}
