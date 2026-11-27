# Phase 1: Scaffold the Vue app

```text
READ FIRST: AGENTS.md, docs/DESIGN.md, docs/IMAGES.md. Do only PHASE 1.

GOAL
A clean, runnable Vue 3 app in frontend/ with quality tooling and CI. No section UI yet. There is no backend in this project for now.

TASKS
1. frontend/
   - npm create vue@latest with TypeScript, Vue Router, Vitest, ESLint, Prettier. No Pinia, no JSX.
   - Add Tailwind CSS 4 via @tailwindcss/vite. Alias @ to src.
   - Add Playwright (Chromium, WebKit, Firefox) with a config that runs against the Vite preview build.
   - A temporary HomeView that renders the project name only (replaced in Phase 4).
   - Remove the Vue demo boilerplate (HelloWorld, logo, demo CSS).
   - Set lang="id" in index.html.
   - Scripts: dev, build, preview, lint, type-check, test, test:e2e.
2. Root
   - .gitignore, .editorconfig, README.md: prerequisites (Node version), setup, how to run, how to test, folder map.
   - Create the image folders from docs/IMAGES.md if missing. Never overwrite existing photos.
   - GitHub Actions CI: lint, type-check, test, build.

DO NOT
- Create backend/, Rails code, API clients, or a database. The backend is shelved (see prompts/later/rails-api.md).
- Add content sections or design styling. Those are later phases.
- Change the stack in AGENTS.md. If a version conflicts, report it first.

DONE WHEN
- npm run dev starts and shows the temporary page.
- npm run lint, type-check, test, and build all pass, and CI is green.
- The report lists the installed Node, Vue, Vite, and Tailwind versions.
```
