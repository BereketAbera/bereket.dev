import type { ReferenceBuild } from './types'

/**
 * Reference builds, in home-page order: working projects of my own on fictional data,
 * each with its tests. They are not employer work and not products with users, and
 * every card says so. A source link appears only where the repository is public.
 */
export const referenceBuilds: ReferenceBuild[] = [
  {
    slug: 'hallowgrain',
    title: 'Hallowgrain',
    kicker: 'A remote MCP server with OAuth 2.1 sign-in that lets an AI assistant search a furniture catalog and manage a designer\'s project. I connected it to an AI assistant as a custom connector and ran real requests there.',
    stack: 'TypeScript, Next.js, PostgreSQL, OAuth 2.1',
    evidence: 'reference',
    links: [
      { label: 'Live', href: 'https://hallowgrain.vercel.app', kind: 'live' },
    ],
    shots: [
      { file: 'hallowgrain/search', width: 1600, height: 1000, source: 'reference', host: 'Catalog search', alt: 'A diagram of one furniture search: four walnut sideboards drawn to one scale against a 180 cm line, beside a list of the pieces that fit and the near misses.', caption: 'A catalog search drawn to one scale: the pieces that fit, and the near misses with the limit each one failed.' },
    ],
    weight: 'feature',
    resume: true,
  },
  {
    slug: 'extraction-review',
    title: 'Extraction review',
    kicker: 'Order emails become structured data through an LLM structured-output path, each failure mode has a rule, and PostgreSQL enforces that a person approves before anything is sent.',
    stack: 'Next.js, TypeScript, Vercel AI SDK, PostgreSQL',
    evidence: 'reference',
    links: [
      { label: 'Live', href: 'https://extraction-review-demo.vercel.app', kind: 'live' },
    ],
    shots: [
      { file: 'extraction-review/review', width: 1440, height: 900, widths: [960, 1440], source: 'reference', host: 'Review queue', alt: 'A review screen in three columns: a queue of order emails marked blocked, flagged or ready, one email with its text underlined, and the extracted fields with a blocked total.', caption: 'The review queue. This order stays blocked until a person resolves its flags.' },
    ],
    weight: 'feature',
    resume: true,
  },
  {
    slug: 'fleet-dispatch-board',
    title: 'Fleet dispatch board',
    kicker: 'A driver\'s phone, paired by QR code, moves loads on the office screen in real time through a Cloudflare Worker with Durable Objects.',
    stack: 'Next.js, TypeScript, Cloudflare Workers, Durable Objects, WebSockets',
    evidence: 'reference',
    links: [
      { label: 'Live', href: 'https://fleet-dispatch-board-demo.vercel.app', kind: 'live' },
    ],
    shots: [
      { file: 'fleet-dispatch-board/board', width: 1440, height: 900, widths: [960, 1440], source: 'reference', host: 'Dispatch board', alt: 'A trucking dispatch board: a table of loads with status, pickup, delivery, driver and rate, beside a driver\'s phone view with one load and a large Arrived at delivery button.', caption: 'The office board with the driver\'s phone view open beside it.' },
    ],
    weight: 'feature',
    resume: true,
  },
  {
    slug: 'harrowquay',
    title: 'Harrowquay',
    kicker: 'A complete code and security review report on an invented Next.js and Supabase app, with a 275-attempt check that one company cannot reach another\'s data.',
    stack: 'Review of a Next.js and Supabase app',
    evidence: 'reference',
    links: [
      { label: 'Live', href: 'https://harrowquay-review.vercel.app', kind: 'live' },
    ],
    shots: [
      { file: 'harrowquay/separation-check', width: 1600, height: 1000, source: 'reference', host: 'Company separation check', alt: 'A table headed Can one company reach another company\'s data? Rows of tables, file stores and routes against read, add, change and delete, most marked blocked and some marked got through, beside one critical finding.', caption: 'The company-separation check: 275 attempts, 19 got through, each linked to a finding.' },
    ],
    weight: 'feature',
    resume: true,
  },
  {
    slug: 'readonly-mcp-server',
    title: 'Read-only MCP server',
    kicker: 'Nine read-only tools that let an AI assistant read rosters and revenue, with OAuth client credentials, allowlists, redaction and rate limits.',
    stack: 'TypeScript, Cloudflare Workers, Next.js, OAuth',
    evidence: 'reference',
    links: [
      { label: 'Live', href: 'https://readonly-mcp-demo.vercel.app', kind: 'live' },
      { label: 'Source', href: 'https://github.com/BereketAbera/readonly-mcp-demo', kind: 'repo' },
    ],
    shots: [
      { file: 'readonly-mcp-server/tools', width: 1104, height: 575, widths: [960, 1104], source: 'reference', host: 'Tools page', alt: 'Two tool cards, list_staff and get_schedules, each tagged read-only, beside a panel that ran a tool and shows labour cost as a share of net revenue.', caption: 'Two of the nine read-only tools, and one tool run against the mocked APIs.' },
    ],
    weight: 'compact',
    resume: false,
  },
  {
    slug: 'tallyfield',
    title: 'Tallyfield',
    kicker: 'A React app in three languages that shows the reusable setup for making an existing app multilingual, with typed keys, a lint rule and a pseudo-locale.',
    stack: 'React 19, Vite, react-i18next, TypeScript',
    evidence: 'reference',
    links: [
      { label: 'Live', href: 'https://multilingual-pilot-demo.vercel.app', kind: 'live' },
      { label: 'Source', href: 'https://github.com/BereketAbera/multilingual-pilot-demo', kind: 'repo' },
    ],
    shots: [
      { file: 'tallyfield/orders', width: 1600, height: 1000, source: 'reference', host: 'Production orders', alt: 'A production orders screen in Brazilian Portuguese: a table of orders with planned and produced quantities and translated statuses, and a switch that marks untranslated text.', caption: 'The orders screen in Brazilian Portuguese.' },
    ],
    weight: 'compact',
    resume: false,
  },
]

export const referenceIntro = 'Working projects on fictional data, each with its tests.'

/** The ones the résumé names, in order. */
export const resumeReferenceBuilds = referenceBuilds.filter(item => item.resume)
