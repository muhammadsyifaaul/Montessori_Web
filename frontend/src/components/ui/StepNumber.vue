<script setup lang="ts">
/**
 * StepNumber — old-style serif numeral for admission steps / lists.
 * Rendered as aria-hidden since the surrounding text provides context.
 */
defineProps<{
  value: string   // e.g. "01", "02", "03"
  dark?: boolean
}>()
</script>

<template>
  <span
    aria-hidden="true"
    :class="[
      'font-oldstyle text-[2.75rem] leading-none font-light select-none',
      dark ? 'text-[var(--color-sun-500)]' : 'text-[var(--color-sun-500)]',
    ]"
  >
    {{ value }}
  </span>
</template>
