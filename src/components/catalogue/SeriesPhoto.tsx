import Image from "next/image";
import type { CatalogueImage } from "@/lib/product-images";

export const seriesDisclaimer = "Visuel de série, sans modèle lisible sur la photo.";

export function SeriesPhoto({
  image,
  width,
  className = "h-auto max-h-full w-auto max-w-full object-contain",
}: {
  image: CatalogueImage;
  width: number;
  className?: string;
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={width}
      height={Math.round((width * image.height) / image.width)}
      sizes={`${width}px`}
      loading="eager"
      className={`${className}${image.src.includes("/cutouts/") ? " product-cutout" : ""}`}
    />
  );
}
