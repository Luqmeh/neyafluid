import Image from "next/image";
import fercoLogo from "../../../assets/source/BANK OF PICTURE/LOGOS/LOGO FERCO.webp";
import unmakLogo from "../../../assets/source/BANK OF PICTURE/LOGOS/UNMAK LOGO.png";
import type { ManufacturerCard } from "@/lib/catalogue";

const logos = {
  unmak: unmakLogo,
  ferco: fercoLogo,
} as const;

export function Brands({ brands }: { brands: ManufacturerCard[] }) {
  return (
    <section id="marques" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="page-shell">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">Nos marques</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">Les fabricants de l&apos;offre</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Ces marques figurent dans les documents NeyaFluid. Le logo de l&apos;entreprise reste celui de NeyaFluid.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {brands.map((brand) => {
            const logo = brand.logo ? logos[brand.logo] : null;
            return (
              <li key={brand.id} className="flex min-h-40 flex-col justify-between rounded-2xl border border-line bg-paper p-5">
                <div className="flex h-20 items-center justify-center">
                  {logo ? (
                    <Image
                      src={logo}
                      alt={`Logo ${brand.name}`}
                      width={168}
                      height={Math.round((168 * logo.height) / logo.width)}
                      sizes="168px"
                      className="h-auto max-h-16 w-auto max-w-full object-contain"
                    />
                  ) : (
                    <span aria-hidden="true" className="font-display text-3xl font-semibold text-navy/25">
                      {brand.name.slice(0, 1)}
                    </span>
                  )}
                </div>
                <div className="mt-4">
                  <p className="text-sm font-semibold text-navy">{brand.name}</p>
                  {brand.detail ? <p className="mt-1 text-xs text-muted">{brand.detail}</p> : null}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
