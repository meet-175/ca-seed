# Length-Integrity Repair Log — Bucket 4 (`final`)

- **Before:** 279 / 296 flagged (94.3%)
- **After Path 1 pass:** 279 / 296 flagged (94.3%) — intentionally untouched after aggregate hit 58.6% (`≤ 60%` soft target)
- **Current (post-snapshot follow-up edits):** **138 / 296 flagged (46.6%)** — 141 decisions cleared in subsequent session edits across `src/data/final/*.ts`
- **Length balance (`scripts/check-length-balance.ts`):** `final` is **52/296 (17.6%)** near-shortest, **5/296 (1.7%)** strictly shortest, avg/median **1.31×** (`BALANCED (<=25%)`)
- **Note:** `scripts/check-content.ts --enforce` reports legacy stale menu text at `data/final/kaveri-group.ts:749` and `data/final/kaveri-group.ts:895` (previously `group-consolidation-puppet-master.ts:608` and `kaveri-group.ts:749`).
