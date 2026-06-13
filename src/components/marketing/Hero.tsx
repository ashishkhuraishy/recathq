import { WaitlistForm } from './WaitlistForm'
import { HeroDemoCard } from './HeroDemoCard'

export function Hero() {
  return (
    <section className="relative py-[clamp(2.6rem,6vw,5rem)] pb-[clamp(3rem,6vw,5.5rem)]">
      <div className="container-page grid items-center gap-[clamp(2rem,4vw,3.4rem)] lg:grid-cols-[1.05fr_0.95fr]">
        {/* copy */}
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-gold-soft px-2.5 py-1.5 pl-[0.55rem] text-[0.78rem] font-semibold text-gold-ink">
            <span className="h-[7px] w-[7px] rounded-full bg-gold shadow-[0_0_0_4px_rgba(243,169,60,0.2)]" />
            Coming soon · built with bookkeepers
          </span>

          <h1 className="max-w-[13ch] text-[clamp(2.35rem,5.2vw,4rem)] font-bold leading-[1.04]">
            Stop chasing clients for the answers your{' '}
            <span className="marker">books are missing</span>.
          </h1>

          <p className="mt-6 max-w-[46ch] text-[1.12rem] leading-[1.6] text-muted">
            Squared turns every uncategorized transaction and missing receipt
            into a <strong className="font-semibold text-ink">one-tap question</strong>{' '}
            your client answers from their phone. No login, no spreadsheet, no
            reminder you have to send yourself. Answers sync straight back
            to <strong className="font-semibold text-ink">QuickBooks</strong> and{' '}
            <strong className="font-semibold text-ink">Xero</strong>.
          </p>

          <div className="mt-8">
            <WaitlistForm />
            <p className="mt-3.5 flex flex-wrap items-center gap-2 text-[0.84rem] text-muted">
              <b className="font-semibold text-ink">No spam.</b> Just an early
              invite.
              <span className="inline-block h-1 w-1 rounded-full bg-muted-2" />
              Free for your first clients while in beta.
            </p>
          </div>
        </div>

        {/* signature demo */}
        <div className="mx-auto w-full max-w-[440px] lg:max-w-none">
          <HeroDemoCard />
        </div>
      </div>
    </section>
  )
}
