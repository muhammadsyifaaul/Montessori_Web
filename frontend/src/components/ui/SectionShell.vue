<script setup lang="ts">
/**
 * SectionShell — wraps every page section.
 * tone: controls background colour.
 * container: when true, renders an inner max-width container.
 */
type Tone = 'cream-50' | 'cream-100' | 'cream-200' | 'dark'

withDefaults(
  defineProps<{
    id?: string
    tone?: Tone
    container?: boolean
    ariaLabelledby?: string
  }>(),
  {
    tone: 'cream-100',
    container: true,
  },
)

const toneClasses: Record<Tone, string> = {
  'cream-50':  'bg-[var(--color-cream-50)]',
  'cream-100': 'bg-[var(--color-cream-100)]',
  'cream-200': 'bg-[var(--color-cream-200)]',
  dark:        'bg-[var(--color-ink-900)] text-[var(--color-cream-50)]',
}
</script>

<template>
  <section
    :id="id"
    :aria-labelledby="ariaLabelledby"
    :class="['section-py', toneClasses[tone ?? 'cream-100']]"
  >
    <div
      v-if="container"
      class="mx-auto w-full px-4 sm:px-6 lg:px-8"
      :style="{ maxWidth: 'var(--container-site)' }"
    >
      <slot />
    </div>
    <slot v-else />
  </section>
</template>
