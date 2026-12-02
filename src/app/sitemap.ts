import type { MetadataRoute } from "next";
import { getCategories, getProductParams } from "@/lib/catalogue";
import { metadataBaseUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = metadataBaseUrl();
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: new URL(path, base).toString(),
    changeFrequency: "monthly",
    priority,
  });

  return [
    entry("/", 1),
    entry("/nos-produits", 0.9),
    entry("/contact", 0.8),
    ...getCategories().map((category) => entry(`/nos-produits/${category.id}`, 0.7)),
    ...getProductParams().map((product) => entry(`/nos-produits/${product.category}/${product.product}`, 0.6)),
  ];
}
