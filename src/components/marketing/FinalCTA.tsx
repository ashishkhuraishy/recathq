import { WaitlistForm } from './WaitlistForm'

export function FinalCTA() {
  return (
    <section id="join" className="scroll-mt-20 pt-[clamp(1.8rem,3.5vw,2.8rem)] pb-[clamp(3.4rem,7vw,6rem)] text-center">
      <div className="container-page">
        <h2 className="mx-auto max-w-[20ch] text-[clamp(2rem,4.4vw,3.1rem)] font-bold">
          Be first in line. Help shape what gets built.
        </h2>
        <p className="mx-auto mt-4 max-w-[48ch] text-[1.08rem] text-muted">
          Drop your email for an early invite. Or if you’re a bookkeeper who’s
          lived this pain, hit me up and let’s talk.
        </p>

        <WaitlistForm
          className="mx-auto mt-8"
          cta="Join the waitlist"
          successText="You're on the list. Talk soon, and watch your inbox."
        />

        <p className="mt-5 text-[0.92rem] text-muted">
          Rather just chat?{' '}
          <a
            href="mailto:hello@squared.app?subject=I'm%20interested%20in%20Squared"
            className="font-semibold text-ink [border-bottom:2px_solid_var(--color-gold)] pb-px"
          >
            Email me directly →
          </a>
        </p>
      </div>
    </section>
  )
}
