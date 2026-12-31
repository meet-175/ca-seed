import type { CaseExhibit } from '../types';

export const GAP_SA260_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Confidential Email Thread — MD Sanjay Kulkarni Asking to Drop #INV-EXP-441 & Delay Letter',
    category: 'Management Pressure Email',
    date: '2026-05-16',
    kind: 'email',
    isKeyEvidence: true,
    evidenceRationale:
      'Captures MD Kulkarni’s explicit interference: (1) asking CA Nair to omit #INV-EXP-441 (₹34.00 L) and CFO shipping-bill delay from the Audit Committee report so remaining items appear below ₹45.00 L OM, and (2) requesting an oral-only wrap-up with written TCWG reporting delayed until after 22 May Board sign-off.',
    summary:
      'Pre-meeting email correspondence in which Managing Director Sanjay Kulkarni pushes the Engagement Partner to strip FND-02/FND-03 from the Audit Committee pack and defer written communication.',
    subject: 'STRICTLY CONFIDENTIAL: Audit Committee Agenda 18 May — Keeping Report Focused',
    thread: [
      {
        id: 'em-01',
        from: 'Sanjay Kulkarni <s.kulkarni@deccanprecision.example>',
        to: 'Engagement Partner Arvind Nair <anair@dkaca.in>',
        timestamp: '16 May 2026, 18:10 IST',
        body: [
          'Dear Arvind,',
          'Before our 18 May Audit Committee meeting, I need your cooperation on two points so we do not trigger unnecessary questions from our institutional nominee directors ahead of the 22 May Board results release:',
          '1. Please drop #INV-EXP-441 (₹34.00 L export cut-off margin) and the note about Nitin’s late shipping bills from your Audit Committee slides. Individually ₹34.00 Lakhs is under your ₹45.00 Lakh materiality, and we can carry just the ₹29.00 Lakh warranty variance on the summary sheet.',
          '2. Rather than sending a formal written SA 260 letter before 22 May, just brief the Committee briefly in words on the 18th and send your written letter plus independence fee note next month once the Board signs the accounts. That keeps the minutes clean.',
        ],
      },
      {
        id: 'em-02',
        from: 'Engagement Partner Arvind Nair <anair@dkaca.in>',
        to: 'Audit Senior <audit.desk@dkaca.in>',
        timestamp: '16 May 2026, 19:05 IST',
        body: [
          'Evaluate every demand in Sanjay’s email against SA 260 (matters, aggregation of misstatements, timing, written form for listed independence/findings, and documentation of oral discussions) and draft our formal TCWG communication letter for Dr. Shalini Gokhale before 18 May.',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'SA 260 Governance Rules, Form/Documentation Checklist & Draft FS Snapshot',
    category: 'Standards & Draft FS',
    date: '2026-05-15',
    kind: 'document',
    issuer: 'Technical Standards Desk — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-TECH-SA260-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Summarises Draft P&L figures (₹22,500.00 L revenue; ₹900.00 L Draft PBT) and codifies SA 260 rules on matters, timely pre-approval communication, written vs oral form, and documentation in the audit file.',
    summary:
      'Draft financial statement baseline paired with a neutral checklist of SA 260 requirements on content, timing, form, and documentation.',
    sections: [
      {
        heading: '1. Draft FY 2025–26 Financial Statement Snapshot (in ₹ Lakhs)',
        paragraphs: [
          'Revenue from Operations: ₹22,500.00 Lakhs (including ₹142.00 L premature export invoice #INV-EXP-441, COGS ₹108.00 L, net margin ₹34.00 L).',
          'Draft Profit Before Tax (PBT): ₹900.00 Lakhs (before ₹29.00 L warranty under-accrual and ₹34.00 L export cut-off overstatement = ₹63.00 L total uncorrected misstatements). Overall Materiality = ₹45.00 Lakhs.',
        ],
      },
      {
        heading: '2. SA 260 Checklist — Timing, Form & Documentation',
        paragraphs: [
          'What Must Be Communicated: (1) Auditor’s responsibilities & planned scope/timing; (2) Significant findings from the audit—significant qualitative accounting practices, significant difficulties encountered (such as delayed records), uncorrected misstatements (with request for correction and impact on opinion), and significant deficiencies in internal control; (3) For listed entities, independence compliance and fees.',
          'Timing: Communication must be sufficiently timely to enable TCWG to take appropriate action—meaning BEFORE the Board approves the financial statements on 22 May 2026.',
          'Form & Documentation: Significant findings MUST be communicated IN WRITING when oral communication would not be adequate; for listed entities, auditor independence MUST always be communicated IN WRITING. Where matters are discussed orally at the meeting, SA 260 and SA 230 require including documentation in the audit file of when and to whom they were communicated (and retaining copies of all written communications).',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Routine Factory Canteen & Metal Scrap Disposal Summary (Q4 FY 2025–26)',
    category: 'Routine Operations (Clean)',
    date: '2026-04-08',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant operational schedule: ₹0.85 L employee canteen subsidy & steel-turning scrap reconciliation is fully vouched, below CTT (₹2.25 L), and raises zero SA 260 governance or misstatement issues.',
    summary:
      'Quarterly reconciliation of Chakan plant canteen subsidy and CNC metal-chipping scrap sales.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'item', label: 'Plant Cost / Scrap Head', type: 'text', align: 'left' },
      { key: 'amountLakhs', label: 'Q4 Net (₹ L)', type: 'currency', align: 'right' },
      { key: 'status', label: 'Vouching Outcome', type: 'text', align: 'left' },
    ],
    rows: [
      { item: 'Chakan Canteen Worker Meal Subsidy', amountLakhs: 0.55, status: 'Agreed to contractor invoices (< CTT)' },
      { item: 'CNC Steel Scrap Weighbridge Sales', amountLakhs: 0.30, status: 'Matched to GST tax invoices & bank receipts' },
    ],
    footnote: 'Total verified items = ₹0.85 Lakhs (< ₹2.25 L CTT); zero exceptions.',
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Corporate Office Lift & Fire-Extinguisher Annual Maintenance Renewal',
    category: 'Routine Admin (Immaterial)',
    date: '2026-03-19',
    kind: 'document',
    issuer: 'Facilities Administration Desk — Deccan Precision Engineering Listed Ltd.',
    referenceNo: 'DPE-ADM-2026-11',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: routine ₹1.10 L annual building safety maintenance contract (below ₹2.25 L CTT), properly approved and expensed.',
    summary:
      'Approved annual maintenance renewal invoice for Pune headquarters passenger lift and fire-suppression cylinders.',
    sections: [
      {
        heading: 'Facilities Maintenance Invoice (#DPE-ADM-2026-11)',
        paragraphs: [
          'Annual AMC renewal for 2 passenger lifts and 48 fire-extinguisher cylinders: ₹1.10 Lakhs, approved under standard procurement policy and properly prepaid/expensed. Below Clearly Trivial Threshold (₹2.25 Lakhs) with no governance impact.',
        ],
      },
    ],
  },
];
