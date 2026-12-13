"use client";

import { useState } from "react";
import Link from "next/link";
import { Schematic } from "./Schematic";
import { durationFor, equipment, familyOrder, speeds, type EquipId, type FamilyView, type SpeedId } from "./model";
import "./hydraulic.css";

const legend = [
  { label: "Chauffage", color: "#e25b2a" },
  { label: "Eau chaude sanitaire", color: "#c2412d" },
  { label: "Eau froide PPR", color: "#1d7ec8" },
  { label: "Relevage", color: "#5c6b7a" },
];

export function HydraulicExperience({ families }: { families: FamilyView[] }) {
  const [selectedId, setSelectedId] = useState<EquipId | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [technical, setTechnical] = useState(false);
  const [speed, setSpeed] = useState<SpeedId>("nominal");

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
    <section className="px-3 py-6 sm:px-5 sm:py-8" aria-labelledby="schema-titre" style={{ ["--flow-duration" as string]: durationFor(speed) }}>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_18.5rem] xl:items-start">
        <div>
          <p className="hydro-kicker text-[#1d7ec8]">NeyaFluid — schéma illustratif</p>
          <h1 id="schema-titre" className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Lire les familles hydrauliques sur une même installation.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#3e4c5c] sm:text-base">
            Chauffage, eau chaude, pompage et réseaux PPR, dessinés ensemble. Le tracé n&apos;est pas une installation
            testée et ne garantit aucune compatibilité.
          </p>

          <div className="mt-5 flex flex-wrap gap-2" role="toolbar" aria-label="Familles du catalogue">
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

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="button" className="hydro-toggle" aria-pressed={!selectedId && !selectedCategory} onClick={reset}>
              Installation complète
            </button>
            <button type="button" className="hydro-toggle" aria-pressed={!technical} onClick={() => setTechnical(false)}>
              Schéma
            </button>
            <button type="button" className="hydro-toggle" aria-pressed={technical} onClick={() => setTechnical(true)}>
              Technique
            </button>
            <span className="hydro-kicker ml-1 text-[#5c6b7a]">Vitesse du dessin</span>
            {speeds.map((item) => (
              <button
                key={item.id}
                type="button"
                className="hydro-toggle"
                aria-pressed={speed === item.id}
                onClick={() => setSpeed(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[#5c6b7a]">Éco, Nominal et Pointe règlent seulement l&apos;animation. Aucune performance n&apos;est mesurée.</p>

          <div className="mt-4 overflow-hidden rounded-xl border border-[#d5dde6] bg-white">
            <div className="md:hidden">
              <Schematic layout="stack" technical={technical} selectedId={selectedId} selectedCategory={selectedCategory} onSelect={selectEquipment} />
            </div>
            <div className="hidden md:block">
              <Schematic layout="wide" technical={technical} selectedId={selectedId} selectedCategory={selectedCategory} onSelect={selectEquipment} />
            </div>
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#3e4c5c]">
            {legend.map((item) => (
              <li key={item.label} className="inline-flex items-center gap-1.5">
                <span className="inline-block h-1.5 w-4 rounded-full" style={{ background: item.color }} />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <aside id="hydro-panel" key={`${selectedCategory ?? "all"}-${selectedId ?? "none"}`} className="hydro-panel rounded-xl border border-[#d5dde6] bg-white p-4 shadow-[0_10px_24px_rgb(14_39_68/0.06)]" aria-live="polite">
          <p className="hydro-kicker text-[#1d7ec8]">{mark ? "Repère" : "Famille"}</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">{family ? family.name : "Installation complète"}</h2>
          {mark ? <p className="mt-1 text-sm text-[#3e4c5c]">{mark.label}</p> : null}
          <p className="mt-3 text-sm leading-relaxed text-[#3e4c5c]">
            {family
              ? "Les articles de cette famille se consultent dans le catalogue. Le schéma ne publie pas de caractéristiques techniques."
              : "Sélectionnez un équipement ou une famille pour isoler son circuit. Les autres repères s'estompent."}
          </p>
          {family ? (
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="hydro-kicker text-[#5c6b7a]">Catalogue</dt>
                <dd className="mt-1 font-medium">{family.countLabel}</dd>
              </div>
              {family.brands.length > 0 ? (
                <div>
                  <dt className="hydro-kicker text-[#5c6b7a]">Marques présentes</dt>
                  <dd className="mt-1">{family.brands.join(" · ")}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
          <p className="mt-4 text-xs leading-relaxed text-[#5c6b7a]">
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
