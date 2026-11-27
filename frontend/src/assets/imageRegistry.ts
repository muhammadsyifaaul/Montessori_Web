/**
 * Image registry — eager globs placed here (src/assets/) so the generated
 * relative paths from Vite/Rollup are short and don't hit the Windows
 * absolute-path resolution bug that occurs in deeper directories.
 *
 * Imported by useSectionImages.ts. Do not import this file in unit tests.
 */

// Section images — brand/ excluded via negative pattern.
export const sectionImages = import.meta.glob(
  [
    './images/**/*.{jpg,jpeg,png,webp}',
    '!./images/brand/**',
  ],
  { eager: true },
) as Record<string, { default: string }>

// Alt JSON files
export const altJsons = import.meta.glob(
  './images/**/alt.json',
  { eager: true },
) as Record<string, { default: Record<string, string> }>

// Brand logo — separate so it can be imported in AppHeader
export const brandAssets = import.meta.glob(
  './images/brand/**',
  { eager: true, query: '?url', import: 'default' },
) as Record<string, string>

// Remap keys: './images/...' → '/src/assets/images/...'
// (buildSectionImages expects the /src/assets/images/ prefix)
function remapKeys<T>(
  obj: Record<string, T>,
  prefix = './images/',
  replacement = '/src/assets/images/',
): Record<string, T> {
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k.replace(prefix, replacement), v]),
  )
}

export const sectionImagesRemapped = remapKeys(sectionImages)
export const altJsonsRemapped      = remapKeys(altJsons)
