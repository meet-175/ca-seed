# `constitution.paidUpCapital` Recomputation Audit

Every mutation site that modifies `ledger.capital.shares` now invokes `recomputePaidUpCapital(ledger, source)` from `src/utils/corp/ledgerHelpers.ts`.

## Helper Contract

- `sumPaidUpCapitalFromShares(shares: ShareClass[]): number`
  Sums `issuedShares * (paidUpPerShare ?? faceValue)` across all share classes in `capital.shares` (clamping negative/non-finite inputs to `0`).
- `recomputePaidUpCapital(ledger: CompanyLedger, source?: string): CompanyLedger`
  Returns a new immutable `CompanyLedger` with `constitution.paidUpCapital` set to `sumPaidUpCapitalFromShares(ledger.capital.shares)` and appends an audit `eventLog` entry (`action: 'recomputePaidUpCapital'`, `detail: 'previous=..., next=..., source=...'`).

## All Share-Mutation Sites

| File | Site / Module | Share Mutation | Previous Behavior | Current Behavior |
|---|---|---|---|---|
| `src/components/corp-engine/ch3/Chapter3Capstone.tsx` | CH3.13 Capstone (`₹50 Cr Raise`) | Adds `Equity Shares (₹50 Cr Raise — CH3.13)` (`50,000,000 × ₹10`) on pass | Did **not** update `constitution.paidUpCapital` (remained ₹5L) | Calls `recomputePaidUpCapital(..., sc.id)` → **₹50,05,00,000 (₹50.05 Cr)** |
| `src/components/corp-engine/ProspectusLabWorkbench.tsx` | PA2 Private Placement Lab | Adds `sharesAddedOnS1` shares | Did **not** update `constitution.paidUpCapital` | Calls `recomputePaidUpCapital(..., 'ProspectusLabWorkbench.pa2')` |
| `src/data/corp/department2.ts` | `sc-2-1` (Private Placement) | Adds `5,000` to `Equity Shares` (`₹100` FV) | Manual `+ 500000` | Calls `recomputePaidUpCapital(..., 'department2.sc-2-1')` (`+₹5,00,000`) |
| `src/data/corp/department2.ts` | `sc-2-2` (Rights Issue) | Adds `2,000` to `Equity Shares` (`₹100` FV) | Manual `+ 200000` | Calls `recomputePaidUpCapital(..., 'department2.sc-2-2')` (`+₹2,00,000`) |
| `src/data/corp/department2.ts` | `sc-2-3` (Bonus Issue) | Adds `5,000` to `Equity Shares` (`₹100` FV — 1:1 on 5,000 baseline; 10,000 total post-bonus) | Manual `+ 500000` with `10,000` share typo | Reconciled to `5,000` shares & calls `recomputePaidUpCapital(..., 'department2.sc-2-3')` (`+₹5,00,000`) |
| `src/data/corp/department2.ts` | `sc-2-4` (Sweat Equity — CTO) | Adds `1,500` sweat equity shares (`₹100` FV) | Did **not** update `constitution.paidUpCapital` | Calls `recomputePaidUpCapital(..., 'department2.sc-2-4')` (`+₹1,50,000`) |
| `src/data/corp/department2.ts` | `sc-2-5` (Buy-Back 8%) | Reduces `Equity Shares` by `400` (`₹100` FV) | Did **not** update `constitution.paidUpCapital` | Calls `recomputePaidUpCapital(..., 'department2.sc-2-5')` (`-₹40,000`) |

## Non-Mutation Check

- `Sa330ResponseEngineWorkbench.tsx` (and all other non-Corp files) contain no `capital.shares` mutations.

## Reconciled Scenario Copy (`sc-2-3`)

In `src/data/corp/department2.ts` Assignment 2.3 (`sc-2-3`, Bonus Issue), the earlier `10,000` bonus-share references conflated total post-bonus shares (`5,000 + 5,000 = 10,000`) with newly issued bonus shares. All copy, cap table, PAS-3 purpose, and share mutations are now reconciled to **5,000 new bonus shares × ₹100 face value = ₹5,00,000 (₹5L) from Free Reserves** (`recomputePaidUpCapital` matches `reserves - 500000` and `amountPaid: 500000`).
