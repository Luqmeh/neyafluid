import Image, { type StaticImageData } from "next/image";
import neyaLogo from "../../../assets/branding/neyafluid-logo.png";
import fercoLogo from "../../../assets/source/BANK OF PICTURE/LOGOS/LOGO FERCO.webp";
import unmakLogo from "../../../assets/source/BANK OF PICTURE/LOGOS/UNMAK LOGO.png";
import kodsanLogo from "../../../assets/source/BANK OF PICTURE/LOGOS/KODSAN LOGO.png";
import imeraLogo from "../../../assets/source/BANK OF PICTURE/LOGOS/IMERA LOGO.png";
import baicoLogo from "../../../assets/source/BANK OF PICTURE/LOGOS/BAICO LOGO.png";
import nironLogo from "../../../assets/source/BANK OF PICTURE/LOGOS/NIRON LOGO.png";
import type { BrandCard } from "@/lib/catalogue";

const logos: Record<NonNullable<BrandCard["logo"]>, StaticImageData> = {
  unmak: unmakLogo,
  ferco: fercoLogo,
  neyafluid: neyaLogo,
  kodsan: kodsanLogo,
  imera: imeraLogo,
  baico: baicoLogo,
  niron: nironLogo,
};

export function BrandMark({
  brand,
  height = 32,
}: {
  brand: Pick<BrandCard, "logo" | "name">;
  height?: number;
}) {
  if (!brand.logo) return null;
  const logo = logos[brand.logo];
  const width = Math.round((logo.width / logo.height) * height);

  return (
    <Image
      src={logo}
      alt=""
      width={width}
      height={height}
      className="h-auto max-w-[8.5rem] object-contain"
      style={{ height }}
    />
  );
}
