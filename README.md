# Chinmay & Samira — Wedding Invitation

Live: https://chinmay-weds-samira.vercel.app/

A mobile-first animated marriage patrika built with Next.js App Router,
TypeScript, Tailwind CSS v4 and GSAP + ScrollTrigger.

## Scripts

| Command             | Purpose                         |
| ------------------- | ------------------------------- |
| `npm run dev`       | Dev server (Turbopack)          |
| `npm run lint`      | ESLint                          |
| `npm run typecheck` | Route type generation + `tsc`   |
| `npm run build`     | Production build                |

## The experience

| # | Component | Content |
|---|---|---|
| 01 | `CurtainIntro` | Royal velvet curtain with monogram. Opens **automatically**. |
| 02 | `DivineBlessings` | Venkateshwara artwork from CWIE.pdf and the Marathi blessings |
| 03 | `CoupleReveal` + `StoryPlayer` | Wedding film on `floral-stage.webp` (see below) |
| 04 | `WeddingDetails` | Date on a gold mandala, live countdown (IST) |
| 05 | `VenueSection` | Address, Get Directions, Add to Calendar (Google / `.ics`) |
| 06 | `ClosingSection` | `couple-portrait.webp` in a gilded arch, closing words, Share, Replay |
| ♪ | `MusicControl` | Native-audio `public/audio/bol-halke-halke.mp3` with a floating ON/OFF button |

The wedding film runs in this order:

1. Chinmay enters from the left and Samira from the right.
2. They cross-fade into their standing poses.
3. They pause together.
4. The varmalas are exchanged: Samira's goes to Chinmay first, then his to her.
5. Petals and sparkles fall, then the names appear in calligraphy.

## Music

- Native `<audio>` that loops and fades in.
- Playback is attempted as the curtain opens. Mobile browsers usually block
  that, so it starts on the guest's first tap.
- The music button and the guest's mute choice persist across Replay.
- Set where the song starts with `wedding.music.startAt` in `src/data/wedding.ts`.
- If the file is missing, the site stays silent and shows no button.

## Where things live

- `src/data/wedding.ts`: all wedding details and the canonical URL
- `src/components/story/`: stage layout (`storyArt.ts`), couple, varmala SVG
- `src/components/ornaments/`: SVG ornaments, monogram, petals
- `ASSETS.md`: artwork inventory and which extra poses would allow moving arms

`noindex, nofollow` is set, but it is not access control: anyone with the link
can open the invitation.
