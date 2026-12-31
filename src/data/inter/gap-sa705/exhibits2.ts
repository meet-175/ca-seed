import type { CaseExhibit } from '../types';

export const GAP_SA705_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Email Thread: CFO & MD Pushback on Pervasiveness, Qualified vs Disclaimer Opinion',
    category: 'Client Correspondence',
    date: '2026-05-11',
    kind: 'email',
    subject: 'RE: FY 2025–26 Audit Differences — Request for Qualified or Disclaimer Opinion',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents both management pushbacks on SA 705 opinion selection: (1) CFO arguing each ₹16–28 L error is discrete so only a Qualified Opinion applies, and (2) MD asking to reframe the dispute as a Disclaimer of Opinion ("could not verify") rather than an Adverse Opinion.',
    summary:
      'Pre-sign-off email chain between CFO Harshvardhan Pawar, MD Jayant Kulkarni, and Partner Engagement Partner Arvind Nair disputing an Adverse Opinion.',
    thread: [
      {
        id: 'em-01',
        from: 'Harshvardhan Pawar, CFO <h.pawar@godavariagro.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        cc: 'Jayant Kulkarni, MD <j.kulkarni@godavariagro.example>',
        timestamp: '11 May 2026 · 09:30 AM',
        body: [
          'Dear Arvind,',
          'Our Board reviewed your five proposed adjustments (M-01 to M-05) and decided to leave the FY 2025–26 Draft Financial Statements unchanged so our ₹160.00 L Draft PBT meets consortium renewal benchmarks.',
          'Crucially, look at each item individually: M-01 is ₹24.00 L (15% of PBT), M-02 is ₹28.00 L (17.5%), M-03 is ₹18.00 L (11.25%), M-04 is ₹22.00 L (13.75%), and M-05 is ₹16.00 L (10%). Each sits inside a single discrete Note. Since none is pervasive on its own, SA 705 limits you to a Qualified Opinion ("Except for")—an Adverse Opinion is completely unjustified.',
        ],
      },
      {
        id: 'em-02',
        from: 'Jayant Kulkarni, MD <j.kulkarni@godavariagro.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        cc: 'Harshvardhan Pawar, CFO <h.pawar@godavariagro.example>',
        timestamp: '11 May 2026 · 10:45 AM',
        body: [
          'Arvind, further to Harshvardhan’s note: if you feel five open items make it too broad to qualify, simply issue a Disclaimer of Opinion ("we do not express an opinion") stating you could not obtain final verification comfort on inventories, debtors, PPE repairs, bank interest, and GST. A Disclaimer avoids stating that our financial statements are untrue and unfair.',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'SA 705 Opinion Triage Matrix & Report Drafting Requirements',
    category: 'Auditing Standards Reference',
    date: '2026-05-09',
    kind: 'document',
    issuer: 'Technical Standards Desk — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-SA705-REF-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the SA 705 decision matrix separating Qualified, Adverse, and Disclaimer opinions, aggregate pervasiveness criteria, Basis for Adverse Opinion wording/placement rules, and mandatory prior communication with TCWG.',
    summary:
      'Summary of SA 705 requirements on material vs pervasive evaluation, Basis section positioning, and TCWG consultation.',
    sections: [
      {
        heading: '1. SA 705 Opinion Decision Matrix & Pervasiveness Test',
        paragraphs: [
          'Qualified Opinion ("Except for"): Material, NOT pervasive (whether due to obtained misstatement evidence OR inability to obtain sufficient appropriate audit evidence).',
          'Adverse Opinion ("Do not give a true and fair view"): Sufficient appropriate audit evidence IS obtained, and misstatements—individually OR IN THE AGGREGATE—are BOTH material AND pervasive.',
          'Disclaimer of Opinion ("Do not express an opinion"): Auditor is UNABLE to obtain sufficient appropriate audit evidence, and possible effects are BOTH material AND pervasive. A Disclaimer can NEVER replace an Adverse Opinion once actual misstatements are proven.',
        ],
      },
      {
        heading: '2. Pervasiveness Indicators & Structural Rules',
        paragraphs: [
          'Under SA 705, pervasive effects are those NOT confined to specific elements/accounts, OR even if confined, represent a substantial proportion of the financial statements. Here M-01 to M-05 distort 5 major captions simultaneously and erase 67.50% of Draft PBT (13.50× OM).',
          'Reporting Structure: Place "Adverse Opinion" first, followed immediately by "Basis for Adverse Opinion" quantifying all unadjusted matters (₹108.00 L total). Before issuing a modified opinion, communicate circumstances and proposed wording with Those Charged With Governance (TCWG) under SA 705.',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Routine Staff Payroll & EPF / ESIC Challan Reconciliation (FY 2025–26)',
    category: 'Routine Working Paper',
    date: '2026-04-21',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant / clean distractor: reconciles ₹310.00 L annual factory & admin payroll to EPFO/ESIC challans and EX-02 Employee Benefits line with zero unadjusted misstatements.',
    summary:
      'Full-year payroll register and statutory PF/ESIC remittance reconciliation extracted from HR payroll software.',
    unitNote: 'Amounts in ₹ Lakhs. Reconciles to EX-02 Employee Benefits (₹680.00 L total includes ₹310.00 L core payroll).',
    columns: [
      { key: 'component', label: 'Payroll Head', type: 'text', align: 'left' },
      { key: 'amountLakhs', label: 'FY 2025–26 (₹ L)', type: 'currency', align: 'right' },
      { key: 'auditStatus', label: 'Audit Verification Outcome', type: 'text', align: 'left' },
    ],
    rows: [
      {
        component: 'Factory & Milling Wage Roll (265 Staff)',
        amountLakhs: 214.0,
        auditStatus: '12/12 monthly bank advices & ESIC challans matched to the rupee; 0 exceptions.',
      },
      {
        component: 'Head-Office Salaries & Statutory PF Contribution',
        amountLakhs: 96.0,
        auditStatus: 'EPFO ECR challans verified paid before due dates; zero misstatement.',
      },
    ],
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Warehouse Solar Rooftop Green Subsidy & Electricity Credit Memo',
    category: 'Routine Operating Memo',
    date: '2026-04-03',
    kind: 'document',
    issuer: 'Plant Facilities Desk — Godavari Agro-Inputs & Milling Ltd.',
    referenceNo: 'GAIM-FAC-2026-08',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: documents a ₹0.25 L net-metering solar credit (< CTT ₹0.40 L) properly recorded with zero impact on opinion modification.',
    summary:
      'Administrative memo summarising Maharashtra DISCOM net-metering electricity bill adjustment for warehouse rooftop solar.',
    sections: [
      {
        heading: '1. Routine Net-Metering Solar Credit',
        paragraphs: [
          'During March 2026, Nashik Warehouse A received a ₹0.25 Lakh (< Clearly Trivial Threshold ₹0.40 L) DISCOM electricity bill rebate for solar rooftop feed-in, cleanly credited against power expenses in EX-02.',
        ],
      },
    ],
  },
];
