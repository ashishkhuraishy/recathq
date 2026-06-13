import { Brand } from '#/components/ui/Brand'

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-2 py-9">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 text-[0.86rem] text-muted">
        <a href="#top" aria-label="Squared home">
          <Brand size={24} textSize="1.1rem" />
        </a>
        <span>
          © 2026 Squared · The end of the email chase for bookkeepers.
        </span>
        <a href="#join" className="font-semibold text-ink">
          Join the waitlist →
        </a>
      </div>
    </footer>
  )
}
