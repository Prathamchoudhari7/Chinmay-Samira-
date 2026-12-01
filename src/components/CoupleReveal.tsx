import Image from "next/image";
import SceneReveal from "@/components/SceneReveal";
import StoryPlayer from "@/components/StoryPlayer";
import PetalField from "@/components/ornaments/PetalField";
import { VineDivider } from "@/components/ornaments/Ornaments";
import { StoryDecor } from "@/components/art/StoryArt";
import { PAINTINGS, PAINTING_SIZES } from "@/components/art/paintings";
import { CoupleCast } from "@/components/art/Characters";
import { wedding } from "@/data/wedding";

const SHOWER = ["#e8892b", "#f2b33d", "#c2485a", "#f6c2c0", "#fdf8ec"];

/**
 * Scene 03 — The wedding story: a miniature painting of the mandap in which
 * Samira and Chinmay walk in, exchange varmalas and are showered with
 * petals; their names are then written out in calligraphy.
 */
export default function CoupleReveal() {
  const { groom, bride } = wedding.couple;
  const emblem = wedding.assets.sacredEmblem;

  return (
    <SceneReveal scene="03" className="relative pb-12 text-center" labelledBy="couple-title">
      <VineDivider className="mx-auto mb-6 w-[min(84cqi,22rem)]" data-draw />

      <StoryPlayer>
        <figure className="miniature-frame mx-[calc(3cqi+var(--safe-left))]" aria-label="Painting: Samira and Chinmay exchange varmalas beneath a floral mandap">
          <div className="story-stage">
            <div className="story-cam">
              <div className="art-stage__layer" data-depth="3">
                <Image src={PAINTINGS.storyBackdrop.src} alt="" fill sizes={PAINTING_SIZES} className="object-cover" />
              </div>
              <div className="story-layer">
                <Image src={PAINTINGS.storySet.src} alt="" fill sizes={PAINTING_SIZES} className="object-cover" />
              </div>
              <div className="story-glow" aria-hidden="true" />
              <div className="story-layer">
                <StoryDecor />
              </div>
              <svg className="story-layer" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <CoupleCast story />
              </svg>
            </div>
            <div className="petals story-shower" aria-hidden="true">
              {Array.from({ length: 18 }, (_, i) => (
                <span
                  key={i}
                  className="shower-petal story-petal"
                  style={{ left: `${(i * 37) % 96}%`, background: `linear-gradient(135deg, ${SHOWER[i % 5]}, ${SHOWER[(i + 2) % 5]})` }}
                />
              ))}
            </div>
            <PetalField count={6} palette="mixed" seed={31} />
          </div>
        </figure>

        <div className="relative z-10 mt-7 px-[calc(var(--gutter)+var(--safe-left))]">
          {emblem && (
            <Image src={emblem.src} width={emblem.width} height={emblem.height} alt={emblem.alt} className="mx-auto mb-4 h-auto w-[min(36cqi,8.5rem)] opacity-90" data-reveal />
          )}
          <p className="display text-[clamp(1.2rem,5.6cqi,1.45rem)] italic text-brown" data-reveal>
            {wedding.invitation.lead}
          </p>

          <h1 id="couple-title" className="mt-2">
            <span className="story-name script block text-[length:var(--text-script)] text-maroon">{groom.firstName}</span>
            <span className="story-name script block text-[clamp(1.8rem,9cqi,2.4rem)] text-gold-deep" aria-hidden="true">
              &amp;
            </span>
            <span className="sr-only"> and </span>
            <span className="story-name script block text-[length:var(--text-script)] text-maroon">{bride.firstName}</span>
          </h1>

          <p className="display mx-auto mt-4 max-w-[22rem] text-[clamp(1.15rem,5.2cqi,1.35rem)] italic text-brown" data-reveal>
            {wedding.invitation.request}
          </p>
        </div>
      </StoryPlayer>
    </SceneReveal>
  );
}
