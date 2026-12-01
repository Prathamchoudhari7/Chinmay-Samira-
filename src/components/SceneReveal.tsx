"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_QUERIES, type MotionConditions } from "@/lib/gsap";
import { useExperience } from "@/components/ExperienceContext";

type Props = {
  children: ReactNode;
  className?: string;
  scene: string;
  labelledBy?: string;
  /**
   * Wait for the curtain to part before preparing reveals. Only the first
   * scene needs this; later scenes prepare at load so no work lands in the
   * middle of the opening animation.
   */
  gate?: boolean;
};

/**
 * Wraps a server-rendered scene and adds scroll storytelling to it:
 *  - [data-reveal]       fades/rises in as it enters the viewport (batched)
 *  - [data-depth="n"]    parallax layer, moves ±n% while the scene scrolls by
 *  - [data-zoom]         slow camera push-in (scale 1.08 → 1) on scroll
 *  - [data-draw]         SVG whose .draw-path strokes draw in (+ .draw-fill fade)
 *
 * Nothing is pinned and scrolling is never hijacked. With reduced motion,
 * content is simply shown. useGSAP reverts everything on unmount/replay.
 */
export default function SceneReveal({ children, className, scene, labelledBy, gate = false }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { phase } = useExperience();
  const started = gate ? phase !== "intro" : true;

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);

      // Behind the closed curtain: keep reveal items hidden until it opens.
      if (!started) {
        gsap.set(items, { autoAlpha: 0 });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES, (ctx) => {
        const { reduceMotion } = ctx.conditions as MotionConditions;
        if (reduceMotion) return;

        gsap.set(items, { autoAlpha: 0, y: 22 });
        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 1.1,
              ease: "power2.out",
              stagger: 0.16,
              overwrite: true,
            }),
        });

        // Gold vines draw themselves in.
        gsap.utils.toArray<SVGElement>("[data-draw]", root).forEach((svg) => {
          const lines = svg.querySelectorAll(".draw-path");
          const fills = svg.querySelectorAll(".draw-fill");
          gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
          gsap.set(fills, { opacity: 0 });
          gsap
            .timeline({ scrollTrigger: { trigger: svg, start: "top 92%", once: true } })
            .to(lines, { strokeDashoffset: 0, duration: 1.6, ease: "power1.inOut" })
            .to(fills, { opacity: 1, duration: 0.6, stagger: 0.05 }, 0.5);
        });

        gsap.utils.toArray<HTMLElement>("[data-depth]", root).forEach((layer) => {
          const depth = Number(layer.dataset.depth) || 0;
          gsap.fromTo(
            layer,
            { yPercent: -depth },
            {
              yPercent: depth,
              ease: "none",
              scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-zoom]", root).forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 1.08 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "center 45%", scrub: 0.8 },
            },
          );
        });
      });
    },
    { scope: ref, dependencies: [started], revertOnUpdate: true },
  );

  return (
    <section ref={ref} className={className} data-scene={scene} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
