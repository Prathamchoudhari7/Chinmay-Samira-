"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type Palette = "marigold" | "rose" | "mixed";

const COLORS: Record<Palette, [string, string][]> = {
  marigold: [["#ffc24d", "#e8892b"], ["#ffe08a", "#f2b33d"]],
  rose: [["#f0a3a8", "#c2485a"], ["#f6c2c0", "#d9707c"]],
  mixed: [["#ffc24d", "#e8892b"], ["#f0a3a8", "#c2485a"], ["#ffe08a", "#f2b33d"]],
};

/** Seeded PRNG so server and client render identical petals. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Props = {
  count?: number;
  palette?: Palette;
  seed?: number;
  /** Fall distance (CSS length). */
  fall?: string;
  className?: string;
};

/**
 * Lightweight CSS petal drift. Animations only run while the field is on
 * screen (IntersectionObserver), and are hidden for reduced motion via CSS.
 */
export default function PetalField({ count = 10, palette = "mixed", seed = 7, fall = "100%", className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.active = String(entry.isIntersecting);
      },
      { rootMargin: "60px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rand = seeded(seed);
  const colors = COLORS[palette];
  const petals = Array.from({ length: count }, (_, i) => {
    const [c1, c2] = colors[i % colors.length];
    const style = {
      "--x": `${(rand() * 96).toFixed(1)}%`,
      "--s": (0.7 + rand() * 0.6).toFixed(2),
      "--d": `${(9 + rand() * 8).toFixed(1)}s`,
      "--delay": `${(-rand() * 16).toFixed(1)}s`,
      "--sway": `${(rand() * 60 - 30).toFixed(0)}px`,
      "--r": `${(rand() * 540 - 270).toFixed(0)}deg`,
      "--fall": `calc(${fall} + 40px)`,
      "--c1": c1,
      "--c2": c2,
    } as CSSProperties;
    return <span key={i} className="petal" style={style} />;
  });

  return (
    <div ref={ref} className={`petals ${className ?? ""}`} aria-hidden="true" data-active="false">
      {petals}
    </div>
  );
}
