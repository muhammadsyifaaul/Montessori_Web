/**
 * useLanding — the single gateway through which all components access
 * website content and site settings.
 *
 * Content is static: text lives in src/content/id.ts and site data
 * in src/config/site.ts. Components must never import those files
 * directly — always call useLanding() instead.
 */
import { settings } from '@/config/site'
import { sections } from '@/content/id'
import type { Landing } from '@/types/landing'

export interface UseLandingResult {
  settings: Landing['settings']
  sections: Landing['sections']
}

export function useLanding(): UseLandingResult {
  return { settings, sections }
}
