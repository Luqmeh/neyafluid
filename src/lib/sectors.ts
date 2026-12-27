import { getCategories, type CategoryCard } from "./catalogue";

const sectorDefinitions = [
  {
    id: "chauffage-eau-chaude",
    name: "Chauffage et eau chaude",
    text: "Chaudières électriques, ballons, vases d'expansion et matériel de chauffage.",
    categoryIds: [
      "chaudieres-electriques",
      "chaudieres",
      "ballons-preparateurs-ecs",
      "vases-expansion-pressomats",
      "chauffage",
      "climatisation",
      "pompes-a-chaleur",
    ],
  },
  {
    id: "pompage",
    name: "Pompage",
    text: "Circulateurs et pompes de relevage.",
    categoryIds: ["pompes-circulateurs", "pompes-relevage"],
  },
  {
    id: "reseaux",
    name: "Réseaux",
    text: "Tubes pour les réseaux d'eau.",
    categoryIds: ["tubes-cuivre"],
  },
  {
    id: "salle-de-bain",
    name: "Salle de bain",
    text: "Meubles de salle de bain. Cette famille reste distincte du chauffage et de la plomberie.",
    categoryIds: ["meubles-salle-de-bain"],
  },
] as const;

export type Sector = {
  id: string;
  name: string;
  text: string;
  categories: CategoryCard[];
  count: number;
};

export function getSectors(): Sector[] {
  const categories = getCategories();
  return sectorDefinitions.flatMap((sector) => {
    const items = sector.categoryIds.flatMap((id) => {
      const category = categories.find((item) => item.id === id);
      return category ? [category] : [];
    });
    if (items.length === 0 && sector.categoryIds.every((id) => !categories.some((category) => category.id === id))) {
      return [
        {
          id: sector.id,
          name: sector.name,
          text: sector.text,
          categories: [],
          count: 0,
        },
      ];
    }
    return [
      {
        id: sector.id,
        name: sector.name,
        text: sector.text,
        categories: items,
        count: items.reduce((total, item) => total + item.count, 0),
      },
    ];
  });
}

export function sectorForCategory(categoryId: string): Sector | null {
  return getSectors().find((sector) => sector.categories.some((category) => category.id === categoryId)) ?? null;
}
