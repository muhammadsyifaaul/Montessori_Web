/**
 * Returns the OG image URL if brand/og-image.jpg is present in the registry,
 * otherwise returns null. Used by useSeo().
 */
import { brandAssets } from '@/assets/imageRegistry'

export function buildOgImageUrl(): string | null {
  const entry = Object.entries(brandAssets).find(([path]) =>
    /og-image\.(jpg|jpeg|png|webp)$/i.test(path),
  )
  return entry ? entry[1] : null
}
