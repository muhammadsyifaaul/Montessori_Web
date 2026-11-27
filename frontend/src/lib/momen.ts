/**
 * momen.ts — pure logic for the optional Momen (gallery) section.
 *
 * The Momen section only renders when the gallery folder has ≥ 3 photos.
 * This threshold is defined here as a named constant so both the component
 * and the unit test reference the same value.
 */
export const MOMEN_MIN_PHOTOS = 3

/**
 * Returns true when the gallery should be shown.
 * Accepts the total photo count so it can be tested without Vite globs.
 */
export function shouldShowMomen(photoCount: number): boolean {
  return photoCount >= MOMEN_MIN_PHOTOS
}
