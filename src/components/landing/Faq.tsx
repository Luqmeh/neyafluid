"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ = [
  {
    q: "Peut-on acheter en ligne ?",
    a: "Non. Le catalogue est proposé en consultation, sans vente en ligne. Chaque devis est établi sur demande.",
  },
  {
    q: "Comment demander un devis ?",
    a: "Écrivez-nous sur WhatsApp en indiquant la famille d'équipements qui vous intéresse et le contexte de votre chantier.",
  },
  {
    q: "À qui s'adresse NeyaFluid ?",
    a: "À une clientèle professionnelle au Maroc, pour des équipements de plomberie, de chauffage, de pompage et de bâtiment.",
  },
  {
    q: "Où se trouve le magasin ?",
    a: "Le magasin se situe à Bernoussi, à Casablanca.",
  },
  {
    q: "Le schéma d'installation garantit-il une compatibilité entre appareils ?",
    a: "Non. Le schéma est illustratif : il ne décrit pas une installation essayée, un stock, ni une compatibilité entre appareils.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="mt-10">
      {FAQ.map((item) => {
        const expanded = open === item.q;
        return (
          <div key={item.q} className="border-b">
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                className="flex w-full flex-1 cursor-pointer items-center justify-between py-5 text-left text-lg font-semibold transition-all hover:underline"
                onClick={() => setOpen(expanded ? null : item.q)}
              >
                {item.q}
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                />
              </button>
            </h3>
            {expanded ? <p className="pb-4 text-base leading-relaxed text-muted-foreground">{item.a}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
