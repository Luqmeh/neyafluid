export type EquipId = "chaudiere" | "ecs" | "tampon" | "vase" | "circulateur" | "relevage" | "ppr";

export type Circuit = "chaud" | "froid" | "sanitaire" | "relevage";

export type Equipment = {
  id: EquipId;
  categoryId: string;
  label: string;
  circuit: Circuit;
};

export type FamilyView = {
  categoryId: string;
  name: string;
  countLabel: string;
  href: string;
  quoteHref: string;
  brands: string[];
};

export type Pipe = {
  id: string;
  d: string;
  circuit: Circuit;
  serves: EquipId[];
};

export const equipment = [
  { id: "chaudiere", categoryId: "chaudieres-electriques", label: "Chaudière électrique", circuit: "chaud" },
  { id: "ecs", categoryId: "ballons-preparateurs-ecs", label: "Ballon ECS", circuit: "sanitaire" },
  { id: "tampon", categoryId: "ballons-preparateurs-ecs", label: "Ballon tampon", circuit: "chaud" },
  { id: "vase", categoryId: "vases-expansion-pressomats", label: "Vase d'expansion", circuit: "chaud" },
  { id: "circulateur", categoryId: "pompes-circulateurs", label: "Circulateur", circuit: "chaud" },
  { id: "relevage", categoryId: "pompes-relevage", label: "Pompe de relevage", circuit: "relevage" },
  { id: "ppr", categoryId: "tubes-raccords-ppr", label: "Réseau PPR", circuit: "froid" },
] as const satisfies readonly Equipment[];

export const familyOrder = [
  "chaudieres-electriques",
  "ballons-preparateurs-ecs",
  "vases-expansion-pressomats",
  "pompes-circulateurs",
  "pompes-relevage",
  "tubes-raccords-ppr",
] as const;

export const widePipes: Pipe[] = [
  { id: "w-supply", d: "M172 140H214V154H250", circuit: "chaud", serves: ["chaudiere", "tampon"] },
  { id: "w-loop", d: "M372 284V400H520V500H172", circuit: "chaud", serves: ["tampon", "circulateur"] },
  { id: "w-return", d: "M76 457V260H172", circuit: "chaud", serves: ["circulateur", "chaudiere"] },
  { id: "w-vessel", d: "M302 336V348", circuit: "chaud", serves: ["tampon", "vase"] },
  { id: "w-cold", d: "M690 90V360H507V318", circuit: "froid", serves: ["ppr", "ecs"] },
  { id: "w-dhw", d: "M573 150H640V128H690", circuit: "sanitaire", serves: ["ecs", "ppr"] },
  { id: "w-drop-a", d: "M735 196V268", circuit: "froid", serves: ["ppr"] },
  { id: "w-drop-b", d: "M773 196V288", circuit: "froid", serves: ["ppr"] },
  { id: "w-drop-c", d: "M811 196V258", circuit: "froid", serves: ["ppr"] },
  { id: "w-sump", d: "M735 268H640V530H700", circuit: "relevage", serves: ["relevage", "ppr"] },
];

export const stackPipes: Pipe[] = [
  { id: "s-supply", d: "M168 82H188V98H210", circuit: "chaud", serves: ["chaudiere", "tampon"] },
  { id: "s-vessel", d: "M262 280V292", circuit: "chaud", serves: ["tampon", "vase"] },
  { id: "s-loop", d: "M332 228V430H158V351", circuit: "chaud", serves: ["tampon", "circulateur"] },
  { id: "s-return", d: "M62 308V290H168V202", circuit: "chaud", serves: ["circulateur", "chaudiere"] },
  { id: "s-cold", d: "M68 718V748H150V800", circuit: "froid", serves: ["ppr", "ecs"] },
  { id: "s-dhw", d: "M134 550H142V838H150", circuit: "sanitaire", serves: ["ecs", "ppr"] },
  { id: "s-sump", d: "M195 906V1058", circuit: "relevage", serves: ["relevage", "ppr"] },
];

export const speeds = [
  { id: "eco", label: "Éco", duration: "9s" },
  { id: "nominal", label: "Nominal", duration: "4.6s" },
  { id: "pointe", label: "Pointe", duration: "2.3s" },
] as const;

export type SpeedId = (typeof speeds)[number]["id"];

export function durationFor(speed: SpeedId): string {
  return speeds.find((item) => item.id === speed)?.duration ?? "4.6s";
}
