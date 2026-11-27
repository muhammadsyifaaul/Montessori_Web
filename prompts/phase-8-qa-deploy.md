# Phase 8: QA, static deploy, handover

```text
READ FIRST: AGENTS.md, docs/CONTENT.md, docs/TODO-CLIENT.md. Do only PHASE 8.

GOAL
Prove the on-screen text matches the client text, package the site for static hosting, and write handover documentation for non-engineers.

TASKS
1. Content QA
   - A script scripts/check-content.ts: extract the visible text of the built, prerendered page (Playwright) and compare it with docs/CONTENT.md. Report every difference (missing word, extra word, typo). There must be no differences other than the recorded draft UI labels.
   - Make sure no text from junzilanmontessori.org remains in the repo outside docs/reference/ (search for "Jun Zi Lan", "Cambridge", "Harvard", "Transparent Classroom").

2. Visual QA
   - Playwright screenshots of every section at 360, 390, 768, 1024, and 1440px for these photo scenarios: the default state as shipped (photos only in daily-life/ and community/family-outing/), and a state with test photos added to every optional folder. Save them in docs/screens/ and summarize findings in docs/QA.md. Fix the bugs you find and report the rest.
   - Run Chromium, WebKit (Safari), and Firefox through Playwright.

3. Static deploy
   - Hosting is not decided. Provide: (a) a multi-stage Dockerfile (Node build, then nginx serving dist/) with gzip or brotli, long immutable cache for hashed assets, no-cache for HTML, and basic security headers; (b) a short docs/DEPLOY.md with steps for a generic static host (build command, output directory dist, Node version). Do not add provider-specific config for hosts the owner has not chosen.
   - CI: add a job that builds the Docker image and runs the Playwright smoke test against the production build.

4. Handover (README and docs/HANDOVER.md, plain language for non-engineers)
   - How to change photos: put the file in the right folder, naming rules, alt.json, rebuild.
   - How to change text (src/content/id.ts) and site data such as the WhatsApp number, form URL, address, and Instagram (src/config/site.ts). Include a worked example for each.
   - How to build, deploy, and roll back.
   - The list of values still empty (from TODO-CLIENT.md).
   - "Next steps": a Rails backend with an admin for editing content (see prompts/later/rails-api.md), a floating WhatsApp button on mobile, an English version.

DO NOT
- Add an admin, a CMS, a backend, or new features. Write them as suggestions only.

DONE WHEN
- check-content reports no differences and the visual QA is documented.
- The Docker image serves the full site with no console errors.
- All CI jobs are green and HANDOVER.md can be followed by a non-technical person.
```
