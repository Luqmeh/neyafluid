"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ALL_FAMILY, FAMILIES, getFamily, type FamilyId } from "./families";
import { InstallationDiagram } from "./InstallationDiagram";

const chip =
  "rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const chipIdle = "border-ink-line text-ink-muted hover:border-ink-muted hover:text-ink-foreground";
const chipActive = "border-primary bg-primary text-primary-foreground";

export function InstallationShowcase() {
  const [active, setActive] = useState<FamilyId>("all");
  const [technical, setTechnical] = useState(false);
  const family = getFamily(active);

  return (
    <div className="on-ink overflow-hidden rounded-2xl border border-ink-line bg-ink-soft shadow-(--shadow-stage)">
      <div className="flex flex-wrap items-center gap-2 border-b border-ink-line p-4 sm:p-5">
        {[ALL_FAMILY, ...FAMILIES].map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={active === item.id}
            onClick={() => setActive(item.id)}
            className={`${chip} ${active === item.id ? chipActive : chipIdle}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="blueprint-grid relative p-4 sm:p-8">
          <div
            role="group"
            aria-label="Mode d'affichage"
            className="absolute top-4 right-4 z-10 inline-flex rounded-full border border-ink-line bg-ink p-1 font-mono text-xs"
          >
            {[
              { label: "Schéma", value: false },
              { label: "Technique", value: true },
            ].map((mode) => (
              <button
                key={mode.label}
                type="button"
                aria-pressed={technical === mode.value}
                onClick={() => setTechnical(mode.value)}
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  technical === mode.value ? "bg-ink-foreground text-ink" : "text-ink-muted hover:text-ink-foreground"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
          <InstallationDiagram active={active} technical={technical} onSelect={setActive} />
        </div>

        <aside aria-live="polite" className="flex flex-col border-t border-ink-line p-6 sm:p-8 lg:border-t-0 lg:border-l">
          <p className="eyebrow text-sky">Famille</p>
          <h3 className="mt-3 font-display text-2xl font-bold text-ink-foreground">{family.label}</h3>
          <p className="mt-3 leading-relaxed text-ink-muted">{family.summary}</p>

          <p className="eyebrow mt-8 text-ink-muted">Repères</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {family.markers.map((marker) => (
              <li key={marker} className="rounded-md border border-ink-line px-2.5 py-1 font-mono text-xs text-ink-foreground">
                {marker}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm leading-relaxed text-ink-muted lg:mt-auto lg:pt-8">
            Schéma illustratif. Il ne décrit pas une installation essayée, un stock, ni une compatibilité entre appareils.
          </p>
          <Link
            href={family.href}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Accéder au catalogue
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
