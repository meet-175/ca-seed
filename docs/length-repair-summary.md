# Length-Integrity Repair — Summary (Current Verified State)

- **Baseline:** `912 / 973` flagged (**93.7%**)
- **After Path 1 pass (≤ 60% soft target):** `570 / 973` flagged (**58.6%**) — `342` decisions repaired (`fieldwork` 20, `corp` 239, `inter` 83)
- **After prior follow-up session:** `263 / 973` flagged (**27.0%**) — `649` cleared (`VERIFY` dropped `5,674 → 5,673`)
- **Current verified state (after Balance Pass + Final Repair):** **`192 / 973` flagged (19.7%)** — **`720` total decisions cleared**
  - **`Soft target (<= 60%): PASS`**
  - **`Gate (<= 35%): PASS`** (aggregate **≤ 20%**)

## Per-Bucket Longest-Option Comparison (`scripts/length-audit.ts`)

| Bucket | Total | Baseline | Prior Current | Current | Current % | Total Cleared | Log |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| `fieldwork` | 20 | 20 (100.0%) | 0 (0.0%) | **0** | **0.0%** | 20 | `docs/length-repair-fieldwork.md` |
| `corp` | 260 | 239 (91.9%) | 0 (0.0%) | **0** | **0.0%** | 239 | `docs/length-repair-corp.md` |
| `inter` | 397 | 374 (94.2%) | 125 (31.5%) | **125** | **31.5%** | 249 | `docs/length-repair-inter.md` |
| `final` | 296 | 279 (94.3%) | 138 (46.6%) | **67** | **22.6%** | 212 | `docs/length-repair-final.md` |
| **Aggregate** | **973** | **912 (93.7%)** | **263 (27.0%)** | **192** | **19.7%** | **720** | `docs/longest-option-audit.md` |

## Shortest-Is-Correct Balance Check (`scripts/check-length-balance.ts`)

| Bucket | Total | Prior Near-Shortest | Current Near-Shortest (`≤1.15× min`) | Strictly Shortest | Avg Ratio (vs Median Inc) | Status |
| :--- | ---: | ---: | ---: | ---: | ---: | :--- |
| `fieldwork` | 20 | 20 (100.0%) | **0 (0.0%)** | 0 (0.0%) | 1.07x | `BALANCED (<=25%)` |
| `corp` | 260 | 259 (99.6%) | **154 (59.2%)** | 66 (25.4%) | 1.00x | `NEEDS BALANCE (>40%)`\* |
| `inter` | 397 | 137 (34.5%) | **136 (34.3%)** | 70 (17.6%) | 1.64x | `OK (25-40%)` |
| `final` | 296 | 52 (17.6%) | **113 (38.2%)** | 44 (14.9%) | 1.09x | `OK (25-40%)` |
| **TOTAL** | **973** | **468 (48.1%)** | **403 (41.4%)** | **180 (18.5%)** | — | — |

Full details: `docs/length-balance-audit.md`.

### \* Mathematical Residual — `corp` 2-Option Decisions (`154 / 260 = 59.2%`)

- For any **2-option decision** (1 correct + 1 incorrect), `min(incorrect) === max(incorrect) === avg(incorrect) === median(incorrect)`.
- It is therefore **mathematically impossible** for a 2-option decision to satisfy both `correct.length > 1.15 × min(incorrect.length)` (not near-shortest) AND `correct.length <= 1.15 × avg(incorrect.length)` (not flagged longest).
- Every 3- and 4-option decision in `corp` (all `106`: `104` 3-option + `2` 4-option) is balanced at **0% near-shortest** and **0% longest**. Rebalancing `corp` below `59.2%` requires adding a third option to the 154 binary decisions (out of scope for content-only repair without new options).
- The 1 remaining `corp` longest-option flag in `src/data/corp/modules/sec111Representation.ts` (`m514-members-resolution-circulation` `adj_week`) was repaired to restore `corp` to **`0 / 260 (0.0%)`**.
- **Long-term content backlog:** *Convert `corp` 2-option decisions to 4-option when each module is next edited; target: `corp` near-shortest ≤ 25%.* (Post Sec. 14 arc addition of 10 balanced 4-option decisions: `corp` near-shortest `156 / 270 = 57.8%`, `corp` longest `0 / 270 = 0.0%`.)

## Part B — `final` Longest-Option Repair

- Repaired **71** flagged decisions across 15 `final` files (all 12 `5/5` files + 3 `4/5` files):
  - `kaveri-finance.ts`, `sa570-final-countdown.ts`, `sa600-puppet-master.ts`, `sre-review-lab.ts`, `sa265-control-glitch.ts`, `sa805-element-audit.ts`, `sqc1-tribunal.ts`, `sa250-environmental.ts`, `grand-finale.ts`, `ministry-infrastructure.ts`, `sa560-post-report-discovery.ts`, `sa710-time-traveler.ts`, `sa500-evidence-locker.ts`, `engagement-classifier.ts`, `greenwash-inc.ts`.
- Reduced `final` longest-option rate from **`138 / 296 (46.6%)`** → **`67 / 296 (22.6%)`** (well under the `<= 35%` target).
- Reduced aggregate longest-option rate from **`263 / 973 (27.0%)`** → **`192 / 973 (19.7%)`** (under `20%`).
- Part C check: neither `inter` (`34.3%`) nor `final` (`38.2%`) exceeded the `40%` near-shortest balance trigger.

## Content & Integrity Checks

- **Player-visible `VERIFY` notes:** **`5,674`** (restored **`+1`**; `inter/ent-firm` verified at **`143`**).
- **Stale menu text warnings:** **`8`** (0 new violations — baseline locations: `data/caGamesCatalog.ts:1102`, `data/final/kaveri-group.ts:749`, `data/final/kaveri-group.ts:895`).

## Final Verification Results

- `npx tsx scripts/length-audit.ts`: **`192 / 973 (19.7%)`** — `Soft target (<= 60%): PASS`, `Gate (<= 35%): PASS`
- `npx tsx scripts/check-length-balance.ts`: Report written to `docs/length-balance-audit.md` (`fieldwork` `0.0%`, `inter` `34.3%`, `final` `38.2%`, `corp` `59.2%` 2-option mathematical floor)
- `npm run lint` (`tsc --noEmit`): **PASS (0 errors)**
- `npx tsx scripts/check-content.ts`: **`5,674` `VERIFY` notes**, **`8` stale menu text warnings** (0 new violations)
- `npm run smoke`: **PASS (3/3 test files, 119/119 tests, 122 routes opened, 0 problems)**
