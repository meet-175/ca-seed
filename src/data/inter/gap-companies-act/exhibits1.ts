import type { CaseExhibit } from '../types';

export const GAP_CA_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Board & AGM Minutes + 10-Year Auditor Rotation & Fee Schedule',
    category: 'Statutory Minutes & History',
    date: '2026-05-02',
    kind: 'document',
    issuer: 'Company Secretary — Cauvery Refractories & Alloys Ltd.',
    referenceNo: 'CRAL-SEC-MIN-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes company benchmarks (Paid-up Capital ₹18.00 Cr ≥ ₹10 Cr; Bank Borrowings ₹58.00 Cr ≥ ₹50 Cr triggering Sec. 139(2) rotation), confirms outgoing firm Ramanathan & Associates served 10 consecutive years (FY16–FY25), records 10 Sep 2025 AGM appointment & Sec. 142 fees (₹12.00 L audit + ₹1.20 L expenses + ₹3.00 L tax audit), and notes the 02 May 2026 Board reaction to the ₹1.35 Cr fraud notice.',
    summary:
      'Statutory register summary of company thresholds, outgoing auditor tenure, 10 September 2025 AGM resolution, and 02 May 2026 Board minutes.',
    sections: [
      {
        heading: '1. Company Profile & Mandatory Rotation Thresholds (31 March 2025 / 2026)',
        paragraphs: [
          'Entity: Cauvery Refractories & Alloys Ltd. (Unlisted Public Company, Bengaluru). Paid-Up Equity Share Capital: ₹18.00 Crores | Bank & Financial Institution Borrowings: ₹58.00 Crores (Exceeds Rule 5 unlisted public thresholds: Paid-Up Capital ≥ ₹10.00 Cr and Borrowings ≥ ₹50.00 Cr).',
        ],
      },
      {
        heading: '2. Auditor Rotation History — M/s Ramanathan & Associates (Firm)',
        paragraphs: [
          'Term 1: Appointed at AGM for FY 2015–16 to FY 2019–20 (5 consecutive years). Term 2: Re-appointed for FY 2020–21 to FY 2024–25 (5 consecutive years). Total Continuous Tenure: 10 consecutive years ended at the 10 September 2025 AGM → Mandatory 5-year cooling-off period (FY 2025–26 through FY 2029–30).',
        ],
      },
      {
        heading: '3. 10 September 2025 AGM Appointment & 02 May 2026 Board Trigger',
        paragraphs: [
          'At the AGM held on 10 September 2025, shareholders appointed M/s Nambiar, Menon & Co. (Partners: CA P. Nambiar, CA R. Menon, CA S. Nair) for a 5-year term (FY 2025–26 to FY 2029–30). Approved fee structure: Statutory Audit Fee ₹12.00 Lakhs + Reimbursable Audit Expenses & Facilities ₹1.20 Lakhs + Separate Permitted Tax Audit Service ₹3.00 Lakhs.',
          'On 02 May 2026, Managing Director Vikramaditya Hegde convened an urgent Board Meeting objecting to M/s Nambiar, Menon & Co.’s Sec. 143(1)/(12) inquiry into an alleged ₹1.35 Crore (₹135.00 L) vendor kickback scheme and moved to convene an EGM for mid-term removal.',
        ],
      },
    ],
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Form ADT-1 ROC Filing Timeline & Incoming Firm Direct Eligibility Certificate',
    category: 'Appointment & ROC Filings',
    date: '2025-10-04',
    kind: 'document',
    issuer: 'Corporate Secretarial & Audit Compliance File',
    referenceNo: 'CRAL-ADT1-CERT-02',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves two compliance issues: (1) Form ADT-1 was filed late by the Company on 04 Oct 2025 (24 days after 10 Sep 2025 AGM vs 15-day statutory deadline of 25 Sep 2025 = 9 days overdue); and (2) Part 1 of the hidden twist — M/s Nambiar, Menon & Co.’s Sec. 141 certificate declares zero DIRECT shares held by any partner in parent Cauvery Refractories while omitting subsidiary holdings.',
    summary:
      'MCA Form ADT-1 SRN acknowledgement alongside M/s Nambiar, Menon & Co.’s written consent and eligibility certificate dated 05 September 2025.',
    sections: [
      {
        heading: '1. Form ADT-1 ROC Filing Timeline (Sec. 139(1) & Rule 4(2))',
        paragraphs: [
          'Date of AGM Appointing M/s Nambiar, Menon & Co.: 10 September 2025. Statutory 15-Day Filing Deadline (Responsibility of the Company): 25 September 2025. Actual Date Company Filed Form ADT-1 with ROC Bengaluru: 04 October 2025 (24 calendar days post-AGM → 9 days overdue).',
        ],
      },
      {
        heading: '2. Direct Eligibility Certificate Dated 05 September 2025 (Part 1 of Twist)',
        paragraphs: [
          'Firm Declaration signed by CA P. Nambiar: "We confirm M/s Nambiar, Menon & Co. satisfies Sec. 141 limits. None of our three partners (CA P. Nambiar, CA R. Menon, CA S. Nair) directly holds any equity shares or securities in Cauvery Refractories & Alloys Ltd." [Silent on subsidiary shareholding by partners’ relatives.]',
        ],
      },
    ],
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Group Subsidiary Structure & Relative Shareholding Register (Deccan Ferro-Silicon)',
    category: 'Independence & Shareholding File',
    date: '2026-04-28',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 2 of the hidden twist alongside EX-02: Cauvery Refractories owns 78.00% of subsidiary Deccan Ferro-Silicon Pvt. Ltd., where Mrs. Priya Menon (spouse of Partner CA R. Menon) has held 18,000 equity shares (Face Value ₹10 = ₹1.80 Lakhs > ₹1.00 L cap; Market Value ₹4.60 Lakhs) since 14 July 2024—disqualifying the firm under Sec. 141(3)(d)(i) & triggering Sec. 141(4) vacation.',
    summary:
      'MCA subsidiary shareholding schedule and relative beneficial-ownership trace cross-checked during compliance inspection.',
    unitNote: 'Parent holds 78.00% equity of Deccan Ferro-Silicon Pvt. Ltd. (Subsidiary under Sec. 2(87)).',
    columns: [
      { key: 'entity', label: 'Group Company / Relationship', type: 'text', align: 'left' },
      { key: 'holder', label: 'Shareholder & Link', type: 'text', align: 'left' },
      { key: 'shares', label: 'Shares Held', type: 'number', align: 'right' },
      { key: 'faceValueLakhs', label: 'Face Value (₹ L)', type: 'currency', align: 'right' },
      { key: 'acquiredDate', label: 'Date Acquired & MV', type: 'text', align: 'left' },
    ],
    rows: [
      {
        entity: 'Cauvery Refractories & Alloys Ltd. (Parent)',
        holder: 'CA P. Nambiar / CA R. Menon / CA S. Nair',
        shares: 0,
        faceValueLakhs: 0.0,
        acquiredDate: 'Direct holdings = Nil (Matches EX-02 declaration)',
      },
      {
        entity: 'Deccan Ferro-Silicon Pvt. Ltd. (78%-Owned Subsidiary)',
        holder: 'Mrs. Priya Menon (Spouse / Relative of Partner CA R. Menon)',
        shares: 18000,
        faceValueLakhs: 1.8,
        acquiredDate: 'Acquired 14 July 2024 (Pre-Appointment); FV ₹10/sh; Market Value ₹4.60 L',
      },
    ],
    footnote:
      'Holding held continuously since 14 July 2024—over 13 months PRIOR to the 10 September 2025 appointment AGM.',
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Draft 29 May 2026 EGM Removal Resolution & Sec. 143(12) Fraud Investigation Memo',
    category: 'Resolutions & Statutory Powers',
    date: '2026-05-03',
    kind: 'document',
    issuer: 'Legal & Secretarial Desk — Cauvery Refractories & Alloys Ltd.',
    referenceNo: 'CRAL-EGM-REM-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents the unlawful mid-term removal attempt (Ordinary EGM Resolution bypassing prior Central Government Form ADT-2 approval, Special Resolution, and auditor hearing under Sec. 140(1)) triggered specifically after auditors uncovered a ₹1.35 Crore (≥ ₹1 Cr) procurement fraud requiring Sec. 143(12) Form ADT-4 reporting.',
    summary:
      'Circulated draft EGM notice seeking mid-term removal of M/s Nambiar, Menon & Co., paired with the underlying Sec. 143(12) fraud note.',
    sections: [
      {
        heading: '1. Draft EGM Notice for 29 May 2026 (Mid-Term Removal Attempt)',
        paragraphs: [
          'Proposed Ordinary Resolution: "RESOLVED THAT pursuant to Board resolution dated 02 May 2026, M/s Nambiar, Menon & Co. be and are hereby removed as Statutory Auditors prior to expiry of their 5-year term with immediate effect by Ordinary Resolution."',
          'Procedural Status Check: ZERO application filed with Central Government (Form ADT-2 not filed); NO Special Resolution proposed; NO written representation or hearing opportunity scheduled for the auditors.',
        ],
      },
      {
        heading: '2. Underlying Audit Power & Duty File — Sec. 143(1) & Sec. 143(12)',
        paragraphs: [
          'During April 2026 verification under Sec. 143(1), M/s Nambiar, Menon & Co. uncovered systematic fictitious scrap invoicing of ₹1.35 Crores (₹135.00 L) orchestrated by VP (Procurement). Because suspected officer-committed fraud equals/exceeds ₹1.00 Crore, statutory Sec. 143(12) & Rule 13 Form ADT-4 reporting to Board/Audit Committee and Central Government applies.',
        ],
      },
    ],
  },
];
