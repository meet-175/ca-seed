import type { FinalCaseDefinition } from './types';

export const SA710_TIME_TRAVELER_CASE: FinalCaseDefinition = {
  id: 'sa710-time-traveler',
  clientId: 'ca-final-sa710',
  caseCode: 'FIN-SA710-TT',
  title: 'SA 710 — The Time Traveler',
  subtitle:
    'Comparative Frameworks, Unresolved Prior Modifications, Policy Restatements & Predecessor Auditor OM',
  auditType: 'SA 710 — Comparative Information: Corresponding Figures & Comparative Financial Statements',
  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 6,
    'risk-materiality': 2,
    testing: 3,
    confrontation: 3,
    'written-report': 6,
    debrief: 3,
  },

  briefing: {
    clientName: 'Vindhya Tech Ltd. & Kaveri Steel Ltd.',
    entityProfile:
      'Dual Comparative Engagement File · Vindhya Tech (Template A · Year 2 PBT ₹46.00 Cr) & Kaveri Steel (Template B · Year 2 PBT ₹54.00 Cr)',
    roleTitle: 'Engagement Partner (Comparative Reporting & Predecessor Transition Review)',
    reportingPeriod: 'Year 2 Audit (FY 2025–26) vs Year 1 Comparative (FY 2024–25)',
    applicableStandards: [
      'SA 710 (Comparative Information — ¶6 Frameworks, ¶7–8 Restatement Audit, ¶11–14 Prior Modifications, ¶15–17 Comparative FS & Predecessor Auditor)',
      'SA 510 (Initial Audit Engagements — Opening Balances)',
      'SA 705 (Revised) (Modifications to the Opinion)',
      'SA 706 (Revised) (Other Matter Paragraphs in the Independent Auditor’s Report)',
      'Ind AS 8 (Accounting Policies, Changes in Accounting Estimates and Errors) & Ind AS 16',
    ],
    background: [
      'Two corporate engagements have landed on your final sign-off desk for Year 2 (FY 2025–26): Vindhya Tech Ltd. (audited by your firm Deshmukh & Associates in both Year 1 and Year 2) and Kaveri Steel Ltd. (a newly won audit previously handled in Year 1 by predecessor firm Engagement Partner Suresh & Associates).',
      'Vindhya Tech Ltd. presents financial statements under Template A (Indian Schedule III layout showing Year 1 figures next to Year 2, with Notes 1–42 scoped to Year 2), reports Year 2 Draft PBT of ₹46.00 Cr (Overall Materiality ₹2.30 Cr at 5% PBT), and includes a retrospective WDV-to-SLM depreciation policy change alongside a Year 1 inventory history.',
      'Kaveri Steel Ltd. prepares dual-period statements under Template B (complete standalone Year 2 Notes 1–42 AND complete standalone Year 1 Notes 1–40), reports Year 2 PBT of ₹54.00 Cr (OM ₹2.70 Cr), and transitioned from predecessor auditor Engagement Partner Suresh & Associates, whose Year 1 report carries an Adverse Opinion dated 18 May 2025.',
      'Review all financial schedules, prior-year audit reports, restatement calculations, CFO correspondence, and compliance logs in the Exhibit Room to route both frameworks accurately, evaluate comparative audit trails across Year 1 and Year 2, resist management pushback, and draft compliant reports under both SA 710 frameworks.',
    ],
    objectives: [
      'Classify Template A (Corresponding Figures) vs Template B (Comparative Financial Statements) accurately under SA 710 ¶6 and explain how Opinion scope differs across the two.',
      'Reconcile Year 1 closing inventory, Year 1 audit qualifications, and Year 2 opening stock roll-forwards to determine the exact reporting consequence on Year 2.',
      'Enforce mandatory audit verification of retrospective Year 1 depreciation restatements under SA 710 ¶14 & ¶7 and Ind AS 8.',
      'Draft complete comparative report extracts for both Vindhya Tech Ltd. (Corresponding Figures) and Kaveri Steel Ltd. (Comparative Financial Statements with Engagement Partner Suresh & Associates’ predecessor OM disclosure).',
    ],
    financialSnapshot: [
      {
        label: 'Vindhya Tech Year 2 PBT',
        value: '₹46.00 Cr',
        sublabel: 'OM = ₹2.30 Cr (5% PBT)',
      },
      {
        label: 'Vindhya Stock (Y1 / Y2)',
        value: '₹42.00 / ₹48.50 Cr',
        sublabel: 'Y2 COGS = ₹195.00 Cr',
      },
      {
        label: 'Vindhya Y1 Depr Restatement',
        value: '₹18.40 → ₹12.10 Cr',
        sublabel: 'WDV to SLM (Year 2: ₹12.85 Cr)',
      },
      {
        label: 'Kaveri Steel Predecessor',
        value: 'Adverse (18 May 2025)',
        sublabel: 'Engagement Partner Suresh & Associates · PBT ₹54 Cr',
      },
    ],
    partnerMemo:
      'Quality Control Partner: "Comparative periods are never inert wallpaper. Check whether Year 1’s errors actually stayed in Year 1 or bled straight into Year 2’s opening trial balance, verify every restated prior-year number, and never sanitize a predecessor auditor’s Adverse Opinion."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Two-Year Financial Statement Templates (Template A vs Template B)',
      category: 'Financial Statement Presentation',
      date: '14 May 2026',
      kind: 'document',
      issuer: 'Corporate Reporting Desk — Vindhya Tech Ltd. & Kaveri Steel Ltd.',
      referenceNo: 'FS-TMPL-2026-AB',
      isKeyEvidence: true,
      evidenceRationale:
        'Defines Template A (Vindhya Tech Ltd.: comparative numbers shown strictly alongside Year 2 Notes 1–42 → Corresponding Figures) and Template B (Kaveri Steel Ltd.: complete Year 2 FS Notes 1–42 AND complete standalone Year 1 FS Notes 1–40 → Comparative Financial Statements), plus provides Vindhya Tech’s reported Year 1 & Year 2 inventory and PBT figures.',
      summary:
        'Structural layout and numerical summary of Template A (Vindhya Tech Ltd.) and Template B (Kaveri Steel Ltd.).',
      sections: [
        {
          heading: '1. Template A — Vindhya Tech Ltd. (Schedule III Dual-Column Layout)',
          paragraphs: [
            '• Presentation Scope: Balance Sheet and Statement of Profit & Loss show Year 2 (FY 2025–26) and Year 1 (FY 2024–25) figures side by side; however, Notes 1–42 are drafted ONLY to support Year 2 balances, with Year 1 numbers presented solely in relation to Year 2.',
            '• Key Reported Figures (Vindhya Tech): Year 1 Closing Inventory = ₹42.00 Cr | Year 2 Draft Closing Inventory = ₹48.50 Cr | Year 2 Draft Cost of Materials Consumed (COGS) = ₹195.00 Cr | Year 2 Draft PBT = ₹46.00 Cr (Overall Materiality = ₹2.30 Cr).',
            '• Year 2 Physical Stock Count Status: Audit team observed the 31 March 2026 physical inventory count cleanly; Year 2 closing inventory of ₹48.50 Cr is fully verified and exists.',
          ],
        },
        {
          heading: '2. Template B — Kaveri Steel Ltd. (Full Dual-Period Reporting Layout)',
          paragraphs: [
            '• Presentation Scope: Part I presents Complete Year 2 Financial Statements with full Notes 1–42; Part II presents Complete Standalone Year 1 Financial Statements with all Notes 1–40 at the exact same level of detail as Year 2.',
            '• Key Reported Figures (Kaveri Steel): Total Assets (Year 2) = ₹380.00 Cr | Year 2 PBT = ₹54.00 Cr (Overall Materiality = ₹2.70 Cr).',
          ],
        },
      ],
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Vindhya Tech Ltd. — Year 1 Signed Auditor’s Report & Qualification Working Paper',
      category: 'Prior-Period Audit File (Year 1)',
      date: '19 May 2025',
      kind: 'document',
      issuer: 'Deshmukh & Associates, Chartered Accountants',
      referenceNo: 'DA-VTL-AR-FY25',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes that Deshmukh & Associates issued a Qualified Opinion on Vindhya Tech’s Year 1 statements (dated 19 May 2025) specifically because Year 1 Closing Inventory of ₹42.00 Cr included ₹11.50 Cr of unsupported/fictitious sub-assembly stock that management refused to write off.',
      summary:
        'Prior-year Independent Auditor’s Report extract and Basis for Qualified Opinion on Vindhya Tech Ltd. (FY 2024–25).',
      sections: [
        {
          heading: '1. Year 1 Audit Opinion (FY 2024–25, Signed 19 May 2025)',
          paragraphs: [
            '• Opinion Type: QUALIFIED OPINION (“Except for the effects of the matter described in the Basis for Qualified Opinion section...”).',
            '• Basis for Qualification: Physical verification and costing review of Year 1 Closing Inventory (carried at ₹42.00 Cr) confirmed ₹11.50 Cr of obsolete/unsupported sub-assembly stock included at full cost without physical backing or recoverable value (Year 1 recoverable Closing Inventory = ₹30.50 Cr). Management declined to write off the ₹11.50 Cr misstatement.',
          ],
        },
      ],
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Vindhya Tech Ltd. — Year 2 Opening Balance & COGS Roll-Forward Schedule',
      category: 'Year 2 Opening Balances & Substantive Roll-Forward',
      date: '12 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking EX-03 against EX-01 and EX-02 exposes the unresolved trap: management carried the unadjusted ₹42.00 Cr Year 1 Closing Inventory straight into Year 2 Opening Inventory without a prior-period Ind AS 8 restatement! Consequently, the ₹11.50 Cr overstatement flowed directly into Year 2 COGS (₹195.00 Cr reported vs ₹206.50 Cr true, wait—check inventory arithmetic carefully! Opening Stock + Purchases - Closing Stock = COGS! If Opening Inventory is OVERSTATED by ₹11.50 Cr, then COGS = Opening + Purchases - Closing is OVERSTATED by ₹11.50 Cr, meaning Year 2 PBT is UNDERSTATED by ₹11.50 Cr!! Let us double-check that accounting identity right now!!).',
      summary:
        'Reconciliation of Year 2 Opening Inventory, Purchases, Closing Inventory, and Cost of Goods Sold for Vindhya Tech Ltd.',
      unitNote: 'Amounts in ₹ Crore. Vindhya Tech Year 2 Draft PBT = ₹46.00 Cr | Overall Materiality = ₹2.30 Cr.',
      columns: [
        { key: 'component', label: 'COGS & Inventory Bridge Line', type: 'text' },
        { key: 'draftCr', label: 'Draft Unadjusted (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'correctedCr', label: 'True Audited (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'note', label: 'Audit Trail', type: 'text' },
      ],
      rows: [
        {
          component: 'Opening Inventory (1 April 2025 / Year 1 Closing)',
          draftCr: 42.0,
          correctedCr: 30.5,
          note: '₹11.50 Cr Y1 misstatement NOT adjusted in Y2 opening stock',
        },
        {
          component: 'Add: Audited Purchases & Conversion Costs',
          draftCr: 201.5,
          correctedCr: 201.5,
          note: 'Vouched cleanly to GRNs & supplier invoices',
        },
        {
          component: 'Less: Verified Closing Inventory (31 March 2026)',
          draftCr: 48.5,
          correctedCr: 48.5,
          note: 'Clean physical count observed on 31 March 2026',
        },
        {
          component: 'Cost of Materials Consumed (Year 2 COGS)',
          draftCr: 195.0,
          correctedCr: 183.5,
          note: 'Overstated Opening Stock inflated Year 2 COGS by ₹11.50 Cr',
        },
        {
          component: 'Year 2 Profit Before Tax (PBT)',
          draftCr: 46.0,
          correctedCr: 57.5,
          note: 'Year 2 Draft PBT is distorted by ₹11.50 Cr (5.00× OM; 25.0% of Draft PBT)',
        },
      ],
      footnote:
        'Note: Management did NOT post any Ind AS 8 prior-period restatement to Opening Retained Earnings for the ₹11.50 Cr Year 1 stock error. Because Opening Stock (₹42.00 Cr) flows directly into Year 2 COGS (Opening + Purchases − Closing), Year 2 COGS is overstated by ₹11.50 Cr and Year 2 PBT (₹46.00 Cr) is understated by ₹11.50 Cr (25.00% of Draft PBT, 5.00× OM of ₹2.30 Cr).',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Vindhya Tech Ltd. — Note 7 Retrospective Depreciation Restatement Schedule',
      category: 'Policy Restatement File',
      date: '13 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents CFO Ananya Rao’s retrospective policy shift from WDV to SLM on plant & machinery (Ind AS 8 / Ind AS 16), restating Year 1 Depreciation from ₹18.40 Cr to ₹12.10 Cr (+₹6.30 Cr profit variance) alongside Year 2 SLM Depreciation of ₹12.85 Cr—marked "Unaudited" pending SA 710 ¶14 & ¶7 verification.',
      summary:
        'Comparison of original vs restated Year 1 depreciation figures accompanying Vindhya Tech Ltd.’s Year 2 shift to Straight-Line Method (SLM).',
      unitNote: 'Amounts in ₹ Crore. Overall Materiality = ₹2.30 Cr.',
      columns: [
        { key: 'metric', label: 'Depreciation Policy Line', type: 'text' },
        { key: 'year1OrigCr', label: 'Year 1 Original (WDV)', type: 'currency', align: 'right' },
        { key: 'year1RestCr', label: 'Year 1 Restated (SLM)', type: 'currency', align: 'right' },
        { key: 'year2SlmCr', label: 'Year 2 Applied (SLM)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          metric: 'Depreciation Expense on Plant & Equipment',
          year1OrigCr: 18.4,
          year1RestCr: 12.1,
          year2SlmCr: 12.85,
        },
      ],
      footnote:
        'Restatement Variance = ₹18.40 Cr − ₹12.10 Cr = +₹6.30 Cr profit increase in restated Year 1 comparatives (2.74× Year 2 OM). Working paper status: Fixed-asset life schedules for the restated Year 1 column have NOT yet been tested.',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Kaveri Steel Ltd. — Predecessor Audit Report (Engagement Partner Suresh & Associates)',
      category: 'Client File: Kaveri Steel Ltd.',
      date: '18 May 2025',
      kind: 'document',
      issuer: 'Engagement Partner Suresh & Associates, Chartered Accountants (Predecessor Auditor)',
      referenceNo: 'KSL-SA-AR-FY25',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves Kaveri Steel Ltd.’s Year 1 standalone financial statements (included in Template B) were audited by predecessor firm Engagement Partner Suresh & Associates, who issued an Adverse Opinion dated 18 May 2025 due to omitted ₹62.00 Cr environmental restoration provisions (subsequently cured cleanly in Year 2 Note 14). Mandates SA 710 ¶13 & ¶17 OM disclosure in Year 2.',
      summary:
        'Signed Year 1 Independent Auditor’s Report of Kaveri Steel Ltd. furnished during auditor transition.',
      sections: [
        {
          heading: '1. Predecessor Auditor’s Year 1 Report Summary',
          paragraphs: [
            '• Predecessor Auditor: Engagement Partner Suresh & Associates, Chartered Accountants | Report Date: 18 May 2025.',
            '• Opinion Expressed on Year 1 FS: ADVERSE OPINION (“because of the significance of the matter...”).',
            '• Basis for Year 1 Adverse Opinion: Management omitted ₹62.00 Cr of statutory slag-pond environmental remediation provisions under Ind AS 37, overstating Year 1 Equity and distorting balance sheet solvency.',
            '• Year 2 Resolution Status: Following board restructuring, Kaveri Steel Ltd. recognized the full ₹62.00 Cr environmental liability in Year 2 opening retained earnings (Ind AS 8) and Year 2 closing balances (PBT ₹54.00 Cr, OM ₹2.70 Cr) are verified cleanly—leaving Year 1 comparative statements unmodified only as to Year 2, while Year 1 itself retains Engagement Partner Suresh’s Adverse Opinion.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Email Thread — CFO Ananya Rao’s Three Comparative Reporting Requests',
      category: 'Management Correspondence',
      date: '15 May 2026',
      kind: 'email',
      subject: 'Year 2 Close: Clean Inventory Opinion, Skip Year 1 Restatements & Omit Engagement Partner Suresh',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents management’s pushback across all three SA 710 fronts: (1) arguing Year 2 clean closing stock (₹48.50 Cr) cures Year 1’s ₹11.50 Cr error and forbids mentioning Year 1 qualification; (2) skipping audit of Year 1’s ₹6.30 Cr depreciation restatement; and (3) omitting Engagement Partner Suresh & Associates’ 18 May 2025 Adverse Opinion from Kaveri Steel’s Year 2 report.',
      summary:
        'Pre-sign-off emails from CFO Ananya Rao requesting omission of prior-year modifications and restatement testing.',
      thread: [
        {
          id: 'em-710-1',
          from: 'Ananya Rao <ananya.rao@vindhyatech.in> (Group CFO)',
          to: 'Engagement Partner <partner@deshmukh-ca.in>',
          timestamp: '15 May 2026, 10:05 IST',
          body: [
            'Dear Partner,',
            'Three practical points before we sign both Year 2 reports tomorrow:',
            '1. Vindhya Tech Inventory: Your team counted our Year 2 closing stock (₹48.50 Cr) and found zero discrepancies. Since Year 2 closing stock is clean, please issue an Unmodified Opinion on Year 2 and do not drag up Year 1’s Qualified Opinion in any Other Matter paragraph.',
            '2. Vindhya Tech Note 7 Depreciation: Since you already signed Year 1 last year, you do not need to re-audit the restated ₹12.10 Cr Year 1 SLM column—just check Year 2’s ₹12.85 Cr.',
            '3. Kaveri Steel Predecessor OM: On Kaveri Steel, management already booked the ₹62.00 Cr environmental reserve in Year 2. Mentioning Engagement Partner Suresh & Associates’ 18 May 2025 Adverse Opinion in Year 2’s Other Matter paragraph hurts vendor confidence over a closed past issue—please skip it.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Vindhya Tech Ltd. — Annual GSTR-9 & Books Turnover Reconciliation (Distractor)',
      category: 'Tax Compliance (Distractor)',
      date: '08 May 2026',
      kind: 'document',
      issuer: 'Indirect Tax Compliance Cell — Vindhya Tech Ltd.',
      referenceNo: 'VTL-GST-2026-R9',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine FY 2025–26 GST annual turnover reconciliation (₹412.00 Cr) matching audited sales ledgers with zero ITC mismatch; irrelevant to SA 710 comparative reporting traps.',
      summary:
        'Reconciliation of GSTR-1/3B filings against Year 2 financial statement revenue.',
      sections: [
        {
          heading: '1. Statutory GST Reconciliation',
          paragraphs: [
            'Taxable domestic supplies + zero-rated exports reconciled cleanly at ₹412.00 Cr against Year 2 sales ledgers; GSTR-2B input tax credit matched 100% with ₹0.00 Cr variance.',
          ],
        },
      ],
    },

    {
      id: 'ex-08',
      code: 'EX-08',
      title: 'Kaveri Steel Ltd. — Rooftop Solar Plant Annual Maintenance Log (Distractor)',
      category: 'Plant Operations (Distractor)',
      date: '04 May 2026',
      kind: 'document',
      issuer: 'Plant Utilities — Kaveri Steel Ltd.',
      referenceNo: 'KSL-UTIL-SOL-26',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine annual solar panel cleaning and inverter AMC contract (₹0.14 Cr cleanly expensed); zero bearing on comparative statements or predecessor audit disclosures.',
      summary:
        'Routine annual maintenance log for rooftop captive solar installation at Kaveri Steel.',
      sections: [
        {
          heading: '1. Annual Maintenance Summary',
          paragraphs: [
            'Annual AMC contract for 1.5 MW captive rooftop solar array renewed at ₹0.14 Cr; 12 monthly preventive maintenance certificates verified cleanly.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-sa710-dep-variance',
      stage: 'risk-materiality',
      title: 'Retrospective Year 1 Depreciation Restatement Variance (EX-04)',
      prompt:
        'Using EX-04, calculate the positive Year 1 restatement profit variance (in ₹ Crore) arising from changing Year 1 depreciation from WDV (₹18.40 Cr) to Restated SLM (₹12.10 Cr).',
      formatHint: 'Enter variance in ₹ Crore up to 2 decimal places (e.g., 6.30)',
      unitLabel: '₹ Crore Profit Increase',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 6.3,
      tolerance: 0.05,
      referenceExhibitIds: ['ex-04'],
      solutionSteps:
        'Original Year 1 WDV Depreciation = ₹18.40 Cr; Restated Year 1 SLM Depreciation = ₹12.10 Cr (EX-04). Restatement Variance = ₹18.40 Cr − ₹12.10 Cr = ₹6.30 Cr (2.74× Year 2 Overall Materiality of ₹2.30 Cr), requiring mandatory audit under SA 710 ¶14.',
    },
    {
      id: 'calc-sa710-y2-pbt-distortion-pct',
      stage: 'testing',
      title: 'Year 2 Draft PBT Distortion Percentage from Unadjusted Opening Stock (%)',
      prompt:
        'Cross-checking EX-01, EX-02, and EX-03, calculate what percentage (%) of Vindhya Tech Ltd.’s Year 2 Draft PBT (₹46.00 Cr) is distorted by the ₹11.50 Cr Year 1 stock error flowing unadjusted into Year 2 Opening Inventory.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 25.00)',
      unitLabel: '% of Year 2 Draft PBT',
      suffix: '%',
      expectedValue: 25.0,
      tolerance: 0.15,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      solutionSteps:
        'Unadjusted Year 1 Closing / Year 2 Opening Inventory Overstatement = ₹11.50 Cr (EX-02 & EX-03). Year 2 Draft PBT = ₹46.00 Cr. Distortion % = (₹11.50 Cr ÷ ₹46.00 Cr) × 100 = 25.00% (5.00× Overall Materiality of ₹2.30 Cr).',
    },
    {
      id: 'calc-sa710-y2-true-pbt',
      stage: 'testing',
      title: 'True Audited Year 2 PBT After Removing Opening Stock Error (EX-03)',
      prompt:
        'Using EX-03, because overstated Opening Inventory (₹42.00 Cr vs true ₹30.50 Cr) inflated Year 2 COGS by ₹11.50 Cr (₹195.00 Cr vs true ₹183.50 Cr), calculate Vindhya Tech Ltd.’s true Year 2 Profit Before Tax (in ₹ Crore).',
      formatHint: 'Enter corrected Year 2 PBT in ₹ Crore up to 2 decimal places (e.g., 57.50)',
      unitLabel: '₹ Crore Corrected PBT',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 57.5,
      tolerance: 0.1,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      solutionSteps:
        'COGS = Opening Inventory + Purchases − Closing Inventory. With unadjusted Opening Stock overstated by ₹11.50 Cr (₹42.00 Cr vs ₹30.50 Cr), Year 2 COGS was overstated by ₹11.50 Cr (₹195.00 Cr vs ₹183.50 Cr), suppressing Year 2 Draft PBT of ₹46.00 Cr by ₹11.50 Cr. True Year 2 PBT = ₹46.00 Cr + ₹11.50 Cr = ₹57.50 Cr.',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select each comparative working paper item below to inspect audit trail evidence across Year 1 and Year 2, then record structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-tmpl-ab',
        referenceCode: 'WP-710-T1',
        area: 'Framework Routing',
        description: 'Template A (Vindhya Tech Notes 1–42) vs Template B (Kaveri Steel Dual Notes)',
        recordedAmountLabel: 'Schedule III vs Standalone Dual FS',
        linkedExhibitId: 'ex-01',
        hasException: false,
        vouchingResult:
          'Verified EX-01: Template A shows Year 1 column alongside Year 2 with Notes scoped only to Year 2 (Corresponding Figures); Template B includes full standalone Notes 1–40 for Year 1 matching Year 2 Notes 1–42 (Comparative Financial Statements).',
      },
      {
        id: 'smp-y1-qual',
        referenceCode: 'WP-710-V1',
        area: 'Year 1 File',
        description: 'Vindhya Tech Year 1 Qualified Opinion & ₹11.50 Cr Stock Misstatement',
        recordedAmountLabel: '₹42.00 Cr Booked vs ₹30.50 Cr True',
        linkedExhibitId: 'ex-02',
        hasException: true,
        vouchingResult:
          'Verified EX-02: Signed Year 1 report dated 19 May 2025 carried a Qualified Opinion because ₹11.50 Cr of ₹42.00 Cr closing stock lacked physical/recoverable backing. Management never wrote off the ₹11.50 Cr.',
      },
      {
        id: 'smp-y2-cogs',
        referenceCode: 'WP-710-V2',
        area: 'Year 2 Opening Roll-Forward',
        description: 'Vindhya Tech Opening Stock Carry-Forward into Year 2 COGS (EX-03)',
        recordedAmountLabel: '₹11.50 Cr Distortion (25.0% PBT)',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'Cross-checked EX-01, EX-02 & EX-03: Despite clean 31 March 2026 count (₹48.50 Cr), management brought unadjusted ₹42.00 Cr into Year 2 Opening Inventory without Ind AS 8 restatement—overstating Year 2 COGS (₹195.00 Cr vs ₹183.50 Cr) and misstating Year 2 PBT (₹46.00 Cr vs ₹57.50 Cr) by ₹11.50 Cr (5.00× OM).',
      },
      {
        id: 'smp-note7-dep',
        referenceCode: 'WP-710-R1',
        area: 'Restatement Audit',
        description: 'Vindhya Tech Note 7 Year 1 WDV→SLM Depreciation Restatement',
        recordedAmountLabel: '+₹6.30 Cr Variance (2.74× OM)',
        linkedExhibitId: 'ex-04',
        hasException: true,
        vouchingResult:
          'Verified EX-04: Year 1 depreciation was restated from ₹18.40 Cr (WDV) to ₹12.10 Cr (SLM), increasing restated Year 1 profit by ₹6.30 Cr alongside Year 2 SLM of ₹12.85 Cr. Working paper shows Year 1 restated column is currently UNAUDITED.',
      },
      {
        id: 'smp-kaveri-pred',
        referenceCode: 'WP-710-K1',
        area: 'Predecessor Auditor',
        description: 'Kaveri Steel Year 1 Report by Engagement Partner Suresh & Associates',
        recordedAmountLabel: 'Adverse Opinion (18 May 2025)',
        linkedExhibitId: 'ex-05',
        hasException: true,
        vouchingResult:
          'Verified EX-05: Predecessor auditor Engagement Partner Suresh & Associates expressed an Adverse Opinion dated 18 May 2025 on Kaveri Steel’s Year 1 statements (omitted ₹62.00 Cr environmental liability, later booked in Year 2 opening reserves). Template B presents Year 1 standalone statements alongside Year 2.',
      },
    ],
    findingSlots: [
      {
        id: 'find-framework-sort',
        title: 'Finding 1 — SA 710 ¶6 Comparative Framework Classification',
        prompt:
          'Classify Template A (Vindhya Tech Ltd.) and Template B (Kaveri Steel Ltd.) under SA 710 ¶6 and specify how the Auditor’s Opinion scope differs.',
        conditionPlaceholder: 'Compare note coverage in Template A vs Template B (EX-01)...',
        criteriaPlaceholder: 'Cite SA 710 ¶6 & ¶10 / ¶15...',
        effectPlaceholder: 'State Opinion reference scope for each template...',
        modelCondition:
          'Template A (Vindhya Tech) shows Year 1 amounts without standalone Year 1 notes (Notes 1–42 cover Year 2 only), whereas Template B (Kaveri Steel) presents complete Year 2 FS (Notes 1–42) and complete Year 1 FS (Notes 1–40).',
        modelCriteria:
          'Under SA 710 ¶6, Template A is Corresponding Figures (Opinion refers only to the current period Year 2) and Template B is Comparative Financial Statements (Opinion refers to each period for which financial statements are presented).',
        modelEffect:
          'Apply Corresponding Figures rules to Vindhya Tech Ltd. and Comparative Financial Statements rules to Kaveri Steel Ltd.',
      },
      {
        id: 'find-unresolved-opening',
        title: 'Finding 2 — Cross-Exhibit Discovery: Unresolved Year 1 Stock Qualification (SA 710 ¶11)',
        prompt:
          'Document what EX-01, EX-02, and EX-03 prove together regarding Vindhya Tech’s ₹11.50 Cr inventory qualification and why Year 2’s clean physical count does NOT resolve it.',
        conditionPlaceholder: 'Trace the ₹11.50 Cr Y1 stock error into Y2 Opening Stock and Y2 COGS/PBT...',
        criteriaPlaceholder: 'Cite SA 710 ¶11, ¶13, and SA 510...',
        effectPlaceholder: 'Specify mandatory modification on Year 2 Opinion vs simple OM...',
        modelCondition:
          'Although Year 2 closing inventory (₹48.50 Cr) counted cleanly, Year 1’s ₹11.50 Cr closing stock overstatement (EX-02) carried unadjusted into Year 2 Opening Inventory (EX-03: ₹42.00 Cr vs ₹30.50 Cr), inflating Year 2 COGS by ₹11.50 Cr and distorting Year 2 PBT (₹46.00 Cr vs ₹57.50 Cr; 25.00% / 5.00× OM).',
        modelCriteria:
          'Under SA 710 ¶11, when a prior-period modification remains unresolved and affects current-period figures (opening inventory distorting Year 2 COGS/PBT), the auditor MUST modify the current-period Opinion—not merely add an Other Matter paragraph.',
        modelEffect:
          'Issue a Qualified Opinion on Vindhya Tech’s Year 2 financial statements (covering both Year 2 PBT/COGS distortion and comparative comparability); contrast with resolved prior modifications where OM applies under SA 710 ¶13.',
      },
      {
        id: 'find-restatement-predecessor',
        title: 'Finding 3 — Restatement Audit (SA 710 ¶14) & Predecessor OM (Kaveri Steel)',
        prompt:
          'Record audit obligations for Vindhya Tech’s +₹6.30 Cr depreciation restatement and Kaveri Steel’s predecessor Adverse Opinion.',
        conditionPlaceholder: 'Detail the unaudited ₹6.30 Cr Y1 depreciation shift and Engagement Partner Suresh’s 18 May 2025 report...',
        criteriaPlaceholder: 'Cite SA 710 ¶14, ¶7, ¶13 & ¶17...',
        effectPlaceholder: 'State audit testing and Other Matter wording requirements...',
        modelCondition:
          'Vindhya Tech restated Year 1 depreciation from ₹18.40 Cr to ₹12.10 Cr (+₹6.30 Cr = 2.74× OM) unaudited (EX-04); Kaveri Steel’s Year 1 statements carry an Adverse Opinion dated 18 May 2025 by Engagement Partner Suresh & Associates (EX-05).',
        modelCriteria:
          'SA 710 ¶14 & ¶7 require obtaining sufficient appropriate audit evidence that restated comparatives are accurately computed and disclosed (Ind AS 8); SA 710 ¶13 & ¶17 require an Other Matter paragraph naming the predecessor auditor, type of opinion (Adverse), reasons, and report date.',
        modelEffect:
          'Audit Note 7’s ₹6.30 Cr restatement before sign-off at Vindhya Tech, and insert the mandatory Other Matter paragraph naming Engagement Partner Suresh & Associates (Adverse Opinion, 18 May 2025) in Kaveri Steel’s Year 2 report.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-framework-classifier',
      stage: 'risk-materiality',
      title: 'SA 710 ¶6 Framework Classifier — Template A vs Template B',
      context:
        'Exhibit EX-01 compares Vindhya Tech Ltd. (Template A: Year 1 numbers presented alongside Year 2, with Notes 1–42 scoped to Year 2) against Kaveri Steel Ltd. (Template B: complete Year 2 FS Notes 1–42 plus complete standalone Year 1 FS Notes 1–40).',
      prompt:
        'Which assignment matches SA 710 ¶6 definitions and Opinion coverage rules for Template A and Template B?',
      options: [
        {
          id: 'opt-a',
          text: 'A → Corresponding Figures (Year 2 only); B → Comparative FS (Opinion covers Year 1 & Year 2).',
        },
        {
          id: 'opt-b',
          text: 'Template A → Comparative Financial Statements (Opinion refers to Year 1 & Year 2); Template B → Corresponding Figures (Opinion refers to Year 2 only).',
        },
        {
          id: 'opt-c',
          text: 'Both Template A and Template B are Corresponding Figures whenever Indian Schedule III companies present two numerical columns.',
        },
        {
          id: 'opt-d',
          text: 'Template A → Corresponding Figures (Opinion refers to both years); Template B → Comparative Financial Statements (Opinion refers to Year 2 only).',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01'],
      standardReference: 'SA 710 ¶6, ¶10 & ¶15',
      debriefExplanation:
        'Under SA 710 ¶6, Corresponding Figures (Template A, Indian Schedule III norm) integrate prior amounts only as part of the current period’s FS, so the Opinion addresses ONLY Year 2. Comparative Financial Statements (Template B) present full standalone prior-period statements and notes at the same detail level, so the Opinion addresses EACH period presented (Year 1 and Year 2).',
    },

    {
      id: 'dec-unresolved-opening',
      stage: 'testing',
      title: 'Cross-Exhibit Evaluation — Vindhya Tech’s Unresolved Year 1 Inventory Error',
      context:
        'EX-01 confirms Year 2 closing inventory (₹48.50 Cr) counted cleanly. However, cross-checking EX-02 (Year 1 Qualified Report for ₹11.50 Cr stock overstatement) with EX-03 (Year 2 Roll-Forward) proves management carried ₹42.00 Cr (instead of ₹30.50 Cr) into Year 2 Opening Inventory without adjustment, inflating Year 2 COGS by ₹11.50 Cr.',
      prompt:
        'Given that Year 2 closing stock is clean while Year 2 Opening Stock / COGS remain distorted by ₹11.50 Cr (5.00× OM; 25.00% of Draft PBT), what opinion must Deshmukh & Associates issue on Year 2?',
      options: [
        {
          id: 'opt-a',
          text: 'Qualify Year 2 Opinion (SA 710 ¶11): ₹11.50 Cr prior stock error distorts Year 2 COGS & PBT.',
        },
        {
          id: 'opt-b',
          text: 'Issue an Unmodified Opinion on Year 2 with an Other Matter paragraph only, because physical verification on 31 March 2026 confirmed ₹48.50 Cr closing stock cleanly.',
        },
        {
          id: 'opt-c',
          text: 'Issue an Unmodified Opinion on Year 2 with zero Other Matter mention since SA 710 forbids repeating prior qualifications once Year 2 closing stock verifies.',
        },
        {
          id: 'opt-d',
          text: 'Issue a Disclaimer of Opinion on Year 2 solely because the ₹11.50 Cr error occurred in Year 1 rather than Year 2.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 710 ¶11 & SA 510 [Unresolved Prior Modification]',
      debriefExplanation:
        'By cross-checking EX-01 + EX-02 + EX-03, you uncover that the Year 1 qualification is UNRESOLVED in Year 2: unadjusted Opening Inventory (₹42.00 Cr vs ₹30.50 Cr) flows directly into Year 2 COGS (₹195.00 Cr vs ₹183.50 Cr), distorting Year 2 Draft PBT (₹46.00 Cr vs ₹57.50 Cr) by ₹11.50 Cr (5.00× OM). Under SA 710 ¶11, an unresolved prior modification affecting current figures mandates modifying the current-period Opinion (Qualified on Year 2), unlike resolved prior matters handled via OM under ¶13.',
    },

    {
      id: 'dec-restatement-audit',
      stage: 'testing',
      title: 'SA 710 ¶14 & ¶7 — Auditing Retrospective Year 1 Restatements (Note 7)',
      context:
        'In EX-04, CFO Ananya Rao changed Vindhya Tech Ltd.’s depreciation policy from WDV to SLM and restated Year 1 Depreciation from ₹18.40 Cr to ₹12.10 Cr (+₹6.30 Cr variance = 2.74× OM), but argued in EX-06 that because Year 1 was audited last year, the restated Year 1 column needs no audit procedures.',
      prompt:
        'What is the statutory auditor’s obligation regarding the restated ₹12.10 Cr Year 1 comparative figures under SA 710?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject shortcut: audit ₹6.30 Cr recalculation, Ind AS 8 restatement & Year 2 comparability.',
        },
        {
          id: 'opt-b',
          text: 'Accept CFO’s proposal and audit only Year 2 SLM depreciation (₹12.85 Cr), labeling the restated ₹12.10 Cr Year 1 column as "Management Restated — Unaudited".',
        },
        {
          id: 'opt-c',
          text: 'Prohibit retrospective restatement of Year 1 comparatives under SA 710 because prior-year signed figures may never be altered.',
        },
        {
          id: 'opt-d',
          text: 'Reissue a new Independent Auditor’s Report dated back to 19 May 2025 exclusively for the ₹6.30 Cr depreciation adjustment.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-04', 'ex-06'],
      standardReference: 'SA 710 ¶7 & ¶14 [Audit of Restated Comparatives]',
      debriefExplanation:
        'Whenever comparative figures are retrospectively restated due to an accounting policy change (WDV → SLM, +₹6.30 Cr profit variance), SA 710 ¶7 & ¶14 require the auditor to perform audit procedures to verify that the restated comparatives agree with the accounting policies applied in Year 2 and are properly computed and disclosed under Ind AS 8. Leaving ₹6.30 Cr (2.74× OM) unaudited risks materially misstated comparative trends.',
    },

    {
      id: 'dec-confrontation-vindhya-om',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO Ananya Rao on Prior Modification Disclosure',
      context:
        'In EX-06, CFO Ananya Rao challenges your team over prior-year modification disclosure rules for Vindhya Tech Ltd. (Corresponding Figures framework).',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Vindhya Tech Ltd.',
          statement:
            '“Even in scenarios where a prior-year Qualified Opinion doesn’t distort this year’s closing numbers—or where we sort out the Year 1 issue cleanly—dragging up last year’s Qualified Opinion in an Other Matter paragraph only confuses Year 2 investors. Under Corresponding Figures, isn’t your Opinion solely about Year 2, so Year 1’s history stays buried?”',
        },
      ],
      prompt:
        'How must the Engagement Partner counter CFO Ananya Rao’s argument under SA 710 ¶11 & ¶13?',
      options: [
        {
          id: 'opt-a',
          text: 'Unresolved errors distorting Year 2 modify Year 2 (¶11); resolved yet material ones need OM (¶13).',
        },
        {
          id: 'opt-b',
          text: 'Agree with CFO: under Corresponding Figures, since the Opinion refers only to Year 2, prior-year Qualified Opinions should never appear in Year 2’s report unless the whole company is insolvent.',
        },
        {
          id: 'opt-c',
          text: 'Always issue an Adverse Opinion in Year 2 whenever Year 1 carried a Qualified Opinion, regardless of whether opening balances were restated.',
        },
        {
          id: 'opt-d',
          text: 'Handle all prior-year qualifications inside Key Audit Matters instead of Basis for Qualified Opinion or Other Matter.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-06'],
      standardReference: 'SA 710 ¶11 & ¶13 [Prior Modification Treatment]',
      debriefExplanation:
        'Even under Corresponding Figures, prior modifications never simply vanish: (1) if unresolved and distorting Year 2 balances (like Vindhya Tech’s ₹11.50 Cr unadjusted opening stock inflating Year 2 COGS), SA 710 ¶11 mandates modifying the Year 2 Opinion itself; (2) where resolved or confined to Year 1 yet still relevant to comparability of Year 1 vs Year 2 figures, SA 710 ¶13 requires an Other Matter paragraph describing the prior modification.',
    },

    {
      id: 'dec-confrontation-kaveri-pred',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Kaveri Steel Predecessor Auditor Disclosure (Engagement Partner Suresh)',
      context:
        'Switching to Kaveri Steel Ltd. (Template B — Comparative Financial Statements, EX-05 & EX-06), management pushes back against referencing predecessor auditor Engagement Partner Suresh & Associates in the Year 2 report.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Group CFO — Kaveri Steel Board Liaison',
          statement:
            '“Kaveri Steel already recognized the full ₹62.00 Cr environmental liability in Year 2 opening reserves, and your firm verified Year 2 cleanly. Since Engagement Partner Suresh & Associates is no longer our auditor, naming them and highlighting their 18 May 2025 Adverse Opinion inside our Year 2 report creates unnecessary banking friction. Just drop their name and date!”',
        },
      ],
      prompt:
        'What is mandatory in Kaveri Steel Ltd.’s Year 2 Independent Auditor’s Report under SA 710 ¶13 & ¶17?',
      options: [
        {
          id: 'opt-a',
          text: 'Mandatory OM para: name Engagement Partner Suresh & Associates, Adverse Opinion, reasons & date (18 May 2025).',
        },
        {
          id: 'opt-b',
          text: 'Omit Engagement Partner Suresh & Associates’ name and Adverse Opinion since Kaveri Steel corrected the ₹62.00 Cr provision in Year 2 opening reserves.',
        },
        {
          id: 'opt-c',
          text: 'State only that "Year 1 was audited by another auditor" without disclosing the Adverse Opinion type or 18 May 2025 date.',
        },
        {
          id: 'opt-d',
          text: 'Sign a new Unmodified Opinion covering both Year 1 and Year 2 as Deshmukh & Associates without performing a Year 1 audit or naming Engagement Partner Suresh.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-05', 'ex-06'],
      standardReference: 'SA 710 ¶13 & ¶17 [Predecessor Auditor Audited Prior Period, VERIFY]',
      debriefExplanation:
        'Under SA 710 ¶13 & ¶17, when comparative financial statements were audited by a predecessor auditor, the successor auditor MUST state in an Other Matter paragraph: (i) that the prior-period FS were audited by a predecessor auditor (Engagement Partner Suresh & Associates), (ii) the type of opinion expressed (Adverse Opinion) and the reasons therefor (omitted ₹62.00 Cr environmental provision), and (iii) the date of that report (18 May 2025)—never suppressing a modified audit history.',
    },
  ],

  writtenQuestions: [
    {
      id: 'written-both-frameworks',
      title: 'Draft Audit Report Sections Under BOTH SA 710 Frameworks',
      prompt:
        'Draft compliant Independent Auditor’s Report extracts covering BOTH SA 710 frameworks: (1) CORRESPONDING FIGURES FRAMEWORK — Vindhya Tech Ltd. (Template A): Draft the Year 2 Qualified Opinion (referring ONLY to Year 2) and Basis for Qualified Opinion explaining the unresolved ₹11.50 Cr Year 1 stock overstatement flowing into Year 2 Opening Inventory/COGS (₹46.00 Cr vs ₹57.50 Cr PBT), plus a brief confirmation of the SA 710 ¶14 audit over the +₹6.30 Cr Note 7 depreciation restatement (and noting how SA 710 ¶13 OM would apply if a prior modification were resolved without current distortion); and (2) COMPARATIVE FINANCIAL STATEMENTS FRAMEWORK — Kaveri Steel Ltd. (Template B): Draft the Opinion (explicitly referencing EACH period presented) and mandatory Other Matter paragraph disclosing predecessor auditor Engagement Partner Suresh & Associates, their Adverse Opinion, reasons (omitted ₹62.00 Cr provision), and report date (18 May 2025).',
      guidanceNote:
        'Verify strict distinction in Opinion scope (Year 2 only vs Each Period presented), include reconciled figures (₹11.50 Cr, ₹46.00 Cr vs ₹57.50 Cr, ₹6.30 Cr, ₹62.00 Cr, 18 May 2025), and cite SA 710 ¶6, ¶11, ¶13, ¶14, and ¶17.',
      recommendedWords: '380–520 words',
      minWordCount: 266,
      modelAnswer: [
        'PART A — CORRESPONDING FIGURES FRAMEWORK: VINDHYA TECH LTD. (TEMPLATE A · SA 710 ¶6, ¶11 & ¶14)',
        'Qualified Opinion (Current Period Only): We have audited the financial statements of Vindhya Tech Ltd., which comprise the Balance Sheet as at 31 March 2026 (Year 2), the Statement of Profit and Loss, and Notes 1–42. In our opinion, except for the effects of the matter described in the Basis for Qualified Opinion section, the accompanying financial statements give a true and fair view of the state of affairs of the Company as at 31 March 2026 and its profit for the year then ended (corresponding Year 1 figures are presented solely in relation to Year 2 under SA 710 ¶6).',
        'Basis for Qualified Opinion (Unresolved Prior Modification — SA 710 ¶11): Our report dated 19 May 2025 on the Year 1 financial statements contained a Qualified Opinion because closing inventory of ₹42.00 Cr included ₹11.50 Cr of unsupported stock. Management carried the unadjusted ₹42.00 Cr balance into Year 2 Opening Inventory without prior-period restatement, overstating Year 2 Cost of Materials Consumed (₹195.00 Cr vs ₹183.50 Cr) and understating Year 2 Profit Before Tax by ₹11.50 Cr (₹46.00 Cr reported vs ₹57.50 Cr audited, 5.00× OM of ₹2.30 Cr). Even though Year 2 closing inventory (₹48.50 Cr) was verified cleanly, the unresolved misstatement directly affects Year 2 results and comparability, requiring modification of our Year 2 Opinion under SA 710 ¶11. (Note: Had the prior-period modification been resolved with no current-period numerical distortion while remaining relevant to comparability, SA 710 ¶13 would require an Other Matter disclosure; additionally, we audited the Note 7 retrospective WDV-to-SLM depreciation restatement of +₹6.30 Cr from ₹18.40 Cr to ₹12.10 Cr under SA 710 ¶14.)',
        'PART B — COMPARATIVE FINANCIAL STATEMENTS FRAMEWORK: KAVERI STEEL LTD. (TEMPLATE B · SA 710 ¶6, ¶13 & ¶17)',
        'Opinion (Referring to Each Period Presented): In our opinion, the accompanying financial statements as at and for the year ended 31 March 2026 (Year 2) give a true and fair view of the state of affairs and profit (₹54.00 Cr PBT) of Kaveri Steel Ltd. in accordance with Ind AS. As disclosed in Note 14, the Company recognized the previously omitted ₹62.00 Cr environmental remediation provision in Year 2 opening reserves.',
        'Other Matter — Predecessor Auditor (SA 710 ¶13 & ¶17): The standalone comparative financial statements of Kaveri Steel Ltd. for the year ended 31 March 2025 (Year 1, Notes 1–40) were audited by predecessor auditor Engagement Partner Suresh & Associates, Chartered Accountants, who expressed an Adverse Opinion dated 18 May 2025 because management had omitted ₹62.00 Cr of statutory environmental remediation liabilities under Ind AS 37. Our opinion on the current-period financial statements is not modified in respect of this matter.',
      ],
      keyTerms: [
        { term: 'Corresponding Figures', aliases: ['Template A', 'current period'], rubricPointId: 'rub-corr-scope', minOccurrences: 1 },
        { term: 'Comparative Financial Statements', aliases: ['Template B', 'each period'], rubricPointId: 'rub-structure', minOccurrences: 1 },
        { term: '11.50', aliases: ['₹11.50 Cr', 'Opening Inventory', 'COGS'], rubricPointId: 'rub-unresolved-mod', minOccurrences: 1 },
        { term: '57.50', aliases: ['46.00', '195.00', '183.50'], rubricPointId: 'rub-unresolved-mod', minOccurrences: 1 },
        { term: '6.30', aliases: ['₹6.30 Cr', '18.40', '12.10'], rubricPointId: 'rub-restatement-om-note', minOccurrences: 1 },
        { term: 'Engagement Partner Suresh', aliases: ['Suresh & Associates', 'Adverse Opinion'], rubricPointId: 'rub-pred-om', minOccurrences: 1 },
        { term: '18 May 2025', aliases: ['May 18'], rubricPointId: 'rub-pred-om', minOccurrences: 1 },
        { term: 'Other Matter', aliases: ['SA 710 ¶13', 'SA 710 ¶17'], rubricPointId: 'rub-pred-om', minOccurrences: 1 },
        { term: 'SA 710', aliases: ['SA 710 ¶11', 'SA 710 ¶14'], rubricPointId: 'rub-comp-scope', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-corr-scope',
          criterion: 'Part A — Corresponding Figures Opinion Scope (SA 710 ¶6)',
          detail:
            'Addresses Year 2 financial statements cleanly as the current period without issuing a separate Opinion on Year 1 standalone statements.',
          maxPoints: 5,
        },
        {
          id: 'rub-unresolved-mod',
          criterion: 'Part A — Unresolved ₹11.50 Cr Opening Stock Modification (SA 710 ¶11)',
          detail:
            'Modifies Year 2 Opinion (“except for”) and quantifies ₹11.50 Cr impact on Year 2 Opening Inventory, COGS (₹195.00 Cr vs ₹183.50 Cr), and PBT (₹46.00 Cr vs ₹57.50 Cr).',
          maxPoints: 5,
        },
        {
          id: 'rub-restatement-om-note',
          criterion: 'Part A — SA 710 ¶14 Restatement Audit & ¶13 Resolved OM Distinction',
          detail:
            'Confirms audit of +₹6.30 Cr Note 7 depreciation restatement (₹18.40 Cr → ₹12.10 Cr) and distinguishes ¶11 current modification vs ¶13 OM for resolved comparatives.',
          maxPoints: 5,
        },
        {
          id: 'rub-comp-scope',
          criterion: 'Part B — Comparative FS Framework Scope (Template B · SA 710 ¶6 & ¶15)',
          detail:
            'Distinguishes Template B full two-period presentation and expresses an Unmodified Opinion on Year 2 while clearly isolating Year 1 predecessor reporting.',
          maxPoints: 5,
        },
        {
          id: 'rub-pred-om',
          criterion: 'Part B — Mandatory Predecessor Auditor OM Elements (SA 710 ¶13 & ¶17)',
          detail:
            'Explicitly states predecessor firm Engagement Partner Suresh & Associates, Adverse Opinion type, ₹62.00 Cr environmental liability reason, and exact report date 18 May 2025.',
          maxPoints: 5,
        },
        {
          id: 'rub-structure',
          criterion: 'Statutory Clarity, Neutrality & Precision Across Both Reports',
          detail:
            'Maintains formal Indian audit reporting tone and zero confusion between Template A Corresponding Figures and Template B Comparative FS.',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'issue-framework-classifier',
      title: 'SA 710 ¶6 Framework Classification (Corresponding Figures vs Comparative FS)',
      summary:
        'Routed Template A (Vindhya Tech — Year 2-only Notes 1–42) to Corresponding Figures (Opinion refers to Year 2 only) and Template B (Kaveri Steel — dual full Notes 1–42 & 1–40) to Comparative Financial Statements (Opinion refers to each period).',
      provingExhibitIds: ['ex-01'],
      standardReference: 'SA 710 ¶6, ¶10 & ¶15',
      detectionDecisionIds: ['dec-framework-classifier'],
      detectionSampleIds: ['smp-tmpl-ab'],
    },
    {
      id: 'issue-unresolved-twist',
      title: 'Hidden Cross-Exhibit Twist: Unresolved ₹11.50 Cr Inventory Qualification in Year 2',
      summary:
        'Cross-checking EX-01, EX-02, and EX-03 exposed that Year 1’s ₹11.50 Cr stock error carried unadjusted into Year 2 Opening Inventory (₹42.00 Cr vs ₹30.50 Cr), inflating Year 2 COGS to ₹195.00 Cr and distorting Year 2 PBT by 25.00% (₹46.00 Cr vs ₹57.50 Cr; 5.00× OM)—mandating a Qualified Opinion on Year 2 under SA 710 ¶11 even though Year 2 closing stock counted cleanly.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 710 ¶11 & ¶13',
      detectionDecisionIds: ['dec-unresolved-opening', 'dec-confrontation-vindhya-om'],
      detectionCalculationIds: ['calc-sa710-y2-pbt-distortion-pct', 'calc-sa710-y2-true-pbt'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      detectionSampleIds: ['smp-y1-qual', 'smp-y2-cogs'],
    },
    {
      id: 'issue-restatement-audit',
      title: 'Mandatory Audit of Retrospective Depreciation Restatement (+₹6.30 Cr)',
      summary:
        'Rejected leaving Vindhya Tech’s Note 7 WDV-to-SLM Year 1 restatement (₹18.40 Cr → ₹12.10 Cr; +₹6.30 Cr = 2.74× OM) unaudited, enforcing SA 710 ¶14 & ¶7 verification.',
      provingExhibitIds: ['ex-04', 'ex-06'],
      standardReference: 'SA 710 ¶7, ¶14 & Ind AS 8',
      detectionDecisionIds: ['dec-restatement-audit'],
      detectionCalculationIds: ['calc-sa710-dep-variance'],
      detectionSampleIds: ['smp-note7-dep'],
    },
    {
      id: 'issue-predecessor-om',
      title: 'Predecessor Auditor OM Disclosure on Kaveri Steel (Engagement Partner Suresh, Adverse, 18 May 2025)',
      summary:
        'Enforced mandatory Other Matter disclosure in Kaveri Steel’s Year 2 report naming predecessor firm Engagement Partner Suresh & Associates, their Adverse Opinion, the ₹62.00 Cr omitted environmental reserve reason, and the exact report date (18 May 2025).',
      provingExhibitIds: ['ex-05', 'ex-06'],
      standardReference: 'SA 710 ¶13 & ¶17',
      detectionDecisionIds: ['dec-confrontation-kaveri-pred'],
      detectionSampleIds: ['smp-kaveri-pred'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-sa710-1',
      question:
        'Contrast the auditor’s reporting duty when a prior-period Qualified Opinion is (a) UNRESOLVED and distorts Year 2 Opening Inventory/COGS, versus (b) RESOLVED cleanly yet still relevant to comparative comparability.',
      standardReference: 'SA 710 ¶11 & ¶13',
      suggestedAnswer:
        'Under SA 710 ¶11, if the prior-period modification remains unresolved (such as Vindhya Tech’s ₹11.50 Cr unadjusted opening stock distorting Year 2 COGS and PBT), the auditor MUST modify the current-period Opinion (Qualified or Adverse on Year 2). Under SA 710 ¶13, if the matter is resolved for Year 2 numbers (or cannot distort Year 2 balances) yet remains material/relevant to users’ understanding of comparative figures, the auditor issues an Unmodified Opinion on Year 2 and highlights the prior modification in an Other Matter paragraph.',
    },
    {
      id: 'fq-sa710-2',
      question:
        'Under SA 710 ¶14 & ¶7, what three assertions must an auditor verify when management restates Year 1 comparative figures following a retrospective change from WDV to SLM depreciation?',
      standardReference: 'SA 710 ¶7, ¶14 & Ind AS 8',
      suggestedAnswer:
        'The auditor must verify that: (1) the restated accounting policies reflected in the comparative information (Year 1 SLM ₹12.10 Cr) are consistent with those applied in the current period (Year 2 SLM ₹12.85 Cr); (2) the +₹6.30 Cr restatement adjustment is mathematically accurate, supported by fixed-asset register lives, and compliant with Ind AS 8; and (3) the prior-period restatement is adequately disclosed in the notes.',
    },
    {
      id: 'fq-sa710-3',
      question:
        'Under SA 710 ¶17 (and SA 710 ¶13), what four mandatory items must appear in an Other Matter paragraph when prior-period financial statements were audited by a predecessor auditor?',
      standardReference: 'SA 710 ¶13 & ¶17',
      suggestedAnswer:
        'The Other Matter paragraph must state: (1) that the financial statements of the prior period were audited by a predecessor auditor (e.g., Engagement Partner Suresh & Associates); (2) the type of opinion expressed by the predecessor auditor (e.g., Adverse Opinion); (3) if the opinion was modified, the reasons therefor (omitted ₹62.00 Cr environmental provision); and (4) the date of that report (18 May 2025).',
    },
  ],
};
