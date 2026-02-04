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
npm run lint         # Run ESLint
npm run type-check   # TypeScript check
npm run test         # Run tests
npm run format       # Format with Prettier
```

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
