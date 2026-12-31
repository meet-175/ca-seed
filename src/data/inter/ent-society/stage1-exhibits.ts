import type { CaseExhibit } from '../types';

export const ENT_SOCIETY_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Registered Society Bye-Laws (2019) & Registration Certificate',
    category: 'Constitution & Bye-Laws',
    date: '2026-04-02',
    kind: 'document',
    issuer: 'Navrang Cultural & Literary Society (Reg. SOC/PUNE/29417)',
    referenceNo: 'NCL-BL-S1-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the binding expenditure authority matrix & governance rules: Bye-Law 10 caps Secretary alone at ₹0.50 L, Secretary+Treasurer joint at ₹2.00 L, mandates Managing Committee resolution above ₹2.00 L (minimum QUORUM 5 of 9 members!), and AGM above ₹10.00 L; Bye-Law 16 mandates ring-fenced FDs for restricted grants; Bye-Law 21 mandates annual physical PPE verification & Committee disposal approval.',
    summary:
      'Registration certificate and core Bye-Law clauses governing spending caps, quorum (5/9), restricted funds, and fixed assets.',
    sections: [
      {
        heading: '1. Registration Details',
        paragraphs: [
          'Name: Navrang Cultural & Literary Society (Reg. No. SOC/PUNE/29417 under Societies Registration Act, 1860 & State Amendment; Fictional). Objects: public library, heritage festival, performing-arts workshops, and reading halls.',
        ],
      },
      {
        heading: '2. Binding Bye-Law Clauses (Audit Mandate)',
        paragraphs: [
          '• Bye-Law 10 (Expenditure Authority & Quorum): Hon. Secretary alone ≤ ₹0.50 L/item; Secretary + Treasurer joint ≤ ₹2.00 L; Managing Committee resolution REQUIRED > ₹2.00 L (valid quorum: 5 out of 9 members — circular resolutions also require ≥ 5 signatures!); AGM approval REQUIRED > ₹10.00 L. Splitting invoices to dodge thresholds is expressly prohibited!',
          '• Bye-Law 16 (Restricted Funds): Government/CSR grants restricted to a named project (e.g., Archive Digitisation) MUST be parked in earmarked Fixed Deposits and NEVER treated as General Revenue while unspent.',
          '• Bye-Law 21 (Fixed Assets): Annual physical asset verification is mandatory; disposals/write-offs require Committee resolution.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Trial Balance — Navrang Cultural & Literary Society (31 March 2026)',
    category: 'Financial Statements',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Balanced ₹280.00 Lakhs Draft Trial Balance (Dr = Cr). Draft Income = ₹56 + ₹64 + ₹30 = ₹150.00 L; Draft Expenses = ₹52 + ₹36 + ₹32 = ₹120.00 L → Draft Surplus = ₹30.00 L (Draft BS = ₹160.00 L). Notice Restricted Fund (₹36.00 L) already exceeds Restricted FDs (₹26.00 L) by ₹10.00 L — before Stage 2 checks ₹8.00 L unspent grant inside Revenue!',
    summary:
      'Unadjusted balanced Trial Balance extracted from Society accounts as at 31 March 2026.',
    unitNote: 'Amounts in ₹ Lakhs. Pending Stages 2–3 expense-approval, grant, restricted-fund & PPE testing.',
    columns: [
      { key: 'account', label: 'Ledger Account', type: 'text', align: 'left' },
      { key: 'debit', label: 'Debit (₹ L)', type: 'currency', align: 'right' },
      { key: 'credit', label: 'Credit (₹ L)', type: 'currency', align: 'right' },
      { key: 'note', label: 'Audit Observation / Flag', type: 'text', align: 'left' },
    ],
    rows: [
      { account: 'Hall, Library Books & Stage PPE (Net)', debit: 92.0, credit: 0.0, note: 'Check S3 physical verification!' },
      { account: 'Restricted Fund Fixed Deposits', debit: 26.0, credit: 0.0, note: 'Compare vs ₹36 L Restricted Fund!' },
      { account: 'Membership Dues Receivable & Advances', debit: 14.0, credit: 0.0, note: 'Receivables & vendor advances' },
      { account: 'General Bank & Cash Balances', debit: 28.0, credit: 0.0, note: 'Operating current bank + cash' },
      { account: 'Annual Heritage Festival & Stage Events', debit: 52.0, credit: 0.0, note: 'Check Bye-Law 10 approvals in S2!' },
      { account: 'Library, Reading Hall & Workshop Costs', debit: 36.0, credit: 0.0, note: 'Books, journals & tutors' },
      { account: 'Society Admin, Honorarium & Repairs', debit: 32.0, credit: 0.0, note: 'Check single-sig repairs in S2!' },
      { account: 'General / Accumulated Fund (Opening)', debit: 0.0, credit: 82.0, note: '01 Apr 2025 opening fund' },
      { account: 'Restricted Archive Digitisation Fund', debit: 0.0, credit: 36.0, note: 'Check S2 unspent grant!' },
      { account: 'Creditors & Statutory Dues', debit: 0.0, credit: 12.0, note: 'Vendors & TDS payable' },
      { account: 'Annual Membership Fees', debit: 0.0, credit: 56.0, note: '1,120 members × ₹5,000/yr' },
      { account: 'State Arts & Culture Grants', debit: 0.0, credit: 64.0, note: 'Verify unspent restriction in S2!' },
      { account: 'Hall Hire, Workshops & FD Interest', debit: 0.0, credit: 30.0, note: 'Event rentals & interest' },
    ],
    footnote:
      'Total Debits = ₹280.00 Lakhs | Total Credits = ₹280.00 Lakhs. Draft Income = ₹150.00 L | Draft Exp = ₹120.00 L | Draft Surplus = ₹30.00 L (Draft BS = ₹160.00 L).',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'Managing Committee Attendance & Quorum Register (FY 2025–26)',
    category: 'Governance Minutes',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1B (Invalid-Quorum Meetings!): Bye-Law 10 mandates 5 of 9 members present for a valid Committee quorum. Two meetings — 14 Nov 2025 AND 19 Jan 2026 — recorded ONLY 4/9 members! Any expenditure resolution passed on 19 Jan 2026 (tested in Stage 2!) is LEGALLY INVALID!',
    summary:
      'Attendance log across all six Managing Committee meetings held in FY 2025–26 versus the mandatory 5/9 quorum.',
    unitNote: 'Total Committee strength = 9 members; minimum quorum = 5 members (Bye-Law 10).',
    columns: [
      { key: 'meeting', label: 'Meeting Date', type: 'date', align: 'left' },
      { key: 'present', label: 'Present / 9', type: 'number', align: 'right' },
      { key: 'quorum', label: 'Quorum Met?', type: 'text', align: 'left' },
      { key: 'keyAgenda', label: 'Key Agenda Noted', type: 'text', align: 'left' },
    ],
    rows: [
      { meeting: '2025-05-18', present: 7, quorum: 'YES (≥ 5)', keyAgenda: 'Annual calendar & festival budget' },
      { meeting: '2025-07-22', present: 6, quorum: 'YES (≥ 5)', keyAgenda: 'Library procurement & FD renewal' },
      { meeting: '2025-09-15', present: 8, quorum: 'YES (≥ 5)', keyAgenda: 'AGM notice & FY 2024–25 draft' },
      { meeting: '2025-11-14', present: 4, quorum: 'NO — INVALID (< 5)!', keyAgenda: 'Vendor discussions (no quorum!)' },
      { meeting: '2026-01-19', present: 4, quorum: 'NO — INVALID (< 5)!', keyAgenda: 'Festival Catering approval cited!' },
      { meeting: '2026-03-10', present: 6, quorum: 'YES (≥ 5)', keyAgenda: 'Annual stock/asset plan' },
    ],
    footnote:
      'Resolutions passed on 14 Nov 2025 & 19 Jan 2026 (only 4/9 members present) are INVALID under Bye-Law 10 — directly impacts Stage 2 expense-approval vouching!',
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'Registrar of Societies Annual Filing Status (Sec. 4 & State Rules)',
    category: 'Statutory Compliance',
    date: '2026-04-03',
    kind: 'document',
    issuer: 'Hon. Secretary — Compliance Register',
    referenceNo: 'NCL-REG-S1-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1A (8-Month Overdue Statutory Filing!): The mandatory annual Managing Committee list & FY 2024–25 audited statements due to the Registrar of Societies are 8 MONTHS OVERDUE (pending since July/August 2025), risking late fees and statutory show-cause notices!',
    summary:
      'Filing tracker revealing 8-month overdue annual submissions to the Registrar of Societies.',
    sections: [
      {
        heading: 'Overdue Annual Return Status',
        paragraphs: [
          '• Annual List of Managing Committee Members (Sec. 4, Societies Registration Act, 1860): FY 2024–25 filing NOT submitted — 8 MONTHS OVERDUE!',
          '• Annual Audited Balance Sheet & I&E Filing with Registrar: FY 2024–25 pending submission — exposes Society & office-bearers to statutory penalties.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Societies Registration Act, Bye-Laws & Tax Status Reference',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Non-Profit & Society Audit Technical Desk',
    referenceNo: 'SOC-LAW-S1-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Summarises statutory benchmarks: (1) Under Societies Registration Act, 1860 & State Amendments, registered Bye-Laws legally bind office-bearers — spending above Bye-Law 10 caps or without quorum is ultra vires; (2) Split invoicing violates substance-over-form; (3) Confirm whether Society claims Sec. 12AB tax exemption or files as AOP.',
    summary:
      'Technical reference covering Societies Registration Act filing rules, ultra vires acts, and Income-tax status checks.',
    sections: [
      {
        heading: '1. Binding Bye-Laws & Ultra Vires Approvals',
        paragraphs: [
          'A registered society derives governance strictly from its registered Bye-Laws under the Societies Registration Act, 1860 & applicable State Act. Splitting one large vendor contract into multiple smaller bills to stay below ₹0.50 L defeats internal control and remains UNAUTHORISED. Decisions taken without quorum (4/9 < 5/9) are legally void unless validly ratified.',
        ],
      },
      {
        heading: '2. Income-Tax Status Note',
        paragraphs: [
          'Confirm whether the Society holds active Sec. 12AB exemption (requiring Form 10BB/10B) or files as a regular Association of Persons (AOP).',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Reading Hall LED Tube-Light Replacement Bill (₹0.19 Lakhs)',
    category: 'Routine Maintenance',
    date: '2026-02-11',
    kind: 'document',
    issuer: 'BrightSpark Electricals — GST Invoice',
    referenceNo: 'NCL-EXP-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: clean ₹0.19 L bill properly signed by the Hon. Secretary (well under the ₹0.50 L single-signature cap!) and paid digitally with zero Bye-Law, quorum, or grant issue.',
    summary: 'Clean vendor bill for replacing LED tubes in the public reading hall.',
    sections: [
      {
        heading: 'Clean Authorised Expense',
        paragraphs: [
          'Tax invoice for ₹0.19 Lakhs approved by Hon. Secretary (within ₹0.50 L Bye-Law 10 limit) and paid via NEFT.',
        ],
      },
    ],
  },
];
