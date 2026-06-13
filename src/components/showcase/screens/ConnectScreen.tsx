import { Zap } from 'lucide-react'
import { AppShell } from '../AppShell'

export function ConnectScreen() {
  return (
    <AppShell>
      <div className="grid min-h-[480px] place-items-center px-6 text-center">
        <div className="max-w-[440px]">
          <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-[18px] bg-gold-soft">
            <Zap className="h-[30px] w-[30px] text-gold-ink" strokeWidth={1.7} />
          </div>
          <h1 className="mb-3 text-[clamp(1.3rem,5vw,1.7rem)] font-bold">
            Let’s connect your first client
          </h1>
          <p className="mb-6 text-[1rem] text-muted">
            Recat reads the uncategorized transactions, missing receipts, and
            open questions straight from their books, so you never build a
            chase spreadsheet again.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <ConnectOption ledger="qbo" label="Connect QuickBooks Online" />
            <ConnectOption ledger="xero" label="Connect Xero" />
          </div>
          <p className="mt-5 text-[0.8rem] text-muted-2">
            🔒 Read-only access. Recat never writes to the ledger until you
            approve each change.
          </p>
        </div>
      </div>
    </AppShell>
  )
}

function ConnectOption({
  ledger,
  label,
}: {
  ledger: 'qbo' | 'xero'
  label: string
}) {
  return (
    <button className="flex items-center gap-2.5 rounded-full border border-line bg-surface px-5 py-2.5 text-[0.92rem] font-semibold transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-lift">
      <span
        className={
          ledger === 'qbo'
            ? 'h-[18px] w-[18px] flex-none rounded-full bg-green'
            : 'h-[18px] w-[18px] flex-none rounded-full bg-blue'
        }
      />
      {label}
    </button>
  )
}
