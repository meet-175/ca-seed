import type { CaseExhibit } from '../types';

export const ENT_HP_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'NBFC Registration, Board Profile & Agreement Portfolio Charter',
    category: 'Regulatory Status & Governance',
    date: '2026-04-02',
    kind: 'document',
    issuer: 'Vindhya Wheels & Equipment Finance Ltd. — Secretarial File',
    referenceNo: 'VWEF-REG-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms NBFC-ICC registration (RBI CoR N-04.00871, Base Layer under SBR 2023), HP commercial-vehicle financing plus crane/DG-set operating leases, and triggers Stage 1 checks on PBC 50/50, RTO lien perfection, and repossessed yard custody.',
    summary:
      'Company incorporation, RBI Certificate of Registration, and core Hire Purchase / Operating Lease portfolio charter.',
    sections: [
      {
        heading: 'Entity & Regulatory Charter (FY 2025–26)',
        paragraphs: [
          'Vindhya Wheels & Equipment Finance Ltd. (CIN: U72900MH2021PTC0DEMO; RBI CoR: N-04.00871) operates as a Non-Deposit-Taking NBFC-ICC classified in the Base Layer under RBI Scale Based Regulation (SBR) Master Direction, 2023.',
          'Portfolio: Commercial-vehicle Hire Purchase (HP) agreements (₹780.00 L gross stock) and 5-year Operating Leases of hydraulic cranes & DG sets (₹320.00 L WDV).',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Trial Balance as on 31 March 2026 (₹1,500.00 L Balanced)',
    category: 'Draft Financial Statements',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Baseline balanced Trial Balance (Dr. = Cr. = ₹1,500.00 L exact) establishing Draft Income ₹245.00 L (₹160 HP + ₹85 Lease), Draft Expenses ₹170.00 L (₹125 OpEx + ₹45 Interest), Draft Profit ₹75.00 L, and ₹48.00 L Repossessed Assets Stock needing verification.',
    summary:
      'Unadjusted year-end Trial Balance totalling ₹1,500.00 Lakhs Dr. = Cr., giving Draft Profit of ₹75.00 L.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'drHead', label: 'Debit Head', type: 'text', align: 'left' },
      { key: 'drAmt', label: 'Dr (₹ L)', type: 'currency', align: 'right' },
      { key: 'crHead', label: 'Credit Head', type: 'text', align: 'left' },
      { key: 'crAmt', label: 'Cr (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { drHead: 'HP Stock & Receivables (incl. ₹120 L >90 DPD)', drAmt: 780.0, crHead: 'Paid-up Share Capital', crAmt: 300.0 },
      { drHead: 'Assets on Operating Lease (WDV)', drAmt: 320.0, crHead: 'Reserves & Sec. 45-IC Reserve', crAmt: 180.0 },
      { drHead: 'Repossessed Assets Stock (Book)', drAmt: 48.0, crHead: 'Term Loans from Banks', crAmt: 740.0 },
      { drHead: 'Fixed Assets — Office & Yard (Net)', drAmt: 72.0, crHead: 'Finance Charges & HP Income', crAmt: 160.0 },
      { drHead: 'Bank & Statutory Investments', drAmt: 110.0, crHead: 'Operating Lease Rentals', crAmt: 85.0 },
      { drHead: 'Operating & Admin Expenses (₹125) + Int. (₹45)', drAmt: 170.0, crHead: 'Creditors & Security Deposits', crAmt: 35.0 },
      { drHead: 'TOTAL DRAFT DEBITS', drAmt: 1500.0, crHead: 'TOTAL DRAFT CREDITS', crAmt: 1500.0 },
    ],
    footnote:
      'Draft Profit = ₹245.00 L (₹160.00 + ₹85.00) − ₹170.00 L = ₹75.00 L! Draft Balance Sheet Assets = ₹1,330.00 L (₹1,500 L − ₹170 L expenses).',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'RBI 50/50 Principal Business Criteria (PBC) Compliance Working',
    category: 'RBI NBFC Compliance',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves NBFC status under RBI 50/50 Principal Business Criteria: HP Financial Assets alone = ₹780 / ₹1,330 = 58.65% (>50%) and HP Financial Income = ₹160 / ₹245 = 65.31% (>50%), confirming mandatory RBI NBFC Auditor’s Report & CARO cl. (xvi).',
    summary:
      'Asset and income ratio computation verifying NBFC status under RBI’s 50/50 Principal Business Criteria.',
    unitNote: 'Amounts in ₹ Lakhs (Draft FY 2025–26).',
    columns: [
      { key: 'metric', label: 'PBC Test Component', type: 'text', align: 'left' },
      { key: 'num', label: 'Financial (₹ L)', type: 'currency', align: 'right' },
      { key: 'den', label: 'Total (₹ L)', type: 'currency', align: 'right' },
      { key: 'pct', label: 'Share (%)', type: 'percent', align: 'right' },
    ],
    rows: [
      { metric: 'Financial Assets Test (HP vs Draft BS)', num: 780.0, den: 1330.0, pct: 58.65 },
      { metric: 'Financial Income Test (HP vs Total Inc.)', num: 160.0, den: 245.0, pct: 65.31 },
    ],
    footnote:
      'Both tests exceed 50% — Vindhya Wheels MUST comply with RBI NBFC-ICC SBR Directions, IRAC norms, and NBFC Auditor’s Report Directions! Note: Re-check if Stage 2–3 income adjustments alter the income share materially.',
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'Preliminary Portfolio Red Flags — Missing RTO Liens & Aged Repossessed Yard',
    category: 'Hidden Issue Clue (S1 → S2/S3)',
    date: '2026-04-03',
    kind: 'document',
    issuer: 'Audit Team — Walk-Through Note (Bhopal Yard & Loan File)',
    referenceNo: 'VWEF-WT-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1 AND plants the seed for Stages 2 & 3: (1) Two active HP tipper trucks (₹24.00 L gross) lack RTO Form-34 hypothecation lien endorsement — exposing title risk! (2) Eleven repossessed vehicles/loaders (₹48.00 L book) have sat in the open yard 8–18 months with NO fresh valuation! (3) HP policy states "uniform monthly income booking" — cueing Stage 2 SoD check!',
    summary:
      'Walk-through memo flagging missing RTO Form-34 liens, unvalued aged repossessed stock, and straight-line HP income booking.',
    sections: [
      {
        heading: 'Three Early Red Flags Carrying Forward',
        paragraphs: [
          '• Missing Title Security (Hidden Issue 1): Two financed HP tipper trucks (HP-408 & HP-411; ₹24.00 L exposure) carry NO RTO Form-34 hypothecation endorsement in the RC book — borrower could sell vehicles free of lien!',
          '• Aged Repossessed Yard (Clue → Stage 3 Core Twist!): 9 trucks + 2 loaders carried at ₹48.00 L book value have been parked 8–18 months outdoors with flat tyres & missing batteries — zero NRV appraisal on file!',
          '• Accounting Policy Warning (Clue → Stage 2!): Internal memo notes Year-1 HP charges booked via "straight-line estimate" rather than Sum-of-Digits (SoD), and step-down crane leases booked purely on cash received.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Applicable Legal & RBI NBFC Audit Framework',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Audit Firm — NBFC Technical Desk',
    referenceNo: 'NBFC-REF-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Summarises Companies Act 2013 (Sch. III Div. III), CARO 2020 cl. (xvi), RBI SBR Master Direction 2023 (Base Layer 90-DPD transition), NBFC Auditor’s Report Directions 2016, Sec. 45-IC 20% Reserve, and AS 19 Lease Equalisation.',
    summary:
      'Reference sheet listing statutory rules governing NBFC-ICC, Hire Purchase, Lease Accounting, and IRAC norms.',
    sections: [
      {
        heading: 'Key Statutory Checks',
        paragraphs: [
          '• NBFC Status & PBC: CARO 2020 cl. (xvi) & RBI NBFC Auditor’s Report Directions verify valid CoR and 50/50 PBC compliance.',
          '• IRAC / NPA Norms: Base Layer NBFC-ICC transitioned to 90+ DPD (subject to applicable SBR Master Direction phase-in); zero accrual of unrealised interest on NPAs + 10% Sub-Standard provision.',
          '• Lease & HP Accounting: AS 19 requires straight-line Lease Equalisation on operating leases; HP finance charges follow effective-rate / Sum-of-Digits (SoD), never upfront loading.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Annual Accounting Software Subscription Invoice (₹1.85 L — Verified)',
    category: 'Routine IT Expense',
    date: '2026-01-12',
    kind: 'document',
    issuer: 'FinCore Loan ERP — Tax Invoice #FC-882',
    referenceNo: 'VWEF-IT-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹1.85 L routine annual ERP subscription invoice paid via NEFT, GST input properly recorded, and fully expensed inside ₹125.00 L OpEx.',
    summary: 'Clean annual loan-software subscription invoice verified against bank debit.',
    sections: [
      {
        heading: 'Clean Operational Invoice',
        paragraphs: ['FinCore ERP annual license ₹1.85 L (FY 2025–26); NEFT UTR verified, tax invoice compliant, no deferral issues.'],
      },
    ],
  },
];
