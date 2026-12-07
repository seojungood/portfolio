import { useState } from 'react'
import { Seo } from '../components/Seo'
import { StickyNote } from '../components/StickyNote'
import { courses, skills, timeline } from '../data/experience'

export function AboutPage() {
  const [openCourse, setOpenCourse] = useState<number | null>(null)

  return (
    <main id="main" className="desk-page about-page">
      <Seo
        title="About — Seojun Chung"
        description="Timeline, skills, and coursework for software engineer Seojun Chung."
        path="/about"
      />
      <div className="desk-surface" aria-hidden="true" />
      <div className="lamp-glow" aria-hidden="true" />
      <p className="desk-kicker">About</p>
      <StickyNote title="Hello again" tone="yellow" tilt={-2} className="about-intro">
        <p>My name is Seojun Chung.</p>
        <p className="muted-line about-location">
          Bayonne, NJ (Basically NYC) · Software Engineer
        </p>
      </StickyNote>

      <h2 className="page-title">Timeline</h2>
      <ol className="timeline">
        {timeline.map((item, index) => (
          <li
            key={item.id}
            className={`timeline-item kind-${item.kind} ${index % 2 === 0 ? 'side-left' : 'side-right'}`}
          >
            <p className="timeline-date">{item.date}</p>
            <div className="timeline-card">
              <h3>{item.title}</h3>
              {item.subtitle ? <p className="timeline-sub">{item.subtitle}</p> : null}
              {item.body.length > 0 ? (
                <ul>
                  {item.body.map((b) => (
                    <li key={b.slice(0, 48)}>{b}</li>
                  ))}
                </ul>
              ) : null}
              {item.note ? <p className="transition-note">{item.note}</p> : null}
              {item.links?.length ? (
                <div className="chip-row">
                  {item.links.map((l) => (
                    <a
                      key={l.href}
                      className="chip"
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <h2 className="page-title">Skills</h2>
      <div className="desk-grid skills-grid">
        <StickyNote title="Languages" tone="blue" tilt={1} size="sm">
          <p>{skills.languages}</p>
        </StickyNote>
        <StickyNote title="Frameworks" tone="green" tilt={-2} size="sm">
          <p>{skills.frameworks}</p>
        </StickyNote>
        <StickyNote title="Cloud & data" tone="pink" tilt={3} size="sm">
          <p>{skills.dataCloud}</p>
        </StickyNote>
        <StickyNote title="Quality & security" tone="amber" tilt={-1} size="sm">
          <p>{skills.tools}</p>
        </StickyNote>
      </div>

      <h2 className="page-title">Related coursework</h2>
      <div className="course-list">
        {courses.map((c, i) => {
          const expanded = openCourse === i
          return (
            <div key={c.course} className="course">
              <h3>
                <button
                  type="button"
                  className="course-toggle"
                  aria-expanded={expanded}
                  onClick={() => setOpenCourse(expanded ? null : i)}
                >
                  <span>{c.course}</span>
                  <span aria-hidden="true">{expanded ? '−' : '+'}</span>
                </button>
              </h3>
              {expanded ? <p className="course-body">{c.description}</p> : null}
            </div>
          )
        })}
      </div>
    </main>
  )
}
