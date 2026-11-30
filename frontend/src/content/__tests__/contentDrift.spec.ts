/**
 * Content drift guard.
 *
 * Reads docs/CONTENT.md directly and asserts that every material string
 * in src/content/id.ts matches the source document exactly.
 *
 * This spec MUST fail if any text in id.ts drifts from CONTENT.md.
 *
 * Run with: npm run test
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, it, expect, beforeAll } from 'vitest'
import { sections } from '../id'

// ── Load CONTENT.md ──────────────────────────────────────────────────────────
let md = ''
beforeAll(() => {
  const mdPath = resolve(__dirname, '../../../../docs/CONTENT.md')
  md = readFileSync(mdPath, 'utf8')
})

/** Assert that `text` appears somewhere in the markdown source. */
function expectInMd(text: string, label: string) {
  // Strip rich-text markers for comparison — the .md uses **bold** / _italic_
  // but the assertion is on the plain text content.
  const stripped = text.replace(/\*\*/g, '').replace(/_/g, '')
  const mdStripped = md.replace(/\*\*/g, '').replace(/_/g, '')
  expect(mdStripped, `"${label}" not found in CONTENT.md`).toContain(stripped)
}

// ── Structure counts ─────────────────────────────────────────────────────────
describe('structure counts', () => {
  it('has exactly 5 curriculum areas', () => {
    expect(sections.curriculum.areas).toHaveLength(5)
  })

  it('has exactly 4 schedule rows', () => {
    expect(sections.daily_life.schedule).toHaveLength(4)
  })

  it('has exactly 5 principles', () => {
    expect(sections.daily_life.principles).toHaveLength(5)
  })

  it('has exactly 5 missions', () => {
    expect(sections.vision_mission.missions).toHaveLength(5)
  })

  it('has exactly 5 faq items', () => {
    expect(sections.faq.items).toHaveLength(5)
  })

  it('has exactly 3 community activities', () => {
    expect(sections.community.activities).toHaveLength(3)
  })

  it('has exactly 3 admission steps', () => {
    expect(sections.admission.steps).toHaveLength(3)
  })

  it('has exactly 2 our_school paragraphs', () => {
    expect(sections.our_school.paragraphs).toHaveLength(2)
  })

  it('has exactly 5 founder paragraphs', () => {
    expect(sections.founder.paragraphs).toHaveLength(5)
  })
})

// ── Slug integrity ───────────────────────────────────────────────────────────
describe('slug integrity', () => {
  const expectedCurriculumSlugs = [
    'practical-life',
    'sensorial',
    'language',
    'early-math',
    'cultural',
  ]
  const expectedCommunitySlugs = ['memetik', 'open-talk', 'family-outing']

  it('curriculum areas have correct slugs', () => {
    const slugs = sections.curriculum.areas.map((a) => a.slug)
    expect(slugs).toEqual(expectedCurriculumSlugs)
  })

  it('community activities have correct slugs', () => {
    const slugs = sections.community.activities.map((a) => a.slug)
    expect(slugs).toEqual(expectedCommunitySlugs)
  })

  it('admission step numbers are 01, 02, 03', () => {
    const numbers = sections.admission.steps.map((s) => s.number)
    expect(numbers).toEqual(['01', '02', '03'])
  })
})

// ── Hero ─────────────────────────────────────────────────────────────────────
describe('hero text', () => {
  it('eyebrow matches CONTENT.md', () => {
    expectInMd(sections.hero.eyebrow, 'hero.eyebrow')
  })
  it('title matches CONTENT.md', () => {
    expectInMd(sections.hero.title, 'hero.title')
  })
  it('subtitle matches CONTENT.md', () => {
    expectInMd(sections.hero.subtitle, 'hero.subtitle')
  })
  it('primary_cta_label matches CONTENT.md', () => {
    expectInMd(sections.hero.primary_cta_label, 'hero.primary_cta_label')
  })
})

// ── Our School ───────────────────────────────────────────────────────────────
describe('our_school text', () => {
  it('title matches CONTENT.md', () => {
    expectInMd(sections.our_school.title, 'our_school.title')
  })
  it('tagline matches CONTENT.md', () => {
    expectInMd(sections.our_school.tagline, 'our_school.tagline')
  })
  it('every paragraph matches CONTENT.md', () => {
    sections.our_school.paragraphs.forEach((p, i) => {
      expectInMd(p, `our_school.paragraphs[${i}]`)
    })
  })
  it('quote matches CONTENT.md', () => {
    expectInMd(sections.our_school.quote, 'our_school.quote')
  })
})

// ── Founder ──────────────────────────────────────────────────────────────────
describe('founder text', () => {
  it('name matches CONTENT.md', () => {
    expectInMd(sections.founder.name, 'founder.name')
  })
  it('role matches CONTENT.md', () => {
    expectInMd(sections.founder.role, 'founder.role')
  })
  it('every paragraph matches CONTENT.md', () => {
    sections.founder.paragraphs.forEach((p, i) => {
      expectInMd(p, `founder.paragraphs[${i}]`)
    })
  })
  it('quote matches CONTENT.md', () => {
    expectInMd(sections.founder.quote, 'founder.quote')
  })
})

// ── Vision & Mission ─────────────────────────────────────────────────────────
describe('vision_mission text', () => {
  it('vision matches CONTENT.md', () => {
    expectInMd(sections.vision_mission.vision, 'vision_mission.vision')
  })
  it('every mission matches CONTENT.md', () => {
    sections.vision_mission.missions.forEach((m, i) => {
      expectInMd(m, `vision_mission.missions[${i}]`)
    })
  })
})

// ── Curriculum ───────────────────────────────────────────────────────────────
describe('curriculum text', () => {
  it('title matches CONTENT.md', () => {
    expectInMd(sections.curriculum.title, 'curriculum.title')
  })
  it('kicker matches CONTENT.md', () => {
    expectInMd(sections.curriculum.kicker, 'curriculum.kicker')
  })
  it('every area title matches CONTENT.md', () => {
    sections.curriculum.areas.forEach((a) => {
      expectInMd(a.title, `curriculum.area.${a.slug}.title`)
    })
  })
  it('every area description matches CONTENT.md', () => {
    sections.curriculum.areas.forEach((a) => {
      expectInMd(a.description, `curriculum.area.${a.slug}.description`)
    })
  })
})

// ── Daily Life ───────────────────────────────────────────────────────────────
describe('daily_life text', () => {
  it('subtitle matches CONTENT.md', () => {
    expectInMd(sections.daily_life.subtitle, 'daily_life.subtitle')
  })
  it('every schedule row activity matches CONTENT.md', () => {
    sections.daily_life.schedule.forEach((row, i) => {
      expectInMd(row.activity, `daily_life.schedule[${i}].activity`)
      expectInMd(row.time, `daily_life.schedule[${i}].time`)
    })
  })
  it('note matches CONTENT.md', () => {
    expectInMd(sections.daily_life.note, 'daily_life.note')
  })
  it('every principle matches CONTENT.md', () => {
    sections.daily_life.principles.forEach((p, i) => {
      expectInMd(p, `daily_life.principles[${i}]`)
    })
  })
})

// ── Community ────────────────────────────────────────────────────────────────
describe('community text', () => {
  it('intro matches CONTENT.md', () => {
    expectInMd(sections.community.intro, 'community.intro')
  })
  it('every activity title matches CONTENT.md', () => {
    sections.community.activities.forEach((a) => {
      expectInMd(a.title, `community.activity.${a.slug}.title`)
    })
  })
  it('every activity description matches CONTENT.md', () => {
    sections.community.activities.forEach((a) => {
      expectInMd(a.description, `community.activity.${a.slug}.description`)
    })
  })
  it('closing matches CONTENT.md', () => {
    expectInMd(sections.community.closing, 'community.closing')
  })
})

// ── Admission ────────────────────────────────────────────────────────────────
describe('admission text', () => {
  it('title matches CONTENT.md', () => {
    expectInMd(sections.admission.title, 'admission.title')
  })
  it('intro matches CONTENT.md', () => {
    expectInMd(sections.admission.intro, 'admission.intro')
  })
  it('every step title matches CONTENT.md', () => {
    sections.admission.steps.forEach((s) => {
      expectInMd(s.title, `admission.step.${s.number}.title`)
    })
  })
  it('every step body paragraph matches CONTENT.md', () => {
    sections.admission.steps.forEach((step) => {
      step.body.forEach((p, i) => {
        expectInMd(p, `admission.step.${step.number}.body[${i}]`)
      })
    })
  })
  it('step CTAs with kind have label matching CONTENT.md', () => {
    sections.admission.steps
      .filter((s) => s.cta !== null)
      .forEach((s) => {
        expectInMd(s.cta!.label, `admission.step.${s.number}.cta.label`)
      })
  })
})
