/**
 * The wedding film's layers: the approved cartoon couple (public/*.webp) on
 * floral-stage.webp (783 × 1024). Boxes are in stage pixels, measured from
 * the supplied previews (standing-preview / meeting-preview): both stand on
 * the platform with their feet at y ≈ 880.
 */

export const STAGE = { width: 783, height: 1024, src: "/floral-stage.webp" } as const;

export type Box = { x: number; y: number; w: number; h: number };

/** Stage box → CSS percentages. */
export function boxStyle({ x, y, w, h }: Box) {
  return {
    left: `${(x / STAGE.width) * 100}%`,
    top: `${(y / STAGE.height) * 100}%`,
    width: `${(w / STAGE.width) * 100}%`,
    height: `${(h / STAGE.height) * 100}%`,
  } as const;
}

/** Full sprite (incl. its transparent padding) scaled so its figure stands
 *  `figureH` tall, centred on `cx`, feet on `feetY`. */
function place(img: { w: number; h: number; pad: number }, figureH: number, cx: number, feetY = 880): Box {
  const s = figureH / (img.h - img.pad * 2);
  return { x: cx - (img.w * s) / 2, y: feetY - (img.h - img.pad) * s, w: img.w * s, h: img.h * s };
}

const GROOM_X = 265;
const BRIDE_X = 525;
const GROOM_H = 644;
const BRIDE_H = 595;

export const ACTORS = {
  groomEnter: { src: "/groom-enter.webp", box: place({ w: 492, h: 1036, pad: 12 }, GROOM_H, GROOM_X) },
  groomStand: { src: "/groom-standing.webp", box: place({ w: 177, h: 515, pad: 12 }, GROOM_H, GROOM_X) },
  brideEnter: { src: "/bride-enter.webp", box: place({ w: 582, h: 975, pad: 12 }, BRIDE_H, BRIDE_X) },
  brideStand: { src: "/bride-standing.webp", box: place({ w: 176, h: 507, pad: 12 }, BRIDE_H, BRIDE_X) },
} as const;

/**
 * Varmalas (drawn U-shaped jasmine garlands, aspect 100 : 140).
 * `held`: in the giver's hands (Samira's clasped hands, Chinmay's right hand).
 * `worn`: resting on the receiver's shoulders, around the neck.
 */
export const VARMALAS = {
  fromBride: { held: { x: 503, y: 588, w: 62, h: 87 }, worn: { x: 209, y: 341, w: 102, h: 143 } },
  fromGroom: { held: { x: 300, y: 592, w: 62, h: 87 }, worn: { x: 471, y: 391, w: 96, h: 134 } },
} as const;

/** Brass diyas at the foot of the platform. */
export const DIYAS: Box[] = [
  { x: 96, y: 902, w: 46, h: 49 },
  { x: 641, y: 902, w: 46, h: 49 },
];
