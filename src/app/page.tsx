import fs from "node:fs";
import path from "node:path";
import WeddingExperience from "@/components/WeddingExperience";
import DivineBlessings from "@/components/DivineBlessings";
import CoupleReveal from "@/components/CoupleReveal";
import WeddingDetails from "@/components/WeddingDetails";
import VenueSection from "@/components/VenueSection";
import ClosingSection from "@/components/ClosingSection";
import { wedding } from "@/data/wedding";

/** The song is wired up only when the authorised audio file is present. */
function musicSource(): string | null {
  return fs.existsSync(path.join(process.cwd(), "public", wedding.music.file)) ? wedding.music.file : null;
}

/**
 * Scenes 02–06 are Server Components (static HTML); their animations are
 * small client islands. WeddingExperience is the client shell that owns the
 * curtain (Scene 01), scroll lock, Replay and the background music.
 */
export default function Home() {
  return (
    <WeddingExperience musicSrc={musicSource()}>
      <DivineBlessings />
      <CoupleReveal />
      <WeddingDetails />
      <VenueSection />
      <ClosingSection />
    </WeddingExperience>
  );
}
