<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <section
    class="bg-[var(--color-cream-100)] min-h-[60svh] flex flex-col items-center justify-center px-4 py-24 text-center"
    aria-labelledby="not-found-heading"
  >
    <p
      aria-hidden="true"
      class="font-oldstyle text-[6rem] leading-none text-[var(--color-line-300)] select-none mb-4"
    >
      404
    </p>

    <h1
      id="not-found-heading"
      class="font-[var(--font-serif)] font-semibold text-h2 text-[var(--color-ink-900)] mb-4"
    >
      Halaman tidak ditemukan
    </h1>

    <p class="text-[var(--text-body)] text-[var(--color-ink-600)] mb-8 max-w-md leading-relaxed">
      Halaman yang Anda cari tidak tersedia.
    </p>

    <AppButton href="/" variant="primary" @click.prevent="router.push('/')">
      Kembali ke beranda
    </AppButton>
  </section>
</template>
