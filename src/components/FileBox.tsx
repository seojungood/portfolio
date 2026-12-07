import { useEffect, useId, useState, type CSSProperties } from 'react'
import {
  FILE_BOX_TAB_COLUMNS,
  MINI_GAME_TAB_LABEL,
  type Project,
} from '../data/projects'
import { playPeel } from '../hooks/useMute'

type Props = {
  projects: Project[]
  muted: boolean
  openFashion: () => void
}

/** Manila / forest green / muted orange-red hanging folders from the reference. */
const FOLDER_COLORS = ['#f0e2c4', '#3f6b4a', '#c45a45']

type StackItem =
  | { kind: 'fashion'; id: 'fashion'; tabLabel: string }
  | { kind: 'project'; id: string; project: Project; tabLabel: string }

export function FileBox({ projects, muted, openFashion }: Props) {
  const detailsId = useId()
  const [openId, setOpenId] = useState<string | null>(null)

  const items: StackItem[] = [
    ...projects.map((project) => ({
      kind: 'project' as const,
      id: project.id,
      project,
      tabLabel: project.tabLabel ?? project.name,
    })),
    { kind: 'fashion', id: 'fashion', tabLabel: MINI_GAME_TAB_LABEL },
  ]

  const openItem = items.find((item) => item.id === openId) ?? null

  useEffect(() => {
    if (!openId) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpenId(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openId])

  function selectItem(item: StackItem) {
    if (item.kind === 'fashion') {
      setOpenId((current) => (current === 'fashion' ? null : 'fashion'))
      openFashion()
      playPeel(muted)
      return
    }
    setOpenId((current) => {
      const next = current === item.id ? null : item.id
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

          <div
            className="file-stack"
            role="list"
            style={
              {
                '--stack-count': items.length,
                '--tab-columns': FILE_BOX_TAB_COLUMNS,
              } as CSSProperties
            }
          >
            {items.map((item, i) => {
              const tone = i % 3
              const expanded = openId === item.id
              const style = {
                '--folder': FOLDER_COLORS[tone],
                '--stack-i': i,
                '--tab-slot': i,
              } as CSSProperties

              return (
                <div key={item.id} className="file-slot" role="listitem" style={style}>
                  {/*
                    Button stays in the resting tab slot (stable hover/focus/click).
                    .file-folder-lift is the visual tab+sheet and translates on hover.
                  */}
                  <button
                    type="button"
                    className={`file-folder tone-${tone}${expanded ? ' is-open' : ''}${item.kind === 'fashion' ? ' playable' : ''}`}
                    aria-label={item.tabLabel}
                    aria-expanded={expanded}
                    aria-controls={detailsId}
                    onClick={() => selectItem(item)}
                  >
                    <span className="file-folder-lift">
                      <span className="file-folder-tab">
                        <span className="file-folder-tab-window">{item.tabLabel}</span>
                      </span>
                      <span className="file-folder-sheet">
                        {item.kind === 'project' ? (
                          <img
                            className="file-folder-thumb"
                            src={item.project.image}
                            alt=""
                            width={160}
                            height={100}
                            loading="lazy"
                          />
                        ) : null}
                      </span>
                    </span>
                  </button>
                </div>
              )
            })}

            <div
              className="file-tab-spare"
              aria-hidden="true"
              style={{ '--tab-slot': FILE_BOX_TAB_COLUMNS - 1 } as CSSProperties}
            />
          </div>

          <div className="file-crate-front" aria-hidden="true">
            <span className="file-crate-front-lip" />
          </div>
        </div>
      </div>

      <div
        id={detailsId}
        className={`file-details${openItem ? ' has-selection' : ''}`}
        aria-live="polite"
      >
        {!openItem ? (
          <p className="file-details-prompt">Pick a folder to see details.</p>
        ) : openItem.kind === 'fashion' ? (
          <div className="file-details-body">
            <strong>Old Portfolio Mini Game</strong>
            <p>Fashion show dress-up from the old portfolio.</p>
          </div>
        ) : (
          <div className="file-details-body">
            <img
              className="file-details-thumb"
              src={openItem.project.image}
              alt=""
              width={200}
              height={120}
              loading="lazy"
            />
            <div className="file-details-copy">
              <strong>{openItem.project.name}</strong>
              <p>{openItem.project.summary}</p>
              <p className="file-folder-meta">
                <strong>Skills:</strong> {openItem.project.skills}
              </p>
              <div className="chip-row">
                {openItem.project.links.map((l) => (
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
        )}
      </div>
    </details>
  )
}
