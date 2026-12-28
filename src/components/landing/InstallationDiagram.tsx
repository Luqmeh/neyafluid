"use client";

import type { KeyboardEvent, ReactNode } from "react";

import type { FamilyId } from "./families";

type Props = {
  active: FamilyId;
  technical: boolean;
  onSelect: (id: FamilyId) => void;
};

const FADED = 0.16;

function isFamilyOn(active: FamilyId, families: FamilyId[]) {
  return active === "all" || families.includes(active);
}

function Pipe({
  d,
  color,
  families,
  active,
  technical,
}: {
  d: string;
  color: string;
  families: FamilyId[];
  active: FamilyId;
  technical: boolean;
}) {
  const on = isFamilyOn(active, families);
  return (
    <g
      className={on ? undefined : "pipe-off"}
      style={{ opacity: on ? 1 : FADED, transition: "opacity 400ms ease" }}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} stroke={color} strokeWidth={technical ? 3 : 7} />
      <path
        d={d}
        className="pipe-flow"
        stroke={technical ? color : "var(--pipe-flow)"}
        strokeWidth={technical ? 7 : 2.5}
        strokeDasharray={technical ? "2 22" : "10 14"}
      />
    </g>
  );
}

function Part({
  family,
  label,
  code,
  x,
  y,
  active,
  technical,
  onSelect,
  children,
}: {
  family: FamilyId;
  label: string;
  code: string;
  x: number;
  y: number;
  active: FamilyId;
  technical: boolean;
  onSelect: (id: FamilyId) => void;
  children: ReactNode;
}) {
  const on = isFamilyOn(active, [family]);
  const selected = active === family;
  const toggle = () => onSelect(selected ? "all" : family);
  const onKeyDown = (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  };
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={selected}
      onClick={toggle}
      onKeyDown={onKeyDown}
      className={`part-hit cursor-pointer outline-hidden focus-visible:[&_text]:underline${selected ? " part-selected" : ""}`}
      style={{
        opacity: on ? 1 : FADED,
        filter: selected ? "drop-shadow(0 0 8px rgb(240 160 48 / 0.7))" : undefined,
        transition: "opacity 400ms ease, filter 280ms ease",
      }}
    >
      {children}
      <text
        x={x}
        y={y}
        textAnchor="middle"
        fontFamily="var(--font-body), sans-serif"
        fontSize="13"
        fill={selected ? "var(--pipe-warm)" : "var(--ink-foreground)"}
      >
        {technical ? `${code} · ${label}` : label}
      </text>
    </g>
  );
}

function Tank({
  cx,
  top,
  bottom,
  band,
  technical,
}: {
  cx: number;
  top: number;
  bottom: number;
  band: string;
  technical: boolean;
}) {
  const body = technical
    ? { fill: "transparent", stroke: "var(--diagram-line)", strokeWidth: 1.5 }
    : { fill: "url(#steel)" };
  const dark = technical
    ? { fill: "transparent", stroke: "var(--diagram-line)", strokeWidth: 1 }
    : { fill: "var(--steel-dark)" };
  const tint = technical ? { fill: "transparent", stroke: band, strokeWidth: 1.5 } : { fill: band };

  return (
    <>
      <rect x={cx - 26} y={bottom - 4} width="10" height="14" {...dark} />
      <rect x={cx + 16} y={bottom - 4} width="10" height="14" {...dark} />
      <rect x={cx - 40} y={top} width="80" height={bottom - top} rx="18" {...body} />
      {!technical && <ellipse cx={cx} cy={top + 12} rx="34" ry="8" fill="var(--steel-hi)" opacity="0.7" />}
      <rect x={cx - 40} y={top + 48} width="80" height="8" {...tint} />
      <circle cx={cx} cy={top + 92} r="11" {...dark} />
      <path d={`M${cx - 6} ${top + 92}h12M${cx} ${top + 86}v12`} stroke="var(--diagram-line)" strokeWidth="1.5" />
    </>
  );
}

export function InstallationDiagram({ active, technical, onSelect }: Props) {
  const body = technical
    ? { fill: "transparent", stroke: "var(--diagram-line)", strokeWidth: 1.5 }
    : { fill: "url(#steel)" };
  const dark = technical
    ? { fill: "transparent", stroke: "var(--diagram-line)", strokeWidth: 1 }
    : { fill: "var(--steel-dark)" };
  const tint = (color: string) =>
    technical ? { fill: "transparent", stroke: color, strokeWidth: 1.5 } : { fill: color };

  return (
    <svg
      viewBox="0 0 900 600"
      preserveAspectRatio="xMidYMid meet"
      className="install-diagram"
      role="group"
      aria-label="Schéma animé d'une installation hydraulique illustrative"
    >
      <defs>
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--steel-lo)" />
          <stop offset="0.35" stopColor="var(--steel-hi)" />
          <stop offset="1" stopColor="var(--steel-lo)" />
        </linearGradient>
      </defs>

      <Pipe d="M178 130H220V150H262" color="var(--pipe-hot)" families={["chaudieres", "ballons"]} active={active} technical={technical} />
      <Pipe d="M105 472V308" color="var(--pipe-warm)" families={["chaudieres", "pompes"]} active={active} technical={technical} />
      <Pipe d="M338 270H400V495H150" color="var(--pipe-warm)" families={["pompes", "ballons"]} active={active} technical={technical} />
      <Pipe d="M300 308V352" color="var(--pipe-hot)" families={["vases"]} active={active} technical={technical} />
      <Pipe d="M338 130H400V210H462" color="var(--pipe-hot)" families={["ballons"]} active={active} technical={technical} />
      <Pipe d="M682 91H620V350H500V288" color="var(--pipe-cold)" families={["ppr", "ballons"]} active={active} technical={technical} />
      <Pipe d="M538 131H682" color="var(--pipe-hot)" families={["ballons", "ppr"]} active={active} technical={technical} />
      <Pipe d="M710 142V250" color="var(--pipe-cold)" families={["ppr"]} active={active} technical={technical} />
      <Pipe d="M750 142V250" color="var(--pipe-hot)" families={["ppr"]} active={active} technical={technical} />
      <Pipe d="M790 142V250" color="var(--pipe-cold)" families={["ppr"]} active={active} technical={technical} />
      <Pipe d="M750 300V380H800V472" color="var(--pipe-waste)" families={["relevage"]} active={active} technical={technical} />
      <Pipe d="M720 472V430H600V545H540" color="var(--pipe-waste)" families={["relevage"]} active={active} technical={technical} />

      <Part family="chaudieres" label="Chaudière" code="CH-01" x={110} y={56} active={active} technical={technical} onSelect={onSelect}>
        <rect x="40" y="70" width="140" height="240" rx="10" {...body} />
        <rect x="56" y="90" width="108" height="132" rx="6" {...dark} />
        <rect x="70" y="106" width="52" height="14" rx="2" {...tint("var(--pipe-cold)")} />
        {[82, 104, 126].map((cx) => (
          <circle key={cx} cx={cx} cy="150" r="5" fill="var(--diagram-line)" opacity="0.8" />
        ))}
        <circle cx="93" cy="176" r="5" fill="var(--diagram-line)" opacity="0.8" />
        <circle cx="115" cy="176" r="5" fill="var(--diagram-line)" opacity="0.8" />
        <circle className="led-pulse" cx="146" cy="204" r="5" fill="var(--pipe-warm)" />
        <rect x="64" y="240" width="92" height="16" rx="3" {...dark} />
      </Part>

      <Part family="ballons" label="Tampon" code="BT-02" x={300} y={76} active={active} technical={technical} onSelect={onSelect}>
        <Tank cx={300} top={90} bottom={310} band="var(--pipe-cold)" technical={technical} />
      </Part>

      <Part family="vases" label="Vase" code="VE-03" x={228} y={402} active={active} technical={technical} onSelect={onSelect}>
        <rect x="282" y="350" width="36" height="92" rx="18" {...tint("var(--pipe-hot)")} />
        <path d="M288 372q12 16 24 0" fill="none" stroke="var(--ink-foreground)" strokeWidth="1.5" opacity="0.7" />
      </Part>

      <Part family="ballons" label="Ballon ECS" code="BE-04" x={500} y={56} active={active} technical={technical} onSelect={onSelect}>
        <Tank cx={500} top={70} bottom={290} band="var(--pipe-hot)" technical={technical} />
      </Part>

      <Part family="pompes" label="Circulateur" code="CI-05" x={105} y={546} active={active} technical={technical} onSelect={onSelect}>
        <rect x="60" y="470" width="70" height="52" rx="8" {...tint("var(--steel-lo)")} />
        <rect x="130" y="478" width="24" height="36" rx="5" {...dark} />
        <circle cx="95" cy="496" r="15" fill="none" stroke="var(--pipe-cold)" strokeWidth="2" />
        <path d="M86 496h18M95 487v18" stroke="var(--pipe-cold)" strokeWidth="2" />
      </Part>

      <Part family="ppr" label="Réseau PPR" code="PP-06" x={762} y={62} active={active} technical={technical} onSelect={onSelect}>
        <rect x="680" y="80" width="164" height="22" rx="11" {...tint("var(--pipe-cold)")} />
        <rect x="680" y="120" width="164" height="22" rx="11" {...tint("var(--pipe-hot)")} />
        {[710, 750, 790].map((cx) => (
          <circle key={cx} cx={cx} cy="256" r="6" fill="var(--ink-foreground)" />
        ))}
      </Part>

      <Part family="relevage" label="Relevage" code="PR-07" x={775} y={592} active={active} technical={technical} onSelect={onSelect}>
        <rect x="690" y="470" width="170" height="100" rx="6" {...dark} />
        <rect
          className="water-bob"
          x="694"
          y="522"
          width="162"
          height="44"
          rx="3"
          fill="var(--pipe-cold)"
          opacity={technical ? 0.2 : 0.45}
        />
        <rect x="754" y="486" width="34" height="62" rx="6" {...body} />
        <circle cx="771" cy="508" r="7" {...dark} />
      </Part>
    </svg>
  );
}
