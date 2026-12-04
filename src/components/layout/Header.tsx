"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/site";
import { Logo } from "./Logo";

const ease = [0.22, 1, 0.36, 1] as const;

function active(href: string, path: string) {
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
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    } else if (wasOpen.current) {
      buttonRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  return (
    <>
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur">
      <div className="page-shell flex h-20 items-center gap-8">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo alt="NEYAFLUID — Industriel et Bâtiment" priority className="h-10 w-auto sm:h-11" />
        </Link>

        <nav className="ml-auto hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active(item.href, path) ? "page" : undefined}
              className="nav-link text-sm text-ink"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="text-sm text-ink underline decoration-ink/40 underline-offset-4">
            Demander un devis
          </Link>
        </nav>

        <button
          type="button"
          ref={buttonRef}
          className="ml-auto inline-flex h-11 items-center gap-2 text-sm text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="navigation-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "Fermer" : "Menu"}</span>
          {open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
        </button>
      </div>

    </header>
    <AnimatePresence>
      {open ? (
        <motion.nav
          id="navigation-mobile"
          ref={panelRef}
          initial={{ y: 8 }}
          animate={{ y: 0 }}
          exit={{ y: 8 }}
          transition={{ duration: 0.28, ease }}
          className="fixed inset-x-0 top-20 bottom-0 z-30 overflow-y-auto bg-ivory lg:hidden"
          aria-label="Navigation mobile"
        >
          <div className="page-shell flex flex-col gap-2 py-10">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active(item.href, path) ? "page" : undefined}
                className="border-b border-line py-3 font-display text-4xl font-medium text-ink"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="mt-6 text-base underline underline-offset-4" onClick={() => setOpen(false)}>
              Demander un devis
            </Link>
          </div>
        </motion.nav>
      ) : null}
    </AnimatePresence>
    </>
  );
}
