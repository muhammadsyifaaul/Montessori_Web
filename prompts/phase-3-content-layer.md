# Phase 3: Content and site-data layer

```text
READ FIRST: AGENTS.md, docs/CONTENT.md. Do only PHASE 3 (in frontend/). There is no backend.

GOAL
A typed content layer: all website text in one file generated from docs/CONTENT.md, all editable site data in one config file, and one composable to read them. The data shape must match what a future API would return, so a backend can replace it later without touching components.

SHAPE (src/types/landing.ts)
type Landing = { settings: SiteSettings; sections: Sections }
- settings: school_name, tagline, wa_number, wa_message, registration_form_url, instagram_url, instagram_handle, email, phone, address, maps_url, seo_title, seo_description (all strings).
- sections:
  hero: { eyebrow, title, subtitle, primary_cta_label, secondary_cta_label }
  our_school: { eyebrow, title, tagline, paragraphs: string[], quote }
  founder: { eyebrow, name, role, paragraphs: string[], quote }
  vision_mission: { eyebrow, vision_title, vision, mission_title, missions: string[] }
  curriculum: { eyebrow, kicker, title, areas: { slug, title, description }[] }
  daily_life: { eyebrow, title, subtitle, schedule: { time, activity }[], note, principles_title, principles: string[] }
  community: { eyebrow, title, intro, activities: { slug, eyebrow, title, description }[], closing }
  admission: { eyebrow, title, intro, steps: { number, title, body: string[], cta: { label, kind: "whatsapp" | "form" } | null }[] }
  visit: { eyebrow, title, body }
Curriculum slugs: practical-life, sensorial, language, early-math, cultural. Community slugs: memetik, open-talk, family-outing.

TASKS
1. src/types/landing.ts with the types above.
2. src/content/id.ts exporting `sections`, with ALL text from docs/CONTENT.md, verbatim: same spelling, typos, mixed English/Indonesian, and the inline markup **bold** and _italic_. Type-checked against the types. Never fix or tidy text.
3. src/config/site.ts exporting `settings`. school_name = "Mentari Pagi Montessori Studio". Every value that is not known yet is an empty string, never an invented value.
4. src/composables/useLanding.ts returning { settings, sections, status }, where status is "ready". Today it reads the two files synchronously. Keep the return shape such that it could become async later. Components must never import src/content or src/config directly.
5. src/lib/richText.ts: turn **bold** and _italic_ into safe elements (no raw v-html from unsanitized input). src/lib/whatsapp.ts: buildWhatsAppUrl(wa_number, wa_message) returns https://wa.me/<digits>?text=<encoded>, or an empty string if the number is empty. src/lib/contact.ts: mailHref, telHref (digits-only, valid format). Unit tests for all three.
6. Tests (Vitest):
   - A spec that parses docs/CONTENT.md and compares every string in src/content/id.ts with it (titles, every paragraph, every list item, all schedule rows, all steps). It must fail if any text drifts.
   - Count checks: 5 curriculum areas, 4 schedule rows, 5 principles, 3 activities, 3 steps, 5 missions.
7. A short section in the README: where to edit text (src/content/id.ts) and where to edit site data (src/config/site.ts).

DO NOT
- Create a backend, API client, or any fetch call.
- Add an i18n library.
- Change, tidy, or translate any text from CONTENT.md.

DONE WHEN
- type-check, lint, and tests pass, including the CONTENT.md comparison spec.
- useLanding() is the only way anything reads content or settings.
```
