<script setup lang="ts">
/**
 * SectionHeading — eyebrow + title + optional lead.
 * align: 'left' (default) | 'center'
 */
withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    lead?: string
    align?: 'left' | 'center'
    titleId?: string
    dark?: boolean
  }>(),
  {
    align: 'left',
    dark: false,
  },
)
</script>

<template>
  <header :class="['mb-10 lg:mb-14', align === 'center' ? 'text-center' : 'text-left']">
    <p v-if="eyebrow" class="text-eyebrow mb-3" :class="{ 'text-[var(--color-sun-500)]': dark }">
      {{ eyebrow }}
    </p>
    <h2
      :id="titleId"
      :class="[
        'text-h2 font-[var(--font-serif)] font-semibold leading-[1.1]',
        dark ? 'text-[var(--color-cream-50)]' : 'text-[var(--color-ink-900)]',
      ]"
    >
      {{ title }}
    </h2>
    <p
      v-if="lead"
      :class="[
        'mt-4 text-[var(--text-body)] leading-relaxed',
        'mx-auto',
        align === 'center' ? 'max-w-[var(--container-narrow)]' : '',
        dark ? 'text-[var(--color-cream-200)]' : 'text-[var(--color-ink-600)]',
      ]"
    >
      {{ lead }}
    </p>
  </header>
</template>
