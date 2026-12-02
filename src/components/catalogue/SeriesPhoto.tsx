import Image from "next/image";

const seriesImages = {
  unmak: {
    src: "/images/products/chaudiere-electrique-unmak-serie.jpg",
    width: 1920,
    height: 890,
    alt: "Visuel de série d'une chaudière Ünmak",
  },
  drafex: {
    src: "/images/products/pompe-relevage-drafex-serie.jpg",
    width: 1000,
    height: 1000,
    alt: "Visuel de série d'une pompe de relevage Drafex",
  },
} as const;

export const seriesDisclaimer = "Visuel de série, sans modèle lisible sur la photo.";

export function SeriesPhoto({ kind, width }: { kind: keyof typeof seriesImages; width: number }) {
  const image = seriesImages[kind];
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={width}
      height={Math.round((width * image.height) / image.width)}
      sizes={`${width}px`}
      loading="eager"
      className="h-auto max-h-full w-auto max-w-full object-contain"
    />
  );
}
