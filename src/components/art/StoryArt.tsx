/**
 * The wedding-story painting (Scene 03), drawn as layered SVG in the manner
 * of a miniature painting: pastel sky, hills with a hill-top temple, ivory
 * palace wings, a warm courtyard and an ivory-and-gold mandap dressed in
 * jasmine and marigold. Two layers:
 *   StoryBackdrop — sky + hills (parallax; viewBox has 25-unit bleed)
 *   StorySet      — architecture, mandap, lamps, floor (static, 400 × 500)
 */

const r2 = (n: number) => Math.round(n * 100) / 100;
const GOLD = "#d4a64a";

export type Kind = "marigold" | "jasmine" | "rose";

function Bloom({ x, y, r, kind }: { x: number; y: number; r: number; kind: Kind }) {
  if (kind === "jasmine") {
    return (
      <g>
        <circle cx={x} cy={y} r={r * 0.85} fill="#fdf8ec" stroke="#e5dabf" strokeWidth="0.3" />
        <circle cx={x} cy={y} r={r * 0.28} fill="#f2d98a" />
      </g>
    );
  }
  if (kind === "rose") {
    return <circle cx={x} cy={y} r={r * 0.9} fill="#c2304a" />;
  }
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="url(#wi-marigold)" />
      <circle cx={x} cy={y} r={r * 0.45} fill="#b8581a" opacity="0.5" />
    </g>
  );
}

function swagPoints(x0: number, x1: number, y: number, depth: number, count: number) {
  const cx = (x0 + x1) / 2;
  const cy = y + depth * 2;
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const u = 1 - t;
    return { x: r2(u * u * x0 + 2 * u * t * cx + t * t * x1), y: r2(u * u * y + 2 * u * t * cy + t * t * y) };
  });
}

export function Swag({ x0, x1, y, depth, count, r, kinds }: { x0: number; x1: number; y: number; depth: number; count: number; r: number; kinds: Kind[] }) {
  return (
    <g>
      {swagPoints(x0, x1, y, depth, count).map((p, i) => (
        <Bloom key={i} {...p} r={r} kind={kinds[i % kinds.length]} />
      ))}
    </g>
  );
}

/** Hanging strand (ladi) that sways gently via CSS while on screen. */
export function Strand({ x, y, count, r, kinds, delay }: { x: number; y: number; count: number; r: number; kinds: Kind[]; delay: number }) {
  const step = r * 1.85;
  return (
    <g className="sway" style={{ animationDelay: `${delay}s` }}>
      <line x1={x} y1={y} x2={x} y2={r2(y + count * step)} stroke="#8e6a32" strokeWidth="0.4" />
      {Array.from({ length: count }, (_, i) => (
        <Bloom key={i} x={x} y={r2(y + i * step)} r={r} kind={kinds[i % kinds.length]} />
      ))}
      <path transform={`translate(${x} ${r2(y + count * step)})`} d={`M0,0 C${r},0 ${r},${r * 1.4} ${r * 1.3},${r * 2} H${-r * 1.3} C${-r},${r * 1.4} ${-r},0 0,0Z`} fill="url(#wi-brass)" />
    </g>
  );
}

function Tree({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <rect x={x - 0.8} y={y} width="1.6" height={r * 1.2} fill="#6b5640" />
      <circle cx={x} cy={y - r * 0.2} r={r} fill="#748259" />
      <circle cx={x - r * 0.3} cy={y - r * 0.5} r={r * 0.15} fill="#93a073" />
      <circle cx={x + r * 0.35} cy={y - r * 0.1} r={r * 0.13} fill="#93a073" />
      <circle cx={x - r * 0.1} cy={y + r * 0.3} r={r * 0.12} fill="#93a073" />
    </g>
  );
}

function Cypress({ x, y, h }: { x: number; y: number; h: number }) {
  return <path d={`M${x},${y} C${x - h * 0.16},${y - h * 0.4} ${x - h * 0.1},${y - h * 0.8} ${x},${y - h} C${x + h * 0.1},${y - h * 0.8} ${x + h * 0.16},${y - h * 0.4} ${x},${y}Z`} fill="#6a7a50" />;
}

/* -------------------------------------------------------------------------- */

export function StoryBackdrop() {
  return (
    <svg viewBox="0 -25 400 550" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect x="0" y="-25" width="400" height="550" fill="url(#wi-pastel)" />
      <circle cx="200" cy="236" r="150" fill="url(#wi-glow)" opacity="0.75" />
      <circle cx="200" cy="240" r="24" fill="#fbe6b4" opacity="0.8" />
      <g transform="translate(200 240)" stroke="#fbe3b0" strokeWidth="9" opacity="0.32">
        {Array.from({ length: 14 }, (_, i) => (
          <line key={i} x1="0" y1="0" x2="0" y2="-260" transform={`rotate(${-78 + i * 12})`} />
        ))}
      </g>
      {/* watercolour clouds */}
      <g fill="#fffaf2" opacity="0.6">
        <ellipse cx="74" cy="116" rx="44" ry="8" />
        <ellipse cx="104" cy="108" rx="26" ry="7" />
        <ellipse cx="318" cy="96" rx="40" ry="7" />
        <ellipse cx="292" cy="104" rx="22" ry="5" />
      </g>
      <g fill="#f1c7c0" opacity="0.28">
        <ellipse cx="90" cy="124" rx="40" ry="4" />
        <ellipse cx="312" cy="106" rx="34" ry="3.5" />
      </g>
      <g fill="none" stroke="#8a6f5a" strokeWidth="0.9" strokeLinecap="round" opacity="0.5">
        <path d="M246,150 q4,-3 8,0 q4,-3 8,0" />
        <path d="M266,162 q3,-2.4 6,0 q3,-2.4 6,0" />
        <path d="M150,140 q3,-2.4 6,0 q3,-2.4 6,0" />
      </g>
      {/* far hills with hill-top temple */}
      <path d="M0,262 C50,238 96,232 140,246 C182,226 226,220 270,236 C312,222 356,230 400,246 V525 H0Z" fill="#d6d6b9" />
      <g fill="#b9b596">
        <rect x="318" y="216" width="18" height="12" />
        <path d="M319.5,217 C321,204 324,196 327,188 C330,196 333,204 334.5,217Z" />
        <circle cx="327" cy="186" r="1.8" />
        <path d="M327,185 V176 L333,178.4 L327,180.8" stroke="#b9b596" strokeWidth="0.7" fill="#d98a8a" />
      </g>
      <g fill="#c4c2a2">
        <path d="M40,244 V232 H46 V236 H52 V230 H58 V236 H64 V232 H70 V246Z" />
        <path d="M50,230 q4,-8 8,0Z" />
      </g>
      <path d="M0,292 C46,270 104,278 150,284 C214,274 280,264 400,286 V525 H0Z" fill="#b6bf98" />
      {[[16, 286, 9], [34, 282, 11], [56, 286, 8], [338, 278, 10], [360, 276, 12], [384, 280, 9]].map(([x, y, r]) => (
        <Tree key={x} x={x} y={y} r={r} />
      ))}
      <Cypress x={300} y={286} h={30} />
      <Cypress x={92} y={290} h={26} />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */

function PalaceWing({ flip = false }: { flip?: boolean }) {
  const windows = [22, 52, 82];
  return (
    <g transform={flip ? "translate(400 0) scale(-1 1)" : undefined}>
      {/* chhatri */}
      <path d="M14,236 q16,-28 32,0Z" fill="#f3e6c9" stroke={GOLD} strokeWidth="0.8" />
      <circle cx="30" cy="205" r="2" fill={GOLD} />
      <path d="M16,236 V256 M44,236 V256 M30,236 V256" stroke="#e0caa0" strokeWidth="2.4" />
      <rect x="10" y="234" width="40" height="4" fill="#ead8b3" />
      {/* wing */}
      <rect x="0" y="256" width="116" height="98" fill="#f2e4c6" />
      <rect x="0" y="256" width="116" height="98" fill="url(#wi-ivory-wall)" opacity="0.6" />
      <path d="M0,256 H116 M0,262 H116 M0,330 H116" stroke={GOLD} strokeWidth="0.7" opacity="0.8" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${i * 10},256 v-5 h5 v5`} fill="#ead8b3" stroke="#d9c49c" strokeWidth="0.4" />
      ))}
      {windows.map((x) => (
        <g key={x}>
          <path d={`M${x},322 V292 C${x},282 ${x + 7},276 ${x + 9},274 C${x + 11},276 ${x + 18},282 ${x + 18},292 V322Z`} fill="#8a5d4a" opacity="0.55" />
          <path d={`M${x},322 V292 C${x},282 ${x + 7},276 ${x + 9},274 C${x + 11},276 ${x + 18},282 ${x + 18},292 V322`} fill="none" stroke={GOLD} strokeWidth="0.9" />
          <rect x={x - 2} y="322" width="22" height="3" fill="#dcc08a" />
        </g>
      ))}
    </g>
  );
}

function Samai({ x, y }: { x: number; y: number }) {
  const flames = [-10, -5, 0, 5, 10];
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cy="-66" r="22" fill="url(#wi-glow)" className="diya__glow" />
      <path d="M-9,0 Q0,-8 9,0Z" fill="url(#wi-brass)" />
      <rect x="-1.6" y="-56" width="3.2" height="52" fill="url(#wi-brass)" />
      {[-48, -36, -24, -12].map((ry) => (
        <ellipse key={ry} cy={ry} rx="3.6" ry="1.4" fill="#c08a3e" />
      ))}
      <path d="M-13,-58 Q0,-52 13,-58 L11,-62 Q0,-58 -11,-62Z" fill="url(#wi-brass)" />
      {flames.map((fx) => (
        <path key={fx} className="diya__flame" d={`M${fx},-61 C${fx + 2},-65 ${fx + 1.6},-68 ${fx},-71 C${fx - 1.6},-68 ${fx - 2},-65 ${fx},-61Z`} fill="url(#wi-flame)" />
      ))}
      <path d="M-3,-62 Q0,-74 3,-62" fill="url(#wi-brass)" />
      <path d="M0,-74 C3,-79 1,-84 0,-86 C-1,-84 -3,-79 0,-74Z" fill="url(#wi-brass)" />
    </g>
  );
}

function BananaLeaves({ x, flip = false }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 436) ${flip ? "scale(-1 1)" : ""}`}>
      <path d="M0,0 C-10,-30 -26,-56 -40,-70 C-30,-46 -18,-22 -4,0Z" fill="#6f8f4e" />
      <path d="M-2,-1 C-12,-28 -24,-50 -38,-67" stroke="#4f6c36" strokeWidth="0.8" fill="none" />
      <path d="M2,0 C-2,-34 -8,-64 -18,-86 C-8,-62 0,-34 6,0Z" fill="#7d9c58" />
      <path d="M4,-1 C0,-32 -6,-60 -16,-83" stroke="#4f6c36" strokeWidth="0.8" fill="none" />
      <path d="M6,0 C14,-20 24,-36 34,-44 C26,-28 18,-12 12,0Z" fill="#5f8044" />
    </g>
  );
}

const PETALS = [
  [70, 470, 20], [96, 486, 70], [130, 476, 140], [160, 492, 30], [244, 488, 110], [276, 474, 50], [306, 490, 160], [334, 472, 90], [190, 478, 60], [214, 494, 150],
];

export function StorySet() {
  const wrap: Kind[] = ["marigold", "jasmine"];
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <PalaceWing />
      <PalaceWing flip />

      {/* courtyard */}
      <rect x="0" y="352" width="400" height="148" fill="url(#wi-floor)" />
      <g stroke={GOLD} strokeWidth="0.5" opacity="0.35">
        {Array.from({ length: 13 }, (_, i) => (
          <line key={i} x1="200" y1="352" x2={-400 + i * 100} y2="500" />
        ))}
        {[360, 372, 388, 410].map((y) => (
          <line key={y} x1="0" y1={y} x2="400" y2={y} />
        ))}
      </g>
      {PETALS.map(([x, y, a]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="2.6" ry="1.4" transform={`rotate(${a} ${x} ${y})`} fill={a % 20 === 0 ? "#c2485a" : "#e8892b"} opacity="0.8" />
      ))}

      {/* back pillars */}
      {[118, 282].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="186" width="8" height="250" fill="#ead9b6" />
          {[220, 300, 380].map((y) => (
            <rect key={y} x={x - 5} y={y} width="10" height="3" fill="#dcc08a" />
          ))}
        </g>
      ))}

      {/* platform */}
      <path d="M44,436 H356 L370,454 H30Z" fill="#f4e7cb" />
      <path d="M44,436 H356" stroke={GOLD} strokeWidth="1" />
      <rect x="30" y="454" width="340" height="14" fill="#e5cc9c" />
      <path d="M30,454 H370 M30,468 H370" stroke="#b9934f" strokeWidth="0.8" />
      {Array.from({ length: 17 }, (_, i) => (
        <circle key={i} cx={40 + i * 20} cy="461" r="2" fill="none" stroke="#b9934f" strokeWidth="0.6" />
      ))}
      <g transform="translate(200 484) scale(1 0.28)">
        <circle r="62" fill="none" stroke="#c2485a" strokeWidth="5" opacity="0.8" />
        <circle r="50" fill="none" stroke="#e8892b" strokeWidth="7" strokeDasharray="11 6" />
        <circle r="34" fill="none" stroke={GOLD} strokeWidth="3" />
        <circle r="16" fill="#f2b33d" />
      </g>

      {/* dome canopy */}
      <path d="M68,170 C90,112 148,82 200,76 C252,82 310,112 332,170Z" fill="#f6ead2" />
      <path d="M68,170 C90,112 148,82 200,76 C252,82 310,112 332,170" fill="none" stroke={GOLD} strokeWidth="1.6" />
      <g stroke={GOLD} strokeWidth="0.6" fill="none" opacity="0.7">
        <path d="M200,76 V170 M200,76 C172,98 154,132 150,170 M200,76 C228,98 246,132 250,170 M200,76 C150,92 112,126 104,170 M200,76 C250,92 288,126 296,170" />
      </g>
      <path d="M84,150 Q200,128 316,150" stroke="#9b2335" strokeWidth="2.4" fill="none" />
      <path d="M84,150 Q200,128 316,150" stroke={GOLD} strokeWidth="0.6" fill="none" strokeDasharray="2 2" />
      <g transform="translate(200 74)">
        <path d="M-6,0 C-8,-6 -6,-11 0,-12 C6,-11 8,-6 6,0Z" fill="url(#wi-gold)" />
        <circle cy="-14" r="2.6" fill="url(#wi-gold)" />
        <path d="M0,-16 V-24" stroke={GOLD} strokeWidth="1" />
      </g>
      {[52, 348].map((x) => (
        <g key={x}>
          <path d={`M${x - 14},170 q14,-26 28,0Z`} fill="#f3e6c9" stroke={GOLD} strokeWidth="0.8" />
          <circle cx={x} cy="142" r="1.8" fill={GOLD} />
        </g>
      ))}
      {/* beam */}
      <rect x="40" y="170" width="320" height="16" fill="url(#wi-gold)" />
      <path d="M40,175 H360 M40,182 H360" stroke="#8e6a32" strokeWidth="0.5" />
      {Array.from({ length: 22 }, (_, i) => (
        <path key={i} d={`M${48 + i * 14.4},186 c3,6 1,11 0,13 c-1,-2 -3,-7 0,-13Z`} fill="#5f8044" />
      ))}

      {/* swags: jasmine over marigold */}
      <Swag x0={60} x1={200} y={188} depth={16} count={22} r={4.2} kinds={["marigold"]} />
      <Swag x0={200} x1={340} y={188} depth={16} count={22} r={4.2} kinds={["marigold"]} />
      <Swag x0={60} x1={200} y={186} depth={11} count={24} r={2.6} kinds={["jasmine"]} />
      <Swag x0={200} x1={340} y={186} depth={11} count={24} r={2.6} kinds={["jasmine"]} />
      <Bloom x={200} y={190} r={5} kind="rose" />
      <Bloom x={60} y={190} r={5} kind="rose" />
      <Bloom x={340} y={190} r={5} kind="rose" />
      {[56, 344].map((x) => (
        <g key={`c${x}`}>
          <path d={`M${x - 14},176 c6,-7 14,-7 20,-2 c-6,5 -14,6 -20,2Z M${x + 14},176 c-6,-7 -14,-7 -20,-2 c6,5 14,6 20,2Z`} fill="#5f8044" />
          <Bloom x={x - 6} y={176} r={5.4} kind="rose" />
          <Bloom x={x + 6} y={176} r={5.4} kind="rose" />
          <Bloom x={x} y={170} r={5} kind="marigold" />
          <Bloom x={x} y={181} r={3.4} kind="jasmine" />
        </g>
      ))}

      {/* tied-back ivory drapes with maroon borders */}
      {[false, true].map((flip) => (
        <g key={String(flip)} transform={flip ? "translate(400 0) scale(-1 1)" : undefined}>
          <path d="M66,186 H124 C112,204 92,226 80,258 C76,300 76,370 80,436 H66Z" fill="#f2d9bd" />
          <path d="M66,186 H96 C90,210 82,234 78,258 C74,300 74,370 76,436 H66Z" fill="#e3c39c" opacity="0.75" />
          <path d="M84,188 C82,206 78,232 74,256 M100,188 C94,206 86,228 78,254 M72,272 C71,320 71,380 72,436" stroke="#c9a37a" strokeWidth="0.8" fill="none" />
          <path d="M124,186 C112,204 92,226 80,258 C76,300 76,370 80,436" stroke="#9b2335" strokeWidth="2.6" fill="none" />
          <path d="M121,188 C109,206 90,228 78,260 C74,300 74,370 78,436" stroke="#d4a64a" strokeWidth="0.8" fill="none" />
          <path d="M70,254 Q80,250 88,258 Q80,266 70,262Z" fill="#d4a64a" />
          <path d="M86,258 L90,276 M88,258 L94,274 M84,260 L86,278" stroke="#d4a64a" strokeWidth="1" />
          <circle cx="88" cy="258" r="2.2" fill="#9b2335" />
        </g>
      ))}

      {/* front pillars wrapped in marigold & jasmine */}
      {[62, 338].map((x) => (
        <g key={x}>
          <rect x={x - 7} y="186" width="14" height="250" fill="url(#wi-gold-h)" />
          <rect x={x - 10} y="428" width="20" height="8" fill="#a77f3e" />
          {Array.from({ length: 27 }, (_, i) => (
            <Bloom key={i} x={x + (i % 2 ? 2.4 : -2.4)} y={194 + i * 9} r={4} kind={wrap[i % 2]} />
          ))}
        </g>
      ))}
      <BananaLeaves x={58} />
      <BananaLeaves x={342} flip />

    </svg>
  );
}

/** Animated details on their own light layer (sway + flame flicker), so the
 *  detailed static set never has to repaint. */
export function StoryDecor() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* hanging ladis (sway) */}
      {[
        [94, 8, 0], [110, 10, 0.6], [128, 7, 1.1], [146, 9, 0.3], [254, 9, 0.8], [272, 7, 0.2], [290, 10, 1.3], [306, 8, 0.5],
      ].map(([x, n, d]) => (
        <Strand key={x} x={x} y={188} count={n} r={3.3} kinds={x < 200 ? ["jasmine", "marigold"] : ["marigold", "jasmine"]} delay={d} />
      ))}

      <Samai x={104} y={436} />
      <Samai x={296} y={436} />
    </svg>
  );
}
