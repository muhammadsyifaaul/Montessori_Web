<script setup lang="ts">
/**
 * VisiMisiSection — #visi-misi
 *
 * No photos — text-only section on cream-50.
 *
 * Desktop: two columns.
 *   Left  — Eyebrow, Visi title, vision text in larger serif.
 *   Right — Misi as a hairline-numbered list (old-style serif numerals 01–05).
 *
 * Mobile: stacked, Visi first, Misi below.
 *
 * Numbered-item style follows 03-four-pillars-desktop.png reference.
 */
import Reveal from '@/components/ui/Reveal.vue'
import SectionShell from '@/components/ui/SectionShell.vue'
import { useLanding } from '@/composables/useLanding'

const { sections } = useLanding()
const vm = sections.vision_mission

/** Zero-padded counter string, e.g. 1 → "01" */
function pad(n: number): string {
  return String(n).padStart(2, '0')
}
</script>

<template>
  <SectionShell
    id="visi-misi"
    tone="cream-50"
    aria-labelledby="visi-misi-heading"
  >
    <div class="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">

      <!-- Left: Visi — slides in from the left -->
      <div>
        <Reveal direction="left" :distance="32">
          <p class="text-eyebrow mb-6">{{ vm.eyebrow }}</p>
          <!-- Section heading (h2) — labeled region anchor; visually sized as h2 -->
          <h2
            id="visi-misi-heading"
            class="font-[var(--font-serif)] font-semibold text-h2 leading-[1.1] text-[var(--color-ink-900)] mb-6"
          >
            {{ vm.vision_title }}
          </h2>
          <p
            class="font-[var(--font-serif)] text-[1.2rem] leading-[1.6] text-[var(--color-ink-900)]"
          >
            {{ vm.vision }}
          </p>
        </Reveal>
      </div>

      <!-- Right: Misi — slides in from the right -->
      <div>
        <Reveal direction="right" :delay="80" :distance="32">
          <!-- h3 subordinate to the section h2 -->
          <h3
            class="font-[var(--font-serif)] font-semibold text-h3 text-[var(--color-ink-900)] mb-2"
          >
            {{ vm.mission_title }}
          </h3>
        </Reveal>

        <ol class="mt-0 list-none p-0 m-0" role="list">
          <Reveal
            v-for="(mission, i) in vm.missions"
            :key="i"
            :delay="100 + i * 60"
          >
            <li
              class="pt-5 pb-5 border-t border-[var(--color-line-300)] flex gap-5 items-start"
            >
              <!-- Old-style serif numeral -->
              <span
                aria-hidden="true"
                class="font-oldstyle text-[2.25rem] leading-none font-light shrink-0 text-[var(--color-sun-700)] select-none"
              >
                {{ pad(i + 1) }}
              </span>
              <p class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85] pt-1">
                {{ mission }}
              </p>
            </li>
          </Reveal>
        </ol>
      </div>
    </div>
  </SectionShell>
</template>
