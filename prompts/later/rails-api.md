# Later: Rails API (shelved)

**Status: not part of the current scope.** The client's request covers the frontend only. Run this only when the client asks for editable content, an admin, or form handling. Until then the site reads `src/content/id.ts` and `src/config/site.ts` through `useLanding()`.

The `Landing` type from Phase 3 is already the API response shape, so this swap should not touch any section component.

```text
READ FIRST: AGENTS.md (update its Stack section first: backend is now in scope), docs/CONTENT.md, frontend/src/types/landing.ts, frontend/src/content/id.ts, frontend/src/config/site.ts. Do only this phase.

GOAL
A read-only content API for the single page, seeded from the existing content files, and a frontend switch from static files to the API with a static fallback.

BACKEND (backend/)
1. rails new backend --api --database=postgresql --skip-test (Rails 8). Add rack-cors, rspec-rails, factory_bot_rails. Namespace /api/v1, GET /api/v1/health, CORS (dev: http://localhost:5173, prod: ENV CORS_ORIGINS), time zone Asia/Jakarta, locale :id. Rubocop and Brakeman passing.
2. Data model
   - SiteSetting: key (unique string), value (text), group (string). Keys: the keys of `settings` in landing.ts.
   - ContentBlock: key (unique string), data (jsonb, default {}), timestamps. Keys: the keys of `sections` in landing.ts.
3. GET /api/v1/landing returns exactly the Landing shape: { settings, sections }. HTTP caching with stale?/ETag and Cache-Control public, max-age 300.
4. db/seeds/content.yml generated from frontend/src/content/id.ts and frontend/src/config/site.ts, verbatim, and an idempotent db/seeds.rb (find_or_initialize_by key).
5. Request specs: full JSON shape, every key present, item counts (5 curriculum areas, 4 schedule rows, 5 principles, 3 activities, 3 steps, 5 missions), ETag returns 304. A spec comparing at least 5 response fields to the seed source.
6. docs/API.md: sample response and how to change content.

FRONTEND
7. Change useLanding() to fetch /api/v1/landing (Vite proxy to :3000 in dev), cache at module level, expose status (loading | ready | error). On error, fall back to the static files so the site still renders. Add loading skeleton and a friendly error state only if there is no fallback.
8. Keep src/content and src/config as the fallback and as the seed source. Update the README.

DO NOT
- Add authentication, an admin, or write endpoints. Those are separate decisions.
- Change any text.

DONE WHEN
- rails db:setup then curl /api/v1/landing returns every section.
- The site renders identically from the API and from the static fallback.
- rspec, rubocop, brakeman, lint, type-check, and tests pass.
```
