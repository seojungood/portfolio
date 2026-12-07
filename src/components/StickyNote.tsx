import type { CSSProperties, ReactNode } from 'react'

type Tone = 'yellow' | 'pink' | 'blue' | 'green' | 'amber' | 'ink'
type Size = 'sm' | 'md' | 'lg'

type StickyNoteProps = {
  title?: string
  tone?: Tone
  tilt?: number
  size?: Size
  className?: string
  style?: CSSProperties
  ribbon?: string
  children: ReactNode
  as?: 'article' | 'div' | 'section'
}

export function StickyNote({
  title,
  tone = 'yellow',
  tilt = -2,
  size = 'md',
  className = '',
  style,
  ribbon,
  children,
  as: Tag = 'article',
}: StickyNoteProps) {
  return (
    <Tag
      className={`sticky-note tone-${tone} size-${size} ${className}`}
      style={{ '--tilt': `${tilt}deg`, ...style } as CSSProperties}
    >
      <span className="tape" aria-hidden="true" />
      <span className="note-curl" aria-hidden="true" />
      {ribbon ? <span className="ribbon">{ribbon}</span> : null}
      {title ? <h2 className="sticky-title">{title}</h2> : null}
      {children}
    </Tag>
  )
}
