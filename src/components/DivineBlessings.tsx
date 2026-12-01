import Image from "next/image";
import SceneReveal from "@/components/SceneReveal";
import { Diya, Lotus, LotusDivider, Mandala } from "@/components/ornaments/Ornaments";
import PetalField from "@/components/ornaments/PetalField";
import { wedding } from "@/data/wedding";

/**
 * Scene 02 — Divine blessings, after page 1 of CWIE.pdf: lotus mandalas,
 * ivory temple arch, the original Venkateshwara artwork and the Marathi
 * blessings, revealed line by line.
 */
export default function DivineBlessings() {
  const [first, ...rest] = wedding.blessings;
  const art = wedding.assets.divineArt;

  return (
    <SceneReveal scene="02" gate className="scene overflow-hidden pt-[14cqi]" labelledBy="blessings-title">
      <h2 id="blessings-title" className="sr-only">
        Divine blessings
      </h2>

      <Mandala className="blessings__mandala" style={{ top: "-36cqi" }} data-reveal />

      <div className="blessings__arch" style={{ paddingTop: "56cqi", paddingBottom: "62cqi" }}>
        <p lang="mr" className="devanagari text-[clamp(1.05rem,4.8cqi,1.2rem)] text-brown" data-reveal>
          {first}
        </p>

        {art && (
          <div className="blessings__art" data-reveal>
            <Image
              src={art.src}
              width={art.width}
              height={art.height}
              alt={art.alt}
              priority
              sizes="(max-width: 480px) 74vw, 355px"
              className="h-auto w-full"
            />
          </div>
        )}

        <ul lang="mr" className="blessings__list devanagari" aria-label="Blessings">
          {rest.map((line) => (
            <li key={line} data-reveal>
              {line}
            </li>
          ))}
        </ul>

        <LotusDivider className="mx-auto mt-6 w-[min(62cqi,15rem)]" data-reveal />

        <p className="display mt-4 text-[clamp(1.45rem,7.4cqi,1.9rem)] italic leading-snug text-brown" data-reveal>
          {wedding.divineBlessing.lead}
          <br />
          <span className="text-maroon">{wedding.divineBlessing.deity}</span>
        </p>

        <div className="mt-6 flex items-end justify-center gap-4" data-reveal>
          <Diya className="w-9" />
          <Lotus className="w-20" />
          <Diya className="w-9" />
        </div>
      </div>

      <PetalField count={6} palette="marigold" seed={5} />
      <Mandala className="blessings__mandala" style={{ bottom: "-54cqi" }} />
    </SceneReveal>
  );
}
