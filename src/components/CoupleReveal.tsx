import Image from "next/image";
import SceneReveal from "@/components/SceneReveal";
import StoryPlayer from "@/components/StoryPlayer";
import { Diya, VineDivider } from "@/components/ornaments/Ornaments";
import { NameFlourish, PetalSprite } from "@/components/ornaments/Luxe";
import PetalField from "@/components/ornaments/PetalField";
import Couple from "@/components/story/Couple";
import { boxStyle, DIYAS, STAGE } from "@/components/story/storyArt";
import { wedding } from "@/data/wedding";

const PETALS = ["url(#wi-petal-rose)", "url(#wi-petal-jasmine)", "url(#wi-petal-rose)", "url(#wi-petal-blush)", "url(#wi-petal-jasmine)"];
const SPARKLES = [[22, 30], [74, 26], [50, 18], [34, 52], [66, 48], [16, 66], [84, 62], [46, 38]];

/**
 * Scene 03 — the wedding film on the floral stage:
 *   stage reveal (camera, golden light, drifting petals, diyas) → Chinmay
 *   walks in from the left, Samira from the right → they meet and pause →
 *   Samira places her varmala around Chinmay's neck, then Chinmay around
 *   Samira's → rose and jasmine petals, gold sparkles → names in
 *   calligraphy and the invitation wording.
 *
 * The markup is the finished scene (the garlanded couple), so reduced-motion
 * and no-JS guests see it with the words. StoryPlayer adds the motion.
 */
export default function CoupleReveal() {
  const { groom, bride } = wedding.couple;
  const emblem = wedding.assets.sacredEmblem;

  return (
    <SceneReveal scene="03" className="relative pb-12 text-center" labelledBy="couple-title">
      <VineDivider className="mx-auto mb-6 w-[min(84cqi,22rem)]" data-draw />

      <StoryPlayer>
        <figure
          className="story-frame mx-[calc(3cqi+var(--safe-left))]"
          aria-label="Animated scene: Chinmay in a navy sherwani and Samira in a blue saree meet on a floral wedding stage and exchange jasmine varmalas"
        >
          <div className="story-stage">
            <div className="story-cam">
              <Image src={STAGE.src} alt="" fill sizes="(max-width: 480px) 94vw, 456px" quality={85} className="story-img" />
              <div className="story-glow" aria-hidden="true" />
              {DIYAS.map((d) => (
                <div key={d.x} className="story-diya" style={boxStyle(d)} aria-hidden="true">
                  <Diya className="h-full w-full" />
                </div>
              ))}
              <Couple />
              <div className="story-bloom" aria-hidden="true" />
            </div>

            <PetalField count={6} palette="rose" seed={31} />
            <div className="story-shower" aria-hidden="true">
              {Array.from({ length: 22 }, (_, i) => (
                <span key={i} className="shower-petal shower-petal--sprite story-petal">
                  <PetalSprite fill={PETALS[i % PETALS.length]} />
                </span>
              ))}
              {SPARKLES.map(([x, y]) => (
                <span key={`${x}-${y}`} className="story-sparkle" style={{ left: `${x}%`, top: `${y}%` }} />
              ))}
            </div>
            <div className="story-vignette" aria-hidden="true" />
          </div>
        </figure>

        <div className="story-words relative z-10 mt-7 px-[calc(var(--gutter)+var(--safe-left))]">
          {emblem && (
            <Image src={emblem.src} width={emblem.width} height={emblem.height} alt={emblem.alt} className="mx-auto mb-4 h-auto w-[min(34cqi,8rem)] opacity-90" data-reveal />
          )}
          <p className="story-line display text-[clamp(1.2rem,5.6cqi,1.45rem)] italic text-brown">{wedding.invitation.lead}</p>

          <h1 id="couple-title" className="mt-1">
            <span className="story-name script block text-[length:var(--text-script)] text-maroon">{groom.firstName}</span>
            <span className="story-name script block text-[clamp(1.8rem,9cqi,2.4rem)] leading-[0.9] text-gold-deep" aria-hidden="true">
              &amp;
            </span>
            <span className="sr-only"> and </span>
            <span className="story-name script block text-[length:var(--text-script)] text-maroon">{bride.firstName}</span>
          </h1>
          <NameFlourish className="story-line mx-auto mt-1 w-[min(66cqi,16rem)]" />

          <p className="story-line display mx-auto mt-3 max-w-[22rem] text-balance text-[clamp(1.15rem,5.2cqi,1.35rem)] italic text-brown">
            {wedding.invitation.request}
          </p>
        </div>
      </StoryPlayer>
    </SceneReveal>
  );
}
