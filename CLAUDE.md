# Mentari Pagi Montessori Studio — Website

Project context for every AI agent session. Read this first, then the docs it points to. Copy this file to `CLAUDE.md` as well.

## Context

- One-page company profile website for a Montessori Toddler Program (ages 1.5–3) in Kudus, Central Java.
- The website content is in **Bahasa Indonesia**. Everything else (code, comments, commit messages, docs) is in **English**.
- The look and structure follow the reference site junzilanmontessori.org (screenshots in `docs/reference/`), re-colored in warm cream. Never copy its text, photos, logo, or assets.
- Visual direction: `docs/DESIGN.md`.

## Stack

- `frontend/`: Vue 3 (`<script setup>`, Composition API), Vite, TypeScript, Vue Router, Tailwind CSS 4, Vitest, Playwright. Static prerender with `vite-ssg` is evaluated in Phase 7.
- **No backend for now.** The client's request covers the frontend only. Do not create `backend/`, Rails code, or API calls.
  - All website text lives in `frontend/src/content/id.ts` (typed, generated from `docs/CONTENT.md`).
  - Editable site data (WhatsApp number, form URL, address, ...) lives in `frontend/src/config/site.ts`.
  - Components read both only through `useLanding()`. The `Landing` type has the shape a future API would return, so a Rails backend can be added later without touching components. The shelved plan is in `prompts/later/rails-api.md`.
- Hosting: static hosting, provider not decided yet.

## Page sections (in order)

| Section | Anchor | Content key | Image folder |
| --- | --- | --- | --- |
| Hero | `#beranda` | `hero` | `hero/` (optional) |
| Our School | `#our-school` | `our_school` | `our-school/` (optional) |
| Founder | `#founder` | `founder` | `founder/` (optional) |
| Visi Misi | `#visi-misi` | `vision_mission` | none |
| Curriculum | `#curriculum` | `curriculum` | `curriculum/` (optional) |
| Daily Life | `#daily-life` | `daily_life` | `daily-life/` (2 photos supplied) |
| Community | `#community` | `community` | `community/memetik/`, `community/open-talk/`, `community/family-outing/` (2 photos supplied) |
| Momen (optional) | `#momen` | none | `gallery/` (shown only if it has 3+ photos) |
| Admission | `#admission` | `admission` | none |
| Kontak | `#kontak` | `visit` | none |

All image folders live under `frontend/src/assets/images/`, plus `brand/` for the logo.

**Photos right now:** the client has supplied photos only for Daily Life and Community > Family Outing. Every other section is text-led and must look finished with no photos.

## Content rules

- All website text comes from `docs/CONTENT.md`, verbatim. Never invent, fix, rephrase, or translate client copy. Known typos in the client text stay as they are.
- UI labels that are not in the client document are listed under "UI labels (draft)" in `docs/CONTENT.md`. Use only those.
- Missing data (WhatsApp number, registration form URL, address, and so on) is read from `src/config/site.ts`. Never hardcode it in a component. If a value is empty, show a safe fallback and list it in `docs/TODO-CLIENT.md`.

## Image rules

- Photos are read automatically from the section folders through the `useSectionImages` composable. Never hardcode a photo path in a component.
- Display order is alphabetical by file name (`NN-description.jpg`). Alt text comes from `alt.json` in the same folder, with a fallback derived from the file name.
- An empty folder means the section's photo-less layout (a designed ornament panel in the same frame). Never show a placeholder box, a folder name, or "photo here" text in the UI.
- Full contract (counts, empty folders, naming, sizes): `docs/IMAGES.md`.

## Design rules

- All colors, fonts, radii, and spacing come from design tokens. Never hardcode a hex value in a component.
- Full direction: `docs/DESIGN.md`.
- Layout reference: `docs/reference/notes.md` and its screenshots. Use them for structure, spacing, and hierarchy only. Never copy text, photos, logos, colors, or fonts from them.

## Quality bar

- Mobile-first, tested at 360, 390, 768, 1024, and 1440px.
- WCAG AA, keyboard accessible, `prefers-reduced-motion` respected.
- Lighthouse mobile ≥ 90 (Performance, Accessibility, Best Practices, SEO), CLS < 0.1, no console errors.

## Working agreement

- Do only the phase you are asked to do. The phase prompts live in `prompts/`.
- Small commits using Conventional Commits.
- Run lint, type-check, and tests before finishing.
- At the end of every phase, report: what was built, how to run it, what is unfinished, and any decision that needs the owner's answer.
- If something here conflicts with a phase prompt or with reality (version conflict, missing file), stop and report it instead of guessing.
