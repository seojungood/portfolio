import type { CSSProperties } from 'react'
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

type Entry =
  | { kind: 'fashion' }
  | { kind: 'project'; project: Project; index: number }

export function FileBox({ projects, muted, openFashion }: Props) {
  const entries: Entry[] = [
    { kind: 'fashion' },
    ...projects.map((project, index) => ({ kind: 'project' as const, project, index })),
  ]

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

      <div className="file-crate" aria-hidden="false">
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
            {entries.map((entry, i) => {
              const folder = FOLDER_COLORS[i % FOLDER_COLORS.length]
              const slot = TAB_SLOTS[i % TAB_SLOTS.length]
              const style = {
                '--folder': folder,
                '--tab-slot': slot,
              } as CSSProperties

              if (entry.kind === 'fashion') {
                return (
                  <button
                    key="fashion"
                    type="button"
                    className={`file-folder tone-${i % 3} tab-${slot} playable`}
                    role="listitem"
                    onClick={openFashion}
                    style={style}
                  >
                    <span className="file-folder-tab">
                      <span className="file-folder-tab-window">Mini Game</span>
                    </span>
                    <span className="file-folder-body">
                      <strong>Old Portfolio Mini Game</strong>
                      <span className="file-folder-meta">Fashion show dress-up</span>
                    </span>
                  </button>
                )
              }

              const p = entry.project
              return (
                <a
                  key={p.id}
                  className={`file-folder tone-${i % 3} tab-${slot}`}
                  role="listitem"
                  href={`#${p.id}`}
                  style={style}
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
                </a>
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
