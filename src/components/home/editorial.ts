import { getProduct, type CatalogueProduct } from "@/lib/catalogue";
import type { CatalogueImage } from "@/lib/product-images";

export type EditorialPhoto = {
  href: string;
  name: string;
  brand: string;
  image: CatalogueImage;
};

const sectorPairs = {
  "chauffage-eau-chaude": ["ballons-preparateurs-ecs", "ballon-preparateur-kodsan-simple-serpentin"],
  pompage: ["pompes-circulateurs", "circulateur-baico-cpd-25-60-180"],
  reseaux: ["tubes-raccords-ppr", "tube-ppr-niron-pn20"],
} as const;

const featuredPairs = [
  ["ballons-preparateurs-ecs", "ballon-preparateur-kodsan-double-serpentin"],
  ["pompes-relevage", "pompe-relevage-baico-drafex-32-14"],
  ["vases-expansion-pressomats", "pressomat-imera-ef-av"],
  ["chauffage", "plaque-isolante-ferco-spider"],
] as const;

const galleryPairs = [
  ["ballons-preparateurs-ecs", "ballon-stockage-kodsan"],
  ["ballons-preparateurs-ecs", "ballon-tampon-kodsan"],
  ["vases-expansion-pressomats", "membrane-imera-av"],
  ["vases-expansion-pressomats", "manometre"],
  ["pompes-relevage", "pompe-broyeur-baico-grincor-18-18"],
] as const;

function fromProduct(product: CatalogueProduct | null): EditorialPhoto | null {
  if (!product?.image) return null;
  return {
    href: `/nos-produits/${product.categoryId}/${product.slug}`,
    name: product.name,
    brand: product.brand,
    image: product.image,
  };
}

function collect(pairs: readonly (readonly [string, string])[]): EditorialPhoto[] {
  return pairs.flatMap(([category, slug]) => {
    const photo = fromProduct(getProduct(category, slug));
    return photo ? [photo] : [];
  });
}

export function heroPhoto(): EditorialPhoto | null {
  return fromProduct(getProduct("chaudieres-electriques", "chaudiere-electrique-unmak-uek"));
}

export function photoForSector(id: string): EditorialPhoto | null {
  const pair = sectorPairs[id as keyof typeof sectorPairs];
  if (!pair) return null;
  return fromProduct(getProduct(pair[0], pair[1]));
}

export function featuredPhotos(): EditorialPhoto[] {
  return collect(featuredPairs);
}

export function galleryPhotos(): EditorialPhoto[] {
  return collect(galleryPairs);
}

export function storyPhoto(): EditorialPhoto | null {
  return fromProduct(getProduct("vases-expansion-pressomats", "vase-expansion-chauffage-imera"));
}
