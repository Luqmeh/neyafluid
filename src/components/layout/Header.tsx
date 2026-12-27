"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/site";
import { Logo } from "./Logo";

function active(href: string, path: string) {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

const headerNavigation = navigation.filter((item) => item.href !== "/solutions");
const leftNav = headerNavigation.filter((item) => item.href === "/" || item.href === "/a-propos");
const rightNav = headerNavigation.filter((item) => item.href !== "/" && item.href !== "/a-propos");

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) panelRef.current?.querySelector<HTMLElement>("input, a")?.focus();
    else if (wasOpen.current) buttonRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  return (
    <header className="site-header">
      <div className="page-gutter site-header-bar">
        <nav className="site-nav" aria-label="Navigation principale">
          {leftNav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={active(item.href, path) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/" className="site-logo" onClick={() => setOpen(false)}>
          <Logo alt="NEYAFLUID — Industriel et Bâtiment" priority className="h-8 w-auto" />
        </Link>
        <div className="site-header-end">
          <nav className="site-nav" aria-label="Catalogue et contact">
            {rightNav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={active(item.href, path) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <form action="/nos-produits" className="site-search relative w-36">
            <input name="q" type="search" placeholder="Rechercher" aria-label="Rechercher dans le catalogue" className="field h-9 text-[13px]" />
          </form>
          <Link href="/contact" className="btn btn-primary">
            Demander un devis
          </Link>
        </div>
        <button
          type="button"
          ref={buttonRef}
          className="btn btn-line site-menu-btn"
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
          className="page-gutter site-menu"
          aria-label="Navigation mobile"
        >
          <form action="/nos-produits" className="mb-3">
            <input name="q" type="search" placeholder="Rechercher un article" aria-label="Rechercher dans le catalogue" className="field" />
          </form>
          <ul className="space-y-1">
            {headerNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active(item.href, path) ? "page" : undefined}
                  className={`block px-1 py-2 text-sm ${active(item.href, path) ? "font-medium text-ink" : "text-muted"}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-primary mt-3 w-full" onClick={() => setOpen(false)}>
            Demander un devis
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
