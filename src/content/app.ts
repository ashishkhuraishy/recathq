/** Sample data for the embedded product showcase (the real app screens). */

export type Ledger = 'qbo' | 'xero'

export const clients = [
  {
    initials: 'NB',
    name: 'Northside Bakery',
    color: '#C2632E',
    ledger: 'qbo' as Ledger,
    status: 'wait' as const,
    statusLabel: 'Waiting on client',
    open: 3,
  },
  {
    initials: 'LC',
    name: 'Lumen Creative LLC',
    color: '#2E6FC2',
    ledger: 'xero' as Ledger,
    status: 'draft' as const,
    statusLabel: '4 to send',
    open: 4,
  },
  {
    initials: 'HV',
    name: 'Harbor View Dental',
    color: '#1E9E6A',
    ledger: 'qbo' as Ledger,
    status: 'clear' as const,
    statusLabel: 'All clear',
    open: 0,
  },
]

export const dashboardStats = [
  { dot: 'gold', value: '7', unit: 'open questions', label: 'Waiting on clients' },
  { dot: 'green', value: '4', unit: 'this week', label: 'Answered, ready to sync' },
  { dot: 'ink', value: '3', unit: 'QBO & Xero', label: 'Connected clients' },
] as const

/** Workspace — left column: uncategorized transactions awaiting a question. */
export const openTransactions = [
  { merchant: 'Sunrise Bistro', amount: '$84.20', date: 'Mar 04', ask: 'What was this expense for?', selected: true },
  { merchant: 'FIGMA *MONTHLY', amount: '$144.00', date: 'Mar 09', ask: 'Software subscription or a one-off?', selected: true },
  { merchant: 'Home Depot', amount: '$312.78', date: 'Mar 12', ask: '', selected: false },
  { merchant: 'UNITED 0162...', amount: '$641.40', date: 'Mar 15', ask: '', selected: false },
  { merchant: 'Sq *COFFEE CART', amount: '$18.00', date: 'Mar 16', ask: '', selected: false },
]

/** Workspace — right column: answers coming back from the client. */
export const answers = [
  {
    merchant: 'Sunrise Bistro',
    amount: '$84.20',
    reply: 'Client lunch with the Riverside wholesale account',
    category: 'Meals & Entertainment',
    receipt: 'receipt.jpg',
    synced: false,
  },
  {
    merchant: 'FIGMA *MONTHLY',
    amount: '$144.00',
    reply: 'Yearly design software, we use it for all the menus',
    category: 'Software & Subscriptions',
    receipt: null,
    synced: false,
  },
  {
    merchant: 'Office Depot',
    amount: '$57.10',
    reply: 'Printer paper and receipt rolls for the front counter',
    category: 'Office Supplies',
    receipt: null,
    synced: true,
  },
]

/** Client phone (magic link) — questions the client answers. */
export const phoneQuestions = [
  {
    merchant: 'Sunrise Bistro',
    amount: '$84.20',
    date: 'March 4',
    ask: 'What was this expense for?',
    answer: 'Client lunch with the Riverside account',
    field: 'note' as const,
    receipt: 'done' as const,
  },
  {
    merchant: 'FIGMA *MONTHLY',
    amount: '$144.00',
    date: 'March 9',
    ask: 'Software subscription or a one-off?',
    answer: 'Software & Subscriptions',
    field: 'select' as const,
    receipt: 'optional' as const,
  },
  {
    merchant: 'Home Depot',
    amount: '$312.78',
    date: 'March 12',
    ask: 'What was this for, and can you add the receipt?',
    answer: '',
    field: 'note' as const,
    receipt: 'snap' as const,
  },
]

export const showcaseTabs = [
  { id: 'connect', label: 'Connect', sub: 'First-run' },
  { id: 'clients', label: 'Clients', sub: 'Home' },
  { id: 'workspace', label: 'Workspace', sub: 'The core' },
  { id: 'client', label: 'Client link', sub: 'Mobile' },
] as const

export type ShowcaseTabId = (typeof showcaseTabs)[number]['id']
