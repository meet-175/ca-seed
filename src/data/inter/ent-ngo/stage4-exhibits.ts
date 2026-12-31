import type { CaseExhibit } from '../types';

export const ENT_NGO_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Adjusted Consolidated Balance Sheet & Cumulative Breach Matrix (31 Mar 2026)',
    category: 'Final Reconciled Accounts',
    date: '2026-04-12',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates all Stages 1–3 adjustments into the exact ₹176.00 L Adjusted Balance Sheet (Dr. = Cr. exact!) and summarizes every statutory breach requiring SA 705 Modification plus Form FC-4 / Form 10B reporting.',
    summary:
      'Exact ₹176.00 L Adjusted Balance Sheet after writing off ₹4.00 L missing FC solar pump, plus full FCRA breach matrix.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'liab', label: 'Funds & Liabilities', type: 'text', align: 'left' },
      { key: 'liabAmt', label: '₹ L', type: 'currency', align: 'right' },
      { key: 'asset', label: 'Assets', type: 'text', align: 'left' },
      { key: 'assetAmt', label: '₹ L', type: 'currency', align: 'right' },
    ],
    rows: [
      { liab: 'FCRA Opening Unspent Fund', liabAmt: 42.0, asset: 'Net PPE (₹70 Dom + ₹16 FC; −₹4 W/O)', assetAmt: 86.0 },
      { liab: 'Domestic General Fund Opening', liabAmt: 80.0, asset: 'FCRA National Industrial Bank & Util Bank', assetAmt: 38.0 },
      { liab: 'Adjusted Surplus (₹220 − ₹184)', liabAmt: 36.0, asset: 'Local Bank & Cash (incl. ₹5 L FC!)', assetAmt: 28.0 },
      { liab: 'Creditors & Statutory Dues', liabAmt: 18.0, asset: 'Supplier Advances & Receivables', assetAmt: 24.0 },
      { liab: 'TOTAL FUNDS & LIABILITIES', liabAmt: 176.0, asset: 'TOTAL ASSETS', assetAmt: 176.0 },
    ],
    footnote:
      'Cumulative Breach Matrix: (1) Sec. 17: ₹8.00 L Deccan Commercial Bank receipt + ₹14.00 L Local Bank mixing = ₹22.00 L; (2) Sec. 7: ₹12.00 L sub-grant to Kiran Seva NGO; (3) Sec. 8 / Rule 5: ₹36.00 L True FC Admin = 24.00% (₹6.00 L excess over 20% cap); (4) FCRA PPE: ₹16.00 L re-tagged + ₹4.00 L missing pump write-off; (5) IT Act: Form 10B mandatory (NOT 10BB!).',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Post-Year-End Memo — "Retrospective Inter-Fund Bridge Loan" (11 Apr 2026)',
    category: 'Retrospective Cure Attempt',
    date: '2026-04-11',
    kind: 'document',
    issuer: 'Governing Body — Circular Note (Post-Year-End)',
    referenceNo: 'ARHF-CIR-APR11',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4A: A post-year-end circular note (11 April 2026) attempts to retroactively re-label the ₹14.00 L FC→Local bank sweeps as an "interest-free inter-fund bridge loan" to make the Sec. 17 mixing disappear! MUST be rejected — neither retrospective labels nor "bridge loans" authorize transferring foreign funds into a domestic account under FCRA Sec. 17.',
    summary:
      'Post-year-end memo trying to retroactively call the ₹14.00 L Local Bank sweeps a "temporary inter-fund bridge loan."',
    sections: [
      {
        heading: 'Proposed Retrospective Regularisation (REJECT!)',
        paragraphs: [
          'Text: "Whereas urgent cash needs arose during FY 2025–26, the Board hereby ratifies ₹14.00 L transferred from FCRA Utilisation Bank to Domestic Bank as an interest-free inter-fund bridge loan, repayable by June 2026."',
          'Audit Verdict: UNACCEPTABLE! Signed 11 days AFTER year-end, signed by only 5/9 members without AGM notice, and CANNOT legalize a Sec. 17 commingling breach — FCRA prohibits lending or mixing foreign money with local funds under ANY label!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Executive Director Email — Demand for Clean Form FC-4 & Form 10B',
    category: 'Management Pressure / Pushback',
    date: '2026-04-12',
    kind: 'email',
    subject: 'Urgent: Clean FC-4 & Form 10B before September 2026 FCRA renewal!',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4B (Independence Threat!): Management pressures the auditor to suppress Sec. 7, Sec. 8, and Sec. 17 breaches — plus file lighter Form 10BB instead of Form 10B — fearing MHA will reject the September 2026 FCRA renewal.',
    summary:
      'Executive Director email threatening renewal loss and demanding clean Form FC-4 & lighter Form 10BB.',
    thread: [
      {
        id: 's4-em-01',
        from: 'Executive Director <director@aasharuralhealth.org>',
        to: 'Engagement Partner Ritu Sharma <ca.ritusharma@auditfirm.in>',
        timestamp: '12 Apr 2026, 11:40 AM',
        body: [
          'Dear Engagement Partner Ritu — our FCRA renewal expires on 30 September 2026! If your audit report mentions ₹14 L local mixing, ₹12 L Kiran Seva, or 24% admin, MHA will reject renewal and rural clinics will shut down.',
          'Please file a clean Form FC-4 certificate and use Form 10BB (our total receipts are only ₹2.20 Cr!) instead of Form 10B. Remember who paid your fees.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'SA 705 Modification, Form FC-4 & Form 10B Statutory Reference',
    category: 'Reporting & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Auditing & Tax Technical Desk',
    referenceNo: 'SA705-FC4-10B-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes reporting authority for the final deliverable: SA 705 Modified Opinion (Qualified vs Adverse based on materiality & pervasiveness), Form FC-4 statutory certification (due 31 Dec), and mandatory Income-tax Form 10B whenever ANY foreign contribution is received.',
    summary:
      'Reporting guidance on SA 705 Modified Opinions, Form FC-4 (31 Dec), and mandatory Form 10B vs 10BB.',
    sections: [
      {
        heading: 'SA 705, Form FC-4 & Form 10B',
        paragraphs: [
          '• SA 705 (Modified Opinion): Where multiple material FCRA breaches occur (₹22 L Sec. 17 + ₹12 L Sec. 7 + ₹6 L excess admin + ₹4 L missing PPE), issue a Qualified or Adverse Opinion (if pervasive) — NEVER an unmodified report!',
          '• Form FC-4 (Annual Return): Due 31 December; Chartered Accountant certificate MUST disclose exact non-compliances factually.',
          '• Form 10B vs 10BB: Any trust/society receiving foreign contribution (even ₹1!) MUST file Form 10B — NOT Form 10BB — regardless of total receipts being under ₹5 Crore.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Final Deliverable Template — SA 705 Report & FCRA / Form 10B Compliance Memo',
    category: 'Deliverable Template',
    date: '2026-04-12',
    kind: 'document',
    issuer: 'Audit Firm Standard Templates',
    referenceNo: 'ARHF-TPL-S4',
    isKeyEvidence: true,
    evidenceRationale:
      'Structured template ensuring the final SA 705 Modified Report and Compliance Memo capture all reconciled figures (₹176.00 L BS, ₹36.00 L Surplus, ₹22 L Sec. 17, ₹12 L Sec. 7, ₹6 L excess admin, ₹16 L re-tagged PPE) plus corrective action roadmap.',
    summary:
      'Template listing mandatory sections for the Modified Audit Report and FCRA / Form 10B Compliance Memo.',
    sections: [
      {
        heading: 'Required Final Deliverable Sections',
        paragraphs: [
          '1. SA 705 Modified Opinion & Basis for Qualified/Adverse Opinion (citing ₹176.00 L Adjusted BS & ₹36.00 L Surplus).',
          '2. Sec. 17 Exposure Schedule (₹8.00 L Deccan Commercial Bank + ₹14.00 L Local Bank mixing = ₹22.00 L; reject 11 Apr bridge-loan memo; return ₹5.00 L trapped FC immediately).',
          '3. Sec. 7 & Sec. 8 Findings (₹12.00 L Kiran Seva sub-grant; ₹36.00 L True FC Admin = 24.00%, ₹6.00 L over 20% cap).',
          '4. FCRA Asset Register (re-tag ₹16.00 L verified; ₹4.00 L missing pump write-off).',
          '5. Form FC-4 (31 Dec), Form 10B mandatory filing (NOT 10BB!), & 30 Sep 2026 Renewal Readiness Plan.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Bhopal Head-Office Stationery & Toner Invoice (₹0.18 Lakhs — Domestic)',
    category: 'Routine Domestic Voucher',
    date: '2026-03-27',
    kind: 'document',
    issuer: 'MP Office Depot — GST Tax Invoice',
    referenceNo: 'ARHF-STN-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.18 L routine domestic stationery purchase with GST invoice — immaterial and unrelated to FCRA or SA 705 modification.',
    summary: 'Routine ₹0.18 L office stationery and printer toner bill.',
    sections: [
      {
        heading: 'Clean Immaterial Bill',
        paragraphs: ['Paid from Domestic Bank Account; GST input verified and immaterial to final reporting.'],
      },
    ],
  },
];
