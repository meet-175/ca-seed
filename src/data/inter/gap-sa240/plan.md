# SA 240 Plan — VayuMart Distribution Pvt. Ltd. (`gap-sa240`)

## Client Facts & Reconciled Figures
- **Client:** VayuMart Distribution Pvt. Ltd. (unlisted cold-chain distributor, Pune/Nagpur), FY 2025–26 (ended 31 March 2026). Auditor: Deshmukh, Kulkarni & Associates, CAs (Partner CA Arvind Nair).
- **Key Figures:** Revenue **₹18,400.00 Lakhs**; Draft PBT **₹640.00 Lakhs**; Overall Materiality (5% PBT) **₹32.00 Lakhs**.
- **Bonus Trigger (`EX-03`):** 15% cash bonus (₹18.00 L MD Vikram Bhosale; ₹9.00 L FM Rohan Deshpande) pays only if PBT **≥ ₹600.00 Lakhs**.
- **March 2026 Journal Entries (`EX-01`):**
  - 4 clean routine entries (`JE-881` ₹14.25 L, `JE-884` ₹22.60 L, `JE-888` ₹11.40 L, `JE-915` ₹19.85 L).
  - 6 PBT-inflating manual entries (`JE-895` ₹30.00 L, `JE-898` ₹25.00 L, `JE-902` ₹15.00 L, `JE-904` ₹45.00 L, `JE-906` ₹10.00 L, `JE-909` ₹18.00 L) = **₹143.00 Lakhs** overstatement; Adjusted PBT = **₹497.00 Lakhs** (below ₹600.00 L target).
  - 2 unauthorized vendor advances (`JE-901` Vega Logistics Hub ₹12.50 L; `JE-912` Apex Cold Packaging ₹16.00 L) = **₹28.50 Lakhs** asset misappropriation (Total fraud: **₹171.50 Lakhs**).

## Hidden Issue & Two Proving Exhibits
- **Twist:** Round-sum unbilled revenue entry `JE-904` (**₹45.00 Lakhs**) was posted on **Sunday, 29 March 2026 at 00:14 AM** under FM Rohan Deshpande’s ID while he was officially on approved leave (26–31 March 2026).
- **Proof:** **`EX-01`** (timestamp `00:14`, Sunday `2026-03-29`, user `Rohan Deshpande`) + **`EX-05`** (Inquiry Notes & HR Leave Log confirming Deshpande’s approved leave 26–31 March).

## Exhibits (Two Batches)
- **Batch 1 (`exhibits1.ts`):** `EX-01` Journal Entry Extract (12 filterable entries); `EX-02` Vendor Master & Bank Exceptions; `EX-03` Bonus Scheme & Draft P&L; `EX-04` Whistleblower Email.
- **Batch 2 (`exhibits2.ts`):** `EX-05` Management Inquiry Notes & HR Leave Log; `EX-06` ERP Audit Log & SA 240 Risk Note; `EX-07` Fleet Diesel & Toll Register (distractor, ₹14.25 L); `EX-08` Office Pantry & Stationery AMC Invoice (distractor, ₹0.48 L).

## 3 Calculations
1. Total PBT Overstatement from Fraudulent Journal Entries: **₹143.00 Lakhs**.
2. Adjusted FY 2025–26 PBT: **₹497.00 Lakhs** (`640.00 − 143.00`).
3. Total Unauthorized Vendor Payouts: **₹28.50 Lakhs** (`12.50 + 16.00`).

## 4 Decisions (incl. 2 Pushbacks) & Testing
- **Testing (`tasks.ts`):** Player filters `EX-01` (round sums, weekend, leave), picks **8** suspect entries from 12 samples, records 3 Condition/Criteria/Effect findings.
-**Decisions:** (1) Risk: SA 240 presumed risks (revenue recognition, management override) & bonus pressure; (2) Testing: Midnight-on-leave `JE-904` & `₹143.00 L` overstatement; (3) Pushback 1: Reject MD’s request to let suspect FM Deshpande fix entries privately without TCWG notice; (4) Pushback 2: Report promptly to Audit Committee/Board (TCWG) under SA 240 and apply**Sec 143(12) / Rule 13** + CARO 2020 Cl. 3(xi).

## Written Task & Rubric (10 pts)
- Fraud Risk Memo & Statutory Reporting Steps: presumed SA 240 risks (2 pts); `JE-904` midnight/leave + `₹143.00 L` / `₹28.50 L` findings (3 pts); refusal to confront/delegate to suspect FM (2 pts); TCWG + Sec 143(12)/CARO reporting plan (3 pts).
