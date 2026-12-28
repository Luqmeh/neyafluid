"use client";

import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/site";
import { Logo } from "./Logo";

function active(href: string, path: string) {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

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
    <header className="relative border-b border-[#c5d5dc] bg-[#f4fafb]/95 backdrop-blur-sm">
      <div className="page-gutter flex h-16 items-center gap-4">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo alt="NEYAFLUID — Industriel et Bâtiment" priority className="h-9 w-auto" />
        </Link>
        <nav className="ml-3 hidden items-center gap-0.5 lg:flex" aria-label="Navigation principale">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active(item.href, path) ? "page" : undefined}
              className={`nav-link border-b-2 px-2.5 py-1.5 text-[13px] tracking-[0.01em] ${
                active(item.href, path)
                  ? "border-[#f0a030] font-semibold text-[#102433]"
                  : "border-transparent text-[#3e5362] hover:text-[#102433]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <form action="/nos-produits" className="relative ml-auto hidden w-40 xl:block">
          <Search aria-hidden="true" size={14} className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted" />
          <input name="q" type="search" placeholder="Rechercher" aria-label="Rechercher dans le catalogue" className="field h-8 pl-8 text-[13px]" />
        </form>
        <Link href="/contact" className="btn btn-primary ml-auto hidden min-[420px]:inline-flex xl:ml-0">
          Demander un devis
        </Link>
        <button
          type="button"
          ref={buttonRef}
          className="btn btn-line ml-auto sm:ml-0 lg:hidden"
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
          className="page-gutter absolute inset-x-0 top-full z-30 border-b border-[#c5d5dc] bg-[#f4fafb] py-4 lg:hidden"
          aria-label="Navigation mobile"
        >
          <form action="/nos-produits" className="mb-3">
            <input name="q" type="search" placeholder="Rechercher un article" aria-label="Rechercher dans le catalogue" className="field" />
          </form>
          <ul className="space-y-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active(item.href, path) ? "page" : undefined}
                  className={`block border-l-2 px-3 py-2 text-sm ${
                    active(item.href, path) ? "border-[#f0a030] font-semibold text-[#102433]" : "border-transparent text-[#3e5362]"
                  }`}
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
