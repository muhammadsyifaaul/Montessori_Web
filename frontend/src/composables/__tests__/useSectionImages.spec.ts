/**
 * Tests for section image utilities.
 *
 * We test the pure `buildSectionImages` and `nameToAlt` functions from
 * sectionImageUtils directly — no import.meta.glob, no Vite required.
 */
import { describe, it, expect } from 'vitest'
import { buildSectionImages, nameToAlt } from '../sectionImageUtils'
import type { ImageGlob, AltJsonGlob } from '../sectionImageUtils'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function imgs(entries: [string, string][]): ImageGlob {
  return Object.fromEntries(entries.map(([k, v]) => [k, { default: v }]))
}
function alts(entries: [string, Record<string, string>][]): AltJsonGlob {
  return Object.fromEntries(entries.map(([k, v]) => [k, { default: v }]))
}

// ---------------------------------------------------------------------------
// nameToAlt helper
// ---------------------------------------------------------------------------
describe('nameToAlt', () => {
  it('strips extension, NN- prefix, and replaces dashes/underscores with spaces', () => {
    expect(nameToAlt('01-toddler-at-shelf.jpg')).toBe('toddler at shelf')
    expect(nameToAlt('02-morning_circle.png')).toBe('morning circle')
    expect(nameToAlt('10-zoo-family-outing.webp')).toBe('zoo family outing')
  })
})

// ---------------------------------------------------------------------------
// buildSectionImages
// ---------------------------------------------------------------------------
describe('buildSectionImages', () => {
  it('returns isEmpty=true for an empty folder', () => {
    const result = buildSectionImages('daily-life', imgs([]), alts([]))
    expect(result.isEmpty).toBe(true)
    expect(result.images).toHaveLength(0)
  })

  it('returns images sorted alphabetically by file name', () => {
    const fakeImgs = imgs([
      ['/src/assets/images/daily-life/02-classroom.jpg',        '/assets/02.jpg'],
      ['/src/assets/images/daily-life/01-toddler-at-shelf.jpg', '/assets/01.jpg'],
    ])
    const { images, isEmpty } = buildSectionImages('daily-life', fakeImgs, alts([]))
    expect(isEmpty).toBe(false)
    expect(images[0].name).toBe('01-toddler-at-shelf.jpg')
    expect(images[1].name).toBe('02-classroom.jpg')
    expect(images[0].order).toBe(0)
    expect(images[1].order).toBe(1)
  })

  it('reads alt text from alt.json when present', () => {
    const fakeImgs = imgs([
      ['/src/assets/images/daily-life/01-toddler-at-shelf.jpg', '/assets/01.jpg'],
    ])
    const fakeAlts = alts([
      ['/src/assets/images/daily-life/alt.json', {
        '01-toddler-at-shelf.jpg': 'Seorang anak memilih pekerjaan dari rak',
      }],
    ])
    const { images } = buildSectionImages('daily-life', fakeImgs, fakeAlts)
    expect(images[0].alt).toBe('Seorang anak memilih pekerjaan dari rak')
  })

  it('falls back to humanised file name when alt.json has no entry for this file', () => {
    const fakeImgs = imgs([
      ['/src/assets/images/daily-life/03-morning-circle.jpg', '/assets/03.jpg'],
    ])
    const { images } = buildSectionImages('daily-life', fakeImgs, alts([]))
    expect(images[0].alt).toBe('morning circle')
  })

  it('supports subfolder paths like community/family-outing', () => {
    const fakeImgs = imgs([
      ['/src/assets/images/community/family-outing/01-zoo.jpg',  '/assets/zoo.jpg'],
      ['/src/assets/images/community/family-outing/02-park.jpg', '/assets/park.jpg'],
    ])
    const { images, isEmpty } = buildSectionImages('community/family-outing', fakeImgs, alts([]))
    expect(isEmpty).toBe(false)
    expect(images).toHaveLength(2)
    expect(images[0].name).toBe('01-zoo.jpg')
  })

  it('does not include images from sibling folders', () => {
    const fakeImgs = imgs([
      ['/src/assets/images/community/family-outing/01-zoo.jpg', '/assets/zoo.jpg'],
      ['/src/assets/images/community/memetik/01-berry.jpg',     '/assets/berry.jpg'],
    ])
    const { images } = buildSectionImages('community/family-outing', fakeImgs, alts([]))
    expect(images).toHaveLength(1)
    expect(images[0].name).toBe('01-zoo.jpg')
  })

  it('assigns correct order after alphabetical sort', () => {
    const fakeImgs = imgs([
      ['/src/assets/images/daily-life/03-lunch.jpg',   '/assets/03.jpg'],
      ['/src/assets/images/daily-life/01-arrival.jpg', '/assets/01.jpg'],
      ['/src/assets/images/daily-life/02-work.jpg',    '/assets/02.jpg'],
    ])
    const { images } = buildSectionImages('daily-life', fakeImgs, alts([]))
    expect(images.map((i) => i.order)).toEqual([0, 1, 2])
    expect(images.map((i) => i.name)).toEqual([
      '01-arrival.jpg',
      '02-work.jpg',
      '03-lunch.jpg',
    ])
  })
})
