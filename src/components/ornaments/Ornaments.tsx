/**
 * Hand-drawn SVG ornaments in the miniature-painting style.
 * Server-safe (no hooks, no randomness) so markup is identical on server
 * and client. Gradients live once in <SvgDefs/> and are referenced by id.
 */

type SvgProps = React.SVGProps<SVGSVGElement>;

const r2 = (n: number) => Math.round(n * 100) / 100;

/* -------------------------------------------------------------------------- */
/* Shared gradients                                                           */
/* -------------------------------------------------------------------------- */

export function SvgDefs() {
  return (
    <svg className="svg-defs" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="wi-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1d79b" />
          <stop offset="0.45" stopColor="#c9a35e" />
          <stop offset="1" stopColor="#8e6a32" />
        </linearGradient>
        <linearGradient id="wi-gold-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8e6a32" />
          <stop offset="0.5" stopColor="#f1d79b" />
          <stop offset="1" stopColor="#8e6a32" />
        </linearGradient>
        <linearGradient id="wi-brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3d58e" />
          <stop offset="0.5" stopColor="#c08a3e" />
          <stop offset="1" stopColor="#7a5224" />
        </linearGradient>
        <linearGradient id="wi-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#e8592b" />
          <stop offset="0.5" stopColor="#f6a83a" />
          <stop offset="1" stopColor="#fff2b8" />
        </linearGradient>
        <radialGradient id="wi-glow">
          <stop offset="0" stopColor="#ffe3a0" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#f6c56f" stopOpacity="0.4" />
          <stop offset="1" stopColor="#f6c56f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wi-marigold" cx="0.4" cy="0.35">
          <stop offset="0" stopColor="#ffc24d" />
          <stop offset="0.7" stopColor="#e8892b" />
          <stop offset="1" stopColor="#b8581a" />
        </radialGradient>
        <radialGradient id="wi-marigold-y" cx="0.4" cy="0.35">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset="0.7" stopColor="#f2b33d" />
          <stop offset="1" stopColor="#c7841f" />
        </radialGradient>
        <linearGradient id="wi-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efd3a6" />
          <stop offset="0.45" stopColor="#f8e6c6" />
          <stop offset="0.75" stopColor="#f3d2a0" />
          <stop offset="1" stopColor="#e9bf86" />
        </linearGradient>
        <linearGradient id="wi-petal-rose" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f08a9a" />
          <stop offset="1" stopColor="#a81f3a" />
        </linearGradient>
        <linearGradient id="wi-petal-blush" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbd6d2" />
          <stop offset="1" stopColor="#e08a92" />
        </linearGradient>
        <linearGradient id="wi-petal-marigold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#e07a1e" />
        </linearGradient>
        <linearGradient id="wi-petal-jasmine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf6" />
          <stop offset="1" stopColor="#efe3c6" />
        </linearGradient>
        <linearGradient id="wi-pastel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2d6cc" />
          <stop offset="0.38" stopColor="#f8e6d6" />
          <stop offset="0.7" stopColor="#fbefdc" />
          <stop offset="1" stopColor="#f4ddb6" />
        </linearGradient>
        <linearGradient id="wi-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d1520" />
          <stop offset="0.5" stopColor="#6e2a38" />
          <stop offset="0.85" stopColor="#b9734f" />
          <stop offset="1" stopColor="#e0ad6c" />
        </linearGradient>
        <linearGradient id="wi-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ead3ab" />
          <stop offset="1" stopColor="#f7ead2" />
        </linearGradient>
        <linearGradient id="wi-ivory-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9d4ae" />
          <stop offset="0.5" stopColor="#f8ebd4" />
          <stop offset="1" stopColor="#e9d4ae" />
        </linearGradient>
        <linearGradient id="wi-velvet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5e1f2c" />
          <stop offset="1" stopColor="#3a0f18" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Mandala (line-art lotus rosette, as on the printed invitation)             */
/* -------------------------------------------------------------------------- */

export function Mandala(props: SvgProps) {
  const outer = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const mid = Array.from({ length: 16 }, (_, i) => i * 22.5 + 11.25);
  const inner = Array.from({ length: 12 }, (_, i) => i * 30);
  const lotus = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        {outer.map((a) => (
          <g key={`o${a}`} transform={`rotate(${a})`}>
            <path d="M0,-40 C14,-56 15,-84 0,-97 C-15,-84 -14,-56 0,-40Z" strokeWidth="1.3" />
            <path d="M0,-48 C8,-60 8,-80 0,-89 C-8,-80 -8,-60 0,-48Z" strokeWidth="0.7" />
            <path d="M0,-52 V-84" strokeWidth="0.6" />
            <circle cy="-70" r="3.2" fill="currentColor" fillOpacity="0.5" stroke="none" />
          </g>
        ))}
        {mid.map((a) => (
          <g key={`m${a}`} transform={`rotate(${a})`}>
            <path d="M0,-36 C9,-46 9,-62 0,-72 C-9,-62 -9,-46 0,-36Z" fill="currentColor" fillOpacity="0.14" strokeWidth="0.9" />
            <circle cy="-98.5" r="1.6" fill="currentColor" stroke="none" />
          </g>
        ))}
        <circle r="36" strokeWidth="1.2" />
        <circle r="32" strokeWidth="0.6" strokeDasharray="1.5 2.5" />
        {inner.map((a) => (
          <path key={`i${a}`} transform={`rotate(${a})`} d="M0,-12 C6,-18 6,-26 0,-31 C-6,-26 -6,-18 0,-12Z" strokeWidth="0.8" fill="currentColor" fillOpacity="0.1" />
        ))}
        {lotus.map((a) => (
          <path key={`l${a}`} transform={`rotate(${a})`} d="M0,-5 C3,-7 3,-10 0,-12 C-3,-10 -3,-7 0,-5Z" fill="currentColor" fillOpacity="0.35" strokeWidth="0.5" />
        ))}
        <circle r="5" fill="currentColor" fillOpacity="0.6" stroke="none" />
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Brass diya with flickering flame                                           */
/* -------------------------------------------------------------------------- */

export function Diya({ className, ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 60 64" aria-hidden="true" className={`diya ${className ?? ""}`} {...props}>
      <circle className="diya__glow" cx="30" cy="22" r="24" fill="url(#wi-glow)" />
      <g className="diya__flame">
        <path d="M30,4 C36,15 38,24 30,32 C22,24 24,15 30,4Z" fill="url(#wi-flame)" />
        <path d="M30,15 C33,21 33,26 30,30 C27,26 27,21 30,15Z" fill="#fff6d0" opacity="0.9" />
      </g>
      <path d="M30,31 V36" stroke="#5a3a1c" strokeWidth="1.4" />
      <path d="M4,36 Q30,40 56,36 Q53,52 30,54 Q7,52 4,36Z" fill="url(#wi-brass)" />
      <path d="M4,36 Q30,40 56,36 Q30,33 4,36Z" fill="#f6dca0" />
      <path d="M12,44 Q30,48 48,44" stroke="#8e6a32" strokeWidth="0.8" fill="none" opacity="0.7" />
      <path d="M22,54 L19,60 H41 L38,54Z" fill="url(#wi-brass)" />
      <rect x="17" y="59.5" width="26" height="3" rx="1.5" fill="#8e6a32" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Marigold garlands                                                          */
/* -------------------------------------------------------------------------- */

type Pt = { x: number; y: number };

/** Points along a hanging swag (quadratic Bézier). */
function swag(x0: number, x1: number, y: number, depth: number, count: number): Pt[] {
  const cx = (x0 + x1) / 2;
  const cy = y + depth * 2;
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const u = 1 - t;
    return { x: r2(u * u * x0 + 2 * u * t * cx + t * t * x1), y: r2(u * u * y + 2 * u * t * cy + t * t * y) };
  });
}

function Marigold({ x, y, r, alt }: Pt & { r: number; alt: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={alt ? "url(#wi-marigold-y)" : "url(#wi-marigold)"} />
      <circle cx={x} cy={y} r={r * 0.62} fill="none" stroke={alt ? "#d0901f" : "#b8581a"} strokeWidth={r * 0.18} strokeDasharray={`${r * 0.25} ${r * 0.22}`} opacity="0.7" />
    </g>
  );
}

function Leaf({ x, y, angle, size = 1 }: Pt & { angle: number; size?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}
      d="M0,0 C4,-4 12,-4 18,0 C12,4 4,4 0,0Z"
      fill="#5f7a43"
      stroke="#3f5a2c"
      strokeWidth="0.5"
    />
  );
}

/** Repeating marigold swags across a band. viewBox width = swags × 100. */
export function GarlandSwags({ swags = 3, depth = 16, flowers = 15, r = 4.6, ...props }: SvgProps & { swags?: number; depth?: number; flowers?: number; r?: number }) {
  const w = swags * 100;
  const pts = Array.from({ length: swags }, (_, s) => swag(s * 100, s * 100 + 100, 6, depth, flowers));
  return (
    <svg viewBox={`0 0 ${w} ${depth * 1.6 + 30}`} preserveAspectRatio="none" aria-hidden="true" {...props}>
      {pts.map((row, s) => (
        <g key={s}>
          {row.map((p, i) => (
            <Marigold key={i} {...p} r={r} alt={(i + s) % 2 === 0} />
          ))}
        </g>
      ))}
      {Array.from({ length: swags + 1 }, (_, s) => (
        <g key={`k${s}`}>
          <Leaf x={s * 100} y={8} angle={110} size={0.7} />
          <Leaf x={s * 100} y={8} angle={70} size={0.7} />
          <circle cx={s * 100} cy={6} r={r * 1.15} fill="#c2485a" />
          <circle cx={s * 100} cy={6} r={r * 0.5} fill="#8e2a3a" />
          {/* short hanging drop */}
          {[0, 1, 2].map((k) => (
            <Marigold key={k} x={s * 100} y={6 + (k + 1) * r * 1.8} r={r * 0.85} alt={k % 2 === 1} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** A single swag drawn inside an existing SVG (for scene compositions). */
export function SwagGroup({ x0, x1, y, depth, count, r }: { x0: number; x1: number; y: number; depth: number; count: number; r: number }) {
  return (
    <g>
      {swag(x0, x1, y, depth, count).map((p, i) => (
        <Marigold key={i} {...p} r={r} alt={i % 2 === 0} />
      ))}
    </g>
  );
}

/** Vertical string of marigolds (toran ladi) drawn inside an existing SVG. */
export function StrandGroup({ x, y, count, r, bell = false }: { x: number; y: number; count: number; r: number; bell?: boolean }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + count * r * 1.9} stroke="#7a5224" strokeWidth="0.5" />
      {Array.from({ length: count }, (_, i) => (
        <Marigold key={i} x={x} y={r2(y + i * r * 1.9)} r={r} alt={i % 2 === 1} />
      ))}
      {bell ? (
        <path
          transform={`translate(${x} ${r2(y + count * r * 1.9)})`}
          d={`M0,0 C${r * 1.2},0 ${r * 1.2},${r * 1.6} ${r * 1.5},${r * 2.2} H${-r * 1.5} C${-r * 1.2},${r * 1.6} ${-r * 1.2},0 0,0Z`}
          fill="url(#wi-brass)"
        />
      ) : (
        <circle cx={x} cy={r2(y + count * r * 1.9)} r={r * 0.9} fill="#c2485a" />
      )}
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* Gold tassel (curtain tie-back)                                             */
/* -------------------------------------------------------------------------- */

export function Tassel(props: SvgProps) {
  const fringe = Array.from({ length: 11 }, (_, i) => i);
  return (
    <svg viewBox="0 0 30 110" aria-hidden="true" {...props}>
      <path d="M15,0 C8,10 22,16 15,26" stroke="url(#wi-gold)" strokeWidth="2.2" fill="none" />
      <circle cx="15" cy="32" r="7" fill="url(#wi-gold)" />
      <circle cx="15" cy="32" r="3" fill="#8e6a32" opacity="0.6" />
      <path d="M9,38 H21 L24,52 H6Z" fill="url(#wi-gold)" />
      <rect x="5" y="51" width="20" height="3" rx="1" fill="#8e6a32" />
      {fringe.map((i) => {
        const x = 6 + i * 1.8;
        return <path key={i} d={`M${r2(x)},54 Q${r2(x + (i - 5) * 0.3)},78 ${r2(x + (i - 5) * 0.9)},98`} stroke={i % 2 ? "#e2c27f" : "#a77f3e"} strokeWidth="1.3" fill="none" />;
      })}
      <path d="M4,98 Q15,104 26,98" stroke="#8e6a32" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Monogram ring                                                              */
/* -------------------------------------------------------------------------- */

export function MonogramRing(props: SvgProps) {
  const beads = Array.from({ length: 36 }, (_, i) => i * 10);
  const petals = Array.from({ length: 12 }, (_, i) => i * 30 + 15);
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" {...props}>
      <g fill="none" stroke="url(#wi-gold)">
        <circle r="92" strokeWidth="1.6" />
        <circle r="86" strokeWidth="0.7" />
        <circle r="70" strokeWidth="0.6" strokeDasharray="2 3" />
      </g>
      {beads.map((a) => (
        <circle key={a} cx="0" cy="-89" r="1.3" fill="#dcc08a" transform={`rotate(${a})`} />
      ))}
      {petals.map((a) => (
        <path key={a} transform={`rotate(${a})`} d="M0,-72 C4,-76 4,-81 0,-84 C-4,-81 -4,-76 0,-72Z" fill="#dcc08a" opacity="0.8" />
      ))}
      {[0, 180].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0,-90 C7,-98 7,-108 0,-112 C-7,-108 -7,-98 0,-90Z" fill="url(#wi-gold)" />
          <path d="M0,-91 C9,-94 16,-100 18,-106 C10,-104 4,-99 0,-91Z M0,-91 C-9,-94 -16,-100 -18,-106 C-10,-104 -4,-99 0,-91Z" fill="url(#wi-gold)" opacity="0.85" />
        </g>
      ))}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Dividers, lotus, corners                                                   */
/* -------------------------------------------------------------------------- */

export function LotusDivider(props: SvgProps) {
  return (
    <svg viewBox="0 0 240 30" aria-hidden="true" {...props}>
      <g fill="none" stroke="#bc9454" strokeLinecap="round">
        <path d="M8,18 H88" strokeWidth="0.8" />
        <path d="M152,18 H232" strokeWidth="0.8" />
        <path d="M96,18 C100,14 104,14 108,18 C104,22 100,22 96,18Z" fill="#bc9454" fillOpacity="0.5" strokeWidth="0.6" />
        <path d="M144,18 C140,14 136,14 132,18 C136,22 140,22 144,18Z" fill="#bc9454" fillOpacity="0.5" strokeWidth="0.6" />
      </g>
      <g transform="translate(120 22)">
        <path d="M0,0 C-5,-7 -4,-15 0,-20 C4,-15 5,-7 0,0Z" fill="#d99a9a" stroke="#bc9454" strokeWidth="0.7" />
        <path d="M0,0 C-8,-3 -13,-10 -13,-16 C-6,-13 -2,-7 0,0Z" fill="#e8b4ad" stroke="#bc9454" strokeWidth="0.7" />
        <path d="M0,0 C8,-3 13,-10 13,-16 C6,-13 2,-7 0,0Z" fill="#e8b4ad" stroke="#bc9454" strokeWidth="0.7" />
        <path d="M-15,0 Q0,5 15,0" fill="none" stroke="#bc9454" strokeWidth="0.8" />
      </g>
      <circle cx="4" cy="18" r="1.8" fill="#bc9454" />
      <circle cx="236" cy="18" r="1.8" fill="#bc9454" />
    </svg>
  );
}

export function Lotus(props: SvgProps) {
  return (
    <svg viewBox="-40 -34 80 40" aria-hidden="true" {...props}>
      <g stroke="#a77f3e" strokeWidth="0.8">
        <path d="M0,0 C-14,-4 -26,-14 -30,-24 C-18,-22 -6,-14 0,0Z" fill="#efc3b9" />
        <path d="M0,0 C14,-4 26,-14 30,-24 C18,-22 6,-14 0,0Z" fill="#efc3b9" />
        <path d="M0,0 C-10,-8 -14,-20 -11,-29 C-4,-23 0,-12 0,0Z" fill="#e3a49d" />
        <path d="M0,0 C10,-8 14,-20 11,-29 C4,-23 0,-12 0,0Z" fill="#e3a49d" />
        <path d="M0,0 C-6,-10 -5,-24 0,-32 C5,-24 6,-10 0,0Z" fill="#d98b8d" />
      </g>
      <path d="M-34,2 Q0,8 34,2" stroke="#5f7a43" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function CornerFlourish(props: SvgProps) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" {...props}>
      <path d="M4,56 V12 Q4,4 12,4 H56" strokeWidth="1.1" />
      <path d="M10,56 V18 Q10,10 18,10 H56" strokeWidth="0.6" />
      <path d="M10,10 C20,12 26,18 28,28 C18,26 12,20 10,10Z" fill="currentColor" fillOpacity="0.25" strokeWidth="0.8" />
      <path d="M20,10 C26,4 34,4 38,8" strokeWidth="0.8" />
      <path d="M10,20 C4,26 4,34 8,38" strokeWidth="0.8" />
      <circle cx="30" cy="30" r="2" fill="currentColor" stroke="none" />
      <circle cx="42" cy="9" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="9" cy="42" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Scalloped velvet valance with gold trim and tiny tassels. */
export function Valance(props: SvgProps) {
  return (
    <svg aria-hidden="true" preserveAspectRatio="none" {...props}>
      <defs>
        <pattern id="wi-scallop" width="64" height="64" patternUnits="userSpaceOnUse">
          <path d="M0,0 H64 V30 Q48,52 32,52 Q16,52 0,30Z" fill="url(#wi-velvet)" />
          <path d="M0,30 Q16,52 32,52 Q48,52 64,30" fill="none" stroke="#d9b66f" strokeWidth="2.2" />
          <path d="M0,24 Q16,44 32,44 Q48,44 64,24" fill="none" stroke="#bc9454" strokeWidth="0.8" opacity="0.7" />
          <path d="M0,6 H64" stroke="#d9b66f" strokeWidth="1.2" />
          <circle cx="32" cy="22" r="3" fill="#d9b66f" />
          <path d="M32,25 C28,28 36,28 32,25" stroke="#d9b66f" />
          <path d="M64,30 V40" stroke="#d9b66f" strokeWidth="1" />
          <path d="M61,40 H67 L66,50 H62Z" fill="#d9b66f" />
          <path d="M0,30 V40" stroke="#d9b66f" strokeWidth="1" />
          <path d="M-3,40 H3 L2,50 H-2Z" fill="#d9b66f" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#wi-scallop)" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Gold vine divider — draws itself in on scroll ([data-draw])                */
/* -------------------------------------------------------------------------- */

const VINE_LEAVES = [
  [128, 18, -30], [112, 24, 200], [96, 16, -20], [80, 24, 190], [62, 18, -35], [46, 22, 200], [30, 16, -25],
];

function VineHalf() {
  return (
    <g>
      <path className="draw-path" pathLength={1} d="M138,20 C122,10 110,30 94,20 C80,11 66,29 50,20 C38,13 26,24 18,18 C12,14 12,8 18,8 C23,8 23,14 19,15" fill="none" stroke="#bc9454" strokeWidth="1" strokeLinecap="round" />
      {VINE_LEAVES.map(([x, y, a]) => (
        <path key={`${x}${y}`} className="draw-fill" transform={`translate(${x} ${y}) rotate(${a})`} d="M0,0 C3,-3 8,-3 11,0 C8,3 3,3 0,0Z" fill="#cfae6c" opacity="0.85" />
      ))}
      <circle className="draw-fill" cx="104" cy="14" r="1.6" fill="#c2485a" />
      <circle className="draw-fill" cx="72" cy="27" r="1.4" fill="#e8892b" />
      <circle className="draw-fill" cx="40" cy="13" r="1.3" fill="#c2485a" />
    </g>
  );
}

export function VineDivider(props: SvgProps) {
  return (
    <svg viewBox="0 0 320 40" aria-hidden="true" {...props}>
      <VineHalf />
      <g transform="translate(320 0) scale(-1 1)">
        <VineHalf />
      </g>
      <g className="draw-fill" transform="translate(160 28)">
        <path d="M0,0 C-6,-8 -5,-18 0,-24 C5,-18 6,-8 0,0Z" fill="#e8b4ad" stroke="#bc9454" strokeWidth="0.8" />
        <path d="M0,0 C-9,-3 -15,-11 -16,-19 C-8,-15 -3,-8 0,0Z" fill="#efc3b9" stroke="#bc9454" strokeWidth="0.8" />
        <path d="M0,0 C9,-3 15,-11 16,-19 C8,-15 3,-8 0,0Z" fill="#efc3b9" stroke="#bc9454" strokeWidth="0.8" />
        <path d="M-20,1 Q0,7 20,1" stroke="#bc9454" strokeWidth="1" fill="none" />
        <circle cx="-24" cy="1" r="1.6" fill="#bc9454" />
        <circle cx="24" cy="1" r="1.6" fill="#bc9454" />
      </g>
    </svg>
  );
}
