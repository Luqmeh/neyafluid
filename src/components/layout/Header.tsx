"use client";

import { ChevronDown, Menu, MessageCircle, Phone, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CategoryCard } from "@/lib/catalogue";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

type MenuId = "accueil" | "apropos" | "produits" | null;

function active(href: string, path: string) {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

export function Header({ categories }: { categories: CategoryCard[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<MenuId>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setMenu(null);
      }
    }
    function onPointer(event: MouseEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setMenu(null);
    }
    function onScroll() {
      setMenu(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (open) panelRef.current?.querySelector<HTMLElement>("input, a")?.focus();
    else if (wasOpen.current) buttonRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  function toggle(id: MenuId) {
    setMenu((current) => (current === id ? null : id));
  }

  return (
    <header ref={headerRef} className="site-header">
      <div className="page-gutter flex h-[4.4rem] items-center gap-3">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo alt="NEYAFLUID — Industriel et Bâtiment" priority className="h-9 w-auto" />
        </Link>

        <nav className="ml-2 hidden items-center xl:flex" aria-label="Navigation principale">
          <div className="relative">
            <button type="button" className="nav-trigger" aria-expanded={menu === "accueil"} onClick={() => toggle("accueil")}>
              Accueil
              <ChevronDown aria-hidden="true" size={14} />
            </button>
            {menu === "accueil" ? (
              <div className="nav-panel">
                <Link href="/" className="block rounded-md px-3 py-2 text-sm hover:bg-[#e4f1f7]" onClick={() => setMenu(null)}>
                  Accueil
                </Link>
                <Link href="/nos-produits" className="block rounded-md px-3 py-2 text-sm hover:bg-[#e4f1f7]" onClick={() => setMenu(null)}>
                  Catalogue
                </Link>
                <Link href="/contact" className="block rounded-md px-3 py-2 text-sm hover:bg-[#e4f1f7]" onClick={() => setMenu(null)}>
                  Contact
                </Link>
              </div>
            ) : null}
          </div>

          <div className="relative">
            <button type="button" className="nav-trigger" aria-expanded={menu === "apropos"} onClick={() => toggle("apropos")}>
              À propos
              <ChevronDown aria-hidden="true" size={14} />
            </button>
            {menu === "apropos" ? (
              <div className="nav-panel">
                <Link href="/a-propos" className="block rounded-md px-3 py-2 text-sm hover:bg-[#e4f1f7]" onClick={() => setMenu(null)}>
                  Notre entreprise
                </Link>
                <Link href="/solutions" className="block rounded-md px-3 py-2 text-sm hover:bg-[#e4f1f7]" onClick={() => setMenu(null)}>
                  Nos activités
                </Link>
                <Link href="/nos-marques" className="block rounded-md px-3 py-2 text-sm hover:bg-[#e4f1f7]" onClick={() => setMenu(null)}>
                  Nos marques
                </Link>
              </div>
            ) : null}
          </div>

          <div className="relative">
            <button type="button" className="nav-trigger" aria-expanded={menu === "produits"} onClick={() => toggle("produits")}>
              Produits
              <ChevronDown aria-hidden="true" size={14} />
            </button>
            {menu === "produits" ? (
              <div className="nav-panel nav-mega">
                <Link href="/nos-produits" className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-[#e4f1f7]" onClick={() => setMenu(null)}>
                  Tout le catalogue
                </Link>
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/nos-produits/${category.id}`}
                    className="rounded-md px-3 py-2 text-sm hover:bg-[#e4f1f7]"
                    onClick={() => setMenu(null)}
                  >
                    {category.name}
                    <span className="ml-2 text-xs text-muted">{category.count}</span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <Link href="/nos-marques" className="nav-link" aria-current={active("/nos-marques", path) ? "page" : undefined}>
            Marques
          </Link>
          <Link href="/contact" className="nav-link" aria-current={active("/contact", path) ? "page" : undefined}>
            Contact
          </Link>
        </nav>

        <form action="/nos-produits" className="relative ml-auto hidden w-40 2xl:block">
          <Search aria-hidden="true" size={14} className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted" />
          <input name="q" type="search" placeholder="Rechercher" aria-label="Rechercher dans le catalogue" className="field h-9 pl-8 text-[13px]" />
        </form>

        <a href={`tel:${site.phoneTel}`} className="ml-auto hidden items-center gap-1.5 text-sm font-semibold text-ink lg:inline-flex xl:ml-2">
          <Phone aria-hidden="true" size={15} />
          {site.phoneDisplay}
        </a>
        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden size-10 items-center justify-center rounded-full bg-[#1f9d55] text-white lg:inline-flex"
          aria-label="Écrire sur WhatsApp, nouvel onglet"
        >
          <MessageCircle aria-hidden="true" size={18} />
        </a>
        <Link href="/contact" className="btn btn-primary hidden min-[480px]:inline-flex">
          Demander un devis
        </Link>
        <button
          type="button"
          ref={buttonRef}
          className="btn btn-line ml-auto xl:hidden"
          aria-expanded={open}
          aria-controls="navigation-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Fermer" : "Menu"}
          {open ? <X aria-hidden="true" size={16} /> : <Menu aria-hidden="true" size={16} />}
        </button>
      </div>

      {open ? (
        <nav
          id="navigation-mobile"
          ref={panelRef}
          className="page-gutter absolute inset-x-0 top-full z-30 max-h-[calc(100dvh-7rem)] overflow-y-auto border-b border-line bg-white py-4 xl:hidden"
          aria-label="Navigation mobile"
        >
          <form action="/nos-produits" className="mb-3">
            <input name="q" type="search" placeholder="Rechercher un article" aria-label="Rechercher dans le catalogue" className="field" />
          </form>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/" className="block px-2 py-2 font-semibold" onClick={() => setOpen(false)}>
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/a-propos" className="block px-2 py-2 font-semibold" onClick={() => setOpen(false)}>
                Notre entreprise
              </Link>
            </li>
            <li>
              <Link href="/solutions" className="block px-2 py-2 font-semibold" onClick={() => setOpen(false)}>
                Nos activités
              </Link>
            </li>
            <li>
              <Link href="/nos-produits" className="block px-2 py-2 font-semibold" onClick={() => setOpen(false)}>
                Tout le catalogue
              </Link>
              <ul className="mb-2 ml-3 border-l border-line pl-3">
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link href={`/nos-produits/${category.id}`} className="block py-1.5 text-muted" onClick={() => setOpen(false)}>
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link href="/nos-marques" className="block px-2 py-2 font-semibold" onClick={() => setOpen(false)}>
                Nos marques
              </Link>
            </li>
            <li>
              <Link href="/contact" className="block px-2 py-2 font-semibold" onClick={() => setOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
          <a href={`tel:${site.phoneTel}`} className="mt-3 flex items-center gap-2 px-2 text-sm font-semibold">
            <Phone aria-hidden="true" size={15} />
            {site.phoneDisplay}
          </a>
          <Link href="/contact" className="btn btn-primary mt-3 w-full" onClick={() => setOpen(false)}>
            Demander un devis
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
