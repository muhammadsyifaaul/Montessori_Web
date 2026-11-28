<script setup lang="ts">
/**
 * AdmissionSection — #admission
 *
 * Full-width forest-green block (#53644f). Centered header, then three
 * columns (stacked on mobile), each with:
 *   - hairline top (cream-50/30)
 *   - large old-style serif numeral (sun-500)
 *   - serif title
 *   - body paragraphs
 *   - CTA (WhatsApp inline link / registration inline link / none)
 *
 * CTA per reference screenshot:
 *   Step 01 — "Hubungi Miss Ayu" plain-text, then WA link below (like email link in reference)
 *   Step 02 — "Isi formulir pendaftaran →" underlined text link
 *   Step 03 — no CTA
 */
import { computed } from 'vue'
import Reveal from '@/components/ui/Reveal.vue'
import TextColumn from '@/components/ui/TextColumn.vue'
import StepNumber from '@/components/ui/StepNumber.vue'
import { useLanding } from '@/composables/useLanding'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

const { settings, sections } = useLanding()
const ad = sections.admission

const waUrl = computed(() =>
  buildWhatsAppUrl(settings.wa_number, settings.wa_message),
)
</script>

<template>
  <section
    id="admission"
    class="section-py"
    style="background-color: #53644F;"
    aria-labelledby="admission-heading"
  >
    <div
      class="mx-auto w-full px-4 sm:px-6 lg:px-8"
      :style="{ maxWidth: 'var(--container-site)' }"
    >
      <!-- Header -->
      <div class="text-center mb-14">
        <Reveal>
          <p class="text-eyebrow mb-3" style="color: var(--color-sun-500)">
            {{ ad.eyebrow }}
          </p>
          <h2
            id="admission-heading"
            class="font-[var(--font-serif)] font-semibold text-h2 leading-[1.1] text-white mb-5"
          >
            {{ ad.title }}
          </h2>
          <TextColumn :center="true">
            <p class="text-[var(--text-body)] text-white leading-[1.85]">
              {{ ad.intro }}
            </p>
          </TextColumn>
        </Reveal>
      </div>

      <!-- Steps row -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-0">
        <Reveal
          v-for="(step, i) in ad.steps"
          :key="step.number"
          :delay="i * 80"
          class="pt-6 border-t border-[var(--color-cream-50)]/30 pr-0 md:pr-10"
        >
          <StepNumber :value="step.number" :dark="true" class="animate-count-pop" :style="{ animationDelay: `${i * 80}ms` }" />

          <h3
            class="font-[var(--font-serif)] font-semibold text-[1.1rem] text-white mt-3 mb-4 leading-snug"
          >
            {{ step.title }}
          </h3>

          <div class="space-y-3 mb-5">
            <p
              v-for="(para, pi) in step.body"
              :key="pi"
              class="text-[var(--text-body)] text-white leading-[1.85]"
            >
              {{ para }}
            </p>
          </div>

          <!-- CTA — link style per reference -->
          <div v-if="step.cta" class="mt-2">

            <!-- WhatsApp — inline text link -->
            <template v-if="step.cta.kind === 'whatsapp'">
              <a
                v-if="waUrl"
                :href="waUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-white text-[var(--text-body)] underline underline-offset-2 hover:opacity-80 transition-opacity"
              >
                {{ step.cta.label }}
                <svg viewBox="0 0 16 16" class="size-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 13 13 3M6 3h7v7"/>
                </svg>
              </a>
              <span v-else class="text-white/70 text-[var(--text-body)] italic">
                Segera tersedia
              </span>
            </template>

            <!-- Registration form — inline text link -->
            <template v-else-if="step.cta.kind === 'form'">
              <a
                v-if="settings.registration_form_url"
                :href="settings.registration_form_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-white text-[var(--text-body)] underline underline-offset-2 hover:opacity-80 transition-opacity"
              >
                {{ step.cta.label }} ↗
              </a>
              <span v-else class="text-white/70 text-[var(--text-body)] italic">
                Segera tersedia
              </span>
            </template>

          </div>
        </Reveal>
      </div>
    </div>
  </section>
</template>
