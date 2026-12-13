import type { ReactNode } from "react";
import {
  Boiler,
  Circulator,
  Defs,
  Manifold,
  Sump,
  Tank,
  Vessel,
} from "./illustrations";
import { equipment, stackPipes, widePipes, type EquipId, type Pipe } from "./model";

type Layout = "wide" | "stack";

type Props = {
  layout: Layout;
  technical: boolean;
  selectedId: EquipId | null;
  selectedCategory: string | null;
  onSelect: (id: EquipId) => void;
};

type Place = { x: number; y: number; label: string; lx: number; ly: number; px: number; py: number };

const widePlace: Record<EquipId, Place> = {
  chaudiere: { x: 16, y: 70, label: "Chaudière", lx: 74, ly: 214, px: 128, py: 30 },
  tampon: { x: 250, y: 64, label: "Tampon", lx: 58, ly: 190, px: 96, py: 24 },
  ecs: { x: 455, y: 40, label: "Ballon ECS", lx: 58, ly: 200, px: 96, py: 24 },
  vase: { x: 262, y: 338, label: "Vase", lx: 40, ly: 136, px: 54, py: 22 },
  circulateur: { x: 30, y: 449, label: "Circulateur", lx: 70, ly: 92, px: 128, py: 24 },
  ppr: { x: 690, y: 40, label: "Réseau PPR", lx: 90, ly: 20, px: 156, py: 44 },
  relevage: { x: 700, y: 452, label: "Relevage", lx: 100, ly: 132, px: 176, py: 42 },
};

const stackPlace: Record<EquipId, Place> = {
  chaudiere: { x: 12, y: 12, label: "Chaudière", lx: 74, ly: 214, px: 128, py: 30 },
  tampon: { x: 210, y: 8, label: "Tampon", lx: 58, ly: 190, px: 96, py: 24 },
  vase: { x: 222, y: 282, label: "Vase", lx: 92, ly: 64, px: 54, py: 22 },
  circulateur: { x: 16, y: 300, label: "Circulateur", lx: 70, ly: 78, px: 128, py: 24 },
  ecs: { x: 16, y: 440, label: "Ballon ECS", lx: 58, ly: 190, px: 96, py: 24 },
  ppr: { x: 150, y: 750, label: "Réseau PPR", lx: 90, ly: 18, px: 156, py: 44 },
  relevage: { x: 195, y: 980, label: "Relevage", lx: 78, ly: 128, px: 168, py: 42 },
};

function tone(id: EquipId, selectedId: EquipId | null, selectedCategory: string | null) {
  if (!selectedId && !selectedCategory) return "idle";
  const item = equipment.find((entry) => entry.id === id);
  const on = selectedId ? selectedId === id : item?.categoryId === selectedCategory;
  return on ? "on" : "dim";
}

function pipeOn(pipe: Pipe, selectedId: EquipId | null, selectedCategory: string | null) {
  if (!selectedId && !selectedCategory) return true;
  if (selectedId) return pipe.serves.includes(selectedId);
  const ids = equipment.filter((entry) => entry.categoryId === selectedCategory).map((entry) => entry.id);
  return pipe.serves.some((id) => ids.includes(id));
}

function Drawing({
  prefix,
  place,
  pipes,
  selectedId,
  selectedCategory,
  onSelect,
}: {
  prefix: string;
  place: Record<EquipId, Place>;
  pipes: Pipe[];
  selectedId: EquipId | null;
  selectedCategory: string | null;
  onSelect: (id: EquipId) => void;
}) {
  return (
    <>
      <Defs prefix={prefix} />
      {pipes.map((pipe) => {
        const on = pipeOn(pipe, selectedId, selectedCategory);
        return (
          <g key={pipe.id} className={on ? "pipe-on" : "pipe-off"}>
            <path d={pipe.d} pathLength={100} className="pipe-case" />
            <path d={pipe.d} pathLength={100} className={`pipe-base pipe-${pipe.circuit}`} />
            <path d={pipe.d} pathLength={100} className={`pipe-flow pipe-${pipe.circuit}-flow`} />
          </g>
        );
      })}
      <Unit id="chaudiere" place={place.chaudiere} selectedId={selectedId} selectedCategory={selectedCategory} onSelect={onSelect}>
        <Boiler prefix={prefix} />
      </Unit>
      <Unit id="tampon" place={place.tampon} selectedId={selectedId} selectedCategory={selectedCategory} onSelect={onSelect}>
        <Tank prefix={prefix} accent="buffer" />
      </Unit>
      <Unit id="ecs" place={place.ecs} selectedId={selectedId} selectedCategory={selectedCategory} onSelect={onSelect}>
        <Tank prefix={prefix} accent="hot" />
      </Unit>
      <Unit id="vase" place={place.vase} selectedId={selectedId} selectedCategory={selectedCategory} onSelect={onSelect}>
        <Vessel prefix={prefix} />
      </Unit>
      <Unit id="circulateur" place={place.circulateur} selectedId={selectedId} selectedCategory={selectedCategory} onSelect={onSelect}>
        <Circulator prefix={prefix} />
      </Unit>
      <Unit id="ppr" place={place.ppr} selectedId={selectedId} selectedCategory={selectedCategory} onSelect={onSelect}>
        <Manifold prefix={prefix} />
      </Unit>
      <Unit id="relevage" place={place.relevage} selectedId={selectedId} selectedCategory={selectedCategory} onSelect={onSelect}>
        <Sump prefix={prefix} />
      </Unit>
    </>
  );
}

function Unit({
  id,
  place,
  selectedId,
  selectedCategory,
  onSelect,
  children,
}: {
  id: EquipId;
  place: Place;
  selectedId: EquipId | null;
  selectedCategory: string | null;
  onSelect: (id: EquipId) => void;
  children: ReactNode;
}) {
  const state = tone(id, selectedId, selectedCategory);
  const label = equipment.find((entry) => entry.id === id)?.label ?? place.label;
  return (
    <g
      transform={`translate(${place.x} ${place.y})`}
      className={`eq eq-${state}`}
      tabIndex={0}
      role="button"
      aria-pressed={state === "on"}
      aria-label={label}
      onClick={() => onSelect(id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(id);
        }
      }}
    >
      {children}
      <circle className="pulse" cx={place.px} cy={place.py} r="7" fill="none" stroke="#1d7ec8" strokeWidth="1.5" />
      <text className="eq-label" x={place.lx} y={place.ly} textAnchor="middle">
        {place.label}
      </text>
    </g>
  );
}

export function Schematic(props: Props) {
  const wide = props.layout === "wide";
  return (
    <svg
      viewBox={wide ? "0 0 920 650" : "0 0 400 1180"}
      className={`hydro-svg${props.technical ? " hydro-technical" : ""}`}
      role="group"
      aria-label="Schéma illustratif d'une installation hydraulique"
    >
      <rect className="plan-floor" x="0" y={wide ? 628 : 1152} width={wide ? 920 : 400} height="2" />
      <Drawing
        prefix={wide ? "w-" : "s-"}
        place={wide ? widePlace : stackPlace}
        pipes={wide ? widePipes : stackPipes}
        selectedId={props.selectedId}
        selectedCategory={props.selectedCategory}
        onSelect={props.onSelect}
      />
    </svg>
  );
}
