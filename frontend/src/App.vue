<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import { useSeo } from '@/composables/useSeo'

// Sets <title>, meta description, OG/Twitter, JSON-LD for the whole site.
useSeo()
</script>

<template>
  <AppHeader />
  <main id="main-content" tabindex="-1">
    <RouterView />
  </main>
  <AppFooter />
</template>
