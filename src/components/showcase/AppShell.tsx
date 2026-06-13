import { LayoutGrid, Settings } from 'lucide-react'
import { BrandMark } from '#/components/ui/Brand'
import { cn } from '#/lib/cn'

type AppShellProps = {
  /** badge count on the Clients nav item */
  clientCount?: number
  children: React.ReactNode
}

/**
 * The bookkeeper's desktop app window: fixed sidebar + scrolling main area.
 * Shared chrome for the Connect, Clients, and Workspace screens.
 */
export function AppShell({ clientCount, children }: AppShellProps) {
  return (
    <div className="grid min-h-[560px] grid-cols-1 overflow-hidden rounded-[var(--radius-md)] border border-line bg-paper shadow-float md:grid-cols-[218px_1fr]">
      {/* sidebar */}
      <aside className="flex flex-row items-center gap-1 overflow-auto border-b border-line bg-surface px-3 py-3 md:flex-col md:items-stretch md:border-b-0 md:border-r md:px-3.5 md:py-4">
        <div className="flex items-center gap-2 px-1 pb-0 font-display text-[1.2rem] font-extrabold tracking-[-0.03em] md:pb-4">
          <BrandMark size={26} />
          <span className="hidden md:inline">Squared</span>
        </div>

        <NavItem icon={<LayoutGrid />} label="Clients" active count={clientCount} />
        <NavItem icon={<Settings />} label="Settings" />

        <div className="hidden flex-1 md:block" />

        <div className="ml-auto hidden items-center gap-2 border-t border-line p-2 md:ml-0 md:flex">
          <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-ink font-display text-[0.78rem] font-bold text-white">
            DR
          </span>
          <span className="text-[0.84rem] font-semibold leading-tight">
            Dana Rivera
            <span className="block font-normal text-[0.74rem] text-muted">
              Rivera Bookkeeping
            </span>
          </span>
        </div>
      </aside>

      {/* main */}
      <div className="overflow-auto p-6 md:px-7 md:py-6">{children}</div>
    </div>
  )
}

type NavItemProps = {
  icon: React.ReactNode
  label: string
  active?: boolean
  count?: number
}

function NavItem({ icon, label, active, count }: NavItemProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2.5 whitespace-nowrap rounded-[var(--radius-xs)] px-2.5 py-2.5 text-[0.92rem] font-medium md:mb-0.5',
        active ? 'bg-paper-2 font-semibold text-ink' : 'text-muted',
      )}
    >
      <span className="grid h-[17px] w-[17px] place-items-center [&_svg]:h-[17px] [&_svg]:w-[17px] [&_svg]:stroke-current">
        {icon}
      </span>
      {label}
      {count != null && (
        <span className="ml-auto rounded-full bg-gold px-1.5 py-px font-mono text-[0.72rem] font-bold text-ink">
          {count}
        </span>
      )}
    </div>
  )
}
