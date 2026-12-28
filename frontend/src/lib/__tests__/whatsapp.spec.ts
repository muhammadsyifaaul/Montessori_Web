import { describe, it, expect } from 'vitest'
import { buildWhatsAppUrl } from '../whatsapp'

describe('buildWhatsAppUrl', () => {
  it('returns empty string when number is empty', () => {
    expect(buildWhatsAppUrl('')).toBe('')
    expect(buildWhatsAppUrl('', 'Hello')).toBe('')
  })

  it('returns empty string when number has no digits', () => {
    expect(buildWhatsAppUrl('---')).toBe('')
    expect(buildWhatsAppUrl('   ')).toBe('')
  })

  it('builds base URL without text param when message is empty', () => {
    expect(buildWhatsAppUrl('6281234567890')).toBe('https://wa.me/6281234567890')
  })

  it('builds URL with encoded text param when message provided', () => {
    const url = buildWhatsAppUrl('6281234567890', 'Halo!')
    expect(url).toBe('https://wa.me/6281234567890?text=Halo!')
  })

  it('URL-encodes spaces and special chars in message', () => {
    const url = buildWhatsAppUrl('6281234567890', 'Halo Miss Ayu, saya ingin berkunjung.')
    expect(url).toContain('https://wa.me/6281234567890?text=')
    expect(url).toContain(encodeURIComponent('Halo Miss Ayu, saya ingin berkunjung.'))
  })

  it('strips non-digit characters from number', () => {
    expect(buildWhatsAppUrl('+62 812-3456-7890')).toBe('https://wa.me/6281234567890')
  })

  it('works with the default wa_message from site.ts', () => {
    const msg =
      'Halo Miss Ayu, saya ingin menjadwalkan kunjungan ke Mentari Pagi Montessori Preschool.'
    const url = buildWhatsAppUrl('6281234567890', msg)
    expect(url.startsWith('https://wa.me/6281234567890?text=')).toBe(true)
  })
})
