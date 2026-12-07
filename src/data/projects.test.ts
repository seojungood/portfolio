import { describe, expect, it } from 'vitest'
import {
  featuredProjects,
  FILE_BOX_TAB_COLUMNS,
  MINI_GAME_TAB_LABEL,
  oldSchoolProjects,
} from './projects'

describe('project inventory', () => {
  it('keeps exactly four featured past projects', () => {
    expect(featuredProjects).toHaveLength(4)
    expect(featuredProjects.every((p) => p.featured)).toBe(true)
  })

  it('orders Old School projects for the 12-column file box', () => {
    expect(FILE_BOX_TAB_COLUMNS).toBe(12)
    expect(oldSchoolProjects).toHaveLength(10)
    expect(oldSchoolProjects.every((p) => !p.featured)).toBe(true)
    expect(oldSchoolProjects.map((p) => p.tabLabel)).toEqual([
      'Automated Education',
      'Depth of Perception',
      'Fixed Fove',
      'Super bowl',
      'Marble game',
      'ice cream maker',
      'spreadsheet',
      'simon game',
      'social media',
      'todo list',
    ])
    expect(MINI_GAME_TAB_LABEL).toBe('mini game')
    // Dropped from the box (not on Seojun’s ordered list).
    expect(oldSchoolProjects.some((p) => p.id === 'android-draw')).toBe(false)
  })

  it('gives every Old School project a legacy image path', () => {
    expect(oldSchoolProjects.every((p) => p.image.startsWith('/projects/'))).toBe(
      true,
    )
  })

  it('includes the approved featured names', () => {
    const names = featuredProjects.map((p) => p.name)
    expect(names).toEqual(
      expect.arrayContaining([
        'Pantry Helper',
        'MusicMate by Dasoni',
        'Pixel Drawer',
        'VR FireStrike',
      ]),
    )
  })
})
