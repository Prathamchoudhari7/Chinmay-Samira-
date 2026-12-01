/**
 * Pre-rendered static painted layers (WebP, 2.5× of the 400-unit scene).
 * Source artwork: the SVG components in src/components/art and
 * src/components/ornaments/SceneArt.tsx, viewable at /art-source in dev.
 * Re-render after editing them (see ASSETS.md), and bump the -vN suffix so
 * browsers and the image optimiser pick up the new file.
 */
export const PAINTINGS = {
  storyBackdrop: { src: "/images/story-backdrop-v3.webp", width: 1000, height: 1375 },
  storySet: { src: "/images/story-set-v3.webp", width: 1000, height: 1250 },
  /** Arched, transparent outside the arch */
  closingVignette: { src: "/images/closing-vignette-v3.webp", width: 1000, height: 1250 },
} as const;

/** Rendered width of a painting: full canvas column minus the frame. */
export const PAINTING_SIZES = "(max-width: 480px) 94vw, 456px";
