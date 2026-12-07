import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { FileBox } from './FileBox'
import type { Project } from '../data/projects'

vi.mock('../hooks/useMute', () => ({
  playPeel: vi.fn(),
}))

const sample: Project[] = [
  {
    id: 'simon',
    name: 'Simon Game',
    summary: 'Classic memory game in Qt/C++.',
    skills: 'Qt Creator, C++',
    image: '/projects/simon.webp',
    featured: false,
    links: [{ label: 'Demo', href: 'https://youtu.be/xqcWQGgMkao' }],
  },
]

describe('FileBox', () => {
  afterEach(() => {
    cleanup()
  })

  it('expands a folder in place with description and links', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)

    const summary = screen.getByText('Old School Projects')
    fireEvent.click(summary)

    const toggle = screen.getByRole('button', { name: /Simon Game/i })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    const panelId = toggle.getAttribute('aria-controls')
    expect(panelId).toBeTruthy()
    const panel = document.getElementById(panelId!)
    expect(panel).not.toBeNull()
    expect(panel).not.toHaveAttribute('hidden')
    expect(within(panel!).getByText(/Classic memory game/i)).toBeInTheDocument()
    expect(within(panel!).getByRole('link', { name: 'Demo' })).toHaveAttribute(
      'href',
      'https://youtu.be/xqcWQGgMkao',
    )
  })

  it('does not render a separate Old School details archive list', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    expect(screen.queryByText('Old School details')).not.toBeInTheDocument()
  })
})
