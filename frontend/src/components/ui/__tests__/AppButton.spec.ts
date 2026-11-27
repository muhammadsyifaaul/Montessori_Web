/**
 * AppButton unit tests
 */
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppButton from '../AppButton.vue'

describe('AppButton', () => {
  // ── Tag selection ──────────────────────────────────────────────────────────
  it('renders a <button> when no href is given', () => {
    const w = mount(AppButton, { slots: { default: 'Click' } })
    expect(w.element.tagName).toBe('BUTTON')
  })

  it('renders an <a> when href is given', () => {
    const w = mount(AppButton, { props: { href: '/test' }, slots: { default: 'Link' } })
    expect(w.element.tagName).toBe('A')
    expect(w.attributes('href')).toBe('/test')
  })

  // ── External link ──────────────────────────────────────────────────────────
  it('adds target=_blank and rel=noopener noreferrer when external', () => {
    const w = mount(AppButton, {
      props: { href: 'https://example.com', external: true },
      slots: { default: 'Ext' },
    })
    expect(w.attributes('target')).toBe('_blank')
    expect(w.attributes('rel')).toBe('noopener noreferrer')
  })

  it('renders arrow-up-right icon when external', () => {
    const w = mount(AppButton, {
      props: { href: '#', external: true },
      slots: { default: 'Ext' },
    })
    // The icon SVG should be present
    expect(w.html()).toContain('svg')
  })

  it('does not add target when not external', () => {
    const w = mount(AppButton, {
      props: { href: '/page' },
      slots: { default: 'Int' },
    })
    expect(w.attributes('target')).toBeUndefined()
  })

  // ── Disabled ───────────────────────────────────────────────────────────────
  it('sets disabled attribute on button when disabled', () => {
    const w = mount(AppButton, {
      props: { disabled: true },
      slots: { default: 'Disabled' },
    })
    expect(w.attributes('disabled')).toBeDefined()
  })

  it('sets aria-disabled on <a> when disabled', () => {
    const w = mount(AppButton, {
      props: { href: '#', disabled: true },
      slots: { default: 'Link Disabled' },
    })
    expect(w.attributes('aria-disabled')).toBe('true')
    // Should not set href-disabled via disabled attribute (not valid on <a>)
    expect(w.attributes('disabled')).toBeUndefined()
  })

  // ── Variants ───────────────────────────────────────────────────────────────
  it.each([
    ['primary', 'bg-[var(--color-ink-900)]'],
    ['secondary', 'bg-transparent'],
    ['on-dark-primary', 'bg-[var(--color-cream-50)]'],
    ['on-dark-secondary', 'bg-transparent'],
    ['link', 'underline'],
  ] as const)('variant %s has expected class', (variant, expectedClass) => {
    const w = mount(AppButton, {
      props: { variant },
      slots: { default: 'Btn' },
    })
    expect(w.classes().join(' ')).toContain(expectedClass)
  })

  // ── Slot ───────────────────────────────────────────────────────────────────
  it('renders slot content', () => {
    const w = mount(AppButton, { slots: { default: 'Jadwalkan Kunjungan' } })
    expect(w.text()).toContain('Jadwalkan Kunjungan')
  })

  // ── Type attr ─────────────────────────────────────────────────────────────
  it('sets type=button by default on button element', () => {
    const w = mount(AppButton, { slots: { default: 'Btn' } })
    expect(w.attributes('type')).toBe('button')
  })

  it('does not set type on anchor element', () => {
    const w = mount(AppButton, {
      props: { href: '#' },
      slots: { default: 'Link' },
    })
    expect(w.attributes('type')).toBeUndefined()
  })
})
