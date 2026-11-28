<script setup lang="ts">
/**
 * HeroSection — #beranda
 *
 * Desktop (≥1024px): two halves, min-height = 100svh minus the header.
 *   Left  — cream-200 bg, text vertically centred (eyebrow, H1, subtitle, 2 CTAs)
 *   Right — full-height photo or sunburst ornament panel
 *
 * Photo mode (hero/ has photos):
 *   1 photo  → static
 *   2–5 photos → slow crossfade every 6s, paused on hover, off under reduced-motion
 *   First photo gets loading="eager".
 *
 * No-photo mode: right half shows a cream-100 sunburst ornament panel.
 * Mobile: stacked, text first, then 4:3 media frame.
 */
import { computed, ref, onMounted, onUnmounted } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import { useLanding } from '@/composables/useLanding'
import { useSectionImages } from '@/composables/useSectionImages'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import type { SectionImage } from '@/composables/sectionImageUtils'
import { useTypingText } from '@/composables/useTypingText'

const { settings, sections } = useLanding()
const { images, isEmpty }    = useSectionImages('hero')
const hero                   = sections.hero

// ── Typing effect on H1 — plays once on mount only ────────────────────────
const { displayed: typedTitle } = useTypingText(hero.title, {
  speed: 22,
  startDelay: 300,
})

// ── WhatsApp CTA ─────────────────────────────────────────────────────────────
const waUrl = computed(() =>
  buildWhatsAppUrl(settings.wa_number, settings.wa_message),
)

// ── Scroll helper (named so it stays in script scope) ────────────────────────
function scrollToSchool() {
  document.getElementById('our-school')?.scrollIntoView({ behavior: 'smooth' })
}

// ── Crossfade carousel ───────────────────────────────────────────────────────
const currentIndex  = ref(0)
const isHovered     = ref(false)
const reducedMotion = ref(false)
let timer: ReturnType<typeof setInterval> | null = null

const heroImages = computed<SectionImage[]>(() => images)

// A single image with aspect ratio > 2:1 is treated as a wide illustration strip
// and rendered full-width below the text instead of in the right half panel.
const isSingleWide = computed(() =>
  heroImages.value.length === 1 && heroImages.value[0].name.includes('illustration'),
)

const showCrossfade = computed(() =>
  !isEmpty && heroImages.value.length >= 2 && !reducedMotion.value,
)

function startTimer() {
  if (!showCrossfade.value) return
  timer = setInterval(() => {
    if (!isHovered.value) {
      currentIndex.value = (currentIndex.value + 1) % heroImages.value.length
    }
  }, 6000)
}
function stopTimer() {
  if (timer) { clearInterval(timer); timer = null }
}

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  startTimer()
})
onUnmounted(stopTimer)
</script>

<template>
  <section id="beranda" aria-labelledby="hero-heading">
    <!-- ── Desktop: stacked layout when a wide illustration is present ─── -->
    <div
      v-if="isSingleWide"
      class="hidden lg:block bg-[var(--color-cream-200)]"
    >
      <!-- Text block — full width, centered -->
      <div class="mx-auto px-12 xl:px-20 pt-16 pb-10" :style="{ maxWidth: 'var(--container-site)' }">
        <Transition appear name="fade-up">
          <div class="max-w-[var(--container-narrow)]">
            <p class="text-eyebrow mb-6">{{ hero.eyebrow }}</p>
            <h1
              id="hero-heading"
              class="text-h1 font-[var(--font-serif)] font-semibold leading-[1.08] text-[var(--color-ink-900)] mb-6"
            >
              {{ typedTitle }}
            </h1>
            <p class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85] mb-10 max-w-[36rem]">
              {{ hero.subtitle }}
            </p>
            <div class="flex flex-wrap gap-4">
              <AppButton v-if="waUrl" :href="waUrl" variant="primary" external>
                {{ hero.primary_cta_label }}
              </AppButton>
              <AppButton v-else variant="primary" disabled>{{ hero.primary_cta_label }}</AppButton>
              <AppButton href="#our-school" variant="secondary" @click.prevent="scrollToSchool">
                {{ hero.secondary_cta_label }}
              </AppButton>
            </div>
          </div>
        </Transition>
      </div>

      <!-- Full-width illustration strip -->
      <div class="w-full overflow-hidden hero-right" style="background-color: var(--color-cream-200)">
        <img
          :src="heroImages[0].src"
          :alt="heroImages[0].alt"
          loading="eager"
          fetchpriority="high"
          decoding="async"
          class="w-full h-auto block"
          style="max-height: 320px; object-fit: contain; object-position: center bottom;"
        />
      </div>
    </div>

    <!-- ── Desktop: standard two-half layout ──────────────────────────── -->
    <div
      v-else
      class="hidden lg:flex min-h-[calc(100svh-var(--header-h,5rem))]"
    >

      <!-- Left text half -->
      <div
        class="
          flex flex-col justify-center
          w-1/2 px-12 xl:px-20
          bg-[var(--color-cream-200)]
        "
      >
        <div class="max-w-[var(--container-narrow)] mx-auto w-full">
          <Transition appear name="fade-up">
            <div>
              <p class="text-eyebrow mb-6">{{ hero.eyebrow }}</p>

              <h1
                id="hero-heading"
                class="text-h1 font-[var(--font-serif)] font-semibold leading-[1.08] text-[var(--color-ink-900)] mb-6"
              >
                {{ typedTitle }}
              </h1>

              <p class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85] mb-10 max-w-[36rem]">
                {{ hero.subtitle }}
              </p>

              <div class="flex flex-wrap gap-4">
                <!-- Primary: WhatsApp (external). Falls back to disabled when no number. -->
                <AppButton
                  v-if="waUrl"
                  :href="waUrl"
                  variant="primary"
                  external
                >
                  {{ hero.primary_cta_label }}
                </AppButton>
                <AppButton
                  v-else
                  variant="primary"
                  disabled
                >
                  {{ hero.primary_cta_label }}
                </AppButton>

                <!-- Secondary: scroll to #our-school -->
                <AppButton
                  href="#our-school"
                  variant="secondary"
                  @click.prevent="scrollToSchool"
                >
                  {{ hero.secondary_cta_label }}
                </AppButton>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Right media half — slides in from the right on page load -->
      <div
        class="relative w-1/2 overflow-hidden hero-right"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
      >
        <!-- No-photo: static sunburst panel -->
        <div
          v-if="isEmpty"
          class="absolute inset-0 bg-[var(--color-cream-100)] flex items-center justify-center p-16"
        >
          <div class="w-1/2 h-1/2 max-w-xs">
            <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" class="w-full h-full">
              <!-- 24 spokes -->
              <g stroke="var(--color-wood-400)" stroke-width="1.5" stroke-linecap="round">
                <line v-for="n in 24" :key="n" x1="100" y1="10" x2="100" y2="30"
                  :transform="`rotate(${(n-1)*15} 100 100)`" />
              </g>
              <circle cx="100" cy="100" r="58" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
              <circle cx="100" cy="100" r="40" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
              <circle cx="100" cy="100" r="10" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
            </svg>
          </div>
        </div>

        <!-- Single photo — static + subtle Ken Burns -->
        <template v-else-if="heroImages.length === 1">
          <img
            :src="heroImages[0].src"
            :alt="heroImages[0].alt"
            loading="eager"
            fetchpriority="high"
            decoding="async"
            class="absolute inset-0 w-full h-full object-cover hero-photo-zoom"
          />
        </template>

        <!-- Multiple photos — crossfade -->
        <template v-else>
          <template v-for="(img, i) in heroImages" :key="img.src">
            <img
              :src="img.src"
              :alt="img.alt"
              :loading="i === 0 ? 'eager' : 'lazy'"
              :fetchpriority="i === 0 ? 'high' : 'auto'"
              decoding="async"
              class="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
              :class="i === currentIndex ? 'opacity-100' : 'opacity-0'"
            />
          </template>
        </template>
      </div>
    </div>
    <!-- end v-else standard layout -->

    <!-- ── Mobile: stacked ─────────────────────────────────────────────── -->
    <div class="lg:hidden bg-[var(--color-cream-200)]">
      <!-- Text block -->
      <div class="px-4 pt-12 pb-8 sm:px-6">
        <p class="text-eyebrow mb-4">{{ hero.eyebrow }}</p>
        <h1
          id="hero-heading-mobile"
          class="text-h1 font-[var(--font-serif)] font-semibold leading-[1.08] text-[var(--color-ink-900)] mb-5"
        >
          {{ hero.title }}
        </h1>
        <p class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85] mb-8">
          {{ hero.subtitle }}
        </p>
        <div class="flex flex-wrap gap-3">
          <AppButton
            v-if="waUrl"
            :href="waUrl"
            variant="primary"
            external
          >
            {{ hero.primary_cta_label }}
          </AppButton>
          <AppButton v-else variant="primary" disabled>
            {{ hero.primary_cta_label }}
          </AppButton>
          <AppButton
            href="#our-school"
            variant="secondary"
            @click.prevent="scrollToSchool"
          >
            {{ hero.secondary_cta_label }}
          </AppButton>
        </div>
      </div>

      <!-- Media frame: auto height for wide illustration, 4:3 for other images -->
      <div
        :class="isSingleWide ? 'w-full overflow-hidden' : 'aspect-[4/3] relative overflow-hidden'"
        style="background-color: var(--color-cream-200)"
      >
        <div
          v-if="isEmpty"
          class="absolute inset-0 bg-[var(--color-cream-100)] flex items-center justify-center p-10"
        >
          <div class="w-1/2 h-1/2">
            <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" class="w-full h-full">
              <g stroke="var(--color-wood-400)" stroke-width="1.5" stroke-linecap="round">
                <line v-for="n in 24" :key="n" x1="100" y1="10" x2="100" y2="30"
                  :transform="`rotate(${(n-1)*15} 100 100)`" />
              </g>
              <circle cx="100" cy="100" r="58" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
              <circle cx="100" cy="100" r="40" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
              <circle cx="100" cy="100" r="10" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
            </svg>
          </div>
        </div>
        <template v-else-if="heroImages.length === 1">
          <img
            :src="heroImages[0].src"
            :alt="heroImages[0].alt"
            loading="eager"
            fetchpriority="high"
            decoding="async"
            :class="isSingleWide ? 'w-full h-auto block' : 'absolute inset-0 w-full h-full object-cover'"
          />
        </template>
        <template v-else>
          <template v-for="(img, i) in heroImages" :key="img.src">
            <img
              :src="img.src"
              :alt="img.alt"
              :loading="i === 0 ? 'eager' : 'lazy'"
              :fetchpriority="i === 0 ? 'high' : 'auto'"
              decoding="async"
              class="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
              :class="i === currentIndex ? 'opacity-100' : 'opacity-0'"
            />
          </template>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Entry fade-up — only on desktop hero text */
.fade-up-enter-active {
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}
.fade-up-enter-from {
  opacity: 0;
  transform: translateY(1rem);
}

/* Right half: slide in from the right on page load */
.hero-right {
  animation: hero-panel-in 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both;
}
@keyframes hero-panel-in {
  from { opacity: 0; transform: translateX(2.5rem); }
  to   { opacity: 1; transform: translateX(0); }
}

/* Photo inside hero: gentle Ken Burns zoom */
.hero-photo-zoom {
  animation: ken-burns 12s ease-in-out infinite alternate;
}
@keyframes ken-burns {
  from { transform: scale(1); }
  to   { transform: scale(1.06); }
}

@media (prefers-reduced-motion: reduce) {
  .fade-up-enter-active { transition: none; }
  .fade-up-enter-from   { opacity: 1; transform: none; }
  .hero-right           { animation: none; }
  .hero-photo-zoom      { animation: none; }
}
</style>
