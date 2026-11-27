# Design direction

## Mood

The client asked for a site like the Jun Zi Lan reference, in warm cream like the school's wall paint ("American classic"). So the goal is the reference's calm editorial look, re-colored and with our own content.

**Keep from the reference** (see `docs/reference/notes.md`): flat surfaces and hairline borders, large serif headlines, small uppercase eyebrow labels, generous whitespace, narrow text columns, alternating light and darker section backgrounds, one dark contrast block (Admission), rectangular photos, rectangular uppercase buttons, two-row header.

**Change from the reference:** the palette (reference: off-white, greige, sage green; ours: cream, wood, warm sun accent), the fonts, and all content.

## Color tokens

The client gave no exact paint code, so these hex values are **placeholders**. Replace them once we have the paint code or a photo of the wall to sample.

| Token | Hex (placeholder) | Use |
| --- | --- | --- |
| `cream-50` | `#FBF7EC` | Light section background, header, cards |
| `cream-100` | `#F5ECD7` | Main page background (stands in for the wall paint) |
| `cream-200` | `#EADCBC` | Darker alternate sections, hero text half, panels |
| `line-300` | `#D9C9A5` | Hairline borders and dividers |
| `wood-400` | `#C8A27A` | Thin-line ornaments, icons |
| `sun-500` | `#E3A23B` | Accent: large numerals on dark, quote bar, small highlights |
| `sun-700` | `#8A5A12` | Eyebrow text, links (passes AA on cream) |
| `ink-900` | `#3A2E24` | Text, primary button fill, dark Admission block, footer |
| `ink-600` | `#6B5B4B` | Secondary text |

Contrast rules:

- Eyebrows and links use `sun-700`. `sun-500` is only for large numerals, thin bars, and decorative details, never for small text on cream.
- Verify every text/background pair reaches WCAG AA and report the ratios.

## Typography

- Headings: **Source Serif 4** (variable). Calm, editorial, close to the reference's serif.
- Body and UI: **Inter** (variable).
- Self-host with `@fontsource-variable/source-serif-4` and `@fontsource-variable/inter`. No Google CDN. Import only the weights in use. `font-display: swap`.
- H2: about 2rem to 3.25rem fluid (`clamp()`), tight line height (about 1.1). H1 in the hero is larger, three lines on desktop.
- Eyebrow: about 0.7rem, uppercase, letter spacing about 0.16em, `sun-700`.
- Body: about 0.95rem, line height about 1.85, `ink-600`, narrow columns (max about 680px).
- Step and list numerals (01, 02, 03): serif with old-style figures (`font-variant-numeric: oldstyle-nums`).

## Shapes and surfaces

- Flat. No shadows by default. 1px `line-300` borders.
- Radius 0 to 2px everywhere (photos 0, cards and buttons 2px). No arches, no pills.
- Cards: `cream-50` on a `cream-200` section (or the reverse), 1px border.
- Photos: plain rectangles, `object-fit: cover`.
- Buttons: rectangular, uppercase, about 0.72rem, letter spacing about 0.12em, padding about 14×24px.
  - Primary: `ink-900` fill, `cream-50` text.
  - Secondary: 1px `ink-900` outline, transparent.
  - On dark: primary = `cream-50` fill with `ink-900` text, secondary = `cream-50` outline.
  - Link: underlined text, external links add an arrow-up-right.

## Layout

- One page, anchor navigation. Container 1200px, narrow text column 680px.
- Section padding about 72–120px. Backgrounds alternate `cream-50` and `cream-200`, with `cream-100` as the page base.
- **Header** (sticky, `cream-50`, 1px bottom border): row 1 = logo and school name centered, serif. Row 2 = menu items (small, evenly spaced), then Instagram (icon + label), then the "Jadwalkan Kunjungan" primary button on the far right. Below 1024px: one row with logo left and hamburger right, opening a full-screen drawer.
- **Hero:** two halves on desktop. Left half `cream-200` with the text vertically centered (eyebrow, huge serif headline, subtitle, a filled and an outlined button). Right half is a full-height media frame bleeding to the edge. Stacked on mobile.
- **Admission:** full-width dark block (`ink-900`, cream text), centered header, three columns each with a hairline on top, large old-style numeral in `sun-500`, title, text.
- **Footer:** inside a `cream-200` area: contact summary on the left, tagline and Instagram button on the right, hairline, small print.

## Text-led sections (no photos)

Most sections have no photos at launch, so the photo-less look is the main design, not a fallback. A `MediaFrame` shows a photo when one exists, and otherwise a designed panel: `cream-200` or `cream-100` with a thin-line ornament (about 1.5px stroke in `wood-400`). No gray boxes, no "photo here" labels, no folder names. When a photo is added, it replaces the panel with no layout change.

- Hero: right half is a panel with a large thin-line sunburst.
- Our School: text only, like the reference's welcome section.
- Founder: 4:5 panel with a large serif monogram of the initials and a thin sunburst. Never a fake or stock person.
- Visi Misi, Admission, Kontak: no imagery.
- Curriculum: the right-hand frame shows a panel with a leaf ornament.
- Community: each card has a top media frame. Memetik uses a leaf ornament, Open Talk uses speech bubbles, Family Outing uses its real photos.
- Daily Life: real photos in a full-width row (2 supplied).

## Motion

- Subtle fade-up on scroll, 400–600ms, staggered 60–100ms in lists.
- Slow crossfade in the hero only when it has several photos.
- All motion is disabled under `prefers-reduced-motion`.

## Accessibility

- Visible focus ring (`sun-700`, 2px, offset) on every interactive element.
- One `<h1>` for the whole page, ordered headings, landmarks.
- Decorative photos use `alt=""`, meaningful photos get real alt text.
