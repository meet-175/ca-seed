import type { CaseExhibit } from '../types';

export const ENT_LLP_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Stages 1 & 2 Carried-Over Contribution & Liquidity Schedule',
    category: 'Carried-Over Evidence',
    date: '2026-04-08',
    kind: 'document',
    issuer: 'Audit Senior — Carry-Forward Workpaper (Stages 1–2 → Stage 3)',
    referenceNo: 'DMS-CF-S12-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Brings verified Stage 1–2 balances into Stage 3’s Solvency audit: Paid-Up Contribution = ₹24.00 L (₹4.00 L unpaid from Rohan, excluded from liquid assets), Genuine Vendor Advances = ₹2.00 L, Genuine Customer Advances = ₹2.00 L, Cash = ₹2.20 L, and pre-bad-debt Operating Loss = −₹3.40 L (with ₹2.40 L excess DP drawings reversed from P&L).',
    summary:
      'Consolidated Stage 1–2 carry-over schedule setting the baseline contribution, cash, and working-capital figures prior to receivables testing.',
    sections: [
      {
        heading: 'Verified Inputs Entering Stage 3 Contribution & Solvency Audit',
        paragraphs: [
          '1. Contribution Schedule: Form 3 Committed = ₹28.00 L; Verified Bank Paid-Up = ₹24.00 L (Ananya ₹12 L, Rohan ₹6 L, Kiran ₹6 L); Unpaid Obligation = ₹4.00 L (Rohan JV-04 excluded from Vendor Advances).',
          '2. Pre-Bad-Debt Working Capital Components: Cash & Bank = ₹2.20 L | Inventory = ₹5.00 L | Genuine Vendor Advances = ₹2.00 L | Trade Receivables (Unverified) = ₹21.00 L.',
          '3. Pre-Bad-Debt Operating Loss & Equity: Operating Loss = −₹3.40 L | Opening Reserves = ₹4.00 L | DP Excess Drawings = ₹2.40 L (Ananya ₹1.50 L + Rohan ₹0.90 L).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Trade Receivables Ageing (₹21.00 L) & Horizon Bio-Labs NCLT CIRP Notice',
    category: 'Receivables & Insolvency Evidence',
    date: '2026-03-28',
    kind: 'document',
    issuer: 'NCLT Admission Order Copy & Credit Control Ageing File',
    referenceNo: 'DMS-REC-CIRP-02',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3 (Core Solvency Twist): ₹14.00 Lakhs (66.7%!) of the LLP’s ₹21.00 L Trade Receivables is owed by Horizon Bio-Labs Pvt. Ltd. (> 270 days overdue), which entered NCLT Corporate Insolvency Resolution Process (CIRP) / liquidation proceedings on 18 March 2026 (BEFORE 31 March 2026!). Resolution Professional circular estimates NIL recovery for unsecured operational creditors — leaving ONLY ₹7.00 L of realisable Trade Receivables and pushing Adjusted Net Loss to −₹17.40 L!',
    summary:
      'Ageing schedule of Trade Receivables paired with NCLT insolvency admission notice proving ₹14.00 L bad debt before year-end.',
    sections: [
      {
        heading: '1. Trade Receivables Ageing (31 March 2026 — ₹21.00 Lakhs)',
        paragraphs: [
          '0–90 Days Good Hospital Receivables (Sahyadri Heart Care, Deccan City Diagnostics, etc.): ₹7.00 Lakhs (100% confirmed & collectible).',
          'Over 270 Days — Horizon Bio-Labs Pvt. Ltd.: ₹14.00 Lakhs (zero collections since June 2025; Draft Books carry ₹0.00 L Bad Debt Provision).',
        ],
      },
      {
        heading: '2. NCLT CIRP Order & Resolution Professional Notice (18 March 2026)',
        paragraphs: [
          'On 18 March 2026, NCLT admitted Horizon Bio-Labs into insolvency/liquidation. The Interim Resolution Professional’s asset memorandum (26 March 2026) confirms secured banks absorb 100% of liquidation proceeds and estimates NIL recovery for unsecured operational creditors.',
          'Accounting Impact (Adjusting Event Existing at 31 Mar 2026): Write off / provide ₹14.00 Lakhs Bad Debt immediately — raising FY 2025–26 Net Loss from −₹3.40 L to −₹17.40 Lakhs and slashing realisable Trade Receivables to ₹7.00 Lakhs!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: '12-Month Debt Service & Realisable Working Capital Support Schedule',
    category: 'Solvency Assessment',
    date: '2026-04-08',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Quantifies the exact Form 8 solvency failure: Realisable Current Assets = ₹16.20 L (Cash ₹2.20 + Good Receivables ₹7.00 + Inventory ₹5.00 + Genuine Vendor Advances ₹2.00) against 12-Month Liabilities = ₹22.00 L (Current Bank Loan Maturity ₹8.00 + Trade Payables/Overdue GST-PF ₹12.00 + Genuine Customer Advance ₹2.00) → Working-Capital Solvency Deficit of ₹5.80 Lakhs (Current Ratio 0.74x)!',
    summary:
      'Comparison of realisable current assets against contractual debt and statutory obligations falling due within 12 months.',
    unitNote: 'Amounts in ₹ Lakhs. Horizon ₹14.00 L bad debt & Rohan ₹4.00 L unvalued IP are excluded from realisable assets.',
    columns: [
      { key: 'line', label: 'Working-Capital / Debt Item', type: 'text', align: 'left' },
      { key: 'assetLakhs', label: 'Realisable Asset (₹ L)', type: 'currency', align: 'right' },
      { key: 'liabLakhs', label: 'Due < 12 Months (₹ L)', type: 'currency', align: 'right' },
      { key: 'note', label: 'Maturity / Realisability Basis', type: 'text', align: 'left' },
    ],
    rows: [
      { line: 'Cash & Bank Balance', assetLakhs: 2.2, liabLakhs: 0.0, note: 'Unrestricted operating bank account' },
      { line: 'Good Trade Receivables (0–90 Days)', assetLakhs: 7.0, liabLakhs: 0.0, note: 'Horizon ₹14.00 L CIRP excluded' },
      { line: 'Inventory (Medical Sensor Kits)', assetLakhs: 5.0, liabLakhs: 0.0, note: 'Physically verified; net realisable value OK' },
      { line: 'Genuine Vendor Deposits', assetLakhs: 2.0, liabLakhs: 0.0, note: 'Rohan ₹4.00 L sham IP JV-04 excluded' },
      { line: 'Bank Term Loan Current Maturity', assetLakhs: 0.0, liabLakhs: 8.0, note: 'Out of ₹18 L loan (₹10 L LT > 12m)' },
      { line: 'Trade Payables & Overdue GST/PF', assetLakhs: 0.0, liabLakhs: 12.0, note: 'Due within 90 days (₹3.00 L statutory overdue!)' },
      { line: 'Genuine Customer Advance (Apex Lab)', assetLakhs: 0.0, liabLakhs: 2.0, note: 'Deliverable/refundable in Q1 FY 2026–27' },
    ],
    footnote:
      'Total Realisable Current Assets = ₹16.20 L vs 12-Month Liabilities = ₹22.00 L → Solvency Deficit = ₹5.80 Lakhs (Current Ratio = 0.74x). Total Adjusted Equity = ₹8.20 L (24 + 4 − 2.4 − 17.4).',
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Draft Form 8 Part A ("Able to Pay" Solvency Declaration) & Pushback Email',
    category: 'Solvency Declaration & Correspondence',
    date: '2026-04-09',
    kind: 'email',
    subject: 'RE: Draft Form 8 Solvency Statement — Leave Horizon Unprovided',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves both Designated Partners drafted and signed an unsupported "ABLE TO PAY" declaration inside Form 8 Part A with zero cash-flow forecast, zero binding partner infusion letter, and zero bad-debt write-off for Horizon Bio-Labs (₹14.00 L) — exposing DPs to LLP Act Sec. 34(4)–(5) false-statement liability.',
    summary:
      'Draft Form 8 solvency tick box paired with Ananya & Rohan’s email resisting bad-debt recognition and capital infusion.',
    thread: [
      {
        id: 'em-01',
        from: 'Ananya Rao & Rohan Deshmukh <dps@deccanmedtech.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '09 Apr 2026 · 09:55 AM',
        body: [
          'We ticked "Yes — the LLP is able to pay its debts in full as they become due in the normal course of business" in Draft Form 8 Part A. Leave Horizon Bio-Labs (₹14.00 L) unprovided — maybe NCLT will surprise us in 2027!',
          'We are NOT signing any personal cash infusion commitment right now, and we want zero going-concern warning in your report so Deccan Mercantile Bank does not freeze our loan.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'LLP Act Sec. 34(2)/(4) Form 8 Solvency & SA 570 Going Concern Guide',
    category: 'Legal & Auditing Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'Assurance & Insolvency Technical Committee',
    referenceNo: 'LLP-SOLV-S3-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies statutory standards for Stage 3: false/unsupported Form 8 solvency declarations attract LLP Act penalties, bad debt from a pre-year-end insolvency order (18 Mar 2026) MUST be recognised (₹14.00 L), and a ₹5.80 L working-capital deficit with ₹2.20 L cash and overdue GST/PF creates Material Uncertainty Related to Going Concern (SA 570).',
    summary:
      'Technical guidance on Form 8 solvency substantiation, penalties for unsupported declarations, and SA 570 reporting triggers.',
    sections: [
      {
        heading: '1. Form 8 Part A Solvency Support (LLP Act Sec. 34(2)/(4))',
        paragraphs: [
          'Every LLP must file Form 8 containing a Statement of Solvency signed by the Designated Partners declaring whether the LLP can pay debts as they fall due. Where realisable current assets (₹16.20 L) fall below 12-month liabilities (₹22.00 L) with no committed funding/infusion or lender moratorium, an unqualified "Able to Pay" declaration is UNSUPPORTED and exposes DPs to statutory liability.',
        ],
      },
      {
        heading: '2. SA 570 (Material Uncertainty Related to Going Concern) & Adjusting Event',
        paragraphs: [
          'Horizon Bio-Labs’ NCLT CIRP order (18 March 2026) confirms conditions existing AT the reporting date — requiring full ₹14.00 L provision. The resulting ₹5.80 L deficit, ₹17.40 L loss (70% net worth erosion to ₹8.20 L), and ₹3.00 L overdue GST/PF trigger SA 570 separate Material Uncertainty evaluation.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'AWS Server Cloud Hosting Monthly Invoice (₹0.48 Lakhs)',
    category: 'Routine IT Expense',
    date: '2026-03-31',
    kind: 'document',
    issuer: 'IT Infrastructure Desk — Deccan MedTech Solutions LLP',
    referenceNo: 'DMS-IT-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹0.48 L annual cloud hosting invoices paid cleanly inside ₹35.00 L OpEx.',
    summary: 'FY 2025–26 cloud hosting subscription receipt.',
    sections: [
      {
        heading: 'Clean IT Expense Check',
        paragraphs: [
          'Cloud hosting bills paid cleanly via corporate card totalling ₹0.48 Lakhs (already inside ₹35.00 L OpEx). Zero bad-debt or solvency discrepancy.',
        ],
      },
    ],
  },
];
