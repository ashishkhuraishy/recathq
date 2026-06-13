import { tools } from '#/content/site'

export function ToolStrip() {
  return (
    <div className="border-y border-line bg-paper-2">
      <div className="container-page flex flex-wrap items-center justify-center gap-x-6 gap-y-3 py-[1.1rem]">
        <span className="text-[0.82rem] font-medium text-muted">
          Works on top of the tools you already run:
        </span>
        <div className="flex flex-wrap justify-center gap-x-7 gap-y-2">
          {tools.map((tool) => (
            <span
              key={tool}
              className="font-display text-[1.05rem] font-bold text-ink-soft opacity-60"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
