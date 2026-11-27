import { describe, it, expect } from 'vitest'
import { parseMinutes, buildSegments } from '../schedule'
import type { ScheduleRow } from '@/types/landing'

// ── parseMinutes ─────────────────────────────────────────────────────────────
describe('parseMinutes', () => {
  it('parses en-dash format "0–15 menit"', () => {
    const r = parseMinutes('0–15 menit')
    expect(r).toEqual({ start: 0, end: 15, duration: 15 })
  })

  it('parses hyphen format "15-100 menit"', () => {
    const r = parseMinutes('15-100 menit')
    expect(r).toEqual({ start: 15, end: 100, duration: 85 })
  })

  it('parses "100–115 menit"', () => {
    expect(parseMinutes('100–115 menit').duration).toBe(15)
  })

  it('parses "115–120 menit"', () => {
    expect(parseMinutes('115–120 menit').duration).toBe(5)
  })

  it('returns duration 0 for unrecognised strings', () => {
    expect(parseMinutes('unknown').duration).toBe(0)
    expect(parseMinutes('').duration).toBe(0)
  })
})

// ── buildSegments — the real schedule data ───────────────────────────────────
const realSchedule: ScheduleRow[] = [
  { time: '0–15 menit',    activity: 'Arrival & Preparation' },
  { time: '15–100 menit',  activity: 'Montessori Work Cycle' },
  { time: '100–115 menit', activity: 'Group Activity' },
  { time: '115–120 menit', activity: 'Closing & Goodbye' },
]

describe('buildSegments — real schedule', () => {
  const segments = buildSegments(realSchedule)

  it('returns one segment per schedule row', () => {
    expect(segments).toHaveLength(4)
  })

  it('percentages sum to exactly 100', () => {
    const total = segments.reduce((s, seg) => s + seg.pct, 0)
    expect(parseFloat(total.toFixed(2))).toBe(100)
  })

  it('Arrival & Preparation is ~12.5%', () => {
    expect(segments[0].pct).toBeCloseTo(12.5, 1)
  })

  it('Montessori Work Cycle is ~70.83%', () => {
    expect(segments[1].pct).toBeCloseTo(70.83, 1)
  })

  it('Group Activity is ~12.5%', () => {
    expect(segments[2].pct).toBeCloseTo(12.5, 1)
  })

  it('Closing & Goodbye is ~4.17%', () => {
    expect(segments[3].pct).toBeCloseTo(4.17, 1)
  })

  it('flags Montessori Work Cycle as accent (longest segment)', () => {
    expect(segments[1].accent).toBe(true)
  })

  it('no other segment is flagged accent', () => {
    expect(segments.filter((s) => s.accent)).toHaveLength(1)
  })
})

// ── buildSegments — custom data (segment width changes with data) ─────────────
describe('buildSegments — responds to data changes', () => {
  it('equal durations → equal percentages', () => {
    const equal: ScheduleRow[] = [
      { time: '0–10 menit',  activity: 'A' },
      { time: '10–20 menit', activity: 'B' },
      { time: '20–30 menit', activity: 'C' },
    ]
    const segs = buildSegments(equal)
    segs.forEach((s) => expect(s.pct).toBeCloseTo(33.33, 1))
  })

  it('changing a range updates segment proportions', () => {
    // Replace 0-15 with 0-30 → first segment doubles
    const modified: ScheduleRow[] = [
      { time: '0–30 menit',   activity: 'Arrival & Preparation' },
      { time: '30–100 menit', activity: 'Montessori Work Cycle' },
      { time: '100–115 menit', activity: 'Group Activity' },
      { time: '115–120 menit', activity: 'Closing & Goodbye' },
    ]
    const segs = buildSegments(modified)
    // 30/120 = 25%
    expect(segs[0].pct).toBeCloseTo(25, 1)
    // 70/120 ≈ 58.3%
    expect(segs[1].pct).toBeCloseTo(58.3, 1)
  })

  it('unparseable rows fall back to equal widths', () => {
    const bad: ScheduleRow[] = [
      { time: 'morning', activity: 'A' },
      { time: 'afternoon', activity: 'B' },
    ]
    const segs = buildSegments(bad)
    segs.forEach((s) => expect(s.pct).toBeCloseTo(50, 1))
  })
})
