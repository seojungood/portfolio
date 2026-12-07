import { useState } from 'react'
import { Seo } from '../components/Seo'
import { StickyNote } from '../components/StickyNote'
import { contentGaps, courses, skills, timeline } from '../data/experience'

export function AboutPage() {
  const [openCourse, setOpenCourse] = useState<number | null>(null)

  return (
    <main id="main" className="desk-page about-page">
      <Seo
        title="About — Seojun Chung"
        description="Timeline, skills, and coursework for software engineer Seojun Chung."
        path="/about"
      />
      <p className="desk-kicker">About</p>
      <StickyNote title="Hello again" tone="yellow" tilt={-2} className="about-intro">
        <p>My name is Seojun Chung.</p>
      </StickyNote>

      <h2 className="page-title">Timeline</h2>
      <ol className="timeline">
        {timeline.map((item) => (
          <li key={item.id} className={`timeline-item kind-${item.kind}`}>
            <p className="timeline-date">{item.date}</p>
            <div className="timeline-card">
              <h3>{item.title}</h3>
              {item.subtitle ? <p className="timeline-sub">{item.subtitle}</p> : null}
              <ul>
                {item.body.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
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
        <StickyNote title="Languages" tone="blue" tilt={1}>
          <p>{skills.languages}</p>
        </StickyNote>
        <StickyNote title="Libraries & frameworks" tone="green" tilt={-2}>
          <p>{skills.frameworks}</p>
        </StickyNote>
        <StickyNote title="Databases & cloud" tone="pink" tilt={3}>
          <p>{skills.dataCloud}</p>
        </StickyNote>
        <StickyNote title="Tools" tone="amber" tilt={-1}>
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

      <section className="gaps" aria-labelledby="gaps-title">
        <h2 id="gaps-title" className="page-title">
          Content gaps for Seojun
        </h2>
        <ul>
          {contentGaps.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </section>
    </main>
  )
}
