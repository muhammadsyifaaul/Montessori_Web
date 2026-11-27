<script setup lang="ts">
/**
 * Monogram ornament — renders the initials of a name in serif,
 * centred on a cream panel with a thin sunburst ring.
 * Used in Founder panel when no portrait is supplied.
 */
const props = defineProps<{
  name: string   // e.g. "Dyah Ayu"
}>()

const initials = props.name
  .split(/\s+/)
  .slice(0, 2)
  .map((w) => w.charAt(0).toUpperCase())
  .join('')
</script>

<template>
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    class="w-full h-full"
  >
    <!-- Thin ring -->
    <circle cx="100" cy="100" r="70" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
    <circle cx="100" cy="100" r="62" stroke="var(--color-wood-400)" stroke-width="0.75" fill="none" stroke-dasharray="3 6"/>
    <!-- Spokes (12) -->
    <g stroke="var(--color-wood-400)" stroke-width="1" stroke-linecap="round" opacity="0.6">
      <line x1="100" y1="24" x2="100" y2="34" transform="rotate(0   100 100)"/>
      <line x1="100" y1="24" x2="100" y2="34" transform="rotate(30  100 100)"/>
      <line x1="100" y1="24" x2="100" y2="34" transform="rotate(60  100 100)"/>
      <line x1="100" y1="24" x2="100" y2="34" transform="rotate(90  100 100)"/>
      <line x1="100" y1="24" x2="100" y2="34" transform="rotate(120 100 100)"/>
      <line x1="100" y1="24" x2="100" y2="34" transform="rotate(150 100 100)"/>
      <line x1="100" y1="24" x2="100" y2="34" transform="rotate(180 100 100)"/>
      <line x1="100" y1="24" x2="100" y2="34" transform="rotate(210 100 100)"/>
      <line x1="100" y1="24" x2="100" y2="34" transform="rotate(240 100 100)"/>
      <line x1="100" y1="24" x2="100" y2="34" transform="rotate(270 100 100)"/>
      <line x1="100" y1="24" x2="100" y2="34" transform="rotate(300 100 100)"/>
      <line x1="100" y1="24" x2="100" y2="34" transform="rotate(330 100 100)"/>
    </g>
    <!-- Initials text -->
    <text
      x="100" y="115"
      text-anchor="middle"
      font-family="var(--font-serif)"
      font-size="52"
      font-weight="300"
      fill="var(--color-wood-400)"
      letter-spacing="4"
    >{{ initials }}</text>
  </svg>
</template>
