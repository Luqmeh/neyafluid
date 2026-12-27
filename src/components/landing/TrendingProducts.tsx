import { getAllProducts } from "@/lib/catalogue";
import { TrendingRail } from "./TrendingRail";

/** Preview-only selection. Remove this file, TrendingRail.tsx, and the LandingPage insertion to revert. */
const FEATURED_IDS = [
  "unmak-chaudiere-electrique",
  "cordivari-ballon",
  "reflex-vase",
  "reflex-pressomat",
  "wilo-tops",
  "dab-circulateur",
  "harvia-generateur-vapeur",
  "tube-cuivre",
  "midea-pac",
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
