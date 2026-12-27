import Image, { type StaticImageData } from "next/image";
import fercoLogo from "../../../assets/source/BANK OF PICTURE/LOGOS/LOGO FERCO.webp";
import unmakLogo from "../../../assets/source/BANK OF PICTURE/LOGOS/UNMAK LOGO.png";
import type { BrandCard } from "@/lib/catalogue";

type LogoId = NonNullable<BrandCard["logo"]>;

const archiveLogos: Partial<Record<LogoId, StaticImageData>> = {
  unmak: unmakLogo,
  ferco: fercoLogo,
};

const publicLogos: Partial<Record<LogoId, { src: string; width: number; height: number }>> = {
  kodsan: { src: "/images/brands/kodsan.png", width: 3256, height: 590 },
  imera: { src: "/images/brands/imera.png", width: 1881, height: 390 },
  baico: { src: "/images/brands/baico.png", width: 629, height: 335 },
  drenex: { src: "/images/brands/drenex.png", width: 1598, height: 363 },
  stcmost: { src: "/images/brands/stcmost.png", width: 193, height: 66 },
  reco: { src: "/images/brands/reco.png", width: 228, height: 92 },
  "astral-chemical": { src: "/images/brands/astral-chemical.png", width: 158, height: 75 },
  niron: { src: "/images/brands/niron.png", width: 945, height: 268 },
};

const NEYA_LOGO_SRC = "/images/branding/neyafluid-logo.svg";
const NEYA_LOGO_RATIO = 494 / 136;

export function BrandMark({
  brand,
  height = 32,
}: {
  brand: Pick<BrandCard, "logo" | "name">;
  height?: number;
}) {
  if (!brand.logo) return null;

  if (brand.logo === "neyafluid") {
    const width = Math.round(NEYA_LOGO_RATIO * height);
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={NEYA_LOGO_SRC}
        alt=""
        width={width}
        height={height}
        className="h-auto max-w-full object-contain"
        style={{ height }}
      />
    );
  }

  const archive = archiveLogos[brand.logo];
  if (archive) {
    const width = Math.round((archive.width / archive.height) * height);
    return (
      <Image
        src={archive}
        alt=""
        width={width}
        height={height}
        className="h-auto max-w-full object-contain"
        style={{ height }}
      />
    );
  }

  const logo = publicLogos[brand.logo];
  if (!logo) return null;
  const width = Math.round((logo.width / logo.height) * height);

  return (
    <Image
      src={logo.src}
      alt=""
      width={width}
      height={height}
      className="h-auto max-w-full object-contain"
      style={{ height }}
    />
  );
}
