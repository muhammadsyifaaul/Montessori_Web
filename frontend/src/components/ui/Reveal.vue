<script setup lang="ts">
/**
 * Reveal — fade-up on scroll via IntersectionObserver.
 * Disabled when prefers-reduced-motion is set.
 * delay: stagger offset in ms (e.g. 60, 120, 180).
 */
import { ref, onMounted, onUnmounted } from 'vue'

defineOptions({ name: 'RevealTransition' })

const props = defineProps<{
  delay?: number
}>()

const el = ref<HTMLDivElement | null>(null)
const visible = ref(false)
const reduced = ref(false)
let observer: IntersectionObserver | null = null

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
          observer?.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 },
  )
  if (el.value) observer.observe(el.value)
})

onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div
    ref="el"
    :class="[
      'transition-[opacity,transform]',
      !reduced ? 'duration-500 ease-out' : '',
      visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
    ]"
    :style="props.delay && !reduced ? { transitionDelay: `${props.delay}ms` } : {}"
  >
    <slot />
  </div>
</template>
