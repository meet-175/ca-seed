import type { CaseExhibit } from '../types';

export const ENT_CLUB_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Stage 1 Carried-Over Governance Flags — Clause 14 & FL-III Expiry',
    category: 'Carried-Over Evidence',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Senior — Carry-Forward Workpaper (Stage 1 → Stage 2)',
    referenceNo: 'MGC-CF-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Brings Stage 1’s exact triggers into Stage 2 testing: Clause 14 caps Committee write-offs at ₹0.50 L (AGM required above ₹0.50 L!), Item 6 minutes hinted at "quiet adjustment inside Bad Debts" (OpEx ₹35.00 L), and FL-III expired 31 Jan 2026 with non-member banquet liquor sales.',
    summary:
      'Stage 1 carry-over memo directing full audit of subscription arrears, Bad Debts, bar cash handling, and non-mutuality income.',
    sections: [
      {
        heading: 'Verified Inputs Entering Stage 2',
        paragraphs: [
          '1. Draft Baseline: Subscriptions ₹64.00 L | Bar/Canteen ₹74.00 L | Non-Member Banquet & FD ₹18.00 L | Entrance Fees ₹12.00 L | OpEx (incl. Bad Debts) ₹35.00 L | Draft Surplus ₹37.00 L.',
          '2. Stage 1 Red Flags: Inspect Subscription Arrears (₹8.00 L net) & Bad Debts inside OpEx for ultra vires Clause 14 write-offs (> ₹0.50 L)! Check bar cash controls & segregate non-mutuality taxable income.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Subscription Arrears Ledger & Hidden "Bad Debts" Write-Off Schedule (₹6.00 L!)',
    category: 'Subscription & Write-Off Audit',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2 (CORE TWIST — Unauthorised Subscription Write-Off!): Gross unpaid arrears on 31 March 2026 = ₹14.00 Lakhs (NOT ₹8.00 L!). Acting without AGM authority, the Hon. Secretary posted a ₹6.00 L write-off directly to OpEx "Bad Debts & Adjustments" — 12× Bye-Law Clause 14’s ₹0.50 L limit! Worse: ₹2.40 L waived belongs to 3 SITTING MANAGING COMMITTEE MEMBERS (direct conflict of interest!) and ₹3.60 L to 9 personal friends! Reversing ₹6.00 L restores Arrears Receivable to ₹14.00 L, cuts OpEx to ₹29.00 L, and raises Post-S2 Surplus to ₹43.00 L!',
    summary:
      'Reconciliation of gross unpaid member subscriptions uncovering ₹6.00 L unauthorised write-offs to Committee members and friends.',
    unitNote: 'Amounts in ₹ Lakhs. Gross Annual Billed = ₹64.00 L; Cash Collected = ₹50.00 L; True Gross Arrears = ₹14.00 L.',
    columns: [
      { key: 'group', label: 'Member Group Written Off', type: 'text', align: 'left' },
      { key: 'members', label: 'Count', type: 'text', align: 'right' },
      { key: 'amount', label: 'Written Off (₹ L)', type: 'currency', align: 'right' },
      { key: 'auth', label: 'AGM Authority / Conflict', type: 'text', align: 'left' },
    ],
    rows: [
      { group: 'Sitting Managing Committee Members', members: '3 members', amount: 2.4, auth: 'NONE — SEVERE CONFLICT OF INTEREST!' },
      { group: 'Friends / Associates of Secretary', members: '9 members', amount: 3.6, auth: 'NONE — ULTRA VIRES CLAUSE 14 (> ₹0.50 L)!' },
      { group: 'Remaining Active Overdue Members', members: '26 members', amount: 0.0, auth: 'Still carried at ₹8.00 L in Draft Books' },
    ],
    footnote:
      'Entry Required: Dr Subscription Arrears Receivable ₹6.00 L / Cr Bad Debts (OpEx) ₹6.00 L → True Arrears = ₹14.00 L; OpEx = ₹29.00 L; Post-S2 Surplus = ₹43.00 L.',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Bar & Canteen Daily Cash Scroll — Cash-Lapping & Delayed Banking Audit',
    category: 'Bar & Canteen Cash Handling',
    date: '2026-04-05',
    kind: 'document',
    issuer: 'Audit Surprise Cash Check — Bar & Canteen Counters',
    referenceNo: 'MGC-CSH-S2-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents severe bar/canteen cash-handling control failures linked directly to Stage 3’s bar stock count: the Bar Supervisor holds single-person custody of BOTH cash drawer AND physical liquor stock keys, banking cash takings 14–18 days late (classic teeming-and-lading / lapping risk — e.g., March 12 cash banked 30 March!). Cash ultimately reconciled as of 10 April 2026, yet weak segregation directly raises Stage 3 bar-stock pilferage risk!',
    summary:
      'Surprise inspection of daily bar/canteen cash scrolls revealing 14–18 day banking delays and zero segregation of duties.',
    sections: [
      {
        heading: 'Cash-Handling Control Exceptions (₹74.00 L Bar/Canteen Sales)',
        paragraphs: [
          '1. Delayed Banking (Lapping Risk): Cash receipts from Bar Counter (14–18 day lag — e.g., 12 Mar cash ₹1.40 L deposited 30 Mar; 24 Mar cash ₹1.10 L banked 08 Apr) held in unlocked back-office drawer before deposit.',
          '2. Zero Segregation of Duties: One Bar Supervisor issues manual KOTs, collects cash, maintains stock cards, AND holds liquor-room keys! (Notice warning passed to Stage 3: perform 100% physical liquor bottle count immediately!)',
          '3. All ₹74.00 L member bar/canteen receipts match closing cash/bank reconciliations after post-year-end deposits (no cash restatement, but major internal-control & pilferage finding!).',
        ],
      },
    ],
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Non-Member Banquet Hall Rentals (₹12.00 L) & Bank FD Interest (₹6.00 L)',
    category: 'Mutuality & Tax Classification',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Accounts Ledger Extract — Non-Member & Treasury Income',
    referenceNo: 'MGC-MUT-S2-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Segregates the Club’s ₹18.00 Lakhs of TAXABLE Non-Mutuality Income: ₹12.00 L corporate banquet hall rentals (booked by outside companies — also where FL-III non-member alcohol was served!) + ₹6.00 L Reserve Fixed Deposit interest from scheduled commercial banks (outside mutual identity). Club treated ALL ₹37.00 L Draft Surplus as "tax-exempt mutual surplus!"',
    summary:
      'Ledger breakdown isolating non-member banquet rentals and external bank FD interest subject to income tax outside mutuality.',
    sections: [
      {
        heading: 'Breakdown of Draft Non-Member & FD Income (₹18.00 Lakhs)',
        paragraphs: [
          '• Corporate Outside Banquet Hall Rentals (4 external companies — zero membership!): ₹12.00 Lakhs → TAXABLE (fails mutuality!).',
          '• External Scheduled Commercial Bank FD Interest (on ₹30.00 L Reserve FDs): ₹6.00 Lakhs → TAXABLE (fails mutuality!).',
          'Total Non-Mutuality Taxable Gross Income = ₹18.00 Lakhs (direct banquet costs to be allocated cleanly in ITR computation!).',
        ],
      },
    ],
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'Club Arrears Governance, Cash Controls & Mutuality Tax Rules',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Assurance & Society Tax Technical Desk',
    referenceNo: 'CLB-LAW-S2-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms Stage 2 standards: (1) Writing off ₹6.00 L arrears without AGM resolution violates Clause 14 (12× cap) and is legally void — reverse back to Receivables; (2) Committee members cannot forgive their own ₹2.40 L dues (conflict of interest & breach of fiduciary duty); (3) External banquet rent (₹12 L) + bank FD interest (₹6 L) = ₹18 L taxable outside mutuality.',
    summary:
      'Technical rules on ultra vires subscription write-offs, member-fiduciary conflicts, bar cash segregation, and mutuality taxation.',
    sections: [
      {
        heading: '1. Void Write-Offs & Fiduciary Breach',
        paragraphs: [
          'An unauthorised write-off posted by the Hon. Secretary (> ₹0.50 L cap under Clause 14) does NOT extinguish member liability — full ₹6.00 L MUST be reversed back to Subscription Arrears Receivable pending General Body AGM decision, flagging the 3 sitting Committee members’ ₹2.40 L self-waiver separately!',
        ],
      },
      {
        heading: '2. Mutuality Tax Separation',
        paragraphs: [
          'Member subscriptions (₹64 L) & member bar/canteen (₹74 L) qualify for mutuality exemption; external banquet rentals (₹12 L) & commercial bank FD interest (₹6 L) = ₹18.00 L gross non-mutuality taxable income.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Annual Billiards Tournament Trophy Engraving Receipt (₹0.18 Lakhs)',
    category: 'Routine Event Expense',
    date: '2026-03-08',
    kind: 'document',
    issuer: 'Bombay Engravers & Trophies',
    referenceNo: 'MGC-EXP-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹0.18 L engraving bill for annual members’ billiards tournament paid via NEFT (inside ₹29.00 L clean OpEx) with zero arrears, bar-cash, or mutuality issue.',
    summary: 'Clean invoice for member tournament trophy engraving.',
    sections: [
      {
        heading: 'Clean Event Expense',
        paragraphs: [
          'Invoice of ₹0.18 Lakhs for annual billiards trophies paid digitally via Club Current Account. Clean member-activity expense.',
        ],
      },
    ],
  },
];
