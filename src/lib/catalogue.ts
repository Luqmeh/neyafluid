import brandsJson from "../../data/brands.json";
import productsJson from "../../data/products.json";
import { imageForProduct, type CatalogueImage } from "./product-images";

export type CategoryCard = {
  id: string;
  name: string;
  count: number;
};

export type BrandCard = {
  id: string;
  name: string;
  detail: string | null;
  logo:
    | "unmak"
    | "ferco"
    | "neyafluid"
    | "kodsan"
    | "imera"
    | "baico"
    | "drenex"
    | "stcmost"
    | "reco"
    | "astral-chemical"
    | "niron"
    | "ariston"
    | "bosch"
    | "sonne"
    | "cordivari"
    | "elbi"
    | "reflex"
    | "sime"
    | "harvia"
    | "midea"
    | "carrier"
    | "systemair"
    | "polytropic"
    | "domusa"
    | "hitachi"
    | "aquastrong"
    | "dab"
    | "wilo"
    | null;
  count: number;
};

type CategoryRecord = {
  id?: string;
  name?: string;
};

type ProductRecord = {
  categoryId?: string;
};

type BrandRecord = {
  id?: string;
  name?: string;
  role?: string;
  origin?: string;
  manufacturer?: string;
  tagline?: string;
  archiveLogo?: string | null;
  alsoInDocuments?: boolean;
};

const logoByBrandId = {
  unmak: "unmak",
  ferco: "ferco",
  neyafluid: "neyafluid",
  kodsan: "kodsan",
  imera: "imera",
  baico: "baico",
  drenex: "drenex",
  stcmost: "stcmost",
  reco: "reco",
  "astral-chemical": "astral-chemical",
  niron: "niron",
  ariston: "ariston",
  bosch: "bosch",
  sonne: "sonne",
  cordivari: "cordivari",
  elbi: "elbi",
  reflex: "reflex",
  sime: "sime",
  harvia: "harvia",
  midea: "midea",
  carrier: "carrier",
  systemair: "systemair",
  polytropic: "polytropic",
  domusa: "domusa",
  hitachi: "hitachi",
  aquastrong: "aquastrong",
  dab: "dab",
  wilo: "wilo",
} as const;

function categoriesFrom(value: unknown): CategoryRecord[] {
  if (!value || typeof value !== "object" || !("categories" in value)) {
    throw new Error("Le fichier produits ne contient pas de catégories.");
  }
  const categories = (value as { categories: unknown }).categories;
  if (!Array.isArray(categories)) {
    throw new Error("Le fichier produits ne contient pas de catégories.");
  }
  return categories.filter((item): item is CategoryRecord => !!item && typeof item === "object");
}

function productsFrom(value: unknown): ProductRecord[] {
  if (!value || typeof value !== "object" || !("products" in value)) {
    throw new Error("Le fichier produits ne contient pas de fiches.");
  }
  const products = (value as { products: unknown }).products;
  if (!Array.isArray(products)) {
    throw new Error("Le fichier produits ne contient pas de fiches.");
  }
  return products.filter((item): item is ProductRecord => !!item && typeof item === "object");
}

function brandsFrom(value: unknown): BrandRecord[] {
  if (!value || typeof value !== "object" || !("brands" in value)) {
    throw new Error("Le fichier marques est illisible.");
  }
  const brands = (value as { brands: unknown }).brands;
  if (!Array.isArray(brands)) {
    throw new Error("Le fichier marques est illisible.");
  }
  return brands.filter((item): item is BrandRecord => !!item && typeof item === "object");
}

export function getCategories(): CategoryCard[] {
  const products = productsFrom(productsJson);
  return categoriesFrom(productsJson).flatMap((category) => {
    if (typeof category.id !== "string" || typeof category.name !== "string") return [];
    const count = products.filter((product) => product.categoryId === category.id).length;
    if (count === 0) return [];
    return [{ id: category.id, name: category.name, count }];
  });
}

export type CatalogueProduct = {
  id: string;
  slug: string;
  categoryId: string;
  name: string;
  brandId: string;
  brand: string;
  categoryName: string;
  detail: string | null;
  references: string | null;
  image: CatalogueImage | null;
};

export type ProductDetail = CatalogueProduct & {
  categoryName: string;
  brandDetail: string | null;
  referenceList: string[];
};

type RawVariant = Record<string, unknown>;

type RawProduct = {
  id?: string;
  slug?: string;
  name?: string;
  categoryId?: string;
  brandId?: string;
  summary?: string;
  needsConfirmation?: boolean;
  image?: { status?: string; archivePath?: string | null };
  variants?: RawVariant[];
};

function rawProducts(value: unknown): RawProduct[] {
  return productsFrom(value) as RawProduct[];
}

function brandRecord(brandId: string): BrandRecord | undefined {
  return brandsFrom(brandsJson).find((item) => item.id === brandId);
}

function brandName(brandId: string): string {
  const brand = brandRecord(brandId);
  return typeof brand?.name === "string" ? brand.name : brandId;
}

function brandDetail(brandId: string): string | null {
  const brand = brandRecord(brandId);
  if (typeof brand?.manufacturer === "string") return brand.manufacturer;
  if (typeof brand?.origin === "string") return brand.origin;
  return null;
}

function categoryName(categoryId: string): string {
  const category = categoriesFrom(productsJson).find((item) => item.id === categoryId);
  return typeof category?.name === "string" ? category.name : categoryId;
}

function formatNumber(value: number): string {
  if (Number.isInteger(value)) return String(value);
  return String(value).replace(".", ",");
}

function variantLabel(variant: RawVariant): string | null {
  if (typeof variant.model === "string") return variant.model;
  if (typeof variant.reference === "string") {
    return typeof variant.finish === "string" ? `${variant.reference} — ${variant.finish}` : variant.reference;
  }
  if (typeof variant.mainDiameterMm === "number" && typeof variant.branchDiameterMm === "number") {
    return `${formatNumber(variant.mainDiameterMm)} × ${formatNumber(variant.branchDiameterMm)}`;
  }
  if (typeof variant.largeDiameterMm === "number" && typeof variant.smallDiameterMm === "number") {
    return `${formatNumber(variant.largeDiameterMm)} × ${formatNumber(variant.smallDiameterMm)}`;
  }
  if (typeof variant.volumeL === "number") return `${formatNumber(variant.volumeL)} L`;
  if (typeof variant.diameterMm === "number") return `Ø ${formatNumber(variant.diameterMm)}`;
  if (typeof variant.lengthM === "number") return `${formatNumber(variant.lengthM)} m`;
  if (typeof variant.size === "string") return variant.size;
  if (typeof variant.packaging === "string") return variant.packaging;
  if (typeof variant.execution === "string") return variant.execution;
  return null;
}

function referenceLabels(variants: RawVariant[]): string[] {
  return variants.flatMap((variant) => {
    const label = variantLabel(variant);
    return label ? [label] : [];
  });
}

function referenceLine(labels: string[]): string | null {
  if (labels.length === 0) return null;
  if (labels.length > 6) return `${labels.length} références`;
  return labels.join(" · ");
}

function seriesImage(product: RawProduct): CatalogueProduct["image"] {
  if (typeof product.id !== "string") return null;
  return imageForProduct(product.id);
}

export function getCategory(categoryId: string): CategoryCard | null {
  return getCategories().find((category) => category.id === categoryId) ?? null;
}

function toCatalogueProduct(product: RawProduct): CatalogueProduct | null {
  if (
    typeof product.id !== "string" ||
    typeof product.slug !== "string" ||
    typeof product.categoryId !== "string" ||
    typeof product.name !== "string" ||
    typeof product.brandId !== "string"
  ) {
    return null;
  }
  const confirmed = product.needsConfirmation !== true;
  const labels = confirmed ? referenceLabels(product.variants ?? []) : [];
  return {
    id: product.id,
    slug: product.slug,
    categoryId: product.categoryId,
    name: product.name,
    brandId: product.brandId,
    brand: brandName(product.brandId),
    categoryName: categoryName(product.categoryId),
    detail: confirmed && typeof product.summary === "string" ? product.summary : null,
    references: referenceLine(labels),
    image: seriesImage(product),
  };
}

export function getProductsForCategory(categoryId: string): CatalogueProduct[] {
  return rawProducts(productsJson).flatMap((product) => {
    if (product.categoryId !== categoryId) return [];
    const card = toCatalogueProduct(product);
    return card ? [card] : [];
  });
}

export function getProductParams(): { category: string; product: string }[] {
  return rawProducts(productsJson).flatMap((product) => {
    if (typeof product.categoryId !== "string" || typeof product.slug !== "string") return [];
    if (!getCategory(product.categoryId)) return [];
    return [{ category: product.categoryId, product: product.slug }];
  });
}

export function getProduct(categoryId: string, slug: string): ProductDetail | null {
  const product = rawProducts(productsJson).find((item) => item.categoryId === categoryId && item.slug === slug);
  if (!product || !getCategory(categoryId)) return null;
  const card = toCatalogueProduct(product);
  if (!card || typeof product.brandId !== "string") return null;
  const confirmed = product.needsConfirmation !== true;
  return {
    ...card,
    categoryName: categoryName(categoryId),
    brandDetail: brandDetail(product.brandId),
    referenceList: confirmed ? referenceLabels(product.variants ?? []) : [],
  };
}

export function getAllProducts(): CatalogueProduct[] {
  return rawProducts(productsJson).flatMap((product) => {
    if (typeof product.categoryId !== "string" || !getCategory(product.categoryId)) return [];
    const card = toCatalogueProduct(product);
    return card ? [card] : [];
  });
}

export function getBrands(): BrandCard[] {
  const products = rawProducts(productsJson);
  return brandsFrom(brandsJson).flatMap((brand) => {
    if (typeof brand.id !== "string" || typeof brand.name !== "string") return [];
    const listed = brand.role === "company" || (brand.role === "manufacturer" && brand.alsoInDocuments !== false);
    if (!listed) return [];
    const count = products.filter((product) => product.brandId === brand.id).length;
    if (count === 0) return [];
    const detail = brand.manufacturer ?? brand.origin ?? brand.tagline ?? null;
    const logo = logoByBrandId[brand.id as keyof typeof logoByBrandId] ?? null;
    return [{ id: brand.id, name: brand.name, detail, logo, count }];
  });
}

export function getBrand(brandId: string): BrandCard | null {
  return getBrands().find((brand) => brand.id === brandId) ?? null;
}

export function getProductsForBrand(brandId: string): CatalogueProduct[] {
  return getAllProducts().filter((product) => product.brandId === brandId);
}

export function articleLabel(count: number): string {
  return `${count} ${count > 1 ? "articles" : "article"}`;
}
