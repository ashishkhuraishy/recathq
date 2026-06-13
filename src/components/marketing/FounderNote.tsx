import { Reveal } from '#/components/ui/Reveal'

export function FounderNote() {
  return (
    <section className="pt-[clamp(3.4rem,7vw,6rem)] pb-[clamp(1.4rem,3vw,2.2rem)]">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-ink p-[clamp(2rem,4vw,3rem)] text-white">
            {/* warm glow accent */}
            <div className="pointer-events-none absolute -bottom-20 right-[-60px] h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle,rgba(243,169,60,0.25),transparent_65%)]" />
            <p className="relative z-[2] max-w-[30ch] font-display text-[clamp(1.3rem,2.6vw,1.85rem)] font-semibold leading-[1.3]">
              I’m building this <span className="text-gold">with</span>{' '}
              bookkeepers, shaped by the people who live the chase every month.
              If you’ll spend 20 minutes telling me where it actually hurts,
              you’ll help shape what gets built, and get it free while we’re in
              beta.
            </p>
            <p className="relative z-[2] mt-6 text-[0.92rem] text-white/70">
              Tell me you’re in below, and I’ll reach out personally.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
