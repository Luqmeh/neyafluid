import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import type { Sector } from "@/lib/sectors";
import { site } from "@/lib/site";

export function HomeHero({ sectors }: { sectors: Sector[] }) {
  return (
    <section className="home-hero" aria-labelledby="accueil-titre">
      <div className="home-hero-copy">
        <Logo alt="NEYAFLUID — Industriel et Bâtiment" height={44} priority className="home-hero-logo h-11 w-auto" />
        <p className="hydro-kicker home-hero-kicker">
          <span className="hydro-mark" aria-hidden="true" />
          {site.tagline}
        </p>
        <h1 id="accueil-titre">
          Équipements pour
          <br />
          l&apos;industrie et le bâtiment.
        </h1>
        <p className="home-hero-lead">
          NeyaFluid fournit, depuis Casablanca, des équipements de plomberie, de chauffage, de pompage et de bâtiment à
          une clientèle professionnelle au Maroc. Chaque devis est établi sur demande.
        </p>
        <p className="home-hero-place">
          Magasin à Bernoussi, Casablanca. Consultation du catalogue, sans vente en ligne.
        </p>
        <div className="home-hero-actions">
          <Link href="/nos-produits" className="btn btn-primary h-10 px-4">
            Découvrir le catalogue
          </Link>
          <Link href="/contact" className="btn btn-line h-10 px-4">
            Demander un devis
          </Link>
        </div>
        <div className="home-hero-links">
          <Link href="/a-propos" className="hydro-link">
            Découvrir l&apos;entreprise
          </Link>
          <a href="#installation" className="hydro-link">
            Voir l&apos;installation
          </a>
        </div>
      </div>

      <div className="home-hero-aside">
        <p className="hydro-kicker home-hero-aside-kicker">Domaines d&apos;activité</p>
        <ol className="home-hero-sectors">
          {sectors.map((sector, index) => (
            <li key={sector.id}>
              <Link href={`/solutions#${sector.id}`}>
                <span className="hydro-kicker">0{index + 1}</span>
                <span className="home-hero-sector-name">{sector.name}</span>
                <p>{sector.text}</p>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
