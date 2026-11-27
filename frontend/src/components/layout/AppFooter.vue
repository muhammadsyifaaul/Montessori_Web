<script setup lang="ts">
/**
 * AppFooter — copyright-only bar.
 */
import { useLanding } from '@/composables/useLanding'

const { settings } = useLanding()
const year = new Date().getFullYear()
</script>

<template>
  <footer
    class="bg-[var(--color-cream-200)] border-t border-[var(--color-line-300)]"
    aria-label="Footer"
  >
    <div
      class="mx-auto px-4 sm:px-6 lg:px-8 py-5"
      :style="{ maxWidth: 'var(--container-site)' }"
    >
      <p class="text-center text-xs text-[var(--color-ink-600)]">
        © {{ year }} {{ settings.school_name }}
      </p>
    </div>
  </footer>
</template>
