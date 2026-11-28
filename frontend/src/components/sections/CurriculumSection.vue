<script setup lang="ts">
/**
 * CurriculumSection — #curriculum
 *
 * Desktop: two columns on cream-50.
 *   Left  — eyebrow, kicker (small uppercase, ink-600), large serif title,
 *            then 5 curriculum areas in a 2-column hairline list.
 *            The fifth item spans full width (sits alone in its row).
 *   Right — MediaFrame: leaf ornament by default, photo 1 when curriculum/ has photos.
 *
 * Mobile: single column, frame below the list.
 *
 * All text from useLanding(). Photo via useSectionImages('curriculum').
 */
import { computed } from 'vue'
import MediaFrame from '@/components/ui/MediaFrame.vue'
import Reveal from '@/components/ui/Reveal.vue'
import SectionShell from '@/components/ui/SectionShell.vue'
import { useLanding } from '@/composables/useLanding'
import { useSectionImages } from '@/composables/useSectionImages'
import type { ImageData } from '@/components/ui/MediaFrame.vue'

const { sections } = useLanding()
const c = sections.curriculum
const { images, isEmpty } = useSectionImages('curriculum')

const photo = computed<ImageData | null>(() =>
  !isEmpty && images.length
    ? { src: images[0].src, srcset: images[0].srcset, alt: images[0].alt }
    : null,
)
</script>

<template>
  <SectionShell
    id="curriculum"
    tone="cream-200"
    aria-labelledby="curriculum-heading"
  >
    <div class="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16 items-start">

      <!-- Left: text + area list -->
      <div>
        <Reveal>
          <div class="mb-10">
            <p class="text-eyebrow mb-3">{{ c.eyebrow }}</p>
            <!-- Kicker: small uppercase, ink-600 -->
            <p class="text-[0.7rem] uppercase tracking-[0.16em] font-medium text-[var(--color-ink-600)] mb-4">
              {{ c.kicker }}
            </p>
            <h2
              id="curriculum-heading"
              class="font-[var(--font-serif)] font-semibold text-h2 leading-[1.1] text-[var(--color-ink-900)]"
            >
              {{ c.title }}
            </h2>
          </div>
        </Reveal>

        <!-- 5 areas — 2-col grid; last item spans both cols if odd -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
          <Reveal
            v-for="(area, i) in c.areas"
            :key="area.slug"
            :delay="i * 60"
            :class="[
              'pt-5 border-t border-[var(--color-line-300)]',
              // Fifth item (index 4) spans both columns on sm+
              i === c.areas.length - 1 && c.areas.length % 2 !== 0
                ? 'sm:col-span-2'
                : '',
            ]"
          >
            <h3
              class="font-[var(--font-serif)] font-semibold text-[1.05rem] text-[var(--color-ink-900)] mb-2 leading-snug"
            >
              {{ area.title }}
            </h3>
            <p class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.75]">
              {{ area.description }}
            </p>
          </Reveal>
        </div>
      </div>

      <!-- Right: leaf ornament or photo — slides in from the right on desktop -->
      <Reveal direction="right" :delay="80" :distance="40">
        <div class="w-full order-first lg:order-none">
          <MediaFrame
            :image="photo"
            ornament="leaf"
            aspect="4/5"
            panel-tone="cream-100"
          />
        </div>
      </Reveal>
    </div>
  </SectionShell>
</template>
