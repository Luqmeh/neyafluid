import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock3, MapPin, ShieldCheck, Store } from "lucide-react";
import { BrandMark } from "@/components/brands/BrandMark";
import { getAllProducts, getBrands, getCategories } from "@/lib/catalogue";
import { getSectors } from "@/lib/sectors";
import { site } from "@/lib/site";
import { HeroMedia } from "./HeroMedia";
import { Reveal } from "./Reveal";

const familyPhotos: Record<string, { src: string; cutout?: boolean }> = {
  "chauffage-eau-chaude": { src: "/landing/chauffage.jpg" },
  pompage: { src: "/landing/pompage.jpg" },
  reseaux: { src: "/images/products/cutouts/tube-cuivre.webp", cutout: true },
};

const checks = [
  "Magasin à Bernoussi, Casablanca",
  "Clientèle professionnelle",
  "Devis sur demande",
  "Sans vente en ligne",
];

const facts = [
  {
    icon: Store,
    title: "Magasin à Casablanca",
    text: "Le magasin se trouve à Bernoussi. L'adresse complète figure sur la page contact.",
  },
  {
    icon: ShieldCheck,
    title: "Catalogue professionnel",
    text: "Les familles et les articles se consultent en ligne. Le chiffrage se fait ensuite, sur demande.",
  },
  {
    icon: Clock3,
    title: "Devis préparé avec vous",
    text: "Chaque demande de prix passe par WhatsApp ou par téléphone. Il n'y a pas de commande en ligne.",
  },
  {
    icon: MapPin,
    title: "Professionnels au Maroc",
    text: "L'offre s'adresse aux clients professionnels, pour des équipements de plomberie, de chauffage et de bâtiment.",
  },
];

export function HomePage() {
  const products = getAllProducts();
  const categories = getCategories();
  const brands = getBrands().filter((brand) => brand.id !== "a-confirmer");
  const sectors = getSectors().filter((sector) => sector.count > 0);
  const families = sectors.slice(0, 3);

  return (
    <>
      <section className="hero">
        <HeroMedia poster="/landing/hero.jpg" video="/landing/hero-loop.mp4" />
        <div className="page-gutter hero-copy rise-in">
          <p className="hero-kicker">
            <MapPin aria-hidden="true" size={14} />
            Magasin à Bernoussi, Casablanca
          </p>
          <h1>Équipements pour l&apos;industrie et le bâtiment</h1>
          <p className="hero-lead">
            NeyaFluid fournit, depuis Casablanca, des équipements de plomberie, de chauffage, de pompage et de bâtiment
            aux professionnels au Maroc. Le catalogue se consulte, et chaque devis est établi sur demande.
          </p>
          <div className="hero-actions">
            <Link href="/nos-produits" className="btn btn-primary">
              Découvrir le catalogue
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Demander un devis
            </Link>
          </div>
          <ul className="hero-checks">
            {checks.map((item) => (
              <li key={item}>
                <Check aria-hidden="true" size={15} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <a href="#catalogue" className="hero-scroll" aria-label="Descendre vers le catalogue" />
      </section>

      <section className="stat-strip page-gutter" aria-label="Chiffres du catalogue">
        <div>
          <strong>{products.length}</strong>
          <span>Articles au catalogue</span>
        </div>
        <div>
          <strong>{categories.length}</strong>
          <span>Familles de produits</span>
        </div>
        <div>
          <strong>{brands.length}</strong>
          <span>Marques au catalogue</span>
        </div>
        <div>
          <strong>Casa</strong>
          <span>Magasin à Bernoussi</span>
        </div>
      </section>

      <section id="catalogue" className="page-gutter py-16">
        <Reveal>
          <p className="section-kicker">Catalogue</p>
          <h2 className="section-title">Les gammes du catalogue</h2>
          <p className="page-lead">
            Les articles sont rangés par famille. Consultez une gamme, puis demandez un devis pour les références qui
            vous concernent.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {families.map((family) => (
            <Reveal key={family.id}>
              <Link
                href={`/solutions#${family.id}`}
                className={`family-card${familyPhotos[family.id]?.cutout ? " is-cutout" : ""}`}
              >
                <Image
                  src={familyPhotos[family.id]?.src ?? "/landing/magasin.jpg"}
                  alt=""
                  width={1472}
                  height={1104}
                />
                <div className="family-card-body">
                  <p className="text-xs font-bold tracking-[0.14em] uppercase">{family.count} articles</p>
                  <h3 className="mt-2 text-2xl font-extrabold">{family.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">{family.text}</p>
                  <span className="btn btn-primary mt-5 w-fit">
                    Voir les produits
                    <ArrowRight aria-hidden="true" size={16} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/nos-produits" className="btn btn-primary">
            Voir tout le catalogue
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>

      <section className="brand-marquee" aria-label="Marques du catalogue">
        <div className="brand-marquee-track">
          {[...brands, ...brands].map((brand, index) => (
            <Link key={`${brand.id}-${index}`} href={`/nos-marques/${brand.id}`} className="brand-chip" aria-label={brand.name}>
              {brand.logo ? <BrandMark brand={brand} height={28} /> : brand.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="page-gutter py-16">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <Reveal>
            <p className="section-kicker">Pourquoi NeyaFluid</p>
            <h2 className="section-title">Un interlocuteur à Casablanca pour vos équipements</h2>
            <p className="page-lead">
              NeyaFluid met à disposition des professionnels du matériel de plomberie, de chauffage, de pompage et de
              bâtiment. La sélection se fait à partir du catalogue, et le devis est établi à la demande.
            </p>
            <Link href="/a-propos" className="mt-6 inline-flex items-center gap-2 font-bold text-blue hover:underline">
              En savoir plus sur NeyaFluid
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {facts.map((fact) => (
              <Reveal key={fact.title}>
                <article className="fact-card h-full">
                  <fact.icon aria-hidden="true" className="text-blue" size={22} />
                  <h3 className="mt-3 text-base font-extrabold">{fact.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{fact.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sector-band py-16">
        <div className="page-gutter">
          <Reveal>
            <p className="section-kicker text-[#8ec4f0]">Activités</p>
            <h2 className="section-title text-white">Les domaines du catalogue</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {sectors.map((sector) => (
              <Reveal key={sector.id}>
                <article className="sector-card h-full">
                  <h3 className="text-lg font-extrabold">{sector.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{sector.text}</p>
                  <p className="mt-3 text-xs font-semibold tracking-[0.12em] text-[#8ec4f0] uppercase">
                    {sector.count} articles
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/solutions" className="btn btn-ghost">
              Voir nos activités
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="page-gutter py-16 text-center">
        <Reveal>
          <h2 className="section-title">Besoin d&apos;un devis ?</h2>
          <p className="page-lead mx-auto">
            Indiquez les équipements qui vous intéressent. Le devis est établi sur demande, pour une clientèle
            professionnelle.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn btn-primary">
              Contactez-nous
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              WhatsApp
              <span className="sr-only">, nouvel onglet</span>
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
