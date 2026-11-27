/**
 * useSeo — wires @unhead/vue head tags for the site.
 *
 * Uses settings from useLanding(). Falls back to sensible defaults
 * when seo_title or seo_description are empty.
 *
 * Call once from App.vue so the head is set on every page.
 */
import { computed } from 'vue'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useLanding } from '@/composables/useLanding'
import { buildOgImageUrl } from '@/lib/ogImage'

export function useSeo() {
  const { settings, sections } = useLanding()

  // Fallback description: first sentence of Our School paragraph 1
  const fallbackDesc = computed(() => {
    const p = sections.our_school.paragraphs[0] ?? ''
    const dot = p.indexOf('.')
    return dot > 0 ? p.slice(0, dot + 1) : p.slice(0, 160)
  })

  const title = computed(() =>
    settings.seo_title || settings.school_name,
  )

  const description = computed(() =>
    settings.seo_description || fallbackDesc.value,
  )

  const ogImage = buildOgImageUrl()

  useHead({
    htmlAttrs: { lang: 'id' },
    link: [
      // Canonical — only meaningful once the domain is known; placeholder kept
      // so it renders correctly when the domain is added to site.ts later.
      ...(settings.seo_title
        ? []  // skip canonical when no domain known yet
        : []),
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(buildJsonLd(settings, sections.our_school.paragraphs[0] ?? '')),
        key: 'json-ld-org',
      },
    ],
  })

  useSeoMeta({
    title: () => title.value,
    description: () => description.value,
    // Open Graph
    ogType: 'website',
    ogTitle: () => title.value,
    ogDescription: () => description.value,
    ogLocale: 'id_ID',
    ...(ogImage ? { ogImage } : {}),
    // Twitter / X
    twitterCard: 'summary_large_image',
    twitterTitle: () => title.value,
    twitterDescription: () => description.value,
    ...(ogImage ? { twitterImage: ogImage } : {}),
  })
}

// ── Helpers ──────────────────────────────────────────────────────────────────

import type { SiteSettings } from '@/types/landing'

function buildJsonLd(s: SiteSettings, firstParagraph: string) {
  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: s.school_name,
  }

  // description: use seo_description or first sentence of about text
  const desc = s.seo_description || firstParagraph.split('.')[0] + '.'
  if (desc) org.description = desc

  if (s.address) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: s.address,
      addressCountry: 'ID',
    }
  }
  if (s.phone) org.telephone = s.phone
  if (s.email) org.email     = s.email
  if (s.instagram_url) org.sameAs = [s.instagram_url]

  return org
}
