# CA Inter Financial Management Simulator — Developer Scripts

`tsx` is installed in `devDependencies` so all audit and diagnostic scripts run directly against TypeScript sources without a separate compile step.

## Scripts

- **`npm run validate:companies`** — Full 400-company accounting & ratio reconciliation audit (`src/data/fmInter/validate400Companies.ts`). Checks balance sheet/cash-flow coherence, non-null ratios, outcome distributions summing to `1.0`, red flags on fraudulent names, and turnaround runway validity.
- **`npm run audit:batches`** — Per-batch compactness and stats audit (`src/data/fmInter/auditBatches.ts`). Walks `COMPANIES_BATCH_1..8` and reports counts, field density, null/undefined checks, and per-batch spec line stats.
- **`npm run typecheck`** — Alias for `npx tsc --noEmit`. Verifies zero TypeScript errors across the workspace.
- **`npm run build`** — Production Vite bundle build check (`vite build`), confirming lazy code-splitting for the FM Inter simulator track.
- **`npm run diag:leverage`** — Leverage type distribution diagnostic (`src/data/fmInter/leverageDiagnostic.ts`) across all 400 companies (`FLOATING`, `FIXED`, `MIXED`, `NONE`).
