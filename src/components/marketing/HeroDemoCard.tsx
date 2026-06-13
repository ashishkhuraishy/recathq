import { useEffect, useState } from 'react'
import { Check, Link2 } from 'lucide-react'
import { Card } from '#/components/ui/Card'
import { Pill } from '#/components/ui/Pill'
import { useInView } from '#/lib/useInView'
import { cn } from '#/lib/cn'
import { heroQuestions } from '#/content/site'

/**
 * The hero's signature: a client's magic-link card where three flagged
 * questions resolve one-by-one, then sync to the ledger. Loops while visible.
 */
export function HeroDemoCard() {
  const [ref, inView] = useInView<HTMLDivElement>(0.4)
  const [resolved, setResolved] = useState(0)
  const [synced, setSynced] = useState(false)

  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timers: Array<ReturnType<typeof setTimeout>> = []
    const total = heroQuestions.length

    const run = () => {
      setResolved(0)
      setSynced(false)
      if (reduce) {
        setResolved(total)
        setSynced(true)
        return
      }
      heroQuestions.forEach((_, i) => {
        timers.push(setTimeout(() => setResolved(i + 1), 900 + i * 1100))
      })
      timers.push(setTimeout(() => setSynced(true), 900 + total * 1100 + 300))
      timers.push(setTimeout(run, 900 + total * 1100 + 3400))
    }
    run()
    return () => timers.forEach(clearTimeout)
  }, [inView])

  return (
    <div ref={ref} className="relative">
      {/* soft accent blobs behind the card */}
      <span className="pointer-events-none absolute -right-8 -top-10 h-[230px] w-[230px] rounded-[40%] bg-gold-soft opacity-50 blur-[36px]" />
      <span className="pointer-events-none absolute -bottom-12 -left-10 h-[200px] w-[200px] rounded-[40%] bg-green-soft opacity-50 blur-[36px]" />

      <Card
        className="relative z-[2] overflow-hidden rounded-[var(--radius-lg)] shadow-float"
        aria-label="Preview of the client view: three questions resolving"
      >
        {/* header */}
        <div className="flex items-center gap-2.5 border-b border-line bg-gradient-to-b from-surface to-paper px-[1.15rem] py-[0.95rem]">
          <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-ink font-display text-[0.85rem] font-bold text-white">
            M
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[0.9rem] font-semibold">
              3 quick questions
            </span>
            <span className="block truncate text-[0.8rem] text-muted">
              Dana, your bookkeeper
            </span>
          </span>
          <span className="ml-auto flex flex-none items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper-2 px-2.5 py-1 text-[0.72rem] font-semibold text-muted">
            <Link2 className="h-3 w-3 flex-none" />
            magic link
          </span>
        </div>

        {/* rows */}
        <div className="px-3 pb-1.5 pt-2">
          {heroQuestions.map((q, i) => {
            const isResolved = i < resolved
            return (
              <div
                key={q.merchant}
                className={cn(
                  'my-1.5 grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 rounded-[var(--radius-sm)] border border-transparent px-2.5 py-3 transition-colors duration-500',
                  isResolved && 'bg-green-soft/55',
                )}
              >
                <div className="col-start-1 flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span className="text-[0.95rem] font-semibold">
                    {q.merchant}
                  </span>
                  <span className="nums text-[0.82rem] text-muted">
                    {q.amount}
                  </span>
                  <span className="nums text-[0.74rem] text-muted-2">
                    {q.date}
                  </span>
                </div>

                <div
                  className={cn(
                    'col-start-1 mt-0.5 text-[0.85rem] transition-colors',
                    isResolved
                      ? 'font-medium text-ink before:text-green-ink before:content-["“"] after:text-green-ink after:content-["”"]'
                      : 'text-muted',
                  )}
                >
                  {isResolved ? q.answer : q.ask}
                </div>

                <div className="col-start-2 row-span-2 row-start-1 self-center">
                  {isResolved ? (
                    <Pill tone="green">
                      <Check className="h-3 w-3" strokeWidth={3} />
                      {q.resolvedLabel}
                    </Pill>
                  ) : (
                    <Pill tone="gold" dot="pulse">
                      Needs you
                    </Pill>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* footer / sync */}
        <div className="flex items-center gap-2.5 border-t border-line px-[1.15rem] py-[0.85rem] text-[0.84rem] text-muted">
          <span className="inline-flex items-center gap-1.5 font-bold text-ink">
            <span className="h-3.5 w-3.5 rounded bg-green" />
            QuickBooks
          </span>
          <span
            className={cn(
              'ml-auto inline-flex items-center gap-1.5 font-semibold text-green-ink transition-opacity duration-500',
              synced ? 'opacity-100' : 'opacity-30',
            )}
          >
            <Check className="h-[15px] w-[15px]" strokeWidth={2.4} />
            All synced
          </span>
        </div>
      </Card>
    </div>
  )
}
