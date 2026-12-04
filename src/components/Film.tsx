import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Film modu: tek bir yapışkan sahne alanı, içinde bölümler.
 * Kaydırma ilerlemesi sahne konumuna çevrilir; sahneler birbirine
 * eriyerek geçer. Mobil ve reduced-motion'da normal akışa düşer.
 */

export type FilmScene = { id: string; code: string }

export function Film({
  scenes,
  children,
}: {
  scenes: FilmScene[]
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const total = scenes.length
  const travel = total * 92 - 100

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const layers = Array.from(root.querySelectorAll<HTMLElement>('.scene'))
    if (layers.length === 0) return
    const veil = root.querySelector<HTMLElement>('.film-veil')

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const narrow = window.matchMedia('(max-width: 960px)')
    let frame = 0

    const reset = () => {
      layers.forEach((layer) => {
        layer.style.opacity = ''
        layer.style.transform = ''
        layer.style.visibility = ''
        layer.inert = false
      })
      root.style.setProperty('--p', '0')
    }

    const update = () => {
      frame = 0
      if (reduceMotion.matches || narrow.matches) {
        reset()
        return
      }

      const rect = root.getBoundingClientRect()
      const span = rect.height - window.innerHeight
      const p = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0
      const position = p * (total - 1)

      root.style.setProperty('--p', p.toFixed(4))
      root.style.setProperty('--pos', position.toFixed(3))

      layers.forEach((layer, i) => {
        const distance = position - i
        const abs = Math.abs(distance)
        // Sahne merkezde tam görünür; arada karartmaya iner, metinler üst üste binmez.
        const opacity = abs <= 0.25 ? 1 : Math.max(0, 1 - (abs - 0.25) / 0.19)

        layer.style.opacity = opacity.toFixed(3)
        layer.style.transform =
          `translate3d(0, ${(-distance * 9).toFixed(2)}vh, 0) scale(${(1 - Math.min(0.055, abs * 0.04)).toFixed(3)})`
        layer.style.visibility = opacity <= 0.002 ? 'hidden' : 'visible'
        layer.inert = opacity < 0.55

        // Geçiş ortasında perde: olası çift pozlamayı örter.
        if (i === 0) {
          const mid = Math.abs(position - Math.round(position))
          if (veil) veil.style.opacity = Math.min(1, Math.max(0, (mid - 0.2) / 0.3)).toFixed(3)
        }
      })
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    reduceMotion.addEventListener('change', update)
    narrow.addEventListener('change', update)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      reduceMotion.removeEventListener('change', update)
      narrow.removeEventListener('change', update)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [total])

  return (
    <div className="film" ref={ref} style={{ height: `calc(${total} * 92vh)` }}>
      <div className="film-pin">
        {children}
        <div className="film-veil" aria-hidden="true" />
      </div>

      {/* Sahnelerin kaydırma konumlarına görünmez çapalar: #about, #work… */}
      {scenes.map((scene, i) => (
        <span
          key={scene.id}
          id={scene.id}
          className="film-anchor"
          aria-hidden="true"
          style={{ top: `${(i / (total - 1)) * travel}vh` }}
        />
      ))}

      <FilmBar scenes={scenes} />
    </div>
  )
}

/** Alt kenardaki oynatıcı çubuğu: bölüm, zaman kodu, playhead. */
export function FilmBar({ scenes }: { scenes: FilmScene[] }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const codeRef = useRef<HTMLSpanElement>(null)
  const indexRef = useRef<HTMLSpanElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const timeRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const codeEl = codeRef.current
    const indexEl = indexRef.current
    const fillEl = fillRef.current
    const timeEl = timeRef.current
    if (!root || !codeEl || !indexEl || !fillEl || !timeEl) return

    const TICKS = scenes.length
    const filmEl = document.querySelector<HTMLElement>('.film')
    let frame = 0
    let last = -1

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0

      fillEl.style.transform = `scaleX(${p.toFixed(4)})`

      if (filmEl) {
        const end = filmEl.offsetTop + filmEl.offsetHeight - window.innerHeight
        root.classList.toggle('is-done', window.scrollY > end + window.innerHeight * 0.2)
      }

      // Zaman kodu: 00:SS:FF biçiminde 60 saniyelik bir "makara" gibi.
      const totalFrames = 60 * 25
      const current = Math.round(p * totalFrames)
      const seconds = Math.floor(current / 25)
      const frames = current % 25
      timeEl.textContent = `00:${String(seconds).padStart(2, '0')}:${String(frames).padStart(2, '0')}`

      const position = p * (TICKS - 1)
      const active = Math.max(0, Math.min(TICKS - 1, Math.round(position)))
      if (active !== last) {
        last = active
        codeEl.textContent = scenes[active].code
        indexEl.textContent = `${String(active + 1).padStart(2, '0')}/${String(TICKS).padStart(2, '0')}`
        root.dataset.chapter = String(active)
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
  }, [scenes])

  return (
    <div className="filmbar" ref={rootRef} aria-hidden="true">
      <span className="filmbar-play">▶</span>
      <span className="filmbar-index" ref={indexRef}>01/06</span>
      <span className="filmbar-code" ref={codeRef}>{scenes[0]?.code ?? ''}</span>
      <span className="filmbar-track">
        <span className="filmbar-fill" ref={fillRef} />
        {scenes.map((scene, i) => (
          <i
            key={scene.id}
            className="filmbar-tick"
            style={{ left: `${(i / (scenes.length - 1)) * 100}%` }}
          />
        ))}
      </span>
      <span className="filmbar-time" ref={timeRef}>00:00:00</span>
    </div>
  )
}
