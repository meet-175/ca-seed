import type { InterCaseDefinition } from './types';

export const CORE_SA300_CASE: InterCaseDefinition = {
  id: 'core-sa300',
  clientId: 'sa300',
  caseCode: 'INT-SA300-STR',
  mode: 'inter',
  title: 'SA 300 — The Strategy Board',
  subtitle:
    'Overall Audit Strategy, Risk-Based Hour Allocation, Qualitative Risk Screening & Audit Programme Design',
  auditType:
    'Statutory Audit Planning, Strategy & Resource Allocation Case (SA 300)',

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
      title: 'Quick Concept Refresher — SA 300 (Planning an Audit of Financial Statements)',
      penaltyPoints: 3,
      summary:
        'A CA Intermediate recap on establishing the Overall Audit Strategy, developing the Audit Plan / Programme, risk-based resource allocation, and revising plans as evidence unfolds.',
      keyPoints: [
        'Overall Audit Strategy (SA 300): Sets the scope, timing, and direction of the audit and guides development of the more detailed audit plan—determining WHAT resources to deploy (experienced teams, specialists, hours) to high-risk vs. low-risk areas.',
        'Audit Plan / Audit Programme (SA 300): More detailed than the strategy; specifies the exact Nature, Timing, and Extent (NTE) of risk assessment procedures and further audit procedures at the assertion level.',
        'Risk-Weighted Allocation (No Flat Splits): Dividing audit hours equally across accounts ignores assessed risk of material misstatement, starving high-risk areas (e.g., Revenue cut-off, multi-site Inventory) while over-auditing routine automated areas (e.g., stable Payroll or minimal-addition PPE).',
        'Quantitative vs. Qualitative Risk (SA 300 & SA 320): A low recorded Trial Balance figure does NOT guarantee low audit risk—understated liabilities or provisions can look small on the face of the ledger yet conceal material unrecorded obligations.',
        'Continuous Process: Planning is NOT a discrete phase completed before fieldwork; the auditor must update and change the overall audit strategy and audit plan whenever new conditions or contradictory evidence emerge.',
      ],
      references: [
        'SA 300 — Planning an Audit of Financial Statements',
        'SA 315 — Identifying and Assessing the Risks of Material Misstatement',
        'SA 320 — Materiality in Planning and Performing an Audit',
        'SA 240 — Auditor’s Responsibilities Relating to Fraud (Presumed Revenue Risk)',
        'SA 501 — Audit Evidence — Specific Considerations (Inventory Attendance)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate staff social events and routine rainwater tank cleaning from the Trial Balance, Prior-Year File, Industry/Operations Note, and Engagement Emails.',
        level2:
          'Do not judge account risk solely from the rupee balance on the Trial Balance (EX-01)—cross-check prior-year process changes (EX-02) against Q4 regulatory/operations records (EX-03).',
        level3:
          'Flag EX-01 (Trial Balance), EX-02 (Prior-Year File), EX-03 (Industry & Operations Note), and EX-04 (Strategy Correspondence). Leave EX-05 (Sports Day) and EX-06 (Rainwater Tank Cleaning) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Materiality from Draft PBT in EX-01, and evaluate every Trial Balance line across EX-01, EX-02, and EX-03—even lines carrying small book balances.',
        level2:
          'Look closely at GL-2140 (₹0.30 Cr) in EX-01, the October 2025 operational change in EX-02, and Tank Yard B’s closing tonnage & notice in EX-03.',
        level3:
          'OM = 5% × ₹20.00 Cr = ₹1.00 Cr. High-Risk areas include Revenue (₹220.00 Cr), Inventory (₹48.00 Cr), AND GL-2140 (₹0.30 Cr book balance hiding unrecorded H2 sludge disposal + penalty); keep Payroll and PPE lean.',
      },
      testing: {
        level1:
          'Calculate the total required environmental remediation obligation from EX-03 (closing sludge × per-tonne cost + statutory notice) and deduct what EX-01 already booked.',
        level2:
          '200 MT × ₹45,000/MT = ₹0.90 Cr disposal cost, plus ₹0.60 Cr Notice SPCB-N-2026-88 penalty = ₹1.50 Cr gross obligation; compare against ₹0.30 Cr recorded in GL-2140.',
        level3:
          'Unrecorded obligation = ₹1.50 Cr − ₹0.30 Cr = ₹1.20 Cr (> ₹1.00 Cr OM). Adjusted PBT = ₹20.00 Cr − ₹1.20 Cr = ₹18.80 Cr. Allocate ~86 hrs across Revenue/Inventory/GL-2140 and ~14 hrs combined to Payroll & PPE.',
      },
      confrontation: {
        level1:
          'An understated liability looks small precisely because management omitted it—so low book value never exempts a risk-flagged account from audit hours.',
        level2:
          'Distinguish Overall Audit Strategy (scope/timing/direction/resource deployment) from Audit Programme (specific NTE procedures), and apply SA 300 continuous updating.',
        level3:
          'Reject skipping GL-2140 despite its ₹0.30 Cr book figure (since ₹1.20 Cr omission > ₹1.00 Cr OM), and allocate dedicated strategy hours plus specific Tank Yard B & SPCB notice testing in the audit programme.',
      },
      'written-report': {
        level1:
          'Structure your response into two crisp parts: (1) Overall Audit Strategy (100-hr risk-weighted deployment), and (2) Specific Audit Programme (NTE procedures for high- and low-risk areas).',
        level2:
          'Show why the flat 25/25/25/25 split fails, justify hours across Revenue, Inventory, GL-2140, Payroll & PPE, and detail exact procedures for Tank Yard B / Notice SPCB-N-2026-88.',
        level3:
          'Include exact figures: ₹1.00 Cr OM, 100 hrs reallocated (~38h Revenue, ~36h Inventory, ~12h GL-2140, ~7h Payroll, ~7h PPE), and ₹1.20 Cr GL-2140 understatement reducing PBT from ₹20.00 Cr to ₹18.80 Cr.',
      },
    },
  },

  briefing: {
    clientName: 'Vindhya Manufacturing Ltd.',
    entityProfile:
      'Fictional Precision Automotive Forging Manufacturer · ₹220.00 Cr Revenue · ₹20.00 Cr Draft PBT · 4 Warehouses · Nashik',
    roleTitle: 'Planning & Strategy Senior — Statutory Engagement Desk (SA 300)',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 300 — Planning an Audit of Financial Statements',
      'SA 315 — Identifying and Assessing the Risks of Material Misstatement',
      'SA 320 — Materiality in Planning and Performing an Audit',
      'SA 240 — Auditor’s Responsibilities Relating to Fraud (Presumed Revenue Risk)',
      'SA 501 — Audit Evidence — Specific Considerations for Selected Items',
    ],
    background: [
      'Your firm is planning the FY 2025–26 statutory audit of Vindhya Manufacturing Ltd., a fictional automotive forging company reporting ₹220.00 Cr Revenue, ₹20.00 Cr Draft Profit Before Tax (PBT), ₹48.00 Cr Inventories, and ₹64.00 Cr Property, Plant & Equipment under a strict 100-hour audit budget.',
      'A junior associate proposed an equal 25 / 25 / 25 / 25 hour split across Revenue, Inventory, Payroll, and Fixed Assets, allocating zero hours to minor reserve accounts on the ground that they appear immaterial on the Trial Balance.',
      'Your engagement binder contains the FY 2025–26 Trial Balance Extract (EX-01), Prior-Year Audit File & Walkthrough Notes (EX-02), the Automotive Industry & Operations Note (EX-03), Engagement Correspondence (EX-04), and two routine plant admin documents.',
      'Examine every exhibit closely, reconcile balances and operational metrics across files, build a defensible risk-based allocation of the 100-hour budget, and draft the revised SA 300 Overall Audit Strategy & Audit Programme.',
    ],
    objectives: [
      'Filter substantive Trial Balance, Prior-Year, Industry, and Planning correspondence from routine plant admin memos.',
      'Reconcile Trial Balance movements against prior-year walkthroughs and current-year industry/operational developments to spot hidden risk concentrations.',
      'Compute Overall Materiality and quantify any unrecorded obligations affecting Draft PBT.',
      'Replace equal hour-splitting with a risk-weighted 100-hour SA 300 Audit Strategy and concrete NTE Audit Programme.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue / Draft PBT',
        value: '₹220.00 / ₹20.00 Cr',
        sublabel: 'Expenses ₹200.00 Cr (PY PBT ₹10.25 Cr)',
      },
      {
        label: 'Inventory / PPE',
        value: '₹48.00 / ₹64.00 Cr',
        sublabel: 'Inv +54.8% YoY; PPE Additions ₹1.80 Cr',
      },
      {
        label: 'Fixed Audit Budget',
        value: '100 Hours',
        sublabel: 'Partner Review Cap (SA 300)',
      },
      {
        label: 'Planning Materiality Rule',
        value: '5% of Draft PBT',
        sublabel: 'Engagement Benchmark (SA 320)',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Iyer (Partner): "SA 300 forbids mechanical 25/25/25/25 time splits—and never assume a small Trial Balance line equals low audit risk without checking how the business changed this year."',
  },

  exhibits: [
    {
      id: 'sa300-ex-01',
      code: 'EX-01',
      title: 'Draft Trial Balance Extract & Year-on-Year Movement Schedule (31 March 2026)',
      category: 'Trial Balance',
      date: '08 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles FY 2025–26 Draft PBT of ₹20.00 Cr (₹220.00 Cr Revenue − ₹200.00 Cr Total Expenses) and displays line-item movements—highlighting rapid growth in Revenue (+25.7%) and Inventory (+54.8%), steady Payroll/PPE, and a tiny ₹0.30 Cr closing balance in GL-2140.',
      summary:
        'Audited FY 2024–25 comparatives alongside FY 2025–26 Draft Trial Balance figures across major P&L and Balance Sheet accounts.',
      unitNote:
        'Amounts in ₹ Crore. Draft P&L reconciles cleanly: Revenue ₹220.00 Cr − Total Expenses ₹200.00 Cr (142.00 + 34.00 + 23.70 + 0.30) = Draft PBT ₹20.00 Cr.',
      columns: [
        { key: 'glCode', label: 'GL Code', type: 'text' },
        { key: 'account', label: 'Financial Statement Area', type: 'text', filterable: true },
        { key: 'fy25Cr', label: 'FY25 Audited (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'fy26Cr', label: 'FY26 Draft (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'changeNote', label: 'YoY Movement / Associate Note', type: 'text' },
      ],
      rows: [
        {
          glCode: 'GL-4001',
          account: 'Revenue from Operations (P&L)',
          fy25Cr: 175.0,
          fy26Cr: 220.0,
          changeNote: '+25.7% YoY; heavy March 2026 Q4 billings',
        },
        {
          glCode: 'GL-5100',
          account: 'Cost of Materials & Mfg Consumed (P&L)',
          fy25Cr: 114.0,
          fy26Cr: 142.0,
          changeNote: '+24.6% YoY; tracks production volume',
        },
        {
          glCode: 'GL-5200',
          account: 'Employee Benefits & Payroll Expense (P&L)',
          fy25Cr: 32.5,
          fy26Cr: 34.0,
          changeNote: '+4.6% annual increment; biometric payroll',
        },
        {
          glCode: 'GL-5400',
          account: 'Depreciation & Other Operating Overheads (P&L)',
          fy25Cr: 18.0,
          fy26Cr: 23.7,
          changeNote: 'Includes routine admin & factory utilities',
        },
        {
          glCode: 'GL-2140',
          account: 'Warranty & Environmental Remediation Reserve (BS/P&L)',
          fy25Cr: 0.25,
          fy26Cr: 0.3,
          changeNote: 'Small ₹0.30 Cr balance; 0 hrs budgeted by associate',
        },
        {
          glCode: 'GL-1200',
          account: 'Closing Inventories — 4 Warehouses (BS)',
          fy25Cr: 31.0,
          fy26Cr: 48.0,
          changeNote: '+54.8% YoY buildup across forgings & billets',
        },
        {
          glCode: 'GL-1300',
          account: 'Trade Receivables (BS)',
          fy25Cr: 29.0,
          fy26Cr: 42.0,
          changeNote: '+44.8% YoY; receivable days rose sharply in Q4',
        },
        {
          glCode: 'GL-1100',
          account: 'Property, Plant & Equipment — Net Block (BS)',
          fy25Cr: 66.2,
          fy26Cr: 64.0,
          changeNote: 'Routine ₹1.80 Cr capex minus ₹4.00 Cr SLM depreciation',
        },
      ],
      footnote:
        'Check P&L Totals: Revenue ₹220.00 Cr − (142.00 + 34.00 + 23.70 + 0.30) = ₹20.00 Cr Draft PBT (vs. FY25 Audited PBT ₹10.25 Cr).',
    },
    {
      id: 'sa300-ex-02',
      code: 'EX-02',
      title: 'Prior-Year Audit File Extract & Permanent Control Walkthroughs (FY 2024–25)',
      category: 'Prior-Year Audit File',
      date: '15 May 2025 (Updated Oct 2025)',
      kind: 'document',
      issuer: 'Engagement Archive — Deshmukh & Associates',
      referenceNo: 'PY-WP-VML-25',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents clean automated controls in Payroll (0/30 deviations) and low complexity in PPE (routine replacements only), explains prior-year 100-hour strategy, and records an October 2025 operational update: Vindhya launched an Acid-Pickling Alloy Forging line storing hazardous sludge in Tank Yard B under statutory Consent-to-Operate rules.',
      summary:
        'Summary of FY 2024–25 audit conclusions, control reliance status, and permanent file operational updates recorded mid-year.',
      sections: [
        {
          heading: '1. Prior-Year Strategy & Control Environment Conclusions (FY 2024–25)',
          paragraphs: [
            'Prior-Year 100-Hour Allocation: Revenue & Receivables 38 hrs | Inventory & Physical Count 38 hrs | Payroll 10 hrs | PPE 12 hrs | Reserves & Contingencies 2 hrs. Unmodified Opinion issued.',
            'Payroll & HR Controls: Biometric attendance integrated cleanly with ERP payroll across 320 permanent employees; 0/30 sample exceptions; monthly reconciliations approved by HR Director. Control reliance maintained.',
            'Property, Plant & Equipment (PPE): Existing forging presses remain mid-life with no major expansion capex; FY 2025–26 additions represent routine tool-room replacements (₹1.80 Cr), verified cleanly via straight-line depreciation schedules.',
          ],
        },
        {
          heading: '2. Permanent File Operational Update (October 2025 Note)',
          paragraphs: [
            'In October 2025 (H2 FY 2025–26), Vindhya commissioned a specialized Acid-Pickling Alloy Forging process for export shafts. Under FY 2024–25 operations, no acid-pickling sludge existed, so GL-2140 covered only routine minor product warranties (₹0.25 Cr).',
            'Consent-to-Operate Condition: All spent acid-pickling sludge generated by the new line must be held in sealed Tank Yard B and periodically neutralized by an authorised hazardous-waste processor based on actual year-end closing tonnage.',
          ],
        },
      ],
    },
    {
      id: 'sa300-ex-03',
      code: 'EX-03',
      title: 'Automotive Forging Industry Note, Q4 Commercial Brief & Environmental Yard Log',
      category: 'Industry & Operations Note',
      date: '04 April 2026',
      kind: 'document',
      issuer: 'Manufacturing Sector Desk & Vindhya Plant Safety Register',
      referenceNo: 'IND-AUTO-2026-Q4',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes external/industry risk indicators across three areas: (1) Q4 OEM destocking creating acute bill-and-hold/cut-off fraud risk in Revenue; (2) alloy billet price volatility across 4 inventory yards; and (3) Tank Yard B holding 200 MT of untreated acid sludge at ₹45,000/MT disposal cost (= ₹0.90 Cr) PLUS Notice SPCB-N-2026-88 imposing ₹0.60 Cr fixed penalty (> 100 MT threshold).',
      summary:
        'Q4 sector intelligence brief paired with year-end factory yard storage & statutory compliance inspection records.',
      sections: [
        {
          heading: '1. Industry Market & Channel Dynamics (Revenue & Inventory Risks)',
          paragraphs: [
            'Commercial Vehicle OEM Slowdown: Several western-region OEM buyers deferred Q4 off-take until April 2026. Forging suppliers pushing quarter-end volumes face heightened cut-off risk (pre-dispatch invoicing / side letters) and receivable collection stretch—consistent with EX-01’s +44.8% jump in Debtors.',
            'Raw Material Volatility & Multi-Site Inventory: Nickel-chrome alloy billet prices dropped 14% in February 2026, raising NRV write-down risk across Vindhya’s 4 decentralised warehouses (closing stock ₹48.00 Cr, up 54.8%).',
          ],
        },
        {
          heading: '2. Hazardous Acid-Sludge Benchmarks & Plant Tank Yard B Register (31 March 2026)',
          paragraphs: [
            'Industry Disposal Cost Benchmark: Authorised third-party neutralisation and secure landfilling of spent acid-pickling sludge averages ₹45,000 per Metric Tonne (MT) across regional TSDF operators [Industry Note].',
            'Plant Safety & SPCB Compliance Log (31 March 2026): Tank Yard B physically holds 200 MT of untreated acid-pickling sludge generated between October 2025 and March 2026 (zero batches cleared prior to year-end). Furthermore, Regional Notice SPCB-N-2026-88 dated 29 March 2026 levied a confirmed, non-appealable statutory rectification fee of ₹0.60 Cr because un-neutralised onsite sludge exceeded the 100 MT storage cap at fiscal close, directing full clearance of all 200 MT.',
          ],
        },
      ],
    },
    {
      id: 'sa300-ex-04',
      code: 'EX-04',
      title: 'Email Chain: Associate’s Flat 100-Hour Plan & CFO Resistance on Scope',
      category: 'Engagement Correspondence',
      date: '09 April 2026',
      kind: 'email',
      subject: 'Vindhya Mfg FY 2025–26 Audit Strategy — 100-Hour Allocation & Reserve Scope',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents the junior associate’s flawed equal 25/25/25/25 split (ignoring high vs. low risk) and CFO Devendra Kulkarni’s demand to allocate zero hours to GL-2140 purely because its ₹0.30 Cr Trial Balance value looks minor.',
      summary:
        'Pre-fieldwork planning correspondence between Audit Associate, CFO Devendra Kulkarni, and Partner Engagement Partner Meera Iyer.',
      thread: [
        {
          id: 'sa300-em-1',
          from: 'Audit Associate <associate@deshmukhca.example>',
          to: 'Planning Senior <planning.senior@deshmukhca.example>',
          timestamp: '09 April 2026 · 09:30 AM',
          body: [
            'Hi Senior,',
            'To keep our 100-hour budget neat and fair across teams, I drafted a flat split: 25 hrs Revenue, 25 hrs Inventory, 25 hrs Payroll, and 25 hrs Fixed Assets (PPE).',
            'Since GL-2140 (Warranty & Environmental Reserve) sits at only ₹0.30 Cr on the Trial Balance—well below 5% Draft PBT Overall Materiality (₹1.00 Cr)—I planned 0 hours for it.',
          ],
        },
        {
          id: 'sa300-em-2',
          from: 'Devendra Kulkarni <cfo@vindhyamfg.example>',
          to: 'Engagement Partner Meera Iyer <meera.iyer@deshmukhca.example>',
          timestamp: '09 April 2026 · 10:15 AM',
          body: [
            'Dear Meera,',
            'Your associate’s uniform 25-hour allocation across the four big accounts looks orderly and practical. Please also ensure your team avoids spending audit hours on minor reserve accounts like GL-2140—the closing ledger balance is only ₹0.30 Cr, clearly below your ₹1.00 Cr materiality threshold, and we want fieldwork completed within your 100-hour budget.',
          ],
        },
      ],
    },
    {
      id: 'sa300-ex-05',
      code: 'EX-05',
      title: 'Nashik Plant Annual Sports Day & Flag-Hoisting Welfare Circular',
      category: 'Routine Admin Circular',
      date: '26 January 2026',
      kind: 'document',
      issuer: 'HR & Staff Welfare Committee — Vindhya Manufacturing Ltd.',
      referenceNo: 'VML-HR-WEL-26',
      isKeyEvidence: false,
      evidenceRationale:
        'Administrative distractor: records ₹0.014 Cr (₹1.40 Lakhs, below ₹0.05 Cr CTT) spent on annual Republic Day & employee cricket tournament refreshments cleanly expensed inside Overheads.',
      summary:
        'Internal staff welfare memo summarizing January 2026 employee sports event costs.',
      sections: [
        {
          heading: 'Event Expense Closure',
          paragraphs: [
            'Total expenditure of ₹0.014 Cr (₹1.40 Lakhs) toward employee cricket kits, tents, and refreshments on 26 January 2026 was approved by HR and posted within GL-5400 Overheads.',
          ],
        },
      ],
    },
    {
      id: 'sa300-ex-06',
      code: 'EX-06',
      title: 'Factory Roof Rainwater Harvesting Tank Cleaning & Utility Register',
      category: 'Routine Facility Log',
      date: '19 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Operational distractor: confirms ₹0.012 Cr (₹1.20 Lakhs, below ₹0.05 Cr CTT) routine annual rainwater-cistern desilting with zero environmental non-compliance or inventory overlap.',
      summary:
        'Routine plant maintenance vendor schedule for rooftop rainwater cisterns.',
      unitNote: 'Amounts in ₹ Crore. Total Q4 facility cleaning = ₹0.012 Cr (< CTT ₹0.05 Cr).',
      columns: [
        { key: 'workOrder', label: 'Work Order', type: 'text' },
        { key: 'vendor', label: 'Contractor', type: 'text', filterable: true },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'remark', label: 'Status', type: 'text' },
      ],
      rows: [
        {
          workOrder: 'FAC-112',
          vendor: 'Godavari Aqua Maintenance',
          amountCr: 0.012,
          remark: 'Rooftop rainwater tank cleaned; NEFT cleared cleanly within GL-5400',
        },
      ],
      footnote: 'Zero link to hazardous acid-pickling sludge or Tank Yard B.',
    },
  ],

  calculations: [
    {
      id: 'sa300-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Materiality (5% of Draft PBT)',
      prompt:
        'Using the reconciled Trial Balance figures in EX-01 and the engagement benchmark in EX-04 (5% of Draft PBT), compute Overall Materiality for Vindhya Manufacturing Ltd.’s FY 2025–26 audit.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 1.00).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.0,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['sa300-ex-01', 'sa300-ex-04'],
      solutionSteps:
        'Draft PBT (EX-01) = ₹220.00 Cr Revenue − ₹200.00 Cr Total Expenses (142.00 + 34.00 + 23.70 + 0.30) = ₹20.00 Cr. Applying the engagement benchmark of 5% × ₹20.00 Cr = ₹1.00 Cr Overall Materiality (with PM = ₹0.75 Cr and CTT = ₹0.05 Cr).',
      hints: {
        level1: 'Check Draft PBT in EX-01 footnote and apply the 5% benchmark noted in EX-04.',
        level2: 'Overall Materiality = 5% × Draft PBT.',
        level3: '0.05 × ₹20.00 Cr = ₹1.00 Cr.',
      },
    },
    {
      id: 'sa300-calc-02',
      stage: 'testing',
      title: 'Unrecorded Shortfall in Reserve Account GL-2140',
      prompt:
        'Cross-check EX-01 (recorded GL-2140 balance), EX-02 (H2 process change), and EX-03 (Tank Yard B closing tonnage, disposal cost rate, and Notice SPCB-N-2026-88) to compute the net unrecorded obligation at 31 March 2026.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.2,
      tolerance: 0.03,
      weight: 1,
      referenceExhibitIds: ['sa300-ex-01', 'sa300-ex-02', 'sa300-ex-03'],
      solutionSteps:
        'In EX-03, Tank Yard B holds 200 MT of untreated acid-pickling sludge × ₹45,000/MT disposal rate = ₹0.90 Cr clearing cost, PLUS ₹0.60 Cr confirmed non-appealable fee under Notice SPCB-N-2026-88 = ₹1.50 Cr gross obligation. Deducting ₹0.30 Cr recorded in GL-2140 (EX-01) leaves an unrecorded shortfall of ₹1.20 Cr (> ₹1.00 Cr OM).',
      hints: {
        level1: 'Read EX-03 Section 2 for closing sludge tonnage, per-MT disposal rate, and the SPCB notice fee.',
        level2: 'Gross Obligation = (200 MT × ₹45,000) + ₹0.60 Cr; then subtract the balance already booked in GL-2140 (EX-01).',
        level3: '₹0.90 Cr + ₹0.60 Cr = ₹1.50 Cr gross minus ₹0.30 Cr booked = ₹1.20 Cr unrecorded.',
      },
    },
    {
      id: 'sa300-calc-03',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax (After Reserve Adjustment)',
      prompt:
        'Using Draft PBT from EX-01 and the net unrecorded obligation computed above, calculate Vindhya Manufacturing Ltd.’s Adjusted Profit Before Tax for FY 2025–26.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 18.8,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['sa300-ex-01', 'sa300-ex-03'],
      solutionSteps:
        'Draft PBT (EX-01) = ₹20.00 Cr minus ₹1.20 Cr omitted reserve expense = ₹18.80 Cr Adjusted PBT (an error exceeding 1.20× Overall Materiality).',
      hints: {
        level1: 'Deduct the newly quantified unrecorded obligation from Draft PBT in EX-01.',
        level2: 'Adjusted PBT = Draft PBT − Unrecorded GL-2140 Obligation.',
        level3: '₹20.00 Cr − ₹1.20 Cr = ₹18.80 Cr.',
      },
    },
  ],

  decisions: [
    {
      id: 'sa300-dec-01',
      stage: 'risk-materiality',
      title: 'Risk Assessment Across Trial Balance Accounts (Quantitative vs. Qualitative Risk)',
      context:
        'You have examined the Trial Balance (EX-01), Prior-Year File (EX-02), and Industry & Operations Note (EX-03). Now classify risk prior to assigning audit hours.',
      prompt:
        'Which risk classification accurately reflects SA 300 and SA 315 across Vindhya’s Trial Balance?',
      options: [
        {
          id: 'opt-a',
          text: 'High Risk covers Revenue (Q4 cut-off), Inventory (+54.8%, billet drop), and GL-2140 (₹0.30 Cr hiding H2 sludge/SPCB); Payroll & PPE stay Low Risk.',
        },
        {
          id: 'opt-b',
          text: 'High Risk covers Revenue (₹220 Cr) and PPE (₹64 Cr) as largest lines, while GL-2140 (₹0.30 Cr) and Inventory stay Low Risk.',
        },
        {
          id: 'opt-c',
          text: 'All four core accounts (Revenue, Inventory, Payroll, and PPE) carry equal Medium-High Risk requiring uniform 25-hour testing splits, whereas GL-2140 is excluded from scope because ₹0.30 Cr lies below Overall Materiality.',
        },
        {
          id: 'opt-d',
          text: 'Payroll (₹34.00 Cr) and PPE (₹64.00 Cr) carry the highest fraud risk because biometric employee counts and straight-line depreciation require heavy recalculation, whereas GL-2140 and Q4 Revenue are routine items.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa300-ex-01', 'sa300-ex-02', 'sa300-ex-03'],
      weight: 1.5,
      standardReference: 'SA 300 & SA 315 (Risk of Material Misstatement)',
      debriefExplanation:
        'Cross-checking EX-01, EX-02, and EX-03 proves that (1) Revenue carries presumed fraud/cut-off risk (+25.7% YoY, Q4 OEM slowdown); (2) Inventory carries valuation/existence risk (+54.8% across 4 sites, −14% alloy price drop); (3) low-value GL-2140 (₹0.30 Cr) carries High Risk due to H2 acid-pickling sludge & Notice SPCB-N-2026-88; and (4) Payroll & PPE stay Low Risk.',
      hints: {
        level1: 'Do not judge risk purely by rupee magnitude on EX-01—check EX-02 and EX-03 for operational/regulatory changes.',
        level2: 'An understated reserve looks tiny on the Trial Balance until you check Tank Yard B (200 MT) and Notice SPCB-N-2026-88 in EX-03.',
        level3: 'Select the option classifying Revenue, Inventory, AND GL-2140 as High Risk while keeping Payroll and PPE Low Risk.',
      },
    },
    {
      id: 'sa300-dec-02',
      stage: 'testing',
      title: 'Revising the 100-Hour Overall Audit Strategy Allocation (SA 300)',
      context:
        'The Junior Associate proposed a flat 25 / 25 / 25 / 25 hour split (EX-04) with 0 hours on GL-2140. Reallocate the exact 100-hour budget proportionally to assessed risk.',
      prompt:
        'Which 100-hour resource budget best fulfills SA 300 Overall Audit Strategy requirements?',
      options: [
        {
          id: 'opt-a',
          text: 'Revenue & Cut-Off: 38 hrs | Inventory & NRV/SA 501: 36 hrs | Environmental Reserve (GL-2140): 12 hrs | Payroll Controls: 7 hrs | Fixed Assets (PPE): 7 hrs — directing 86% of effort to High-Risk areas while keeping Low-Risk areas lean.',
        },
        {
          id: 'opt-b',
          text: 'Revenue & Receivables: 25 hrs | Inventory & Valuation: 25 hrs | Payroll & Staff Costs: 25 hrs | Fixed Assets (PPE): 25 hrs | Environmental Reserve (GL-2140): 0 hrs — maintaining an equal allocation across all four primary schedules.',
        },
        {
          id: 'opt-c',
          text: 'Revenue & Receivables: 20 hrs | Inventory & Valuation: 20 hrs | Payroll & Staff Costs: 30 hrs | Fixed Assets (PPE): 30 hrs | Environmental Reserve (GL-2140): 0 hrs — prioritising PPE gross block & monthly biometric attendance rolls.',
        },
        {
          id: 'opt-d',
          text: 'Revenue & Receivables: 48 hrs | Inventory & Valuation: 48 hrs | Payroll & Staff Costs: 2 hrs | Fixed Assets (PPE): 2 hrs | Environmental Reserve (GL-2140): 0 hrs — focusing entirely on top-line sales and ignoring Tank Yard B completely.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa300-ex-01', 'sa300-ex-02', 'sa300-ex-03', 'sa300-ex-04'],
      weight: 1,
      standardReference: 'SA 300 (Overall Audit Strategy — Resource Deployment)',
      debriefExplanation:
        'Under SA 300, the Overall Audit Strategy directs senior/experienced resources and the bulk of audit hours toward high-risk areas (38h Revenue + 36h Inventory + 12h GL-2140 = 86h) while avoiding over-auditing low-risk areas (7h Payroll + 7h PPE = 14h).',
      hints: {
        level1: 'Reject any flat 25/25/25/25 split and any budget leaving 0 hours for GL-2140 after discovering the ₹1.20 Cr omission.',
        level2: 'High-risk Revenue, Inventory, and GL-2140 should absorb roughly 80–90% of hours, leaving ~5–10 hours each for low-risk Payroll and PPE.',
        level3: 'Select 38h Revenue / 36h Inventory / 12h GL-2140 / 7h Payroll / 7h PPE (total = 100 hrs).',
      },
    },
    {
      id: 'sa300-dec-03',
      stage: 'confrontation',
      title: 'CFO Demand to Exclude GL-2140 Based on Low Trial Balance Value',
      context:
        'In the strategy review call, CFO Devendra Kulkarni repeats his email objection (EX-04) against allocating 12 hours or inspecting Tank Yard B.',
      dialogue: [
        {
          speaker: 'Devendra Kulkarni',
          role: 'Chief Financial Officer, Vindhya Manufacturing Ltd.',
          statement:
            'GL-2140 is only ₹0.30 Cr on our Trial Balance, well below your ₹1.00 Cr Overall Materiality! By your own materiality rules, you cannot waste 12 audit hours checking sludge tanks and environmental notices.',
        },
      ],
      prompt: 'How must the engagement team respond to the CFO’s materiality argument?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject exclusion: SA 300/320 prohibit dismissing liability completeness risks by book balance—EX-02/EX-03 show ₹1.50 Cr exposure (₹1.20 Cr omitted > ₹1.00 Cr OM).',
        },
        {
          id: 'opt-b',
          text: 'Accept the CFO’s threshold argument and remove GL-2140 from the Audit Programme, since SA 320 permits exempting every account whose closing Trial Balance figure stands below Performance Materiality of ₹0.75 Cr.',
        },
        {
          id: 'opt-c',
          text: 'Reduce GL-2140 testing strictly to reading a management representation letter under SA 580 without inspecting Tank Yard B or Notice SPCB-N-2026-88, preserving all 100 audit hours for Revenue and PPE verification.',
        },
        {
          id: 'opt-d',
          text: 'Agree to shift the ₹1.20 Cr sludge and SPCB shortfall into next year’s FY 2026–27 planning file as a future contingency, keeping FY 2025–26 Draft PBT untouched at ₹20.00 Cr to respect the 100-hour budget.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa300-ex-01', 'sa300-ex-02', 'sa300-ex-03', 'sa300-ex-04'],
      weight: 1.5,
      standardReference: 'SA 300, SA 315 & SA 320 (Completeness & Qualitative Materiality)',
      debriefExplanation:
        'A liability or provision with a low recorded book balance (₹0.30 Cr) often poses the greatest risk of material misstatement through *omission/understatement* (Completeness assertion). Because cross-exhibit evidence reveals ₹1.20 Cr unrecorded (> ₹1.00 Cr OM), excluding GL-2140 violates SA 300 and SA 320.',
      hints: {
        level1: 'For a liability/provision account, does a small book value mean small risk—or could it signal understatement?',
        level2: 'Compare the ₹1.20 Cr omitted obligation against Overall Materiality of ₹1.00 Cr.',
        level3: 'Refuse to drop GL-2140: small recorded liabilities can conceal material unrecorded obligations (> ₹1.00 Cr OM).',
      },
    },
    {
      id: 'sa300-dec-04',
      stage: 'confrontation',
      title: 'Distinguishing Audit Strategy vs. Audit Programme & Continuous Updating',
      context:
        'The Junior Associate asks why the Audit Programme must also be rewritten after shifting hours into GL-2140 and whether planning documents freeze once approved.',
      dialogue: [
        {
          speaker: 'Audit Associate',
          role: 'Deshmukh & Associates Fieldwork Team',
          statement:
            'Now that we moved 12 hours to GL-2140 in our 100-hour table, isn’t planning completely finished? Do we still need to draft a detailed Audit Programme?',
        },
      ],
      prompt: 'Which explanation aligns accurately with SA 300?',
      options: [
        {
          id: 'opt-a',
          text: 'Hour allocation is part of the Overall Audit Strategy (scope, timing, direction), which must now be translated into the detailed Audit Programme specifying exact NTE tests (cut-off, SA 501, Tank Yard B); both stay open to continuous updates.',
        },
        {
          id: 'opt-b',
          text: 'Reallocating hours replaces the need for a written Audit Programme under SA 300, because once Overall Audit Strategy hours are locked before fieldwork starts, the planning file cannot be modified during the audit.',
        },
        {
          id: 'opt-c',
          text: 'Audit Strategy refers strictly to selecting the audit firm’s fee budget, whereas Audit Programme covers only statutory compliance checklists—neither document addresses specific assertion-level NTE procedures for Tank Yard B.',
        },
        {
          id: 'opt-d',
          text: 'Planning under SA 300 is a discrete initial phase completed prior to reading industry or operational files, so new findings discovered during fieldwork are handled exclusively at final sign-off without updating the Audit Plan.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa300-ex-02', 'sa300-ex-03', 'sa300-ex-04'],
      weight: 1,
      standardReference: 'SA 300 (Strategy vs. Plan & Continuous Updating)',
      debriefExplanation:
        'Under SA 300, the Overall Audit Strategy guides the more detailed Audit Plan / Programme (Nature, Timing, and Extent of procedures at the assertion level). Planning is a continuous and iterative process throughout the audit engagement.',
      hints: {
        level1: 'Does planning end permanently once the audit begins, or does SA 300 treat it as continuous?',
        level2: 'Recall the relationship: Overall Audit Strategy (scope/timing/direction/resources) -> Audit Plan/Programme (detailed NTE procedures).',
        level3: 'Choose Option A linking Strategy hours to NTE Audit Programme steps and continuous updating under SA 300.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Review key Trial Balance risk areas across EX-01, EX-02, and EX-03 to verify risk ratings, hour requirements, and misstatements, then document your SA 300 planning findings.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 'sa300-smp-01',
        referenceCode: 'GL-4001',
        area: 'Revenue & Cut-Off',
        description: 'FY 2025–26 Revenue (+25.7% YoY) & Q4 Receivables Stretch (+44.8%)',
        recordedAmountLabel: '₹220.00 Cr',
        vouchingResult:
          'HIGH RISK: Presumed fraud risk (SA 240) compounded by Q4 OEM off-take deferral noted in EX-03. Requires extended March–April dispatch/GRN cut-off testing and direct debtor confirmations (38 planned hours).',
        linkedExhibitId: 'sa300-ex-03',
        hasException: true,
      },
      {
        id: 'sa300-smp-02',
        referenceCode: 'GL-1200',
        area: 'Inventory & NRV',
        description: '4-Warehouse Forging & Billet Stock (+54.8% YoY)',
        recordedAmountLabel: '₹48.00 Cr',
        vouchingResult:
          'HIGH RISK: +54.8% buildup across 4 locations plus 14% drop in nickel-chrome alloy billet market prices (EX-03). Requires SA 501 physical count observation & NRV write-down testing (36 planned hours).',
        linkedExhibitId: 'sa300-ex-03',
        hasException: true,
      },
      {
        id: 'sa300-smp-03',
        referenceCode: 'GL-2140',
        area: 'Provisions & Reserves',
        description: 'Warranty & Environmental Remediation Reserve — Process & Log Check',
        recordedAmountLabel: '₹0.30 Cr',
        vouchingResult:
          'EXCEPTION (HIGH RISK): EX-02 notes October 2025 launch of acid-pickling forging; EX-03 logs 200 MT untreated sludge in Tank Yard B (× ₹45,000/MT = ₹0.90 Cr) + ₹0.60 Cr Notice SPCB-N-2026-88 = ₹1.50 Cr obligation vs. ₹0.30 Cr booked (₹1.20 Cr omission > ₹1.00 Cr OM). Allocate 12 hours.',
        linkedExhibitId: 'sa300-ex-03',
        hasException: true,
      },
      {
        id: 'sa300-smp-04',
        referenceCode: 'GL-5200 / 1100',
        area: 'Payroll & PPE',
        description: 'Biometric Payroll (320 Staff) & Straight-Line PPE Additions',
        recordedAmountLabel: '₹34.00 / ₹64.00 Cr',
        vouchingResult:
          'LOW RISK: EX-02 confirms clean automated biometric payroll (0/30 errors) and routine ₹1.80 Cr PPE replacements. Keep audit testing lean (7h Payroll + 7h PPE = 14 hours combined).',
        linkedExhibitId: 'sa300-ex-02',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'sa300-fnd-01',
        title: 'Finding 1 — Deficient Flat 25/25/25/25 Audit Hour Strategy',
        prompt:
          'Document why the Junior Associate’s equal split in EX-04 violates SA 300.',
        conditionPlaceholder: 'State the associate’s proposed 25/25/25/25 split and 0 hrs reserve plan...',
        criteriaPlaceholder: 'Cite SA 300 resource deployment proportional to assessed risk...',
        effectPlaceholder: 'State revised 100-hr risk-weighted strategy across all 5 areas...',
        modelCondition:
          'Junior Associate budgeted an equal 25 hrs each to Revenue, Inventory, Payroll, and PPE (100 hrs total) while allocating 0 hrs to GL-2140 (EX-04).',
        modelCriteria:
          'SA 300 Overall Audit Strategy requires directing experienced resources and higher audit hours toward High-Risk areas rather than equal splits.',
        modelEffect:
          'Reallocate 100 hrs by risk: Revenue 38 hrs, Inventory 36 hrs, Environmental Reserve GL-2140 12 hrs (86 hrs High-Risk), and trim Payroll 7 hrs + PPE 7 hrs (14 hrs Low-Risk).',
      },
      {
        id: 'sa300-fnd-02',
        title: 'Finding 2 — Trial Balance Account Screening & Operational Risk Review',
        prompt:
          'Document the cross-exhibit discovery linking EX-01, EX-02, and EX-03 on low-value accounts.',
        conditionPlaceholder: 'State the recorded Trial Balance figure vs. PY file & current yard/PCB records...',
        criteriaPlaceholder: 'Cite SA 300 / SA 315 / SA 320 completeness & qualitative risk principles...',
        effectPlaceholder: 'Quantify the unrecorded obligation, OM comparison, and Adjusted PBT...',
        modelCondition:
          'EX-01 records only ₹0.30 Cr in GL-2140, whereas EX-02 reveals an Oct 2025 shift to acid-pickling forging and EX-03 documents 200 MT Tank Yard B sludge (₹0.90 Cr disposal) plus ₹0.60 Cr Notice SPCB-N-2026-88 = ₹1.50 Cr gross liability.',
        modelCriteria:
          'Under SA 300, SA 315, and SA 320, low book balances in liabilities/provisions cannot avoid audit testing when operational changes create completeness/understatement risk.',
        modelEffect:
          'Unrecorded obligation = ₹1.20 Cr (> ₹1.00 Cr Overall Materiality), cutting Draft PBT from ₹20.00 Cr to ₹18.80 Cr; demands 12 dedicated audit hours and Tank Yard B NTE testing.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'sa300-wq-01',
      title: 'Revised SA 300 Overall Audit Strategy & Risk-Based Audit Programme',
      prompt:
        'Draft a formal SA 300 Overall Audit Strategy & Concise Audit Programme for Vindhya Manufacturing Ltd. (FY 2025–26): (1) reject the flat 25/25/25/25 allocation and present your revised 100-hour resource plan across High-Risk and Low-Risk areas (explaining why low book value on the Trial Balance does not justify excluding a qualitative/completeness risk); and (2) specify concrete Audit Programme procedures (Nature, Timing & Extent) for Revenue cut-off, Multi-location Inventory, Lean Payroll/PPE, and the Reserve/Environmental compliance verification.',
      guidanceNote:
        'Structure clearly with headings for (1) Materiality & Revised 100-Hour Strategy and (2) Assertion-Level Audit Programme (NTE). Cite exact exhibits and quantify any material misstatement against ₹1.00 Cr Overall Materiality.',
      recommendedWords: '210–310 words',
      minWordCount: 147,
      modelAnswer: [
        'MEMORANDUM — SA 300 OVERALL AUDIT STRATEGY & AUDIT PROGRAMME (FY 2025–26)',
        'Client: Vindhya Manufacturing Ltd. | Draft PBT: ₹20.00 Cr | Overall Materiality (5%): ₹1.00 Cr | Budget: 100 Hours',
        '1. Overall Audit Strategy (Scope, Timing, Direction & 100-Hour Allocation):',
        'A flat 25/25/25/25 hour split violates SA 300 by starving high-risk areas and ignoring Completeness risk in GL-2140 (₹0.30 Cr). Cross-checking EX-01, EX-02 (Oct 2025 acid-pickling launch), and EX-03 (200 MT Tank Yard B sludge × ₹45,000 = ₹0.90 Cr + ₹0.60 Cr SPCB notice = ₹1.50 Cr) reveals a ₹1.20 Cr omitted obligation (> ₹1.00 Cr OM; Adjusted PBT ₹18.80 Cr).',
        'Revised 100-Hour Plan: Revenue & Cut-Off 38 hrs (High Risk) | Inventory & NRV 36 hrs (High Risk) | Environmental Reserve GL-2140 12 hrs (High Risk) | Payroll Controls 7 hrs (Low Risk) | Fixed Assets PPE 7 hrs (Low Risk).',
        '2. Specific Audit Programme (Nature, Timing & Extent of Procedures):',
        '• Revenue (38h): Year-end dispatch & GRN cut-off testing (25 Mar–05 Apr 2026), side-letter inquiry against Q4 OEM slowdown (EX-03), and direct SA 505 debtor confirmations (+44.8% YoY).',
        '• Inventory (36h): Physical count attendance across all 4 warehouses under SA 501, plus NRV recalculation reflecting the 14% Feb 2026 alloy billet price decline.',
        '• Reserve GL-2140 (12h): Physical inspection of Tank Yard B weighbridge/safety logs (200 MT), review of Notice SPCB-N-2026-88 (₹0.60 Cr) and TSDF quotes (₹45,000/MT), and propose booking the ₹1.20 Cr provision adjustment.',
        '• Payroll & PPE (7h + 7h): Test biometric payroll controls on sample basis (relying on EX-02 PY control cleanliness), vouch ₹1.80 Cr PPE additions, and analytically recompute ₹4.00 Cr SLM depreciation.',
      ],
      keyTerms: [
        { term: 'SA 300', rubricPointId: 'sa300-r4', minOccurrences: 1 },
        { term: '1.00', aliases: ['1.00 Cr', '1.00 Crore'], rubricPointId: 'sa300-r2', minOccurrences: 1 },
        { term: 'GL-2140', aliases: ['Tank Yard B', 'sludge'], rubricPointId: 'sa300-r1', minOccurrences: 1 },
        { term: '1.20', aliases: ['1.20 Cr', '1.20 Crore'], rubricPointId: 'sa300-r2', minOccurrences: 1 },
        { term: '18.80', aliases: ['18.80 Cr', '18.80 Crore'], rubricPointId: 'sa300-r2', minOccurrences: 1 },
        { term: 'SA 501', aliases: ['cut-off', 'NRV'], rubricPointId: 'sa300-r3', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'sa300-r1',
          criterion: 'Rejection of Flat Split & Risk-Weighted 100-Hour Strategy',
          detail:
            'Rejects 25/25/25/25 equal split and allocates ~86 hrs across High-Risk areas (Revenue, Inventory, GL-2140) while keeping Low-Risk Payroll & PPE lean (~7 hrs each).',
          maxPoints: 6,
        },
        {
          id: 'sa300-r2',
          criterion: 'Cross-Exhibit Discovery on Low-Value Reserve (GL-2140)',
          detail:
            'Explains why ₹0.30 Cr book value carries High Risk (EX-02 Oct 2025 line + EX-03 200 MT sludge & Notice SPCB-N-2026-88) and quantifies ₹1.20 Cr omission (> ₹1.00 Cr OM; PBT ₹18.80 Cr).',
          maxPoints: 7,
        },
        {
          id: 'sa300-r3',
          criterion: 'Audit Programme — High-Risk NTE Procedures (Revenue, Inventory, GL-2140)',
          detail:
            'Specifies March–April cut-off/confirmations, SA 501 4-site count + 14% billet NRV testing, and Tank Yard B log + SPCB notice verification.',
          maxPoints: 6,
        },
        {
          id: 'sa300-r4',
          criterion: 'Audit Programme — Lean Controls & Continuous Planning Link',
          detail:
            'Uses analytical/control reliance procedures for Payroll & PPE and explains Strategy vs. Plan & continuous SA 300 updating.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Cover both Overall Audit Strategy (the 100-hr resource plan) and Detailed Audit Programme (exact NTE tests per area).',
        level2:
          'Connect EX-01 + EX-02 + EX-03 to show why GL-2140 (₹0.30 Cr) actually needs 12 hours and hides a ₹1.20 Cr understatement.',
        level3:
          'Quote key numbers: ₹1.00 Cr OM, 38h Revenue / 36h Inventory / 12h GL-2140 / 7h Payroll / 7h PPE, ₹1.20 Cr omission, and ₹18.80 Cr Adjusted PBT.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'sa300-iss-01',
      title: 'Cross-Exhibit Twist — Low-Value Reserve GL-2140 (₹0.30 Cr) Hiding High Risk (₹1.20 Cr Omission)',
      summary:
        'Cross-checked EX-01 (₹0.30 Cr Trial Balance line) with EX-02 (Oct 2025 launch of acid-pickling forging) and EX-03 (200 MT Tank Yard B sludge × ₹45,000/MT = ₹0.90 Cr + ₹0.60 Cr Notice SPCB-N-2026-88 = ₹1.50 Cr gross obligation) to uncover a ₹1.20 Cr unrecorded liability exceeding ₹1.00 Cr Overall Materiality (reducing PBT to ₹18.80 Cr).',
      provingExhibitIds: ['sa300-ex-01', 'sa300-ex-02', 'sa300-ex-03'],
      standardReference: 'SA 300, SA 315 & SA 320 (Completeness & Qualitative Risk)',
      detectionCalculationIds: ['sa300-calc-02', 'sa300-calc-03'],
      detectionDecisionIds: ['sa300-dec-01', 'sa300-dec-03'],
      detectionRequiredExhibitIds: ['sa300-ex-01', 'sa300-ex-02', 'sa300-ex-03'],
    },
    {
      id: 'sa300-iss-02',
      title: 'Risk-Based 100-Hour Audit Strategy vs. Deficient Flat 25/25/25/25 Split',
      summary:
        'Rejected the Associate’s equal split (EX-04) and CFO pressure, reallocating 86% of hours to High-Risk areas (Revenue cut-off 38h, Inventory/SA 501 36h, GL-2140 12h) and keeping Low-Risk automated Payroll (7h) and routine PPE (7h) lean.',
      provingExhibitIds: ['sa300-ex-01', 'sa300-ex-02', 'sa300-ex-03', 'sa300-ex-04'],
      standardReference: 'SA 300 (Overall Audit Strategy — Resource Deployment)',
      detectionDecisionIds: ['sa300-dec-02'],
    },
    {
      id: 'sa300-iss-03',
      title: 'Materiality Application & Translating Audit Strategy into an Audit Programme',
      summary:
        'Computed ₹1.00 Cr Overall Materiality (5% of ₹20.00 Cr Draft PBT) and aligned Overall Audit Strategy decisions to specific NTE Audit Programme tests with continuous planning updates.',
      provingExhibitIds: ['sa300-ex-01', 'sa300-ex-04'],
      standardReference: 'SA 300 (Audit Plan/Programme & Continuous Process) & SA 320',
      detectionCalculationIds: ['sa300-calc-01'],
      detectionDecisionIds: ['sa300-dec-04'],
    },
  ],

  followUpQuestions: [
    {
      id: 'sa300-fu-01',
      question:
        'Distinguish between the “Overall Audit Strategy” and the “Audit Plan (Audit Programme)” under SA 300. How does a change in assessed risk affect both?',
      standardReference: 'SA 300 (Planning an Audit of Financial Statements)',
      suggestedAnswer:
        'The Overall Audit Strategy sets the scope, timing, and direction of the audit and determines how resources (hours, team experience, specialists) are deployed across accounts. The Audit Plan / Programme is more detailed and sets out the Nature, Timing, and Extent (NTE) of specific risk assessment and further audit procedures. Under SA 300, planning is a continuous process: discovering new risk triggers (such as EX-03’s Tank Yard B sludge) requires updating both the Strategy hours and Audit Programme procedures.',
    },
    {
      id: 'sa300-fu-02',
      question:
        'Why is it erroneous to exclude a liability or provision account from the Audit Programme solely because its recorded Trial Balance amount (₹0.30 Cr) is below Overall Materiality (₹1.00 Cr)?',
      standardReference: 'SA 300, SA 315 & SA 320',
      suggestedAnswer:
        'Recorded amounts on a liability or provision account test primarily for overstatement, whereas the dominant risk for obligations is understatement (Completeness). A low Trial Balance figure can exist precisely because management omitted material obligations—such as the ₹1.20 Cr unprovided sludge disposal and SPCB notice shortfall exceeding ₹1.00 Cr Overall Materiality.',
    },
    {
      id: 'sa300-fu-03',
      question:
        'Explain why SA 300 discourages an equal 25/25/25/25 allocation of audit hours across Revenue, Inventory, Payroll, and Fixed Assets.',
      standardReference: 'SA 300 & SA 240 / SA 501',
      suggestedAnswer:
        'Equal time allocation ignores risk of material misstatement. Areas with presumed fraud risk (Revenue cut-off under SA 240) or complex multi-site valuation/NRV estimation (Inventory under SA 501) require intensive substantive testing (e.g., 36–38 hrs), whereas stable automated Payroll or routine-addition PPE with verified prior-year controls require only lean control/analytical verification (e.g., 7 hrs each).',
    },
  ],
};
