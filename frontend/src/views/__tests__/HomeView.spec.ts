import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'

// Mock useSectionImages so imageRegistry (import.meta.glob) is never invoked in jsdom.
vi.mock('@/composables/useSectionImages', () => ({
  useSectionImages: () => ({ images: [], isEmpty: true }),
}))

// Mock imageRegistry to avoid import.meta.glob resolution in jsdom.
vi.mock('@/assets/imageRegistry', () => ({
  sectionImagesRemapped: {},
  altJsonsRemapped: {},
  brandAssets: {},
}))

import HomeView from '../HomeView.vue'

describe('HomeView', () => {
  it('renders the hero title', () => {
    const wrapper = mount(HomeView, {
      global: { stubs: { Teleport: true } },
    })
    expect(wrapper.text()).toContain('Awal yang Hangat, Bekal untuk Kehidupan')
  })

  it('renders all four section anchors', () => {
    const wrapper = mount(HomeView, {
      global: { stubs: { Teleport: true } },
    })
    expect(wrapper.find('#beranda').exists()).toBe(true)
    expect(wrapper.find('#our-school').exists()).toBe(true)
    expect(wrapper.find('#founder').exists()).toBe(true)
    expect(wrapper.find('#visi-misi').exists()).toBe(true)
  })
})
