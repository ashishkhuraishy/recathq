import { cn } from '#/lib/cn'

type EyebrowProps = {
  children: React.ReactNode
  className?: string
}

/** Small uppercase kicker above a section title. */
export function Kicker({ children, className }: EyebrowProps) {
  return (
    <span
      className={cn(
        'text-[0.8rem] font-bold uppercase tracking-[0.08em] text-gold-ink',
        className,
      )}
    >
      {children}
    </span>
  )
}

type SectionHeadingProps = {
  kicker?: string
  title: React.ReactNode
  sub?: React.ReactNode
  className?: string
  align?: 'left' | 'center'
}

/** Kicker + title + optional subtitle, used to open every section. */
export function SectionHeading({
  kicker,
  title,
  sub,
  className,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-[62ch]',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {kicker && <Kicker>{kicker}</Kicker>}
      <h2
        className={cn(
          'mt-2.5 max-w-[20ch] text-[clamp(1.9rem,4vw,2.9rem)] font-bold',
          align === 'center' && 'mx-auto',
        )}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={cn(
            'mt-4 max-w-[54ch] text-[1.08rem] text-muted',
            align === 'center' && 'mx-auto',
          )}
        >
          {sub}
        </p>
      )}
    </div>
  )
}
