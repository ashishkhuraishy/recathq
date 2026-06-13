import { cn } from '#/lib/cn'

type Variant = 'primary' | 'gold' | 'green' | 'ghost'
type Size = 'md' | 'sm'

const base =
  'inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap rounded-full border border-transparent cursor-pointer transition-[transform,box-shadow,background,border-color] duration-200 ease-[var(--ease-out-soft)] disabled:opacity-60 disabled:cursor-not-allowed'

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-white shadow-soft hover:-translate-y-0.5 hover:shadow-lift',
  gold: 'bg-gold text-ink shadow-gold hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-10px_rgba(243,169,60,0.85)]',
  green: 'bg-green text-white hover:-translate-y-0.5 hover:shadow-green',
  ghost:
    'bg-transparent text-ink border-line hover:border-ink hover:-translate-y-0.5',
}

const sizes: Record<Size, string> = {
  md: 'text-[0.97rem] px-5 py-[0.82rem]',
  sm: 'text-[0.84rem] px-3.5 py-[0.46rem]',
}

type ButtonProps = {
  variant?: Variant
  size?: Size
} & React.ButtonHTMLAttributes<HTMLButtonElement>

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  )
}

type ButtonLinkProps = {
  variant?: Variant
  size?: Size
} & React.AnchorHTMLAttributes<HTMLAnchorElement>

/** Same look as Button, rendered as an anchor for nav/CTAs. */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  )
}
