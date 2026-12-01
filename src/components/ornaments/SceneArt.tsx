/**
 * Decorative architecture shared by the closing and venue scenes:
 * a cusped palace arch with toran and lamps, warm golden light, and the
 * cusped arch crown that tops the venue panel. Purely ornamental — no real
 * building (NICO HALL) is depicted.
 */

import { StrandGroup, SwagGroup } from "@/components/ornaments/Ornaments";

const r2 = (n: number) => Math.round(n * 100) / 100;
const LAYER_VIEWBOX = "0 -25 400 550";

/* -------------------------------------------------------------------------- */
/* Courtyard                                                                  */
/* -------------------------------------------------------------------------- */

/** Points along a cubic Bézier. */
function cubic(p0: number[], p1: number[], p2: number[], p3: number[], n: number) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    return [
      r2(u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0]),
      r2(u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1]),
    ];
  });
}

/** Cusped (multifoil) Mughal–Rajput arch opening. */
function cuspedArch(left: number, right: number, spring: number, apex: number, cusps: number) {
  const mid = (left + right) / 2;
  const w = right - left;
  const a = cubic([left, spring], [left, spring - (spring - apex) * 0.55], [mid - w * 0.24, apex + 22], [mid, apex], cusps);
  const b = cubic([mid, apex], [mid + w * 0.24, apex + 22], [right, spring - (spring - apex) * 0.55], [right, spring], cusps);
  const pts = [...a, ...b.slice(1)];
  let d = `M${left},500 V${spring}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const chord = Math.hypot(x1 - x0, y1 - y0);
    d += ` A${r2(chord * 0.62)},${r2(chord * 0.62)} 0 0 0 ${x1},${y1}`;
  }
  d += ` V500Z`;
  return d;
}

const ARCH_INNER = cuspedArch(58, 342, 236, 74, 6);
const ARCH_OUTLINE = (() => {
  const l = 48;
  const r = 352;
  const s = 236;
  const ap = 62;
  return `M${l},500 V${s} C${l},${s - (s - ap) * 0.55} ${200 - 304 * 0.24},${ap + 22} 200,${ap} C${200 + 304 * 0.24},${ap + 22} ${r},${s - (s - ap) * 0.55} ${r},${s} V500`;
})();

function Lamp({ x, top, len }: { x: number; top: number; len: number }) {
  const y = top + len;
  return (
    <g>
      <line x1={x} y1={top} x2={x} y2={y} stroke="#8e6a32" strokeWidth="0.9" strokeDasharray="2 1.5" />
      <circle className="diya__glow" cx={x} cy={y + 18} r="20" fill="url(#wi-glow)" />
      <path d={`M${x - 9},${y} H${x + 9} L${x + 13},${y + 13} Q${x},${y + 21} ${x - 13},${y + 13}Z`} fill="url(#wi-brass)" />
      <path d={`M${x - 13},${y + 13} Q${x},${y + 21} ${x + 13},${y + 13}`} stroke="#7a5224" strokeWidth="0.8" fill="none" />
      <circle cx={x} cy={y + 22} r="2.2" fill="#ffe3a0" />
      <path d={`M${x},${y} V${y - 4}`} stroke="#c9a35e" strokeWidth="2" />
    </g>
  );
}

/** Foreground palace arch with toran, lamps and jharokha pillars. */
export function PalaceArch({ lamps = true }: { lamps?: boolean }) {
  const rosette = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d={`M0,0 H400 V500 H0Z ${ARCH_INNER}`} fill="url(#wi-ivory-wall)" fillRule="evenodd" />
      {/* subtle wall texture lines */}
      <g stroke="#bc9454" strokeWidth="0.5" opacity="0.35">
        <path d="M0,20 H400 M0,26 H400" />
      </g>
      <path d={ARCH_OUTLINE} fill="none" stroke="#bc9454" strokeWidth="1.2" />
      <path d={ARCH_INNER} fill="none" stroke="#a77f3e" strokeWidth="2" />
      {/* spandrel rosettes */}
      {[[44, 62], [356, 62]].map(([cx, cy]) => (
        <g key={cx} transform={`translate(${cx} ${cy})`}>
          <circle r="22" fill="none" stroke="#bc9454" strokeWidth="1" />
          {rosette.map((a) => (
            <path key={a} transform={`rotate(${a})`} d="M0,-5 C4,-10 4,-15 0,-19 C-4,-15 -4,-10 0,-5Z" fill="#dcc08a" stroke="#a77f3e" strokeWidth="0.5" />
          ))}
          <circle r="4.5" fill="#c2485a" />
        </g>
      ))}
      {/* pillars */}
      {[24, 376].map((x) => (
        <g key={x}>
          <rect x={x - 12} y="250" width="24" height="236" fill="#efdfc0" stroke="#bc9454" strokeWidth="0.8" />
          <path d={`M${x - 6},258 V478 M${x + 6},258 V478`} stroke="#bc9454" strokeWidth="0.6" />
          <path d={`M${x - 16},250 H${x + 16} L${x + 12},240 H${x - 12}Z`} fill="#dcc08a" stroke="#a77f3e" strokeWidth="0.6" />
          <path d={`M${x - 16},486 H${x + 16} V494 H${x - 16}Z`} fill="#dcc08a" />
          <circle cx={x} cy="300" r="4" fill="none" stroke="#bc9454" />
          <circle cx={x} cy="430" r="4" fill="none" stroke="#bc9454" />
        </g>
      ))}
      <rect x="0" y="492" width="400" height="8" fill="#dcc08a" />
      {/* toran across the arch */}
      <SwagGroup x0={74} x1={326} y={178} depth={20} count={27} r={5} />
      <StrandGroup x={74} y={178} count={7} r={4.2} />
      <StrandGroup x={326} y={178} count={7} r={4.2} />
      <StrandGroup x={200} y={84} count={4} r={4.2} bell />
      {lamps && (
        <>
          <Lamp x={122} top={112} len={44} />
          <Lamp x={278} top={112} len={44} />
        </>
      )}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Closing light (Scene 06)                                                   */
/* -------------------------------------------------------------------------- */

export function GoldenLight() {
  const rays = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg viewBox={LAYER_VIEWBOX} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect x="0" y="-25" width="400" height="550" fill="#f6e3bf" />
      <g transform="translate(200 300)" stroke="#e6c07a" strokeWidth="10" opacity="0.18">
        {rays.map((a) => (
          <line key={a} x1="0" y1="0" x2="0" y2="-420" transform={`rotate(${a})`} />
        ))}
      </g>
      <circle cx="200" cy="300" r="210" fill="url(#wi-glow)" />
      <path d="M0,380 C80,360 140,372 200,368 C270,364 330,356 400,372 V525 H0Z" fill="#ead3ab" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Arch crown for the venue panel (semicircular, 300 × 150)                   */
/* -------------------------------------------------------------------------- */

const CROWN_CUSPS = (() => {
  const n = 13;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const a = Math.PI - (i / n) * Math.PI;
    return [r2(150 + Math.cos(a) * 138), r2(150 - Math.sin(a) * 138)];
  });
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const c = Math.hypot(x1 - x0, y1 - y0) * 0.62;
    d += ` A${r2(c)},${r2(c)} 0 0 0 ${x1},${y1}`;
  }
  return d;
})();

export function ArchCrown(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 300 150" aria-hidden="true" {...props}>
      <path d={CROWN_CUSPS} fill="none" stroke="#bc9454" strokeWidth="1.3" />
      <path d="M22,150 A128,128 0 0 1 278,150" fill="none" stroke="#bc9454" strokeWidth="0.6" strokeDasharray="1.5 3" />
      <SwagGroup x0={52} x1={248} y={92} depth={10} count={25} r={4} />
      <StrandGroup x={52} y={92} count={5} r={3.4} />
      <StrandGroup x={248} y={92} count={5} r={3.4} />
      <StrandGroup x={150} y={14} count={4} r={3.4} bell />
      <g transform="translate(150 12)">
        <path d="M0,0 C-5,-7 -4,-14 0,-18 C4,-14 5,-7 0,0Z" fill="#e8b4ad" stroke="#bc9454" strokeWidth="0.7" />
        <path d="M0,0 C-7,-2 -11,-8 -12,-13 C-6,-11 -2,-6 0,0Z M0,0 C7,-2 11,-8 12,-13 C6,-11 2,-6 0,0Z" fill="#efc3b9" stroke="#bc9454" strokeWidth="0.7" />
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Closing vignette: the garlanded couple inside a cusped arch (Scene 06)     */
/* -------------------------------------------------------------------------- */

const VIGNETTE_ARCH = cuspedArch(36, 364, 206, 40, 7);
const VIGNETTE_OUTLINE = (() => {
  const l = 26;
  const r = 374;
  const s = 206;
  const ap = 26;
  const w = r - l;
  return `M${l},500 V${s} C${l},${s - (s - ap) * 0.55} ${200 - w * 0.24},${ap + 22} 200,${ap} C${200 + w * 0.24},${ap + 22} ${r},${s - (s - ap) * 0.55} ${r},${s} V500`;
})();

/**
 * Rendered to a transparent WebP: everything outside the arch is clear, so
 * the painting sits on the patrika page like an arched miniature.
 * `couple` is passed in to avoid a circular import with the characters.
 */
export function ClosingVignette({ couple }: { couple: React.ReactNode }) {
  const rays = Array.from({ length: 22 }, (_, i) => i * (360 / 22));
  return (
    <svg viewBox="0 0 400 500" aria-hidden="true">
      <defs>
        <clipPath id="wi-vignette-clip">
          <path d={VIGNETTE_ARCH} />
        </clipPath>
      </defs>
      <g clipPath="url(#wi-vignette-clip)">
        <rect width="400" height="500" fill="#f7e5c2" />
        <g transform="translate(200 300)" stroke="#ecc785" strokeWidth="11" opacity="0.28">
          {rays.map((a) => (
            <line key={a} x1="0" y1="0" x2="0" y2="-420" transform={`rotate(${a})`} />
          ))}
        </g>
        <circle cx="200" cy="300" r="190" fill="url(#wi-glow)" />
        <path d="M36,352 C100,330 150,342 200,338 C260,334 310,326 364,342 V500 H36Z" fill="#cfd0ae" opacity="0.55" />
        <path d="M36,396 C110,384 290,384 364,396 V500 H36Z" fill="#efdcb6" />
        <path d="M36,396 C110,384 290,384 364,396" stroke="#d9b66f" strokeWidth="1" fill="none" />
        <ellipse cx="200" cy="452" rx="96" ry="9" fill="#c2485a" opacity="0.18" />
        {[[110, 462, 30], [140, 474, 120], [262, 470, 70], [292, 458, 160], [180, 482, 20], [226, 486, 100]].map(([x, y, a]) => (
          <ellipse key={`${x}${y}`} cx={x} cy={y} rx="3" ry="1.6" transform={`rotate(${a} ${x} ${y})`} fill={a % 20 === 0 ? "#c2485a" : "#e8892b"} opacity="0.85" />
        ))}
        <SwagGroup x0={58} x1={342} y={126} depth={13} count={30} r={4.8} />
        <StrandGroup x={58} y={126} count={10} r={4.2} />
        <StrandGroup x={342} y={126} count={10} r={4.2} />
        <StrandGroup x={200} y={40} count={3} r={4} bell />
        {couple}
      </g>
      <path d={VIGNETTE_OUTLINE} fill="none" stroke="#bc9454" strokeWidth="1.4" />
      <path d={VIGNETTE_ARCH} fill="none" stroke="#a77f3e" strokeWidth="2.6" />
      <path d={VIGNETTE_ARCH} fill="none" stroke="#f1d79b" strokeWidth="0.8" />
      <g transform="translate(200 24)">
        <path d="M0,0 C-6,-8 -5,-18 0,-23 C5,-18 6,-8 0,0Z" fill="#e8b4ad" stroke="#bc9454" strokeWidth="0.8" />
        <path d="M0,0 C-9,-3 -14,-10 -15,-17 C-7,-14 -3,-8 0,0Z M0,0 C9,-3 14,-10 15,-17 C7,-14 3,-8 0,0Z" fill="#efc3b9" stroke="#bc9454" strokeWidth="0.8" />
      </g>
    </svg>
  );
}
