import { describe, it, expect } from 'vitest'
import { renderRichText, hasRichText } from '../richText'

describe('renderRichText', () => {
  it('passes plain text through unchanged', () => {
    expect(renderRichText('Hello world')).toBe('Hello world')
  })

  it('converts **bold** to <strong>', () => {
    expect(renderRichText('Hubungi **Miss Ayu** sekarang')).toBe(
      'Hubungi <strong>Miss Ayu</strong> sekarang',
    )
  })

  it('converts _italic_ to <em>', () => {
    expect(renderRichText('pendekatan _mixed-age classroom_')).toBe(
      'pendekatan <em>mixed-age classroom</em>',
    )
  })

  it('converts both markers in one string', () => {
    expect(renderRichText('**bold** and _italic_')).toBe(
      '<strong>bold</strong> and <em>italic</em>',
    )
  })

  it('escapes HTML special characters before converting markers', () => {
    expect(renderRichText('<script>alert(1)</script>')).toBe(
      '&lt;script&gt;alert(1)&lt;/script&gt;',
    )
  })

  it('does not convert underscore inside a word (e.g. snake_case)', () => {
    // "snake_case" — underscore is flanked by word chars on both sides
    const result = renderRichText('some_identifier_here')
    expect(result).not.toContain('<em>')
    expect(result).toBe('some_identifier_here')
  })

  it('handles multiple bold spans', () => {
    expect(renderRichText('**a** and **b**')).toBe('<strong>a</strong> and <strong>b</strong>')
  })

  it('handles the actual founder quote from id.ts', () => {
    const input =
      'Terinspirasi dari pemikiran Dr. Maria Montessori, _Education as an Aid to Life_ — pendidikan sebagai bantuan bagi kehidupan'
    const result = renderRichText(input)
    expect(result).toContain('<em>Education as an Aid to Life</em>')
    expect(result).not.toContain('_Education')
  })

  it('handles the admission step bold from id.ts', () => {
    const input = 'Hubungi **Miss Ayu** untuk mengatur jadwal kunjungan.'
    expect(renderRichText(input)).toBe(
      'Hubungi <strong>Miss Ayu</strong> untuk mengatur jadwal kunjungan.',
    )
  })
})

describe('hasRichText', () => {
  it('returns false for plain text', () => {
    expect(hasRichText('Hello world')).toBe(false)
  })

  it('returns true when **bold** is present', () => {
    expect(hasRichText('Hubungi **Miss Ayu**')).toBe(true)
  })

  it('returns true when _italic_ is present', () => {
    expect(hasRichText('_mixed-age classroom_')).toBe(true)
  })
})
