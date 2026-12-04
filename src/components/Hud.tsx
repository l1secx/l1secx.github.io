import { useEffect, useRef } from 'react'

const BAR_COUNT = 10

export const CHAPTERS = [
  { id: 'about', code: 'ÖZNE' },
  { id: 'focus', code: 'YÜZEY' },
  { id: 'work', code: 'OPERASYONLAR' },
  { id: 'research', code: 'KAYITLAR' },
  { id: 'contact', code: 'TEMAS' },
]

/**
 * "Dosya" göstergesi: hangi bölümde olduğumuzu, yüzdeyi ve kaydırma hızına
 * tepki veren sinyal çubuklarını gösterir. Tümü ref üzerinden yazılır;
 * kaydırma sırasında React render olmaz.
 */
export function DossierHud({ visible }: { visible: boolean }) {
  const chapters = CHAPTERS
  const rootRef = useRef<HTMLDivElement>(null)
  const indexRef = useRef<HTMLSpanElement>(null)
  const codeRef = useRef<HTMLSpanElement>(null)
  const percentRef = useRef<HTMLSpanElement>(null)
  const barsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const indexEl = indexRef.current
    const codeEl = codeRef.current
    const percentEl = percentRef.current
    const barsEl = barsRef.current
    if (!root || !indexEl || !codeEl || !percentEl || !barsEl) return

    const bars = Array.from(barsEl.children) as HTMLElement[]
    let frame = 0
    let lastY = window.scrollY
    let lastIndex = -1

    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, y / max) : 0

      percentEl.textContent = `${String(Math.round(progress * 100)).padStart(2, '0')}%`

      // Ekranın ortasını geçmiş son bölüm.
      let index = -1
      for (let i = 0; i < chapters.length; i++) {
        const el = document.getElementById(chapters[i].id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.5) index = i
      }

      if (index !== lastIndex) {
        lastIndex = index
        indexEl.textContent = index < 0 ? '00' : String(index + 1).padStart(2, '0')
        codeEl.textContent = index < 0 ? 'GİRİŞ' : chapters[index].code
        root.classList.toggle('is-idle', index < 0)
      }

      // Dosya, ilk bölüm ekrana girene kadar görünmez.
      root.classList.toggle('is-out', index < 0)

      // Sinyal çubukları: kaydırma hızı + hafif dalga.
      const velocity = Math.min(44, Math.abs(y - lastY))
      lastY = y
      for (let i = 0; i < bars.length; i++) {
        const wave = 0.5 + 0.5 * Math.sin(y / 26 + i * 0.9)
        const height = 0.14 + (velocity / 44) * (0.3 + 0.55 * wave) + 0.05 * wave
        bars[i].style.transform = `scaleY(${Math.min(1, height).toFixed(3)})`
      }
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
  }, [chapters])
  return (
    <div className={`hud${visible ? '' : ' is-away'}`} ref={rootRef} aria-hidden="true">
      <span className="hud-key">DOSYA</span>
      <span className="hud-index"><span ref={indexRef}>00</span>/{String(chapters.length).padStart(2, '0')}</span>
      <span className="hud-sep" />
      <span className="hud-code" ref={codeRef}>GİRİŞ</span>
      <span className="hud-sep" />
      <span className="hud-percent" ref={percentRef}>00%</span>
      <div className="hud-bars" ref={barsRef}>
        {Array.from({ length: BAR_COUNT }, (_, i) => (
          <i key={i} />
        ))}
      </div>
    </div>
  )
}
