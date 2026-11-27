import { useCallback, useEffect, useState } from 'react'

export const ACCENTS = ['ember', 'moss', 'ice', 'amber', 'violet'] as const
export type Accent = typeof ACCENTS[number]

const KEY = 'kerem.accent'
const listeners = new Set<(accent: Accent) => void>()

function read(): Accent {
  if (typeof document === 'undefined') return 'ember'
  const attr = document.documentElement.getAttribute('data-accent') as Accent | null
  return attr && ACCENTS.includes(attr) ? attr : 'ember'
}

export function applyAccent(accent: Accent) {
  const root = document.documentElement
  root.setAttribute('data-accent', accent)
  try {
    localStorage.setItem(KEY, accent)
  } catch {
    /* storage blocked — accent still applies for this session */
  }
  root.classList.add('is-theming')
  window.setTimeout(() => root.classList.remove('is-theming'), 420)
  listeners.forEach(fn => fn(accent))
}

export function useAccent() {
  const [accent, setAccent] = useState<Accent>(read)

  useEffect(() => {
    setAccent(read())
    listeners.add(setAccent)
    return () => {
      listeners.delete(setAccent)
    }
  }, [])

  const next = useCallback(() => {
    applyAccent(ACCENTS[(ACCENTS.indexOf(read()) + 1) % ACCENTS.length])
  }, [])

  return { accent, setAccent: applyAccent, next }
}
