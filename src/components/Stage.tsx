import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/**
 * Kaydırma = zaman çizelgesi.
 * Sahneyi 100svh yüksekliğinde sabitler, sarmalayıcı yüksekliği boyunca
 * ilerlemeyi (--p: 0 → 1) CSS'e yazar. Alt bileşenler var(--p) ile sürülür.
 */
export function ScrollStage({
  children,
  height = '170vh',
  className = '',
}: {
  children: ReactNode
  height?: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const travel = rect.height - window.innerHeight
      const progress = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0
      el.style.setProperty('--p', progress.toFixed(4))
    }
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className={`stage ${className}`.trim()} style={{ '--stage-h': height } as CSSProperties}>
      <div className="stage-pin">{children}</div>
    </div>
  )
}

const GLYPHS = '#%&*+=<>/\\|01§¤'

/**
 * Görünür olduğunda metni rastgele gliflerden çözerek yazar.
 * Gerçek metin ekran okuyucular için ayrıca ve erişilebilir biçimde durur.
 */
export function Scramble({
  text,
  className = '',
  delay = 0,
  duration = 640,
}: {
  text: string
  className?: string
  delay?: number
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = text
      return
    }

    let frame = 0
    let startedAt = 0
    let lastSwap = -1

    const paint = (elapsed: number) => {
      const swap = Math.floor(elapsed / 42)
      if (swap === lastSwap) return
      lastSwap = swap

      let out = ''
      for (let i = 0; i < text.length; i++) {
        const char = text[i]
        if (char === ' ') {
          out += ' '
          continue
        }
        const resolveAt = (i / Math.max(1, text.length - 1)) * duration
        out += elapsed >= resolveAt ? char : GLYPHS[(i * 5 + swap * 3) % GLYPHS.length]
      }
      el.textContent = out
    }

    const run = (time: number) => {
      if (!startedAt) startedAt = time
      const elapsed = time - startedAt - delay

      if (elapsed >= 0) {
        if (elapsed >= duration + 42) {
          el.textContent = text
          return
        }
        paint(elapsed)
      }
      frame = window.requestAnimationFrame(run)
    }

    el.textContent = text.replace(/\S/g, '·')
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          io.disconnect()
          frame = window.requestAnimationFrame(run)
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)

    return () => {
      io.disconnect()
      window.cancelAnimationFrame(frame)
      el.textContent = text
    }
  }, [text, delay, duration])

  return (
    <span className={`scramble ${className}`.trim()}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">{text}</span>
    </span>
  )
}
