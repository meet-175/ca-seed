import type { CaseExhibit } from '../types';

export const ENT_BANK_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Branch Statutory Audit Appointment Letter & Revised LFAR Scope',
    category: 'Appointment & LFAR Scope',
    date: '2026-04-02',
    kind: 'document',
    issuer: 'Deccan Pragati Bank Ltd. — Central Office Audit Dept.',
    referenceNo: 'DPB-0418-APT',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms statutory audit appointment of Shivaji Nagar Branch (Code 0418, Pune) for FY 2025–26 covering Branch Report, Memorandum of Changes (MOC), Revised LFAR, Ghosh/Jilani recommendations, and DEAF/interest-subvention certificates.',
    summary:
      'Central Office appointment letter defining deliverables: Branch Report, MOC, Revised LFAR, and certificates.',
    sections: [
      {
        heading: 'Scope & Statutory Deliverables (FY 2025–26)',
        paragraphs: [
          'Deccan Pragati Bank Ltd. — Shivaji Nagar Branch, Pune (Branch Code: 0418) holds ₹12,800.00 L deposits and ₹8,500.00 L gross advances.',
          'Deliverables: (1) Branch Statutory Audit Report (BR Act Secs. 29–30); (2) Memorandum of Changes (MOC) for every profit/NPA adjustment; (3) Revised LFAR questionnaire; (4) DEAF & special-purpose certificates.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Branch Trial Balance as on 31 March 2026 (₹15,000.00 L Balanced)',
    category: 'Draft Financial Statements',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Baseline balanced Trial Balance (Dr. = Cr. = ₹15,000.00 L exact) establishing Draft Income ₹950.00 L (₹860 Int. + ₹90 Comm.), Draft Expenses ₹680.00 L (₹460 Int. Paid + ₹220 OpEx), Draft Profit ₹270.00 L, and Gross Advances ₹8,500.00 L (Draft GNPA 3.53%).',
    summary:
      'Unadjusted branch Trial Balance totalling ₹15,000.00 Lakhs Dr. = Cr., yielding Draft Profit ₹270.00 L and Advances ₹8,500.00 L.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'drHead', label: 'Debit Head', type: 'text', align: 'left' },
      { key: 'drAmt', label: 'Dr (₹ L)', type: 'currency', align: 'right' },
      { key: 'crHead', label: 'Credit Head', type: 'text', align: 'left' },
      { key: 'crAmt', label: 'Cr (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { drHead: 'Cash in Hand & ATM Vault', drAmt: 280.0, crHead: 'Total Deposits (SB/CA/Term)', crAmt: 12800.0 },
      { drHead: 'RBI / Bank Balances & Investments', drAmt: 1620.0, crHead: 'Bills Payable & Draft Prov.', crAmt: 1250.0 },
      { drHead: 'Advances — Standard (Draft)', drAmt: 8200.0, crHead: 'Interest Earned on Advances', crAmt: 860.0 },
      { drHead: 'Advances — Flagged NPAs (Draft)', drAmt: 300.0, crHead: 'Commission & Locker Rent', crAmt: 90.0 },
      { drHead: 'Inter-Branch / HO Debit Balance', drAmt: 3920.0, crHead: '—', crAmt: 0.0 },
      { drHead: 'Int. Paid (₹460) + OpEx (₹220)', drAmt: 680.0, crHead: '—', crAmt: 0.0 },
      { drHead: 'TOTAL DRAFT DEBITS', drAmt: 15000.0, crHead: 'TOTAL DRAFT CREDITS', crAmt: 15000.0 },
    ],
    footnote:
      'Draft Profit = ₹950.00 L (₹860 + ₹90) − ₹680.00 L = ₹270.00 L! Gross Advances = ₹8,200 + ₹300 = ₹8,500.00 L (Draft GNPA = 300 / 8,500 = 3.53%!).',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'Credit Officer Margin Note — Restructured & Stagnant Accounts Clue!',
    category: 'Hidden Issue Clue (S1 → S3 Core Twist)',
    date: '2026-04-03',
    kind: 'document',
    issuer: 'Audit Team — Pre-Audit Credit File Scan',
    referenceNo: 'DPB-0418-CLUE',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1 (AND seeds Stage 3’s Core Twist!): Handwritten margin note in two "Standard" large-borrower files reveals (a) *Aarya Textiles LLP* (₹450.00 L) received an August 2025 tenor-extension/moratorium restructuring yet stayed "Standard", and (b) *Sahyadri Cold Chain* (₹250.00 L) shows stagnant CC stock & zero real credits!',
    summary:
      'Early credit-file scan flagging restructuring & stagnant CC clues on ₹700.00 L of "Standard" advances.',
    sections: [
      {
        heading: 'Two High-Risk "Standard" Accounts Flagged for Stage 3',
        paragraphs: [
          '• Aarya Textiles LLP (₹450.00 L — Classified "Standard"): Margin note reads "Aug 2025 restructuring approved — extend tenor 3 yrs + fund ₹22 L unpaid interest; keep Standard until FY26 close."',
          '• Sahyadri Cold Chain (₹250.00 L CC — Classified "Standard"): Note reads "Stock statement overdue; last 3 months zero organic receipts except one ₹5 L March entry."',
        ],
      },
    ],
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'Branch Control Alerts — Cash Limit, DEAF & Inter-Branch Pending Items',
    category: 'LFAR Planning Alerts',
    date: '2026-04-03',
    kind: 'document',
    issuer: 'Audit Team — LFAR Planning Memo',
    referenceNo: 'DPB-0418-LFAR',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes Stage 2 testing priorities: verify surprise vault cash against HO ₹250.00 L overnight retention limit, inspect >10-year unclaimed deposits eligible for RBI DEAF transfer (Sec. 26A BR Act), and check >6-month unreconciled inter-branch entries inside ₹3,920.00 L!',
    summary:
      'Planning alerts directing Stage 2 checks on vault cash retention, DEAF transfers, and inter-branch ageing.',
    sections: [
      {
        heading: 'Stage 2 Testing Scope',
        paragraphs: [
          '1. Cash Vault: Book Cash = ₹280.00 L vs HO overnight retention limit ₹250.00 L — conduct immediate surprise joint cash count!',
          '2. Deposits (DEAF): Review dormant/inoperative accounts >10 years old for overdue transfer to RBI DEAF.',
          '3. Inter-Branch: Extract >6-month pending debit entries inside ₹3,920.00 L HO/Inter-Branch balance.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Banking Regulation Act, RBI IRAC & Revised LFAR Framework',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Audit Firm — Banking Audit Technical Desk',
    referenceNo: 'BNK-REF-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Lists statutory rules: BR Act 1949 (Sec. 26A DEAF, 29–30), RBI IRAC Master Circular (90-DPD NPA, mandatory Sub-Standard downgrade upon restructuring, 15% secured provision, zero unrealised interest accrual), and Revised LFAR.',
    summary:
      'Technical reference sheet on BR Act, RBI IRAC norms, restructuring downgrade rules, and Revised LFAR.',
    sections: [
      {
        heading: 'Core Bank Branch Audit Rules',
        paragraphs: [
          '• Restructuring Downgrade (IRAC): Upon restructuring, a Standard asset MUST immediately downgrade to Sub-Standard (unless covered by explicit statutory/resolution window), and unrealised interest reversed!',
          '• Out-of-Order CC: No credits for >90 days (or credits insufficient to cover interest) = NPA regardless of token 1-day entry.',
          '• Provisioning: Minimum 15% on Secured Sub-Standard advances (25% unsecured).',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Branch Held Government HTM Security Certificate (₹400.00 L — Verified)',
    category: 'Valid Investment Holding',
    date: '2026-03-31',
    kind: 'document',
    issuer: 'HO Treasury — Custody Confirmation',
    referenceNo: 'DPB-INV-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ₹400.00 L State Development Loan held cleanly in HO Treasury SGL custody (included in ₹1,620 L RBI/Investments) with coupon accrued accurately.',
    summary: 'Clean Treasury SGL confirmation for ₹400.00 L government bond held on branch books.',
    sections: [
      {
        heading: 'Verified Investment Custody',
        paragraphs: ['HO Treasury SGL confirms ₹400.00 L 7.15% State Development Loan held intact on behalf of Branch 0418; interest matched.'],
      },
    ],
  },
];
