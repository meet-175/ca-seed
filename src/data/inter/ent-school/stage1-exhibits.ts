import type { CaseExhibit } from '../types';

export const ENT_SCHOOL_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Trust Deed Extract & Charity Commissioner / CBSE Registration Certificates',
    category: 'Constitution & Regulatory',
    date: '2026-04-02',
    kind: 'document',
    issuer: 'Vidya Vikas Public Charitable Trust (Reg. E-48291/Pune)',
    referenceNo: 'NHP-DEED-S1-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the governing constitution of Nalanda Horizon Public School: Public Charitable Trust created strictly for educational objects, requiring DUAL-TRUSTEE signature for any single payment above ₹50,000, strictly prohibiting private pecuniary benefit to trustees or relatives (Sec. 13(1)(c) trigger), and banning non-refundable Capitation Fees under CBSE Affiliation Bye-Laws / State Fee Regulation.',
    summary:
      'Trust Deed clauses on charitable objects, dual-signature authorisation, prohibited trustee benefits, and CBSE / Public Trust registration details.',
    sections: [
      {
        heading: '1. Registration & Governing Body',
        paragraphs: [
          'Trust Name: Vidya Vikas Public Charitable Trust (Reg. No. E-48291/Pune, 15 June 2012; Fictional). Institution: Nalanda Horizon Public School (CBSE K–12, Pune).',
          'Key Clauses: Clause 4 (Solely educational, non-profit objects); Clause 9 (Dual-trustee written approval mandatory for contracts/payments > ₹50,000); Clause 12 (Zero private benefit/unapproved remuneration to trustees or their specified relatives); Clause 14 (Restricted Building & Endowment funds cannot be diverted to general running expenses).',
        ],
      },
      {
        heading: '2. Regulatory & Income-Tax Registration Snapshot',
        paragraphs: [
          'CBSE Affiliation Bye-Laws & State Education Fee Act: Strict prohibition on collecting capitation fees or mandatory "admission donations" above published fee schedules.',
          'Income-tax Registration: Sec. 12AB registration active (note Finance (No. 2) Act, 2024 transition of Sec. 10(23C)(vi) regime into Sec. 11/12AB). Tax Audit Form 10B / 10BB threshold check required before filing!',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Trial Balance — Nalanda Horizon Public School (31 March 2026)',
    category: 'Financial Statements',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the balanced ₹400.00 Lakhs Draft Trial Balance (Dr = Cr). Draft Total Income = Fee Income ₹178.00 + Grants/Donations ₹40.00 = ₹218.00 L; Draft Revenue Expenditure = Payroll ₹108.00 + OpEx ₹46.00 + Scholarships ₹12.00 = ₹166.00 L → Draft Surplus = ₹52.00 Lakhs (Draft BS = ₹234.00 L).',
    summary:
      'Unadjusted balanced Trial Balance of Vidya Vikas Public Charitable Trust (Nalanda Horizon Public School) as at 31 March 2026.',
    unitNote: 'Amounts in ₹ Lakhs. All fund, payroll, and income accounts remain subject to Stages 2–4 verification.',
    columns: [
      { key: 'account', label: 'Ledger Account', type: 'text', align: 'left' },
      { key: 'debit', label: 'Debit (₹ L)', type: 'currency', align: 'right' },
      { key: 'credit', label: 'Credit (₹ L)', type: 'currency', align: 'right' },
      { key: 'note', label: 'Audit Observation / Flag', type: 'text', align: 'left' },
    ],
    rows: [
      { account: 'School Campus & Lab Equipment (Net PPE)', debit: 120.0, credit: 0.0, note: 'Verified opening/existing assets' },
      { account: 'Science Wing Construction (CWIP)', debit: 20.0, credit: 0.0, note: 'Pending Stage 3 Building Fund check' },
      { account: 'Endowment & Reserve Investments', debit: 52.0, credit: 0.0, note: 'Pending Stage 3 Sec. 11(5) check!' },
      { account: 'Tuition Fee Receivable', debit: 8.0, credit: 0.0, note: 'Current year academic arrears' },
      { account: 'Bank & Cash (₹19 L Gen + ₹15 L Escrow)', debit: 34.0, credit: 0.0, note: 'Includes ₹15 L Building escrow' },
      { account: 'Teaching & Admin Staff Payroll', debit: 108.0, credit: 0.0, note: 'Pending Stage 2 vouching!' },
      { account: 'School Operating & Maintenance OpEx', debit: 46.0, credit: 0.0, note: 'Includes ₹5 L State Lab spend' },
      { account: 'Merit Scholarships Disbursed', debit: 12.0, credit: 0.0, note: 'Student award files verified' },
      { account: 'General Unrestricted Fund (Opening)', debit: 0.0, credit: 82.0, note: 'Opening 01 Apr 2025 balance' },
      { account: 'Restricted Endowment Corpus Fund', debit: 0.0, credit: 52.0, note: 'Opening ₹40 L + FY ₹12 L corpus' },
      { account: 'Restricted Building Fund (Science Wing)', debit: 0.0, credit: 35.0, note: 'Dedicated construction fund' },
      { account: 'Creditors & Statutory Dues (PF/TDS)', debit: 0.0, credit: 13.0, note: 'Routine March payables' },
      { account: 'Draft Tuition & Term Fee Income', debit: 0.0, credit: 178.0, note: 'Pending Stage 2 sequence check!' },
      { account: 'Draft Grants & Donations Income', debit: 0.0, credit: 40.0, note: 'Pending Stage 3 grant review!' },
    ],
    footnote:
      'Total Debits = ₹400.00 Lakhs | Total Credits = ₹400.00 Lakhs. Draft Total Income = ₹218.00 L | Draft Exp = ₹166.00 L | Draft Surplus = ₹52.00 L (Draft BS = ₹234.00 L).',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'Internal Memo & Email — Trustee-Spouse Retainer & Form 10B/12AB Status',
    category: 'Governance & Tax Compliance',
    date: '2026-04-03',
    kind: 'email',
    subject: 'FY 2025–26 Audit: Academic Advisor Payment & Tax Form Query',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1: Managing Trustee Mr. Rajeshwar Deshpande unilaterally approved a ₹6.00 L annual "Academic Advisor" payment to his spouse Mrs. Sunita Deshpande — violating Trust Deed Clause 9 (dual-trustee sign-off > ₹50,000) AND Clause 12 (no trustee-related pecuniary benefit → Sec. 13(1)(c) specified-person risk!), while the accountant flags uncertainty over Form 10B vs 10BB and Sec. 10(23C)/12AB transition.',
    summary:
      'Email thread revealing single-signature approval of a trustee-spouse retainer and pending Form 10B/10BB tax audit checklist.',
    thread: [
      {
        id: 'em-01',
        from: 'Mr. Rajeshwar Deshpande <trustee@nalandahorizon.example>',
        to: 'Accounts Officer <accounts@nalandahorizon.example>',
        timestamp: '03 Apr 2026 · 09:30 AM',
        body: [
          'Keep Mrs. Sunita Deshpande’s ₹6.00 L annual "Academic Advisor" retainer inside Staff Payroll under my single approval — no need to trouble the Board with a second trustee signature.',
          'Also, our consultant isn’t sure whether we should file Form 10B or Form 10BB this year after the Sec. 10(23C) merger — tell the auditor we’ll pick whichever looks simpler!',
        ],
      },
    ],
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'FY 2026–27 Academic Session Term-1 Admission & Fee Notice (10 Feb 2026)',
    category: 'Fee Circular Clue',
    date: '2026-02-10',
    kind: 'document',
    issuer: 'Principal’s Office — Nalanda Horizon Public School',
    referenceNo: 'NHP-CIRC-2627-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Plants the crucial early clue leading straight into Stage 2’s Core Twist (Advance Fees Treated as Income!): The notice instructs parents to pay FY 2026–27 Term-1 Tuition Fees (April–September 2026) between 18 February and 31 March 2026 to confirm next year’s seats — requiring Stage 2 to inspect sequential fee receipts RCP-1601 to RCP-1840 for revenue cut-off!',
    summary:
      'Parent circular announcing early collection of next academic year (FY 2026–27) Term-1 fees during February–March 2026.',
    sections: [
      {
        heading: 'Early Renewal Fee Schedule (Academic Year 2026–27)',
        paragraphs: [
          'Parents of continuing students are requested to remit Term-1 Tuition Fees for Academic Year 2026–27 (commencing 01 April 2026) between 18 February 2026 and 31 March 2026. Receipts will be issued sequentially on the school ERP.',
          'Audit Note Passed to Stage 2: Check whether February–March 2026 advance collections for FY 2026–27 were wrongly booked into FY 2025–26 Draft Fee Income (₹178.00 L)!',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Legal & Tax Exemption Reference — Sec. 11/12AB, 10(23C) & Form 10B/10BB',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Trust & Charitable Entities Technical Committee',
    referenceNo: 'IT-SCH-S1-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides statutory rules for Stage 1: exemption hinges on strict compliance with Trust Deed objects, Sec. 12AB registration, Sec. 13(1)(c) prohibition on unreasonable trustee/relative benefits, and timely filing of the correct audit report (Form 10B vs Form 10BB based on income/foreign contribution thresholds).',
    summary:
      'Technical summary of Trust Deed governance, Sec. 12AB/10(23C) merger rules, Form 10B vs 10BB, and Sec. 13(1)(c) restrictions.',
    sections: [
      {
        heading: '1. Registration, Merger & Form 10B vs 10BB',
        paragraphs: [
          'Educational trusts claiming exemption under Sec. 11 / 12AB (note Finance (No. 2) Act, 2024 phased out new Sec. 10(23C)(vi) approvals into Sec. 11/12AB from 1 Oct 2024). Choosing Form 10B vs Form 10BB depends on statutory thresholds (e.g., total income > ₹5 Cr, foreign contribution, or outside-India application triggers Form 10B; otherwise Form 10BB).',
        ],
      },
      {
        heading: '2. Trust Deed Breaches & Sec. 13(1)(c) Specified-Person Risk',
        paragraphs: [
          'Payments to a trustee’s spouse without Board approval, dual signature (> ₹50,000), or documented commensurate services constitute BOTH a Trust Deed breach AND a Sec. 13(1)(c)/(3) specified-person violation jeopardising exemption on the diverted benefit.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Annual School Bus Fleet Motor Insurance Policy Receipt (₹1.85 Lakhs)',
    category: 'Routine Insurance Record',
    date: '2026-01-19',
    kind: 'document',
    issuer: 'Sahyadri General Insurance Co. Ltd.',
    referenceNo: 'NHP-INS-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms annual third-party/comprehensive insurance for 4 school buses (₹1.85 L paid digitally via general bank account, already inside ₹46.00 L OpEx) with dual-trustee approval and zero governance or tax issue.',
    summary: 'Clean renewal policy for school transport fleet insurance.',
    sections: [
      {
        heading: 'Clean Fleet Insurance Verification',
        paragraphs: [
          'Motor insurance premium of ₹1.85 Lakhs paid via NEFT with dual-trustee voucher approval (included in ₹46.00 L OpEx). Zero deed breach or tax-exemption defect.',
        ],
      },
    ],
  },
];
