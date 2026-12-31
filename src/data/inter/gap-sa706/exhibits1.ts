import type { CaseExhibit } from '../types';

export const GAP_SA706_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Extracts from Draft Financial Statements & Notes (31 March 2026)',
    category: 'Financial Statements & Notes',
    date: '2026-05-09',
    kind: 'document',
    issuer: 'Finance & Accounts Department — Konark Marine Logistics Listed Ltd.',
    referenceNo: 'KML-FS-FY26-EX01',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes Revenue ₹32,000.00 L, Draft PBT ₹1,200.00 L, Materiality (OM ₹60.00 L), complete Note 7 Fleet PPE (₹14,200.00 L), complete Note 29 Paradip Cyclone (₹18.00 L net FY27 impact), routine Note 31 Loan/CSR, AND Note 22 claiming #CUS-VIZ-2026-19 is under dispute with zero provision.',
    summary:
      'Draft FY 2025–26 Statement of Profit & Loss, materiality benchmarks, and Notes 7, 22, 29, and 31.',
    sections: [
      {
        heading: '1. Draft P&L Summary & Engagement Materiality (in ₹ Lakhs)',
        paragraphs: [
          'Revenue from Operations: ₹32,000.00 L (FY 2024–25 comparative: ₹28,500.00 L) | Total Expenses (incl. ₹18.40 L tugboat fuel EX-07 & ₹1.80 L AGM e-voting EX-08): ₹30,800.00 L | Draft Profit Before Tax (PBT): ₹1,200.00 Lakhs.',
          'Engagement Materiality (Firm Methodology): Overall Materiality (5% of Draft PBT) = ₹60.00 L | Performance Materiality (75% OM) = ₹45.00 L | Clearly Trivial Threshold (5% OM) = ₹3.00 L.',
        ],
      },
      {
        heading: '2. Note 7 — Coastal Fleet PPE Valuation & Useful Life (₹14,200.00 L)',
        paragraphs: [
          'Six coastal container vessels carried at ₹14,200.00 Lakhs are tested annually using discounted cash-flow models with unobservable freight-rate and dry-docking curves. A ±100 bps discount-rate shift alters recoverable value by −₹84.00 L / +₹76.00 L (> OM ₹60.00 L). Sensitivity is accurately disclosed in Note 7; auditor’s valuation specialist confirmed carrying value is reasonable.',
        ],
      },
      {
        heading: '3. Note 22 — Provisions & Customs Contingency (#CUS-VIZ-2026-19)',
        paragraphs: [
          'Recorded Provisions as at 31 March 2026 comprise solely ₹5.00 Lakhs for routine port municipal cess. Management disclosure states: "A customs duty & penalty order (#CUS-VIZ-2026-19) aggregating ₹85.00 Lakhs remains under appellate contest; management considers outflow improbable and recorded ₹0.00 Lakhs provision."',
        ],
      },
      {
        heading: '4. Note 29 (Paradip Cyclone) & Note 31 (Routine Credit Line & CSR)',
        paragraphs: [
          'Note 29 (Subsequent Event): On 14 April 2026, a severe coastal cyclone damaged gantry switchgear at Paradip Terminal, causing ₹92.00 Lakhs gross equipment damage. On 02 May 2026, the insurer issued a binding claim acceptance letter settling ₹74.00 Lakhs, leaving a net uninsured non-adjusting loss of ₹18.00 Lakhs recognisable in FY 2026–27. Terminal berths resumed operations on 22 April 2026.',
          'Note 31 (Routine Borrowing & CSR): Summarises a standard ₹40.00 Lakhs unsecured inter-corporate overdraft renewed at 9.50% arm’s-length terms (below PM ₹45.00 L) and ₹2.40 Lakhs statutory CSR contribution (< CTT ₹3.00 L), audited in 2 hours with zero exceptions.',
        ],
      },
    ],
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Candidate Reporting Matters Triage Register (MAT-01 to MAT-05)',
    category: 'Audit Reporting Schedule',
    date: '2026-05-11',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 1 of the hidden twist alongside EX-03: lists all five candidate matters (including MAT-01 prior-year audit by S.K. Rao & Co. which is absent from FS notes, MAT-03 KAM, MAT-04 open customs order, and MAT-05 routine Note 31 belonging in NEITHER EOM nor OM).',
    summary:
      'Audit Manager’s working register of five reporting items submitted for SA 706 classification prior to locking the Independent Auditor’s Report.',
    unitNote: 'Amounts in ₹ Lakhs. Overall Materiality = ₹60.00 L | PM = ₹45.00 L | CTT = ₹3.00 L.',
    columns: [
      { key: 'matterCode', label: 'Ref', type: 'text', align: 'left' },
      { key: 'matterTitle', label: 'Matter Summary', type: 'text', align: 'left', filterable: true },
      { key: 'fsNoteRef', label: 'Disclosed in FS Note?', type: 'text', align: 'left' },
      { key: 'amountLakhs', label: 'Exposure (₹ L)', type: 'currency', align: 'right' },
      { key: 'auditHours', label: 'Audit Hrs', type: 'number', align: 'right' },
      { key: 'fieldworkNote', label: 'Neutral Audit Status', type: 'text', align: 'left' },
    ],
    rows: [
      {
        matterCode: 'MAT-01',
        matterTitle: 'FY 2024–25 Comparatives Audited by Predecessor (S.K. Rao & Co.)',
        fsNoteRef: 'None (Covers Audit History)',
        amountLakhs: 28500.0,
        auditHours: 4,
        fieldworkNote:
          'Predecessor S.K. Rao & Co. issued an Unmodified Opinion dated 18 May 2025 on FY 2024–25 FS (Rev ₹28,500 L; PAT ₹960 L). Not an FS note.',
      },
      {
        matterCode: 'MAT-02',
        matterTitle: '14 Apr 2026 Paradip Berth Cyclone (Gross ₹92 L; Insurer ₹74 L)',
        fsNoteRef: 'Note 29 (Disclosed Properly)',
        amountLakhs: 18.0,
        auditHours: 3,
        fieldworkNote:
          'Non-adjusting event verified in 3 hrs (insurer acceptance ₹74 L on file); non-KAM, fundamental to users’ understanding.',
      },
      {
        matterCode: 'MAT-03',
        matterTitle: 'Coastal Fleet PPE Impairment Model Sensitivity (±100 bps)',
        fsNoteRef: 'Note 7 (Disclosed Properly)',
        amountLakhs: 14200.0,
        auditHours: 52,
        fieldworkNote:
          'High estimation uncertainty (±₹84 L / +₹76 L > OM); required auditor valuation specialist & most significant auditor attention.',
      },
      {
        matterCode: 'MAT-04',
        matterTitle: 'Customs Order #CUS-VIZ-2026-19 (Note 22 vs Legal File EX-04)',
        fsNoteRef: 'Note 22 (₹0.00 L Booked)',
        amountLakhs: 85.0,
        auditHours: 16,
        fieldworkNote:
          'Note 22 states order is stayed/contested; cross-check against EX-04 Customs Tribunal Order required before sign-off.',
      },
      {
        matterCode: 'MAT-05',
        matterTitle: 'Routine Unsecured Overdraft Renewal & Annual CSR Spend',
        fsNoteRef: 'Note 31 (Standard Note)',
        amountLakhs: 40.0,
        auditHours: 2,
        fieldworkNote:
          'Arm’s-length 9.5% credit line (< PM ₹45 L) & ₹2.40 L CSR (< CTT); zero risk, zero error, routine compliance note.',
      },
    ],
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Associate Draft Independent Auditor’s Report V1 (Flawed SA 706 Placement)',
    category: 'Draft Audit Report',
    date: '2026-05-12',
    kind: 'document',
    issuer: 'Audit Associate Draft — Engagement Team',
    referenceNo: 'WP-KML-RPT-V1',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 2 of the hidden twist alongside EX-02: Draft V1 dumps MAT-02 (Note 29), MAT-03 (KAM Note 7), MAT-04 (misstated Note 22), AND MAT-05 (routine Note 31 belonging in neither EOM nor OM) into EOM, drops the mandatory "opinion is not modified" line, and omits the MAT-01 Other Matter paragraph.',
    summary:
      'Preliminary Draft Independent Auditor’s Report V1 containing multiple SA 706 classification, omission, and wording violations.',
    sections: [
      {
        heading: 'Opinion & Emphasis of Matter (Associate Draft V1)',
        paragraphs: [
          'Opinion: In our opinion, the financial statements give a true and fair view in conformity with GAAP [Unmodified].',
          'Emphasis of Matter (Draft V1): We draw attention to: (a) Note 29 regarding the 14 April 2026 Paradip cyclone; (b) Note 7 regarding Coastal Fleet PPE DCF valuation sensitivity (already reported in Key Audit Matters); (c) Note 22 regarding Customs Penalty Order #CUS-VIZ-2026-19; and (d) Note 31 regarding the routine ₹40.00 L overdraft and ₹2.40 L CSR expenditure.',
          '[Associate Note: Omitted "Our opinion is not modified in respect of this matter" per CFO request, and completely omitted any Other Matter section for FY 2024–25 predecessor auditor S.K. Rao & Co.]',
        ],
      },
    ],
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Customs Tribunal Final Order (#CUS-VIZ-2026-19) & Treasury Payment Schedule',
    category: 'Legal & Treasury Evidence',
    date: '2026-05-05',
    kind: 'document',
    issuer: 'Chief Legal Counsel & Treasury Desk — Konark Marine Logistics Listed Ltd.',
    referenceNo: 'KML-LEG-CUS-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Note 22 in EX-01 is materially misstated: the Customs Tribunal dismissed Konark’s appeal on 20 March 2026 confirming ₹72.00 L duty + ₹13.00 L penalty = ₹85.00 L (> OM ₹60.00 L), and management approved payment on 28 March 2026—disqualifying MAT-04 from SA 706 EOM/OM and requiring an SA 705 Qualified Opinion.',
    summary:
      'Certified appellate dismissal order for #CUS-VIZ-2026-19 and management-approved cash settlement schedule.',
    sections: [
      {
        heading: '1. Customs, Excise & Service Tax Appellate Dismissal (20 March 2026)',
        paragraphs: [
          'By Final Order #CUS-VIZ-2026-19 dated 20 March 2026, the Appellate Tribunal dismissed Konark Marine Logistics’ appeal on container spares import classification, confirming ₹72.00 Lakhs principal customs duty plus ₹13.00 Lakhs mandatory penalty—totalling ₹85.00 Lakhs enforceable liability.',
          'Board Legal Memo dated 28 March 2026 resolved NOT to file any higher writ petition and authorised Treasury to remit the full ₹85.00 Lakhs in two tranches before 30 June 2026 (whereas Note 22 still records ₹0.00 L for this order).',
        ],
      },
    ],
  },
];
