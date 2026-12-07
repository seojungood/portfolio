import { NavLink, Outlet } from 'react-router-dom'
import { useMute, playPeel } from '../hooks/useMute'
import { useTheme } from '../hooks/useTheme'

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <path
        d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        d="M20 14.5A8.5 8.5 0 0 1 9.5 4 7 7 0 1 0 20 14.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

function SpeakerOnIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path d="M4 9v6h3.5L12 19V5L7.5 9H4Z" fill="currentColor" />
      <path
        d="M15.5 8.5a4.5 4.5 0 0 1 0 7M17.8 6.2a7.5 7.5 0 0 1 0 11.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function SpeakerOffIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path d="M4 9v6h3.5L12 19V5L7.5 9H4Z" fill="currentColor" />
      <path
        d="M16 9.5 20.5 14M20.5 9.5 16 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SiteChrome() {
  const { theme, toggle: toggleTheme } = useTheme()
  const { muted, toggle: toggleMute } = useMute()
  const isDark = theme === 'dark'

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
            className="chip-btn icon-btn"
            onClick={() => {
              toggleTheme()
              playPeel(muted)
            }}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to day desk' : 'Switch to night desk'}
            title={isDark ? 'Day desk' : 'Night desk'}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            className="chip-btn icon-btn"
            onClick={toggleMute}
            aria-pressed={muted}
            aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
            title={muted ? 'Sound off' : 'Sound on'}
          >
            {muted ? <SpeakerOffIcon /> : <SpeakerOnIcon />}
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
