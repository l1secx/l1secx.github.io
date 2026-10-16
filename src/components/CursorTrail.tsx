import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/useObserver'

const COUNT = 7

export default function CursorTrail() {
  const hostRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    if (window.matchMedia('(hover: none)').matches) return
    const host = hostRef.current
    if (!host) return
    const dots = Array.from(host.children) as HTMLElement[]
    if (!dots.length) return

    const points = dots.map(() => ({ x: window.innerWidth / 2, y: window.innerHeight / 2 }))
    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let visible = false
    let frame = 0

    const onMove = (event: PointerEvent) => {
      mx = event.clientX
      my = event.clientY
      visible = true
    }
    const onLeave = () => {
      visible = false
    }
    const tick = () => {
      frame = requestAnimationFrame(tick)
      let prevX = mx
      let prevY = my
      for (let i = 0; i < dots.length; i += 1) {
        const point = points[i]
        point.x += (prevX - point.x) * 0.32
        point.y += (prevY - point.y) * 0.32
        prevX = point.x
        prevY = point.y
        const el = dots[i]
        const scale = (1 - (i / dots.length) * 0.68).toFixed(2)
        el.style.transform = `translate3d(${point.x.toFixed(1)}px, ${point.y.toFixed(1)}px, 0) scale(${scale})`
        el.style.opacity = visible ? ((1 - i / dots.length) * 0.5).toFixed(2) : '0'
      }
    }

    frame = requestAnimationFrame(tick)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced])

  if (reduced) return null

  return <div className="cursor-trail" ref={hostRef} aria-hidden="true">
    {Array.from({ length: COUNT }, (_, index) => <span className="trail-dot" key={index} />)}
  </div>
}
