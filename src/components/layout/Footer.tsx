import Link from "next/link";
import { getSectors } from "@/lib/sectors";
import { navigation, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const sectors = getSectors();

  return (
    <footer className="border-t border-line bg-white">
      <div className="page-gutter grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <Logo alt="" height={30} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Catalogue professionnel, devis sur demande, sans vente en ligne.
          </p>
        </div>
        <div className="text-sm">
          <h2 className="text-xs font-medium tracking-[0.12em] text-muted uppercase">Navigation</h2>
          <ul className="mt-3 space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ink hover:text-blue">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <h2 className="text-xs font-medium tracking-[0.12em] text-muted uppercase">Contact</h2>
          <address className="mt-3 space-y-1 not-italic text-muted">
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
          <h2 className="mt-6 text-xs font-medium tracking-[0.12em] text-muted uppercase">Activités</h2>
          <ul className="mt-3 space-y-2">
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
