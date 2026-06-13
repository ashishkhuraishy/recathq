import { cn } from '#/lib/cn'
import { useInView } from '#/lib/useInView'

type RevealProps = {
  as?: 'div' | 'section' | 'li'
  /** stagger delay in ms */
  delay?: number
  className?: string
  children: React.ReactNode
}

/** Fades + lifts its children in once scrolled into view. */
export function Reveal({
  as: Tag = 'div',
  delay = 0,
  className,
  children,
}: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <Tag
      ref={ref as never}
      data-in={inView}
      className={cn('reveal', className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
