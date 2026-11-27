# Open items from the client

Data the client document does not contain. The site works without them: each value lives in `frontend/src/config/site.ts` (empty for now) and has a safe fallback. Update this list as items arrive.

| Done | Item | Used in | Fallback until provided |
| --- | --- | --- | --- |
| [ ] | WhatsApp number of Miss Ayu and the opening message | "Jadwalkan Kunjungan" buttons (header, hero, Admission, Kontak) | Button disabled with "Segera tersedia" |
| [ ] | Registration form URL | Admission step 02 | Button disabled with "Segera tersedia" |
| [ ] | Full address in Kudus and Google Maps link | Kontak, footer | Rows hidden |
| [ ] | Email, phone, Instagram handle and URL | Footer, Instagram menu link, Kontak | Rows hidden, Instagram menu item hidden |
| [ ] | Logo and favicon | Header, footer, browser tab, app-icon | Text "Mentari Pagi", placeholder favicon.ico |
| [ ] | Wall paint code or a photo of the wall | Color tokens in `docs/DESIGN.md` | Placeholder hex values |
| [ ] | Copy for the Kontak section | Kontak | Draft in `docs/CONTENT.md` (needs confirmation) |
| [ ] | Confirm hosting provider and domain | Deploy (Phase 8), canonical URL in `index.html`, `sitemap.xml`, `robots.txt` | Placeholder `mentaripagi.id` in sitemap |
| [ ] | Label of the secondary hero button | Hero | Draft "Kenali Mentari Pagi" (needs confirmation) |
| [ ] | SEO title and description | `<head>`, Open Graph, Twitter Card | Built from school_name and Our School opening text |
| [ ] | OG image (1200×630) — `brand/og-image.jpg` | Social sharing preview | No OG image tag |
| [ ] | Favicon — `brand/favicon.png` (at least 32×32, ideally 512×512) | Browser tab, bookmarks, app-icon | Minimal transparent 1×1 ICO placeholder |
| [ ] | Photos for Hero, Our School, Founder, Curriculum, Community (Memetik, Open Talk), and the Momen gallery | Photo mode of those sections | Photo-less designed layouts (ornaments and icons) |
| [ ] | Original (larger) file of the berry-picking photo | Community > Family Outing | Current file is only 332×442, used as a thumbnail |
| [ ] | Founder portrait | Founder | Monogram panel |

## Questions for the client

- Are the English headings and English intro texts (Our School, Curriculum, Community) intentional? The site keeps them exactly as written.
- The client text has small typos that were left untouched: a comma after "Mentari Pagi Montessori Studio" at the start of the Community closing paragraph, and no final period on that paragraph. Confirm before changing.
