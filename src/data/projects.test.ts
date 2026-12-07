import { describe, expect, it } from 'vitest'
import { featuredProjects, oldSchoolProjects } from './projects'

describe('project inventory', () => {
  it('keeps exactly four featured past projects', () => {
    expect(featuredProjects).toHaveLength(4)
    expect(featuredProjects.every((p) => p.featured)).toBe(true)
  })

  it('keeps Old School projects discoverable and non-featured', () => {
    expect(oldSchoolProjects.length).toBeGreaterThan(5)
    expect(oldSchoolProjects.every((p) => !p.featured)).toBe(true)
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
