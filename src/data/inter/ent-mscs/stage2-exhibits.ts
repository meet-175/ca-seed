import type { CaseExhibit } from '../types';

export const ENT_MSCS_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1 Audit Bridge — ₹28.00 L Manual JV-Only Clearing Scope',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1 → S2)',
    referenceNo: 'SIMS-WP-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct progressive link from Stage 1: enforces 100% vouching of the ₹28.00 L "Manual JV-Only Clearing" entries flagged in EX-03 (plus prior-year ₹11 L clearing warning in EX-05).',
    summary:
      'Stage 1 carry-over setting scope for zero-cash book-entry testing and loan-evergreening verification.',
    sections: [
      {
        heading: 'Progressive Scope from Stage 1',
        paragraphs: [
          'Draft Member Loans = ₹420.00 L; Inter-State Clearing / Interest Rec = ₹24.00 L; Draft Net Profit = ₹40.00 L.',
          'Stage 2 forensic focus: Trace every single voucher in the ₹28.00 L Manual JV-Only batch against bank statements and loan files to expose book-entry-only transactions under Sec. 73(2)(b)!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Manual JV-Only Clearing Ledger — ₹28.00 L Zero-Cash Book Entries!',
    category: 'Sec. 73(2)(b) Core Twist',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the CORE CAMPAIGN TWIST (Hidden Issue 2A — Transactions Only Through Book Entries!): ZERO rupee moved through any bank statement for ₹28.00 Lakhs! JV-904 (₹18.00 L) evergreened a defaulted loan to Konkan Agro Traders (a Director’s relative!) via a fresh paper loan, and JV-912 (₹10.00 L) booked fictitious collected interest straight into Income by debiting Inter-State Clearing!',
    summary:
      'Complete voucher extraction proving ₹28.00 L of evergreened loans and fictitious interest settled strictly via book entries.',
    unitNote: 'Amounts in ₹ Lakhs. Bank Cash Flow Impact = ₹0.00 L across ALL rows!',
    columns: [
      { key: 'jvNo', label: 'JV No. & Date', type: 'text', align: 'left' },
      { key: 'entry', label: 'Journal Entry Substance', type: 'text', align: 'left' },
      { key: 'cashFlow', label: 'Bank Flow', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { jvNo: 'JV-904 (28 Feb 2026)', entry: 'New Term Loan Dr. / Old Overdue Konkan Agro Loan Cr.', cashFlow: '₹0.00 (Zero cash!)', amount: 18.0 },
      { jvNo: 'JV-912 (24 Mar 2026)', entry: 'Inter-State Clearing Dr. / Loan Interest Income Cr.', cashFlow: '₹0.00 (Zero cash!)', amount: 10.0 },
      { jvNo: 'TOTAL BOOK-ENTRY ONLY', entry: 'Evergreened ₹18 L + Fictitious Income ₹10 L', cashFlow: '₹0.00 (PREJUDICIAL!)', amount: 28.0 },
    ],
    footnote:
      'Direct Sec. 73(2)(b) violation! Both entries lack underlying bank receipts/repayments, conceal loan defaults, and inflate Draft Net Profit by ₹10.00 L fictitious interest — MUST be reported to the Central Registrar!',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Konkan Agro Traders Loan File — Related-Party Evergreening & Impairment',
    category: 'Loan Security & Provisioning',
    date: '2026-04-05',
    kind: 'document',
    issuer: 'Audit Team — Loan File Verification Note',
    referenceNo: 'SIMS-LN-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2B: Konkan Agro Traders (Director Shri Mahesh Sawant’s cousin’s firm!) had zero cash repayments for 14 months before JV-904 "closed" the overdue ₹18.00 L balance with a fresh loan lacking collateral valuation — requiring a ₹10.00 L Doubtful Loan Provision!',
    summary:
      'Loan file proving the ₹18.00 L evergreened loan is related-party, under-secured, and requires ₹10.00 L provision.',
    sections: [
      {
        heading: 'Default & Collateral Assessment (₹18.00 L)',
        paragraphs: [
          'Borrower: Konkan Agro Traders (Partner is cousin of Board Director Shri Mahesh Sawant). Prior overdue loan: zero cash repayments for 14 months; expired hypothecation & estimated realizable security only ₹8.00 L.',
          'Required Adjustment: Book ₹10.00 Lakhs Provision for Doubtful Loans (₹18.00 L exposure − ₹8.00 L realizable security) → Dr. Doubtful Loan Provision Expense ₹10.00 L; Cr. Provisions (₹50.00 → ₹60.00 L)!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Inter-State Clearing / Interest Receivable Breakdown (₹24.00 L → ₹14.00 L)',
    category: 'Income Inflation Check',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Reconciles the ₹24.00 L Inter-State Clearing / Interest Receivable TB line, cleanly separating ₹14.00 L genuine branch items from ₹10.00 L fictitious JV-912 interest — proving Adjusted Income drops ₹120 → ₹110 L and Adjusted Net Profit drops ₹40 → ₹20.00 L!',
    summary:
      'Schedule breaking down ₹24.00 L Clearing/Receivable into ₹14.00 L real items and ₹10.00 L fake book-entry interest.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'item', label: 'Clearing / Receivable Component', type: 'text', align: 'left' },
      { key: 'evidence', label: 'Bank / Supporting Proof', type: 'text', align: 'left' },
      { key: 'status', label: 'Audit Action', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { item: 'Maharashtra–Gujarat Branch Remit in Transit', evidence: 'Cleared bank 3 Apr 2026', status: 'Valid (Keep)', amount: 8.0 },
      { item: 'Accrued Interest on Clean Standard Loans', evidence: 'Active EMI borrowers', status: 'Valid (Keep)', amount: 6.0 },
      { item: 'JV-912 Book-Entry Interest on Overdue Loans', evidence: 'NO bank receipt / NO cash!', status: 'REVERSE (−₹10 L)!', amount: 10.0 },
      { item: 'DRAFT TOTAL (ADJUSTED = ₹14.00 L)', evidence: 'Adjusted Profit = ₹20.00 L', status: '−₹10 L Fake + −₹10 L Prov', amount: 24.0 },
    ],
    footnote:
      'Reconciliation: Draft Profit ₹40.00 L − ₹10.00 L fake JV-912 interest − ₹10.00 L doubtful loan provision (Konkan Agro) = ₹20.00 Lakhs Adjusted Net Profit!',
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'MSCS Act Sec. 73(2)(a)–(b) & SA 550 Evergreening Guidance',
    category: 'Legal & Audit Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'ICAI Multi-State Co-operative Technical Desk',
    referenceNo: 'MSCS-BE-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides statutory authority establishing that loan evergreening via JV-only rollovers and fake clearing-account interest credits are textbook prejudicial book-entry transactions reportable under Sec. 73(2)(b).',
    summary:
      'Guidance on Sec. 73(2)(a) loan security, Sec. 73(2)(b) book-entry transactions, and related-party evergreening.',
    sections: [
      {
        heading: 'Prejudicial Book-Entry Transactions',
        paragraphs: [
          '• Sec. 73(2)(a): Report if loans/advances are inadequately secured or sanctioned on terms prejudicial to the MSCS (e.g., related-party loans rolled over with expired collateral).',
          '• Sec. 73(2)(b): Report ALL material transactions represented merely by book entries (zero cash/bank substance) that conceal defaults or overstate distributable profits.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Clean Dairy Member Cash Loan File — Pune Branch (₹6.00 Lakhs)',
    category: 'Valid Cash Loan Sample',
    date: '2025-10-14',
    kind: 'document',
    issuer: 'Pune Branch Loan Desk — Vouched Sample',
    referenceNo: 'SIMS-LN-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean comparator: ₹6.00 L dairy equipment loan disbursed by RTGS, backed by registered collateral, with all EMIs paid through actual bank credits.',
    summary: 'Clean member loan file disbursed via bank RTGS with timely cash EMI repayments.',
    sections: [
      {
        heading: 'Clean Loan Sample',
        paragraphs: [
          'Disbursed via RTGS; 100% cash/UPI EMI track record and verified equipment invoice & insurance.',
        ],
      },
    ],
  },
];
