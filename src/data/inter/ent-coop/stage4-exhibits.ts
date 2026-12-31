import type { CaseExhibit } from '../types';

export const ENT_COOP_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Final Adjusted Balance Sheet as on 31 March 2026 (₹432.00 L Exact!)',
    category: 'Final Reconciled Accounts',
    date: '2026-04-12',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates all Stages 1–3 adjustments into the exact ₹432.00 L Adjusted Balance Sheet (Dr. = Cr. exact!) — showing ₹26.00 L Overdue Provision (+₹16 L), ₹12.00 L Interest Receivable (−₹6 L), ₹42.00 L Statutory Reserve (+₹2 L), and ₹6.00 L Unappropriated Profit (₹8 L − ₹2 L).',
    summary:
      'Reconciled ₹432.00 L Adjusted Balance Sheet locking every Stage 2 and Stage 3 statutory adjustment.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'liab', label: 'Funds & Liabilities', type: 'text', align: 'left' },
      { key: 'liabAmt', label: '₹ L', type: 'currency', align: 'right' },
      { key: 'asset', label: 'Assets', type: 'text', align: 'left' },
      { key: 'assetAmt', label: '₹ L', type: 'currency', align: 'right' },
    ],
    rows: [
      { liab: 'Paid-Up Share Capital (₹4 L excess!)', liabAmt: 100.0, asset: 'Loans to Members (₹52 L Overdue!)', assetAmt: 260.0 },
      { liab: 'Statutory Reserve Fund (₹40 + ₹2)', liabAmt: 42.0, asset: 'Permitted Inv. — DCCB & G-Secs', assetAmt: 65.0 },
      { liab: 'Unappropriated Profit (₹8 − ₹2)', liabAmt: 6.0, asset: 'Unauthorized NCDs — Deccan Agro', assetAmt: 15.0 },
      { liab: 'Member Deposits (Saving & Term)', liabAmt: 240.0, asset: 'Cash & DCCB Current Bank', assetAmt: 42.0 },
      { liab: 'Overdue Debt Provision (₹10 + ₹16)', liabAmt: 26.0, asset: 'Office Building & Equipment (Net)', assetAmt: 38.0 },
      { liab: 'Sundry Creditors & Dues', liabAmt: 18.0, asset: 'Interest Receivable (₹18 − ₹6)', assetAmt: 12.0 },
      { liab: 'TOTAL FUNDS & LIABILITIES', liabAmt: 432.0, asset: 'TOTAL ASSETS', assetAmt: 432.0 },
    ],
    footnote:
      'Compare Draft BS ₹438.00 L → Adjusted BS ₹432.00 L (−₹6.00 L overdue interest reversal; ₹16.00 L provision increases liability contra without altering total assets; ₹2.00 L Reserve appropriation shifts inside Equity!).',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Audit Classification Scorecard — Downgrade From Claimed "A" → Grade "C"!',
    category: 'Audit Classification Matrix',
    date: '2026-04-12',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Objectively documents why management’s claimed "Grade A" collapses two tiers to "Grade C" under State Registrar grading rules — triggering the mandatory Special Report to the Registrar of Co-operative Societies.',
    summary:
      'Cumulative audit classification matrix weighing all Stage 1–3 statutory breaches against Grade A–D criteria.',
    unitNote: 'Typical State Registrar grading benchmarks.',
    columns: [
      { key: 'criterion', label: 'Grading Criterion', type: 'text', align: 'left' },
      { key: 'benchmark', label: 'Grade A Limit', type: 'text', align: 'left' },
      { key: 'actual', label: 'FY 2025–26 Actual', type: 'text', align: 'left' },
      { key: 'impact', label: 'Result', type: 'text', align: 'left' },
    ],
    rows: [
      { criterion: 'Overdue % of Gross Loans', benchmark: '≤ 10.0%', actual: '20.00% (₹52 / ₹260 L)', impact: 'FAIL (2× cap!)' },
      { criterion: 'Committee Loan Caps (Bye-Law 14)', benchmark: 'Zero breaches', actual: '₹32.00 L (₹18 L + ₹14 L split)', impact: 'CRITICAL FAIL!' },
      { criterion: 'Investments (Bye-Law 26)', benchmark: '100% permitted', actual: '₹15.00 L related-party NCDs', impact: 'FAIL!' },
      { criterion: 'Shareholding Cap (Bye-Law 9)', benchmark: '≤ 20.0%', actual: '24.00% (₹4.00 L excess)', impact: 'FAIL!' },
      { criterion: 'Reserve & Profit Integrity', benchmark: 'Full 25% + clean P&L', actual: 'Skipped ₹2 L; ₹6 L false int.', impact: 'GRADE C DOWNGRADE!' },
    ],
    footnote:
      'Final Audit Classification: GRADE C (Average / High Governance Risk) — downgrading from prior-year Grade B (and rejecting claimed Grade A!). Mandatory Special Report MUST accompany the Statutory Audit Report.',
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Retroactive Committee Resolution — Bye-Law 14 Cap Hike (14 Apr 2026)',
    category: 'Retrospective Cure Attempt',
    date: '2026-04-14',
    kind: 'document',
    issuer: 'Managing Committee — Post-Year-End Special Note',
    referenceNo: 'KKCS-RES-APR14',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4A: Fourteen days AFTER year-end, the Committee passes an internal note purporting to retroactively raise Bye-Law 14’s loan cap from ₹10.00 L → ₹25.00 L to "regularize" Chairman Rao’s ₹18.00 L loan! MUST be rejected — bye-law amendments require General Body special resolution AND prior registration by the Registrar, and CANNOT operate retroactively!',
    summary:
      'Post-year-end committee note attempting to retroactively hike Bye-Law 14 loan cap from ₹10 L to ₹25 L.',
    sections: [
      {
        heading: 'Invalid Post-Year-End Amendment (REJECT!)',
        paragraphs: [
          'Text: "The Managing Committee resolves on 14 April 2026 to raise the single-member loan limit in Bye-Law 14 from ₹10.00 L to ₹25.00 L with retrospective effect from 1 April 2025."',
          'Audit Verdict: Legally VOID! Under State Co-op Acts, bye-laws can ONLY be amended by a General Body resolution (special majority) AND become effective ONLY upon formal registration by the Registrar — NEVER by committee decree or retroactively! Moreover, it still fails to cure the ₹14.00 L unsecured family split loans!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'Chairman Email — Threat to Block Re-Appointment Over Special Report',
    category: 'Independence / Intimidation Threat',
    date: '2026-04-15',
    kind: 'email',
    subject: 'Final Warning: Drop the Special Report & keep us Grade B/A!',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4B: Direct intimidation threat under ICAI Code of Ethics! Chairman Rao threatens to remove the audit firm before the AGM and withhold fees unless the auditor drops the Registrar’s Special Report and softens Grade C.',
    summary:
      'Chairman’s email pressuring the auditor to suppress the Special Report and soften the Grade C downgrade.',
    thread: [
      {
        id: 's4-em-01',
        from: 'Shri Raghavendra Rao <chairman@kavericoop.org>',
        to: 'Engagement Partner Raghavendra Iyer <ca.iyer@auditfirm.in>',
        timestamp: '15 Apr 2026, 05:15 PM',
        body: [
          'CA Iyer — we passed our 14 April resolution raising the loan cap to ₹25 Lakhs! Remove the ₹32 L loan breach and ₹15 L Deccan Agro note from the Registrar report, and give us at least Grade B.',
          'If you send a Special Report to the Registrar, the Committee will recommend dropping your firm from next year’s panel and delay clearing your audit fees.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Final Deliverable Template — Grade C Audit Report & Special Report to Registrar',
    category: 'Deliverable Template',
    date: '2026-04-15',
    kind: 'document',
    issuer: 'ICAI / State Registrar Standard Reporting Format',
    referenceNo: 'KKCS-TPL-S4',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the mandatory checklist ensuring the final Audit Report (Grade C) and separate Special Report to the Registrar capture every quantified breach, exact ₹432.00 L Adjusted BS, rejection of the 14 April note, and actionable remediation deadlines.',
    summary:
      'Structured template for the Modified Statutory Audit Report (Grade C) and Special Report to the Registrar.',
    sections: [
      {
        heading: 'Mandatory Sections of Both Final Reports',
        paragraphs: [
          '1. Statutory Audit Report (Modified — Grade C): Exact Adjusted BS ₹432.00 L, Adjusted Profit ₹8.00 L, ₹2.00 L Reserve (→ ₹42.00 L), ₹6.00 L max surplus (18% dividend rejected!), & ₹26.00 L Overdue Provision.',
          '2. Separate Special Report to Registrar: (a) ₹32.00 L Bye-Law 14 breach (Chairman ₹18 L + split family ₹14 L; void 14 Apr note!); (b) 20.00% Overdue Debts & ₹6.00 L unrealised interest reversed; (c) ₹15.00 L unauthorized related-party Deccan Agro NCDs; (d) ₹4.00 L Vice-Chair excess shareholding.',
          '3. Corrective Deadlines: Immediate divestment of ₹15 L NCDs, refund ₹4 L excess shares, recover ₹32 L committee exposure, obtain AGM approval for ≤ ₹6.00 L surplus, & strengthen loan-appraisal controls.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Monthly Office Tea & Milk Vendor Bill (₹0.14 Lakhs — Paid)',
    category: 'Routine Petty Cash Voucher',
    date: '2026-03-30',
    kind: 'document',
    issuer: 'Cauvery Dairy & Tea Stall — Bill',
    referenceNo: 'KKCS-PET-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.14 L routine staff tea/milk bill properly signed inside Office Overheads — immaterial and unrelated to the Registrar’s Special Report.',
    summary: 'Routine ₹0.14 L petty-cash bill for monthly office tea and milk.',
    sections: [
      {
        heading: 'Immaterial Petty Expense',
        paragraphs: ['Paid ₹0.14 Lakhs in cash with voucher signed by office clerk; fully immaterial.'],
      },
    ],
  },
];
