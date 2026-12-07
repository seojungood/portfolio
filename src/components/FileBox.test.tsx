import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { FileBox } from './FileBox'
import {
  FILE_BOX_TAB_COLUMNS,
  MINI_GAME_TAB_LABEL,
  oldSchoolProjects,
  type Project,
} from '../data/projects'

vi.mock('../hooks/useMute', () => ({
  playPeel: vi.fn(),
}))

const sample: Project[] = [
  {
    id: 'simon',
    name: 'Simon Game',
    tabLabel: 'simon game',
    summary: 'Classic memory game in Qt/C++.',
    skills: 'Qt Creator, C++',
    image: '/projects/simon.webp',
    featured: false,
    links: [{ label: 'Demo', href: 'https://youtu.be/xqcWQGgMkao' }],
  },
  {
    id: 'todolist',
    name: 'Todo List (Next.js)',
    tabLabel: 'todo list',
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

  it('places folder buttons on a 12-column grid with mini game last and a spare slot', () => {
    render(<FileBox projects={oldSchoolProjects} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const folders = [...document.querySelectorAll('.file-folder')]
    expect(folders).toHaveLength(11)
    expect(FILE_BOX_TAB_COLUMNS).toBe(12)
    expect(document.querySelector('.file-tab-spare')).not.toBeNull()
    expect(document.querySelector('.file-folder-hit')).toBeNull()
    expect(document.querySelector('.file-details')).not.toBeNull()

    const labels = folders.map((folder) =>
      folder.querySelector('.file-folder-tab-window')?.textContent,
    )
    expect(labels).toEqual([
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
      MINI_GAME_TAB_LABEL,
    ])
  })

  it('keeps folders behind the front wall and omits the end-panel face', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    expect(document.querySelector('.file-crate-face')).toBeNull()
    expect(document.querySelector('.file-crate-front')).not.toBeNull()
  })

  it('opens project details in the fixed panel below the box', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const panel = document.querySelector('.file-details')!
    expect(within(panel as HTMLElement).getByText(/Pick a folder/i)).toBeInTheDocument()

    const simon = screen.getByRole('button', { name: 'simon game' })
    expect(simon).toHaveAttribute('aria-expanded', 'false')
    expect(simon).toHaveAttribute('aria-controls', panel.id)

    fireEvent.click(simon)
    expect(simon).toHaveAttribute('aria-expanded', 'true')
    expect(simon).toHaveClass('is-open')
    expect(within(panel as HTMLElement).getByText(/Classic memory game/i)).toBeInTheDocument()
    expect(within(panel as HTMLElement).getByRole('link', { name: 'Demo' })).toHaveAttribute(
      'href',
      'https://youtu.be/xqcWQGgMkao',
    )
  })

  it('keeps only one folder open and closes on Escape', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const simon = screen.getByRole('button', { name: 'simon game' })
    const todo = screen.getByRole('button', { name: 'todo list' })

    fireEvent.click(simon)
    expect(simon).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(todo)
    expect(todo).toHaveAttribute('aria-expanded', 'true')
    expect(simon).toHaveAttribute('aria-expanded', 'false')

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(todo).toHaveAttribute('aria-expanded', 'false')
  })

  it('does not render a separate Old School details archive list', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    expect(screen.queryByText('Old School details')).not.toBeInTheDocument()
  })
})
