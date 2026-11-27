/**
 * useLanding — the single gateway through which all components access
 * website content and site settings.
 *
 * Today it reads synchronously from the local TypeScript files.
 * The return shape is designed so the data source can be replaced with
 * an async API call later without touching any component.
 *
 * Components must NEVER import src/content or src/config directly.
 */
import { settings } from '@/config/site'
import { sections } from '@/content/id'
import type { Landing } from '@/types/landing'

export type LandingStatus = 'ready' | 'loading' | 'error'

export interface UseLandingResult {
  settings: Landing['settings']
  sections: Landing['sections']
  /** 'ready' always for now; reserved for future async loading state. */
  status: LandingStatus
}

export function useLanding(): UseLandingResult {
  return {
    settings,
    sections,
    status: 'ready',
  }
}
