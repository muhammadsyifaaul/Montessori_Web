<script setup lang="ts">
/**
 * CommunitySection — #community
 *
 * Layout (12-community-desktop.png):
 *   Centered header on cream-50 → 3-column card row → centered closing paragraph.
 *
 * Each card:
 *   Top: 4:3 MediaFrame (cover photo or ornament panel)
 *   Below: small uppercase eyebrow, italic serif title, description.
 *   If >1 photo: a "+N" button on the cover opens the Lightbox.
 *
 * Ornament defaults:
 *   memetik       → leaf
 *   open-talk     → speech-bubbles
 *   family-outing → its 2 real photos
 */
import { ref, computed } from 'vue'
import Card from '@/components/ui/Card.vue'
import Lightbox from '@/components/ui/Lightbox.vue'
import MediaFrame from '@/components/ui/MediaFrame.vue'
import Reveal from '@/components/ui/Reveal.vue'
import SectionShell from '@/components/ui/SectionShell.vue'
import TextColumn from '@/components/ui/TextColumn.vue'
import { useLanding } from '@/composables/useLanding'
import { useSectionImages } from '@/composables/useSectionImages'
import type { CommunityActivitySlug } from '@/types/landing'
import type { SectionImage } from '@/composables/sectionImageUtils'
import type { ImageData } from '@/components/ui/MediaFrame.vue'

const { sections } = useLanding()
const cm = sections.community

// ── Per-card photo sets ───────────────────────────────────────────────────────
const slugs: CommunityActivitySlug[] = ['memetik', 'open-talk', 'family-outing']
const photoSets: Record<CommunityActivitySlug, ReturnType<typeof useSectionImages>> = {
  memetik:         useSectionImages('community/memetik'),
  'open-talk':     useSectionImages('community/open-talk'),
  'family-outing': useSectionImages('community/family-outing'),
}

const ornaments: Record<CommunityActivitySlug, 'leaf' | 'speech-bubbles' | 'none'> = {
  memetik:         'leaf',
  'open-talk':     'speech-bubbles',
  'family-outing': 'none',
}

function coverImage(slug: CommunityActivitySlug): ImageData | null {
  const { images, isEmpty } = photoSets[slug]
  if (isEmpty || !images.length) return null
  return { src: images[0].src, srcset: images[0].srcset, alt: images[0].alt }
}

function extraCount(slug: CommunityActivitySlug): number {
  const { images, isEmpty } = photoSets[slug]
  return isEmpty ? 0 : Math.max(0, images.length - 1)
}

// ── Lightbox state ────────────────────────────────────────────────────────────
const lbImages  = ref<SectionImage[]>([])
const lbStart   = ref(0)
const lbOpen    = ref(false)
const lbTrigger = ref<HTMLButtonElement | null>(null)

function openLightbox(slug: CommunityActivitySlug, startIdx: number, btn: HTMLButtonElement) {
  lbImages.value  = photoSets[slug].images
  lbStart.value   = startIdx
  lbTrigger.value = btn
  lbOpen.value    = true
}
function closeLightbox() { lbOpen.value = false }

// ── Extra count label ──────────────────────────────────────────────────────────
const photoSetsComputed = computed(() =>
  slugs.map((slug) => ({
    slug,
    cover: coverImage(slug),
    extra: extraCount(slug),
    images: photoSets[slug].images,
    isEmpty: photoSets[slug].isEmpty,
  })),
)
</script>

<template>
  <SectionShell
    id="community"
    tone="cream-50"
    aria-labelledby="community-heading"
  >
    <!-- Header -->
    <div class="text-center mb-12">
      <Reveal>
        <p class="text-eyebrow mb-3">{{ cm.eyebrow }}</p>
        <h2
          id="community-heading"
          class="font-[var(--font-serif)] font-semibold text-h2 leading-[1.1] text-[var(--color-ink-900)] mb-4"
        >
          {{ cm.title }}
        </h2>
        <TextColumn :center="true">
          <p class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85]">
            {{ cm.intro }}
          </p>
        </TextColumn>
      </Reveal>
    </div>

    <!-- Card row -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
      <Reveal
        v-for="(item, i) in photoSetsComputed"
        :key="item.slug"
        :delay="i * 80"
        :direction="i === 0 ? 'left' : i === 2 ? 'right' : 'up'"
        :distance="28"
      >
        <Card tone="cream-50" class="overflow-hidden h-full flex flex-col">
          <!-- Media frame -->
          <div class="relative">
            <MediaFrame
              :image="item.cover"
              :ornament="ornaments[item.slug]"
              aspect="4/3"
              panel-tone="cream-200"
            />

            <!-- +N overlay button when extra photos exist -->
            <button
              v-if="item.extra > 0"
              type="button"
              class="absolute bottom-2 right-2 px-2.5 py-1 text-[0.72rem] font-medium uppercase tracking-[0.1em] bg-[var(--color-ink-900)]/80 text-[var(--color-cream-50)] rounded-[var(--radius-sm)] hover:bg-[var(--color-ink-900)] transition-colors"
              :aria-label="`Lihat ${item.extra} foto lainnya`"
              @click="openLightbox(item.slug, 1, $event.currentTarget as HTMLButtonElement)"
            >
              +{{ item.extra }}
            </button>
          </div>

          <!-- Card text -->
          <div class="p-5 flex flex-col gap-2 flex-1">
            <p class="text-[0.68rem] uppercase tracking-[0.14em] font-medium text-[var(--color-sun-700)]">
              {{ cm.activities.find((a) => a.slug === item.slug)?.eyebrow }}
            </p>
            <h3 class="font-[var(--font-serif)] italic font-semibold text-[1.05rem] text-[var(--color-ink-900)] leading-snug">
              {{ cm.activities.find((a) => a.slug === item.slug)?.title }}
            </h3>
            <p class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.75] text-sm">
              {{ cm.activities.find((a) => a.slug === item.slug)?.description }}
            </p>

            <!-- Cover image is also lightbox trigger when >1 photo -->
            <button
              v-if="item.images.length > 0"
              type="button"
              class="mt-auto pt-3 text-left text-[0.72rem] uppercase tracking-[0.1em] font-medium text-[var(--color-sun-700)] hover:underline self-start"
              :aria-label="`Lihat semua ${item.images.length} foto — ${cm.activities.find((a) => a.slug === item.slug)?.title}`"
              @click="openLightbox(item.slug, 0, $event.currentTarget as HTMLButtonElement)"
            >
              Lihat foto →
            </button>
          </div>
        </Card>
      </Reveal>
    </div>

    <!-- Closing paragraph -->
    <Reveal :delay="240">
      <div class="max-w-[var(--container-narrow)] mx-auto text-center">
        <p class="font-[var(--font-serif)] italic text-[var(--color-ink-600)] text-[1rem] leading-relaxed">
          {{ cm.closing }}
        </p>
      </div>
    </Reveal>
  </SectionShell>

  <!-- Lightbox -->
  <Lightbox
    v-if="lbOpen"
    :images="lbImages"
    :start-index="lbStart"
    :trigger-el="lbTrigger"
    @close="closeLightbox"
  />
</template>
