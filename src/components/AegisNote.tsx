import { useId, useState } from 'react'
import { StickyNote } from './StickyNote'
import { playPeel } from '../hooks/useMute'

type Props = { muted: boolean }

/** Verbatim one-liner from aegis-gate README Quick start. */
export const AEGIS_QUICK_START =
  './bin/aegis proxy --upstream http://127.0.0.1:9000 --redis localhost:6379'

const GITHUB_URL = 'https://github.com/seojungood/aegis-gate'

/** Stampede mock /calls from aegis-gate benchmarks/README (verify-stack-bench). */
const STAMPEDE_DIRECT_CALLS = 5049
const STAMPEDE_PROXY_CALLS = 705
const STAMPEDE_CLIENT_REQS = 5053
const STAMPEDE_REDUCTION = '86.0%'

export function AegisNote({ muted }: Props) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const panelId = useId()
  const quickStartId = useId()

  const flip = () => {
    setOpen((v) => !v)
    playPeel(muted)
  }

  const copyQuickStart = async () => {
    try {
      await navigator.clipboard.writeText(AEGIS_QUICK_START)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  const maxCalls = STAMPEDE_DIRECT_CALLS
  const directH = 72
  const proxyH = Math.max(8, Math.round((STAMPEDE_PROXY_CALLS / maxCalls) * directH))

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
          <div className="aegis-quickstart">
            <label className="aegis-quickstart-label" htmlFor={quickStartId}>
              Quick start
            </label>
            <div className="aegis-quickstart-row">
              <code id={quickStartId} className="aegis-quickstart-code">
                {AEGIS_QUICK_START}
              </code>
              <button
                type="button"
                className="chip aegis-copy"
                onClick={copyQuickStart}
                aria-label="Copy quick start command"
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
          <div className="chip-row">
            <a
              className="chip chip-primary"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub
            </a>
            <button type="button" className="chip" onClick={flip} aria-expanded={false} aria-controls={panelId}>
              Flip note
            </button>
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
            Stampede k6 (<code>LATENCY_MS=50</code>): mock <code>/calls</code>{' '}
            <strong>{STAMPEDE_DIRECT_CALLS}</strong> direct →{' '}
            <strong>{STAMPEDE_PROXY_CALLS}</strong> via proxy (
            <strong>{STAMPEDE_REDUCTION}</strong> fewer; client{' '}
            <code>http_reqs</code> {STAMPEDE_CLIENT_REQS}).
          </p>
          <figure className="aegis-chart" aria-labelledby="aegis-chart-caption">
            <figcaption id="aegis-chart-caption">
              Stampede upstream calls (mock <code>/calls</code>)
            </figcaption>
            <svg
              className="aegis-chart-svg"
              viewBox="0 0 320 110"
              role="img"
              aria-label={`Bar chart: direct mock ${STAMPEDE_DIRECT_CALLS} upstream calls versus aegis proxy ${STAMPEDE_PROXY_CALLS} upstream calls`}
            >
              <text x="4" y="14" className="aegis-chart-axis">
                Upstream calls
              </text>
              <rect x="70" y={20} width="90" height={directH} className="aegis-bar direct" />
              <text x="115" y={16} textAnchor="middle" className="aegis-chart-val">
                {STAMPEDE_DIRECT_CALLS}
              </text>
              <text x="115" y={20 + directH + 14} textAnchor="middle" className="aegis-chart-label">
                Direct
              </text>
              <rect
                x="190"
                y={20 + (directH - proxyH)}
                width="90"
                height={proxyH}
                className="aegis-bar proxy"
              />
              <text
                x="235"
                y={16 + (directH - proxyH)}
                textAnchor="middle"
                className="aegis-chart-val"
              >
                {STAMPEDE_PROXY_CALLS}
              </text>
              <text x="235" y={20 + directH + 14} textAnchor="middle" className="aegis-chart-label">
                Via proxy
              </text>
            </svg>
          </figure>
          <div className="aegis-compare" role="group" aria-label="RLS check before and after">
            <figure className="aegis-compare-panel">
              <figcaption>Before</figcaption>
              <picture>
                <source
                  srcSet="/aegis/rls-demo-before.webp"
                  type="image/webp"
                  media="(prefers-reduced-motion: no-preference)"
                />
                <img
                  src="/aegis/rls-demo-before-still.webp"
                  alt="Terminal recording: aegis check-rls finding leaky RLS policies"
                  width={1007}
                  height={716}
                  loading="lazy"
                />
              </picture>
            </figure>
            <figure className="aegis-compare-panel">
              <figcaption>After</figcaption>
              <picture>
                <source
                  srcSet="/aegis/rls-demo-after.webp"
                  type="image/webp"
                  media="(prefers-reduced-motion: no-preference)"
                />
                <img
                  src="/aegis/rls-demo-after-still.webp"
                  alt="Terminal recording: aegis check-rls after remediation"
                  width={1007}
                  height={716}
                  loading="lazy"
                />
              </picture>
            </figure>
          </div>
          <figure className="aegis-grafana">
            <img
              src="/aegis/grafana-stampede-saved-upstream.webp"
              alt="Grafana AegisGate dashboard during stampede: proxy and upstream latency, coalescing and breaker rates, and cumulative upstream calls saved"
              width={1200}
              height={750}
              loading="lazy"
            />
            <figcaption>
              Grafana AegisGate panels from the stampede verification run (Compose +
              Prometheus). Cumulative “upstream calls saved” in the dashboard can
              exceed a single scenario when multiple benches share the window.
            </figcaption>
          </figure>
          <div className="aegis-quickstart">
            <label className="aegis-quickstart-label" htmlFor={`${quickStartId}-back`}>
              Quick start
            </label>
            <div className="aegis-quickstart-row">
              <code id={`${quickStartId}-back`} className="aegis-quickstart-code">
                {AEGIS_QUICK_START}
              </code>
              <button
                type="button"
                className="chip aegis-copy"
                onClick={copyQuickStart}
                aria-label="Copy quick start command"
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
          <div className="chip-row">
            <a
              className="chip chip-primary"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub
            </a>
            <button type="button" className="chip" onClick={flip} aria-expanded={true}>
              Flip back
            </button>
          </div>
        </div>
      )}
    </StickyNote>
  )
}
