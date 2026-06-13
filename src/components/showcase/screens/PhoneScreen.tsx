import { useState } from 'react'
import { Camera, Check, Lock, Plus } from 'lucide-react'
import { Button } from '#/components/ui/Button'
import { cn } from '#/lib/cn'
import { phoneQuestions } from '#/content/app'

type View = 'answer' | 'done'

/** The client's no-login magic-link page, rendered inside a phone frame. */
export function PhoneScreen() {
  const [view, setView] = useState<View>('answer')

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      {/* answering / done toggle */}
      <div className="inline-flex gap-1 rounded-full border border-line bg-paper-2 p-1">
        {(['answer', 'done'] as const).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={cn(
              'rounded-full px-3.5 py-1.5 text-[0.82rem] font-semibold transition',
              view === v ? 'bg-ink text-white' : 'text-muted',
            )}
          >
            {v === 'answer' ? 'Answering' : 'All done'}
          </button>
        ))}
      </div>

      <PhoneFrame>
        {view === 'answer' ? <AnswerView /> : <DoneView />}
      </PhoneFrame>
    </div>
  )
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-[360px] max-w-[92vw] flex-none rounded-[42px] bg-ink p-[11px] shadow-float">
      <div className="relative flex h-[700px] flex-col overflow-hidden rounded-[32px] bg-paper">
        <span className="absolute left-1/2 top-0 z-[5] h-[26px] w-[120px] -translate-x-1/2 rounded-b-2xl bg-ink" />
        {children}
      </div>
    </div>
  )
}

function AnswerView() {
  return (
    <div className="flex h-full flex-col">
      {/* head */}
      <div className="border-b border-line bg-surface px-5 pb-4 pt-8">
        <div className="mb-3.5 flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-display text-[0.85rem] font-bold text-white">
            DR
          </span>
          <span className="text-[0.84rem] leading-tight">
            <b className="font-semibold">Dana from Rivera Bookkeeping</b>
            <br />
            <span className="text-[0.76rem] text-muted">
              has a few quick questions
            </span>
          </span>
        </div>
        <h2 className="text-[clamp(1.1rem,4.5vw,1.25rem)] font-bold">3 quick questions</h2>
        <p className="mt-1 text-[0.84rem] text-muted">
          About your March transactions. Takes about 2 minutes, no login
          needed.
        </p>
        <div className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-paper-2">
          <span className="block h-full w-1/3 rounded-full bg-gold" />
        </div>
      </div>

      {/* body */}
      <div className="flex-1 overflow-auto px-3.5 py-3.5">
        {phoneQuestions.map((q) => (
          <div
            key={q.merchant}
            className="mb-3 rounded-[14px] border border-line bg-surface p-3.5"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-[0.95rem] font-semibold">{q.merchant}</span>
              <span className="nums ml-auto text-[0.9rem] font-bold">
                {q.amount}
              </span>
            </div>
            <div className="nums text-[0.72rem] text-muted-2">{q.date}</div>
            <p className="my-2 text-[0.86rem] font-medium text-ink">{q.ask}</p>

            <div className="flex flex-col gap-2">
              {q.field === 'select' ? (
                <div className="flex items-center justify-between rounded-[9px] border border-line bg-paper px-2.5 py-2.5 text-[0.84rem]">
                  {q.answer}
                  <span className="text-muted-2">▾</span>
                </div>
              ) : (
                <textarea
                  rows={2}
                  defaultValue={q.answer}
                  placeholder="Type a quick note…"
                  autoComplete="off"
                  data-1p-ignore
                  data-lpignore="true"
                  data-protonpass-ignore="true"
                  data-form-type="other"
                  className="w-full resize-none rounded-[9px] border border-line bg-paper px-2.5 py-2 text-[0.84rem] text-ink outline-none"
                />
              )}
              <ReceiptRow state={q.receipt} />
            </div>
          </div>
        ))}
      </div>

      {/* foot */}
      <div className="border-t border-line bg-surface px-4 pb-4 pt-3.5">
        <Button variant="gold" className="w-full justify-center py-3.5">
          Submit answers
        </Button>
        <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[0.72rem] text-muted-2">
          <Lock className="h-3 w-3" strokeWidth={1.8} />
          Secure link · only Dana can see your answers
        </div>
      </div>
    </div>
  )
}

function ReceiptRow({ state }: { state: 'done' | 'optional' | 'snap' }) {
  if (state === 'done') {
    return (
      <div className="flex items-center justify-center gap-2 rounded-[9px] border border-green/30 bg-green-soft px-3 py-2.5 text-[0.82rem] font-semibold text-green-ink">
        <Check className="h-[15px] w-[15px]" strokeWidth={2} />
        receipt.jpg added
      </div>
    )
  }
  const label = state === 'optional' ? 'Add a receipt (optional)' : 'Snap or upload receipt'
  const Icon = state === 'optional' ? Plus : Camera
  return (
    <div className="flex items-center justify-center gap-2 rounded-[9px] border-[1.5px] border-dashed border-line px-3 py-2.5 text-[0.82rem] font-medium text-muted">
      <Icon className="h-[15px] w-[15px]" strokeWidth={1.8} />
      {label}
    </div>
  )
}

function DoneView() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-paper px-7 text-center">
      <div className="mb-6 grid h-[84px] w-[84px] place-items-center rounded-full bg-green-soft">
        <Check className="h-10 w-10 text-green" strokeWidth={2.6} />
      </div>
      <h2 className="mb-2 text-[clamp(1.3rem,5vw,1.5rem)] font-bold">All done. Thank you!</h2>
      <p className="text-[0.92rem] leading-[1.5] text-muted">
        Your answers went straight to Dana. There’s nothing else you need to do.
      </p>
      <div className="mt-6 w-full rounded-xl border border-line bg-surface px-4 py-3 text-[0.84rem] text-muted">
        <b className="text-ink">3 questions answered</b> ·{' '}
        <b className="text-ink">2 receipts added</b>
        <br />
        Dana will take it from here.
      </div>
    </div>
  )
}
