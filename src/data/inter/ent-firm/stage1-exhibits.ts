import type { CaseExhibit } from '../types';

export const ENT_FIRM_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Registered Partnership Deed (Executed 01 April 2021)',
    category: 'Constitution & Governance',
    date: '2021-04-01',
    kind: 'document',
    issuer: 'Registrar of Firms (ROF Nashik) & Partners of Sahyadri Precision Components',
    referenceNo: 'ROF-NSK-2021-449',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the only registered governing deed on record: Raghav Deshpande (40%), Meera Kulkarni (40%), Suresh Patil (20%); Interest on Capital strictly capped at 12.00% p.a.; Working Partner Remuneration authorised strictly for Raghav & Meera up to ₹10.00 Lakhs each (₹20.00 L total). Contains NO clause authorising Vikram Joshi or self-generated Goodwill.',
    summary:
      'Executed and registered Deed of Partnership governing profit shares, interest on capital, working partner remuneration, and retirement.',
    sections: [
      {
        heading: 'Clause 4 — Partners & Profit-Sharing Ratio (PSR)',
        paragraphs: [
          'The Partners as per this registered Deed are: (1) Raghav Deshpande — 40% share (Working Partner); (2) Meera Kulkarni — 40% share (Working Partner); and (3) Suresh Patil — 20% share (Sleeping / Non-Working Partner).',
        ],
      },
      {
        heading: 'Clause 8 & Clause 9 — Interest on Capital & Working Partner Remuneration',
        paragraphs: [
          'Clause 8 (Interest on Capital): Partners shall be entitled to simple interest on Fixed Capital at 12.00% per annum (or lower rate as mutually agreed; never exceeding 12.00% p.a.).',
          'Clause 9 (Remuneration): Only active Working Partners Raghav Deshpande and Meera Kulkarni shall draw annual remuneration of ₹10.00 Lakhs each (aggregate ₹20.00 Lakhs p.a.), subject to Section 40(b) limits of the Income-tax Act, 1961. Any enhancement or admission of new partners requires a duly signed Supplementary Partnership Deed.',
        ],
      },
      {
        heading: 'Clause 12 — Retirement & Settlement',
        paragraphs: [
          'Upon retirement, the outgoing partner’s capital and share up to retirement date shall be determined and settled or transferred to a Retired Partner Loan Account carrying statutory terms under Section 37 of the Indian Partnership Act, 1932.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Unregistered Retirement-cum-Admission Memo & Partners’ Consent Register',
    category: 'Partner Changes & Audit Basis',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Internal Firm File — M/s Sahyadri Precision Components',
    referenceNo: 'SPC-MEMO-2025-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the hidden structural flaw: (1) Suresh Patil retired effective 31 March 2025 with ₹40.00 L unpaid balance left inside Fixed Capital, (2) Vikram Joshi joined on 01 April 2025 (20% share; ₹30.00 L capital) WITHOUT executing any supplementary Partnership Deed or filing RoF Form V, and (3) Engagement Letter omitted Tax Audit u/s 44AB.',
    summary:
      'Internal signed consent sheet recording Suresh Patil’s exit and Vikram Joshi’s entry without formal deed registration, paired with draft audit scope.',
    sections: [
      {
        heading: '1. Internal Note on Partner Exit & Admission (31 March / 01 April 2025)',
        paragraphs: [
          'Item A: Suresh Patil executed an internal two-line retirement letter effective close of business 31 March 2025. Due to working-capital tightness, his ₹40.00 Lakhs balance was left untouched inside "Partners’ Fixed Capital" in the general ledger.',
          'Item B: Vikram Joshi (nephew of Meera Kulkarni) introduced ₹30.00 Lakhs capital on 01 April 2025 for a 20% profit share (new internal understanding 40:40:20). No Supplementary Partnership Deed was stamped/executed, nor was Form V filed with the Registrar of Firms.',
        ],
      },
      {
        heading: '2. Draft Engagement Scope Note (Prepared by Managing Partner)',
        paragraphs: [
          'Management instructed statutory financial audit ONLY under Partnership Deed, marking Income-tax Tax Audit u/s 44AB as "Not Applicable — Turnover ₹320.00 L is below ₹10 Crore limit". All three active partners signed consent for audit under SA 210.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'Draft Unadjusted Trial Balance & P&L Summary (As at 31 March 2026)',
    category: 'Financial Baseline',
    date: '2026-04-04',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the balanced Trial Balance (Dr. = Cr. = ₹672.50 L) and Draft Net Profit (₹47.50 L) — exposing Suresh Patil (₹40.00 L) still sitting inside Partners’ Capital, Vikram Joshi (₹30.00 L) inside Capital despite no supplementary deed, 15% interest (₹28.50 L), ₹24.00 L remuneration, and ₹20.00 L Goodwill.',
    summary:
      'Balanced Trial Balance of M/s Sahyadri Precision Components as at 31 March 2026 prior to statutory audit adjustments.',
    unitNote: 'Amounts in ₹ Lakhs. Total Debits = ₹672.50 L; Total Credits = ₹672.50 L (Balanced).',
    columns: [
      { key: 'acct', label: 'Ledger Head', type: 'text', align: 'left', filterable: true },
      { key: 'side', label: 'Nature', type: 'text', align: 'left' },
      { key: 'debitLakhs', label: 'Debit (₹ L)', type: 'currency', align: 'right' },
      { key: 'creditLakhs', label: 'Credit (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { acct: 'Plant, Machinery & Factory Shed (Net)', side: 'Asset', debitLakhs: 160.0, creditLakhs: 0.0 },
      { acct: 'Goodwill (Recorded 01 Apr 2025 Internal Valuation)', side: 'Intangible', debitLakhs: 20.0, creditLakhs: 0.0 },
      { acct: 'Inventory (₹75 L) & Trade Receivables (₹65 L)', side: 'Current Asset', debitLakhs: 140.0, creditLakhs: 0.0 },
      { acct: 'Cash & Bank Balances', side: 'Current Asset', debitLakhs: 74.5, creditLakhs: 0.0 },
      { acct: 'Operating Expenses (Purchases, Wages, Factory & Admin)', side: 'Expense', debitLakhs: 220.0, creditLakhs: 0.0 },
      { acct: 'Partner Remuneration (Raghav ₹12 L + Meera ₹12 L)', side: 'Appropriation/Exp', debitLakhs: 24.0, creditLakhs: 0.0 },
      { acct: 'Interest on Partners’ Capital (@ 15% on ₹190 L)', side: 'Appropriation/Exp', debitLakhs: 28.5, creditLakhs: 0.0 },
      { acct: 'Partners’ Drawings (Raghav ₹3.00 L + Meera ₹2.50 L)', side: 'Drawings', debitLakhs: 5.5, creditLakhs: 0.0 },
      { acct: 'Partners’ Fixed Capital (R ₹60 + M ₹60 + S [Retd] ₹40 + V ₹30)', side: 'Capital', debitLakhs: 0.0, creditLakhs: 190.0 },
      { acct: 'Partners’ Current A/cs (Op ₹18 L + Draft Int ₹28.5 L + Rem ₹24 L)', side: 'Current A/c', debitLakhs: 0.0, creditLakhs: 70.5 },
      { acct: 'Sahyadri Co-op Bank Term Loan (Secured)', side: 'Liability', debitLakhs: 0.0, creditLakhs: 52.0 },
      { acct: 'Trade Payables & Statutory Dues', side: 'Liability', debitLakhs: 0.0, creditLakhs: 40.0 },
      { acct: 'Gross Turnover / Manufacturing & Job-Work Sales', side: 'Revenue', debitLakhs: 0.0, creditLakhs: 320.0 },
    ],
    footnote:
      'TB Check: Debits = 160 + 20 + 140 + 74.5 + 220 + 24 + 28.5 + 5.5 = ₹672.50 L; Credits = 190 + 70.5 + 52 + 40 + 320 = ₹672.50 L. Draft Net Profit = 320 − 220 − 28.5 − 24 = ₹47.50 Lakhs.',
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'Statutory Legal & Tax Audit Applicability Reference',
    category: 'Legal & Tax Framework',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'Tax & Assurance Standards Desk',
    referenceNo: 'SPC-LAW-REF-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies statutory thresholds for Stage 1: Sec. 44AB(a) mandatory Tax Audit at ₹1.00 Crore (expanded to ₹10.00 Crore ONLY if BOTH cash receipts AND cash payments are ≤ 5%), Partnership Act Sec. 37 outgoing partner balance rules, and Sec. 40(b) requirement that remuneration/interest be authorised by a valid executed Partnership Deed.',
    summary:
      'Technical summary of Indian Partnership Act, 1932 and Income-tax Act, 1961 compliance triggers for partnership firms.',
    sections: [
      {
        heading: '1. Income-tax Tax Audit u/s 44AB',
        paragraphs: [
          'Under Section 44AB(a) of the Income-tax Act, 1961: A business whose total turnover exceeds ₹1.00 Crore MUST undergo Tax Audit (Form 3CB/3CD), EXCEPT where aggregate cash receipts do NOT exceed 5% of total receipts AND aggregate cash payments do NOT exceed 5% of total payments (in which case the threshold rises to ₹10.00 Crore).',
        ],
      },
      {
        heading: '2. Partnership Deed & Income-tax Sec. 40(b) Authorisation',
        paragraphs: [
          'Under Section 40(b), interest and working partner remuneration are deductible ONLY if explicitly specified and authorised by an operative Partnership Deed. Without a supplementary deed covering an incoming partner (Vikram Joshi), zero interest/remuneration is allowable for him; meanwhile, a retired partner (Suresh Patil) ceases to be a partner on 31 March 2025 under Sec. 37 of the Partnership Act, 1932.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'FY 2025–26 Cash vs Banking Receipts Summary & Managing Partner Email',
    category: 'Sales Receipts & Client Email',
    date: '2026-04-05',
    kind: 'email',
    subject: 'RE: Audit Scope — Tax Audit Not Required & Suresh Retirement Internal Note',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Cash Receipts = ₹40.00 Lakhs out of ₹320.00 Lakhs total receipts (12.50% > 5.00% cap), making Tax Audit u/s 44AB mandatory despite Managing Partner Raghav Deshpande’s pushback to omit Form 3CB/3CD.',
    summary:
      'Cash collection summary and email from Managing Partner Raghav Deshpande asserting Tax Audit exemption and informal family status for Suresh Patil.',
    thread: [
      {
        id: 'em-01',
        from: 'Accounts Desk <accounts@sahyadriprecision.example>',
        to: 'Audit Team <audit@deshmukhca.example>',
        timestamp: '05 Apr 2026 · 09:30 AM',
        body: [
          'FY 2025–26 Gross Sales & Receipts Breakdown: Total Receipts = ₹320.00 Lakhs (NEFT/RTGS/Cheque Receipts = ₹280.00 Lakhs; Cash Counter Receipts from Scrap & Retail Spares = ₹40.00 Lakhs). Total Cash Payments = ₹14.00 Lakhs out of ₹260.00 Lakhs total payouts (5.38%).',
        ],
      },
      {
        id: 'em-02',
        from: 'Raghav Deshpande, Managing Partner <raghav@sahyadriprecision.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '05 Apr 2026 · 10:45 AM',
        body: [
          'Arvind, our turnover is just ₹3.20 Crore (well under the ₹10 Crore limit), so skip the Income-tax Tax Audit (Form 3CB/3CD) and audit only our internal accounts. Also, keep Uncle Suresh Patil’s ₹40.00 Lakhs inside Capital on paper—his exit was an informal family transition until we draft a new deed next year.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'GST Registration Certificate & Maharashtra Shops Renewal Receipt',
    category: 'Routine Statutory Filing',
    date: '2026-03-20',
    kind: 'document',
    issuer: 'Administration Desk — M/s Sahyadri Precision Components',
    referenceNo: 'SPC-ADM-GST-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms valid GSTIN and Shop & Establishment renewal fee of ₹0.05 Lakhs already vouched cleanly inside OpEx.',
    summary:
      'Routine annual GST certificate display check and Nashik municipal establishment renewal receipt.',
    sections: [
      {
        heading: 'Clean Administrative Compliance',
        paragraphs: [
          'GST Registration Certificate (27AABFSXXXXE1Z5) displayed at Nashik plant entrance; Shops & Establishment Act 3-year renewal paid (₹0.05 Lakhs, duly expensed). No audit exceptions.',
        ],
      },
    ],
  },
];
