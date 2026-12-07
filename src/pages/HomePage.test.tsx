import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { MemoryRouter, Outlet, Route, Routes } from 'react-router-dom'
import { HomePage } from './HomePage'

function renderHome() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route element={<Outlet context={{ muted: true }} />}>
          <Route path="/" element={<HomePage />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('HomePage intro sticky', () => {
  afterEach(() => {
    cleanup()
  })

  it('shows Software Engineer in sticky-title style and does not repeat the ObservePoint blurb', () => {
    renderHome()

    expect(screen.getByRole('heading', { level: 1, name: 'Seojun Chung' })).toBeInTheDocument()

    const roleHeading = screen.getByRole('heading', { name: 'Software Engineer' })
    expect(roleHeading).toHaveClass('sticky-title')
    expect(roleHeading.tagName).toBe('H2')

    const observeHeading = screen.getByRole('heading', { name: 'ObservePoint' })
    expect(observeHeading).toHaveClass('sticky-title')

    expect(screen.queryByText(/Software engineer at ObservePoint/i)).not.toBeInTheDocument()

    const introNote = roleHeading.closest('.sticky-note')
    expect(introNote).toHaveClass('tone-green')
    expect(within(introNote as HTMLElement).queryByRole('paragraph')).not.toBeInTheDocument()
  })
})
