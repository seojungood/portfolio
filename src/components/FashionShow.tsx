import { useId, useMemo, useState } from 'react'
import { playPeel } from '../hooks/useMute'

type Props = { muted: boolean }

const LABELS = ['Portfolio GitHub', 'Past Projects tip', 'About tip'] as const

export function FashionShow({ muted }: Props) {
  const [top, setTop] = useState(1)
  const [bottom, setBottom] = useState(3)
  const [shoes, setShoes] = useState(2)
  const [msg, setMsg] = useState('')
  const liveId = useId()

  const matched = top === bottom && bottom === shoes
  const fitLabel = matched ? LABELS[top - 1] : null

  const cycle = (setter: (n: (v: number) => number) => void, delta: number) => {
    setter((v) => {
      const next = ((v - 1 + delta + 3) % 3) + 1
      return next
    })
    playPeel(muted)
    setMsg('')
  }

  const confirm = () => {
    if (!matched) {
      setMsg('Match top, bottom, and shoes to the same outfit number first.')
      return
    }
    const targets = [
      'https://github.com/seojungood/portfolio',
      '/projects',
      '/about',
    ]
    const href = targets[top - 1]
    playPeel(muted)
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer')
    } else {
      window.location.assign(href)
    }
  }

  const code = useMemo(() => `T${top}-B${bottom}-S${shoes}`, [top, bottom, shoes])

  return (
    <section className="fashion" aria-labelledby="fashion-title">
      <h3 id="fashion-title">Fashion show (Old School)</h3>
      <p>
        Coordinate the same outfit number on top, bottom, and shoes, then confirm.
        No surprise redirects.
      </p>
      <div className="fashion-stage">
        <div className="slot-controls" aria-label="Previous pieces">
          <button type="button" aria-label="Previous top" onClick={() => cycle(setTop, -1)}>
            ‹
          </button>
          <button
            type="button"
            aria-label="Previous bottom"
            onClick={() => cycle(setBottom, -1)}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Previous shoes"
            onClick={() => cycle(setShoes, -1)}
          >
            ‹
          </button>
        </div>
        <div className="doll" aria-hidden="true">
          <div className="layer head" style={{ backgroundImage: 'url(/dressup/head/head1rm.webp)' }} />
          <div
            className="layer top"
            style={{ backgroundImage: `url(/dressup/top/top${top}rm.webp)` }}
          />
          <div
            className="layer shoes"
            style={{ backgroundImage: `url(/dressup/shoes/shoe${shoes}rm.webp)` }}
          />
          <div
            className="layer bottom"
            style={{ backgroundImage: `url(/dressup/bottom/bottom${bottom}rm.webp)` }}
          />
        </div>
        <div className="slot-controls" aria-label="Next pieces">
          <button type="button" aria-label="Next top" onClick={() => cycle(setTop, 1)}>
            ›
          </button>
          <button type="button" aria-label="Next bottom" onClick={() => cycle(setBottom, 1)}>
            ›
          </button>
          <button type="button" aria-label="Next shoes" onClick={() => cycle(setShoes, 1)}>
            ›
          </button>
        </div>
      </div>
      <p className="fashion-meta">
        Style code <code>{code}</code>
        {fitLabel ? ` · matches “${fitLabel}”` : null}
      </p>
      <div className="chip-row">
        <button type="button" className="chip" onClick={confirm} disabled={!matched}>
          Confirm outfit
        </button>
        <button
          type="button"
          className="chip"
          onClick={async () => {
            const url = `${window.location.origin}/projects?fit=${top}-${bottom}-${shoes}#fashion-show`
            try {
              await navigator.clipboard.writeText(url)
              setMsg('Link copied.')
            } catch {
              setMsg(url)
            }
          }}
        >
          Copy share link
        </button>
      </div>
      <p id={liveId} className="sr-live" aria-live="polite">
        {msg}
      </p>
      <ul className="fit-legend">
        <li>
          <img src="/dressup/fit/fit1rm.webp" alt="" width={64} height={96} /> Outfit 1 → portfolio
          GitHub
        </li>
        <li>
          <img src="/dressup/fit/fit2rm.webp" alt="" width={64} height={96} /> Outfit 2 → Past
          Projects
        </li>
        <li>
          <img src="/dressup/fit/fit3rm.webp" alt="" width={64} height={96} /> Outfit 3 → About
        </li>
      </ul>
    </section>
  )
}
