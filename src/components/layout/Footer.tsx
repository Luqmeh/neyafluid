import { MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { getCategories } from "@/lib/catalogue";
import { navigation, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const categories = getCategories();

  return (
    <footer className="border-t border-line bg-paper">
      <div className="page-shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo alt="" height={44} />
          <p className="font-display text-lg font-semibold tracking-wide text-navy">{site.name}</p>
          <p className="text-sm text-muted">{site.tagline}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-navy">Navigation</h2>
          <ul className="mt-4 space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-ink hover:text-navy">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-navy">Produits</h2>
          <ul className="mt-4 space-y-2">
            {categories.map((category) => (
              <li key={category.id}>
                <Link href={`/nos-produits/${category.id}`} className="text-sm text-ink hover:text-navy">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-navy">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-ink">
            <li>
              <a href={`tel:${site.phoneTel}`} className="inline-flex items-start gap-2 hover:text-navy">
                <Phone aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={site.whatsappUrl}
                className="inline-flex items-start gap-2 hover:text-navy"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
                WhatsApp
                <span className="sr-only">, nouvel onglet</span>
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
              <address className="not-italic">
                {site.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="page-shell py-5 text-xs text-muted">
          {site.name} — {site.tagline}. Devis sur demande, sans vente en ligne.
        </p>
      </div>
    </footer>
  );
}
