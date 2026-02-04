# Live Shopping Event Calculator

Interactive React dashboard for Australian ecommerce brands to validate live shopping event profitability in under 60 seconds.

[![CI](https://github.com/JoshOsullivan-au/live-shopping-calculator/actions/workflows/ci.yml/badge.svg)](https://github.com/JoshOsullivan-au/live-shopping-calculator/actions/workflows/ci.yml)
[![Deploy](https://github.com/JoshOsullivan-au/live-shopping-calculator/actions/workflows/deploy.yml/badge.svg)](https://github.com/JoshOsullivan-au/live-shopping-calculator/actions/workflows/deploy.yml)

## Features

- **16 Input Variables** across 3 sections (Audience, Conversion, Costs)
- **4 Linked Calculators** (Pre-Event, Live Event, Post-Event, P&L)
- **Go/No-Go Verdict** based on profit margin thresholds
- **3 Scenario Modes** (Downside, Base, Upside)
- **Real-time Updates** (<50ms calculation time)
- **Export to JSON** for sharing calculations

## Quick Start

```bash
# Clone the repo
gh repo clone JoshOsullivan-au/live-shopping-calculator
cd live-shopping-calculator

# Run setup script (Mac optimized)
./setup.sh

# Start dev server with Turbopack
npm run dev
```

## Tech Stack

- **Framework**: Next.js 14+ with App Router & Turbopack
- **UI**: shadcn/ui + Tailwind CSS
- **Charts**: Recharts
- **State**: React hooks + localStorage
- **Deploy**: Vercel (Sydney region)

## Development

```bash
npm run dev          # Start dev server (Turbopack)
npm run build        # Production build
npm run start        # Serve production build (run after build)
npm run lint         # Run ESLint
npm run type-check   # TypeScript check
npm run test         # Run tests
npm run format       # Format with Prettier
```

### Next.js CLI

The app uses the Next.js CLI for all build and serve steps. Standard usage:

| Command | Purpose |
|--------|--------|
| `next dev` | Development with HMR (we use `--turbo` for faster builds) |
| `next build` | Optimized production build; outputs route sizes and First Load JS |
| `next start` | Serve the production build (must run `next build` first) |

Useful flags (pass after the script name, e.g. `npm run dev -- -p 4000`):

- **Port**: `-p 4000` or set `PORT=4000`
- **No lint during build**: `npm run build -- --no-lint`
- **Debug prerender errors**: `npm run build -- --debug-prerender` (dev only; do not deploy that build)

### Shadcn UI CLI

Components live under `src/components/ui/` and are managed with the [shadcn/ui CLI](https://ui.shadcn.com/docs/installation/next). Config is in `components.json` (aliases, Tailwind path, style: new-york).

- **One-time init** (already done if you ran `./setup.sh`):  
  `npx shadcn@latest init -d -y`
- **Add components**:  
  `npx shadcn@latest add button`  
  Or use the project script:  
  `npm run ui:add -- button dialog`
- **Add multiple**:  
  `npx shadcn@latest add button card dialog -y`

The CLI updates your existing Tailwind config and CSS when adding components (e.g. accordion keyframes). Run `ui:add` or `shadcn add` from the repo root so `components.json` and `tailwind.config.ts` are found.

## Deployment

Automatic deployment to Vercel on push to `main`. Preview deployments on PRs.

### Manual Deploy

```bash
npm run vercel:link   # Link to Vercel project
npm run vercel:deploy # Deploy to production
```

## Project Structure

```
src/
├── app/              # Next.js App Router
├── components/
│   ├── ui/           # shadcn/ui primitives
│   └── calculator/   # Calculator components
├── hooks/            # Custom React hooks
└── lib/              # Types, constants, utils
```

## Verdict Logic

| Profit Margin | Verdict | Color |
|---------------|---------|-------|
| > 30%         | GO      | Green |
| 10-30%        | CAUTION | Amber |
| < 10%         | NO-GO   | Red   |

## Contributing

1. Create a feature branch
2. Make changes
3. Open a PR (auto-assigns reviewer, runs CI)
4. Preview deployment created automatically

## License

MIT
