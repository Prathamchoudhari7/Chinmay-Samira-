import Image from "next/image";
import Varmala from "@/components/story/Varmala";
import { ACTORS, boxStyle, VARMALAS } from "@/components/story/storyArt";

const SIZES = "(max-width: 480px) 46vw, 230px";

/**
 * Chinmay (navy sherwani) and Samira (blue saree), the approved cartoon
 * characters, on the floral stage. Walking poses enter; standing poses
 * meet. The varmalas sit around their necks in the markup (the finished
 * scene, shown as-is without motion); StoryPlayer starts them in the
 * giver's hands and plays the exchange.
 */
export default function Couple() {
  return (
    <>
      <div className="story-actor story-actor--groom" data-pose="enter" style={boxStyle(ACTORS.groomEnter.box)}>
        <Image src={ACTORS.groomEnter.src} alt="" fill sizes={SIZES} className="story-img" />
      </div>
      <div className="story-actor story-actor--bride" data-pose="enter" style={boxStyle(ACTORS.brideEnter.box)}>
        <Image src={ACTORS.brideEnter.src} alt="" fill sizes={SIZES} className="story-img" />
      </div>
      <div className="story-actor story-actor--groom" data-pose="stand" style={boxStyle(ACTORS.groomStand.box)}>
        <Image src={ACTORS.groomStand.src} alt="" fill sizes={SIZES} className="story-img" />
      </div>
      <div className="story-actor story-actor--bride" data-pose="stand" style={boxStyle(ACTORS.brideStand.box)}>
        <Image src={ACTORS.brideStand.src} alt="" fill sizes={SIZES} className="story-img" />
      </div>

      {/* Samira's varmala → Chinmay; Chinmay's → Samira (worn positions) */}
      <div className="story-varmala story-varmala--to-groom" style={boxStyle(VARMALAS.fromBride.worn)}>
        <Varmala className="h-full w-full" />
      </div>
      <div className="story-varmala story-varmala--to-bride" style={boxStyle(VARMALAS.fromGroom.worn)}>
        <Varmala className="h-full w-full" />
      </div>
    </>
  );
}
