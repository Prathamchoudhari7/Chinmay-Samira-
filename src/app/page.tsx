import WeddingExperience from "@/components/WeddingExperience";
import DivineBlessings from "@/components/DivineBlessings";
import CoupleReveal from "@/components/CoupleReveal";
import WeddingDetails from "@/components/WeddingDetails";
import VenueSection from "@/components/VenueSection";
import ClosingSection from "@/components/ClosingSection";

/**
 * Scenes 02–06 are Server Components (static HTML, no client JS).
 * WeddingExperience is the client shell that owns the entrance (Scene 01),
 * scroll lock and music; it receives the scenes as children.
 */
export default function Home() {
  return (
    <WeddingExperience>
      <DivineBlessings />
      <CoupleReveal />
      <WeddingDetails />
      <VenueSection />
      <ClosingSection />
    </WeddingExperience>
  );
}
