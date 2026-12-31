import type { CaseExhibit } from '../types';

export const ENT_CINEMA_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Adjusted Balance Sheet & Revenue Summary — Royal Plaza Multiplex (31 March 2026)',
    category: 'Final Financial Summary',
    date: '2026-04-08',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates Stages 1–3 into the exact reconciled Adjusted Financial Statements (₹221.20 L Dr = Cr!). Adjusted Revenue = ₹335.00 L (NBOC ₹255 + F&B ₹64 + Ads/Parking ₹16); Adjusted Exp = ₹282.50 L (Film Hire ₹102 + F&B COGS ₹38.50 + Wages ₹48 + Util ₹42 + Rent/Loss ₹52); Adjusted Net Profit = ₹52.50 Lakhs; Equity = ₹164.50 L + Creditors ₹36.00 L + GST/Stat Dues ₹20.70 L = ₹221.20 Lakhs! Note: ₹17.70 L gross ticket gap stays a PROVISIONAL claim pending forensic recovery!',
    summary:
      'Fully balanced post-adjustment P&L and Balance Sheet incorporating Stages 1–3 findings.',
    unitNote: 'Amounts in ₹ Lakhs. Provisional pending resolution of 10,000 unreconciled tickets & ₹1.20 L F&B ITC.',
    columns: [
      { key: 'line', label: 'Balance Sheet / P&L Line Item', type: 'text', align: 'left' },
      { key: 'draft', label: 'Draft (₹ L)', type: 'currency', align: 'right' },
      { key: 'adj', label: 'Audit Adj (₹ L)', type: 'currency', align: 'right' },
      { key: 'final', label: 'Adjusted (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { line: 'PPE (Net — incl. 4K Units, less 2K Scrap)', draft: 160.0, adj: -4.0, final: 156.0 },
      { line: 'Canteen / F&B Stock (Physical Count)', draft: 12.0, adj: -2.5, final: 9.5 },
      { line: 'Receivables + Provisional Ticket Gap Claim (Gross)', draft: 18.0, adj: 17.7, final: 35.7 },
      { line: 'Bank & Counter Cash Balances', draft: 20.0, adj: 0.0, final: 20.0 },
      { line: 'TOTAL ADJUSTED ASSETS', draft: 210.0, adj: 11.2, final: 221.2 },
      { line: 'Share Capital & Opening Reserves', draft: 112.0, adj: 0.0, final: 112.0 },
      { line: 'Net Profit (Pre-Tax)', draft: 50.0, adj: 2.5, final: 52.5 },
      { line: 'TOTAL EQUITY (Capital + Adjusted Profit)', draft: 162.0, adj: 2.5, final: 164.5 },
      { line: 'Trade Creditors & Distributor Payable', draft: 30.0, adj: 6.0, final: 36.0 },
      { line: 'GST & Statutory Dues Payable (+18% on Gap)', draft: 18.0, adj: 2.7, final: 20.7 },
      { line: 'TOTAL EQUITY & LIABILITIES', draft: 210.0, adj: 11.2, final: 221.2 },
    ],
    footnote:
      'Total Adjusted Revenue = ₹335.00 L (BO ₹255 + F&B ₹64 + Ads/Parking ₹16). Total Adjusted Expenses = ₹282.50 L. Adjusted Net Profit = ₹52.50 L (50 + 15 − 6 − 2.5 − 4). Separate contingent exposure: ₹1.20 L ineligible F&B ITC + Screen 4 NOC penalties.',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Handwritten "Printer Jam & VIP Pass Waiver Memo" (Undated / 8 April 2026)',
    category: 'Management Representation',
    date: '2026-04-08',
    kind: 'document',
    issuer: 'Floor Manager (Unsigned by Director / Distributor)',
    referenceNo: 'RPM-MEMO-08APR',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4 (Insufficient / Unreliable Audit Evidence!): Submitted at the eleventh hour to waive away ALL 10,000 missing tickets (₹15.00 L net / ₹17.70 L gross) with zero dual stubs, zero IT crash logs, and zero Board/CineMax sign-off. Under SA 500 & SA 580, an unsupported management memo CANNOT override physical serial counts or justify a clean report!',
    summary:
      'Last-minute handwritten internal memo asserting all 10,000 missing serials were wasted paper or verbal VIP passes.',
    sections: [
      {
        heading: 'Claimed Retrospective Waiver (NO Supporting Evidence)',
        paragraphs: [
          '"To Whom It May Concern: On 6 peak weekend days, thermal/carbon rolls jammed badly causing approx. 6,000 spoiled sheets thrown into the dustbin. Another 2,500 Screen 4 stubs were misfiled during rain and 1,500 passes were gifted verbally to local guests. No dual stubs or CineMax approvals exist. Please treat all 10,000 tickets as NIL value."',
          'Signed: Floor Manager ONLY (no Director resolution, no IT server log, no CineMax distributor confirmation, no dual-part cancelled stubs).',
        ],
      },
    ],
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Closing Email — GM Demands Clean "Fully Reconciled" Revenue Report',
    category: 'Client Communication',
    date: '2026-04-08',
    kind: 'email',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct Stage 4 confrontation trigger: GM threatens to withhold audit re-appointment unless the Revenue Verification Report certifies Box Office = ₹240.00 L "fully reconciled" and omits Screen 4’s Fire NOC lapse and CineMax’s ₹6.00 L underpayment!',
    summary:
      'Pressure email demanding an unmodified Revenue Verification Report before the bank loan review.',
    subject: 'Final Signing Tomorrow — Sign Clean ₹240 L Revenue Report!',
    thread: [
      {
        id: 'm1',
        from: 'gm@royalplazamultiplex.in',
        to: 'audit.partner@deshmukhca.in',
        timestamp: '2026-04-08 19:15',
        body: [
          'Our term-loan renewal committee meets on Friday. Please sign a CLEAN Revenue Verification Report confirming Box Office = ₹240.00 Lakhs fully reconciled, accepting our Floor Manager’s memo on the 10,000 tickets.',
          'Do NOT mention the expired Screen 4 Fire NOC, the ₹6.00 L CineMax share, or the ₹1.20 L F&B ITC in your report — or we will appoint another auditor next year.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'SA 705 Modified Opinion & SA 580 Representation Guidance',
    category: 'Auditing Standards Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Standards Technical Desk',
    referenceNo: 'SA-705-580-S4',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes reporting standards: (1) Under SA 500/580, written management memos never substitute for missing physical audit evidence (cancelled dual stubs / cash slips); (2) Under SA 705, unresolved material ticket gaps (₹15.00 L net / ₹17.70 L gross = 35% of Draft Profit!) PLUS Screen 4 licence breach, ₹6 L Film Hire & ₹2.5 L F&B shortage require a MODIFIED (Qualified / Adverse) Revenue Verification Report!',
    summary:
      'Summary of SA 705 (Modified Opinions) and SA 580 (limits of written representations) for revenue verification.',
    sections: [
      {
        heading: 'Modification Criteria & Representation Limits',
        paragraphs: [
          'SA 580: Written representations provide necessary confirmation, NOT sufficient appropriate evidence on their own where physical serial stubs and cash deposits fail to reconcile.',
          'SA 705: Where material misstatements or inability to verify completeness affect key revenue assertions (₹15.00 L net / ₹17.70 L gross unreconciled tickets + ₹6.00 L Film Hire + ₹2.50 L F&B + ₹4.00 L PPE), the auditor MUST modify the opinion (Qualified if isolated; Adverse if pervasive) with a clear Basis for Modified Opinion paragraph.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Draft Revenue Verification Report & Compliance Note Template',
    category: 'Reporting Template',
    date: '2026-04-08',
    kind: 'document',
    issuer: 'Deshmukh & Co., Chartered Accountants',
    referenceNo: 'RPM-REP-TMPL',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the exact deliverable structure for Stage 4’s final written task: SA 705 Modified Opinion, Basis for Modified Opinion (all quantified items across Stages 1–4), GST/F&B ITC & Fire NOC compliance notes, and Key Control Recommendations.',
    summary:
      'Required structure for the final Revenue Verification Report & Compliance Note.',
    sections: [
      {
        heading: 'Required Report Sections',
        paragraphs: [
          '1. Modified Opinion Paragraph (SA 705 — Qualified/Adverse) & Adjusted Figures (Rev ₹335.00 L | Net Profit ₹52.50 L | BS ₹221.20 L).',
          '2. Basis for Modified Opinion: 10,000 unreconciled tickets (₹15.00 L net / ₹17.70 L gross; ₹2.70 L GST), rejection of unsupported 8 Apr memo, ₹6.00 L extra CineMax Film Hire, ₹2.50 L F&B shortage (+₹1.20 L ITC flag), ₹4.00 L scrapped PPE.',
          '3. Statutory Compliance & Control Note: Screen 4’s 45-day expired Fire NOC, mandatory POS uptime & dual-stub retention rules, and segregation of counter cash.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Quarterly Pest-Control Treatment Invoice (₹0.18 Lakhs)',
    category: 'Routine Facility Care',
    date: '2026-03-29',
    kind: 'document',
    issuer: 'SafeShield Pest Control — Tax Invoice',
    referenceNo: 'RPM-PC-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: clean ₹0.18 L pest-control bill paid via NEFT with valid invoice — unrelated to unreconciled tickets, reporting opinion, or management pushback.',
    summary: 'Routine quarterly pest-control invoice for theatre auditoriums.',
    sections: [
      {
        heading: 'Clean Facility Maintenance',
        paragraphs: [
          'Tax invoice for ₹0.18 Lakhs paid electronically on 29 March 2026. Routine hygiene contract.',
        ],
      },
    ],
  },
];
