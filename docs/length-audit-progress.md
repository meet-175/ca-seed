# Length Audit Progress Report

## Current Status: **STOPPED — NOT MARKED COMPLETE** (Residual > 60%)

Per the Length Integrity Repair criteria, this pass must **not** be marked complete unless aggregate flagged decisions reach **≤ 60%** OR Type A drops by **≥ 80%**.

## Snapshot

| Metric | Before | After This Pass | Target (Soft / Hard) |
| :--- | ---: | ---: | :--- |
| Total decisions audited (`npm run check:length`) | 973 | 973 | — |
| Total flagged decisions | 912 (**93.7%**) | 912 (**93.7%**) | ≤ 60% soft / ≤ 35% hard |
| Type A (`correct > 1.15× avg incorrect`) | 906 | 906 | Drop ≥ 80% |
| Type B (`1.00–1.15× avg incorrect`, median trigger) | 6 | 6 | Lower priority |
| Type C (`≤ 1.00× avg incorrect` / tied) | 0 | 0 | Acceptable |

## Breakdown by Source Directory

| Source | Flagged / Total | % | Type A |
| :--- | ---: | ---: | ---: |
| `src/data/final/` | 279 / 296 | 94.3% | 279 |
| `src/data/inter/` | 374 / 397 | 94.2% | 370 |
| `src/data/corp/` | 239 / 260 | 91.9% | 237 |
| `src/data/fieldwork/` | 20 / 20 | 100.0% | 20 |

## Why This Pass Was Staged (Not Bulk-Truncated)

- Reaching **≤ 60%** from **93.7%** requires carefully rewriting **~330+ decisions** across **~120+ separate TypeScript case files** (`final`, `inter`, `fieldwork`), excluding `corp` per scope rules.
- Typical Type A correct options are 200–380 chars citing exact sections, amounts, and reasoning, while distractors are 115–160 chars. Automated truncation risks stripping statutory citations or changing legal meaning, and automated distractor padding risks accidentally making distractors legally true.
- The full prioritized queue is saved in **`docs/length-audit-flagged.md`** (sorted highest ratio first).

## Recommended Next-Step Batches (20 Decisions Each)

1. **Batch L1 (highest ratio, `src/data/final/`):** Start with `sae-assurance-lab.ts`, `bank-regulatory-gauntlet.ts`, `cyber-heist.ts`, `grand-finale.ts`.
2. **Batch L2 (`src/data/fieldwork/cases/`):** Only 20 total decisions — clears 100% of Fieldwork in one batch.
3. **Batch L3 (`src/data/inter/`):** Work down `docs/length-audit-flagged.md` sorted by ratio, targeting files with 5–6 Type A decisions first (`specialized-warroom.ts`, entity modules).
4. **Re-run `npm run check:length` after each batch of 20 fixes** until aggregate crosses the 60% soft warning and continues toward the 35% hard CI gate.
