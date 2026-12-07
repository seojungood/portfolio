import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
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
  beforeEach(() => {
    vi.useFakeTimers()
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })
  })

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it('places tabs on a 12-column grid with mini game last and a spare slot', () => {
    render(<FileBox projects={oldSchoolProjects} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const folders = [...document.querySelectorAll('.file-folder')]
    expect(folders).toHaveLength(11)
    expect(FILE_BOX_TAB_COLUMNS).toBe(12)
    expect(document.querySelector('.file-tab-spare')).not.toBeNull()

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

    folders.forEach((folder, i) => {
      expect((folder as HTMLElement).style.getPropertyValue('--tab-slot')).toBe(String(i))
    })
  })

  it('keeps folders behind the front wall and omits the end-panel face', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    expect(document.querySelector('.file-crate-face')).toBeNull()
    expect(document.querySelector('.file-crate-handle')).toBeNull()
    expect(document.querySelector('.file-crate-front')).not.toBeNull()
    expect(document.querySelector('.file-stack')).not.toBeNull()

    const tab = screen.getByRole('button', { name: 'simon game' })
    fireEvent.pointerEnter(tab)
    expect(tab.closest('.file-folder')).toHaveClass('is-lifted')
    // Front wall remains in the tree in front of the stack for all lift states.
    expect(document.querySelector('.file-crate-front')).not.toBeNull()
  })

  it('lifts fully before revealing details on open', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const tab = screen.getByRole('button', { name: 'simon game' })
    fireEvent.click(tab)

    const folder = tab.closest('.file-folder')
    expect(folder).toHaveClass('is-lifted')
    expect(folder).not.toHaveClass('is-revealed')
    expect(tab).toHaveAttribute('aria-expanded', 'true')

    const panel = document.getElementById(tab.getAttribute('aria-controls')!)
    expect(panel).toHaveAttribute('hidden')

    act(() => {
      vi.advanceTimersByTime(420)
    })

    expect(folder).toHaveClass('is-revealed')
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

    const simon = screen.getByRole('button', { name: 'simon game' })
    const todo = screen.getByRole('button', { name: 'todo list' })

    fireEvent.click(simon)
    act(() => {
      vi.advanceTimersByTime(420)
    })
    expect(simon).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(todo)
    act(() => {
      vi.advanceTimersByTime(420)
    })
    expect(todo).toHaveAttribute('aria-expanded', 'true')
    expect(simon).toHaveAttribute('aria-expanded', 'false')
  })

  it('lifts only from the tab hit area, not the folder body', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const tab = screen.getByRole('button', { name: 'simon game' })
    const folder = tab.closest('.file-folder')!
    const sheet = folder.querySelector('.file-folder-sheet')!

    fireEvent.pointerEnter(sheet)
    expect(folder).not.toHaveClass('is-lifted')

    fireEvent.pointerEnter(tab)
    expect(folder).toHaveClass('is-lifted')
    expect(folder).not.toHaveClass('is-revealed')

    act(() => {
      vi.advanceTimersByTime(420)
    })
    expect(folder).toHaveClass('is-revealed')

    fireEvent.pointerLeave(tab)
    act(() => {
      vi.advanceTimersByTime(90 + 280)
    })
    expect(folder).not.toHaveClass('is-lifted')
    expect(folder).not.toHaveClass('is-revealed')
    expect(tab).toHaveAttribute('aria-expanded', 'false')
  })

  it('keeps an opened folder raised after leaving the tab', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const tab = screen.getByRole('button', { name: 'simon game' })
    const folder = tab.closest('.file-folder')!

    fireEvent.click(tab)
    act(() => {
      vi.advanceTimersByTime(420)
    })
    expect(folder).toHaveClass('is-lifted')
    expect(folder).toHaveClass('is-open')

    fireEvent.pointerLeave(tab)
    act(() => {
      vi.advanceTimersByTime(90 + 280)
    })
    expect(folder).toHaveClass('is-lifted')
    expect(folder).toHaveClass('is-open')
  })

  it('does not render a separate Old School details archive list', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    expect(screen.queryByText('Old School details')).not.toBeInTheDocument()
  })
})
