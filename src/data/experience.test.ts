import { describe, expect, it } from 'vitest'
import { observepointStickyLines, timeline } from './experience'

describe('ObservePoint copy', () => {
  it('keeps only short summary lines for ObservePoint roles', () => {
    const op = timeline.filter((item) => item.id.startsWith('observepoint'))
    expect(op).toHaveLength(2)
    for (const item of op) {
      expect(item.body).toEqual([
        'Help users govern their websites from behind the scenes.',
      ])
    }
    expect(observepointStickyLines).toEqual(['Backend · Pleasant Grove / remote.'])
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
    ]) {
      expect(blob.includes(banned)).toBe(false)
    }
  })
})
