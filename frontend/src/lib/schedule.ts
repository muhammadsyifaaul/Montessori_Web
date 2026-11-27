/**
 * schedule.ts — pure utilities for the Daily Life timeline segment bar.
 *
 * parseMinutes('0–15 menit')   → { start: 0,  end: 15,  duration: 15 }
 * parseMinutes('15–100 menit') → { start: 15, end: 100, duration: 85 }
 *
 * buildSegments(schedule) → array of { activity, duration, pct } where
 * pct is the percentage width of the segment (0–100, summing to 100).
 *
 * The "Montessori Work Cycle" segment is flagged as `accent: true` so the
 * component can colour it sun-500 without hardcoding the activity name.
 */

import type { ScheduleRow } from '@/types/landing'

export interface ParsedRow {
  start: number
  end: number
  duration: number
}

/** Extract start/end minutes from strings like "15–100 menit" or "0-15 menit". */
export function parseMinutes(timeStr: string): ParsedRow {
  // Match one or two integers separated by a dash or en-dash
  const match = timeStr.match(/(\d+)\s*[–-]\s*(\d+)/)
  if (!match) return { start: 0, end: 0, duration: 0 }
  const start = parseInt(match[1], 10)
  const end   = parseInt(match[2], 10)
  return { start, end, duration: Math.max(0, end - start) }
}

export interface Segment {
  activity: string
  duration: number   // minutes
  pct: number        // percentage width, rounded to 2 dp
  accent: boolean    // true for the longest segment (Montessori Work Cycle)
}

/**
 * Build proportional segments from the schedule data.
 * The longest segment is flagged `accent: true` (sun-500 colour).
 * Falls back gracefully when durations cannot be parsed (all equal width).
 */
export function buildSegments(schedule: ScheduleRow[]): Segment[] {
  const rows = schedule.map((r) => ({ ...r, ...parseMinutes(r.time) }))
  const total = rows.reduce((sum, r) => sum + r.duration, 0)

  if (total === 0) {
    // Cannot parse — equal widths
    const eq = parseFloat((100 / rows.length).toFixed(2))
    return rows.map((r) => ({ activity: r.activity, duration: 0, pct: eq, accent: false }))
  }

  const maxDuration = Math.max(...rows.map((r) => r.duration))

  // Compute raw percentages, then nudge so they sum exactly to 100.
  const raw = rows.map((r) => (r.duration / total) * 100)
  const floored = raw.map((v) => Math.floor(v * 100) / 100)
  const remainder = parseFloat((100 - floored.reduce((s, v) => s + v, 0)).toFixed(2))
  // Add remainder to the largest segment to avoid rounding gaps.
  const maxIdx = rows.findIndex((r) => r.duration === maxDuration)
  floored[maxIdx] = parseFloat((floored[maxIdx] + remainder).toFixed(2))

  return rows.map((r, i) => ({
    activity: r.activity,
    duration: r.duration,
    pct: floored[i],
    accent: r.duration === maxDuration,
  }))
}
