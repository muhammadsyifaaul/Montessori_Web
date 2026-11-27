# Phase 6: Community, Momen, Admission, Kontak, Footer

```text
READ FIRST: AGENTS.md, docs/CONTENT.md, docs/DESIGN.md, docs/IMAGES.md, docs/reference/notes.md and the screenshots 08, 12, 13, 14, 15. Follow structure and layout only; never copy their content. Do only PHASE 6 (in frontend/). Reuse the ui components, useLanding, useSectionImages, buildWhatsAppUrl, and the contact helpers.

GOAL
Community, Momen (optional), Admission, Kontak, and Footer.

TASKS
1. Lightbox (src/components/ui/Lightbox.vue)
   - Accessible modal dialog: focus trap, Esc closes, left/right arrows change photo, focus returns to the trigger, body scroll locked. Swipe on mobile. Shows alt text and the position (2/5).

2. Community (#community), subfolders community/<slug> (see 12-community-desktop.png)
   - Centered header on cream-50: eyebrow "Komunitas", title "A Community Where Families Belong", the intro paragraph.
   - A row of three flat bordered cards (3 columns desktop, 2 tablet, 1 mobile). Each card has a top MediaFrame (4:3), then the small uppercase eyebrow (for example "Memetik BUAH atau SAYURAN"), the italic serif title ("Menjelajah Alam"), and the description.
   - Media per card from useSectionImages('community/<slug>') with slugs memetik, open-talk, family-outing. Photo 1 = cover. If there are more photos, a small "+N" button on the cover opens the Lightbox. Default without photos: Memetik shows a leaf ornament panel, Open Talk shows a speech-bubbles ornament panel. Family Outing has 2 photos at launch.
   - The closing paragraph ("Mentari Pagi Montessori Studio, percaya bahwa ...") as a centered italic serif statement in a narrow column below the cards.

3. Momen (#momen), folder gallery/ (optional, see 13-everyday-moments-desktop.png)
   - Render only if gallery/ has at least 3 photos. Centered header (title and button labels from "UI labels (draft)"), a row of up to 4 equal photos, remaining photos reachable through the Lightbox, then an outlined "Ikuti di Instagram" button if instagram_url is set.
   - Placed between Community and Admission. Not added to the menu.

4. Admission (#admission), no photos (see 14-admission-desktop.png)
   - Full-width dark block (ink-900, cream text). Centered header: eyebrow "Admission", title "Perjalanan Dimulai dengan Sebuah Kunjungan", intro paragraph.
   - Three columns (stacked on mobile), each with a hairline on top, a large old-style serif numeral (01, 02, 03) in sun-500, the serif title, and the body paragraphs.
   - Step 1 button "Jadwalkan Kunjungan melalui WhatsApp" (on-dark primary) using buildWhatsAppUrl, external. Step 2 button "Isi Formulir Pendaftaran" (on-dark secondary) linking to settings.registration_form_url, external with the arrow icon. Step 3 has no button.
   - If the WhatsApp number or form URL is empty, show the button disabled with the helper text "Segera tersedia" and list it in docs/TODO-CLIENT.md. Never render a broken link.

5. Kontak (#kontak), no photos (see 15-visit-footer-desktop.png)
   - Two columns on cream-200 with a thin vertical divider (stacked on mobile). Left: eyebrow, large serif title, short text (from content "visit", draft labels), a primary "Jadwalkan Kunjungan" button and an outlined "Lihat peta" button. Right: school name in serif, then address, phone (tel:), email (mailto:), Instagram. Rows with no data are not rendered. If maps_url is empty, hide the map button.

6. Footer (AppFooter) (bottom of 15-visit-footer-desktop.png)
   - In the cream-200 area: contact summary on the left (name, address, phone, email), tagline and an Instagram outlined button on the right, a hairline, then small print "(c) <current year> Mentari Pagi Montessori Studio". Empty rows hidden. Do not add the reference site's non-discrimination statement.

DO NOT
- Add an on-site form, login, or a floating WhatsApp button.
- Invent text. Labels not in CONTENT.md come only from "UI labels (draft)".
- Add shadows, arches, or pill shapes.

DONE WHEN
- Every section looks finished at 360, 768, and 1440px in the default state. Community also works with test photos added to memetik/ and open-talk/ (1 and 3 photos). Remove test photos afterwards.
- The Lightbox (used by Family Outing at launch) works fully by keyboard and with a screen reader (report how you tested).
- WhatsApp, form, map, mailto, and tel links are correct, or disabled/hidden when their data is empty.
- Momen disappears completely when gallery/ has fewer than 3 photos.
- lint, type-check, test, and build pass. Add a unit test for the Momen show/hide logic.
```
