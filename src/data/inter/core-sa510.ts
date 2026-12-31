import type { InterCaseDefinition } from './types';

export const CORE_SA510_CASE: InterCaseDefinition = {
  id: 'core-sa510',
  clientId: 'sa510',
  caseCode: 'INT-SA510-FYA',
  mode: 'inter',
  title: 'SA 510 & SA 710 — The First-Year Audit',
  subtitle:
    'Opening Balance Verification, Alternative Roll-Back Procedures, Comparative Consistency & First-Year Reporting',
  auditType:
    'Initial Audit Engagement — Opening Balances & Comparatives (SA 510 & SA 710)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 4,
    testing: 12,
    confrontation: 3,
    'written-report': 8,
    debrief: 4,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Quick Concept Refresher — SA 510 & SA 710 (First-Year Audit)',
      penaltyPoints: 3,
      summary:
        'A concise CA Intermediate recap on auditing opening balances, accounting policy consistency, corresponding figures, and first-year audit reporting.',
      keyPoints: [
        'SA 510 Objectives: In an initial audit engagement, obtain sufficient appropriate audit evidence about whether (1) opening balances contain misstatements materially affecting current-period FS, and (2) appropriate accounting policies reflected in opening balances have been consistently applied—or changes properly accounted for and disclosed.',
        'Alternative Procedures on Opening Inventory (SA 510): When the incoming auditor did not observe the prior year-end stock count and cannot rely blindly on a removed predecessor’s summary sheet, perform roll-back procedures—observing current stock count and reconciling subsequent sales, gross margins, and production consumption back to 1 April.',
        'Ind AS 8 Policy vs. Estimate Distinction: Changes in accounting policies (e.g., Inventory cost formula or Revenue deferral rules) apply RETROSPECTIVELY to comparative periods; changing the depreciation method (WDV to SLM) under Ind AS 16 / AS 10(R) is treated PROSPECTIVELY as a change in accounting estimate.',
        'SA 710 Comparative Information (Corresponding Figures): In India, comparative figures are generally "Corresponding Figures"—meaning the opinion refers to the current period only unless a prior-period misstatement remains uncorrected or policies were applied inconsistently without restatement, triggering an SA 705 modification (plus an Other Matter paragraph when prior-period FS were audited by a predecessor auditor).',
      ],
      references: [
        'SA 510 — Initial Audit Engagements — Opening Balances',
        'SA 710 — Comparative Information — Corresponding Figures and Comparative Financial Statements',
        'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
        'SA 706 — Emphasis of Matter Paragraphs and Other Matter Paragraphs (Predecessor Other Matter under SA 710)',
        'Ind AS 8 — Accounting Policies, Changes in Accounting Estimates and Errors & Ind AS 16 / AS 10(R)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate pantry espresso & shuttle bus logs from the Prior-Year Financial Statements, Opening Stock Register, SA 510 Roll-Back Working Paper, and Current Draft Accounts.',
        level2:
          'Compare the accounting policies in Note 2 of last year’s audited FS (EX-01) word-for-word against Note 3 of this year’s draft accounts (EX-04).',
        level3:
          'Flag EX-01 (Prior FS & Report), EX-02 (Opening Stock Register), EX-03 (SA 510 Roll-Back Data), and EX-04 (Current Draft & Correspondence). Leave EX-05 (Pantry) and EX-06 (Shuttle Bus) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Materiality from FY 2025–26 Draft PBT in EX-04, and decide how SA 510 treats a removed predecessor’s one-page inventory summary.',
        level2:
          'Never accept ₹5.00 Cr opening stock solely because a predecessor signed a summary sheet—especially after a valuation dispute and removal.',
        level3:
          'Overall Materiality = 5% × ₹16.00 Cr = ₹0.80 Cr. Require alternative SA 510 roll-back procedures on Opening Inventory (EX-03) and full comparative policy checks.',
      },
      testing: {
        level1:
          'Check FG-04 inside EX-02 (1 Apr 2025 book value) against EX-03 (Dec 2025 scrap auction NRV), and compare EX-01 Note 2 policies against EX-04 Note 3.',
        level2:
          'FG-04 NRV = ₹0.30 Cr proceeds − ₹0.05 Cr dismantling = ₹0.25 Cr (vs. ₹1.25 Cr cost). On comparatives, exclude the prospective WDV-to-SLM depreciation estimate change (₹0.35 Cr) from retrospective restatement.',
        level3:
          'Opening Inventory overstatement = ₹1.25 Cr − ₹0.25 Cr = ₹1.00 Cr (> ₹0.80 Cr OM). Policy-adjusted FY25 Comparative PBT = ₹11.80 Cr − ₹0.85 Cr (FIFO + AMC deferral) = ₹10.95 Cr.',
      },
      confrontation: {
        level1:
          'Evaluate what happens when management refuses BOTH the ₹1.00 Cr opening inventory/COGS correction AND the ₹0.85 Cr comparative policy restatement.',
        level2:
          'Both misstatements individually exceed ₹0.80 Cr Overall Materiality—keeping an unmodified opinion with only an EOM violates SA 705 and SA 710.',
        level3:
          'Issue a Qualified Opinion under SA 705 (citing COGS overstatement / opening inventory under SA 510 and unrestated comparative policy inconsistency under SA 710), plus an Other Matter paragraph for the predecessor audit where applicable.',
      },
      'written-report': {
        level1:
          'Present: (1) Opening balance roll-back calculations (₹5.00 → ₹4.00 Cr; COGS effect ₹1.00 Cr), (2) Ind AS 8 policy vs. estimate analysis on comparatives, and (3) Draft Qualified Opinion / Basis paragraph.',
        level2:
          'Show exact NRV math for FG-04 (₹0.25 Cr), contrast retrospective policy changes (₹0.85 Cr) vs. prospective depreciation estimate (₹0.35 Cr), and draft SA 710/705 report wording.',
        level3:
          'Include ₹0.80 Cr OM, ₹1.00 Cr opening stock overstatement (COGS ₹38.00 → ₹37.00 Cr), ₹10.95 Cr policy-adjusted FY25 PBT, and formal Basis for Qualified Opinion + Other Matter wording.',
      },
    },
  },

  briefing: {
    clientName: 'Vindhya Tech Ltd.',
    entityProfile:
      'Fictional Industrial Control-Systems Manufacturer · ₹68.00 Cr Revenue · ₹16.00 Cr Draft PBT · First-Year Audit Engagement · Pune',
    roleTitle: 'Audit Senior — Initial Engagement & Reporting Desk (SA 510 & SA 710)',
    reportingPeriod: 'FY 2025–26 (First Year Audited by Deshmukh & Associates)',
    applicableStandards: [
      'SA 510 — Initial Audit Engagements — Opening Balances',
      'SA 710 — Comparative Information — Corresponding Figures and Comparative Financial Statements',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
      'SA 706 — Emphasis of Matter & Other Matter Paragraphs (Predecessor Auditor Reference)',
      'Ind AS 8 (Policies vs. Estimates) & Ind AS 16 / AS 10(R)',
    ],
    background: [
      'Deshmukh & Associates was appointed statutory auditor of Vindhya Tech Ltd. for FY 2025–26 after management removed predecessor auditor Engagement Partner Suresh Iyer following a year-end inventory valuation disagreement.',
      'Draft FY 2025–26 accounts report ₹68.00 Cr Revenue, ₹38.00 Cr COGS (including ₹5.00 Cr Opening Inventory brought forward from 1 April 2025), ₹14.00 Cr Operating Expenses, and ₹16.00 Cr Draft Profit Before Tax (PBT).',
      'Management handed over last year’s signed FY 2024–25 Financial Statements & Report (EX-01) and urged your team to skip re-testing Opening Balances and leave FY 2024–25 comparatives untouched. Alongside EX-01, your file contains the Opening Stock SKU Register (EX-02), SA 510 Roll-Back Working Paper (EX-03), Current-Year Draft Comparative Accounts & Correspondence (EX-04), and two admin logs.',
      'Audit all opening balances, reconcile comparative policies across years, quantify every misstatement against materiality, and prepare an Opening Balance Working Paper & Audit Report Paragraph.',
    ],
    objectives: [
      'Filter substantive prior-year FS, opening stock, roll-back, and comparative accounts from routine admin memos.',
      'Execute SA 510 roll-back procedures on the ₹5.00 Cr opening inventory and verify opening debtors & PPE.',
      'Cross-check accounting policies between prior-year and current-year accounts to uncover comparative inconsistencies (distinguishing policy changes from accounting estimates).',
      'Prepare an Opening Balance Working Paper and a compliant SA 510 / SA 710 / SA 705 Audit Report paragraph.',
    ],
    financialSnapshot: [
      {
        label: 'FY26 Sales / Draft PBT',
        value: '₹68.00 / ₹16.00 Cr',
        sublabel: 'COGS ₹38.00 Cr · Opex ₹14.00 Cr',
      },
      {
        label: 'Opening Inventory (1 Apr)',
        value: '₹5.00 Cr',
        sublabel: 'Debtors ₹3.40 Cr · PPE ₹12.80 Cr',
      },
      {
        label: 'FY25 Comparative PBT',
        value: '₹11.80 Cr',
        sublabel: 'FY25 Revenue ₹56.00 Cr',
      },
      {
        label: 'Planning Materiality Rule',
        value: '5% of Draft PBT',
        sublabel: 'Engagement Benchmark (SA 320)',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Iyer (Partner): "In a first-year engagement—especially where the prior auditor was removed—never trust a summary sheet blindly, and always read last year’s accounting policies side by side with this year’s."',
  },

  exhibits: [
    {
      id: 'sa510-ex-01',
      code: 'EX-01',
      title: 'Prior-Year Audited Financial Statements (FY 2024–25), Note 2 Policies & Predecessor Report',
      category: 'Prior FS & Audit Report',
      date: '18 August 2025',
      kind: 'document',
      issuer: 'Engagement Partner Suresh Iyer & Co. (Predecessor Statutory Auditor)',
      referenceNo: 'VTL-FY25-AUD-REP',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents (1) FY 2024–25 Audited P&L (Revenue ₹56.00 Cr, COGS ₹33.20 Cr, Opex ₹11.00 Cr, Audited PBT ₹11.80 Cr; Closing Inventory ₹5.00 Cr), (2) Note 2 policies (Weighted Average Cost Inventory; 100% upfront recognition of bundled AMC fees; WDV depreciation), and (3) Engagement Partner Suresh Iyer’s removal notice note citing unresolved NRV concerns on legacy controller units.',
      summary:
        'Signed FY 2024–25 Financial Statements, Note 2 Summary of Significant Accounting Policies, and the predecessor auditor’s report extract.',
      sections: [
        {
          heading: '1. FY 2024–25 Audited Statement of Profit & Loss Summary',
          paragraphs: [
            'Revenue from Operations: ₹56.00 Cr | Cost of Goods Sold (COGS): ₹33.20 Cr | Operating Expenses & Depreciation: ₹11.00 Cr | Audited Profit Before Tax (PBT): ₹11.80 Cr.',
            'Balance Sheet Closing Balances (31 March 2025): Closing Inventories ₹5.00 Cr | Trade Receivables ₹3.40 Cr | Net PPE ₹12.80 Cr.',
          ],
        },
        {
          heading: '2. FY 2024–25 Note 2 — Summary of Significant Accounting Policies (Audited)',
          paragraphs: [
            'Note 2(a) Inventories: Raw materials, WIP, and finished goods are valued using the Weighted Average Cost (WAC) formula at lower of cost and NRV.',
            'Note 2(b) Revenue Recognition: Bundled 12-month Annual Maintenance & Commissioning (AMC) fees included inside OEM hardware sales contracts are recognised 100% upfront upon hardware dispatch.',
            'Note 2(c) Property, Plant & Equipment: Plant machinery is depreciated under the Written Down Value (WDV) method.',
          ],
        },
        {
          heading: '3. Predecessor Independent Auditor’s Report Extract (Engagement Partner Suresh Iyer — 18 Aug 2025)',
          paragraphs: [
            'Report Status: Qualified Opinion ("Except for the possible overstatement of obsolete finished controller inventory included in the ₹5.00 Cr closing stock where Net Realisable Value testing was restricted by management..."). Management declined further rework and removed Engagement Partner Suresh Iyer at the September 2025 AGM; access to predecessor working papers has not been facilitated.',
          ],
        },
      ],
    },
    {
      id: 'sa510-ex-02',
      code: 'EX-02',
      title: 'Brought-Forward Opening Stock Register & Opening Balances Schedule (1 April 2025)',
      category: 'Opening Stock Records',
      date: '01 April 2025',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Breaks down the ₹5.00 Cr Opening Inventory across 4 SKUs (RM-01 ₹1.60 Cr, RM-02 ₹1.35 Cr, WIP-03 ₹0.80 Cr, FG-04 Legacy PLC Controllers ₹1.25 Cr), alongside Opening Trade Receivables (₹3.40 Cr) and Opening PPE (₹12.80 Cr).',
      summary:
        'SKU-level opening inventory ledger as at 1 April 2025 reconciled to EX-01’s ₹5.00 Cr closing stock balance, plus opening receivables and PPE totals.',
      unitNote:
        'Amounts in ₹ Crore. Opening Inventory Sub-Ledger = ₹5.00 Cr (1.60 + 1.35 + 0.80 + 1.25). Other Opening Assets: Trade Receivables ₹3.40 Cr; Net PPE ₹12.80 Cr.',
      columns: [
        { key: 'sku', label: 'SKU / Ref', type: 'text' },
        { key: 'category', label: 'Opening Inventory Item', type: 'text', filterable: true },
        { key: 'qty', label: 'Opening Qty', type: 'text' },
        { key: 'bookCr', label: '1 Apr Book (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'notes', label: 'Brought-Forward Ledger Status', type: 'text' },
      ],
      rows: [
        {
          sku: 'RM-01',
          category: 'Industrial Copper & PCB Laminates',
          qty: '42,000 units',
          bookCr: 1.6,
          notes: 'Active raw material lines consumed in Q1 FY26',
        },
        {
          sku: 'RM-02',
          category: 'Microcontroller & Relay Modules',
          qty: '18,500 units',
          bookCr: 1.35,
          notes: 'Active components issued to production Apr–Jul 2025',
        },
        {
          sku: 'WIP-03',
          category: 'Semi-Finished Switchgear Assemblies',
          qty: '1,200 units',
          bookCr: 0.8,
          notes: 'Completed in May 2025 & dispatched to OEM clients',
        },
        {
          sku: 'FG-04',
          category: 'Gen-1 Legacy PLC Controller Units',
          qty: '2,500 units',
          bookCr: 1.25,
          notes: 'Carried at ₹5,000/unit cost; superseded by Gen-3 line in Jan 2025',
        },
      ],
      footnote:
        'Total Brought-Forward Opening Inventory = ₹5.00 Cr; Opening Trade Receivables = ₹3.40 Cr; Opening Net PPE = ₹12.80 Cr.',
    },
    {
      id: 'sa510-ex-03',
      code: 'EX-03',
      title: 'SA 510 Alternative Roll-Back Working Paper (FY 2025–26 Consumption, Sales & Auctions)',
      category: 'SA 510 Roll-Back Data',
      date: '14 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Independent SA 510 alternative procedures: confirms RM-01, RM-02 & WIP-03 (₹3.75 Cr) rolled cleanly through FY26 production & sales at ~28% margin, AND proves FG-04 (₹1.25 Cr book cost) had zero commercial sales before being liquidated at a Dec 2025 scrap auction for ₹0.30 Cr gross minus ₹0.05 Cr dismantling cost (= ₹0.25 Cr NRV -> ₹1.00 Cr overstatement!). Also confirms 100% Q1 collection of ₹3.40 Cr opening debtors and inspects ₹12.80 Cr PPE deeds.',
      summary:
        'Post-1 April 2025 inventory movement roll-back, gross margin analysis, scrap realisation vouchers, opening debtor collections, and opening PPE title verification.',
      unitNote:
        'Amounts in ₹ Crore. Executed directly by Deshmukh & Associates under SA 510 alternative procedures.',
      columns: [
        { key: 'ref', label: 'Test Ref', type: 'text' },
        { key: 'item', label: 'Opening Balance Tested', type: 'text', filterable: true },
        { key: 'bookCr', label: 'Book Value (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'verifiedCr', label: 'Verified Value (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'evidence', label: 'Subsequent Roll-Back Evidence Inspected', type: 'text' },
      ],
      rows: [
        {
          ref: 'RB-INV-1',
          item: 'RM-01 & RM-02 Raw Materials',
          bookCr: 2.95,
          verifiedCr: 2.95,
          evidence:
            '100% issued into Apr–Jul 2025 work orders; finished units sold at 28% gross margin cleanly. Zero exception.',
        },
        {
          ref: 'RB-INV-2',
          item: 'WIP-03 Switchgear Assemblies',
          bookCr: 0.8,
          verifiedCr: 0.8,
          evidence:
            'Completed in May 2025 and billed to Tata/BHEL Tier-1 vendors cleanly. Zero exception.',
        },
        {
          ref: 'RB-INV-3',
          item: 'FG-04 Gen-1 Legacy PLC Controllers',
          bookCr: 1.25,
          verifiedCr: 0.25,
          evidence:
            'ZERO commercial sales Apr–Nov 2025. Liquidated at 12 Dec 2025 e-scrap auction for ₹0.30 Cr gross proceeds less ₹0.05 Cr mandatory PCB dismantling cost = ₹0.25 Cr true NRV at 31 Mar 2025.',
        },
        {
          ref: 'RB-AR-01',
          item: 'Opening Trade Receivables (1 Apr 2025)',
          bookCr: 3.4,
          verifiedCr: 3.4,
          evidence:
            '100% traced to Apr–Jul 2025 NEFT bank credits on current-year bank statements.',
        },
        {
          ref: 'RB-PPE-01',
          item: 'Opening Net PPE (1 Apr 2025)',
          bookCr: 12.8,
          verifiedCr: 12.8,
          evidence:
            'Original title deeds, Pune MIDC lease agreements & WDV asset register verified cleanly.',
        },
      ],
      footnote:
        'Total Opening Inventory Tested = ₹5.00 Cr (2.95 + 0.80 + 1.25); Verified Opening Inventory = ₹4.00 Cr (2.95 + 0.80 + 0.25).',
    },
    {
      id: 'sa510-ex-04',
      code: 'EX-04',
      title: 'Current-Year Draft Comparative P&L, Note 3 Policies & CFO Correspondence',
      category: 'Draft FS & Correspondence',
      date: '16 April 2026',
      kind: 'document',
      issuer: 'CFO Desk — Vindhya Tech Ltd.',
      referenceNo: 'VTL-FY26-DRF-COMP',
      isKeyEvidence: true,
      evidenceRationale:
        'Contains (1) FY 2025–26 Draft P&L (Revenue ₹68.00 Cr, COGS ₹38.00 Cr, Opex ₹14.00 Cr, Draft PBT ₹16.00 Cr; 5% OM = ₹0.80 Cr) alongside the UNRESTATED FY25 Comparative Column (₹56.00 Cr / ₹11.80 Cr); (2) Note 3 Policies adopting FIFO & 12-month AMC deferral (₹0.85 Cr FY25 profit reduction) PLUS WDV-to-SLM depreciation change (₹0.35 Cr impact); and (3) CFO email demanding no opening stock adjustment and no comparative restatement.',
      summary:
        'Draft FY 2025–26 Statement of Profit & Loss with FY 2024–25 comparatives, Note 3 Accounting Policies, technical impact schedule, and CFO correspondence.',
      sections: [
        {
          heading: '1. Draft Statement of Profit & Loss (FY 2025–26 vs. FY 2024–25 Comparative)',
          paragraphs: [
            'FY 2025–26 Draft: Revenue ₹68.00 Cr | COGS [Opening Stock ₹5.00 + Purchases/Conv. ₹39.50 − Closing Stock ₹6.50] = ₹38.00 Cr | Operating Expenses & Depr. ₹14.00 Cr | Draft PBT = ₹16.00 Cr.',
            'FY 2024–25 Comparative Column (Copied Directly Without Adjustment): Revenue ₹56.00 Cr | COGS ₹33.20 Cr | Opex ₹11.00 Cr | Comparative PBT = ₹11.80 Cr.',
            'Firm Planning Materiality Benchmark (non-statutory): Overall Materiality = 5% of FY26 Draft PBT; PM = 75% of OM; CTT = 5% of OM.',
          ],
        },
        {
          heading: '2. FY 2025–26 Draft Note 3 — Accounting Policies & Transition Working Sheet',
          paragraphs: [
            'Note 3(a) Inventories: Effective FY 2025–26, raw materials, WIP, and finished goods are valued using the First-In, First-Out (FIFO) formula.',
            'Note 3(b) Revenue Recognition: Bundled 12-month AMC & commissioning fees inside OEM contracts are deferred and recognised pro-rata over the 12-month service period.',
            'Note 3(c) Property, Plant & Equipment: Plant machinery depreciation method shifted from WDV to Straight-Line Method (SLM) following engineering asset-life review.',
            'Controller’s Confidential Transition Note (Internal Calc): If Note 3(a) FIFO + Note 3(b) 12-month AMC deferral were applied retrospectively to FY 2024–25, FY 2024–25 profit would drop by ₹0.85 Cr (₹85.00 Lakhs). Separately, shifting WDV to SLM depreciation shows a ₹0.35 Cr difference for FY 2024–25.',
          ],
        },
        {
          heading: '3. CFO Email (Arvind Kale — 16 April 2026)',
          paragraphs: [
            '"Dear Team — Engagement Partner Suresh Iyer signed last year’s inventory summary at ₹5.00 Cr, so please accept that opening balance directly without dragging up old FG-04 batches. Also, leave the FY 2024–25 comparative column untouched at ₹56.00 Cr Revenue and ₹11.80 Cr PBT—comparatives are historical figures and should never be rewritten."',
          ],
        },
      ],
    },
    {
      id: 'sa510-ex-05',
      code: 'EX-05',
      title: 'Pune R&D Pantry Espresso Machine Lease & Staff Access Card Memo',
      category: 'Routine Admin Memo',
      date: '14 March 2026',
      kind: 'document',
      issuer: 'Office Admin — Vindhya Tech Ltd.',
      referenceNo: 'VTL-ADM-2026-07',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine admin distractor: records ₹0.015 Cr (₹1.50 Lakhs, below ₹0.04 Cr CTT) R&D pantry espresso lease & visitor ID badges inside ₹14.00 Cr FY26 Operating Expenses; unrelated to SA 510 opening balances or SA 710 policies.',
      summary:
        'Quarterly internal office facilities memo covering pantry coffee-machine rental and employee RFID badge printing.',
      sections: [
        {
          heading: 'Admin Expense Summary',
          paragraphs: [
            'Annual coffee-machine lease and visitor RFID badge printing totaling ₹0.015 Cr (₹1.50 Lakhs) were duly authorised and recorded in FY 2025–26 Operating Expenses.',
          ],
        },
      ],
    },
    {
      id: 'sa510-ex-06',
      code: 'EX-06',
      title: 'Employee Shuttle Bus Fuel & Express Highway Toll Log (Q4 FY 2025–26)',
      category: 'Routine Transit Log',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Operational distractor: vouches ₹0.022 Cr (₹2.20 Lakhs, below ₹0.04 Cr CTT) staff commute shuttle diesel and FASTag toll charges inside FY26 Operating Expenses.',
      summary:
        'Q4 factory employee shuttle diesel and toll pass schedule reconciled cleanly to bank debits.',
      unitNote: 'Amounts in ₹ Crore. Total Q4 Shuttle Expense = ₹0.022 Cr (< CTT ₹0.04 Cr).',
      columns: [
        { key: 'route', label: 'Shuttle Route', type: 'text' },
        { key: 'vendor', label: 'Fleet Operator', type: 'text', filterable: true },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Vouching Status', type: 'text' },
      ],
      rows: [
        {
          route: 'Hinjewadi – Bhosari Shift Bus',
          vendor: 'Sahyadri Travels',
          amountCr: 0.014,
          status: 'Monthly logbooks & FASTag receipts matched',
        },
        {
          route: 'Chinchwad – Plant Shift Bus',
          vendor: 'Deccan Fleet LLP',
          amountCr: 0.008,
          status: 'NEFT vouchers matched cleanly',
        },
      ],
      footnote: 'Included cleanly in ₹14.00 Cr FY26 Opex; irrelevant to SA 510 / SA 710.',
    },
  ],

  calculations: [
    {
      id: 'sa510-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Materiality (5% of FY 2025–26 Draft PBT)',
      prompt:
        'Using Draft Profit Before Tax and the engagement benchmark in EX-04, compute Overall Materiality for Vindhya Tech Ltd.’s FY 2025–26 audit.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 0.80).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 0.8,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['sa510-ex-04'],
      solutionSteps:
        'Draft PBT (EX-04) = ₹68.00 Cr Revenue − ₹38.00 Cr COGS − ₹14.00 Cr Opex = ₹16.00 Cr. Applying the engagement benchmark of 5% × ₹16.00 Cr = ₹0.80 Cr Overall Materiality (with PM = ₹0.60 Cr and CTT = ₹0.04 Cr).',
      hints: {
        level1: 'Check Section 1 of EX-04 for FY 2025–26 Draft PBT and the 5% benchmark.',
        level2: 'Overall Materiality = 5% × Draft PBT.',
        level3: '0.05 × ₹16.00 Cr = ₹0.80 Cr.',
      },
    },
    {
      id: 'sa510-calc-02',
      stage: 'testing',
      title: 'Opening Inventory Overstatement Verified via SA 510 Roll-Back',
      prompt:
        'Cross-check EX-02 (1 April 2025 Opening Stock) and EX-03 (Roll-Back & Auction Realisation Data) to compute the net overstatement in Opening Inventory (and resulting COGS overstatement in FY 2025–26).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.0,
      tolerance: 0.03,
      weight: 1,
      referenceExhibitIds: ['sa510-ex-02', 'sa510-ex-03'],
      solutionSteps:
        'In EX-02, FG-04 Gen-1 Legacy PLC Controllers were carried at ₹1.25 Cr on 1 April 2025. EX-03 roll-back proves zero commercial sales followed, and the 12 Dec 2025 scrap auction yielded ₹0.30 Cr gross proceeds less ₹0.05 Cr dismantling cost = ₹0.25 Cr true NRV. Overstatement = ₹1.25 Cr − ₹0.25 Cr = ₹1.00 Cr (reducing Opening Inventory from ₹5.00 Cr to ₹4.00 Cr and lowering current-year COGS from ₹38.00 Cr to ₹37.00 Cr).',
      hints: {
        level1: 'Inspect RB-INV-3 (FG-04) in EX-03 and compare verified net auction proceeds against its EX-02 book cost.',
        level2: 'True NRV = Gross Scrap Proceeds (₹0.30 Cr) − Mandatory Dismantling Cost (₹0.05 Cr).',
        level3: '₹1.25 Cr book cost − ₹0.25 Cr NRV = ₹1.00 Cr overstatement.',
      },
    },
    {
      id: 'sa510-calc-03',
      stage: 'testing',
      title: 'Policy-Adjusted FY 2024–25 Comparative PBT (Accounting Policy Changes Only)',
      prompt:
        'Using EX-01/EX-04 FY 2024–25 PBT (₹11.80 Cr) and EX-04 Note 3 Transition Schedule, compute the restated FY 2024–25 Comparative PBT reflecting ONLY retrospective accounting policy changes (excluding prospective estimate changes and before prior-year inventory error adjustment).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 10.95,
      tolerance: 0.04,
      weight: 1,
      referenceExhibitIds: ['sa510-ex-01', 'sa510-ex-04'],
      solutionSteps:
        'Unrestated FY25 Comparative PBT = ₹11.80 Cr. Under Ind AS 8, switching Inventory to FIFO & deferring bundled AMC Revenue (EX-04 Note 3(a)&(b) vs. EX-01 Note 2(a)&(b)) are true accounting policy changes requiring retrospective restatement (−₹0.85 Cr). Switching machinery depreciation from WDV to SLM (₹0.35 Cr) is a prospective change in accounting estimate under Ind AS 16 / AS 10(R) and is NOT restated retrospectively. Policy-adjusted PBT = ₹11.80 Cr − ₹0.85 Cr = ₹10.95 Cr.',
      hints: {
        level1: 'Compare Note 2 of EX-01 against Note 3 of EX-04 and separate true accounting policy changes from depreciation estimate changes.',
        level2: 'Only FIFO & AMC deferral (₹0.85 Cr) apply retrospectively; WDV-to-SLM depreciation (₹0.35 Cr) applies prospectively.',
        level3: '₹11.80 Cr − ₹0.85 Cr = ₹10.95 Cr.',
      },
    },
  ],

  decisions: [
    {
      id: 'sa510-dec-01',
      stage: 'risk-materiality',
      title: 'Evaluating the Removed Predecessor Auditor’s ₹5.00 Cr Opening Inventory Summary',
      context:
        'Predecessor auditor Engagement Partner Suresh Iyer issued a Qualified Opinion on ₹5.00 Cr inventory and was removed after a dispute (EX-01); CFO Kale asks you to accept the ₹5.00 Cr summary directly (EX-04).',
      prompt:
        'Which initial audit approach complies with SA 510 (Initial Audit Engagements — Opening Balances)?',
      options: [
        {
          id: 'opt-a',
          text: 'Do not rely on the summary alone: seek consent to inspect predecessor files AND run SA 510 alternative checks (stock roll-back, Q1 debtor receipts, PPE deeds).',
        },
        {
          id: 'opt-b',
          text: 'Accept the ₹5.00 Cr brought-forward inventory figure directly without further audit work because Engagement Partner Suresh Iyer is an independent qualified Chartered Accountant who already signed the FY 2024–25 Balance Sheet.',
        },
        {
          id: 'opt-c',
          text: 'Test solely Opening Trade Receivables (₹3.40 Cr) and Opening PPE (₹12.80 Cr), leaving the ₹5.00 Cr Opening Inventory untested on the grounds that physical stock from 1 April 2025 can no longer be physically counted in 2026.',
        },
        {
          id: 'opt-d',
          text: 'Issue an immediate Disclaimer of Opinion before beginning fieldwork solely because management removed Engagement Partner Suresh Iyer and declined to facilitate working paper access under SA 510.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa510-ex-01', 'sa510-ex-02', 'sa510-ex-03', 'sa510-ex-04'],
      weight: 1,
      standardReference: 'SA 510 (Opening Balances & Alternative Procedures)',
      debriefExplanation:
        'Under SA 510, the incoming auditor must obtain sufficient appropriate evidence on opening balances—especially when a predecessor modified the opinion and was removed. When predecessor workpapers are unavailable or disputed, the auditor performs alternative roll-back procedures on opening inventory (EX-03), opening debtor collections, and PPE title.',
      hints: {
        level1: 'Can a first-year auditor simply accept a removed predecessor’s balance without alternative verification?',
        level2: 'Check EX-03 to see how SA 510 audits opening inventory when you were absent at 31 March 2025.',
        level3: 'Refuse blind reliance and perform SA 510 alternative roll-back procedures across EX-02 and EX-03.',
      },
    },
    {
      id: 'sa510-dec-02',
      stage: 'testing',
      title: 'Uncovering Policy Inconsistency in Comparative Figures (Ind AS 8 vs. Estimate)',
      context:
        'Cross-check EX-01 Note 2 (FY 2024–25 audited policies) against EX-04 Note 3 (FY 2025–26 draft policies) and the unrestated FY 2024–25 comparative column (₹11.80 Cr).',
      prompt:
        'Which evaluation accurately diagnoses the comparative inconsistency across EX-01 and EX-04?',
      options: [
        {
          id: 'opt-a',
          text: 'FIFO and AMC deferral changes (₹0.85 Cr > ₹0.80 Cr OM) need retrospective restatement under Ind AS 8 & SA 710, unlike prospective WDV→SLM.',
        },
        {
          id: 'opt-b',
          text: 'Under SA 710, comparatives must match last year’s ₹11.80 Cr figures without restatement for FIFO or AMC.',
        },
        {
          id: 'opt-c',
          text: 'Require retrospective restatement of FY 2024–25 comparatives strictly for the ₹0.35 Cr WDV-to-SLM depreciation shift while treating FIFO inventory valuation and AMC revenue deferral as prospective accounting estimate changes.',
        },
        {
          id: 'opt-d',
          text: 'Leave both the ₹0.85 Cr policy shifts and the ₹0.35 Cr depreciation shift unrestated in the comparative column because EX-04 Draft Note 3 already describes the new FY 2025–26 accounting policies cleanly for shareholders.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa510-ex-01', 'sa510-ex-04'],
      weight: 1.5,
      standardReference: 'SA 510, SA 710 & Ind AS 8 / Ind AS 16',
      debriefExplanation:
        'Comparing EX-01 Note 2 with EX-04 Note 3 exposes a concealed policy inconsistency: management adopted FIFO and 12-month AMC deferral (₹0.85 Cr > ₹0.80 Cr OM) in FY26 while leaving FY25 comparatives unrestated. Under Ind AS 8, policy changes apply retrospectively, whereas changing depreciation from WDV to SLM (₹0.35 Cr) applies prospectively as a change in accounting estimate.',
      hints: {
        level1: 'Compare Note 2 of EX-01 line-by-line with Note 3 of EX-04.',
        level2: 'Separate true accounting policy changes (FIFO + AMC deferral, retrospective) from depreciation method changes (WDV->SLM, prospective estimate).',
        level3: 'Require retrospective restatement for the ₹0.85 Cr FIFO/AMC policy changes (> ₹0.80 Cr OM), NOT for prospective WDV→SLM.',
      },
    },
    {
      id: 'sa510-dec-03',
      stage: 'confrontation',
      title: 'Management Refusal on Both ₹1.00 Cr Opening Stock Error & ₹0.85 Cr Comparative Restatement',
      context:
        'During the closing conference, CFO Arvind Kale refuses to adjust FG-04’s ₹1.00 Cr opening inventory overstatement (affecting FY26 COGS) and refuses to restate FY25 comparatives for the ₹0.85 Cr policy changes.',
      dialogue: [
        {
          speaker: 'Arvind Kale',
          role: 'Chief Financial Officer, Vindhya Tech Ltd.',
          statement:
            'We are not touching last year’s ₹5.00 Cr opening stock or restating FY 2024–25 comparatives! Just issue a clean Unmodified Opinion and mention our new policies in an Emphasis of Matter paragraph.',
        },
      ],
      prompt: 'What reporting action do SA 510, SA 710, and SA 705 mandate?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse an EOM: both ₹1.00 Cr COGS distortion and ₹0.85 Cr comparative breach exceed ₹0.80 Cr OM, mandating a Qualified Opinion (SA 705).',
        },
        {
          id: 'opt-b',
          text: 'Issue an Unmodified Opinion with an SA 706 Emphasis of Matter pointing to Note 3 on policy changes.',
        },
        {
          id: 'opt-c',
          text: 'Modify solely the FY 2024–25 comparative figures via an Other Matter paragraph while issuing an Unmodified Opinion on FY 2025–26, assuming FG-04’s ₹1.00 Cr overstatement only affected prior-year earnings.',
        },
        {
          id: 'opt-d',
          text: 'Issue an Unmodified Opinion because Engagement Partner Suresh Iyer already qualified last year’s report on obsolete controller stock, relieving the incoming auditor of responsibility for opening inventory under SA 510.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa510-ex-01', 'sa510-ex-03', 'sa510-ex-04'],
      weight: 1.5,
      standardReference: 'SA 510, SA 710 & SA 705 (Material Misstatement)',
      debriefExplanation:
        'Under SA 510 and SA 710, an Emphasis of Matter NEVER substitutes for correcting a material misstatement. Because the ₹1.00 Cr opening inventory overstatement distorts current-year COGS (₹38.00 Cr vs. ₹37.00 Cr) and the ₹0.85 Cr policy inconsistency renders comparatives misleading—both exceeding ₹0.80 Cr OM—a Qualified Opinion under SA 705 is mandatory.',
      hints: {
        level1: 'Does an opening inventory overstatement stay inside last year, or does it distort current-year Cost of Goods Sold?',
        level2: 'Can an Emphasis of Matter (SA 706) be used instead of a Qualified Opinion (SA 705) when material misstatements remain uncorrected?',
        level3: 'Refuse EOM and issue a Qualified Opinion under SA 705 for both the ₹1.00 Cr COGS/opening-stock misstatement and ₹0.85 Cr comparative policy inconsistency.',
      },
    },
    {
      id: 'sa510-dec-04',
      stage: 'confrontation',
      title: 'Reporting Framework & Predecessor Auditor Paragraph Under SA 710',
      context:
        'Your junior team member asks whether Vindhya’s report covers both years equally like Comparative Financial Statements and how to reference predecessor auditor Engagement Partner Suresh Iyer.',
      dialogue: [
        {
          speaker: 'Audit Associate',
          role: 'Deshmukh & Associates Engagement Team',
          statement:
            'Since last year was audited by Engagement Partner Suresh Iyer, should our Opinion paragraph re-express an opinion on FY 2024–25 as well, or how does SA 710 treat Corresponding Figures?',
        },
      ],
      prompt: 'Which reporting protocol accurately follows SA 710 Corresponding Figures rules?',
      options: [
        {
          id: 'opt-a',
          text: 'Under SA 710 Corresponding Figures, opine on current period only (unless unresolved prior errors persist), plus add an Other Matter citing the predecessor.',
        },
        {
          id: 'opt-b',
          text: 'Issue two separate Audit Opinions on both years whenever auditors change, omitting any Other Matter.',
        },
        {
          id: 'opt-c',
          text: 'Include predecessor auditor details (Engagement Partner Suresh Iyer’s name, 18 August 2025 report date, and qualified opinion details) inside an Emphasis of Matter paragraph rather than an Other Matter paragraph under SA 710.',
        },
        {
          id: 'opt-d',
          text: 'Under SA 710, omit any reference to both the unresolved prior qualification and the predecessor auditor completely whenever current-year closing inventory (₹6.50 Cr) has been physically observed by the incoming firm.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa510-ex-01', 'sa510-ex-04'],
      weight: 1,
      standardReference: 'SA 710 (Corresponding Figures & Predecessor Other Matter)',
      debriefExplanation:
        'Under the SA 710 Corresponding Figures framework, the audit opinion refers to the current period only unless a prior-period issue affects current figures or remains unresolved/unrestated. In addition, when prior-period financial statements were audited by a predecessor auditor, SA 710 requires an Other Matter paragraph stating that fact, the type of opinion expressed (and reasons if modified), and the date of that report.',
      hints: {
        level1: 'Does India’s Corresponding Figures model opine on current period only, or re-opine on prior years by default?',
        level2: 'Check which SA 706 paragraph (Emphasis of Matter vs. Other Matter) reports that last year’s FS were audited by a predecessor auditor.',
        level3: 'Select Option A: Current period only (except unresolved/unrestated issues modifying the opinion) + Other Matter paragraph citing predecessor report.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Review key brought-forward balances and comparative notes across EX-01, EX-02, EX-03, and EX-04, then document your structured SA 510 & SA 710 findings.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 'sa510-smp-01',
        referenceCode: 'RB-INV-3',
        area: 'Opening Inventory',
        description: 'FG-04 Gen-1 Legacy Controllers — Roll-Back & Scrap Auction Check',
        recordedAmountLabel: '₹1.25 Cr (1 Apr)',
        vouchingResult:
          'EXCEPTION: Zero commercial sales Apr–Nov 2025; sold at 12 Dec 2025 e-scrap auction for ₹0.30 Cr less ₹0.05 Cr dismantling cost = ₹0.25 Cr true NRV -> ₹1.00 Cr overstated (> ₹0.80 Cr OM), overstating FY26 COGS by ₹1.00 Cr.',
        linkedExhibitId: 'sa510-ex-03',
        hasException: true,
      },
      {
        id: 'sa510-smp-02',
        referenceCode: 'RB-INV-1/2',
        area: 'Opening Inventory',
        description: 'RM-01, RM-02 & WIP-03 — Production Consumption Roll-Back',
        recordedAmountLabel: '₹3.75 Cr (1 Apr)',
        vouchingResult:
          'CLEAN: 100% issued into Q1/Q2 production orders and rolled forward to finished sales at 28% gross margin (EX-03).',
        linkedExhibitId: 'sa510-ex-03',
        hasException: false,
      },
      {
        id: 'sa510-smp-03',
        referenceCode: 'RB-AR / PPE',
        area: 'Opening Debtors & PPE',
        description: 'Brought-Forward Trade Debtors (₹3.40 Cr) & Net PPE (₹12.80 Cr)',
        recordedAmountLabel: '₹16.20 Cr Total',
        vouchingResult:
          'CLEAN: 100% of ₹3.40 Cr debtors collected in Apr–Jul 2025 bank statements; ₹12.80 Cr PPE deeds & register verified cleanly.',
        linkedExhibitId: 'sa510-ex-03',
        hasException: false,
      },
      {
        id: 'sa510-smp-04',
        referenceCode: 'CMP-POL-26',
        area: 'Comparative Policies',
        description: 'EX-01 Note 2 vs. EX-04 Note 3 & Comparative P&L Consistency Check',
        recordedAmountLabel: '₹11.80 Cr FY25 PBT',
        vouchingResult:
          'EXCEPTION: EX-04 Note 3 adopted FIFO & 12-month AMC deferral (₹0.85 Cr retrospective impact > ₹0.80 Cr OM) without restating FY25 comparatives (policy-adjusted PBT ₹10.95 Cr); prospective WDV→SLM estimate (₹0.35 Cr) excluded.',
        linkedExhibitId: 'sa510-ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'sa510-fnd-01',
        title: 'Finding 1 — Opening Inventory Overstatement via SA 510 Roll-Back',
        prompt:
          'Document the alternative audit evidence on the ₹5.00 Cr brought-forward inventory across EX-02 and EX-03.',
        conditionPlaceholder: 'State FG-04 book value (EX-02) vs. Dec 2025 auction NRV (EX-03)...',
        criteriaPlaceholder: 'Cite SA 510 opening balance rules & alternative roll-back procedures...',
        effectPlaceholder: 'Quantify ₹1.00 Cr overstatement & COGS distortion (₹38.00 → ₹37.00 Cr)...',
        modelCondition:
          'Opening Inventory includes ₹1.25 Cr for obsolete FG-04 controllers (EX-02), which had zero normal sales and yielded only ₹0.25 Cr net scrap auction proceeds (₹0.30 − ₹0.05 Cr) in EX-03.',
        modelCriteria:
          'SA 510 prohibits blind reliance on a removed predecessor’s summary and requires alternative procedures to verify whether opening misstatements materially distort current-period accounts.',
        modelEffect:
          'Opening stock overstated by ₹1.00 Cr (> ₹0.80 Cr OM), overstating FY26 COGS from ₹37.00 Cr to ₹38.00 Cr; requires restatement/adjustment or SA 705 Qualified Opinion.',
      },
      {
        id: 'sa510-fnd-02',
        title: 'Finding 2 — Comparative Accounting Policy & Consistency Review',
        prompt:
          'Document the cross-exhibit findings comparing EX-01 Note 2 against EX-04 Note 3 and comparatives.',
        conditionPlaceholder: 'State policy shifts between EX-01 Note 2 and EX-04 Note 3 vs. unrestated ₹11.80 Cr...',
        criteriaPlaceholder: 'Cite SA 510, SA 710, Ind AS 8 (policy) vs. Ind AS 16 (estimate)...',
        effectPlaceholder: 'Quantify ₹0.85 Cr impact (PBT ₹10.95 Cr) and reporting consequence...',
        modelCondition:
          'EX-04 Note 3 shifted Inventory from WAC to FIFO and AMC Revenue to 12-month deferral (₹0.85 Cr FY25 impact) while leaving FY25 comparatives unrestated at ₹11.80 Cr (EX-01 vs. EX-04), alongside a separate ₹0.35 Cr WDV→SLM depreciation change.',
        modelCriteria:
          'Under Ind AS 8, SA 510, and SA 710, inventory/revenue policy changes require retrospective comparative restatement (unlike prospective WDV→SLM estimate changes).',
        modelEffect:
          'Policy-adjusted FY25 PBT = ₹10.95 Cr (₹0.85 Cr omission > ₹0.80 Cr OM); refusal to restate requires SA 705 modification + SA 710 predecessor Other Matter disclosure.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'sa510-wq-01',
      title: 'Opening Balance Working Paper & Draft SA 710 / SA 705 Audit Report Paragraph',
      prompt:
        'Prepare (1) an Opening Balance Verification Working Paper for Vindhya Tech Ltd. (FY 2025–26) showing your SA 510 roll-back findings across Opening Inventory (₹5.00 Cr), Opening Debtors (₹3.40 Cr), and Opening PPE (₹12.80 Cr), plus your evaluation of FY 2024–25 comparative consistency across EX-01 and EX-04; and (2) a concise Draft Basis for Qualified Opinion & Other Matter paragraph under SA 705 and SA 710 assuming management refuses adjustment.',
      guidanceNote:
        'Show exact calculations for FG-04 NRV (₹0.25 Cr), Opening Inventory adjustment (₹1.00 Cr), policy-adjusted comparative PBT (₹10.95 Cr excluding prospective ₹0.35 Cr WDV→SLM), and draft clear, exam-standard SA 705 / SA 710 report wording.',
      recommendedWords: '220–320 words',
      minWordCount: 154,
      modelAnswer: [
        'PART 1 — OPENING BALANCE & COMPARATIVE WORKING PAPER (VINDHYA TECH LTD., FY 2025–26)',
        'Materiality: Overall Materiality = ₹0.80 Cr (5% of ₹16.00 Cr Draft PBT).',
        '• Opening Inventory (SA 510): RM-01, RM-02 & WIP-03 (₹3.75 Cr) rolled back cleanly through FY26 production and sales (EX-03). However, obsolete FG-04 controllers (₹1.25 Cr book in EX-02) yielded net auction proceeds of ₹0.25 Cr (₹0.30 Cr − ₹0.05 Cr dismantling) = ₹1.00 Cr overstatement (> ₹0.80 Cr OM), overstating FY26 COGS (₹38.00 Cr vs. ₹37.00 Cr). Opening Debtors (₹3.40 Cr) collected cleanly; PPE deeds (₹12.80 Cr) verified.',
        '• Comparatives & Policy Consistency (SA 710 / Ind AS 8): Cross-checking EX-01 Note 2 vs. EX-04 Note 3 reveals unadjusted retrospective policy shifts to FIFO and 12-month AMC deferral (₹0.85 Cr > ₹0.80 Cr OM), reducing policy-adjusted FY25 PBT from ₹11.80 Cr to ₹10.95 Cr (correctly excluding prospective ₹0.35 Cr WDV→SLM depreciation change).',
        'PART 2 — DRAFT AUDIT REPORT PARAGRAPHS (SA 705 & SA 710)',
        'Basis for Qualified Opinion: "Opening inventories as at 1 April 2025 included obsolete FG-04 controllers overstated by ₹1.00 Crore above net realisable value, resulting in current-year Cost of Goods Sold being overstated and Draft Profit Before Tax understated by ₹1.00 Crore. Further, the Company changed accounting policies for inventory valuation (WAC to FIFO) and AMC revenue recognition without retrospectively restating FY 2024–25 corresponding figures (₹0.85 Crore comparative PBT impact), contrary to Ind AS 8."',
        'Other Matter (Predecessor Auditor — SA 710): "The financial statements of Vindhya Tech Ltd. for the year ended 31 March 2025 were audited by predecessor auditor Engagement Partner Suresh Iyer, who expressed a Qualified Opinion dated 18 August 2025 regarding inventory valuation."',
      ],
      keyTerms: [
        { term: 'SA 510', rubricPointId: 'sa510-r1', minOccurrences: 1 },
        { term: '1.00', aliases: ['1.00 Cr', '1.00 Crore', 'COGS'], rubricPointId: 'sa510-r1', minOccurrences: 1 },
        { term: 'SA 710', rubricPointId: 'sa510-r4', minOccurrences: 1 },
        { term: '10.95', aliases: ['0.85', 'Ind AS 8'], rubricPointId: 'sa510-r2', minOccurrences: 1 },
        { term: 'Qualified Opinion', aliases: ['SA 705'], rubricPointId: 'sa510-r3', minOccurrences: 1 },
        { term: 'Other Matter', aliases: ['Suresh Iyer'], rubricPointId: 'sa510-r4', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'sa510-r1',
          criterion: 'SA 510 Opening Balance Working (₹1.00 Cr Stock Overstatement & COGS Impact)',
          detail:
            'Proves FG-04 NRV = ₹0.25 Cr (₹1.00 Cr overstatement > ₹0.80 Cr OM), shows COGS distortion (₹38.00 → ₹37.00 Cr), and confirms Debtors (₹3.40 Cr) & PPE (₹12.80 Cr).',
          maxPoints: 7,
        },
        {
          id: 'sa510-r2',
          criterion: 'Ind AS 8 Policy vs. Estimate Distinction on Comparatives',
          detail:
            'Identifies EX-01 vs. EX-04 FIFO/AMC policy shift (₹0.85 Cr retrospective; PBT ₹10.95 Cr) and excludes prospective WDV→SLM depreciation estimate (₹0.35 Cr).',
          maxPoints: 6,
        },
        {
          id: 'sa510-r3',
          criterion: 'Basis for Qualified Opinion Paragraph (SA 705)',
          detail:
            'Drafts clear Qualified Opinion wording quantifying both the ₹1.00 Cr opening inventory / current COGS misstatement and the ₹0.85 Cr unrestated comparative policy breach.',
          maxPoints: 6,
        },
        {
          id: 'sa510-r4',
          criterion: 'SA 710 Corresponding Figures & Predecessor Other Matter Paragraph',
          detail:
            'Explains Corresponding Figures rule (opinion on current year unless prior issue affects it) and drafts Other Matter noting Engagement Partner Suresh Iyer, date 18 Aug 2025, and prior qualification.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Split your answer into Part 1 (SA 510/Ind AS 8 Working Paper) and Part 2 (Basis for Qualified Opinion + Other Matter Paragraph).',
        level2:
          'Show FG-04 NRV math (₹0.30 − ₹0.05 = ₹0.25 Cr; ₹1.00 Cr error) and comparative restatement (₹11.80 − ₹0.85 = ₹10.95 Cr) excluding WDV→SLM.',
        level3:
          'Include exact report language for Basis for Qualified Opinion (SA 705) and Other Matter citing predecessor Engagement Partner Suresh Iyer, 18 August 2025, and Qualified Opinion.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'sa510-iss-01',
      title: 'Cross-Exhibit Twist — Unrestated Accounting Policy Inconsistency in Comparatives',
      summary:
        'Cross-checked EX-01 Note 2 (FY25 WAC Inventory & Upfront AMC Revenue) against EX-04 Note 3 (FY26 FIFO & 12-month AMC deferral) and the unrestated ₹11.80 Cr comparative column, uncovering a ₹0.85 Cr retrospective Ind AS 8 policy breach (> ₹0.80 Cr OM; policy-adjusted PBT ₹10.95 Cr) while correctly excluding the prospective ₹0.35 Cr WDV→SLM estimate change.',
      provingExhibitIds: ['sa510-ex-01', 'sa510-ex-04'],
      standardReference: 'SA 510, SA 710, Ind AS 8 & Ind AS 16 / AS 10(R)',
      detectionCalculationIds: ['sa510-calc-03'],
      detectionDecisionIds: ['sa510-dec-02'],
      detectionRequiredExhibitIds: ['sa510-ex-01', 'sa510-ex-04'],
    },
    {
      id: 'sa510-iss-02',
      title: 'Opening Inventory Roll-Back Failure & ₹1.00 Cr Current COGS Misstatement',
      summary:
        'Refused blind reliance on the removed predecessor’s ₹5.00 Cr summary sheet and executed SA 510 alternative roll-back tests (EX-02 + EX-03), proving obsolete FG-04 controllers (₹1.25 Cr book) held only ₹0.25 Cr scrap NRV—overstating opening inventory and FY26 COGS by ₹1.00 Cr (> ₹0.80 Cr OM).',
      provingExhibitIds: ['sa510-ex-01', 'sa510-ex-02', 'sa510-ex-03'],
      standardReference: 'SA 510 (Opening Balances & Roll-Back Procedures)',
      detectionCalculationIds: ['sa510-calc-02'],
      detectionDecisionIds: ['sa510-dec-01'],
    },
    {
      id: 'sa510-iss-03',
      title: 'First-Year Reporting Under SA 705 & SA 710 Predecessor Other Matter Protocol',
      summary:
        'Computed ₹0.80 Cr Overall Materiality (5% of ₹16.00 Cr Draft PBT), rejected CFO demand for an Emphasis of Matter over uncorrected misstatements, required an SA 705 Qualified Opinion, and included an SA 710 Other Matter paragraph referencing Engagement Partner Suresh Iyer’s 18 Aug 2025 qualified report.',
      provingExhibitIds: ['sa510-ex-01', 'sa510-ex-04'],
      standardReference: 'SA 705, SA 706 & SA 710 (Corresponding Figures)',
      detectionCalculationIds: ['sa510-calc-01'],
      detectionDecisionIds: ['sa510-dec-03', 'sa510-dec-04'],
    },
  ],

  followUpQuestions: [
    {
      id: 'sa510-fu-01',
      question:
        'How does an incoming auditor obtain sufficient appropriate audit evidence regarding brought-forward opening inventory when the predecessor auditor was removed and working papers are unavailable?',
      standardReference: 'SA 510 (Initial Audit Engagements — Opening Balances)',
      suggestedAnswer:
        'Under SA 510, the auditor cannot rely blindly on an unverified summary page. Instead, the auditor performs alternative roll-back procedures (observing current-period stock, tracing Q1–Q2 material issues into production and subsequent sales at verified gross margins, and inspecting NRV/auction proceeds for slow-moving items) alongside reviewing opening debtor collections and opening PPE title deeds.',
    },
    {
      id: 'sa510-fu-02',
      question:
        'Distinguish the treatment of a change from Weighted Average Cost to FIFO inventory valuation versus a change from WDV to SLM depreciation under Ind AS 8 and Ind AS 16 / AS 10(R), and explain the impact on SA 710 comparatives.',
      standardReference: 'Ind AS 8, Ind AS 16 & SA 710',
      suggestedAnswer:
        'Changing the inventory cost formula (WAC to FIFO) or revenue recognition timing is a change in accounting policy under Ind AS 8, requiring retrospective restatement of comparative figures (₹0.85 Cr impact). Changing the depreciation method from WDV to SLM reflects a change in the expected pattern of consumption of economic benefits and is accounted for prospectively as a change in accounting estimate—not a comparative restatement.',
    },
    {
      id: 'sa510-fu-03',
      question:
        'Under SA 710 (Corresponding Figures), when do prior-period matters affect the current-period Audit Opinion, and what disclosures belong in an Other Matter paragraph?',
      standardReference: 'SA 710 & SA 705',
      suggestedAnswer:
        'Under Corresponding Figures, the opinion refers to the current period only unless a prior-period modification remains unresolved and material to the current period or comparative figures fail to reflect required retrospective restatements—requiring a Qualified/Adverse Opinion under SA 705. Additionally, when prior FS were audited by a predecessor auditor, an Other Matter paragraph states that fact, the type of opinion expressed (and reasons if modified), and the predecessor report date.',
    },
  ],
};
