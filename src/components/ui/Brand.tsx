import { cn } from '#/lib/cn'

type BrandMarkProps = {
  /** square size in px */
  size?: number
  /** dark = ink square (on light bg); light = white square (on dark bg) */
  variant?: 'dark' | 'light'
  className?: string
}

/** The Squared glyph: a ledger square with a gold pip and a green check. */
export function BrandMark({
  size = 30,
  variant = 'dark',
  className,
}: BrandMarkProps) {
  const square = variant === 'dark' ? 'var(--color-ink)' : '#ffffff'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 30 30"
      fill="none"
      aria-hidden="true"
      className={cn('flex-none', className)}
      style={{ filter: 'drop-shadow(0 1px 2px rgba(22,30,46,0.12))' }}
    >
      <rect width="30" height="30" rx="9" fill={square} />
      <rect x="7" y="13" width="6" height="6" rx="2" fill="var(--color-gold)" />
      <path
        d="M10.5 9.8 l3 3 l6.5 -7"
        stroke="var(--color-green)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type BrandProps = {
  size?: number
  variant?: 'dark' | 'light'
  className?: string
  /** font-size of the wordmark, in rem */
  textSize?: string
}

/** Glyph + "Squared" wordmark. */
export function Brand({
  size = 30,
  variant = 'dark',
  textSize = '1.32rem',
  className,
}: BrandProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 font-display font-extrabold tracking-[-0.03em]',
        variant === 'light' ? 'text-white' : 'text-ink',
        className,
      )}
      style={{ fontSize: textSize }}
    >
      <BrandMark size={size} variant={variant} />
      Squared
    </span>
  )
}
