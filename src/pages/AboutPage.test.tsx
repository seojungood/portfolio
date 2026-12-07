import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { AboutPage } from './AboutPage'
import { timeline } from '../data/experience'

describe('AboutPage timeline layout', () => {
  afterEach(() => {
    cleanup()
  })

  it('alternates timeline entries left then right along the center line', () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>,
    )

    const items = [...document.querySelectorAll('.timeline-item')]
    expect(items.length).toBe(timeline.length)
    expect(items.length).toBeGreaterThan(1)

    items.forEach((item, index) => {
      if (index % 2 === 0) {
        expect(item).toHaveClass('side-left')
        expect(item).not.toHaveClass('side-right')
      } else {
        expect(item).toHaveClass('side-right')
        expect(item).not.toHaveClass('side-left')
      }
    })

    expect(screen.getByRole('heading', { level: 2, name: 'Timeline' })).toBeInTheDocument()
    expect(document.querySelector('.timeline')).not.toBeNull()
  })

  it('shows Bayonne with the Basically NYC clarification', () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>,
    )

    expect(
      screen.getByText('Bayonne, NJ (Basically NYC) · Software Engineer'),
    ).toBeInTheDocument()
    expect(screen.queryByText(/^Bayonne, NJ · Software Engineer$/)).not.toBeInTheDocument()
  })
})
