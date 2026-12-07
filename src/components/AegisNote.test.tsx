import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { AegisNote } from './AegisNote'

describe('AegisNote', () => {
  afterEach(() => {
    cleanup()
  })

  it('shows side-by-side Before/After recordings with reduced-motion stills and no .cast downloads', () => {
    render(<AegisNote muted />)

    fireEvent.click(screen.getByRole('button', { name: 'Flip note' }))

    const compare = screen.getByRole('group', { name: 'RLS check before and after' })
    expect(compare).toHaveClass('aegis-compare')

    const panels = within(compare).getAllByRole('figure')
    expect(panels).toHaveLength(2)
    expect(within(panels[0]).getByText('Before')).toBeInTheDocument()
    expect(within(panels[1]).getByText('After')).toBeInTheDocument()

    const beforeImg = within(panels[0]).getByRole('img')
    const afterImg = within(panels[1]).getByRole('img')
    expect(beforeImg).toHaveAttribute('src', '/aegis/rls-demo-before-still.webp')
    expect(afterImg).toHaveAttribute('src', '/aegis/rls-demo-after-still.webp')

    const beforeSource = panels[0].querySelector('source')
    const afterSource = panels[1].querySelector('source')
    expect(beforeSource).toHaveAttribute('srcset', '/aegis/rls-demo-before.webp')
    expect(afterSource).toHaveAttribute('srcset', '/aegis/rls-demo-after.webp')
    expect(beforeSource).toHaveAttribute('media', '(prefers-reduced-motion: no-preference)')
    expect(afterSource).toHaveAttribute('media', '(prefers-reduced-motion: no-preference)')

    expect(screen.queryByRole('link', { name: /Before \.cast/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /After \.cast/i })).not.toBeInTheDocument()
    expect(document.querySelector('a[href$=".cast"]')).toBeNull()
  })
})
