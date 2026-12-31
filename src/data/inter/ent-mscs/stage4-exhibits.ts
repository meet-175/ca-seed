import type { CaseExhibit } from '../types';

export const ENT_MSCS_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Final Adjusted Balance Sheet as on 31 March 2026 (₹710.00 L Exact!)',
    category: 'Final Reconciled Accounts',
    date: '2026-04-14',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Locks every Stage 2 & Stage 3 adjustment into the exact ₹710.00 L Adjusted Balance Sheet (Dr. = Cr. exact!) — Clearing drops ₹24 → ₹14 L, Provisions rise ₹50 → ₹60 L, Reserve rises ₹80 → ₹85 L, Education Fund ₹0.20 L, and Unappropriated Surplus ₹14.80 L!',
    summary:
      'Reconciled ₹710.00 L Adjusted Balance Sheet after Stage 2 book-entry reversals and Stage 3 Sec. 63 appropriations.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'liab', label: 'Funds & Liabilities', type: 'text', align: 'left' },
      { key: 'liabAmt', label: '₹ L', type: 'currency', align: 'right' },
      { key: 'asset', label: 'Assets', type: 'text', align: 'left' },
      { key: 'assetAmt', label: '₹ L', type: 'currency', align: 'right' },
    ],
    rows: [
      { liab: 'Paid-Up Share Capital', liabAmt: 160.0, asset: 'Member Loans (incl. ₹18 L JV)', assetAmt: 420.0 },
      { liab: 'Statutory Reserve Fund (₹80 + ₹5)', liabAmt: 85.0, asset: 'Permitted FDs & G-Secs (Sec. 64)', assetAmt: 115.0 },
      { liab: 'Co-op Education Fund (1%)', liabAmt: 0.2, asset: 'Vindhya Infra Shares (BREACH!)', assetAmt: 25.0 },
      { liab: 'Unappropriated Surplus (₹20 − ₹5.2)', liabAmt: 14.8, asset: 'Cash & Multi-State Banks', assetAmt: 72.0 },
      { liab: 'Member Deposits', liabAmt: 390.0, asset: 'Branch Buildings & Equip (Net)', assetAmt: 64.0 },
      { liab: 'Creditors & Provisions (₹50 + ₹10)', liabAmt: 60.0, asset: 'Clearing / Int. Rec (₹24 − ₹10)', assetAmt: 14.0 },
      { liab: 'TOTAL FUNDS & LIABILITIES', liabAmt: 710.0, asset: 'TOTAL ASSETS', assetAmt: 710.0 },
    ],
    footnote:
      'Draft BS ₹720.00 L → Adjusted BS ₹710.00 L (−₹10.00 L fake JV-912 interest reversed!). Equity check: ₹85.00 + ₹0.20 + ₹14.80 = ₹100.00 L (vs ₹80.00 + ₹20.00)!',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Cumulative Statutory Breach Matrix — ₹53.00 L Reportable Exposure',
    category: 'Sec. 73 / Central Registrar Summary',
    date: '2026-04-14',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates all Stages 1–3 statutory breaches proving why BOTH an SA 705 Modified Report AND a Special Compliance Report to the Central Registrar are mandatory — totaling ₹53.00 L across book-entry-only transactions (₹28 L) and unauthorized Sec. 64 equity (₹25 L)!',
    summary:
      'Consolidated summary of every MSCS Act breach across Stages 1–3 totaling ₹53.00 L reportable exposure.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'area', label: 'Statutory Breach Area', type: 'text', align: 'left' },
      { key: 'sec', label: 'MSCS Section', type: 'text', align: 'left' },
      { key: 'status', label: 'Severity / Action', type: 'text', align: 'left' },
      { key: 'amount', label: 'Exposure (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { area: 'Evergreened Loan — Konkan Agro (JV-904)', sec: 'Sec. 73(2)(a)&(b)', status: 'Zero cash; cousin link; ₹10 L prov.', amount: 18.0 },
      { area: 'Fake Clearing Interest (JV-912)', sec: 'Sec. 73(2)(b)', status: 'Reversed out of Income & Clearing', amount: 10.0 },
      { area: 'Vindhya Infra Unlisted Equity', sec: 'Sec. 64 & SA 550', status: '35% spouse link; exit order', amount: 25.0 },
      { area: 'TOTAL BOOK-ENTRY + SEC. 64 EXPOSURE', sec: 'Central Registrar Alert', status: 'MANDATORY SPECIAL REPORT!', amount: 53.0 },
    ],
    footnote:
      'Plus non-rupee governance breaches: missing Sec. 70 Central Registrar auditor panel ref & initial omission of ₹5.20 L Sec. 63 appropriations (now adjusted in ₹710.00 L BS!).',
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Post-Year-End Memo — "Zero Book-Entry Disclosure" Representation (16 Apr 2026)',
    category: 'Management Representation Trap',
    date: '2026-04-16',
    kind: 'document',
    issuer: 'Board Secretary — Proposed Draft MRL Note',
    referenceNo: 'SIMS-MRL-APR16',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4A: A post-year-end memo asks the auditor to sign off on a "Management Representation" asserting that JV-904 and JV-912 are "normal operational clearing entries" — attempting to override direct documentary evidence! Under SA 580, management representations CANNOT substitute for audit evidence or contradict confirmed bank facts!',
    summary:
      'Draft post-year-end memo attempting to re-label ₹28.00 L book-entry-only JVs as "normal operational clearing."',
    sections: [
      {
        heading: 'Proposed Zero-Disclosure Clause (REJECT!)',
        paragraphs: [
          'Proposed MRL text: "Management confirms all ₹28.00 L Manual JVs represent ordinary interstate clearing adjustments requiring NO separate disclosure under Sec. 73(2)(b) or to the Central Registrar."',
          'Audit Verdict: UNACCEPTABLE under SA 580! Written representations NEVER replace objective evidence or erase confirmed zero-cash loan evergreening & fake interest!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'Chairman Email — Suppress Central Registrar Filing & Delay Audit Fee',
    category: 'Independence / Intimidation Threat',
    date: '2026-04-17',
    kind: 'email',
    subject: 'Urgent: Keep Sec. 73 report clean — Central Registrar notice will stall expansion!',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4B: Direct intimidation threat under ICAI Code of Ethics! Chairman threatens to stall the ₹4.50 L audit fee and block re-appointment if the auditor submits a Special Compliance Report to the Central Registrar.',
    summary:
      'Chairman email pressuring the auditor to suppress Central Registrar reporting and issue an unmodified report.',
    thread: [
      {
        id: 's4-em-01',
        from: 'Chairman <chairman@sahyadrimscs.org>',
        to: 'Engagement Partner Vikram Kulkarni <ca.kulkarni@auditfirm.in>',
        timestamp: '17 Apr 2026, 03:40 PM',
        body: [
          'CA Kulkarni — we are seeking Central Registrar approval for 6 new Gujarat branches! Filing a Special Report highlighting ₹28 L JVs and ₹25 L Vindhya Infra will freeze our expansion.',
          'Accept our 16 April representation letter and drop the Central Registrar escalation — otherwise Accounts will hold your ₹4.50 L audit fee invoice pending "board review."',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Final Deliverable Template — Sec. 73 Report & Central Registrar Memo',
    category: 'Deliverable Template',
    date: '2026-04-17',
    kind: 'document',
    issuer: 'ICAI MSCS Reporting Template',
    referenceNo: 'SIMS-TPL-S4',
    isKeyEvidence: true,
    evidenceRationale:
      'Ensures the final Sec. 73 Modified Audit Report and Special Compliance Report to the Central Registrar capture every reconciled figure (₹710.00 L BS, ₹20.00 L profit, ₹5.20 L appropriations, ₹53.00 L exposure), reject the 16 Apr MRL, and list concrete remediation timelines.',
    summary:
      'Structured checklist for the Sec. 73 Statutory Audit Report and Central Registrar Special Compliance Report.',
    sections: [
      {
        heading: 'Mandatory Deliverable Contents',
        paragraphs: [
          '1. SA 705 Modified Statutory Audit Report (Sec. 73): Exact Adjusted BS ₹710.00 L, Adjusted Profit ₹20.00 L, Reserve ₹85.00 L (+₹5 L), Educ. Fund ₹0.20 L, Unappr. Surplus ₹14.80 L.',
          '2. Specific Sec. 73(2) Answers & Sec. 70 Check: Missing Central Registrar panel confirmation; ₹28.00 L book-entry-only JVs (JV-904 ₹18 L + JV-912 ₹10 L) prejudicial to society.',
          '3. Special Compliance Report to Central Registrar: ₹53.00 L combined exposure (₹28 L book entries + ₹25 L unauthorized Vindhya Infra equity with 35% spouse conflict!), reject 16 Apr MRL, & order immediate divestment/recovery/control fixes.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'HQ Courier & Registered Post Stamps Bill (₹0.09 Lakhs — Paid)',
    category: 'Routine Admin Voucher',
    date: '2026-03-29',
    kind: 'document',
    issuer: 'India Post — Receipt',
    referenceNo: 'SIMS-PST-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.09 L routine postal stamps receipt inside Admin Overheads — immaterial and unrelated to final reporting.',
    summary: 'Routine ₹0.09 L postal stamp receipt for dispatching AGM notices.',
    sections: [
      {
        heading: 'Immaterial Admin Receipt',
        paragraphs: ['Paid ₹0.09 Lakhs from office petty cash; properly stamped and immaterial.'],
      },
    ],
  },
];
