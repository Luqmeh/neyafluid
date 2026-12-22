import { getAllProducts } from "@/lib/catalogue";
import { TrendingRail } from "./TrendingRail";

/** Preview-only selection. Remove this file, TrendingRail.tsx, and the LandingPage insertion to revert. */
const FEATURED_IDS = [
  "unmak-uek",
  "kodsan-stockage",
  "imera-vase-chauffage",
  "imera-pressomat",
  "baico-cpd-25-60-180",
  "baico-bt-50-17-7",
  "ferco-spider",
  "niron-tube-pn20",
  "niron-vanne",
] as const;

export function TrendingProducts() {
  const byId = new Map(getAllProducts().map((product) => [product.id, product]));
  const products = FEATURED_IDS.flatMap((id) => {
    const product = byId.get(id);
    return product?.image ? [product] : [];
  });

  if (products.length === 0) return null;

  return <TrendingRail products={products} />;
}
