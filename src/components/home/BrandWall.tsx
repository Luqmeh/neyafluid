import Link from "next/link";
import { BrandMark } from "@/components/brands/BrandMark";
import type { BrandCard } from "@/lib/catalogue";
import { articleLabel } from "@/lib/catalogue";

export function BrandWall({ brands }: { brands: BrandCard[] }) {
  const marked = brands.filter((brand) => brand.logo);
  const named = brands.filter((brand) => !brand.logo);

  return (
    <div>
      {marked.length > 0 ? (
        <ul className="grid gap-px bg-line sm:grid-cols-3">
          {marked.map((brand) => (
            <li key={brand.id} className="bg-white">
              <Link href={`/nos-marques/${brand.id}`} className="flex h-40 flex-col items-start justify-between px-6 py-6">
                <BrandMark brand={brand} height={40} />
                <span>
                  <span className="block font-display text-xl font-semibold text-navy">{brand.name}</span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-muted">{articleLabel(brand.count)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {named.map((brand) => (
          <li key={brand.id} className="border-t border-navy/20">
            <Link href={`/nos-marques/${brand.id}`} className="group flex items-end justify-between gap-4 py-5">
              <span>
                <span className="block font-display text-3xl font-semibold text-navy">
                  {brand.name}
                </span>
                {brand.detail ? <span className="mt-1 block text-sm text-muted">{brand.detail}</span> : null}
              </span>
              <span className="shrink-0 text-xs uppercase tracking-[0.14em] text-muted">{articleLabel(brand.count)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
