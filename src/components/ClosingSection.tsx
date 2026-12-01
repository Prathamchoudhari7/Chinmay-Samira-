import Image from "next/image";
import SceneReveal from "@/components/SceneReveal";
import ClosingActions from "@/components/ClosingActions";
import InViewGate from "@/components/InViewGate";
import PetalField from "@/components/ornaments/PetalField";
import { Diya, Lotus, LotusDivider, Mandala, VineDivider } from "@/components/ornaments/Ornaments";
import { CornerBouquet, NameFlourish } from "@/components/ornaments/Luxe";
import { wedding } from "@/data/wedding";

const CORNERS = ["tl", "tr", "bl", "br"] as const;
const SIZES = "(max-width: 480px) 90vw, 430px";

/**
 * Scene 06 — the closing shot: the couple's portrait in a gilded arch at
 * golden hour, with a soft parallax drift, light rays and falling rose
 * petals; brass lamps and a lotus at its foot; the closing words, the
 * signature, Share and Replay.
 */
export default function ClosingSection() {
  const { dayOfWeek, dateLabel } = wedding.event;

  return (
    <SceneReveal scene="06" className="relative pb-[calc(3rem+var(--safe-bottom))] text-center" labelledBy="closing-title">
      <VineDivider className="mx-auto mb-6 w-[min(84cqi,22rem)]" data-draw />

      <InViewGate className="finale">
        <div className="finale__inner">
          {CORNERS.map((c) => (
            <CornerBouquet key={c} className={`finale__corner finale__corner--${c}`} />
          ))}
          <Mandala className="finale__mandala" />

          <h2 id="closing-title" className="sr-only">
            With love, {wedding.couple.displayName}
          </h2>

          <figure className="finale__arch" data-reveal>
            <div className="finale__window">
              <div className="finale__scene" data-depth="3">
                <Image
                  src="/couple-portrait.webp"
                  alt="Chinmay in a navy sherwani and Samira in a blue saree, smiling together"
                  fill
                  sizes={SIZES}
                  quality={85}
                  className="finale__portrait"
                />
              </div>
              <div className="finale__dusk" aria-hidden="true" />
              <div className="finale__rays" aria-hidden="true" />
              <PetalField count={9} palette="rose" seed={64} />
            </div>
          </figure>

          <div className="finale__lamps" aria-hidden="true">
            <Diya className="finale__lamp" />
            <Lotus className="finale__lotus" />
            <Diya className="finale__lamp" />
          </div>

          {wedding.closing.lines.map((line, i) => (
            <p
              key={line}
              className={`display mx-auto max-w-[21rem] text-balance italic ${i === 0 ? "mt-3 text-[clamp(1.3rem,6.2cqi,1.55rem)] leading-snug text-maroon" : "mt-3 text-[clamp(1.1rem,5.2cqi,1.3rem)] text-brown"}`}
              data-reveal
            >
              {line}
            </p>
          ))}

          <LotusDivider className="mx-auto my-5 w-[min(52cqi,12rem)]" data-reveal />

          <div data-reveal>
            <p className="display text-[1.15rem] italic text-brown-soft">{wedding.closing.signOff}</p>
            <p className="script mt-1 text-[clamp(2.7rem,13.5cqi,3.5rem)] leading-tight text-maroon">{wedding.couple.displayName}</p>
            <NameFlourish className="mx-auto -mt-1 w-[min(70cqi,17rem)]" data-draw />
            <p className="eyebrow mt-3 text-[0.68rem] leading-relaxed">
              {dayOfWeek} · {dateLabel}
              <br />
              {wedding.venue.name}, {wedding.venue.city}
            </p>
          </div>

          <div data-reveal>
            <ClosingActions />
          </div>
        </div>
      </InViewGate>
    </SceneReveal>
  );
}
