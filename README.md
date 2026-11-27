# Mentari Pagi Montessori Studio — Website

One-page company profile for a Montessori Toddler Program (ages 1.5–3) in Kudus, Central Java. Static frontend built with Vue 3 + Vite. No backend.

## Prerequisites

| Tool | Minimum version |
|------|----------------|
| Node.js | **v20 LTS** (tested on v24.3.0) |
| npm | 10+ |

Install Node via [nvm](https://github.com/nvm-sh/nvm) or [nvm-windows](https://github.com/coreybutler/nvm-windows):

```bash
nvm install 20
nvm use 20
```

## Setup

```bash
# 1. Install dependencies
cd frontend
npm install

# 2. Install Playwright browsers (first time only)
npx playwright install --with-deps
```

## Running the app

```bash
# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview the production build (http://localhost:4173)
npm run preview
```

## Code quality

```bash
# ESLint
npm run lint

# TypeScript type check
npm run type-check

# Unit tests (Vitest)
npm run test

# End-to-end tests (Playwright — requires a production build)
npm run build && npm run test:e2e
```

## Folder map

```
Montessori_Web/
├── docs/
│   ├── CONTENT.md          Client-supplied website copy (Bahasa Indonesia)
│   ├── DESIGN.md           Visual direction: colors, fonts, layout
│   ├── IMAGES.md           Photo folders, naming rules, behavior contract
│   ├── TODO-CLIENT.md      Items that need client input
│   └── reference/          Screenshots of the reference site (structure only)
├── frontend/
│   ├── e2e/                Playwright end-to-end tests
│   ├── public/             Static assets served as-is (favicon, etc.)
│   ├── src/
│   │   ├── assets/
│   │   │   └── images/     Section photo folders (see docs/IMAGES.md)
│   │   ├── components/     Reusable Vue components (added in later phases)
│   │   ├── composables/    useLanding(), useSectionImages(), etc.
│   │   ├── config/
│   │   │   └── site.ts     Editable site data (WhatsApp, address, …)
│   │   ├── content/
│   │   │   └── id.ts       All website text in Bahasa Indonesia
│   │   ├── router/         Vue Router setup
│   │   └── views/          Page-level views
│   ├── index.html          Entry HTML (lang="id")
│   ├── vite.config.ts
│   ├── vitest.config.ts
│   └── playwright.config.ts
├── prompts/                Phase-by-phase build instructions
└── AGENTS.md               Project context for every AI session
```

## Installed versions

| Package | Version |
|---------|---------|
| Node.js | v24.3.0 |
| Vue | 3.5.46 |
| Vite | 6.4.6 |
| Tailwind CSS | 4.3.5 |
| TypeScript | 5.9.3 |
| Vitest | 3.2.7 |
| Playwright | 1.65.1 |

## Editing website text

All website copy lives in one file:

```
frontend/src/content/id.ts
```

Every string comes directly from `docs/CONTENT.md`. To update text, edit `id.ts` and keep it in sync with `docs/CONTENT.md`. A Vitest spec (`src/content/__tests__/contentDrift.spec.ts`) will fail if the two drift apart.

Inline emphasis markers — `**bold**` and `_italic_` — are preserved as-is in `id.ts` and rendered to `<strong>` / `<em>` by `src/lib/richText.ts`.

## Editing site data

Editable configuration (WhatsApp number, Instagram URL, address, registration form URL, etc.) lives in:

```
frontend/src/config/site.ts
```

Unknown values are empty strings. The site shows safe fallbacks for any empty field. Items still needed from the client are listed in `docs/TODO-CLIENT.md`.

> **Components must never import `src/content` or `src/config` directly.**  
> Always read content and settings through `useLanding()` from `src/composables/useLanding.ts`.

## Phase progress

- [x] Phase 1 — Scaffold (Vue 3, Vite, TS, Tailwind CSS 4, Vitest, Playwright)
- [x] Phase 2 — Design system (tokens, fonts, base components)
- [x] Phase 3 — Content layer (id.ts, site.ts, useLanding)
- [ ] Phase 4 — Hero, Our School, Founder, Visi Misi
- [ ] Phase 5 — Curriculum, Daily Life
- [ ] Phase 6 — Community, Admission, Kontak, Footer
- [ ] Phase 7 — Integration, polish, SEO, static prerender
- [ ] Phase 8 — QA, accessibility audit, deploy
