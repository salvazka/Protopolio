# Protopolio

Personal portfolio of **Sandy Ramadhan** — independent software engineer working across Web2, Web3, AI automation, and hardware systems.

Built with SvelteKit 2 (Svelte 5 runes) and Tailwind CSS v4.

## Featured projects

| Project | Live demo | Source |
| --- | --- | --- |
| Rossweisse Kas — multi-user shared-fund bookkeeping with realtime sync | [rossweisse-kas.vercel.app](https://rossweisse-kas.vercel.app/) | [RossweisseKas](https://github.com/salvazka/RossweisseKas) |
| GridZone Bomberman — on-chain battle royale settling in stablecoin on Monad | [demo](https://grid-zone-bomberman-on-chain-r4yv.vercel.app/) | [GridZoneBombermanOnChain](https://github.com/salvazka/GridZoneBombermanOnChain) |
| Serba Tester App — browser diagnostics for keyboard, monitor, audio, and connection speed | [serba-tester-app.vercel.app](https://serba-tester-app.vercel.app/) | [STA](https://github.com/salvazka/STA) |
| Sistem Pakar Rekomendasi OS — rule-based expert system for OS recommendation | [rekomendasi-os.vercel.app](https://rekomendasi-os.vercel.app/) | [rekomendasi-os](https://github.com/salvazka/rekomendasi-os) |

## Tech stack

- **Framework:** SvelteKit 2, Svelte 5 (runes mode enforced in `vite.config.ts`)
- **Styling:** Tailwind CSS v4 via `@tailwindcss/vite`, design tokens in `src/app.css` under `@theme`
- **Language:** TypeScript (strict)
- **Build:** Vite

## Development

```sh
npm install
npm run dev          # dev server
npm run dev -- --open
```

```sh
npm run check        # svelte-check type + a11y diagnostics
npm run build        # production build
npm run preview      # preview the production build
```

## Project structure

```
src/
  app.css                  design tokens (@theme) + typography composites
  lib/
    actions/reveal.ts      IntersectionObserver reveal-on-scroll action
    components/            page sections (Hero, About, SelectedWork, ...)
    data/projects.ts       single source of truth for project entries
    types/project.ts       Project type + status labels
  routes/
    +page.svelte           home
    projects/[slug]/       per-project case study
static/media/projects/     project screenshots (see the README in that folder)
```

Project data lives in `src/lib/data/projects.ts` and is consumed by the work
section and the `projects/[slug]` case-study route. Screenshots are read from
`project.preview.src`; see `static/media/projects/README.md` for the conventions.

## Deployment

Uses `@sveltejs/adapter-auto`, which detects supported platforms at build time.
For a fixed target, swap in the matching adapter — see the
[SvelteKit adapter docs](https://svelte.dev/docs/kit/adapters).
