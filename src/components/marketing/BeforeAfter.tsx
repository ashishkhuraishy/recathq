import { Check } from 'lucide-react'
import { SectionHeading } from '#/components/ui/SectionHeading'
import { Reveal } from '#/components/ui/Reveal'
import { cn } from '#/lib/cn'
import { afterSteps, beforeSteps } from '#/content/site'

export function BeforeAfter() {
  return (
    <section className="py-[clamp(3.4rem,7vw,6rem)]">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            kicker="The monthly chase"
            title="You already know this loop. It’s the worst part of the month."
            sub="Categorizing isn’t the hard part. Getting straight answers out of clients is. Here’s the same close, two ways."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Reveal>
            <Panel
              variant="before"
              heading="Today"
              tag="The dreaded spreadsheet"
              steps={beforeSteps}
              tallyLabel="Per client, every month"
              tallyValue="~2 hrs"
            />
          </Reveal>
          <Reveal delay={90}>
            <Panel
              variant="after"
              heading="With Squared"
              tag="One tap, synced"
              steps={afterSteps}
              tallyLabel="Per client, every month"
              tallyValue="~5 min"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

type PanelProps = {
  variant: 'before' | 'after'
  heading: string
  tag: string
  steps: string[]
  tallyLabel: string
  tallyValue: string
}

function Panel({
  variant,
  heading,
  tag,
  steps,
  tallyLabel,
  tallyValue,
}: PanelProps) {
  const after = variant === 'after'
  return (
    <div
      className={cn(
        'h-full rounded-[var(--radius-lg)] border p-6',
        after ? 'border-ink bg-ink text-white' : 'border-line bg-surface',
      )}
    >
      <h3 className="mb-[1.1rem] flex items-center gap-2.5 text-[1.18rem] font-semibold">
        {heading}
        <span
          className={cn(
            'rounded-md px-2 py-1 font-sans text-[0.7rem] font-bold uppercase tracking-[0.04em]',
            after ? 'bg-gold text-ink' : 'bg-paper-2 text-muted',
          )}
        >
          {tag}
        </span>
      </h3>

      <ul className="flex flex-col gap-2.5">
        {steps.map((step, i) => (
          <li key={step} className="flex items-start gap-2.5 text-[0.96rem] leading-[1.45]">
            <span
              className={cn(
                'mt-0.5 grid h-[22px] w-[22px] flex-none place-items-center rounded-[7px] text-[0.72rem] font-bold',
                after
                  ? 'bg-white/10 text-white'
                  : 'bg-paper-2 text-muted',
              )}
            >
              {after ? <Check className="h-3 w-3" strokeWidth={3} /> : i + 1}
            </span>
            {step}
          </li>
        ))}
      </ul>

      <div
        className={cn(
          'mt-[1.3rem] flex items-center justify-between border-t border-dashed pt-[1.1rem] text-[0.86rem] font-semibold',
          after ? 'border-white/20' : 'border-line',
        )}
      >
        <span>{tallyLabel}</span>
        <span
          className={cn(
            'font-display text-[1.5rem] font-bold',
            after ? 'text-gold' : 'text-ink',
          )}
        >
          {tallyValue}
        </span>
      </div>
    </div>
  )
}
