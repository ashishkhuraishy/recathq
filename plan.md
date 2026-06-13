# Squared — Project Plan

Landing + product site for **Squared**, a bookkeeping app that turns every
uncategorized transaction and missing receipt into a one-tap question the
client answers from their phone — synced back to QuickBooks / Xero.

## Stack
- **TanStack Start** (React 19, file-based routing, SSR)
- **Bun** for everything (package manager, scripts, runtime)
- **Tailwind v4** with a centralized token theme (no hand-written CSS modules)
- `lucide-react` for icons

Run: `bun run dev` · Build: `bun run build` · Typecheck: `bunx tsc --noEmit`

## Design system (reusable)
- **Tokens** live once in `src/styles.css` `@theme` — colors, fonts, radii,
  shadows. Change a value there and it propagates everywhere.
  Palette: ink `#161E2E`, paper `#FBFAF6`/`#F3F0E8`, gold `#F3A93C`,
  green `#1E9E6A`, blue `#3B6FE0`. Fonts: Bricolage Grotesque (display),
  Inter (body), JetBrains Mono (numerals).
- **Primitives** in `src/components/ui/`: Button/ButtonLink, Pill, Card,
  Brand/BrandMark, Reveal, SectionHeading/Kicker.
- **Copy & sample data** centralized in `src/content/` (`site.ts`, `app.ts`).

## Structure
```
src/
  routes/            index.tsx (landing), __root.tsx (head, fonts, meta)
  components/
    ui/              reusable primitives
    marketing/       Nav, Hero, HeroDemoCard, ToolStrip, BeforeAfter,
                     HowItWorks, ValueProps, FounderNote, FinalCTA, Footer,
                     WaitlistForm
    showcase/        ProductShowcase + AppShell + screens/
                       ConnectScreen, ClientsScreen, WorkspaceScreen, PhoneScreen
  content/           site.ts (marketing copy), app.ts (app screen data)
  lib/               cn.ts, useInView.ts
reference/           original landing.html + mockup.html (design source)
```

## The core idea: fuse mock + landing
The landing page is **not just marketing**. The `ProductShowcase` section
embeds the real app screens as a live, clickable tabbed preview (Connect →
Clients → Workspace → Client phone link), so visitors interact with the actual
product instead of looking at a screenshot. The hero also runs an animated
ledger demo (questions resolving + syncing).

## Done (task 1)
- [x] Project scaffolded via TanStack CLI + Bun, Tailwind v4
- [x] Design tokens + base styles
- [x] Reusable UI primitives
- [x] All marketing sections
- [x] Interactive product showcase (4 real screens)
- [x] Landing route composed; build + typecheck green

## Next / open ideas
- [ ] Wire the waitlist form to a real endpoint (Formspree/Tally or a TanStack
      Start server function) — pass `endpoint` to `<WaitlistForm/>`.
- [ ] Split the app screens onto real routes (`/app`, `/c/$id`, `/q/$token`)
      if this grows past a landing page into the actual product.
- [ ] Add OG/social image + favicon (currently using the brand glyph only).
- [ ] Light analytics on CTA clicks.
