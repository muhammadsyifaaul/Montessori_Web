/**
 * main.ts — app entry point.
 *
 * Uses ViteSSG for static prerender: at build time the app is rendered
 * to HTML so crawlers see all content without JavaScript.
 * At runtime the bundle hydrates the HTML normally.
 *
 * The router is passed through ViteSSG's second argument so it creates
 * the router internally — do not call createApp/mount manually.
 */
import './assets/main.css'

import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './router/routes'

export const createApp = ViteSSG(App, { routes, base: import.meta.env.BASE_URL })
