import type { CaseExhibit } from '../types';

export const ENT_FIRM_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Stage 1 Carried-Over Audit Memo — Impact on Interest & Remuneration Rules',
    category: 'Carried-Over Evidence',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Senior — Stage 1 Carry-Forward Workpaper',
    referenceNo: 'SPC-CF-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Propagates Stage 1’s verified findings directly into Stage 2 evidence: (1) Suresh Patil retired 31 Mar 2025, capping his ₹40.00 L balance at 6% statutory interest u/s 37 (₹2.40 L), NOT 12% or 15% Partner Capital Interest; (2) Vikram Joshi’s ₹30.00 L lacks a Supplementary Deed, capping his interest at 0%; and (3) Active Deed Clause 8 & 9 cap Raghav/Meera interest at 12% (₹7.20 L each) and total working partner remuneration at ₹20.00 L (₹10.00 L each).',
    summary:
      'Binding Stage 1 legal determinations updating permissible interest rates and partner remuneration caps for Stage 2 vouching.',
    sections: [
      {
        heading: 'Carried-Over Constitution Rules Governing Stage 2 Calculations',
        paragraphs: [
          '1. Active Deed Partners (Raghav Deshpande ₹60.00 L & Meera Kulkarni ₹60.00 L): Maximum 12.00% p.a. Interest on Fixed Capital (Clause 8) and maximum ₹10.00 Lakhs each Working Partner Remuneration (Clause 9 = ₹20.00 Lakhs total).',
          '2. Retired Partner Suresh Patil (₹40.00 L unpaid balance): Ceased being a partner on 31 March 2025 (Stage 1 EX-02). Entitled by default to 6.00% p.a. statutory interest u/s 37 of the Partnership Act, 1932 = ₹2.40 Lakhs (pending any profit-share election).',
          '3. Undocumented Incoming Partner Vikram Joshi (₹30.00 L): Zero executed Supplementary Deed → ₹0.00 Lakhs authorised interest or remuneration.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Interest on Capital Calculation Schedule (Draft Books @ 15.00% p.a.)',
    category: 'Appropriations & Interest',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Shows the Firm debited 15.00% interest (₹28.50 L) across ALL ₹190.00 L including Retired Partner Suresh Patil (₹6.00 L) and Undocumented Partner Vikram Joshi (₹4.50 L)—resulting in ₹11.70 Lakhs of disallowed/excess interest above the ₹16.80 L legally permissible sum (₹7.20 + ₹7.20 + ₹2.40 + ₹0.00).',
    summary:
      'Partner-wise interest credited to Current Accounts at 15.00% in the Draft Trial Balance vs Stage 1 legal entitlements.',
    unitNote: 'Amounts in ₹ Lakhs. Total Book Interest Debited (EX-03 S1) = ₹28.50 Lakhs.',
    columns: [
      { key: 'partner', label: 'Partner / Status (Post Stage 1)', type: 'text', align: 'left' },
      { key: 'baseLakhs', label: 'Draft Cap Base (₹ L)', type: 'currency', align: 'right' },
      { key: 'bookIntLakhs', label: 'Booked @ 15% (₹ L)', type: 'currency', align: 'right' },
      { key: 'legalRule', label: 'Deed / Sec. 37 Permissible Basis', type: 'text', align: 'left' },
    ],
    rows: [
      { partner: 'Raghav Deshpande (Active Deed)', baseLakhs: 60.0, bookIntLakhs: 9.0, legalRule: '12.00% Clause 8 Cap = ₹7.20 L' },
      { partner: 'Meera Kulkarni (Active Deed)', baseLakhs: 60.0, bookIntLakhs: 9.0, legalRule: '12.00% Clause 8 Cap = ₹7.20 L' },
      { partner: 'Suresh Patil (Retired 31 Mar 25)', baseLakhs: 40.0, bookIntLakhs: 6.0, legalRule: '6.00% Sec. 37 Statutory = ₹2.40 L' },
      { partner: 'Vikram Joshi (No Supplementary Deed)', baseLakhs: 30.0, bookIntLakhs: 4.5, legalRule: '0.00% Unauthorised = ₹0.00 L' },
    ],
    footnote:
      'Total Book Interest = ₹28.50 L. Total Permissible Interest = 7.20 + 7.20 + 2.40 + 0.00 = ₹16.80 L → Excess Interest = ₹11.70 Lakhs.',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Partners’ Drawings & Admin Expense Vouching File (Personal Spend Exception)',
    category: 'Drawings & Expense Vouching',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Vouching Team — Expenses & Drawings Testing',
    referenceNo: 'SPC-VCH-DRW-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Uncovers Hidden Issue 2: while Draft Drawings list ₹5.50 L (Raghav ₹3.00 L + Meera ₹2.50 L), two vouchers buried inside Operating Expenses (₹220.00 L) totalling ₹4.80 Lakhs represent Raghav Deshpande’s personal Europe family holiday (₹3.20 L) and private residence interior carpentry (₹1.60 L)—requiring reclassification out of P&L OpEx into Raghav’s Drawings (true total Drawings = ₹10.30 L; Adjusted OpEx = ₹215.20 L).',
    summary:
      'Substantive vouching log reconciling recorded partner drawings against personal expenditure hidden in Operating Expenses.',
    sections: [
      {
        heading: '1. Recorded Partners’ Drawings Accounts (₹5.50 Lakhs)',
        paragraphs: [
          'Raghav Deshpande Cash/Bank Drawings (VCH-D-11/12): ₹3.00 Lakhs (verified to bank payouts).',
          'Meera Kulkarni Cash/Bank Drawings (VCH-D-13/14): ₹2.50 Lakhs (verified to bank payouts).',
        ],
      },
      {
        heading: '2. Personal Expenses Concealed Inside Admin & Travel Expenses (₹4.80 Lakhs)',
        paragraphs: [
          'Voucher ADM-209 (14 Nov 2025 — ₹3.20 Lakhs, charged to Foreign Business Travel): Travel agency invoice covering four family return tickets, Swiss rail passes, and leisure resort stay for Raghav Deshpande, spouse, and children (zero export customer visits or business purpose).',
          'Voucher ADM-284 (22 Jan 2026 — ₹1.60 Lakhs, charged to Factory Shed Maintenance): Modular kitchen & living-room wardrobe carpentry invoice delivered to Raghav Deshpande’s private Nashik residence.',
          'Impact: ₹4.80 Lakhs is disallowed from Operating Expenses (reducing OpEx from ₹220.00 L to ₹215.20 L) and debited to Raghav Deshpande’s Drawings / Current Account (raising Raghav total drawings to ₹7.80 L and Firm total drawings to ₹10.30 L).',
        ],
      },
    ],
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Partner Remuneration Ledger, Sec. 40(b) Book Profit Computation & Finance Pushback Email',
    category: 'Remuneration & Sec. 40(b)',
    date: '2026-04-07',
    kind: 'email',
    subject: 'RE: 15% Interest, Remuneration ₹24 L & Travel Vouchers ADM-209/284',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Book Remuneration (₹24.00 L = ₹12.00 L each to Raghav & Meera) exceeds the 2021 Deed Clause 9 cap (₹20.00 L = ₹10.00 L each) by ₹4.00 Lakhs, even though Income-tax Sec. 40(b) Book Profit (₹88.00 L) yields a statutory slab ceiling of ₹54.60 L—because Sec. 40(b) limits deduction to the LOWER of Deed Limit or Statutory Limit! Also records Meera & Raghav’s pushback.',
    summary:
      'Partner remuneration schedule, Sec. 40(b) book profit working, and partner email defending 15% interest, ₹24 L salary, and personal travel bills.',
    thread: [
      {
        id: 'em-01',
        from: 'Meera Kulkarni, Finance Partner <meera@sahyadriprecision.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        cc: 'Raghav Deshpande <raghav@sahyadriprecision.example>',
        timestamp: '07 Apr 2026 · 11:00 AM',
        body: [
          'Hi Arvind, our Remuneration Ledger paid ₹12.00 L each to Raghav and me (₹24.00 L total). Check our Book Profit before remuneration: Sales ₹320.00 L minus adjusted OpEx ₹215.20 L minus permissible Interest ₹16.80 L = ₹88.00 Lakhs Book Profit! Even under Sec. 40(b) slabs, 90% of first ₹6 L (₹5.40 L) + 60% of balance ₹82 L (₹49.20 L) = ₹54.60 Lakhs—well above ₹24.00 L!',
          'Therefore, let us charge the full ₹24.00 L remuneration and keep our 15% Interest on Capital (₹28.50 L) since all partners verbally approved raising rates above the 2021 Deed. Also, leave Raghav’s ₹4.80 L Europe trip/home bills inside Firm OpEx so he pays zero extra personal tax.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'Partnership Act Sec. 13 & Income-Tax Sec. 40(b) Remuneration Reference',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'Tax & Partnership Audit Desk',
    referenceNo: 'SPC-TAX-S2-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Clarifies the decisive two-prong Sec. 40(b) test: maximum allowable remuneration is the LOWER of (1) Amount expressly authorised by the Partnership Deed (here ₹20.00 L) OR (2) Statutory Sec. 40(b) slab ceiling (₹54.60 L / ₹53.70 L prior law); plus the absolute ban on debiting partners’ personal household/holiday expenses to P&L u/s 37(1).',
    summary:
      'Authoritative checklist on Deed vs Statutory Sec. 40(b) caps, 12% Sec. 40(b) interest cap, and personal expense disallowances.',
    sections: [
      {
        heading: '1. Sec. 40(b) Two-Limit Rule (Deed Limit vs Statutory Slab Limit)',
        paragraphs: [
          'Under Section 40(b) of the Income-tax Act, 1961: (a) Interest on Partner Capital cannot exceed 12.00% p.a. AND must be authorised by the Deed; (b) Working Partner Remuneration cannot exceed EITHER the amount authorised by the Partnership Deed OR the statutory Book-Profit slab ceiling (90% of first ₹6 L / ₹3 L + 60% of balance). Verbal partner agreement NEVER overrides a written Partnership Deed ceiling.',
        ],
      },
      {
        heading: '2. Personal Drawings Disguised in Operating Expenses',
        paragraphs: [
          'Under GAAP and Income-tax Sec. 37(1), expenditure of a personal nature (partner family holidays or residential carpentry) is NOT business expenditure and must be added back to Firm profit and debited to Drawings / Partner Current Account.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Nashik Plant Monthly MSEDCL Electricity & Water Bills (₹6.20 Lakhs)',
    category: 'Routine Factory Utility File',
    date: '2026-03-31',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹6.20 L factory power & municipal water charges (part of ₹215.20 L genuine OpEx) were incurred wholly for manufacturing operations with zero personal elements.',
    summary:
      'Twelve-month electricity and industrial water utility log for Sahyadri Precision Components.',
    unitNote: 'Amounts in ₹ Lakhs. Verified to MSEDCL online receipts.',
    columns: [
      { key: 'utility', label: 'Utility Head', type: 'text', align: 'left' },
      { key: 'months', label: 'Billing Cycle', type: 'number', align: 'right' },
      { key: 'amountLakhs', label: 'Total (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { utility: 'MSEDCL Industrial 3-Phase Factory Power', months: 12, amountLakhs: 5.4 },
      { utility: 'MIDC Industrial Water Supply Charges', months: 12, amountLakhs: 0.8 },
    ],
    footnote: 'Vouched 100% cleanly; zero personal expense or partner drawing items.',
  },
];
