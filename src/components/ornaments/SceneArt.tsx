/**
 * Cusped arch crown with a marigold toran that tops the venue panel.
 * Purely ornamental — no real building (NICO HALL) is depicted.
 */

import { StrandGroup, SwagGroup } from "@/components/ornaments/Ornaments";

const r2 = (n: number) => Math.round(n * 100) / 100;

/* Semicircular cusped arch, 300 × 150 */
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
