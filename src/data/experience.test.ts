import { describe, expect, it } from 'vitest'
import { observepointStickyLines, timeline } from './experience'

describe('ObservePoint copy', () => {
  it('keeps Exact ObservePoint titles, location, and role bullets', () => {
    const special = timeline.find((item) => item.id === 'observepoint')
    const backend = timeline.find((item) => item.id === 'observepoint-backend')

    expect(special).toMatchObject({
      date: 'Jan 2025 – Nov 2026',
      title: 'Software Engineer, Special Projects — ObservePoint',
      subtitle: 'Pleasant Grove, UT / Remote',
      body: ['Help users govern their websites in a special way'],
    })
    expect(backend).toMatchObject({
      date: 'Dec 2026 – Present',
      title: 'Software Engineer, Backend — ObservePoint',
      subtitle: 'Pleasant Grove, UT / Remote',
      body: ['Help users govern their websites from the back.'],
    })

    expect(observepointStickyLines).toEqual([
      'Help users govern their websites in a special way',
      'Help users govern their websites from the back.',
    ])
  })

  it('does not ship the removed résumé-paraphrase bullets', () => {
    const blob = JSON.stringify({ timeline, observepointStickyLines })
    for (const banned of [
      'Customer API keys',
      'Site Census',
      'Journey Builder',
      'timezone cleanup',
      'rule-builder',
      'SES diagnostics',
      'Keys, audits',
      'from behind the scenes',
    ]) {
      expect(blob.includes(banned)).toBe(false)
    }
  })
})
