"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import CurtainIntro from "@/components/CurtainIntro";
import MusicControl, { type MusicApi } from "@/components/MusicControl";
import ScrollCue from "@/components/ScrollCue";
import { ExperienceContext, type Phase } from "@/components/ExperienceContext";
import { Mandala, SvgDefs } from "@/components/ornaments/Ornaments";
import { ScrollTrigger } from "@/lib/gsap";
import { wedding } from "@/data/wedding";

type Props = { children: ReactNode; musicSrc: string | null };

/**
 * Client shell for the whole invitation.
 *  - Owns the experience phase (intro → revealing → open) and Replay.
 *  - Keeps the invitation `inert` and page scroll locked while the curtain
 *    is up; scenes read the phase from context to time their reveals.
 *  - The curtain opens by itself; music is attempted as it opens and, if the
 *    browser blocks sound, starts on the guest's first tap (MusicControl).
 */
export default function WeddingExperience({ children, musicSrc }: Props) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [run, setRun] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const musicRef = useRef<MusicApi>(null);

  // JS is running: the CSS no-JS failsafe (globals.css) stands down.
  useEffect(() => {
    document.documentElement.dataset.js = "1";
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.intro = phase === "open" ? "closed" : "open";
    // Set here rather than in server HTML, so no-JS visitors are never locked out.
    if (mainRef.current) mainRef.current.inert = phase !== "open";
    if (phase === "open") {
      mainRef.current?.focus({ preventScroll: true });
      // Layout changed (scroll unlocked, camera transform removed).
      ScrollTrigger.refresh();
    }
  }, [phase]);

  const startMusic = useCallback(() => musicRef.current?.start(), []);
  const reveal = useCallback(() => setPhase((p) => (p === "intro" ? "revealing" : p)), []);
  const opened = useCallback(() => setPhase("open"), []);

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    setPhase("intro");
    setRun((r) => r + 1); // remounts scenes + curtain → fresh animation state
  }, []);

  const value = useMemo(() => ({ phase, replay }), [phase, replay]);

  return (
    <ExperienceContext.Provider value={value}>
      <SvgDefs />

      {/* Desktop-only margin ornaments beside the portrait canvas. */}
      <div className="desktop-margins" aria-hidden="true">
        <Mandala />
        <Mandala />
      </div>

      <main
        ref={mainRef}
        id="invitation"
        tabIndex={-1}
        aria-label={`Wedding invitation of ${wedding.couple.displayName}`}
        className="outline-none"
      >
        <div ref={stageRef} key={run} className="canvas">
          {children}
        </div>
      </main>

      {/* Rendered after <main> so stageRef is attached before the curtain mounts. */}
      {phase !== "open" && (
        <CurtainIntro
          key={run}
          stageRef={stageRef}
          onOpenStart={startMusic}
          onReveal={reveal}
          onOpened={opened}
        />
      )}

      <ScrollCue key={`cue-${run}`} active={phase === "open"} />
      <MusicControl ref={musicRef} src={musicSrc} visible={phase === "open"} />
    </ExperienceContext.Provider>
  );
}
