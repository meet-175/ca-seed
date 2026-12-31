import type { CaseExhibit } from '../types';

export const ENT_HOTEL_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Final Adjusted Balance Sheet — 31 March 2026 (₹1,190.00 L Exact!)',
    category: 'Final Reconciled Accounts',
    date: '2026-04-15',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates ALL on-book Stage 3 adjustments into the exact ₹1,190.00 L Adjusted Balance Sheet (Dr. = Cr. exact!): F&B/Liquor ₹62 L (−₹8 L), Linen/Cutlery ₹48 L (−₹12 L), Advances Liability ₹90 L (+₹15 L), and Adjusted PBT ₹25.00 L — WITHOUT fabricating stolen ₹30.00 L cash into Cash & Bank!',
    summary:
      'Exact ₹1,190.00 L Adjusted Balance Sheet keeping unrecovered ₹30 L skimmed fraud cleanly off the cash line.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'liab', label: 'Equity & Liabilities', type: 'text', align: 'left' },
      { key: 'liabAmt', label: '₹ L', type: 'currency', align: 'right' },
      { key: 'asset', label: 'Assets', type: 'text', align: 'left' },
      { key: 'assetAmt', label: '₹ L', type: 'currency', align: 'right' },
    ],
    rows: [
      { liab: 'Paid-up Share Capital', liabAmt: 350.0, asset: 'Hotel Building & Plant (PPE)', assetAmt: 880.0 },
      { liab: 'Reserves & Surplus (Open)', liabAmt: 210.0, asset: 'Linen & Cutlery (₹60 − ₹12)', assetAmt: 48.0 },
      { liab: 'Adjusted Profit (PBT)', liabAmt: 25.0, asset: 'F&B & Liquor Stock (₹70 − ₹8)', assetAmt: 62.0 },
      { liab: 'Term Loans (Hotel Property)', liabAmt: 460.0, asset: 'Corporate & OTA Receivables', assetAmt: 95.0 },
      { liab: 'Banquet Advances (₹75 + ₹15)', liabAmt: 90.0, asset: 'Cash & Bank Balances (Honest!)', assetAmt: 105.0 },
      { liab: 'Trade Payables & Stat. Dues', liabAmt: 55.0, asset: '—', assetAmt: 0.0 },
      { liab: 'TOTAL EQUITY & LIABILITIES', liabAmt: 1190.0, asset: 'TOTAL ADJUSTED ASSETS', assetAmt: 1190.0 },
    ],
    footnote:
      'Cross-Check: Draft BS ₹1,210.00 L − ₹8.00 L (Stock) − ₹12.00 L (Linen) = ₹1,190.00 L exact! Unrecovered ₹30.00 L cash-skimming fraud (₹21 L rooms + ₹9 L bar) is reported via Sec. 143(12) & CARO cl. (xi), NOT invented in Cash & Bank!',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Consolidated Fraud & Adjustment Matrix — ₹30 L Fraud + ₹35 L On-Book Cuts',
    category: 'Fraud & Audit Summary',
    date: '2026-04-15',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Cleanly separates (A) ₹30.00 L off-book cash-skimming fraud (`₹21 L` 420 unaccounted room nights + `₹9 L` bar KOT voids) feeding Sec. 143(12) / CARO cl. (xi) from (B) ₹35.00 L on-book profit cuts (`₹8 L` + `₹12 L` + `₹15 L`) cutting Draft PBT ₹60 → ₹25.00 L!',
    summary:
      'Master matrix separating ₹30.00 L cash-skimming fraud from ₹35.00 L on-book financial statement adjustments.',
    unitNote: 'Amounts in ₹ Lakhs (FY 2025–26).',
    columns: [
      { key: 'cat', label: 'Finding Bucket', type: 'text', align: 'left' },
      { key: 'detail', label: 'Specific Item', type: 'text', align: 'left' },
      { key: 'route', label: 'Reporting / Accounting', type: 'text', align: 'left' },
      { key: 'amt', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { cat: 'A. Fraud (Off-Book)', detail: '420 Unaccounted Room Nights (S2)', route: 'SA 240 / Sec. 143(12) / GST', amt: 21.0 },
      { cat: 'A. Fraud (Off-Book)', detail: 'Post-Dispatch Bar/F&B Voids (S2)', route: 'SA 240 / Sec. 143(12)', amt: 9.0 },
      { cat: 'SUBTOTAL — FRAUD', detail: 'TOTAL CASH-SKIMMING FRAUD', route: '< ₹1 Cr → Board in 2 days!', amt: 30.0 },
      { cat: 'B. On-Book Cuts', detail: 'F&B/Liquor Loss (₹5.5 L cellar match)', route: 'Dr. Loss / Cr. Stock (₹62 L)', amt: 8.0 },
      { cat: 'B. On-Book Cuts', detail: 'Torn Linen & Broken Glassware', route: 'Dr. W/off / Cr. Linen (₹48 L)', amt: 12.0 },
      { cat: 'B. On-Book Cuts', detail: 'April–May 2026 Wedding Advances', route: 'Dr. F&B / Cr. Liab. (₹90 L)', amt: 15.0 },
      { cat: 'SUBTOTAL — ON-BOOK', detail: '₹60 L Draft → ₹25 L Adj. PBT', route: 'SA 705 Modified Opinion', amt: 35.0 },
    ],
    footnote:
      'Note: ₹5.50 L cellar bottle shortage (on-book) physically proves the ₹5.50 L voided bar KOTs (off-book skimming) — keep the ₹30.00 L fraud figure & ₹35.00 L on-book profit cuts clearly distinguished!',
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Post-Year-End Memo — "Re-Tag OOO as Maint. & Staff IOU" (16 Apr 2026)',
    category: 'Retrospective Cure Attempt',
    date: '2026-04-16',
    kind: 'document',
    issuer: 'Front-Office & HR Note #MHP-1604',
    referenceNo: 'MHP-MEMO-APR16',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4A: A post-year-end internal memo proposes re-tagging all 240 bogus OOO nights as "AC maintenance" and collecting a personal unsigned ₹30.00 L promissory IOU from the Front-Desk Manager to avoid Sec. 143(12) fraud reporting — MUST be rejected!',
    summary:
      '16 April 2026 note proposing retrospective maintenance re-tagging and an informal staff IOU to bury ₹30 L fraud.',
    sections: [
      {
        heading: 'Proposed Fraud Burial Attempt (REJECT!)',
        paragraphs: [
          'Text: "(a) Re-label 240 bogus OOO nights as AC maintenance shutdowns; (b) Take an informal 36-month personal IOU from the Front-Desk Manager for ₹30.00 L and skip Board/Sec. 143(12) fraud reporting."',
          'Audit Verdict: VOID & IMPROPER! A retrospective cover-up note or personal IOU NEVER erases an actual fraud under Sec. 143(12) or CARO cl. (xi) — and contradicts locked RFID door-lock logs!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'GM Email — Drop Sec. 143(12) & CARO cl. (xi) Before Franchise Audit',
    category: 'Independence / Franchise Pressure',
    date: '2026-04-18',
    kind: 'email',
    subject: 'Confidential: Remove fraud paras before Heritage-Chain franchise audit!',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4B: Direct pressure from the General Manager urging suppression of the ₹30.00 L fraud escalation, Sec. 143(12) Board report, and CARO cl. (xi) disclosure ahead of an international/national hotel franchise inspection.',
    summary:
      'General Manager email pressuring the auditor to drop fraud disclosures before a hotel franchise renewal audit.',
    thread: [
      {
        id: 's4-em-01',
        from: 'General Manager <gm@malwaheritage.in>',
        to: 'Engagement Partner Ritu Malhotra <ca.malhotra@auditfirm.in>',
        timestamp: '18 Apr 2026, 06:45 PM',
        body: [
          'Engagement Partner Ritu — our 4-star franchise brand conducts its annual compliance review in two weeks! Any mention of "420 unaccounted room nights," "₹30 L fraud," or CARO cl. (xi) will trigger immediate brand termination.',
          'Please accept our 16 April IOU plan, sign a clean report on ₹60 L profit, and keep Sec. 143(12) off the record.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Final Deliverable Template — Modified Report, Sec. 143(12) & CARO cl. (xi)',
    category: 'Deliverable Template',
    date: '2026-04-18',
    kind: 'document',
    issuer: 'Audit Firm — Hospitality & Fraud Checklist',
    referenceNo: 'MHP-TPL-S4',
    isKeyEvidence: true,
    evidenceRationale:
      'Defines the mandatory final deliverable: Modified Independent Auditor’s Report (SA 705) + Formal Sec. 143(12) Fraud Escalation Letter to Audit Committee/Board (`< ₹1 Cr` threshold) + CARO 2020 cl. (xi) reporting, covering ₹35 L on-book cuts, ₹30 L cash skimming, and GST / Excise risks!',
    summary:
      'Final deliverable template uniting SA 705 Modified Report, Sec. 143(12) escalation, and CARO cl. (xi).',
    sections: [
      {
        heading: 'Mandatory Final Deliverable Sections',
        paragraphs: [
          '• Statutory Audit Report (SA 705 Modified if unadjusted): Adjusted BS ₹1,190.00 L, Final PBT ₹25.00 L, and ₹35.00 L on-book adjustments (₹8 L stock, ₹12 L linen, ₹15 L wedding advances).',
          '• Sec. 143(12) Fraud Escalation (< ₹1 Cr): Written report to Audit Committee / Board within 2 days detailing ₹30.00 L skimming (420 room nights ₹21 L + ₹9 L bar KOT voids) + exact ₹5.50 L cellar proof!',
          '• CARO 2020 cl. (xi) + Statutory Alerts: Disclose fraud nature/amount, plus GST room-night evasion (~₹2.52 L @ 12%) & State Excise peg-register gap.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Lobby Fresh Flower Arrangement Petty Voucher (₹0.16 L — Routine)',
    category: 'Immaterial Routine Expense',
    date: '2026-03-31',
    kind: 'document',
    issuer: 'Ujjain Florist — Cash Memo #UF-209',
    referenceNo: 'MHP-FLR-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.16 L (₹16,000) routine monthly lobby flower voucher signed cleanly within front-office petty cash limit.',
    summary: 'Clean immaterial flower voucher excluded from audit report modifications.',
    sections: [
      {
        heading: 'Immaterial Clean Voucher',
        paragraphs: ['Monthly lobby fresh flowers = ₹0.16 L; signed vendor memo attached, within approved petty-cash limit.'],
      },
    ],
  },
];
