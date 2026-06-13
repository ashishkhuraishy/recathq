import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '#/components/ui/Button'
import { cn } from '#/lib/cn'

/**
 * Waitlist capture. Wire a real endpoint via the `endpoint` prop (Formspree /
 * Tally / your server fn). Until then it shows a friendly success state.
 */
type WaitlistFormProps = {
  endpoint?: string
  cta?: string
  successText?: string
  className?: string
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

export function WaitlistForm({
  endpoint,
  cta = 'Get early access',
  successText = "You're on the list. I'll email you before launch, and I read every reply.",
  className,
}: WaitlistFormProps) {
  const [done, setDone] = useState(false)
  const [shake, setShake] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim()
    if (!EMAIL_RE.test(email)) {
      setShake(true)
      setTimeout(() => setShake(false), 320)
      return
    }
    if (endpoint) {
      try {
        await fetch(endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form),
        })
      } catch {
        /* still show success so the visitor isn't blocked */
      }
    }
    setDone(true)
  }

  if (done) {
    return (
      <div
        role="status"
        className={cn(
          'flex animate-pop items-center gap-3 rounded-[var(--radius-sm)] border border-green/30 bg-green-soft px-[1.15rem] py-[0.95rem] text-[0.96rem] font-medium text-green-ink',
          className,
        )}
      >
        <Check className="h-5 w-5 flex-none" strokeWidth={2.6} />
        <span>{successText}</span>
      </div>
    )
  }

  return (
    <div className={cn('max-w-[460px]', className)}>
      <form
        onSubmit={onSubmit}
        noValidate
        className={cn(
          'flex gap-2 rounded-full border border-line bg-surface p-[0.45rem] shadow-soft max-[560px]:flex-col max-[560px]:rounded-[var(--radius-sm)] max-[560px]:p-2.5',
          shake && 'animate-pop',
        )}
      >
        <input
          type="email"
          name="email"
          required
          aria-label="Work email"
          placeholder="you@yourfirm.com"
          className="min-w-0 flex-1 border-0 bg-transparent px-3.5 py-2 text-[0.98rem] text-ink outline-none placeholder:text-muted-2"
        />
        <Button type="submit" variant="gold" className="max-[560px]:justify-center">
          {cta}
        </Button>
      </form>
    </div>
  )
}
