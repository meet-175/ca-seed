import type { CaseExhibit } from '../types';

export const ENT_HP_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1 Audit Bridge — HP Income & Step-Down Lease Scope',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1 → S2)',
    referenceNo: 'VWEF-WP-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Chains Stage 1’s policy warning (straight-line HP income booking & cash-basis lease rentals) directly into Stage 2 vouching of instalments, Sum-of-Digits (SoD) allocation, and AS 19 Lease Equalisation.',
    summary:
      'Stage 1 bridge launching Stage 2 instalment vouching, finance-charge allocation, and lease equalisation checks.',
    sections: [
      {
        heading: 'Progressive Scope from Stage 1',
        paragraphs: [
          'Draft Income = ₹245.00 L (HP ₹160.00 L + Lease ₹85.00 L); Draft Profit = ₹75.00 L; PBC confirmed (58.65% assets, 65.31% income).',
          'Stage 2 tests: (1) HP instalment schedule — straight-line booked vs Sum-of-Digits (SoD) actuarial schedule; (2) 5-year step-down crane operating lease — cash billed vs straight-line AS 19 equalisation; (3) Ongoing watch on ₹48.00 L aged repossessed yard for Stage 3!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Hire Purchase Instalment Vouching — ₹18.00 L Front-Loaded Unearned Income!',
    category: 'Finance Charge Allocation',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2A: Management front-loaded ₹18.00 L of Year-1 HP finance charges above the actuarial Sum-of-Digits (SoD) schedule across new commercial-vehicle batches! Reversing ₹18.00 L drops HP Income ₹160.00 → ₹142.00 L (pre-S3) and creates Unearned HP Finance Charges Liability ₹18.00 L!',
    summary:
      'Schedule comparing booked HP finance charges (₹160 L) against actuarial Sum-of-Digits earned income (₹142 L).',
    unitNote: 'Amounts in ₹ Lakhs (FY 2025–26).',
    columns: [
      { key: 'batch', label: 'HP Portfolio Batch', type: 'text', align: 'left' },
      { key: 'booked', label: 'Booked (₹ L)', type: 'currency', align: 'right' },
      { key: 'sod', label: 'Earned SoD (₹ L)', type: 'currency', align: 'right' },
      { key: 'excess', label: 'Unearned Excess (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { batch: 'FY 2025–26 New Fleet (Batch A–C)', booked: 98.0, sod: 80.0, excess: 18.0 },
      { batch: 'Seasoned Fleet (FY 2023–25)', booked: 62.0, sod: 62.0, excess: 0.0 },
      { batch: 'TOTAL HP FINANCE CHARGES (PRE-S3)', booked: 160.0, sod: 142.0, excess: 18.0 },
    ],
    footnote:
      'Accounting Entry: Dr. Finance Charges & HP Income ₹18.00 L / Cr. Unearned HP Finance Charges (Liability) ₹18.00 L! Note: Stage 3 checks ₹120 L overdue NPA fleet inside Seasoned/New batches for unrealised interest!',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: '5-Year Step-Down Crane Operating Lease — Omitted Lease Equalisation (₹10.00 L)!',
    category: 'AS 19 Lease Equalisation',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2B: Total 5-year lease rent is ₹375.00 L (₹75.00 L/year straight-line under AS 19). Year-1 front-loaded step-down invoice billed ₹85.00 L cash — leaving ₹10.00 L unearned that MUST move to Lease Equalisation Reserve!',
    summary:
      '5-year operating lease schedule proving ₹10.00 L excess cash rental booked above AS 19 straight-line income (₹75.00 L).',
    unitNote: 'Amounts in ₹ Lakhs — Hydraulic Cranes & DG Sets (Operating Lease WDV ₹320.00 L).',
    columns: [
      { key: 'year', label: 'Lease Year', type: 'text', align: 'left' },
      { key: 'billed', label: 'Contract Cash Rent (₹ L)', type: 'currency', align: 'right' },
      { key: 'slm', label: 'AS 19 Straight-Line (₹ L)', type: 'currency', align: 'right' },
      { key: 'diff', label: 'Equalisation Reserve (+Cr / −Dr)', type: 'currency', align: 'right' },
    ],
    rows: [
      { year: 'Year 1 (FY 2025–26 — Current)', billed: 85.0, slm: 75.0, diff: 10.0 },
      { year: 'Year 2 (FY 2026–27)', billed: 80.0, slm: 75.0, diff: 5.0 },
      { year: 'Year 3 (FY 2027–28)', billed: 75.0, slm: 75.0, diff: 0.0 },
      { year: 'Year 4 (FY 2028–29)', billed: 70.0, slm: 75.0, diff: -5.0 },
      { year: 'Year 5 (FY 2029–30)', billed: 65.0, slm: 75.0, diff: -10.0 },
      { year: 'TOTAL 5-YEAR LEASE CONTRACT', billed: 375.0, slm: 375.0, diff: 0.0 },
    ],
    footnote:
      'Accounting Entry: Dr. Operating Lease Rentals Income ₹10.00 L / Cr. Lease Equalisation Reserve (Liability) ₹10.00 L → Adjusted Lease Income = ₹75.00 Lakhs! (Running Profit pre-S3 = ₹75 − ₹18 − ₹10 = ₹47.00 L!)',
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Preliminary Ageing Alert — 4 Commercial Fleet Accounts Crossing 90+ DPD',
    category: 'Trigger to Stage 3 (NPA Clue)',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — Instalment Bank-Clearing Trace',
    referenceNo: 'VWEF-AGE-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Connects Stage 2 instalment vouching directly into Stage 3: bank clearing checks show 4 commercial fleet borrowers (₹120.00 L principal/stock) bounced EMIs for 4–9 consecutive months (>90 DPD!) — yet interest is still accrued as income!',
    summary:
      'Bank-clearing trace flagging ₹120.00 L commercial fleet EMIs bounced 4–9 months continuously, feeding Stage 3 IRAC testing.',
    sections: [
      {
        heading: 'Overdue Instalments Carrying Into Stage 3',
        paragraphs: [
          'Four major transport HP accounts totalling ₹120.00 L have ZERO cleared instalments in the past 4–9 months (exceeding 90+ DPD).',
          'Stage 3 MUST verify: (1) Unrealised interest reversal on these ₹120 L accounts; (2) Sub-Standard 10% NPA provision; and (3) Independent NRV appraisal of the ₹48.00 L repossessed yard stock!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'AS 19 Lease Equalisation & Effective HP Finance-Charge Guidance',
    category: 'Accounting Standard Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'ICAI Technical Reference Extract',
    referenceNo: 'AS19-HP-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms that: (1) HP finance charges must be allocated on an actuarial / Sum-of-Digits (SoD) basis declining with principal outstanding; and (2) AS 19 requires operating lease rentals on step-down contracts to be recognised straight-line over the lease term.',
    summary:
      'Technical summary of HP Sum-of-Digits income allocation and AS 19 operating-lease straight-line equalisation.',
    sections: [
      {
        heading: 'Key Allocation Rules',
        paragraphs: [
          '• Hire Purchase Charges: Front-loading unearned finance charges overstates Year-1 revenue; defer excess to Unearned Finance Charges (Liability).',
          '• Operating Lease (AS 19): Non-cancellable step-up or step-down cash schedules must be straight-lined via a Lease Equalisation Reserve unless another systematic basis better reflects user benefit.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Head-Office Rent Agreement & Bank NEFT Slips (₹4.80 L — Verified)',
    category: 'Routine Admin Expense',
    date: '2026-03-25',
    kind: 'document',
    issuer: 'Bhopal Office Landlord — Rent Receipts',
    referenceNo: 'VWEF-RNT-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹4.80 L annual flat-rate HO office rent (₹0.40 L × 12 months, zero escalation) paid cleanly by NEFT with TDS deducted under Sec. 194-I.',
    summary: 'Clean flat-rate head-office rent vouchers verified with bank debits and TDS.',
    sections: [
      {
        heading: 'Verified Flat-Rate Rent',
        paragraphs: ['12 monthly payments × ₹0.40 L = ₹4.80 L; no rent-free or step-up clause, TDS compliant, cleanly inside ₹125 L OpEx.'],
      },
    ],
  },
];
