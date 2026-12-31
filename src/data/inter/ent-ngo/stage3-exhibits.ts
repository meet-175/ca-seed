import type { CaseExhibit } from '../types';

export const ENT_NGO_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1–2 Audit Bridge — Local Sweep & FC Asset Scope',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1–S2 → S3)',
    referenceNo: 'ARHF-WP-S2-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Links Stage 1 (informal FC→Local sweep rule + ₹8.00 L Deccan Commercial Bank Sec. 17 receipt) and Stage 2 (₹12.00 L Sec. 7 sub-grant + ₹36.00 L True FC Admin = 24.00%) directly into Stage 3’s forensic trace of Domestic Bank (₹28.00 L) and Net PPE (₹90.00 L).',
    summary:
      'Stage 1–2 summary establishing scope for FC→Local bank commingling and FC-funded fixed asset segregation.',
    sections: [
      {
        heading: 'Progressive Carry-Over Into Stage 3',
        paragraphs: [
          'Confirmed prior breaches: (a) ₹8.00 L EuroHealth grant deposited into legacy Regional Deccan Commercial Bank (Sec. 17); (b) ₹12.00 L sub-grant to Kiran Seva NGO (Sec. 7); (c) True FC Admin = ₹36.00 L (24.00%, ₹6.00 L over the 20% Sec. 8 cap).',
          'Stage 3 forensic scope: (1) Trace EVERY sweep from Bhopal FCRA Utilisation Bank into Domestic (Local) Bank (₹28.00 L closing); (2) Verify Net PPE (₹90.00 L) to separate FC-funded assets from Domestic assets and physically inspect all high-value rural health equipment.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'FCRA → Local (Domestic) Bank Sweep Trace — ₹14.00 L Commingled!',
    category: 'Sec. 17 Bank Commingling (Core Twist)',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the CORE CAMPAIGN TWIST (Hidden Issue 3A — Foreign Money Used From Local Account!): Three NEFT sweeps totaling ₹14.00 Lakhs moved foreign funds from the Bhopal FCRA Utilisation Account into the Local (Domestic) Bank Account. Of that ₹14.00 L, ₹9.00 L was spent directly from the local account on mixed bills (booked inside ₹48.00 L Domestic Expenses!) and ₹5.00 L STILL sits unspent inside Domestic Bank & Cash (₹28.00 L closing) — a severe FCRA Sec. 17 commingling breach!',
    summary:
      'Forensic NEFT trace exposing ₹14.00 L of foreign funds swept into and used from the Local (Domestic) Bank Account.',
    unitNote: 'Amounts in ₹ Lakhs. All three transfers originated from Bhopal FCRA Utilisation Bank.',
    columns: [
      { key: 'date', label: 'Sweep Date', type: 'date', align: 'left' },
      { key: 'ref', label: 'NEFT Ref & Narration', type: 'text', align: 'left' },
      { key: 'status', label: 'End-Use Status (31 Mar 2026)', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { date: '2025-08-18', ref: 'NEFT-8821 "Temp cash flow support"', status: 'Spent via Local Bank (Clinic diesel & power)', amount: 4.8 },
      { date: '2025-11-24', ref: 'NEFT-9104 "Urgent vendor batch"', status: 'Spent via Local Bank (Medicines ₹2.6 + Print ₹1.6)', amount: 4.2 },
      { date: '2026-02-27', ref: 'NEFT-9477 "March payroll buffer"', status: 'UNSPENT — still inside ₹28.00 L Local Bank!', amount: 5.0 },
      { date: '—', ref: 'TOTAL FC COMMINGLED IN LOCAL A/C', status: '₹9.00 L Spent + ₹5.00 L Trapped Unspent', amount: 14.0 },
    ],
    footnote:
      'Direct Sec. 17 breach! Combined Sec. 17 exposure = ₹8.00 L Deccan Commercial Bank receipt + ₹14.00 L Local Bank mixing = ₹22.00 L. Reclassification note: ₹9.00 L mixed spend must be segregated out of Domestic Exp (no change to consolidated surplus) and ₹5.00 L unspent FC must be immediately swept back from Local Bank → FCRA Utilisation Bank (₹38.00 → ₹43.00 L).',
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Fixed Asset (PPE) Register & Physical Verification — ₹90.00 L → ₹86.00 L',
    category: 'FCRA Asset Segregation & Impairment',
    date: '2026-04-07',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3B: Inside ₹90.00 L Net PPE, ₹20.00 L of FC-funded assets (2 mobile clinic ambulances ₹14.00 L + solar water pumps ₹6.00 L) were mislabelled "Domestic General Assets" — hiding them from the FCRA Asset Register and Form FC-4! Worse, physical verification confirms one ₹4.00 L FC-funded solar water pump (Khargone unit) is MISSING / transferred out without approval, register exit, or MHA disclosure → write-off ₹4.00 L (PPE ₹90.00 → ₹86.00 L; Surplus ₹40.00 → ₹36.00 L)!',
    summary:
      'Physical verification & funding-source audit revealing ₹20.00 L mislabelled FC assets and a ₹4.00 L missing FC solar pump.',
    unitNote: 'Amounts in ₹ Lakhs (WDV as on 31 March 2026).',
    columns: [
      { key: 'asset', label: 'Asset Class / Item', type: 'text', align: 'left' },
      { key: 'draftLabel', label: 'Draft Register Label', type: 'text', align: 'left' },
      { key: 'finding', label: 'Physical & Funding Verdict', type: 'text', align: 'left' },
      { key: 'wdv', label: 'WDV (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { asset: 'Clinic Building & Domestic Fixtures', draftLabel: 'Domestic General', finding: 'Verified — genuine Domestic funded', wdv: 70.0 },
      { asset: '2 Mobile Clinic Ambulances (FC Grant)', draftLabel: 'Domestic General (WRONG!)', finding: 'Verified — MUST tag FCRA Asset!', wdv: 14.0 },
      { asset: 'Solar Water Pumps — 1 Unit Verified', draftLabel: 'Domestic General (WRONG!)', finding: 'Verified — MUST tag FCRA Asset!', wdv: 2.0 },
      { asset: 'Solar Water Pump — Khargone Unit', draftLabel: 'Domestic General (WRONG!)', finding: 'MISSING! Unauthorized transfer — Write off', wdv: 4.0 },
      { asset: 'DRAFT NET PPE TOTAL', draftLabel: 'Adjusted Net PPE = ₹86.00 L', finding: '₹20.00 L Mislabelled FC | ₹4.00 L Write-Off', wdv: 90.0 },
    ],
    footnote:
      'Adjustment: Dr. Loss / Write-off of Missing FC Solar Pump ₹4.00 L; Cr. Net PPE ₹4.00 L (₹90.00 → ₹86.00 L). Total Expenses rise ₹180.00 → ₹184.00 L → Adjusted Total Surplus = ₹220.00 − ₹184.00 = ₹36.00 Lakhs! Remaining ₹16.00 L (₹14.00 L ambulances + ₹2.00 L verified pump) must be re-tagged in the FCRA Asset Register.',
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Year-End Bank Confirmations (SA 505) — National Industrial Bank FCRA, Util & Local Accounts',
    category: 'External Bank Confirmation',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Externally confirms total closing liquid balances of ₹66.00 L (₹38.00 L FCRA banks + ₹28.00 L Domestic/Local Bank & Cash), proving the exact ₹5.00 L trapped FC balance remains available for immediate restoration without insolvency.',
    summary:
      'Direct SA 505 bank balance confirmations reconciling all FCRA and Domestic bank accounts on 31 March 2026.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'account', label: 'Bank Account / Cash Book', type: 'text', align: 'left' },
      { key: 'purpose', label: 'Designated Category', type: 'text', align: 'left' },
      { key: 'note', label: 'Audit Observation', type: 'text', align: 'left' },
      { key: 'balance', label: 'Balance (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { account: 'National Industrial Bank New Delhi Main Branch (Designated)', purpose: 'FCRA Receiving A/c', note: 'Clean — holds unspent grant float', balance: 24.0 },
      { account: 'National Industrial Bank Bhopal (FCRA Utilisation)', purpose: 'FCRA Utilisation A/c', note: 'Source of ₹14 L sweeps + ₹12 L sub-grant', balance: 14.0 },
      { account: 'Local Bank & Clinic Imprest Cash', purpose: 'Domestic Account', note: 'Contains ₹5.00 L trapped FC cash!', balance: 28.0 },
      { account: 'TOTAL CASH & BANK (CONSOLIDATED)', purpose: 'FCRA ₹38 L + Domestic ₹28 L', note: 'True Liquid FC = ₹43 L after refund', balance: 66.0 },
    ],
    footnote:
      'Regional Deccan Commercial Bank legacy account balance stood at ₹0.00 L on 31 Mar 2026 (the ₹8.00 L July 2025 grant was routed out to Bhopal FCRA Utilisation Bank after discovery in August — Sec. 17 initial receipt breach remains reportable!).',
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'FCRA Sec. 17 Segregation, Asset Custody & AS 10 Reference',
    category: 'Legal & Accounting Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Technical Desk — NPO & FCRA Guidance',
    referenceNo: 'FCRA-S17-AS10-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes statutory authority requiring zero mixing of domestic and foreign funds (Sec. 17), separate asset registers for FC-funded assets, MHA disclosure of disposed/lost FC assets, and derecognition of missing PPE under AS 10.',
    summary:
      'Technical guidance on Sec. 17 fund segregation, FCRA asset registers, and AS 10 derecognition of missing PPE.',
    sections: [
      {
        heading: 'Sec. 17 Mixing Ban & Asset Custody',
        paragraphs: [
          '• Sec. 17 (No Commingling): Foreign contribution MUST stay strictly segregated from domestic funds in designated/utilisation FCRA bank accounts — using FC funds from a local account violates Sec. 17 even if the underlying expenses are charitable.',
          '• FCRA Asset Register & Form FC-4: Fixed assets purchased from foreign funds MUST be tagged as FCRA assets, remain in society custody, and cannot be transferred/disposed without proper disclosure & statutory compliance.',
          '• AS 10 (PPE Derecognition): A missing asset with zero probable future economic benefit must be derecognised and charged to Income & Expenditure immediately.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'Rural Clinic Cleaning Brooms & Disinfectant Bill (₹0.45 Lakhs — Domestic)',
    category: 'Routine Domestic Expense Sample',
    date: '2026-03-19',
    kind: 'document',
    issuer: 'Bhopal Hygiene Supplies — Cash Memo',
    referenceNo: 'ARHF-DOM-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ₹0.45 L routine cleaning supplies paid purely from Domestic Clinic Imprest with proper receipt and store entry — zero FCRA or PPE link.',
    summary: 'Routine domestic purchase of clinic brooms and floor disinfectant.',
    sections: [
      {
        heading: 'Clean Domestic Voucher',
        paragraphs: [
          'Paid ₹0.45 Lakhs in Domestic Cash Book (within petty cash limits); verified against signed store inward slip.',
        ],
      },
    ],
  },
];
