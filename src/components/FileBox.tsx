import type { CSSProperties } from 'react'
import type { Project } from '../data/projects'
import { playPeel } from '../hooks/useMute'

type Props = {
  projects: Project[]
  muted: boolean
  openFashion: () => void
}

const TAB_COLORS = ['#f3d9a4', '#e8c4b8', '#c9d7e8', '#d4e2c4', '#e6d4f0', '#f0e0b8']

export function FileBox({ projects, muted, openFashion }: Props) {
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
      <div className="file-box-shell">
        <div className="file-box-rim" aria-hidden="true" />
        <div className="file-box-tray" role="list">
          <button
            type="button"
            className="file-folder playable"
            role="listitem"
            onClick={openFashion}
            style={{ '--tab': TAB_COLORS[0] } as CSSProperties}
          >
            <span className="file-folder-tab">Mini Game</span>
            <span className="file-folder-body">
              <strong>Old Portfolio Mini Game</strong>
              <span className="file-folder-meta">Fashion show dress-up</span>
            </span>
          </button>
          {projects.map((p, i) => (
            <a
              key={p.id}
              className="file-folder"
              role="listitem"
              href={`#${p.id}`}
              style={
                {
                  '--tab': TAB_COLORS[(i + 1) % TAB_COLORS.length],
                } as CSSProperties
              }
            >
              <span className="file-folder-tab">{shortTab(p.name)}</span>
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
          ))}
        </div>
      </div>
    </details>
  )
}

function shortTab(name: string) {
  const clean = name.replace(/^Unity — /, '').replace(/^Android /, '')
  return clean.length > 14 ? `${clean.slice(0, 12)}…` : clean
}
