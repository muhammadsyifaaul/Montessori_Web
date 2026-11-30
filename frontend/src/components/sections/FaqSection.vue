<script setup lang="ts">
/**
 * FaqSection — FAQ accordion, placed just above the footer.
 *
 * Accessible: each button has aria-expanded, each panel has role="region"
 * linked via aria-controls / id. Keyboard: Enter/Space toggle.
 * Animation: smooth max-height transition, off under prefers-reduced-motion.
 */
import { ref } from 'vue'
import Reveal from '@/components/ui/Reveal.vue'
import SectionShell from '@/components/ui/SectionShell.vue'
import { useLanding } from '@/composables/useLanding'

const { sections } = useLanding()
const faq = sections.faq

const openIndex = ref<number | null>(null)

function toggle(i: number) {
  openIndex.value = openIndex.value === i ? null : i
}
</script>

<template>
  <SectionShell
    id="faq"
    tone="cream-50"
    aria-labelledby="faq-heading"
  >
    <!-- Header -->
    <div class="text-center mb-10">
      <Reveal>
        <p class="text-eyebrow mb-3">{{ faq.eyebrow }}</p>
        <h2
          id="faq-heading"
          class="font-[var(--font-serif)] font-semibold text-h2 leading-[1.1] text-[var(--color-ink-900)]"
        >
          {{ faq.title }}
        </h2>
      </Reveal>
    </div>

    <!-- Accordion -->
    <div
      class="mx-auto w-full divide-y divide-[var(--color-line-300)] border-t border-[var(--color-line-300)] border-b border-[var(--color-line-300)]"
      :style="{ maxWidth: 'var(--container-narrow)' }"
    >
      <Reveal
        v-for="(item, i) in faq.items"
        :key="i"
        :delay="i * 50"
      >
        <div>
          <!-- Question button -->
          <button
            :id="`faq-btn-${i}`"
            type="button"
            :aria-expanded="openIndex === i"
            :aria-controls="`faq-panel-${i}`"
            class="
              w-full flex items-center justify-between gap-4
              py-5 text-left
              font-[var(--font-serif)] font-semibold text-[1.05rem]
              text-[var(--color-ink-900)] hover:text-[var(--color-forest)]
              transition-colors duration-150
            "
            @click="toggle(i)"
          >
            <span>{{ item.question }}</span>
            <!-- Chevron icon — rotates when open -->
            <svg
              viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.5"
              stroke-linecap="round" stroke-linejoin="round"
              class="size-5 shrink-0 transition-transform duration-300"
              :class="openIndex === i ? 'rotate-180' : 'rotate-0'"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </button>

          <!-- Answer panel -->
          <div
            :id="`faq-panel-${i}`"
            role="region"
            :aria-labelledby="`faq-btn-${i}`"
            class="overflow-hidden transition-[max-height,opacity] duration-300 ease-out"
            :style="{
              maxHeight: openIndex === i ? '20rem' : '0px',
              opacity: openIndex === i ? '1' : '0',
            }"
          >
            <p
              class="pb-5 text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85]"
            >
              {{ item.answer }}
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  </SectionShell>
</template>
