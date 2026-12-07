import { useOutletContext } from 'react-router-dom'
import { AegisNote } from '../components/AegisNote'
import { Seo } from '../components/Seo'
import { StickyNote } from '../components/StickyNote'
import { observepointStickyLines } from '../data/experience'

type Ctx = { muted: boolean }

function LinkIcon({ name }: { name: 'linkedin' | 'github' | 'email' | 'cv' }) {
  const common = {
    width: 14,
    height: 14,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    focusable: false as const,
    className: 'chip-icon',
  }

  if (name === 'linkedin') {
    return (
      <svg {...common}>
        <path d="M6.5 9.5V18M6.5 6.2v.2M10.5 18v-5.2c0-1.4.7-2.3 2-2.3s2 .9 2 2.3V18M17.5 18v-5.8c0-2.4-1.3-3.7-3.4-3.7-1.1 0-2 .5-2.5 1.2" />
        <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
      </svg>
    )
  }

  if (name === 'github') {
    return (
      <svg {...common}>
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.6a5 5 0 0 0-1.4-3.5 4.7 4.7 0 0 0-.1-3.5S22.5 2.2 20 3.8a12 12 0 0 0-6.5 0C11 2.2 9.3 1.7 9.3 1.7a4.7 4.7 0 0 0-.1 3.5 5 5 0 0 0-1.4 3.5c0 5.1 3.1 6.3 6.1 6.6a3.4 3.4 0 0 0-.9 2.6V21" />
      </svg>
    )
  }

  if (name === 'email') {
    return (
      <svg {...common}>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m4.5 7.5 7.5 6 7.5-6" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <path d="M7 3.5h7.5L19.5 8v12.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z" />
      <path d="M14.5 3.5V8h4.5M8.5 12.5h7M8.5 16h7" />
    </svg>
  )
}

export function HomePage() {
  const { muted } = useOutletContext<Ctx>()

  return (
    <main id="main" className="desk-page">
      <Seo
        title="Seojun Chung — Home"
        description="Software engineer. Sticky-note desk portfolio featuring AegisGate, an open-core Go security gateway."
        path="/"
      />
      <div className="desk-surface" aria-hidden="true" />
      <div className="lamp-glow" aria-hidden="true" />
      <h1 className="page-title">Seojun Chung</h1>
      <div className="desk-grid home-grid">
        {/* Intro note: no title — name lives only in the page heading. Soft green so ObservePoint owns brand yellow. */}
        <StickyNote tone="green" tilt={-3} size="md">
          <p>Software engineer at ObservePoint.</p>
        </StickyNote>

        <StickyNote title="ObservePoint" tone="yellow" tilt={2} size="md">
          <p>Help users govern their websites from behind the scenes.</p>
          {observepointStickyLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <div className="chip-row">
            <a
              className="chip"
              href="https://www.observepoint.com/"
              target="_blank"
              rel="noreferrer"
            >
              Company site
            </a>
          </div>
        </StickyNote>

        <StickyNote title="Find me" tone="blue" tilt={-4} className="contact-note" size="sm">
          <div className="chip-row">
            <a
              className="chip"
              href="https://www.linkedin.com/in/seojun-chung-aa3067252/"
              target="_blank"
              rel="noreferrer"
            >
              <LinkIcon name="linkedin" />
              LinkedIn
            </a>
            <a
              className="chip"
              href="https://github.com/seojungood"
              target="_blank"
              rel="noreferrer"
            >
              <LinkIcon name="github" />
              GitHub
            </a>
            <a className="chip" href="mailto:seojungood@gmail.com">
              <LinkIcon name="email" />
              Email
            </a>
            <a className="chip" href="/docs/Resume.pdf" target="_blank" rel="noreferrer">
              <LinkIcon name="cv" />
              CV
            </a>
          </div>
        </StickyNote>

        <AegisNote muted={muted} />
      </div>
    </main>
  )
}
