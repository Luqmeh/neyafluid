import type { Metadata } from "next";

export const site = {
  name: "NEYAFLUID",
  shortName: "NeyaFluid",
  tagline: "Industriel & Bâtiment",
  title: "NeyaFluid — Industriel & Bâtiment",
  description:
    "NeyaFluid fournit aux professionnels au Maroc des équipements de plomberie, de chauffage, de pompage et de réseaux. Consultation du catalogue et devis sur demande, sans vente en ligne.",
  phoneDisplay: "+212 6 61 64 12 60",
  phoneTel: "+212661641260",
  whatsappUrl: "https://wa.me/212661641260",
  addressLines: [
    "Magasin n° 02, rue 07",
    "Bd Abou Hounaifa Naamane",
    "Quartier Bernoussi-02",
    "Casablanca 20600",
  ],
  mapsUrl:
    "https://www.google.com/maps/place/NEYAFLUID/@33.6081924,-7.4965864,17z/data=!3m1!4b1!4m6!3m5!1s0xda7d39447d200cf:0x8b58292e7e7bf1c0!8m2!3d33.6081924!4d-7.4965864!16s%2Fg%2F11z_4kfmh4",
} as const;

export const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "Notre entreprise" },
  { href: "/solutions", label: "Nos activités" },
  { href: "/nos-produits", label: "Nos produits" },
  { href: "/nos-marques", label: "Nos marques" },
  { href: "/contact", label: "Contact" },
] as const;

export function metadataBaseUrl(): URL {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
  ];
  for (const candidate of candidates) {
    const value = candidate?.trim();
    if (!value) continue;
    try {
      const url = new URL(value);
      if (url.protocol !== "http:" && url.protocol !== "https:") continue;
      url.pathname = "/";
      url.search = "";
      url.hash = "";
      return url;
    } catch {
      continue;
    }
  }
  return new URL("http://localhost:3000");
}

export function clipText(value: string, max = 160): string {
  const clean = value.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const slice = clean.slice(0, max - 1);
  const space = slice.lastIndexOf(" ");
  const end = space > 40 ? space : slice.length;
  return `${slice.slice(0, end).trimEnd()}…`;
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const text = clipText(description);
  return {
    title,
    description: text,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} — NeyaFluid`,
      description: text,
      url: path,
      locale: "fr_MA",
      type: "website",
    },
  };
}

export const localBusiness = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: site.name,
  description: site.description,
  telephone: site.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Magasin n° 02, rue 07, Bd Abou Hounaifa Naamane, Quartier Bernoussi-02",
    addressLocality: "Casablanca",
    postalCode: "20600",
    addressCountry: "MA",
  },
  areaServed: "MA",
};

export function quoteWhatsAppUrl(productName: string): string {
  const text = `Bonjour, je souhaite un devis pour : ${productName}.`;
  return `${site.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export type QuoteRequest = {
  name: string;
  company: string;
  phone: string;
  email: string;
  product: string;
  message: string;
};

export function quoteRequestWhatsAppUrl(request: QuoteRequest): string {
  const lines = [
    "Bonjour, je souhaite un devis.",
    "",
    `Nom : ${request.name}`,
    `Société : ${request.company}`,
    `Téléphone : ${request.phone}`,
  ];
  if (request.email) lines.push(`E-mail : ${request.email}`);
  lines.push(`Produit : ${request.product}`, "", request.message);
  return `${site.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
}
