# Length-Integrity Repair Log — Bucket 1 (`fieldwork`)

- **Before:** 20 / 20 flagged (100.0%) — Type A: 20, Type B: 0
- **After:** 0 / 20 flagged (0.0%) — Type A: 0, Type B: 0
- **Correct/incorrect status untouched:** Yes (all 20 decisions)
- **VERIFY markers touched in edited option strings:** None (all `VERIFY` markers in `src/data/fieldwork/cases/vouching.ts` and `stock.ts` sit outside option strings and were preserved intact)

> Note: Exact pre-repair character counts for `fieldwork` come from the baseline audit run (all 20 were Type A, `>1.15x avg` and `max & >1.20x median`). Post-repair counts below are verified directly against `src/data/fieldwork/cases/`.

| Case id | Decision id | Was (correct / avg inc) | Now (correct / avg inc) | Rule used | Statutory citations kept |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `fw-bank` | `bd1` | Flagged Type A (>1.15× avg) | 115 / 127.0 (0.91×) | Rule 3 + Rule 4 | None in option text (amounts/dates kept) |
| `fw-bank` | `bd2` | Flagged Type A (>1.15× avg) | 110 / 123.5 (0.89×) | Rule 3 + Rule 4 | None in option text (amounts/dates kept) |
| `fw-bank` | `bd3` | Flagged Type A (>1.15× avg) | 127 / 125.5 (1.01×) | Rule 3 + Rule 4 | None in option text (amounts/dates kept) |
| `case-escrow` | `ed1` | Flagged Type A (>1.15× avg) | 126 / 120.5 (1.05×) | Rule 3 + Rule 4 | `SA 705` |
| `case-escrow` | `ed2` | Flagged Type A (>1.15× avg) | 119 / 121.5 (0.98×) | Rule 3 + Rule 4 | `SA 580` |
| `case-escrow` | `ed3` | Flagged Type A (>1.15× avg) | 122 / 122.0 (1.00×) | Rule 3 + Rule 4 | `SA 505` |
| `fw-payroll` | `pd1` | Flagged Type A (>1.15× avg) | 123 / 125.0 (0.98×) | Rule 3 + Rule 4 | `Sec 143(12)`, `ADT-4` |
| `fw-payroll` | `pd2` | Flagged Type A (>1.15× avg) | 120 / 114.5 (1.05×) | Rule 3 + Rule 4 | None in option text |
| `fw-payroll` | `pd3` | Flagged Type A (>1.15× avg) | 106 / 118.0 (0.90×) | Rule 3 + Rule 4 | `SA 265` |
| `case-phantom-balance` | `nd1` | Flagged Type A (>1.15× avg) | 105 / 109.0 (0.96×) | Rule 3 + Rule 4 | `ADT-4`, `Rule 13` |
| `case-phantom-balance` | `nd2` | Flagged Type A (>1.15× avg) | 105 / 113.0 (0.93×) | Rule 3 + Rule 4 | `SA 705` |
| `case-phantom-balance` | `nd3` | Flagged Type A (>1.15× avg) | 105 / 112.0 (0.94×) | Rule 3 + Rule 4 | None in option text |
| `fw-stock` | `sd1` | Flagged Type A (>1.15× avg) | 114 / 121.5 (0.94×) | Rule 3 + Rule 4 | `SA 705` |
| `fw-stock` | `sd2` | Flagged Type A (>1.15× avg) | 115 / 113.0 (1.02×) | Rule 3 + Rule 4 | None in option text |
| `fw-stock` | `sd3` | Flagged Type A (>1.15× avg) | 107 / 112.0 (0.96×) | Rule 3 + Rule 4 | None in option text |
| `fw-stock` | `sd4` | Flagged Type A (>1.15× avg) | 124 / 125.0 (0.99×) | Rule 3 + Rule 4 | None in option text |
| `fw-vouching` | `vd1` | Flagged Type A (>1.15× avg) | 103 / 106.5 (0.97×) | Rule 3 + Rule 4 | None in option text |
| `fw-vouching` | `vd2` | Flagged Type A (>1.15× avg) | 108 / 104.5 (1.03×) | Rule 3 + Rule 4 | `SA 550` |
| `fw-vouching` | `vd3` | Flagged Type A (>1.15× avg) | 100 / 107.5 (0.93×) | Rule 3 + Rule 4 | None in option text |
| `fw-vouching` | `vd4` | Flagged Type A (>1.15× avg) | 106 / 104.5 (1.01×) | Rule 3 + Rule 4 | None in option text |

## Verification

- `npm run check:length`: `fieldwork` **0/20 (0.0%)**; aggregate **892/973 (91.7%)**
- `npm run lint`: PASS (`tsc --noEmit`, 0 errors)
- `npm run check:content -- --enforce`: 0 violations in `src/data/fieldwork/` (only pre-existing 3 legacy files reported: `caGamesCatalog.ts`, `group-consolidation-puppet-master.ts`, `kaveri-group.ts`)
- `npm run smoke`: PASS (**119/119 tests**, 122 routes opened, 0 problems)
