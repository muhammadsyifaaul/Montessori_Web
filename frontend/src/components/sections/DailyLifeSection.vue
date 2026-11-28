<script setup lang="ts">
/**
 * DailyLifeSection — #daily-life
 *
 * Layout (top to bottom):
 *   1. Centered header on cream-200: eyebrow, title, subtitle.
 *   2. Proportional segment bar (aria-hidden) — widths from schedule durations.
 *   3. Timeline <ol> in narrow centered column, hairline rows:
 *      time (small bold left) | activity (serif right).
 *   4. Closing note (centered italic) with hairline above, in narrow column.
 *   5. Photo row (full-width, thin gap, equal height):
 *      0 photos → row omitted entirely.
 *      1 → one wide image, 2 → two-up, 3 → three-up, 4 → four-up.
 *   6. Principles block on cream-50 (centered heading, 2-col hairline list).
 *
 * All text from useLanding(). Photos via useSectionImages('daily-life').
 */
import { computed } from 'vue'
import Reveal from '@/components/ui/Reveal.vue'
import SectionShell from '@/components/ui/SectionShell.vue'
import { useLanding } from '@/composables/useLanding'
import { useSectionImages } from '@/composables/useSectionImages'
import { buildSegments } from '@/lib/schedule'

const { sections } = useLanding()
const dl = sections.daily_life
const { images } = useSectionImages('daily-life')

// ── Segment bar ─────────────────────────────────────────────────────────────
const segments = computed(() => buildSegments(dl.schedule))

// ── Photo grid classes ───────────────────────────────────────────────────────
// Equal-height row: each photo is a flex child that fills its slot.
const photoGridClass = computed(() => {
  switch (images.length) {
    case 1: return 'flex'
    case 2: return 'grid grid-cols-2'
    case 3: return 'grid grid-cols-3'
    default: return 'grid grid-cols-2 sm:grid-cols-4'
  }
})
</script>

<template>
  <!-- ── 1. Header block (cream-200) ───────────────────────────────────── -->
  <SectionShell
    id="daily-life"
    tone="cream-200"
    aria-labelledby="daily-life-heading"
  >
    <div class="text-center mb-10">
      <Reveal>
        <p class="text-eyebrow mb-3">{{ dl.eyebrow }}</p>
        <h2
          id="daily-life-heading"
          class="font-[var(--font-serif)] font-semibold text-h2 leading-[1.1] text-[var(--color-ink-900)] mb-3"
        >
          {{ dl.title }}
        </h2>
        <p class="text-[var(--text-body)] text-[var(--color-ink-600)]">
          {{ dl.subtitle }}
        </p>
      </Reveal>
    </div>

    <!-- ── 2. Segment bar — each segment grows from width 0 ─────────────── -->
    <Reveal :delay="60">
      <div
        aria-hidden="true"
        class="flex h-1.5 w-full max-w-[var(--container-narrow)] mx-auto rounded-none overflow-hidden gap-px mb-8"
      >
        <div
          v-for="(seg, si) in segments"
          :key="seg.activity"
          :style="{ width: `${seg.pct}%`, animationDelay: `${200 + si * 120}ms` }"
          :class="[
            'h-full flex-shrink-0 animate-bar-grow',
            seg.accent
              ? 'bg-[var(--color-sun-500)]'
              : 'bg-[var(--color-line-300)]',
          ]"
        />
      </div>
    </Reveal>

    <!-- ── 3. Timeline — each row wipes in from the left ─────────────────── -->
    <ol
      class="list-none m-0 p-0 w-full max-w-[var(--container-narrow)] mx-auto"
      aria-label="Jadwal kegiatan harian"
    >
      <Reveal
        v-for="(row, i) in dl.schedule"
        :key="i"
        :delay="80 + i * 100"
        direction="left"
        :distance="20"
      >
        <li
          class="flex justify-between gap-6 py-4 border-t border-[var(--color-line-300)] items-baseline"
        >
          <!-- Time — flush left -->
          <span class="text-[0.8rem] font-semibold text-[var(--color-ink-600)] whitespace-nowrap leading-snug shrink-0">
            {{ row.time }}
          </span>
          <!-- Activity — flush right, serif -->
          <span class="font-[var(--font-serif)] text-[1.05rem] text-[var(--color-ink-900)] leading-snug text-right">
            {{ row.activity }}
          </span>
        </li>
      </Reveal>
      <!-- Bottom hairline -->
      <li aria-hidden="true" class="border-t border-[var(--color-line-300)]" />
    </ol>

    <!-- ── 4. Note ────────────────────────────────────────────────────── -->
    <Reveal :delay="120">
      <div class="w-full max-w-[var(--container-narrow)] mx-auto mt-8">
        <div class="border-t border-[var(--color-line-300)] pt-6">
          <p class="font-[var(--font-serif)] italic text-center text-[var(--color-ink-600)] text-[0.95rem] leading-relaxed">
            {{ dl.note }}
          </p>
        </div>
      </div>
    </Reveal>
  </SectionShell>

  <!-- ── 5. Photo row — each photo fades + scales in with stagger ──────── -->
  <div
    v-if="images.length > 0"
    class="bg-[var(--color-cream-200)] overflow-hidden"
    aria-label="Foto kegiatan sehari-hari"
  >
    <div :class="['gap-1', photoGridClass]">
      <Reveal
        v-for="(img, pi) in images"
        :key="img.name"
        :delay="pi * 120"
        :distance="0"
        class="relative overflow-hidden"
        style="aspect-ratio: 4/3"
      >
        <img
          :src="img.src"
          :alt="img.alt"
          loading="lazy"
          decoding="async"
          class="absolute inset-0 w-full h-full object-cover animate-photo-reveal"
          :style="{ animationDelay: `${pi * 120}ms` }"
        />
      </Reveal>
    </div>
  </div>

  <!-- ── 6. Principles (cream-50) ─────────────────────────────────────── -->
  <SectionShell tone="cream-50" :container="true" aria-labelledby="principles-heading">
    <div class="text-center mb-10">
      <Reveal>
        <h2
          id="principles-heading"
          class="font-[var(--font-serif)] font-semibold text-h2 text-[var(--color-ink-900)]"
        >
          {{ dl.principles_title }}
        </h2>
      </Reveal>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-12 max-w-[56rem] mx-auto">
      <Reveal
        v-for="(principle, i) in dl.principles"
        :key="i"
        :delay="i * 60"
        class="pt-5 border-t border-[var(--color-line-300)]"
      >
        <p class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85]">
          {{ principle }}
        </p>
      </Reveal>
    </div>
  </SectionShell>
</template>
