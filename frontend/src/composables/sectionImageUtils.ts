/**
 * Pure utilities for section image loading.
 * No import.meta.glob here — safe to import in tests without Vite.
 */

export interface SectionImage {
  src: string
  srcset: string
  alt: string
  name: string   // bare file name, e.g. "01-toddler-at-shelf.jpg"
  order: number  // 0-indexed sort position
}

export interface UseSectionImagesResult {
  images: SectionImage[]
  isEmpty: boolean
}

export type ImageGlob   = Record<string, { default: string }>
export type AltJsonGlob = Record<string, { default: Record<string, string> }>

/** Convert "01-toddler-at-shelf.jpg" → "toddler at shelf" */
export function nameToAlt(fileName: string): string {
  return fileName
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+-/, '')
    .replace(/[-_]/g, ' ')
}

const _loggedEmpty = new Set<string>()

export function buildSectionImages(
  folder: string,
  imageGlob: ImageGlob,
  altGlob: AltJsonGlob,
  isDev = false,
): UseSectionImagesResult {
  const folderPrefix = `/src/assets/images/${folder}`

  const entries = Object.entries(imageGlob).filter(([path]) => {
    const dir = path.substring(0, path.lastIndexOf('/'))
    return dir === folderPrefix
  })

  if (entries.length === 0) {
    if (isDev && !_loggedEmpty.has(folder)) {
      _loggedEmpty.add(folder)
      console.info(`[useSectionImages] folder is empty → ornament panel: ${folder}`)
    }
    return { images: [], isEmpty: true }
  }

  const altKey = `${folderPrefix}/alt.json`
  const altMap: Record<string, string> = altGlob[altKey]?.default ?? {}

  const images: SectionImage[] = entries
    .map(([path, mod]) => {
      const name = path.substring(path.lastIndexOf('/') + 1)
      const src  = mod.default
      const alt  = altMap[name] ?? nameToAlt(name)
      return { src, srcset: src, alt, name, order: 0 }
    })
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((img, i) => ({ ...img, order: i }))

  return { images, isEmpty: false }
}
