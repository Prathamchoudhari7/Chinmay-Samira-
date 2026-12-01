"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_QUERIES } from "@/lib/gsap";
import { ACTORS, STAGE, VARMALAS, type Box } from "@/components/story/storyArt";

/** Start fully off-stage: Chinmay left, Samira right (in % of own width). */
const GROOM_OFF = -((ACTORS.groomEnter.box.x + ACTORS.groomEnter.box.w) / ACTORS.groomEnter.box.w) * 100 - 3;
const BRIDE_OFF = ((STAGE.width - ACTORS.brideEnter.box.x) / ACTORS.brideEnter.box.w) * 100 + 3;

/** Transform that moves a varmala from its worn box to another box. */
const at = (worn: Box, b: Box) => ({
  xPercent: ((b.x - worn.x) / worn.w) * 100,
  yPercent: ((b.y - worn.y) / worn.h) * 100,
  scale: b.w / worn.w,
});

/**
 * The wedding film (≈ 9.5 s), played once when the stage scrolls into view.
 *
 *  A · Stage       camera settles on the floral stage, golden light, diyas
 *  B · Entrance    Chinmay walks in from the left, Samira from the right
 *                  (walking poses, a gentle glide with a soft step), then
 *                  cross-fade into their standing poses at the centre
 *  C · Meeting     a pause, each leaning towards the other; the varmalas
 *                  appear in their hands
 *  D · Varmala     Samira raises her garland over Chinmay's head and lowers
 *                  it onto his shoulders; then Chinmay does the same for her
 *  E · Celebration petals, gold sparkles, warm light, names, wording
 *
 * Replay remounts the scene, so useGSAP's cleanup resets everything.
 */
export default function StoryPlayer({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  // Decorative CSS loops run only while the stage is on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      el.dataset.inview = String(e.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.okMotion, () => {
        const q = gsap.utils.selector(el);
        const stage = q(".story-stage")[0] as HTMLElement;
        const cam = q(".story-cam");
        const groomWalk = q(".story-actor--groom[data-pose='enter']");
        const brideWalk = q(".story-actor--bride[data-pose='enter']");
        const groomStand = q(".story-actor--groom[data-pose='stand']");
        const brideStand = q(".story-actor--bride[data-pose='stand']");
        const toGroom = q(".story-varmala--to-groom");
        const toBride = q(".story-varmala--to-bride");
        const glow = q(".story-glow");
        const bloom = q(".story-bloom");
        const names = q(".story-name");
        const lines = q(".story-line");
        const petals = q(".story-petal");
        const sparkles = q(".story-sparkle");
        const { fromBride, fromGroom } = VARMALAS;

        // ---- opening state -------------------------------------------------
        gsap.set(cam, { scale: 1.12, yPercent: 4, transformOrigin: "50% 25%" });
        gsap.set(glow, { autoAlpha: 0 });
        gsap.set([groomWalk, brideWalk], { autoAlpha: 1, transformOrigin: "50% 100%" });
        gsap.set(groomWalk, { xPercent: GROOM_OFF });
        gsap.set(brideWalk, { xPercent: BRIDE_OFF });
        gsap.set([groomStand, brideStand], { autoAlpha: 0, transformOrigin: "50% 100%" });
        gsap.set([toGroom, toBride], { autoAlpha: 0, transformOrigin: "0% 0%" });
        gsap.set(toGroom, at(fromBride.worn, fromBride.held));
        gsap.set(toBride, at(fromGroom.worn, fromGroom.held));
        gsap.set(bloom, { autoAlpha: 0 });
        gsap.set(sparkles, { autoAlpha: 0, scale: 0.3 });
        gsap.set(names, { clipPath: "inset(-20% 100% -30% 0%)" });
        gsap.set(lines, { autoAlpha: 0, y: 12 });

        const tl = gsap.timeline({ paused: true, defaults: { ease: "sine.inOut" } });

        // A · the stage
        tl.to(cam, { scale: 1, yPercent: 0, duration: 3, ease: "power2.inOut" }, 0)
          .to(glow, { autoAlpha: 1, duration: 1.6 }, 0.2);

        // B · entrance from opposite sides (a soft step, no bouncing)
        const walk = (fig: Element[], t: number) => {
          tl.to(fig, { xPercent: 0, duration: 2.6, ease: "power1.out" }, t)
            .to(fig, { yPercent: -0.35, duration: 0.32, repeat: 6, yoyo: true }, t + 0.05)
            .to(fig, { yPercent: 0, duration: 0.25 }, t + 2.3);
        };
        walk(groomWalk, 0.3);
        walk(brideWalk, 0.45);
        tl.to([groomWalk, brideWalk], { autoAlpha: 0, duration: 0.5 }, 2.95)
          .to([groomStand, brideStand], { autoAlpha: 1, duration: 0.5 }, 2.95);

        // C · meeting: a pause, leaning towards each other; garlands in hand
        tl.to(groomStand, { rotation: 1.4, duration: 0.6, yoyo: true, repeat: 1 }, 3.5)
          .to(brideStand, { rotation: -1.4, duration: 0.6, yoyo: true, repeat: 1 }, 3.55)
          .to([toGroom, toBride], { autoAlpha: 1, duration: 0.5 }, 3.4);

        // D · varmala: raised over the partner's head, lowered onto the shoulders
        const place = (garland: Element[], worn: Box, receiver: Element[], lean: number, t: number) => {
          const overHead = { ...worn, y: worn.y - 300 };
          tl.to(garland, { ...at(worn, overHead), duration: 0.75, ease: "power1.inOut" }, t)
            .to(garland, { xPercent: 0, yPercent: 0, scale: 1, duration: 0.7, ease: "power2.out" }, t + 0.8)
            .to(receiver, { rotation: lean, duration: 0.45, yoyo: true, repeat: 1 }, t + 0.7);
        };
        place(toGroom, fromBride.worn, groomStand, 1.6, 4.4);
        place(toBride, fromGroom.worn, brideStand, -1.6, 6.0);

        // E · celebration
        tl.to(bloom, { autoAlpha: 1, duration: 1, ease: "sine.out" }, 7.4)
          .to(bloom, { autoAlpha: 0.4, duration: 1.8 }, 8.4)
          .to(sparkles, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: { each: 0.12, from: "random" }, ease: "back.out(3)" }, 7.5)
          .to(sparkles, { autoAlpha: 0, scale: 0.4, duration: 0.6, stagger: { each: 0.1, from: "random" } }, 8.6);
        const H = stage.offsetHeight;
        const W = stage.offsetWidth;
        petals.forEach((p) => {
          tl.fromTo(
            p,
            { x: gsap.utils.random(0, W), y: -24, rotation: gsap.utils.random(0, 360), autoAlpha: 1 },
            { x: `+=${gsap.utils.random(-50, 50)}`, y: H + 24, rotation: `+=${gsap.utils.random(200, 480)}`, duration: gsap.utils.random(3, 4), ease: "none" },
            gsap.utils.random(7.3, 8.4),
          );
        });
        tl.to(lines[0], { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" }, 7.7)
          .to(names, { clipPath: "inset(-20% 0% -30% 0%)", duration: 1.1, ease: "power1.inOut", stagger: 0.5 }, 7.9)
          .to(lines.slice(1), { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.3 }, 9.1);

        // Starts as soon as the stage begins to scroll into view.
        const st = ScrollTrigger.create({ trigger: stage, start: "top 85%", once: true, onEnter: () => tl.play() });
        // Scrolling on before the finale: fast-forward so no empty gap remains.
        const words = ScrollTrigger.create({
          trigger: q(".story-words")[0],
          start: "top 40%",
          once: true,
          onEnter: () => {
            if (tl.progress() < 1) tl.play().timeScale(4);
          },
        });
        return () => {
          st.kill();
          words.kill();
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="story" data-inview="false">
      {children}
    </div>
  );
}
