<script setup lang="ts">
/**
 * Lightbox — accessible modal image viewer.
 *
 * Accessibility:
 *   - role="dialog" aria-modal="true" with aria-label
 *   - Focus trap: Tab/Shift-Tab cycle only inside the dialog
 *   - Esc closes; ArrowLeft/ArrowRight navigate
 *   - Focus returns to the trigger element on close
 *   - Body scroll locked while open
 *   - Alt text shown below image; position counter (2 / 5) exposed to SR
 *
 * Mobile: swipe left/right to navigate.
 */
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import type { SectionImage } from '@/composables/sectionImageUtils'

defineOptions({ name: 'LightboxModal' })

const props = defineProps<{
  images: SectionImage[]
  startIndex?: number
  triggerEl?: HTMLElement | null
}>()

const emit = defineEmits<{
  close: []
}>()

// ── State ────────────────────────────────────────────────────────────────────
const index   = ref(props.startIndex ?? 0)
const dialogEl = ref<HTMLDivElement | null>(null)

const current = computed(() => props.images[index.value])
const total   = computed(() => props.images.length)

function prev() { index.value = (index.value - 1 + total.value) % total.value }
function next() { index.value = (index.value + 1) % total.value }

// ── Keyboard handling ────────────────────────────────────────────────────────
const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])'

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape')     { close(); return }
  if (e.key === 'ArrowLeft')  { prev(); return }
  if (e.key === 'ArrowRight') { next(); return }

  // Focus trap
  if (e.key === 'Tab') {
    const nodes = Array.from(dialogEl.value?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])
    if (!nodes.length) { e.preventDefault(); return }
    const first = nodes[0]
    const last  = nodes[nodes.length - 1]
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus() }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus() }
    }
  }
}

// ── Close ────────────────────────────────────────────────────────────────────
function close() {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
  emit('close')
  nextTick(() => { props.triggerEl?.focus() })
}

// ── Swipe ─────────────────────────────────────────────────────────────────────
let touchStartX = 0
function onTouchStart(e: TouchEvent) { touchStartX = e.touches[0].clientX }
function onTouchEnd(e: TouchEvent) {
  const dx = e.changedTouches[0].clientX - touchStartX
  if (Math.abs(dx) > 40) { if (dx < 0) { next() } else { prev() } }
}

// ── Setup on mount ───────────────────────────────────────────────────────────

onMounted(() => {
  document.body.style.overflow = 'hidden'
  document.addEventListener('keydown', onKeydown)
  nextTick(() => {
    dialogEl.value?.focus()
  })
})

onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})

// Update index when startIndex prop changes
watch(() => props.startIndex, (v) => { if (v !== undefined) index.value = v })
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-[200] flex items-center justify-center bg-[var(--color-ink-900)]/90"
      role="dialog"
      aria-modal="true"
      :aria-label="`Foto ${index + 1} dari ${total}: ${current.alt}`"
      @click.self="close"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
    >
      <!-- Dialog panel -->
      <div
        ref="dialogEl"
        tabindex="-1"
        class="relative flex flex-col items-center w-full max-w-4xl max-h-[90dvh] px-4 outline-none"
      >
        <!-- Close button -->
        <button
          type="button"
          class="absolute -top-10 right-4 text-[var(--color-cream-50)] hover:text-[var(--color-sun-500)] transition-colors p-2"
          aria-label="Tutup lightbox"
          @click="close"
        >
          <svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>

        <!-- Image -->
        <div class="relative w-full overflow-hidden" style="max-height: 75dvh">
          <img
            :src="current.src"
            :alt="current.alt"
            class="w-full h-full object-contain"
            style="max-height: 75dvh"
          />
        </div>

        <!-- Caption and counter -->
        <div class="mt-3 text-center w-full">
          <p
            v-if="current.alt"
            class="text-[var(--color-cream-200)] text-sm mb-1"
          >
            {{ current.alt }}
          </p>
          <p
            class="text-[var(--color-line-300)] text-xs"
            aria-live="polite"
          >
            {{ index + 1 }} / {{ total }}
          </p>
        </div>

        <!-- Prev / Next (only when >1 image) -->
        <template v-if="total > 1">
          <button
            type="button"
            class="absolute left-0 top-1/2 -translate-y-1/2 p-3 text-[var(--color-cream-50)] hover:text-[var(--color-sun-500)] transition-colors"
            :aria-label="`Foto sebelumnya (${((index - 1 + total) % total) + 1} dari ${total})`"
            @click="prev"
          >
            <svg viewBox="0 0 24 24" class="size-7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          <button
            type="button"
            class="absolute right-0 top-1/2 -translate-y-1/2 p-3 text-[var(--color-cream-50)] hover:text-[var(--color-sun-500)] transition-colors"
            :aria-label="`Foto berikutnya (${(index % total) + 2} dari ${total})`"
            @click="next"
          >
            <svg viewBox="0 0 24 24" class="size-7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        </template>
      </div>
    </div>
  </Teleport>
</template>
