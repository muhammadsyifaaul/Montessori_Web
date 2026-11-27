# Phase 4: Hero, Our School, Founder, Visi Misi

```text
READ FIRST: AGENTS.md, docs/CONTENT.md, docs/DESIGN.md, docs/IMAGES.md, docs/reference/notes.md and the screenshots 01, 02, 05 (and 03 for numbered-item style). Follow structure and layout only; never copy their content. Do only PHASE 4 (in frontend/). Phases 1-3 are done: reuse the ui components, useSectionImages, and useLanding.

GOAL
Hero, Our School, Founder, and Visi Misi. The client has NO photos for these sections yet, so the photo-less design is the launch design and must look finished. If photos are added later to the section folders, the same layout shows them with no code change.

TASKS
0. Compose all sections in HomeView in the order from AGENTS.md. Sections not built yet get a TODO comment. Text only from useLanding(). Photos only through useSectionImages.

1. Hero (#beranda), folder hero/ (see 01-hero-desktop.png)
   - Desktop (1024px and wider): two halves, min height = 100svh minus the header. Left half cream-200, text vertically centered: eyebrow, H1 (the only H1 on the whole page, large serif, three lines on desktop), subtitle, then a primary button "Jadwalkan Kunjungan" (WhatsApp, external) and a secondary outlined button that scrolls to #our-school. Right half: a full-height MediaFrame bleeding to the edge.
   - Default (no photos): the right half is the ornament panel (cream-100 with a large thin-line sunburst).
   - Photo mode (hero/ has photos): 1 photo static, 2-5 photos crossfade every 6s (pause on hover, off under reduced motion), first photo preloaded.
   - Mobile: stacked, text first, then the media frame at 4:3.

2. Our School (#our-school), folder our-school/ (see 02-welcome-desktop.png)
   - Text only by default: a narrow left-aligned column (680px) on cream-50 with the eyebrow, large serif title, italic tagline, the paragraphs, then the Montessori quote as a block with a 2px sun-500 left bar. No panel, no ornament, like the reference.
   - If our-school/ has a photo: two columns, text left and 1 MediaFrame photo right. Ignore photos beyond 1.

3. Founder (#founder), folder founder/ (see 05-founder-desktop.png)
   - Portrait on the left (4:5 MediaFrame), text on the right: eyebrow, name (Dyah Ayu) in serif, role in small uppercase, five paragraphs, then an italic serif pull quote with a thin sun-500 bar. Background cream-200. On mobile the portrait sits above the text.
   - Default (no portrait): the frame shows the Monogram ornament built from the initials of the name ("DA") in large serif, with a thin sunburst. Never fake a person. With a portrait: photo 1. Extra photos ignored.

4. Visi Misi (#visi-misi), no photos
   - Two columns on cream-50. Left: eyebrow, Visi title, the vision text in larger serif. Right: the five Misi as a list, each row with a hairline on top, an old-style serif numeral 01-05 in sun-700, and the text. Numbered-item style follows 03-four-pillars-desktop.png. Stacked on mobile.

5. All sections use SectionShell, SectionHeading, TextColumn, MediaFrame, and Reveal.

DO NOT
- Touch Curriculum or any later section.
- Add any text that is not in CONTENT.md.
- Show a placeholder box, a folder name, or "photo here" text.
- Add shadows, arches, or pill shapes.

DONE WHEN
- All four sections look finished at 360, 768, and 1440px in the default state (no photos in these folders).
- With test photos temporarily added to hero/ and founder/ (1 photo, then 3 for hero), photo mode works with no layout breakage. Remove the test photos afterwards and report the results.
- No layout shift (CLS) while content loads.
- lint, type-check, test, and build pass.
```
