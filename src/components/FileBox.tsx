import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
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

type StackItem =
  | { kind: 'fashion'; id: 'fashion'; tabLabel: string; tone: number }
  | { kind: 'project'; id: string; project: Project; tabLabel: string; tone: number }

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

export function FileBox({ projects, muted, openFashion }: Props) {
  const dialogId = useId()
  const titleId = useId()
  const [openId, setOpenId] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const items: StackItem[] = [
    ...projects.map((project, i) => ({
      kind: 'project' as const,
      id: project.id,
      project,
      tabLabel: project.tabLabel ?? project.name,
      tone: i % 3,
    })),
    {
      kind: 'fashion',
      id: 'fashion',
      tabLabel: MINI_GAME_TAB_LABEL,
      tone: projects.length % 3,
    },
  ]

  const openItem = items.find((item) => item.id === openId) ?? null

  useEffect(() => {
    if (!openId) return

    const previouslyFocused = triggerRef.current
    const node = dialogRef.current
    const focusClose = () => {
      closeBtnRef.current?.focus()
    }
    const t = window.setTimeout(focusClose, 0)

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpenId(null)
        return
      }
      if (event.key !== 'Tab' || !node) return
      const focusables = [...node.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true',
      )
      if (focusables.length === 0) {
        event.preventDefault()
        return
      }
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement as HTMLElement | null
      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.clearTimeout(t)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previouslyFocused?.focus()
    }
  }, [openId])

  function openItemDialog(item: StackItem, trigger: HTMLElement) {
    triggerRef.current = trigger
    playPeel(muted)
    setOpenId(item.id)
  }

  function closeDialog() {
    setOpenId(null)
  }

  function onBackdropClick(event: ReactMouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) closeDialog()
  }

  function onDialogKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      closeDialog()
    }
  }

  function launchFashion() {
    closeDialog()
    openFashion()
  }

  const dialogTitle = openItem?.tabLabel ?? ''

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
              const expanded = openId === item.id
              const style = {
                '--folder': FOLDER_COLORS[item.tone],
                '--stack-i': i,
                '--tab-slot': i,
              } as CSSProperties

              return (
                <div
                  key={item.id}
                  className={`file-folder tone-${item.tone}${item.kind === 'fashion' ? ' playable' : ''}`}
                  role="listitem"
                  style={style}
                >
                  <button
                    type="button"
                    className="file-folder-tab"
                    aria-haspopup="dialog"
                    aria-expanded={expanded}
                    aria-controls={expanded ? dialogId : undefined}
                    onClick={(e) => openItemDialog(item, e.currentTarget)}
                  >
                    <span className="file-folder-tab-window">{item.tabLabel}</span>
                  </button>
                  {/* Closed folders stay blank — images only in the modal. */}
                  <div className="file-folder-sheet" aria-hidden="true" />
                </div>
              )
            })}

            <div
              className="file-tab-spare"
              aria-hidden="true"
              style={{ '--tab-slot': FILE_BOX_TAB_COLUMNS - 1 } as CSSProperties}
            />
          </div>

          {/* Front wall: folders sit behind this lip (kept from fb376d2, no motion). */}
          <div className="file-crate-front" aria-hidden="true">
            <span className="file-crate-front-lip" />
          </div>
        </div>
      </div>

      {openItem ? (
        <div
          className="file-dialog-backdrop"
          onClick={onBackdropClick}
          onKeyDown={onDialogKeyDown}
        >
          <div
            ref={dialogRef}
            id={dialogId}
            className={`file-dialog tone-${openItem.tone}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            style={{ '--folder': FOLDER_COLORS[openItem.tone] } as CSSProperties}
          >
            <div className="file-dialog-tab">
              <h2 id={titleId} className="file-dialog-title">
                {dialogTitle}
              </h2>
              <button
                ref={closeBtnRef}
                type="button"
                className="file-dialog-close"
                aria-label="Close"
                onClick={closeDialog}
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="file-dialog-sheet">
              {openItem.kind === 'fashion' ? (
                <div className="file-dialog-body">
                  <p>Fashion show dress-up from the old portfolio.</p>
                  <button type="button" className="chip" onClick={launchFashion}>
                    Play mini game
                  </button>
                </div>
              ) : (
                <div className="file-dialog-body">
                  <img
                    className="file-dialog-thumb"
                    src={openItem.project.image}
                    alt=""
                    width={640}
                    height={400}
                    loading="lazy"
                  />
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
              )}
            </div>
          </div>
        </div>
      ) : null}
    </details>
  )
}
