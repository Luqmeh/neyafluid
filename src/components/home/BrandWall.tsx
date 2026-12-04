import Link from "next/link";
import { BrandMark } from "@/components/brands/BrandMark";
import { articleLabel, type BrandCard } from "@/lib/catalogue";

export function BrandWall({ brands }: { brands: BrandCard[] }) {
  const marked = brands.filter((brand) => brand.logo);
  const named = brands.filter((brand) => !brand.logo);

  return (
    <div>
      {marked.length > 0 ? (
        <ul className="grid gap-10 sm:grid-cols-3">
          {marked.map((brand) => (
            <li key={brand.id}>
              <Link href={`/nos-marques/${brand.id}`} className="block">
                <span className="flex h-24 items-center">
                  <BrandMark brand={brand} height={40} />
                </span>
                <span className="mt-3 block font-display text-3xl font-medium">{brand.name}</span>
                <span className="mt-1 block text-sm text-muted">{articleLabel(brand.count)}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {named.map((brand) => (
          <li key={brand.id} className="border-t border-line">
            <Link href={`/nos-marques/${brand.id}`} className="flex items-end justify-between gap-4 py-5">
              <span>
                <span className="block font-display text-3xl font-medium">{brand.name}</span>
                {brand.detail ? <span className="mt-1 block text-sm text-muted">{brand.detail}</span> : null}
              </span>
              <span className="shrink-0 text-sm text-muted">{articleLabel(brand.count)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
