# Phase 5: Curriculum and Daily Life

```text
READ FIRST: AGENTS.md, docs/CONTENT.md, docs/DESIGN.md, docs/IMAGES.md, docs/reference/notes.md and the screenshots 07, 10, 11. Follow structure and layout only; never copy their content. Do only PHASE 5 (in frontend/). Reuse the ui components, useLanding, and useSectionImages.

GOAL
The Curriculum and Daily Life sections. Curriculum has no photos at launch, Daily Life has the 2 supplied photos.

TASKS
1. Curriculum (#curriculum), folder curriculum/ (see 07-curriculum-foundations-desktop.png)
   - Two columns on cream-50. Left: eyebrow, kicker line "THE MONTESSORI FOUNDATIONS" (same small uppercase style, ink-600), large serif title "Hands-on learning builds a thinking mind.", then the five areas in a two-column list (Practical Life, Sensorial, Language, Early Mathematics, Cultural Studies). Each item has a hairline on top, a serif title, and a short description. The fifth item sits alone in its row. All text from useLanding().
   - Right: a MediaFrame. Default (no photos): a cream-200 panel with a large thin-line leaf ornament. If curriculum/ has photos: photo 1 fills the frame, extra photos ignored. Stacked on mobile (frame below the list).

2. Daily Life (#daily-life), folder daily-life/ (see 10 and 11 screenshots)
   - Centered header on cream-200: eyebrow "DAILY LIFE", title "Montessori Learning", subtitle "Toddler Program (usia 1,5-3 tahun) - durasi sekitar 2 jam per sesi" (exactly from content).
   - Above the rows, a small decorative segmented bar (aria-hidden) whose segment widths are proportional to duration (120 minutes total, computed from the time ranges in the data, never hardcoded). The Montessori Work Cycle segment uses sun-500, the others line-300.
   - Timeline as a semantic <ol> in a narrow centered column: each row has the time range in a left column (small, bold) and the activity name in serif on the right, with a hairline between rows. The data has no per-row descriptions, so do not add any.
   - The "Daily Routine Class ..." note as a centered italic paragraph in a narrow column under the rows, with a hairline above it.
   - Photo row (full width, thin gaps, equal height) under the note, from daily-life/: 1 photo = one wide image, 2 = two-up, 3 = three-up, 4 = four-up. The client supplied 2 photos (a toddler at a Montessori shelf, and the classroom). Stacked on mobile. With 0 photos the row is simply omitted (no panel).
   - Then the "Prinsip Pendampingan Anak" block: centered heading, then the 5 principles as a two-column list, same hairline list style as Curriculum, in content order. Background cream-50.

3. Add both sections to HomeView in order. Update scroll-spy if needed.

DO NOT
- Touch other sections.
- Change any text. Names like "Practical Life" and "Early Mathematics" stay exactly as in CONTENT.md.
- Add shadows or decorative boxes around photos.

DONE WHEN
- Curriculum looks finished in the default state, and also with 1 and 3 test photos (only photo 1 shows). Remove test photos afterwards.
- Daily Life is correct with the 2 supplied photos, and also with 0, 1, and 4 photos (use test photos, then restore). Segment widths match the data (test by changing a time range in id.ts, then revert it).
- The timeline reads in the correct order for a screen reader.
- lint, type-check, test, and build pass. Add a unit test for the segment width calculation.
```
