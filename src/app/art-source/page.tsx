import { notFound } from "next/navigation";
import { SvgDefs } from "@/components/ornaments/Ornaments";
import { ClosingVignette } from "@/components/ornaments/SceneArt";
import { StoryBackdrop, StorySet } from "@/components/art/StoryArt";
import { CoupleCast } from "@/components/art/Characters";

/**
 * DEVELOPMENT ONLY — the editable SVG source of the static painted layers.
 * The live site ships these as pre-rendered WebP (see ASSETS.md →
 * "Re-rendering the painted layers"), which keeps the page light on phones.
 * Returns 404 in production builds.
 */
export default function ArtSource() {
  if (process.env.NODE_ENV === "production") notFound();

  const box = { position: "relative", width: 400, background: "transparent" } as const;
  return (
    <div style={{ display: "grid", gap: 24, padding: 24, background: "#888" }}>
      <SvgDefs />
      <style>{`[id] > svg, [id] > div > svg { width: 100%; height: 100%; display: block; }`}</style>
      <div id="story-backdrop" style={{ ...box, height: 550 }}>
        <StoryBackdrop />
      </div>
      <div id="story-set" style={{ ...box, height: 500 }}>
        <StorySet />
      </div>
      <div id="closing-vignette" style={{ ...box, height: 500 }}>
        <ClosingVignette couple={<CoupleCast scale={1.24} />} />
      </div>
    </div>
  );
}
