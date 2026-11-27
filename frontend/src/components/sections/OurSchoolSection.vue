<script setup lang="ts">
/**
 * OurSchoolSection — #our-school
 *
 * Default (our-school/ empty): centered text column on cream-50.
 * Eyebrow → large serif title → italic tagline → 2 paragraphs →
 * block quote with 2px sun-500 left bar.
 *
 * Photo mode (1 photo): two columns, text left, MediaFrame right.
 * Extra photos are ignored.
 */
import { computed } from 'vue'
import Reveal from '@/components/ui/Reveal.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import SectionShell from '@/components/ui/SectionShell.vue'
import TextColumn from '@/components/ui/TextColumn.vue'
import MediaFrame from '@/components/ui/MediaFrame.vue'
import { useLanding } from '@/composables/useLanding'
import { useSectionImages } from '@/composables/useSectionImages'
import { renderRichText, hasRichText } from '@/lib/richText'
import type { ImageData } from '@/components/ui/MediaFrame.vue'

const { sections } = useLanding()
const s = sections.our_school
const { images, isEmpty } = useSectionImages('our-school')

const photo = computed<ImageData | null>(() =>
  !isEmpty && images.length ? { src: images[0].src, alt: images[0].alt } : null,
)
</script>

<template>
  <SectionShell
    id="our-school"
    tone="cream-50"
    aria-labelledby="our-school-heading"
  >
    <!-- Two-column when photo is available; single column otherwise (centered) -->
    <div
      :class="[
        photo ? 'grid gap-12 lg:gap-16 items-center lg:grid-cols-[1fr_auto]' : '',
      ]"
    >
      <!-- Text column -->
      <TextColumn :center="!photo">
        <Reveal>
          <SectionHeading
            :eyebrow="s.eyebrow"
            :title="s.title"
            title-id="our-school-heading"
            :align="photo ? 'left' : 'center'"
          />
        </Reveal>

        <Reveal :delay="60">
          <!-- Tagline in italic serif — centered when no photo -->
          <p
            :class="[
              'font-[var(--font-serif)] italic text-[1.1rem] text-[var(--color-ink-900)] leading-relaxed mb-6',
              photo
                ? 'border-l-[3px] border-[var(--color-sun-500)] pl-4 text-left'
                : 'text-center',
            ]"
          >
            {{ s.tagline }}
          </p>
        </Reveal>

        <div :class="['space-y-4 mb-10', photo ? '' : 'text-left']">
          <Reveal
            v-for="(para, i) in s.paragraphs"
            :key="i"
            :delay="80 + i * 60"
          >
            <p
              v-if="hasRichText(para)"
              class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85]"
              v-html="renderRichText(para)"
            />
            <p
              v-else
              class="text-[var(--text-body)] text-[var(--color-ink-600)] leading-[1.85]"
            >
              {{ para }}
            </p>
          </Reveal>
        </div>

        <!-- Montessori quote — centered when no photo -->
        <Reveal :delay="200">
          <blockquote
            :class="[
              photo
                ? 'border-l-[2px] border-[var(--color-sun-500)] pl-5'
                : 'border-l-0 border-t-[2px] border-[var(--color-sun-500)] pt-4 text-center',
            ]"
          >
            <p
              v-if="hasRichText(s.quote)"
              class="font-[var(--font-serif)] italic text-[var(--color-ink-600)] text-[1.05rem] leading-relaxed"
              v-html="renderRichText(s.quote)"
            />
            <p
              v-else
              class="font-[var(--font-serif)] italic text-[var(--color-ink-600)] text-[1.05rem] leading-relaxed"
            >
              {{ s.quote }}
            </p>
          </blockquote>
        </Reveal>
      </TextColumn>

      <!-- Optional photo — only shown when our-school/ is not empty -->
      <Reveal v-if="photo" :delay="120">
        <div class="w-full lg:w-[22rem] xl:w-[26rem] shrink-0">
          <MediaFrame :image="photo" aspect="3/2" />
        </div>
      </Reveal>
    </div>
  </SectionShell>
</template>
