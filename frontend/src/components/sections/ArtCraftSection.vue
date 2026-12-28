<script setup lang="ts">
/**
 * ArtCraftSection — #art-craft
 *
 * Standalone section after Curriculum.
 * Layout: single column text on cream-50, no photo frame.
 * Three paragraphs from the client's document transcription.
 * "Art & Craft" in paragraph 2 is rendered in italics.
 */
import Reveal from '@/components/ui/Reveal.vue'
import SectionShell from '@/components/ui/SectionShell.vue'
import { useLanding } from '@/composables/useLanding'

const { sections } = useLanding()
const ac = sections.art_craft

/** Wraps "Art & Craft" in <em> tags for italic styling */
function formatParagraph(text: string): string {
  return text.replace(/Art & Craft/g, '<em>Art & Craft</em>')
}
</script>

<template>
  <SectionShell
    id="art-craft"
    tone="cream-50"
    aria-labelledby="art-craft-heading"
  >
    <div class="mx-auto" :style="{ maxWidth: 'var(--container-narrow)' }">
      <Reveal>
        <p class="text-eyebrow mb-3">{{ ac.eyebrow }}</p>
        <h2
          id="art-craft-heading"
          class="font-[var(--font-serif)] font-semibold text-h2 leading-[1.1] text-[var(--color-ink-900)] mb-8"
        >
          {{ ac.title }}
        </h2>
      </Reveal>

      <div class="space-y-6">
        <Reveal
          v-for="(p, i) in ac.paragraphs"
          :key="i"
          :delay="80 + i * 60"
        >
          <p
            class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85]"
            v-html="formatParagraph(p)"
          />
        </Reveal>
      </div>
    </div>
  </SectionShell>
</template>
