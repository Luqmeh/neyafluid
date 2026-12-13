import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { localBusiness, metadataBaseUrl, site } from "@/lib/site";
import "./globals.css";

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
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
    <html lang="fr" className={body.variable}>
      <body className="font-sans text-ink">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#f3f6fa] focus:px-3 focus:py-2 focus:text-sm focus:text-[#15202b]"
        >
          Aller au contenu
        </a>
        <div className="shell">
          <Header />
          <main id="contenu">{children}</main>
          <Footer />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
