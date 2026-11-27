# Reference screenshots

Screenshots of the reference website (junzilanmontessori.org), so the agent can see layout instead of guessing from text. The image files live in this folder (not under `frontend/`, so they are never bundled).

**Already here:** 15 desktop screenshots, mapped to our sections in `notes.md`. Mobile screenshots are still missing and optional (see the Gaps part of `notes.md`). The sections below explain what to capture if you want to add more.

## What the agent may take from them

- Section order, grid and column structure, whitespace, alignment, hierarchy between eyebrow, title, and body.
- How the header, menu, buttons, cards, timeline, and steps are arranged.
- Mobile layout behavior.

## What the agent must NOT take from them

- Text, photos, logo, or any asset of the reference site.
- Colors and fonts. Those come only from `docs/DESIGN.md`.
- Sections that are not in `docs/CONTENT.md` (Four Pillars, Founding Story, Beyond the Classroom).

## What to capture

Capture each in desktop (about 1440px wide) and mobile (about 390px wide):

1. The header at the top, plus the mobile menu opened.
2. Each homepage section as its own image, in page order.
3. The footer.
4. Close-ups of anything worth noting: a button style, a card, the timeline, the numbered steps.

Tips:

- One image per section works much better than one giant full-page image. Very tall images get downscaled until they are unreadable.
- Keep each image under about 2000px wide and 5MB. PNG or JPG.
- In Chrome: DevTools, then the device toolbar for sizes, then the command menu (Ctrl/Cmd+Shift+P) and "Capture node screenshot" on a selected section, or "Capture full size screenshot" for the whole page.

## Naming

`NN-section-device.png`, for example:

```
01-header-desktop.png
02-hero-desktop.png
02-hero-mobile.png
03-welcome-desktop.png
...
```

## Notes file

Add a short `notes.md` here that maps each screenshot to one of our sections and says what to follow, for example: "02-hero: full-height, text on the left, two buttons. Follow the structure. Ignore the photo." Our sections are listed in `AGENTS.md`.
