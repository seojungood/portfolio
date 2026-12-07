import { useEffect, useState } from 'react'

const KEY = 'portfolio-desk-mute'

export function useMute() {
  const [muted, setMuted] = useState(() => {
    if (typeof window === 'undefined') return false
    return localStorage.getItem(KEY) === '1'
  })

  useEffect(() => {
    localStorage.setItem(KEY, muted ? '1' : '0')
  }, [muted])

  const toggle = () => setMuted((m) => !m)
  return { muted, toggle, setMuted }
}

/** Soft paper-peel tick via Web Audio; no-ops when muted or reduced motion. */
export function playPeel(muted: boolean) {
  if (muted) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new Ctx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(420, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.12)
    gain.gain.setValueAtTime(0.04, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.15)
    osc.onended = () => void ctx.close()
  } catch {
    // Audio optional
  }
}
