import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { localBusiness, metadataBaseUrl, site } from "@/lib/site";
import "./globals.css";

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
      <body>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
        >
          Aller au contenu
        </a>
        <MotionRoot>
          <Header />
          <main id="contenu" className="overflow-x-clip">{children}</main>
          <Footer />
        </MotionRoot>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
