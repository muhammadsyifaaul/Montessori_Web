<script setup lang="ts">
/**
 * TextColumn — constrains prose to the readable narrow column.
 */
withDefaults(
  defineProps<{
    center?: boolean
  }>(),
  { center: false },
)
</script>

<template>
  <div
    :class="['w-full', center && 'mx-auto']"
    :style="{ maxWidth: 'var(--container-narrow)' }"
  >
    <slot />
  </div>
</template>
