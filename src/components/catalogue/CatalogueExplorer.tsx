"use client";

import { useMemo, useState } from "react";
import type { CatalogueProduct } from "@/lib/catalogue";
import { ProductCard } from "./ProductCard";

function articleLabel(count: number) {
  return `${count} ${count > 1 ? "articles" : "article"}`;
}

type Option = { id: string; name: string };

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
        className="grid gap-4 border border-line bg-white p-4 sm:p-5 md:grid-cols-3"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy">
          Recherche
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Article, marque ou référence"
            className="mt-2 w-full border border-line bg-white px-3 py-3 text-sm font-normal normal-case tracking-normal text-ink outline-none focus-visible:border-navy"
          />
        </label>
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy">
          Famille
          <select
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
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
            onChange={(event) => setBrandId(event.target.value)}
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
            }}
          >
            Effacer les filtres
          </button>
        ) : null}
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 border border-line bg-white px-5 py-8 text-sm text-muted">Aucun article ne correspond à cette recherche.</p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} showCategory />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
