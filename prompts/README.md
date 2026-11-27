# Phase prompts

One prompt per phase, to paste into an AI agent session. Run them in order, one phase per session, one commit or PR per phase. Review the result before moving on.

Scope: **frontend only** (Vue). The client's request does not include a backend, so the Rails plan is shelved in `later/rails-api.md`.

## Phase 0: set up the repo (no prompt needed)

1. Create the repo with the files from this kit: `AGENTS.md` (also copied as `CLAUDE.md`), `docs/`, `prompts/`, and `frontend/src/assets/images/`.
2. The kit already includes the 4 photos from the client's document in `daily-life/` and `community/family-outing/`. Drop any other photos into the folders listed in `docs/IMAGES.md` whenever you have them. Empty folders are fine.
3. The reference screenshots (15 desktop captures) and `notes.md` are already in `docs/reference/`. Adding mobile screenshots is optional but useful.
4. Commit as `docs: add project context`.

## Phases

| Phase | File | Result |
| --- | --- | --- |
| 1 | `phase-1-scaffold.md` | Vue + Vite + TypeScript app with tooling and CI |
| 2 | `phase-2-design-system.md` | Tokens, base components, two-row header, per-folder image reader |
| 3 | `phase-3-content-layer.md` | Typed content file (from `docs/CONTENT.md`), site config, `useLanding()` |
| 4 | `phase-4-hero-school-founder-vision.md` | Hero, Our School, Founder, Visi Misi |
| 5 | `phase-5-curriculum-daily-life.md` | Curriculum, Daily Life |
| 6 | `phase-6-community-admission-contact-footer.md` | Community, Momen, Admission, Kontak, Footer |
| 7 | `phase-7-integration-polish-seo.md` | Final page, SEO, static prerender, accessibility, performance, tests |
| 8 | `phase-8-qa-deploy.md` | Content QA, visual QA, static deploy, handover |
| later | `later/rails-api.md` | Shelved: Rails content API, only if the client asks for it |

## Tips

- Every prompt starts with "READ FIRST". Keep `AGENTS.md` and the `docs/` files current, because the agent relies on them.
- Every prompt ends with "DONE WHEN". Ask the agent to run those checks and report the results before it says it is finished.
- Before Phase 4, fill in what you can of `docs/TODO-CLIENT.md` (WhatsApp number, form URL, address). Missing values are safe, but real ones let you test the buttons.
