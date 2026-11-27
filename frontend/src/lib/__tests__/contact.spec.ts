import { describe, it, expect } from 'vitest'
import { mailHref, telHref } from '../contact'

describe('mailHref', () => {
  it('returns empty string for empty input', () => {
    expect(mailHref('')).toBe('')
  })

  it('returns empty string for whitespace-only input', () => {
    expect(mailHref('   ')).toBe('')
  })

  it('returns empty string for obviously invalid address', () => {
    expect(mailHref('notanemail')).toBe('')
    expect(mailHref('@nodomain')).toBe('')
    expect(mailHref('user@')).toBe('')
  })

  it('builds mailto: href for valid address', () => {
    expect(mailHref('info@mentaripagi.id')).toBe('mailto:info@mentaripagi.id')
  })

  it('trims surrounding whitespace', () => {
    expect(mailHref('  info@mentaripagi.id  ')).toBe('mailto:info@mentaripagi.id')
  })
})

describe('telHref', () => {
  it('returns empty string for empty input', () => {
    expect(telHref('')).toBe('')
  })

  it('returns empty string when input has no digits', () => {
    expect(telHref('---')).toBe('')
    expect(telHref('   ')).toBe('')
  })

  it('builds tel: href with + prefix and digits only', () => {
    expect(telHref('6281234567890')).toBe('tel:+6281234567890')
  })

  it('strips formatting characters', () => {
    expect(telHref('+62 (812) 345-6789')).toBe('tel:+628123456789')
  })

  it('handles local Indonesian format', () => {
    expect(telHref('0291-123456')).toBe('tel:+0291123456')
  })
})
