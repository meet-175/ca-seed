import type { CaseExhibit } from '../types';

export const ENT_HP_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1–2 Audit Bridge — Yard NRV & >90 DPD NPA Scope',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-08',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1–S2 → S3)',
    referenceNo: 'VWEF-WP-S2-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Chains Stage 1’s aged yard warning (₹48.00 L unvalued 8–18 months!) and Stage 2’s income deferrals (running profit ₹47.00 L) plus ₹120.00 L bounced >90 DPD fleet straight into Stage 3 NRV appraisal & IRAC NPA provisioning.',
    summary:
      'Stage 1–2 bridge setting exact scope for repossessed assets valuation and >90 DPD NPA provisioning.',
    sections: [
      {
        heading: 'Progressive Carry-Over Into Stage 3',
        paragraphs: [
          'Running profit before Stage 3 = ₹47.00 L (Draft ₹75.00 − ₹18.00 unearned HP − ₹10.00 Lease Eq.).',
          'Stage 3 resolves the two biggest threats: (1) Independent NRV valuation of ₹48.00 L repossessed trucks & loaders (Core Twist!); (2) IRAC reversal of unrealised interest & 10% Sub-Standard provision on the ₹120.00 L >90 DPD commercial fleet!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Independent Valuer Report — Repossessed Yard Overvalued by ₹19.00 L!',
    category: 'Repossessed Assets Valuation (Core Twist)',
    date: '2026-04-09',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3A (CORE TWIST — Repossessed Assets Overvalued!): Independent IBBI-registered valuer inspects all 9 trucks & 2 loaders parked 8–18 months outdoors. Gross Auction Estimate = ₹31.00 L less ₹2.00 L auction/towing costs = ₹29.00 L NRV vs ₹48.00 L Book Value = ₹19.00 L forced impairment write-down!',
    summary:
      'Independent appraisal showing ₹48.00 L repossessed yard stock has Net Realisable Value of only ₹29.00 L (₹19.00 L loss!).',
    unitNote: 'Amounts in ₹ Lakhs — Bhopal Recovery Yard (11 Repossessed Units).',
    columns: [
      { key: 'lot', label: 'Repossessed Asset Lot', type: 'text', align: 'left' },
      { key: 'age', label: 'Yard Age', type: 'text', align: 'left' },
      { key: 'book', label: 'Book (₹ L)', type: 'currency', align: 'right' },
      { key: 'nrv', label: 'Net NRV (₹ L)', type: 'currency', align: 'right' },
      { key: 'loss', label: 'Write-Down (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { lot: '9 Commercial Trucks (Rusted/No Tyres)', age: '10–18 mo', book: 36.0, nrv: 21.5, loss: 14.5 },
      { lot: '2 Hydraulic Loaders (Hydraulic Leak)', age: '8–14 mo', book: 12.0, nrv: 7.5, loss: 4.5 },
      { lot: 'TOTAL REPOSSESSED ASSETS (NET NRV*)', age: 'Unvalued!', book: 48.0, nrv: 29.0, loss: 19.0 },
    ],
    footnote:
      '*Gross Auction Estimate = ₹31.00 L less Auction/Towing Costs to Sell ₹2.00 L = ₹29.00 L Net Realisable Value (NRV)! Entry: Dr. Repossessed Asset Impairment Loss ₹19.00 L / Cr. Repossessed Assets Stock ₹19.00 L.',
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Overdue >90 DPD NPA Schedule — ₹9.00 L Interest Reversal & ₹12.00 L Provision',
    category: 'IRAC / NPA Provisioning',
    date: '2026-04-09',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3B: Four bounced fleet accounts totalling ₹120.00 L (4–9 months overdue, crossing 90+ DPD) are Sub-Standard NPAs! Mandatory entries: (1) Reverse ₹9.00 L unrealised interest accrued (HP Stock ₹780 → ₹771 L; True HP Income ₹160 − ₹18 − ₹9 = ₹133 L); (2) Create 10% Sub-Standard NPA Provision = ₹12.00 L!',
    summary:
      'RBI IRAC schedule classifying ₹120.00 L bounced fleet as Sub-Standard NPA, reversing ₹9 L interest & providing ₹12 L.',
    unitNote: 'Amounts in ₹ Lakhs (FY 2025–26).',
    columns: [
      { key: 'acct', label: 'Borrower Fleet Account', type: 'text', align: 'left' },
      { key: 'dpd', label: 'Overdue', type: 'text', align: 'left' },
      { key: 'principal', label: 'NPA Balance (₹ L)', type: 'currency', align: 'right' },
      { key: 'intRev', label: 'Int. Reversal (₹ L)', type: 'currency', align: 'right' },
      { key: 'prov', label: '10% Prov. (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { acct: 'HP-301: Malwa Cargo Movers (3 Trucks)', dpd: '245 days', principal: 45.0, intRev: 3.5, prov: 4.5 },
      { acct: 'HP-318: Narmada Bulk Carriers', dpd: '188 days', principal: 35.0, intRev: 2.6, prov: 3.5 },
      { acct: 'HP-342: Satpura Tippers LLP', dpd: '152 days', principal: 24.0, intRev: 1.8, prov: 2.4 },
      { acct: 'HP-359: Chambal Freight Co.', dpd: '124 days', principal: 16.0, intRev: 1.1, prov: 1.6 },
      { acct: 'TOTAL SUB-STANDARD NPAs (>90 DPD)', dpd: '4–9 mo', principal: 120.0, intRev: 9.0, prov: 12.0 },
    ],
    footnote:
      'Entries: (1) Dr. HP Income ₹9.00 L / Cr. HP Stock ₹9.00 L (HP Stock → ₹771.00 L); (2) Dr. Provision for NPA (P&L) ₹12.00 L / Cr. Provision for NPA ₹12.00 L! Total Stage 3 P&L hit = ₹19 + ₹9 + ₹12 = ₹40.00 L!',
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Adjusted Profit Reconciliation Bridge — ₹75.00 L Collapses to ₹7.00 L!',
    category: 'Consolidated P&L Bridge',
    date: '2026-04-10',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Synthesizes EVERY Stage 2 and Stage 3 adjustment with zero double-counting: Draft Profit ₹75.00 L minus ₹68.00 L total adjustments (₹18 L HP SoD + ₹10 L Lease Eq. + ₹19 L Repo NRV + ₹9 L NPA Int. + ₹12 L NPA Prov.) = Final Adjusted Profit (PBT) of ₹7.00 Lakhs!',
    summary:
      'Complete P&L waterfall reconciling Draft Profit (₹75.00 L) to Final Adjusted Profit Before Tax (₹7.00 L).',
    unitNote: 'Amounts in ₹ Lakhs (FY 2025–26).',
    columns: [
      { key: 'line', label: 'Profit Reconciliation Line', type: 'text', align: 'left' },
      { key: 'stage', label: 'Audit Stage', type: 'text', align: 'left' },
      { key: 'amt', label: 'Impact (₹ L)', type: 'currency', align: 'right' },
      { key: 'running', label: 'Running PBT (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { line: 'Draft Profit Before Adjustments', stage: 'Stage 1 TB', amt: 75.0, running: 75.0 },
      { line: 'Less: Unearned HP Charges (SoD)', stage: 'Stage 2', amt: -18.0, running: 57.0 },
      { line: 'Less: AS 19 Lease Equalisation Credit', stage: 'Stage 2', amt: -10.0, running: 47.0 },
      { line: 'Less: Repossessed Assets NRV Write-Down', stage: 'Stage 3 (Twist)', amt: -19.0, running: 28.0 },
      { line: 'Less: Unrealised NPA Interest Reversal', stage: 'Stage 3 (IRAC)', amt: -9.0, running: 19.0 },
      { line: 'Less: 10% Sub-Standard NPA Provision', stage: 'Stage 3 (IRAC)', amt: -12.0, running: 7.0 },
      { line: 'FINAL ADJUSTED PROFIT (PBT)', stage: 'Exact Reconciled', amt: 7.0, running: 7.0 },
    ],
    footnote:
      'Cross-Check: Adjusted Income (₹133 HP + ₹75 Lease = ₹208.00 L) − Adjusted Expenses/Provisions (₹125 OpEx + ₹45 Int. + ₹19 Repo + ₹12 NPA Prov. = ₹201.00 L) = ₹7.00 L exact!',
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'RBI IRAC Norms & Lower-of-Cost-or-NRV Valuation Rules',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Audit Firm — NBFC Valuation & IRAC Desk',
    referenceNo: 'RBI-IRAC-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes statutory authority for: (1) carrying repossessed assets held for resale at lower of carrying cost or Net Realisable Value (gross sale minus selling/towing costs); (2) reversing accrued interest on NPAs (>90 DPD); and (3) minimum 10% Sub-Standard provision.',
    summary:
      'Reference summary of NRV valuation for repossessed assets and RBI IRAC NPA/provisioning norms.',
    sections: [
      {
        heading: 'Core Valuation & IRAC Rules',
        paragraphs: [
          '• Repossessed Assets: Must be carried at LOWER of net book balance or Net Realisable Value (estimated auction price LESS direct towing, repair & auction costs).',
          '• Income Recognition on NPAs: Stop accruing interest/finance charges on NPAs (>90 DPD under applicable SBR phase-in) and reverse previously accrued unrealised income.',
          '• Sub-Standard Provisioning: 10% flat provision on total Sub-Standard outstanding (verify Base vs Middle Layer specifics).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'Prime Performing HP Fleet — March 2026 NACH Receipt Batch (₹18.40 L)',
    category: 'Valid Performing Portfolio',
    date: '2026-03-10',
    kind: 'document',
    issuer: 'Deccan Commercial Bank NACH Settlement File',
    referenceNo: 'VWEF-NACH-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ₹18.40 L NACH EMI receipts from Standard (0 DPD) commercial-vehicle borrowers cleared cleanly on time with zero bounces.',
    summary: 'Clean NACH clearing batch for performing Standard (0 DPD) HP accounts.',
    sections: [
      {
        heading: 'Standard Portfolio Verification',
        paragraphs: ['All 28 EMIs totalling ₹18.40 L cleared automatically via NACH on 10 March 2026 — 0 DPD, clean standard assets.'],
      },
    ],
  },
];
