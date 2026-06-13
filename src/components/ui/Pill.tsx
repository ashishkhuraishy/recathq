import { cn } from '#/lib/cn'

type Tone = 'gold' | 'green' | 'muted' | 'blue'

const tones: Record<Tone, string> = {
  gold: 'text-gold-ink bg-gold-soft',
  green: 'text-green-ink bg-green-soft',
  muted: 'text-muted bg-paper-2',
  blue: 'text-blue bg-blue-soft',
}

const dotTones: Record<Tone, string> = {
  gold: 'bg-gold',
  green: 'bg-green',
  muted: 'bg-muted-2',
  blue: 'bg-blue',
}

type PillProps = {
  tone?: Tone
  /** Show a leading status dot. Use `pulse` to animate it (open items). */
  dot?: boolean | 'pulse'
  className?: string
  children: React.ReactNode
}

/** Small status chip — waiting / answered / synced, etc. */
export function Pill({ tone = 'muted', dot, className, children }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.78rem] font-semibold',
        tones[tone],
        className,
      )}
    >
      {dot && (
        <span
          className={cn(
            'h-[7px] w-[7px] flex-none rounded-full',
            dotTones[tone],
            dot === 'pulse' && 'animate-pulse-ring',
          )}
        />
      )}
      {children}
    </span>
  )
}
