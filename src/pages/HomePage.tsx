import { useOutletContext } from 'react-router-dom'
import { AegisNote } from '../components/AegisNote'
import { Seo } from '../components/Seo'
import { StickyNote } from '../components/StickyNote'
import { observepointStickyLines } from '../data/experience'

type Ctx = { muted: boolean }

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
      <p className="desk-kicker">Peel &amp; unfold desk</p>
      <h1 className="page-title">Seojun Chung</h1>
      <div className="desk-grid home-grid">
        <StickyNote title="Seojun Chung" tone="yellow" tilt={-3} size="md">
          <p>Software engineer at ObservePoint.</p>
        </StickyNote>

        <StickyNote title="ObservePoint" tone="pink" tilt={2} size="lg">
          <p>Special Projects for now · Pleasant Grove / remote.</p>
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
              LinkedIn
            </a>
            <a
              className="chip"
              href="https://github.com/seojungood"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a className="chip" href="mailto:seojungood@gmail.com">
              Email
            </a>
            <a className="chip" href="/docs/Resume.pdf" target="_blank" rel="noreferrer">
              CV
            </a>
          </div>
        </StickyNote>

        <AegisNote muted={muted} />
      </div>
    </main>
  )
}
