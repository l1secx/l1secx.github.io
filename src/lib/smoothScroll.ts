import Lenis from 'lenis'

/**
 * Tekerlek/touchpad hareketini doğrudan sayfaya uygulamak yerine
 * ivmeli, sürekli bir kaydırma katmanı (Lenis) kurar.
 * Video scrub hissi: hedef konuma lerp ile yaklaşır, ani sıçrama olmaz.
 */

let instance: Lenis | null = null
let frame = 0

export function getLenis(): Lenis | null {
  return instance
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function initSmoothScroll(): () => void {
  if (instance) return () => {}
  if (typeof window === 'undefined' || prefersReducedMotion()) return () => {}

  const lenis = new Lenis({
    // 0.085 → her karede hedefin %8.5'i kadar yaklaşır: uzun, yumuşak kuyruk.
    lerp: 0.085,
    wheelMultiplier: 1.05,
    touchMultiplier: 1.4,
    smoothWheel: true,
    syncTouch: false,
    anchors: false,
    autoRaf: false,
  })

  instance = lenis

  // Klavye ile atlama da aynı yumuşatıcıdan geçsin.
  const isTyping = (target: EventTarget | null) => {
    const el = target as HTMLElement | null
    if (!el) return false
    return (
      el.tagName === 'INPUT' ||
      el.tagName === 'TEXTAREA' ||
      el.tagName === 'SELECT' ||
      el.isContentEditable
    )
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return
    if (isTyping(event.target)) return

    const page = window.innerHeight * 0.9
    const current = window.scrollY
    let delta: number | null = null

    switch (event.key) {
      case 'PageDown':
        delta = page
        break
      case 'PageUp':
        delta = -page
        break
      case ' ':
        delta = event.shiftKey ? -page : page
        break
      case 'Home':
        delta = -current
        break
      case 'End':
        delta = document.documentElement.scrollHeight
        break
      case 'ArrowDown':
        delta = 110
        break
      case 'ArrowUp':
        delta = -110
        break
      default:
        return
    }

    event.preventDefault()
    lenis.scrollTo(current + delta, { duration: 0.9 })
  }

  window.addEventListener('keydown', onKeyDown)

  // Router dışındaki düz "#bölüm" bağlantıları (Keşfet, yukarı çık) da yumuşasın.
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const anchor = (event.target as HTMLElement | null)?.closest?.('a[href^="#"]')
    if (!anchor) return

    const href = anchor.getAttribute('href') ?? ''
    if (href.length < 2) return

    const element = document.getElementById(href.slice(1))
    if (!element) return

    event.preventDefault()
    window.history.pushState(null, '', href)
    scrollToTarget(element)
  }

  document.addEventListener('click', onClick)

  const raf = (time: number) => {
    lenis.raf(time)
    frame = window.requestAnimationFrame(raf)
  }
  frame = window.requestAnimationFrame(raf)

  return () => {
    window.cancelAnimationFrame(frame)
    frame = 0
    window.removeEventListener('keydown', onKeyDown)
    document.removeEventListener('click', onClick)
    lenis.destroy()
    instance = null
  }
}

type ScrollTarget = number | string | HTMLElement

/** Sabit menünün altında kalmamak için hedefe küçük bir nefes payı bırakır. */
const HASH_OFFSET = -8

export function scrollToTarget(target: ScrollTarget, immediate = false): void {
  const element =
    typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target

  if (instance) {
    // Rota değişiminde Lenis'in limiti önceki sayfadan kalabilir; hedefi kırpmasın.
    instance.resize()

    // Mutlak Y hesapla: Lenis'in iç sayacı dış bir kaydırmayla kaymış olsa bile hedef doğru kalır.
    const top =
      typeof element === 'number'
        ? element
        : element instanceof HTMLElement
          ? element.getBoundingClientRect().top + window.scrollY + HASH_OFFSET
          : 0

    instance.scrollTo(top, {
      immediate,
      duration: immediate ? 0 : 1.15,
    })
    return
  }

  // Lenis yoksa (reduced motion) doğrudan konuma git.
  if (typeof element === 'number') {
    window.scrollTo({ top: element, behavior: 'auto' })
    return
  }

  element?.scrollIntoView({ behavior: 'auto', block: 'start' })
}

export function stopSmoothScroll(): void {
  instance?.stop()
}

export function startSmoothScroll(): void {
  instance?.start()
}
