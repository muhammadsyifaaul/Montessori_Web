<script setup lang="ts">
/**
 * FounderSection — #founder
 *
 * Desktop: portrait on the left (4:5 MediaFrame), text on the right.
 * Mobile:  portrait above, text below.
 *
 * Photo mode:  photo 1 of founder/ fills the MediaFrame. Extra photos ignored.
 * No-photo:    Monogram ornament (initials of founder.name) + thin sunburst ring.
 *
 * Background: cream-200.
 */
import { computed } from 'vue'
import Reveal from '@/components/ui/Reveal.vue'
import SectionShell from '@/components/ui/SectionShell.vue'
import MediaFrame from '@/components/ui/MediaFrame.vue'
import { useLanding } from '@/composables/useLanding'
import { useSectionImages } from '@/composables/useSectionImages'
import type { ImageData } from '@/components/ui/MediaFrame.vue'

const { sections } = useLanding()
const f = sections.founder
const { images, isEmpty } = useSectionImages('founder')

const portrait = computed<ImageData | null>(() =>
  !isEmpty && images.length
    ? { src: images[0].src, alt: images[0].alt }
    : null,
)
</script>

<template>
  <SectionShell
    id="founder"
    tone="cream-200"
    :container="true"
    aria-labelledby="founder-heading"
  >
    <div class="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 items-center">

      <!-- Portrait column — slides in from the left -->
      <Reveal direction="left" :distance="40">
        <div class="w-full max-w-[22rem] mx-auto lg:mx-0 lg:max-w-none">
          <MediaFrame
            :image="portrait"
            ornament="monogram"
            :monogram-name="f.name"
            aspect="4/5"
            panel-tone="cream-100"
          />
        </div>
      </Reveal>

      <!-- Text column — slides in from the right -->
      <div>
        <Reveal direction="right" :delay="80" :distance="32">
          <div class="mb-8">
            <p class="text-eyebrow mb-3">{{ f.eyebrow }}</p>
            <h2
              id="founder-heading"
              class="font-[var(--font-serif)] font-semibold text-h2 leading-[1.1] text-[var(--color-ink-900)] mb-1"
            >
              {{ f.name }}
            </h2>
            <p
              class="text-[0.78rem] uppercase tracking-[0.14em] font-medium text-[var(--color-ink-600)]"
            >
              {{ f.role }}
            </p>
          </div>
        </Reveal>

        <div class="space-y-4 mb-8">
          <Reveal
            v-for="(para, i) in f.paragraphs"
            :key="i"
            :delay="100 + i * 50"
          >
            <p class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85]">
              {{ para }}
            </p>
          </Reveal>
        </div>

        <!-- Pull quote — italic serif, 2px sun-500 left bar -->
        <Reveal :delay="360">
          <blockquote class="border-l-[2px] border-[var(--color-sun-500)] pl-5 mt-6">
            <p
              class="font-[var(--font-serif)] italic text-[var(--color-ink-900)] text-[1.05rem] leading-relaxed"
            >
              {{ f.quote }}
            </p>
          </blockquote>
        </Reveal>
      </div>
    </div>
  </SectionShell>
</template>
