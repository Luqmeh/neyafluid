import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandMark } from "@/components/brands/BrandMark";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { Reveal } from "@/components/motion/reveal";
import { articleLabel, getBrand, getBrands, getProductsForBrand } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/site";

type BrandPageProps = {
  params: Promise<{ brand: string }>;
};

export function generateStaticParams() {
  return getBrands().map((brand) => ({ brand: brand.id }));
}

export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const { brand: brandId } = await params;
  const brand = getBrand(brandId);
  if (!brand) return { title: "Marque" };
  return pageMetadata(
    brand.name,
    `${brand.name} : ${articleLabel(brand.count)} au catalogue NeyaFluid. Devis sur demande.`,
    `/nos-marques/${brand.id}`,
  );
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { brand: brandId } = await params;
  const brand = getBrand(brandId);
  if (!brand) notFound();
  const products = getProductsForBrand(brand.id);

  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="page-shell">
        <Link href="/nos-marques" className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:underline">
          <ArrowLeft aria-hidden="true" size={16} />
          Toutes les marques
        </Link>
        <Reveal className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <BrandMark brand={brand} height={40} />
            <h1 className="mt-3 font-display text-5xl font-semibold leading-[0.92] tracking-tight text-navy sm:text-7xl">{brand.name}</h1>
            {brand.detail ? <p className="mt-3 text-base text-muted">{brand.detail}</p> : null}
          </div>
          <p className="text-sm text-ink">{articleLabel(products.length)}</p>
        </div>
        </Reveal>
        <Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} showCategory />
            </li>
          ))}
        </ul>
        </Reveal>
      </div>
    </section>
  );
}
