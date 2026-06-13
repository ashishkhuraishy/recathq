import { SectionHeading } from '#/components/ui/SectionHeading'
import { Reveal } from '#/components/ui/Reveal'
import { Card } from '#/components/ui/Card'
import { howItWorks } from '#/content/site'

export function HowItWorks() {
  return (
    <section
      id="how"
      className="scroll-mt-20 py-[clamp(3.4rem,7vw,6rem)]"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            kicker="How it works"
            title="Connect once. Then it runs itself."
          />
        </Reveal>

        <div className="mt-11 grid gap-4 md:grid-cols-3">
          {howItWorks.map((step, i) => (
            <Reveal key={step.title} delay={i * 90}>
              <Card className="group h-full p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="mb-[1.1rem] grid h-[34px] w-[34px] place-items-center rounded-[10px] bg-gold-soft font-mono text-[0.82rem] font-bold text-gold-ink">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="mb-2 text-[1.16rem] font-semibold">{step.title}</h3>
                <p className="text-[0.95rem] leading-[1.5] text-muted">
                  {step.body}
                </p>
                <div className="mt-3.5 font-mono text-[0.78rem] text-muted-2">
                  → {step.note}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
