<script setup lang="ts">
/**
 * BaseCard — flat card with 1px line-300 border and 2px radius.
 * tone controls the background.
 */
defineOptions({ name: 'BaseCard' })

withDefaults(
  defineProps<{
    tone?: 'cream-50' | 'cream-100' | 'cream-200'
  }>(),
  { tone: 'cream-50' },
)

const toneClasses = {
  'cream-50':  'bg-[var(--color-cream-50)]',
  'cream-100': 'bg-[var(--color-cream-100)]',
  'cream-200': 'bg-[var(--color-cream-200)]',
}
</script>

<template>
  <div
    :class="[
      'rounded-[var(--radius-sm)] border border-[var(--color-line-300)]',
      toneClasses[tone ?? 'cream-50'],
    ]"
  >
    <slot />
  </div>
</template>
