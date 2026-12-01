# Asset inventory — Chinmay & Samira wedding invitation

## Artwork in use

| Asset | Where it lives | Source | Used in |
|---|---|---|---|
| Lord Venkateshwara artwork | `public/images/divine-blessings.webp` (748×659, transparent) | Extracted from CWIE.pdf, page 1 | Divine Blessings |
| Chakra · Namam · Shankha emblem | `public/images/sacred-emblem.webp` (246×89, transparent) | Extracted from CWIE.pdf, page 2 | Wedding story, share preview |
| **Chinmay & Samira characters** | `src/components/art/Characters.tsx` (live SVG, animated) | Original hand-drawn SVG miniatures | Wedding story (animated), closing painting |
| Story sky & hills | `public/images/story-backdrop-v3.webp` (1000×1375) | Rendered from `StoryBackdrop` in `src/components/art/StoryArt.tsx` | Wedding story (parallax layer) |
| Courtyard, palace & mandap (drapes, garlands) | `public/images/story-set-v3.webp` (1000×1250, transparent) | Rendered from `StorySet` | Wedding story |
| Swaying flower strands, samai lamps | `StoryDecor` (live SVG) | Original SVG | Wedding story (animated) |
| Closing arched vignette | `public/images/closing-vignette-v3.webp` (1000×1250, transparent outside the arch) | Rendered from `ClosingVignette` + `CoupleCast` in `SceneArt.tsx` | Closing page |
| Curtain (velvet, trims, valance, tassels, flower clusters), mandalas, lotus, diyas, vines, corner bouquets, monogram | `src/components/ornaments/` and `globals.css` (live SVG/CSS) | Original | Throughout |
| WhatsApp / Open Graph preview | `src/app/opengraph-image.jpg` (1200×630) | Composed from the site's typography and ornaments | Link previews |

### About the characters

Chinmay and Samira are original SVG illustrations drawn in profile, the
convention of Rajput and Pahari miniature painting. They take cues from the
couple's photograph:

- **Samira:** soft round face, long dark hair, red bindi, Maharashtrian nath
  and jhumkas.
- **Chinmay:** full trimmed beard and moustache, thick brows and a warm smile.

Their attire is artistic:

- **Samira:** a deep magenta Paithani with a gold zari border and a green
  blouse, green bangles, gold jewellery, nath, mundavalya, and a gajra on an
  ambada bun.
- **Chinmay:** an ivory sherwani with gold detailing, a maroon shela, a maroon
  Maharashtrian pheta with zari bands and turra, and mundavalya.

Each character is built from independent layers:

- the whole figure;
- the hem or skirt drape;
- three arm poses (holding, raising, resting);
- a held garland and a worn garland.

This is how the story scene can walk them in and exchange the varmalas. The
movement is translation with a gentle step-bob and hem sway, not a frame-by-frame
walk cycle.

No AI image generation was available, so the figures are hand-built vector
art and not painted illustrations. A professionally painted pair can replace
them later. To do that, supply separate transparent bride and groom images in
the same three arm poses (see the layer list above).

## Private reference (not published)

The couple's photograph is kept in **`reference/couple-photo-reference.jpeg`**.
It sits outside `public/`, so the site never serves it, and `/reference/` is
listed in `.gitignore`. It was only a character reference and is never shown
on the invitation.

## Re-rendering the painted layers

The static layers are drawn as SVG components and shipped as WebP, so phones
do not have to paint thousands of vector shapes. After editing `StoryArt.tsx`,
`SceneArt.tsx` or `Characters.tsx`:

1. Run `npm run dev` and open **`/art-source`**. This route exists in
   development only; production returns 404.
2. Screenshot each of `#story-backdrop`, `#story-set` and `#closing-vignette`
   at a **2.5× device scale**, with a transparent background for
   `#story-set` and `#closing-vignette`.
3. Save the screenshots as WebP in `public/images/` under the next version
   suffix (for example `-v4`). Update `src/components/art/paintings.ts` to
   match, so browsers and the image optimiser do not keep the old picture.
   Quality 82–88 works well.

## Still missing

| Asset | Destination | Notes |
|---|---|---|
| Background music | `public/audio/wedding-music.mp3`, then set `wedding.music.src` in `src/data/wedding.ts` | Needs a **licensed** soft shehnai or instrumental piece: loopable, 128–160 kbps, under about 3 MB. Until it's added, no music control appears. |

## Not used (found on this computer)

These files in `Downloads/` were deliberately left out:

- The Vecteezy cartoon couple: the art direction excludes cartoons, and its
  licence requires attribution.
- The Vecteezy Ganesh icon, gold sparkles and the free-vector marigold
  garland: their licences are unconfirmed, and SVG equivalents are drawn
  instead.

CWIE.pdf was designed in Canva. Please confirm its licence allows the
extracted devotional artwork to be used on a website.
