/**
 * useTypingText — types out a string character by character on mount.
 *
 * Returns:
 *   displayed  — the substring shown so far (reactive)
 *   isDone     — true when the full text has been typed
 *
 * Respects prefers-reduced-motion: when set, displayed is immediately
 * the full text and isDone is immediately true.
 *
 * Usage:
 *   const { displayed, isDone } = useTypingText(text, { speed: 40, startDelay: 400 })
 *   // in template: {{ displayed }}  :class="{ 'typing-cursor': !isDone }"
 */
import { ref, onMounted, onUnmounted } from 'vue'

interface Options {
  /** ms between characters (default 40) */
  speed?: number
  /** ms to wait before starting (default 500) */
  startDelay?: number
}

export function useTypingText(text: string, options: Options = {}) {
  const { speed = 40, startDelay = 500 } = options

  const displayed = ref('')
  const isDone    = ref(false)

  let startTimer: ReturnType<typeof setTimeout> | null = null
  let charTimer:  ReturnType<typeof setInterval> | null = null

  function clear() {
    if (startTimer) clearTimeout(startTimer)
    if (charTimer)  clearInterval(charTimer)
  }

  onMounted(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      displayed.value = text
      isDone.value    = true
      return
    }

    let i = 0
    startTimer = setTimeout(() => {
      charTimer = setInterval(() => {
        i++
        displayed.value = text.slice(0, i)
        if (i >= text.length) {
          isDone.value = true
          clear()
        }
      }, speed)
    }, startDelay)
  })

  onUnmounted(clear)

  return { displayed, isDone }
}
