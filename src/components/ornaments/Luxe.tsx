/**
 * Richer ornaments for the theatre and the closing page: velvet swag
 * valance, heavy tie-back tassels, flower clusters, corner bouquets, a
 * calligraphic flourish and petal sprites. Server-safe, deterministic.
 */

type SvgProps = React.SVGProps<SVGSVGElement>;
const r2 = (n: number) => Math.round(n * 100) / 100;
const GOLD = "#d9b66f";
const GOLD_DEEP = "#a77f3e";

/* -------------------------------------------------------------------------- */
/* Velvet swag valance with gold braid, fringe and jabot tassels              */
/* -------------------------------------------------------------------------- */

export function SwagValance(props: SvgProps) {
  return (
    <svg aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="wi-swag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a0a15" />
          <stop offset="0.45" stopColor="#7c1a2f" />
          <stop offset="0.8" stopColor="#5a1222" />
          <stop offset="1" stopColor="#3a0a15" />
        </linearGradient>
        <linearGradient id="wi-band" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a0610" />
          <stop offset="1" stopColor="#4a0e1c" />
        </linearGradient>
        <pattern id="wi-swag-tile" width="140" height="104" patternUnits="userSpaceOnUse">
          {/* swag */}
          <path d="M0,14 H140 C130,62 100,78 70,78 C40,78 10,62 0,14Z" fill="url(#wi-swag)" />
          <path d="M14,26 C32,56 108,56 126,26 M26,38 C46,62 94,62 114,38" stroke="#1c0309" strokeOpacity="0.45" strokeWidth="1.4" fill="none" />
          <path d="M20,30 C38,58 102,58 120,30" stroke="#ffb3c0" strokeOpacity="0.13" strokeWidth="2.2" fill="none" />
          {/* braid + fringe */}
          <path d="M0,14 C10,62 40,78 70,78 C100,78 130,62 140,14" stroke={GOLD} strokeWidth="3.2" fill="none" />
          <path d="M0,14 C10,62 40,78 70,78 C100,78 130,62 140,14" stroke="#7a5224" strokeWidth="0.8" strokeDasharray="2 3" fill="none" />
          <path transform="translate(0 6)" d="M2,12 C12,60 40,76 70,76 C100,76 128,60 138,12" stroke={GOLD} strokeWidth="9" strokeDasharray="1 1.8" fill="none" opacity="0.9" />
          {/* jabot tassel at the joint */}
          <path d="M0,16 V40" stroke={GOLD} strokeWidth="1.4" />
          <circle cx="0" cy="44" r="4.2" fill={GOLD} />
          <path d="M-4,48 H4 L6,58 H-6Z" fill={GOLD} />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M${-5 + i * 1.7},58 L${r2(-6 + i * 2)},${84 + (i % 2) * 3}`} stroke={i % 2 ? "#f0d391" : GOLD_DEEP} strokeWidth="1.2" />
          ))}
          <circle cx="0" cy="44" r="1.6" fill="#8e1f33" />
          <path d="M140,16 V40" stroke={GOLD} strokeWidth="1.4" />
          <circle cx="140" cy="44" r="4.2" fill={GOLD} />
          <path d="M136,48 H144 L146,58 H134Z" fill={GOLD} />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M${135 + i * 1.7},58 L${r2(134 + i * 2)},${84 + (i % 2) * 3}`} stroke={i % 2 ? "#f0d391" : GOLD_DEEP} strokeWidth="1.2" />
          ))}
          <circle cx="140" cy="44" r="1.6" fill="#8e1f33" />
        </pattern>
      </defs>
      <rect width="100%" height="104" fill="url(#wi-swag-tile)" />
      {/* embroidered pelmet band */}
      <rect width="100%" height="16" fill="url(#wi-band)" />
      <rect y="3" width="100%" height="1.2" fill={GOLD} />
      <rect y="12" width="100%" height="1.6" fill={GOLD} />
      <rect y="7.4" width="100%" height="1.2" fill={GOLD} opacity="0.55" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Heavy tie-back tassel                                                      */
/* -------------------------------------------------------------------------- */

export function RichTassel(props: SvgProps) {
  const fringe = Array.from({ length: 15 }, (_, i) => i);
  return (
    <svg viewBox="0 0 48 170" aria-hidden="true" {...props}>
      {/* twisted cords */}
      <path d="M24,0 C14,14 34,26 24,40 C16,50 30,56 24,64" stroke={GOLD} strokeWidth="3" fill="none" />
      <path d="M24,0 C14,14 34,26 24,40 C16,50 30,56 24,64" stroke="#7a5224" strokeWidth="3" strokeDasharray="1.2 2.4" fill="none" />
      {/* carved head */}
      <ellipse cx="24" cy="70" rx="7" ry="6" fill="url(#wi-gold)" />
      <rect x="15" y="75" width="18" height="4" rx="2" fill="#8e6a32" />
      <path d="M14,79 H34 C35,88 32,94 24,96 C16,94 13,88 14,79Z" fill="url(#wi-gold)" />
      <path d="M15.4,84 H32.6 M16,89 H32" stroke="#8e6a32" strokeWidth="0.8" />
      {[18, 24, 30].map((x) => (
        <circle key={x} cx={x} cy="86.6" r="1.3" fill="#8e1f33" />
      ))}
      <path d="M10,96 H38 L40,102 H8Z" fill="url(#wi-gold)" />
      {/* two layers of fringe */}
      {fringe.map((i) => {
        const x = 9 + i * 2.15;
        return <path key={`a${i}`} d={`M${r2(x)},102 Q${r2(x + (i - 7) * 0.4)},134 ${r2(x + (i - 7) * 0.9)},160`} stroke={i % 2 ? "#f0d391" : "#b88a40"} strokeWidth="1.6" fill="none" />;
      })}
      {fringe.slice(1, 14).map((i) => {
        const x = 10 + i * 2;
        return <path key={`b${i}`} d={`M${x},102 Q${r2(x + (i - 7) * 0.3)},122 ${r2(x + (i - 7) * 0.6)},140`} stroke="#d9b66f" strokeWidth="1.1" fill="none" opacity="0.9" />;
      })}
      <path d="M7,160 Q24,168 41,160" stroke="#8e6a32" strokeWidth="1.4" fill="none" />
      {[12, 24, 36].map((x) => (
        <circle key={x} cx={x} cy={x === 24 ? 166 : 163} r="1.8" fill="#8e1f33" />
      ))}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Flowers                                                                    */
/* -------------------------------------------------------------------------- */

function Rose({ x, y, r, color = "#b8263f" }: { x: number; y: number; r: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={color} />
      <circle r={r * 0.78} fill="#d23c55" />
      <path d={`M${-r * 0.55},0 C${-r * 0.4},${-r * 0.6} ${r * 0.4},${-r * 0.6} ${r * 0.5},0 C${r * 0.3},${r * 0.45} ${-r * 0.3},${r * 0.45} ${-r * 0.55},0Z`} fill="#e45a70" />
      <path d={`M${-r * 0.25},${-r * 0.1} q${r * 0.25},${-r * 0.3} ${r * 0.5},0`} stroke="#8e1f33" strokeWidth={r * 0.12} fill="none" />
    </g>
  );
}

function Marigold({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="url(#wi-marigold)" />
      <circle cx={x} cy={y} r={r * 0.62} fill="none" stroke="#b8581a" strokeWidth={r * 0.18} strokeDasharray={`${r * 0.25} ${r * 0.22}`} opacity="0.7" />
    </g>
  );
}

function Leaf({ x, y, a, s = 1, color = "#5f7a43" }: { x: number; y: number; a: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M0,0 C6,-6 18,-6 26,0 C18,6 6,6 0,0Z" fill={color} />
      <path d="M1,0 H24" stroke="#3f5a2c" strokeWidth="0.6" />
    </g>
  );
}

function Bud({ x, y, a }: { x: number; y: number; a: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d="M0,0 C-3,-4 -2,-9 0,-12 C2,-9 3,-4 0,0Z" fill="#fdf8ec" stroke="#e0d4b8" strokeWidth="0.4" />
    </g>
  );
}

/** Rose, lotus bud, marigold and jasmine cluster (for arch shoulders). */
export function FlowerCluster(props: SvgProps) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" {...props}>
      <Leaf x={60} y={40} a={160} s={1.4} />
      <Leaf x={60} y={40} a={20} s={1.4} color="#6f8f4e" />
      <Leaf x={58} y={44} a={110} s={1.1} color="#6f8f4e" />
      <Leaf x={62} y={44} a={70} s={1.1} />
      <g transform="translate(60 30)">
        <path d="M0,0 C-6,-8 -5,-18 0,-24 C5,-18 6,-8 0,0Z" fill="#efb3b0" stroke="#c98a8a" strokeWidth="0.6" />
        <path d="M0,0 C-10,-3 -15,-11 -15,-18 C-7,-15 -3,-8 0,0Z M0,0 C10,-3 15,-11 15,-18 C7,-15 3,-8 0,0Z" fill="#f6cbc4" stroke="#c98a8a" strokeWidth="0.6" />
      </g>
      <Rose x={44} y={44} r={11} />
      <Rose x={78} y={46} r={9} color="#a01f37" />
      <Marigold x={60} y={54} r={8} />
      <Marigold x={30} y={56} r={6} />
      <Marigold x={92} y={58} r={6} />
      {[[22, 46, -60], [98, 48, 60], [50, 66, 200], [70, 68, 160], [40, 62, 230]].map(([x, y, a]) => (
        <Bud key={`${x}${y}`} x={x} y={y} a={a} />
      ))}
      {[[16, 52], [104, 54], [60, 70]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="2" fill="#fdf8ec" stroke="#e0d4b8" strokeWidth="0.4" />
      ))}
    </svg>
  );
}

/** Corner bouquet with gold scrolls — rotate per corner. */
export function CornerBouquet(props: SvgProps) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" {...props}>
      <g fill="none" stroke="#bc9454" strokeLinecap="round">
        <path d="M6,90 V22 Q6,6 22,6 H90" strokeWidth="1.2" />
        <path d="M12,90 V26 Q12,12 26,12 H90" strokeWidth="0.6" />
        <path d="M30,14 C38,4 52,4 58,12 C52,10 46,12 44,18" strokeWidth="0.9" />
        <path d="M14,30 C4,38 4,52 12,58 C10,52 12,46 18,44" strokeWidth="0.9" />
        <circle cx="64" cy="10" r="1.6" fill="#bc9454" />
        <circle cx="10" cy="64" r="1.6" fill="#bc9454" />
      </g>
      <Leaf x={22} y={22} a={20} s={0.9} />
      <Leaf x={22} y={22} a={70} s={0.9} color="#6f8f4e" />
      <Rose x={22} y={22} r={8} />
      <Marigold x={36} y={18} r={5} />
      <Marigold x={18} y={36} r={5} />
      <Bud x={44} y={22} a={60} />
      <Bud x={22} y={44} a={150} />
      <circle cx="31" cy="30" r="2.2" fill="#fdf8ec" stroke="#e0d4b8" strokeWidth="0.4" />
    </svg>
  );
}

/** Calligraphic gold flourish for under the couple's names. */
export function NameFlourish(props: SvgProps) {
  return (
    <svg viewBox="0 0 260 30" aria-hidden="true" {...props}>
      <path className="draw-path" pathLength={1} d="M8,16 C40,4 80,26 118,15 M142,15 C180,26 220,4 252,16" stroke="#bc9454" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path className="draw-path" pathLength={1} d="M20,18 C30,22 38,22 44,18 M216,18 C222,22 230,22 240,18" stroke="#bc9454" strokeWidth="0.7" fill="none" strokeLinecap="round" />
      <g className="draw-fill" transform="translate(130 16)">
        <path d="M0,6 C-4,0 -3,-7 0,-11 C3,-7 4,0 0,6Z" fill="#e8b4ad" stroke="#bc9454" strokeWidth="0.7" />
        <path d="M0,6 C-7,4 -11,-2 -11,-7 C-5,-5 -2,0 0,6Z M0,6 C7,4 11,-2 11,-7 C5,-5 2,0 0,6Z" fill="#efc3b9" stroke="#bc9454" strokeWidth="0.7" />
        <circle cx="-16" cy="0" r="1.5" fill="#bc9454" />
        <circle cx="16" cy="0" r="1.5" fill="#bc9454" />
      </g>
    </svg>
  );
}

/** Rose / marigold petal for the opening shower (fill set by caller). */
export function PetalSprite({ fill }: { fill: string }) {
  return (
    <svg viewBox="0 0 12 16" aria-hidden="true" width="100%" height="100%">
      <path d="M6,0 C10,2 12,7 10,12 C9,14.6 7.4,16 6,16 C4.6,16 3,14.6 2,12 C0,7 2,2 6,0Z" fill={fill} />
      <path d="M6,2.4 C6.6,6 6.6,10 6,14" stroke="#000" strokeOpacity="0.12" strokeWidth="0.6" fill="none" />
    </svg>
  );
}
