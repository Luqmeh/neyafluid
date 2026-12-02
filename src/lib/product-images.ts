export type CatalogueImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  series: boolean;
  credit: string | null;
};

const unmak: CatalogueImage = {
  src: "/images/products/chaudiere-electrique-unmak-serie.jpg",
  width: 1920,
  height: 890,
  alt: "Visuel de série d'une chaudière Ünmak",
  series: true,
  credit: null,
};

const drafex: CatalogueImage = {
  src: "/images/products/pompe-relevage-drafex-serie.jpg",
  width: 1000,
  height: 1000,
  alt: "Visuel de série d'une pompe de relevage Drafex",
  series: true,
  credit: null,
};

const kodsanSimple: CatalogueImage = {
  src: "/images/products/kodsan-preparateur-simple-serie.jpg",
  width: 1400,
  height: 1400,
  alt: "Visuel de série d'un préparateur Kodsan à simple serpentin",
  series: true,
  credit: "Kodsan",
};

const kodsanDouble: CatalogueImage = {
  src: "/images/products/kodsan-preparateur-double-serie.jpg",
  width: 1400,
  height: 1400,
  alt: "Visuel de série d'un préparateur Kodsan à double serpentin",
  series: true,
  credit: "Kodsan",
};

const kodsanStock: CatalogueImage = {
  src: "/images/products/kodsan-stockage-serie.jpg",
  width: 1400,
  height: 1400,
  alt: "Visuel de série d'un ballon de stockage Kodsan",
  series: true,
  credit: "Kodsan",
};

const kodsanBuffer: CatalogueImage = {
  src: "/images/products/kodsan-tampon-serie.jpg",
  width: 1400,
  height: 1400,
  alt: "Visuel de série d'un ballon tampon Kodsan",
  series: true,
  credit: "Kodsan",
};

const imeraAv: CatalogueImage = {
  src: "/images/products/imera-pressomat-av-serie.jpg",
  width: 338,
  height: 612,
  alt: "Visuel de série d'un réservoir vertical Imera",
  series: true,
  credit: "Imera",
};

const imeraHeating: CatalogueImage = {
  src: "/images/products/imera-vase-chauffage-serie.jpg",
  width: 363,
  height: 690,
  alt: "Visuel de série d'un vase d'expansion chauffage Imera",
  series: true,
  credit: "Imera",
};

const imeraMembrane: CatalogueImage = {
  src: "/images/products/imera-membrane-av-serie.png",
  width: 416,
  height: 1000,
  alt: "Visuel de série d'une membrane de rechange Imera",
  series: true,
  credit: "Imera",
};

const imeraGauge: CatalogueImage = {
  src: "/images/products/imera-manometre-serie.png",
  width: 924,
  height: 1284,
  alt: "Visuel de série d'un manomètre Imera",
  series: true,
  credit: "Imera",
};

const grincor: CatalogueImage = {
  src: "/images/products/baico-grincor-serie.jpg",
  width: 500,
  height: 500,
  alt: "Visuel de série d'une pompe broyeur Baico Grincor",
  series: true,
  credit: "Baico",
};

const baicoCpd2560180: CatalogueImage = {
  src: "/images/products/baico-cpd-25-60-180.jpg",
  width: 800,
  height: 800,
  alt: "Circulateur Baico CPD 25-60-180",
  series: false,
  credit: "Baico",
};

const nironTubes: CatalogueImage = {
  src: "/images/products/niron-tubes-serie.jpg",
  width: 767,
  height: 600,
  alt: "Visuel de série de tubes Niron",
  series: true,
  credit: "Niron, NUPI Industrie Italiane",
};

const fercoSpider: CatalogueImage = {
  src: "/images/products/ferco-spider-serie.webp",
  width: 800,
  height: 800,
  alt: "Visuel de série d'une plaque à plots Ferco Spider",
  series: true,
  credit: "Ferco",
};

const byProductId: Record<string, CatalogueImage> = {
  "unmak-uek": unmak,
  "baico-drafex-148": drafex,
  "baico-drafex-2611": drafex,
  "baico-drafex-3214": drafex,
  "baico-drafex-4015": drafex,
  "baico-drafex-4819": drafex,
  "baico-drafex-6620": drafex,
  "baico-drafex-7828": drafex,
  "kodsan-preparateur-simple": kodsanSimple,
  "kodsan-preparateur-double": kodsanDouble,
  "kodsan-stockage": kodsanStock,
  "kodsan-tampon": kodsanBuffer,
  "imera-pressomat": imeraAv,
  "imera-vase-chauffage": imeraHeating,
  "imera-membrane": imeraMembrane,
  "imera-manometre": imeraGauge,
  "baico-grincor-18-18": grincor,
  "baico-cpd-25-60-180": baicoCpd2560180,
  "niron-tube-pn20": nironTubes,
  "ferco-spider": fercoSpider,
};

export function imageForProduct(productId: string): CatalogueImage | null {
  return byProductId[productId] ?? null;
}
