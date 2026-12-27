import Image from "next/image";
import Link from "next/link";
import { BookOpen, Building2, FileText, MapPin, MessageCircle, Store } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { site } from "@/lib/site";
import { landingWhatsAppUrl } from "./contact";
import { FAMILIES } from "./families";
import { Faq } from "./Faq";
import { HeroBackdrop } from "./HeroBackdrop";
import { InstallationShowcase } from "./InstallationShowcase";
import { LandingHeader } from "./LandingHeader";
import { TrendingProducts } from "./TrendingProducts";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const ADVANTAGES = [
  { icon: FileText, lines: ["Devis établi", "sur demande"] },
  { icon: Building2, lines: ["Clientèle", "professionnelle"] },
  { icon: Store, lines: ["Magasin à Bernoussi,", "Casablanca"] },
  { icon: BookOpen, lines: ["Catalogue", "à consulter"] },
];

const ACTIVITIES = [
  {
    image: "/landing/chauffage.jpg",
    title: "Chauffage et eau chaude",
    text: "Chaudières électriques, ballons, vases d'expansion et matériel de chauffage.",
    href: "/solutions#chauffage-eau-chaude",
  },
  {
    image: "/landing/pompage.jpg",
    title: "Pompage",
    text: "Circulateurs et pompes de relevage.",
    href: "/solutions#pompage",
  },
  {
    image: "/landing/reseaux.jpg",
    title: "Réseaux",
    text: "Tubes et raccords PPR.",
    href: "/solutions#reseaux",
  },
  {
    image: "/landing/salle-de-bain.jpg",
    title: "Salle de bain",
    text: "Meubles de salle de bain. Cette famille reste distincte du chauffage et de la plomberie.",
    href: "/solutions#salle-de-bain",
  },
];

const PRODUCTS = [
  ...FAMILIES.map((family) => ({ label: family.label, text: family.summary, href: family.href })),
  {
    label: "Meubles de salle de bain",
    text: "Une famille à part, distincte du chauffage et de la plomberie.",
    href: "/nos-produits",
  },
];

const STEPS = [
  {
    title: "Consultez le catalogue",
    text: "Parcourez les familles d'équipements. Le catalogue se consulte, sans vente en ligne.",
  },
  {
    title: "Décrivez votre besoin",
    text: "Écrivez-nous sur WhatsApp : indiquez les équipements qui vous intéressent et le contexte de votre chantier.",
  },
  {
    title: "Recevez votre devis",
    text: "Chaque devis est établi sur demande, pour une clientèle professionnelle au Maroc.",
  },
];

const button =
  "inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3.5 text-sm font-bold tracking-[0.14em] uppercase transition-colors";
const primaryBtn = `${button} bg-primary text-primary-foreground hover:bg-primary/90`;

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-light tracking-wide text-balance uppercase sm:text-[2.6rem] sm:leading-tight">{title}</h2>
      {text ? <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{text}</p> : null}
    </div>
  );
}

export function LandingPage() {
  return (
    <div className="min-h-screen">
      <LandingHeader />

      <main id="contenu">
        <section
          id="accueil"
          className="relative isolate flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden text-ink-foreground"
        >
          <HeroBackdrop poster="/landing/hero.jpg" video="/landing/hero-loop.mp4" />
          <div className="absolute inset-0 -z-10" style={{ backgroundImage: "var(--hero-veil)" }} aria-hidden="true" />
          <div className="rise-in mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
            <h1 className="text-4xl leading-tight font-light tracking-wide text-balance uppercase sm:text-5xl lg:text-6xl">
              Équipements pour l&apos;industrie et le bâtiment
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed sm:text-xl">
              NeyaFluid fournit, depuis Casablanca, des équipements de plomberie, de chauffage, de pompage et de bâtiment
              à une clientèle professionnelle au Maroc. Chaque devis est établi sur demande.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a href={landingWhatsAppUrl()} {...external} className={primaryBtn}>
                Demander un devis
              </a>
              <Link
                href="/nos-produits"
                className={`${button} border border-ink-foreground/70 text-ink-foreground hover:bg-ink-foreground hover:text-ink`}
              >
                Découvrir le catalogue
              </Link>
            </div>
          </div>
        </section>

        {/* Preview only: remove this line to hide the product rail. */}
        <TrendingProducts />

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Industriel & Bâtiment"
              title="Un interlocuteur pour vos équipements"
              text="Chauffage, eau chaude, pompage et réseaux PPR, avec une famille salle de bain à part. Magasin à Bernoussi, Casablanca. Consultation du catalogue, sans vente en ligne."
            />
            <ul className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {ADVANTAGES.map((item) => (
                <li key={item.lines.join(" ")} className="flex flex-col items-center text-center">
                  <span className="flex size-16 items-center justify-center rounded-sm border border-primary/50 text-primary">
                    <item.icon className="size-8" strokeWidth={1.25} aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-lg leading-snug">
                    {item.lines[0]}
                    <br />
                    {item.lines[1]}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="installation" className="bg-secondary py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Installation illustrative"
              title="Lire les familles hydrauliques sur une même installation"
              text="Chauffage, eau chaude, pompage et réseaux PPR, dessinés ensemble. Sélectionnez une famille pour isoler son circuit."
            />
            <div className="mt-14">
              <InstallationShowcase />
            </div>
          </div>
        </section>

        <section id="activites" className="py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="La solution adaptée à chaque chantier" title="Nos domaines d'activité" />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ACTIVITIES.map((activity) => (
                <article key={activity.title} className="group">
                  <div className="aspect-[4/3] overflow-hidden rounded-sm bg-muted">
                    <Image
                      src={activity.image}
                      alt=""
                      width={1472}
                      height={1104}
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">
                    <Link href={activity.href} className="hover:text-primary">
                      {activity.title}
                    </Link>
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{activity.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="produits" className="bg-secondary py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Une gamme pour les professionnels"
              title="Les familles du catalogue"
              text="Consultation du catalogue, sans vente en ligne. Demandez un devis pour la famille qui vous concerne."
            />
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((product) => (
                <li key={product.label} className="flex flex-col rounded-sm border bg-card p-7">
                  <h3 className="text-xl font-semibold">
                    <Link href={product.href} className="hover:text-primary">
                      {product.label}
                    </Link>
                  </h3>
                  <p className="mt-2 mb-6 leading-relaxed text-muted-foreground">{product.text}</p>
                  <a
                    href={landingWhatsAppUrl(product.label)}
                    {...external}
                    aria-label={`Demander un devis : ${product.label}`}
                    className="mt-auto inline-flex items-center gap-2 text-sm font-bold tracking-[0.14em] text-primary uppercase hover:underline"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Demander un devis
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="entreprise" className="py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <div className="aspect-[4/3] overflow-hidden rounded-sm bg-muted">
              <Image
                src="/landing/magasin.jpg"
                alt=""
                width={1472}
                height={1104}
                className="size-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">Notre entreprise</p>
              <h2 className="mt-3 text-3xl font-light tracking-wide text-balance uppercase sm:text-[2.6rem] sm:leading-tight">
                Du catalogue au devis, en trois étapes
              </h2>
              <ol className="mt-8 space-y-6">
                {STEPS.map((step, index) => (
                  <li key={step.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-sm border border-primary/50 text-lg font-medium text-primary">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold">{step.title}</h3>
                      <p className="mt-1 leading-relaxed text-muted-foreground">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="faq" className="bg-secondary py-24">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <SectionHeading eyebrow="Questions fréquentes" title="FAQ" />
            <Faq />
          </div>
        </section>

        <section id="contact" className="bg-ink py-24 text-ink-foreground">
          <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
            <p className="text-sm font-semibold tracking-[0.2em] text-brand-orange uppercase">Contact</p>
            <h2 className="mt-3 text-3xl font-light tracking-wide text-balance uppercase sm:text-5xl">Parlons de votre chantier</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">
              Écrivez-nous sur WhatsApp pour obtenir un devis établi sur demande.
            </p>
            <a href={landingWhatsAppUrl()} {...external} className={`${primaryBtn} mt-9`}>
              <MessageCircle className="size-5" aria-hidden="true" />
              Demander un devis sur WhatsApp
            </a>
            <p className="mt-6">
              <a href={`tel:${site.phoneTel}`} className="text-ink-foreground hover:underline">
                {site.phoneDisplay}
              </a>
            </p>
            <p className="mt-10 inline-flex items-center gap-2 text-ink-muted">
              <MapPin className="size-5 shrink-0 text-sky" aria-hidden="true" />
              <a href={site.mapsUrl} {...external} className="hover:underline">
                Magasin n° 02, rue 07, Bd Abou Hounaifa Naamane, Quartier Bernoussi-02, Casablanca 20600
                <span className="sr-only">, ouvre Google Maps dans un nouvel onglet</span>
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:px-8">
          <Logo alt="NEYAFLUID — Industriel et Bâtiment" className="h-8 w-auto" />
          <p>Magasin à Bernoussi, Casablanca. Consultation du catalogue, sans vente en ligne.</p>
          <nav aria-label="Pages du site" className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href="/nos-produits" className="hover:text-primary">
              Catalogue
            </Link>
            <Link href="/nos-marques" className="hover:text-primary">
              Marques
            </Link>
            <Link href="/a-propos" className="hover:text-primary">
              Notre entreprise
            </Link>
            <Link href="/contact" className="hover:text-primary">
              Contact
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
