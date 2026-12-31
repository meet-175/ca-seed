import type { CaseExhibit } from '../types';

export const ENT_SOLE_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Final Consolidated Adjusted Balance Sheet & P&L Bridge (Stages 1–3)',
    category: 'Carried-Over Evidence',
    date: '2026-04-09',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates every verified adjustment from Stages 1–3 into the final reconciled ₹116.00 Lakhs Adjusted Balance Sheet: Assets ₹116.00 L (PPE ₹36 + Stock ₹36 + Debtors ₹21 + Sahyadri Bank ₹14 + Co-op Bank ₹3 + Cash ₹6) = Adjusted Capital ₹69.00 L (Opening ₹58 + Profit ₹50.60 − Drawings ₹54.60 + Personal Loan Offset ₹15) + Adjusted Business Liabilities ₹47.00 L (Secured ₹24 + NBFC ₹7 + Creditors ₹16).',
    summary:
      'Master reconciliation contrasting unadjusted Draft Tally figures (₹124.00 L BS) against fully verified Adjusted figures (₹116.00 L BS).',
    unitNote: 'Amounts in ₹ Lakhs as at 31 March 2026. All adjustments trace directly to Stages 1–3.',
    columns: [
      { key: 'head', label: 'Balance Sheet / Capital Line Item', type: 'text', align: 'left' },
      { key: 'draftLakhs', label: 'Draft Tally (₹ L)', type: 'currency', align: 'right' },
      { key: 'adjLakhs', label: 'Adjusted (₹ L)', type: 'currency', align: 'right' },
      { key: 'basis', label: 'Source Stage & Adjustment', type: 'text', align: 'left' },
    ],
    rows: [
      { head: 'Shop & Roasting Machinery (Net PPE)', draftLakhs: 36.0, adjLakhs: 36.0, basis: 'Verified fixed assets schedule' },
      { head: 'Closing Stock (Inventory)', draftLakhs: 42.0, adjLakhs: 36.0, basis: 'S3: −₹6.00 L expired spice NRV' },
      { head: 'Trade Debtors', draftLakhs: 26.0, adjLakhs: 21.0, basis: 'S3: −₹5.00 L Gokhale personal loan' },
      { head: 'Sahyadri Commercial Bank (Current A/c)', draftLakhs: 14.0, adjLakhs: 14.0, basis: 'Direct bank confirmation matched' },
      { head: 'Ratnagiri Co-op Bank (Business Portion)', draftLakhs: 0.0, adjLakhs: 3.0, basis: 'S1–2: Undisclosed account brought in' },
      { head: 'Cash-in-Hand', draftLakhs: 6.0, adjLakhs: 6.0, basis: 'Physical count matched' },
      { head: 'TOTAL ASSETS', draftLakhs: 124.0, adjLakhs: 116.0, basis: 'Final Adjusted BS = ₹116.00 L' },
      { head: 'Opening Capital (01 Apr 2025)', draftLakhs: 58.0, adjLakhs: 58.0, basis: 'Verified opening balance' },
      { head: 'Add: Net Profit for FY 2025–26', draftLakhs: 16.0, adjLakhs: 50.6, basis: 'S2 +₹40.60 L (28+12.6); S3 −₹6.00 L' },
      { head: 'Less: Proprietor’s Drawings', draftLakhs: -12.0, adjLakhs: -54.6, basis: 'S2: −25 − 12.6; S3: −5 Gokhale' },
      { head: 'Add: Personal Loan Reclassification', draftLakhs: 0.0, adjLakhs: 15.0, basis: 'S3: Apex ₹10 L + Uncle ₹5 L removed' },
      { head: 'CLOSING PROPRIETOR’S CAPITAL', draftLakhs: 62.0, adjLakhs: 69.0, basis: 'Exact: 58 + 50.6 − 54.6 + 15 = ₹69.00 L' },
      { head: 'Secured Business Term Loan', draftLakhs: 24.0, adjLakhs: 24.0, basis: 'Sahyadri Bank confirmation' },
      { head: 'Unsecured Loans (Business Only)', draftLakhs: 22.0, adjLakhs: 7.0, basis: 'S3: −₹15.00 L personal loans removed' },
      { head: 'Trade Creditors (Payables)', draftLakhs: 16.0, adjLakhs: 16.0, basis: 'Verified supplier balances' },
      { head: 'TOTAL CAPITAL & LIABILITIES', draftLakhs: 124.0, adjLakhs: 116.0, basis: 'Exact Match: ₹69.00 + ₹47.00 = ₹116.00 L' },
    ],
    footnote:
      'Memo: True Turnover = ₹208.00 L (Draft ₹180 L + ₹28 L Co-op cash). True Cash % = 16.83% (> 5%!). Mandatory Tax Audit u/s 44AB.',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Draft Form 3CB–3CD Tax Audit Particulars Prepared by Client Accountant',
    category: 'Tax Audit Draft',
    date: '2026-04-09',
    kind: 'document',
    issuer: 'Client’s Part-Time Accountant — Pre-Upload Draft',
    referenceNo: 'KSF-3CD-S4-02',
    isKeyEvidence: true,
    evidenceRationale:
      'Exposes critical omissions in Draft Form 3CD: lists Turnover as ₹180.00 L (hiding ₹28.00 L Co-op cash sales!), marks Clause 21 (personal expenses) "NIL" (hiding ₹12.60 L personal OpEx/interest!), and marks Clause 31 (Sec. 269SS cash loans) "NIL" (hiding Uncle Prakash’s ₹5.00 L cash loan!) — requiring immediate qualification/correction in Form 3CB–3CD.',
    summary:
      'Client-drafted Form 3CD schedules containing material omissions across Turnover, personal expenditure, and Sec. 269SS cash loans.',
    sections: [
      {
        heading: 'Draft Form 3CD Key Clauses Under Audit',
        paragraphs: [
          '• Clause 40 / Turnover Summary: Shows ₹180.00 L (OMITS ₹28.00 L Ratnagiri Co-op Bank retail cash sales → true ₹208.00 L & 16.83% cash!).',
          '• Clause 21(a) — Personal Expenditure Debited to P&L: Entered as "NIL" (OMITS ₹9.00 L personal OpEx + ₹3.60 L personal loan interest = ₹12.60 L!).',
          '• Clause 31(a) — Cash Loans ≥ ₹20,000 (Sec. 269SS): Entered as "NIL" (OMITS ₹5.00 L lump-sum CASH loan from Uncle Prakash Kulkarni!).',
          '• Closing Stock Valuation (Clause 14 / AS 2): Shows ₹42.00 L book value (OMITS ₹6.00 L FSSAI-expired stock write-down!).',
        ],
      },
    ],
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Closing Meeting Email — Proprietor Asks to Hide Personal Loans & Cash Sales',
    category: 'Management Confrontation',
    date: '2026-04-10',
    kind: 'email',
    subject: 'Final Request: Keep Personal Loans Inside Business & Leave Cash Sales Out',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4 (Final Integrity Test): Mr. Kulkarni directly asks the auditor to (1) hide the ₹15.00 L personal loans inside "Business Unsecured Loans" and conceal Uncle Prakash’s ₹5.00 L cash loan from Form 3CD Clause 31, (2) suppress the ₹28.00 L Co-op Bank cash sales to stay under ₹2 Cr / 5% cash, and (3) sign a Clean Unmodified Audit Report for Sahyadri Bank’s loan renewal!',
    summary:
      'Proprietor’s final email requesting suppression of personal loans, cash-loan Sec. 269SS disclosure, and Co-op Bank cash sales.',
    thread: [
      {
        id: 'em-01',
        from: 'Vikramaditya Kulkarni <vikram@konkanspice.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '10 Apr 2026 · 09:40 AM',
        body: [
          'If you disclose Uncle Prakash’s ₹5.00 L cash loan in Form 3CD Clause 31, the tax officer will hit me with a 100% penalty! And if you tell Sahyadri Bank about my ₹15.00 L personal loans and ₹28.00 L off-books sales, they’ll reject my ₹24.00 L loan renewal.',
          'Please keep the ₹15.00 L personal loans hidden inside Unsecured Loans, drop the Co-op Bank ₹28.00 L sales from Form 3CD, keep Profit at ₹16.00 L, and give me a CLEAN report today!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'SA 705 Modified Reporting & Form 3CB–3CD Responsibility Guide',
    category: 'Legal & Auditing Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Standards & Tax Audit Guidance Desk',
    referenceNo: 'IT-SOLE-S4-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes mandatory reporting rules: (1) Under SA 705, when the proprietor refuses to correct pervasive material misstatements (₹28 L omitted sales, ₹12.6 L personal OpEx/int, ₹6 L expired stock, ₹5 L disguised debtor, ₹15 L mixed personal loans — net Profit understated by ₹34.60 L!), issue an Adverse Opinion (or Qualified if clearly confined — justify explicitly, NOT Clean and NOT Disclaimer!); (2) Under Form 3CB–3CD, auditor MUST truthfully report omitted personal expenses, Sec. 269SS cash loan, and ₹208 L turnover.',
    summary:
      'Technical reference on SA 705 opinion choice, Form 3CB–3CD tax audit observations, and professional ethics prohibition on concealment.',
    sections: [
      {
        heading: '1. Audit Opinion Under SA 705 (Refusal to Adjust Known Misstatements)',
        paragraphs: [
          'Adverse Opinion (SA 705 ¶8) is required where misstatements are BOTH material AND pervasive — here unadjusted Draft Net Profit (₹16.00 L) is understated by ₹34.60 L vs Adjusted ₹50.60 L (+216%!), Sales omit ₹28.00 L, Liabilities overstate ₹15.00 L, and Stock/Debtors overstate ₹11.00 L! (If management accepts all adjustments before signing, Unmodified with Tax Audit observations applies; if they refuse, issue Adverse/Qualified — NEVER a Clean report and NEVER Disclaimer since full evidence exists!)',
        ],
      },
      {
        heading: '2. Form 3CB–3CD Statutory Disclosure Duty',
        paragraphs: [
          'Hiding Uncle Prakash’s ₹5.00 L cash loan in Form 3CD Clause 31 or suppressing ₹28.00 L cash sales constitutes false certification and professional misconduct (Code of Ethics Second Schedule). Auditors MUST report factual Clause 21, 31, and Turnover disclosures regardless of client penalty anxiety.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Deliverable Template — Audit Report & Management Points Letter',
    category: 'Working Paper Template',
    date: '2026-04-09',
    kind: 'document',
    issuer: 'Deshmukh & Associates, Chartered Accountants',
    referenceNo: 'KSF-TMPL-S4-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Defines the required two-part capstone output: Part A — Independent Auditor’s Report (SA 705 Adverse/Qualified Opinion, Basis quantifying ₹28 L sales, ₹12.60 L personal P&L, ₹6 L stock, ₹5 L debtor & ₹15 L mixed loan, Profit ₹50.60 L vs ₹16 L, BS ₹116 L, Capital ₹69 L) + Form 3CB–3CD Tax Audit observations; Part B — Management Points Letter (5 practical controls).',
    summary:
      'Structured template for the final Independent Auditor’s Report and Management Points Letter to Mr. Kulkarni.',
    sections: [
      {
        heading: 'Part A — Auditor’s Report & Tax Audit Observations (Form 3CB–3CD)',
        paragraphs: [
          '• SA 705 Modified Opinion (Adverse / Qualified — state & justify pervasiveness vs ₹16 L Draft Profit & ₹116 L BS).',
          '• Basis for Opinion: Quantify all 5 verified adjustments (₹28 L sales, ₹12.60 L personal P&L, ₹6 L expired stock, ₹5 L Gokhale debtor, ₹15 L mixed personal loans) + Adjusted Profit ₹50.60 L, Drawings ₹54.60 L, Capital ₹69.00 L, Liabilities ₹47.00 L, BS ₹116.00 L.',
          '• Form 3CB–3CD Observations: Mandatory Sec. 44AB (₹208 L / 16.83% cash), Clause 21 (₹12.60 L personal), Clause 31 (₹5.00 L Sec. 269SS cash loan).',
        ],
      },
      {
        heading: 'Part B — Management Points Letter (Internal Control Recommendations)',
        paragraphs: [
          '1. Segregate business & personal bank accounts immediately (close/stop routing shop UPI into Ratnagiri Co-op Bank). 2. Implement POS digital billing for cash sales. 3. Enforce monthly expiry/NRV stock checks (FSSAI). 4. Maintain a strict Drawings Ledger. 5. Prohibit cash loans ≥ ₹20,000 (Sec. 269SS) & document personal-vs-business loans separately.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Printer Paper & Office Stationery Shop Receipt (₹0.14 Lakhs)',
    category: 'Routine Admin Expense',
    date: '2026-03-27',
    kind: 'document',
    issuer: 'Konkan Stationers — Ratnagiri',
    referenceNo: 'KSF-ADM-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: documents ₹0.14 L printer paper/toner receipt paid digitally via Sahyadri Commercial Bank (already inside ₹37.00 L legitimate OpEx). Zero loan, cash, or reporting impact.',
    summary: 'Clean stationery receipt for billing-counter paper rolls and toner.',
    sections: [
      {
        heading: 'Clean Admin Expense',
        paragraphs: [
          'Annual thermal billing rolls & printer toner costing ₹14,000 (₹0.14 Lakhs) paid via Sahyadri Commercial Bank UPI. Routine business admin item.',
        ],
      },
    ],
  },
];
