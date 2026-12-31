import type { CaseExhibit } from '../types';

export const ENT_GOVT_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1–2 Audit Bridge — Withheld Works Bills & Stores Verification',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-08',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1–S2 → S3)',
    referenceNo: 'DRI-WP-S2-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Chains Stage 2’s reclassification (True Revenue ₹710.00 L = +₹10.00 L excess; Capital pre-S3 = ₹480.00 L) directly into Stage 3’s search for withheld March Capital Works bills and C&AG Sec. 17 Stores physical verification.',
    summary:
      'Stage 1–2 bridge launching Stage 3 withheld Capital Works bill vouching and physical Stores inspection.',
    sections: [
      {
        heading: 'Progressive Carry-Over Into Stage 3',
        paragraphs: [
          'Confirmed Stage 2 figures: True Revenue Exp = ₹710.00 L (₹10.00 L EXCESS over ₹700.00 L grant!); True Capital (pre-S3) = ₹480.00 L; plus ₹32.00 L solo IT sanction & ₹18.00 L March-Rush/propriety breaches.',
          'Stage 3 tests: (1) Drawer/pending Measurement Books (MBs) for unrecorded certified Capital Works bills; (2) Mandatory C&AG Sec. 17 physical verification of ₹90.00 L Departmental Stores & Stock (unverified for 3 years!).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Withheld Certified Bill — Shanti Nagar Feeder Canal (₹45.00 L in Drawer!)',
    category: 'Excess Over Grant & Cut-Off (Core Twist)',
    date: '2026-03-24',
    kind: 'document',
    issuer: 'Executive Engineer — Division II Measurement Book #MB-118',
    referenceNo: 'DRI-MB-118',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3A (Core Twist Escalation): Certified work of ₹45.00 L was physically completed and entered in MB-118 on 24 March 2026, yet the contractor invoice was deliberately held inside the Accounts Clerk’s drawer so Capital looked "under grant" at ₹480 L! Recording it raises True Capital to ₹525.00 L (+₹25.00 L Capital Excess!).',
    summary:
      'Signed Measurement Book proving ₹45.00 L of completed Capital Works deliberately withheld from year-end accounts.',
    sections: [
      {
        heading: 'Measurement Book & Held-Invoice Memo',
        paragraphs: [
          'Work: Shanti Nagar Feeder Canal Lining (Capital Section). Measurement Book #MB-118 signed by Executive Engineer on 24 March 2026: Verified Bill = ₹45.00 Lakhs.',
          'Handwritten sticky note attached to invoice in drawer: "HOLD UNTIL 2 APRIL 2026 — otherwise Capital Grant ₹500 L overflows!" Accounting entry omitted: Dr. Capital Works ₹45.00 L / Cr. Unpaid Works Bills Payable ₹45.00 L.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Physical Stores Verification — ₹14.00 L Rusted Gates & Damaged Cement (Sec. 17)',
    category: 'Stores & Stock Audit',
    date: '2026-04-09',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3B: C&AG Act Sec. 17 physical verification (first count in 3 years!) reveals ₹14.00 L of rusted steel sluice gates (₹9.50 L) and moisture-hardened cement bags (₹4.50 L) unfit for irrigation use! Usable Stores drops ₹90.00 → ₹76.00 L, creating a ₹14.00 L Obsolete Stores Loss.',
    summary:
      'Physical stock-taking schedule isolating ₹14.00 L of unusable, rusted, and expired inventory inside ₹90.00 L book stores.',
    unitNote: 'Amounts in ₹ Lakhs (book balance ₹90.00 L across Central Irrigation Yard).',
    columns: [
      { key: 'item', label: 'Store Category', type: 'text', align: 'left' },
      { key: 'condition', label: 'Physical Condition', type: 'text', align: 'left' },
      { key: 'book', label: 'Book (₹ L)', type: 'currency', align: 'right' },
      { key: 'usable', label: 'Usable (₹ L)', type: 'currency', align: 'right' },
      { key: 'loss', label: 'Obsolete Loss (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { item: 'Steel Sluice Gates (2021 Lot)', condition: 'Severely rusted; open-air', book: 28.0, usable: 18.5, loss: 9.5 },
      { item: 'OPC Cement Bags (2023 Stock)', condition: 'Hardened / moisture-damaged', book: 14.0, usable: 9.5, loss: 4.5 },
      { item: 'HDPE Pipes, Valves & Spares', condition: 'Sound & properly racked', book: 48.0, usable: 48.0, loss: 0.0 },
      { item: 'TOTAL DEPARTMENTAL STORES', condition: 'Unverified for 3 yrs!', book: 90.0, usable: 76.0, loss: 14.0 },
    ],
    footnote:
      'Journal Entry: Dr. Obsolete Stores Loss ₹14.00 L / Cr. Departmental Stores & Stock ₹14.00 L → Adjusted Usable Stores = ₹76.00 L!',
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'True Appropriation Summary — ₹35.00 L Net Excess Over Total Grant!',
    category: 'Appropriation Audit Summary',
    date: '2026-04-10',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Synthesizes Stage 2’s ₹25 L Revenue shift and Stage 3’s ₹45 L withheld Capital Works bill into the complete Demand No. 42 Appropriation Summary — exposing BOTH a ₹10.00 L Revenue Excess AND a ₹25.00 L Capital Excess = ₹35.00 L Net Excess Over Grant requiring Art. 205 PAC Regularisation!',
    summary:
      'Final Appropriation Audit reconciliation comparing Voted Grants (₹1,200 L) against True Expenditure (₹1,235 L).',
    unitNote: 'Amounts in ₹ Lakhs — Demand No. 42 (FY 2025–26).',
    columns: [
      { key: 'section', label: 'Grant Section', type: 'text', align: 'left' },
      { key: 'voted', label: 'Voted Grant (₹ L)', type: 'currency', align: 'right' },
      { key: 'draft', label: 'Draft Exp (₹ L)', type: 'currency', align: 'right' },
      { key: 'trueExp', label: 'True Exp (₹ L)', type: 'currency', align: 'right' },
      { key: 'variance', label: 'Excess (+) / Saving (−)', type: 'currency', align: 'right' },
    ],
    rows: [
      { section: 'Revenue Section (+₹25 L reclass)', voted: 700.0, draft: 685.0, trueExp: 710.0, variance: 10.0 },
      { section: 'Capital Section (−₹25 L + ₹45 L MB)', voted: 500.0, draft: 505.0, trueExp: 525.0, variance: 25.0 },
      { section: 'TOTAL DEMAND NO. 42', voted: 1200.0, draft: 1190.0, trueExp: 1235.0, variance: 35.0 },
    ],
    footnote:
      'Note: Obsolete Stores Loss (₹14.00 L) is an asset write-down observation reported separately under C&AG Sec. 17 — it does NOT alter cash/grant appropriation expenditure (₹1,235.00 L). Excess of ₹35.00 L MUST go to PAC for Art. 205 regularisation!',
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'C&AG Act Sec. 17 (Stores) & Constitution Art. 205 (Excess Grants)',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Office of C&AG — Appropriation & Stores Manual',
    referenceNo: 'CAG-APPR-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes statutory duties: Sec. 17 mandates physical verification and loss write-off disclosure for government stores; Art. 205 (and Art. 115 for Union) requires ALL Excess Over Voted Grants to be examined by the Public Accounts Committee (PAC) and regularised by the Legislature.',
    summary:
      'Legal extract summarizing C&AG Sec. 17 stores audit rules and Art. 205 Excess Grant regularisation.',
    sections: [
      {
        heading: 'Core Statutory Rules',
        paragraphs: [
          '• Excess Over Grant (Art. 205 / Art. 115): Any expenditure exceeding the Voted Grant — in Revenue OR Capital separately — requires mandatory reporting to the Legislature and PAC regularisation.',
          '• Cut-Off Integrity: Withholding signed MB bills to show artificial savings violates Appropriation Audit accuracy.',
          '• Stores & Stock (C&AG Sec. 17): Annual physical verification, open-air rust prevention, and prompt write-off / responsibility fixing for obsolete inventory are mandatory.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'GeM Procurement Invoice — 200m PVC Irrigation Pipes (₹3.40 L — Verified)',
    category: 'Valid Stores Receipt',
    date: '2026-01-19',
    kind: 'document',
    issuer: 'GeM Portal Order #GEM-4410',
    referenceNo: 'DRI-GEM-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ₹3.40 L standard GeM purchase of PVC pipes received in good condition, entered in the Stock Register, and physically verified intact inside the ₹48.00 L sound HDPE/pipe lot.',
    summary: 'Clean GeM invoice for PVC pipes verified physically in the Central Irrigation Yard.',
    sections: [
      {
        heading: 'Verified GeM Stores Receipt',
        paragraphs: ['Order #GEM-4410: ₹3.40 Lakhs; 200m PVC pipes delivered, inspected, and accounted cleanly in Stock Register (included in sound ₹48.00 L lot).'],
      },
    ],
  },
];
