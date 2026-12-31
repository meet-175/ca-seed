import type { CaseExhibit } from '../types';

export const ENT_CLUB_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Stages 1 & 2 Carried-Over Balances & Bar Count Mandate',
    category: 'Carried-Over Evidence',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Senior — Carry-Forward Workpaper (Stages 1–2 → Stage 3)',
    referenceNo: 'MGC-CF-S12-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Brings Stage 1–2 verified findings directly into Stage 3: Arrears restored to ₹14.00 L (₹6.00 L unauthorised write-off reversed), OpEx cut to ₹29.00 L, Post-Stage-2 Surplus = ₹43.00 L, FL-III expiry flagged, ₹18.00 L non-mutuality income isolated, and single-person bar-custody risk mandating a 100% physical liquor count!',
    summary:
      'Carry-over schedule launching Stage 3 physical bar stock count, Entrance Fee capitalisation check, and Gym PPE inspection.',
    sections: [
      {
        heading: 'Verified Figures Entering Stage 3',
        paragraphs: [
          '1. Stage 2 Carry-Overs: Subscription Arrears = ₹14.00 L (₹6.00 L reversed) | OpEx = ₹29.00 L | Post-S2 Surplus = ₹43.00 L | Taxable Non-Mutuality = ₹18.00 L | FL-III Expired 31 Jan 2026.',
          '2. Stage 3 Targets: Canteen & Bar Book Stock (₹16.50 L — surprise count mandated by EX-03 cash/key custody failure!) · Entrance Fees in Income (₹12.00 L — test Bye-Law Clause 19!) · Net PPE (₹98.00 L).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Surprise Physical Bar & Canteen Stock Count Sheet (31 March 2026)',
    category: 'Inventory Count (SA 501)',
    date: '2026-04-01',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3 (Part A — ₹3.50 L Bar Liquor Shortage!): Confirming Stage 2’s warning over single-person custody of cash and liquor-room keys, the surprise physical count reveals book stock of ₹16.50 L vs physical sound stock of ONLY ₹13.00 L — an unexplained shortage/pilferage of ₹3.50 Lakhs in imported Scotch, wine & spirits! Entry: Dr Bar Shortage / COGS ₹3.50 L / Cr Stock ₹3.50 L → Adjusted Stock = ₹13.00 L; Adjusted COGS = ₹61.50 L!',
    summary:
      'Independent physical bottle-by-bottle count of bar liquor and canteen pantry stock revealing ₹3.50 L unexplained shortage.',
    unitNote: 'Amounts in ₹ Lakhs at cost as at 31 March 2026.',
    columns: [
      { key: 'category', label: 'Stock Category', type: 'text', align: 'left' },
      { key: 'bookVal', label: 'Book Value (₹ L)', type: 'currency', align: 'right' },
      { key: 'physVal', label: 'Physical Count (₹ L)', type: 'currency', align: 'right' },
      { key: 'variance', label: 'Shortage (₹ L) / Finding', type: 'text', align: 'left' },
    ],
    rows: [
      { category: 'Canteen Groceries & Cold Drinks', bookVal: 3.5, physVal: 3.5, variance: '₹0.00 L — Count matched exactly' },
      { category: 'Domestic Beer & Mixers', bookVal: 3.0, physVal: 2.5, variance: '−₹0.50 L — Unexplained bottles missing' },
      { category: 'Premium Spirits, Scotch & Wine', bookVal: 10.0, physVal: 7.0, variance: '−₹3.00 L — Major pilferage / unrecorded pour!' },
    ],
    footnote:
      'Book Stock = ₹16.50 L | Verified Physical Stock = ₹13.00 L | Unexplained Bar Shortage = ₹3.50 Lakhs (Dr COGS/Shortage ₹3.50 L / Cr Stock ₹3.50 L → COGS ₹61.50 L).',
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'New-Member Entrance Fees Register (₹12.00 L) vs Bye-Law Clause 19',
    category: 'Capital vs Revenue Treatment',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Membership Admission Desk — Malabar Gymkhana',
    referenceNo: 'MGC-ENT-S3-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3 (Part B — Entrance Fees Misclassified in Income!): During FY 2025–26, 24 new permanent members paid one-time Entrance Fees of ₹0.50 L each = ₹12.00 Lakhs (non-recurring admission fee). Bye-Law Clause 19 explicitly mandates 100% capitalisation to Capital / General Fund — yet Draft books credited ₹12.00 L to Revenue Income! Entry: Dr Revenue Income ₹12.00 L / Cr Capital Fund ₹12.00 L → Adjusted Total Income = ₹156.00 L; Capital Fund = ₹130.00 L!',
    summary:
      'Register of 24 newly admitted permanent members and one-time Entrance Fees wrongfully recorded in Revenue Income.',
    sections: [
      {
        heading: 'Entrance Fees Verification (FY 2025–26 — ₹12.00 Lakhs)',
        paragraphs: [
          '24 New Permanent Members × ₹50,000 (₹0.50 L) one-time non-recurring Entrance Fee = ₹12.00 Lakhs (received via bank transfer).',
          'Bye-Law Clause 19 Breach: Credited to Revenue Income (inflating Draft Surplus by ₹12.00 L!). Mandatory Entry: Dr Entrance Fees (Income) ₹12.00 L / Cr Capital Fund ₹12.00 L → Capital Fund increases from ₹118.00 L to ₹130.00 L; Adjusted Total Income falls from ₹168.00 L to ₹156.00 L.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Fixed Assets Physical Inspection — Scrapped Gym Equipment Memo (₹4.00 L)',
    category: 'Fixed Assets Verification',
    date: '2026-04-07',
    kind: 'document',
    issuer: 'Audit Team Physical Inspection — Clubhouse Gymnasium',
    referenceNo: 'MGC-PPE-S3-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3 (Part C — Ghost / Scrapped PPE!): Out of ₹98.00 L Net PPE, physical verification reveals 6 commercial treadmills & weight stacks (WDV ₹4.00 L) were scrapped and hauled off in December 2025 due to water damage — ZERO insurance claim and ZERO disposal entry recorded! Entry: Dr Loss on Asset Disposal ₹4.00 L / Cr Net PPE ₹4.00 L → Verified Net PPE = ₹94.00 L; Adjusted FY 2025–26 Surplus = ₹43.00 − ₹3.50 − ₹12.00 − ₹4.00 = ₹23.50 Lakhs!',
    summary:
      'Physical fixed-asset inspection revealing ₹4.00 L of scrapped gym equipment still carried inside Clubhouse PPE.',
    sections: [
      {
        heading: 'Gym Equipment Inspection (PPE WDV ₹98.00 L → ₹94.00 L)',
        paragraphs: [
          'Sound Clubhouse, Tennis Courts, Furniture & Active Gym Assets verified physically: ₹94.00 Lakhs.',
          'Missing / Scrapped Items (Asset IDs GYM-011 to GYM-016): 6 water-damaged treadmills & cable stations (WDV ₹4.00 Lakhs) discarded in December 2025 with nil salvage & zero Committee disposal memo!',
          'Entry: Dr Loss on Asset Disposal ₹4.00 L / Cr PPE ₹4.00 L → Verified Net PPE = ₹94.00 L; Adjusted Net Surplus = ₹156.00 − ₹132.50 = ₹23.50 Lakhs!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'Club Inventory (SA 501), Bye-Law Clause 19 & Fixed Assets Guide',
    category: 'Legal & Auditing Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Assurance Standards Technical Desk',
    referenceNo: 'CLB-LAW-S3-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms Stage 3 standards: unexplained bar liquor shortages (₹3.50 L) MUST be written off immediately to COGS/Bar Shortage & investigated for theft/excise reporting; one-time Entrance Fees MUST follow Bye-Law Clause 19 (100% Capital Fund); scrapped assets with nil realisable value MUST be derecognised from PPE (SA 500 / AS 10).',
    summary:
      'Technical reference on physical stock shortages, entrance-fee capitalisation, and derecognition of scrapped club equipment.',
    sections: [
      {
        heading: 'Stage 3 Accounting & Governance Rules',
        paragraphs: [
          '• Bar Shortage (SA 501 / Excise): Write down ₹3.50 L immediately to COGS/Bar Loss and investigate supervisor accountability & State Excise stock register mismatch.',
          '• Entrance Fees (Bye-Law Clause 19): Non-recurring club entrance fees are capital receipts by Bye-Law mandate — never inflate annual Surplus.',
          '• Scrapped PPE (AS 10): Assets discarded with zero salvage MUST be removed from Net PPE immediately (₹4.00 L loss).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'Swimming Pool Chlorine & Water-Testing Supply Invoice (₹0.45 Lakhs)',
    category: 'Routine Facility Supply',
    date: '2026-03-20',
    kind: 'document',
    issuer: 'AquaClean Chemicals — Mumbai',
    referenceNo: 'MGC-EXP-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹0.45 L routine pool-maintenance chemicals invoiced with GST and paid digitally (inside ₹29.00 L clean OpEx). Zero bar-stock, entrance-fee, or PPE issue.',
    summary: 'Clean invoice for quarterly swimming-pool water treatment supplies.',
    sections: [
      {
        heading: 'Clean Supply Check',
        paragraphs: [
          'Invoice of ₹0.45 Lakhs for pool chlorine and pH reagents paid via Club Current Account. Clean facility expense.',
        ],
      },
    ],
  },
];
