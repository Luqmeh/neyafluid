import type { Metadata } from "next";
import { Fraunces, Schibsted_Grotesk } from "next/font/google";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { localBusiness, metadataBaseUrl, site } from "@/lib/site";
import "./globals.css";

const body = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const metadataBase = metadataBaseUrl();

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: site.title,
    template: "%s — NeyaFluid",
  },
  description: site.description,
  applicationName: site.shortName,
  openGraph: {
    title: site.title,
    description: site.description,
    locale: "fr_MA",
    type: "website",
    siteName: site.shortName,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData =
    metadataBase.hostname === "localhost" ? localBusiness : { ...localBusiness, url: metadataBase.origin };

  return (
    <html lang="fr" className={`${body.variable} ${display.variable}`}>
      <body className="font-sans text-ink">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#f7fbfc] focus:px-3 focus:py-2 focus:text-sm focus:text-[#102433]"
        >
          Aller au contenu
        </a>
        <SiteChrome>{children}</SiteChrome>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
