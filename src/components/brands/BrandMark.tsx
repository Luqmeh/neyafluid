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
  ariston: { src: "/images/brands/ariston.png", width: 2564, height: 437 },
  bosch: { src: "/images/brands/bosch.png", width: 1300, height: 291 },
  sonne: { src: "/images/brands/sonne.png", width: 672, height: 306 },
  cordivari: { src: "/images/brands/cordivari.png", width: 1359, height: 171 },
  elbi: { src: "/images/brands/elbi.png", width: 876, height: 240 },
  reflex: { src: "/images/brands/reflex.png", width: 315, height: 183 },
  sime: { src: "/images/brands/sime.png", width: 277, height: 78 },
  harvia: { src: "/images/brands/harvia.png", width: 321, height: 164 },
  midea: { src: "/images/brands/midea.png", width: 366, height: 141 },
  carrier: { src: "/images/brands/carrier.png", width: 899, height: 359 },
  systemair: { src: "/images/brands/systemair.png", width: 1917, height: 384 },
  polytropic: { src: "/images/brands/polytropic.png", width: 2560, height: 423 },
  domusa: { src: "/images/brands/domusa.png", width: 3477, height: 1040 },
  hitachi: { src: "/images/brands/hitachi.png", width: 2550, height: 408 },
  aquastrong: { src: "/images/brands/aquastrong.png", width: 1580, height: 472 },
  dab: { src: "/images/brands/dab.png", width: 393, height: 128 },
  wilo: { src: "/images/brands/wilo.png", width: 2551, height: 1101 },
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
