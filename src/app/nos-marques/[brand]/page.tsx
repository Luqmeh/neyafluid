import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandMark } from "@/components/brands/BrandMark";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { PageIntro } from "@/components/layout/PageIntro";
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
    <>
      <PageIntro
        kicker="Marque"
        title={brand.name}
        lead={`${articleLabel(products.length)} au catalogue. Le chiffrage se demande pour chaque référence.`}
        crumbs={[
          { href: "/", label: "Accueil" },
          { href: "/nos-marques", label: "Nos marques" },
          { label: brand.name },
        ]}
      />
      <section className="page-gutter page-section">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <BrandMark brand={brand} height={32} />
            {brand.detail ? <p className="mt-2 text-sm text-muted">{brand.detail}</p> : null}
          </div>
          <Link href="/nos-marques" className="text-sm text-blue hover:underline">
            Toutes les marques
          </Link>
        </div>
        <ul className="cols-wide grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} showCategory />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
