import { useEffect } from 'react'
import { usePrefersReducedMotion } from '../hooks/useObserver'

const HOSTS = '.button-primary,.contact-links>a,.icon-toggle,.article-row,.empty-state'

export default function RippleField() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    const onDown = (event: PointerEvent) => {
      const target = event.target as Element | null
      const host = target?.closest<HTMLElement>(HOSTS)
      if (!host) return
      const rect = host.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative'
      const span = document.createElement('span')
      span.className = 'ripple'
      span.style.left = `${event.clientX - rect.left}px`
      span.style.top = `${event.clientY - rect.top}px`
      host.appendChild(span)
      window.setTimeout(() => span.remove(), 640)
    }
    window.addEventListener('pointerdown', onDown, { passive: true })
    return () => window.removeEventListener('pointerdown', onDown)
  }, [reduced])

  return null
}
