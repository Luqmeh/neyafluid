import Link from "next/link";
import { getCategories } from "@/lib/catalogue";
import { getSectors } from "@/lib/sectors";
import { navigation, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const sectors = getSectors();
  const categories = getCategories();

  return (
    <footer className="site-footer">
      <div className="footer-main page-gutter grid gap-10 py-12 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <Logo alt="NEYAFLUID — Industriel et Bâtiment" height={34} tone="dark" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#b7c6d6]">
            {site.shortName} fournit, depuis Casablanca, des équipements de plomberie, de chauffage, de pompage et de
            bâtiment aux professionnels au Maroc. Catalogue en consultation, devis sur demande, sans vente en ligne.
          </p>
        </div>
        <div className="text-sm">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-white uppercase">Navigation</h2>
          <ul className="mt-3 space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[#b7c6d6] hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-white uppercase">Produits</h2>
          <ul className="footer-products mt-3 space-y-2">
            <li>
              <Link href="/nos-produits" className="text-[#b7c6d6] hover:text-white">
                Tout le catalogue
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.id}>
                <Link href={`/nos-produits/${category.id}`} className="text-[#b7c6d6] hover:text-white">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-white uppercase">Contact</h2>
          <address className="mt-3 space-y-1 not-italic text-[#b7c6d6]">
            {site.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a href={`tel:${site.phoneTel}`} className="mt-3 block text-white hover:underline">
              {site.phoneDisplay}
            </a>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-white hover:underline">
              WhatsApp
              <span className="sr-only">, nouvel onglet</span>
            </a>
          </address>
          <h2 className="mt-6 text-xs font-semibold tracking-[0.14em] text-white uppercase">Activités</h2>
          <ul className="mt-3 space-y-2">
            {sectors
              .filter((sector) => sector.count > 0)
              .map((sector) => (
                <li key={sector.id}>
                  <Link href={`/solutions#${sector.id}`} className="text-[#b7c6d6] hover:text-white">
                    {sector.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </div>
      <div className="page-gutter flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-4 text-xs text-[#9aadc0]">
        <p>© {new Date().getFullYear()} NeyaFluid — Casablanca, Maroc</p>
        <p>Consultation du catalogue, sans vente en ligne.</p>
      </div>
    </footer>
  );
}
