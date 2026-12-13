import Image, { type StaticImageData } from "next/image";
import neyaLogoOnDark from "../../../assets/branding/neyafluid-logo-on-dark.png";
import fercoLogo from "../../../assets/source/BANK OF PICTURE/LOGOS/LOGO FERCO.webp";
import unmakLogo from "../../../assets/source/BANK OF PICTURE/LOGOS/UNMAK LOGO.png";
import type { BrandCard } from "@/lib/catalogue";

const logos: Record<NonNullable<BrandCard["logo"]>, StaticImageData> = {
  unmak: unmakLogo,
  ferco: fercoLogo,
  neyafluid: neyaLogoOnDark,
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
