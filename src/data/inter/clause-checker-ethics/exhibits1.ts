import type { CaseExhibit } from '../types';

export const ETHICS_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'EX-01',
    code: 'EX-01',
    title: 'Fee Proposal, Tax Appeal Mandate & ERP Referral Email',
    category: 'Batch 1 · Fees & Independence',
    date: '2026-04-06',
    kind: 'document',
    summary:
      'Audit engagement fee quote, a proposed 10% contingent fee on a pending tax appeal, and an email forwarding a 2.5% software vendor referral offer.',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents the prohibited 10% contingent fee on Rs 60.00 lakh disputed demand (Rs 6.00 lakh) under Clause 10 of Part I of the First Schedule to the CA Act, 1949, and the prohibited 2.5% ERP vendor commission (Rs 1.00 lakh on Rs 40.00 lakh) under First Schedule Part I Clauses 2 and 3.',
    issuer: 'Office of the CFO · Surya Precision Engineering Ltd.',
    referenceNo: 'SPEL/FIN/2026/041',
    sections: [
      {
        heading: '1. Proposed FY 2025-26 Fee Schedule',
        paragraphs: [
          'Statutory Audit Fee (fixed annual basis): Rs 18.00 lakh excluding GST, payable in two equal tranches upon completion of interim review and signing of the Independent Auditor’s Report.',
          'Additional Tax Appeal Proposal: Surya Precision Engineering Ltd. faces a disputed Income-tax demand of Rs 60.00 lakh before the Commissioner of Income-tax (Appeals). The CFO proposed in writing: "For handling this tax appeal, M/s Kulkarni & Associates will be paid a success fee equal to 10% of any tax demand knocked down — zero fee if the appeal fails."',
        ],
      },
      {
        heading: '2. Prior-Year Pending Audit Fee Balance',
        paragraphs: [
          'The outgoing statutory auditor, CA S. Iyer, issued an email noting that undisputed statutory audit fees of Rs 3.50 lakh for FY 2024-25 remain unpaid beyond 90 days as of 31 March 2026 due to a cash-flow stretch.',
        ],
      },
      {
        heading: '3. Vendor Referral Commission Correspondence',
        paragraphs: [
          'An internal message forwarded to Partner Engagement Partner Neha Kulkarni offers a 2.5% referral commission from ApexERP Solutions Pvt. Ltd. on a proposed Rs 40.00 lakh ERP contract signed by Surya Precision Engineering Ltd. The vendor writes: "No formal disclosure to the Audit Committee is necessary; we can settle Rs 1.00 lakh directly to the partner’s personal account."',
        ],
      },
    ],
    footerNote:
      'Verify contingent fee bar (First Schedule Part I Clause 10) and undisclosed commission bar (First Schedule Part I Clauses 2 & 3).',
  },
  {
    id: 'EX-02',
    code: 'EX-02',
    title: 'Outgoing Auditor Communication File & Firm Website Extract',
    category: 'Batch 1 · Solicitation & NOC',
    date: '2026-04-07',
    kind: 'document',
    summary:
      'Acceptance file for the incoming audit showing absence of prior written communication with the retiring auditor, plus a screenshot of the firm’s public website banner.',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes acceptance without communicating in writing with previous auditor CA S. Iyer (First Schedule Part I Clause 8) and promotional website claims violating Clauses 6 and 7 of Part I of the First Schedule and ICAI Website Guidelines.',
    issuer: 'Compliance Desk · M/s Kulkarni & Associates (DEMOFRN123461)',
    referenceNo: 'KA/COMP/2026/019',
    sections: [
      {
        heading: '1. Communication with Outgoing Auditor',
        paragraphs: [
          'Audit Senior prepared the engagement acceptance checklist stating: "Incoming partner spoke informally by phone with CFO regarding outgoing auditor CA S. Iyer’s exit. No written letter or registered post communication was sent to CA S. Iyer prior to signing the consent letter, because management assured us the transition was amicable."',
          'Under Clause (8) of Part I of the First Schedule to the Chartered Accountants Act, 1949, accepting a position as auditor previously held by another Chartered Accountant without first communicating with him in writing constitutes professional misconduct.',
        ],
      },
      {
        heading: '2. Firm Website Homepage Banner (Archived Snapshot)',
        paragraphs: [
          'Banner text published in March 2026 reads: "M/s Kulkarni & Associates — India’s #1 Statutory Audit Firm! Guaranteed Zero Tax Notices and 100% Clean CARO Opinions for All Listed Clients. Switch Auditors Today for a 20% Discount!"',
          'This website also embeds an auto-populating WhatsApp solicitation popup pushed to visitors and names five listed clients without prior written permission.',
        ],
      },
    ],
  },
  {
    id: 'EX-03',
    code: 'EX-03',
    title: 'Partner & Relative Financial Interest / Indebtedness Declarations',
    category: 'Batch 1 · Section 141(3)(d) Disclosures',
    date: '2026-04-08',
    kind: 'table',
    summary:
      'Form DIR/SEC-141 independence disclosures filed by partners of M/s Kulkarni & Associates ahead of Surya Precision Engineering Ltd.’s appointment.',
    isKeyEvidence: true,
    evidenceRationale:
      'Reveals both a relative’s equity shareholding of Rs 1,45,000 face value (exceeding the Rs 1,00,000 limit u/s 141(3)(d)(i) read with Rule 10) and a spouse’s indebtedness of Rs 6,20,000 to Surya Precision (exceeding the Rs 5,00,000 limit u/s 141(3)(d)(ii)).',
    unitNote: 'Amounts in Indian Rupees (INR) · Statutory Threshold Check',
    columns: [
      { key: 'person', label: 'Person & Relationship', type: 'text' },
      { key: 'nature', label: 'Interest / Balance Type', type: 'text' },
      { key: 'amount', label: 'Face Value / Balance (Rs)', type: 'number', align: 'right' },
      { key: 'limit', label: 'Statutory Limit (Rs)', type: 'number', align: 'right' },
      { key: 'notes', label: 'Disclosure Notes', type: 'text' },
    ],
    rows: [
      {
        person: 'Rohan Kulkarni (Brother of Engagement Partner Neha Kulkarni)',
        nature: 'Equity Shares — Surya Precision Ltd.',
        amount: 145000,
        limit: 100000,
        notes: 'Face value Rs 10 × 14,500 shares; acquired March 2026',
      },
      {
        person: 'Meera Joshi (Spouse of Partner CA A. Joshi)',
        nature: 'Unsecured Loan Payable to Surya Precision Ltd.',
        amount: 620000,
        limit: 500000,
        notes: 'Personal bridge loan outstanding at 31 March 2026',
      },
      {
        person: 'Engagement Partner Neha Kulkarni (Partner)',
        nature: 'Direct Equity Holding in Surya Precision Ltd.',
        amount: 0,
        limit: 0,
        notes: 'Nil direct holding or guarantee',
      },
      {
        person: 'CA A. Joshi (Partner)',
        nature: 'Statutory Audit Fee Receivable (FY 2024-25)',
        amount: 0,
        limit: 0,
        notes: 'Nil — outgoing firm is CA S. Iyer',
      },
    ],
    footnote:
      'Section 141(3)(d)(i) permits a relative to hold securities up to face value Rs 1,00,000 (with a 60-day corrective window for excess); Section 141(3)(d)(ii) disqualifies if indebtedness exceeds Rs 5,00,000.',
  },
];
