import type { CaseExhibit } from '../types';

export const ENT_FIRM_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Stages 1 & 2 Carried-Over Balance Update Schedule',
    category: 'Carried-Over Evidence',
    date: '2026-04-08',
    kind: 'document',
    issuer: 'Audit Senior — Carried-Over Schedule (Stages 1–2 → Stage 3)',
    referenceNo: 'SPC-CF-S12-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Brings Stage 1 and Stage 2 verified adjustments directly into Stage 3 Capital, Current Account, and Loan ledgers: Suresh’s ₹40.00 L leaves Fixed Capital for Retired Partner Loan (plus ₹2.40 L 6% u/s 37 interest = ₹42.40 L), Raghav’s Drawings increase by +₹4.80 L to ₹7.80 L, Allowable Interest is ₹7.20 L each for Raghav & Meera (₹0 Vikram), Allowable Remuneration is ₹10.00 L each (₹0 Vikram), and Adjusted Net Profit ₹68.00 L is shared 40:40:20 (₹27.20 L / ₹27.20 L / ₹13.60 L).',
    summary:
      'Consolidated Stage 1–2 carried-over rules updating partner profit shares, interest, remuneration, and drawings prior to Stage 3 verification.',
    sections: [
      {
        heading: 'Verified Inputs Entering Stage 3 Capital & Current Account Audit',
        paragraphs: [
          '1. Adjusted FY 2025–26 Net Profit (Post Stage 2): ₹68.00 Lakhs → Shared 40:40:20 among Active Partners: Raghav Deshpande ₹27.20 L, Meera Kulkarni ₹27.20 L, Vikram Joshi ₹13.60 L.',
          '2. Permissible Current Account Credits & Drawings: Raghav (Op ₹10.00 L + Int ₹7.20 L + Rem ₹10.00 L + Profit ₹27.20 L − Adjusted Drawings ₹7.80 L [₹3.00 + ₹4.80]); Meera (Op ₹8.00 L + Int ₹7.20 L + Rem ₹10.00 L + Profit ₹27.20 L − Drawings ₹2.50 L); Vikram (Op ₹0 + Int ₹0 + Rem ₹0 + Profit ₹13.60 L − Drawings ₹0).',
          '3. Suresh Patil (Retired 31 Mar 2025): Capital ₹40.00 L + 6% u/s 37 Interest ₹2.40 L = ₹42.40 L (reversing draft 15% interest ₹6.00 L).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Goodwill Valuation Memorandum & Journal Entry JV-01 (01 April 2025)',
    category: 'Goodwill & Capital Adjustments',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Internal Accounting File — Sahyadri Precision Components',
    referenceNo: 'SPC-JV-GW-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Exposes Hidden Issue 3: the ₹20.00 Lakhs Goodwill Asset on the Draft Trial Balance was NOT purchased for consideration—it was an internal self-valuation raised via Journal Entry JV-01 (Dr. Goodwill ₹20.00 L; Cr. Raghav Cap ₹8.00 L, Meera Cap ₹8.00 L, Suresh Cap ₹4.00 L) in violation of AS 26 para 35/50. Writing off ₹20.00 L against Active Partners’ Capital in new PSR (40:40:20 → ₹8 L / ₹8 L / ₹4 L) eliminates Goodwill and preserves Suresh’s ₹40.00 L u/s 37 entitlement.',
    summary:
      'Journal voucher raising ₹20.00 Lakhs self-generated goodwill upon Suresh Patil’s retirement and Vikram Joshi’s admission.',
    sections: [
      {
        heading: 'Journal Entry JV-01 (Posted 01 April 2025 — Zero Cash Paid)',
        paragraphs: [
          'Debit: Goodwill Account (Intangible Asset) — ₹20.00 Lakhs.',
          'Credit: Raghav Capital ₹8.00 L (40%) | Meera Capital ₹8.00 L (40%) | Suresh Patil Capital ₹4.00 L (20%) — total ₹20.00 Lakhs.',
          'Audit Verification Note: Neither Vikram Joshi nor the firm paid ₹20.00 Lakhs to any external seller; no business acquisition occurred. Under AS 26, self-generated goodwill CANNOT appear on the Balance Sheet and must be written off against Active Partners’ Fixed Capital in new PSR (40:40:20: Raghav ₹8.00 L, Meera ₹8.00 L, Vikram ₹4.00 L), leaving Suresh Patil’s agreed retirement balance intact at ₹40.00 Lakhs.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Partners’ Capital, Current Accounts & Sahyadri Co-op Bank Loan Confirmation',
    category: 'Capital, Current & Loans',
    date: '2026-04-08',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Displays Draft Capital/Current balances alongside the clean Sahyadri Co-op Bank confirmation (₹52.00 L Term Loan verified cleanly; ₹12.00 L current maturity noted), allowing candidates to recompute Adjusted Active Capital (₹130.00 L) and Combined Closing Active Current Accounts (₹110.10 L).',
    summary:
      'Schedule comparing Draft Capital & Current Accounts against Stage 1–3 adjustments plus direct bank loan confirmation.',
    unitNote: 'Amounts in ₹ Lakhs. Sahyadri Co-op Bank Term Loan confirmed at ₹52.00 L (₹12.00 L due within 12 months; interest paid cleanly).',
    columns: [
      { key: 'partner', label: 'Account / Partner', type: 'text', align: 'left' },
      { key: 'draftCapLakhs', label: 'Draft Fixed Cap (₹ L)', type: 'currency', align: 'right' },
      { key: 'draftCurrLakhs', label: 'Draft Current A/c (₹ L)', type: 'currency', align: 'right' },
      { key: 'auditBasis', label: 'Audit Verification Status (Post S1–S3)', type: 'text', align: 'left' },
    ],
    rows: [
      { partner: 'Raghav Deshpande (40%)', draftCapLakhs: 60.0, draftCurrLakhs: 31.0, auditBasis: 'Write off −₹8 L GW → ₹52 L Cap; Current = ₹46.60 L' },
      { partner: 'Meera Kulkarni (40%)', draftCapLakhs: 60.0, draftCurrLakhs: 29.0, auditBasis: 'Write off −₹8 L GW → ₹52 L Cap; Current = ₹49.90 L' },
      { partner: 'Vikram Joshi (20%)', draftCapLakhs: 30.0, draftCurrLakhs: 4.5, auditBasis: 'Write off −₹4 L GW → ₹26 L Cap; Current = ₹13.60 L' },
      { partner: 'Suresh Patil (Retired)', draftCapLakhs: 40.0, draftCurrLakhs: 6.0, auditBasis: 'Move ₹40 L + ₹2.40 L u/s 37 Int → ₹42.40 L Retired Loan' },
      { partner: 'Sahyadri Co-op Bank Loan', draftCapLakhs: 0.0, draftCurrLakhs: 52.0, auditBasis: 'Direct Bank Confirmation clean at ₹52.00 L (₹12 L < 12m)' },
    ],
    footnote:
      'Active Capital Sum = 52 + 52 + 26 = ₹130.00 L. Active Current Sum = 46.60 + 49.90 + 13.60 = ₹110.10 L. Suresh Loan = ₹42.40 L.',
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Email Pushback: Vikram Joshi & Raghav Object to Writing Off ₹20 L Goodwill & Suresh Reclass',
    category: 'Partner Correspondence',
    date: '2026-04-09',
    kind: 'email',
    subject: 'RE: Do Not Write Off ₹20 L Goodwill or Reclassify Suresh’s ₹40 L Balance',
    isKeyEvidence: true,
    evidenceRationale:
      'Captures Stage 3’s partner pushback: Vikram Joshi & Raghav demand retaining ₹20.00 L Goodwill on the Balance Sheet (citing a CA valuer certificate & claiming AS 26 doesn’t apply to partnerships) and leaving Suresh’s ₹40.00 L inside Equity Capital so Debt-Equity Ratio for Sahyadri Co-op Bank stays low.',
    summary:
      'Objection email from Vikram Joshi and Raghav Deshpande opposing Goodwill derecognition and Retired Loan reclassification.',
    thread: [
      {
        id: 'em-01',
        from: 'Vikram Joshi & Raghav Deshpande <partners@sahyadriprecision.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '09 Apr 2026 · 09:50 AM',
        body: [
          'Dear Arvind,',
          '1) Do NOT write off our ₹20.00 Lakhs Goodwill against Capital! An external valuer certified our firm’s brand worth ₹20.00 L when Suresh retired, and partnership firms follow ICAI accounting—AS 26 cannot force us to shrink Partner Capital to ₹130.00 L.',
          '2) Also keep Suresh’s ₹40.00 L inside Partners’ Capital instead of Debt—Sahyadri Co-op Bank monitors our Debt-to-Equity ratio closely on the ₹52.00 L Term Loan.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'Technical Standards: AS 26 Self-Generated Goodwill & Bank Debt-Equity Disclosure',
    category: 'Technical Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'Accounting & Assurance Technical Desk',
    referenceNo: 'SPC-TECH-S3-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms AS 26 (para 35/50) prohibits recognising self-generated goodwill on the Balance Sheet even for non-corporate entities preparing general-purpose financial statements, and confirms retired partners’ unpaid balances are liabilities u/s 37—never Partner Capital.',
    summary:
      'AS 26 goodwill prohibition and Partnership Act Sec. 37 liability classification guidance.',
    sections: [
      {
        heading: '1. Goodwill on Retirement / Admission (AS 26 & ICAI Guidance)',
        paragraphs: [
          'Self-generated goodwill (where no consideration in money/money’s worth is paid to an external seller) MUST NOT be recognised as an asset (AS 26). On retirement/admission, goodwill adjustments between partners MUST pass strictly through Partners’ Capital/Current Accounts (here writing off ₹20.00 L in new PSR 40:40:20).',
        ],
      },
      {
        heading: '2. Bank Debt-Equity Covenants & Window-Dressing Ban',
        paragraphs: [
          'Retaining a retired partner’s ₹40.00 L liability inside Capital solely to artificially lower Debt-to-Equity for a lending bank misleads Balance Sheet users and violates true and fair view presentation.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'Shop-Floor Workers PF & ESIC Remittance Challan File (₹4.10 Lakhs)',
    category: 'Routine Payroll Statutory File',
    date: '2026-03-31',
    kind: 'document',
    issuer: 'HR & Payroll Desk — Sahyadri Precision Components',
    referenceNo: 'SPC-PAY-PF-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹4.10 L employer PF/ESIC contributions (within ₹215.20 L OpEx) were deposited cleanly before statutory due dates.',
    summary:
      'Monthly PF and ESIC challan summary for 28 plant workers.',
    sections: [
      {
        heading: 'Clean Statutory Remittance Verification',
        paragraphs: [
          'Verified all 12 monthly EPFO & ESIC challans (total employer contribution ₹4.10 Lakhs). Zero delayed deposits or partner current-account overlap.',
        ],
      },
    ],
  },
];
