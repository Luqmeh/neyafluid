"use client";

import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CatalogueProduct } from "@/lib/catalogue";
import { ProductCard } from "./ProductCard";

function articleLabel(count: number) {
  return `${count} ${count > 1 ? "articles" : "article"}`;
}

type Option = { id: string; name: string };

const ease = [0.22, 1, 0.36, 1] as const;

function fold(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function CatalogueExplorer({
  products,
  categories,
  brands,
}: {
  products: CatalogueProduct[];
  categories: Option[];
  brands: Option[];
}) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("tous");
  const [brandId, setBrandId] = useState("toutes");
  const [tone, setTone] = useState<"show" | "dim">("show");
  const timer = useRef<number | null>(null);

  function soften() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setTone("dim");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setTone("show"), 80);
  }

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const visible = useMemo(() => {
    const needle = fold(query.trim());
    return products.filter((product) => {
      if (categoryId !== "tous" && product.categoryId !== categoryId) return false;
      if (brandId !== "toutes" && product.brandId !== brandId) return false;
      if (!needle) return true;
      const haystack = fold([product.name, product.brand, product.categoryName, product.references ?? ""].join(" "));
      return haystack.includes(needle);
    });
  }, [products, query, categoryId, brandId]);

  const filtered = query.trim() !== "" || categoryId !== "tous" || brandId !== "toutes";

  return (
    <div>
      <form
        className="grid gap-4 border-y border-navy/20 bg-white/70 p-4 sm:p-5 md:grid-cols-3"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy">
          Recherche
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              soften();
            }}
            placeholder="Article, marque ou référence"
            className="mt-2 w-full border border-line bg-white px-3 py-3 text-sm font-normal normal-case tracking-normal text-ink outline-none focus-visible:border-navy"
          />
        </label>
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy">
          Famille
          <select
            value={categoryId}
            onChange={(event) => {
              setCategoryId(event.target.value);
              soften();
            }}
            className="mt-2 w-full border border-line bg-white px-3 py-3 text-sm font-normal normal-case tracking-normal text-ink outline-none focus-visible:border-navy"
          >
            <option value="tous">Toutes les familles</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy">
          Marque
          <select
            value={brandId}
            onChange={(event) => {
              setBrandId(event.target.value);
              soften();
            }}
            className="mt-2 w-full border border-line bg-white px-3 py-3 text-sm font-normal normal-case tracking-normal text-ink outline-none focus-visible:border-navy"
          >
            <option value="toutes">Toutes les marques</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </label>
      </form>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted" aria-live="polite">
          {articleLabel(visible.length)}
        </p>
        {filtered ? (
          <button
            type="button"
            className="text-sm font-semibold text-navy underline underline-offset-4"
            onClick={() => {
              setQuery("");
              setCategoryId("tous");
              setBrandId("toutes");
              soften();
            }}
          >
            Effacer les filtres
          </button>
        ) : null}
      </div>

      <motion.div
        className="mt-8"
        initial={false}
        animate={tone}
        variants={{ dim: { opacity: 0.45 }, show: { opacity: 1 } }}
        transition={{ duration: 0.28, ease }}
      >
        {visible.length === 0 ? (
          <p className="border border-line bg-white px-5 py-8 text-sm text-muted">
            Aucun article ne correspond à cette recherche.
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} showCategory />
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    </div>
  );
}
