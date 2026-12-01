# Chinmay & Samira — Wedding Invitation

A mobile-first animated marriage patrika: a royal theatre curtain opens by
itself onto a sequence of hand-painted miniature chapters. Built with Next.js
App Router, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger and native HTML
audio.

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
| 01 | `CurtainIntro` | Velvet curtain, gold arch, valance, garland, tassels, diyas and monogram. Opens **automatically** after about 0.7 s, in about 3 s. |
| 02 | `DivineBlessings` | Mandalas, temple arch, Venkateshwara artwork from CWIE.pdf, Marathi blessings revealed one by one |
| 03 | `CoupleReveal` + `StoryPlayer` | Painted mandap. Samira and Chinmay walk in, exchange varmalas, petals fall, and their names are written in calligraphy |
| 04 | `WeddingDetails` | Patrika-style date on a gold mandala, with a countdown in gold rosettes (IST) |
| 05 | `VenueSection` | Cusped temple arch with toran, address, Get Directions, Add to Calendar (Google / `.ics`) |
| 06 | `ClosingSection` | Closing painting, closing message, Share (Web Share / WhatsApp / copy link), Replay |

## Robustness

- **Curtain safety nets:** the curtain can never trap a guest. There is a
  JavaScript timeout at 6.5 s, plus a CSS failsafe at 8 s for when
  JavaScript never runs.
- **Reduced motion:** a short cross-fade replaces the curtain animation, and
  every scene shows in its final state.
- **Lightweight scenery:** static painted layers ship as WebP (see
  `ASSETS.md`); only the animated parts are live SVG. Decorative CSS loops
  pause while off screen.

## Where things live

- `src/data/wedding.ts`: all wedding details (single source of truth)
- `src/components/art/`: the characters, story painting and rendered-painting manifest
- `src/components/ornaments/`: SVG ornaments, monogram and petals
- `src/app/invitation.ics/route.ts`: calendar file, prerendered at build time
- `src/app/art-source/`: dev-only view of the editable SVG painting layers
- `reference/`: private reference photo (git-ignored, never served)
- `ASSETS.md`: artwork inventory, re-render steps and the missing music

## Deploying

- Set `NEXT_PUBLIC_SITE_URL` to the live address so link previews use
  absolute URLs. On Vercel this is optional.
- `noindex, nofollow` is set, but it is **not** access control: anyone with
  the link can open the invitation.
