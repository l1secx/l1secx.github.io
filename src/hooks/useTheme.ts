import { useCallback, useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

const KEY = 'kerem.theme'
const listeners = new Set<(theme: Theme) => void>()

function read(): Theme {
  if (typeof document === 'undefined') return 'dark'
  const attr = document.documentElement.getAttribute('data-theme')
  return attr === 'light' ? 'light' : 'dark'
}

type Origin = { x: number; y: number }
type ViewTransitionDoc = Document & { startViewTransition?: (update: () => void) => unknown }

function commit(theme: Theme, soft: boolean) {
  const root = document.documentElement
  root.setAttribute('data-theme', theme)
  root.style.colorScheme = theme
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f7f7f4' : '#101110')
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    /* storage blocked — theme still applies for this session */
  }
  if (soft) {
    root.classList.add('is-theming')
    window.setTimeout(() => root.classList.remove('is-theming'), 420)
  }
  listeners.forEach(fn => fn(theme))
}

export function applyTheme(theme: Theme, origin?: Origin) {
  const doc = document as ViewTransitionDoc
  const animate = origin && typeof doc.startViewTransition === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!animate) {
    commit(theme, true)
    return
  }
  const root = document.documentElement
  root.style.setProperty('--vt-x', `${origin.x}px`)
  root.style.setProperty('--vt-y', `${origin.y}px`)
  doc.startViewTransition!(() => commit(theme, false))
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(read)

  useEffect(() => {
    setTheme(read())
    const onChange = (next: Theme) => setTheme(next)
    listeners.add(onChange)
    return () => {
      listeners.delete(onChange)
    }
  }, [])

  const toggle = useCallback((event?: { clientX: number; clientY: number }) => {
    const origin = event && (event.clientX || event.clientY) ? { x: event.clientX, y: event.clientY } : undefined
    applyTheme(read() === 'dark' ? 'light' : 'dark', origin)
  }, [])

  return { theme, toggle, setTheme: applyTheme }
}