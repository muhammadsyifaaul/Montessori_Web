import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'
import type {} from 'vite-ssg'  // augments Vite's UserConfig with ssgOptions

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss(), imagetools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // SSG options (only used when running vite-ssg build)
  ssgOptions: {
    // Pre-render the home route; styleguide is dev-only
    includedRoutes: () => ['/'],
    // Inline critical CSS via beasties (installed as peer dep)
    beastiesOptions: {
      preload: 'swap',
    },
    formatting: 'none',
  },
})
