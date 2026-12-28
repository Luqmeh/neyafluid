"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ALL_FAMILY, FAMILIES, getFamily, type FamilyId } from "./families";
import { InstallationDiagram } from "./InstallationDiagram";
import "@/components/home/installation.css";

export function InstallationShowcase() {
  const [active, setActive] = useState<FamilyId>("all");
  const [technical, setTechnical] = useState(false);
  const family = getFamily(active);

  return (
    <div className="install-stage">
      <div className="install-toolbar">
        {[ALL_FAMILY, ...FAMILIES].map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={active === item.id}
            onClick={() => setActive(item.id)}
            className="stage-chip"
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="install-body">
        <div className="install-canvas">
          <div role="group" aria-label="Mode d'affichage" className="stage-mode">
            {[
              { label: "Schéma", value: false },
              { label: "Technique", value: true },
            ].map((mode) => (
              <button
                key={mode.label}
                type="button"
                aria-pressed={technical === mode.value}
                onClick={() => setTechnical(mode.value)}
              >
                {mode.label}
              </button>
            ))}
          </div>
          <InstallationDiagram active={active} technical={technical} onSelect={setActive} />
        </div>

        <aside aria-live="polite" className="install-panel">
          <div key={family.id} className="panel-swap">
            <p className="section-kicker">Famille</p>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight">{family.label}</h3>
            <p className="mt-3 leading-relaxed text-muted">{family.summary}</p>

            <p className="mt-8 text-xs font-bold tracking-[0.12em] text-muted uppercase">Repères</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {family.markers.map((marker) => (
                <li key={marker} className="border border-line px-2.5 py-1 text-xs">
                  {marker}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-8 text-sm leading-relaxed text-muted">
            Schéma illustratif. Il ne décrit pas une installation essayée, un stock, ni une compatibilité entre appareils.
          </p>
          <Link href={family.href} className="btn btn-primary mt-5">
            Accéder au catalogue
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
