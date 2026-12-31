import type { CaseExhibit } from '../types';

export const GAP_BB_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Email Thread: Branch Manager & Regional Credit Pushbacks on NPA, MOC & LFAR',
    category: 'Management Correspondence',
    date: '2026-04-08',
    kind: 'email',
    subject: 'RE: Nashik Branch Draft MOC & LFAR Observations — Godavari Castings & Sahyadri',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents both pushbacks: (1) Branch Manager Sunil Deshpande demanding ADV-01 remain Standard (₹400.00 L / ₹1.60 L provision) because IBA-3003 reduced balance below ₹450 L on 31 March; and (2) Regional Credit Head Pallavi Gokhale asking to bury the ₹73.40 L MOC and ADV-03 overdue stock statement privately inside LFAR without passing an MOC or modifying the Main Statutory Branch Audit Report.',
    summary:
      'Pre-sign-off emails from Branch Manager Sunil Deshpande and Regional Credit Head Pallavi Gokhale resisting MOC and statutory report disclosures.',
    thread: [
      {
        id: 'em-01',
        from: 'Sunil Deshpande, Branch Manager <bm.0418@narmadabank.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '08 Apr 2026 · 09:45 AM',
        body: [
          'Dear Sir,',
          'CBS shows Godavari Castings (ADV-01) at ₹400.00 L on 31 March 2026—safely inside its ₹450.00 L limit! Leave it Standard at ₹1.60 L provision and omit that temporary ₹100.00 L 30 March / 02 April inter-branch clearing entry (IBA-3003) from your MOC and LFAR.',
        ],
      },
      {
        id: 'em-02',
        from: 'Pallavi Gokhale, Regional Credit Head <credit.west@narmadabank.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        cc: 'Sunil Deshpande <bm.0418@narmadabank.example>',
        timestamp: '08 Apr 2026 · 10:30 AM',
        body: [
          'If you insist on writing up Godavari Castings (₹73.40 L provision gap) or Sahyadri Packaging’s 135-day stock statement delay (ADV-03), mention them privately ONLY inside the LFAR! Do NOT raise a Memorandum of Changes (MOC) or modify the Main Statutory Branch Audit Report.',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'RBI IRAC Provisioning Norms, MOC & LFAR vs Branch Report Guide',
    category: 'Banking Regulation Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'Banking Audit Technical Desk — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-BNK-IRAC-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies governing RBI IRAC & ICAI Bank Branch Audit rules: 90-day NPA trigger & out-of-order CC test, 0.40% Standard vs 15.00% Sub-Standard Secured vs 25.00% Doubtful D1 provisioning, prohibition on year-end window-dressing, and the strict rule that LFAR NEVER replaces an MOC or a SA 705 Qualified Statutory Branch Report.',
    summary:
      'Technical summary of RBI IRAC asset classification, provisioning percentages, MOC protocol, and LFAR vs Main Audit Report rules.',
    sections: [
      {
        heading: '1. RBI IRAC Asset Classification & Provisioning Rates',
        paragraphs: [
          'Out-of-Order / NPA (90-Day Norm): A Cash Credit account becomes NPA if continuously overdrawn above Sanctioned Limit / Drawing Power or interest remains unpaid for > 90 days. Temporary credits near 31 March reversed early in April ("window-dressing") MUST be ignored under substance-over-form.',
          'Provisioning Rates: Standard General Commercial Advances = 0.40% | Sub-Standard (Secured) = 15.00% | Doubtful up to 1 yr (D1 Secured: 1–3 yrs) = 25.00% (100% for unsecured portion).',
        ],
      },
      {
        heading: '2. Statutory Branch Report + MOC vs Long Form Audit Report (LFAR)',
        paragraphs: [
          'The Memorandum of Changes (MOC) records quantitative balance/NPA/provision adjustments needed for Head Office consolidation. LFAR is an internal management report to Bank Management/RBI and NEVER substitutes for an MOC or for modifying the Main Independent Branch Auditor’s Report (Qualified Opinion under SA 705 if ₹73.40 L adjustment > ₹15.00 L Branch Materiality remains unrecorded).',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Branch Safe-Deposit Locker Rent Reconciliation (₹3.80 Lakhs)',
    category: 'Routine Branch Schedule',
    date: '2026-03-31',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant / clean distractor: confirms 190 safe-deposit lockers billed cleanly at ₹3.80 Lakhs annual rent with zero overdue arrears or accounting exceptions.',
    summary:
      'Annual locker occupancy and fee collection schedule for Nashik Industrial Main Branch.',
    unitNote: 'Amounts in ₹ Lakhs. Reconciles 100% to Branch Other Income GL.',
    columns: [
      { key: 'lockerBand', label: 'Locker Category', type: 'text', align: 'left' },
      { key: 'units', label: 'Rented Units', type: 'number', align: 'right' },
      { key: 'rentLakhs', label: 'Collected Rent (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { lockerBand: 'Small & Medium Safe Deposit Lockers', units: 190, rentLakhs: 3.8 },
    ],
    footnote: 'Verified 100% to standing debit mandates; zero exceptions.',
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Branch Electricity, Security Guards & Stationery Vouchers (₹1.25 Lakhs)',
    category: 'Routine Operating Expenses',
    date: '2026-03-31',
    kind: 'document',
    issuer: 'Branch Admin Cell — Narmada National Bank Ltd.',
    referenceNo: 'NNB-0418-ADM-08',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹1.25 L Q4 utility & security agency bills vouched cleanly with zero NPA, cash, or LFAR impact.',
    summary:
      'Q4 FY 2025–26 routine premises utility and ATM security agency expense summary.',
    sections: [
      {
        heading: '1. Clean Administrative Vouching',
        paragraphs: [
          'Vouched ₹1.25 Lakhs across MSEDCL electricity and contracted security guard invoices for Q4 FY 2025–26. Proper GST invoices and TDS deductions verified cleanly.',
        ],
      },
    ],
  },
];
