import type { ReactNode } from "react";

export function HeroComposition() {
  return (
    <svg viewBox="0 0 640 520" className="h-auto w-full" role="img" aria-label="Composition graphique de volumes industriels">
      <rect width="640" height="520" fill="#f3f5f8" />
      <g fill="none" stroke="#d5dbe3" strokeWidth="1">
        {Array.from({ length: 8 }, (_, index) => (
          <line key={`h-${index}`} x1="48" x2="592" y1={64 + index * 52} y2={64 + index * 52} />
        ))}
        {Array.from({ length: 6 }, (_, index) => (
          <line key={`v-${index}`} y1="40" y2="480" x1={88 + index * 88} x2={88 + index * 88} />
        ))}
      </g>
      <rect x="96" y="148" width="196" height="268" fill="#ffffff" stroke="#e4e7ec" />
      <rect x="292" y="92" width="168" height="324" fill="#ffffff" stroke="#e4e7ec" />
      <rect x="460" y="196" width="112" height="220" fill="#0078c8" />
      <rect x="96" y="148" width="8" height="268" fill="#e8891a" />
      <g fill="#e8ebf0">
        {Array.from({ length: 5 }, (_, row) =>
          Array.from({ length: 3 }, (_, column) => (
            <rect key={`${row}-${column}`} x={124 + column * 48} y={180 + row * 40} width="28" height="16" />
          )),
        )}
      </g>
      <g fill="#f3f5f8">
        {Array.from({ length: 6 }, (_, row) =>
          Array.from({ length: 2 }, (_, column) => (
            <rect key={`${row}-${column}`} x={316 + column * 60} y={124 + row * 42} width="36" height="18" />
          )),
        )}
      </g>
      <path d="M128 416H520" stroke="#1c2128" strokeWidth="1.5" />
    </svg>
  );
}

const sectorMotifs: Record<string, ReactNode> = {
  "chauffage-eau-chaude": (
    <g fill="none" strokeWidth="1.5">
      <path d="M24 78c28-28 52-28 80 0s52 28 80 0" stroke="#0078c8" />
      <path d="M24 98c28-28 52-28 80 0s52 28 80 0" stroke="#9aa3ad" />
      <path d="M24 118c28-22 52-22 80 0s52 22 80 0" stroke="#e8891a" />
    </g>
  ),
  pompage: (
    <g fill="none" stroke="#0078c8" strokeWidth="1.5">
      <circle cx="104" cy="96" r="28" />
      <circle cx="104" cy="96" r="46" stroke="#9aa3ad" />
      <circle cx="104" cy="96" r="64" stroke="#d5dbe3" />
      <path d="M104 50v18M104 124v18M58 96h18M132 96h18" stroke="#1c2128" />
    </g>
  ),
  reseaux: (
    <g fill="none" strokeWidth="1.5">
      <path d="M28 96H180" stroke="#0078c8" />
      <path d="M28 64H120" stroke="#9aa3ad" />
      <path d="M28 128H148" stroke="#9aa3ad" />
      <path d="M120 64v64M148 96v32" stroke="#0078c8" />
      <circle cx="120" cy="64" r="4" fill="#0078c8" stroke="none" />
      <circle cx="120" cy="96" r="4" fill="#e8891a" stroke="none" />
      <circle cx="148" cy="128" r="4" fill="#0078c8" stroke="none" />
      <circle cx="180" cy="96" r="4" fill="#1c2128" stroke="none" />
    </g>
  ),
  "salle-de-bain": (
    <g fill="none" strokeWidth="1.5">
      <rect x="36" y="36" width="136" height="120" stroke="#0078c8" />
      <rect x="56" y="56" width="72" height="80" stroke="#9aa3ad" />
      <path d="M128 56v80" stroke="#e8891a" />
    </g>
  ),
};

export function SectorMotif({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 208 168" className="h-full w-full" aria-hidden="true">
      <rect width="208" height="168" fill="#f3f5f8" />
      {sectorMotifs[id] ?? null}
    </svg>
  );
}
