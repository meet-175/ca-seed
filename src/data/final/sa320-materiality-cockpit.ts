import type { FinalCaseDefinition } from './types';

export const SA320_MATERIALITY_COCKPIT_CASE: FinalCaseDefinition = {
  id: 'sa320-materiality-cockpit',
  clientId: 'ca-final-sa320',
  caseCode: 'CAF-SA320-01',
  title: 'SA 320 — The Materiality Cockpit',
  subtitle: 'Benchmark Normalisation, Performance & Specific Materiality, Component Allocation & SA 320 ¶12 Revision',
  auditType: 'Group Statutory Audit — Materiality Determination & Revision (SA 320)',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 5,
    testing: 10,
    confrontation: 4,
    'written-report': 8,
    debrief: 4,
  },
  briefing: {
    clientName: 'Kaveri Consumer & Industrial Holdings Ltd. (Kaveri Group)',
    entityProfile:
      'Listed profit-oriented Indian conglomerate headquartered in Mumbai operating through three wholly owned subsidiaries: Kaveri Consumer Foods Ltd. (Sub A), Kaveri Eco-Packaging Ltd. (Sub B), and Kaveri Cold-Chain Logistics Ltd. (Sub C).',
    roleTitle: 'Audit Manager (Group Statutory Audit — Mehta, Iyer & Co., Chartered Accountants)',
    reportingPeriod: 'Financial Year ended 31 March 2026',
    applicableStandards: [
      'SA 320 (Materiality in Planning and Performing an Audit)',
      'SA 450 (Evaluation of Misstatements Identified During the Audit)',
      'SA 600 (Using the Work of Another Auditor — Component Materiality Aggregation)',
      'SA 240 (The Auditor’s Responsibilities Relating to Fraud)',
      'Ind AS 24 (Related Party Disclosures) & Companies Act, 2013 Sec. 188 / 197',
    ],
    background: [
      'Mehta, Iyer & Co. is auditing the FY 2025–26 consolidated financial statements of Kaveri Group (Consolidated Revenue: ₹850.00 Cr; Total Assets: ₹1,400.00 Cr; Draft Reported Profit Before Tax: ₹140.00 Cr). Selecting and justifying materiality is not a mechanical percentage exercise—every benchmark, percentage, cushion, and subsidiary allocation must be anchored to the economic decisions of financial statement users.',
      'During audit planning, your audit senior drafted a preliminary materiality schedule using unadjusted reported figures and equal subsidiary allocations. Later, during final fieldwork on 12 April 2026, a major retail customer’s insolvency triggered an ₹80.00 Cr bad-debt and inventory write-off, while substantive testing flagged both a ₹50.00 Lakhs sales-ledger irregularity and an ₹18.00 Lakhs undisclosed related-party payment.',
      'Your task is to inspect the draft financial statements, notes, primary-user profile, subsidiary financials, and late year-end adjustment memo to establish justified Overall, Performance, Specific, and Component Materialities, execute mandatory SA 320 ¶12 downward revision, and draft a defensible SA 320 Materiality Memorandum.',
    ],
    objectives: [
      'Justify the appropriate materiality benchmark (5% of Profit Before Tax from continuing operations) from the primary financial statement users’ profile under SA 320 ¶4 & ¶A3–A7—rejecting unsuitable revenue or total-assets shortcuts.',
      'Cross-check the Draft Consolidated P&L (EX-01) with Notes 18 and 22 (EX-02) to adjust for non-recurring one-off distortions before applying the 5% benchmark.',
      'Set Performance Materiality (75% cushion under SA 320 ¶11) and Specific Materiality (₹10.00 Lakhs for Related Party Transactions & KMP Managerial Remuneration under SA 320 ¶10), and allocate Component Materiality across all three subsidiaries strictly below the Group ceiling.',
      'Execute mandatory downward materiality revision under SA 320 ¶12–13 following the April insolvency loss, evaluating its impact on the ₹50.00 Lakhs sales ledger fraud and ₹18.00 Lakhs RPT exception.',
      'Draft a complete SA 320 ¶14 Materiality Memorandum containing all computations, justifications, component allocations, and revision audit trail.',
    ],
    financialSnapshot: [
      {
        label: 'Consolidated Revenue',
        value: '₹850.00 Cr',
        sublabel: '3 Operating Subsidiaries (Sub A, B, C)',
      },
      {
        label: 'Total Consolidated Assets',
        value: '₹1,400.00 Cr',
        sublabel: 'Includes legacy Thane land sale proceeds',
      },
      {
        label: 'Draft Reported PBT (EX-01)',
        value: '₹140.00 Cr',
        sublabel: 'Inspect EX-02 Notes 18 & 22 carefully',
      },
      {
        label: 'Performance Cushion Policy',
        value: '75%',
        sublabel: 'Applied to Overall Materiality (SA 320 ¶11)',
      },
      {
        label: 'Specific Materiality (RPT/KMP)',
        value: '₹10.00 Lakhs',
        sublabel: '₹0.10 Cr — Sensitive governance disclosures',
      },
    ],
    partnerMemo:
      'From: Engagement Partner Rajesh Mehta, Group Engagement Partner — Never plug a raw Draft PBT figure into a 5% formula without reading the Notes to Accounts! Verify whether reported profit is distorted by one-off gains or losses, justify every percentage from what our lenders and equity investors actually care about, ensure subsidiary component materialities stay safely below the group ceiling, and revise materiality promptly under SA 320 ¶12 when late events slash continuing earnings.',
  },

  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      kind: 'table',
      title: 'Kaveri Group — Draft Consolidated Statement of Profit & Loss (FY 2025–26)',
      category: 'Draft Financial Statements',
      date: '2026-04-02',
      summary:
        'Pre-audit consolidated P&L showing ₹850.00 Cr revenue, ₹45.00 Cr Other Income, ₹5.00 Cr Exceptional Loss, and ₹140.00 Cr Draft Reported PBT (Total Assets per Balance Sheet: ₹1,400.00 Cr).',
      isKeyEvidence: true,
      evidenceRationale:
        'Supplies raw Draft Reported PBT (₹140.00 Cr) along with Other Income (₹45.00 Cr, Note 18) and Exceptional Loss (₹5.00 Cr, Note 22)—which, when cross-checked against EX-02, proves PBT must be normalised by −₹45.00 Cr + ₹5.00 Cr = ₹100.00 Cr before applying the 5% benchmark (yielding ₹5.00 Cr Overall Materiality instead of a distorted ₹7.00 Cr!).',
      unitNote: 'All monetary amounts in ₹ Crore (FY ended 31 March 2026)',
      columns: [
        { key: 'lineItem', label: 'Consolidated P&L Line Item', type: 'text' },
        { key: 'noteRef', label: 'Note Ref', type: 'text' },
        { key: 'fy26DraftCr', label: 'FY 2025–26 Draft (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'fy25AuditedCr', label: 'FY 2024–25 Audited (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        { lineItem: 'Revenue from Operations', noteRef: 'Note 15', fy26DraftCr: 850.0, fy25AuditedCr: 810.0 },
        { lineItem: 'Cost of Materials, Employee & Operating Expenses', noteRef: 'Note 16–17', fy26DraftCr: -750.0, fy25AuditedCr: -714.0 },
        { lineItem: 'Operating Profit Before Other & Exceptional Items', noteRef: 'Subtotal', fy26DraftCr: 100.0, fy25AuditedCr: 96.0 },
        { lineItem: 'Other Income (See Note 18 in EX-02)', noteRef: 'Note 18', fy26DraftCr: 45.0, fy25AuditedCr: 0.0 },
        { lineItem: 'Exceptional Items (See Note 22 in EX-02)', noteRef: 'Note 22', fy26DraftCr: -5.0, fy25AuditedCr: 0.0 },
        { lineItem: 'Draft Profit Before Tax (PBT)', noteRef: 'Total', fy26DraftCr: 140.0, fy25AuditedCr: 96.0 },
      ],
      footnote:
        'Draft Consolidated Balance Sheet Snapshot (31 Mar 2026): Total Assets = ₹1,400.00 Cr; Net Worth = ₹620.00 Cr; Term Debt = ₹380.00 Cr.',
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      kind: 'document',
      title: 'Notes to Draft Financial Statements (Notes 18 & 22) & Primary Users’ Profile Memo',
      category: 'Financial Statement Notes & User Profile',
      date: '2026-04-03',
      summary:
        'Disclosure details of Note 18 (₹45.00 Cr one-off land-sale gain) and Note 22 (₹5.00 Cr one-off cyclone loss), plus audit analysis of equity investors, lending banks, and SEBI governance stakeholders.',
      isKeyEvidence: true,
      evidenceRationale:
        'Crucial cross-exhibit proof for TWO core judgments: (1) discloses the two non-recurring one-off items (+₹45 Cr Thane land gain and −₹5 Cr cyclone loss) requiring PBT normalisation from ₹140 Cr to ₹100 Cr before applying 5%; and (2) documents why primary users prioritize recurring continuing profitability (5% PBT benchmark) and scrutinize KMP/RPT disclosures acutely (justifying ₹10.00 Lakhs Specific Materiality under SA 320 ¶10).',
      issuer: 'Kaveri Group Finance & Mehta, Iyer & Co. Planning File (WP-MAT-01)',
      referenceNo: 'MIC/KCIH/NOTES-USR/2026',
      sections: [
        {
          heading: '1. Note 18 — Other Income (₹45.00 Crore)',
          paragraphs: [
            'Represents a **one-off, non-recurring capital gain of ₹45.00 Crore** realized on 14 November 2025 from the outright disposal of a 12-acre idle legacy factory land parcel in Thane (acquired in 1994). Kaveri Group is not in the real estate business and holds no remaining surplus land held for sale.',
          ],
        },
        {
          heading: '2. Note 22 — Exceptional Items (₹5.00 Crore Loss)',
          paragraphs: [
            'Represents a **one-off, non-recurring uninsured inventory and roof-structural loss of ₹5.00 Crore** caused by Cyclone Vardah-II at the Visakhapatnam transit depot in October 2025. Management confirmed this is an extraordinary weather casualty unrelated to recurring core operations.',
          ],
        },
        {
          heading: '3. Primary Financial Statement Users’ Profile (SA 320 ¶4 & ¶A3)',
          paragraphs: [
            'Public Equity Investors & Analysts (58% public float on MSE/LSE): Value Kaveri Group primarily on **recurring Earnings Per Share (EPS) and continuing Profit Before Tax** (P/E multiple valuation). Analysts explicitly strip out one-off land-sale windfalls and cyclone casualties when modeling sustainable cash earnings.',
            'Syndicate Term Lenders (₹380.00 Cr debt led by National Commercial Bank): Monitor continuing PBT, Interest Coverage Ratio, and Debt/EBITDA covenants; covenants explicitly exclude non-recurring capital gains.',
            'Minority Shareholders & SEBI Governance Watchdogs: Following a FY 2023–24 shareholder proxy dispute over promoter-family consulting fees, minority institutional investors closely scrutinize **Related Party Transactions (Ind AS 24 / Section 188) and Key Managerial Personnel (KMP) Remuneration (Section 197)** down to ₹10.00 Lakhs (₹0.10 Cr), where even small undisclosed amounts influence governance voting.',
          ],
        },
      ],
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      kind: 'table',
      title: 'Subsidiary Component Financial Data & Audit Senior’s Preliminary Allocation Schedule',
      category: 'Group Component Data',
      date: '2026-04-04',
      summary:
        'Reconciled Revenue and Normalised Continuing PBT across Sub A, Sub B, and Sub C alongside the Audit Senior’s flawed preliminary allocation (₹2.0 Cr + ₹2.0 Cr + ₹2.0 Cr = ₹6.0 Cr).',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles all three subsidiaries cleanly to ₹850.00 Cr Revenue and ₹100.00 Cr Normalised Continuing PBT while exposing the Audit Senior’s aggregation-risk error (allocating ₹6.00 Cr sum > ₹5.00 Cr Group ceiling!).',
      unitNote: 'All monetary amounts in ₹ Crore',
      columns: [
        { key: 'subCode', label: 'Subsidiary', type: 'text', filterable: true },
        { key: 'entityName', label: 'Component Name', type: 'text' },
        { key: 'revenueCr', label: 'Revenue (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'normPbtCr', label: 'Continuing PBT (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'seniorAllocCr', label: 'Senior’s Draft Alloc. (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'riskNote', label: 'Component Risk & Audit Profile', type: 'text' },
      ],
      rows: [
        {
          subCode: 'Sub A',
          entityName: 'Kaveri Consumer Foods Ltd.',
          revenueCr: 460.0,
          normPbtCr: 55.0,
          seniorAllocCr: 2.0,
          riskNote: 'Largest operating unit (55% PBT); high distributor sales volume & cut-off risk.',
        },
        {
          subCode: 'Sub B',
          entityName: 'Kaveri Eco-Packaging Ltd.',
          revenueCr: 255.0,
          normPbtCr: 30.0,
          seniorAllocCr: 2.0,
          riskNote: 'Mid-sized industrial packaging plant; moderate inventory & pricing risk.',
        },
        {
          subCode: 'Sub C',
          entityName: 'Kaveri Cold-Chain Logistics Ltd.',
          revenueCr: 135.0,
          normPbtCr: 15.0,
          seniorAllocCr: 2.0,
          riskNote: 'Smallest subsidiary (15% PBT); stable long-term cold-storage contracts.',
        },
      ],
      footnote:
        'Group Totals: Revenue = ₹850.00 Cr | Continuing PBT = ₹100.00 Cr | Senior’s Draft Sum of Component Materialities = ₹6.00 Cr.',
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      kind: 'document',
      title: 'Late Year-End Adjustment & Fieldwork Exceptions Memo (Dated 12 April 2026)',
      category: 'Subsequent / Late Audit Evidence',
      date: '2026-04-12',
      summary:
        'Documents the late ₹80.00 Cr Apex Retail Chain insolvency write-off slashing continuing PBT from ₹100 Cr to ₹20 Cr, plus two flagged audit exceptions (₹50 Lakhs sales fraud and ₹18 Lakhs undisclosed RPT).',
      isKeyEvidence: true,
      evidenceRationale:
        'Triggers mandatory downward materiality revision under SA 320 ¶12–13 (PBT ₹100 Cr → ₹20 Cr; Overall Materiality ₹5.00 Cr → ₹1.00 Cr; Performance Materiality ₹3.75 Cr → ₹0.75 Cr) and exposes the ₹50.00 Lakhs sales-ledger fraud at Sub A plus the ₹18.00 Lakhs undisclosed RPT exceeding ₹10.00 Lakhs Specific Materiality.',
      issuer: 'Mehta, Iyer & Co. — Final Fieldwork Review File (WP-REV-320)',
      referenceNo: 'MIC/KCIH/LATE-ADJ/2026-04',
      sections: [
        {
          heading: '1. Late Adjusting Event — Insolvency of Apex Retail Chain (₹80.00 Cr Continuing Loss)',
          paragraphs: [
            'On 25 March 2026 (formally confirmed via NCLT insolvency admission order received 11 April 2026), Kaveri Consumer Foods’ (Sub A) largest national retail distributor—Apex Retail Chain—entered corporate insolvency with negligible recovery prospects.',
            'Management and the audit team confirmed a mandatory FY 2025–26 adjusting journal entry under Ind AS 10 & Ind AS 109 totaling **₹80.00 Crore** (₹62.00 Cr irrecoverable trade receivables impairment + ₹18.00 Cr customized private-label perishable inventory write-off).',
            'Impact on Continuing Operations: Kaveri Group’s Normalised Continuing PBT plunges by 80%, from **₹100.00 Crore down to ₹20.00 Crore** (and Draft Reported PBT falls from ₹140.00 Cr to ₹60.00 Cr including the one-off net land/cyclone items).',
          ],
        },
        {
          heading: '2. Flagged Exception A — Sub A Sales Ledger Fraud (₹50.00 Lakhs / ₹0.50 Cr)',
          paragraphs: [
            'During Q4 cut-off testing at Sub A (Kaveri Consumer Foods), the team discovered **₹50.00 Lakhs (₹0.50 Cr)** of fictitious sales invoices raised on 30 March 2026 to two dormant distributors using forged lorry receipts (goods never left the warehouse) to help the Regional Sales Head hit his Q4 bonus target.',
            'Initial Senior Disposition (under old ₹5.00 Cr materiality): Marked "Passed as Immaterial — 10% of ₹5.00 Cr Overall Materiality."',
          ],
        },
        {
          heading: '3. Flagged Exception B — Undisclosed Related Party Payment (₹18.00 Lakhs / ₹0.18 Cr)',
          paragraphs: [
            'Vouching Legal & Advisory Expenses uncovered **₹18.00 Lakhs (₹0.18 Cr)** paid in February 2026 to *Aarav Advisory LLP* (a firm 80%-owned by the Managing Director’s spouse) for "brand positioning advice." The transaction was omitted from the Ind AS 24 Related Party Disclosure note and lacked Audit Committee omnibus approval under Section 188.',
          ],
        },
      ],
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      kind: 'email',
      title: 'Email Thread: Audit Senior’s Benchmark Shortcuts & CFO’s Materiality Resistance',
      category: 'Client & Team Correspondence',
      date: '2026-04-13',
      summary:
        'Audit Senior argues for using unadjusted ₹140 Cr PBT (or 1% revenue) and keeping ₹5 Cr materiality after the insolvency; CFO dismisses the ₹50 L sales fraud and ₹18 L RPT as immaterial.',
      isKeyEvidence: true,
      evidenceRationale:
        'Directly sets up all three SA 320 traps: failing to normalise one-off items before applying 5% PBT, refusing SA 320 ¶12 downward revision after continuing earnings collapse, and ignoring qualitative materiality / Specific Materiality on fraud and RPT disclosures.',
      subject: 'RE: Kaveri Group FY 2025-26 Materiality Benchmarks, Insolvency Impact & Exceptions',
      thread: [
        {
          id: 'msg-1',
          from: 'Vikram Nair <vikram.n@micca.in> (Audit Senior)',
          to: 'Audit Manager <manager@micca.in>',
          timestamp: '12 April 2026, 17:15 IST',
          body: [
            'Hi Manager,',
            'To keep our testing efficient, why don’t we use 1% of Revenue (₹8.50 Cr) or 1% of Total Assets (₹14.00 Cr)—or at least 5% of unadjusted Draft PBT of ₹140.00 Cr (₹7.00 Cr)? Even if we stick with ₹5.00 Cr, SA 320 says materiality is determined during planning—we shouldn’t have to slash materiality down to ₹1.00 Cr just because Apex Retail went insolvent in late March! That would force us to re-test sales and deal with that ₹50.00 Lakhs sales-ledger issue.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Sandeep Kulkarni <s.kulkarni@kaverigroup.in> (Group CFO)',
          to: 'Engagement Partner Rajesh Mehta <rmehta@micca.in> (Engagement Partner)',
          cc: 'Audit Manager <manager@micca.in>',
          timestamp: '13 April 2026, 11:20 IST',
          body: [
            'Dear Rajesh,',
            'Please be pragmatic: our revenue is ₹850.00 Cr! Both that ₹50.00 Lakhs sales cut-off error at Sub A and the ₹18.00 Lakhs brand advisory fee to Aarav Advisory LLP are tiny rounding errors—less than 0.06% of revenue! Even if you revise materiality to ₹1.00 Cr, ₹50.00 Lakhs is STILL below ₹1.00 Cr Overall Materiality and below ₹0.75 Cr Performance Materiality, so please waive both items on the unadjusted summary and sign an unmodified report.',
          ],
        },
      ],
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      kind: 'table',
      title: 'Kaveri Cold-Chain Logistics — Fleet Diesel & FASTag Toll Summary (FY 2025–26)',
      category: 'Operational Logistics (Routine)',
      date: '2026-04-01',
      summary:
        'Routine quarterly summary of refrigerated truck diesel and highway FASTag toll charges reconciled cleanly to fleet cards.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine operating fleet expense (₹2.10 Cr across 4 quarters) reconciled cleanly to fuel cards and GL with zero materiality-benchmark or audit-exception relevance.',
      unitNote: 'Amounts in ₹ Crore',
      columns: [
        { key: 'quarter', label: 'Quarter', type: 'text' },
        { key: 'dieselCr', label: 'Fleet Diesel (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'tollCr', label: 'FASTag Tolls (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'totalCr', label: 'Total (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        { quarter: 'Q1 FY26', dieselCr: 0.41, tollCr: 0.11, totalCr: 0.52 },
        { quarter: 'Q2 FY26', dieselCr: 0.42, tollCr: 0.11, totalCr: 0.53 },
        { quarter: 'Q3 FY26', dieselCr: 0.43, tollCr: 0.12, totalCr: 0.55 },
        { quarter: 'Q4 FY26', dieselCr: 0.39, tollCr: 0.11, totalCr: 0.5 },
      ],
      footnote: 'Total Annual Fleet Diesel & Tolls: ₹2.10 Cr (reconciled 100% to vendor statements).',
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      kind: 'document',
      title: 'Press Release — Kaveri Eco-Packaging Wins Regional ISO 14001 Award (Jan 2026)',
      category: 'Public Relations (Routine)',
      date: '2026-01-22',
      summary:
        'Routine marketing announcement celebrating an industry packaging sustainability award received by Sub B.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Corporate PR announcement with zero impact on SA 320 materiality benchmarks, one-off profit normalisation, or audit exceptions.',
      issuer: 'Corporate Communications — Kaveri Group',
      referenceNo: 'KCIH/PR/2026-01',
      sections: [
        {
          heading: 'Industry Recognition',
          paragraphs: [
            'Kaveri Eco-Packaging Ltd. (Sub B) was awarded the Western India Green Packaging Trophy at the Mumbai Packaging Expo 2026 for achieving 40% post-consumer recycled carton content.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Initial Group Overall Materiality (5% of Continuing Pre-Tax Profit)',
      prompt:
        'Cross-check the Draft Consolidated Statement of Profit & Loss (EX-01) with Notes 18 and 22 and the Primary Users’ Profile (EX-02). Determine the appropriate continuing pre-tax profit base for FY 2025–26 and apply the 5% profit-oriented benchmark to calculate initial Group Overall Materiality (in ₹ Crore).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 6.25)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 5.0,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-02'],
      solutionSteps:
        '1. Normalise Reported Draft PBT (EX-01 + EX-02 Notes 18 & 22) per SA 320 ¶A3–A4:\n' +
        '• Reported Draft PBT (EX-01): ₹140.00 Cr\n' +
        '• Less: Non-recurring one-off gain on sale of idle Thane factory land (Note 18, EX-02): −₹45.00 Cr\n' +
        '• Add back: Non-recurring one-off uninsured cyclone damage loss (Note 22, EX-02): +₹5.00 Cr\n' +
        '• Normalised Continuing PBT = 140.00 − 45.00 + 5.00 = ₹100.00 Cr (reconciles exactly to Operating Profit ₹100.00 Cr in EX-01 and sum of Sub A/B/C Continuing PBT in EX-03!).\n' +
        '2. Apply 5% Benchmark (justified by listed equity investors & lenders tracking recurring continuing earnings):\n' +
        'Initial Group Overall Materiality = 5% × ₹100.00 Cr = ₹5.00 Cr.',
    },
    {
      id: 'calc-2',
      stage: 'testing',
      title: 'Initial Group Performance Materiality (75% Cushion)',
      prompt:
        'Apply the firm’s 75% Performance Materiality cushion (SA 320 ¶11) to your initial Group Overall Materiality to compute initial Group Performance Materiality (in ₹ Crore).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 4.10)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 3.75,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['EX-01', 'EX-02'],
      solutionSteps:
        'Initial Group Overall Materiality = ₹5.00 Cr.\n' +
        'Performance Materiality Cushion = 75% (providing a 25% / ₹1.25 Cr buffer against aggregation of uncorrected and undetected misstatements under SA 320 ¶9 & ¶11).\n' +
        'Initial Group Performance Materiality = 75% × ₹5.00 Cr = ₹3.75 Cr.',
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Revised Group Overall Materiality After Late April Insolvency (SA 320 ¶12)',
      prompt:
        'Incorporate the confirmed ₹80.00 Cr late year-end adjusting charge in EX-04 (Apex Retail Chain insolvency) into Kaveri Group’s Normalised Continuing PBT and compute Revised Group Overall Materiality (5% benchmark, in ₹ Crore) pursuant to SA 320 ¶12.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 2.25)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.0,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-02', 'EX-04'],
      solutionSteps:
        'Initial Normalised Continuing PBT = ₹100.00 Cr.\n' +
        'Less: Confirmed FY 2025–26 adjusting write-off on Apex Retail Chain insolvency (EX-04: ₹62.00 Cr AR impairment + ₹18.00 Cr inventory write-off) = −₹80.00 Cr.\n' +
        'Revised Continuing PBT = ₹100.00 Cr − ₹80.00 Cr = ₹20.00 Cr.\n' +
        'Revised Group Overall Materiality (SA 320 ¶12) = 5% × ₹20.00 Cr = ₹1.00 Cr (an 80% downward revision from ₹5.00 Cr!).',
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Revised Group Performance Materiality After Downward Revision (SA 320 ¶13)',
      prompt:
        'Pursuant to SA 320 ¶13, apply the 75% Performance Materiality ratio to your Revised Group Overall Materiality to compute Revised Group Performance Materiality (in ₹ Crore).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 1.65)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 0.75,
      tolerance: 0.02,
      weight: 1.0,
      referenceExhibitIds: ['EX-04'],
      solutionSteps:
        'Revised Group Overall Materiality (SA 320 ¶12) = ₹1.00 Cr.\n' +
        'Revised Group Performance Materiality (SA 320 ¶13) = 75% × ₹1.00 Cr = ₹0.75 Cr (₹75.00 Lakhs), with a Clearly Trivial threshold (5% of OM) dropping from ₹25.00 Lakhs to ₹5.00 Lakhs!',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select materiality components and fieldwork items across EX-01 through EX-05 to verify benchmark normalisation, component aggregation safety, specific materiality breaches, and SA 320 ¶12 revision triggers. Select at least 4 high-risk items.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'SMP-01',
        referenceCode: 'NOTE-18 & NOTE-22',
        area: 'Benchmark Normalisation (Hidden Twist)',
        description: 'Cross-Check Draft Reported PBT (EX-01) Against Notes 18 & 22 (EX-02)',
        recordedAmountLabel: 'Draft PBT: ₹140.00 Cr',
        vouchingResult:
          'Vouched Note 18 (₹45.00 Cr one-off gain on sale of idle Thane factory land) and Note 22 (₹5.00 Cr one-off uninsured cyclone loss) in EX-02. Both are non-recurring distortions excluded by equity analysts and bank covenants. Removing +₹45.00 Cr and adding back −₹5.00 Cr normalises continuing PBT from ₹140.00 Cr to ₹100.00 Cr—matching EX-03 subsidiary totals exactly.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'SMP-02',
        referenceCode: 'SUB-ALLOC-3',
        area: 'Component Materiality Aggregation Check',
        description: 'Audit Senior’s Draft Allocation (₹2.0 + ₹2.0 + ₹2.0 = ₹6.0 Cr) in EX-03',
        recordedAmountLabel: 'Draft Sum: ₹6.00 Cr',
        vouchingResult:
          'Inspected EX-03: Senior allocated ₹2.00 Cr equally to Sub A (55% PBT), Sub B (30% PBT), and Sub C (15% PBT), summing to ₹6.00 Cr—BREACHING the ₹5.00 Cr Group ceiling with negative aggregation buffer! Reallocating proportionally below ₹5.00 Cr (e.g., Sub A ₹2.50 Cr + Sub B ₹1.50 Cr + Sub C ₹0.50 Cr = ₹4.50 Cr, leaving a ₹0.50 Cr buffer) is required initially (and scaled further down once Group OM revises to ₹1.00 Cr!).',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'SMP-03',
        referenceCode: 'APEX-INSOLV-80CR',
        area: 'Late Year-End Event (SA 320 ¶12 Revision)',
        description: 'Vouch NCLT Insolvency Order & ₹80.00 Cr Adjusting Entry in EX-04',
        recordedAmountLabel: 'Write-Off: ₹80.00 Cr',
        vouchingResult:
          'Vouched NCLT insolvency admission order (25 Mar 2026 / received 11 Apr 2026) confirming ₹62.00 Cr AR impairment + ₹18.00 Cr private-label inventory write-off = ₹80.00 Cr adjusting entry under Ind AS 10/109. Continuing PBT collapses 80% (₹100.00 Cr → ₹20.00 Cr), triggering mandatory SA 320 ¶12–13 downward revision of Overall Materiality, Performance Materiality, and Component Materialities.',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
      {
        id: 'SMP-04',
        referenceCode: 'SUB-A-FRAUD-50L',
        area: 'Sales Ledger Fraud & Qualitative Materiality',
        description: 'Inspect ₹50.00 Lakhs (₹0.50 Cr) Fictitious Sales Invoices at Sub A (EX-04)',
        recordedAmountLabel: 'Fraud: ₹50.00 Lakhs',
        vouchingResult:
          'Vouched 30 March 2026 invoices to two dormant distributors: forged lorry receipts confirmed goods never left the warehouse—an intentional bonus-driven revenue fraud of ₹50.00 Lakhs (₹0.50 Cr). Under stale ₹5.00 Cr materiality, Senior passed it as immaterial; under revised ₹1.00 Cr materiality (Trivial threshold ₹5.00 L) AND SA 320 ¶6 / SA 240 qualitative materiality of fraud, it CANNOT be waived and requires expanded cut-off testing plus TCWG escalation.',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
      {
        id: 'SMP-05',
        referenceCode: 'RPT-AARAV-18L',
        area: 'Specific Materiality Breach (RPT / KMP)',
        description: 'Test ₹18.00 Lakhs Undisclosed Payment to MD’s Spouse’s Firm (EX-04)',
        recordedAmountLabel: 'RPT: ₹18.00 L (Limit: ₹10.00 L)',
        vouchingResult:
          'Vouched February 2026 payment of ₹18.00 Lakhs to Aarav Advisory LLP (80%-owned by MD’s spouse), omitted from Ind AS 24 note and lacking Audit Committee approval (Sec. 188). Exceeds Specific Materiality of ₹10.00 Lakhs by 80%—material by Specific Materiality and qualitative governance sensitivity even though tiny vs. ₹850 Cr revenue.',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
      {
        id: 'SMP-06',
        referenceCode: 'FLEET-FUEL / PR',
        area: 'Routine Logistics & PR Distractors (Control Check)',
        description: 'Review Cold-Chain Diesel/Toll Schedule (EX-06) & ISO Award Release (EX-07)',
        recordedAmountLabel: 'Diesel/Tolls: ₹2.10 Cr (Clean)',
        vouchingResult:
          'Confirmed EX-06 (₹2.10 Cr fleet diesel/tolls reconciled 100% to vendor cards) and EX-07 (ISO 14001 PR award) contain zero exceptions and have no effect on materiality benchmarks or audit adjustments.',
        linkedExhibitId: 'EX-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'FND-01',
        title: 'Finding 1 — Profit Normalisation, Benchmark Justification & Specific Materiality',
        prompt:
          'Document the Condition (EX-01 Draft PBT vs. EX-02 one-off items & user profile), Criteria (SA 320 ¶4, ¶10–11, ¶A3–A7), and Effect (normalised ₹5.00 Cr OM, ₹3.75 Cr PM & ₹10.00 L Specific Materiality).',
        conditionPlaceholder:
          'Explain why 5% PBT (not 1% revenue/assets) fits primary users, normalise ₹140 Cr PBT, and cite the ₹18 L RPT...',
        criteriaPlaceholder:
          'Cite SA 320 ¶4, ¶10–11, ¶A3–A7 (normalising one-off distortions; Specific Materiality for RPT/KMP)...',
        effectPlaceholder:
          'Contrast ₹5.00 Cr normalised OM vs. ₹7.00 Cr distorted OM and quantify the ₹18 L RPT breach vs. ₹10 L limit...',
        modelCondition:
          'Draft Reported PBT of ₹140.00 Cr (EX-01) included a ₹45.00 Cr one-off Thane land-sale gain (Note 18) and a ₹5.00 Cr one-off cyclone loss (Note 22). Senior proposed using unadjusted ₹140 Cr PBT (₹7.00 Cr OM), 1% revenue (₹8.50 Cr), or 1% assets (₹14.00 Cr). Separately, an undisclosed ₹18.00 Lakhs RPT payment to Aarav Advisory LLP (MD’s spouse’s firm) was flagged in EX-04.',
        modelCriteria:
          'Under SA 320 ¶4 & ¶A3–A7, for a listed profit-oriented group whose equity investors and bank covenants track recurring continuing earnings, 5% of **normalised continuing PBT** is the justified benchmark—excluding non-recurring one-off distortions. Under SA 320 ¶10–11, Performance Materiality is set at 75% (aggregation cushion) and Specific Materiality is set at ₹10.00 Lakhs for sensitive RPT/KMP disclosures (Ind AS 24 / Sec. 188 & 197).',
        modelEffect:
          'Normalising PBT (140 − 45 + 5 = ₹100.00 Cr) yields initial Overall Materiality of ₹5.00 Cr (preventing a 40% / ₹2.00 Cr materiality overstatement!) and initial Performance Materiality of ₹3.75 Cr. The ₹18.00 Lakhs undisclosed RPT breaches the ₹10.00 Lakhs Specific Materiality and MUST be disclosed and escalated to the Audit Committee.',
      },
      {
        id: 'FND-02',
        title: 'Finding 2 — Component Materiality Allocation Ceiling & Aggregation Buffer',
        prompt:
          'Document the Audit Senior’s ₹6.00 Cr component allocation flaw in EX-03 and the required prudent allocation across Sub A, Sub B, and Sub C.',
        conditionPlaceholder:
          'State Senior’s ₹2.0 + ₹2.0 + ₹2.0 = ₹6.0 Cr draft against the ₹5.00 Cr Group ceiling and subsidiary profit shares...',
        criteriaPlaceholder:
          'Cite SA 320 ¶9 & SA 600 group component materiality aggregation rules...',
        effectPlaceholder:
          'Present a compliant allocation below ₹5.00 Cr (and note required downward scaling after SA 320 ¶12 revision)...',
        modelCondition:
          'Audit Senior’s draft (EX-03) allocated ₹2.00 Cr equally across Sub A (55% PBT), Sub B (30% PBT), and Sub C (15% PBT), summing to ₹6.00 Cr—exceeding the ₹5.00 Cr Group Overall Materiality ceiling with zero aggregation safety.',
        modelCriteria:
          'Under SA 320 and group audit materiality principles (SA 600), component materialities across subsidiaries must remain strictly below Group Overall Materiality with an aggregation safety buffer so uncorrected/undetected subsidiary errors cannot combine to exceed Group Materiality.',
        modelEffect:
          'Initial component allocations must stay strictly below ₹5.00 Cr—e.g., Sub A ₹2.50 Cr + Sub B ₹1.50 Cr + Sub C ₹0.50 Cr = ₹4.50 Cr (leaving a ₹0.50 Cr buffer)—and must be revised downward proportionally once Group Overall Materiality drops to ₹1.00 Cr under SA 320 ¶12.',
      },
      {
        id: 'FND-03',
        title: 'Finding 3 — Mandatory SA 320 ¶12 Downward Revision & ₹50 Lakh Sales Ledger Fraud',
        prompt:
          'Document the April insolvency trigger, downward revision (₹5 Cr → ₹1 Cr; PM ₹3.75 Cr → ₹0.75 Cr), and why the ₹50 Lakh sales fraud cannot be waived.',
        conditionPlaceholder:
          'Detail the ₹80 Cr Apex Retail insolvency hit, revised ₹20 Cr continuing PBT, and Sub A’s ₹50 L forged-LR fraud...',
        criteriaPlaceholder:
          'Cite SA 320 ¶12–13 (mandatory revision), SA 320 ¶6 (qualitative materiality), SA 450, and SA 240...',
        effectPlaceholder:
          'Quantify revised ₹1.00 Cr OM / ₹0.75 Cr PM and state expanded cut-off testing, adjustment, and TCWG escalation...',
        modelCondition:
          'On 11–12 April 2026 (EX-04), Apex Retail Chain’s insolvency required an ₹80.00 Cr adjusting charge, cutting Normalised Continuing PBT from ₹100.00 Cr to ₹20.00 Cr. Meanwhile, Sub A cut-off testing uncovered ₹50.00 Lakhs (₹0.50 Cr) of forged-lorry-receipt fictitious sales invoices that Senior initially waived under the stale ₹5.00 Cr threshold.',
        modelCriteria:
          'SA 320 ¶12 mandates revising Overall Materiality downward when new information would have produced a lower initial threshold; SA 320 ¶13 requires correspondingly revising Performance Materiality and reassessing the sufficiency of audit procedures. Under SA 320 ¶6, SA 450, and SA 240, intentional management/employee fraud is qualitatively material even when quantitatively below Performance Materiality.',
        modelEffect:
          'Overall Materiality drops from ₹5.00 Cr to ₹1.00 Cr and Performance Materiality drops from ₹3.75 Cr to ₹0.75 Cr (Trivial threshold drops to ₹5.00 Lakhs). The ₹50.00 Lakhs fraud (50% of revised OM; 10× trivial threshold; intentional fraud) MUST be adjusted, investigated across the full Q4 sales ledger, and escalated to the Audit Committee.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'Justifying the Benchmark, Profit Normalisation & Specific Materiality (SA 320 ¶4 & ¶10)',
      context:
        'Audit Senior Vikram (EX-05) suggested using 1% of Revenue (₹8.50 Cr), 1% of Total Assets (₹14.00 Cr), or 5% of unadjusted Draft PBT (₹140.00 Cr → ₹7.00 Cr) to finish fieldwork faster.',
      prompt:
        'Which materiality design is rigorously justified by the primary users’ profile (EX-02) and SA 320 ¶4, ¶10–11, and ¶A3–A7?',
      options: [
        {
          id: 'opt-a',
          text: 'Use 5% of Normalised Continuing PBT (exclude ₹45 Cr land gain, add ₹5 Cr cyclone loss), set 75% PM cushion, and ₹10.00 Lakhs Specific Materiality for RPT/KMP disclosures.',
        },
        {
          id: 'opt-b',
          text: 'Select 5% of raw Draft Reported PBT (₹140.00 Cr) without removing the Thane land gain or cyclone loss because SA 320 prohibits auditors from modifying draft P&L totals when computing materiality, and apply 100% Performance Materiality.',
        },
        {
          id: 'opt-c',
          text: 'Select 1% of Consolidated Revenue (₹8.50 Cr) as the primary benchmark because Revenue is more stable than PBT, and apply the same ₹8.50 Cr materiality uniformly to Related Party Transactions and KMP remuneration.',
        },
        {
          id: 'opt-d',
          text: 'Select 1% of Total Assets (₹14.00 Cr) because Kaveri Group holds ₹1,400 Cr of manufacturing and cold-chain assets, and set Specific Materiality only for factory electricity and diesel bills.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 320 ¶4, ¶10–11 & ¶A3–A7',
      debriefExplanation:
        'Under SA 320 ¶4 & ¶A3–A7, benchmark choice is driven by what **primary financial statement users** care about—not audit convenience! Listed equity investors (P/E / recurring EPS) and bank covenants track **continuing pre-tax profit**, making 5% of PBT the appropriate benchmark (unlike revenue or asset benchmarks used for loss-making or asset-holding entities). Crucially, when Draft PBT (₹140 Cr) is distorted by non-recurring one-off items (+₹45 Cr land gain, −₹5 Cr cyclone loss), SA 320 ¶A4 requires **normalising continuing PBT** to ₹100.00 Cr (yielding ₹5.00 Cr Overall Materiality, ₹3.75 Cr Performance Materiality at 75% cushion, and ₹10.00 Lakhs Specific Materiality for sensitive RPT/KMP disclosures under ¶10).',
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'Component Materiality Allocation Across 3 Subsidiaries (Aggregation Safety)',
      context:
        'In EX-03, the Audit Senior allocated ₹2.00 Cr component materiality equally to Sub A (55% PBT), Sub B (30% PBT), and Sub C (15% PBT), totaling ₹6.00 Cr against your ₹5.00 Cr initial Group Overall Materiality ceiling.',
      prompt:
        'How must Component Materiality be allocated across Sub A, Sub B, and Sub C to comply with group materiality aggregation principles?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject ₹6.00 Cr sum; allocate below ₹5.00 Cr Group ceiling with safety buffer (e.g., ₹2.50 + ₹1.50 + ₹0.50 = ₹4.50 Cr) and scale down on SA 320 ¶12 revision.',
        },
        {
          id: 'opt-b',
          text: 'Keep the ₹2.00 Cr + ₹2.00 Cr + ₹2.00 Cr = ₹6.00 Cr allocation because each subsidiary’s ₹2.00 Cr limit is lower than ₹5.00 Cr Group Materiality.',
        },
        {
          id: 'opt-c',
          text: 'Allocate ₹3.00 Cr to Sub A, ₹1.50 Cr to Sub B, and ₹0.50 Cr to Sub C (totaling exactly ₹5.00 Cr with zero buffer) so every rupee of Group Materiality is fully utilized without wasting sample hours.',
        },
        {
          id: 'opt-d',
          text: 'Assign ₹4.50 Cr exclusively to Sub A and ₹0.00 Cr (exempt from audit) to Sub B and Sub C since Sub A generates over half of consolidated PBT.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-03'],
      weight: 1.0,
      standardReference: 'SA 320 ¶9 & ¶11; SA 600',
      debriefExplanation:
        'Allocating ₹2.0 + ₹2.0 + ₹2.0 = ₹6.0 Cr breaches the ₹5.00 Cr Group ceiling (creating high aggregation risk where ₹1.9 Cr errors in each of 3 subsidiaries aggregate to ₹5.7 Cr > ₹5.0 Cr Group Materiality!). Leaving zero buffer (summing exactly to ₹5.0 Cr) is also risky because undetected errors can push total misstatement past ₹5.0 Cr. A risk-weighted allocation staying strictly below ₹5.00 Cr with a safety buffer (e.g., ₹2.50 Cr + ₹1.50 Cr + ₹0.50 Cr = ₹4.50 Cr, buffer ₹0.50 Cr) protects aggregation safety—and must be recalculated downward once SA 320 ¶12 revises Group Materiality to ₹1.00 Cr!',
    },
    {
      id: 'dec-3',
      stage: 'testing',
      title: 'Mandatory SA 320 ¶12–13 Downward Revision & Handling the ₹50 Lakh Fraud & ₹18 Lakh RPT',
      context:
        'Following the 12 April 2026 insolvency adjustment (EX-04), Normalised Continuing PBT dropped from ₹100.00 Cr to ₹20.00 Cr. Both the Audit Senior and Group CFO (EX-05) argue against revising materiality downward and demand waiving both the ₹50.00 Lakhs sales fraud and the ₹18.00 Lakhs RPT payment.',
      prompt:
        'What is the mandatory audit action under SA 320 ¶12–13, SA 320 ¶6, SA 450, and SA 240?',
      options: [
        {
          id: 'opt-a',
          text: 'Revise OM to ₹1.00 Cr & PM to ₹0.75 Cr (SA 320 ¶12–13), expand testing, refuse waiving ₹50.00L fraud (SA 240/SA 320 ¶6), and disclose ₹18.00L RPT (> ₹10.00L SM) under Ind AS 24.',
        },
        {
          id: 'opt-b',
          text: 'Retain initial ₹5.00 Cr Overall Materiality because SA 320 establishes materiality strictly at planning, waiving both the ₹50.00L sales issue and ₹18.00L RPT.',
        },
        {
          id: 'opt-c',
          text: 'Revise Overall Materiality downward to ₹1.00 Cr (PM ₹0.75 Cr), but still waive the ₹50.00 Lakhs sales fraud because ₹0.50 Cr remains quantitatively below ₹0.75 Cr revised Performance Materiality, while disclosing only the ₹18.00 Lakhs RPT.',
        },
        {
          id: 'opt-d',
          text: 'Switch the materiality benchmark mid-audit from 5% PBT to 1% of Revenue (₹8.50 Cr) so materiality increases rather than drops after the ₹80.00 Cr insolvency loss.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-02', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 320 ¶6, ¶10, ¶12–13; SA 450; SA 240',
      debriefExplanation:
        'SA 320 ¶12 explicitly mandates revising materiality downward when new facts (Apex Retail’s ₹80 Cr insolvency cutting continuing PBT from ₹100 Cr → ₹20 Cr) would have led to a lower initial materiality (₹5.00 Cr → ₹1.00 Cr), and ¶13 requires revising Performance Materiality (₹3.75 Cr → ₹0.75 Cr) and expanding audit procedures! Never opportunistically switch benchmarks to Revenue just to avoid lowering materiality! Crucially, even though ₹50.00 Lakhs is quantitatively below ₹0.75 Cr PM, it is an **intentional forged-LR sales fraud** (qualitatively material under SA 320 ¶6 & SA 240, and 10× the revised ₹5 L trivial limit), while the ₹18.00 Lakhs RPT breaches the ₹10.00 Lakhs Specific Materiality—NEITHER can be waived!',
    },
    {
      id: 'dec-4',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Group CFO’s "Below Performance Materiality & Switch to Revenue" Pushback',
      context:
        'During the audit clearance call, Group CFO Sandeep Kulkarni challenges your SA 320 ¶12 downward revision and your refusal to waive the ₹50.00 Lakhs sales fraud with a partly reasonable technical argument.',
      dialogue: [
        {
          speaker: 'Sandeep Kulkarni',
          role: 'Group CFO, Kaveri Consumer & Industrial Holdings Ltd.',
          statement:
            'Wait a second—I read SA 320 myself! First, when a profitable company suffers a one-off freak customer insolvency that wipes out 80% of PBT in one year, SA 320 actually allows switching to a multi-year average PBT or Revenue benchmark so materiality doesn’t swing wildly! Second, even if you insist on slashing Overall Materiality to ₹1.00 Cr and Performance Materiality to ₹0.75 Cr, that ₹50.00 Lakhs sales-cutoff error at Sub A is STILL less than ₹0.75 Cr Performance Materiality! Why can’t you put ₹50.00 Lakhs on your unadjusted summary and sign off?',
        },
      ],
      prompt:
        'Select the most technically rigorous refutation of both parts of the CFO’s argument.',
      options: [
        {
          id: 'opt-a',
          text: 'Apex’s ₹80 Cr collapse hits core operations (no Revenue switch; revise downward per SA 320 ¶12); forged-LR fraud (₹50L) is qualitatively material under SA 320 ¶6, SA 450 & SA 240 despite < ₹0.75 Cr PM.',
        },
        {
          id: 'opt-b',
          text: 'Agree that Apex Retail’s insolvency is an extraordinary one-off event identical to the Thane land sale, restore PBT to ₹100 Cr (₹5.00 Cr materiality), and waive the ₹50.00 Lakhs sales error.',
        },
        {
          id: 'opt-c',
          text: 'Switch permanently to 1% of Revenue (₹8.50 Cr) so materiality stays stable across years, while still requiring Ind AS 24 disclosure of the ₹18.00 Lakhs RPT.',
        },
        {
          id: 'opt-d',
          text: 'Keep Overall Materiality at ₹1.00 Cr, agree to leave the ₹50.00 Lakhs sales fraud unadjusted because ₹0.50 Cr < ₹0.75 Cr PM, and ask the Regional Sales Head to sign an internal warning letter instead of escalating to the Audit Committee.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 320 ¶6, ¶12–13 & ¶A3–A4; SA 450; SA 240',
      debriefExplanation:
        'The CFO’s argument sounds impressively technical—SA 320 ¶A4 *does* discuss normalizing volatile earnings! However, there is a sharp distinction between stripping out a **non-operating real-estate windfall** (Thane land gain) vs. ignoring an **₹80 Cr collapse in core customer collectability and inventory value** that threatens bank covenants and continuing earnings! Opportunistically switching benchmarks to Revenue to dodge a downward revision violates SA 320 ¶12. Equally important: **fraud is qualitatively material** (SA 320 ¶6 / SA 450 ¶A16 / SA 240)—a ₹50.00 Lakhs forged-LR scheme is NEVER waived simply because ₹0.50 Cr < ₹0.75 Cr PM!',
    },
    {
      id: 'dec-5',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Engagement Senior’s "Keep Prior Sample Sizes & Waive ₹18L RPT" Pushback',
      context:
        'After you lock in the SA 320 ¶12 downward revision (₹5.00 Cr → ₹1.00 Cr; PM ₹3.75 Cr → ₹0.75 Cr), Audit Senior Vikram pushes back on re-performing fieldwork and adjusting the ₹18.00 Lakhs RPT.',
      dialogue: [
        {
          speaker: 'Vikram Nair',
          role: 'Audit Senior, Mehta, Iyer & Co.',
          statement:
            'Okay, I updated our SA 320 memo to show Revised Overall Materiality of ₹1.00 Cr and Revised Performance Materiality of ₹0.75 Cr. Since we already completed our substantive sampling across Sub A, Sub B, and Sub C back in March using the old ₹3.75 Cr Performance Materiality, can we just document the revision on paper without expanding our March sample sizes? And on that ₹18.00 Lakhs Aarav Advisory RPT, it’s already expensed in P&L—so PBT isn’t even misstated; why force a footnote disclosure?',
        },
      ],
      prompt:
        'What TWO mandatory technical corrections must you enforce under SA 320 ¶13, SA 320 ¶10, and SA 450?',
      options: [
        {
          id: 'opt-a',
          text: 'Reassess & expand March testing for ₹0.75 Cr PM (SA 320 ¶13); omitting the ₹18.00L RPT (> ₹10.00L SM) is a material disclosure misstatement even with zero P&L impact (SA 320 ¶10, SA 450).',
        },
        {
          id: 'opt-b',
          text: 'Document the ₹1.00 Cr revision in the file without expanding March sample sizes so the team meets the May filing deadline, while requiring Ind AS 24 disclosure for the ₹18.00 Lakhs RPT.',
        },
        {
          id: 'opt-c',
          text: 'Expand March substantive sample sizes for Sub A only, and waive the ₹18.00 Lakhs Ind AS 24 RPT disclosure because the expense was already properly charged to Profit & Loss with zero impact on consolidated EPS or retained earnings.',
        },
        {
          id: 'opt-d',
          text: 'Lower Specific Materiality for RPTs from ₹10.00 Lakhs to ₹2.00 Lakhs, while leaving Component Materialities unchanged at ₹2.50 Cr, ₹1.50 Cr, and ₹0.50 Cr.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-02', 'EX-03', 'EX-04'],
      weight: 1.0,
      standardReference: 'SA 320 ¶10, ¶12–14; SA 450; Ind AS 24',
      debriefExplanation:
        'Under **SA 320 ¶13**, lowering Overall Materiality (₹5.00 Cr → ₹1.00 Cr) requires BOTH revising Performance Materiality (₹3.75 Cr → ₹0.75 Cr) AND **evaluating whether the nature, timing, and extent of further audit procedures remain appropriate** (including lowering subsidiary Component Materialities below ₹1.00 Cr and expanding March substantive samples!). Furthermore, under SA 450 and Ind AS 24, a **disclosure omission** (omitting an ₹18.00 Lakhs RPT with the MD’s spouse’s firm exceeding ₹10.00 Lakhs Specific Materiality) is a material misstatement even with zero impact on net profit!',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Written Materiality Memorandum — Complete SA 320 Computation, Justification & Revision Memo (WP-MAT-320)',
      prompt:
        'Draft a formal, complete **SA 320 Materiality Memorandum** for Kaveri Consumer & Industrial Holdings Ltd. (FY 2025–26) complying fully with SA 320 ¶10–14. Your memorandum MUST present and justify every computation:\n' +
        '1. **Benchmark Selection & User Justification (SA 320 ¶4 & ¶A3–A7)**: Justify selecting **5% of Normalised Continuing PBT** based on equity investors’ EPS focus and bank covenants—explicitly rejecting 1% Revenue (₹8.50 Cr) and 1% Total Assets (₹14.00 Cr).\n' +
        '2. **Profit Normalisation & Initial Materiality Computations**: Show exact arithmetic from Draft Reported PBT (`₹140.00 Cr` in EX-01) − One-off Thane land gain (`₹45.00 Cr`, Note 18) + One-off cyclone loss (`₹5.00 Cr`, Note 22) = **`₹100.00 Cr` Normalised Continuing PBT** → Initial Overall Materiality = **`₹5.00 Cr`** (`5%`), Initial Performance Materiality = **`₹3.75 Cr`** (`75%` cushion), Clearly Trivial threshold (`5%` of OM) = `₹0.25 Cr` (`₹25 Lakhs`).\n' +
        '3. **Specific Materiality (SA 320 ¶10)**: Justify **`₹10.00 Lakhs` (`₹0.10 Cr`)** for RPT & KMP remuneration disclosures (Ind AS 24 / Sec. 188 & 197) and evaluate the **`₹18.00 Lakhs`** undisclosed Aarav Advisory LLP breach.\n' +
        '4. **Group Component Materiality Allocation (3 Subsidiaries)**: Reject Senior’s `₹6.00 Cr` draft (`₹2 + ₹2 + ₹2 Cr`) and set initial component allocations strictly below `₹5.00 Cr` with an aggregation buffer (e.g., Sub A `₹2.50 Cr` + Sub B `₹1.50 Cr` + Sub C `₹0.50 Cr` = `₹4.50 Cr`, buffer `₹0.50 Cr`), noting proportional scaling after revision.\n' +
        '5. **Mandatory SA 320 ¶12–13 Downward Revision & Audit Plan Impact**: Incorporate the **`₹80.00 Cr`** Apex Retail insolvency charge (`₹100.00 Cr → ₹20.00 Cr` continuing PBT) → Revised Overall Materiality = **`₹1.00 Cr`**, Revised Performance Materiality = **`₹0.75 Cr`** (`₹75 Lakhs`), Revised Trivial Limit = `₹5.00 Lakhs`; explain expanded substantive testing and why the **`₹50.00 Lakhs`** Sub A forged-LR sales fraud MUST be adjusted and escalated under SA 320 ¶6, SA 450, and SA 240.',
      guidanceNote:
        'Present cleanly with exact step-by-step arithmetic tables/bullets and clear SA 320 paragraph citations. Keep all figures reconciled across EX-01 through EX-04.',
      recommendedWords: '450–650 words',
      minWordCount: 315,
      modelAnswer: [
        'AUDIT WORKPAPER WP-MAT-320 — GROUP MATERIALITY MEMORANDUM & REVISION RECORD (SA 320 ¶14)',
        'Client: Kaveri Consumer & Industrial Holdings Ltd. (Kaveri Group) | FY Ended: 31 March 2026',
        'Prepared By: Audit Manager (Mehta, Iyer & Co.) | Standards: SA 320, SA 450, SA 600, SA 240, Ind AS 24',
        '1. Benchmark Selection & Justification (SA 320 ¶4 & ¶A3–A7): Kaveri Group is a listed, profit-oriented conglomerate (58% public float; ₹380.00 Cr bank debt). Primary users—equity analysts valuing recurring EPS and term lenders monitoring continuing Debt/EBITDA & PBT covenants (EX-02)—rely principally on sustainable Profit Before Tax from continuing operations. Accordingly, **5% of Normalised Continuing PBT** is selected. Revenue (1% = ₹8.50 Cr) and Total Assets (1% = ₹14.00 Cr) are rejected because Kaveri Group is neither a loss-making entity nor an asset-holding fund.',
        '2. Profit Normalisation & Initial Materiality Computations (EX-01 & EX-02):',
        '• Draft Reported PBT (EX-01): ₹140.00 Cr',
        '• Less: One-off non-recurring gain on sale of idle Thane factory land (Note 18, EX-02): (−₹45.00 Cr)',
        '• Add back: One-off uninsured Cyclone Vardah-II warehouse loss (Note 22, EX-02): (+₹5.00 Cr)',
        '• Normalised Continuing PBT = ₹100.00 Cr (reconciles 100% to EX-03 subsidiary continuing PBT: ₹55 + ₹30 + ₹15 = ₹100.00 Cr).',
        '• Initial Group Overall Materiality (5% × ₹100.00 Cr) = ₹5.00 Cr (using raw ₹140 Cr PBT would have overstated materiality by 40% to ₹7.00 Cr!).',
        '• Initial Group Performance Materiality (75% cushion under SA 320 ¶11) = 75% × ₹5.00 Cr = ₹3.75 Cr (25% / ₹1.25 Cr aggregation cushion). Clearly Trivial (5% of OM) = ₹0.25 Cr (₹25.00 Lakhs).',
        '3. Specific Materiality (SA 320 ¶10): Given prior shareholder proxy disputes and statutory scrutiny over promoter-family dealings (Ind AS 24; Sec. 188 & 197), Specific Materiality for RPT and KMP disclosures is fixed at **₹10.00 Lakhs (₹0.10 Cr)**. Exception Evaluated: The undisclosed ₹18.00 Lakhs payment to Aarav Advisory LLP (MD’s spouse’s firm; EX-04) breaches Specific Materiality by 80% and requires mandatory Ind AS 24 footnote disclosure and Audit Committee escalation even though net profit is unaffected.',
        '4. Component Materiality Allocation Across 3 Subsidiaries (SA 320 & SA 600): Senior’s equal allocation (₹2.0 + ₹2.0 + ₹2.0 = ₹6.00 Cr) is rejected for breaching the ₹5.00 Cr Group ceiling. Initial component materialities are allocated strictly below ₹5.00 Cr with an aggregation buffer: Sub A (55% PBT) = ₹2.50 Cr; Sub B (30% PBT) = ₹1.50 Cr; Sub C (15% PBT) = ₹0.50 Cr → Total = ₹4.50 Cr (leaving ₹0.50 Cr buffer below ₹5.00 Cr).',
        '5. Mandatory SA 320 ¶12–13 Downward Revision (12 April 2026) & Fraud Impact: Following Apex Retail Chain’s confirmed NCLT insolvency requiring an ₹80.00 Cr continuing-operations write-off (₹62 Cr AR + ₹18 Cr inventory; EX-04), Normalised Continuing PBT drops from ₹100.00 Cr to **₹20.00 Cr** (−80%). Opportunistic benchmark-switching to Revenue is rejected. Pursuant to SA 320 ¶12–13:',
        '• Revised Group Overall Materiality (5% × ₹20.00 Cr) = **₹1.00 Cr** (down from ₹5.00 Cr).',
        '• Revised Group Performance Materiality (75% × ₹1.00 Cr) = **₹0.75 Cr (₹75.00 Lakhs)** (down from ₹3.75 Cr); Revised Trivial Limit (5%) = **₹5.00 Lakhs**.',
        '• Revised Component Materialities: Scaled strictly below ₹1.00 Cr (e.g., Sub A ₹0.50 Cr, Sub B ₹0.30 Cr, Sub C ₹0.10 Cr = ₹0.90 Cr, leaving ₹0.10 Cr buffer).',
        '• Audit Procedure & Fraud Impact: Prior March substantive samples performed at ₹3.75 Cr PM are insufficient and MUST be expanded across sales cut-off and receivables (SA 320 ¶13). The ₹50.00 Lakhs (₹0.50 Cr) Sub A forged-lorry-receipt sales fraud—formerly dismissed under ₹5.00 Cr materiality—is 50% of revised OM, 10× the revised trivial threshold, and **qualitatively material as intentional fraud** under SA 320 ¶6, SA 450, and SA 240: it MUST be adjusted, expanded across Q4 sales, and escalated to the Audit Committee.',
      ],
      keyTerms: [
        { term: '100.00', aliases: ['140', '45', 'normalise', 'normalised', 'Thane'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: '5.00', aliases: ['₹5 Cr', '5%'], rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: '3.75', aliases: ['75%', 'Performance Materiality'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: '10.00 Lakhs', aliases: ['₹10 Lakhs', 'Specific Materiality', '18.00', 'Aarav', 'Ind AS 24'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: 'Component Materiality', aliases: ['4.50', '6.00', 'buffer', 'Sub A'], rubricPointId: 'r1-4', minOccurrences: 1 },
        { term: 'SA 320 ¶12', aliases: ['80.00', '20.00', '1.00', '₹1 Cr', 'Apex Retail'], rubricPointId: 'r1-5', minOccurrences: 1 },
        { term: '0.75', aliases: ['75 Lakhs', 'SA 320 ¶13', 'expand'], rubricPointId: 'r1-5', minOccurrences: 1 },
        { term: '50.00 Lakhs', aliases: ['₹50 Lakhs', 'qualitative', 'SA 240', 'SA 450', 'fraud'], rubricPointId: 'r1-5', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r1-1',
          criterion: 'Benchmark Justification from User Profile (SA 320 ¶4 & ¶A3–A7)',
          detail: 'Justifies 5% of continuing PBT from equity investors’ EPS focus and bank covenants, explicitly rejecting 1% Revenue (₹8.50 Cr) and 1% Total Assets (₹14.00 Cr).',
          maxPoints: 5,
        },
        {
          id: 'r1-2',
          criterion: 'Profit Normalisation (Hidden Twist) & Initial OM / PM Computations',
          detail: 'Normalises ₹140.00 Cr − ₹45.00 Cr land gain + ₹5.00 Cr cyclone loss = ₹100.00 Cr continuing PBT → Initial OM ₹5.00 Cr (5%) and Initial PM ₹3.75 Cr (75% cushion).',
          maxPoints: 7,
        },
        {
          id: 'r1-3',
          criterion: 'Specific Materiality (₹10L RPT/KMP) & ₹18L Exception Evaluation',
          detail: 'Establishes ₹10.00 Lakhs Specific Materiality under SA 320 ¶10 and requires Ind AS 24 disclosure + TCWG escalation of the ₹18.00 Lakhs undisclosed Aarav Advisory LLP payment.',
          maxPoints: 5,
        },
        {
          id: 'r1-4',
          criterion: 'Component Materiality Allocation Below Group Ceiling',
          detail: 'Rejects Senior’s ₹6.00 Cr sum and sets risk-weighted allocations across Sub A/B/C strictly below ₹5.00 Cr with an aggregation buffer (and scales below ₹1.00 Cr post-revision).',
          maxPoints: 5,
        },
        {
          id: 'r1-5',
          criterion: 'SA 320 ¶12–13 Downward Revision, Procedure Expansion & ₹50L Fraud Treatment',
          detail: 'Revises PBT (₹100 → ₹20 Cr), OM (₹5.00 → ₹1.00 Cr), and PM (₹3.75 → ₹0.75 Cr), mandates expanding March substantive samples, and refuses to waive the ₹50.00 Lakhs forged-LR sales fraud on qualitative & quantitative grounds (SA 320 ¶6 / SA 450 / SA 240).',
          maxPoints: 8,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-1',
      title: 'Hidden Twist — Profit Normalisation Before Applying the 5% PBT Benchmark',
      summary:
        'Cross-checking Draft Reported PBT (₹140.00 Cr in EX-01) against Note 18 (₹45.00 Cr one-off Thane land gain) and Note 22 (₹5.00 Cr one-off cyclone loss) in EX-02 revealed that continuing PBT must be normalised to ₹100.00 Cr—yielding ₹5.00 Cr initial Overall Materiality instead of a distorted ₹7.00 Cr.',
      provingExhibitIds: ['EX-01', 'EX-02'],
      standardReference: 'SA 320 ¶4 & ¶A3–A7',
      detectionDecisionIds: ['dec-1'],
      detectionCalculationIds: ['calc-1'],
      detectionRequiredExhibitIds: ['EX-01', 'EX-02'],
      detectionSampleIds: ['SMP-01'],
    },
    {
      id: 'iss-2',
      title: 'Performance Materiality (75% Cushion) & Specific Materiality (₹10L RPT/KMP)',
      summary:
        'Set initial Performance Materiality at ₹3.75 Cr (75% cushion under SA 320 ¶11) and Specific Materiality at ₹10.00 Lakhs for RPT/KMP disclosures (SA 320 ¶10), catching the undisclosed ₹18.00 Lakhs payment to Aarav Advisory LLP (MD’s spouse’s firm) even though P&L net profit was unaffected.',
      provingExhibitIds: ['EX-02', 'EX-04'],
      standardReference: 'SA 320 ¶10–11; Ind AS 24; Companies Act, 2013 Sec. 188 / 197',
      detectionDecisionIds: ['dec-1', 'dec-5'],
      detectionCalculationIds: ['calc-2'],
      detectionSampleIds: ['SMP-05'],
    },
    {
      id: 'iss-3',
      title: 'Component Materiality Allocation Across 3 Subsidiaries Below ₹5 Cr Ceiling',
      summary:
        'Rejected Audit Senior’s ₹6.00 Cr equal allocation (₹2.0 + ₹2.0 + ₹2.0 Cr in EX-03) exceeding the ₹5.00 Cr Group ceiling; established proportional component materialities strictly below ₹5.00 Cr with an aggregation safety buffer (and scaled down below ₹1.00 Cr post-revision).',
      provingExhibitIds: ['EX-01', 'EX-03'],
      standardReference: 'SA 320 ¶9 & ¶11; SA 600',
      detectionDecisionIds: ['dec-2'],
      detectionSampleIds: ['SMP-02'],
    },
    {
      id: 'iss-4',
      title: 'Mandatory SA 320 ¶12–13 Downward Revision (₹5 Cr → ₹1 Cr) & ₹50 Lakh Sales Fraud',
      summary:
        'Following Apex Retail’s ₹80.00 Cr insolvency hit (EX-04), revised Continuing PBT from ₹100 Cr to ₹20 Cr, Overall Materiality from ₹5.00 Cr to ₹1.00 Cr, and Performance Materiality from ₹3.75 Cr to ₹0.75 Cr—mandating expanded substantive testing and refusing to waive the ₹50.00 Lakhs forged-LR sales fraud on both quantitative and qualitative (SA 320 ¶6 / SA 240) grounds.',
      provingExhibitIds: ['EX-04', 'EX-05'],
      standardReference: 'SA 320 ¶6, ¶12–14; SA 450; SA 240',
      detectionDecisionIds: ['dec-3', 'dec-4', 'dec-5'],
      detectionCalculationIds: ['calc-3', 'calc-4'],
      detectionSampleIds: ['SMP-03', 'SMP-04'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-1',
      question:
        'Under SA 320 ¶A3–A4, when is it appropriate to normalise Profit Before Tax from continuing operations—and why was it correct to exclude the ₹45 Cr Thane land gain and ₹5 Cr cyclone loss, yet WRONG to exclude the ₹80 Cr Apex Retail insolvency charge?',
      standardReference: 'SA 320 ¶A3–A4 & ¶12',
      suggestedAnswer:
        'Normalisation under SA 320 ¶A4 removes truly **non-operating or extraordinary one-off distortions** (like selling a 30-year-old idle land parcel or an uninsured cyclone roof loss) so materiality reflects the recurring operating profit that investors and lenders evaluate. By contrast, an ₹80 Cr credit-loss and private-label inventory write-off from the company’s largest recurring retail distributor is a **core continuing-operations business deterioration** that directly hits recurring cash flows, debt covenants, and equity valuation—requiring a mandatory downward materiality revision under SA 320 ¶12 rather than normalisation.',
    },
    {
      id: 'fq-2',
      question:
        'Even after revising Overall Materiality downward to ₹1.00 Cr and Performance Materiality to ₹0.75 Cr, why can the auditor NOT waive Sub A’s ₹50.00 Lakhs (₹0.50 Cr) sales-ledger fraud solely on the ground that ₹0.50 Cr < ₹0.75 Cr?',
      standardReference: 'SA 320 ¶6; SA 450 ¶11 & ¶A16; SA 240',
      suggestedAnswer:
        'Materiality has both **quantitative** and **qualitative** dimensions (SA 320 ¶6; SA 450 ¶11). Because the ₹50.00 Lakhs misstatement arose from **intentional fraud** (forged lorry receipts engineered by a Regional Sales Head to hit a bonus target), SA 450 ¶A16 and SA 240 establish that an intentional misstatement is qualitatively significant regardless of being below quantitative Performance Materiality—especially since it calls management/employee integrity into question and may indicate broader undetected cut-off fraud across the ₹460 Cr Sub A sales ledger.',
    },
    {
      id: 'fq-3',
      question:
        'List the four items an auditor is explicitly required to document in the audit file under SA 320 ¶14.',
      standardReference: 'SA 320 ¶14',
      suggestedAnswer:
        'Under SA 320 ¶14, the auditor MUST document: (1) Materiality for the financial statements as a whole (Overall Materiality — ₹5.00 Cr initial); (2) If applicable, the materiality level or levels for particular classes of transactions, account balances, or disclosures (Specific Materiality — ₹10.00 Lakhs for RPT/KMP); (3) Performance Materiality (₹3.75 Cr initial); and (4) **Any revision of (1)–(3) as the audit progressed** (₹5.00 Cr → ₹1.00 Cr; ₹3.75 Cr → ₹0.75 Cr under ¶12–13) together with the factors and professional judgments considered in determining and revising them.',
    },
  ],
};
