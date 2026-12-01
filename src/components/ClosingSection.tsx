import Image from "next/image";
import SceneReveal from "@/components/SceneReveal";
import ClosingActions from "@/components/ClosingActions";
import InViewGate from "@/components/InViewGate";
import PetalField from "@/components/ornaments/PetalField";
import Monogram from "@/components/ornaments/Monogram";
import { Diya, LotusDivider, Mandala, VineDivider } from "@/components/ornaments/Ornaments";
import { CornerBouquet, NameFlourish } from "@/components/ornaments/Luxe";
import { Strand, Swag } from "@/components/art/StoryArt";
import { PAINTINGS } from "@/components/art/paintings";
import { wedding } from "@/data/wedding";

const CORNERS = ["tl", "tr", "bl", "br"] as const;

/**
 * Scene 06 — The closing page of the patrika: a bordered folio with floral
 * corners, a swaying toran, an arched miniature of the garlanded couple
 * between glowing diyas, the closing words and a signed farewell.
 */
export default function ClosingSection() {
  const { dayOfWeek, dateLabel } = wedding.event;

  return (
    <SceneReveal scene="06" className="relative pb-[calc(3.5rem+var(--safe-bottom))] text-center" labelledBy="closing-title">
      <VineDivider className="mx-auto mb-7 w-[min(84cqi,22rem)]" data-draw />

      <InViewGate className="patrika">
        <div className="patrika__inner">
          {CORNERS.map((c) => (
            <CornerBouquet key={c} className={`patrika__corner patrika__corner--${c}`} />
          ))}

          {/* toran of marigold and jasmine with swaying strands */}
          <svg className="patrika__toran" viewBox="0 0 360 92" aria-hidden="true">
            <Swag x0={6} x1={180} y={6} depth={12} count={22} r={4.4} kinds={["marigold"]} />
            <Swag x0={180} x1={354} y={6} depth={12} count={22} r={4.4} kinds={["marigold"]} />
            <Swag x0={6} x1={180} y={4} depth={8} count={26} r={2.5} kinds={["jasmine"]} />
            <Swag x0={180} x1={354} y={4} depth={8} count={26} r={2.5} kinds={["jasmine"]} />
            {[
              [6, 9, 0], [62, 6, 0.5], [118, 7, 1], [180, 5, 0.2], [242, 7, 0.8], [298, 6, 0.4], [354, 9, 1.2],
            ].map(([x, n, d]) => (
              <Strand key={x} x={x} y={8} count={n} r={3.4} kinds={x % 2 ? ["jasmine", "marigold"] : ["marigold", "rose"]} delay={d} />
            ))}
          </svg>

          <Monogram tone="ink" size="min(22cqi, 6rem)" className="mx-auto mt-[22cqi]" />

          <h2 id="closing-title" className="sr-only">
            With love
          </h2>

          <figure className="patrika__vignette" data-reveal>
            <Image
              src={PAINTINGS.closingVignette.src}
              width={PAINTINGS.closingVignette.width}
              height={PAINTINGS.closingVignette.height}
              alt="Samira and Chinmay, garlanded, beneath an arch in golden light"
              sizes="(max-width: 480px) 76vw, 360px"
              className="h-auto w-full"
            />
            <PetalField count={6} palette="mixed" seed={64} />
          </figure>
          <div className="patrika__lamps" aria-hidden="true">
            <Diya className="w-[11cqi] max-w-12" />
            <Diya className="w-[11cqi] max-w-12" />
          </div>

          {wedding.closing.lines.map((line, i) => (
            <p
              key={line}
              className={`display mx-auto max-w-[21rem] italic text-brown ${i === 0 ? "mt-4 text-[clamp(1.25rem,6cqi,1.5rem)]" : "mt-3 text-[clamp(1.1rem,5.2cqi,1.3rem)] text-brown-soft"}`}
              data-reveal
            >
              {line}
            </p>
          ))}

          <LotusDivider className="mx-auto my-6 w-[min(52cqi,12rem)]" data-reveal />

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

          <Mandala className="patrika__mandala" />
        </div>
      </InViewGate>
    </SceneReveal>
  );
}
