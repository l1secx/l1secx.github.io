import ScrambleText from './ScrambleText'
import TextReveal from './TextReveal'
import { useInView } from '../hooks/useObserver'
import { SECTION_COUNT } from '../data/site'

type Props = { index: string; title: string; detail?: string }

export default function SectionHeading({ index, title, detail }: Props) {
  const label = index === 'BLOG' ? index : `${index} / ${SECTION_COUNT}`
  const { ref, inView } = useInView<HTMLDivElement>()
  return <div className={`section-heading${inView ? ' is-visible' : ''}`} ref={ref}>
    <ScrambleText className="section-index" text={label} />
    <div className="section-heading-body">
      <h2 className="section-title glitch"><TextReveal as="span" text={title} step={72} /></h2>
      {detail && <p>{detail}</p>}
    </div>
  </div>
}
