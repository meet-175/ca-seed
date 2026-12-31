import type { CaseExhibit } from '../types';

export const ENT_LLP_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Stage 1 Carried-Over Audit Memo — Contribution Gap & LLP Agreement Caps',
    category: 'Carried-Over Evidence',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Senior — Stage 1 Carry-Forward Workpaper',
    referenceNo: 'DMS-CF-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Brings Stage 1’s binding determinations into Stage 2: (1) True FY 2025–26 Turnover = ₹44.00 L (reducing pre-Stage 2 Loss from −₹11.80 L to −₹5.80 L); (2) Form 3 Committed Contribution = ₹28.00 L vs ₹24.00 L cash claimed (₹4.00 L gap must be vouched); and (3) Agreement Clauses 7–8 cap Interest at 10% p.a. on paid-up contribution and Working DP Remuneration at Ananya ₹6.00 L + Rohan ₹4.00 L = ₹10.00 L.',
    summary:
      'Stage 1 carry-over memo specifying updated turnover, mandatory audit status, contribution gap to vouch, and LLP Agreement payout ceilings.',
    sections: [
      {
        heading: 'Verified Inputs Governing Stage 2 Vouching',
        paragraphs: [
          '1. True FY 2025–26 Turnover (Post Stage 1 Cut-Off): ₹44.00 Lakhs (Customer Advances reduced to ₹2.00 L genuine FY27 advance). Post-cutoff Draft Loss = ₹44.00 − ₹35.00 OpEx − ₹12.00 Remun − ₹2.80 Int = −₹5.80 Lakhs.',
          '2. Contribution Gap Flagged for Testing: Form 3 Committed Contribution = ₹28.00 L (Ananya ₹12 L, Rohan ₹10 L, Kiran ₹6 L), whereas Ananya stated only ₹24.00 L arrived through bank transfers.',
          '3. Agreement Payout Caps: Clause 7 Interest = 10.00% p.a. strictly on actually paid-up contribution; Clause 8 Remuneration = Ananya ₹6.00 L + Rohan ₹4.00 L = ₹10.00 L (Kiran Nil).',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Bank Contribution Statements vs Journal Entry JV-04 ("Rohan IP Know-How")',
    category: 'Contribution Vouching',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Exposes Hidden Issue 2 (Part A): Bank credits confirm only ₹24.00 Lakhs paid-up contribution (Ananya ₹12.00 L + Rohan ₹6.00 L + Kiran ₹6.00 L). The missing ₹4.00 L of Rohan Deshmukh’s committed ₹10.00 L was booked through internal journal JV-04 ("Unvalued Software Algorithm IP") parked inside Vendor/IP Advances (₹6.00 L total → only ₹2.00 L genuine vendor deposits; ₹4.00 L is unpaid partner contribution without Rule 23(2) valuation).',
    summary:
      'Reconciliation of Form 3 committed partner contributions against bank statements and non-cash journal vouchers.',
    unitNote: 'Amounts in ₹ Lakhs. Total Form 3 Contribution = ₹28.00 L; Verified Bank Receipts = ₹24.00 L.',
    columns: [
      { key: 'partner', label: 'Partner', type: 'text', align: 'left' },
      { key: 'form3Lakhs', label: 'Form 3 Committed (₹ L)', type: 'currency', align: 'right' },
      { key: 'bankLakhs', label: 'Verified Bank Paid (₹ L)', type: 'currency', align: 'right' },
      { key: 'evidenceRemark', label: 'Audit Vouching Finding', type: 'text', align: 'left' },
    ],
    rows: [
      { partner: 'Ananya Rao (DP, 45%)', form3Lakhs: 12.0, bankLakhs: 12.0, evidenceRemark: 'RTGS bank statement verified 100% cleanly' },
      { partner: 'Rohan Deshmukh (DP, 35%)', form3Lakhs: 10.0, bankLakhs: 6.0, evidenceRemark: '₹4.00 L credited via JV-04 unvalued IP parked in Vendor/IP Advances (no valuer cert!)' },
      { partner: 'Kiran Nair (Non-DP, 20%)', form3Lakhs: 6.0, bankLakhs: 6.0, evidenceRemark: 'NEFT bank statement verified 100% cleanly' },
    ],
    footnote:
      'Vendor/IP Advances Account (₹6.00 L in TB) comprises ₹2.00 L genuine refundable hardware supplier deposits + ₹4.00 L unvalued Rohan IP entry (JV-04). True Paid-Up Contribution = ₹24.00 Lakhs; Unpaid Obligation = ₹4.00 Lakhs.',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Partner Remuneration & Interest Payout Ledger (FY 2025–26)',
    category: 'Partner Payments Vouching',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2 (Part B): Both DPs paid themselves above LLP Agreement limits AND charged interest on unpaid contribution! Remuneration paid = ₹12.00 L (Ananya ₹7.50 L vs ₹6.00 L cap; Rohan ₹4.50 L vs ₹4.00 L cap) → ₹2.00 L excess. Interest paid = ₹2.80 L (10% × ₹28.00 L) vs allowable ₹2.40 L (10% × ₹24.00 L verified paid-up) → ₹0.40 L excess on Rohan’s unpaid ₹4.00 L. Total Excess Partner Payments = ₹2.40 Lakhs.',
    summary:
      'Ledger extract showing bank payouts of remuneration and interest on contribution compared against Clause 7 & Clause 8 limits.',
    unitNote: 'Amounts in ₹ Lakhs. All payouts disbursed via bank transfer during FY 2025–26.',
    columns: [
      { key: 'partner', label: 'Partner', type: 'text', align: 'left' },
      { key: 'remPaidLakhs', label: 'Remun Paid (₹ L)', type: 'currency', align: 'right' },
      { key: 'remCapLakhs', label: 'Deed Cap (₹ L)', type: 'currency', align: 'right' },
      { key: 'intPaidLakhs', label: 'Int Paid (₹ L)', type: 'currency', align: 'right' },
      { key: 'intAllowLakhs', label: 'Allowable 10% (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { partner: 'Ananya Rao (DP)', remPaidLakhs: 7.5, remCapLakhs: 6.0, intPaidLakhs: 1.2, intAllowLakhs: 1.2 },
      { partner: 'Rohan Deshmukh (DP)', remPaidLakhs: 4.5, remCapLakhs: 4.0, intPaidLakhs: 1.0, intAllowLakhs: 0.6 },
      { partner: 'Kiran Nair (Non-DP)', remPaidLakhs: 0.0, remCapLakhs: 0.0, intPaidLakhs: 0.6, intAllowLakhs: 0.6 },
    ],
    footnote:
      'Excess Remuneration = (7.50 − 6.00) + (4.50 − 4.00) = ₹2.00 L (Ananya ₹1.50 L + Rohan ₹0.50 L). Excess Interest = 2.80 − 2.40 = ₹0.40 L (Rohan). Total Excess = ₹2.40 Lakhs.',
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Email Pushback: Rohan Deshmukh Defends Non-Cash IP & Excess DP Payouts',
    category: 'Partner Correspondence',
    date: '2026-04-07',
    kind: 'email',
    subject: 'RE: ₹4 L IP Contribution Voucher JV-04 & DP Remuneration/Interest',
    isKeyEvidence: true,
    evidenceRationale:
      'Records Rohan Deshmukh’s pushback defending his unvalued ₹4.00 L IP entry as "full paid-up contribution" and arguing that LLP DPs enjoy flexibility to pay ₹2.00 L extra remuneration and ₹0.40 L interest above paid-up capital without amending Form 3 or securing a Rule 23(2) valuation certificate.',
    summary:
      'Designated Partner email objecting to disallowance of JV-04 non-cash contribution and ₹2.40 L excess DP payouts.',
    thread: [
      {
        id: 'em-01',
        from: 'Rohan Deshmukh, Designated Partner <rohan@deccanmedtech.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        cc: 'Ananya Rao <ananya@deccanmedtech.example>',
        timestamp: '07 Apr 2026 · 10:30 AM',
        body: [
          'Arvind, I personally built the sensor calibration script worth at least ₹4.00 Lakhs — no need to waste money on an outside valuer certificate! Keep ₹28.00 L as fully paid-up contribution and keep my ₹1.00 L interest untouched.',
          'Also, LLPs have operational flexibility: Ananya and I worked hard this year, so leave ₹12.00 L remuneration in P&L rather than treating ₹2.00 L as excess drawings recoverable from us.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'LLP Act Sec. 32–33, Rule 23(2) Non-Cash Valuation & Sec. 40(b) Guide',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'LLP Technical Standards Desk',
    referenceNo: 'LLP-RULE23-S2-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies governing rules for Stage 2: non-cash contribution MUST be valued by a practising CA / Cost Accountant / approved valuer from the prescribed panel (Rule 23(2)) and disclosed in Form 3 & accounts; without valuation, it remains unpaid contribution obligation (not eligible for interest). Excess DP remuneration above Agreement Clause 8 (₹10.00 L) is recoverable / treated as excess drawings — and note Finance (No. 2) Act, 2024 revised loss-case Sec. 40(b) minimum slab!',
    summary:
      'Technical summary of non-cash contribution valuation rules and LLP Agreement / Income-tax Sec. 40(b) partner payment caps.',
    sections: [
      {
        heading: '1. Non-Cash Contribution Valuation (LLP Act Sec. 32 & Rule 23(2))',
        paragraphs: [
          'Where a partner contributes intangible property/services/know-how in place of cash, its monetary value MUST be accounted for and disclosed in the accounts AFTER independent valuation by a practising Chartered Accountant, Cost Accountant, or approved valuer from the Central Govt panel. Self-estimated internal journal entries (JV-04) cannot discharge a partner’s contribution obligation or earn interest.',
        ],
      },
      {
        heading: '2. Remuneration & Interest Caps (Agreement Clauses 7–8 & IT Sec. 40(b))',
        paragraphs: [
          'Partners cannot draw remuneration above the written LLP Agreement cap (₹10.00 L total) without executing a Supplementary Agreement and filing Form 3. Excess payouts (₹2.00 L remun + ₹0.40 L interest = ₹2.40 L) are reversed from P&L and debited to Partner Current/Excess Drawings recoverable (note: Income-tax Sec. 40(b) further limits deduction in loss years to ₹3.00 L [Finance (No. 2) Act, 2024] vs ₹1.50 L pre-2024).',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Field Technician Local Cab & Auto Conveyance Vouchers (₹0.65 Lakhs)',
    category: 'Routine Operating Expense',
    date: '2026-03-30',
    kind: 'document',
    issuer: 'Operations Desk — Deccan MedTech Solutions LLP',
    referenceNo: 'DMS-OPS-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹0.65 L routine technician local hospital travel vouchers properly included in ₹35.00 L OpEx.',
    summary: 'FY 2025–26 local conveyance reimbursement log for four biomedical service technicians.',
    sections: [
      {
        heading: 'Clean Operational Vouching',
        paragraphs: [
          'Verified ₹0.65 Lakhs of Pune hospital visit cab receipts signed by service head. Zero partner personal drawings or contribution overlap.',
        ],
      },
    ],
  },
];
