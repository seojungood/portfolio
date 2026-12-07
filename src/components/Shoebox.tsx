import type { Project } from '../data/projects'
import { playPeel } from '../hooks/useMute'

type Props = {
  projects: Project[]
  muted: boolean
  openFashion: () => void
}

export function Shoebox({ projects, muted, openFashion }: Props) {
  return (
    <details
      className="shoebox"
      onToggle={(e) => {
        if ((e.target as HTMLDetailsElement).open) playPeel(muted)
      }}
    >
      <summary>
        <span>Old School Projects · shoebox</span>
        <span aria-hidden="true">pull</span>
      </summary>
      <div className="shoebox-tray">
        <button type="button" className="shoebox-card playable" onClick={openFashion}>
          <strong>Fashion show</strong>
          <span>Playable dress-up easter egg</span>
        </button>
        {projects.map((p) => (
          <a key={p.id} className="shoebox-card" href={`#${p.id}`}>
            <strong>{p.name}</strong>
            <span>{p.skills}</span>
          </a>
        ))}
      </div>
    </details>
  )
}
