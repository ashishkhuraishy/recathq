import { useState } from 'react'
import { SectionHeading } from '#/components/ui/SectionHeading'
import { Reveal } from '#/components/ui/Reveal'
import { cn } from '#/lib/cn'
import { showcaseTabs, type ShowcaseTabId } from '#/content/app'
import { ConnectScreen } from './screens/ConnectScreen'
import { ClientsScreen } from './screens/ClientsScreen'
import { WorkspaceScreen } from './screens/WorkspaceScreen'
import { PhoneScreen } from './screens/PhoneScreen'

const screens: Record<ShowcaseTabId, () => React.ReactElement> = {
  connect: ConnectScreen,
  clients: ClientsScreen,
  workspace: WorkspaceScreen,
  client: PhoneScreen,
}

const captions: Record<ShowcaseTabId, string> = {
  connect:
    'The first thing a new bookkeeper sees. One job: connect a ledger. No empty dashboard, no tour.',
  clients:
    'Home base. At a glance: who’s waiting on the client, who’s clear, who needs questions sent.',
  workspace:
    'The heart of it. Attach questions to uncategorized transactions on the left; approve answers and sync on the right.',
  client:
    'What your client opens from a text. No password, no app. They answer, snap a receipt, hit submit.',
}

/**
 * The fused product preview: the actual app screens, live and clickable,
 * embedded right in the landing page. This is what makes it more than a
 * marketing page.
 */
export function ProductShowcase() {
  const [tab, setTab] = useState<ShowcaseTabId>('workspace')
  const Screen = screens[tab]

  return (
    <section className="border-y border-line bg-paper-2 py-[clamp(3.4rem,7vw,6rem)]">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            kicker="See it working"
            title="The real product, running right here."
            sub="Click through the real screens, from connecting a ledger to the one-tap page your client sees on their phone."
          />
        </Reveal>

        {/* tabs */}
        <Reveal delay={80}>
          <div className="mt-8 grid grid-cols-2 gap-1.5 rounded-[var(--radius-md)] border border-line bg-surface p-1.5 shadow-soft sm:inline-flex sm:flex-wrap sm:rounded-full">
            {showcaseTabs.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  'flex items-center justify-center gap-2 rounded-full px-4 py-2 text-[0.9rem] font-semibold transition sm:justify-start',
                  tab === t.id
                    ? 'bg-ink text-white shadow-soft'
                    : 'text-muted hover:text-ink',
                )}
              >
                <span className="font-mono text-[0.72rem] opacity-70">
                  {i + 1}
                </span>
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* caption */}
        <p className="mt-5 max-w-[60ch] text-[0.95rem] text-muted">
          {captions[tab]}
        </p>

        {/* live screen */}
        <div key={tab} className="mt-5 animate-[fade-up_0.4s_var(--ease-out-soft)]">
          <Screen />
        </div>
      </div>
    </section>
  )
}
