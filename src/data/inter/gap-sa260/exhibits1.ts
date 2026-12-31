import type { CaseExhibit } from '../types';

export const GAP_SA260_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'FY 2025–26 Audit Plan & SA 260 Communication Timeline Memo',
    category: 'Audit Plan & Timing',
    date: '2025-11-10',
    kind: 'document',
    issuer: 'Deshmukh, Kulkarni & Associates, Chartered Accountants',
    referenceNo: 'DK-SA260-PLAN-FY26',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes baseline financials (Revenue ₹22,500.00 L; Draft PBT ₹900.00 L), materiality (5% PBT = ₹45.00 L; PM ₹33.75 L; CTT ₹2.25 L), and the critical SA 260 communication calendar (18 May 2026 Audit Committee closing briefing BEFORE 22 May 2026 Board sign-off).',
    summary:
      'Engagement planning communication tabled before the Audit Committee on 10 November 2025 setting planned scope, timing, materiality benchmarks, and sign-off milestones.',
    sections: [
      {
        heading: '1. Auditor Responsibilities, Planned Scope & Significant Risks',
        paragraphs: [
          'Statutory audit of standalone financial statements of Deccan Precision Engineering Listed Ltd. for FY 2025–26 (ended 31 March 2026), conducted under Standards on Auditing without relieving management or Those Charged With Governance (TCWG) of their financial-reporting responsibilities.',
          'Significant risk focus areas communicated on 10 November 2025: (a) Year-end export revenue cut-off (FOB Mundra shipments) and (b) Warranty & OEM tooling cost estimates.',
        ],
      },
      {
        heading: '2. Materiality & Governance Calendar (in ₹ Lakhs)',
        paragraphs: [
          'Draft FY 2025–26 Financial Baseline: Revenue from Operations ₹22,500.00 Lakhs; Draft Profit Before Tax (PBT) ₹900.00 Lakhs. Planning Overall Materiality set at 5% of Draft PBT = ₹45.00 Lakhs; Performance Materiality at 75% = ₹33.75 Lakhs; Clearly Trivial Threshold (CTT, 5% of OM) = ₹2.25 Lakhs.',
          'Scheduled Reporting Calendar: Closing Audit Committee (TCWG) briefing fixed for 18 May 2026—four days BEFORE the Board of Directors accounts-approval meeting on 22 May 2026.',
        ],
      },
    ],
    footerNote:
      'Copy acknowledged by Audit Committee Chair Dr. Shalini Gokhale on 10 November 2025 (two-way communication established).',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Schedule of Significant Audit Findings, Difficulties & Uncorrected Misstatements',
    category: 'Significant Findings',
    date: '2026-05-15',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the hidden governance issue alongside EX-04: combines ₹29.00 L warranty under-accrual with #INV-EXP-441 (₹34.00 L FOB export cut-off overstatement + CFO shipping-bill obstruction until 12 May), showing aggregate uncorrected misstatements of ₹63.00 L (1.40× Overall Materiality of ₹45.00 L).',
    summary:
      'Final closing schedule of misstatements, audit difficulties, and trivial variances compiled by the audit team ahead of the 18 May 2026 Audit Committee meeting.',
    unitNote:
      'Amounts in ₹ Lakhs. Overall Materiality = ₹45.00 L · Clearly Trivial Threshold (CTT) = ₹2.25 L. Filter by Status or SA 260 Category.',
    columns: [
      { key: 'ref', label: 'Ref', type: 'text', align: 'left' },
      { key: 'matter', label: 'Audit Matter & Evidence', type: 'text', align: 'left' },
      { key: 'sa260Type', label: 'SA 260 Category', type: 'text', align: 'left', filterable: true },
      { key: 'pbtImpact', label: 'PBT Overstatement (₹ L)', type: 'currency', align: 'right' },
      { key: 'status', label: 'Management Action', type: 'text', align: 'left', filterable: true },
    ],
    rows: [
      {
        ref: 'FND-01',
        matter:
          'OEM Warranty & Tooling Under-Accrual — historical claim rate shifted from 1.4% to 1.8% in Q4, omitted from year-end provision.',
        sa260Type: 'Accounting Estimate & Misstatement',
        pbtImpact: 29.0,
        status: 'Uncorrected by CFO',
      },
      {
        ref: 'FND-02',
        matter:
          'Export Cut-Off Error (#INV-EXP-441, 30 Mar 2026): FOB Mundra container sailed 03 Apr 2026 per customs shipping bill—Revenue ₹142.00 L minus COGS ₹108.00 L prematurely booked.',
        sa260Type: 'Significant Finding & Cut-Off',
        pbtImpact: 34.0,
        status: 'Uncorrected by CFO (MD asks to drop)',
      },
      {
        ref: 'FND-03',
        matter:
          'Significant Audit Difficulty — CFO Nitin Joshi withheld Q4 Mundra customs shipping bills for #INV-EXP-441 until 12 May 2026 despite 4 written requests.',
        sa260Type: 'Significant Difficulty Encountered',
        pbtImpact: 0.0,
        status: 'Reported for TCWG Attention',
      },
      {
        ref: 'FND-04',
        matter:
          'Accounting Policy Change Note — Transition to weighted-average steel coil valuation disclosed accurately in Note 2.3 (impact ₹1.80 L < CTT; neutral quality feedback).',
        sa260Type: 'Qualitative Accounting Practice',
        pbtImpact: 0.0,
        status: 'Disclosed Cleanly',
      },
      {
        ref: 'FND-05',
        matter:
          'Courier & Postage Cut-Off Variance — minor March dispatch accruals below ₹2.25 L Clearly Trivial Threshold.',
        sa260Type: 'Trivial (Below CTT)',
        pbtImpact: 0.95,
        status: 'Waived (Below CTT)',
      },
    ],
    footnote:
      'Aggregate Uncorrected Misstatements above CTT = ₹29.00 L (FND-01) + ₹34.00 L (FND-02) = ₹63.00 Lakhs (exceeds ₹45.00 L OM by ₹18.00 L).',
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Listed-Entity Auditor Independence Declaration & Fee Summary (FY 2025–26)',
    category: 'Independence Statement',
    date: '2026-05-15',
    kind: 'document',
    issuer: 'Engagement Quality & Ethics Desk — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-IND-2026-DPE',
    isKeyEvidence: true,
    evidenceRationale:
      'Demonstrates the strict SA 260 listed-entity requirement: for listed companies, the auditor MUST communicate in writing a statement that the engagement team, firm, and network firms have complied with relevant ethical requirements regarding independence, plus audit vs non-audit fees and safeguards.',
    summary:
      'Annual independence confirmation and fee schedule prepared for written submission to the Audit Committee of Deccan Precision Engineering Listed Ltd.',
    sections: [
      {
        heading: '1. Independence & Ethics Compliance Confirmation',
        paragraphs: [
          'As Deccan Precision Engineering Listed Ltd. is a listed entity, SA 260 mandates a formal WRITTEN statement confirming that the engagement team, firm partners, and network entities have complied with ICAI Code of Ethics and Companies Act, 2013 independence requirements (including partner rotation norms).',
        ],
      },
      {
        heading: '2. Total Fees Charged by Firm & Network (FY 2025–26, in ₹ Lakhs)',
        paragraphs: [
          'Statutory Audit Fee (incl. IFC testing): ₹28.00 Lakhs | Tax Audit Fee: ₹4.50 Lakhs | Permitted SEBI LODR Quarterly Limited Reviews & Certifications: ₹6.50 Lakhs. Total Fees = ₹39.00 Lakhs (0.00 Lakhs prohibited Section 144 services such as bookkeeping, internal audit, or valuation).',
          'Safeguards Applied: Pre-approval obtained from Audit Committee for all ₹6.50 L permitted review/certification assignments; independent EQCR partner reviewed file.',
        ],
      },
    ],
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Draft 34th Audit Committee Minutes (Pre-Circulated by Company Secretary)',
    category: 'Audit Committee Minutes',
    date: '2026-05-18',
    kind: 'document',
    issuer: 'Company Secretary — Deccan Precision Engineering Listed Ltd.',
    referenceNo: 'DPE-AC-MIN-34-DRAFT',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the cover-up alongside EX-02: Management’s pre-circulated draft minutes list ONLY FND-01 (₹29.00 L warranty accrual, keeping it below ₹45.00 L OM), delete FND-02 (#INV-EXP-441 ₹34.00 L export cut-off), delete FND-03 (CFO shipping-bill delay), and state "Auditor gave oral clearance on independence and remaining items."',
    summary:
      'Draft minutes prepared by management’s secretariat ahead of the 18 May 2026 Audit Committee meeting, omitting key audit findings and written independence records.',
    sections: [
      {
        heading: 'Item 3 — Presentation of Statutory Audit Findings (Management Draft)',
        paragraphs: [
          'MD Sanjay Kulkarni informed the Committee that statutory audit fieldwork is complete with only one unadjusted accounting estimate variance—Warranty & Tooling provision difference of ₹29.00 Lakhs (below materiality of ₹45.00 Lakhs)—which does not affect the Unmodified Opinion.',
          'Draft Minute Entry: "Other routine Q4 export dispatch queries were resolved verbally between the CFO and the audit manager; no further unadjusted misstatements or audit difficulties exist."',
        ],
      },
      {
        heading: 'Item 4 — Auditor Independence & Next Steps (Management Draft)',
        paragraphs: [
          'Draft Minute Entry: "The Engagement Partner confirmed verbally that the firm is independent; formal written fee summary will follow after the 22 May 2026 Board approval of accounts. Committee noted Audit Committee sign-off is complete."',
          'Margin Note by Audit Committee Chair Dr. Shalini Gokhale: "Please ask Engagement Partner Arvind Nair directly during the meeting: (1) Are ₹29.00 L genuinely the ONLY uncorrected misstatements? (2) Why is no written SA 260 independence statement attached before our 22 May Board approval?"',
        ],
      },
    ],
  },
];
