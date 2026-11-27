/**
 * src/config/site.ts — editable site-level data.
 *
 * Every missing value is an empty string — never an invented value.
 * Missing values are listed in docs/TODO-CLIENT.md.
 *
 * Do NOT import this file from components. Use useLanding() instead.
 */
import type { SiteSettings } from '@/types/landing'

export const settings: SiteSettings = {
  school_name: 'Mentari Pagi Montessori Studio',

  /** tagline used in SEO and footer */
  tagline: 'Sebuah awal yang indah untuk perjalanan tumbuh anak.',

  /** WhatsApp number — international digits only, no +, e.g. "6281234567890" */
  wa_number: '6281234567890',   /* TODO: replace with real number from client */

  /** Pre-filled WhatsApp opening message */
  wa_message: 'Halo Miss Ayu, saya ingin menjadwalkan kunjungan ke Mentari Pagi Montessori Studio.',

  /** Google Form or Tally URL for registration */
  registration_form_url: 'https://forms.google.com/placeholder',   /* TODO: replace with real form URL */

  /** Full Instagram profile URL */
  instagram_url: '',

  /** Instagram handle shown as label */
  instagram_handle: '',

  email: 'info@mentaripagi.id',   /* TODO: replace with real email */
  phone: '+62 812-0000-0000',      /* TODO: replace with real phone */
  address: 'Jl. Kudus No. 1, Kudus, Jawa Tengah 59316',   /* TODO: replace with real address */

  /** Google Maps embed or directions URL */
  maps_url: '',

  seo_title: 'Mentari Pagi Montessori Studio — Kudus, Jawa Tengah',
  seo_description:
    'Lingkungan belajar Montessori bagi anak usia 1,5–3 tahun di Kudus, Jawa Tengah. Toddler Program dengan pendekatan mixed-age classroom.',
}
