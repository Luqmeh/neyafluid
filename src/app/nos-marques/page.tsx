import type { Metadata } from "next";
import { BrandWall } from "@/components/home/BrandWall";
import { PageIntro } from "@/components/motion/PageIntro";
import { getBrands } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Nos marques",
  "Marques présentes dans le catalogue NeyaFluid. Consultez les articles de chaque fabricant, puis demandez un devis.",
  "/nos-marques",
);

export default function BrandsPage() {
  const brands = getBrands();

  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="page-shell">
        <PageIntro
          eyebrow="Nos marques"
          title="Marques du catalogue"
          lede="Ces noms figurent dans les documents du catalogue. Seuls les logos disponibles sont affichés. Le logo de l'entreprise reste celui de NeyaFluid."
        />
        <div className="mt-14">
          <BrandWall brands={brands} />
        </div>
      </div>
    </section>
  );
}
