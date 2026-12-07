import { useId, useState, type CSSProperties } from 'react'
import type { Project } from '../data/projects'
import { playPeel } from '../hooks/useMute'

type Props = {
  projects: Project[]
  muted: boolean
  openFashion: () => void
}

/** Manila / forest green / muted orange-red hanging folders from the reference. */
const FOLDER_COLORS = ['#f0e2c4', '#3f6b4a', '#c45a45']
const TAB_SLOTS = ['start', 'center', 'end'] as const

export function FileBox({ projects, muted, openFashion }: Props) {
  const baseId = useId()
  const [openId, setOpenId] = useState<string | null>(null)

  function toggleProject(id: string) {
    setOpenId((current) => {
      const next = current === id ? null : id
      if (next) playPeel(muted)
      return next
    })
  }

  return (
    <details
      className="file-box"
      onToggle={(e) => {
        if ((e.target as HTMLDetailsElement).open) playPeel(muted)
      }}
    >
      <summary className="file-box-summary">
        <span className="file-box-summary-label">Old School Projects</span>
        <span className="file-box-summary-hint" aria-hidden="true">
          ▾
        </span>
      </summary>

      <div className="file-crate">
        <div className="file-crate-side" aria-hidden="true">
          <span className="file-crate-rivet" />
          <span className="file-crate-rivet" />
          <span className="file-crate-rivet" />
          <span className="file-crate-rivet" />
        </div>

        <div className="file-crate-body">
          <div className="file-crate-rail" aria-hidden="true" />
          <div className="file-crate-flap" aria-hidden="true">
            <span className="file-crate-rivet" />
            <span className="file-crate-rivet" />
            <span className="file-crate-rivet" />
            <span className="file-crate-rivet" />
          </div>

          <div className="file-crate-face" aria-hidden="true">
            <span className="file-crate-handle" />
            <span className="file-crate-rivet face-a" />
            <span className="file-crate-rivet face-b" />
            <span className="file-crate-rivet face-c" />
            <span className="file-crate-rivet face-d" />
          </div>

          <div className="file-crate-tray" role="list">
            <div
              className={`file-folder tone-0 tab-${TAB_SLOTS[0]} playable`}
              role="listitem"
              style={{ '--folder': FOLDER_COLORS[0] } as CSSProperties}
            >
              <button
                type="button"
                className="file-folder-toggle"
                onClick={openFashion}
              >
                <span className="file-folder-tab">
                  <span className="file-folder-tab-window">Mini Game</span>
                </span>
                <span className="file-folder-body">
                  <strong>Old Portfolio Mini Game</strong>
                  <span className="file-folder-meta">Fashion show dress-up</span>
                </span>
              </button>
            </div>

            {projects.map((p, i) => {
              const tone = (i + 1) % 3
              const slot = TAB_SLOTS[(i + 1) % TAB_SLOTS.length]
              const expanded = openId === p.id
              const panelId = `${baseId}-${p.id}`
              return (
                <div
                  key={p.id}
                  className={`file-folder tone-${tone} tab-${slot}${expanded ? ' is-open' : ''}`}
                  role="listitem"
                  style={{ '--folder': FOLDER_COLORS[tone] } as CSSProperties}
                >
                  <button
                    type="button"
                    className="file-folder-toggle"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => toggleProject(p.id)}
                  >
                    <span className="file-folder-tab">
                      <span className="file-folder-tab-window">{shortTab(p.name)}</span>
                    </span>
                    <span className="file-folder-body">
                      <img
                        className="file-folder-thumb"
                        src={p.image}
                        alt=""
                        width={160}
                        height={100}
                        loading="lazy"
                      />
                      <strong>{p.name}</strong>
                      <span className="file-folder-meta">{p.skills}</span>
                    </span>
                  </button>
                  <div
                    id={panelId}
                    className="file-folder-panel"
                    hidden={!expanded}
                  >
                    <p>{p.summary}</p>
                    <p className="file-folder-meta">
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
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </details>
  )
}

function shortTab(name: string) {
  const clean = name.replace(/^Unity — /, '').replace(/^Android /, '')
  return clean.length > 14 ? `${clean.slice(0, 12)}…` : clean
}
