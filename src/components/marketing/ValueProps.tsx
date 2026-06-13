import { Layers, Link2, TrendingUp } from 'lucide-react'
import { SectionHeading } from '#/components/ui/SectionHeading'
import { Reveal } from '#/components/ui/Reveal'
import { Card } from '#/components/ui/Card'
import { valueProps } from '#/content/site'

const icons = {
  link: Link2,
  layers: Layers,
  trending: TrendingUp,
}

export function ValueProps() {
  return (
    <section className="border-y border-line bg-paper-2 py-[clamp(3.4rem,7vw,6rem)]">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            kicker="Why bookkeepers want it"
            title="Built for the one job nobody made software for."
          />
        </Reveal>

        <div className="mt-11 grid gap-4 md:grid-cols-3">
          {valueProps.map((prop, i) => {
            const Icon = icons[prop.icon]
            return (
              <Reveal key={prop.title} delay={i * 90}>
                <Card className="group h-full p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="mb-4 grid h-[42px] w-[42px] place-items-center rounded-xl border border-line bg-paper-2">
                    <Icon className="h-[21px] w-[21px] text-ink" strokeWidth={1.7} />
                  </div>
                  <h3 className="mb-1.5 text-[1.08rem] font-semibold">
                    {prop.title}
                  </h3>
                  <p className="text-[0.94rem] leading-[1.5] text-muted">
                    {prop.body}
                  </p>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
