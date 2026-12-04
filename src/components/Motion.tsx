import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/* Scroll ile açılan bloklar: IntersectionObserver + CSS geçişi. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-in')
            io.disconnect()
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}

/* Sonsuz akan şerit. Aynı içerik üç kez basılır, ikisi ekran okuyucudan gizlenir. */
export function Marquee({
  children,
  speed = 26,
  reverse = false,
  className = '',
}: {
  children: ReactNode
  speed?: number
  reverse?: boolean
  className?: string
}) {
  return (
    <div className={`marquee ${className}`.trim()} aria-hidden="true">
      <div
        className={`marquee-track${reverse ? ' is-reverse' : ''}`}
        style={{ animationDuration: `${speed}s` } as CSSProperties}
      >
        <div className="marquee-group">{children}</div>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group">{children}</div>
      </div>
    </div>
  )
}

/* Fareye göre hafif eğilen kart. --rx/--ry değişkenlerini yazar. */
export function useTilt(strength = 5) {
  const onMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--ry', `${(px * strength * 2).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-py * strength * 2).toFixed(2)}deg`)
    el.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`)
    el.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`)
  }

  const onMouseLeave = (event: React.MouseEvent<HTMLElement>) => {
    const el = event.currentTarget
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '0deg')
  }

  return { onMouseMove, onMouseLeave }
}

/* İstanbul saati — saniyede bir güncellenir. */
export function useIstanbulClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    now.toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: 'Europe/Istanbul',
    }) + ' TRT'
  )
}

/** Saati kendi içinde günceller; üst bileşen her saniye yeniden render olmaz. */
export function Clock() {
  return <>{useIstanbulClock()}</>
}

/* Sayfa kaydırma oranı (0–1) — üst ilerleme çubuğu için. */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0)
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

  return progress
}

/**
 * İlerleme çubuğu: state yerine doğrudan DOM'a yazar.
 * Böylece kaydırma sırasında React render döngüsü hiç çalışmaz.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let frame = 0
    const update = () => {
      frame = 0
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0
      el.style.transform = `scaleX(${progress.toFixed(4)})`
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

  return <div className="progress-bar" ref={ref} aria-hidden="true" />
}

/* Bölüm göstergesi: hangi bölüm ekranda? */
export function useSectionSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element))
    if (elements.length === 0) return

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: [0, 0.2, 0.5, 1] },
    )
    elements.forEach((element) => io.observe(element))
    return () => io.disconnect()
  }, [ids.join('|')])

  return active
}
