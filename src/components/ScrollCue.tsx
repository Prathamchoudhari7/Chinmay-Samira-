"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

/** Gentle "Scroll" hint shown after opening; disappears on first scroll. */
export default function ScrollCue({ active }: { active: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!active) return;
    const onScroll = () => {
      if (window.scrollY > 60) setScrolled(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [active]);

  return (
    <div className="scroll-cue" aria-hidden="true" style={{ opacity: active && !scrolled ? 1 : 0 }}>
      <span>Scroll</span>
      <ChevronDown size={18} strokeWidth={1.5} />
    </div>
  );
}
