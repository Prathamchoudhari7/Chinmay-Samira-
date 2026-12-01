# Asset inventory — Chinmay & Samira wedding invitation

| Asset | File | Used in |
|---|---|---|
| Approved cartoon couple: walking poses | `public/groom-enter.webp`, `public/bride-enter.webp` | Wedding film. Chinmay enters from the left, Samira from the right. |
| Approved cartoon couple: standing poses | `public/groom-standing.webp`, `public/bride-standing.webp` | Wedding film: meeting and varmala |
| Floral wedding stage | `public/floral-stage.webp` (783×1024) | Wedding film background |
| Couple portrait | `public/couple-portrait.webp` | Closing scene (gilded arch) |
| Layout references (not displayed) | `public/meeting-preview.webp`, `standing-preview.webp`, `mandap-alternate.webp` | Positions were measured from the previews |
| Varmalas (jasmine with red roses) | `src/components/story/Varmala.tsx` (SVG) | Held, exchanged and worn in the film |
| Lord Venkateshwara artwork, sacred emblem | `public/images/divine-blessings.webp`, `sacred-emblem.webp` | Divine Blessings, film |
| Curtain, mandalas, lotus, diyas, monogram | `src/components/ornaments/`, `globals.css` | Opening (unchanged from production) and throughout |

Positions on the stage are in `src/components/story/storyArt.ts`.

## Varmala exchange: what the artwork allows

There are no arm-lifting poses, so the drawn varmala is raised over the
partner's head and lowered onto their shoulders while they lean in. The
characters' arms do not move.

For a fully articulated exchange, supply these transparent poses in the same
style and at the same scale as the standing poses:

1. Bride raising a garland with both hands
2. Groom raising a garland with both hands
3. Bride with her hands lowered after placing it
4. Groom with his hands lowered after placing it

## Music

Place an **authorised** MP3 at `public/audio/bol-halke-halke.mp3` and rebuild.
The small ON/OFF button then appears automatically. Set the start passage
with `wedding.music.startAt` (seconds) in `src/data/wedding.ts`. Without the
file, the site stays silent and shows no button.

`artwork/` holds the earlier painted-couple source files. They are not used
or served.
