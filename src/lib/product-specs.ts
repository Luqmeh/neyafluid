type SpecRow = {
  label: string;
  value: string;
};

export type SpecSection = {
  title: string;
  rows: SpecRow[];
  notes: string[];
};

export type VariantTable = {
  columns: string[];
  rows: string[][];
};

const PRICE_KEY = /^(prix|price|tarif|montant|cost|currency|devise)$/i;

const SPEC_LABELS: Record<string, string> = {
  applications: "Applications",
  base: "Base",
  bodyAndImpeller: "Corps et roue",
  boilingPointC: "Point d'ébullition",
  cable: "Câble",
  cableM: "Longueur de câble",
  colour: "Couleur",
  control: "Commande",
  currentA: "Intensité",
  densityAt20C: "Densité à 20 °C",
  densityKgPerM3: "Masse volumique",
  dimensionUnit: "Unité des cotes",
  dimensionsMm: "Dimensions",
  dimensionsNote: "Note sur les dimensions",
  enclosure: "Indice de protection",
  exchanger: "Échangeur",
  execution: "Exécution",
  fireReaction: "Réaction au feu",
  fluidTemperatureC: "Température du fluide",
  frequencyHz: "Fréquence",
  frostProtection: "Protection antigel",
  heatingConnection: "Raccord chauffage",
  heightMm: "Hauteur",
  hotWaterConnection: "Raccord eau chaude",
  innerCoating: "Revêtement intérieur",
  joint: "Assemblage",
  lambdaWPerMK: "Conductivité thermique",
  layingPitch: "Pas de pose",
  lengthMm: "Longueur",
  manufacture: "Fabrication",
  manufacturerCertifications: "Certifications fabricant",
  marking: "Marquage",
  material: "Matière",
  materials: "Matériaux",
  maxFlowM3PerH: "Débit maximal",
  maxHeadM: "Hauteur manométrique maximale",
  maxHotWaterC: "Eau chaude maximale",
  maxImmersionM: "Immersion maximale",
  maxPressureBar: "Pression maximale",
  maxSanitaryPressureBar: "Pression sanitaire maximale",
  maxSanitaryTemperatureC: "Température sanitaire maximale",
  maxServicePressure: "Pression de service maximale",
  maxTemperatureC: "Température maximale",
  membrane: "Membrane",
  model: "Modèle",
  motor: "Moteur",
  nominalDiameter: "Diamètre nominal",
  nominalDiameterMm: "Diamètre nominal",
  note: "Note",
  origin: "Origine",
  outlet: "Refoulement",
  packQuantity: "Quantité par emballage",
  packaging: "Conditionnement",
  performanceNote: "Note de performance",
  phAt20C: "pH à 20 °C",
  plugMaterial: "Matière du bouchon",
  pn: "PN",
  powerHp: "Puissance",
  powerInputP1Kw: "Puissance absorbée P1",
  powerP1W: "Puissance P1",
  powerP2Kw: "Puissance P2",
  powerW: "Puissance",
  prechargeBar: "Précharge",
  pressureNote: "Note de pression",
  protection: "Protection",
  quantityNote: "Note de quantité",
  quantityPerCircuit: "Quantité par circuit",
  reference: "Référence",
  s: "Série S",
  screed: "Chape",
  sdr: "SDR",
  seal: "Étanchéité",
  servicePressureBar: "Pression de service",
  serviceTemperatureC: "Température de service",
  solids: "Passage de solides",
  solidsPassageNote: "Passage de solides",
  sourceNote: "Note de source",
  speedRpm: "Vitesse",
  speeds: "Vitesses",
  standard: "Norme",
  standards: "Normes",
  supply: "Alimentation",
  supplyCableType: "Câble d'alimentation",
  temperatureRangeC: "Plage de température",
  thermalResistanceM2KPerW: "Résistance thermique",
  thermostatC: "Thermostat",
  thicknessBaseMm: "Épaisseur de base",
  thicknessTotalMm: "Épaisseur totale",
  thread: "Filetage",
  tubeMm: "Tube",
  usefulAreaM2: "Surface utile",
  visitFlange: "Bride de visite",
  voltageV: "Tension",
  weightKg: "Poids",
};

const SPEC_UNITS: Record<string, string> = {
  boilingPointC: "°C",
  cableM: "m",
  currentA: "A",
  densityKgPerM3: "kg/m³",
  frequencyHz: "Hz",
  heightMm: "mm",
  lambdaWPerMK: "W/m·K",
  lengthMm: "mm",
  maxFlowM3PerH: "m³/h",
  maxHeadM: "m",
  maxHotWaterC: "°C",
  maxImmersionM: "m",
  maxPressureBar: "bar",
  maxSanitaryPressureBar: "bar",
  maxSanitaryTemperatureC: "°C",
  maxTemperatureC: "°C",
  nominalDiameterMm: "mm",
  powerHp: "ch",
  powerInputP1Kw: "kW",
  powerP1W: "W",
  powerP2Kw: "kW",
  powerW: "W",
  prechargeBar: "bar",
  quantityPerCircuit: "",
  servicePressureBar: "bar",
  speedRpm: "tr/min",
  thermalResistanceM2KPerW: "m²·K/W",
  thicknessBaseMm: "mm",
  thicknessTotalMm: "mm",
  tubeMm: "mm",
  usefulAreaM2: "m²",
  voltageV: "V",
  weightKg: "kg",
};

const VARIANT_LABELS: Record<string, string> = {
  cabinet: "Caisson",
  cableM: "Câble",
  configurations: "Configurations",
  connection: "Raccord",
  currentA: "Intensité",
  diameterMm: "Diamètre",
  execution: "Exécution",
  finish: "Finition",
  heightMm: "Hauteur",
  inclinedHeightMm: "Hauteur inclinée",
  innerDiameterMm: "Diamètre intérieur",
  largeDiameterMm: "Grand diamètre",
  lengthM: "Longueur",
  mainDiameterMm: "Diamètre principal",
  maxFlowM3PerH: "Débit max.",
  maxHeadM: "HMT max.",
  mirrorCabinet: "Armoire miroir",
  model: "Modèle",
  outlet: "Refoulement",
  packQuantity: "Cond.",
  packaging: "Conditionnement",
  branchDiameterMm: "Diamètre de dérivation",
  phase: "Phase",
  powerHp: "Puissance",
  powerInputP1Kw: "P1",
  powerKcalPerH: "Puissance",
  powerKw: "Puissance",
  powerP2Kw: "P2",
  recommendedVolumeM3: "Volume conseillé",
  reference: "Référence",
  size: "Taille",
  smallDiameterMm: "Petit diamètre",
  solidsMm: "Solides",
  steamKgPerH: "Vapeur",
  supply: "Alimentation",
  volumeL: "Volume",
  volumeLPerM: "Volume",
  wallThicknessMm: "Épaisseur",
  weightKg: "Poids",
  weightKgPerM: "Poids",
  widthLabel: "Largeur",
};

const VARIANT_UNITS: Record<string, string> = {
  cableM: "m",
  currentA: "A",
  diameterMm: "mm",
  heightMm: "mm",
  inclinedHeightMm: "mm",
  innerDiameterMm: "mm",
  largeDiameterMm: "mm",
  lengthM: "m",
  mainDiameterMm: "mm",
  maxFlowM3PerH: "m³/h",
  maxHeadM: "m",
  powerHp: "ch",
  powerInputP1Kw: "kW",
  powerKcalPerH: "kcal/h",
  powerKw: "kW",
  powerP2Kw: "kW",
  smallDiameterMm: "mm",
  solidsMm: "mm",
  steamKgPerH: "kg/h",
  volumeL: "L",
  volumeLPerM: "L/m",
  wallThicknessMm: "mm",
  weightKg: "kg",
  weightKgPerM: "kg/m",
};

const VARIANT_COLUMN_ORDER = [
  "model",
  "reference",
  "finish",
  "execution",
  "size",
  "volumeL",
  "diameterMm",
  "mainDiameterMm",
  "branchDiameterMm",
  "largeDiameterMm",
  "smallDiameterMm",
  "powerKw",
  "powerHp",
  "powerP2Kw",
  "powerInputP1Kw",
  "powerKcalPerH",
  "supply",
  "phase",
  "currentA",
  "maxFlowM3PerH",
  "maxHeadM",
  "steamKgPerH",
  "recommendedVolumeM3",
  "heightMm",
  "inclinedHeightMm",
  "lengthM",
  "wallThicknessMm",
  "innerDiameterMm",
  "weightKg",
  "weightKgPerM",
  "volumeLPerM",
  "connection",
  "outlet",
  "cableM",
  "solidsMm",
  "packQuantity",
  "packaging",
  "widthLabel",
  "mirrorCabinet",
  "cabinet",
  "configurations",
];

const EQUIPMENT_LABELS: Record<string, string> = {
  electricBackup: "Appoint électrique",
  from800L: "À partir de 800 L",
  insulation: "Isolation",
  installationNotes: "Notes d'installation",
  jacket: "Enveloppe",
  sensorPockets: "Doigts de gant",
  thermometerMm: "Thermomètre",
  upTo500L: "Jusqu'à 500 L",
  visitFlangeMm: "Bride de visite",
};

function formatNumber(value: number): string {
  if (Number.isInteger(value)) return String(value);
  return String(value).replace(".", ",");
}

function isPriceKey(key: string): boolean {
  return PRICE_KEY.test(key);
}

function labelFor(key: string, labels: Record<string, string>): string {
  return labels[key] ?? key;
}

function withUnit(value: string, unit: string | undefined): string {
  if (!unit) return value;
  if (value.includes(unit)) return value;
  return `${value} ${unit}`;
}

function formatScalar(value: unknown, unit?: string): string | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return withUnit(formatNumber(value), unit);
  }
  if (typeof value === "string") {
    const text = value.trim();
    return text ? withUnit(text, unit && !/[a-zA-Z°%]/.test(text) ? unit : undefined) : null;
  }
  if (typeof value === "boolean") return value ? "Oui" : "Non";
  return null;
}

function formatList(value: unknown[], unit?: string): string | null {
  const parts = value.flatMap((item) => {
    const formatted = formatValue(item, unit);
    return formatted ? [formatted] : [];
  });
  return parts.length > 0 ? parts.join(" · ") : null;
}

function formatDimensions(value: Record<string, unknown>): string | null {
  const parts = Object.entries(value).flatMap(([key, item]) => {
    if (isPriceKey(key)) return [];
    const formatted = formatScalar(item, "mm");
    return formatted ? [`${key} ${formatted}`] : [];
  });
  return parts.length > 0 ? parts.join(" · ") : null;
}

function formatValue(value: unknown, unit?: string): string | null {
  if (value == null) return null;
  if (Array.isArray(value)) return formatList(value, unit);
  if (typeof value === "object") {
    return formatDimensions(value as Record<string, unknown>);
  }
  return formatScalar(value, unit);
}

function flattenEquipment(value: Record<string, unknown>, prefix = ""): { rows: SpecRow[]; notes: string[] } {
  const rows: SpecRow[] = [];
  const notes: string[] = [];

  for (const [key, item] of Object.entries(value)) {
    if (isPriceKey(key) || item == null) continue;
    const label = prefix ? `${prefix} — ${labelFor(key, EQUIPMENT_LABELS)}` : labelFor(key, EQUIPMENT_LABELS);

    if (key === "installationNotes" && Array.isArray(item)) {
      notes.push(...item.filter((entry): entry is string => typeof entry === "string" && entry.trim().length > 0));
      continue;
    }

    if (item && typeof item === "object" && !Array.isArray(item)) {
      const nested = flattenEquipment(item as Record<string, unknown>, labelFor(key, EQUIPMENT_LABELS));
      rows.push(...nested.rows);
      notes.push(...nested.notes);
      continue;
    }

    const formatted = formatValue(item, key.endsWith("Mm") ? "mm" : undefined);
    if (formatted) rows.push({ label, value: formatted });
  }

  return { rows, notes };
}

function dilutionRows(value: unknown): SpecRow[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as Record<string, unknown>;
    const concentration = formatScalar(row.concentrationPercent, "%");
    const concentrate = formatScalar(row.concentrateL, "L");
    const water = formatScalar(row.demineralisedWaterL, "L");
    const circuit = formatScalar(row.circuitL, "L");
    if (!concentration || !concentrate || !water || !circuit) return [];
    return [
      {
        label: `Dilution ${concentration}`,
        value: `${concentrate} de concentré + ${water} d'eau déminéralisée pour ${circuit} de circuit`,
      },
    ];
  });
}

export function formatHighlights(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

export function formatSpecs(value: unknown): SpecSection | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const specs = value as Record<string, unknown>;
  const rows: SpecRow[] = [];
  const notes: string[] = [];

  for (const [key, item] of Object.entries(specs)) {
    if (isPriceKey(key) || item == null) continue;

    if (key === "equipment" && item && typeof item === "object" && !Array.isArray(item)) {
      const nested = flattenEquipment(item as Record<string, unknown>);
      rows.push(...nested.rows);
      notes.push(...nested.notes);
      continue;
    }

    if (key === "dilutionExamples") {
      rows.push(...dilutionRows(item));
      continue;
    }

    if (key === "pressureByTemperature" && Array.isArray(item)) {
      for (const entry of item) {
        if (!entry || typeof entry !== "object") continue;
        const row = entry as Record<string, unknown>;
        const temperature = formatScalar(row.temperatureC, "°C");
        const years = formatScalar(row.serviceYears, "ans");
        const pressure = formatScalar(row.admissiblePressureBar, "bar");
        if (!temperature || !pressure) continue;
        rows.push({
          label: `Pression admissible à ${temperature}`,
          value: years ? `${pressure} pendant ${years}` : pressure,
        });
      }
      continue;
    }

    if ((key === "note" || key.endsWith("Note")) && typeof item === "string" && item.trim()) {
      notes.push(item.trim());
      continue;
    }

    const formatted = formatValue(item, SPEC_UNITS[key]);
    if (formatted) rows.push({ label: labelFor(key, SPEC_LABELS), value: formatted });
  }

  if (rows.length === 0 && notes.length === 0) return null;
  return { title: "Caractéristiques", rows, notes };
}

function variantColumns(variants: Record<string, unknown>[]): string[] {
  const present = new Set<string>();
  for (const variant of variants) {
    for (const key of Object.keys(variant)) {
      if (!isPriceKey(key) && key !== "valuesMarkedToConfirm" && variant[key] != null) present.add(key);
    }
  }
  const ordered = VARIANT_COLUMN_ORDER.filter((key) => present.has(key));
  const extra = [...present].filter((key) => !VARIANT_COLUMN_ORDER.includes(key)).sort();
  return [...ordered, ...extra];
}

function formatVariantCell(key: string, value: unknown): string {
  if (value == null) return "—";
  if (key === "branchDiameterMm" || key === "mainDiameterMm") {
    return formatScalar(value, "mm") ?? "—";
  }
  return formatValue(value, VARIANT_UNITS[key]) ?? "—";
}

export function formatVariantTable(variants: unknown): VariantTable | null {
  if (!Array.isArray(variants) || variants.length === 0) return null;
  const records = variants.filter((item): item is Record<string, unknown> => !!item && typeof item === "object");
  if (records.length === 0) return null;

  const keys = variantColumns(records);
  const extraKeys = keys.filter((key) => !["model", "reference", "finish", "execution", "size", "diameterMm", "volumeL", "lengthM", "packaging", "largeDiameterMm", "smallDiameterMm", "mainDiameterMm", "branchDiameterMm"].includes(key));
  if (keys.length === 0) return null;
  if (extraKeys.length === 0 && records.length <= 6) return null;

  return {
    columns: keys.map((key) => labelFor(key, VARIANT_LABELS)),
    rows: records.map((variant) => keys.map((key) => formatVariantCell(key, variant[key]))),
  };
}
