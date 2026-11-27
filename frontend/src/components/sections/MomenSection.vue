<script setup lang="ts">
/**
 * MomenSection — #momen (optional)
 *
 * Rendered only when gallery/ has ≥ 3 photos (shouldShowMomen).
 * Up to 4 photos in the row; extras accessible via Lightbox.
 * "Ikuti di Instagram" button shown only when instagram_url is set.
 *
 * Not in the navigation menu.
 */
import { ref, computed } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import Lightbox from '@/components/ui/Lightbox.vue'
import Reveal from '@/components/ui/Reveal.vue'
import SectionShell from '@/components/ui/SectionShell.vue'
import { useLanding } from '@/composables/useLanding'
import { useSectionImages } from '@/composables/useSectionImages'
import { shouldShowMomen } from '@/lib/momen'
import type { SectionImage } from '@/composables/sectionImageUtils'
import IconInstagram from '@/components/icons/IconInstagram.vue'

const { settings } = useLanding()
const { images, isEmpty } = useSectionImages('gallery')

// Respect the ≥3 threshold
const show = computed(() => !isEmpty && shouldShowMomen(images.length))

// Row shows up to 4; rest go to lightbox
const MAX_ROW = 4
const rowImages   = computed(() => images.slice(0, MAX_ROW))
const extraImages = computed(() => images.slice(MAX_ROW))

// ── Lightbox ──────────────────────────────────────────────────────────────────
const lbOpen    = ref(false)
const lbStart   = ref(0)
const lbTrigger = ref<HTMLButtonElement | null>(null)

function openLightbox(idx: number, btn: HTMLButtonElement) {
  lbStart.value   = idx
  lbTrigger.value = btn
  lbOpen.value    = true
}
function closeLightbox() { lbOpen.value = false }

const allImages = computed<SectionImage[]>(() => images)
</script>

<template>
  <template v-if="show">
    <SectionShell
      id="momen"
      tone="cream-100"
      aria-labelledby="momen-heading"
    >
      <!-- Header -->
      <div class="text-center mb-10">
        <Reveal>
          <h2
            id="momen-heading"
            class="font-[var(--font-serif)] font-semibold text-h2 leading-[1.1] text-[var(--color-ink-900)]"
          >
            Momen Sehari-hari
          </h2>
        </Reveal>
      </div>

      <!-- Photo row (up to 4, equal height) -->
      <Reveal :delay="60">
        <div
          :class="[
            'gap-1',
            rowImages.length === 1 ? 'flex' :
            rowImages.length === 2 ? 'grid grid-cols-2' :
            rowImages.length === 3 ? 'grid grid-cols-3' :
            'grid grid-cols-2 sm:grid-cols-4',
          ]"
        >
          <button
            v-for="(img, i) in rowImages"
            :key="img.name"
            type="button"
            class="relative overflow-hidden group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-sun-700)] focus-visible:ring-offset-2"
            style="aspect-ratio: 1 / 1"
            :aria-label="`Buka foto: ${img.alt}`"
            @click="openLightbox(i, $event.currentTarget as HTMLButtonElement)"
          >
            <img
              :src="img.src"
              :alt="img.alt"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-90"
            />
          </button>
        </div>
      </Reveal>

      <!-- "More" link to open lightbox at first extra image -->
      <Reveal v-if="extraImages.length" :delay="120">
        <div class="text-center mt-6">
          <button
            type="button"
            class="text-[0.78rem] uppercase tracking-[0.12em] font-medium text-[var(--color-sun-700)] hover:underline"
            :aria-label="`Lihat ${extraImages.length} foto lainnya`"
            @click="openLightbox(MAX_ROW, $event.currentTarget as HTMLButtonElement)"
          >
            +{{ extraImages.length }} foto lainnya
          </button>
        </div>
      </Reveal>

      <!-- Instagram button -->
      <Reveal v-if="settings.instagram_url" :delay="160">
        <div class="text-center mt-8">
          <AppButton
            :href="settings.instagram_url"
            variant="secondary"
            external
          >
            <IconInstagram class="size-4 shrink-0" aria-hidden="true" />
            Ikuti di Instagram
          </AppButton>
        </div>
      </Reveal>
    </SectionShell>

    <Lightbox
      v-if="lbOpen"
      :images="allImages"
      :start-index="lbStart"
      :trigger-el="lbTrigger"
      @close="closeLightbox"
    />
  </template>
</template>
