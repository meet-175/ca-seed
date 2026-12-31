import type { CaseExhibit } from '../types';

export const COMPANY_AUDIT_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'EX-04',
    code: 'EX-04',
    title: 'Clean Distractor — Beta CSR Committee & Plant Warehouse Lease Minutes',
    category: 'Batch 2 · Clean Corporate Admin',
    date: '2026-04-09',
    kind: 'document',
    summary:
      'FY 2025-26 Corporate Social Responsibility (CSR) computation, disbursement schedule, and routine Pune warehouse lease renewal approved by Beta Industrial Holdings Ltd.',
    isKeyEvidence: false,
    evidenceRationale:
      'Clean non-audit governance distractor: Beta’s 2% CSR obligation (Rs 84.00 lakh on Rs 4,200.00 lakh 3-year average net profit) was 100% spent on schedule, and the warehouse lease is an unrelated third-party renewal.',
    issuer: 'CSR & Administration Desk · Beta Industrial Holdings Ltd.',
    referenceNo: 'CSR-FY26 / ADMIN-04',
    sections: [
      {
        heading: '1. Section 135 CSR Computation & Spend Reconciliation (FY 2025-26)',
        paragraphs: [
          'Preceding Three Financial Years Net Profit (computed u/s 198): FY 2022-23 = Rs 3,800.00 lakh; FY 2023-24 = Rs 4,200.00 lakh; FY 2024-25 = Rs 4,600.00 lakh. Average Net Profit = (3,800.00 + 4,200.00 + 4,600.00) / 3 = Rs 4,200.00 lakh.',
          'Statutory 2% CSR Obligation = 2% x Rs 4,200.00 lakh = Rs 84.00 lakh. Actual Disbursed Spend during FY 2025-26: Rs 52.00 lakh to Sahyadri Vocational Skill Centre and Rs 32.00 lakh to Gramin Primary Health Trust (Total Disbursed = Rs 84.00 lakh; Unspent Balance = Nil).',
        ],
      },
      {
        heading: '2. Routine Chakan Warehouse Lease Renewal',
        paragraphs: [
          'Renewed lease of Chakan Logistics Hub (unrelated landlord M/s Western Logistics LLP) for 36 months effective 01 April 2026 at Rs 3.20 lakh/month (Rs 38.40 lakh/year). Independent valuation matches prevailing industrial rentals; zero director or auditor interest exists.',
        ],
      },
    ],
    footerNote:
      'Reconciliation: Rs 52.00 L + Rs 32.00 L = Rs 84.00 lakh CSR spent (100% of obligation); Annual Lease = Rs 3.20 L x 12 = Rs 38.40 lakh.',
  },
  {
    id: 'EX-05',
    code: 'EX-05',
    title: 'Delta Components Pvt. Ltd. — Board Extract, Vendor KYC & System Implementation Scope',
    category: 'Batch 2 · Subsidiary & Vendor Records',
    date: '2026-04-09',
    kind: 'document',
    summary:
      'Subsidiary Board resolution, Statement of Work for PO-DL-409, and MCA Vendor KYC profile onboarded by Delta Components Pvt. Ltd. during FY 2025-26.',
    isKeyEvidence: true,
    evidenceRationale:
      'Cross-referencing EX-05 with EX-03 proves that D&A FinTech Advisors Pvt. Ltd. (paid Rs 12.00 L under PO-DL-409) is 60% owned and co-managed by Engagement Partner Vikram Deshmukh (partner of M/s Deshmukh & Co., subsidiary auditor & standby parent auditor) and designed/implemented SAP FICO financial modules—violating Section 144 (directly or indirectly / subsidiary) and triggering Section 141(3)(i) disqualification.',
    issuer: 'Secretarial & Procurement Desk · Delta Components Pvt. Ltd.',
    referenceNo: 'DELTA-BM-2511 / KYC-PO-DL-409',
    sections: [
      {
        heading: '1. Delta Board Resolution (14 November 2025, Item 07) & SOW PO-DL-409',
        paragraphs: [
          'Approved consultancy contract PO-DL-409 valued at Rs 12.00 lakh (Phase 1 Milestone) with D&A FinTech Advisors Pvt. Ltd. (CIN U72900MH2021PTC0DEMO) for enterprise workflow modernization at Delta Components Pvt. Ltd. (wholly owned subsidiary of Beta Industrial Holdings Ltd.).',
          'Statement of Work (Clause 2 Deliverables): Configure Chart of Accounts architecture, General Ledger & Accounts Payable/Receivable sub-ledger posting rules, automated trial-balance consolidation scripts, and financial statement interface workflows under SAP S/4HANA FICO module.',
        ],
      },
      {
        heading: '2. Vendor Master KYC & MCA Shareholding Extract — D&A FinTech Advisors Pvt. Ltd.',
        paragraphs: [
          'Paid-up Equity Share Capital: 1,00,000 equity shares of Rs 10 each (Rs 10.00 lakh). Registered Office: Suite 402, Nariman Chambers, Fort, Mumbai 400001 (identical suite address to M/s Deshmukh & Co., Chartered Accountants, DEMOFRN123460).',
          'Shareholding & Directorship per Form MGT-7 / DIR-12: Engagement Partner Vikram Deshmukh (DIN 0012345; Managing Partner of M/s Deshmukh & Co.) holds 60,000 equity shares (60.0%) and acts as Director; Mrs. Anjali Deshmukh (DIN 0012345) holds 40,000 equity shares (40.0%).',
        ],
      },
      {
        heading: '3. Irrelevant Plant Operations Note (Clean Procurement Check)',
        paragraphs: [
          'Annual CNC machining coolant tender of Rs 9.60 lakh awarded to Bharat Petrochem Ltd. via three-bid quotation comparison and ISO 9001 factory surveillance renewal (Rs 1.40 lakh) were reviewed cleanly.',
        ],
      },
    ],
    footerNote:
      'Shareholding Reconciliation: 60,000 shares (60.0%) + 40,000 shares (40.0%) = 1,00,000 equity shares (100.0%).',
  },
  {
    id: 'EX-06',
    code: 'EX-06',
    title: 'Audit Committee Pushback & Engagement Partner Harish Cooling-Off Correspondence',
    category: 'Batch 2 · Governance Correspondence',
    date: '2026-04-10',
    kind: 'email',
    summary:
      'Email exchange among incumbent auditor Engagement Partner Harish Menon, Beta Audit Committee Chair R. Subramanian, and administration ahead of the 12th AGM notice.',
    isKeyEvidence: true,
    evidenceRationale:
      'Captures Engagement Partner Harish’s tenure confirmation (5 completed years requiring 5-year cooling-off u/s 139(2)) and Audit Committee Chair R. Subramanian’s formal pushback claiming Section 144 does not apply to a separate consultancy entity or subsidiary engagement.',
    subject: 'Re: 12th AGM Auditor Rotation & Eligibility Clearance for M/s Deshmukh & Co.',
    thread: [
      {
        id: 'msg-comp-1',
        from: 'Engagement Partner Harish Menon <h.menon@menonca.in>',
        to: 'Company Secretary <cs@betaindustrial.in>',
        cc: 'R. Subramanian <ac.chair@betaindustrial.in>',
        timestamp: '09 Apr 2026 · 11:10 IST',
        body: [
          'Dear Team,',
          'As my 5-year appointment from FY 2021-22 through FY 2025-26 closes at the upcoming 12th AGM, I confirm my total fees from Beta Industrial Holdings Ltd. equal Rs 25.00 lakh (Rs 18.00 L statutory audit, Rs 4.50 L tax audit, Rs 2.50 L GST certification) with zero prohibited non-audit mandates.',
          'Before placing Item 04 on the AGM notice, please verify whether an individual auditor can serve a second consecutive 5-year term at a listed company or must observe a mandatory cooling-off period.',
        ],
      },
      {
        id: 'msg-comp-2',
        from: 'R. Subramanian <ac.chair@betaindustrial.in>',
        to: 'Statutory Compliance Desk <compliance@betaindustrial.in>',
        cc: 'Company Secretary <cs@betaindustrial.in>',
        timestamp: '10 Apr 2026 · 15:45 IST',
        body: [
          'Compliance Team,',
          'If Engagement Partner Harish cannot continue, we plan to nominate M/s Deshmukh & Co. (DEMOFRN123460) for Beta Industrial Holdings Ltd. Note our position on the Delta query: D&A FinTech Advisors Pvt. Ltd. is a distinct private limited corporate entity—not M/s Deshmukh & Co.—and PO-DL-409 (Rs 12.00 lakh) was awarded by our unlisted subsidiary Delta Components Pvt. Ltd., not by parent Beta.',
          'Therefore, we expect clean Section 141 and Section 144 clearance for M/s Deshmukh & Co. across both Delta and Beta before printing the AGM notice.',
        ],
      },
      {
        id: 'msg-comp-3',
        from: 'Admin Coordinator <admin@betaindustrial.in>',
        to: 'Company Secretary <cs@betaindustrial.in>',
        timestamp: '10 Apr 2026 · 17:05 IST',
        body: [
          'FYI — Hall B at Trident Nariman Point is reserved for the 12th AGM on 18 September 2026, and cover artwork for the Annual Report has been approved by Corporate Communications.',
        ],
      },
    ],
  },
];
