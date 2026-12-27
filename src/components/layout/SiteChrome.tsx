import { Footer } from "./Footer";
import { Header } from "./Header";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <Header />
      <main id="contenu">{children}</main>
      <Footer />
    </div>
  );
}
