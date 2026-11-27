<script setup lang="ts">
/**
 * KontakSection — #kontak
 *
 * Two columns on cream-200 with thin vertical divider (stacked on mobile).
 *   Left:  eyebrow, large serif title, short text, primary WA button, Lihat peta button.
 *   Right: school name, then contact rows (address, phone, email, Instagram).
 *          Rows with no data are not rendered.
 *
 * WA button disabled when wa_number empty.
 * "Lihat peta" button hidden when maps_url empty.
 * Map/tel/mail links built by contact helpers.
 */
import { computed } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import Reveal from '@/components/ui/Reveal.vue'
import SectionShell from '@/components/ui/SectionShell.vue'
import IconWhatsapp from '@/components/icons/IconWhatsapp.vue'
import { useLanding } from '@/composables/useLanding'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { mailHref, telHref } from '@/lib/contact'

const { settings, sections } = useLanding()
const v = sections.visit

const waUrl = computed(() =>
  buildWhatsAppUrl(settings.wa_number, settings.wa_message),
)
const tel   = computed(() => telHref(settings.phone))
const email = computed(() => mailHref(settings.email))
</script>

<template>
  <SectionShell
    id="kontak"
    tone="cream-200"
    aria-labelledby="kontak-heading"
  >
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0">

      <!-- Left column -->
      <Reveal>
        <div class="lg:pr-16">
          <p class="text-eyebrow mb-4">{{ v.eyebrow }}</p>
          <h2
            id="kontak-heading"
            class="font-[var(--font-serif)] font-semibold text-h2 leading-[1.1] text-[var(--color-ink-900)] mb-5"
          >
            {{ v.title }}
          </h2>
          <p class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85] mb-8">
            {{ v.body }}
          </p>

          <div class="flex flex-wrap gap-3">
            <!-- WhatsApp CTA -->
            <AppButton
              v-if="waUrl"
              :href="waUrl"
              variant="primary"
              external
            >
              <IconWhatsapp class="size-4 shrink-0" aria-hidden="true" />
              Jadwalkan Kunjungan
            </AppButton>
            <AppButton v-else variant="primary" disabled>
              <IconWhatsapp class="size-4 shrink-0" aria-hidden="true" />
              Jadwalkan Kunjungan
            </AppButton>

            <!-- Map button -->
            <AppButton
              v-if="settings.maps_url"
              :href="settings.maps_url"
              variant="secondary"
              external
            >
              <IconMapPin class="size-4 shrink-0" aria-hidden="true" />
              Lihat peta
            </AppButton>
          </div>
        </div>
      </Reveal>

      <!-- Divider (desktop only) -->
      <div class="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-[var(--color-line-300)]" aria-hidden="true" />

      <!-- Right column -->
      <Reveal :delay="80">
        <div class="lg:pl-16">
          <p class="font-[var(--font-serif)] font-semibold text-[1.2rem] text-[var(--color-ink-900)] mb-5">
            {{ settings.school_name }}
          </p>

          <div class="space-y-3">
            <!-- Address — plain text, no icon, like reference -->
            <div
              v-if="settings.address"
              class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-relaxed whitespace-pre-line"
            >
              {{ settings.address }}
            </div>

            <!-- Phone -->
            <div v-if="tel">
              <a
                :href="tel"
                class="text-[var(--text-body)] text-[var(--color-sun-700)] hover:underline"
              >
                {{ settings.phone }}
              </a>
            </div>

            <!-- Email -->
            <div v-if="email">
              <a
                :href="email"
                class="text-[var(--text-body)] text-[var(--color-sun-700)] hover:underline"
              >
                {{ settings.email }}
              </a>
            </div>

            <!-- Instagram -->
            <div v-if="settings.instagram_url">
              <a
                :href="settings.instagram_url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-[var(--text-body)] text-[var(--color-sun-700)] hover:underline"
              >
                {{ settings.instagram_handle || 'Instagram' }}
              </a>
            </div>

            <!-- Maps link -->
            <div v-if="settings.maps_url" class="mt-2">
              <a
                :href="settings.maps_url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-[var(--text-body)] text-[var(--color-sun-700)] hover:underline inline-flex items-center gap-1"
              >
                Lihat peta ↗
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </SectionShell>
</template>
