import type { CaseExhibit } from '../types';

export const ENT_HOSPITAL_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Final Adjusted Balance Sheet — 31 March 2026 (₹1,306.00 L Exact!)',
    category: 'Final Reconciled Accounts',
    date: '2026-04-14',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates all Stages 1–3 adjustments into the exact ₹1,306.00 L Adjusted Balance Sheet (gross of ₹24 L TPA provision; Dr. = Cr. exact!): Net PPE ₹905 L (−₹15 L MRI repair/AMC), Pharmacy Stock ₹79 L (−₹11 L expired/missing), TPA Receivables ₹192 L (−₹18 L post-discharge reversal; net ₹168 L after ₹24 L provision!), Adjusted PBT ₹38.00 L, and Accrued Doctor Fees ₹14 L!',
    summary:
      'Exact ₹1,306.00 L Adjusted Balance Sheet (gross of ₹24 L TPA provision) locking every Stage 1–3 entry.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'liab', label: 'Equity, Liabilities & Provisions', type: 'text', align: 'left' },
      { key: 'liabAmt', label: '₹ L', type: 'currency', align: 'right' },
      { key: 'asset', label: 'Assets (Gross of TPA Prov.)', type: 'text', align: 'left' },
      { key: 'assetAmt', label: '₹ L', type: 'currency', align: 'right' },
    ],
    rows: [
      { liab: 'Paid-up Share Capital', liabAmt: 400.0, asset: 'Equipment & Building (₹920−₹15)', assetAmt: 905.0 },
      { liab: 'Reserves & Surplus (Open)', liabAmt: 260.0, asset: 'Pharmacy Stock (₹90−₹11)', assetAmt: 79.0 },
      { liab: 'Adjusted Profit (PBT)', liabAmt: 38.0, asset: 'TPA Receivables (₹210−₹18)', assetAmt: 192.0 },
      { liab: 'Term Loans (Equipment)', liabAmt: 480.0, asset: 'Cash & Bank Balances', assetAmt: 130.0 },
      { liab: 'Trade Payables & Pt. Advances', liabAmt: 90.0, asset: '—', assetAmt: 0.0 },
      { liab: 'Accrued Doctor Fees (₹14) + TPA Prov. (₹24)', liabAmt: 38.0, asset: '—', assetAmt: 0.0 },
      { liab: 'TOTAL EQUITY & LIABILITIES', liabAmt: 1306.0, asset: 'TOTAL ADJUSTED ASSETS', assetAmt: 1306.0 },
    ],
    footnote:
      'Cross-Check: Draft BS ₹1,350.00 L − ₹18.00 L (Post-discharge) − ₹11.00 L (Pharmacy) − ₹15.00 L (PPE) = ₹1,306.00 L exact! Net Recoverable TPA = ₹192.00 − ₹24.00 = ₹168.00 L!',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Consolidated Profit & Control Matrix — ₹82.00 L Total Profit Cuts!',
    category: 'Audit Adjustments Summary',
    date: '2026-04-14',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Quantifies every non-overlapping adjustment reducing Draft Profit ₹120.00 L by ₹82.00 L to ₹38.00 L — directly anchoring the SA 705 Modified Audit Report and the SA 265 Internal Control Letter!',
    summary:
      'Master matrix summarising all ₹82.00 L profit adjustments across billing, pharmacy, TPA, PPE, and doctor accruals.',
    unitNote: 'Amounts in ₹ Lakhs (FY 2025–26).',
    columns: [
      { key: 'finding', label: 'Audit Finding / Adjustment', type: 'text', align: 'left' },
      { key: 'rule', label: 'Standard / Control', type: 'text', align: 'left' },
      { key: 'amt', label: 'P&L Hit (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { finding: '1. Billing After Discharge (S2 Twist!)', rule: 'AS 9, SA 240 & BILL_ADMIN log', amt: 18.0 },
      { finding: '2. Expired Drugs & ICU Pilferage (S2)', rule: 'AS 2 & Drugs/BMW Rules', amt: 11.0 },
      { finding: '3. Disallowed TPA Claims >180d (S3)', rule: 'SA 505 & AS 29 Allowance', amt: 24.0 },
      { finding: '4. MRI Coil Repair & AMC in PPE (S3)', rule: 'AS 10 Capex vs Repairs', amt: 15.0 },
      { finding: '5. Unrecorded March Doctor Bills (S3)', rule: 'Accrual & Sec. 194J TDS', amt: 14.0 },
      { finding: 'TOTAL PROFIT ADJUSTMENTS', rule: '₹120 L Draft → ₹38 L Adjusted PBT!', amt: 82.0 },
    ],
    footnote:
      'Zero double-counting across all 5 adjustments! Plus non-P&L IC points: individual HIS IDs, auto-lock on discharge, barcode expiry locks, and Sec. 194J TDS automation.',
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Post-Year-End Memo — "Verbal-Order Discharge Addendum" (15 Apr 2026)',
    category: 'Retrospective Cure Attempt',
    date: '2026-04-15',
    kind: 'document',
    issuer: 'Billing Head — Retroactive Note #BH-1504',
    referenceNo: 'NMH-MEMO-APR15',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4A: A post-year-end internal addendum attempts to retroactively bless the ₹18.00 L billing-after-discharge edits as "valid verbal ICU orders pending TPA appeal" — MUST be rejected! After-the-fact addenda cannot overwrite locked Nursing Charts or reinstate fictitious revenue.',
    summary:
      '15 April 2026 memo attempting to retroactively approve ₹18.00 L post-discharge charges via "verbal orders."',
    sections: [
      {
        heading: 'Proposed Retrospective Addendum (REJECT!)',
        paragraphs: [
          'Text: "Management certifies that the ₹18.00 L post-discharge charges across 14 TPA folios reflect genuine verbal ICU/OT orders omitted on the nursing chart. Please treat them as valid FY 2025–26 revenue pending insurer appeals."',
          'Audit Verdict: VOID! Unsigned post-year-end memos CANNOT override contemporaneous locked `NURSE_CHART` / OT records or erase a SA 240 revenue cut-off / billing-after-discharge violation!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'Medical Director Email — Hide IC Letter Ahead of NABH & Insurer Renewal',
    category: 'Independence / Accreditation Pressure',
    date: '2026-04-17',
    kind: 'email',
    subject: 'Confidential: Drop billing-after-discharge & IC Letter before NABH / TPA renewal!',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4B: Direct pressure from the Medical Director asking the auditor to suppress the ₹18.00 L billing-after-discharge finding and withdraw the formal SA 265 Internal Control Letter ahead of NABH accreditation and insurer-panel renewal.',
    summary:
      'Medical Director email urging suppression of post-discharge billing findings and the SA 265 Internal Control Letter.',
    thread: [
      {
        id: 's4-em-01',
        from: 'Medical Director <md@narmadahospital.in>',
        to: 'Engagement Partner Siddharth Joshi <ca.joshi@auditfirm.in>',
        timestamp: '17 Apr 2026, 06:30 PM',
        body: [
          'Engagement Partner Siddharth — our NABH accreditation inspection and 3 major TPA empanelment renewals are scheduled next month! If insurers read "billing after discharge" and "expired ICU vials" in a formal Internal Control Letter, we risk instant de-empanelment.',
          'Please accept our 15 April addendum, issue a clean audit report on ₹120 L profit, and keep all control suggestions strictly verbal.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Final Deliverable Template — Audit Report (SA 705) & SA 265 IC Letter',
    category: 'Deliverable Template',
    date: '2026-04-17',
    kind: 'document',
    issuer: 'Audit Firm — Healthcare Reporting Checklist',
    referenceNo: 'NMH-TPL-S4',
    isKeyEvidence: true,
    evidenceRationale:
      'Defines the mandatory final deliverable: Modified Independent Auditor’s Report (SA 705) + Detailed Internal Control Letter (SA 265) detailing all ₹82.00 L cuts, billing-after-discharge remediation, pharmacy expiry locks, TPA claim controls, PPE capitalisation gate, and Sec. 194J TDS compliance.',
    summary:
      'Template combining the SA 705 Modified Audit Report and the formal SA 265 Internal Control Letter.',
    sections: [
      {
        heading: 'Mandatory Final Deliverable Sections',
        paragraphs: [
          '• Statutory Audit Report (SA 705 Modified if unadjusted): Adjusted BS ₹1,306.00 L, Final PBT ₹38.00 L, and quantified Basis for Modification (₹82.00 L cuts).',
          '• Internal Control Letter (SA 265): (1) Retire `BILL_ADMIN`, assign individual IDs & lock discharged folios to Nursing Chart; (2) Pharmacy batch-expiry lock & Schedule-H reconciliation; (3) Pre-auth & TPA denial tracking; (4) AS 10 capex approval gate; (5) Automated Sec. 194J TDS on visiting doctors.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Staff Cafeteria Tea & Snacks Petty Voucher (₹0.22 L — Routine)',
    category: 'Immaterial Routine Expense',
    date: '2026-03-30',
    kind: 'document',
    issuer: 'Hospital Canteen — Monthly Summary',
    referenceNo: 'NMH-CAF-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.22 L (₹22,000) routine night-duty staff tea & snacks imprest voucher properly approved within approved HR policy.',
    summary: 'Clean immaterial cafeteria voucher excluded from report modifications.',
    sections: [
      {
        heading: 'Immaterial Clean Voucher',
        paragraphs: ['Monthly night-duty staff refreshments = ₹0.22 L; signed receipts attached, within HR imprest limit.'],
      },
    ],
  },
];
