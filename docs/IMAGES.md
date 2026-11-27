# Image folders and usage

Each photo-using section has its own folder under `frontend/src/assets/images/`. Drop photos into the right folder and the site picks them up with no code change. Components read them through `useSectionImages('<folder>')`.

## Photos the client has supplied (already placed in this kit)

Only two places have photos right now. Every other section is text-led and must look complete without photos (see "Behavior contract" and `docs/DESIGN.md`).

| Folder | File | Size | Notes |
| --- | --- | --- | --- |
| `daily-life/` | `01-toddler-at-shelf.jpg` | 768×656 | Toddler at a Montessori shelf |
| `daily-life/` | `02-classroom.jpg` | 1280×853 | Classroom with low shelves and small tables |
| `community/family-outing/` | `01-zoo-family-outing.jpg` | 960×639 | Mother and child watching an elephant. Used as the cover because of its resolution. |
| `community/family-outing/` | `02-berry-picking.jpg` | 332×442 | Child picking strawberries. **Very small**, so it is only safe as a small image. Ask the client for the original. |

The client's document shows the berry-picking photo under "Family Outing", so it sits there. It fits the "Memetik BUAH atau SAYURAN" card better; move it to `community/memetik/` if the client agrees.

## Folder tree

```
frontend/src/assets/images/
  hero/                       optional
  our-school/                 optional
  founder/                    optional
  curriculum/                 optional
  daily-life/                 ACTIVE (2 photos)
  community/
    memetik/                  optional
    open-talk/                optional
    family-outing/            ACTIVE (2 photos)
  gallery/                    optional
  brand/                      logo, favicon, og-image
```

Visi Misi, Admission, and Kontak have no photos by design (they are text-only in the reference too), so they have no folder.

## How each folder is used

| Folder | Section | Photos used as |
| --- | --- | --- |
| `hero/` | Hero | None by default (the right half shows an ornament panel). If added: 1 photo = right half, full height. 2–5 photos = slow crossfade (6s) in that half. At least 1200px on the long side. |
| `our-school/` | Our School | None by default (text only). If added: 1 photo beside the text. |
| `founder/` | Founder | Photo 1 = 4:5 portrait. None = monogram panel. Extra photos ignored. |
| `curriculum/` | Curriculum | None by default (leaf ornament panel). If added: photo 1 fills the right-hand frame, extra photos ignored. |
| `daily-life/` | Daily Life | A full-width photo row under the timeline: 1 photo = one wide image, 2 = two-up, 3 = three-up, 4 = four-up (stacked on mobile). |
| `community/memetik/` | Community, card 1 | None by default (leaf ornament). If added: photo 1 = card cover, more = lightbox via a "+N" button. |
| `community/open-talk/` | Community, card 2 | None by default (speech-bubble ornament). Same as above if added. |
| `community/family-outing/` | Community, card 3 | Photo 1 = card cover, photo 2+ = lightbox via a "+N" button. |
| `gallery/` | Momen (optional) | A row of up to 4 equal photos with lightbox for the rest. The whole section is hidden if the folder has fewer than 3 photos. |
| `brand/` | Header, footer, SEO | `logo.svg` or `logo.png`, `favicon.png`, `og-image.jpg` (1200×630). |

## Naming and size

- File name: `NN-description.jpg`, for example `01-morning-class.jpg`. Alphabetical order is display order.
- Formats: `jpg`, `jpeg`, `png`, `webp`.
- Longest side at most 2400px. Aim for under 400KB per photo before build. The build produces responsive `webp` variants.
- Optional alt text: `alt.json` in the same folder, for example `{"01-morning-class.jpg": "Seorang anak memilih pekerjaan dari rak"}`. Without it, alt text is derived from the file name. Alt text is website text, so write it in Indonesian.

## Behavior contract (any folder)

- Empty folder: the section uses its **photo-less layout**. The frame stays and holds a designed ornament panel instead of a photo (see `docs/DESIGN.md`). No "photo here" box, no folder name on screen. Adding photos later replaces the panel with no layout change.
- Exceptions: `our-school` is text only when empty (no panel), and `gallery` hides the whole section below 3 photos.
- 1 photo, 2 photos, and many photos must all give a tidy layout with no empty gaps.
- Photos are never referenced by path in components.
- In dev mode, log the list of empty folders once with `console.info`.
