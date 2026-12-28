"use client";

import { LayoutGrid, List, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CatalogueProduct } from "@/lib/catalogue";
import { ProductCard } from "./ProductCard";

type Option = { id: string; name: string };
type Sort = "nom" | "nom-desc" | "marque";
type View = "grid" | "list";

function articleLabel(count: number) {
  return `${count} ${count > 1 ? "articles" : "article"}`;
}

function fold(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

function FilterGroup({
  label,
  value,
  allLabel,
  allValue,
  options,
  onChange,
}: {
  label: string;
  value: string;
  allLabel: string;
  allValue: string;
  options: Option[];
  onChange: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-[11px] font-semibold tracking-wide text-muted uppercase">{label}</legend>
      <ul className="mt-2 max-h-64 space-y-0.5 overflow-y-auto">
        {[{ id: allValue, name: allLabel }, ...options].map((option) => {
          const selected = value === option.id;
          return (
            <li key={option.id}>
              <button
                type="button"
                aria-pressed={selected}
                className={`w-full rounded-md px-2 py-1.5 text-left text-sm ${
                  selected ? "bg-[#006a9a] font-medium text-white" : "text-ink hover:bg-well"
                }`}
                onClick={() => onChange(option.id)}
              >
                {option.name}
              </button>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}

export function CatalogueExplorer({
  products,
  categories,
  brands,
  initialQuery = "",
}: {
  products: CatalogueProduct[];
  categories: Option[];
  brands: Option[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [categoryId, setCategoryId] = useState("tous");
  const [brandId, setBrandId] = useState("toutes");
  const [sort, setSort] = useState<Sort>("nom");
  const [view, setView] = useState<View>("grid");
  const [drawer, setDrawer] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!drawer) return;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setDrawer(false);
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const visible = useMemo(() => {
    const needle = fold(query.trim());
    const filtered = products.filter((product) => {
      if (categoryId !== "tous" && product.categoryId !== categoryId) return false;
      if (brandId !== "toutes" && product.brandId !== brandId) return false;
      if (!needle) return true;
      const haystack = fold([product.name, product.brand, product.categoryName, product.references ?? ""].join(" "));
      return haystack.includes(needle);
    });
    return filtered.sort((a, b) => {
      if (sort === "marque") return a.brand.localeCompare(b.brand, "fr") || a.name.localeCompare(b.name, "fr");
      if (sort === "nom-desc") return b.name.localeCompare(a.name, "fr");
      return a.name.localeCompare(b.name, "fr");
    });
  }, [products, query, categoryId, brandId, sort]);

  const filtered = query.trim() !== "" || categoryId !== "tous" || brandId !== "toutes";

  function clear() {
    setQuery("");
    setCategoryId("tous");
    setBrandId("toutes");
  }

  const filters = (
    <div className="space-y-5">
      <FilterGroup
        label="Marque"
        value={brandId}
        allLabel="Toutes"
        allValue="toutes"
        options={brands}
        onChange={setBrandId}
      />
      <div className="h-px bg-line" />
      <FilterGroup
        label="Famille"
        value={categoryId}
        allLabel="Toutes"
        allValue="tous"
        options={categories}
        onChange={setCategoryId}
      />
    </div>
  );

  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row">
        <aside className="surface hidden w-64 shrink-0 p-4 lg:block" aria-label="Filtres du catalogue">
          {filters}
          {filtered ? (
            <button type="button" className="mt-4 text-sm font-medium text-blue hover:underline" onClick={clear}>
              Effacer les filtres
            </button>
          ) : null}
        </aside>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <label className="min-w-0 basis-full sm:basis-auto sm:flex-1">
              <span className="sr-only">Recherche</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Article, marque ou référence"
                className="field"
              />
            </label>
            <button type="button" className="btn btn-line lg:hidden" onClick={() => setDrawer(true)}>
              <SlidersHorizontal aria-hidden="true" size={15} />
              Filtres
            </button>
            <label className="sr-only" htmlFor="tri-catalogue">
              Trier
            </label>
            <select id="tri-catalogue" value={sort} onChange={(event) => setSort(event.target.value as Sort)} className="field w-auto">
              <option value="nom">Nom A–Z</option>
              <option value="nom-desc">Nom Z–A</option>
              <option value="marque">Marque</option>
            </select>
            <div className="flex rounded-md border border-line p-0.5">
              <button type="button" className={`rounded px-2 py-1 ${view === "grid" ? "bg-[#006a9a] text-white" : ""}`} aria-pressed={view === "grid"} onClick={() => setView("grid")}>
                <LayoutGrid aria-hidden="true" size={15} />
                <span className="sr-only">Grille</span>
              </button>
              <button type="button" className={`rounded px-2 py-1 ${view === "list" ? "bg-[#006a9a] text-white" : ""}`} aria-pressed={view === "list"} onClick={() => setView("list")}>
                <List aria-hidden="true" size={15} />
                <span className="sr-only">Liste</span>
              </button>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-sm text-muted" aria-live="polite">
              {articleLabel(visible.length)}
            </p>
            {filtered ? (
              <button type="button" className="text-sm font-medium text-blue hover:underline lg:hidden" onClick={clear}>
                Effacer les filtres
              </button>
            ) : null}
          </div>
          {visible.length === 0 ? (
            <p className="mt-4 rounded-lg border border-line bg-well px-4 py-8 text-sm text-muted">
              Aucun article ne correspond à cette recherche.
            </p>
          ) : (
            <ul className={view === "grid" ? "cols-wide mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4" : "mt-4 grid gap-3"}>
              {visible.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} showCategory layout={view} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {drawer ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" className="absolute inset-0 bg-[#1a2740]/40" aria-label="Fermer les filtres" onClick={() => setDrawer(false)} />
          <div role="dialog" aria-modal="true" aria-label="Filtres" className="absolute inset-y-0 left-0 flex w-[min(100%,20rem)] flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <h2 className="text-sm font-semibold">Filtres</h2>
              <button type="button" ref={closeRef} className="btn btn-line" onClick={() => setDrawer(false)}>
                <X aria-hidden="true" size={15} />
                Fermer
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4">{filters}</div>
            <div className="border-t border-line p-4">
              <button
                type="button"
                className="btn btn-primary w-full"
                onClick={() => setDrawer(false)}
              >
                Voir {articleLabel(visible.length)}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
