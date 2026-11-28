/**
 * useTypingText — types out a string character by character.
 *
 * Returns:
 *   displayed — the substring shown so far (reactive)
 *   isDone    — true when the full text has been typed
 *   restart   — call to replay the animation from the start
 *
 * Respects prefers-reduced-motion: when set, displayed is immediately
 * the full text, isDone is true, and restart() is a no-op.
 */
import { ref, onMounted, onUnmounted } from 'vue'

interface Options {
  /** ms between characters (default 22) */
  speed?: number
  /** ms to wait before starting (default 300) */
  startDelay?: number
}

export function useTypingText(text: string, options: Options = {}) {
  const { speed = 22, startDelay = 300 } = options

  const displayed = ref('')
  const isDone    = ref(false)
  let reduced     = false

  let startTimer: ReturnType<typeof setTimeout>  | null = null
  let charTimer:  ReturnType<typeof setInterval> | null = null

  function clear() {
    if (startTimer) { clearTimeout(startTimer);  startTimer = null }
    if (charTimer)  { clearInterval(charTimer);  charTimer  = null }
  }

  function play() {
    if (reduced) {
      displayed.value = text
      isDone.value    = true
      return
    }

    clear()
    displayed.value = ''
    isDone.value    = false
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
  }

  function restart() {
    play()
  }

  onMounted(() => {
    reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    play()
  })

  onUnmounted(clear)

  return { displayed, isDone, restart }
}
