export type CatalogueImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  series: boolean;
  credit: string | null;
};

const unmak: CatalogueImage = {
  src: "/images/products/cutouts/chaudiere-electrique-unmak-serie.png",
  width: 918,
  height: 918,
  alt: "Visuel de série d'une chaudière Ünmak",
  series: true,
  credit: null,
};

const drafex: CatalogueImage = {
  src: "/images/products/cutouts/pompe-relevage-drafex-serie.png",
  width: 1023,
  height: 1023,
  alt: "Visuel de série d'une pompe de relevage Drafex",
  series: true,
  credit: null,
};

const kodsanSimple: CatalogueImage = {
  src: "/images/products/cutouts/kodsan-preparateur-simple-serie.png",
  width: 1374,
  height: 1374,
  alt: "Visuel de série d'un préparateur Kodsan à simple serpentin",
  series: true,
  credit: "Kodsan",
};

const kodsanDouble: CatalogueImage = {
  src: "/images/products/cutouts/kodsan-preparateur-double-serie.png",
  width: 1373,
  height: 1373,
  alt: "Visuel de série d'un préparateur Kodsan à double serpentin",
  series: true,
  credit: "Kodsan",
};

const kodsanStock: CatalogueImage = {
  src: "/images/products/cutouts/kodsan-stockage-serie.png",
  width: 1347,
  height: 1347,
  alt: "Visuel de série d'un ballon de stockage Kodsan",
  series: true,
  credit: "Kodsan",
};

const kodsanBuffer: CatalogueImage = {
  src: "/images/products/cutouts/kodsan-tampon-serie.png",
  width: 1365,
  height: 1365,
  alt: "Visuel de série d'un ballon tampon Kodsan",
  series: true,
  credit: "Kodsan",
};

const imeraAv: CatalogueImage = {
  src: "/images/products/cutouts/imera-pressomat-av-serie.png",
  width: 660,
  height: 660,
  alt: "Visuel de série d'un réservoir vertical Imera",
  series: true,
  credit: "Imera",
};

const imeraHeating: CatalogueImage = {
  src: "/images/products/cutouts/imera-vase-chauffage-serie.png",
  width: 744,
  height: 744,
  alt: "Visuel de série d'un vase d'expansion chauffage Imera",
  series: true,
  credit: "Imera",
};

const imeraMembrane: CatalogueImage = {
  src: "/images/products/cutouts/imera-membrane-av-serie.png",
  width: 1007,
  height: 1007,
  alt: "Visuel de série d'une membrane de rechange Imera",
  series: true,
  credit: "Imera",
};

const imeraGauge: CatalogueImage = {
  src: "/images/products/cutouts/imera-manometre-serie.png",
  width: 1374,
  height: 1374,
  alt: "Visuel de série d'un manomètre Imera",
  series: true,
  credit: "Imera",
};

const grincor: CatalogueImage = {
  src: "/images/products/cutouts/baico-grincor-serie.png",
  width: 359,
  height: 359,
  alt: "Visuel de série d'une pompe broyeur Baico Grincor",
  series: true,
  credit: "Baico",
};

const baicoCpd2560180: CatalogueImage = {
  src: "/images/products/cutouts/baico-cpd-25-60-180.png",
  width: 787,
  height: 787,
  alt: "Circulateur Baico CPD 25-60-180",
  series: false,
  credit: "Baico",
};

const nironTubes: CatalogueImage = {
  src: "/images/products/cutouts/niron-tubes-serie.png",
  width: 756,
  height: 756,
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
