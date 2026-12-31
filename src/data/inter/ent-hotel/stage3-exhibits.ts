import type { CaseExhibit } from '../types';

export const ENT_HOTEL_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1–2 Audit Bridge — Cellar, Linen & Wedding Advances',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-08',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1–S2 → S3)',
    referenceNo: 'MHP-WP-S2-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Chains Stage 2’s ₹5.50 L voided bar KOTs and Stage 1’s walk-through risks directly into Stage 3’s physical cellar liquor count, basement linen inspection, and April–May 2026 wedding-advance cut-off testing.',
    summary:
      'Stage 1–2 bridge setting exact scope for F&B/liquor stock, linen write-off, and wedding-advance cut-off.',
    sections: [
      {
        heading: 'Progressive Carry-Over Into Stage 3',
        paragraphs: [
          'Confirmed Stage 2 off-book fraud = ₹30.00 L (420 room nights ₹21 L + Bar/F&B voids ₹9 L, incl. ₹5.50 L imported liquor).',
          'Stage 3 quantifies ON-BOOK statement adjustments: (1) Cellar/F&B physical count (book ₹70 L); (2) Basement linen & glassware (book ₹60 L); (3) Banquet wedding-advance cut-off (liability ₹75 L vs F&B revenue ₹160 L)!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Physical Liquor Cellar & Kitchen Count — ₹8.00 L Loss (Matches Bar Voids!)',
    category: 'F&B & Liquor Inventory (AS 2)',
    date: '2026-04-09',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3A AND corroborates Stage 2! Physical cellar count catches ₹5.50 L MISSING imported whisky/wine bottles — matching Stage 2’s ₹5.50 L `BAR_POS_VOID` liquor bills to the exact lakh! — plus ₹2.50 L spoiled dry stock = ₹8.00 L loss! Adjusted F&B/Liquor Stock drops ₹70.00 → ₹62.00 L!',
    summary:
      'Cellar and dry-store count proving ₹8.00 L inventory loss (₹5.5 L missing liquor + ₹2.5 L spoiled dry stock).',
    unitNote: 'Amounts in ₹ Lakhs (31 March 2026 physical count).',
    columns: [
      { key: 'cat', label: 'Inventory Category', type: 'text', align: 'left' },
      { key: 'finding', label: 'Physical Status', type: 'text', align: 'left' },
      { key: 'book', label: 'Book (₹ L)', type: 'currency', align: 'right' },
      { key: 'loss', label: 'Loss (₹ L)', type: 'currency', align: 'right' },
      { key: 'adj', label: 'Actual (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { cat: 'Imported Spirits & Wine Cellar', finding: 'Shortage! Matches S2 bar voids!', book: 32.0, loss: 5.5, adj: 26.5 },
      { cat: 'Dry Kitchen Provisions & Spices', finding: 'Spoiled / expired stock', book: 38.0, loss: 2.5, adj: 35.5 },
      { cat: 'TOTAL F&B & LIQUOR STOCK', finding: 'Write-down ₹8.00 L!', book: 70.0, loss: 8.0, adj: 62.0 },
    ],
    footnote:
      'Journal Entry: Dr. F&B & Liquor Loss ₹8.00 L / Cr. F&B & Liquor Inventory ₹8.00 L → Adjusted Stock = ₹62.00 L! Excises note: ₹5.50 L unaccounted liquor also requires State Excise peg-register reconciliation.',
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Housekeeping Linen & Crockery Count — ₹12.00 L Torn / Broken Write-Off',
    category: 'Linen & Cutlery (AS 10)',
    date: '2026-04-09',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3B: Physical inspection of the basement store uncovers ₹8.00 L torn/condemned bed sheets & towels plus ₹4.00 L broken banquet glassware/crockery still carried on books inside ₹60.00 L! Adjusted Linen & Cutlery = ₹48.00 L!',
    summary:
      'Physical count writing off ₹12.00 L condemned linen and broken banquet glassware from ₹60.00 L book balance.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'item', label: 'Housekeeping / Banquet Asset', type: 'text', align: 'left' },
      { key: 'book', label: 'Book (₹ L)', type: 'currency', align: 'right' },
      { key: 'condemned', label: 'Torn / Broken (₹ L)', type: 'currency', align: 'right' },
      { key: 'usable', label: 'Usable (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { item: 'Guest-Room Bed Linen & Bath Towels', book: 38.0, condemned: 8.0, usable: 30.0 },
      { item: 'Banquet Cutlery, China & Glassware', book: 22.0, condemned: 4.0, usable: 18.0 },
      { item: 'TOTAL LINEN, CUTLERY & GLASSWARE', book: 60.0, condemned: 12.0, usable: 48.0 },
    ],
    footnote:
      'Journal Entry: Dr. Linen & Breakage Write-Off ₹12.00 L / Cr. Linen, Cutlery & Glassware ₹12.00 L → Adjusted Asset = ₹48.00 Lakhs!',
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Banquet Wedding Advances Cut-Off — ₹15.00 L Booked Prematurely as Revenue!',
    category: 'Advance Bookings Cut-Off (AS 9)',
    date: '2026-04-10',
    kind: 'document',
    issuer: 'Banquet Event Register — April–May 2026 Bookings',
    referenceNo: 'MHP-BNQ-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3C: ₹15.00 L of wedding booking advances collected in March 2026 for events scheduled in April–May 2026 were prematurely credited into FY 2025–26 F&B Revenue (₹160 L → ₹145 L)! Deferring lifts Banquet & Guest Advances Liability from ₹75.00 L to ₹90.00 L — and brings Final Adjusted PBT to ₹25.00 L!',
    summary:
      'Banquet register proving ₹15.00 L of April–May 2026 wedding advances wrongly credited to FY 2025–26 revenue.',
    sections: [
      {
        heading: 'Premature Wedding Advances & On-Book Profit Bridge',
        paragraphs: [
          'Five confirmed wedding packages booked in March 2026 for 14 April – 22 May 2026 deposited ₹15.00 L advance — wrongly booked in F&B Revenue (₹160 L)! Entry: Dr. F&B Revenue ₹15.00 L / Cr. Banquet & Guest Advances Liability ₹15.00 L → Advances = ₹75 + ₹15 = ₹90.00 L; Adj. F&B Revenue = ₹145.00 L!',
          'Final On-Book Adjusted PBT = Draft ₹60.00 − ₹8.00 (Cellar/F&B) − ₹12.00 (Linen) − ₹15.00 (Wedding Advances) = ₹25.00 L exact! (Check: Income ₹435 L − Expenses ₹410 L = ₹25.00 L!)',
        ],
      },
    ],
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'AS 2 (Inventory), AS 9 (Event Advances) & AS 10 (Linen)',
    category: 'Accounting Standard Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Audit Firm — Technical Desk',
    referenceNo: 'HTL-S3-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms AS 2 writes down missing/spoiled F&B stock, AS 10/replacement rule writes off condemned linen & broken glassware, and AS 9 prohibits recognising future-year wedding advances as current-year revenue.',
    summary:
      'Technical summary of inventory write-downs, linen/crockery accounting, and banquet advance cut-off.',
    sections: [
      {
        heading: 'Key Hospitality Accounting Standards',
        paragraphs: [
          '• AS 9 (Advances): Deposits for April–May 2026 weddings are Contract Liabilities until the event occurs — zero premature revenue!',
          '• AS 2 & AS 10: Missing liquor, spoiled dry stock, torn linen, and shattered glassware have zero recoverable value and must be charged off immediately.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'External Commercial Laundry Bill — March 2026 (₹2.45 L — Verified)',
    category: 'Valid Operating Expense',
    date: '2026-03-28',
    kind: 'document',
    issuer: 'Sparkle Linen Wash — Tax Invoice #SL-890',
    referenceNo: 'MHP-LND-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ₹2.45 L routine March guest-sheet wash invoice tied to housekeeping weight slips (which also corroborated Stage 2’s 19,000 occupied room nights!) inside ₹240 L OpEx.',
    summary: 'Clean March external laundry invoice matching housekeeping wash-weight logs.',
    sections: [
      {
        heading: 'Verified Housekeeping Invoice',
        paragraphs: ['March guest linen washing = ₹2.45 L; wash-cycle slips, TDS (194C) & NEFT UTR verified.'],
      },
    ],
  },
];
