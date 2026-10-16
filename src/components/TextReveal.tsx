import { Fragment } from 'react'
import type { ElementType } from 'react'
import { useInView, usePrefersReducedMotion } from '../hooks/useObserver'

type Props = { text: string; as?: ElementType; className?: string; delay?: number; step?: number; mode?: 'words' | 'chars' }

export default function TextReveal({ text, as: Tag = 'span', className = '', delay = 0, step = 65, mode = 'words' }: Props) {
  const { ref, inView } = useInView<HTMLElement>()
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    const Plain = Tag
    return <Plain className={className}>{text}</Plain>
  }

  const units = mode === 'chars' ? Array.from(text) : text.split(' ')

  return <Tag ref={ref} className={`text-reveal${inView ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}>
    {units.map((unit, index) => <Fragment key={`${index}-${unit}`}>
      <span className="tr-word"><span className="tr-inner" style={{ transitionDelay: `${delay + index * step}ms` }}>{unit === '' ? '\u00A0' : unit}</span></span>
      {mode === 'words' && index < units.length - 1 ? ' ' : null}
    </Fragment>)}
  </Tag>
}
