/**
 * Centralized site copy + sample data.
 * Edit content here without touching component markup.
 */

export const tools = [
  'QuickBooks Online',
  'Xero',
  'QuickBooks Desktop',
  'CSV',
]

export const beforeSteps = [
  'Export uncategorized transactions to Excel',
  'Re-format, paste into a shared Google Sheet',
  'Email the client the link… and wait',
  'They fill in half the cells, then go quiet',
  'Send the third reminder yourself',
  'Re-key every answer back into QuickBooks',
]

export const afterSteps = [
  'Squared finds what’s missing automatically',
  'Client gets one clean link, no login needed',
  'They answer from their phone in a tap',
  'Receipts upload from the same screen',
  'Polite reminders send on their own',
  'Answers post straight back to the ledger',
]

export const howItWorks = [
  {
    title: 'Connect the ledger',
    body: 'Link a client’s QuickBooks or Xero in two clicks. Squared reads what’s uncategorized, unpaid, or missing a receipt. No setup spreadsheet required.',
    note: 'secure, read-only until you approve writes',
  },
  {
    title: 'Squared asks the questions',
    body: 'Each open item becomes a plain-English question. Your client gets one magic link with no password and no app to download, then answers from their phone.',
    note: 'reminders go out automatically',
  },
  {
    title: 'Answers sync back',
    body: 'Categories, notes, and receipts post straight into the ledger. You review and approve. The dreaded re-keying step simply disappears.',
    note: 'you stay in control of every write',
  },
]

export const valueProps = [
  {
    icon: 'link',
    title: 'One link, no logins',
    body: 'Clients hate portals and passwords. Squared sends a single secure link they can answer in under a minute. That’s exactly why they actually answer.',
  },
  {
    icon: 'layers',
    title: 'Everything in one place',
    body: 'Stop stitching together a categorization tool, a receipt app, and an email chain. Squared replaces the whole patchwork, along with the stack of subscriptions it cost you.',
  },
  {
    icon: 'trending',
    title: 'One price, even for cleanup',
    body: 'Catch-up jobs are where the hours hide. Squared handles months of backlog without punishing you with back-dated per-transaction fees.',
  },
] as const

/** The three questions resolved in the hero ledger demo. */
export const heroQuestions = [
  {
    merchant: 'Sunrise Bistro',
    amount: '$84.20',
    date: 'Mar 04',
    ask: 'What was this expense for?',
    answer: 'Client lunch, Riverside pitch',
    resolvedLabel: 'Answered',
  },
  {
    merchant: 'FIGMA *MONTHLY',
    amount: '$144.00',
    date: 'Mar 09',
    ask: 'Software or a one-off?',
    answer: 'Annual Figma subscription',
    resolvedLabel: 'Answered',
  },
  {
    merchant: 'Home Depot',
    amount: '$312.78',
    date: 'Mar 12',
    ask: 'Can you snap the receipt?',
    answer: 'Receipt attached ✓',
    resolvedLabel: 'Attached',
  },
]
