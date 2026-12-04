import { articleLabel, getProduct, type CatalogueProduct } from "@/lib/catalogue";
import type { CatalogueImage } from "@/lib/product-images";
import { getSectors } from "@/lib/sectors";

const sectorPhotos = {
  "chauffage-eau-chaude": ["chaudieres-electriques", "chaudiere-electrique-unmak-uek"],
  pompage: ["pompes-circulateurs", "circulateur-baico-cpd-25-60-180"],
  reseaux: ["tubes-raccords-ppr", "tube-ppr-niron-pn20"],
} as const;

export type SectorShowcase = {
  id: string;
  name: string;
  text: string;
  countLabel: string;
  categories: { id: string; name: string; countLabel: string }[];
  photo: { href: string; name: string; brand: string; image: CatalogueImage } | null;
};

export type FeatureSlide = {
  href: string;
  name: string;
  brand: string;
  detail: string | null;
  image: CatalogueImage;
};

function photoFor(sectorId: string): SectorShowcase["photo"] {
  const pair = sectorPhotos[sectorId as keyof typeof sectorPhotos];
  if (!pair) return null;
  const product = getProduct(pair[0], pair[1]);
  if (!product?.image) return null;
  return {
    href: `/nos-produits/${product.categoryId}/${product.slug}`,
    name: product.name,
    brand: product.brand,
    image: product.image,
  };
}

export function sectorShowcases(): SectorShowcase[] {
  return getSectors().map((sector) => ({
    id: sector.id,
    name: sector.name,
    text: sector.text,
    countLabel: articleLabel(sector.count),
    categories: sector.categories.map((category) => ({
      id: category.id,
      name: category.name,
      countLabel: articleLabel(category.count),
    })),
    photo: photoFor(sector.id),
  }));
}

export function featureSlides(keys: readonly (readonly [string, string])[]): FeatureSlide[] {
  return keys.flatMap(([category, slug]) => {
    const product: CatalogueProduct | null = getProduct(category, slug);
    if (!product?.image) return [];
    return [
      {
        href: `/nos-produits/${product.categoryId}/${product.slug}`,
        name: product.name,
        brand: product.brand,
        detail: product.detail,
        image: product.image,
      },
    ];
  });
}
