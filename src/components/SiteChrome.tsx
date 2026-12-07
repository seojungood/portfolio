import { NavLink, Outlet } from 'react-router-dom'
import { useMute, playPeel } from '../hooks/useMute'
import { useTheme } from '../hooks/useTheme'

export function SiteChrome() {
  const { theme, toggle: toggleTheme } = useTheme()
  const { muted, toggle: toggleMute } = useMute()

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <nav className="nav" aria-label="Primary">
          <NavLink to="/" end onClick={() => playPeel(muted)}>
            Home
          </NavLink>
          <NavLink to="/projects" onClick={() => playPeel(muted)}>
            Past Projects
          </NavLink>
          <NavLink to="/about" onClick={() => playPeel(muted)}>
            About
          </NavLink>
        </nav>
        <div className="controls">
          <button
            type="button"
            className="chip-btn"
            onClick={() => {
              toggleTheme()
              playPeel(muted)
            }}
            aria-pressed={theme === 'dark'}
          >
            {theme === 'dark' ? 'Day desk' : 'Night desk'}
          </button>
          <button
            type="button"
            className="chip-btn"
            onClick={toggleMute}
            aria-pressed={muted}
          >
            {muted ? 'Sound off' : 'Sound on'}
          </button>
        </div>
      </header>
      <Outlet context={{ muted }} />
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Seojun Chung</p>
        <p>
          <a href="/docs/Resume.pdf" target="_blank" rel="noreferrer">
            Résumé (PDF)
          </a>
        </p>
      </footer>
    </div>
  )
}
