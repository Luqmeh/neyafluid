import Link from "next/link";
import { getSectors } from "@/lib/sectors";
import { navigation, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const sectors = getSectors();

  return (
    <footer className="border-t border-[#1e3044]">
      <div className="grid gap-10 px-5 py-10 sm:px-8 md:grid-cols-3">
        <div>
          <Logo alt="" height={28} className="bg-[#f3f6fa] px-2 py-1" />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            {site.shortName} — {site.tagline}. Catalogue professionnel, devis sur demande, sans vente en ligne.
          </p>
        </div>
        <div className="text-sm">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-ink uppercase">Navigation</h2>
          <ul className="mt-2 space-y-1.5">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-ink uppercase">Contact</h2>
          <address className="mt-2 space-y-1 not-italic text-muted">
            {site.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a href={`tel:${site.phoneTel}`} className="mt-2 block text-ink hover:underline">
              {site.phoneDisplay}
            </a>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="block hover:underline">
              WhatsApp
              <span className="sr-only">, nouvel onglet</span>
            </a>
          </address>
          <h2 className="mt-6 text-xs font-semibold tracking-[0.14em] text-ink uppercase">Secteurs</h2>
          <ul className="mt-2 space-y-1.5">
            {sectors.map((sector) => (
              <li key={sector.id}>
                <Link href={`/solutions#${sector.id}`} className="text-muted hover:text-ink">
                  {sector.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
