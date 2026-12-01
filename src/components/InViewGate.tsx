"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Sets data-inview on its wrapper so decorative CSS loops (swaying strands,
 * diya flames) only run while this block is on screen.
 */
export default function InViewGate({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      el.dataset.inview = String(e.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-inview="false">
      {children}
    </div>
  );
}
