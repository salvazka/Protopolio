import type { Project } from '$lib/types/project';

export const projects: Project[] = [
  {
    slug: 'rossweisse-kas',
    title: 'Rossweisse Kas',
    summary:
      'A multi-user shared-fund bookkeeping app for small groups, with role-based access and realtime sync across devices.',
    description:
      'Rossweisse Fund is a multi-user web application for recording a shared cash fund inside a small group. It runs on a Supabase backend with an online PostgreSQL database: an admin manages the fund while members can see the balance and their own payment status, and every change propagates to all connected devices in realtime. The earlier localStorage-only version was replaced by the hosted backend so the data is no longer trapped on a single browser.',
    category: ['Web2', 'Finance', 'Realtime'],
    role: 'Independent Developer',
    status: 'completed',
    year: '2026',
    technologies: [
      'React',
      'Vite',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Framer Motion',
      'Lucide React'
    ],
    problem:
      'Small groups usually track a shared fund in a spreadsheet or a chat thread. Only one person holds the real numbers, members cannot verify their own payment status, and there is no audit trail when a figure changes.',
    solution:
      'A role-separated web app on Supabase where the admin records payments and expenses while members get read-only visibility into the balance, their status, and the full history. Postgres row-level security enforces the role boundary, and realtime subscriptions keep every device in sync.',
    contributions: [
      'Full-stack application development',
      'Supabase schema and row-level security policies',
      'Auth and role model (first account becomes admin)',
      'Realtime data store and state layer'
    ],
    features: [
      'Email auth with automatic admin assignment for the first account',
      'Dashboard for balance, total income, and total expenses',
      'Member management: add, edit, deactivate',
      'Monthly fund periods with per-member payment status (paid, partial, unpaid)',
      'Expense recording with categories',
      'Transaction history plus an audit log visible to everyone',
      'Period reports with WhatsApp sharing',
      'JSON backup export and import',
      'Realtime sync across devices'
    ],
    challenges: [
      'Enforcing the admin/member split at the database level with RLS instead of trusting the client',
      'Migrating an existing localStorage data model onto a hosted Postgres schema without losing records'
    ],
    preview: {
      src: '/media/projects/rossweisse-kas/preview.png',
      alt: 'Rossweisse Kas landing page',
      width: 1303,
      height: 591
    },
    demoVideo: {
      src: '/media/projects/rossweisse-kas/demo.mp4',
      poster: '/media/projects/rossweisse-kas/preview.png',
      durationLabel: '00:45'
    },
    repositoryUrl: 'https://github.com/salvazka/RossweisseKas',
    liveUrl: 'https://rossweisse-kas.vercel.app/'
  },
  {
    slug: 'gridzone-bomberman',
    title: 'GridZone Bomberman',
    summary:
      'A Bomberman-style battle royale where every elimination settles instantly in stablecoin on Monad.',
    description:
      'GridZone is a 16-player Bomberman battle royale played on a 20x20 grid with a shrinking red zone, where each death triggers a real stablecoin transfer on Monad Testnet. The stack is split three ways: a Foundry project holding the arena and mock USDC contracts, an authoritative Node simulation with a sharded relayer pool and Socket.IO transport, and a Vite + Phaser client covering the lobby and in-match HUD. Matches wait briefly for human players and then backfill the remaining seats with bots that each pay a real on-chain entry fee.',
    category: ['Web3', 'Game', 'Blockchain'],
    role: 'Solo Developer',
    status: 'functional-demo',
    year: '2026',
    technologies: [
      'Solidity',
      'Foundry',
      'Monad Testnet',
      'Node.js',
      'Socket.IO',
      'Vite',
      'Phaser'
    ],
    problem:
      'Skill-based match rewards are normally settled off-chain in a ledger only the operator can see. Players have to trust that payouts were calculated correctly and that the prize pool is actually solvent.',
    solution:
      'An arena contract that holds every seat as an on-chain bounty and moves value on each elimination, paired with an authoritative server that relays match events. Payout arithmetic lives in the contract, and a solvency invariant ties the contract balance to the sum of outstanding bounties, jackpot, and unclaimed treasury.',
    contributions: [
      'Smart contract design and Foundry test suite',
      'Authoritative game simulation and settlement server',
      'Sharded relayer pool for transaction throughput',
      'Phaser client, lobby, and wallet integration'
    ],
    features: [
      '16-player matches on a 20x20 grid with a shrinking red zone',
      'Per-elimination stablecoin settlement on Monad Testnet',
      'Wallet connect that adds the Monad Testnet network for the player',
      'Open faucet mock USDC so anyone can fund a test seat',
      'Bot backfill where each bot pays a real on-chain entry fee',
      'Merkle-committed match audit log',
      'Live status tooling for balances, gas price, and solvency'
    ],
    challenges: [
      'Splitting value correctly across PvP kills, self-kills, red-zone deaths, and match end while keeping the contract solvent',
      'Sustaining transaction throughput during a match via a pool of topped-up relayer wallets',
      'Proving the payout model on-chain with a smoke test that plays a full match end to end'
    ],
    outcomes: [
      'Deployed and verified on Monad Testnet (chain 10143)',
      '42 Foundry tests covering unit, fuzz, and invariant cases',
      'Smoke test on testnet with 1 human and 15 bots passed every assertion: all 16 seats paid on chain, jackpot fully distributed, no bounty stranded, and the solvency invariant intact'
    ],
    preview: {
      src: '/media/projects/gridzone-bomberman/preview.png',
      alt: 'GridZone Bomberman landing page',
      width: 1340,
      height: 591
    },
    demoVideo: {
      src: '/media/projects/gridzone-bomberman/demo.mp4',
      poster: '/media/projects/gridzone-bomberman/preview.png',
      durationLabel: '00:60'
    },
    repositoryUrl: 'https://github.com/salvazka/GridZoneBombermanOnChain',
    liveUrl: 'https://grid-zone-bomberman-on-chain-r4yv.vercel.app/'
  },
  {
    slug: 'serba-tester-app',
    title: 'Serba Tester App',
    summary:
      'A browser-based diagnostic console for keyboard, monitor, speaker, system info, and internet speed.',
    description:
      'Serba Tester App is a diagnostic console that runs entirely in the browser, bundling hardware checks and a realtime internet speed test behind a hash-based router. The frontend is Vite with vanilla JavaScript; the measurement endpoints are Node serverless functions. Its "playful geometric" design system keeps the content grid calm while the surrounding decoration stays loud, with a light paper theme by default and a matching dark theme.',
    category: ['Web2', 'Diagnostics', 'Tooling'],
    role: 'Independent Developer',
    status: 'completed',
    year: '2026',
    technologies: [
      'Vite',
      'JavaScript',
      'Node.js Serverless Functions',
      'Web Audio API',
      'Canvas'
    ],
    problem:
      'Checking whether a keyboard, screen, speaker, or connection actually works normally means installing a separate utility for each one, and most browser speed tests only report a single number after the run finishes.',
    solution:
      'One browser console covering five diagnostic modules, with deep-linkable routes per module and a speed test that streams its measurements so the gauge, chart, and numbers move throughout the run rather than at the end.',
    contributions: [
      'Frontend architecture and hash router',
      'All five diagnostic modules',
      'Streaming speed-test measurement pipeline',
      'Serverless measurement endpoints',
      'Design system and accessibility pass'
    ],
    features: [
      'Keyboard test: full 104-key layout, realtime feedback, coverage meter, last key-code readout, and a Bongo Cat that reacts to keypresses',
      'Monitor test: 12 patterns for dead pixels, backlight bleed, banding, and gradients, with a fullscreen mode',
      'Audio test: Web Audio oscillator with frequency and waveform control, realtime visualizer, and left/right channel indicators',
      'System info: browser, display, GPU renderer, Web API support, and performance metrics, exportable as JSON',
      'Internet speed test: median ping with jitter, parallel download via streamed response bodies, parallel upload counting server-confirmed bytes',
      'Selectable test target (Cloudflare or the app server) with keyboard shortcuts and light/dark themes'
    ],
    challenges: [
      'Sampling every 100ms behind a one-second sliding window so a momentary spike no longer skews the reported peak',
      'Counting only server-confirmed bytes on upload, because upload progress events just mean the data reached the OS socket buffer',
      'Defaulting to an external target on localhost, since measuring against the local API would report loopback speed instead of the actual connection'
    ],
    preview: {
      src: '/media/projects/serba-tester-app/preview.png',
      alt: 'Serba Tester App landing page',
      width: 1206,
      height: 594
    },
    demoVideo: {
      src: '/media/projects/serba-tester-app/demo.mp4',
      poster: '/media/projects/serba-tester-app/preview.png',
      durationLabel: '00:50'
    },
    repositoryUrl: 'https://github.com/salvazka/STA',
    liveUrl: 'https://serba-tester-app.vercel.app/'
  },
  {
    slug: 'rekomendasi-os',
    title: 'Sistem Pakar Rekomendasi OS',
    summary:
      'An expert system that reads your hardware and usage answers, then recommends a suitable operating system with its reasoning.',
    description:
      'A rule-based expert system that walks the user through a guided consultation about their hardware and usage, runs the answers through an inference engine against a knowledge base of operating systems, and returns a ranked recommendation with the reasoning behind it. The app is React on Vite with a separated knowledge base, question set, and inference engine, plus a WebGL background layer for the landing view.',
    category: ['Expert System', 'Decision Support', 'Web2'],
    role: 'Independent Developer',
    status: 'completed',
    year: '2026',
    technologies: [
      'React',
      'Vite',
      'React Router',
      'Tailwind CSS',
      'Three.js',
      'Lucide React'
    ],
    problem:
      'Users with older or unusual hardware struggle to pick an operating system that will actually run well on it, and generic "best OS" lists ignore the specs sitting in front of them.',
    solution:
      'A consultation flow that collects hardware and usage facts, evaluates them against an OS knowledge base with an explicit rule-based inference engine, and presents ranked recommendations with alternatives and an explanation of why each one matched.',
    contributions: [
      'Expert system architecture and inference engine',
      'OS knowledge base and question set design',
      'Consultation, result, and history views',
      'Frontend interface and visual layer'
    ],
    features: [
      'Guided consultation questionnaire covering hardware and usage',
      'Rule-based inference engine over a structured OS knowledge base',
      'Ranked OS recommendation with explanation',
      'Alternative suggestions alongside the primary result',
      'Consultation history for revisiting past results'
    ],
    preview: {
      src: '/media/projects/rekomendasi-os/preview.png',
      alt: 'Sistem Pakar Rekomendasi OS landing page',
      width: 958,
      height: 597
    },
    demoVideo: {
      src: '/media/projects/rekomendasi-os/demo.mp4',
      poster: '/media/projects/rekomendasi-os/preview.png',
      durationLabel: '00:35'
    },
    repositoryUrl: 'https://github.com/salvazka/rekomendasi-os',
    liveUrl: 'https://rekomendasi-os.vercel.app/'
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev: Project | undefined; next: Project | undefined } {
  const index = projects.findIndex(p => p.slug === slug);
  return {
    prev: index > 0 ? projects[index - 1] : projects[projects.length - 1],
    next: index < projects.length - 1 ? projects[index + 1] : projects[0]
  };
}
