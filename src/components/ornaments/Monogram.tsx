import type { CSSProperties } from "react";
import { MonogramRing } from "@/components/ornaments/Ornaments";
import { wedding } from "@/data/wedding";

type Props = {
  /** gold: on dark velvet · ink: on ivory paper */
  tone?: "gold" | "ink";
  /** CSS length for the ring diameter. */
  size?: string;
  className?: string;
};

export default function Monogram({ tone = "gold", size = "min(58vw, 14rem)", className }: Props) {
  const [a, b] = wedding.couple.monogram;
  return (
    <div
      className={`monogram ${tone === "ink" ? "monogram--ink" : ""} ${className ?? ""}`}
      style={{ width: size, "--mono-size": size } as CSSProperties}
      aria-hidden="true"
    >
      <MonogramRing />
      <span className="monogram__letters">
        <span>{a}</span>
        <span className="monogram__amp">&amp;</span>
        <span>{b}</span>
      </span>
    </div>
  );
}
