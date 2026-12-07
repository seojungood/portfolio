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
    expect(document.querySelectorAll('.file-folder-hit')).toHaveLength(11)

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

    const hit = screen.getByRole('button', { name: 'simon game' })
    fireEvent.pointerEnter(hit)
    expect(document.querySelector('.file-folder.is-lifted')).not.toBeNull()
    expect(document.querySelector('.file-crate-front')).not.toBeNull()
  })

  it('lifts the whole folder with its tab from the fixed hit zone', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const hit = screen.getByRole('button', { name: 'simon game' })
    expect(hit).toHaveClass('file-folder-hit')

    const folder = document.querySelectorAll('.file-folder')[0]
    const sheet = folder.querySelector('.file-folder-sheet')!

    fireEvent.pointerEnter(sheet)
    expect(folder).not.toHaveClass('is-lifted')

    fireEvent.pointerEnter(hit)
    expect(folder).toHaveClass('is-lifted')
    expect(folder).not.toHaveClass('is-revealed')
    // Tab is inside the lifting folder, not the fixed hit control.
    expect(folder.querySelector('.file-folder-tab')).not.toBeNull()
    expect(hit.contains(folder.querySelector('.file-folder-tab'))).toBe(false)

    act(() => {
      vi.advanceTimersByTime(420)
    })
    expect(folder).toHaveClass('is-revealed')

    fireEvent.pointerLeave(hit)
    act(() => {
      vi.advanceTimersByTime(90 + 280)
    })
    expect(folder).not.toHaveClass('is-lifted')
    expect(folder).not.toHaveClass('is-revealed')
  })

  it('keeps crate layout classes free of lift/reveal size toggles', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const stack = document.querySelector('.file-stack')!
    const crate = document.querySelector('.file-crate')!
    expect(stack).not.toHaveClass('has-lift')
    expect(stack).not.toHaveClass('has-reveal')

    const before = {
      stackH: getComputedStyle(stack).height,
      crateH: getComputedStyle(crate).height,
    }

    const hit = screen.getByRole('button', { name: 'simon game' })
    fireEvent.pointerEnter(hit)
    act(() => {
      vi.advanceTimersByTime(420)
    })
    fireEvent.click(hit)
    act(() => {
      vi.advanceTimersByTime(420)
    })

    expect(stack).not.toHaveClass('has-lift')
    expect(stack).not.toHaveClass('has-reveal')
    expect(getComputedStyle(stack).height).toBe(before.stackH)
    expect(getComputedStyle(crate).height).toBe(before.crateH)
  })

  it('lifts fully before revealing details on open', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const hit = screen.getByRole('button', { name: 'simon game' })
    fireEvent.click(hit)

    const folder = document.querySelector('.file-folder.is-open')
    expect(folder).toHaveClass('is-lifted')
    expect(folder).not.toHaveClass('is-revealed')
    expect(hit).toHaveAttribute('aria-expanded', 'true')

    const panel = document.getElementById(hit.getAttribute('aria-controls')!)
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

  it('keeps an opened folder raised after leaving the hit zone', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const hit = screen.getByRole('button', { name: 'simon game' })
    fireEvent.click(hit)
    act(() => {
      vi.advanceTimersByTime(420)
    })
    const folder = document.querySelector('.file-folder.is-open')!
    expect(folder).toHaveClass('is-lifted')

    fireEvent.pointerLeave(hit)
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
