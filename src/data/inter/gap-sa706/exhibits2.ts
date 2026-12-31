import type { CaseExhibit } from '../types';

export const GAP_SA706_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Email Thread: CFO Pushback on EOM Overload, Non-Modification Line & Predecessor OM',
    category: 'Client Correspondence',
    date: '2026-05-14',
    kind: 'email',
    subject: 'RE: Konark Marine FY26 Draft Report V1 — Emphasis of Matter & Other Matter Edits',
    isKeyEvidence: true,
    evidenceRationale:
      'Captures both CFO pushbacks violating SA 706: (1) asking to hide unprovided #CUS-VIZ-2026-19 (₹85.00 L) and Note 31 inside Emphasis of Matter without modifying the opinion and to delete "Our opinion is not modified", and (2) asking to drop or merge predecessor auditor S.K. Rao & Co. out of Other Matter.',
    summary:
      'Pre-sign-off email chain between CFO Raghuveer Patnaik and Engagement Partner Engagement Partner Arvind Nair requesting non-compliant EOM and OM edits.',
    thread: [
      {
        id: 'em-01',
        from: 'Raghuveer Patnaik, CFO <r.patnaik@konarkmarine.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '14 May 2026 · 10:10 AM',
        body: [
          'Dear Arvind,',
          'We reviewed Draft Report V1 with our Audit Committee Chair ahead of final sign-off:',
          'First, please keep Customs Order #CUS-VIZ-2026-19 (₹85.00 L) and Note 31 inside Emphasis of Matter so we do not book a ₹85.00 L charge cutting Draft PBT from ₹1,200.00 L to ₹1,115.00 L or face a Qualified Opinion. While adjusting EOM, please remove the sentence "Our opinion is not modified in respect of this matter"—our investors read that wording as overly legalistic.',
          'Second, please delete the standalone Other Matter paragraph mentioning predecessor auditor S.K. Rao & Co. for FY 2024–25 comparatives—or fold a quick line about them into Emphasis of Matter so our report does not carry an extra Other Matter heading.',
        ],
      },
      {
        id: 'em-02',
        from: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        to: 'Audit Senior <audit.desk@deshmukhca.example>',
        timestamp: '14 May 2026 · 11:00 AM',
        body: [
          'Audit every single point in Raghuveer’s email and Draft Report V1 against SA 706, SA 710, SA 701, and SA 705 before our sign-off call.',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'SA 706 Technical Criteria, EOM vs OM Distinction & TCWG Checklist',
    category: 'Auditing Standards Reference',
    date: '2026-05-10',
    kind: 'document',
    issuer: 'Technical Standards Desk — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-SA706-CHK-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Summarises black-letter SA 706 rules separating Emphasis of Matter, Other Matter, Key Audit Matters (SA 701), and Modified Opinions (SA 705), plus SA 710 predecessor auditor OM phrasing and mandatory prior TCWG communication.',
    summary:
      'Technical reference sheet outlining cumulative rules for EOM vs OM placement, prohibited overlaps, mandatory sentences, and TCWG communication.',
    sections: [
      {
        heading: '1. Emphasis of Matter (EOM) vs Other Matter (OM) Core Criteria',
        paragraphs: [
          'Emphasis of Matter (SA 706): Draws attention to a matter ALREADY appropriately presented or disclosed in the financial statements that is fundamental to users’ understanding. Cumulative conditions: (1) auditor is NOT required to modify under SA 705, (2) matter is NOT a KAM under SA 701, and (3) paragraph MUST explicitly state "Our opinion is not modified in respect of this matter." Routine immaterial notes (Note 31) dilute EOM and belong in neither EOM nor OM.',
          'Other Matter (SA 706 + SA 710): Refers to a matter OTHER THAN those presented/disclosed in the financial statements that is relevant to users’ understanding of the audit, auditor’s responsibilities, or auditor’s report—including stating that prior-period financial statements were audited by a predecessor auditor, type of opinion, and date of that report.',
        ],
      },
      {
        heading: '2. Communication With TCWG & Widespread Overuse Warning',
        paragraphs: [
          'SA 706 warns that widespread use of Emphasis of Matter paragraphs diminishes communication effectiveness. Always communicate the expectation of including an EOM or OM paragraph—and its proposed wording—with Those Charged With Governance (TCWG).',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Visakhapatnam Port Tugboat Fuel & Berth Usage Schedule (FY 2025–26)',
    category: 'Routine Working Paper',
    date: '2026-04-23',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant / clean distractor: reconciles ₹18.40 L marine diesel & berth pilotage vouchers to EX-02 Total Expenses with zero audit exceptions or reporting significance.',
    summary:
      'Quarterly marine diesel oil (MDO) and port berth usage log for Visakhapatnam coastal feeder operations.',
    unitNote: 'Amounts in ₹ Lakhs. Included in EX-01 Total Expenses (₹30,800.00 L).',
    columns: [
      { key: 'quarter', label: 'Period', type: 'text', align: 'left' },
      { key: 'fuelLakhs', label: 'MDO & Pilotage (₹ L)', type: 'currency', align: 'right' },
      { key: 'vouchingNote', label: 'Vouching Outcome', type: 'text', align: 'left' },
    ],
    rows: [
      {
        quarter: 'Q1–Q4 FY 2025–26',
        fuelLakhs: 18.4,
        vouchingNote: '100% bunkering receipts and Visakhapatnam Port Trust invoices verified; 0 exceptions.',
      },
    ],
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Shareholder AGM E-Voting Service Provider Appointment Memo',
    category: 'Routine Corporate Memo',
    date: '2026-04-16',
    kind: 'document',
    issuer: 'Company Secretarial Desk — Konark Marine Logistics Listed Ltd.',
    referenceNo: 'KML-SEC-2026-08',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: documents a ₹1.80 L routine annual e-voting agency engagement (< CTT ₹3.00 L) with zero audit reporting impact.',
    summary:
      'Internal secretarial note confirming depository e-voting vendor renewal for August 2026 Annual General Meeting.',
    sections: [
      {
        heading: '1. Routine AGM E-Voting Contract',
        paragraphs: [
          'Renewed annual e-voting platform service contract with Central E-Poll Services at a fee of ₹1.80 Lakhs (< Clearly Trivial Threshold ₹3.00 L), fully accrued inside EX-01 Expenses.',
        ],
      },
    ],
  },
];
