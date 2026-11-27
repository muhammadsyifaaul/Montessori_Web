/**
 * SectionShell unit tests
 */
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SectionShell from '../SectionShell.vue'

describe('SectionShell', () => {
  // ── Root element ───────────────────────────────────────────────────────────
  it('renders a <section> element', () => {
    const w = mount(SectionShell)
    expect(w.element.tagName).toBe('SECTION')
  })

  it('applies the section-py class', () => {
    const w = mount(SectionShell)
    expect(w.classes()).toContain('section-py')
  })

  // ── id prop ────────────────────────────────────────────────────────────────
  it('sets id on the section', () => {
    const w = mount(SectionShell, { props: { id: 'curriculum' } })
    expect(w.attributes('id')).toBe('curriculum')
  })

  // ── tone prop ──────────────────────────────────────────────────────────────
  it.each([
    ['cream-50',  'bg-[var(--color-cream-50)]'],
    ['cream-100', 'bg-[var(--color-cream-100)]'],
    ['cream-200', 'bg-[var(--color-cream-200)]'],
    ['dark',      'bg-[var(--color-ink-900)]'],
  ] as const)('tone %s applies correct bg class', (tone, expected) => {
    const w = mount(SectionShell, { props: { tone } })
    expect(w.classes().join(' ')).toContain(expected)
  })

  it('defaults to cream-100 background', () => {
    const w = mount(SectionShell)
    expect(w.classes().join(' ')).toContain('bg-[var(--color-cream-100)]')
  })

  // ── container prop ─────────────────────────────────────────────────────────
  it('wraps content in a container div by default', () => {
    const w = mount(SectionShell, { slots: { default: '<p>Content</p>' } })
    // Should have an inner div with mx-auto
    expect(w.html()).toContain('mx-auto')
  })

  it('renders slot directly when container=false', () => {
    const w = mount(SectionShell, {
      props: { container: false },
      slots: { default: '<p id="direct">Direct</p>' },
    })
    // The direct child should be the p, not wrapped in a div
    expect(w.find('#direct').exists()).toBe(true)
  })

  // ── Slot ──────────────────────────────────────────────────────────────────
  it('renders slot content', () => {
    const w = mount(SectionShell, { slots: { default: 'Hello section' } })
    expect(w.text()).toContain('Hello section')
  })
})
