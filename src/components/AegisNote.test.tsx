import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AEGIS_QUICK_START, AegisNote } from './AegisNote'

describe('AegisNote', () => {
  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('shows a primary GitHub CTA and a copyable README quick-start one-liner', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.assign(navigator, { clipboard: { writeText } })

    render(<AegisNote muted />)

    const github = screen.getByRole('link', { name: 'View on GitHub' })
    expect(github).toHaveAttribute('href', 'https://github.com/seojungood/aegis-gate')
    expect(github).toHaveClass('chip-primary')
    expect(github).toHaveAttribute('rel', 'noopener noreferrer')

    expect(screen.getByText(AEGIS_QUICK_START)).toBeInTheDocument()
    expect(AEGIS_QUICK_START).toBe(
      './bin/aegis proxy --upstream http://127.0.0.1:9000 --redis localhost:6379',
    )

    const copy = screen.getByRole('button', { name: 'Copy quick start command' })
    fireEvent.click(copy)
    expect(writeText).toHaveBeenCalledWith(AEGIS_QUICK_START)
    expect(await screen.findByRole('button', { name: 'Copy quick start command' })).toHaveTextContent(
      'Copied',
    )
  })

  it('shows side-by-side recordings, stampede chart numbers, and Grafana still when flipped', () => {
    render(<AegisNote muted />)

    fireEvent.click(screen.getByRole('button', { name: 'Flip note' }))

    const compare = screen.getByRole('group', { name: 'RLS check before and after' })
    const panels = within(compare).getAllByRole('figure')
    expect(panels).toHaveLength(2)
    expect(within(panels[0]).getByText('Before')).toBeInTheDocument()
    expect(within(panels[1]).getByText('After')).toBeInTheDocument()
    expect(document.querySelector('a[href$=".cast"]')).toBeNull()

    expect(screen.getAllByText('5049').length).toBeGreaterThan(0)
    expect(screen.getAllByText('705').length).toBeGreaterThan(0)
    expect(screen.getAllByText(/86\.0%/).length).toBeGreaterThan(0)

    const grafana = screen.getByRole('img', {
      name: /Grafana AegisGate dashboard during stampede/i,
    })
    expect(grafana).toHaveAttribute('src', '/aegis/grafana-stampede-saved-upstream.webp')

    expect(screen.getByRole('link', { name: 'View on GitHub' })).toBeInTheDocument()
  })
})
