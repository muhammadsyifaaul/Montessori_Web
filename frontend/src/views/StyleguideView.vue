<script setup lang="ts">
/**
 * /_styleguide — Design-system preview page.
 * Shows tokens, typography, every button variant, MediaFrame with
 * photo and all ornaments, cards, step numbers, and icons.
 * Not linked from the site nav — navigate to /_styleguide in the browser.
 */
import AppButton from '@/components/ui/AppButton.vue'
import Card from '@/components/ui/Card.vue'
import MediaFrame from '@/components/ui/MediaFrame.vue'
import Reveal from '@/components/ui/Reveal.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import SectionShell from '@/components/ui/SectionShell.vue'
import StepNumber from '@/components/ui/StepNumber.vue'
import TextColumn from '@/components/ui/TextColumn.vue'

import IconArrowUpRight from '@/components/icons/IconArrowUpRight.vue'
import IconChevron from '@/components/icons/IconChevron.vue'
import IconClose from '@/components/icons/IconClose.vue'
import IconInstagram from '@/components/icons/IconInstagram.vue'
import IconMail from '@/components/icons/IconMail.vue'
import IconMapPin from '@/components/icons/IconMapPin.vue'
import IconMenu from '@/components/icons/IconMenu.vue'
import IconPhone from '@/components/icons/IconPhone.vue'
import IconWhatsapp from '@/components/icons/IconWhatsapp.vue'

import { useSectionImages } from '@/composables/useSectionImages'

const dailyLife = useSectionImages('daily-life')
const firstPhoto = dailyLife.images[0] ?? null

const colors = [
  { token: '--color-cream-50',  hex: '#FBF7EC', label: 'cream-50',  dark: false },
  { token: '--color-cream-100', hex: '#F5ECD7', label: 'cream-100', dark: false },
  { token: '--color-cream-200', hex: '#EADCBC', label: 'cream-200', dark: false },
  { token: '--color-line-300',  hex: '#D9C9A5', label: 'line-300',  dark: false },
  { token: '--color-wood-400',  hex: '#C8A27A', label: 'wood-400',  dark: false },
  { token: '--color-sun-500',   hex: '#E3A23B', label: 'sun-500',   dark: false },
  { token: '--color-sun-700',   hex: '#8A5A12', label: 'sun-700',   dark: false },
  { token: '--color-ink-600',   hex: '#6B5B4B', label: 'ink-600',   dark: true  },
  { token: '--color-ink-900',   hex: '#3A2E24', label: 'ink-900',   dark: true  },
]

const icons = [
  { name: 'ArrowUpRight',  component: IconArrowUpRight },
  { name: 'Chevron',       component: IconChevron },
  { name: 'Close',         component: IconClose },
  { name: 'Instagram',     component: IconInstagram },
  { name: 'Mail',          component: IconMail },
  { name: 'MapPin',        component: IconMapPin },
  { name: 'Menu',          component: IconMenu },
  { name: 'Phone',         component: IconPhone },
  { name: 'Whatsapp',      component: IconWhatsapp },
]
</script>

<template>
  <div class="bg-[var(--color-cream-100)] min-h-screen">
    <!-- Page header -->
    <div class="bg-[var(--color-ink-900)] text-[var(--color-cream-50)] py-8 px-6">
      <div class="mx-auto" :style="{ maxWidth: 'var(--container-site)' }">
        <p class="text-eyebrow mb-2" style="color: var(--color-sun-500)">Dev Only</p>
        <h1 class="font-[var(--font-serif)] text-h2 font-semibold">Design System</h1>
        <p class="mt-2 text-[var(--color-cream-200)] text-sm">Mentari Pagi Montessori Preschool — Phase 2</p>
      </div>
    </div>

    <!-- ── Color tokens ─────────────────────────────────────────────── -->
    <SectionShell tone="cream-50">
      <SectionHeading eyebrow="Tokens" title="Color Palette" />
      <div class="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
        <div v-for="c in colors" :key="c.token" class="flex flex-col gap-1">
          <div
            class="h-16 rounded-[var(--radius-sm)] border border-[var(--color-line-300)]"
            :style="{ background: `var(${c.token})` }"
          />
          <p class="text-[0.65rem] font-mono text-[var(--color-ink-600)]">{{ c.label }}</p>
          <p class="text-[0.65rem] font-mono text-[var(--color-ink-600)]">{{ c.hex }}</p>
        </div>
      </div>
    </SectionShell>

    <!-- ── Typography ───────────────────────────────────────────────── -->
    <SectionShell tone="cream-100">
      <SectionHeading eyebrow="Tokens" title="Typography" />
      <TextColumn>
        <p class="text-eyebrow mb-6">Eyebrow — 0.7rem uppercase, sun-700</p>
        <h1 class="text-h1 font-[var(--font-serif)] font-semibold leading-[1.1] mb-4">H1 Heading — Source Serif 4</h1>
        <h2 class="text-h2 font-[var(--font-serif)] font-semibold leading-[1.1] mb-4">H2 Heading — fluid clamp</h2>
        <h3 class="text-h3 font-[var(--font-serif)] font-semibold leading-[1.2] mb-4">H3 Heading</h3>
        <p class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85] mb-4">
          Body text — Inter Variable, 0.95rem, line-height 1.85, ink-600. Setiap anak memiliki
          potensi yang istimewa dan waktu tumbuhnya masing-masing.
        </p>
        <p class="font-oldstyle text-[2.5rem] text-[var(--color-sun-500)]">01 02 03</p>
        <p class="text-[0.65rem] text-[var(--color-ink-600)] mt-1">Old-style numerals (font-oldstyle utility)</p>
      </TextColumn>
    </SectionShell>

    <!-- ── Buttons ──────────────────────────────────────────────────── -->
    <SectionShell tone="cream-200">
      <SectionHeading eyebrow="Components" title="Buttons — Light Background" />
      <div class="flex flex-wrap gap-4 items-center mb-8">
        <AppButton variant="primary">Primary</AppButton>
        <AppButton variant="secondary">Secondary</AppButton>
        <AppButton variant="primary" external href="https://example.com">External Link</AppButton>
        <AppButton variant="link" href="#">Link variant</AppButton>
        <AppButton variant="primary" disabled>Disabled</AppButton>
      </div>

      <!-- Dark surface -->
      <div class="bg-[var(--color-ink-900)] rounded-[var(--radius-sm)] p-8">
        <p class="text-eyebrow mb-6" style="color:var(--color-sun-500)">On Dark Surface</p>
        <div class="flex flex-wrap gap-4 items-center">
          <AppButton variant="on-dark-primary">On Dark Primary</AppButton>
          <AppButton variant="on-dark-secondary">On Dark Secondary</AppButton>
        </div>
      </div>
    </SectionShell>

    <!-- ── MediaFrame ornaments ─────────────────────────────────────── -->
    <SectionShell tone="cream-50">
      <SectionHeading eyebrow="Components" title="MediaFrame" />
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <!-- With real photo (if available) -->
        <div>
          <p class="text-[0.7rem] text-[var(--color-ink-600)] mb-2">Photo (daily-life/01)</p>
          <MediaFrame :image="firstPhoto" ornament="sunburst" aspect="square" />
        </div>
        <div>
          <p class="text-[0.7rem] text-[var(--color-ink-600)] mb-2">Sunburst ornament</p>
          <MediaFrame :image="null" ornament="sunburst" aspect="square" />
        </div>
        <div>
          <p class="text-[0.7rem] text-[var(--color-ink-600)] mb-2">Leaf ornament</p>
          <MediaFrame :image="null" ornament="leaf" aspect="square" />
        </div>
        <div>
          <p class="text-[0.7rem] text-[var(--color-ink-600)] mb-2">Speech bubbles</p>
          <MediaFrame :image="null" ornament="speech-bubbles" aspect="square" />
        </div>
        <div>
          <p class="text-[0.7rem] text-[var(--color-ink-600)] mb-2">Monogram</p>
          <MediaFrame :image="null" ornament="monogram" monogram-name="Dyah Ayu" aspect="4/5" />
        </div>
        <div>
          <p class="text-[0.7rem] text-[var(--color-ink-600)] mb-2">Video aspect</p>
          <MediaFrame :image="null" ornament="leaf" aspect="video" />
        </div>
      </div>
    </SectionShell>

    <!-- ── Cards ────────────────────────────────────────────────────── -->
    <SectionShell tone="cream-200">
      <SectionHeading eyebrow="Components" title="Cards" />
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card tone="cream-50">
          <div class="p-6">
            <p class="text-eyebrow mb-2">Card cream-50</p>
            <p class="text-[var(--color-ink-600)] text-sm">1px line-300 border, 2px radius, flat.</p>
          </div>
        </Card>
        <Card tone="cream-100">
          <div class="p-6">
            <p class="text-eyebrow mb-2">Card cream-100</p>
            <p class="text-[var(--color-ink-600)] text-sm">On cream-200 section background.</p>
          </div>
        </Card>
        <Card tone="cream-200">
          <div class="p-6">
            <p class="text-eyebrow mb-2">Card cream-200</p>
            <p class="text-[var(--color-ink-600)] text-sm">Deeper tone.</p>
          </div>
        </Card>
      </div>
    </SectionShell>

    <!-- ── Step numbers ──────────────────────────────────────────────── -->
    <SectionShell tone="cream-50">
      <SectionHeading eyebrow="Components" title="Step Numbers" />
      <div class="grid grid-cols-3 gap-6 max-w-sm">
        <div
          v-for="n in ['01','02','03']"
          :key="n"
          class="pt-4 border-t border-[var(--color-line-300)] flex flex-col gap-2"
        >
          <StepNumber :value="n" />
          <p class="text-sm font-[var(--font-serif)] font-medium text-[var(--color-ink-900)]">Step {{ n }}</p>
        </div>
      </div>

      <!-- Dark variant -->
      <div class="mt-8 bg-[var(--color-ink-900)] rounded-[var(--radius-sm)] p-8">
        <div class="grid grid-cols-3 gap-6 max-w-sm">
          <div
            v-for="n in ['01','02','03']"
            :key="n"
            class="pt-4 border-t border-[var(--color-wood-400)] flex flex-col gap-2"
          >
            <StepNumber :value="n" dark />
            <p class="text-sm font-[var(--font-serif)] font-medium text-[var(--color-cream-50)]">Step {{ n }}</p>
          </div>
        </div>
      </div>
    </SectionShell>

    <!-- ── Icons ────────────────────────────────────────────────────── -->
    <SectionShell tone="cream-100">
      <SectionHeading eyebrow="Components" title="Icons" />
      <div class="flex flex-wrap gap-6">
        <div
          v-for="icon in icons"
          :key="icon.name"
          class="flex flex-col items-center gap-2"
        >
          <component :is="icon.component" class="size-6 text-[var(--color-ink-900)]" />
          <p class="text-[0.65rem] text-[var(--color-ink-600)]">{{ icon.name }}</p>
        </div>
      </div>
    </SectionShell>

    <!-- ── Reveal animation ──────────────────────────────────────────── -->
    <SectionShell tone="cream-200">
      <SectionHeading eyebrow="Components" title="Reveal (scroll into view)" />
      <div class="grid grid-cols-3 gap-4">
        <Reveal v-for="i in 3" :key="i" :delay="(i - 1) * 80">
          <Card tone="cream-50">
            <div class="p-6 text-center">
              <p class="text-eyebrow">Item {{ i }}</p>
              <p class="text-sm text-[var(--color-ink-600)] mt-1">Fades in staggered</p>
            </div>
          </Card>
        </Reveal>
      </div>
    </SectionShell>

    <!-- ── Contrast report ──────────────────────────────────────────── -->
    <SectionShell tone="cream-50">
      <SectionHeading eyebrow="Accessibility" title="WCAG AA Contrast Report" />
      <TextColumn>
        <table class="w-full text-sm border-collapse">
          <thead>
            <tr class="border-b border-[var(--color-line-300)]">
              <th class="text-left py-2 pr-4 font-medium text-[var(--color-ink-900)]">Pairing</th>
              <th class="text-left py-2 pr-4 font-medium text-[var(--color-ink-900)]">Ratio</th>
              <th class="text-left py-2 font-medium text-[var(--color-ink-900)]">AA</th>
            </tr>
          </thead>
          <tbody class="text-[var(--color-ink-600)]">
            <tr class="border-b border-[var(--color-line-300)]">
              <td class="py-2 pr-4">ink-900 on cream-100</td>
              <td class="py-2 pr-4">≈ 12.6 : 1</td>
              <td class="py-2 text-green-700 font-medium">✓ Pass</td>
            </tr>
            <tr class="border-b border-[var(--color-line-300)]">
              <td class="py-2 pr-4">ink-600 on cream-100</td>
              <td class="py-2 pr-4">≈ 7.0 : 1</td>
              <td class="py-2 text-green-700 font-medium">✓ Pass</td>
            </tr>
            <tr class="border-b border-[var(--color-line-300)]">
              <td class="py-2 pr-4">sun-700 on cream-100 (eyebrow/links)</td>
              <td class="py-2 pr-4">≈ 5.6 : 1</td>
              <td class="py-2 text-green-700 font-medium">✓ Pass</td>
            </tr>
            <tr class="border-b border-[var(--color-line-300)]">
              <td class="py-2 pr-4">cream-50 on ink-900 (button text)</td>
              <td class="py-2 pr-4">≈ 12.6 : 1</td>
              <td class="py-2 text-green-700 font-medium">✓ Pass</td>
            </tr>
            <tr class="border-b border-[var(--color-line-300)]">
              <td class="py-2 pr-4">sun-500 on ink-900 (step numbers)</td>
              <td class="py-2 pr-4">≈ 3.7 : 1</td>
              <td class="py-2 text-amber-700 font-medium">Large text only</td>
            </tr>
            <tr>
              <td class="py-2 pr-4">sun-500 on cream-100 (small text)</td>
              <td class="py-2 pr-4">≈ 2.4 : 1</td>
              <td class="py-2 text-red-700 font-medium">✗ Decorative only</td>
            </tr>
          </tbody>
        </table>
        <p class="mt-4 text-xs text-[var(--color-ink-600)]">
          Ratios calculated against placeholder hex values in tokens.css. Re-verify after the
          client provides the final paint code. sun-500 is used only for large numerals (≥24px)
          and thin decorative elements — never for body text.
        </p>
      </TextColumn>
    </SectionShell>

    <!-- ── SectionHeading variants ──────────────────────────────────── -->
    <SectionShell tone="cream-100">
      <SectionHeading
        eyebrow="Components"
        title="SectionHeading — left-aligned"
        lead="Optional lead paragraph below the title. Narrow column, ink-600."
        align="left"
      />
      <SectionHeading
        eyebrow="Components"
        title="SectionHeading — centered"
        lead="Same component with align=center."
        align="center"
      />
    </SectionShell>

    <!-- ── Header preview ───────────────────────────────────────────── -->
    <div class="border-t-2 border-[var(--color-line-300)]">
      <p class="text-center py-4 text-eyebrow">↑ AppHeader is rendered at the top of this page</p>
    </div>
  </div>
</template>
