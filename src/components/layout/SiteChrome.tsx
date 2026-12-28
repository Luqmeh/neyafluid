import { getCategories } from "@/lib/catalogue";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { WhatsAppFab } from "./WhatsAppFab";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const categories = getCategories();

  return (
    <div className="shell">
      <Header categories={categories} />
      <main id="contenu">{children}</main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
