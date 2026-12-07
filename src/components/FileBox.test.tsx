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
  {
    id: 'todolist',
    name: 'Todo List (Next.js)',
    summary: 'Next.js + Prisma learning app.',
    skills: 'Next.js, TypeScript',
    image: '/projects/todolist.webp',
    featured: false,
    links: [{ label: 'GitHub', href: 'https://github.com/seojungood/TodoList-nextjs' }],
  },
]

describe('FileBox', () => {
  afterEach(() => {
    cleanup()
  })

  it('stacks hanging folders and opens details from the tab', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)

    fireEvent.click(screen.getByText('Old School Projects'))

    expect(document.querySelector('.file-stack')).not.toBeNull()
    expect(document.querySelectorAll('.file-folder').length).toBe(3)

    const tab = screen.getByRole('button', { name: /Simon Game/i })
    expect(tab).toHaveClass('file-folder-tab')
    expect(tab).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(tab)
    expect(tab).toHaveAttribute('aria-expanded', 'true')
    expect(tab.closest('.file-folder')).toHaveClass('is-open')

    const panel = document.getElementById(tab.getAttribute('aria-controls')!)
    expect(panel).not.toBeNull()
    expect(panel).not.toHaveAttribute('hidden')
    expect(within(panel!).getByText(/Classic memory game/i)).toBeInTheDocument()
    expect(within(panel!).getByRole('link', { name: 'Demo' })).toHaveAttribute(
      'href',
      'https://youtu.be/xqcWQGgMkao',
    )
  })

  it('keeps only one project folder open at a time', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const simon = screen.getByRole('button', { name: /Simon Game/i })
    const todo = screen.getByRole('button', { name: /Todo List/i })

    fireEvent.click(simon)
    expect(simon).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(todo)
    expect(todo).toHaveAttribute('aria-expanded', 'true')
    expect(simon).toHaveAttribute('aria-expanded', 'false')
  })

  it('does not render a separate Old School details archive list', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    expect(screen.queryByText('Old School details')).not.toBeInTheDocument()
  })
})
