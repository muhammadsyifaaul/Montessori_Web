# SEO — Technical Decisions

## Static prerender: vite-ssg ✓ (chosen)

**Package:** `vite-ssg` v28.3.0 (Vite 6, Vue 3, `@unhead/vue` native)  
**Build command:** `vite-ssg build` (replaces `vite build` for production)  
**Dev server:** unchanged (`vite` — no SSR overhead in dev)

### What the prerendered HTML contains

Running `npm run build` produces `dist/index.html` with:

- All 10 section headings and body text (fully readable without JavaScript)
- `<title>`, `<meta name="description">`, Open Graph and Twitter Card tags
- Critical CSS inlined by `beasties` (font-face rules, Tailwind utilities)
- `<link rel="preload">` for all woff2 font files (automatically added by vite-ssg)
- The Vue bundle hydrates the page on load — interactive features (Lightbox, header, smooth scroll) activate normally

### What is rendered at runtime (not build-time)

- JSON-LD structured data (`application/ld+json`) — injected by `@unhead/vue` after hydration
- Dynamic `<title>` updates (if added per-route in future phases)

JSON-LD is a refinement; the page is fully SEO-ready without it. If JSON-LD in prerendered HTML becomes a requirement, the fix is to call `useHead` inside the `ViteSSG` context callback (not in `App.vue`) so it runs during the SSR pass.

### Why vite-ssg over alternatives

| Option | Verdict |
|--------|---------|
| `vite-ssg` | ✓ Chosen — zero config for a single-route SPA, Vite 6 ✓, `@unhead/vue` ✓ |
| Playwright prerender script | Fallback — works but produces HTML without inlined CSS; slower CI |
| Nuxt | Too large a migration for a site already built with Vue Router |
| Vite SSR (manual) | Too much boilerplate for a static site |

### SSR-safety checklist

All `window`/`document` calls in the app are confined to `onMounted` lifecycle hooks or event handlers. No module-scope DOM access.

Specifically verified:
- `AppHeader` — all DOM calls inside `onMounted`/`onUnmounted`/click handlers ✓
- `HeroSection` — `window.matchMedia` inside `onMounted` ✓
- `Reveal` — `IntersectionObserver` inside `onMounted` ✓
- `Lightbox` — `document.body.style.overflow` and `addEventListener` moved to `onMounted` (Phase 7 fix) ✓
- `useSectionImages` / `imageRegistry` — `import.meta.glob` eager, no DOM ✓

### Configuration

`vite.config.ts`:
```ts
ssgOptions: {
  includedRoutes: () => ['/'],  // home only; styleguide is dev-only
  beastiesOptions: { preload: 'swap' },
  formatting: 'none',
}
```

### Build output

| File | Size |
|------|------|
| `dist/index.html` | ~79 KB (all section HTML + inlined critical CSS) |
| `dist/assets/app-*.js` | ~202 KB raw / ~70 KB gzip |
| `dist/assets/app-*.css` | ~32 KB raw / ~7 KB gzip (linked, not blocking) |

## meta tags and structured data

Managed by `@unhead/vue` via `src/composables/useSeo.ts`:
- Title: `settings.seo_title` → fallback `settings.school_name`
- Description: `settings.seo_description` → fallback first sentence of Our School paragraph
- OG image: `brand/og-image.jpg` when present (1200×630 recommended)
- JSON-LD: `EducationalOrganization` schema with name, description, address, phone, email, Instagram

## Items still needed from client

See `docs/TODO-CLIENT.md` for the full list. SEO-specific items:
- Final domain (to fill canonical URL and sitemap `<loc>`)
- OG image (`brand/og-image.jpg`, 1200×630)
- SEO title and description confirmation
- Favicon (`brand/favicon.png`, 512×512 recommended)
