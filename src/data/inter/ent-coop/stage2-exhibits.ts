import type { CaseExhibit } from '../types';

export const ENT_COOP_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1 Audit Bridge — Confidential Loan Folder & Overdue Scope',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1 → S2)',
    referenceNo: 'KKCS-WP-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct progressive link from Stage 1: enforces production of the "confidential committee loan folder" flagged in EX-03 and tests the ₹6.00 L overdue interest receivable sitting inside Draft TB (EX-02).',
    summary:
      'Stage 1 carry-over setting scope for committee-loan vouching, overdue ageing, and unrealised interest.',
    sections: [
      {
        heading: 'Progressive Scope from Stage 1',
        paragraphs: [
          'Gross Member Loans = ₹260.00 L. Bye-Law 14 single-member cap = ₹10.00 L. Draft Net Profit = ₹30.00 L.',
          'Stage 2 tests: (1) Full confidential committee-member & relative loan folder; (2) Overdue loan ageing & slab provisioning; (3) ₹6.00 L accrued overdue interest reversal out of Income!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Committee Loan Ledger (Confidential Folder) — ₹32.00 L Limit Breach!',
    category: 'Bye-Law 14 Breach (Core Twist)',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the CORE CAMPAIGN TWIST (Hidden Issue 2A — Loan Limit Breached by Committee!): Chairman Shri Raghavendra Rao took a direct loan of ₹18.00 Lakhs (₹8.00 L OVER the ₹10.00 L Bye-Law 14 ceiling!) AND disguised another ₹14.00 Lakhs as "agricultural loans" to his spouse (₹8.00 L) and son (₹6.00 L) with zero land title deeds or Registrar intimation — total committee-linked exposure = ₹32.00 Lakhs!',
    summary:
      'Production of the confidential loan folder revealing ₹18.00 L direct Chairman breach plus ₹14.00 L split family loans.',
    unitNote: 'Amounts in ₹ Lakhs. All loans sit inside ₹260.00 L Gross Member Loans.',
    columns: [
      { key: 'borrower', label: 'Borrower & Relationship', type: 'text', align: 'left' },
      { key: 'type', label: 'Loan Label / Security', type: 'text', align: 'left' },
      { key: 'compliance', label: 'Bye-Law 14 Check (Cap ₹10 L)', type: 'text', align: 'left' },
      { key: 'amount', label: 'Balance (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { borrower: 'Shri Raghavendra Rao (Chairman)', type: 'Personal/Business — No Registrar note', compliance: 'BREACH! ₹8.00 L OVER cap!', amount: 18.0 },
      { borrower: 'Smt. Kavitha Rao (Chairman’s Spouse)', type: 'Crop loan — NO land title deed!', compliance: 'SPLIT! Disguised family loan', amount: 8.0 },
      { borrower: 'Shri Varun Rao (Chairman’s Son)', type: 'Agri loan — NO land title deed!', compliance: 'SPLIT! Disguised family loan', amount: 6.0 },
      { borrower: 'TOTAL COMMITTEE-LINKED EXPOSURE', type: 'Direct ₹18 L + Split Relatives ₹14 L', compliance: 'MANDATORY SPECIAL REPORT!', amount: 32.0 },
    ],
    footnote:
      'Chairman chaired his own sanction meeting (zero disinterested quorum!). No land records or crop inspection notes exist for the ₹14.00 L family loans — classic related-party limit evasion. Note: ₹6.00 L of the Chairman’s ₹18.00 L loan is already OVERDUE (> 6 months)!',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Overdue Loan Ageing Schedule & Required Provisioning (₹52.00 L = 20.00%!)',
    category: 'Overdue Debts & Provisioning',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2B: Overdue loans total ₹52.00 L out of ₹260.00 L Gross Loans = EXACTLY 20.00% (DOUBLE the 10% Grade-A limit!). Under typical State Registrar slab rules, required provision = ₹26.00 L vs ₹10.00 L opening provision → ₹16.00 L additional provision charge required!',
    summary:
      'Age-wise classification of overdue member loans and calculation of ₹16.00 L shortfall in Bad & Doubtful Debt Provision.',
    unitNote: 'Amounts in ₹ Lakhs. Gross Member Loans = ₹260.00 L (Standard = ₹208.00 L; Overdue = ₹52.00 L).',
    columns: [
      { key: 'bucket', label: 'Overdue Ageing Bucket', type: 'text', align: 'left' },
      { key: 'balance', label: 'Overdue (₹ L)', type: 'currency', align: 'right' },
      { key: 'rate', label: 'Provision %', type: 'text', align: 'left' },
      { key: 'reqProv', label: 'Required (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { bucket: '6 months to 2 years overdue', balance: 24.0, rate: '25%', reqProv: 6.0 },
      { bucket: '2 years to 5 years overdue', balance: 16.0, rate: '50%', reqProv: 8.0 },
      { bucket: 'Over 5 years overdue (Doubtful)', balance: 12.0, rate: '100%', reqProv: 12.0 },
      { bucket: 'TOTAL OVERDUE LOANS (20.00%!)', balance: 52.0, rate: 'Opening Prov. ₹10.00 L', reqProv: 26.0 },
    ],
    footnote:
      'Shortfall = Required ₹26.00 L − Opening ₹10.00 L = ₹16.00 L additional provision! Journal Entry: Dr. Provision for Overdue/Bad Debts ₹16.00 L; Cr. Overdue/Bad Debt Provision ₹16.00 L (₹10.00 → ₹26.00 L).',
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Interest Accrual Memo — ₹6.00 L Unrealised Overdue Interest in Income',
    category: 'Overdue Interest Recognition',
    date: '2026-04-05',
    kind: 'document',
    issuer: 'Audit Team — Interest Income Vouching Note',
    referenceNo: 'KKCS-INT-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2C: Management accrued ₹6.00 Lakhs of unrealised interest on the ₹52.00 L overdue loan accounts directly into Interest Earned on Loans (₹74.00 L) and Interest Receivable (₹18.00 L) — inflating Draft Profit by ₹6.00 L! Under Co-op accounting rules, overdue interest CANNOT be booked as income on accrual.',
    summary:
      'Audit finding revealing ₹6.00 L of unrealised interest on overdue loans prematurely credited to P&L.',
    sections: [
      {
        heading: 'Overdue Interest Reversal Required (₹6.00 L)',
        paragraphs: [
          'Draft Interest Receivable (₹18.00 L) consists of: ₹12.00 L accruing on clean standard loans (₹208.00 L) + ₹6.00 L unrealised interest accrued on overdue accounts (> 6 months past due, incl. Chairman’s ₹6.00 L overdue tranche!).',
          'Correcting Entry: Dr. Interest Earned on Loans ₹6.00 L (₹74 → ₹68 L; Total Income ₹92 → ₹86 L); Cr. Interest Receivable ₹6.00 L (₹18 → ₹12 L). Combined Profit Adjustment = ₹30.00 − ₹6.00 (interest) − ₹16.00 (provision) = ₹8.00 Lakhs Adjusted Net Profit!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'Co-op Overdue Interest, Provisioning & Related-Party Loan Rules',
    category: 'Legal & Accounting Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'ICAI Co-operative Audit Technical Desk',
    referenceNo: 'COOP-PROV-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes statutory authority requiring cash-basis overdue interest recognition, slab provisioning on overdue debts, strict enforcement of bye-law loan caps (barring split loans to relatives), and Special Report escalation.',
    summary:
      'Technical reference on overdue interest exclusion, provisioning slabs, and committee loan limits.',
    sections: [
      {
        heading: 'Core Co-operative Loan & Income Rules',
        paragraphs: [
          '• Overdue Interest: Interest due and NOT actually received on overdue accounts must NOT be credited to P&L (create Overdue Interest Reserve / keep off-income until realised).',
          '• Provisioning: Adequate bad & doubtful debt provision MUST be created based on Registrar ageing slabs before arriving at distributable Net Profit.',
          '• Committee Loans: No committee member may exceed bye-law loan ceilings directly or indirectly via spouse/family split loans — breaches require immediate reporting to the Registrar!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Standard Member Tractor Loan File — Shri Prakash Gowda (₹4.50 Lakhs)',
    category: 'Valid Member Loan Sample',
    date: '2025-08-22',
    kind: 'document',
    issuer: 'Society Loan Desk — Vouched Sample',
    referenceNo: 'KKCS-LN-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean comparator: ₹4.50 L agricultural tractor loan to an ordinary non-committee member with registered hypothecation, land title copy, and zero overdue instalments.',
    summary: 'Clean agricultural loan file for a regular member with full security and timely EMI repayments.',
    sections: [
      {
        heading: 'Clean Loan Sample',
        paragraphs: [
          'Sanctioned within ₹10.00 L cap; verified dealer invoice, RC hypothecation endorsement, and all EMIs paid on time.',
        ],
      },
    ],
  },
];
