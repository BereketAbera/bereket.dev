/**
 * The home page's copy, in reading order. Every claim here points at something a reader
 * can check: a live link, npm, the Chrome Web Store, a case study or the résumé.
 */

export const hero = {
  eyebrow: 'Senior full-stack engineer',
  headline: 'I build the whole product: interface, API, AI features and deployment.',
  /** The words the yellow underline sits under. */
  underline: 'the whole',
  subline: '8+ years on the web in React, Next.js, Vue and TypeScript, with Node.js, .NET, Go and PostgreSQL behind them. Most recently three and a half years on Acelab\'s B2B platform for architects and manufacturers.',
  recently: { when: 'December 2026', what: 'Dusklane and Hiring Desk', to: '/#reference-builds' },
  note: '48 components',
} as const

/** The proof strip, in order. The live game stays last. */
export const proof = [
  { figure: '8+ years', line: 'building for the web, since 2017', link: { label: 'Résumé', to: '/resume' } },
  { figure: 'Acelab, 2023 to 2026', line: 'Senior Frontend Engineer, B2B SaaS', link: { label: 'Case study', to: '/work/acelab' } },
  { figure: '48 components', line: 'my React library on npm', link: { label: 'npm', href: 'https://www.npmjs.com/package/rillmark' } },
  { figure: 'Chrome extension', line: 'AceClipper in the Web Store', link: { label: 'Store listing', href: 'https://chromewebstore.google.com/detail/aceclipper/kpljfojfnempmahijdcncjbopekfcjag' } },
  { figure: 'Live multiplayer game', line: 'load-tested with 100 players', link: { label: 'snakebrawl.io', href: 'https://snakebrawl.io' } },
] as const

export const selectedIntro = 'Products I built and run. Each one is live or has a case study.'

/** What each selected project's card says, keyed by slug, in home-page order. */
export const selected = [
  {
    slug: 'rillmark',
    chip: 'On npm',
    line: 'A React 19 component library: 48 components on Radix primitives, three visual presets generated from one token file, and a docs site with live previews and five example apps.',
    stack: ['React 19', 'TypeScript', 'Radix', 'Playwright'],
  },
  {
    slug: 'frameflow',
    chip: 'Running on my server',
    line: 'An uploaded MP4 becomes a private adaptive stream. A Hatchet workflow checks and encodes each file into 360p and 720p HLS, and a video is never visible half finished.',
    stack: ['Next.js', 'Node.js', 'Hatchet', 'FFmpeg', 'Argo CD'],
  },
  {
    slug: 'wayline',
    chip: 'Running on my server',
    line: 'The platform around Plane, an open-source project tracker: Kubernetes, GitOps, CI/CD, secrets, default-deny networking, alerts to my phone and tested restores.',
    stack: ['K3s', 'Argo CD', 'GitHub Actions', 'Prometheus', 'Grafana'],
  },
  {
    slug: 'enderase',
    chip: 'In development',
    line: 'My home-services marketplace for Ethiopia: web and mobile apps on one API, in English and Amharic.',
    stack: ['Next.js', 'Flutter', 'Fastify', 'PostgreSQL'],
  },
  {
    slug: 'snakebrawl',
    chip: 'Live game',
    line: 'A real-time multiplayer browser game. A Colyseus server owns movement, collisions and bots at about 25 ticks a second; PixiJS draws the creatures I modelled in Blender, and it runs on my Kubernetes server behind a Cloudflare Worker.',
    stack: ['Next.js', 'PixiJS', 'Colyseus', 'Cloudflare Workers', 'K3s'],
  },
] as const

export const alsoBuilt = { label: 'Awushi Cloudgarden', what: 'a small 3D browser game that teaches DevOps', href: 'https://devops.bereket.dev' } as const

export const referenceHomeIntro = 'Working systems I built to show one problem solved end to end. Real code, tests and deployments; fictional data.'

export const servicesIntro = 'Fixed-scope projects, hourly contracts or a full-time role. Pick the shape that fits.'

/** Ways to work with me. Every proof label is a link to something on this site or live. */
export const services = [
  {
    title: 'A product from idea to first release',
    line: 'The interface, the API, the database and the deployment, by one engineer.',
    proof: [
      { label: 'Dusklane', href: 'https://dusklane-sample.vercel.app' },
      { label: 'Enderase', to: '/work/enderase' },
      { label: 'SnakeBrawl', href: 'https://snakebrawl.io' },
    ],
  },
  {
    title: 'A hard feature in the app you already have',
    line: 'Dense data, editors, multi-step flows and live updates.',
    proof: [
      { label: 'Acelab', to: '/work/acelab' },
      { label: 'Fleet dispatch board', href: 'https://fleet-dispatch-board-demo.vercel.app' },
      { label: 'Rillmark', to: '/work/rillmark' },
    ],
  },
  {
    title: 'An AI feature you can rely on',
    line: 'MCP servers with OAuth, and LLM extraction with validation rules and a person who approves.',
    proof: [
      { label: 'Hallowgrain', href: 'https://hallowgrain.vercel.app' },
      { label: 'Hiring Desk', href: 'https://hiring-desk-demo.vercel.app' },
      { label: 'Extraction review', href: 'https://extraction-review-demo.vercel.app' },
    ],
  },
  {
    title: 'Deployment, CI/CD or a code review',
    line: 'Docker, Kubernetes, GitHub Actions, monitoring, and written security reviews.',
    proof: [
      { label: 'Wayline', to: '/work/wayline' },
      { label: 'Harrowquay', href: 'https://harrowquay-review.vercel.app' },
    ],
  },
] as const

export const steps = [
  { title: 'Tell me what you need and by when', line: 'I say plainly whether I am the right fit.' },
  { title: 'We agree a small first milestone', line: 'Something you can judge my work by early.' },
  { title: 'You see it as it grows', line: 'A live preview link and a short written update as I go.' },
  { title: 'Handover', line: 'Tests, a README and deployment notes, so anyone can carry on.' },
] as const

export const experienceLead = 'Material Hub is a B2B platform where architects and manufacturers select and document building products. I built its most complex Vue and Nuxt workflows, and from 2026 the .NET endpoints and SQL behind them.'

export const experienceHighlights = [
  'Owned the frontend of Bulk Vendor RFIs, the workflow architects use to request product data from manufacturers, and built its .NET endpoints for paging, cancellation and live updates.',
  'Built autosave, single-cell undo and redo, and shared saved views for a collaborative spreadsheet-style editor.',
  'Built AceClipper, a public Chrome extension that turns manufacturer pages into product records with server-side LLM parsing.',
  'Helped move a 1,000-file app from Nuxt 2 to Nuxt 3 while the product kept shipping.',
] as const

export const about = 'I\'m Bereket. I\'ve built for the web since 2017, from websites for local businesses to a large B2B product at Acelab. The work I like best is a feature nobody has fully specified yet, where the screen has to be easy to use and the data behind it has to stay correct. I use AI coding tools every day, and I review and test everything I ship.'

/** The contact switch: one reader has a project, the other a role. */
export const contactModes = [
  { id: 'project', label: 'A project', text: 'Tell me what you need and when. Fixed scope or hourly, remote.', cta: 'Email me about a project', subject: 'A project' },
  { id: 'role', label: 'A role', text: 'Open to remote senior full-stack and frontend roles, full time.', cta: 'Email me about a role', subject: 'A full-time role' },
] as const
