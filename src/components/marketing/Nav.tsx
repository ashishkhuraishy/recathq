import { useEffect, useState } from 'react'
import { Brand } from '#/components/ui/Brand'
import { ButtonLink } from '#/components/ui/Button'
import { cn } from '#/lib/cn'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b backdrop-blur-md backdrop-saturate-150 transition-colors duration-300',
        'bg-[color-mix(in_srgb,var(--color-paper)_82%,transparent)]',
        scrolled ? 'border-line' : 'border-transparent',
      )}
    >
      <div className="container-page flex h-[68px] items-center justify-between">
        <a href="#top" aria-label="Squared home">
          <Brand />
        </a>
        <nav className="flex items-center gap-1.5">
          <ButtonLink
            href="#how"
            variant="ghost"
            className="max-[560px]:hidden"
          >
            How it works
          </ButtonLink>
          <ButtonLink href="#join" variant="primary">
            Join the waitlist
          </ButtonLink>
        </nav>
      </div>
    </header>
  )
}
