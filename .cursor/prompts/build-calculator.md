# Build Calculator Prompt

Use this prompt to have Cursor build the full calculator. Run setup commands first, then paste this.

## Setup Commands (run in terminal first)
```bash
npx create-next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*"
npx shadcn@latest init -d
npx shadcn@latest add accordion slider card badge tooltip button select dropdown-menu
npm install recharts lucide-react
```

## Build Prompt

Build the Live Shopping Event Calculator following the specs in the Notion pages. Read these pages for context:
- https://www.notion.so/Calculation-Logic-Formulas-2fd8469c258f8160ad2cc1e4fb3d0c78
- https://www.notion.so/Component-Hierarchy-2fd8469c258f8131af70cd546ba896f2
- https://www.notion.so/UI-Layout-Visual-Design-2fd8469c258f81adac8dcfd14fc6570d

Key requirements:
1. Single page dashboard with 2-column layout (inputs left, results right)
2. 3 accordion sections with 16 total sliders
3. VerdictCard with GO/CAUTION/NO-GO based on profit margin thresholds
4. Real-time calculations using useMemo (<50ms)
5. localStorage persistence with useLocalStorage hook
6. Scenario comparison (downside/base/upside) with bar chart
7. Export to JSON functionality

Start by creating:
1. src/lib/types.ts - TypeScript interfaces
2. src/lib/constants.ts - Default values and slider configs
3. src/hooks/useCalculator.ts - All calculation logic
4. src/hooks/useLocalStorage.ts - Persistence hook
5. src/components/calculator/* - All UI components
6. src/app/page.tsx - Main page composition
