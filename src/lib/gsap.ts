"use client";

/**
 * Central GSAP setup. Import gsap / ScrollTrigger / useGSAP from here (never
 * directly from "gsap") so plugins are registered exactly once, client-side.
 *
 * Usage pattern for scenes:
 *
 *   useGSAP(() => {
 *     const mm = gsap.matchMedia();
 *     mm.add(MOTION_QUERIES, (ctx) => {
 *       const { reduceMotion } = ctx.conditions as MotionConditions;
 *       if (reduceMotion) return; // static, fully visible fallback
 *       gsap.timeline({ scrollTrigger: { trigger: scope.current, ... } });
 *     });
 *   }, { scope });
 *
 * useGSAP reverts every tween, timeline, ScrollTrigger and matchMedia created
 * inside it on unmount, so no manual cleanup is needed for those.
 */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  // Mobile address bars resize the viewport while scrolling; ignoring those
  // resizes avoids ScrollTrigger refresh jank on iOS Safari / Android Chrome.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Mirrors the --duration-* / --ease-* tokens in globals.css (seconds). */
export const motion = {
  duration: {
    fast: 0.2,
    base: 0.45,
    slow: 0.9,
    cinematic: 1.8,
  },
  ease: {
    out: "power2.out",
    inOut: "power2.inOut",
    curtain: "power3.inOut",
  },
} as const;

export const MOTION_QUERIES = {
  reduceMotion: "(prefers-reduced-motion: reduce)",
  okMotion: "(prefers-reduced-motion: no-preference)",
} as const;

export type MotionConditions = Record<keyof typeof MOTION_QUERIES, boolean>;

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia(MOTION_QUERIES.reduceMotion).matches
  );
}

export { gsap, ScrollTrigger, useGSAP };
