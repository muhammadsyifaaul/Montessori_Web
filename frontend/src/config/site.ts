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
  school_name: 'Mentari Pagi Montessori Preschool',

  /** tagline used in SEO and footer */
  tagline: 'Sebuah awal yang indah untuk perjalanan tumbuh anak.',

  /** WhatsApp number — international digits only, no +, e.g. "6281234567890" */
  wa_number: '6287851242214',

  /** Pre-filled WhatsApp opening message */
  wa_message: 'Halo Miss Ayu, saya ingin menjadwalkan kunjungan ke Mentari Pagi Montessori Preschool.',

  /** Google Form or Tally URL for registration — leave empty until client provides the real link */
  registration_form_url: '',

  /** Full Instagram profile URL */
  instagram_url: '',

  /** Instagram handle shown as label */
  instagram_handle: '',

  email: 'mentaripagimontessori@gmail.com',
  phone: '+62 878-5124-2214',
  address: 'Prambatan Kidul, Kecamatan Kaliwungu, Kabupaten Kudus',

  /** Google Maps embed or directions URL */
  maps_url: '',

  seo_title: 'Mentari Pagi Montessori Preschool — Kudus, Jawa Tengah',
  seo_description:
    'Lingkungan belajar Montessori bagi anak usia 1,5–3 tahun di Kudus, Jawa Tengah. Toddler Program dengan pendekatan mixed-age classroom.',
}
