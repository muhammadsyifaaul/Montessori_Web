<script setup lang="ts">
/**
 * MediaFrame — rectangular frame.
 *
 * When an image object is passed it renders a lazy-loaded <img> with
 * explicit width/height to prevent CLS.
 *
 * When no image is passed it renders a designed ornament panel
 * (cream-200 background, thin-line SVG ornament).
 *
 * ornament values:
 *   sunburst       — Hero right half, Founder fallback
 *   leaf           — Curriculum, Community / Memetik
 *   speech-bubbles — Community / Open Talk
 *   monogram       — Founder (passes founder name via monogramName)
 *
 * aspect: Tailwind aspect-ratio utility suffix, e.g. 'square', 'video', '4/5'
 */
import OrnamentSunburst from '@/components/ornaments/OrnamentSunburst.vue'
import OrnamentLeaf from '@/components/ornaments/OrnamentLeaf.vue'
import OrnamentSpeechBubbles from '@/components/ornaments/OrnamentSpeechBubbles.vue'
import OrnamentMonogram from '@/components/ornaments/OrnamentMonogram.vue'

type OrnamentKind = 'sunburst' | 'leaf' | 'speech-bubbles' | 'monogram' | 'none'

export interface ImageData {
  src: string
  srcset?: string
  alt: string
  width?: number
  height?: number
}

withDefaults(
  defineProps<{
    image?: ImageData | null
    ornament?: OrnamentKind
    aspect?: string         // e.g. 'square', 'video', '4/5'
    monogramName?: string   // used when ornament === 'monogram'
    panelTone?: 'cream-100' | 'cream-200'
  }>(),
  {
    image: null,
    ornament: 'none',
    aspect: 'square',
    panelTone: 'cream-200',
  },
)

const panelToneClasses = {
  'cream-100': 'bg-[var(--color-cream-100)]',
  'cream-200': 'bg-[var(--color-cream-200)]',
}
</script>

<template>
  <div
    :class="[
      'relative overflow-hidden w-full',
      aspect === 'square' ? 'aspect-square'
      : aspect === 'video' ? 'aspect-video'
      : aspect === '4/5'   ? 'aspect-[4/5]'
      : aspect === '3/2'   ? 'aspect-[3/2]'
      : aspect === '1/1'   ? 'aspect-square'
      : 'aspect-square',
    ]"
  >
    <!-- Photo -->
    <img
      v-if="image"
      :src="image.src"
      :srcset="image.srcset"
      :alt="image.alt"
      :width="image.width"
      :height="image.height"
      loading="lazy"
      decoding="async"
      class="absolute inset-0 w-full h-full object-cover"
    />

    <!-- Ornament panel (intentional photo-less look — decorative) -->
    <div
      v-else
      aria-hidden="true"
      :class="[
        'absolute inset-0 flex items-center justify-center p-10',
        panelToneClasses[panelTone ?? 'cream-200'],
      ]"
    >
      <div class="w-1/2 h-1/2">
        <OrnamentSunburst     v-if="ornament === 'sunburst'" />
        <OrnamentLeaf         v-else-if="ornament === 'leaf'" />
        <OrnamentSpeechBubbles v-else-if="ornament === 'speech-bubbles'" />
        <OrnamentMonogram
          v-else-if="ornament === 'monogram' && monogramName"
          :name="monogramName"
        />
        <!-- ornament === 'none': empty panel (intentional, not a placeholder) -->
      </div>
    </div>
  </div>
</template>
