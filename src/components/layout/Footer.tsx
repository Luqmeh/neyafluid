import Link from "next/link";
import { getSectors } from "@/lib/sectors";
import { navigation, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const sectors = getSectors();

  return (
    <footer className="border-t border-line bg-ivory">
      <div className="page-shell grid gap-12 py-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.8fr)_minmax(0,0.9fr)]">
        <div className="space-y-4">
          <Logo alt="" height={40} />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {site.shortName} — {site.tagline}. Catalogue pour les professionnels, devis sur demande, sans vente en ligne.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-medium">Navigation</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:underline">
                Accueil
              </Link>
            </li>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 font-display text-2xl font-medium">Secteurs</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {sectors.map((sector) => (
              <li key={sector.id}>
                <Link href={`/solutions#${sector.id}`} className="hover:underline">
                  {sector.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-medium">Contact</h2>
          <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed">
            {site.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a href={`tel:${site.phoneTel}`} className="mt-3 block hover:underline">
              {site.phoneDisplay}
            </a>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="block hover:underline">
              WhatsApp
              <span className="sr-only">, nouvel onglet</span>
            </a>
          </address>
        </div>
      </div>
    </footer>
  );
}
