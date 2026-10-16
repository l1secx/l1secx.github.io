import { usePrefersReducedMotion } from '../hooks/useObserver'

export default function ScanlineField() {
  const reduced = usePrefersReducedMotion()
  if (reduced) return null

  return <div className="scanlines" aria-hidden="true">
    <span className="scan-grid" />
    <span className="scan-beam" />
    <span className="scan-hud hud-tl" />
    <span className="scan-hud hud-tr" />
    <span className="scan-hud hud-bl" />
    <span className="scan-hud hud-br" />
  </div>
}
