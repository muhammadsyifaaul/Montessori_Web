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

    <!-- ── Mission note callout ─────────────────────────────────────────── -->
    <Reveal :delay="420">
      <div
        class="
          mt-12 mx-auto max-w-[var(--container-narrow)]
          flex gap-4 items-start
          bg-[var(--color-cream-200)] border border-[var(--color-line-300)]
          rounded-[var(--radius-sm)] px-6 py-5
        "
      >
        <!-- Notebook / note icon -->
        <svg
          viewBox="0 0 24 24" fill="none" stroke="var(--color-wood-400)"
          stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
          class="size-5 shrink-0 mt-0.5" aria-hidden="true"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14,2 14,8 20,8"/>
          <line x1="8" y1="13" x2="16" y2="13"/>
          <line x1="8" y1="17" x2="12" y2="17"/>
        </svg>
        <p class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85]">
          {{ vm.mission_note }}
        </p>
      </div>
    </Reveal>
  </SectionShell>
</template>
