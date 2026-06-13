import { Check, FileText, Link2, Send } from 'lucide-react'
import { AppShell } from '../AppShell'
import { Button } from '#/components/ui/Button'
import { Card } from '#/components/ui/Card'
import { cn } from '#/lib/cn'
import { answers, openTransactions } from '#/content/app'

export function WorkspaceScreen() {
  const selectedCount = openTransactions.filter((t) => t.selected).length

  return (
    <AppShell clientCount={3}>
      {/* top bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-1 text-[0.82rem] text-muted">
            <span className="font-semibold text-gold-ink">Clients</span> /
            Northside Bakery
          </div>
          <h1 className="text-[clamp(1.25rem,4.5vw,1.6rem)] font-bold">Northside Bakery</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm">
            <Link2 className="h-[15px] w-[15px]" strokeWidth={2} />
            Copy link
          </Button>
          <Button variant="gold" size="sm">
            <Send className="h-[15px] w-[15px]" strokeWidth={2} />
            Send {selectedCount} questions
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* LEFT — open transactions */}
        <div>
          <ColHeading n={openTransactions.length}>
            Uncategorized in QuickBooks
          </ColHeading>

          <div className="mb-3.5 flex items-center gap-2.5 rounded-[var(--radius-sm)] border border-dashed border-line bg-surface p-3.5">
            <span className="text-[0.86rem] text-muted">
              <b className="text-ink">{selectedCount} selected</b>, ready to
              send
            </span>
            <Button variant="ghost" size="sm" className="ml-auto">
              Select all
            </Button>
          </div>

          {openTransactions.map((t) => (
            <Card
              key={t.merchant}
              className="mb-2.5 p-3.5 transition-[box-shadow,border-color] duration-200 hover:border-muted-2 hover:shadow-soft"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={cn(
                    'grid h-[18px] w-[18px] flex-none place-items-center rounded-[5px] border-2',
                    t.selected
                      ? 'border-ink bg-ink text-white'
                      : 'border-line',
                  )}
                >
                  {t.selected && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                </span>
                <span className="text-[0.92rem] font-semibold">{t.merchant}</span>
                <span className="nums ml-auto text-[0.86rem] font-semibold">
                  {t.amount}
                </span>
                <span className="nums text-[0.74rem] text-muted-2">{t.date}</span>
              </div>
              <div className="mt-2.5 flex items-center gap-2">
                <span className="flex-none text-[0.7rem] font-semibold text-muted">
                  Ask:
                </span>
                <input
                  defaultValue={t.ask}
                  placeholder="Add a question…"
                  autoComplete="off"
                  data-1p-ignore
                  data-lpignore="true"
                  data-protonpass-ignore="true"
                  data-form-type="other"
                  className="flex-1 rounded-lg border border-line bg-paper px-2.5 py-1.5 text-[0.82rem] text-ink outline-none focus:border-muted-2"
                />
              </div>
            </Card>
          ))}
        </div>

        {/* RIGHT — answers */}
        <div>
          <ColHeading n={answers.length}>Answers from client</ColHeading>

          {answers.map((a) => (
            <div
              key={a.merchant}
              className={cn(
                'mb-2.5 rounded-[var(--radius-sm)] border border-line bg-surface p-3.5 border-l-[3px]',
                a.synced ? 'border-l-muted-2 opacity-75' : 'border-l-green',
              )}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-[0.92rem] font-semibold">{a.merchant}</span>
                <span className="nums ml-auto text-[0.86rem] font-semibold">
                  {a.amount}
                </span>
                {a.synced && (
                  <span className="inline-flex items-center gap-1 text-[0.74rem] font-bold text-green-ink">
                    <Check className="h-[13px] w-[13px]" strokeWidth={2.4} />
                    Synced
                  </span>
                )}
              </div>

              <p
                className={cn(
                  'mt-2 rounded-lg px-2.5 py-2 text-[0.88rem] before:content-["“"] after:content-["”"]',
                  a.synced
                    ? 'bg-paper-2 text-muted'
                    : 'bg-green-soft text-green-ink',
                )}
              >
                {a.reply}
              </p>

              <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                <span className="rounded-[7px] border border-line bg-paper-2 px-2 py-1 text-[0.76rem] font-semibold text-ink">
                  {a.category}
                </span>
                {a.receipt && (
                  <span className="flex items-center gap-1 text-[0.74rem] text-muted">
                    <FileText className="h-[13px] w-[13px]" strokeWidth={1.8} />
                    {a.receipt}
                  </span>
                )}
                {a.synced ? (
                  <Button variant="ghost" size="sm" className="ml-auto">
                    Undo
                  </Button>
                ) : (
                  <Button variant="green" size="sm" className="ml-auto">
                    Approve &amp; sync
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}

function ColHeading({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <h3 className="mb-3 flex items-center gap-2 text-[0.82rem] font-bold uppercase tracking-[0.05em] text-muted-2">
      <span className="rounded-[5px] bg-ink px-1.5 py-px font-mono text-[0.7rem] text-white">
        {n}
      </span>
      {children}
    </h3>
  )
}
