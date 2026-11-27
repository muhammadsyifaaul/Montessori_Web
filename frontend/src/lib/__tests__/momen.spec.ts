import { describe, it, expect } from 'vitest'
import { shouldShowMomen, MOMEN_MIN_PHOTOS } from '../momen'

describe('shouldShowMomen', () => {
  it('is hidden with 0 photos', () => {
    expect(shouldShowMomen(0)).toBe(false)
  })

  it('is hidden with 1 photo', () => {
    expect(shouldShowMomen(1)).toBe(false)
  })

  it('is hidden with 2 photos', () => {
    expect(shouldShowMomen(2)).toBe(false)
  })

  it(`is shown at exactly the threshold (${MOMEN_MIN_PHOTOS} photos)`, () => {
    expect(shouldShowMomen(MOMEN_MIN_PHOTOS)).toBe(true)
  })

  it('is shown with 4 photos', () => {
    expect(shouldShowMomen(4)).toBe(true)
  })

  it('is shown with many photos', () => {
    expect(shouldShowMomen(20)).toBe(true)
  })
})
