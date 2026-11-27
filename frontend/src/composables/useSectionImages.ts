/**
 * useSectionImages — reads images from a per-section folder.
 *
 * Usage:
 *   const { images, isEmpty } = useSectionImages('daily-life')
 *   const { images, isEmpty } = useSectionImages('community/family-outing')
 *
 * Re-exports types and pure logic from sectionImageUtils for use in tests
 * and other composables without triggering Vite globs.
 */
export type { SectionImage, UseSectionImagesResult, ImageGlob, AltJsonGlob } from './sectionImageUtils'
export { nameToAlt, buildSectionImages } from './sectionImageUtils'

import { buildSectionImages } from './sectionImageUtils'
import type { UseSectionImagesResult } from './sectionImageUtils'

import { sectionImagesRemapped, altJsonsRemapped } from '@/assets/imageRegistry'

export function useSectionImages(folder: string): UseSectionImagesResult {
  return buildSectionImages(folder, sectionImagesRemapped, altJsonsRemapped, import.meta.env.DEV)
}
