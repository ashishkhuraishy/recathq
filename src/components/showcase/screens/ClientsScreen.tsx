import { Plus } from 'lucide-react'
import { AppShell } from '../AppShell'
import { Pill } from '#/components/ui/Pill'
import { Card } from '#/components/ui/Card'
import { cn } from '#/lib/cn'
import { clients, dashboardStats } from '#/content/app'

const statusTone = { wait: 'gold', clear: 'green', draft: 'muted' } as const
const dotColor: Record<string, string> = {
  gold: 'bg-gold',
  green: 'bg-green',
  ink: 'bg-ink',
}

export function ClientsScreen() {
  return (
    <AppShell clientCount={3}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[clamp(1.25rem,4.5vw,1.6rem)] font-bold">Clients</h1>
        <button className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[0.88rem] font-semibold text-white shadow-soft transition hover:-translate-y-px hover:shadow-lift">
          <Plus className="h-[15px] w-[15px]" strokeWidth={2} />
          Connect client
        </button>
      </div>

      {/* stats */}
      <div className="mb-6 grid gap-3.5 sm:grid-cols-3">
        {dashboardStats.map((s) => (
          <Card key={s.label} className="px-4 py-4">
            <div className="flex items-center gap-1.5 text-[0.78rem] font-medium text-muted">
              <span className={cn('h-2 w-2 rounded-full', dotColor[s.dot])} />
              {s.label}
            </div>
            <div className="mt-1.5 font-display text-[clamp(1.5rem,5vw,1.9rem)] font-bold leading-none">
              {s.value}{' '}
              <small className="font-sans text-[0.82rem] font-medium text-muted">
                {s.unit}
              </small>
            </div>
          </Card>
        ))}
      </div>

      {/* clients table */}
      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
          <h3 className="text-[1rem] font-semibold">Your clients</h3>
          <span className="text-[0.8rem] text-muted">Updated just now</span>
        </div>
        <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr>
              {['Client', 'Ledger', 'Status', 'Open', ''].map((h, i) => (
                <th
                  key={i}
                  className="px-4 py-2.5 text-left text-[0.72rem] font-semibold uppercase tracking-[0.05em] text-muted-2"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.name} className="transition-colors hover:bg-paper">
                <td className="border-t border-line-2 px-4 py-3.5">
                  <div className="flex items-center gap-2.5 whitespace-nowrap font-semibold">
                    <span
                      className="grid h-8 w-8 flex-none place-items-center rounded-[9px] font-display text-[0.8rem] font-bold text-white"
                      style={{ background: c.color }}
                    >
                      {c.initials}
                    </span>
                    {c.name}
                  </div>
                </td>
                <td className="border-t border-line-2 px-4 py-3.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-2 px-2 py-1 text-[0.74rem] font-semibold text-muted">
                    <span
                      className={
                        c.ledger === 'qbo'
                          ? 'h-[11px] w-[11px] flex-none rounded-[3px] bg-green'
                          : 'h-[11px] w-[11px] flex-none rounded-full bg-blue'
                      }
                    />
                    {c.ledger === 'qbo' ? 'QuickBooks' : 'Xero'}
                  </span>
                </td>
                <td className="border-t border-line-2 px-4 py-3.5">
                  <Pill tone={statusTone[c.status]} dot>
                    {c.statusLabel}
                  </Pill>
                </td>
                <td className="nums border-t border-line-2 px-4 py-3.5 text-[0.92rem]">
                  {c.open}
                </td>
                <td className="border-t border-line-2 px-4 py-3.5 text-right">
                  <span className="whitespace-nowrap text-[0.84rem] font-semibold text-gold-ink">
                    Open →
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </Card>
    </AppShell>
  )
}
