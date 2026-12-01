"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_QUERIES } from "@/lib/gsap";
import { COUPLE } from "@/components/art/coupleLayout";

/**
 * Plays the wedding story once, when the painting is comfortably in view:
 *   camera settles on the empty mandap → Samira enters from the left →
 *   Chinmay from the right → varmala exchange (pose cross-fades + garlands
 *   travelling to each other's necks) → petal shower → names in calligraphy.
 *
 * Movement is translation with a gentle step-bob and hem sway — not a walk
 * cycle. Markup renders the finished scene, so reduced motion / no-JS
 * visitors simply see the couple garlanded. Everything is reverted on
 * unmount (Replay remounts the scene).
 */
export default function StoryPlayer({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  // Decorative CSS loops (swaying strands, lamp flames) run only on screen.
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
        const bride = q(".story-stage .cast-bride")[0];
        const groom = q(".story-stage .cast-groom")[0];
        const heldB = q(".story-stage .held-bride")[0];
        const heldG = q(".story-stage .held-groom")[0];
        const arm = (who: "bride" | "groom", pose: "hold" | "raise" | "rest") => q(`.story-stage .cast-${who} .arm-${pose}`);
        const worn = (who: "bride" | "groom") => q(`.story-stage .cast-${who} .garland-worn`);
        const names = q(".story-name");
        const petals = q(".story-petal");
        const { entrance: E } = COUPLE;
        const H = stage.offsetHeight;

        // --- starting state (couple off-stage, garlands in hand) ---------
        gsap.set(q(".story-cam"), { scale: 1.07, transformOrigin: "50% 62%" });
        gsap.set(bride, { x: COUPLE.brideX - E });
        gsap.set(groom, { x: COUPLE.groomX + E });
        gsap.set(heldB, { x: COUPLE.brideHeld.x - E, opacity: 1 });
        gsap.set(heldG, { x: COUPLE.groomHeld.x + E, opacity: 1 });
        gsap.set([...worn("bride"), ...worn("groom"), ...arm("bride", "rest"), ...arm("groom", "rest")], { opacity: 0 });
        gsap.set([...arm("bride", "hold"), ...arm("groom", "hold")], { opacity: 1 });
        gsap.set(q(".story-glow"), { autoAlpha: 0 });
        gsap.set(names, { clipPath: "inset(-10% 100% -20% 0%)" });

        const tl = gsap.timeline({ paused: true, defaults: { ease: "sine.inOut" } });

        // 1 · the empty mandap, camera easing back
        tl.to(q(".story-cam"), { scale: 1, duration: 3.4, ease: "power2.out" }, 0);

        // 2–4 · Samira from the left, Chinmay from the right
        const walk = (who: "bride" | "groom", figure: Element, held: Element, toX: number, toHeld: number, at: number) => {
          tl.to(figure, { x: toX, duration: 2.9, ease: "power1.out" }, at)
            .to(held, { x: toHeld, duration: 2.9, ease: "power1.out" }, at)
            .to([q(`.story-stage .cast-${who} .walker`), held], { y: "-=1.6", duration: 0.36, repeat: 7, yoyo: true }, at)
            .to(q(`.story-stage .cast-${who} .drape`), { skewX: who === "bride" ? 3 : 2, transformOrigin: "50% 0%", duration: 0.72, repeat: 3, yoyo: true }, at);
        };
        walk("bride", bride, heldB, COUPLE.brideX, COUPLE.brideHeld.x, 0.4);
        walk("groom", groom, heldG, COUPLE.groomX, COUPLE.groomHeld.x, 0.75);

        // 5 · varmala exchange — Samira first, then Chinmay
        const exchange = (giver: "bride" | "groom", held: Element, path: { x: number; y: number }[], at: number) => {
          const receiver = giver === "bride" ? "groom" : "bride";
          tl.to(arm(giver, "hold"), { opacity: 0, duration: 0.25 }, at)
            .to(arm(giver, "raise"), { opacity: 1, duration: 0.25 }, at)
            .to(held, { keyframes: path.map((p) => ({ x: p.x, y: p.y, duration: 0.42 })), ease: "sine.inOut" }, at + 0.05)
            .to(held, { opacity: 0, duration: 0.22 }, at + 1.25)
            .to(worn(receiver), { opacity: 1, duration: 0.22 }, at + 1.25)
            .to(arm(giver, "raise"), { opacity: 0, duration: 0.3 }, at + 1.35)
            .to(arm(giver, "rest"), { opacity: 1, duration: 0.3 }, at + 1.35);
        };
        exchange("bride", heldB, [{ x: 206, y: 300 }, { x: 226, y: 272 }, COUPLE.onGroom], 4.0);
        exchange("groom", heldG, [{ x: 194, y: 300 }, { x: 174, y: 272 }, COUPLE.onBride], 5.75);

        // 6 · blessing glow + petal shower
        tl.to(q(".story-glow"), { autoAlpha: 1, duration: 1.4 }, 7.3).to(q(".story-glow"), { autoAlpha: 0.55, duration: 2 }, 8.7);
        petals.forEach((p) => {
          tl.fromTo(
            p,
            { x: gsap.utils.random(-30, 30), y: -20, rotation: gsap.utils.random(0, 360), autoAlpha: 1 },
            { x: `+=${gsap.utils.random(-40, 40)}`, y: H + 20, rotation: `+=${gsap.utils.random(180, 420)}`, duration: gsap.utils.random(2.6, 3.6), ease: "none" },
            gsap.utils.random(7.2, 8.2),
          );
        });

        // 7 · names in calligraphy, written line by line
        tl.to(names, { clipPath: "inset(-10% 0% -20% 0%)", duration: 1.3, ease: "power1.inOut", stagger: 0.75 }, 7.6);

        ScrollTrigger.create({
          trigger: stage,
          start: "top 42%",
          once: true,
          onEnter: () => tl.play(),
        });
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
