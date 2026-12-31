import type { CaseExhibit } from '../types';

export const ENT_CINEMA_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stages 1–2 Bridge — Missing Tickets Driving Stage 3 Tests',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — Progressive Working Paper (S1–S2 → S3)',
    referenceNo: 'RPM-WP-S1S2-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct progressive link from Stages 1–2: Stage 2’s 10,000 missing tickets (₹15.00 L net / ₹255.00 L Revised NBOC) directly alter Distributor Share Payable (+₹6.00 L) and expose weak counter-cash custody warranting a physical Canteen/F&B count.',
    summary:
      'Summary of Stages 1–2 findings reshaping Stage 3 distributor, canteen, and equipment testing.',
    sections: [
      {
        heading: 'Progressive Evidence Impact',
        paragraphs: [
          'From Stage 2: 10,000 unreconciled serial tickets → Omitted Net NBOC = ₹15.00 L (Revised NBOC = ₹255.00 L; +₹2.70 L GST @ 18%; Counter Cash gap −₹17.70 L gross).',
          'Stage 3 triggers: (1) Recompute CineMax 40% Film Hire on ₹255.00 L; (2) Conduct surprise physical Canteen/F&B stock count & verify 5% GST w/o ITC; (3) Inspect Screen 2 replaced projector equipment; (4) Check utility meter bills.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Revised Distributor Film Hire Payable Schedule — CineMax Studios (40% NBOC)',
    category: 'Distributor Share',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Directly proves Stage 3’s first hidden issue (caused by Stage 2’s missing tickets!): Draft Film Hire = ₹96.00 L (40% × ₹240.00 L). Applying CineMax Clause 8 (40% blended rate) to Revised NBOC of ₹255.00 L yields ₹102.00 L — exposing ₹6.00 Lakhs of UNRECORDED Distributor Share Payable (Trade Creditors & Distributor Payable rises ₹30.00 L → ₹36.00 L)!',
    summary:
      'Contractual reconciliation of Distributor Film Hire Payable comparing Draft NBOC (₹240 L) against Revised NBOC (₹255 L).',
    unitNote: 'Amounts in ₹ Lakhs (Ex-GST). Blended FY 2025–26 Film Hire rate = 40.0% per EX-04 (Stage 1).',
    columns: [
      { key: 'item', label: 'Distributor Share Component', type: 'text', align: 'left' },
      { key: 'nboc', label: 'NBOC Base (₹ L)', type: 'currency', align: 'right' },
      { key: 'share', label: '40% Film Hire (₹ L)', type: 'currency', align: 'right' },
      { key: 'status', label: 'Accounting Status', type: 'text', align: 'left' },
    ],
    rows: [
      { item: 'Booked Box Office (Draft TB)', nboc: 240.0, share: 96.0, status: 'Accrued in Draft TB' },
      { item: 'Stage 2 Unreconciled Missing Tickets (10,000)', nboc: 15.0, share: 6.0, status: 'UNRECORDED LIABILITY (Clause 8!)' },
      { item: 'REVISED TOTAL FILM HIRE (FY 2025–26)', nboc: 255.0, share: 102.0, status: 'Creditors ₹30 L → ₹36 L (+₹6 L)' },
    ],
    footnote:
      'Under CineMax Clause 8, unexplained serial gaps are deemed sold at net face value — creating an immediate ₹6.00 L unrecorded liability & expense!',
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Canteen / F&B Physical Stock Count & GST ITC Check (31 March 2026)',
    category: 'Inventory & Indirect Tax',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3B: Physical count of popcorn kernels, syrup drums, beverages, and snacks equals ₹9.50 L vs ₹12.00 L Book Stock → ₹2.50 L unrecorded shrinkage/unbilled counter consumption (Canteen COGS rises ₹36.00 L → ₹38.50 L; GP margin falls 43.75% → 39.84%). Also flags ₹1.20 L Input Tax Credit (ITC) wrongly claimed on F&B supplies taxed at 5% without ITC!',
    summary:
      'Surprise physical inventory count of concession-stand stock plus review of F&B GST Input Tax Credit ledger.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'category', label: 'F&B Stock Category', type: 'text', align: 'left' },
      { key: 'bookVal', label: 'Book Value (₹ L)', type: 'currency', align: 'right' },
      { key: 'physVal', label: 'Physical Count (₹ L)', type: 'currency', align: 'right' },
      { key: 'shortage', label: 'Variance (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { category: 'Popcorn Kernels, Butter & Boxes', bookVal: 4.2, physVal: 3.3, shortage: -0.9 },
      { category: 'Cola Syrup Drums & Bottled Drinks', bookVal: 5.0, physVal: 3.9, shortage: -1.1 },
      { category: 'Packaged Snacks, Nachos & Cups', bookVal: 2.8, physVal: 2.3, shortage: -0.5 },
      { category: 'TOTAL CANTEEN / F&B INVENTORY', bookVal: 12.0, physVal: 9.5, shortage: -2.5 },
    ],
    footnote:
      'Shortage = ₹2.50 Lakhs (Dr Canteen COGS / Cr Stock). Separate GST note: standalone cinema F&B charged @ 5% GST WITHOUT ITC, yet books claimed ₹1.20 L ITC on syrup/cup invoices — flag for ITC reversal check!',
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Projection Room Asset Inspection — Scrapped 2K Xenon Projector Memo',
    category: 'Fixed Assets (PPE)',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Chief Projectionist & Audit Physical Verification Note',
    referenceNo: 'RPM-PPE-S3-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3C: One legacy 2K xenon projector + cooling tower replaced by a 4K laser unit in December 2025 sits dismantled in the storeroom with zero resale value — yet ₹4.00 L carrying WDV still remains inside PPE (₹160.00 L). Must be derecognised / written off (PPE → ₹156.00 L; OpEx/Loss +₹4.00 L)!',
    summary:
      'Physical inspection memo confirming a dismantled 2K projector (₹4.00 L WDV) remains un-derecognised in the asset register.',
    sections: [
      {
        heading: 'Physical Observation — Storeroom (Behind Screen 2)',
        paragraphs: [
          'Legacy 2K Xenon Projector Unit #PRJ-02 (replaced Dec 2025 by 4K laser projector) is dismantled with burnt lens assembly and declared zero salvage/resale value by the vendor.',
          'Net carrying WDV still sitting in Leasehold & Projectors PPE (₹160.00 L) = ₹4.00 Lakhs. No disposal/impairment entry was passed — requires full write-off of ₹4.00 L (PPE → ₹156.00 L; OpEx/Loss ₹48.00 L → ₹52.00 L).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'DISCOM Electricity, HVAC & Water Utility Reconciliation (12 Months)',
    category: 'Utilities Verification',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'MSEDCL / Municipal Utility Bill Summary',
    referenceNo: 'RPM-UTL-S3-05',
    isKeyEvidence: false,
    evidenceRationale:
      'Clean analytical comparator: confirms ₹42.00 L Utilities expense (avg ₹3.50 L/month × 12) ties exactly to monthly DISCOM meter invoices, HVAC maintenance & municipal water bills with zero variance — demonstrating selective evidence evaluation.',
    summary: 'Full 12-month utility bill summary reconciling ₹42.00 L expense to actual meter readings.',
    sections: [
      {
        heading: 'Clean Utility Expense Reconciliation',
        paragraphs: [
          '12 monthly DISCOM electricity & HVAC bills average ₹3.50 L/month = ₹42.00 Lakhs (matches Draft TB line exactly). All bills paid electronically with valid GST invoices.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'Usher Uniform Dry-Cleaning Contract Invoice (₹0.22 Lakhs)',
    category: 'Routine Housekeeping',
    date: '2026-03-20',
    kind: 'document',
    issuer: 'Sparkle Cleaners — Monthly Invoice',
    referenceNo: 'RPM-HK-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: routine ₹0.22 L staff uniform laundry bill properly vouched and paid by bank transfer (inside ₹48.00 L OpEx) with no stock, distributor, or PPE issue.',
    summary: 'Clean monthly laundry invoice for usher uniforms.',
    sections: [
      {
        heading: 'Clean Housekeeping Expense',
        paragraphs: [
          'Tax invoice for ₹0.22 Lakhs paid via NEFT for FY 2025–26 Q4 uniform dry-cleaning.',
        ],
      },
    ],
  },
];
