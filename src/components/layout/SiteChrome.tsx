"use client";

import { usePathname } from "next/navigation";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/") return children;

  return (
    <div className="shell">
      <Header />
      <main id="contenu">{children}</main>
      <Footer />
    </div>
  );
}
