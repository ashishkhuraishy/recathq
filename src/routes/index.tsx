import { createFileRoute } from '@tanstack/react-router'
import { Nav } from '#/components/marketing/Nav'
import { Hero } from '#/components/marketing/Hero'
import { ToolStrip } from '#/components/marketing/ToolStrip'
import { BeforeAfter } from '#/components/marketing/BeforeAfter'
import { ProductShowcase } from '#/components/showcase/ProductShowcase'
import { HowItWorks } from '#/components/marketing/HowItWorks'
import { ValueProps } from '#/components/marketing/ValueProps'
import { FounderNote } from '#/components/marketing/FounderNote'
import { FinalCTA } from '#/components/marketing/FinalCTA'
import { Footer } from '#/components/marketing/Footer'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <ToolStrip />
        <BeforeAfter />
        <ProductShowcase />
        <HowItWorks />
        <ValueProps />
        <FounderNote />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
