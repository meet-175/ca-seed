import type { CaseExhibit } from '../types';

export const ENT_GOVT_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Adjusted Outlay & Trial Balance — 31 March 2026 (₹1,445.00 L Exact!)',
    category: 'Final Reconciled Accounts',
    date: '2026-04-16',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates all Stages 1–3 adjustments into the exact ₹1,445.00 L Adjusted Trial Balance (Dr. = Cr. exact!): ₹25 L Rev→Cap shift reversed, ₹45 L withheld MB-118 accrued (Unpaid Works Bills Payable ₹45 L), and ₹14 L obsolete stores separated (Usable Stores ₹90 → ₹76.00 L)!',
    summary:
      'Exact ₹1,445.00 L Adjusted Trial Balance & Outlay Ledger reconciling every Stage 1–3 correction.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'drHead', label: 'Debit Head (Outlay & Assets)', type: 'text', align: 'left' },
      { key: 'drAmt', label: 'Dr (₹ L)', type: 'currency', align: 'right' },
      { key: 'crHead', label: 'Credit Head (Grants & Liab.)', type: 'text', align: 'left' },
      { key: 'crAmt', label: 'Cr (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { drHead: 'True Capital Works (₹505−₹25+₹45)', drAmt: 525.0, crHead: 'Voted Grant — Revenue', crAmt: 700.0 },
      { drHead: 'True Revenue Exp (₹685+₹25)', drAmt: 710.0, crHead: 'Voted Grant — Capital', crAmt: 500.0 },
      { drHead: 'Obsolete Stores Loss (Sec. 17)', drAmt: 14.0, crHead: 'Govt. Opening Capital / Equity', crAmt: 145.0 },
      { drHead: 'Usable Stores (₹90−₹14)', drAmt: 76.0, crHead: 'Retention & EMD Deposits', crAmt: 55.0 },
      { drHead: 'Cash / Imprest (₹20) + Remit (₹100)', drAmt: 120.0, crHead: 'Unpaid Works Bills Payable (New!)', crAmt: 45.0 },
      { drHead: 'TOTAL ADJUSTED DEBITS', drAmt: 1445.0, crHead: 'TOTAL ADJUSTED CREDITS', crAmt: 1445.0 },
    ],
    footnote:
      'Draft TB ₹1,400.00 L + ₹45.00 L accrued MB-118 bill = ₹1,445.00 L exact! Appropriation Outlay = ₹710 + ₹525 = ₹1,235.00 L vs ₹1,200.00 L Grant = ₹35.00 L Net Excess!',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'C&AG Inspection Report (IR) Findings Matrix — All 5 Quantified Paras',
    category: 'Audit Observations Schedule',
    date: '2026-04-16',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates every distinct Inspection Report para into one clean schedule for PAC / Principal Accountant General tabling — covering sanction breach (₹32 L), propriety/March-Rush (₹18 L), illegal re-appropriation (₹25 L), Art. 205 net excess (₹35 L), and Sec. 17 obsolete stores (₹14 L).',
    summary:
      'Master Inspection Report matrix listing all five non-overlapping statutory paras and recommended actions.',
    unitNote: 'Amounts in ₹ Lakhs (note: categories reflect distinct legal breaches — do NOT double-count ₹25 L shift into ₹35 L excess!).',
    columns: [
      { key: 'para', label: 'Draft IR Para', type: 'text', align: 'left' },
      { key: 'finding', label: 'Core Statutory Breach', type: 'text', align: 'left' },
      { key: 'authority', label: 'Action Required', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { para: 'Para 1 — Unauthorized Sanction', finding: 'Solo IT sanction > ₹20 L DFPR cap', authority: 'Fix accountability / Finance review', amount: 32.0 },
      { para: 'Para 2 — Propriety & March Rush', finding: '₹10 L PSU parking + ₹8 L SUV/VIP tent', authority: 'Recover / surrender & censure', amount: 18.0 },
      { para: 'Para 3 — Illegal Re-Appropriation', finding: 'Revenue bills parked inside Capital', authority: 'Enforce watertight head controls', amount: 25.0 },
      { para: 'Para 4 — Excess Over Grant', finding: '₹10 L Rev + ₹25 L Cap (MB-118)', authority: 'PAC Art. 205 regularisation!', amount: 35.0 },
      { para: 'Para 5 — Obsolete Stores Loss', finding: 'Rusted gates & cement (3 yrs unverified)', authority: 'Write-off & custody inquiry', amount: 14.0 },
    ],
    footnote:
      'Total financial governance exposure across distinct paras; PAC Excess-Regularisation Schedule strictly quantifies ₹35.00 Lakhs net excess (₹1,235 − ₹1,200 L)!',
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Post-Year-End Memo — "Ex-Post-Facto Sanction & Hold Bills Till April" (18 Apr 2026)',
    category: 'Retrospective Cure Attempt',
    date: '2026-04-18',
    kind: 'document',
    issuer: 'Directorate Admin Branch — File Note #ADM-1804',
    referenceNo: 'DRI-MEMO-APR18',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4A: A post-year-end internal file note tries to retroactively bless the ₹32 L solo IT sanction "subject to Finance Dept. noting" and keep the ₹45 L MB-118 bill in FY 2026–27 — MUST be rejected! Post-facto wishes cannot erase FY 2025–26 breaches or conceal Art. 205 Excess Grants.',
    summary:
      '18 April 2026 file note seeking retrospective approval for ₹32 L sanction and deferral of ₹45 L MB-118 bill.',
    sections: [
      {
        heading: 'Proposed Retrospective Regularization (REJECT!)',
        paragraphs: [
          'Text: "(a) ₹32.00 L IT sanction deemed approved ex-post-facto pending Finance Dept. reply; (b) ₹45.00 L Shanti Nagar Canal bill to be formally logged on 20 April 2026 to keep FY 2025–26 within ₹1,200 L Grant."',
          'Audit Verdict: VOID! Internal department notes cannot grant retrospective DFPR sanction above ₹20 L or erase a constitutional Art. 205 Excess Over Grant!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'Director Email — Drop Excess Grant & Propriety Paras Before Assembly Session',
    category: 'Independence / Political Pressure',
    date: '2026-04-19',
    kind: 'email',
    subject: 'Urgent: Convert Draft IR paras into internal advisory memo before Assembly session!',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4B: Direct intimidation/pressure urging the audit team to suppress formal C&AG Inspection Report paras (₹35 L excess, ₹32 L solo sanction, ₹18 L propriety/March-Rush) ahead of the State Assembly session!',
    summary:
      'Email from the Director asking the audit team to drop formal excess and propriety paras ahead of the Assembly session.',
    thread: [
      {
        id: 's4-em-01',
        from: 'Director <director@ruralirrigation.gov.in>',
        to: 'Audit Officer Engagement Partner Pradeep Nair <cag.team@audit.gov.in>',
        timestamp: '19 Apr 2026, 05:45 PM',
        body: [
          'Engagement Partner Pradeep — the Monsoon Assembly session starts in three weeks! Putting ₹35 L excess over grant, ₹32 L solo IT sanction, and the ₹8 L SUV/VIP tent into a formal Inspection Report will cause huge embarrassment for the Ministry.',
          'Please downgrade everything to an off-the-record internal advisory note and certify Demand No. 42 as "clean and within grant."',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Final Deliverable Template — C&AG Draft Audit Observations & Inspection Report (IR)',
    category: 'Deliverable Template',
    date: '2026-04-19',
    kind: 'document',
    issuer: 'Office of the Principal Accountant General (Audit)',
    referenceNo: 'CAG-IR-TPL-S4',
    isKeyEvidence: true,
    evidenceRationale:
      'Specifies the mandatory C&AG final report deliverable: formal Draft Audit Observations & Inspection Report (IR) incorporating Part-I (Overview & ₹1,445 L Adjusted Ledger), Part-II (5 quantified paras), and the Art. 205 PAC Excess-Regularisation Schedule (₹35.00 L).',
    summary:
      'Standard format for issuing the C&AG Inspection Report and Art. 205 PAC Excess-Regularisation Schedule.',
    sections: [
      {
        heading: 'Mandatory Final Deliverable Sections',
        paragraphs: [
          '• Part-I: Demand No. 42 Overview, Adjusted Outlay Ledger (₹1,445.00 L Dr. = Cr.), and Usable Stores (₹76.00 L).',
          '• Part-II A (Major Paras): ₹32 L solo sanction, ₹18 L propriety/March-Rush, ₹25 L illegal re-appropriation, ₹35 L Excess Over Grant, and ₹14 L obsolete stores.',
          '• Annexure — PAC Excess-Regularisation Schedule (Art. 205): Revenue +₹10.00 L & Capital +₹25.00 L = ₹35.00 L.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Petty Cash Office Tea & Biscuits Voucher (₹0.18 L — Routine Imprest)',
    category: 'Immaterial Routine Voucher',
    date: '2026-03-30',
    kind: 'document',
    issuer: 'HQ Cashier — Imprest Register',
    referenceNo: 'DRI-IMP-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.18 L (₹18,000) routine annual office tea & refreshment voucher properly signed within the HQ Cashier’s approved imprest ceiling.',
    summary: 'Clean immaterial imprest voucher for routine office tea and biscuits.',
    sections: [
      {
        heading: 'Immaterial Clean Voucher',
        paragraphs: ['Annual HQ tea/refreshment imprest = ₹0.18 L — signed receipts attached, within approved ₹0.50 L imprest limit.'],
      },
    ],
  },
];
