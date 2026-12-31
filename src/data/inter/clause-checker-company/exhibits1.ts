import type { CaseExhibit } from '../types';

export const COMPANY_AUDIT_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'EX-01',
    code: 'EX-01',
    title: 'Appointment History, Form ADT-1 Register & Section 141(3)(g) Declaration',
    category: 'Batch 1 · Governance & Eligibility',
    date: '2026-04-08',
    kind: 'document',
    summary:
      'Statutory auditor tenure register across Beta Industrial Holdings Ltd., Gamma Textiles Ltd., and Delta Components Pvt. Ltd., together with Engagement Partner Vikram Deshmukh’s Section 141(3)(g) audit-count declaration.',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes Engagement Partner Harish Menon’s completed 5-year individual tenure at listed Beta Industrial Holdings Ltd. (barring a consecutive 2nd term u/s 139(2)) and provides the 17 countable + 3 exempt breakdown for Engagement Partner Vikram Deshmukh’s Section 141(3)(g) ceiling check.',
    issuer: 'Group Secretarial & Compliance Cell',
    referenceNo: 'REG-SEC139 / FY26-B1',
    sections: [
      {
        heading: '1. Group Statutory Auditor Appointment & Form ADT-1 Register',
        paragraphs: [
          'Beta Industrial Holdings Ltd. (Listed Public Company; CIN L24100GJ2018PLC0COOL; Paid-up Capital Rs 35.00 Crore; Turnover Rs 420.00 Crore): At the 7th AGM held on 24 September 2021, Engagement Partner Harish Menon (Individual Practicing Chartered Accountant, Membership No. DEMOMEM123461) was appointed statutory auditor for a 5-year term covering FY 2021-22 through FY 2025-26 (Form ADT-1 PLAY4567). His first 5-year term concludes at the 12th AGM in September 2026. Prior auditor M/s Rao & Nair rotated off in FY 2020-21.',
          'Gamma Textiles Ltd. (Listed Peer Entity; CIN L17110MH2015PLC0GAME): M/s Deshmukh & Co., Chartered Accountants (DEMOFRN123460) were appointed at the AGM held on 22 September 2023 for their first 5-year term covering FY 2023-24 through FY 2027-28 (Form ADT-1 STAR5678).',
          'Delta Components Pvt. Ltd. (Wholly Owned Subsidiary of Beta; CIN U74990TN2019PTC0POWR; Paid-up Capital Rs 8.00 Crore; Turnover Rs 68.00 Crore): M/s Deshmukh & Co. (DEMOFRN123460) hold office for their first 5-year term from FY 2022-23 through FY 2026-27 (Form ADT-1 HERO6789).',
        ],
      },
      {
        heading: '2. Partner Section 141(3)(g) Audit Ceiling Declaration — Engagement Partner Vikram Deshmukh',
        paragraphs: [
          'Signed eligibility certificate submitted by Engagement Partner Vikram Deshmukh (Managing Partner, M/s Deshmukh & Co., DEMOFRN123460) for FY 2026-27 acceptance screening lists 20 total existing company audits held in his name: 4 listed public companies (including Gamma Textiles Ltd.), 6 unlisted public companies, and 7 private companies having paid-up share capital of Rs 100 crore or more (Countable Subtotal = 17 companies).',
          'In addition, the schedule records 3 excluded entities: 1 One Person Company (OPC), 1 Small Company under Section 2(85), and 1 Private Company with paid-up share capital below Rs 100 crore that has committed zero default in filing financial statements (Section 137) or annual returns (Section 92). Total existing engagements = 17 + 3 = 20 companies, of which 17 count toward the statutory 20-company per-partner cap.',
        ],
      },
      {
        heading: '3. Routine Secretarial Governance Note (Compliant Background)',
        paragraphs: [
          'Form MGT-14 filings for routine working-capital borrowing limits (Section 180) and four quarterly Audit Committee meeting quorums (100% independent director attendance) during FY 2025-26 were verified cleanly with ROC acknowledgement receipts on file.',
        ],
      },
    ],
    footerNote:
      'Countable Sec 141(3)(g) reconciliation: 4 Listed + 6 Unlisted Public + 7 Private (>= Rs 100 Cr) = 17 countable; adding 3 excluded = 20 total entities.',
  },
  {
    id: 'EX-02',
    code: 'EX-02',
    title: 'Beta & Gamma Board and AGM Resolutions Extract',
    category: 'Batch 1 · Board & AGM Minutes',
    date: '2026-04-08',
    kind: 'document',
    summary:
      'Certified extracts of Beta Industrial Holdings Ltd.’s Board meeting dated 28 March 2026 regarding auditor rotation and Gamma Textiles Ltd.’s 2024 AGM notice regarding annual ratification.',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents Beta Board’s non-compliant proposal to re-appoint individual auditor Engagement Partner Harish Menon for a 2nd 5-year term u/s 139(2), alongside Gamma’s lawful omission of annual AGM ratification post the Companies (Amendment) Act, 2017.',
    issuer: 'Office of the Company Secretary · Beta & Gamma',
    referenceNo: 'BM-BETA-2603 / AGM-GAMMA-24',
    sections: [
      {
        heading: '1. Beta Industrial Holdings Ltd. — Board Meeting Extract (28 March 2026)',
        paragraphs: [
          'Item 04 (Proposed Re-Appointment of Incumbent Individual Auditor): "RESOLVED THAT, pursuant to the Audit Committee’s continuity request, Engagement Partner Harish Menon (Individual Practicing CA, M. No. DEMOMEM123461), having completed his first 5-year term (FY 2021-22 to FY 2025-26), be and is hereby recommended to shareholders at the 12th AGM for re-appointment for a second consecutive term of five years (FY 2026-27 to FY 2030-31) on the grounds that rotation under Section 139(2) allows two consecutive 5-year terms."',
          'Item 05 (Standby Contingency Proposal): "RESOLVED FURTHER THAT, should statutory rotation disallow re-appointing Engagement Partner Harish Menon, the Company Secretary shall evaluate appointing M/s Deshmukh & Co. (DEMOFRN123460; signing partner Engagement Partner Vikram Deshmukh) for a first 5-year term subject to Section 141 eligibility clearance."',
        ],
      },
      {
        heading: '2. Gamma Textiles Ltd. — AGM Minutes Extract (20 September 2024)',
        paragraphs: [
          'Item 03 (Statutory Auditor Continuation Note): Company Secretary placed on record: "M/s Deshmukh & Co. (DEMOFRN123460) were appointed at the AGM on 22 September 2023 for five consecutive years (FY 2023-24 to FY 2027-28). Pursuant to the Companies (Amendment) Act, 2017 (effective May 7, 2018), which omitted the first proviso to Section 139(1), no resolution for annual ratification of the auditor’s appointment is required or tabled at this 2024 AGM."',
        ],
      },
      {
        heading: '3. Irrelevant Routine Board Items (Non-Audit Governance)',
        paragraphs: [
          'Item 06 approved the routine retirement-by-rotation re-appointment of Non-Executive Director Shri R. Narayanan under Section 152 and confirmed timely disbursement of the Rs 1.50/share interim dividend within 30 days of declaration.',
        ],
      },
    ],
  },
  {
    id: 'EX-03',
    code: 'EX-03',
    title: 'Group Auditor & Consultancy Fee Ledger (FY 2025-26)',
    category: 'Batch 1 · Fee & Service Schedule',
    date: '2026-04-09',
    kind: 'table',
    summary:
      'Consolidated FY 2025-26 professional fee ledger across Beta Industrial Holdings Ltd. and subsidiary Delta Components Pvt. Ltd., totaling Rs 37.00 lakh.',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the exact Beta fee breakdown (Rs 18.00 L + Rs 4.50 L + Rs 2.50 L = Rs 25.00 L) and records D&A FinTech Advisors Pvt. Ltd.’s Rs 12.00 L billing to Delta Components Pvt. Ltd., which cross-checks with EX-05 to expose the indirect Section 144 breach.',
    unitNote: 'All billed amounts in Rs lakh (excluding GST) · Reconciled to FY 2025-26 Trial Balance',
    columns: [
      { key: 'voucherRef', label: 'Invoice / Ref', type: 'text', filterable: true },
      { key: 'entity', label: 'Billed Group Company', type: 'text', filterable: true },
      { key: 'payee', label: 'Service Provider', type: 'text' },
      { key: 'description', label: 'Engagement Description', type: 'text' },
      { key: 'amount', label: 'Fee (Rs L)', type: 'number', align: 'right' },
      { key: 'approval', label: 'Approval Record', type: 'text' },
    ],
    rows: [
      {
        voucherRef: 'FEE-BETA-01',
        entity: 'Beta Industrial Holdings Ltd.',
        payee: 'Engagement Partner Harish Menon',
        description: 'Statutory Audit & Limited Review Fees (FY 2025-26)',
        amount: 18.0,
        approval: 'Approved at AGM & Audit Committee',
      },
      {
        voucherRef: 'FEE-BETA-02',
        entity: 'Beta Industrial Holdings Ltd.',
        payee: 'Engagement Partner Harish Menon',
        description: 'Tax Audit u/s 44AB of Income-tax Act, 1961',
        amount: 4.5,
        approval: 'Audit Committee approved · Permissible attestation',
      },
      {
        voucherRef: 'FEE-BETA-03',
        entity: 'Beta Industrial Holdings Ltd.',
        payee: 'Engagement Partner Harish Menon',
        description: 'GST Reconciliation & Export Rebate Certification',
        amount: 2.5,
        approval: 'Audit Committee approved · Permissible certification',
      },
      {
        voucherRef: 'PO-DL-409',
        entity: 'Delta Components Pvt. Ltd.',
        payee: 'D&A FinTech Advisors Pvt. Ltd.',
        description: 'IT Workflow & Governance Review — Phase 1 Milestone',
        amount: 12.0,
        approval: 'Approved by Delta CFO · Consulted via vendor master',
      },
    ],
    footnote:
      'Fee Reconciliation: Beta Statutory/Attestation Subtotal = Rs 18.00 L + Rs 4.50 L + Rs 2.50 L = Rs 25.00 lakh; Delta Consultancy Billing = Rs 12.00 lakh; Total Group Ledger Outflow = Rs 37.00 lakh.',
  },
];
