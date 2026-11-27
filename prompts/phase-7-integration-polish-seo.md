# Phase 7: Integration, polish, SEO, accessibility

```text
READ FIRST: AGENTS.md, docs/DESIGN.md, docs/TODO-CLIENT.md, docs/reference/notes.md. Do only PHASE 7. All sections from Phases 4-6 exist.

GOAL
A complete page that looks consistent at every screen size, is fast, accessible, and ready to be found on Google.

TASKS
1. Integration
   - Replace the temporary HomeView leftovers with the final HomeView in the order from AGENTS.md.
   - Router: scrollBehavior with the header offset, deep links like /#community work on direct open, a 404 page in the same style ("UI labels (draft)") with a link back home.
   - Scroll-spy is accurate for every section, including Momen, which is sometimes absent.

2. Visual polish
   - Compare the finished page with the screenshots in docs/reference/ for structure and rhythm (section order, spacing, hierarchy), not for look. Report meaningful differences.
   - One consistency pass: spacing between sections, background rhythm (cream-50 and cream-200 alternating, dark Admission), heading sizes, eyebrow style, hairlines, radii. Fix anything that deviates from docs/DESIGN.md.
   - Motion: staggered Reveal (60-100ms) on lists, nothing excessive. Everything off under prefers-reduced-motion.
   - Focus: a visible focus ring (sun-700, 2px, offset) on every interactive element.

3. SEO
   - @unhead/vue: <title>, meta description, canonical, Open Graph, Twitter Card. OG image from brand/og-image.jpg if present. Use settings.seo_title and seo_description; if empty, build the description from the first sentence of the Our School text.
   - JSON-LD (EducationalOrganization) with name, description, address, phone, email, and sameAs for Instagram. Omit empty fields.
   - public/robots.txt and sitemap.xml. Favicon from brand/favicon.png.
   - Static prerender with vite-ssg so crawlers without JavaScript see all content. Content is static, so this should fit. Make sure useSectionImages, scroll-spy, and the Lightbox are safe to run at build time (no window access during SSR). If vite-ssg cannot work, use a Playwright-based prerender script instead and document the choice in docs/SEO.md.

4. Performance
   - Lighthouse mobile >= 90 for Performance, Accessibility, Best Practices, SEO. Report scores before and after.
   - Preload the first hero photo if present, lazy-load all others. Width/height everywhere (CLS < 0.1). Subset fonts and use font-display: swap. Lazy-load per-section code if the initial bundle exceeds 200KB gzip.

5. Accessibility
   - One H1, ordered headings, landmarks (header, main, footer, nav), meaningful alt text for meaningful photos and alt="" for decorative ones.
   - Test with axe (automated) and keyboard only (Tab, Shift+Tab, Enter, Esc) on the menu, the lightbox, and every button.

6. Tests
   - Vitest: key components (AppButton, SectionShell, MediaFrame, Lightbox) and helpers.
   - Playwright smoke test against the production build: page loads with no console errors, clicking a menu item scrolls to the right section, the WhatsApp link has a correct wa.me href when a number is set and is disabled when empty, no horizontal scroll at 390px, the lightbox opens and closes with Esc, the prerendered HTML already contains the section titles.

DO NOT
- Add features beyond this list.
- Change text from CONTENT.md.
- Add a backend or API calls.

DONE WHEN
- All targets above are met and reported with numbers (Lighthouse, axe, CLS).
- lint, type-check, test, build, and Playwright pass in CI.
- docs/TODO-CLIENT.md lists every value that is still empty.
```
