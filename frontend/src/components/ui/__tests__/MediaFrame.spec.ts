/**
 * MediaFrame unit tests
 */
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MediaFrame from '../MediaFrame.vue'

const testImage = {
  src: '/test.jpg',
  alt: 'Deskripsi foto uji',
}

describe('MediaFrame', () => {
  // ── Photo mode ─────────────────────────────────────────────────────────────
  it('renders an <img> when image is provided', () => {
    const w = mount(MediaFrame, { props: { image: testImage } })
    expect(w.find('img').exists()).toBe(true)
  })

  it('sets correct src and alt on the img', () => {
    const w = mount(MediaFrame, { props: { image: testImage } })
    const img = w.find('img')
    expect(img.attributes('src')).toBe('/test.jpg')
    expect(img.attributes('alt')).toBe('Deskripsi foto uji')
  })

  it('uses lazy loading on the image', () => {
    const w = mount(MediaFrame, { props: { image: testImage } })
    expect(w.find('img').attributes('loading')).toBe('lazy')
  })

  // ── Ornament panel mode ────────────────────────────────────────────────────
  it('renders ornament panel when no image', () => {
    const w = mount(MediaFrame, { props: { ornament: 'sunburst' } })
    expect(w.find('img').exists()).toBe(false)
    // Panel div should be aria-hidden
    expect(w.html()).toContain('aria-hidden="true"')
  })

  it('does not render ornament when image is provided', () => {
    const w = mount(MediaFrame, {
      props: { image: testImage, ornament: 'leaf' },
    })
    // Should show image, not ornament panel
    expect(w.find('img').exists()).toBe(true)
    // aria-hidden="true" should not appear on the ornament div
    // (the img tag does not have aria-hidden)
    const html = w.html()
    expect(html).not.toContain('aria-hidden="true"')
  })

  // ── Aspect ratios ──────────────────────────────────────────────────────────
  it.each([
    ['square', 'aspect-square'],
    ['video',  'aspect-video'],
    ['4/5',    'aspect-[4/5]'],
    ['3/2',    'aspect-[3/2]'],
  ] as const)('aspect %s applies correct class', (aspect, expectedClass) => {
    const w = mount(MediaFrame, { props: { aspect } })
    expect(w.classes().join(' ')).toContain(expectedClass)
  })

  it('defaults to aspect-square', () => {
    const w = mount(MediaFrame)
    expect(w.classes().join(' ')).toContain('aspect-square')
  })

  // ── Panel tone ────────────────────────────────────────────────────────────
  it('applies cream-100 panel tone', () => {
    const w = mount(MediaFrame, { props: { ornament: 'leaf', panelTone: 'cream-100' } })
    expect(w.html()).toContain('bg-[var(--color-cream-100)]')
  })

  it('applies cream-200 panel tone by default', () => {
    const w = mount(MediaFrame, { props: { ornament: 'leaf' } })
    expect(w.html()).toContain('bg-[var(--color-cream-200)]')
  })

  // ── Null image (explicit null) ────────────────────────────────────────────
  it('shows ornament when image is explicitly null', () => {
    const w = mount(MediaFrame, {
      props: { image: null, ornament: 'sunburst' },
    })
    expect(w.find('img').exists()).toBe(false)
  })
})
