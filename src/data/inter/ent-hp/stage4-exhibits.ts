import type { CaseExhibit } from '../types';

export const ENT_HP_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Final Adjusted Balance Sheet — 31 March 2026 (₹1,302.00 L Exact!)',
    category: 'Final Reconciled Accounts',
    date: '2026-04-14',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates all Stages 1–3 adjustments into the exact ₹1,302.00 L Adjusted Balance Sheet (Dr. = Cr. exact!): HP Stock ₹780 → ₹771 L (−₹9 L NPA int.), Repossessed Assets ₹48 → ₹29 L (−₹19 L NRV write-down), Adjusted Profit ₹7.00 L, plus new Liabilities/Provisions: Unearned HP Charges ₹18 L, Lease Equalisation Reserve ₹10 L, and NPA Provision ₹12 L!',
    summary:
      'Exact ₹1,302.00 L Adjusted Balance Sheet (gross of ₹12 L NPA provision) tying every Stage 1–3 journal entry.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'liab', label: 'Equity, Liabilities & Provisions', type: 'text', align: 'left' },
      { key: 'liabAmt', label: '₹ L', type: 'currency', align: 'right' },
      { key: 'asset', label: 'Assets (Gross of NPA Prov.)', type: 'text', align: 'left' },
      { key: 'assetAmt', label: '₹ L', type: 'currency', align: 'right' },
    ],
    rows: [
      { liab: 'Paid-up Share Capital', liabAmt: 300.0, asset: 'HP Stock (₹780 − ₹9 NPA Int.)', assetAmt: 771.0 },
      { liab: 'Reserves & Sec. 45-IC (Open)', liabAmt: 180.0, asset: 'Assets on Operating Lease (WDV)', assetAmt: 320.0 },
      { liab: 'Adjusted Profit (PBT)', liabAmt: 7.0, asset: 'Repossessed Assets (at NRV!)', assetAmt: 29.0 },
      { liab: 'Term Loans (₹740) + Creditors (₹35)', liabAmt: 775.0, asset: 'Office & Yard Fixed Assets (Net)', assetAmt: 72.0 },
      { liab: 'Unearned HP Charges + Lease Eq.', liabAmt: 28.0, asset: 'Bank & Statutory Investments', assetAmt: 110.0 },
      { liab: 'Provision for NPA (10% × ₹120 L)', liabAmt: 12.0, asset: '—', assetAmt: 0.0 },
      { liab: 'TOTAL EQUITY & LIABILITIES', liabAmt: 1302.0, asset: 'TOTAL ADJUSTED ASSETS', assetAmt: 1302.0 },
    ],
    footnote:
      'Cross-Check: Draft BS ₹1,330.00 L − ₹9.00 L (NPA Int.) − ₹19.00 L (Repo NRV) = ₹1,302.00 L exact! Note: Unearned HP Charges (₹18 L) + Lease Equalisation Reserve (₹10 L) = ₹28.00 L. Sec. 45-IC transfer = 20% of PAT (post-tax note).',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Consolidated Profit & NBFC Exception Matrix — ₹68.00 L Total Cuts!',
    category: 'Audit Adjustments Summary',
    date: '2026-04-14',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Quantifies every non-overlapping adjustment reducing Draft Profit ₹75.00 L by ₹68.00 L to ₹7.00 L — directly feeding the Modified Audit Report (SA 705), CARO cl. (xvi), and separate RBI NBFC Auditor’s Report!',
    summary:
      'Summary matrix of all ₹68.00 L P&L adjustments plus missing RTO Form-34 liens and regulatory citations.',
    unitNote: 'Amounts in ₹ Lakhs (FY 2025–26).',
    columns: [
      { key: 'item', label: 'Audit Exception / Finding', type: 'text', align: 'left' },
      { key: 'basis', label: 'Standard / RBI Rule', type: 'text', align: 'left' },
      { key: 'impact', label: 'P&L Hit (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { item: '1. Front-Loaded HP Charges (S2)', basis: 'SoD / Effective-Rate Allocation', impact: 18.0 },
      { item: '2. Omitted Lease Equalisation (S2)', basis: 'AS 19 Straight-Line Equalisation', impact: 10.0 },
      { item: '3. Repossessed Assets Overvalued (S3)', basis: 'Lower of Cost or NRV (Core Twist!)', impact: 19.0 },
      { item: '4. Unrealised NPA Interest (S3)', basis: 'RBI IRAC (>90 DPD)', impact: 9.0 },
      { item: '5. Sub-Standard NPA Provision (S3)', basis: 'RBI IRAC 10% on ₹120 L', impact: 12.0 },
      { item: 'TOTAL PROFIT ADJUSTMENTS', basis: '₹75 L Draft → ₹7 L Adjusted PBT!', impact: 68.0 },
    ],
    footnote:
      'Plus non-P&L regulatory observation: Missing RTO Form-34 hypothecation liens on 2 HP tipper trucks (₹24.00 L exposure, Stage 1 EX-04).',
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Post-Year-End Memo — Promoter-Related "Buyback at ₹48 L Book Value" (14 Apr 2026)',
    category: 'Related-Party Cure Attempt',
    date: '2026-04-14',
    kind: 'document',
    issuer: 'Managing Director — Office Note #MD-1404',
    referenceNo: 'VWEF-MEMO-APR14',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4A: A post-year-end letter from a promoter-owned logistics sister company offers to buy all 11 rusted trucks/loaders at ₹48.00 L book value payable on 2-year unsecured credit! MUST be rejected — non-arm’s-length related-party paper credit NEVER establishes true NRV or erases a ₹19.00 L impairment!',
    summary:
      '14 April 2026 related-party offer to acquire repossessed yard stock at ₹48 L book value on 2-year unsecured credit.',
    sections: [
      {
        heading: 'Proposed Related-Party Buyback (REJECT!)',
        paragraphs: [
          'Offer: "Vindhya Cargo Pvt. Ltd. (promoter-group company) offers to purchase all 11 repossessed units for ₹48.00 L — zero down payment, settled via 24-month unsecured promissory note."',
          'Audit Verdict: VOID FOR NRV! A non-arm’s-length related-party credit IOU after year-end does NOT prove market NRV (₹29.00 L independent IBBI appraisal stands!) and triggers AS 18 / Companies Act Sec. 188 related-party scrutiny!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'MD Email — Suppress NBFC Exceptions Ahead of ₹15 Cr Bank Credit Renewal',
    category: 'Independence / Lender Pressure',
    date: '2026-04-16',
    kind: 'email',
    subject: 'Urgent: Issue clean report & keep ₹75 L profit for bank consortium renewal!',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4B: Direct pressure from the Managing Director asking the auditor to omit all ₹68.00 L adjustments and RBI NBFC Auditor’s Report exceptions so a ₹15 Cr bank credit-line renewal sails through.',
    summary:
      'Managing Director email pressing the auditor to sign an unmodified report ahead of bank credit-line renewal.',
    thread: [
      {
        id: 's4-em-01',
        from: 'Managing Director <md@vindhyawheels.in>',
        to: 'Engagement Partner Kavita Rao <ca.rao@auditfirm.in>',
        timestamp: '16 Apr 2026, 07:05 PM',
        body: [
          'Engagement Partner Kavita — our ₹15 Cr term-loan renewal meets the bank credit committee next Monday! If they see ₹7.00 L profit instead of ₹75.00 L, plus a ₹19 L yard write-down and RBI IRAC exceptions, they will freeze our limits.',
          'Please accept our sister company’s ₹48 L purchase letter, issue an unmodified report, and send the RBI NBFC points only as an internal board memo.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Final Deliverable Template — Modified Report, CARO cl. (xvi) & RBI NBFC Report',
    category: 'Deliverable Template',
    date: '2026-04-16',
    kind: 'document',
    issuer: 'Audit Firm — NBFC Reporting Template',
    referenceNo: 'VWEF-TPL-S4',
    isKeyEvidence: true,
    evidenceRationale:
      'Defines the exact mandatory deliverable: Modified Independent Auditor’s Report (SA 705) + CARO 2020 cl. (xvi) + Separate RBI NBFC Auditor’s Report (Directions 2016) covering 50/50 PBC, CoR, IRAC/NPA, Sec. 45-IC reserve, and all ₹68.00 L adjustments!',
    summary:
      'Reporting checklist combining SA 705 Modified Opinion, CARO 2020 cl. (xvi), and RBI NBFC Auditor’s Report.',
    sections: [
      {
        heading: 'Mandatory Final Deliverable Sections',
        paragraphs: [
          '• Independent Auditor’s Report (SA 705 Modified if unadjusted): Cite ₹1,302.00 L Adjusted BS, ₹7.00 L PBT, and all ₹68.00 L misstatements (₹19 L repo NRV, ₹18 L unearned HP, ₹10 L Lease Eq., ₹9 L NPA int., ₹12 L NPA provision).',
          '• CARO 2020 cl. (xvi): Valid RBI CoR & NBFC-ICC registration compliance.',
          '• Separate RBI NBFC Auditor’s Report (Directions 2016): 50/50 PBC pass, IRAC/NPA breaches (>90 DPD ₹120 L), Sec. 45-IC 20% Statutory Reserve transfer, plus missing RTO Form-34 liens (₹24 L).',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Branch Printing & Stationery Petty Cash Bill (₹0.14 L — Routine)',
    category: 'Immaterial Routine Expense',
    date: '2026-03-28',
    kind: 'document',
    issuer: 'Bhopal Stationers — Cash Memo #BS-112',
    referenceNo: 'VWEF-STN-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.14 L (₹14,000) routine printing/toner petty cash bill cleanly approved within branch imprest ceiling.',
    summary: 'Clean immaterial stationery voucher excluded from report modifications.',
    sections: [
      {
        heading: 'Immaterial Clean Voucher',
        paragraphs: ['Toner & printer paper = ₹0.14 L; receipt attached, properly approved, cleanly inside ₹125 L OpEx.'],
      },
    ],
  },
];
