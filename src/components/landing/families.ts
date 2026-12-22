export type FamilyId = "all" | "chaudieres" | "ballons" | "vases" | "pompes" | "relevage" | "ppr";

export type Family = {
  id: FamilyId;
  label: string;
  summary: string;
  markers: string[];
  href: string;
};

export const ALL_FAMILY: Family = {
  id: "all",
  label: "Installation complète",
  summary: "Sélectionnez un équipement ou une famille pour isoler son circuit. Les autres repères s'estompent.",
  markers: ["Chaudière", "Tampon", "Vase", "Ballon ECS", "Circulateur", "Réseau PPR", "Relevage"],
  href: "/nos-produits",
};

export const FAMILIES: Family[] = [
  {
    id: "chaudieres",
    label: "Chaudières électriques",
    summary: "La production de chaleur qui alimente le circuit de chauffage.",
    markers: ["Chaudière"],
    href: "/nos-produits/chaudieres-electriques",
  },
  {
    id: "ballons",
    label: "Ballons et préparateurs ECS",
    summary: "Le stockage tampon et la préparation de l'eau chaude sanitaire.",
    markers: ["Tampon", "Ballon ECS"],
    href: "/nos-produits/ballons-preparateurs-ecs",
  },
  {
    id: "vases",
    label: "Vases d'expansion et pressomats",
    summary: "Le maintien en pression du circuit fermé.",
    markers: ["Vase"],
    href: "/nos-produits/vases-expansion-pressomats",
  },
  {
    id: "pompes",
    label: "Pompes et circulateurs",
    summary: "La circulation de l'eau dans la boucle de chauffage.",
    markers: ["Circulateur"],
    href: "/nos-produits/pompes-circulateurs",
  },
  {
    id: "relevage",
    label: "Pompes de relevage",
    summary: "Le relevage et l'évacuation des eaux.",
    markers: ["Relevage"],
    href: "/nos-produits/pompes-relevage",
  },
  {
    id: "ppr",
    label: "Tubes et raccords PPR",
    summary: "Les réseaux de distribution d'eau chaude et d'eau froide.",
    markers: ["Réseau PPR"],
    href: "/nos-produits/tubes-raccords-ppr",
  },
];

export function getFamily(id: FamilyId): Family {
  return FAMILIES.find((family) => family.id === id) ?? ALL_FAMILY;
}
