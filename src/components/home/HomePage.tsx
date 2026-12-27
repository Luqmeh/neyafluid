import Link from "next/link";
import { BrandMark } from "@/components/brands/BrandMark";
import { SeriesPhoto, seriesDisclaimer } from "@/components/catalogue/SeriesPhoto";
import { InstallationShowcase } from "@/components/landing/InstallationShowcase";
import { Faq } from "@/components/landing/Faq";
import { landingWhatsAppUrl } from "@/components/landing/contact";
import { getAllProducts, getBrands, type CatalogueProduct } from "@/lib/catalogue";
import { getSectors } from "@/lib/sectors";
import { site } from "@/lib/site";
import { CategoryShowcase } from "./CategoryShowcase";
import { HeroStage } from "./HeroStage";
import { Reveal } from "./Reveal";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const families = [
  {
    id: "chaudieres-electriques",
    text: "Production de chaleur pour le circuit de chauffage.",
    products: ["unmak-chaudiere-electrique"],
  },
  {
    id: "ballons-preparateurs-ecs",
    text: "Stockage et préparation de l'eau chaude sanitaire.",
    products: ["cordivari-ballon", "unmak-ballon"],
  },
  {
    id: "vases-expansion-pressomats",
    text: "Maintien en pression du circuit fermé.",
    products: ["reflex-vase", "reflex-pressomat"],
  },
  {
    id: "pompes-circulateurs",
    text: "Circulation de l'eau dans la boucle de chauffage.",
    products: ["wilo-tops", "dab-circulateur"],
  },
  {
    id: "pompes-relevage",
    text: "Relevage et évacuation des eaux.",
    products: ["baico-drafex", "aquastrong-relevage"],
  },
  {
    id: "tubes-cuivre",
    text: "Tubes et raccords pour les réseaux d'eau.",
    products: ["tube-cuivre"],
  },
  {
    id: "chauffage",
    text: "Matériel de chauffage présent au catalogue.",
    products: ["plaque-isolante", "harvia-generateur-vapeur"],
  },
  {
    id: "meubles-salle-de-bain",
    text: "Famille distincte du chauffage et de la plomberie.",
    products: ["nuva", "neyo", "lumea"],
  },
] as const;

function productById(products: CatalogueProduct[], id: string) {
  return products.find((product) => product.id === id) ?? null;
}

function Plate({ product }: { product: CatalogueProduct }) {
  const href = `/nos-produits/${product.categoryId}/${product.slug}`;
  if (!product.image) {
    return (
      <Link href={href} className="missing-plate">
        <p>Photo non disponible</p>
        <strong className="mt-2 block text-sm font-medium text-ink">{product.name}</strong>
        <p>{product.brand}</p>
      </Link>
    );
  }

  return (
    <Link href={href} className="family-plate">
      <figure>
        <SeriesPhoto image={product.image} width={420} className="max-h-[13.5rem] w-auto max-w-full object-contain" />
      </figure>
      <figcaption>
        <strong>{product.name}</strong>
        {product.brand}
        {product.image.series ? <span className="mt-1 block">{seriesDisclaimer}</span> : null}
      </figcaption>
    </Link>
  );
}

export function HomePage() {
  const products = getAllProducts();
  const sectors = getSectors();
  const brands = getBrands().filter((brand) => brand.id !== "neyafluid");
  const logoBrands = brands.filter((brand) => brand.logo === "unmak" || brand.logo === "ferco");

  return (
    <div className="home">
      <section className="home-hero" aria-labelledby="titre-accueil">
        <div className="home-hero-inner">
          <div>
            <h1 id="titre-accueil">
              Équipements
              <br />
              pour l&apos;industrie
              <br />
              et le bâtiment
            </h1>
            <p className="home-hero-lead">
              Depuis Casablanca, NeyaFluid fournit des équipements de plomberie, de chauffage, de pompage et de bâtiment
              aux professionnels au Maroc. Chaque devis est établi sur demande.
            </p>
            <div className="home-hero-actions">
              <Link href="/nos-produits" className="btn btn-line">
                Découvrir le catalogue
              </Link>
              <a href={landingWhatsAppUrl()} {...external} className="btn btn-primary">
                Demander un devis
              </a>
            </div>
          </div>
          <HeroStage />
        </div>
        <p className="hero-word" aria-hidden="true">
          NEYAFLUID
        </p>
      </section>

      <CategoryShowcase
        sectors={sectors.map((sector) => ({
          id: sector.id,
          name: sector.name,
          text: sector.text,
          categories: sector.categories.map((category) => ({ id: category.id, name: category.name })),
        }))}
      />

      <div className="home-sheet">
        <section className="home-block" id="entreprise">
          <Reveal className="home-intro">
            <p className="page-kicker">Notre entreprise</p>
            <div>
              <h2>Un catalogue pour les professionnels, un devis sur demande</h2>
              <p className="home-copy">
                NeyaFluid met à disposition du matériel de plomberie, de chauffage, de pompage et de réseaux. Le magasin
                est à Bernoussi, Casablanca. Le catalogue se consulte sans vente en ligne.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="home-block" id="produits">
          <Reveal className="home-intro">
            <p className="page-kicker">Catalogue</p>
            <div>
              <h2 className="home-heading">Les familles du catalogue</h2>
              <p className="home-copy">
                Chaque famille se consulte, puis se chiffre sur demande. Les visuels de série sont signalés lorsqu&apos;ils
                ne permettent pas de lire le modèle.
              </p>
            </div>
          </Reveal>

          {families.map((family, index) => {
            const category = products.find((product) => product.categoryId === family.id);
            const items = family.products.flatMap((id) => {
              const product = productById(products, id);
              return product ? [product] : [];
            });
            if (items.length === 0) return null;
            return (
              <Reveal key={family.id} delay={Math.min(index, 3) * 70}>
                <article className="family-show">
                  <div>
                    <h3>{category?.categoryName ?? family.id}</h3>
                    <p>{family.text}</p>
                    <Link href={`/nos-produits/${family.id}`} className="family-link">
                      Voir la famille
                    </Link>
                  </div>
                  <div className={`family-plates${items.length === 1 ? " single" : ""}`}>
                    {items.map((product) => (
                      <Plate key={product.id} product={product} />
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </section>

        <section className="home-block" id="installation">
          <Reveal className="home-intro">
            <p className="page-kicker">Installation illustrative</p>
            <div>
              <h2 className="home-heading">Lire les familles sur une même installation</h2>
              <p className="home-copy">
                Chauffage, eau chaude, pompage et réseaux PPR, dessinés ensemble. Sélectionnez une famille pour isoler son
                circuit.
              </p>
            </div>
          </Reveal>
          <div className="mt-10">
            <InstallationShowcase />
          </div>
        </section>

        <section className="home-block" id="marques">
          <Reveal className="home-intro">
            <p className="page-kicker">Marques</p>
            <div>
              <h2 className="home-heading">Les marques du catalogue</h2>
              <p className="home-copy">Ces noms figurent dans les documents du catalogue. Seuls les logos disponibles sont affichés.</p>
              <div className="brand-row">
                {logoBrands.map((brand) => (
                  <Link key={brand.id} href={`/nos-marques/${brand.id}`} className="inline-flex items-center gap-3">
                    <BrandMark brand={brand} height={36} />
                    <span className="text-sm">{brand.name}</span>
                  </Link>
                ))}
              </div>
              <p className="brand-names">
                {brands.map((brand) => (
                  <Link key={brand.id} href={`/nos-marques/${brand.id}`}>
                    {brand.name}
                  </Link>
                ))}
              </p>
            </div>
          </Reveal>
        </section>

        <section className="home-block">
          <Reveal className="home-intro">
            <p className="page-kicker">Positionnement</p>
            <div>
              <h2 className="home-heading">Consultation, puis devis</h2>
              <p className="home-copy">
                Le site sert à repérer les familles et les articles. Le chiffrage se prépare avec NeyaFluid. Il n&apos;y a
                pas de commande en ligne.
              </p>
              <ol className="mt-8 space-y-5">
                <li>
                  <h3 className="text-lg font-medium">Consultez le catalogue</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">Parcourez les familles d&apos;équipements.</p>
                </li>
                <li>
                  <h3 className="text-lg font-medium">Décrivez votre besoin</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Indiquez les équipements qui vous intéressent et le contexte de votre chantier.
                  </p>
                </li>
                <li>
                  <h3 className="text-lg font-medium">Recevez votre devis</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Chaque devis est établi sur demande, pour une clientèle professionnelle au Maroc.
                  </p>
                </li>
              </ol>
              <Link href="/a-propos" className="family-link">
                Notre entreprise
              </Link>
            </div>
          </Reveal>
        </section>

        <section className="home-block" id="faq">
          <Reveal>
            <p className="page-kicker">Questions</p>
            <h2 className="home-heading mt-4">Avant de demander un devis</h2>
            <Faq />
          </Reveal>
        </section>

        <section className="home-block home-contact" id="contact">
          <Reveal>
            <p className="page-kicker">Contact</p>
            <h2 className="home-heading mt-4">Demander un devis</h2>
            <p className="home-copy">Écrivez sur WhatsApp ou appelez le magasin. Le devis est établi sur demande.</p>
            <div className="home-hero-actions">
              <a href={landingWhatsAppUrl()} {...external} className="btn btn-primary">
                Demander un devis sur WhatsApp
              </a>
              <a href={`tel:${site.phoneTel}`} className="btn btn-line">
                {site.phoneDisplay}
              </a>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <address className="text-sm not-italic leading-relaxed text-muted">
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
