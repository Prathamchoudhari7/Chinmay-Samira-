"use client";

import { useRef, type RefObject } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { wedding } from "@/data/wedding";
import { Diya, GarlandSwags, StrandGroup } from "@/components/ornaments/Ornaments";
import { FlowerCluster, PetalSprite, RichTassel, SwagValance } from "@/components/ornaments/Luxe";
import Monogram from "@/components/ornaments/Monogram";
import PetalField from "@/components/ornaments/PetalField";

type Props = {
  /** The invitation canvas behind the curtain (its first scene gets the camera push-in). */
  stageRef: RefObject<HTMLDivElement | null>;
  /** Fired as the curtain begins to open (music is attempted here). */
  onOpenStart: () => void;
  /** Curtains have parted: the first scene may begin animating. */
  onReveal: () => void;
  /** Sequence finished: unlock scrolling and remove the theatre. */
  onOpened: () => void;
};

const PETAL_FILLS = ["url(#wi-petal-rose)", "url(#wi-petal-marigold)", "url(#wi-petal-blush)", "url(#wi-petal-jasmine)"];
const SHOWER_COUNT = 24;
/** Pause on the closed curtain (the seam of light gathers) before it opens. */
const HOLD = 0.75;
/** Absolute safety net: the guest is never left behind the curtain. */
const FAILSAFE_MS = 6800;

/**
 * Scene 01 — Royal theatre entrance that opens by itself.
 * Velvet panels with embroidered trim and zari hem, a damask proscenium,
 * swag valance, floral garlands and clusters, heavy tie-back tassels and
 * footlight diyas. A seam of golden light gathers, then the panels sweep
 * to their tie-backs, warm light floods the stage, rose and marigold petals
 * fall and the camera passes through the arch into the blessings (≈ 3 s).
 */
export default function CurtainIntro({ stageRef, onOpenStart, onReveal, onOpened }: Props) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        onReveal();
        onOpened();
      };
      const failsafe = window.setTimeout(finish, FAILSAFE_MS);

      if (prefersReducedMotion()) {
        gsap
          .timeline({ delay: HOLD, onStart: onOpenStart, onComplete: finish })
          .call(onReveal)
          .to(scope.current, { autoAlpha: 0, duration: 0.6, ease: "sine.inOut" });
        return () => window.clearTimeout(failsafe);
      }

      // Camera: only the first scene (in view) is scaled, on its own layer.
      const cam = stageRef.current?.querySelector<HTMLElement>("[data-scene='02']") ?? null;
      if (cam) gsap.set(cam, { scale: 1.1, transformOrigin: "50% 0%", willChange: "transform" });

      const left = q(".curtain--left");
      const right = q(".curtain--right");
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const H = HOLD;

      const tl = gsap.timeline({ defaults: { ease: "power2.out" }, onComplete: finish });

      // Hold: a seam of golden light gathers between the panels.
      tl.to(q(".theatre__seam"), { opacity: 1, duration: H, ease: "sine.in" }, 0);
      tl.call(
        () => {
          gsap.set(q(".curtain__fabric"), { animation: "none" });
          onOpenStart();
        },
        undefined,
        H,
      );

      // Monogram bows out.
      tl.to(q("[data-center]"), { autoAlpha: 0, y: -14, scale: 0.97, duration: 0.55 }, H)
        .to(q(".theatre__idle"), { autoAlpha: 0, duration: 0.4 }, H);

      // Panels sweep to the tie-backs; the hem lags a touch like heavy velvet.
      tl.to([left, right], { scaleX: 0.1, duration: 1.8, ease: "power3.inOut" }, H + 0.2)
        .to(left, { skewX: 2.4, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: 1 }, H + 0.2)
        .to(right, { skewX: -2.4, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: 1 }, H + 0.2)
        .to(q(".theatre__seam"), { opacity: 0, duration: 0.4 }, H + 0.3)
        .to(q(".theatre__tieback"), { rotation: (i: number) => (i ? -5 : 5), duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1 }, H + 1.5);

      tl.call(onReveal, undefined, H + 0.6);

      // Golden light floods the stage, then dissolves into the scene.
      tl.fromTo(q(".theatre__light"), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1.25, duration: 1.2, ease: "sine.out" }, H + 0.45)
        .to(q(".theatre__light"), { autoAlpha: 0, duration: 0.85, ease: "sine.inOut" }, H + 1.7)
        .to(q(".theatre__backlight"), { autoAlpha: 0, duration: 1.5, ease: "sine.inOut" }, H + 0.6);

      // Rose, marigold and jasmine petals.
      q(".shower-petal").forEach((petal) => {
        tl.fromTo(
          petal,
          { x: gsap.utils.random(0, vw), y: -30, rotation: gsap.utils.random(0, 360), rotationX: 0, autoAlpha: 1 },
          {
            x: `+=${gsap.utils.random(-70, 70)}`,
            y: vh + 40,
            rotation: `+=${gsap.utils.random(140, 460)}`,
            rotationX: gsap.utils.random(120, 360),
            duration: gsap.utils.random(1.4, 1.9),
            ease: "none",
          },
          H + gsap.utils.random(0.5, 0.95),
        );
      });

      // The camera passes through the proscenium into the blessings.
      tl.to(q(".theatre__frame"), { scale: 1.14, autoAlpha: 0, duration: 0.9, ease: "power2.in" }, H + 1.5)
        .to([left, right], { autoAlpha: 0, duration: 0.5 }, H + 1.8);
      if (cam) tl.to(cam, { scale: 1, duration: 2.2, ease: "power2.out" }, H + 0.3);

      return () => window.clearTimeout(failsafe);
    },
    { scope },
  );

  return (
    <div ref={scope} className="theatre" data-scene="01" aria-hidden="true">
      <div className="theatre__backlight" />
      <div className="theatre__light" />

      <div className="curtain curtain--left">
        <div className="curtain__fabric" />
        <div className="curtain__trim" />
        <div className="curtain__hem" />
      </div>
      <div className="curtain curtain--right">
        <div className="curtain__fabric" />
        <div className="curtain__trim" />
        <div className="curtain__hem" />
      </div>
      <div className="theatre__seam" />

      <div className="theatre__frame">
        <div className="theatre__wall" />
        <svg className="theatre__arch" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M4.5,100 V34 C4.5,20 22,13.6 50,12 C78,13.6 95.5,20 95.5,34 V100" fill="none" stroke="#8e6a32" strokeWidth="7" vectorEffect="non-scaling-stroke" />
          <path d="M4.5,100 V34 C4.5,20 22,13.6 50,12 C78,13.6 95.5,20 95.5,34 V100" fill="none" stroke="#e2c27f" strokeWidth="3.4" vectorEffect="non-scaling-stroke" />
          <path d="M4.5,100 V34 C4.5,20 22,13.6 50,12 C78,13.6 95.5,20 95.5,34 V100" fill="none" stroke="#fff0c4" strokeWidth="0.8" vectorEffect="non-scaling-stroke" opacity="0.8" />
          <path d="M6.3,100 V34.6 C6.3,21.6 23.6,15.2 50,13.7 C76.4,15.2 93.7,21.6 93.7,34.6 V100" fill="none" stroke="#d9b66f" strokeWidth="1" strokeDasharray="1 4" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="theatre__valance">
          <SwagValance />
        </div>
        <div className="theatre__garland theatre__garland--narrow">
          <GarlandSwags swags={3} depth={13} flowers={15} r={4.6} />
        </div>
        <div className="theatre__garland theatre__garland--wide">
          <GarlandSwags swags={6} depth={13} flowers={15} r={4.6} />
        </div>
        <svg className="theatre__ladi theatre__ladi--l" viewBox="0 0 14 214" style={{ height: "auto" }}>
          <StrandGroup x={7} y={4} count={22} r={4.6} />
        </svg>
        <svg className="theatre__ladi theatre__ladi--r" viewBox="0 0 14 214" style={{ height: "auto" }}>
          <StrandGroup x={7} y={4} count={22} r={4.6} />
        </svg>
        <FlowerCluster className="theatre__cluster theatre__cluster--l" />
        <FlowerCluster className="theatre__cluster theatre__cluster--r" />
        <RichTassel className="theatre__tieback theatre__tieback--left" />
        <RichTassel className="theatre__tieback theatre__tieback--right" />
        <div className="theatre__floor">
          {Array.from({ length: 5 }, (_, i) => (
            <Diya key={i} />
          ))}
        </div>
      </div>

      <PetalField count={9} palette="mixed" seed={11} fall="100dvh" className="theatre__idle" />

      <div className="theatre__shower">
        {Array.from({ length: SHOWER_COUNT }, (_, i) => (
          <span key={i} className="shower-petal shower-petal--sprite">
            <PetalSprite fill={PETAL_FILLS[i % PETAL_FILLS.length]} />
          </span>
        ))}
      </div>

      <div className="theatre__center" data-center>
        <Monogram />
        <p className="theatre__names">
          {wedding.couple.groom.firstName} &amp; {wedding.couple.bride.firstName}
        </p>
        <p className="theatre__tagline">{wedding.tagline}</p>
      </div>
    </div>
  );
}
