/** Shared positions (400 × 500 scene units) for the couple in the story scene. */
export const COUPLE = {
  ground: 448,
  brideX: 162,
  groomX: 238,
  /** Held varmala positions */
  brideHeld: { x: 190, y: 349 },
  groomHeld: { x: 210.5, y: 346 },
  /** Centre of each varmala once worn */
  onGroom: { x: 231, y: 311 },
  onBride: { x: 169, y: 311 },
  /** How far off-stage each character starts */
  entrance: 250,
} as const;
