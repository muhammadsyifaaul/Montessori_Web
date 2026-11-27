<script setup lang="ts">
withDefaults(defineProps<{ direction?: 'up' | 'down' | 'left' | 'right' }>(), {
  direction: 'down',
})
const rotations = { up: '-rotate-180', down: 'rotate-0', left: 'rotate-90', right: '-rotate-90' }
</script>
<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false"
       :class="rotations[direction]">
    <path d="m6 9 6 6 6-6"/>
  </svg>
</template>
