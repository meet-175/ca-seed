import type { InterCaseDefinition } from './types';

export const CORE_SA500_CASE: InterCaseDefinition = {
  id: 'core-sa500',
  clientId: 'sa500',
  caseCode: 'INT-SA500-EVL',
  mode: 'inter',
  title: 'SA 500 — The Evidence Lab',
  subtitle:
    'Audit Evidence Reliability, Assertion Relevance, Corroborating Confirmations & Evidence Evaluation',
  auditType:
    'Statutory Audit Evidence & Assertion Verification Case (SA 500)',

  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 6,
    'risk-materiality': 2,
    testing: 3,
    confrontation: 3,
    'written-report': 6,
    debrief: 3,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Quick Concept Refresher — SA 500 (Audit Evidence)',
      penaltyPoints: 3,
      summary:
        'A concise CA Intermediate recap on sufficiency and appropriateness (relevance and reliability) of audit evidence and the SA 500 reliability hierarchy.',
      keyPoints: [
        'Sufficiency & Appropriateness (SA 500): Sufficiency is the measure of the QUANTITY of audit evidence; Appropriateness is the measure of its QUALITY—specifically its RELEVANCE (to the assertion being tested) and RELIABILITY (influenced by its source and nature).',
        'Relevance Trap: A genuine, high-reliability document can prove ONE assertion (e.g., Existence or gross balance accuracy via confirmation) without proving a DIFFERENT assertion (e.g., Valuation/recoverability or unencumbered Rights).',
        'SA 500 Reliability Hierarchy: (1) Evidence obtained directly by the auditor (e.g., physical observation/test counts) and independent external sources > (2) Internal evidence where controls are effective > (3) Documentary evidence over oral representations > (4) Original documents over photocopies or scans.',
        'Inconsistency Between Sources (SA 500): When audit evidence obtained from one source is inconsistent with that obtained from another (e.g., copy of a 2018 deed vs. bank confirmation showing mortgage custody; or a debtor confirmation vs. subsequent insolvency/zero collections), the auditor must perform additional procedures and determine the effect on the financial statements.',
      ],
      references: [
        'SA 500 — Audit Evidence',
        'SA 501 — Audit Evidence — Specific Considerations for Selected Items (Inventory Count)',
        'SA 505 — External Confirmations',
        'SA 320 — Materiality in Planning and Performing an Audit',
        'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate canteen/security maintenance logs from property deeds, physical inventory counts, debtor ageing/collections, and direct external confirmations.',
        level2:
          'Do not rely on any single document in isolation—compare the 2018 Title Deed (EX-01) and Customer Confirmation (EX-04) against the Bank Confirmation (EX-04) and April Bank Realisation Schedule (EX-03).',
        level3:
          'Flag EX-01 (Title Deed & Management Email), EX-02 (Count Sheets), EX-03 (Ageing & April Collections), and EX-04 (External Confirmations). Leave EX-05 (Canteen) and EX-06 (Parking/Uniforms) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Materiality from Draft PBT in EX-01, and rank audit evidence under the SA 500 hierarchy (rejecting CFO Deshpande’s oral assurances).',
        level2:
          'Check both Reliability (source/nature) AND Relevance (which exact assertion each piece of evidence actually supports).',
        level3:
          'Overall Materiality = 5% × ₹16.00 Cr = ₹0.80 Cr. Auditor-generated counts and independent external confirmations outrank internal copies and oral assurances.',
      },
      testing: {
        level1:
          'Inspect every row in EX-03 (Ageing & April Realisations) and compare C-201 against its signed balance confirmation in EX-04.',
        level2:
          'A customer confirming ₹1.40 Cr owes the amount (Existence/Rights), NOT that it can pay (Valuation). Check the 12 April 2026 insolvency recovery rate in EX-03.',
        level3:
          'C-201 (₹1.40 Cr) has 20% estimated recovery = ₹0.28 Cr recoverable -> 80% impairment loss = ₹1.12 Cr (> ₹0.80 Cr OM). Adjusted PBT = ₹16.00 Cr − ₹1.12 Cr = ₹14.88 Cr.',
      },
      confrontation: {
        level1:
          'Challenge both management claims: (1) using a 2018 photocopy deed to hide a bank mortgage, and (2) using a debtor balance confirmation to claim 100% recoverability.',
        level2:
          'Under SA 500, match Physical Count Sheets -> Inventory Existence, Ageing + Subsequent Collections/Insolvency -> Receivables Valuation, and Bank Mortgage Custody + Original Deed -> Building Rights.',
        level3:
          'Require disclosing Meridian Bank’s ₹8.50 Cr registered mortgage (CHG-1) in Note 4 AND booking the ₹1.12 Cr bad-debt provision on C-201 (or modifying under SA 705).',
      },
      'written-report': {
        level1:
          'Structure your Evidence Evaluation Note around: (1) SA 500 Hierarchy, (2) Evidence-to-Assertion evaluation for Inventory, Receivables, and Building, and (3) Quantified adjustments.',
        level2:
          'Explicitly explain why Kaveri Switchgear’s confirmation proves Existence/Rights (wrong assertion for valuation) and why Surya’s 2018 Title Deed copy fails to prove unencumbered Rights.',
        level3:
          'Include exact numbers: ₹0.80 Cr OM, ₹6.40 Cr Inventory verified by EX-02, ₹1.12 Cr C-201 impairment (PBT ₹16.00 → ₹14.88 Cr), and ₹12.50 Cr Building mortgaged against Meridian Bank’s ₹8.50 Cr loan.',
      },
    },
  },

  briefing: {
    clientName: 'Surya Industrial Corp.',
    entityProfile:
      'Fictional Switchgear & Transformer Fabricator · ₹96.00 Cr Revenue · ₹16.00 Cr Draft PBT · Pune & Thane',
    roleTitle: 'Audit Senior — Evidence & Substantive Review Desk (SA 500)',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 500 — Audit Evidence',
      'SA 501 — Audit Evidence — Specific Considerations for Selected Items',
      'SA 505 — External Confirmations',
      'SA 320 — Materiality in Planning and Performing an Audit',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
    ],
    background: [
      'Your firm is auditing the FY 2025–26 financial statements of Surya Industrial Corp., which report Revenue of ₹96.00 Cr, Operating Expenses of ₹80.00 Cr, Draft Profit Before Tax (PBT) of ₹16.00 Cr, Finished Goods Inventory of ₹6.40 Cr, Trade Receivables of ₹4.90 Cr (₹0.00 Cr doubtful provision), and Freehold Factory Building (Plot B-14) of ₹12.50 Cr.',
      'CFO Rajesh Deshpande has emailed the audit team claiming all three asset balances are clean and asking you to accept his verbal assurance, a photocopy of the 2018 Title Deed, and a positive customer balance confirmation as conclusive sign-off.',
      'The engagement file contains Property Title Deed & Management Correspondence (EX-01), Physical Inventory Count Sheets (EX-02), Trade Receivables Ageing & April Realisations (EX-03), External Confirmations from Customers and Axis Commercial Bank (EX-04), plus two routine factory admin schedules.',
      'Evaluate both the reliability and assertion relevance of every piece of evidence, reconcile figures across exhibits, test for inconsistencies, and draft a formal SA 500 Evidence Evaluation Note.',
    ],
    objectives: [
      'Separate substantive documentary/external evidence from routine plant welfare memos.',
      'Apply the SA 500 hierarchy of reliability and reject uncorroborated oral management assurances.',
      'Test whether each reliable document actually proves the specific assertion under audit (Existence, Valuation, and Rights & Obligations).',
      'Draft an authoritative SA 500 Evidence Evaluation Note quantifying valuation and disclosure adjustments.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue / Draft PBT',
        value: '₹96.00 / ₹16.00 Cr',
        sublabel: 'Expenses ₹80.00 Cr',
      },
      {
        label: 'Finished Goods / Debtors',
        value: '₹6.40 / ₹4.90 Cr',
        sublabel: '₹0.00 Cr Bad-Debt Prov.',
      },
      {
        label: 'Factory Building (Plot B-14)',
        value: '₹12.50 Cr',
        sublabel: 'Draft Note 4: "Nil Charge"',
      },
      {
        label: 'Planning Materiality Rule',
        value: '5% of Draft PBT',
        sublabel: 'Engagement Benchmark (SA 320)',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Iyer (Partner): "In SA 500, an authentic third-party letter can still mislead you if it proves the wrong assertion—check relevance just as closely as reliability."',
  },

  exhibits: [
    {
      id: 'sa500-ex-01',
      code: 'EX-01',
      title: 'Title Deed File (Plot B-14 Copy), Fixed Asset Note & CFO Oral Assurance Email',
      category: 'Title Deeds & Correspondence',
      date: '14 April 2026',
      kind: 'document',
      issuer: 'Finance Desk — Surya Industrial Corp.',
      referenceNo: 'SIC-FA-2026-04',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents (1) Draft Financials (Revenue ₹96.00 Cr, Expenses ₹80.00 Cr, Draft PBT ₹16.00 Cr, 5% OM = ₹0.80 Cr), (2) a photocopy of Registered Sale Deed No. PN-8821/2018 (Plot B-14, ₹12.50 Cr) claiming "Unencumbered Freehold — Nil Charge" in Draft Note 4, and (3) CFO’s oral assurance plus reliance on a customer confirmation for recoverability.',
      summary:
        'Office photocopy of the 2018 building sale deed, Draft Note 4 asset summary, and CFO Rajesh Deshpande’s pre-sign-off note.',
      sections: [
        {
          heading: '1. Financial Summary, Materiality Benchmark & Property Register',
          paragraphs: [
            'FY 2025–26 Draft Accounts: Revenue ₹96.00 Cr | Operating & Finance Expenses ₹80.00 Cr | Draft Profit Before Tax (PBT) ₹16.00 Cr. Firm Engagement Materiality Benchmark (non-statutory): Overall Materiality = 5% of Draft PBT; PM = 75% of OM; CTT = 5% of OM.',
            'Property Schedule & Deed Extract (Plot B-14, Bhosari MIDC, Pune): Carrying Value = ₹12.50 Cr. Management furnished a stamped office photocopy of Registered Sale Deed No. PN-8821/2018 dated 18 June 2018 transferring freehold title to Surya Industrial Corp. Draft Note 4 states: "The Factory Building at Plot B-14 is owned outright and completely unencumbered (Nil Mortgage / Nil Charge)."',
          ],
        },
        {
          heading: '2. CFO Note & Oral Representations (14 April 2026)',
          paragraphs: [
            'CFO Rajesh Deshpande wrote: "Please accept my personal verbal assurance that all ₹6.40 Cr of Finished Goods exist in good saleable condition, all ₹4.90 Cr Trade Receivables are 100% recoverable (backed by Kaveri Switchgear’s signed external confirmation), and Plot B-14 (₹12.50 Cr) is debt-free as shown in our 2018 Sale Deed copy. Original deed sits with our corporate secretary for archival safety."',
          ],
        },
      ],
    },
    {
      id: 'sa500-ex-02',
      code: 'EX-02',
      title: 'Auditor-Generated Physical Inventory Count Sheets (31 March 2026)',
      category: 'Inventory Count Sheets',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Auditor-generated test-count working paper (highest reliability for Existence under SA 500 & SA 501) reconciling all 4 Finished Goods SKUs to ₹6.40 Cr with zero physical count discrepancies; notes explicitly that physical count tests quantity/existence, not market selling prices.',
      summary:
        'Year-end physical inventory test counts conducted and recorded directly by the audit team across Warehouse A and Warehouse B.',
      unitNote:
        'Amounts in ₹ Crore. Reconciles identically to Inventory ledger total of ₹6.40 Cr. Physical count verifies physical Existence & condition.',
      columns: [
        { key: 'skuCode', label: 'Lot / SKU', type: 'text' },
        { key: 'description', label: 'Finished Goods Item', type: 'text', filterable: true },
        { key: 'unitsCounted', label: 'Units Counted', type: 'number', align: 'right' },
        { key: 'carryingCr', label: 'Book Value (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'countNote', label: 'Auditor Physical Observation', type: 'text' },
      ],
      rows: [
        {
          skuCode: 'FG-101',
          description: '33kV Distribution Switchgear Units',
          unitsCounted: 440,
          carryingCr: 2.2,
          countNote: '100% counted; serial tags matched cleanly; zero damage',
        },
        {
          skuCode: 'FG-102',
          description: 'Oil-Immersed Step-Up Transformers',
          unitsCounted: 95,
          carryingCr: 1.9,
          countNote: 'Physically inspected on floor; zero book variance',
        },
        {
          skuCode: 'FG-103',
          description: 'Copper Busbar Sub-Assemblies',
          unitsCounted: 700,
          carryingCr: 1.4,
          countNote: 'Box seals checked; batch weight verified cleanly',
        },
        {
          skuCode: 'FG-104',
          description: 'Automated Relay Control Panels',
          unitsCounted: 180,
          carryingCr: 0.9,
          countNote: 'Counted in Bay 4; zero missing units',
        },
      ],
      footnote:
        'Total Reconciled Physical Inventory = ₹6.40 Cr (2.20 + 1.90 + 1.40 + 0.90). Note: Physical count confirms Existence; NRV/Valuation requires separate sales-price testing.',
    },
    {
      id: 'sa500-ex-03',
      code: 'EX-03',
      title: 'Trade Receivables Ageing Schedule & April 2026 Subsequent Cash Realisations',
      category: 'Receivables Ageing',
      date: '19 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles ₹4.90 Cr gross debtors (₹0.00 Cr provision) and reveals that C-201 Kaveri Switchgear Ltd. (₹1.40 Cr, > 270 days past due) paid ₹0.00 Cr in April AND entered NCLT insolvency proceedings on 12 April 2026 with only 20% estimated recovery (₹0.28 Cr recoverable -> ₹1.12 Cr impairment loss).',
      summary:
        'Customer-wise ageing breakdown as of 31 March 2026 cross-referenced against April 2026 bank statement credits up to 19 April 2026.',
      unitNote:
        'Amounts in ₹ Crore. Total Gross Trade Receivables = ₹4.90 Cr; Doubtful Debt Provision Recorded = ₹0.00 Cr.',
      columns: [
        { key: 'custCode', label: 'Code', type: 'text' },
        { key: 'customer', label: 'Customer Name', type: 'text', filterable: true },
        { key: 'ageBucket', label: 'Ageing Bucket', type: 'text' },
        { key: 'balanceCr', label: '31 Mar Bal (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'aprCashCr', label: 'Apr Cash Recd', type: 'currency', align: 'right' },
        { key: 'recoveryNote', label: 'April Bank & Credit Status', type: 'text' },
      ],
      rows: [
        {
          custCode: 'C-201',
          customer: 'Kaveri Switchgear Ltd.',
          ageBucket: '> 270 Days',
          balanceCr: 1.4,
          aprCashCr: 0.0,
          recoveryNote:
            '₹0.00 Cr received in April. Insolvency Resolution Professional circular (12 Apr 2026) cites factory shutdown and estimates maximum 20% recovery (₹0.28 Cr) to unsecured creditors.',
        },
        {
          custCode: 'C-202',
          customer: 'Sahyadri Power Grid Corp.',
          ageBucket: '0–60 Days',
          balanceCr: 1.25,
          aprCashCr: 1.1,
          recoveryNote: '₹1.10 Cr cleared via NEFT on 10 Apr 2026; balance due 30 Apr.',
        },
        {
          custCode: 'C-203',
          customer: 'Tapi Infrastructure Ltd.',
          ageBucket: '0–60 Days',
          balanceCr: 0.95,
          aprCashCr: 0.95,
          recoveryNote: 'Settled 100% via RTGS on 14 Apr 2026.',
        },
        {
          custCode: 'C-204',
          customer: 'Konkan Rail Electrics',
          ageBucket: '31–60 Days',
          balanceCr: 0.75,
          aprCashCr: 0.5,
          recoveryNote: '₹0.50 Cr cleared on 16 Apr 2026; balance performing normally.',
        },
        {
          custCode: 'C-205',
          customer: 'Bhima Engineering Works',
          ageBucket: '0–30 Days',
          balanceCr: 0.55,
          aprCashCr: 0.4,
          recoveryNote: '₹0.40 Cr cleared on 18 Apr 2026; healthy PSU contractor.',
        },
      ],
      footnote:
        'Check Total Receivables = ₹4.90 Cr (1.40 + 1.25 + 0.95 + 0.75 + 0.55); Total April Realisations = ₹2.95 Cr.',
    },
    {
      id: 'sa500-ex-04',
      code: 'EX-04',
      title: 'External Confirmations Dossier (Customer Balances & Meridian Bank Security Search)',
      category: 'External Confirmations',
      date: '16 April 2026',
      kind: 'document',
      issuer: 'Independent Third-Party Replies Received Directly by Audit Team',
      referenceNo: 'EXT-SA505-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves TWO critical cross-exhibit issues: (1) Customer Confirmation CONF-C201 confirms Kaveri Switchgear genuinely owes ₹1.40 Cr (proving Existence/Rights of the receivable, NOT its Valuation/recoverability once paired with EX-03); and (2) Axis Commercial Bank’s direct confirmation reveals an ₹8.50 Cr Term Loan secured by ROC Charge CHG-1 and original custody of Sale Deed PN-8821/2018—contradicting EX-01’s "Nil Charge" claim and CFO’s custody story.',
      summary:
        'Sealed external confirmations received directly from all five trade customers and Axis Commercial Bank (Bank Balance & Collateral Custody Certificate).',
      sections: [
        {
          heading: '1. Direct Customer Balance Confirmations (SA 505)',
          paragraphs: [
            'CONF-C201 — Kaveri Switchgear Ltd. (Reply dated 05 April 2026, signed by Finance Controller): "We hereby confirm that our books show an undisputed payable balance of ₹1.40 Crore to Surya Industrial Corp. as of 31 March 2026." (Note: Reply strictly confirms nominal ledger balance only).',
            'CONF-C202 to C205 (Replies dated 08–12 April 2026): Sahyadri Power Grid (₹1.25 Cr), Tapi Infrastructure (₹0.95 Cr), Konkan Rail Electrics (₹0.75 Cr), and Bhima Engineering Works (₹0.55 Cr) all confirmed balances identically (= ₹3.50 Cr). Total confirmed across all 5 customers = ₹4.90 Cr.',
          ],
        },
        {
          heading: '2. Direct Bank Confirmation & Registered Security Certificate (Axis Commercial Bank — 16 April 2026)',
          paragraphs: [
            'Section A — Deposit & Loan Balances: Confirms Current Account Cash Balance of ₹1.85 Cr and Secured Term Loan Principal Outstanding of ₹8.50 Cr as of 31 March 2026.',
            'Section B — Encumbrances & Original Deed Custody: "Secured by exclusive first equitable mortgage over Freehold Factory Building at Plot B-14, Bhosari MIDC, Pune (Carrying Value ₹12.50 Cr) registered under MCA Form CHG-1 (Charge ID DEMOCHG123456, created 14 Nov 2024). The ORIGINAL Registered Sale Deed No. PN-8821/2018 is held in Axis Commercial Bank’s Collateral Vault Custody until full repayment of the ₹8.50 Cr loan."',
          ],
        },
      ],
    },
    {
      id: 'sa500-ex-05',
      code: 'EX-05',
      title: 'Factory Staff Canteen LPG Cylinder & Tea Pantry Renewal Memo',
      category: 'Routine Admin Memo',
      date: '25 March 2026',
      kind: 'document',
      issuer: 'Plant Administration — Surya Industrial Corp.',
      referenceNo: 'SIC-ADM-2026-11',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine administrative distractor: documents ₹0.016 Cr (₹1.60 Lakhs, below ₹0.04 Cr CTT) monthly pantry gas & tea contract inside ₹80.00 Cr Operating Expenses; irrelevant to SA 500 inventory, receivables, or building assertions.',
      summary:
        'Annual vendor rate renewal for Pune plant canteen LPG cylinders and tea pantry consumables.',
      sections: [
        {
          heading: 'Vendor Renewal Summary',
          paragraphs: [
            'Canteen LPG & pantry supplies of ₹0.016 Cr (₹1.60 Lakhs) for Q4 FY 2025–26 were approved by Plant Admin and cleared via monthly RTGS inside Operating Expenses.',
          ],
        },
      ],
    },
    {
      id: 'sa500-ex-06',
      code: 'EX-06',
      title: 'Two-Wheeler Parking Shed Repainting & Gate Guard Uniform Register',
      category: 'Routine Facility Log',
      date: '29 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine facility distractor: records ₹0.019 Cr (₹1.90 Lakhs, below ₹0.04 Cr CTT) parking shed painting and security guard uniforms; bears zero relationship to Inventory, Receivables, or Plot B-14 building mortgage rights.',
      summary:
        'Minor security uniform and employee bike-shed maintenance voucher extract.',
      unitNote: 'Amounts in ₹ Crore. Total Q4 facility expense = ₹0.019 Cr (< CTT ₹0.04 Cr).',
      columns: [
        { key: 'voucher', label: 'Voucher No.', type: 'text' },
        { key: 'vendor', label: 'Vendor', type: 'text', filterable: true },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'note', label: 'Status', type: 'text' },
      ],
      rows: [
        {
          voucher: 'VCH-994',
          vendor: 'Maha Safety Garments',
          amountCr: 0.011,
          note: '24 security guard uniforms delivered cleanly',
        },
        {
          voucher: 'VCH-998',
          vendor: 'Deccan Coatings',
          amountCr: 0.008,
          note: 'Staff two-wheeler parking shed repainted cleanly',
        },
      ],
      footnote: 'Included cleanly in ₹80.00 Cr Expenses; irrelevant to asset assertions.',
    },
  ],

  calculations: [
    {
      id: 'sa500-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Materiality (5% of Draft PBT)',
      prompt:
        'Using Draft Profit Before Tax and the engagement benchmark in EX-01, compute Overall Materiality for Surya Industrial Corp.’s FY 2025–26 audit.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 0.80).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 0.8,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['sa500-ex-01'],
      solutionSteps:
        'Draft PBT (EX-01) = ₹96.00 Cr Revenue − ₹80.00 Cr Expenses = ₹16.00 Cr. Applying the engagement benchmark of 5% × ₹16.00 Cr = ₹0.80 Cr Overall Materiality (with PM = ₹0.60 Cr and CTT = ₹0.04 Cr).',
      hints: {
        level1: 'Check Section 1 of EX-01 for Draft PBT and the firm materiality percentage.',
        level2: 'Overall Materiality = 5% × Draft PBT.',
        level3: '0.05 × ₹16.00 Cr = ₹0.80 Cr.',
      },
    },
    {
      id: 'sa500-calc-02',
      stage: 'testing',
      title: 'Required Impairment / Bad-Debt Provision on Trade Receivables',
      prompt:
        'Cross-check EX-03 (Ageing & April Realisations) and EX-04 (External Confirmations) across all 5 debtors to compute the required bad-debt / credit-loss provision at 31 March 2026.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.12,
      tolerance: 0.03,
      weight: 1,
      referenceExhibitIds: ['sa500-ex-03', 'sa500-ex-04'],
      solutionSteps:
        'In EX-03, C-201 Kaveri Switchgear Ltd. owes ₹1.40 Cr (> 270 days past due, ₹0.00 Cr April cash) and entered insolvency on 12 Apr 2026 with a maximum 20% recovery estimate (₹0.28 Cr recoverable). Required impairment loss = 80% × ₹1.40 Cr = ₹1.12 Cr (vs. ₹0.00 Cr recorded, exceeding ₹0.80 Cr OM). All other debtors (C-202 to C-205) show clean April collections.',
      hints: {
        level1: 'Check every debtor row in EX-03 for post-year-end collections and subsequent credit events.',
        level2: 'Subtract expected liquidation recovery (20% of ₹1.40 Cr = ₹0.28 Cr) from C-201’s carrying balance.',
        level3: '₹1.40 Cr × (1 − 0.20) = ₹1.12 Cr required impairment provision.',
      },
    },
    {
      id: 'sa500-calc-03',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax (After Receivables Valuation Adjustment)',
      prompt:
        'Using Draft PBT from EX-01 and the required doubtful-debt provision computed above, calculate Surya Industrial Corp.’s Adjusted Profit Before Tax.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 14.88,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['sa500-ex-01', 'sa500-ex-03'],
      solutionSteps:
        'Draft PBT (EX-01) = ₹16.00 Cr minus ₹1.12 Cr omitted credit-loss provision = ₹14.88 Cr Adjusted PBT (an error equal to 1.40× Overall Materiality of ₹0.80 Cr).',
      hints: {
        level1: 'Deduct the required doubtful-debt expense from Draft PBT in EX-01.',
        level2: 'Adjusted PBT = Draft PBT − Required Receivables Provision.',
        level3: '₹16.00 Cr − ₹1.12 Cr = ₹14.88 Cr.',
      },
    },
  ],

  decisions: [
    {
      id: 'sa500-dec-01',
      stage: 'risk-materiality',
      title: 'SA 500 Reliability Hierarchy & Evaluating CFO Oral Assurances',
      context:
        'CFO Rajesh Deshpande (EX-01) asks you to treat his verbal assurances plus a photocopy deed as sufficient audit sign-off across Inventory, Debtors, and Building.',
      prompt:
        'Which position correctly applies the SA 500 Evidence Hierarchy?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject uncorroborated oral assurances (lowest reliability under SA 500): prioritise auditor-generated count sheets (EX-02) and direct independent external confirmations (EX-04) over management statements and photocopies.',
        },
        {
          id: 'opt-b',
          text: 'Accept the CFO’s verbal assurances whenever paired with an internal photocopy of a 2018 Sale Deed, because senior management representations carry equal reliability to direct auditor physical inspection under SA 500.',
        },
        {
          id: 'opt-c',
          text: 'Treat internal duplicate sales invoices printed from Surya’s billing ERP as higher reliability than direct third-party bank confirmations because internal ERP records cover 100% of annual transaction volume.',
        },
        {
          id: 'opt-d',
          text: 'Rely solely on written management representation letters under SA 580 in place of inspecting EX-02 physical stock counts and EX-04 independent confirmations to reduce audit documentation effort.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa500-ex-01', 'sa500-ex-02', 'sa500-ex-04'],
      weight: 1,
      standardReference: 'SA 500 (Reliability Hierarchy of Audit Evidence)',
      debriefExplanation:
        'Under SA 500, direct auditor-obtained evidence (such as physical inventory counts) and independent external confirmations are far more reliable than internal photocopies or oral management assertions, which require independent corroboration.',
      hints: {
        level1: 'Where do oral management assurances and photocopies sit on the SA 500 reliability ladder?',
        level2: 'Compare auditor-generated evidence + independent external originals against oral assurances and internal copies.',
        level3: 'Reject oral assurances and prioritise EX-02 auditor counts and EX-04 direct external confirmations.',
      },
    },
    {
      id: 'sa500-dec-02',
      stage: 'testing',
      title: 'Testing Relevance: Customer Confirmation CONF-C201 (₹1.40 Cr) vs. Ageing & Insolvency',
      context:
        'Cross-check CONF-C201 in EX-04 (Kaveri Switchgear confirming ₹1.40 Cr) against EX-03 (Ageing > 270 days, ₹0.00 Cr April cash, and 12 Apr 2026 insolvency circular).',
      prompt:
        'Which audit evaluation accurately distinguishes Reliability from Assertion Relevance on C-201?',
      options: [
        {
          id: 'opt-a',
          text: 'CONF-C201 proves Existence & Amount (₹1.40 Cr), NOT Valuation: EX-03 shows insolvency (20% recovery), needing ₹1.12 Cr loss (> ₹0.80 Cr OM).',
        },
        {
          id: 'opt-b',
          text: 'Because Kaveri signed a positive SA 505 confirmation, 100% recoverability of ₹1.40 Cr is proved.',
        },
        {
          id: 'opt-c',
          text: 'Discard CONF-C201 as forged and ignore EX-03’s ageing schedule, writing off all ₹4.90 Cr of Trade Receivables immediately because post-year-end receipts totaled only ₹2.95 Cr up to 19 April 2026.',
        },
        {
          id: 'opt-d',
          text: 'CONF-C201 proves Valuation cleanly for FY 2025–26 because the insolvency circular occurred on 12 April 2026 (after 31 March), making any write-down strictly a FY 2026–27 non-adjusting event.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa500-ex-03', 'sa500-ex-04'],
      weight: 1.5,
      standardReference: 'SA 500 (Relevance vs. Reliability) & SA 505',
      debriefExplanation:
        'SA 500 teaches that reliable evidence can still fail to prove the assertion at issue: a customer’s balance confirmation proves Existence and undisputed legal debt (₹1.40 Cr), NOT Valuation/Recoverability. EX-03’s >270-day overdue status, ₹0.00 Cr collection, and insolvency confirmation establish a ₹1.12 Cr adjusting impairment (> ₹0.80 Cr OM).',
      hints: {
        level1: 'Does a debtor confirming "Yes, I owe you ₹1.40 Cr" automatically mean the debtor has the cash to pay it?',
        level2: 'Distinguish Existence/Accuracy (CONF-C201) from Valuation/Recoverability (EX-03 Ageing + April Insolvency Notice).',
        level3: 'CONF-C201 proves Existence/Rights, NOT Valuation—book ₹1.12 Cr provision per EX-03 (> ₹0.80 Cr OM).',
      },
    },
    {
      id: 'sa500-dec-03',
      stage: 'confrontation',
      title: 'Building Rights & Mortgage Contradiction (2018 Deed Copy vs. Bank Confirmation)',
      context:
        'Confronted with EX-04 Section B (Meridian Bank confirming custody of the original deed under registered charge CHG-1 for ₹8.50 Cr), CFO Deshpande pushes back.',
      dialogue: [
        {
          speaker: 'Rajesh Deshpande',
          role: 'Chief Financial Officer, Surya Industrial Corp.',
          statement:
            'Sale Deed PN-8821/2018 proves Surya owns Plot B-14 cleanly! Leave Draft Note 4 stating "Nil Charge"—highlighting an ₹8.50 Cr bank mortgage scares our trade creditors.',
        },
      ],
      prompt: 'How must the audit team resolve the inconsistency between EX-01 and EX-04?',
      options: [
        {
          id: 'opt-a',
          text: 'Under SA 500, reject "Nil Charge" in Note 4: the 2018 copy proves past purchase, while Meridian Bank proves an ₹8.50 Cr mortgage needing disclosure.',
        },
        {
          id: 'opt-b',
          text: 'Accept "Nil Charge" in Note 4 because Sale Deed PN-8821/2018 establishes freehold ownership over bank certificates.',
        },
        {
          id: 'opt-c',
          text: 'Derecognise the entire ₹12.50 Cr Factory Building from Surya Industrial Corp.’s Balance Sheet immediately because holding an original Title Deed in Axis Commercial Bank’s vault transfers legal ownership to the bank.',
        },
        {
          id: 'opt-d',
          text: 'Rely solely on CFO Deshpande’s verbal explanation that the deed sits with the corporate secretary and place a generic footnote mentioning Note 4 without inspecting the MCA CHG-1 charge details.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa500-ex-01', 'sa500-ex-04'],
      weight: 1.5,
      standardReference: 'SA 500 (Inconsistent Evidence & Rights/Obligations)',
      debriefExplanation:
        'A 2018 sale deed photocopy proves Surya acquired title in 2018, NOT that Plot B-14 remains unencumbered on 31 March 2026. Meridian Bank’s direct confirmation proves an ₹8.50 Cr mortgage (CHG-1) with original deed custody in the bank vault—mandating correction of Note 4 (disclosure of charge/security) or SA 705 opinion modification.',
      hints: {
        level1: 'Can a 2018 deed copy refute a 2026 direct Bank Confirmation proving original deed custody under a registered mortgage?',
        level2: 'A mortgage creates a security encumbrance (to be disclosed), not derecognition of the asset—what must change in Draft Note 4?',
        level3: 'Correct Note 4 to disclose the ₹8.50 Cr Meridian Bank mortgage (CHG-1) and verify original deed custody with the bank.',
      },
    },
    {
      id: 'sa500-dec-04',
      stage: 'confrontation',
      title: 'Matching Strongest Relevant Evidence Across All Three Assertions',
      context:
        'Before signing off the working paper file, verify the exact evidence-to-assertion mapping across Surya’s three material asset balances.',
      prompt:
        'Which mapping pairs the strongest AND assertion-relevant SA 500 evidence to each balance?',
      options: [
        {
          id: 'opt-a',
          text: 'Inventory (₹6.40 Cr) = Count Sheet (EX-02); Receivables (₹4.90 Cr) = Ageing + Post-Year-End Receipts (EX-03); Building (₹12.50 Cr) = Original Deed & Bank Charge (EX-01/EX-04).',
        },
        {
          id: 'opt-b',
          text: 'Inventory Existence (₹6.40 Cr) = CFO Verbal Confirmation (EX-01); Receivables Valuation (₹4.90 Cr) = Kaveri Balance Confirmation CONF-C201 alone (EX-04); Building Rights (₹12.50 Cr) = Office Deed Photocopy alone (EX-01).',
        },
        {
          id: 'opt-c',
          text: 'Inventory Existence (₹6.40 Cr) = Internal Sales Invoice Copies; Receivables Valuation (₹4.90 Cr) = Auditor Physical Count Sheet (EX-02); Building Rights (₹12.50 Cr) = Guard Uniform & Parking Shed Register (EX-06).',
        },
        {
          id: 'opt-d',
          text: 'Inventory Existence (₹6.40 Cr) = Kaveri Confirmation (EX-04); Receivables Valuation (₹4.90 Cr) = 2018 Property Sale Deed (EX-01); Building Rights (₹12.50 Cr) = April Cash Collections Schedule (EX-03).',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa500-ex-01', 'sa500-ex-02', 'sa500-ex-03', 'sa500-ex-04'],
      weight: 1,
      standardReference: 'SA 500 (Sufficiency, Appropriateness & Assertions)',
      debriefExplanation:
        'Every assertion requires evidence that is both reliable and relevant: Auditor Count Sheets (EX-02) prove Inventory Existence; Debtor Ageing + April Collections/Insolvency (EX-03) prove Receivables Valuation (exposing ₹1.12 Cr loss); and Direct Bank Security Confirmation + Title Deed verification (EX-01/EX-04) prove Building Rights & Encumbrances.',
      hints: {
        level1: 'Match Physical Count -> Existence, Subsequent Collections/Ageing -> Valuation, and Bank Charge/Deed Custody -> Rights & Encumbrances.',
        level2: 'Reject any mapping relying on oral assurances, photocopies alone, or C-201 confirmation alone for Valuation.',
        level3: 'Select Option A aligning EX-02 (Inventory Existence), EX-03 (Receivables Valuation), and EX-01/EX-04 (Building Rights).',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Review Surya’s key evidence items across Physical Counts, Trade Debtors, Confirmations, and Title Deeds, then document structured SA 500 findings.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 'sa500-smp-01',
        referenceCode: 'EV-INV',
        area: 'Inventory (Existence)',
        description: 'Finished Goods Test Counts (FG-101 to FG-104) — Auditor Observation',
        recordedAmountLabel: '₹6.40 Cr',
        vouchingResult:
          'CLEAN (Existence): Auditor-generated count sheets (EX-02) verify all 4 SKUs totaling ₹6.40 Cr with zero quantity discrepancy (note: NRV/valuation tested separately).',
        linkedExhibitId: 'sa500-ex-02',
        hasException: false,
      },
      {
        id: 'sa500-smp-02',
        referenceCode: 'EV-AR-201',
        area: 'Trade Receivables',
        description: 'Kaveri Switchgear Ltd. (C-201) — Confirmation & Subsequent Cash Check',
        recordedAmountLabel: '₹1.40 Cr (₹0.00 Cr Prov.)',
        vouchingResult:
          'EXCEPTION: While CONF-C201 (EX-04) confirms the ₹1.40 Cr debt exists, EX-03 reveals >270-day ageing, ₹0.00 Cr April cash, and a 12 Apr 2026 insolvency circular estimating 20% recovery (₹0.28 Cr) -> ₹1.12 Cr credit loss (> ₹0.80 Cr OM).',
        linkedExhibitId: 'sa500-ex-03',
        hasException: true,
      },
      {
        id: 'sa500-smp-03',
        referenceCode: 'EV-AR-202',
        area: 'Trade Receivables',
        description: 'Sahyadri Power Grid & Tapi Infra (C-202 / C-203) — Realisation Check',
        recordedAmountLabel: '₹2.20 Cr',
        vouchingResult:
          'CLEAN: Confirmed via SA 505 (EX-04) and substantiated by ₹2.05 Cr April NEFT/RTGS receipts (EX-03).',
        linkedExhibitId: 'sa500-ex-03',
        hasException: false,
      },
      {
        id: 'sa500-smp-04',
        referenceCode: 'EV-PPE-B14',
        area: 'Freehold Building',
        description: 'Plot B-14 Title Deed Copy vs. Direct Bank Security Confirmation',
        recordedAmountLabel: '₹12.50 Cr ("Nil Charge")',
        vouchingResult:
          'EXCEPTION: EX-01 relies on a 2018 deed photocopy claiming "Nil Charge" in Note 4, whereas Meridian Bank’s direct confirmation (EX-04) proves an ₹8.50 Cr Term Loan mortgage (CHG-1) with original deed held in Bank Vault.',
        linkedExhibitId: 'sa500-ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'sa500-fnd-01',
        title: 'Finding 1 — Trade Receivables Assertion & Valuation Review',
        prompt:
          'Document the cross-exhibit audit evaluation comparing EX-04 confirmation and EX-03 ageing/realisation.',
        conditionPlaceholder: 'Contrast CONF-C201 confirmation against EX-03 ageing & April cash/insolvency...',
        criteriaPlaceholder: 'Cite SA 500 Relevance vs. Reliability & SA 505...',
        effectPlaceholder: 'Quantify ₹1.12 Cr credit loss & Adjusted PBT ₹14.88 Cr...',
        modelCondition:
          'CONF-C201 (EX-04) reliably confirms ₹1.40 Cr owed by Kaveri Switchgear, whereas EX-03 shows >270-day overdue ageing, ₹0.00 Cr April realisation, and a 12 Apr 2026 insolvency notice estimating only 20% recovery.',
        modelCriteria:
          'Under SA 500, evidence must be both reliable and relevant to the assertion: CONF-C201 proves Existence/Rights of the debt, NOT Valuation/Recoverability.',
        modelEffect:
          'Requires booking an 80% impairment provision = ₹1.12 Cr (> ₹0.80 Cr OM), reducing Draft PBT from ₹16.00 Cr to ₹14.88 Cr (or qualifying under SA 705).',
      },
      {
        id: 'sa500-fnd-02',
        title: 'Finding 2 — Building Rights & Encumbrance Verification (Plot B-14)',
        prompt:
          'Document the inconsistency between EX-01’s title deed file/Note 4 and EX-04’s bank confirmation.',
        conditionPlaceholder: 'Contrast EX-01 photocopy/Note 4 "Nil Charge" claim against EX-04 Meridian Bank certificate...',
        criteriaPlaceholder: 'Cite SA 500 reliability hierarchy (originals vs. copies) & inconsistent evidence...',
        effectPlaceholder: 'State required Note 4 disclosure correction and custody verification...',
        modelCondition:
          'EX-01 provides a 2018 Sale Deed photocopy and claims "Nil Charge" in Note 4, while Meridian Bank’s direct confirmation (EX-04) states it holds the original deed in vault custody under registered charge CHG-1 for an ₹8.50 Cr loan.',
        modelCriteria:
          'SA 500 ranks direct external originals above photocopies/oral assurances and mandates resolving inconsistent evidence.',
        modelEffect:
          'Reject CFO oral assurance, inspect MCA CHG-1 filings, and mandate revising Note 4 to disclose the ₹8.50 Cr mortgage encumbrance (or modify under SA 705).',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'sa500-wq-01',
      title: 'SA 500 Audit Evidence Evaluation Note (Reliability, Relevance & Adjustments)',
      prompt:
        'Draft a crisp SA 500 Audit Evidence Evaluation Note for Engagement Partner Engagement Partner Meera Iyer covering Surya Industrial Corp. (FY 2025–26): (1) explain why CFO Deshpande’s oral assurances and photocopy deed are rejected under the SA 500 hierarchy; (2) evaluate both the reliability and assertion relevance of the evidence across Inventory Existence (₹6.40 Cr), Trade Receivables Valuation (₹4.90 Cr), and Building Rights & Obligations (₹12.50 Cr); and (3) recommend required financial statement adjustments and disclosures.',
      guidanceNote:
        'Cover all three asset assertions with exact exhibit citations (EX-01 to EX-04), contrast Existence vs. Valuation on C-201, note the ₹0.80 Cr OM benchmark, and clearly state the ₹1.12 Cr PBT adjustment and Note 4 mortgage fix.',
      recommendedWords: '200–290 words',
      minWordCount: 140,
      modelAnswer: [
        'AUDIT EVIDENCE EVALUATION NOTE — SURYA INDUSTRIAL CORP. (FY 2025–26)',
        'Standard: SA 500 | Draft PBT: ₹16.00 Cr | Overall Materiality (5%): ₹0.80 Cr',
        '1. SA 500 Reliability Hierarchy & Oral Assurances:',
        'CFO Deshpande’s verbal assurances (EX-01) sit at the bottom of the SA 500 reliability ladder and are rejected unless independently corroborated. Similarly, the 2018 Sale Deed photocopy is inferior to original third-party custody records.',
        '2. Evidence Evaluation by Assertion:',
        '• Inventory Existence (₹6.40 Cr): Verified cleanly via auditor-generated Physical Count Sheets (EX-02, highest SA 500 reliability across FG-101 to FG-104). Note: NRV/Valuation requires separate price testing.',
        '• Receivables Valuation (₹4.90 Cr): Kaveri Switchgear’s direct confirmation CONF-C201 (EX-04) is a reliable document that proves the WRONG assertion for collectability—it proves Existence/Amount owed (₹1.40 Cr), NOT Valuation. Cross-checking EX-03 reveals >270-day ageing, ₹0.00 Cr April cash, and a 12 Apr 2026 insolvency notice limiting recovery to 20% (₹0.28 Cr). Required credit-loss provision = ₹1.12 Cr (> ₹0.80 Cr OM), reducing Adjusted PBT from ₹16.00 Cr to ₹14.88 Cr.',
        '• Building Rights & Obligations (₹12.50 Cr): EX-01’s 2018 deed copy proves historical purchase, whereas Meridian Bank’s direct confirmation (EX-04) proves original deed custody and an ₹8.50 Cr mortgage (CHG-1), contradicting Draft Note 4’s "Nil Charge" claim.',
        '3. Conclusion & Reporting Impact:',
        'Require management to book the ₹1.12 Cr doubtful-debt provision and revise Note 4 to disclose the ₹8.50 Cr mortgage; otherwise issue a modified opinion under SA 705.',
      ],
      keyTerms: [
        { term: 'SA 500', rubricPointId: 'sa500-r1', minOccurrences: 1 },
        { term: 'relevance', aliases: ['relevant', 'Existence', 'Valuation'], rubricPointId: 'sa500-r2', minOccurrences: 1 },
        { term: 'oral', aliases: ['verbal'], rubricPointId: 'sa500-r1', minOccurrences: 1 },
        { term: '1.12', aliases: ['1.12 Cr', '1.12 Crore'], rubricPointId: 'sa500-r2', minOccurrences: 1 },
        { term: '14.88', aliases: ['14.88 Cr', '14.88 Crore'], rubricPointId: 'sa500-r4', minOccurrences: 1 },
        { term: 'CHG-1', aliases: ['8.50', 'mortgage'], rubricPointId: 'sa500-r3', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'sa500-r1',
          criterion: 'SA 500 Reliability Hierarchy & Rejection of Oral/Photocopy Evidence',
          detail:
            'Explains why CFO oral claims and 2018 photocopy rank below auditor-generated counts and independent external confirmations.',
          maxPoints: 6,
        },
        {
          id: 'sa500-r2',
          criterion: 'Correct Assertion Twist Analysis (CONF-C201 Existence vs. EX-03 Valuation)',
          detail:
            'Explains that CONF-C201 proves Existence/Amount owed (₹1.40 Cr), not Valuation, and computes ₹1.12 Cr loss from EX-03 (> ₹0.80 Cr OM; PBT ₹14.88 Cr).',
          maxPoints: 7,
        },
        {
          id: 'sa500-r3',
          criterion: 'Inventory Existence & Building Rights Evaluation (EX-02 & EX-01/EX-04)',
          detail:
            'Matches EX-02 count sheets to Inventory Existence (₹6.40 Cr) and resolves EX-01 vs. EX-04 mortgage contradiction (₹8.50 Cr CHG-1 in Meridian Bank vault).',
          maxPoints: 6,
        },
        {
          id: 'sa500-r4',
          criterion: 'Actionable Adjustments, Note 4 Disclosure & SA 705 Consequence',
          detail:
            'Requires booking ₹1.12 Cr provision + revising Note 4 security disclosure, or modifying opinion under SA 705 if management refuses.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Address all 3 asset balances separately: Inventory Existence (EX-02), Receivables Valuation (EX-03 + EX-04), and Building Rights (EX-01 + EX-04).',
        level2:
          'Highlight why CONF-C201 is reliable yet proves Existence rather than Valuation, and cite the Meridian Bank CHG-1 contradiction against Note 4.',
        level3:
          'Include exact figures: ₹0.80 Cr OM, ₹6.40 Cr verified stock, ₹1.12 Cr C-201 provision (PBT ₹16.00 → ₹14.88 Cr), and ₹8.50 Cr Plot B-14 mortgage.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'sa500-iss-01',
      title: 'Cross-Exhibit Twist — Good External Document Proving the Wrong Assertion (CONF-C201)',
      summary:
        'Cross-checked EX-04 (Kaveri Switchgear’s genuine direct confirmation of ₹1.40 Cr) against EX-03 (>270-day overdue ageing, ₹0.00 Cr April cash, and 12 Apr 2026 insolvency notice with 20% estimated recovery), discovering that CONF-C201 proved Existence/Debt Amount rather than Valuation—leaving a ₹1.12 Cr unprovided impairment (> ₹0.80 Cr OM; Adjusted PBT ₹14.88 Cr).',
      provingExhibitIds: ['sa500-ex-03', 'sa500-ex-04'],
      standardReference: 'SA 500 (Relevance vs. Reliability) & SA 505',
      detectionCalculationIds: ['sa500-calc-02', 'sa500-calc-03'],
      detectionDecisionIds: ['sa500-dec-02'],
      detectionRequiredExhibitIds: ['sa500-ex-03', 'sa500-ex-04'],
    },
    {
      id: 'sa500-iss-02',
      title: 'Building Rights & Mortgage Contradiction (2018 Deed Copy vs. Meridian Bank Certificate)',
      summary:
        'Resolved the inconsistency between EX-01 (2018 Sale Deed photocopy + CFO oral claim of "Nil Charge" in Note 4) and EX-04 (Axis Commercial Bank confirming original deed custody under ₹8.50 Cr registered charge CHG-1), requiring Note 4 security disclosure.',
      provingExhibitIds: ['sa500-ex-01', 'sa500-ex-04'],
      standardReference: 'SA 500 (Originals vs. Copies & Resolving Inconsistencies)',
      detectionDecisionIds: ['sa500-dec-01', 'sa500-dec-03'],
    },
    {
      id: 'sa500-iss-03',
      title: 'Assertion Mapping & Materiality Verification (Inventory Existence vs. Valuation/Rights)',
      summary:
        'Computed ₹0.80 Cr Overall Materiality (5% of ₹16.00 Cr Draft PBT) and aligned auditor-generated physical count sheets (EX-02) to Inventory Existence (₹6.40 Cr), ageing/collections to Receivables Valuation, and deed custody/bank confirmation to Building Rights.',
      provingExhibitIds: ['sa500-ex-01', 'sa500-ex-02', 'sa500-ex-03', 'sa500-ex-04'],
      standardReference: 'SA 500, SA 501 & SA 320',
      detectionCalculationIds: ['sa500-calc-01'],
      detectionDecisionIds: ['sa500-dec-04'],
    },
  ],

  followUpQuestions: [
    {
      id: 'sa500-fu-01',
      question:
        'Distinguish between “Reliability” and “Relevance” of audit evidence under SA 500. Give an example where a highly reliable external document fails to prove the target assertion.',
      standardReference: 'SA 500 (Sufficiency & Appropriateness)',
      suggestedAnswer:
        'Reliability concerns the trustworthiness of evidence based on its source and nature (e.g., independent external or auditor-generated evidence is highly reliable). Relevance concerns its logical connection to the specific assertion being tested. A debtor’s direct positive balance confirmation (CONF-C201 confirming ₹1.40 Cr) is highly reliable for Existence/Accuracy of the balance, yet irrelevant/insufficient to prove Valuation (collectability) when the customer has entered insolvency (EX-03).',
    },
    {
      id: 'sa500-fu-02',
      question:
        'Outline the SA 500 generalisations regarding reliability of audit evidence, and explain how the auditor handles an inconsistency between a client deed photocopy and a bank confirmation.',
      standardReference: 'SA 500 (Reliability Hierarchy & Inconsistent Evidence)',
      suggestedAnswer:
        'Under SA 500, external/auditor-obtained evidence is more reliable than internal evidence, documentary exceeds oral representations, and originals exceed photocopies. When an office copy of a 2018 deed claims unencumbered title while a direct bank confirmation states the original deed is held under a registered mortgage, the auditor must resolve the inconsistency (inspecting MCA charge CHG-1) and insist on proper disclosure (or modify under SA 705).',
    },
    {
      id: 'sa500-fu-03',
      question:
        'Which audit evidence provides the strongest proof for (a) Existence of Finished Goods Inventory and (b) Valuation of Trade Receivables, and why?',
      standardReference: 'SA 500 & SA 501',
      suggestedAnswer:
        '(a) Auditor-generated Physical Inventory Count Sheets compiled during stock observation (SA 501) directly confirm physical Existence because the evidence is obtained directly by the auditor. (b) Trade Receivables Ageing combined with Post-Year-End Bank Realisations and credit/insolvency reviews corroborates Valuation (Net Realisable / Recoverable Amount) through objective post-year-end cash evidence.',
    },
  ],
};
