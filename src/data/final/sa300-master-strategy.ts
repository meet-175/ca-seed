import type { FinalCaseDefinition } from './types';

export const SA300_MASTER_STRATEGY_CASE: FinalCaseDefinition = {
  id: 'sa300-master-strategy',
  clientId: 'ca-final-sa300',
  caseCode: 'CAF-SA300-01',
  title: 'SA 300 — The Master Strategy',
  subtitle: 'Risk-Based Resource Allocation, Continuous Planning After ERP Ransomware, Component Materiality & Fee/Scope Integrity',
  auditType: 'Group Statutory Audit — Planning & Overall Audit Strategy (SA 300)',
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
    clientName: 'Kaveri Global Technologies Ltd. (KGT Group)',
    entityProfile:
      'Listed multinational enterprise technology and fintech conglomerate headquartered in Bengaluru, comprising four operating units: Indian Parent (enterprise software), US Subsidiary (automated cloud billing ERP), UK Subsidiary (complex defined-benefit pension & fintech liabilities), and Singapore Crypto Trading & Custody Desk (launched FY 2025–26).',
    roleTitle: 'Group Audit Manager (Principal Auditor — Deshmukh, Sen & Co., Chartered Accountants)',
    reportingPeriod: 'Financial Year ended 31 March 2026',
    applicableStandards: [
      'SA 300 (Planning an Audit of Financial Statements)',
      'SA 320 (Materiality in Planning and Performing an Audit)',
      'SA 600 (Using the Work of Another Auditor) — Group Materiality & Component Oversight',
      'SA 315 & SA 330 (Risk Assessment & Auditor’s Responses to Assessed Risks)',
      'SA 620 (Using the Work of an Auditor’s Expert)',
      'SQC 1 & SA 220 (Audit Quality Control, Resource Sufficiency & Engagement Governance)',
    ],
    background: [
      'Kaveri Global Technologies Ltd. (KGT Group) reports Consolidated Revenue of ₹8,400.00 Cr and Consolidated Profit Before Tax (PBT) of ₹1,000.00 Cr across four distinct operating units. Your firm has been appointed Principal Group Auditor for FY 2025–26 under an agreed fixed-fee engagement letter.',
      'During final-stage planning in late February 2026, an urgent IT security incident struck the US Subsidiary’s Oracle Cloud ERP, while internal planning drafts revealed conflicting proposals over hour allocation, component materiality limits, and staffing capacity.',
      'As Group Audit Manager, you must evaluate actual component risk profiles from financial data and prior-year history, dynamically revise the strategy for the US ransomware incident under SA 300 ¶10, set prudent Component Materiality to prevent aggregation failures, and test whether the engagement staffing and fee budget can actually execute a compliant audit without violating SQC 1 quality standards.',
    ],
    objectives: [
      'Establish a risk-based resource allocation strategy under SA 300 ¶8—explicitly rejecting both equal-split and revenue-bias traps across the four group units.',
      'Execute continuous planning revision under SA 300 ¶10 following the US Subsidiary ERP ransomware attack, pivoting from ITGC reliance to substantive forensic reconstruction.',
      'Set Component Materiality (₹10.00 Cr) strictly below Group Overall Materiality (₹50.00 Cr) to eliminate multi-component aggregation risk under SA 320 and group audit principles.',
      'Cross-examine unit-level risk hours and ransomware recovery demands against the engagement staffing roster and fixed-fee budget to verify resource sufficiency under SQC 1 & SA 220.',
      'Draft an executive-ready Overall Audit Strategy and Revised Audit Plan Memo addressing scope, materiality, specialist deployment, and fee/scope governance.',
    ],
    financialSnapshot: [
      {
        label: 'Consolidated Revenue',
        value: '₹8,400.00 Cr',
        sublabel: '4 Group Units (IND, US, UK, SG Crypto)',
      },
      {
        label: 'Consolidated Draft PBT',
        value: '₹1,000.00 Cr',
        sublabel: 'Benchmark: 5% PBT for Group Materiality',
      },
      {
        label: 'Indian Parent Revenue Share',
        value: '60.0%',
        sublabel: '₹5,040.00 Cr (Low-Moderate Risk)',
      },
      {
        label: 'Crypto Desk Revenue Share',
        value: '6.0%',
        sublabel: '₹504.00 Cr (Extreme Valuation/Custody Risk)',
      },
      {
        label: 'Approved Fixed Audit Fee',
        value: '₹30.00 Lakhs',
        sublabel: 'See EX-04 for funded hours & rates',
      },
    ],
    partnerMemo:
      'From: Engagement Partner Siddharth Deshmukh, Group Engagement Partner — Do not treat audit planning as a mechanical spreadsheet exercise. Examine the actual risk profile and prior-year misstatement history of each component, study the US ransomware incident report carefully, and verify our exact staffing capacity in EX-04. Never let revenue size dictate audit hours, never expose the group to materiality aggregation risk, and never allow a fixed fee cap to force us to under-audit high-risk components under SQC 1.',
  },

  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      kind: 'table',
      title: 'KGT Group — Component Financial Summary & Risk-Based Audit Effort Matrix (FY 2025–26)',
      category: 'Group Financial & Risk Data',
      date: '2026-02-10',
      summary:
        'Consolidated breakdown of Revenue (₹8,400 Cr) and PBT (₹1,000 Cr) across all four operating units alongside baseline risk profiles and pre-incident minimum risk-based audit hours.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes Group PBT (₹1,000 Cr → ₹50 Cr Group Materiality), exposes the Revenue-Bias Trap (Indian Parent is 60% of revenue yet Low-Moderate risk requiring only 140 hrs, whereas Crypto Desk is 6% of revenue yet Extreme risk requiring 260 hrs), and sets the baseline 740-hour risk requirement—which, when cross-checked against EX-03 and EX-04, proves the 600-hour budget is critically underfunded.',
      unitNote: 'Revenue & PBT in ₹ Crore; Baseline Hours = Pre-Incident Risk-Based Audit Requirement',
      columns: [
        { key: 'unitCode', label: 'Unit Code', type: 'text', filterable: true },
        { key: 'unitName', label: 'Component Entity', type: 'text' },
        { key: 'revenueCr', label: 'Revenue (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'pbtCr', label: 'PBT (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'riskTier', label: 'Assessed RMM', type: 'text', filterable: true },
        { key: 'baselineHrs', label: 'Baseline Req. Hrs', type: 'number', align: 'right' },
        { key: 'riskDrivers', label: 'Key Audit Risk Drivers & Control Profile', type: 'text' },
      ],
      rows: [
        {
          unitCode: 'IND-HQ',
          unitName: 'Kaveri Global Tech India (Parent)',
          revenueCr: 5040.0,
          pbtCr: 620.0,
          riskTier: 'Low-Moderate',
          baselineHrs: 140,
          riskDrivers: 'Mature SAP S/4HANA ERP; 3 years of clean ITGCs & zero audit adjustments; routine B2B contracts.',
        },
        {
          unitCode: 'US-ERP',
          unitName: 'Kaveri Cloud Americas Inc. (US Sub)',
          revenueCr: 1680.0,
          pbtCr: 180.0,
          riskTier: 'Automated IT (Baseline)',
          baselineHrs: 120,
          riskDrivers: 'High-volume automated Oracle Cloud ERP billing; baseline plan relied heavily on automated ITGCs.',
        },
        {
          unitCode: 'UK-ACT',
          unitName: 'Kaveri Pensions & FinTech UK Ltd.',
          revenueCr: 1176.0,
          pbtCr: 140.0,
          riskTier: 'High Risk',
          baselineHrs: 220,
          riskDrivers: '₹460 Cr complex defined-benefit pension actuarial obligations (Ind AS 19 / IAS 19); requires SA 620 Actuary.',
        },
        {
          unitCode: 'CRY-DK',
          unitName: 'Kaveri Digital Assets Singapore Pte.',
          revenueCr: 504.0,
          pbtCr: 60.0,
          riskTier: 'Extreme Risk',
          baselineHrs: 260,
          riskDrivers: 'New FY 2025–26 crypto trading desk; ₹310 Cr volatile digital assets; private-key custody, Level 3 valuation & fraud risk.',
        },
      ],
      footnote:
        'Consolidated Totals: Revenue = ₹8,400.00 Cr | Consolidated PBT = ₹1,000.00 Cr | Pre-Incident Baseline Minimum Hours Across 4 Units = 740 Hours.',
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      kind: 'document',
      title: 'Prior-Year Audit Findings & FY 2025–26 Interim Risk Review Memo',
      category: 'Prior-Year Audit File',
      date: '2026-02-12',
      summary:
        'Summary of historical audit adjustments across KGT Group units confirming clean Indian Parent controls alongside recurring UK actuarial and new Singapore Crypto valuation exceptions.',
      isKeyEvidence: true,
      evidenceRationale:
        'Substantiates risk-based planning under SA 300 ¶8 and SA 315: proves Indian Parent requires lean testing despite 60% revenue share, while UK Pensions (₹14.50 Cr PY adjustment) and Crypto Desk (₹18.00 Cr Q3 valuation/custody exception) CANNOT have their audit hours cut.',
      issuer: 'Deshmukh, Sen & Co. — Group Audit Permanent File (WP-PF-2025)',
      referenceNo: 'DSC/KGT/PY-MEMO/2026',
      sections: [
        {
          heading: '1. Indian Parent (IND-HQ) — Three-Year Track Record',
          paragraphs: [
            'Across FY 2022–23, FY 2023–24, and FY 2024–25, Indian Parent recorded zero uncorrected or corrected misstatements exceeding ₹1.00 Cr. SAP automated controls over order-to-cash and procure-to-pay operated without exception, supporting a lean 140-hour risk-based program.',
          ],
        },
        {
          heading: '2. UK Subsidiary (UK-ACT) — Defined-Benefit Actuarial Sensitivity',
          paragraphs: [
            'In FY 2024–25, management’s external actuary used an aggressive discount rate and stale mortality table, understating defined-benefit pension liabilities by ₹14.50 Cr (corrected only after our SA 620 independent actuary challenged the assumptions). Given UK gilt-yield volatility in FY 2025–26, UK-ACT remains High Risk requiring the full 220 hours including specialist actuarial review.',
          ],
        },
        {
          heading: '3. Singapore Crypto Desk (CRY-DK) — Q3 FY 2025–26 Interim Review Exception',
          paragraphs: [
            'Launched in July 2025, CRY-DK holds ₹310.00 Cr in spot and thinly traded Layer-2 tokens across self-custodied cold wallets and offshore exchanges. During our Q3 interim review (Dec 2025), our team identified an ₹18.00 Cr fair-value overstatement on illiquid tokens and incomplete multi-sig key-custody logs. CRY-DK is rated Extreme Risk—reducing hours below 260 hours would leave severe valuation and misappropriation risks unaudited.',
          ],
        },
      ],
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      kind: 'document',
      title: 'US Subsidiary (Kaveri Cloud Americas Inc.) — ERP Ransomware Incident Report',
      category: 'IT Security Incident Report',
      date: '2026-02-24',
      summary:
        'CISO and forensic IT report confirming the "BlackVault" ransomware attack encrypted 42 days of Q4 US ERP sub-ledgers, leaving an ₹80.00 Cr unreconciled Revenue/AR suspense gap.',
      isKeyEvidence: true,
      evidenceRationale:
        'Triggers mandatory continuous planning revision under SA 300 ¶10: invalidates ITGC reliance on US-ERP, exposes an ₹80.00 Cr unreconciled gap (> Group Materiality of ₹50 Cr!), and adds +160 incremental substantive/forensic audit hours (lifting US-ERP from 120 hrs to 280 hrs and total group required hours from 740 hrs to 900 hrs).',
      issuer: 'Office of the Group CISO & CyberShield Forensics LLC (Austin, TX)',
      referenceNo: 'CS-IR/KCA-US/2026-0218',
      sections: [
        {
          heading: '1. Incident Timeline & System Impact',
          paragraphs: [
            'On 18 February 2026 at 03:14 CST, the "BlackVault" ransomware group compromised the US Subsidiary’s Oracle Cloud ERP billing middleware and encrypted 42 days of Q4 transaction sub-ledgers (covering 01 January 2026 through 11 February 2026).',
            'IT restored the ERP database from an 11 February cold snapshot on 22 February 2026; however, automated billing interfaces, credit-note logs, and receivables sub-ledger reconciliations suffered partial corruption.',
          ],
        },
        {
          heading: '2. Financial Reporting Exposure & Control Impact',
          paragraphs: [
            'Post-restoration reconciliation between the General Ledger and customer sub-ledgers reveals an **unreconciled Revenue & Accounts Receivable suspense variance of ₹80.00 Crore** (exceeding both Component Materiality and Group Materiality).',
            'Automated IT General Controls (ITGCs) and application billing controls at US-ERP can NO LONGER be relied upon for Q4 FY 2025–26. Management is manually reconstructing invoices from raw SaaS API usage logs and bank receipts.',
          ],
        },
        {
          heading: '3. Audit Team Technical Scoping Estimate (WP-IT-302)',
          paragraphs: [
            'Our IT Forensics Specialist and US Audit Manager estimate that pivoting from IT-reliant testing to 100% substantive manual voucher reconstruction, forensic log integrity verification, and direct customer AR confirmations over the ₹80.00 Cr suspense gap requires an **additional 160 audit hours** above the 120-hour baseline plan (raising total US-ERP requirement to 280 hours).',
          ],
        },
      ],
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      kind: 'table',
      title: 'Engagement Staffing Roster, Billing Rates & Approved Fixed-Fee Budget (WP-PLN-04)',
      category: 'Resource & Fee Budget',
      date: '2026-02-05',
      summary:
        'Approved engagement staffing schedule detailing funded hours and standard billing rates across all four audit team grades under the ₹30.00 Lakhs fixed-fee cap.',
      isKeyEvidence: true,
      evidenceRationale:
        'Crucial half of the Hidden Twist: proves total funded capacity under the ₹30.00 Lakhs fixed-fee cap is strictly 600 hours (Blended Rate: ₹5,000/hr) with ZERO specialist hours budgeted. Cross-checking 600 funded hours against 900 post-ransomware required hours (EX-01 + EX-03) exposes a 300-hour / ₹15.00 Lakhs shortfall forcing a formal fee and scope discussion under SQC 1 & SA 300.',
      unitNote: 'Billing Rates in ₹ per Hour; Budgeted Fee Cost in ₹ Lakhs (100,000 = ₹1 Lakh)',
      columns: [
        { key: 'grade', label: 'Staff Grade', type: 'text', filterable: true },
        { key: 'headcount', label: 'Assigned Staff', type: 'number', align: 'right' },
        { key: 'fundedHrs', label: 'Funded Hours', type: 'number', align: 'right' },
        { key: 'rateInr', label: 'Rate (₹ / Hr)', type: 'number', align: 'right' },
        { key: 'feeCostL', label: 'Budgeted Cost (₹ L)', type: 'currency', align: 'right' },
        { key: 'notes', label: 'Deployment & Specialist Scope Notes', type: 'text' },
      ],
      rows: [
        {
          grade: 'Engagement Partner',
          headcount: 1,
          fundedHrs: 40,
          rateInr: 10000,
          feeCostL: 4.0,
          notes: 'Overall strategy sign-off, Audit Committee reporting, and EQCR coordination.',
        },
        {
          grade: 'Audit Managers',
          headcount: 2,
          fundedHrs: 120,
          rateInr: 6000,
          feeCostL: 7.2,
          notes: 'Component supervision across IND, US, UK, and SG Crypto; consolidation review.',
        },
        {
          grade: 'Senior Auditors',
          headcount: 4,
          fundedHrs: 240,
          rateInr: 4500,
          feeCostL: 10.8,
          notes: 'Core fieldwork execution across all four units; no IT forensics or actuarial certification.',
        },
        {
          grade: 'Audit Associates',
          headcount: 4,
          fundedHrs: 200,
          rateInr: 4000,
          feeCostL: 8.0,
          notes: 'Vouching, confirmations, and trial-balance tie-outs.',
        },
      ],
      footnote:
        'Approved Fixed-Fee Engagement Cap: ₹30.00 Lakhs (Total Funded Hours = 600 Hours; Blended Hourly Rate = ₹5,000/hr). Note: Original fee quote assumed full ITGC reliance at IND-HQ and US-ERP and excluded external SA 620 specialist fees.',
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      kind: 'email',
      title: 'Email Thread: Draft Allocation Shortcuts & Group CFO Fixed-Fee Ultimatum',
      category: 'Planning & Client Correspondence',
      date: '2026-02-27',
      summary:
        'Audit Senior proposes equal-split / revenue-based hours and ₹50 Cr component materiality; Group CFO refuses any fee revision above ₹30 Lakhs and demands cutting Crypto & UK audit hours.',
      isKeyEvidence: true,
      evidenceRationale:
        'Tests all four core learning objectives together: equal-split & revenue-bias traps (SA 300 ¶8), aggregation-risk failure from setting Component Materiality equal to ₹50 Cr Group Materiality (SA 320 / SA 600), continuous planning revision (SA 300 ¶10), and rejecting client-imposed budget pressure to under-audit Extreme/High-risk components (SQC 1 & SA 220).',
      subject: 'RE: FY 2025-26 Group Audit Strategy, US Ransomware & ₹30L Fee Cap',
      thread: [
        {
          id: 'msg-1',
          from: 'Rohan Kulkarni <rohan.k@dscauditors.in> (Audit Senior)',
          to: 'Audit Manager <manager@dscauditors.in>',
          timestamp: '25 February 2026, 15:10 IST',
          body: [
            'Hi Manager,',
            'Before the US ransomware email came in, I drafted two quick options to fit neatly inside our 600-hour budget: Option 1 splits 600 hours equally (150 hrs per unit), and Option 2 allocates hours strictly by revenue share (60% = 360 hrs to Indian Parent, 120 hrs US, 84 hrs UK, and just 36 hrs to the tiny Crypto Desk).',
            'Also, to keep substantive sample sizes small enough to fit inside 600 hours, I set Component Materiality for all four subsidiaries at ₹50.00 Cr (matching Group Overall Materiality). Should I circulate this plan to the component teams?',
          ],
        },
        {
          id: 'msg-2',
          from: 'Raghavendra Menon <r.menon@kaveriglobal.com> (Group CFO)',
          to: 'Engagement Partner Siddharth Deshmukh <sdeshmukh@dscauditors.in> (Engagement Partner)',
          cc: 'Audit Manager <manager@dscauditors.in>',
          timestamp: '27 February 2026, 17:45 IST',
          body: [
            'Dear Siddharth,',
            'I heard your team is asking for extra hours and IT forensic specialists because of the temporary BlackVault ransomware glitch in our US ERP. Let me be crystal clear: our Board approved a strict ₹30.00 Lakhs fixed audit fee for FY 2025–26, and we will NOT pay a single rupee over ₹30.00 Lakhs.',
            'If you really want 160 extra hours for US ERP reconstruction, simply transfer 160 hours out of the tiny Singapore Crypto Desk (it is only 6% of revenue!) and UK Pensions—don’t bother the Audit Committee with a fee-revision request. And please keep ₹50.00 Cr materiality across all subsidiaries so we hit our May filing deadline.',
          ],
        },
      ],
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      kind: 'table',
      title: 'KGT Group HQ — Corporate Travel & Hotel Reimbursement Summary (FY 2025–26)',
      category: 'Administrative Expenses (Routine)',
      date: '2026-02-15',
      summary:
        'Routine quarterly summary of executive and sales travel reimbursements across Bengaluru headquarters.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine corporate travel spend (₹3.80 Cr across 4 quarters) is immaterial compared to ₹50.00 Cr Group Materiality and ₹10.00 Cr Component Materiality, reconciled cleanly to policy limits, and has zero bearing on SA 300 group risk allocation.',
      unitNote: 'Amounts in ₹ Crore',
      columns: [
        { key: 'quarter', label: 'Quarter', type: 'text' },
        { key: 'trips', label: 'Approved Trips', type: 'number', align: 'right' },
        { key: 'airfareCr', label: 'Airfare (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'hotelCr', label: 'Hotels & Per Diem (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'totalCr', label: 'Total (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        { quarter: 'Q1 FY26', trips: 214, airfareCr: 0.58, hotelCr: 0.34, totalCr: 0.92 },
        { quarter: 'Q2 FY26', trips: 229, airfareCr: 0.61, hotelCr: 0.36, totalCr: 0.97 },
        { quarter: 'Q3 FY26', trips: 241, airfareCr: 0.64, hotelCr: 0.38, totalCr: 1.02 },
        { quarter: 'Q4 (YTD)', trips: 205, airfareCr: 0.55, hotelCr: 0.34, totalCr: 0.89 },
      ],
      footnote: 'Total YTD Corporate Travel: ₹3.80 Cr (within ₹4.20 Cr annual travel budget).',
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      kind: 'document',
      title: 'Bengaluru Corporate Campus — LEED Gold Green Building Recertification',
      category: 'Facilities & Sustainability (Routine)',
      date: '2026-02-02',
      summary:
        'Routine third-party facilities certificate confirming solar rooftop energy efficiency at Kaveri Global’s Bengaluru office campus.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Voluntary green-building facilities recognition with zero audit risk, materiality, or SA 300 planning relevance.',
      issuer: 'Indian Green Building Council (IGBC)',
      referenceNo: 'IGBC/LEED-GOLD/BLR/2026-19',
      sections: [
        {
          heading: 'Recertification Notice',
          paragraphs: [
            'Kaveri Global Technologies Ltd.’s Bengaluru Corporate Campus (Outer Ring Road) has achieved LEED Gold recertification for 2026–2029 based on 34% rooftop solar offset and rainwater harvesting compliance.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Group Overall Materiality (5% of Consolidated PBT)',
      prompt:
        'Using the consolidated group financial table in EX-01 and the firm’s 5% of Consolidated Profit Before Tax benchmark, calculate Group Overall Materiality (in ₹ Crore) for Kaveri Global Technologies Ltd.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 32.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 50.0,
      tolerance: 0.1,
      weight: 1.0,
      referenceExhibitIds: ['EX-01'],
      solutionSteps:
        'Consolidated Profit Before Tax (EX-01): IND-HQ ₹620 Cr + US-ERP ₹180 Cr + UK-ACT ₹140 Cr + CRY-DK ₹60 Cr = ₹1,000.00 Cr.\n' +
        'Group Overall Materiality = 5% × ₹1,000.00 Cr = ₹50.00 Cr.\n' +
        '(And Component Materiality must be set strictly below ₹50.00 Cr—at ₹10.00 Cr per significant component—to protect against multi-component aggregation risk under SA 320 / SA 600.)',
    },
    {
      id: 'calc-2',
      stage: 'testing',
      title: 'Total Revised Post-Ransomware Risk-Based Audit Hours Required',
      prompt:
        'Combine the baseline risk-based minimum audit hours across all four units in EX-01 with the incremental US Subsidiary ransomware reconstruction hours in EX-03. Calculate the TOTAL revised audit hours required across KGT Group for FY 2025–26.',
      formatHint: 'Enter total integer hours (e.g., 680)',
      unitLabel: 'Hours',
      suffix: 'hrs',
      expectedValue: 900,
      tolerance: 1,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      solutionSteps:
        'Sum risk-based hours across all 4 components (incorporating SA 300 ¶10 ransomware revision):\n' +
        '• IND-HQ (Indian Parent — Low-Moderate Risk): 140 hrs\n' +
        '• US-ERP (US Subsidiary — 120 baseline + 160 post-ransomware reconstruction per EX-03): 280 hrs\n' +
        '• UK-ACT (UK Subsidiary — High Risk Actuarial): 220 hrs\n' +
        '• CRY-DK (Singapore Crypto Desk — Extreme Risk Valuation/Custody): 260 hrs\n' +
        'Total Revised Risk-Based Hours Required = 140 + 280 + 220 + 260 = 900 Hours (740 baseline + 160 ransomware surge).',
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Engagement Budget Hour Shortfall (Required vs. Funded Hours)',
      prompt:
        'Cross-check your total revised post-ransomware risk-based hours required against the total staff hours funded under the approved engagement budget in EX-04. Calculate the resulting hour shortfall (enter 0 if funded hours are sufficient).',
      formatHint: 'Enter integer hours shortfall (e.g., 120)',
      unitLabel: 'Hours',
      suffix: 'hrs',
      expectedValue: 300,
      tolerance: 1,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      solutionSteps:
        'Total Funded Hours in EX-04: Partner 40 hrs + Managers 120 hrs + Seniors 240 hrs + Associates 200 hrs = 600 Hours.\n' +
        'Total Revised Post-Ransomware Hours Required (EX-01 + EX-03): 900 Hours (note: even the 740-hour pre-ransomware baseline already exceeded 600 hours by 140 hours!).\n' +
        'Budget Hour Shortfall = 900 − 600 = 300 Hours.',
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Additional Audit Fee Required for Scope & Resource Revision',
      prompt:
        'Derive the engagement team’s blended hourly billing rate from EX-04 (₹30.00 Lakhs ÷ total funded hours) and calculate the incremental audit fee (in ₹ Lakhs) required to fund the uncovered audit hours needed for a compliant group audit.',
      formatHint: 'Enter figure in ₹ Lakhs up to 2 decimal places (e.g., 8.50)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 15.0,
      tolerance: 0.1,
      weight: 1.0,
      referenceExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      solutionSteps:
        '1. Blended Hourly Rate from EX-04 = ₹30,00,000 ÷ 600 funded hours = ₹5,000 / hour (₹0.05 Lakhs / hour).\n' +
        '2. Uncovered Budget Hour Shortfall = 300 Hours (900 required − 600 funded).\n' +
        '3. Incremental Audit Fee Required = 300 hours × ₹5,000/hr = ₹15,00,000 = ₹15.00 Lakhs (increasing total required engagement fee from ₹30.00 Lakhs to ₹45.00 Lakhs, before external SA 620 specialist pass-throughs).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select planning areas across EX-01 through EX-05 to evaluate component risk drivers, materiality aggregation safety, post-ransomware scope impact, and resource sufficiency. Select at least 4 high-risk planning checks.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'SMP-01',
        referenceCode: 'IND-HQ / REV-BIAS',
        area: 'Indian Parent (Revenue-Bias Check)',
        description: 'Inspect IND-HQ Financial Share (60% Revenue) vs. Prior-Year Clean History (EX-02)',
        recordedAmountLabel: 'Rev: ₹5,040 Cr | Base: 140 hrs',
        vouchingResult:
          'Confirmed IND-HQ represents 60.0% of Group Revenue (₹5,040 Cr) and 62.0% of PBT (₹620 Cr), yet recorded zero adjustments > ₹1 Cr over 3 consecutive years with clean SAP ITGCs (EX-02). Allocating 60% of audit hours (360 hrs) purely based on revenue violates SA 300 ¶8 risk-based planning; 140 hrs suffices.',
        linkedExhibitId: 'EX-01',
        hasException: false,
      },
      {
        id: 'SMP-02',
        referenceCode: 'CRY-DK & UK-ACT',
        area: 'Extreme & High-Risk Components',
        description: 'Verify Prior-Year Actuarial & Interim Crypto Exceptions Against CFO Cut Proposal',
        recordedAmountLabel: 'Base: 260 + 220 hrs',
        vouchingResult:
          'Vouched EX-02: CRY-DK (only 6% of revenue) holds ₹310 Cr volatile digital assets with an ₹18.00 Cr Q3 valuation/custody exception (Extreme Risk → minimum 260 hrs + blockchain specialist). UK-ACT holds ₹460 Cr complex pension liabilities with a ₹14.50 Cr PY discount-rate misstatement (High Risk → minimum 220 hrs + SA 620 actuary). Cutting either unit to subsidize US ERP creates severe detection-risk failure.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'SMP-03',
        referenceCode: 'US-ERP / BLACKVAULT',
        area: 'Continuous Planning Revision (SA 300 ¶10)',
        description: 'Review US ERP Ransomware Incident Report (EX-03) & ₹80 Cr Suspense Variance',
        recordedAmountLabel: 'Surge: +160 hrs (Gap: ₹80 Cr)',
        vouchingResult:
          'Reviewed CyberShield Forensics report (EX-03): 18 Feb 2026 BlackVault ransomware encrypted 42 days of Q4 Oracle ERP sub-ledgers, leaving an ₹80.00 Cr unreconciled Revenue/AR suspense variance (160% of Group Materiality!). Q4 ITGCs are completely unusable; pivoting to manual voucher reconstruction + IT forensics adds +160 hrs (120 → 280 hrs).',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'SMP-04',
        referenceCode: 'MAT-AGGREGATION',
        area: 'Component Materiality Aggregation Test',
        description: 'Test Senior’s Proposal to Set ₹50 Cr Component Materiality Across All 4 Units',
        recordedAmountLabel: 'Proposed: ₹50 Cr × 4 Units',
        vouchingResult:
          'Tested aggregation math: Setting Component Materiality at ₹50.00 Cr (equal to Group Materiality) allows up to ₹49.99 Cr of uncorrected misstatements per unit—potentially aggregating to nearly ₹200.00 Cr across 4 units (4× Group Materiality!). Setting Component Materiality strictly lower at ₹10.00 Cr keeps aggregate risk safely bounded below ₹50.00 Cr.',
        linkedExhibitId: 'EX-05',
        hasException: true,
      },
      {
        id: 'SMP-05',
        referenceCode: 'BUDGET-VS-RISK',
        area: 'Engagement Budget & Specialist Sufficiency (SQC 1)',
        description: 'Reconcile Funded Staff Hours & Fixed Fee (EX-04) Against Revised Group Risk Hours',
        recordedAmountLabel: 'Funded: 600 hrs / ₹30.00 L',
        vouchingResult:
          'Cross-checked EX-04 (600 funded hours across 11 core staff at ₹5,000/hr blended rate = ₹30.00 Lakhs fixed cap; ZERO SA 620 specialist hours included) against EX-01 + EX-03 (740 baseline hrs + 160 ransomware surge). Even pre-ransomware, the fixed budget was underfunded; post-ransomware, the team faces a massive hour and specialist deficit requiring formal fee/scope renegotiation with TCWG.',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
      {
        id: 'SMP-06',
        referenceCode: 'HQ-TRAVEL / LEED',
        area: 'Routine Admin Expenses & Facilities (Control Check)',
        description: 'Verify Corporate Travel Summary (EX-06) & LEED Certificate (EX-07)',
        recordedAmountLabel: 'Travel: ₹3.80 Cr (Clean)',
        vouchingResult:
          'Confirmed EX-06 (₹3.80 Cr travel, within budget and well below materiality) and EX-07 (LEED Gold facilities award) present negligible risk of material misstatement and require zero incremental planning hours.',
        linkedExhibitId: 'EX-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'FND-01',
        title: 'Finding 1 — Risk-Based Allocation & Post-Ransomware Strategy Revision',
        prompt:
          'Document the Condition (flawed equal-split/revenue-bias draft & US ransomware crisis), Criteria (SA 300 ¶8 & ¶10), and Effect (required component hours & specialist pivot).',
        conditionPlaceholder:
          'Contrast Senior’s equal-split/revenue-bias draft with actual component risk profiles and the US BlackVault attack...',
        criteriaPlaceholder:
          'Cite SA 300 ¶8 (risk-based resource direction) and SA 300 ¶10 (mandatory continuous planning revision)...',
        effectPlaceholder:
          'State revised component hours (IND 140, US 280, UK 220, CRY 260 = 900 hrs) and substantive pivot...',
        modelCondition:
          'Audit Senior’s draft (EX-05) proposed equal-split (150 hrs each) or revenue-biased (360 hrs to Low-Risk IND-HQ, 36 hrs to Extreme-Risk CRY-DK) allocation. Meanwhile, the 18 Feb 2026 BlackVault ransomware attack on US-ERP (EX-03) encrypted 42 days of Q4 sub-ledgers, destroying ITGC reliance and creating an ₹80.00 Cr unreconciled Revenue/AR suspense gap.',
        modelCriteria:
          'SA 300 ¶8 requires allocating engagement resources based on assessed Risks of Material Misstatement (not equal split or revenue size). SA 300 ¶10 mandates updating the overall audit strategy and audit plan continuously whenever unexpected events invalidate prior risk/control assumptions.',
        modelEffect:
          'Audit hours must follow risk: IND-HQ 140 hrs, UK-ACT 220 hrs (plus SA 620 actuary), CRY-DK 260 hrs (plus blockchain specialist), and US-ERP revised upward from 120 hrs to 280 hrs (+160 hrs forensic/substantive reconstruction) = 900 total required hours.',
      },
      {
        id: 'FND-02',
        title: 'Finding 2 — Component Materiality Aggregation Trap',
        prompt:
          'Document why setting Component Materiality equal to ₹50 Cr Group Materiality fails and specify the prudent threshold.',
        conditionPlaceholder:
          'Describe the proposal in EX-05 to apply ₹50.00 Cr materiality across all four group units...',
        criteriaPlaceholder:
          'Cite SA 320 / SA 600 component materiality and aggregation-risk prevention principles...',
        effectPlaceholder:
          'Quantify the aggregation danger and state the ₹10.00 Cr Component Materiality required...',
        modelCondition:
          'Both the Audit Senior’s draft and Group CFO (EX-05) proposed setting Component Materiality at ₹50.00 Cr (100% of Group Overall Materiality) across all four components to shrink sample sizes.',
        modelCriteria:
          'Under SA 320 and group audit materiality principles (SA 600), Component Materiality MUST be set strictly lower than Group Materiality (here, ₹10.00 Cr vs. ₹50.00 Cr) to reduce to an appropriately low level the probability that the aggregate of uncorrected and undetected misstatements across components exceeds Group Materiality.',
        modelEffect:
          'Using ₹50.00 Cr per unit could permit up to ~₹200 Cr of unadjusted misstatements across 4 units (and would miss both UK’s ₹14.50 Cr pension error and Crypto’s ₹18.00 Cr Q3 valuation exception!). Setting Component Materiality at ₹10.00 Cr secures aggregation safety.',
      },
      {
        id: 'FND-03',
        title: 'Finding 3 — Engagement Budget Deficit & Mandatory Fee/Scope Governance Discussion',
        prompt:
          'Document the cross-exhibit discovery comparing required hours against funded hours in EX-04 and the required partner/TCWG escalation.',
        conditionPlaceholder:
          'Reconcile required post-ransomware hours & specialist needs against the 600-hour / ₹30.00 L budget in EX-04...',
        criteriaPlaceholder:
          'Cite SQC 1 (still in force — ICAI deferred SQM 1/2), SA 220, SA 300 ¶8/¶10, and SA 705 scope limitation...',
        effectPlaceholder:
          'Quantify the 300-hour / ₹15.00 L shortfall and explain why formal fee/scope renegotiation with TCWG is mandatory...',
        modelCondition:
          'Cross-checking EX-01 + EX-03 (900 required hours plus SA 620 actuarial, IT forensics, and blockchain specialists) against EX-04 (600 funded core hours capped at ₹30.00 Lakhs fixed fee @ ₹5,000/hr blended rate; zero specialist budget) reveals a 300-hour / ₹15.00 Lakhs funding deficit—while the Group CFO demands absorbing the +160 US hours by gutting Crypto and UK testing.',
        modelCriteria:
          'Under SQC 1 (in force in India; ICAI deferred SQM 1 & SQM 2 on 31 March 2026) and SA 220, the firm must ensure sufficient appropriate resources and competence are assigned; fixed-fee commercial pressure can NEVER justify under-auditing Extreme/High-risk components. Under SA 300 ¶10 & SA 210, significant scope/risk changes require formal fee and scope renegotiation with Management and the Audit Committee (TCWG).',
        modelEffect:
          'The Engagement Partner must formally escalate the 300-hour / ₹15.00 Lakhs resource gap (plus SA 620 specialists) to the Audit Committee. If management refuses necessary resources/scope—preventing audit of the ₹80 Cr US gap, ₹310 Cr Crypto Desk, or ₹460 Cr UK Pensions—the firm must evaluate a Scope Limitation modification (Qualified/Disclaimer under SA 705) or withdrawal.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'Risk-Based Resource Allocation & Component Materiality (SA 300 ¶8 & SA 320)',
      context:
        'Audit Senior Rohan (EX-05) proposed either an equal-split hour plan (150 hrs per unit) or a revenue-weighted plan (360 hrs to Indian Parent, 36 hrs to Crypto Desk), paired with ₹50.00 Cr Component Materiality across every subsidiary.',
      prompt:
        'Which planning framework strictly complies with SA 300 ¶8 and group component materiality rules?',
      options: [
        {
          id: 'opt-a',
          text: 'Focus hours/specialists on Extreme-Risk Crypto & High-Risk UK Pensions (plus US ERP); set Component Materiality at ₹10 Cr (< ₹50 Cr Group).',
        },
        {
          id: 'opt-b',
          text: 'Put 60% of hours on Indian Parent (₹5,040 Cr revenue); set Component Materiality at ₹50 Cr India / ₹25 Cr foreign.',
        },
        {
          id: 'opt-c',
          text: 'Split hours equally (25% per unit) across all four jurisdictions, setting Component Materiality at ₹50 Cr everywhere.',
        },
        {
          id: 'opt-d',
          text: 'Allocate 90% of hours strictly to Crypto Desk and US Subsidiary, leaving zero hours for Indian Parent and UK Subsidiary with ₹1 Cr materiality.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 300 ¶8; SA 320 ¶10–11; SA 600',
      debriefExplanation:
        'Under SA 300 ¶8, audit effort follows Risk of Material Misstatement (RMM)—NOT equal slices and NOT revenue share! Indian Parent (60% of revenue, clean 3-year SAP track record) requires lean oversight (140 hrs), while Crypto Desk (6% of revenue, ₹18 Cr Q3 valuation/custody exception) and UK Pensions (₹14.50 Cr PY actuarial error) require heavy senior/specialist hours. Simultaneously, setting Component Materiality at ₹10.00 Cr (strictly below ₹50.00 Cr Group Materiality) prevents uncorrected misstatements across 4 units from aggregating above ₹50.00 Cr (and ensures errors like UK’s ₹14.50 Cr and Crypto’s ₹18.00 Cr are caught!).',
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'Continuous Planning Revision After US ERP Ransomware (SA 300 ¶10)',
      context:
        'On 18 February 2026 (EX-03), the BlackVault ransomware attack encrypted 42 days of US Subsidiary Q4 Oracle ERP sub-ledgers, leaving an ₹80.00 Cr unreconciled Revenue/AR suspense variance.',
      prompt:
        'What mandatory planning action does SA 300 ¶10 require once the US ERP ransomware report is received?',
      options: [
        {
          id: 'opt-a',
          text: 'Revise strategy/plan (SA 300 ¶10): drop US ITGC reliance, add forensics & +160 hrs on ₹80 Cr suspense, document per ¶12.',
        },
        {
          id: 'opt-b',
          text: 'Keep the baseline 120-hour IT-reliant plan locked as written in the original US-ERP planning memo.',
        },
        {
          id: 'opt-c',
          text: 'Accept IT’s restoration memo for the ₹80 Cr suspense gap and defer Q4 US revenue tests to FY 2026–27 opening balances.',
        },
        {
          id: 'opt-d',
          text: 'Exclude US-ERP from FY 2025–26 consolidated audit scope as a force-majeure cyber event, adding only a brief SA 580 representation letter note.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-03'],
      weight: 1.0,
      standardReference: 'SA 300 ¶10 & ¶12; SA 315; SA 330',
      debriefExplanation:
        'Planning is NOT a discrete phase—it is a continual and iterative process (SA 300 ¶2 & ¶10). When unexpected events like the BlackVault ransomware attack destroy ITGC reliance and create an ₹80.00 Cr suspense gap (160% of Group Materiality!), SA 300 ¶10 mandates updating both the Overall Audit Strategy and detailed Audit Plan immediately—shifting to substantive forensic reconstruction (+160 hrs) and documenting the significant planning changes and reasons under SA 300 ¶12.',
    },
    {
      id: 'dec-3',
      stage: 'testing',
      title: 'Resolving the Hidden Budget Shortfall & CFO’s Reallocation Ultimatum',
      context:
        'Cross-checking required post-ransomware risk hours (EX-01 + EX-03) against funded staff hours (EX-04) revealed a major resource and specialist deficit under the ₹30.00 Lakhs fixed-fee cap. In EX-05, the Group CFO refuses any fee increase and tells you to pull hours out of Crypto Desk and UK Pensions to fund US ERP.',
      prompt:
        'How must the Group Engagement Partner respond under SA 300, SQC 1, SA 220, and SA 210?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse cutting Crypto/UK hours; escalate 300-hr/₹15 L shortfall & SA 620 needs to TCWG—under SQC 1/SA 705 scope limits trigger modification.',
        },
        {
          id: 'opt-b',
          text: 'Cut 100 hrs from Crypto Desk and 60 hrs from UK Pensions to stay inside the ₹30 L cap silently.',
        },
        {
          id: 'opt-c',
          text: 'Keep 900 hrs on paper, absorb 300 unbilled overtime hrs, and skip external SA 620 specialists to retain client goodwill.',
        },
        {
          id: 'opt-d',
          text: 'Raise Component Materiality from ₹10.00 Cr to ₹45.00 Cr across all four units so automated sample sizes shrink inside 600 funded hours.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SQC 1 [ICAI Deferred SQM 1/2]; SA 220; SA 300 ¶8 & ¶10; SA 210; SA 705 (Revised)',
      debriefExplanation:
        'Cross-checking EX-01 + EX-03 (900 required hrs) against EX-04 (600 funded hrs @ ₹5,000/hr = ₹30.00 L) exposes a 300-hour / ₹15.00 L deficit—plus ZERO budgeted SA 620 specialist hours! Under SQC 1 (still in force in India after ICAI deferred SQM 1 & SQM 2 on 31 March 2026) and SA 220, commercial fee pressure NEVER justifies under-auditing Extreme-Risk Crypto, High-Risk UK Pensions, or manipulating materiality upward to shrink sample sizes. Nor can untrained core staff replace SA 620 actuaries/forensic specialists via "eat-the-time" pressure. Formal fee and scope escalation to the Audit Committee is mandatory.',
    },
    {
      id: 'dec-4',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Group CFO’s "Small Subsidiary & Fixed-Fee Contract" Pushback',
      context:
        'In the pre-Audit Committee planning call, Group CFO Raghavendra Menon challenges your ₹15.00 Lakhs fee-revision proposal with a partly reasonable commercial argument.',
      dialogue: [
        {
          speaker: 'Raghavendra Menon',
          role: 'Group CFO, Kaveri Global Technologies Ltd.',
          statement:
            'Look, I’m willing to meet you halfway—we will pay ₹8.00 Lakhs extra strictly for the unexpected 160-hour US ransomware forensic work because that was an unforeseen cyber incident. But I will NOT pay another ₹7.00 Lakhs for the other 140 hours! Your own firm bid ₹30.00 Lakhs (600 hours) for the baseline audit—you underestimated the baseline hours yourselves, and the Singapore Crypto Desk is only 6% of Group Revenue! Take the 140-hour gap out of Crypto Desk or absorb it internally—don’t raise our baseline fee!',
        },
      ],
      prompt:
        'What is the most commercially astute AND standards-compliant partner response under SQC 1, SA 220, and SA 300?',
      options: [
        {
          id: 'opt-a',
          text: 'Execute all 900 risk-based hrs + SA 620 specialists; negotiate ₹8 L+ ransomware variation with TCWG and absorb any firm underbid internally.',
        },
        {
          id: 'opt-b',
          text: 'Accept ₹8 L and trim 140 hrs from Crypto Desk and India to preserve 100% billing realization.',
        },
        {
          id: 'opt-c',
          text: 'Halt US ransomware and Crypto fieldwork completely until CFO signs a full ₹15 L fee increase covering the underbid.',
        },
        {
          id: 'opt-d',
          text: 'Accept the ₹8.00 L variation and drop the SA 620 actuary and blockchain specialist so the core audit team completes fieldwork within 760 hours.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SQC 1 [ICAI Deferred SQM 1/2]; SA 220; SA 300 ¶8 & ¶10; ICAI Code of Ethics',
      debriefExplanation:
        'The CFO’s point has a genuinely reasonable commercial half: the firm DID under-scope the baseline bid (600 hrs vs. 740 baseline hrs needed!), whereas the +160 hr US ransomware surge (₹8.00 L @ ₹5,000/hr + IT forensics) is an indisputable unforeseen scope change! Under SQC 1 and SA 220, audit quality is NEVER negotiable against realization targets: (1) the firm must NEVER cut Extreme-Risk Crypto (260 hrs) or High-Risk UK Pensions (220 hrs) or drop SA 620 specialists; (2) the partner negotiates the legitimate ransomware/specialist scope variation with the Audit Committee; and (3) even if the firm must absorb part of its own baseline under-bidding commercially, ALL 900 risk-based hours and specialist procedures MUST be performed in full!',
    },
    {
      id: 'dec-5',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Component Auditor Materiality & Group Oversight Pushback',
      context:
        'When issuing Group Audit Instructions to the UK and US component teams, the US Component Audit Partner pushes back on your ₹10.00 Cr Component Materiality limit.',
      dialogue: [
        {
          speaker: 'James Miller, CPA',
          role: 'Component Audit Partner — US Subsidiary (Kaveri Cloud Americas Inc.)',
          statement:
            'Setting Component Materiality at ₹10.00 Cr for our US Subsidiary (₹1,680 Cr revenue, ₹180 Cr PBT) is overly restrictive! Even on a standalone statutory basis, 5% of US PBT is ₹9.00 Cr—actually close—but why not set US Component Materiality at ₹35.00 Cr and Indian Parent at ₹40.00 Cr since Group Materiality is ₹50.00 Cr? If we use ₹35.00 Cr, we can test far fewer invoices across that ₹80.00 Cr BlackVault ransomware suspense account and finish a week early!',
        },
      ],
      prompt:
        'How must you respond as Principal Group Auditor to protect aggregation safety and comply with SA 320 / SA 600?',
      options: [
        {
          id: 'opt-a',
          text: 'Hold ₹10 Cr Component Materiality: raising US to ₹35 Cr/India to ₹40 Cr breaches ₹50 Cr aggregation risk, especially with ₹80 Cr ransomware suspense.',
        },
        {
          id: 'opt-b',
          text: 'Raise US to ₹35 Cr (20% revenue) since 5% consolidated PBT is ₹50 Cr, keeping India at ₹40 Cr.',
        },
        {
          id: 'opt-c',
          text: 'Let each component auditor pick their own Component Materiality without SA 600 Principal Auditor oversight across legal units.',
        },
        {
          id: 'opt-d',
          text: 'Lower Group Overall Materiality from ₹50.00 Cr to ₹10.00 Cr instead so Group Materiality equals Component Materiality uniformly across all entities.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-03', 'EX-05'],
      weight: 1.0,
      standardReference: 'SA 320 ¶10–11; SA 600; SA 300 ¶8–10',
      debriefExplanation:
        'Under group materiality principles (SA 320 & SA 600), Component Materiality must be strictly lower than Group Materiality (₹50.00 Cr) so that the aggregate of uncorrected and undetected misstatements across IND-HQ, US-ERP, UK-ACT, and CRY-DK does not exceed ₹50.00 Cr. Setting US at ₹35 Cr and India at ₹40 Cr could let ₹34 Cr (US) + ₹39 Cr (IND) = ₹73 Cr of misstatements slip through undetected (> ₹50 Cr Group Materiality)! Furthermore, the ₹80.00 Cr US ransomware suspense variance is 160% of Group Materiality and 800% of Component Materiality—it demands tighter, NOT looser, substantive scrutiny.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Written Strategy & Audit Plan — Overall Audit Strategy & Revised Group Audit Plan Memo (SA 300)',
      prompt:
        'Draft a comprehensive **Overall Audit Strategy and Revised Group Audit Plan Memorandum** addressed to the Group Engagement Partner and Audit Committee of Kaveri Global Technologies Ltd. for FY 2025–26 under SA 300, SA 320, SA 600, SA 620, and SQC 1. Your document must cover:\n' +
        '1. **Materiality & Aggregation Architecture**: Group Overall Materiality (₹50.00 Cr = 5% of ₹1,000 Cr PBT), Performance Materiality (₹37.50 Cr), and Component Materiality (₹10.00 Cr strictly below ₹50.00 Cr to prevent multi-component aggregation failures).\n' +
        '2. **Risk-Based Resource Allocation (SA 300 ¶8)**: Exact component risk ratings and hour allocation across all four units (`IND-HQ` 140 hrs, `US-ERP` 280 hrs [120 baseline + 160 surge], `UK-ACT` 220 hrs, `CRY-DK` 260 hrs = **900 hours**), explicitly rejecting equal-split and revenue-bias shortcuts.\n' +
        '3. **Continuous Planning Revision — US ERP Ransomware (SA 300 ¶10 & ¶12)**: Specific Audit Plan changes for `US-ERP` following the 18 Feb 2026 BlackVault attack (revoking Q4 ITGC reliance, IT forensic log verification, manual voucher reconstruction, and direct customer AR confirmations over the ₹80.00 Cr suspense gap).\n' +
        '4. **SA 620 Specialist Deployment**: Independent Actuary (`UK-ACT` ₹460 Cr pension obligations), Blockchain/Valuation Specialist (`CRY-DK` ₹310 Cr digital assets & ₹18 Cr Q3 exception), and IT Forensics Specialist (`US-ERP`).\n' +
        '5. **Resource Sufficiency, Fee & Scope Governance (SQC 1 & SA 220)**: Reconciling 900 required hours vs. 600 funded hours (`EX-04`, ₹30.00 Lakhs @ ₹5,000/hr) = **300-hour / ₹15.00 Lakhs shortfall**, distinguishing unforeseen ransomware variation (₹8.00 L + specialists) from baseline under-scoping (140 hrs), and confirming zero compromise on audit quality.',
      guidanceNote:
        'Organize with crisp executive headings and exact reconciled figures. Remember: SQC 1 is still in force in India (do not cite SQM 1/2 as effective).',
      recommendedWords: '450–650 words',
      minWordCount: 315,
      modelAnswer: [
        'MEMORANDUM — OVERALL AUDIT STRATEGY & REVISED GROUP AUDIT PLAN (FY 2025–26)',
        'Client: Kaveri Global Technologies Ltd. (KGT Group) | Consolidated Revenue: ₹8,400.00 Cr | Consolidated PBT: ₹1,000.00 Cr',
        'Prepared By: Group Audit Manager (Deshmukh, Sen & Co.) | Standards: SA 300, SA 320, SA 600, SA 315, SA 330, SA 620, SQC 1 & SA 220',
        '1. Group & Component Materiality Framework (SA 320 & SA 600): Group Overall Materiality is established at ₹50.00 Cr (5% of ₹1,000.00 Cr Consolidated PBT), with Group Performance Materiality at ₹37.50 Cr (75%). To prevent uncorrected and undetected misstatements across four components from aggregating above ₹50.00 Cr, Component Materiality is fixed strictly lower at ₹10.00 Cr per significant unit (rejecting the flawed ₹50.00 Cr proposal in EX-05, which would have missed prior UK actuarial errors of ₹14.50 Cr and Crypto Q3 valuation exceptions of ₹18.00 Cr).',
        '2. Risk-Based Component Allocation (SA 300 ¶8): Both equal-split (150 hrs/unit) and revenue-bias (60% / 360 hrs to Indian Parent) approaches are rejected. Resources follow assessed Risk of Material Misstatement (RMM): • IND-HQ (60% revenue; Low-Moderate Risk; 3-year clean SAP track record): 140 hrs (lean ITGC refresh + focused substantive testing). • UK-ACT (14% revenue; High Risk; ₹460 Cr pension liability & ₹14.50 Cr PY actuarial misstatement): 220 hrs. • CRY-DK (6% revenue; Extreme Risk; new FY26 desk, ₹310 Cr volatile digital assets & ₹18.00 Cr Q3 valuation/custody exception): 260 hrs. • US-ERP (20% revenue; Revised High/Significant Risk post-ransomware): 280 hrs (120 baseline + 160 incremental). Total Revised Group Requirement = 900 Hours.',
        '3. Continuous Planning Revision — US ERP Ransomware Audit Plan (SA 300 ¶10 & ¶12): Following the 18 Feb 2026 BlackVault ransomware encryption of 42 days of Q4 Oracle ERP sub-ledgers leaving an ₹80.00 Cr unreconciled Revenue/AR suspense variance (160% of Group Materiality; EX-03), we formally update our Audit Plan: (a) withdraw Q4 ITGC and automated billing reliance; (b) deploy an IT Forensics Specialist to verify backup restoration integrity; (c) execute 100% substantive voucher reconstruction of the ₹80.00 Cr suspense balance from raw SaaS usage logs and bank receipts; and (d) send direct positive AR confirmations to major US enterprise customers. All changes and reasons are documented under SA 300 ¶12.',
        '4. Specialist Deployment (SA 620): Engage three independent specialists excluded from the original staffing roster: (i) Qualified Actuary for UK-ACT pension discount/mortality assumptions; (ii) Blockchain & Digital-Asset Valuation Specialist for CRY-DK private-key custody proofs and Level 3 token pricing; and (iii) IT Forensics Specialist for US-ERP ransomware log integrity.',
        '5. Budget Sufficiency, Fee & Scope Governance (SQC 1 & SA 220): Cross-checking 900 required hours against EX-04’s approved staffing budget (600 funded hours across 11 core staff at ₹5,000/hr blended rate = ₹30.00 Lakhs fixed cap; zero specialist hours) reveals a **300-hour / ₹15.00 Lakhs shortfall** (140-hour baseline under-scoping + 160-hour unforeseen ransomware surge). Under SQC 1 (currently in force in India; ICAI deferred SQM 1 & SQM 2) and SA 220, we strictly reject CFO demands to cut Crypto Desk or UK Pensions hours. We will formally present a scope and fee variation to the Audit Committee covering the unforeseen US ransomware surge (₹8.00 Lakhs + SA 620 specialist fees), while committing to perform ALL 900 risk-based hours regardless of baseline fee recovery—warning that any client-imposed scope restriction on US, Crypto, or UK will trigger SA 705 opinion modification or withdrawal considerations.',
      ],
      keyTerms: [
        { term: '50.00', aliases: ['₹50 Cr', 'Group Materiality', '1,000'], rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: '10.00', aliases: ['₹10 Cr', 'Component Materiality', 'aggregation'], rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: 'SA 300 ¶8', aliases: ['risk-based', 'revenue-bias', 'equal-split'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: 'SA 300 ¶10', aliases: ['continuous planning', 'ransomware', 'BlackVault', '80.00', '160'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: '900', aliases: ['140', '280', '220', '260'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: '300', aliases: ['600', '15.00', '₹15 Lakhs', '5,000'], rubricPointId: 'r1-5', minOccurrences: 1 },
        { term: 'SA 620', aliases: ['Actuary', 'Blockchain', 'IT Forensics', 'specialist'], rubricPointId: 'r1-4', minOccurrences: 1 },
        { term: 'SQC 1', aliases: ['SA 220', 'Audit Committee', 'fee', 'scope', 'SA 705'], rubricPointId: 'r1-5', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r1-1',
          criterion: 'Group & Component Materiality Architecture (SA 320 / SA 600)',
          detail: 'Sets Group Materiality at ₹50.00 Cr (5% of ₹1,000 Cr PBT) and Component Materiality strictly lower at ₹10.00 Cr, clearly explaining aggregation-risk protection.',
          maxPoints: 6,
        },
        {
          id: 'r1-2',
          criterion: 'Risk-Based Resource Allocation Across All 4 Units (SA 300 ¶8)',
          detail: 'Rejects equal-split and revenue-bias traps; accurately allocates IND-HQ 140 hrs, US-ERP 280 hrs, UK-ACT 220 hrs, and CRY-DK 260 hrs = 900 hrs based on RMM and prior-year exceptions.',
          maxPoints: 6,
        },
        {
          id: 'r1-3',
          criterion: 'Continuous Planning Revision for US Ransomware (SA 300 ¶10 & ¶12)',
          detail: 'Details withdrawal of Q4 ITGC reliance, IT forensics, manual reconstruction, and direct AR confirmations over the ₹80.00 Cr suspense gap (+160 hrs), plus SA 300 ¶12 documentation.',
          maxPoints: 6,
        },
        {
          id: 'r1-4',
          criterion: 'SA 620 Specialist Integration',
          detail: 'Specifies independent Actuary (UK Pensions), Blockchain/Valuation Specialist (Crypto Desk), and IT Forensics Specialist (US Ransomware).',
          maxPoints: 4,
        },
        {
          id: 'r1-5',
          criterion: 'Hidden Budget Shortfall Reconciliation & SQC 1 / Fee Governance',
          detail: 'Reconciles 900 required vs. 600 funded hours = 300-hour / ₹15.00 Lakhs deficit (distinguishing unforeseen ₹8.00 L ransomware surge vs. 140-hr baseline gap), rejects cutting Crypto/UK hours, cites SQC 1/SA 220 (not SQM 1/2), and escalates to Audit Committee.',
          maxPoints: 8,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-1',
      title: 'Risk-Based Hour Allocation Under SA 300 ¶8 (Avoiding Equal-Split & Revenue-Bias Traps)',
      summary:
        'Rejected equal-split (150 hrs/unit) and revenue-bias (360 hrs to 60%-revenue Low-Risk Indian Parent) allocations; directed heavy audit hours to Extreme-Risk Crypto Desk (260 hrs; ₹18 Cr Q3 exception) and High-Risk UK Pensions (220 hrs; ₹14.50 Cr PY error) while keeping Indian Parent lean (140 hrs).',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-05'],
      standardReference: 'SA 300 ¶8; SA 315',
      detectionDecisionIds: ['dec-1'],
      detectionSampleIds: ['SMP-01', 'SMP-02'],
    },
    {
      id: 'iss-2',
      title: 'Continuous Planning Revision Under SA 300 ¶10 — US ERP BlackVault Ransomware',
      summary:
        'Dynamically revised the Overall Audit Strategy and Audit Plan after the 18 Feb 2026 ransomware attack encrypted 42 days of Q4 US ERP sub-ledgers and left an ₹80.00 Cr unreconciled suspense gap: revoked Q4 ITGC reliance, added +160 substantive/forensic hours (120 → 280 hrs), and documented changes under SA 300 ¶12.',
      provingExhibitIds: ['EX-01', 'EX-03'],
      standardReference: 'SA 300 ¶10 & ¶12; SA 315; SA 330',
      detectionDecisionIds: ['dec-2'],
      detectionCalculationIds: ['calc-2'],
      detectionSampleIds: ['SMP-03'],
    },
    {
      id: 'iss-3',
      title: 'Component Materiality (₹10.00 Cr) Strictly Below Group Materiality (₹50.00 Cr)',
      summary:
        'Established Group Overall Materiality at ₹50.00 Cr (5% of ₹1,000 Cr PBT) and enforced ₹10.00 Cr Component Materiality across significant units (rejecting both the Senior’s ₹50 Cr and US Component Partner’s ₹35 Cr proposals) to protect against multi-component aggregation risk.',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-05'],
      standardReference: 'SA 320 ¶10–11; SA 600',
      detectionDecisionIds: ['dec-1', 'dec-5'],
      detectionCalculationIds: ['calc-1'],
      detectionSampleIds: ['SMP-04'],
    },
    {
      id: 'iss-4',
      title: 'Hidden Twist — 300-Hour / ₹15.00 Lakhs Budget Shortfall Forcing Fee & Scope Governance',
      summary:
        'Cross-checking 900 required post-ransomware hours (EX-01 + EX-03) against 600 funded staff hours (EX-04, ₹30.00 Lakhs @ ₹5,000/hr; zero specialist hours) uncovered a 300-hour / ₹15.00 Lakhs deficit (140 baseline + 160 ransomware surge). Enforced SQC 1 & SA 220 quality discipline by refusing to cut Crypto/UK hours and initiating formal fee/scope escalation with the Audit Committee.',
      provingExhibitIds: ['EX-01', 'EX-03', 'EX-04', 'EX-05'],
      standardReference: 'SQC 1 [ICAI Deferred SQM 1/2]; SA 220; SA 300 ¶8 & ¶10; SA 210',
      detectionDecisionIds: ['dec-3', 'dec-4'],
      detectionCalculationIds: ['calc-2', 'calc-3', 'calc-4'],
      detectionRequiredExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      detectionSampleIds: ['SMP-05'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-1',
      question:
        'Distinguish clearly between the "Overall Audit Strategy" (SA 300 ¶7–8) and the "Audit Plan" (SA 300 ¶9) using Kaveri Global Technologies Ltd.’s US ransomware crisis as a concrete illustration.',
      standardReference: 'SA 300 ¶7–10 & ¶A8–A14',
      suggestedAnswer:
        'The **Overall Audit Strategy** sets the broad scope, timing, and direction of the audit and guides resource allocation (e.g., setting ₹50 Cr Group / ₹10 Cr Component Materiality, deciding to deploy SA 620 specialists on UK/Crypto/US, reallocating total budget to 900 hours, and initiating TCWG fee/scope escalation). The **Audit Plan** is more detailed—specifying the exact nature, timing, and extent of risk assessment procedures (SA 315) and further audit procedures (SA 330) at the assertion level (e.g., withdrawing Q4 US-ERP ITGC testing and executing 100% manual invoice reconstruction from SaaS usage logs and positive AR confirmations on the ₹80 Cr suspense balance). Under SA 300 ¶10, a major crisis like ransomware forces simultaneous updates to BOTH.',
    },
    {
      id: 'fq-2',
      question:
        'Why does SA 300 ¶12 specifically require the auditor to document not just the final Overall Audit Strategy and Audit Plan, but also ANY SIGNIFICANT CHANGES made during the audit and the REASONS for those changes?',
      standardReference: 'SA 300 ¶12 & ¶A16–A19; SA 230',
      suggestedAnswer:
        'Documenting significant planning revisions (such as pivoting US-ERP from 120 IT-reliant hours to 280 substantive/forensic hours after BlackVault ransomware) and their rationale creates an objective audit trail under SA 230 demonstrating to an Engagement Quality Control Reviewer (EQCR under SQC 1 / SA 220) or regulatory inspector (NFRA / QRB) that the auditor responded dynamically and proportionately to emerging risks rather than executing a stale checklist.',
    },
    {
      id: 'fq-3',
      question:
        'In a fixed-fee group audit where the firm genuinely underbid the baseline hours (600 funded vs. 740 baseline required) AND an unforeseen cyber crisis adds 160 more hours, what ethical and quality-control rules govern how the partner resolves the fee shortfall?',
      standardReference: 'SQC 1 [ICAI Deferred SQM 1/2]; SA 220; ICAI Code of Ethics',
      suggestedAnswer:
        'Under SQC 1 (still in force in India after ICAI deferred SQM 1 & SQM 2 on 31 March 2026) and SA 220, commercial fee pressure or low fee realization can NEVER justify reducing necessary audit procedures, omitting SA 620 specialists, or artificially inflating materiality to shrink sample sizes. The partner should transparently negotiate a scope-change fee variation with the Audit Committee for the unforeseen ransomware/specialist work (+160 hrs / ₹8.00 L + specialists), while committing to perform all 900 risk-based hours in full (absorbing any unrecovered baseline under-bidding internally if necessary). Only if the client actively restricts audit scope or refuses access to evidence/specialists does SA 705 modification or withdrawal arise.',
    },
  ],
};
