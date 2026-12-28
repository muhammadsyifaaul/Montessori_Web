/**
 * Landing type — the shape a future API endpoint would return.
 * Components must only read content through useLanding(), never by
 * importing src/content or src/config directly.
 */

// ── Settings (site-level config) ─────────────────────────────────────────────
export interface SiteSettings {
  school_name: string
  tagline: string
  wa_number: string          // international digits only, no +, e.g. "6281234567890"
  wa_message: string         // pre-filled WhatsApp message
  registration_form_url: string
  instagram_url: string
  instagram_handle: string   // e.g. "@mentaripagi"
  email: string
  phone: string
  address: string
  maps_url: string
  seo_title: string
  seo_description: string
}

// ── Section content types ─────────────────────────────────────────────────────

export interface HeroSection {
  eyebrow: string
  title: string
  subtitle: string
  primary_cta_label: string
  secondary_cta_label: string
}

export interface OurSchoolSection {
  eyebrow: string
  title: string
  tagline: string
  paragraphs: string[]
  quote: string
}

export interface FounderSection {
  eyebrow: string
  name: string
  role: string
  paragraphs: string[]
  quote: string
}

export interface VisionMissionSection {
  eyebrow: string
  vision_title: string
  vision: string
  mission_title: string
  missions: string[]
  mission_note: string   // practical callout below the missions list
}

export interface CurriculumArea {
  slug: 'practical-life' | 'sensorial' | 'language' | 'early-math' | 'cultural'
  title: string
  description: string
}

export interface CurriculumSection {
  eyebrow: string
  kicker: string
  title: string
  areas: CurriculumArea[]
}

export interface ArtCraftSection {
  eyebrow: string
  title: string
  paragraphs: string[]
}

export interface ScheduleRow {
  time: string
  activity: string
}

export interface DailyLifeSection {
  eyebrow: string
  title: string
  subtitle: string
  schedule: ScheduleRow[]
  note: string
  principles_title: string
  principles: string[]
}

export type CommunityActivitySlug = 'memetik' | 'open-talk' | 'family-outing'

export interface CommunityActivity {
  slug: CommunityActivitySlug
  eyebrow: string
  title: string
  description: string
}

export interface CommunitySection {
  eyebrow: string
  title: string
  intro: string
  activities: CommunityActivity[]
  closing: string
}

export type CtaKind = 'whatsapp' | 'form'

export interface AdmissionCta {
  label: string
  kind: CtaKind
}

export interface AdmissionStep {
  number: string
  title: string
  body: string[]
  cta: AdmissionCta | null
}

export interface AdmissionSection {
  eyebrow: string
  title: string
  intro: string
  steps: AdmissionStep[]
}

export interface VisitSection {
  eyebrow: string
  title: string
  body: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface FaqSection {
  eyebrow: string
  title: string
  items: FaqItem[]
}

// ── Sections map ─────────────────────────────────────────────────────────────

export interface Sections {
  hero: HeroSection
  our_school: OurSchoolSection
  founder: FounderSection
  vision_mission: VisionMissionSection
  curriculum: CurriculumSection
  art_craft: ArtCraftSection
  daily_life: DailyLifeSection
  community: CommunitySection
  admission: AdmissionSection
  visit: VisitSection
  faq: FaqSection
}

// ── Top-level shape ───────────────────────────────────────────────────────────

export interface Landing {
  settings: SiteSettings
  sections: Sections
}
