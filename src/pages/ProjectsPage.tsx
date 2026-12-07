import { useEffect, useState } from 'react'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import { FashionShow } from '../components/FashionShow'
import { Seo } from '../components/Seo'
import { Shoebox } from '../components/Shoebox'
import { StickyNote } from '../components/StickyNote'
import { featuredProjects, oldSchoolProjects } from '../data/projects'
import { playPeel } from '../hooks/useMute'

type Ctx = { muted: boolean }

export function ProjectsPage() {
  const { muted } = useOutletContext<Ctx>()
  const [showFashion, setShowFashion] = useState(false)
  const [params] = useSearchParams()

  useEffect(() => {
    if (params.get('fit')) setShowFashion(true)
  }, [params])

  return (
    <main id="main" className="desk-page">
      <Seo
        title="Past Projects — Seojun Chung"
        description="Featured projects and an Old School Projects shoebox from Seojun Chung’s portfolio."
        path="/projects"
      />
      <div className="desk-surface" aria-hidden="true" />
      <div className="lamp-glow" aria-hidden="true" />
      <p className="desk-kicker">Past projects</p>
      <h1 className="page-title">Featured notes</h1>
      <div className="desk-grid projects-grid">
        {featuredProjects.map((p, i) => (
          <StickyNote
            key={p.id}
            title={p.name}
            tone={(['green', 'amber', 'pink', 'blue'] as const)[i % 4]}
            tilt={[-2, 3, -1, 2][i % 4]}
          >
            <img className="project-thumb" src={p.image} alt="" width={320} height={200} loading="lazy" />
            <p>{p.summary}</p>
            <p className="skills-line">
              <strong>Skills:</strong> {p.skills}
            </p>
            <div className="chip-row">
              {p.links.map((l) => (
                <a
                  key={l.href + l.label}
                  className="chip"
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </StickyNote>
        ))}
      </div>

      <Shoebox
        projects={oldSchoolProjects}
        muted={muted}
        openFashion={() => {
          setShowFashion(true)
          playPeel(muted)
          document.getElementById('fashion-show')?.scrollIntoView({ behavior: 'smooth' })
        }}
      />

      <div id="fashion-show" className="fashion-anchor">
        {showFashion ? (
          <FashionShow muted={muted} />
        ) : (
          <p>
            <button
              type="button"
              className="chip"
              onClick={() => {
                setShowFashion(true)
                playPeel(muted)
              }}
            >
              Open fashion show game
            </button>
          </p>
        )}
      </div>

      <section className="archive-list" aria-label="Old School project details">
        <h2 className="page-title">Shoebox details</h2>
        {oldSchoolProjects.map((p) => (
          <article key={p.id} id={p.id} className="archive-item">
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <p className="skills-line">{p.skills}</p>
            <div className="chip-row">
              {p.links.map((l) => (
                <a
                  key={l.href + l.label}
                  className="chip"
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}
