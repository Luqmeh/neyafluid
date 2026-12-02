import Image from "next/image";
import drafexImage from "../../../assets/source/BANK OF PICTURE/POMPES/POMPE RELEVAGE BAICO- DRAFEX.jpg";
import unmakImage from "../../../assets/source/BANK OF PICTURE/CHAUFFAGE/CHAUDIERE ELECTRIQUE UNMAK.jpg";

const seriesImages = {
  unmak: {
    src: unmakImage,
    alt: "Visuel de série d'une chaudière Ünmak",
  },
  drafex: {
    src: drafexImage,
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
      height={Math.round((width * image.src.height) / image.src.width)}
      sizes={`${width}px`}
      loading="eager"
      className="h-auto max-h-full w-auto max-w-full object-contain"
    />
  );
}
