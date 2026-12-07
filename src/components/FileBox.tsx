import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type TransitionEvent,
} from 'react'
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

const LIFT_MS = 420
const REVEAL_MS = 280
const LEAVE_GRACE_MS = 90

type StackItem =
  | { kind: 'fashion'; id: 'fashion'; tabLabel: string }
  | { kind: 'project'; id: string; project: Project; tabLabel: string }

type HoverBits = { zone: boolean; lifted: boolean }

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function FileBox({ projects, muted, openFashion }: Props) {
  const baseId = useId()
  const [openId, setOpenId] = useState<string | null>(null)
  const [liftedId, setLiftedId] = useState<string | null>(null)
  const [revealedId, setRevealedId] = useState<string | null>(null)
  const openIdRef = useRef<string | null>(null)
  const hoverRef = useRef<Record<string, HoverBits>>({})
  const leaveTimer = useRef<number | null>(null)
  const liftTimer = useRef<number | null>(null)
  const lowerTimer = useRef<number | null>(null)
  const intentRef = useRef<string | null>(null)

  openIdRef.current = openId

  const items: StackItem[] = [
    ...projects.map((project) => ({
      kind: 'project' as const,
      id: project.id,
      project,
      tabLabel: project.tabLabel ?? project.name,
    })),
    { kind: 'fashion', id: 'fashion', tabLabel: MINI_GAME_TAB_LABEL },
  ]

  function clearTimers() {
    if (leaveTimer.current != null) {
      window.clearTimeout(leaveTimer.current)
      leaveTimer.current = null
    }
    if (liftTimer.current != null) {
      window.clearTimeout(liftTimer.current)
      liftTimer.current = null
    }
    if (lowerTimer.current != null) {
      window.clearTimeout(lowerTimer.current)
      lowerTimer.current = null
    }
  }

  useEffect(() => () => clearTimers(), [])

  function hoverBits(id: string): HoverBits {
    return hoverRef.current[id] ?? { zone: false, lifted: false }
  }

  function setHover(id: string, patch: Partial<HoverBits>) {
    hoverRef.current[id] = { ...hoverBits(id), ...patch }
  }

  function finishLift(id: string) {
    if (intentRef.current !== id) return
    setRevealedId(id)
  }

  function raiseFolder(id: string) {
    intentRef.current = id
    if (leaveTimer.current != null) {
      window.clearTimeout(leaveTimer.current)
      leaveTimer.current = null
    }
    if (lowerTimer.current != null) {
      window.clearTimeout(lowerTimer.current)
      lowerTimer.current = null
    }
    if (liftTimer.current != null) {
      window.clearTimeout(liftTimer.current)
      liftTimer.current = null
    }

    setLiftedId(id)
    setRevealedId((current) => (current === id ? current : null))

    if (prefersReducedMotion()) {
      setRevealedId(id)
      return
    }

    liftTimer.current = window.setTimeout(() => finishLift(id), LIFT_MS)
  }

  function settleAfterLeave(id: string) {
    const pinned = openIdRef.current
    if (pinned && pinned !== id) {
      raiseFolder(pinned)
      return
    }
    if (pinned === id) return

    intentRef.current = null
    setLiftedId((current) => (current === id ? null : current))
  }

  function lowerFolder(id: string) {
    if (openIdRef.current === id) return
    if (intentRef.current !== id && liftedId !== id) return

    setRevealedId((current) => (current === id ? null : current))

    if (prefersReducedMotion()) {
      settleAfterLeave(id)
      return
    }

    lowerTimer.current = window.setTimeout(() => settleAfterLeave(id), REVEAL_MS)
  }

  function scheduleLeaveIfClear(id: string) {
    if (openIdRef.current === id) return
    const bits = hoverBits(id)
    if (bits.zone || bits.lifted) return
    if (leaveTimer.current != null) window.clearTimeout(leaveTimer.current)
    leaveTimer.current = window.setTimeout(() => {
      leaveTimer.current = null
      if (hoverBits(id).zone || hoverBits(id).lifted) return
      lowerFolder(id)
    }, LEAVE_GRACE_MS)
  }

  function enterZone(id: string) {
    setHover(id, { zone: true })
    raiseFolder(id)
  }

  function leaveZone(id: string) {
    setHover(id, { zone: false })
    scheduleLeaveIfClear(id)
  }

  function enterLifted(id: string) {
    setHover(id, { lifted: true })
    if (leaveTimer.current != null) {
      window.clearTimeout(leaveTimer.current)
      leaveTimer.current = null
    }
  }

  function leaveLifted(id: string) {
    setHover(id, { lifted: false })
    scheduleLeaveIfClear(id)
  }

  function toggleProject(id: string) {
    const closing = openIdRef.current === id
    if (closing) {
      setOpenId(null)
      intentRef.current = null
      clearTimers()
      setRevealedId(null)
      if (prefersReducedMotion()) {
        setLiftedId((lifted) => (lifted === id ? null : lifted))
      } else {
        lowerTimer.current = window.setTimeout(() => {
          setLiftedId((lifted) => (lifted === id ? null : lifted))
        }, REVEAL_MS)
      }
      return
    }

    playPeel(muted)
    setOpenId(id)
    raiseFolder(id)
  }

  function onFolderTransitionEnd(id: string, event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return
    if (event.propertyName !== 'transform') return
    if (intentRef.current === id && revealedId !== id) {
      finishLift(id)
    }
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
              const lifted = liftedId === item.id
              const revealed = revealedId === item.id
              const style = {
                '--folder': FOLDER_COLORS[tone],
                '--stack-i': i,
                '--tab-slot': i,
              } as CSSProperties

              if (item.kind === 'fashion') {
                return (
                  <div
                    key={item.id}
                    className={`file-folder tone-${tone}${lifted ? ' is-lifted' : ''}${revealed ? ' is-revealed' : ''} playable`}
                    role="listitem"
                    style={style}
                    onTransitionEnd={(e) => onFolderTransitionEnd(item.id, e)}
                  >
                    <div
                      className="file-folder-tab"
                      aria-hidden="true"
                      onPointerEnter={() => {
                        if (lifted) enterLifted(item.id)
                      }}
                      onPointerLeave={() => leaveLifted(item.id)}
                    >
                      <span className="file-folder-tab-window">{item.tabLabel}</span>
                    </div>
                    <div className="file-folder-sheet" aria-hidden={!revealed}>
                      <strong>Old Portfolio Mini Game</strong>
                      <span className="file-folder-meta">Fashion show dress-up</span>
                      <div className="file-folder-panel" hidden={!revealed}>
                        <p>Old Portfolio Mini Game — fashion show dress-up.</p>
                      </div>
                    </div>
                  </div>
                )
              }

              const p = item.project
              const expanded = openId === p.id
              const panelId = `${baseId}-${p.id}`
              return (
                <div
                  key={p.id}
                  className={`file-folder tone-${tone}${lifted ? ' is-lifted' : ''}${revealed ? ' is-revealed' : ''}${expanded ? ' is-open' : ''}`}
                  role="listitem"
                  style={style}
                  onTransitionEnd={(e) => onFolderTransitionEnd(p.id, e)}
                >
                  <div
                    className="file-folder-tab"
                    aria-hidden="true"
                    onPointerEnter={() => {
                      if (lifted) enterLifted(p.id)
                    }}
                    onPointerLeave={() => leaveLifted(p.id)}
                  >
                    <span className="file-folder-tab-window">{item.tabLabel}</span>
                  </div>
                  <div className="file-folder-sheet" aria-hidden={!revealed}>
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
                    <div
                      id={panelId}
                      className="file-folder-panel"
                      hidden={!revealed}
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
                </div>
              )
            })}

            {/* Fixed invisible hit zones at resting tab slots (do not move with lift). */}
            {items.map((item, i) => {
              const expanded = item.kind === 'project' && openId === item.id
              const panelId =
                item.kind === 'project' ? `${baseId}-${item.id}` : undefined
              return (
                <button
                  key={`hit-${item.id}`}
                  type="button"
                  className="file-folder-hit"
                  style={
                    {
                      '--stack-i': i,
                      '--tab-slot': i,
                    } as CSSProperties
                  }
                  aria-label={item.tabLabel}
                  aria-expanded={item.kind === 'project' ? expanded : undefined}
                  aria-controls={panelId}
                  onClick={() => {
                    if (item.kind === 'fashion') openFashion()
                    else toggleProject(item.id)
                  }}
                  onPointerEnter={() => enterZone(item.id)}
                  onPointerLeave={() => leaveZone(item.id)}
                  onFocus={() => enterZone(item.id)}
                  onBlur={() => leaveZone(item.id)}
                />
              )
            })}

            {/* Spare 12th column — no folder; reserved for a future tab. */}
            <div
              className="file-tab-spare"
              aria-hidden="true"
              style={{ '--tab-slot': FILE_BOX_TAB_COLUMNS - 1 } as CSSProperties}
            />
          </div>

          {/* Front wall sits above every folder sheet so folders rise from behind the box. */}
          <div className="file-crate-front" aria-hidden="true">
            <span className="file-crate-front-lip" />
          </div>
        </div>
      </div>
    </details>
  )
}
