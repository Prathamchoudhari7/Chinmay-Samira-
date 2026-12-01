/**
 * Jasmine varmala with red rose accents, drawn as a U hanging from the
 * shoulders (viewBox 100 × 140), in the flat cartoon style of the couple.
 * Deterministic (module-level geometry) so server and client match.
 */

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Points along the U: two cubic halves meeting at the bottom. */
function uPoints(n: number) {
  const seg = (p0: number[], p1: number[], p2: number[], p3: number[], t: number) => {
    const u = 1 - t;
    return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
  };
  const pts: number[][] = [];
  for (let i = 0; i <= n; i++) pts.push(seg([12, 8], [10, 78], [30, 122], [50, 122], i / n));
  for (let i = 1; i <= n; i++) pts.push(seg([50, 122], [70, 122], [90, 78], [88, 8], i / n));
  return pts.map(([x, y]) => [r2(x), r2(y)]);
}

const BUDS = uPoints(15);
const ROSE_AT = new Set([5, 10, 20, 25]);

function Rose({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#b3122e" stroke="#6e0a1c" strokeWidth="0.8" />
      <path d={`M${-r * 0.55},0 A${r * 0.55},${r * 0.55} 0 1 1 ${r * 0.2},${r * 0.45}`} fill="none" stroke="#e0485f" strokeWidth="1" />
      <circle r={r * 0.28} fill="#e0485f" />
    </g>
  );
}

export default function Varmala(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 140" aria-hidden="true" overflow="visible" {...props}>
      {/* soft shadow so it sits on the clothes */}
      <path d="M12,8 C10,78 30,122 50,122 C70,122 90,78 88,8" fill="none" stroke="rgb(40 20 10 / 0.18)" strokeWidth="13" transform="translate(1.5 2.5)" />
      {/* string of jasmine buds: two staggered rows */}
      {BUDS.map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x - 2.6} cy={y} rx="4.4" ry="3.8" fill="#fffdf4" stroke="#d6c9a6" strokeWidth="0.7" />
          <ellipse cx={x + 2.6} cy={y + 1.6} rx="4.4" ry="3.8" fill="#fbf6e6" stroke="#d6c9a6" strokeWidth="0.7" />
          <circle cx={x} cy={y + 0.6} r="1.1" fill="#e8d9a8" />
        </g>
      ))}
      {/* red rose accents with leaves */}
      {BUDS.map(([x, y], i) =>
        ROSE_AT.has(i) ? (
          <g key={`r${i}`}>
            <ellipse cx={x - 5} cy={y + 2} rx="3.2" ry="1.6" fill="#4f7d3a" transform={`rotate(-30 ${x - 5} ${y + 2})`} />
            <ellipse cx={x + 5} cy={y + 2} rx="3.2" ry="1.6" fill="#4f7d3a" transform={`rotate(30 ${x + 5} ${y + 2})`} />
            <Rose x={x} y={y} r={5.2} />
          </g>
        ) : null,
      )}
      {/* rose drop at the centre */}
      <path d="M50,124 V134" stroke="#f3ecd6" strokeWidth="3" />
      <ellipse cx="44" cy="126" rx="4" ry="2" fill="#4f7d3a" transform="rotate(-25 44 126)" />
      <ellipse cx="56" cy="126" rx="4" ry="2" fill="#4f7d3a" transform="rotate(25 56 126)" />
      <Rose x={50} y={124} r={7.5} />
      <Rose x={50} y={137} r={4.5} />
    </svg>
  );
}
