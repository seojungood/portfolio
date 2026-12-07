import { useId, useState } from 'react'
import { StickyNote } from './StickyNote'
import { playPeel } from '../hooks/useMute'

type Props = { muted: boolean }

export function AegisNote({ muted }: Props) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  const flip = () => {
    setOpen((v) => !v)
    playPeel(muted)
  }

  return (
    <StickyNote
      tone="ink"
      tilt={3}
      className={`aegis-note ${open ? 'is-open' : ''}`}
      ribbon="Current personal project"
      title={open ? undefined : 'AegisGate'}
    >
      {!open ? (
        <>
          <p>
            Open-core Go security gateway: <code>aegis check-rls</code> for leaky
            Postgres RLS, <code>aegis proxy</code> for stampede protection and cost
            circuit breaking, Prometheus / Grafana, k6 benches.
          </p>
          <div className="chip-row">
            <button type="button" className="chip" onClick={flip} aria-expanded={false} aria-controls={panelId}>
              Flip note
            </button>
            <a
              className="chip"
              href="https://github.com/seojungood/aegis-gate"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </>
      ) : (
        <div id={panelId} className="aegis-back">
          <h2 className="sticky-title mono">Architecture</h2>
          <pre className="arch">{`check-rls → catalog → sandbox → patcher
proxy → singleflight coalesce + Redis breaker
/metrics → Prometheus → Grafana
k6: stampede · runaway_client · mixed_traffic`}</pre>
          <p className="bench">
            <strong>86% fewer upstream calls</strong> under a stampede (real k6
            runs vs mock upstream <code>/calls</code>).
          </p>
          <figure className="cast">
            <img
              src="/aegis/rls-demo-before.webp"
              alt="Terminal recording still: aegis check-rls finding leaky RLS policies"
              width={720}
              height={400}
              loading="lazy"
            />
            <figcaption>Before — findings on a vulnerable seed.</figcaption>
          </figure>
          <figure className="cast">
            <img
              src="/aegis/rls-demo-after.webp"
              alt="Terminal recording still: aegis check-rls after remediation"
              width={720}
              height={400}
              loading="lazy"
            />
            <figcaption>After — clean pass.</figcaption>
          </figure>
          <div className="chip-row">
            <button type="button" className="chip" onClick={flip} aria-expanded={true}>
              Flip back
            </button>
            <a
              className="chip"
              href="https://github.com/seojungood/aegis-gate"
              target="_blank"
              rel="noreferrer"
            >
              Repo / README
            </a>
            <a className="chip" href="/aegis/rls-demo-before.cast" download>
              Before .cast
            </a>
            <a className="chip" href="/aegis/rls-demo-after.cast" download>
              After .cast
            </a>
          </div>
        </div>
      )}
    </StickyNote>
  )
}
