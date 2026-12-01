/**
 * Chinmay & Samira — original hand-drawn SVG miniature characters.
 *
 * Drawn in the profile convention of Rajput/Pahari miniature painting.
 * Likeness cues are taken from the couple's reference photograph (kept
 * private in /reference): Samira's soft round face, long dark hair, bindi,
 * Maharashtrian nath and jhumkas; Chinmay's full trimmed beard, moustache,
 * thick brows and warm smile. Wedding attire is artistic.
 *
 * Every character is built from independent layers so the story scene can
 * animate them separately:
 *   .walker            whole figure (bob while walking)
 *   .drape             skirt / sherwani hem (sway while walking)
 *   .arm-hold / .arm-raise / .arm-rest   three arm poses (cross-faded)
 * Local coordinates: feet at (0, 0), facing +x. The groom is mirrored.
 *
 * Default markup is the FINAL pose (garlands exchanged, hands at rest), so
 * reduced-motion and no-JS visitors see the completed scene.
 */

import { COUPLE } from "@/components/art/coupleLayout";

const r2 = (n: number) => Math.round(n * 100) / 100;

const SKIN = { bride: "#e2ae8a", groom: "#d39b72", line: "#9a5f3f", shade: "#c98d6c" };
const GOLD = "#d4a64a";
const GOLD_LIGHT = "#ecc979";
const HAIR = "#23140e";
const PEARL = "#fbf6ea";

/* -------------------------------------------------------------------------- */
/* Garlands (varmala): jasmine, marigold and rose                             */
/* -------------------------------------------------------------------------- */

function garlandFlowers(rx: number, ry: number, count: number) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 - Math.PI / 2;
    return { x: r2(Math.cos(a) * rx), y: r2(Math.sin(a) * ry), kind: i % 3 };
  });
}

const HELD = garlandFlowers(6.2, 17.5, 22);
const WORN = garlandFlowers(5.6, 17, 21);

function GarlandLoop({ flowers, tassel = true }: { flowers: { x: number; y: number; kind: number }[]; tassel?: boolean }) {
  const bottom = flowers.reduce((m, f) => (f.y > m.y ? f : m), flowers[0]);
  return (
    <g>
      {flowers.map((f, i) =>
        f.kind === 0 ? (
          <g key={i}>
            <circle cx={f.x} cy={f.y} r="2.3" fill="url(#wi-marigold)" />
            <circle cx={f.x} cy={f.y} r="1" fill="#b8581a" opacity="0.6" />
          </g>
        ) : f.kind === 1 ? (
          <g key={i}>
            <circle cx={f.x} cy={f.y} r="1.9" fill={PEARL} stroke="#e2d6bb" strokeWidth="0.3" />
            <circle cx={f.x} cy={f.y} r="0.6" fill="#f2d98a" />
          </g>
        ) : (
          <g key={i}>
            <circle cx={f.x} cy={f.y} r="2.1" fill="#c2304a" />
            <path d={`M${f.x - 1},${f.y} q1,-1.2 2,0`} stroke="#8e1f33" strokeWidth="0.4" fill="none" />
          </g>
        ),
      )}
      {tassel && (
        <g transform={`translate(${bottom.x} ${bottom.y + 1.5})`}>
          <path d="M-1.8,0 L1.8,0 L1.2,5 L-1.2,5Z" fill={GOLD} />
          <circle cy="6.4" r="1.6" fill="#c2304a" />
          <path d="M-1.4,7.4 L-1.6,11 M0,7.8 L0,11.6 M1.4,7.4 L1.6,11" stroke={GOLD} strokeWidth="0.5" />
        </g>
      )}
    </g>
  );
}

/** A varmala held in the hands (scene coordinates set by the parent). */
export function HeldGarland({ className, x, y }: { className: string; x: number; y: number }) {
  return (
    <g className={className} transform={`translate(${x} ${y})`} opacity="0">
      <GarlandLoop flowers={HELD} />
    </g>
  );
}

/** A varmala worn around the neck (character-local coordinates). */
function WornGarland({ className }: { className: string }) {
  return (
    <g className={className} transform="translate(7 -137) rotate(-9)">
      <GarlandLoop flowers={WORN} />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* Small shared pieces                                                        */
/* -------------------------------------------------------------------------- */

/** Dotted string of pearls (mundavalya / nath). */
function Pearls({ d, w = 1.1 }: { d: string; w?: number }) {
  return <path d={d} fill="none" stroke={PEARL} strokeWidth={w} strokeLinecap="round" strokeDasharray="0.01 1.45" />;
}

function Eye({ y, brow = 0.8 }: { y: number; brow?: number }) {
  return (
    <g>
      <path d={`M4.2,${y} C6,${y - 1.9} 8.6,${y - 1.8} 10,${y} C8.4,${y + 1.2} 6,${y + 1.3} 4.2,${y}Z`} fill="#fffaf0" />
      <circle cx="7.9" cy={y - 0.25} r="1.05" fill="#1a0f0a" />
      <path d={`M3.6,${y + 0.2} C5.8,${y - 2.3} 8.9,${y - 2.1} 10.5,${y + 0.2}`} stroke="#1a0f0a" strokeWidth="0.75" fill="none" strokeLinecap="round" />
      <path d={`M3.4,${y - 3.4} C5.8,${y - 5.2} 8.6,${y - 5.1} 10.5,${y - 3.3}`} stroke={HAIR} strokeWidth={brow} fill="none" strokeLinecap="round" />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* Samira — Paithani saree                                                    */
/* -------------------------------------------------------------------------- */

const BUTTIS = [
  [-14, -80], [-6, -86], [4, -78], [-17, -52], [-8, -60], [2, -54], [12, -62], [-20, -26], [-10, -32], [0, -24], [10, -34], [20, -24],
];

function Bride({ final }: { final: boolean }) {
  const s = SKIN.bride;
  return (
    <g className="walker">
      {/* back foot */}
      <path d="M-4,-1.5 C-1,-3.6 4,-3.6 6,-1 L-4,0Z" fill={SKIN.shade} />
      <g className="drape">
        {/* Paithani skirt drape */}
        <path d="M-12.4,-105 C-15,-76 -21,-34 -25,-3 C-12,1 14,1 29,-3 C25,-30 21,-70 16.6,-105Z" fill="#8b1d47" />
        <path d="M-12.4,-105 C-15,-76 -21,-34 -25,-3 L-17,-2 C-13,-34 -9,-72 -7,-105Z" fill="#6a1035" opacity="0.75" />
        <path d="M-12.4,-105 H16.6" stroke={GOLD} strokeWidth="1.2" />
        <path d="M9,-92 L17,-4 M12,-93 L22,-4 M15,-94 L26.5,-4" stroke="#b0336a" strokeWidth="0.9" opacity="0.8" />
        <path d="M8,-92 L16,-4 M11.2,-93 L21,-4 M14.2,-94 L25.5,-4" stroke={GOLD} strokeWidth="0.35" opacity="0.7" />
        {BUTTIS.map(([x, y]) => (
          <path key={`${x}${y}`} d={`M${x},${y} l1,1.6 l-1,1.6 l-1,-1.6Z`} fill={GOLD} opacity="0.85" />
        ))}
        {/* zari border with green line and asawali motifs */}
        <path d="M-25,-3 C-12,1 14,1 29,-3 L28.2,-11 C14,-6.5 -12,-6.5 -24,-11Z" fill={GOLD} />
        <path d="M-24.5,-8.2 C-12,-4 14,-4 28.6,-8.2" stroke="#2f6b47" strokeWidth="1.3" fill="none" />
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={-20 + i * 5.6} cy={r2(-4.2 + Math.abs(i - 4) * -0.25)} r="0.8" fill="#8b1d47" />
        ))}
      </g>
      {/* front foot with alta */}
      <path d="M10,-1.8 C13,-4.2 19,-4.2 22.5,-1 L10,0Z" fill={s} />
      <path d="M10,0 L22.5,-0.4" stroke="#b8323a" strokeWidth="0.9" />
      <circle cx="20.5" cy="-2" r="0.6" fill={GOLD_LIGHT} />

      {/* midriff + blouse */}
      <path d="M-11,-99 C-13,-116 -12,-136 -8,-150 L9,-150 C13,-140 15,-128 13,-118 C12,-111 13,-105 15,-99Z" fill={s} />
      <path d="M-9,-150 L9,-150 C13,-143 16,-135 15,-127 C14,-123 12,-122 10,-122 L-10,-122 C-12,-130 -11,-142 -9,-150Z" fill="#2f6b47" />
      <path d="M-10,-122.3 L10.5,-122.3" stroke={GOLD} strokeWidth="1.1" />

      {/* pallu over the back shoulder */}
      <path d="M16,-104 C10,-114 0,-130 -11,-151 C-17,-148 -21,-132 -22.4,-110 C-23.6,-88 -23,-66 -21,-48 L-12.4,-50 C-12.6,-70 -11.6,-92 -4,-106 C4,-112 10,-110 16,-104Z" fill="#8b1d47" />
      <path d="M-23.1,-70 C-23.2,-62 -22.4,-54 -21,-48 L-12.4,-50 C-12.6,-56 -12.6,-63 -12.5,-70Z" fill={GOLD} />
      <path d="M-23.1,-70 L-12.5,-70 M-22.6,-55 L-12.5,-56" stroke="#2f6b47" strokeWidth="1" />
      <path d="M-20.2,-63 q1.6,-3 3.2,0 q-1.6,2.2 -3.2,0Z M-16.6,-63 q1.6,-3 3.2,0 q-1.6,2.2 -3.2,0Z" fill="#8b1d47" />
      <path d="M-21.6,-48.4 l0.8,3 M-19.4,-48.8 l0.6,3 M-17.2,-49.2 l0.5,3 M-15,-49.6 l0.4,3 M-12.8,-50 l0.3,3" stroke={GOLD} strokeWidth="0.6" />
      <path d="M16,-104 C10,-114 0,-130 -11,-151" stroke={GOLD} strokeWidth="2.2" fill="none" />
      <path d="M14.4,-102.4 C8.6,-112.6 -1.2,-128.4 -12,-149.6" stroke="#2f6b47" strokeWidth="0.7" fill="none" />

      {/* neck & jewellery */}
      <path d="M-4,-157.5 L3.5,-157.5 L5,-149 L-5,-149Z" fill={s} />
      <path d="M-4.6,-152.6 Q1,-149 6,-152.2" stroke={GOLD_LIGHT} strokeWidth="2" strokeDasharray="0.9 0.5" fill="none" />
      <path d="M-5,-150 Q1,-135.5 9.4,-149" stroke={GOLD} strokeWidth="0.9" fill="none" />
      <circle cx="2.4" cy="-137.6" r="1.7" fill={GOLD} />
      <circle cx="2.4" cy="-137.6" r="0.7" fill="#c2304a" />

      {/* arms: three poses */}
      <g className="arm-hold" opacity={final ? 0 : 1}>
        <path d="M-3,-149 C-5,-141 -3,-135 -1,-132 L6,-133 C7,-139 6,-145 4,-149Z" fill="#2f6b47" />
        <path d="M-1,-133 C-1,-126 1,-121 4,-119.5 C10,-118 16,-118.5 22,-119.5 L22.5,-115 C15,-114 7,-114 2,-116 C-3,-119 -3,-127 -1,-133Z" fill={s} />
        <path d="M14.6,-119 V-114.6 M16.2,-119.1 V-114.6 M17.8,-119.2 V-114.7" stroke="#2e8b57" strokeWidth="1.2" />
        <path d="M19.4,-119.4 V-114.8" stroke={GOLD_LIGHT} strokeWidth="1" />
        <path d="M22,-119.6 C25,-120.5 28,-119 28,-117 C28,-115.5 25,-114.5 22.5,-115Z" fill={s} />
        <path d="M23.5,-117.4 h3" stroke="#b8323a" strokeWidth="0.4" />
      </g>
      <g className="arm-raise" opacity="0">
        <path d="M-2,-150 C2,-154 8,-155 12,-153 L10,-146 C6,-146 2,-145 -1,-143Z" fill="#2f6b47" />
        <path d="M10,-153 C18,-158 26,-162 34,-164 L35,-159 C27,-157 19,-153 11,-146Z" fill={s} />
        <path d="M26,-161.6 L27.6,-156.8 M27.6,-162.2 L29.2,-157.4 M29.2,-162.7 L30.8,-157.9" stroke="#2e8b57" strokeWidth="1.2" />
        <path d="M34,-164.4 C37,-166 40,-164.6 40,-162.4 C40,-160.6 37,-159.4 35,-159.2Z" fill={s} />
      </g>
      <g className="arm-rest" opacity={final ? 1 : 0}>
        <path d="M-3,-149 C-5,-141 -3,-135 -1,-132 L6,-133 C7,-139 6,-145 4,-149Z" fill="#2f6b47" />
        <path d="M-1,-133 C0,-125 4,-121 8,-121 C12,-122 15,-126 16,-131 L19,-130 C18,-123 13,-117 7,-117 C1,-117 -3,-123 -1,-133Z" fill={s} />
        <path d="M13.2,-127 L16.6,-125 M12.6,-125.6 L16,-123.6" stroke="#2e8b57" strokeWidth="1.1" />
        <path d="M15.5,-131 C16.6,-137.5 19,-139.6 20.6,-137.6 L19.6,-128.2 L15.8,-128.6Z" fill={s} />
      </g>

      <WornGarland className="garland-worn" />

      {/* head */}
      <path d="M-14.6,-170.5 m-6.4,0 a6.4,6.4 0 1,0 12.8,0 a6.4,6.4 0 1,0 -12.8,0" fill={HAIR} />
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return <circle key={i} cx={r2(-14.6 + Math.cos(a) * 6.9)} cy={r2(-170.5 + Math.sin(a) * 6.9)} r="1.3" fill={PEARL} stroke="#e2d6bb" strokeWidth="0.25" />;
      })}
      <circle cx="-15.5" cy="-178.4" r="2.5" fill="#c2304a" />
      <path d="M-16.6,-178.6 q1,-1.4 2.2,0 q-1,1 -2.2,0" stroke="#8e1f33" strokeWidth="0.4" fill="none" />
      <path d="M-8,-175 C-8,-184 -1,-188 5,-186.5 C9,-185.5 10.5,-182 10.6,-178 L12.6,-172.6 C12.7,-171.9 12.2,-171.5 11.3,-171.3 C11.8,-170.2 11.7,-169.2 11.2,-168.6 C11.6,-167.6 11.3,-166.6 10.7,-166.2 C10.4,-163.6 8.6,-161.2 5.6,-160.4 C3.4,-159.8 1.6,-159.4 0,-157.8 L-5,-157 C-8.5,-161 -9,-168 -8,-175Z" fill={s} />
      <path d="M10.6,-178 L12.6,-172.6 C12.7,-171.9 12.2,-171.5 11.3,-171.3" stroke={SKIN.line} strokeWidth="0.35" fill="none" />
      <ellipse cx="6.2" cy="-169.6" rx="2.6" ry="1.5" fill="#ea8e8e" opacity="0.35" />
      {/* hair: soft side-parted sweep into an ambada bun */}
      <path d="M-9.8,-167 C-12.4,-180 -6,-190.6 3,-189.6 C8,-189 11,-186 11.4,-182.4 C8,-184.6 4,-185 0.5,-183.5 C-2.4,-182 -3.4,-178 -3.6,-174 C-4.2,-170 -5.6,-165 -7.6,-161.4Z" fill={HAIR} />
      <path d="M-6,-184 C-3,-186.6 1,-187.4 5,-187 M-7.4,-178 C-6,-182 -3,-184.4 1,-185" stroke="#4a2c1e" strokeWidth="0.5" fill="none" />
      {/* ear + jhumka */}
      <path d="M-3.2,-174 C-1.2,-174.5 0,-172 -0.6,-170 C-1.1,-168.4 -2.6,-168.6 -3.2,-169.6Z" fill={SKIN.shade} />
      <path d="M-1.9,-168.6 V-166.8" stroke={GOLD} strokeWidth="0.6" />
      <path d="M-4.2,-163.4 Q-1.9,-168 0.4,-163.4Z" fill={GOLD} />
      <path d="M-3.8,-162.8 v1 M-1.9,-162.8 v1.3 M0,-162.8 v1" stroke={PEARL} strokeWidth="0.6" strokeLinecap="round" />
      {/* face */}
      <Eye y={-177.4} />
      <circle cx="10.2" cy="-182.4" r="0.85" fill="#c2203a" />
      <path d="M10.6,-171.6 Q11.3,-171 10.4,-170.5" stroke={SKIN.line} strokeWidth="0.4" fill="none" />
      <path d="M9.2,-168.3 Q10.4,-167 11.5,-168" stroke="#9e2e3a" strokeWidth="0.65" fill="none" strokeLinecap="round" />
      <path d="M10,-167.6 Q10.9,-166.6 11.4,-167.7" fill="#c24a56" />
      {/* Maharashtrian nath */}
      <Pearls d="M11.4,-171.8 C13.9,-171.4 14.3,-168.6 12.2,-167.2" w={1.3} />
      <circle cx="13" cy="-170.2" r="0.6" fill="#c2203a" />
      <circle cx="12.4" cy="-168.4" r="0.45" fill="#2e8b57" />
      {/* mundavalya */}
      <Pearls d="M-1.6,-186 Q4,-185.4 9.8,-183.8" />
      <Pearls d="M1,-185 C0.4,-176 1.6,-166 2.4,-158" />
      <circle cx="2.4" cy="-157.4" r="0.8" fill={GOLD} />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* Chinmay — ivory sherwani, maroon pheta                                     */
/* -------------------------------------------------------------------------- */

function Groom({ final }: { final: boolean }) {
  const s = SKIN.groom;
  const IVORY = "#f6ecd8";
  const IVORY_SHADE = "#e6d5b2";
  const SEAM = "#c9a96c";
  const MAROON = "#8e2234";
  const buttons: [number, number][] = [[14.4, -150], [15.3, -140], [15.4, -130], [14.8, -120], [14.1, -110], [13.8, -101]];
  const butis: [number, number][] = [[-9, -84], [-1, -78], [7, -86], [-14, -64], [-5, -58], [4, -62], [13, -66], [-16, -48], [-6, -46], [5, -47], [16, -50], [-8, -120], [0, -132], [-6, -142]];
  const ruche = (x: number, w: number) => [10, 14, 18].map((y) => `M${x},-${y} q${w / 2},1.6 ${w},0`).join(" ");

  return (
    <g className="walker">
      {/* a gentle, upright lean gives the stance poise */}
      <g transform="rotate(-1.2)">
        {/* churidar with ruched ankles */}
        <path d="M-7.4,-44 C-7.8,-30 -7.8,-14 -7.4,-3 L-1.6,-3 C-1.4,-14 -1.2,-30 -0.8,-44Z" fill="#e7d9bb" />
        <path d={ruche(-7.4, 5.8)} stroke="#cdb98f" strokeWidth="0.5" fill="none" />
        <path d="M2,-44 C3,-30 4.6,-15 5.6,-3 L11.6,-3 C10.6,-15 9.4,-30 9,-44Z" fill="#f1e6cf" />
        <path d={ruche(5.6, 6)} stroke="#d6c39b" strokeWidth="0.5" fill="none" />
        {/* mojari with curled toes */}
        <path d="M-8.8,-3.4 H-1 Q3,-3.4 4.4,-0.6 L-8.8,0Z" fill={GOLD} />
        <path d="M4.4,-3.4 H12 Q16.4,-3.6 18.6,-0.8 Q20.6,-1.8 21,-3.8 Q21.4,-0.2 18.2,0.2 L4.4,0.2Z" fill={GOLD} />
        <path d="M6,-2.2 H12.6" stroke={MAROON} strokeWidth="0.8" />

        <g className="drape">
          {/* tailored achkan: fitted chest and waist, flared knee-length skirt */}
          <path d="M-11.5,-157 C-14.5,-150 -15.5,-138 -14.5,-124 C-13.8,-112 -12.6,-104 -12.8,-96 C-15,-80 -18.5,-62 -21,-40 C-8,-36.5 10,-36.5 23,-40 C20,-62 16.4,-80 14.4,-96 C14.6,-104 15.6,-112 16,-122 C16.6,-136 16.4,-148 13.5,-157Z" fill={IVORY} stroke={SEAM} strokeWidth="0.45" />
          <path d="M-11.5,-157 C-14.5,-150 -15.5,-138 -14.5,-124 C-13.8,-112 -12.6,-104 -12.8,-96 C-15,-80 -18.5,-62 -21,-40 L-13,-38.4 C-11,-60 -9,-80 -7,-96 C-6.6,-110 -6.4,-140 -6,-157Z" fill={IVORY_SHADE} opacity="0.7" />
          <path d="M-3,-92 C-5,-74 -7,-58 -8,-40 M6,-92 C8,-74 10,-58 12,-39" stroke="#dccaa3" strokeWidth="0.6" fill="none" />
          {/* waist seam */}
          <path d="M-12.8,-96 C-4,-94.4 6,-94.4 14.4,-96" stroke={GOLD} strokeWidth="1.1" fill="none" />
          {/* rich hem border with maroon line and motifs */}
          <path d="M-21,-40 C-8,-36.5 10,-36.5 23,-40 L22.2,-48 C10,-44.4 -8,-44.4 -20,-48Z" fill={GOLD} />
          <path d="M-20.5,-44 C-8,-40.6 10,-40.6 22.6,-44" stroke={MAROON} strokeWidth="0.7" fill="none" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={`M${-17 + i * 5.4},${r2(-45.6 + Math.abs(i - 3.5) * 0.1)} l1.2,1.6 l-1.2,1.6 l-1.2,-1.6Z`} fill={MAROON} />
          ))}
          {butis.map(([x, y]) => (
            <path key={`${x}${y}`} d={`M${x},${y} c1.5,-1.5 1.5,-3.4 0,-4.4 c-1.5,1 -1.5,2.9 0,4.4Z`} fill={GOLD} opacity="0.75" />
          ))}
          {/* gold front placket */}
          <path d="M12.8,-156 C15.2,-146 15.4,-132 14.6,-122 C13.8,-110 13.4,-102 13.6,-96 C15.4,-80 18.6,-62 21.4,-41" stroke={GOLD} strokeWidth="1.9" fill="none" />
        </g>
        {buttons.map(([x, y]) => (
          <circle key={y} cx={x} cy={y} r="1.05" fill={GOLD_LIGHT} stroke="#a77f3e" strokeWidth="0.3" />
        ))}
        {/* maroon pocket square, as in his photograph */}
        <path d="M7.6,-136.6 L10.6,-140.4 L12.2,-137.6 L12.6,-136.4Z" fill={MAROON} />
        <path d="M7.4,-136.4 H12.8" stroke={GOLD} strokeWidth="0.5" />

        {/* shela: draped across the chest, falling behind */}
        <path d="M-12,-152 C-17,-130 -18,-110 -17,-90 L-10.6,-92 C-11.2,-112 -10.4,-132 -7.6,-150Z" fill="#7a1f33" />
        <path d="M-17.2,-95 L-10.8,-96.6 M-17,-91.6 L-10.6,-93.2" stroke={GOLD} strokeWidth="1" />
        <path d="M-9,-158 C-4,-146 6,-126 15.8,-108 L12.4,-103 C3,-120 -6,-138 -13,-152Z" fill={MAROON} />
        <path d="M-9,-158 C-4,-146 6,-126 15.8,-108 M-13,-152 C-6,-138 3,-120 12.4,-103" stroke={GOLD} strokeWidth="0.9" fill="none" />

        {/* neck, embroidered bandhgala collar, pearl mala */}
        <path d="M-3.6,-169 L5,-169 L6,-163 L-3.6,-163Z" fill={s} />
        <path d="M-4.8,-164.6 L6.4,-164.6 L7,-157 L-4.8,-157Z" fill={IVORY} />
        <path d="M-4.8,-164.6 H6.4 M-4.8,-157.2 H7 M-4.8,-160.9 H6.7" stroke={GOLD} strokeWidth="0.7" />
        <Pearls d="M-3.6,-157 Q5,-134 13.2,-151" w={1.4} />
        <circle cx="5.4" cy="-140.6" r="1.8" fill="#2e8b57" stroke={GOLD} strokeWidth="0.6" />

        {/* arms: three poses */}
        <g className="arm-hold" opacity={final ? 0 : 1}>
          <path d="M-3.4,-155 C-5.4,-144 -4,-133 -1,-127 L7,-128 C8,-139 7.4,-149 5.4,-155Z" fill={IVORY} stroke={SEAM} strokeWidth="0.4" />
          <path d="M-1,-128 C2,-122 11,-122 20.5,-123.6 L21,-118 C11,-116.8 2,-117.2 -2.4,-121Z" fill={IVORY} stroke={SEAM} strokeWidth="0.4" />
          <path d="M17.6,-123.4 L18,-118 M19.4,-123.6 L19.8,-118.2" stroke={GOLD} strokeWidth="1.2" />
          <path d="M20.6,-123.8 C24,-124.6 27,-123 27,-121 C27,-119.4 24,-118.6 21,-118.8Z" fill={s} />
        </g>
        <g className="arm-raise" opacity="0">
          <path d="M-2,-157 C2,-161 8,-162 12,-160 L10,-152 C6,-152 2,-151 -1,-149Z" fill={IVORY} stroke={SEAM} strokeWidth="0.4" />
          <path d="M10,-160 C18,-165 26,-169 34,-171 L35,-166 C27,-164 19,-160 11,-152Z" fill={IVORY} stroke={SEAM} strokeWidth="0.4" />
          <path d="M30.4,-170.2 L31.8,-165.4 M32,-170.6 L33.4,-165.8" stroke={GOLD} strokeWidth="1.2" />
          <path d="M34.6,-171.2 C37.6,-172.8 40.6,-171.4 40.6,-169.2 C40.6,-167.4 37.6,-166.2 35.6,-166Z" fill={s} />
        </g>
        <g className="arm-rest" opacity={final ? 1 : 0}>
          <path d="M-3.4,-155 C-5.4,-144 -4,-133 -1,-127 L7,-128 C8,-139 7.4,-149 5.4,-155Z" fill={IVORY} stroke={SEAM} strokeWidth="0.4" />
          <path d="M-1,-128 C0,-122 5,-119.6 9.4,-120.4 C13.2,-121.4 15.4,-125.4 16.4,-131 L19.6,-130.4 C18.8,-122.8 14.4,-117 8.4,-116.6 C2.6,-116.4 -2.4,-121 -1,-128Z" fill={IVORY} stroke={SEAM} strokeWidth="0.4" />
          <path d="M15.6,-128 L19.2,-127.2 M15.2,-126.4 L18.8,-125.6" stroke={GOLD} strokeWidth="1.1" />
          {/* palms joined in namaste */}
          <path d="M16.2,-131.4 C16.8,-137 18.4,-141 20.6,-141.8 C21.6,-139 21.2,-134 20,-130.2Z" fill={s} />
          <path d="M18.4,-131.4 C18.6,-135 19.4,-138.4 20.4,-140.6" stroke={SKIN.line} strokeWidth="0.35" fill="none" />
        </g>

        <WornGarland className="garland-worn" />

        <g transform="translate(0 -2)">
          {/* shemla (pheta tail) */}
          <path d="M-11,-192.5 C-14.4,-182 -15.6,-172 -15,-160 L-10.2,-160.6 C-10.6,-172 -9.6,-182 -7,-192.5Z" fill={MAROON} />
          <path d="M-15,-163 L-10.3,-163.6 M-15,-160.4 L-10.2,-161" stroke={GOLD} strokeWidth="1" />
          {/* head */}
          <path d="M-8.5,-184 C-8.5,-194 -1,-198 5.5,-196.5 C9.5,-195.4 11,-192 11.2,-187.5 L13.3,-181.6 C13.4,-180.9 12.9,-180.4 12,-180.2 C12.5,-179 12.4,-178 11.9,-177.3 C12.3,-176.3 12,-175.3 11.4,-174.8 C11.2,-172.5 9.5,-169.8 6.5,-168.8 C4,-168 2,-167.5 0,-166 L-5,-165.5 C-9,-170 -9.5,-177 -8.5,-184Z" fill={s} />
          <path d="M11.2,-187.5 L13.3,-181.6 C13.4,-180.9 12.9,-180.4 12,-180.2" stroke={SKIN.line} strokeWidth="0.35" fill="none" />
          {/* neat hair at nape and temple, trimmed beard, moustache, smile */}
          <path d="M-8.2,-184 C-9,-178 -8.4,-171 -5.4,-166.4 L-2.8,-167 C-4,-172 -4,-178 -3.2,-182.4Z" fill="#2e1b13" />
          <path d="M-3.2,-182 C-3.4,-176.4 -2.4,-172 0.4,-169.2 C3,-167.4 6.8,-167.2 9.4,-168.4 C11.4,-169.4 12.2,-171.4 12.3,-174 L10.8,-175.6 C10.2,-174.8 8.8,-174.4 7,-174.6 C4.2,-175 2,-177 0.6,-179.8 C0,-181.2 -0.8,-182.2 -1.6,-182.6Z" fill="#2e1b13" />
          <path d="M-1.6,-180.6 C0,-177.4 2.6,-175.4 6,-175" stroke="#4a2e20" strokeWidth="0.4" fill="none" />
          <path d="M7.8,-178.6 C9.5,-179.7 11.8,-179.5 12.9,-178.3 C11.7,-177.8 10,-177.7 8.4,-178Z" fill="#2e1b13" />
          <path d="M9.4,-177.2 Q11.2,-174.6 12.8,-177 Q11.1,-176.3 9.4,-177.2Z" fill="#fffaf0" />
          <path d="M9.2,-177.3 Q11.2,-174.2 13,-177.1" stroke="#8e3a3a" strokeWidth="0.45" fill="none" />
          <path d="M-2.8,-185 C-1,-185.6 0.2,-183 -0.4,-181 C-0.8,-179.4 -2.2,-179.4 -2.8,-180.4Z" fill={SKIN.shade} />
          <path d="M-1.4,-179.4 V-177.8" stroke={GOLD} strokeWidth="0.6" />
          <circle cx="-1.4" cy="-177.2" r="0.7" fill={GOLD_LIGHT} />
          <Eye y={-186.6} brow={1.25} />
          <ellipse cx="6.4" cy="-179.6" rx="2.2" ry="1.2" fill="#d77d6c" opacity="0.22" />
          <path d="M11.3,-181.2 Q12,-180.6 11.1,-180" stroke={SKIN.line} strokeWidth="0.4" fill="none" />
          <path d="M5.8,-195.2 C8.2,-195.8 10.6,-194.6 11.4,-193 C9.4,-193.6 7.6,-193.8 5.8,-193.4Z" fill="#2e1b13" />
          {/* Maharashtrian pheta: layered maroon folds with zari, turra, sarpech */}
          <path d="M-11.6,-189 C-14.6,-200 -9,-211.5 2.5,-212 C12,-212.4 16.6,-205.6 15.6,-196.4 C15,-193.6 13,-192.4 11.2,-192.4 C6,-194.4 -4.4,-193.8 -11.6,-189Z" fill={MAROON} />
          <path d="M-12,-196 C-6,-198.4 2,-199 9,-198 L15.4,-197 C13,-201 8,-203.4 2,-203.6 C-4,-203.4 -9,-201 -12.4,-199Z" fill="#a52a3f" opacity="0.8" />
          <path d="M-11.4,-194.6 C-4,-198.6 6.4,-199.6 15.4,-197.6 M-10.6,-200.4 C-3,-204.4 6.6,-205.2 15.4,-202.8 M-8,-205.8 C-1,-209.4 7.4,-209.4 13.6,-207" stroke={GOLD} strokeWidth="1.25" fill="none" />
          <path d="M-11.2,-191.4 C-4,-195.4 6,-196.2 13,-194.6" stroke={GOLD_LIGHT} strokeWidth="0.6" strokeDasharray="1 1" fill="none" />
          <path d="M11.2,-192.4 C13.2,-196 14.2,-201 13.4,-206 M-2,-211.6 C-6,-206 -9,-199 -11,-191" stroke="#6e1424" strokeWidth="0.7" fill="none" />
          <path d="M-6,-210 C-11,-218 -6,-224 -1.4,-219.6 C1,-223.4 6,-221 4,-213.6Z" fill={GOLD} />
          <path d="M-5,-211.4 L-6.6,-217.4 M-2.4,-212 L-2.6,-218.8 M0.6,-212.4 L2,-218.6" stroke="#a77f3e" strokeWidth="0.5" />
          <path d="M11.4,-206.8 C10.6,-212.6 7.4,-216.8 2.6,-218.6 C6.4,-215.4 9,-211.4 9.8,-206.4Z" fill="#fbf6ea" stroke={GOLD} strokeWidth="0.4" />
          <path d="M10.6,-207 C9.4,-211.6 6.6,-215.4 3.4,-217.6" stroke={GOLD} strokeWidth="0.35" fill="none" />
          <circle cx="12.2" cy="-205.4" r="2.1" fill={GOLD} />
          <circle cx="12.2" cy="-205.4" r="0.9" fill="#c2203a" />
          <Pearls d="M12.4,-203.4 C13.6,-200.6 14.6,-198.6 15.2,-196.6" w={1} />
          {/* mundavalya */}
          <Pearls d="M-0.4,-193.6 Q5.6,-193.4 10.8,-191.6" />
          <Pearls d="M1.6,-193 C1,-184 2,-175 2.8,-166" />
          <circle cx="2.8" cy="-165.4" r="0.8" fill={GOLD} />
        </g>
      </g>
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* The couple, placed in a 400 × 500 scene                                    */
/* -------------------------------------------------------------------------- */


/**
 * Both characters, always rendered in the completed pose. With `story`, the
 * hidden held garlands are included so the story animation can stage the
 * entrance and exchange from this final state.
 */
export function CoupleCast({ story = false, scale = 1 }: { story?: boolean; scale?: number }) {
  const final = true;
  const { ground, brideX, groomX, brideHeld, groomHeld } = COUPLE;
  return (
    <g className="cast" transform={scale === 1 ? undefined : `translate(200 ${ground}) scale(${scale}) translate(-200 ${-ground})`}>
      <ellipse cx="200" cy={ground + 1} rx="70" ry="5" fill="#7a5224" opacity="0.14" className="cast-shadow" />
      <g className="cast-groom" transform={`translate(${groomX} ${ground})`}>
        <g transform="scale(-1 1)">
          <Groom final={final} />
        </g>
      </g>
      <g className="cast-bride" transform={`translate(${brideX} ${ground})`}>
        <Bride final={final} />
      </g>
      {story && (
        <>
          <HeldGarland className="held-bride" x={brideHeld.x} y={brideHeld.y} />
          <HeldGarland className="held-groom" x={groomHeld.x} y={groomHeld.y} />
        </>
      )}
    </g>
  );
}
