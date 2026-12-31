import type { CaseExhibit } from '../types';

export const ENT_HOSPITAL_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1–2 Audit Bridge — TPA, MRI PPE & Doctor Accruals',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-08',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1–S2 → S3)',
    referenceNo: 'NMH-WP-S2-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Chains Stage 2’s ₹18.00 L post-discharge TPA reversal (TPA pre-S3 = ₹192.00 L; running profit = ₹91.00 L) directly into Stage 3’s separate >180-day TPA confirmation, MRI repair-in-PPE vouching, and March doctor fee accrual + Sec. 194J TDS test.',
    summary:
      'Stage 1–2 bridge setting exact scope for TPA receivables, equipment PPE, and visiting-doctor payments.',
    sections: [
      {
        heading: 'Progressive Carry-Over Into Stage 3',
        paragraphs: [
          'Running Profit pre-S3 = ₹91.00 L (₹120 − ₹18 post-discharge − ₹11 pharmacy). TPA pre-S3 = ₹192.00 L (₹210 − ₹18).',
          'Stage 3 verifies: (1) SEPARATE >180-day disallowed TPA claims via SA 505; (2) MRI coil repair & AMC capitalised inside Net PPE ₹920.00 L; (3) Unrecorded March visiting-doctor fee bills & Sec. 194J TDS compliance!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'TPA Portal & SA 505 Reconciliation — ₹24.00 L Disallowed Claims (>180 Days)',
    category: 'TPA Receivables & Allowance',
    date: '2026-04-09',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3A: SEPARATELY from Stage 2’s ₹18.00 L post-discharge reversal, SA 505 insurer confirmations prove ₹24.00 L of >180-day claims (pre-existing exclusion, missing pre-auth, tariff cap) are permanently disallowed! Net Recoverable TPA = ₹192.00 − ₹24.00 = ₹168.00 L!',
    summary:
      'SA 505 TPA reconciliation isolating ₹24.00 L permanently disallowed claims inside ₹192.00 L pre-S3 TPA balance.',
    unitNote: 'Amounts in ₹ Lakhs — excludes Stage 2 ₹18.00 L post-discharge reversal (zero double-counting!).',
    columns: [
      { key: 'tpa', label: 'TPA / Corporate Insurer', type: 'text', align: 'left' },
      { key: 'reason', label: 'Rejection Basis (>180d)', type: 'text', align: 'left' },
      { key: 'disallowed', label: 'Disallowed (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { tpa: 'MediShield TPA (19 claims)', reason: 'Pre-existing disease exclusion', disallowed: 10.5 },
      { tpa: 'Apex Health Insurer (14 claims)', reason: 'Missing cashless pre-auth', disallowed: 8.0 },
      { tpa: 'Corporate PSU Panel (9 claims)', reason: 'Package tariff deductions', disallowed: 5.5 },
      { tpa: 'TOTAL DISALLOWED CLAIMS (SEPARATE!)', reason: '100% Provision Required', disallowed: 24.0 },
    ],
    footnote:
      'Journal Entry: Dr. Provision for Doubtful TPA Claims ₹24.00 L / Cr. Provision for Disallowed TPA Claims ₹24.00 L! Net Recoverable TPA = ₹210.00 − ₹18.00 (S2) − ₹24.00 (S3) = ₹168.00 Lakhs!',
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Medical Equipment PPE Additions — ₹15.00 L Routine Repairs/AMC Capitalised!',
    category: 'Medical Equipment (AS 10)',
    date: '2026-04-09',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3B: Routine MRI coil repair (₹9.00 L) and annual maintenance AMC (₹6.00 L) were improperly capitalised inside Medical Equipment & Building PPE (₹920.00 L)! Expensing ₹15.00 L cuts Net PPE ₹920 → ₹905.00 L!',
    summary:
      'PPE voucher trace exposing ₹15.00 L of routine MRI repairs and AMC wrongly capitalised as fixed assets.',
    unitNote: 'Amounts in ₹ Lakhs (FY 2025–26).',
    columns: [
      { key: 'voucher', label: 'Equipment Vendor Invoice', type: 'text', align: 'left' },
      { key: 'nature', label: 'Actual Nature (AS 10)', type: 'text', align: 'left' },
      { key: 'amt', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { voucher: 'MedDiag Services #MD-902 (MRI Coil)', nature: 'Routine breakdown repair — NOT upgrade!', amt: 9.0 },
      { voucher: 'BioScan India #BS-114 (Annual AMC)', nature: '12-month preventive maintenance contract', amt: 6.0 },
      { voucher: 'TOTAL WRONGLY CAPITALISED IN PPE', nature: 'Expense to Repairs & AMC!', amt: 15.0 },
    ],
    footnote:
      'Journal Entry: Dr. Repairs & Maintenance (AMC) ₹15.00 L / Cr. Medical Equipment & Building PPE ₹15.00 L → Adjusted Net PPE = ₹905.00 Lakhs!',
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Unrecorded March Doctor Bills (₹14.00 L) & Sec. 194J TDS Lapse',
    category: 'Doctor Payments & TDS',
    date: '2026-04-10',
    kind: 'document',
    issuer: 'Visiting Consultants Fee-Sharing File — March 2026',
    referenceNo: 'NMH-DOC-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3C: March fee-sharing bills of visiting cardiologist (₹8.50 L) and radiologist (₹5.50 L) = ₹14.00 L were held unrecorded for April payment! Accruing lifts Doctor Fees ₹215 → ₹229.00 L & creates Accrued Doctor Fees Payable ₹14.00 L — AND flags zero Sec. 194J TDS deducted (risk of 30% disallowance under Sec. 40(a)(ia))!',
    summary:
      'Unrecorded March 2026 consultant doctor fee-sharing invoices (₹14.00 L) carrying zero Sec. 194J TDS deduction.',
    sections: [
      {
        heading: 'Omitted March Consultant Accruals & Profit Check',
        paragraphs: [
          'Unrecorded bills: Dr. Rajesh Kulkarni (Visiting Cardiologist) = ₹8.50 L + Dr. Meera Verma (Interventional Radiologist) = ₹5.50 L → Total = ₹14.00 L! Entry: Dr. Doctor Payments ₹14.00 L / Cr. Accrued Doctor Fees Payable ₹14.00 L.',
          'TDS Alert: ZERO TDS deducted under Sec. 194J — triggers 30% expense-disallowance warning under Sec. 40(a)(ia)! Final Adjusted PBT = ₹120 − ₹18 − ₹11 − ₹24 − ₹15 − ₹14 = ₹38.00 L exact!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'AS 10 (Repairs), AS 29 (Accruals), SA 505 & Sec. 194J TDS',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Audit Firm — Technical Desk',
    referenceNo: 'HLTH-S3-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms AS 10 bars capitalising routine repairs/AMC, SA 505 insurer confirmations support TPA allowances, accrual accounting requires booking earned March doctor fees, and Sec. 194J TDS applies to consultant fee-sharing.',
    summary:
      'Reference extract summarizing AS 10 capex tests, SA 505 confirmations, accruals, and Sec. 194J TDS.',
    sections: [
      {
        heading: 'Key Audit Standards',
        paragraphs: [
          '• AS 10: Day-to-day repairs, breakdown coils restoring prior capacity, and AMCs are revenue expenses — NEVER capitalised.',
          '• Sec. 194J TDS: Consultant doctors paid on fee-sharing basis attract professional-fee TDS; unpaid accruals require credit/payment-date TDS trigger check.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'Medical Oxygen Manifold Refill Invoice — March 2026 (₹4.20 L — Verified)',
    category: 'Valid Operating Expense',
    date: '2026-03-27',
    kind: 'document',
    issuer: 'AirCare Medical Gases — Invoice #AC-781',
    referenceNo: 'NMH-OXY-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ₹4.20 L medical oxygen cylinders delivered, logged cleanly in Manifold Register, and expensed inside ₹165.00 L OpEx.',
    summary: 'Clean oxygen refill invoice matched to hospital manifold delivery logs.',
    sections: [
      {
        heading: 'Clean Utility Invoice',
        paragraphs: ['March medical oxygen refills = ₹4.20 L; gate pass, batch purity certificate & NEFT UTR verified.'],
      },
    ],
  },
];
