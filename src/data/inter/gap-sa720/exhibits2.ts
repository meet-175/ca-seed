import type { CaseExhibit } from '../types';

export const GAP_SA720_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Email Thread: CFO & Company Secretary Pushback on Glossy Proof & Report Section',
    category: 'Client Correspondence',
    date: '2026-05-15',
    kind: 'email',
    subject: 'RE: FY 2025–26 Annual Report Print Deadline — Glossy Pages & Auditor’s Report',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents both management pushbacks: (1) CFO Mehul Kulkarni treating the Glossy Highlights as a non-statutory PR brochure where the auditor should ignore discrepancies or else wrongly qualify the FS Opinion; and (2) CS Rohini Deshpande demanding omission of the "Other Information" section or requesting an assurance line claiming the Board/Annual Report is error-free.',
    summary:
      'Pre-sign-off email chain from CFO Mehul Kulkarni and CS Rohini Deshpande resisting SA 720 revisions and report disclosure.',
    thread: [
      {
        id: 'em-01',
        from: 'Mehul Kulkarni, CFO <m.kulkarni@deccanbearings.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '15 May 2026 · 09:40 AM',
        body: [
          'Dear Arvind,',
          'Our glossy print layout is already at the press for AGM dispatch. Those "Year at a Glance" numbers and Segment charts are just PR highlights prepared by our agency—not statutory financial statements. Please ignore any minor ₹ Lakhs vs ₹ Crores typos or table totals; besides, unless you plan to modify the Financial Statements Opinion itself, why raise SA 720 at all?',
        ],
      },
      {
        id: 'em-02',
        from: 'Rohini Deshpande, Company Secretary <cs@deccanbearings.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        cc: 'Mehul Kulkarni, CFO <m.kulkarni@deccanbearings.example>',
        timestamp: '15 May 2026 · 10:15 AM',
        body: [
          'Agreed—to hit tonight’s filing deadline without re-printing pages 2–6, please simply omit the "Other Information" section from your Independent Auditor’s Report (we can pretend the Chairman’s Statement won’t be handed over until next week), OR include a one-liner confirming your firm expresses an Unmodified Assurance Opinion that our Annual Report contains zero misstatements.',
        ],
      },
      {
        id: 'em-03',
        from: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        to: 'Audit Senior <audit.desk@deshmukhca.example>',
        timestamp: '15 May 2026 · 10:45 AM',
        body: [
          'Check every figure in EX-02 and EX-03 against EX-01, quantify each variance against Overall Materiality (₹3.00 Cr), prepare the TCWG Findings Note, and draft the SA 720 "Other Information" report section assuming management refuses to re-print.',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'SA 720 Independent Auditor’s Report "Other Information" Structure',
    category: 'Auditing Standards Reference',
    date: '2026-05-12',
    kind: 'document',
    issuer: 'Technical Standards Desk — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-SA720-TPL-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies the mandatory SA 720 wording elements when OI is obtained prior to the auditor’s report date and contains uncorrected material misstatements: identification of OI, management responsibility, explicit "no opinion / no assurance conclusion" statement, and clear description of uncorrected misstatements—while also outlining listed-entity post-report OI rules.',
    summary:
      'Compliant SA 720 report template covering pre-report OI obtained with uncorrected misstatements and listed-entity post-report OI rules.',
    sections: [
      {
        heading: '1. Mandatory Elements of the "Other Information" Report Section',
        paragraphs: [
          'Identify the Other Information obtained prior to the report date (Annual Report including Financial Highlights, Segment Overview, Chairman’s Message, MD&A & Board’s Report); state management/TCWG responsibility for OI.',
          'Explicitly state: "Our opinion on the financial statements does not cover the other information and we do not express any form of assurance conclusion thereon."',
          'Describe the auditor’s responsibility to read OI for material inconsistency with the FS or audit knowledge, and conclude: "If, based on the work we have performed on the other information that we obtained prior to the date of this auditor’s report, we conclude that there is a material misstatement of this other information, we are required to report that fact. As described below, we have concluded that such uncorrected material misstatements exist..."',
        ],
      },
      {
        heading: '2. Listed Entity Timing Nuance (OI Obtained After Report Date)',
        paragraphs: [
          'For an audit of a listed entity where part of OI is expected to be obtained AFTER the report date, SA 720 still requires mentioning that expected OI in the report and reading it once received—never using delayed delivery as an excuse to ignore inconsistencies. Here EX-02 and EX-03 were ALREADY received on 14 May 2026 prior to sign-off.',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Standalone Investor Day Press Release (20 April 2026 Website Post)',
    category: 'External Media File',
    date: '2026-04-20',
    kind: 'document',
    issuer: 'Investor Relations — Deccan Precision Bearings Listed Ltd.',
    referenceNo: 'DPBL-PR-WEB-07',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant / scope-boundary distractor: standalone website press releases NOT included in the Annual Report fall outside SA 720; furthermore its quoted numbers (Revenue ₹480.00 Cr, PAT ₹45.00 Cr) cleanly match EX-01.',
    summary:
      'Separate April 2026 Investor Day press brief published on the corporate website independent of the Annual Report.',
    sections: [
      {
        heading: '1. Investor Day Press Summary (Outside Annual Report)',
        paragraphs: [
          'Published 20 April 2026 strictly on the company’s media portal (not bound inside the Annual Report). Quotes provisional FY 2025–26 Revenue of ₹480.00 Cr and PAT of ₹45.00 Cr, matching EX-01.',
        ],
      },
    ],
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Annual Report Design & Printing Vendor Voucher (₹0.11 Cr)',
    category: 'Routine Expense Voucher',
    date: '2026-05-06',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: documents ₹0.11 Cr (< CTT ₹0.15 Cr) commercial printing accrual verified inside EX-01 Expenses with zero audit or SA 720 exceptions.',
    summary:
      'Vouching extract for external Annual Report print & bindery vendor invoice.',
    unitNote: 'Amounts in ₹ Crores. Below Clearly Trivial Threshold (₹0.15 Cr).',
    columns: [
      { key: 'vendor', label: 'Vendor & Description', type: 'text', align: 'left' },
      { key: 'amountCr', label: 'Invoice Amt (₹ Cr)', type: 'currency', align: 'right' },
      { key: 'vouchingStatus', label: 'Audit Status', type: 'text', align: 'left' },
    ],
    rows: [
      {
        vendor: 'Sahyadri Printworks Pvt. Ltd. — Annual Report Typesetting & Print',
        amountCr: 0.11,
        vouchingStatus: 'Vouched to PO, GST tax invoice & expense accrual in EX-01; 0 exceptions.',
      },
    ],
  },
];
