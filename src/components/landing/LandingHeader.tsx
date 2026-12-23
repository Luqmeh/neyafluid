"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { landingWhatsAppUrl } from "./contact";

const NAV = [
  { href: "#installation", label: "Installation" },
  { href: "#activites", label: "Activités" },
  { href: "#produits", label: "Produits" },
  { href: "/nos-produits", label: "Catalogue" },
  { href: "#entreprise", label: "Entreprise" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-xs font-bold tracking-[0.14em] text-primary-foreground uppercase transition-colors hover:bg-primary/90";

export function LandingHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="NeyaFluid, accueil" onClick={() => setOpen(false)}>
          <Logo alt="NEYAFLUID — Industriel et Bâtiment" priority className="h-9 w-auto" />
        </Link>
        <nav aria-label="Navigation principale" className="landing-nav hidden items-center gap-5">
          {NAV.map((item) =>
            item.href.startsWith("/") ? (
              <Link key={item.href} href={item.href} className="text-foreground/80 transition-colors hover:text-primary">
                {item.label}
              </Link>
            ) : (
              <a key={item.href} href={item.href} className="text-foreground/80 transition-colors hover:text-primary">
                {item.label}
              </a>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <a href={landingWhatsAppUrl()} {...external} aria-label="Demander un devis" className={`${primaryBtn} shrink-0`}>
            <span className="sm:hidden">Devis</span>
            <span className="hidden sm:inline">Demander un devis</span>
          </a>
          <button
            type="button"
            className="landing-menu-btn inline-flex size-10 items-center justify-center rounded-sm border"
            aria-expanded={open}
            aria-controls="landing-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="landing-menu" aria-label="Navigation mobile" className="landing-menu border-t px-5 py-3">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.href}>
                {item.href.startsWith("/") ? (
                  <Link href={item.href} className="block py-2.5 text-foreground/80" onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                ) : (
                  <a href={item.href} className="block py-2.5 text-foreground/80" onClick={() => setOpen(false)}>
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
