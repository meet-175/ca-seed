import type { CaseExhibit } from '../types';

export const ENT_MSCS_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'AGM Auditor Appointment Resolution — Missing Central Registrar Panel Ref',
    category: 'Appointment Validity (Sec. 70)',
    date: '2025-09-26',
    kind: 'document',
    issuer: 'AGM Minutes — Sahyadri Interstate MSCS Ltd.',
    referenceNo: 'SIMS-AGM-70',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1A: The AGM appointed the statutory auditor purely from a local shortlist proposed by the Chairman — attaching NO Central Registrar-approved panel confirmation or concurrent-audit check as mandated by amended MSCS Act Sec. 70 / 70A!',
    summary:
      'AGM resolution appointing the statutory auditor without citing the Central Registrar-approved auditor panel.',
    sections: [
      {
        heading: 'Appointment Resolution Extract (FY 2025–26)',
        paragraphs: [
          'Resolved: "M/s Deshmukh & Associates, Chartered Accountants, Pune, are appointed as Statutory Auditors for FY 2025–26 at a fee of ₹4.50 Lakhs, nominated directly by the Board."',
          'Missing Documentation: No Central Registrar panel serial number, no eligibility/rotation certificate, and no assessment of whether multi-state turnover/deposit thresholds trigger concurrent audit or joint audit under the 2023 Amendment!',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Consolidated Trial Balance as on 31 March 2026 (₹800.00 L)',
    category: 'Financial Statement Base',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the exact balanced ₹800.00 L Trial Balance establishing Draft Net Profit (₹40.00 L = ₹120.00 L − ₹80.00 L), Draft BS Assets (₹720.00 L), ₹25.00 L Vindhya Infra private shares red flag, and ₹24.00 L Inter-State Clearing / Interest Receivable containing hidden book-entry adjustments!',
    summary:
      'Balanced ₹800.00 L Draft Trial Balance across Maharashtra, Karnataka, and Gujarat branches.',
    unitNote: 'Amounts in ₹ Lakhs. Dr. Total = Cr. Total = ₹800.00 Lakhs.',
    columns: [
      { key: 'drHead', label: 'Debit Head', type: 'text', align: 'left' },
      { key: 'drAmt', label: 'Dr (₹ L)', type: 'currency', align: 'right' },
      { key: 'crHead', label: 'Credit Head', type: 'text', align: 'left' },
      { key: 'crAmt', label: 'Cr (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { drHead: 'Loans & Advances to Members', drAmt: 420.0, crHead: 'Paid-Up Share Capital', crAmt: 160.0 },
      { drHead: 'Investments — Co-op FDs & G-Secs', drAmt: 115.0, crHead: 'Statutory Reserve Fund (Open)', crAmt: 80.0 },
      { drHead: 'Investments — Vindhya Infra Shares', drAmt: 25.0, crHead: 'Member Deposits (Saving/Term)', crAmt: 390.0 },
      { drHead: 'Cash & Multi-State Bank Accounts', drAmt: 72.0, crHead: 'Sundry Creditors & Provisions', crAmt: 50.0 },
      { drHead: 'Branch Buildings & Equipment (Net)', drAmt: 64.0, crHead: 'Interest Earned on Loans (Draft)', crAmt: 96.0 },
      { drHead: 'Inter-State Clearing / Interest Rec.', drAmt: 24.0, crHead: 'Investment & Treasury Income', crAmt: 18.0 },
      { drHead: 'Interest Paid on Member Deposits', drAmt: 44.0, crHead: 'Processing Fees & Misc. Income', crAmt: 6.0 },
      { drHead: 'Staff/Admin (₹26) + Audit/AGM (₹10)', drAmt: 36.0, crHead: '—', crAmt: 0.0 },
      { drHead: 'TOTAL DEBIT', drAmt: 800.0, crHead: 'TOTAL CREDIT', crAmt: 800.0 },
    ],
    footnote:
      'Draft Income = ₹96 + ₹18 + ₹6 = ₹120.00 L | Draft Expenses = ₹44 + ₹26 + ₹10 = ₹80.00 L | Draft Net Profit = ₹40.00 L | Draft BS Assets = ₹420 + ₹115 + ₹25 + ₹72 + ₹64 + ₹24 = ₹720.00 L!',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'Board Minutes Extract — "Manual JV-Only Clearing" & Private Equity Note',
    category: 'Governance Minutes',
    date: '2026-02-11',
    kind: 'document',
    issuer: 'Chief Executive — Board Minute Book',
    referenceNo: 'SIMS-BM-2526',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct Stage 1 → Stages 2–3 trigger! Discloses (1) a ₹28.00 L "year-end Manual JV-Only Clearing" batch clearing overdue loans and booking interest without bank entries — launching Stage 2’s book-entry investigation; and (2) ₹25.00 L Vindhya Infra private equity placed without Central Registrar permission — launching Stage 3!',
    summary:
      'Board minute excerpts referencing a ₹28.00 L manual JV-only clearing batch and ₹25.00 L private equity purchase.',
    sections: [
      {
        heading: 'FY 2025–26 Board Risk Signals',
        paragraphs: [
          '• 19 Dec 2025: "Authorized ₹25.00 L strategic equity stake in Vindhya Infra Developers Ltd. (private unlisted company) citing interstate warehouse synergy." (→ Triggers Stage 3 Sec. 64 Audit!)',
          '• 11 Feb 2026: "Noted Accounts Desk’s ₹28.00 L Manual JV-Only Clearing entries settling overdue member balances and accrued interest purely through journal vouchers prior to March closing." (→ Triggers Stage 2 Book-Entry Core Twist!)',
        ],
      },
    ],
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'MSCS Act, 2002 (Amended 2023) — Sec. 70, 72 & 73(2) Auditor Duties',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'ICAI Multi-State Co-operative Technical Desk',
    referenceNo: 'MSCS-S70-73-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the exact statutory duties unique to MSCS audits: Central Registrar panel appointment (Sec. 70), specific mandatory inquiries under Sec. 73(2) — especially transactions represented merely by BOOK ENTRIES — plus reporting duties to the Central Registrar.',
    summary:
      'Reference summarizing auditor appointment routes and mandatory inquiry clauses under amended MSCS Act, 2002.',
    sections: [
      {
        heading: 'Sec. 70 & Sec. 73(2) Key Duties',
        paragraphs: [
          '• Sec. 70 (Appointment): Statutory auditor must be appointed from the Central Registrar’s approved panel (first auditor by Board within 1 month); verify rotation, disqualifications & concurrent-audit rules under 2023 Amendment.',
          '• Sec. 73(2) Mandatory Inquiries: Report specifically on (a) whether loans/advances are secured & terms not prejudicial; (b) whether transactions represented MERELY BY BOOK ENTRIES are prejudicial to society interests; (c) personal expenses charged to revenue; and (d) cash allotment of shares.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Prior-Year Statutory Report Note (FY 2024–25) — Branch Clearing Warning',
    category: 'Prior Audit History',
    date: '2025-06-05',
    kind: 'document',
    issuer: 'Outgoing Auditor — Management Letter',
    referenceNo: 'SIMS-PA-2425',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms Inter-State Clearing reconciliation was flagged last year, heightening inherent risk for Stage 2’s book-entry-only clearing journals under SA 315.',
    summary:
      'Prior auditor’s warning regarding un-reconciled inter-state branch clearing accounts and loan evergreening risk.',
    sections: [
      {
        heading: 'Unresolved Control Deficiency',
        paragraphs: [
          'Last year’s report noted ₹11.00 L un-reconciled items in Inter-State Clearing and cautioned management against journal-only loan rollovers lacking cash inflow verification.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Pune AGM Welcome Banner & Printing Invoice (₹0.22 Lakhs — Paid)',
    category: 'Routine AGM Sample',
    date: '2025-09-25',
    kind: 'document',
    issuer: 'Deccan Digital Print — Tax Invoice',
    referenceNo: 'SIMS-PRT-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.22 L routine printing bill for AGM banners — immaterial and unrelated to Sec. 70 panel appointment, Sec. 73(2) book entries, or Sec. 64 investments.',
    summary: 'Routine GST tax invoice for AGM stage banner and attendee badges.',
    sections: [
      {
        heading: 'Clean Immaterial Bill',
        paragraphs: ['Paid ₹0.22 Lakhs via bank transfer inside Audit/AGM/Fees head; properly supported.'],
      },
    ],
  },
];
