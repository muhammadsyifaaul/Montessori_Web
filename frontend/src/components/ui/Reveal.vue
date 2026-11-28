<script setup lang="ts">
/**
 * Reveal — scroll-triggered entry animation via IntersectionObserver.
 *
 * Props:
 *   delay     — stagger offset in ms
 *   direction — 'up' (default) | 'down' | 'left' | 'right'
 *               'left'  = element slides in from the left
 *               'right' = element slides in from the right
 *   distance  — translate amount in px (default 24)
 *
 * All motion disabled under prefers-reduced-motion.
 */
import { ref, computed, onMounted, onUnmounted } from 'vue'

defineOptions({ name: 'RevealTransition' })

const props = defineProps<{
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  distance?: number
}>()

const dir      = computed(() => props.direction ?? 'up')
const dist     = computed(() => props.distance  ?? 24)

const el      = ref<HTMLDivElement | null>(null)
const visible = ref(false)
const reduced = ref(false)
let observer: IntersectionObserver | null = null

// Build the initial transform string from direction + distance
const hiddenTransform = computed(() => {
  if (reduced.value) return 'none'
  switch (dir.value) {
    case 'left':  return `translateX(-${dist.value}px)`
    case 'right': return `translateX(${dist.value}px)`
    case 'down':  return `translateY(${dist.value}px)`
    case 'up':
    default:      return `translateY(${dist.value}px)`
  }
})

onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced.value) {
    visible.value = true
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visible.value = true
        } else {
          // Reset so the animation replays next time it enters the viewport
          visible.value = false
        }
      })
    },
    { threshold: 0.08 },
  )
  if (el.value) observer.observe(el.value)
})

onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div
    ref="el"
    class="transition-[opacity,transform] ease-out"
    :style="{
      transitionDuration: reduced ? '0ms' : '600ms',
      transitionDelay: (props.delay && !reduced) ? `${props.delay}ms` : '0ms',
      opacity: visible ? 1 : (reduced ? 1 : 0),
      transform: visible ? 'none' : hiddenTransform,
    }"
  >
    <slot />
  </div>
</template>
