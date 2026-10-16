type Props = { text: string; className?: string; as?: 'span' | 'h1' | 'h2' | 'h3' | 'div' | 'em'; auto?: boolean }

export default function GlitchText({ text, className = '', as: Tag = 'span', auto = false }: Props) {
  return <Tag className={`glitch${auto ? ' glitch--auto' : ''}${className ? ` ${className}` : ''}`}>{text}</Tag>
}
