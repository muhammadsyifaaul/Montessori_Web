<script setup lang="ts">
/**
 * AppHeader
 *
 * Desktop (≥1024px): two rows, sticky, cream-50, 1px bottom border only at page edge.
 *   Row 1 — logo + school name, centered, serif. No internal divider below it.
 *   Row 2 — nav links spread across full width, right cluster (Instagram + CTA).
 *
 * Mobile (<1024px): one row, logo left, hamburger right.
 */
import { ref, onMounted, onUnmounted, computed } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconMenu from '@/components/icons/IconMenu.vue'
import IconClose from '@/components/icons/IconClose.vue'
import IconInstagram from '@/components/icons/IconInstagram.vue'
import { useLanding } from '@/composables/useLanding'
import { brandAssets } from '@/assets/imageRegistry'

const { settings: site } = useLanding()

const NAV_LINKS = [
  { label: 'Our School', href: '#our-school' },
  { label: 'Founder',    href: '#founder' },
  { label: 'Visi Misi',  href: '#visi-misi' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Daily Life', href: '#daily-life' },
  { label: 'Community',  href: '#community' },
  { label: 'Admission',  href: '#admission' },
]

const SECTION_IDS = [
  'beranda', 'our-school', 'founder', 'visi-misi', 'curriculum',
  'daily-life', 'community', 'momen', 'admission', 'kontak',
]

// ── Logo ─────────────────────────────────────────────────────────────────────
const logoSrc = computed(() => {
  // Prefer SVG over PNG for crispness at all sizes
  const svgEntry = Object.entries(brandAssets).find(([path]) => /logo\.svg$/.test(path))
  if (svgEntry) return svgEntry[1]
  const entry = Object.entries(brandAssets).find(([path]) =>
    /logo\.(png|jpg|webp)$/.test(path),
  )
  return entry ? entry[1] : null
})

// ── Drawer ───────────────────────────────────────────────────────────────────
const drawerOpen = ref(false)
const headerEl   = ref<HTMLElement | null>(null)

function openDrawer()  { drawerOpen.value = true;  document.body.style.overflow = 'hidden' }
function closeDrawer() { drawerOpen.value = false; document.body.style.overflow = '' }

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && drawerOpen.value) closeDrawer()
}

// ── Scroll-spy ───────────────────────────────────────────────────────────────
const activeSection = ref('')

function getHeaderHeight(): number {
  return headerEl.value?.offsetHeight ?? 80
}

function detectActive() {
  const threshold = getHeaderHeight() + 24
  let found = ''
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id)
    if (!el) continue
    if (el.getBoundingClientRect().top <= threshold) found = id
  }
  activeSection.value = found
}

function scrollTo(href: string) {
  closeDrawer()
  const id = href.startsWith('#') ? href.slice(1) : href
  const target = document.getElementById(id)
  if (!target) return
  const top = target.getBoundingClientRect().top + window.scrollY - getHeaderHeight()
  window.scrollTo({ top, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('scroll', detectActive, { passive: true })
  detectActive()
})
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('scroll', detectActive)
  document.body.style.overflow = ''
})
</script>

<template>
  <!-- Skip link -->
  <a
    href="#main-content"
    class="sr-only focus:not-sr-only fixed top-2 left-2 z-[200] px-4 py-2 text-sm font-medium bg-[var(--color-cream-50)] text-[var(--color-ink-900)] border border-[var(--color-ink-900)] rounded-[var(--radius-sm)]"
  >
    Lewati ke konten
  </a>

  <header
    ref="headerEl"
    class="sticky top-0 z-50 bg-[var(--color-cream-50)] border-b border-[var(--color-line-300)]"
  >
    <!-- ── Desktop layout ──────────────────────────────────────────── -->
    <div class="hidden lg:block">

      <!-- Row 1: logo + school name, centered — no bottom divider -->
      <div
        class="mx-auto flex items-center justify-center gap-3 px-8 pt-3 pb-2"
        :style="{ maxWidth: 'var(--container-site)' }"
      >
        <img
          v-if="logoSrc"
          :src="logoSrc"
          alt="Logo Mentari Pagi Montessori Studio"
          class="h-11 w-auto"
          loading="eager"
          fetchpriority="high"
        />
        <span class="font-[var(--font-serif)] font-semibold text-2xl tracking-wide text-[var(--color-ink-900)]">
          {{ site.school_name }}
        </span>
      </div>

      <!-- Row 2: all nav items + CTA in one wrapper, justify-between, full container width -->
      <nav
        aria-label="Navigasi utama"
        class="mx-auto px-8 pb-2.5"
        :style="{ maxWidth: 'var(--container-site)' }"
      >
        <!-- Single row: nav links + optional Instagram + CTA button, spread full width -->
        <ul class="flex items-center justify-between list-none m-0 p-0 w-full" role="list">
          <li v-for="link in NAV_LINKS" :key="link.href">
            <a
              :href="link.href"
              :aria-current="activeSection === link.href.slice(1) ? 'page' : undefined"
              class="text-[0.78rem] font-medium text-[var(--color-ink-900)] hover:text-[var(--color-sun-700)] transition-colors duration-150 whitespace-nowrap aria-[current=page]:text-[var(--color-sun-700)] aria-[current=page]:border-b aria-[current=page]:border-[var(--color-sun-700)]"
              @click.prevent="scrollTo(link.href)"
            >
              {{ link.label }}
            </a>
          </li>

          <!-- Instagram sits with the nav links, treated as a peer item -->
          <li v-if="site.instagram_url">
            <a
              :href="site.instagram_url"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-1.5 text-[0.78rem] font-medium text-[var(--color-ink-900)] hover:text-[var(--color-sun-700)] transition-colors whitespace-nowrap"
              :aria-label="`Ikuti kami di Instagram ${site.instagram_handle}`"
            >
              <IconInstagram class="size-3.5 shrink-0" aria-hidden="true" />
              <span>Instagram</span>
            </a>
          </li>

          <!-- CTA button as the last list item -->
          <li>
            <AppButton href="#admission" size="sm" @click.prevent="scrollTo('#admission')">
              Jadwalkan Kunjungan
            </AppButton>
          </li>
        </ul>
      </nav>
    </div>

    <!-- ── Mobile one-row layout ───────────────────────────────────── -->
    <div class="lg:hidden flex items-center justify-between px-4 py-3">
      <a
        href="/"
        class="flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-[var(--color-sun-700)]"
        aria-label="Mentari Pagi Montessori Studio — kembali ke beranda"
      >
        <img
          v-if="logoSrc"
          :src="logoSrc"
          alt=""
          aria-hidden="true"
          class="h-8 w-auto"
          loading="eager"
        />
        <span class="font-[var(--font-serif)] font-semibold text-base text-[var(--color-ink-900)]">
          {{ site.school_name }}
        </span>
      </a>

      <button
        type="button"
        class="size-10 flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-900)] hover:bg-[var(--color-cream-200)] transition-colors"
        :aria-expanded="drawerOpen"
        aria-controls="mobile-drawer"
        aria-label="Buka menu navigasi"
        @click="openDrawer"
      >
        <IconMenu class="size-6" aria-hidden="true" />
      </button>
    </div>

    <!-- ── Mobile drawer ───────────────────────────────────────────── -->
    <Teleport to="body">
      <div
        v-if="drawerOpen"
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        class="fixed inset-0 z-[100] bg-[var(--color-cream-50)] flex flex-col"
        @click.self="closeDrawer"
      >
        <div class="flex items-center justify-between px-4 py-3 border-b border-[var(--color-line-300)]">
          <span class="font-[var(--font-serif)] font-semibold text-base text-[var(--color-ink-900)]">
            {{ site.school_name }}
          </span>
          <button
            type="button"
            class="size-10 flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-900)] hover:bg-[var(--color-cream-200)] transition-colors"
            aria-label="Tutup menu navigasi"
            @click="closeDrawer"
          >
            <IconClose class="size-6" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Navigasi mobile" class="flex-1 overflow-y-auto px-6 py-8">
          <ul class="flex flex-col gap-1 list-none m-0 p-0" role="list">
            <li v-for="link in NAV_LINKS" :key="link.href">
              <a
                :href="link.href"
                class="block py-3 text-lg font-medium text-[var(--color-ink-900)] hover:text-[var(--color-sun-700)] border-b border-[var(--color-line-300)] transition-colors duration-150"
                @click.prevent="scrollTo(link.href)"
              >
                {{ link.label }}
              </a>
            </li>
            <li v-if="site.instagram_url" class="mt-2">
              <a
                :href="site.instagram_url"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-2 py-3 text-lg font-medium text-[var(--color-ink-900)] hover:text-[var(--color-sun-700)] border-b border-[var(--color-line-300)]"
              >
                <IconInstagram class="size-5 shrink-0" aria-hidden="true" />
                Instagram
              </a>
            </li>
          </ul>

          <div class="mt-8">
            <AppButton
              href="#admission"
              class="w-full justify-center"
              @click.prevent="scrollTo('#admission')"
            >
              Jadwalkan Kunjungan
            </AppButton>
          </div>
        </nav>
      </div>
    </Teleport>
  </header>
</template>
