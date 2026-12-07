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
    tabLabel: 'Simon Game',
    summary: 'Classic memory game in Qt/C++.',
    skills: 'Qt Creator, C++',
    image: '/projects/simon.webp',
    featured: false,
    links: [{ label: 'Demo', href: 'https://youtu.be/xqcWQGgMkao' }],
  },
  {
    id: 'todolist',
    name: 'Todo List (Next.js)',
    tabLabel: 'Todo List',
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

  it('places Title Case tabs across the full 11-column row', () => {
    render(<FileBox projects={oldSchoolProjects} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const folders = [...document.querySelectorAll('.file-folder')]
    expect(folders).toHaveLength(11)
    expect(FILE_BOX_TAB_COLUMNS).toBe(11)
    expect(document.querySelector('.file-tab-spare')).toBeNull()
    expect(document.querySelector('.file-crate-front')).not.toBeNull()
    expect(document.querySelector('.file-crate-face')).toBeNull()
    expect(document.querySelectorAll('.file-folder-thumb')).toHaveLength(0)
    expect(document.querySelectorAll('.file-folder-sheet img')).toHaveLength(0)

    const labels = folders.map((folder) =>
      folder.querySelector('.file-folder-tab-window')?.textContent,
    )
    expect(labels).toEqual([
      'Automated Education',
      'Depth of Perception',
      'Fixed Fove',
      'Super Bowl',
      'Marble Game',
      'Ice Cream Maker',
      'Spreadsheet',
      'Simon Game',
      'Social Media',
      'Todo List',
      MINI_GAME_TAB_LABEL,
    ])

    folders.forEach((folder, i) => {
      expect((folder as HTMLElement).style.getPropertyValue('--tab-slot')).toBe(String(i))
    })
  })

  it('opens a folder-shaped dialog with contained image and X close on the tab', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const tab = screen.getByRole('button', { name: 'Simon Game' })
    expect(tab).toHaveAttribute('aria-haspopup', 'dialog')
    fireEvent.click(tab)

    expect(tab).toHaveAttribute('aria-expanded', 'true')
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveClass('file-dialog')
    expect(dialog.querySelector('.file-dialog-tab')).not.toBeNull()
    expect(dialog.querySelector('.file-dialog-sheet')).not.toBeNull()
    expect(dialog.querySelector('.file-dialog-body')).not.toBeNull()

    const heading = within(dialog).getByRole('heading', { name: 'Simon Game' })
    expect(heading).toBeInTheDocument()
    expect(heading.closest('.file-dialog-tab')).not.toBeNull()

    const close = within(dialog).getByRole('button', { name: 'Close' })
    expect(close).toHaveAttribute('aria-label', 'Close')
    expect(close.textContent).toContain('×')
    expect(close.closest('.file-dialog-tab')).not.toBeNull()

    const thumb = dialog.querySelector('img.file-dialog-thumb')
    expect(thumb).not.toBeNull()
    expect(thumb).toHaveAttribute('src', '/projects/simon.webp')

    expect(within(dialog).getByText(/Classic memory game/i)).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: 'Demo' })).toHaveAttribute(
      'href',
      'https://youtu.be/xqcWQGgMkao',
    )

    const folder = tab.closest('.file-folder')
    expect(folder).not.toHaveClass('is-lifted')
    expect(folder).not.toHaveClass('is-revealed')
    expect(folder?.querySelector('img')).toBeNull()
  })

  it('closes the dialog on Escape, Close, and backdrop click, restoring focus', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const tab = screen.getByRole('button', { name: 'Simon Game' })
    tab.focus()
    fireEvent.click(tab)
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.activeElement).toBe(tab)

    fireEvent.click(tab)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.activeElement).toBe(tab)

    fireEvent.click(tab)
    fireEvent.click(document.querySelector('.file-dialog-backdrop')!)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.activeElement).toBe(tab)
  })

  it('keeps only one project dialog open at a time', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    const simon = screen.getByRole('button', { name: 'Simon Game' })
    const todo = screen.getByRole('button', { name: 'Todo List' })

    fireEvent.click(simon)
    expect(simon).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('heading', { name: 'Simon Game' })).toBeInTheDocument()

    fireEvent.click(todo)
    expect(todo).toHaveAttribute('aria-expanded', 'true')
    expect(simon).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('heading', { name: 'Todo List' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Simon Game' })).not.toBeInTheDocument()
  })

  it('opens fashion details and can launch the mini game', () => {
    const openFashion = vi.fn()
    render(<FileBox projects={sample} muted openFashion={openFashion} />)
    fireEvent.click(screen.getByText('Old School Projects'))

    fireEvent.click(screen.getByRole('button', { name: MINI_GAME_TAB_LABEL }))
    const dialog = screen.getByRole('dialog')
    expect(
      within(dialog).getByRole('heading', { name: MINI_GAME_TAB_LABEL }),
    ).toBeInTheDocument()
    expect(dialog.querySelector('.file-dialog-tab')).not.toBeNull()

    fireEvent.click(within(dialog).getByRole('button', { name: 'Play mini game' }))
    expect(openFashion).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('does not render a separate Old School details archive list', () => {
    render(<FileBox projects={sample} muted openFashion={vi.fn()} />)
    expect(screen.queryByText('Old School details')).not.toBeInTheDocument()
  })
})
