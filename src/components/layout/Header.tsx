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
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="page-shell flex h-20 items-center gap-6">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo alt="NEYAFLUID — Industriel et Bâtiment" priority className="h-11 w-auto sm:h-12" />
        </Link>

        <nav className="ml-auto hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Navigation principale">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active(item.href, path) ? "page" : undefined}
              className={`nav-link whitespace-nowrap text-sm font-medium ${
                active(item.href, path) ? "text-navy" : "text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-orange whitespace-nowrap px-4 py-2.5">
            Demander un devis
          </Link>
        </nav>

        <button
          type="button"
          ref={buttonRef}
          className="ml-auto inline-flex h-11 w-11 items-center justify-center border border-line text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="navigation-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
          {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="navigation-mobile"
            ref={panelRef}
            initial={{ y: -8 }}
            animate={{ y: 0 }}
            exit={{ y: -6 }}
            transition={{ duration: 0.32, ease }}
            className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
            aria-label="Navigation mobile"
          >
            <div className="page-shell flex flex-col py-3">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ x: -8 }}
                  animate={{ x: 0 }}
                  transition={{ duration: 0.3, delay: 0.04 * index, ease }}
                >
                  <Link
                    href={item.href}
                    aria-current={active(item.href, path) ? "page" : undefined}
                    className="block border-b border-line py-3 text-base font-medium text-ink"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <Link href="/contact" className="btn btn-orange mt-4" onClick={() => setOpen(false)}>
                Demander un devis
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
