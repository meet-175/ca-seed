import type { CaseExhibit } from '../types';

export const GAP_SA720_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Audited Financial Statements & Notes Summary (31 March 2026)',
    category: 'Audited Financial Statements',
    date: '2026-05-11',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the final audited baseline alongside EX-02: Revenue ₹480.00 Cr (Industrial ₹310.00 + Automotive ₹130.00 + Export Spares ₹40.00 Cr), PBT ₹60.00 Cr (OM ₹3.00 Cr), PAT ₹45.00 Cr, Total Borrowings ₹130.00 Cr (LT ₹95.00 + ST ₹35.00 Cr), and Note 21 R&D Spend ₹4.80 Cr (₹480.00 Lakhs).',
    summary:
      'Final verified FY 2025–26 Statement of Profit & Loss, Segment Note 28, Borrowings Note 14, and R&D Note 21 cleared for an Unmodified Audit Opinion.',
    unitNote:
      'All monetary values strictly in ₹ Crores. Overall Materiality (5% Audited PBT ₹60.00 Cr) = ₹3.00 Cr | PM = ₹2.25 Cr | CTT = ₹0.15 Cr.',
    columns: [
      { key: 'caption', label: 'Audited FS Line / Note Reference', type: 'text', align: 'left' },
      { key: 'fy25Cr', label: 'FY 2024–25 (₹ Cr)', type: 'currency', align: 'right' },
      { key: 'fy26Cr', label: 'FY 2025–26 (₹ Cr)', type: 'currency', align: 'right' },
      { key: 'auditNote', label: 'Final Audit Verification Status', type: 'text', align: 'left' },
    ],
    rows: [
      {
        caption: 'Revenue — Industrial Bearings (Note 28)',
        fy25Cr: 280.0,
        fy26Cr: 310.0,
        auditNote: '100% reconciled to ERP dispatch & GSTR-1',
      },
      {
        caption: 'Revenue — Automotive Bearings (Note 28)',
        fy25Cr: 115.0,
        fy26Cr: 130.0,
        auditNote: 'Verified OEM schedules & e-way bills',
      },
      {
        caption: 'Revenue — Export Spares (Note 28)',
        fy25Cr: 35.0,
        fy26Cr: 40.0,
        auditNote: 'Confirmed to shipping bills & EEFC receipts',
      },
      {
        caption: 'Total Revenue from Operations',
        fy25Cr: 430.0,
        fy26Cr: 480.0,
        auditNote: 'Sum = 310.00 + 130.00 + 40.00 = ₹480.00 Cr cleanly',
      },
      {
        caption: 'Total Expenses (incl. ₹0.11 Cr printing EX-08)',
        fy25Cr: 378.0,
        fy26Cr: 420.0,
        auditNote: 'All accruals & cut-off tested with zero unadjusted errors',
      },
      {
        caption: 'Audited Profit Before Tax (PBT)',
        fy25Cr: 52.0,
        fy26Cr: 60.0,
        auditNote: 'Base for OM (5% = ₹3.00 Cr)',
      },
      {
        caption: 'Audited Profit After Tax (PAT) [Tax ₹15.00 Cr]',
        fy25Cr: 39.0,
        fy26Cr: 45.0,
        auditNote: 'Reconciled to ITR computation & deferred tax',
      },
      {
        caption: 'R&D & Precision Testing Expenditure (Note 21)',
        fy25Cr: 4.1,
        fy26Cr: 4.8,
        auditNote: 'Note 21 footnote: ₹4.80 Crores (= ₹480.00 Lakhs)',
      },
      {
        caption: 'Total Borrowings (Note 14: LT ₹95.00 Cr + ST ₹35.00 Cr)',
        fy25Cr: 142.0,
        fy26Cr: 130.0,
        auditNote: 'Confirmed directly under SA 505; Equity ₹260.00 Cr (D/E 0.50:1)',
      },
    ],
    footnote:
      'Audit evidence for all financial statement captions is complete and unmodified. Zero uncorrected misstatements exist inside the financial statements.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Glossy Annual Report Proof — Financial Highlights & Segment KPI Table',
    category: 'Annual Report — Other Information',
    date: '2026-05-14',
    kind: 'document',
    issuer: 'Corporate Communications & Investor Relations — Deccan Precision Bearings Listed Ltd.',
    referenceNo: 'DPBL-AR26-GLOSSY-02',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves BOTH halves of the hidden twist when compared with EX-01: (1) Subtle Unit Mismatch — prints R&D Spend as "₹480.00 Cr" under the ₹ Crores header (copied from ₹480.00 Lakhs instead of audited ₹4.80 Cr = ₹475.20 Cr overstatement); and (2) Total Mismatch — prints Export Spares as ₹65.00 Cr so segments actually sum to ₹505.00 Cr while the Total line still prints ₹480.00 Cr (₹25.00 Cr error).',
    summary:
      'Print-ready designer proof of pages 4–6 ("Year at a Glance" & "Revenue Engine") of the FY 2025–26 Glossy Annual Report received prior to audit report sign-off.',
    sections: [
      {
        heading: 'Page 4 — Year at a Glance (All Amounts Stated in ₹ Crores)',
        paragraphs: [
          'Revenue from Operations: ₹480.00 Cr (+11.6% YoY) | Profit Before Tax: ₹60.00 Cr | Profit After Tax: ₹45.00 Cr.',
          'Research, Metallurgy & Precision Testing Investment (₹ in Crores): ₹480.00 Cr — "Reinvesting heavily in next-generation CNC metrology and bearing endurance labs."',
        ],
      },
      {
        heading: 'Page 6 — Segment Revenue Breakdown (Amounts in ₹ Crores)',
        paragraphs: [
          'Industrial Bearings Division: ₹310.00 Cr | Automotive OEM Bearings: ₹130.00 Cr | Export Spares & Aftermarket: ₹65.00 Cr | Total Revenue from Operations: ₹480.00 Cr.',
          '[Audit Inspector Note: Check arithmetic sum of the three printed segment lines against the printed ₹480.00 Cr total and against EX-01 Note 28.]',
        ],
      },
    ],
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Glossy Annual Report Proof — Chairman’s Message & MD&A Extract',
    category: 'Annual Report — Other Information',
    date: '2026-05-14',
    kind: 'document',
    issuer: 'Office of the Chairman & MD&A Drafting Committee',
    referenceNo: 'DPBL-AR26-CHM-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Contains a third material inconsistency against EX-01 Note 14: Chairman claims Total Borrowings were reduced to ₹95.00 Cr (Debt-Equity 0.37:1), completely omitting ₹35.00 Cr of Short-Term working capital borrowings from audited ₹130.00 Cr Total Borrowings (actual D/E 0.50:1).',
    summary:
      'Draft Chairman’s Statement (Pages 2–3) and Management Discussion & Analysis Debt Overview (Page 12) included in the Annual Report package.',
    sections: [
      {
        heading: '1. Chairman’s Statement to Shareholders (Pages 2–3)',
        paragraphs: [
          '"Dear Shareholders, FY 2025–26 marked resilient execution across Pune and Chakan plants. Revenue reached ₹480.00 Crores and Net Profit After Tax stood at ₹45.00 Crores."',
          '"Disciplined treasury management also reduced our Total Borrowings as at 31 March 2026 to just ₹95.00 Crores against Shareholders’ Equity of ₹260.00 Crores—achieving a conservative 0.37:1 Debt-to-Equity ratio."',
        ],
      },
      {
        heading: '2. MD&A Capital Structure Note (Page 12)',
        paragraphs: [
          '"With Total Debt lowered to ₹95.00 Crores, Deccan Precision enters FY 2026–27 with minimal short-term debt reliance."',
        ],
      },
    ],
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'SA 720 Technical Guidance — Other Information Scope, Reading & Reporting',
    category: 'Auditing Standards Reference',
    date: '2026-05-05',
    kind: 'document',
    issuer: 'Technical Standards Desk — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-SA720-REF-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Defines SA 720 boundary rules: Annual Report contents (Chairman’s Letter, Highlights, MD&A, Board’s Report) constitute Other Information, whereas standalone press releases outside the Annual Report do not; explains reading duties, no-assurance disclaimer, TCWG escalation, and preserving an Unmodified FS opinion when only OI is misstated.',
    summary:
      'Firm technical reference note on SA 720 Other Information obligations, escalation steps, and listed-entity reporting rules.',
    sections: [
      {
        heading: '1. What Constitutes "Other Information" Under SA 720',
        paragraphs: [
          'Other Information comprises financial or non-financial information (other than the financial statements and the auditor’s report) included in an entity’s Annual Report—such as Financial Highlights, Segment Overviews, Chairman’s Message, MD&A, and the Board’s Report. Standalone Investor Day press releases or website posts NOT forming part of the Annual Report fall outside SA 720.',
        ],
      },
      {
        heading: '2. Reading Duty, No Assurance & Uncorrected Misstatement Escalation',
        paragraphs: [
          'The auditor reads and considers OI for material inconsistencies with: (a) the Financial Statements, and (b) knowledge obtained in the audit—and remains alert for material misstatements unrelated to the FS (such as internal arithmetic totals). The auditor does NOT audit OI and expresses NO audit opinion or assurance conclusion on OI.',
          'If a material misstatement exists in OI and management refuses to correct it: (1) communicate to Those Charged With Governance (TCWG); (2) keep the FS Opinion UNMODIFIED (if FS are accurate); and (3) describe the uncorrected material misstatement(s) in the "Other Information" section of the Auditor’s Report (or withdraw where legally permitted).',
        ],
      },
    ],
  },
];
