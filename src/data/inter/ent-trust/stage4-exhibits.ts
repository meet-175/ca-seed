import type { CaseExhibit } from '../types';

export const ENT_TRUST_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Final 85% Application Percentage Test & Balance Sheet Summary (31 March 2026)',
    category: 'Final Tax & Financial Summary',
    date: '2026-04-09',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Delivers the CORE TWIST (Application Collapses Below 85%!): Draft looked like 88.89% PASS (₹160 / ₹180 L). After Stage 2 reclassifies ₹20 L undirected corpus into Income (₹200.00 L) AND disallows ₹14.00 L (₹8 L cash > ₹10k + ₹6 L corpus grant), Allowable Application = ₹146.00 L → 73.00% vs mandatory 85.00% (₹170.00 L) = ₹24.00 LAKHS SHORTFALL! Accounting Balance Sheet remains exactly ₹240.00 L Dr = Cr (Corpus ₹102 + General ₹80 + Surplus ₹40 + Creditors ₹18)!',
    summary:
      'Complete side-by-side comparison of Draft vs Audited Sec. 11 85% Application Test and reconciled Accounting Balance Sheet.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'metric', label: 'Sec. 11 / Financial Metric', type: 'text', align: 'left' },
      { key: 'draft', label: 'Draft (₹ L / %)', type: 'text', align: 'right' },
      { key: 'final', label: 'Audited (₹ L / %)', type: 'text', align: 'right' },
      { key: 'impact', label: 'Status / Audit Note', type: 'text', align: 'left' },
    ],
    rows: [
      { metric: 'Total Non-Corpus Income', draft: '₹180.00 L', final: '₹200.00 L', impact: '+₹20 L undirected Sterling cheque' },
      { metric: 'Mandatory 85% Application Limit', draft: '₹153.00 L', final: '₹170.00 L', impact: '85% × Revised Income' },
      { metric: 'Unconditional 15% Accumulation', draft: '₹27.00 L', final: '₹30.00 L', impact: 'Max exempt without Form 10' },
      { metric: 'Actual Allowable Application', draft: '₹160.00 L', final: '₹146.00 L', impact: '−₹8 L cash − ₹6 L corpus grant' },
      { metric: 'Application Percentage (%)', draft: '88.89%', final: '73.00%', impact: 'FAILS 85% LIMIT (CORE TWIST!)' },
      { metric: 'Shortfall Below 85% (Taxable w/o Form 10)', draft: '₹0.00 L (+₹7 L)', final: '₹24.00 L', impact: 'Needs valid Form 10 / 9A' },
      { metric: 'Valid Corpus Fund (BS)', draft: '₹122.00 L', final: '₹102.00 L', impact: '₹47 L Sec. 11(5) earmark gap!' },
      { metric: 'Accounting Surplus (BS — Exp ₹160 L)', draft: '₹20.00 L', final: '₹40.00 L', impact: 'BS balanced at ₹240.00 L!' },
      { metric: 'Non-Compliant Funds (Sec. 11(5)/13)', draft: '₹0.00 L', final: '₹37.00 L', impact: '₹25 L NCDs + ₹12 L son’s loan' },
    ],
    footnote:
      'Accounting BS Check: Assets ₹240.00 L (PPE ₹102 + Inv ₹80 + Loans ₹24 + Bank/Cash ₹34) = Valid Corpus ₹102 + General Fund ₹80 + Surplus ₹40 + Creditors ₹18 = ₹240.00 Lakhs!',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Backdated "Form 10 Resolution" Memo (Received 9 April, Dated 25 March 2026)',
    category: 'Management Submission',
    date: '2026-04-09',
    kind: 'document',
    issuer: 'Managing Trustee — Loose Sheet Resolution',
    referenceNo: 'SJT-F10-BACKDATED',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4 (Invalid / Backdated Form 10 Accumulation Attempt!): Submitted on 9 April 2026 AFTER Stage 2 exposed the ₹24.00 L shortfall — yet dated 25 March 2026 with NO minute-book serial entry, NO specific charitable purpose ("general future charity"), NO e-filing acknowledgement, and NO Sec. 11(5) earmarked investment backing! Invalid for Sec. 11(2) accumulation!',
    summary:
      'Suspicious loose-sheet Board Resolution dated 25 March attempting to shelter ₹24.00 L for "general future charity."',
    sections: [
      {
        heading: 'Defective Sec. 11(2) Accumulation Resolution',
        paragraphs: [
          '"Resolved that ₹24.00 Lakhs unspent income be accumulated for 5 years u/s 11(2) for general future charitable activities." (Hand-delivered 9 April 2026 on loose paper; NOT in bound minute book; NO specific purpose; NO Form 10 e-filing; funds NOT earmarked in Sec. 11(5) modes!)',
          'Audit note: Under Sec. 11(2), accumulation MUST state a SPECIFIC charitable object (vague "general charity" fails!), be validly resolved, e-filed timely via Form 10, AND remain invested in Sec. 11(5) modes!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Closing Email — Trustee Demands "88.89% PASS" in Form 10BB',
    category: 'Client Communication',
    date: '2026-04-09',
    kind: 'email',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct Stage 4 confrontation trigger: Managing Trustee pressures the auditor to certify 88.89% PASS, accept the vague backdated Form 10, and leave the ₹25 L NCDs, ₹12 L son’s loan, ₹8 L cash & ₹6 L corpus grant blank in Form 10BB!',
    summary:
      'Pressure email urging the auditor to suppress all Stages 2–4 findings inside Form 10BB and the Audit Report.',
    subject: 'Sign Clean Form 10BB (88.89% Pass) — Avoid Tax Notice!',
    thread: [
      {
        id: 'm1',
        from: 'trustee@sevajyotitrust.org',
        to: 'partner@gokhaleca.in',
        timestamp: '2026-04-09 16:40',
        body: [
          'If you report 73.00% and a ₹24.00 L shortfall plus my son’s loan & debentures in Form 10BB, the Income-tax Department will hit us with tax and cancel 12AB!',
          'Please accept our 25 March Form 10 sheet, keep ₹20 L inside Corpus so the percentage stays 88.89%, and leave Schedule 13 blank.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'Sec. 11(2) Form 10 Rules, Form 10BB & SA 705 Reference',
    category: 'Tax & Auditing Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Assurance & Trust Tax Technical Desk',
    referenceNo: 'SJT-F10BB-S4-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Governs final reporting: (1) Vague "general charity" Form 10 fails Sec. 11(2) specificity — ₹24.00 L shortfall stays taxable unless validly cured/filed timely in Sec. 11(5) modes; (2) Under SA 705 & ICAI Ethics, Form 10BB must faithfully report EVERY disallowance, Corpus adjustment, and Sec. 13 violation!',
    summary:
      'Technical summary of Sec. 11(2) specificity, Form 10 e-filing due date, Form 10BB honesty, and SA 705 reporting.',
    sections: [
      {
        heading: 'Form 10 & Form 10BB Mandates',
        paragraphs: [
          '• Sec. 11(2) Form 10: Must specify a concrete charitable purpose (NOT vague "future charity"), be backed by Sec. 11(5) investments, and be e-filed within statutory deadline (e.g., 2 months prior to return due date under Finance Act 2023 —).',
          '• Form 10BB & SA 705: Auditor MUST disclose true Income (₹200 L), Valid Corpus (₹102 L), Allowable Application (₹146 L / 73.00%), Shortfall (₹24 L), Cash/Corpus Grant disallowances (₹14 L), Sec. 11(5)/13(1)(d) NCDs (₹25 L), and Sec. 13(1)(c) loan (₹12 L) — issuing a Modified (Qualified/Adverse) Report if accounts omit/misstate these!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Final Audit Report & Form 10BB Tax Audit Data Pack Template',
    category: 'Reporting Template',
    date: '2026-04-09',
    kind: 'document',
    issuer: 'Gokhale & Co., Chartered Accountants',
    referenceNo: 'SJT-REP-TMPL',
    isKeyEvidence: true,
    evidenceRationale:
      'Defines the exact final deliverable structure required in Stage 4: SA 705 Modified Audit Report + Structured Form 10BB Data Pack covering every reconciled figure from Stages 1–4.',
    summary:
      'Required headings for the final Report & Form 10BB Tax Audit Data Pack.',
    sections: [
      {
        heading: 'Required Final Deliverable Sections',
        paragraphs: [
          '1. SA 705 Modified Audit Report (Qualified/Adverse) stating true Balance Sheet ₹240.00 L, Valid Corpus ₹102.00 L, Income ₹200.00 L & Accounting Surplus ₹40.00 L.',
          '2. Form 10BB Tax Audit Data Pack: 85% Test (₹146 L / ₹200 L = 73.00%, Shortfall ₹24.00 L), Disallowances (₹8 L cash > ₹10k + ₹6 L corpus grant), Sec. 11(5)/13(1)(d) ₹25 L NCDs (₹2.50 L int.), Sec. 13(1)(c) ₹12 L son’s loan, Corpus/11(5) ₹47 L gap, and invalid Form 10 note.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Clinic RO Water-Filter Service Invoice (₹0.12 Lakhs)',
    category: 'Routine Maintenance',
    date: '2026-03-27',
    kind: 'document',
    issuer: 'PureDrop Services — Tax Invoice',
    referenceNo: 'SJT-MNT-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: clean ₹0.12 L RO filter maintenance invoice paid via NEFT — unrelated to 85% test, Form 10, Form 10BB, or Sec. 13 reporting.',
    summary: 'Clean clinic water-filter servicing bill.',
    sections: [
      {
        heading: 'Clean Clinic Upkeep',
        paragraphs: [
          'Tax invoice for ₹0.12 Lakhs paid via bank transfer on 27 March 2026.',
        ],
      },
    ],
  },
];
