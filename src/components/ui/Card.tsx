import { cn } from '#/lib/cn'

type CardProps = {
  as?: 'div' | 'article' | 'li'
  className?: string
  children: React.ReactNode
}

/** Surface card with hairline border. The base building block for panels. */
export function Card({ as: Tag = 'div', className, children }: CardProps) {
  return (
    <Tag
      className={cn(
        'rounded-[var(--radius-sm)] border border-line bg-surface',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
