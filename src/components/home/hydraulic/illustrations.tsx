export function Defs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <linearGradient id={`${prefix}steel`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#6e8498" />
        <stop offset="0.38" stopColor="#3a4c5e" />
        <stop offset="1" stopColor="#1a2633" />
      </linearGradient>
      <linearGradient id={`${prefix}steel-side`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2a3848" />
        <stop offset="1" stopColor="#121a24" />
      </linearGradient>
      <linearGradient id={`${prefix}navy`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1c3d66" />
        <stop offset="1" stopColor="#0e2744" />
      </linearGradient>
      <linearGradient id={`${prefix}tank`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2c3a48" />
        <stop offset="0.32" stopColor="#6a7e92" />
        <stop offset="0.7" stopColor="#3d4e60" />
        <stop offset="1" stopColor="#1a242e" />
      </linearGradient>
      <linearGradient id={`${prefix}cap`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8ea3b6" />
        <stop offset="1" stopColor="#3d4e5e" />
      </linearGradient>
      <linearGradient id={`${prefix}hot`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffb088" />
        <stop offset="1" stopColor="#c2412d" />
      </linearGradient>
      <linearGradient id={`${prefix}cold`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8ec8f5" />
        <stop offset="1" stopColor="#1a6eae" />
      </linearGradient>
      <linearGradient id={`${prefix}water`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fb4d4" />
        <stop offset="1" stopColor="#1d4e73" />
      </linearGradient>
      <filter id={`${prefix}shadow`} x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="10" stdDeviation="7" floodColor="#000000" floodOpacity="0.5" />
      </filter>
      <marker id={`${prefix}arrow-hot`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" fill="#e8891a" />
      </marker>
      <marker id={`${prefix}arrow-cold`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" fill="#3d9adf" />
      </marker>
    </defs>
  );
}

export function Boiler({ prefix }: { prefix: string }) {
  return (
    <g filter={`url(#${prefix}shadow)`}>
      <path className="eq-side" d="M140 18 L158 8 V248 L140 258 Z" fill={`url(#${prefix}steel-side)`} />
      <path className="eq-side" d="M18 16 L32 6 H158 L140 18 Z" fill="#5d7388" />
      <rect className="eq-body" x="8" y="16" width="132" height="242" rx="8" fill={`url(#${prefix}steel)`} />
      <rect x="20" y="36" width="108" height="150" rx="4" fill="#15202c" stroke="#4a6074" />
      <rect x="32" y="52" width="84" height="36" rx="3" fill={`url(#${prefix}navy)`} />
      <rect x="40" y="60" width="28" height="6" rx="1" fill="#7ec8ff" opacity="0.85" />
      <g fill="#8ea3b6">
        <circle cx="46" cy="112" r="6" />
        <circle cx="70" cy="112" r="6" />
        <circle cx="94" cy="112" r="6" />
        <circle cx="58" cy="136" r="6" />
        <circle cx="82" cy="136" r="6" />
      </g>
      <circle cx="94" cy="160" r="5" fill="#e8891a" />
      <rect x="28" y="176" width="92" height="22" rx="2" fill="#243140" stroke="#4d6276" />
      <path d="M140 70 H156" stroke="#e25a48" strokeWidth="6" strokeLinecap="round" />
      <path d="M140 190 H156" stroke="#e8891a" strokeWidth="6" strokeLinecap="round" />
      <rect x="54" y="248" width="18" height="14" fill="#5c6b7a" />
      <rect x="92" y="248" width="18" height="14" fill="#5c6b7a" />
    </g>
  );
}

export function Tank({ prefix, accent }: { prefix: string; accent: "hot" | "buffer" }) {
  const band = accent === "hot" ? "#c2412d" : "#1a6eae";
  const lower = accent === "buffer";
  return (
    <g filter={`url(#${prefix}shadow)`}>
      <ellipse cx="58" cy="250" rx="46" ry="16" fill="#24303c" />
      <path className="eq-body" d="M12 36 H104 V250 H12 Z" fill={`url(#${prefix}tank)`} stroke="#5c6b7a" />
      <path d="M12 36 H28 V250 H12 Z" fill="#6a7c8e" opacity="0.35" />
      <ellipse cx="58" cy="36" rx="46" ry="16" fill={`url(#${prefix}cap)`} />
      <ellipse cx="58" cy="36" rx="28" ry="8" fill="#d7e4f0" opacity="0.22" />
      <rect x="12" y="78" width="92" height="10" fill={band} opacity="0.9" />
      <rect x="12" y="168" width="92" height="8" fill="#000000" opacity="0.28" />
      <circle cx="58" cy="124" r="14" fill="#1c2834" stroke="#8ea0b3" />
      <path d="M58 114 V134 M50 124 H66" stroke="#c5d4e4" strokeWidth="1.4" />
      <rect x="28" y="258" width="10" height="18" fill="#4c5b6b" />
      <rect x="78" y="258" width="10" height="18" fill="#4c5b6b" />
      {lower ? <path d="M0 90 H12" stroke="#e8891a" strokeWidth="6" strokeLinecap="round" /> : null}
      {lower ? null : <path d="M104 110 H118" stroke="#e8891a" strokeWidth="6" strokeLinecap="round" />}
      <path d="M52 266 V278" stroke="#8ea0b3" strokeWidth="6" strokeLinecap="round" />
      {lower ? <path d="M104 220 H122" stroke="#e25a48" strokeWidth="6" strokeLinecap="round" /> : null}
    </g>
  );
}

export function Vessel({ prefix }: { prefix: string }) {
  return (
    <g filter={`url(#${prefix}shadow)`}>
      <path
        className="eq-body eq-accent-hot"
        d="M22 28 C22 8 58 8 58 28 V96 C58 118 22 118 22 96 Z"
        fill={`url(#${prefix}hot)`}
        stroke="#8a4034"
      />
      <path d="M28 36 C34 58 46 58 52 36" fill="none" stroke="#fff" strokeWidth="2" opacity="0.7" />
      <rect x="48" y="48" width="12" height="16" rx="2" fill="#2a3644" stroke="#8b97a6" />
      <circle cx="54" cy="50" r="4" fill="#c5d4e4" stroke="#8b97a6" />
      <path d="M40 4 V28" stroke="#c2412d" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="40" cy="28" rx="16" ry="5" fill="#ffffff" opacity="0.28" />
    </g>
  );
}

export function Circulator({ prefix }: { prefix: string }) {
  return (
    <g filter={`url(#${prefix}shadow)`}>
      <rect className="eq-body" x="8" y="28" width="78" height="46" rx="8" fill={`url(#${prefix}navy)`} />
      <circle cx="46" cy="50" r="16" fill="#12324f" stroke="#7ec8ff" strokeWidth="3" />
      <path d="M38 50 H54 M46 42 V58" stroke="#7ec8ff" strokeWidth="1.5" />
      <rect className="eq-body" x="78" y="34" width="48" height="34" rx="6" fill={`url(#${prefix}steel)`} stroke="#8b97a6" />
      <circle cx="102" cy="51" r="7" fill="#0e2744" />
      <path d="M46 28 V8" stroke="#e8891a" strokeWidth="6" strokeLinecap="round" />
      <path d="M126 51 H142" stroke="#e25a48" strokeWidth="6" strokeLinecap="round" />
      <rect x="18" y="70" width="14" height="10" fill="#3e4c5c" />
      <rect x="58" y="70" width="14" height="10" fill="#3e4c5c" />
    </g>
  );
}

export function Manifold({ prefix }: { prefix: string }) {
  return (
    <g filter={`url(#${prefix}shadow)`}>
      <rect className="eq-body eq-accent-cold" x="18" y="36" width="150" height="28" rx="8" fill={`url(#${prefix}cold)`} />
      <rect className="eq-body eq-accent-hot" x="18" y="78" width="150" height="22" rx="7" fill={`url(#${prefix}hot)`} />
      {[40, 78, 116].map((x) => (
        <g key={x}>
          <rect x={x} y="64" width="10" height="22" fill="#1a3d5c" stroke="#3d9adf" />
          <path d={`M${x + 5} 100 V150`} stroke="#3d9adf" strokeWidth="5" strokeLinecap="round" />
          <circle cx={x + 5} cy="156" r="5" fill="#0e2744" />
        </g>
      ))}
      <path d="M0 50 H18" stroke="#3d9adf" strokeWidth="6" strokeLinecap="round" />
      <path d="M0 88 H18" stroke="#e8891a" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

export function Sump({ prefix }: { prefix: string }) {
  return (
    <g filter={`url(#${prefix}shadow)`}>
      <path className="eq-body" d="M16 36 H190 V150 H16 Z" fill="#1c2836" stroke="#6a8094" />
      <path d="M16 92 H190 V150 H16 Z" fill={`url(#${prefix}water)`} opacity="0.85" />
      <rect x="78" y="48" width="36" height="62" rx="6" fill={`url(#${prefix}steel)`} stroke="#5c6b7a" />
      <circle cx="96" cy="72" r="8" fill="#0e2744" />
      <path d="M114 70 H150 V28" stroke="#5c6b7a" strokeWidth="6" strokeLinecap="square" />
      <rect x="132" y="18" width="22" height="14" fill="#3e4c5c" />
      <path d="M48 78 H78" stroke="#5c6b7a" strokeWidth="4" />
      <circle cx="42" cy="108" r="10" fill="#1d4e73" stroke="#8ea3b6" />
      <path d="M0 78 H16" stroke="#5c6b7a" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}
