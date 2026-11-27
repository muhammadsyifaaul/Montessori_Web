# Phase 2: Design system, layout, image reader

```text
READ FIRST: AGENTS.md, docs/DESIGN.md, docs/IMAGES.md, docs/CONTENT.md ("UI labels (draft)"), docs/reference/notes.md, and the screenshots in docs/reference/ (structure and layout only; never copy their text, photos, colors, or fonts). Do only PHASE 2 (in frontend/).

GOAL
The visual foundation and base components used by every section, including the reader that loads photos from the per-section folders. The look follows docs/DESIGN.md: calm, flat, editorial, in warm cream.

TASKS
1. Tokens (src/styles/tokens.css, Tailwind 4 @theme): colors (cream-50, cream-100, cream-200, line-300, wood-400, sun-500, sun-700, ink-900, ink-600), fonts, fluid type scale (clamp), radii (0 to 2px), section spacing (py 72-120px), container width 1200px, text column width 680px. Flat by default: no shadows, 1px line-300 borders. Install @fontsource-variable/source-serif-4 (headings) and @fontsource-variable/inter (body), import only the weights used. Add a utility for old-style numerals (font-variant-numeric: oldstyle-nums) for step numbers. Page background cream-100, text ink-900.

2. Components in src/components/ui/ (typed props + slots):
   - AppButton: rectangular (2px radius), uppercase, about 0.72rem, letter spacing about 0.12em. Variants: primary (ink-900 fill, cream-50 text), secondary (1px ink-900 outline), on-dark primary (cream-50 fill, ink-900 text), on-dark secondary (cream-50 outline), link (underlined text). Renders <a> or <button>. An `external` prop adds an arrow-up-right icon, target="_blank", rel="noopener noreferrer". A `disabled` prop.
   - SectionShell: props id, tone (cream-50 | cream-100 | cream-200 | dark), container. Renders <section> with aria-labelledby.
   - SectionHeading: eyebrow (uppercase, sun-700), title (serif), lead, align (left | center).
   - TextColumn: narrow readable column (max 680px).
   - MediaFrame: rectangular frame with an `aspect` prop. Shows a photo when one exists (lazy loading, automatic width/height to avoid CLS, object-fit cover) and otherwise a designed ornament panel chosen by an `ornament` prop (sunburst, leaf, speech-bubbles, monogram) on cream-200 or cream-100. The ornament panel is the intentional photo-less look, not a placeholder. Never render a folder name, gray box, or "photo here" text.
   - Ornament SVGs in src/components/ornaments/: Sunburst, Leaf, SpeechBubbles, and a Monogram component that takes a name and renders its initials in the serif font. Thin line style (about 1.5px stroke, wood-400).
   - Reveal: subtle fade-up on enter (IntersectionObserver), disabled under prefers-reduced-motion.
   - StepNumber (old-style serif numerals 01, 02, 03), Card (flat, 1px line-300 border), and inline SVG icons: arrow-up-right, whatsapp, instagram, menu, close, map-pin, mail, phone, chevron.

3. Image reader: src/composables/useSectionImages.ts
   - Use import.meta.glob('/src/assets/images/**/*.{jpg,jpeg,png,webp}', { eager: true }) and the alt.json of each folder.
   - useSectionImages('daily-life') returns [{ src, srcset, alt, name, order }] for files directly in that folder, sorted alphabetically. Support subfolders: useSectionImages('community/memetik').
   - An empty folder returns isEmpty = true so the component renders its ornament panel. In dev, console.info the empty folders once.
   - Use vite-imagetools for webp srcset (480/960/1600w). If it fails, fall back to the original URL.
   - Vitest tests: ordering, alt from alt.json, alt fallback from file name, empty folder, subfolder.

4. Layout (follow docs/reference/01-hero-desktop.png and docs/DESIGN.md)
   - AppHeader, sticky, cream-50, 1px bottom border. At 1024px and wider it has two rows: row 1 = logo (brand/logo.* if present) and the school name in serif, centered; row 2 = menu items Our School, Founder, Visi Misi, Curriculum, Daily Life, Community, Admission, then Instagram (icon + label, external), then the primary "Jadwalkan Kunjungan" button at the far right. Labels exactly from the draft UI labels in CONTENT.md. Below 1024px: one row with the logo on the left and a hamburger on the right, opening a full-screen drawer with a focus trap, closed by Esc and outside click. Scroll-spy for the active link. Clicking a link smooth-scrolls with an offset equal to the header height. If the Instagram URL is empty, hide that item.
   - AppFooter: empty skeleton (filled in Phase 6).
   - A "Lewati ke konten" skip link at the very top.

5. A /_styleguide page (dev mode only) showing tokens, typography, buttons on light and dark, MediaFrame with a photo and with each ornament, cards, step numbers, and the header.

DO NOT
- Build content sections (hero and the rest). Those are Phases 4-6.
- Hardcode hex values or photo paths.
- Add shadows, arches, pill shapes, or large radii.

DONE WHEN
- /_styleguide looks right at 360px and 1440px, and the header matches the reference structure.
- Adding or removing photos in a folder changes the result with no code edit.
- Text/background contrast passes WCAG AA (report the ratios).
- lint, test, and build pass.
```
