/**
 * Lightbox unit tests
 *
 * The Lightbox renders into document.body via Teleport, so we mount it
 * and inspect document.querySelector results.
 */
import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Lightbox from '../Lightbox.vue'

const twoImages = [
  { src: '/a.jpg', srcset: '/a.jpg', alt: 'Foto satu', name: '01-a.jpg', order: 0 },
  { src: '/b.jpg', srcset: '/b.jpg', alt: 'Foto dua',  name: '02-b.jpg', order: 1 },
]

function mountLb(props: Record<string, unknown> = {}) {
  return mount(Lightbox, {
    props: { images: twoImages, ...props },
    attachTo: document.body,
  })
}

describe('Lightbox', () => {
  let wrapper: ReturnType<typeof mountLb> | null = null

  afterEach(() => {
    wrapper?.unmount()
    wrapper = null
    document.body.innerHTML = ''
  })

  // ── Dialog semantics ──────────────────────────────────────────────────────
  it('renders a role=dialog modal', () => {
    wrapper = mountLb()
    const dialog = document.querySelector('[role="dialog"]')
    expect(dialog).toBeTruthy()
    expect(dialog?.getAttribute('aria-modal')).toBe('true')
  })

  it('has an accessible name describing the current photo', () => {
    wrapper = mountLb()
    const dialog = document.querySelector('[role="dialog"]')
    const label = dialog?.getAttribute('aria-label') ?? ''
    expect(label).toContain('1 dari 2')
    expect(label).toContain('Foto satu')
  })

  // ── Image display ─────────────────────────────────────────────────────────
  it('shows the current image with alt text', () => {
    wrapper = mountLb()
    const img = document.querySelector('[role="dialog"] img')
    expect(img?.getAttribute('src')).toBe('/a.jpg')
    expect(img?.getAttribute('alt')).toBe('Foto satu')
  })

  it('shows the position counter', () => {
    wrapper = mountLb()
    const counter = document.querySelector('[aria-live="polite"]')
    expect(counter?.textContent).toContain('1 / 2')
  })

  // ── Navigation ───────────────────────────────────────────────────────────
  it('shows prev/next buttons when multiple images', async () => {
    wrapper = mountLb()
    const buttons = document.querySelectorAll('[role="dialog"] button')
    // close + prev + next = 3 buttons
    expect(buttons.length).toBe(3)
  })

  it('next() advances the image index', async () => {
    wrapper = mountLb()
    const nextBtn = Array.from(
      document.querySelectorAll('[role="dialog"] button'),
    ).find((b) => b.getAttribute('aria-label')?.includes('berikutnya'))
    nextBtn?.dispatchEvent(new MouseEvent('click'))
    await new Promise((r) => setTimeout(r, 0))
    const img = document.querySelector('[role="dialog"] img')
    expect(img?.getAttribute('src')).toBe('/b.jpg')
  })

  // ── Keyboard: Escape closes ───────────────────────────────────────────────
  it('Escape key triggers close emit', async () => {
    wrapper = mountLb()
    // Need to wait for onMounted to register keydown listener
    await new Promise((r) => setTimeout(r, 10))

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await new Promise((r) => setTimeout(r, 0))

    expect(wrapper.emitted('close')).toBeTruthy()
  })

  // ── Keyboard: ArrowRight advances ────────────────────────────────────────
  it('ArrowRight key advances to next image', async () => {
    wrapper = mountLb()
    await new Promise((r) => setTimeout(r, 10))

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    await new Promise((r) => setTimeout(r, 0))

    const img = document.querySelector('[role="dialog"] img')
    expect(img?.getAttribute('src')).toBe('/b.jpg')
  })

  // ── Single image: no prev/next ────────────────────────────────────────────
  it('hides prev/next buttons with one image', () => {
    wrapper = mountLb({
      images: [twoImages[0]],
    })
    const buttons = document.querySelectorAll('[role="dialog"] button')
    // only close button
    expect(buttons.length).toBe(1)
  })
})
