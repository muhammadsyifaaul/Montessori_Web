import type { RouteRecordRaw } from 'vue-router'
import HomeView from '../views/HomeView.vue'

/** Approximate sticky header height used for hash-scroll offset.
 *  Desktop two-row header ~88px. Used as a static estimate in scrollBehavior
 *  since the router cannot access the live DOM header height.
 */
export const HEADER_OFFSET_PX = 88

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/_styleguide',
    name: 'styleguide',
    component: () => import('../views/StyleguideView.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
  },
]
