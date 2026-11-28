<script setup lang="ts">
/**
 * TaglineStrip — a narrow full-width accent band between Hero and Our School.
 *
 * Shows the school's tagline in italic serif, centered, on the forest-green
 * background. Not in the navigation menu.
 *
 * Content: our_school.tagline (from useLanding) — not new text.
 */
import { useLanding } from '@/composables/useLanding'

const { sections } = useLanding()
const tagline = sections.our_school.tagline
</script>

<template>
  <div
    class="bg-[var(--color-forest)] py-5 px-4 overflow-hidden"
    aria-hidden="true"
  >
    <p
      class="
        animate-strip-rise
        text-center
        font-[var(--font-serif)] italic
        text-[var(--color-cream-50)]
        text-[1rem] sm:text-[1.1rem]
        leading-relaxed
        tracking-wide
        mx-auto
      "
      :style="{ maxWidth: 'var(--container-site)' }"
    >
      {{ tagline }}
    </p>
  </div>
</template>
