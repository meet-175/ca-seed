import type { FinalCaseDefinition } from './types';

export const SA540_RANGE_REASONABLENESS_CASE: FinalCaseDefinition = {
  id: 'sa540-range-reasonableness',
  clientId: 'ca-final-sa540',
  caseCode: 'FIN-SA540-RR',
  title: 'SA 540 — The Range of Reasonableness',
  subtitle: 'Level 3 Patent DCF Recalculation, Retrospective Bias & SA 540 Stand-Back Review',
  auditType: 'SA 540 — Auditing Accounting Estimates & Related Disclosures',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 7,
    testing: 15,
    confrontation: 5,
    'written-report': 12,
    debrief: 6,
  },

  briefing: {
    clientName: 'Vindhya Pharma Ltd.',
    entityProfile:
      'Listed Specialty Pharmaceuticals & Therapeutics Manufacturer · ₹420.00 Cr Revenue · ₹48.00 Cr Draft PBT',
    roleTitle: 'Audit Manager (Fair Value & Complex Accounting Estimates)',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'SA 540 (Auditing Accounting Estimates — ¶3 Inherent Risk, ¶23 Range of Reasonableness, ¶25 Stand-Back Review)',
      'SA 540 ¶14, ¶32 & ¶A141 (Retrospective Review, Indicators of Management Bias & Point vs. Range)',
      'SA 620 (Using the Work of an Auditor’s Expert)',
      'Ind AS 113 (Fair Value Measurement — Level 3 Unobservable Inputs)',
      'Ind AS 36 (Impairment of Intangible Assets) & SA 580 / SA 705 (Revised)',
    ],
    background: [
      'Vindhya Pharma Ltd. carries an acquired specialty cardiovascular patent ("CardioVex-XL", expiring 31 March 2030 — 4 remaining commercial years) on its 31 March 2026 Balance Sheet at ₹100.00 Crore based on management’s Level 3 Discounted Cash Flow (DCF) valuation.',
      'Draft Financial Statements reflect Revenue of ₹420.00 Cr and Draft Profit Before Tax (PBT) of ₹48.00 Cr. Overall Materiality (5% of Draft PBT) is ₹2.40 Cr and Performance Materiality is ₹1.80 Cr.',
      'Alongside the patent valuation, year-end financial statements include Office Rent Payable (₹1.80 Cr), a Warranty Provision (₹3.20 Cr), and a Regulatory Rebate Provision (₹2.00 Cr).',
      'Review management’s 4-year CardioVex-XL DCF model, listed pharma market comparables, historical forecast realizations, the SA 620 auditor’s valuation specialist note, and internal correspondence. Assess inherent risk across the estimates, recalculate the patent DCF using corroborated industry inputs, quantify the required adjustment against the auditor’s range, and execute a holistic Stand-Back Review.',
    ],
    objectives: [
      'Evaluate inherent risk and estimation uncertainty under SA 540 ¶3 across contractual, historically observable, and Level 3 unobservable estimates.',
      'Audit management’s DCF inputs (8.0% WACC, 15.0% revenue growth, ₹2.50 Cr/yr R&D) against peer market benchmarks (12.0% WACC, 5.0% growth) and recalculate the resulting patent NPV.',
      'Cross-check multi-year forecast track records, other year-end estimates, and incentive disclosures to detect directional management bias.',
      'Apply the SA 620 expert’s ₹70.00–₹85.00 Cr Range of Reasonableness under SA 540 ¶23 (minimum ₹15.00 Cr adjustment), execute the SA 540 ¶25 Stand-Back Review, defend both in client/partner confrontations, and prepare an independent sensitivity valuation memo.',
    ],
    financialSnapshot: [
      {
        label: 'Patent Carrying Value',
        value: '₹100.00 Cr',
        sublabel: 'Ind AS 113 Level 3 DCF',
      },
      {
        label: 'Expert Reasonable Band',
        value: '₹70.00–₹85.00 Cr',
        sublabel: 'SA 620 Specialist Range',
      },
      {
        label: 'Draft Profit Before Tax',
        value: '₹48.00 Cr',
        sublabel: 'OM = ₹2.40 Cr (5% PBT)',
      },
      {
        label: 'Patent Life Remaining',
        value: '4 Years',
        sublabel: 'FY 2026–27 to FY 2029–30',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Nair: "Flagging an assumption on a checklist is not auditing a Level 3 fair value. Recalculate management’s DCF from the underlying cash flows using independent peer inputs, verify historical forecast credibility across prior filings, and make sure we step back under SA 540 ¶25 before accepting any adjusted carrying value."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Management CardioVex-XL Patent DCF Valuation Schedule (As at 31 March 2026)',
      category: 'Client Fair Value Model (Level 3)',
      date: '07 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Shows management’s exact 4-year cash flow model deriving ₹100.09 Cr (carried rounded at ₹100.00 Cr) using Base Year FY26 Gross Cash Flow ₹23.10 Cr (₹66.00 Cr revenue × 35% margin), annual R&D ₹2.50 Cr/yr (₹10.00 Cr total), aggressive 15.0% annual growth, and understated 8.0% discount rate (WACC).',
      summary:
        'Discounted Cash Flow schedule prepared by CFO Rajeev Kulkarni’s FP&A team over the patent’s remaining 4-year legal exclusivity (FY 2026–27 to FY 2029–30; zero terminal value on 31 March 2030 expiry).',
      unitNote: 'Amounts in ₹ Crore. Base FY 2025–26 Patent Revenue = ₹66.00 Cr; Post-tax operating cash margin before R&D = 35.0% (Base Gross CF₀ = ₹23.10 Cr).',
      columns: [
        { key: 'year', label: 'Projection Year', type: 'text' },
        { key: 'growthPct', label: 'Applied Growth', type: 'percent', align: 'right' },
        { key: 'grossCfCr', label: 'Gross Oper. CF (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'rdCostCr', label: 'R&D Spend (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'netFcfCr', label: 'Net FCF (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'df8Pct', label: 'DF @ 8.0% WACC', type: 'number', align: 'right' },
        { key: 'pvCr', label: 'Mgmt PV (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          year: 'Year 1 (FY 2026–27)',
          growthPct: 15.0,
          grossCfCr: 26.57,
          rdCostCr: 2.5,
          netFcfCr: 24.07,
          df8Pct: 0.9259,
          pvCr: 22.28,
        },
        {
          year: 'Year 2 (FY 2027–28)',
          growthPct: 15.0,
          grossCfCr: 30.55,
          rdCostCr: 2.5,
          netFcfCr: 28.05,
          df8Pct: 0.8573,
          pvCr: 24.05,
        },
        {
          year: 'Year 3 (FY 2028–29)',
          growthPct: 15.0,
          grossCfCr: 35.13,
          rdCostCr: 2.5,
          netFcfCr: 32.63,
          df8Pct: 0.7938,
          pvCr: 25.9,
        },
        {
          year: 'Year 4 (FY 2029–30)',
          growthPct: 15.0,
          grossCfCr: 40.4,
          rdCostCr: 2.5,
          netFcfCr: 37.9,
          df8Pct: 0.735,
          pvCr: 27.86,
        },
      ],
      footnote:
        'Computed Sum of Present Values = ₹100.09 Cr (carried by Management on Draft Balance Sheet as ₹100.00 Cr Intangible Asset). Total 4-year approved lifecycle R&D spend = ₹10.00 Cr (₹2.50 Cr/year).',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Listed Specialty Pharma Peer Benchmarks, Market WACC & R&D Corroboration',
      category: 'External Market Comparables',
      date: '08 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes objective Level 2/3 market benchmarks: specialty-pharma intangible WACC averages 12.0% (Rf 7.0% + Beta 1.0 × ERP 5.0% / post-tax pharma risk profile) vs. management’s 8.0%, and mature cardiovascular patent CAGR averages 5.0% p.a. vs. management’s 15.0%, while confirming ₹2.50 Cr/yr (₹10.00 Cr total) R&D matches signed CRO lab contracts.',
      summary:
        'Bloomberg & India Pharma Equity Research peer dataset comparing asset discount rates, mature therapeutic growth forecasts, and third-party CRO lab budget verification.',
      unitNote: 'Rates in % p.a.; Contracted R&D in ₹ Crore.',
      columns: [
        { key: 'metric', label: 'Valuation Input / Peer Metric', type: 'text' },
        { key: 'mgmtInput', label: 'Vindhya DCF Input', type: 'text' },
        { key: 'peerMedian', label: 'Industry / Peer Benchmark', type: 'text' },
        { key: 'sourceNote', label: 'Corroborating Market Evidence', type: 'text' },
      ],
      rows: [
        {
          metric: 'Asset Discount Rate (WACC)',
          mgmtInput: '8.0% p.a.',
          peerMedian: '12.0% p.a. (Range 10.0%–12.5%)',
          sourceNote:
            '5 listed Indian specialty pharma peers show weighted asset WACC of 12.0% (10-Yr RBI G-Sec 7.0% + equity/pharma risk). Vindhya’s 8.0% reflects only its secured term-loan borrowing rate.',
        },
        {
          metric: 'Annual Patent Revenue Growth (g)',
          mgmtInput: '15.0% p.a.',
          peerMedian: '5.0% p.a. (Range 4.0%–8.0%)',
          sourceNote:
            'IQVIA / AIOCD cardiovascular therapeutic maturity index forecasts 5.0% nominal growth in Years 1–4 ahead of 2030 patent cliff as competing statins enter.',
        },
        {
          metric: 'Clinical Lifecycle R&D Costs',
          mgmtInput: '₹2.50 Cr / yr (₹10.00 Cr total)',
          peerMedian: '₹2.50 Cr / yr (₹10.00 Cr total)',
          sourceNote:
            'Corroborated to signed 4-year Stability & Pharmacovigilance CRO agreements and prior-year actual R&D spend (₹2.48 Cr in FY25).',
        },
      ],
      footnote:
        'Using CF₀ = ₹23.10 Cr and R&D = ₹2.50 Cr/yr from EX-01 at Peer Benchmarks (g = 5.0%, WACC = 12.0%): Net FCFs = ₹21.76, ₹22.97, ₹24.24, ₹25.58 Cr; Discount Factors @ 12% = 0.8929, 0.7972, 0.7118, 0.6355.',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: '4-Year Forecast vs. Actual History (FY22–FY25) & Year-End Accounting Estimates Register',
      category: 'Historical Budgets & Estimate Schedule',
      date: '09 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Crucial cross-exhibit evidence (never labeled as a bias warning): Table records 4 prior years (FY22–FY25) where management projected 14.0%–16.0% specialty growth (15.0% avg) yet audited actual growth hit only 4.6%–5.4% (5.0% avg), AND reveals that Warranty (₹3.20 Cr in ₹3.20–₹4.80 Cr band) and Rebates (₹2.00 Cr in ₹2.00–₹3.50 Cr band) are also booked at the profit-maximizing extreme.',
      summary:
        'Historical comparison of prior-year specialty product growth budgets vs. audited realizations (FY 2021–22 through FY 2024–25) alongside all year-end FY 2025–26 accounting estimates.',
      unitNote: 'Growth rates in %; Estimate balances in ₹ Crore.',
      columns: [
        { key: 'recordItem', label: 'Budget Track / Estimate Line', type: 'text' },
        { key: 'mgmtFigure', label: 'Mgmt Forecast / Booked', type: 'text' },
        { key: 'auditedBench', label: 'Realized Actual / Independent Range', type: 'text' },
        { key: 'basisNote', label: 'Factual Source / Support Basis', type: 'text' },
      ],
      rows: [
        {
          recordItem: 'FY 2021–22 Specialty Revenue Growth',
          mgmtFigure: '14.0% Forecast',
          auditedBench: '4.8% Audited Actual',
          basisNote: 'Original FY22 Board Budget vs. Signed FY22 Financial Statements.',
        },
        {
          recordItem: 'FY 2022–23 Specialty Revenue Growth',
          mgmtFigure: '15.5% Forecast',
          auditedBench: '5.2% Audited Actual',
          basisNote: 'Original FY23 Board Budget vs. Signed FY23 Financial Statements.',
        },
        {
          recordItem: 'FY 2023–24 Specialty Revenue Growth',
          mgmtFigure: '16.0% Forecast',
          auditedBench: '4.6% Audited Actual',
          basisNote: 'Original FY24 Board Budget vs. Signed FY24 Financial Statements.',
        },
        {
          recordItem: 'FY 2024–25 Specialty Revenue Growth',
          mgmtFigure: '14.5% Forecast',
          auditedBench: '5.4% Audited Actual',
          basisNote: 'Original FY25 Board Budget vs. Signed FY25 Financial Statements.',
        },
        {
          recordItem: 'Office Rent Payable (FY 2025–26)',
          mgmtFigure: '₹1.80 Cr',
          auditedBench: '₹1.80 Cr (Contractual Lease)',
          basisNote: 'Signed corporate headquarters lease schedule; zero subjective judgement.',
        },
        {
          recordItem: 'Warranty / Spoilage Return Provision (FY 2025–26)',
          mgmtFigure: '₹3.20 Cr',
          auditedBench: '₹3.20 Cr – ₹4.80 Cr (Actuarial)',
          basisNote: 'Based on 5-year rolling batch expiry claims dataset.',
        },
        {
          recordItem: 'Regulatory Hospital Rebate Provision (FY 2025–26)',
          mgmtFigure: '₹2.00 Cr',
          auditedBench: '₹2.00 Cr – ₹3.50 Cr (Legal Estimate)',
          basisNote: 'Pending NPPA hospital pricing rebate assessments.',
        },
      ],
      footnote:
        'Compiled from signed FY 2021–22 to FY 2024–25 board budgets, audited financial statements, and FY 2025–26 actuarial/legal schedules.',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Auditor’s Valuation Specialist Report — FinVal Advisors LLP (SA 620)',
      category: 'Independent Expert Valuation (SA 620)',
      date: '11 April 2026',
      kind: 'document',
      issuer: 'FinVal Advisors LLP (Independent Valuation Expert Engaged by Audit Firm)',
      referenceNo: 'FINVAL-SA620-VP-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the authoritative ₹70.00–₹85.00 Crore Range of Reasonableness for CardioVex-XL based on market-supported WACC (10.0%–12.0%) and growth (4.3%–10.0%) combinations, alongside sensitivity tables proving ₹100.00 Cr lies ₹15.00 Cr above the highest defensible valuation.',
      summary:
        'Independent SA 620 valuation specialist report verifying DCF mechanics, sensitivity across WACC and revenue growth, and establishing the auditor’s ₹70.00 Cr – ₹85.00 Cr Range of Reasonableness.',
      sections: [
        {
          heading: '1. Independence, Competence & Methodology Verification (SA 620)',
          paragraphs: [
            'FinVal Advisors LLP (IBBI Registered Valuer Entity) was engaged by the statutory auditor under SA 620 with verified independence from Vindhya Pharma Ltd. Model mechanics in EX-01 (CF₀ = ₹23.10 Cr, 4-year finite patent horizon to March 2030, ₹2.50 Cr/yr approved R&D) are mathematically accurate, yielding ₹100.09 Cr under management’s 8.0% WACC and 15.0% growth inputs.',
          ],
        },
        {
          heading: '2. Sensitivity Matrix & Auditor’s Range of Reasonableness (₹70.00 Cr – ₹85.00 Cr)',
          paragraphs: [
            '• Conservative Market Boundary (12.0% WACC / 4.3% Growth): Present Value = ₹69.98 Cr ≈ ₹70.00 Cr.',
            '• Central Industry Benchmark (12.0% WACC / 5.0% Growth): Present Value = ₹71.24 Cr (Year 1 ₹19.42 + Year 2 ₹18.31 + Year 3 ₹17.25 + Year 4 ₹16.26).',
            '• Mid-Upper Reasonable Case (10.5% WACC / 8.0% Growth): Present Value = ₹79.45 Cr.',
            '• Upper Reasonable Boundary (10.0% WACC / 10.0% Growth — optimistic best-in-class specialty upside): Present Value = ₹84.53 Cr ≈ ₹85.00 Cr.',
            '• Single-Factor Isolation Checks: Fixing only growth (8.0% WACC / 5.0% g) = ₹77.88 Cr; fixing only WACC (12.0% WACC / 15.0% g) = ₹91.16 Cr (still unsupported due to unachievable 15% growth).',
          ],
        },
        {
          heading: '3. Specialist Valuation Conclusion',
          paragraphs: [
            'Any CardioVex-XL fair value between ₹70.00 Crore and ₹85.00 Crore can be supported by observable market comparables. Management’s ₹100.00 Crore balance falls ₹15.00 Crore above the top of the reasonable range.',
          ],
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Thread & Executive Incentive Note — CFO Pushback & LTIP PBT Hurdle',
      category: 'Management Correspondence & Governance',
      date: '12 April 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides the Draft PBT (₹48.00 Cr) vs. Executive LTIP Bonus Threshold (₹40.00 Cr PBT) — revealing why reducing the patent by the minimum ₹15.00 Cr cuts Restated PBT to ₹33.00 Cr (below ₹40.00 Cr) and why management systematically pushed every estimate toward upper-profit limits.',
      subject: 'RE: CardioVex-XL Valuation & FY 2025–26 Executive LTIP Vesting Threshold',
      summary:
        'Correspondence from CFO Rajeev Kulkarni defending 8% WACC and 15% growth, plus HR Compensation Committee extract setting ₹40.00 Cr PBT as the vesting cliff for senior management bonuses.',
      thread: [
        {
          id: 'msg-1',
          from: 'Rajeev Kulkarni, CFO <r.kulkarni@vindhyapharma.in>',
          to: 'Audit Manager <audit.manager@pkb-ca.in>',
          timestamp: '10 April 2026, 11:20 IST',
          body: [
            'Team,',
            'Regarding CardioVex-XL (₹100.00 Cr): our secured bank loan carries 8.0% interest, so using an 8.0% discount rate in EX-01 is completely logical! And management targets 15.0% annual growth under our aggressive hospital field-force plan.',
            'More importantly, Level 3 DCF valuations are inherently subjective estimates. There is no single "right" answer, so audit cannot force a write-down just because another analyst picked different inputs.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Vindhya Pharma Compensation Committee Secretary <comp@vindhyapharma.in>',
          to: 'Audit File — Governance Extract (FY 2025–26)',
          timestamp: '11 April 2026, 15:00 IST',
          attachmentLabel: 'FY26_LTIP_Bonus_Clause_4.pdf',
          body: [
            'Remuneration Note (Clause 4.2): Under the FY 2025–26 Senior Executive Long-Term Incentive Plan (LTIP), the ₹6.50 Cr CFO/CXO cash performance pool vests ONLY IF Audited Profit Before Tax equals or exceeds ₹40.00 Crore. Draft FY 2025–26 PBT stands at ₹48.00 Crore.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Head Office Administrative & Staff Canteen Expense Schedule (FY 2025–26)',
      category: 'Routine Operating Expenses (Distractor)',
      date: '09 April 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: Monthly headquarters canteen, housekeeping, and security vendor bills totaling ₹1.44 Cr reconcile cleanly to GST invoices and bank payouts. Unrelated to Level 3 patent valuation.',
      summary:
        'Quarterly summary of routine administrative and employee welfare facility vouchers for corporate headquarters.',
      unitNote: 'Amounts in ₹ Lakhs.',
      columns: [
        { key: 'quarter', label: 'Quarter', type: 'text' },
        { key: 'canteenL', label: 'Canteen (₹ L)', type: 'currency', align: 'right' },
        { key: 'housekeepL', label: 'Housekeeping (₹ L)', type: 'currency', align: 'right' },
        { key: 'securityL', label: 'Security (₹ L)', type: 'currency', align: 'right' },
        { key: 'totalL', label: 'Total (₹ L)', type: 'currency', align: 'right' },
      ],
      rows: [
        { quarter: 'Q1 FY26', canteenL: 16.0, housekeepL: 11.0, securityL: 9.0, totalL: 36.0 },
        { quarter: 'Q2 FY26', canteenL: 16.0, housekeepL: 11.0, securityL: 9.0, totalL: 36.0 },
        { quarter: 'Q3 FY26', canteenL: 16.0, housekeepL: 11.0, securityL: 9.0, totalL: 36.0 },
        { quarter: 'Q4 FY26', canteenL: 16.0, housekeepL: 11.0, securityL: 9.0, totalL: 36.0 },
      ],
      footnote: '100% vouched to tax invoices and monthly NEFT transfers (₹1.44 Cr annual).',
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Routine Corporate Wordmark & Packaging Trademark Renewal Filings',
      category: 'Statutory IP Filings (Distractor)',
      date: '04 April 2026',
      kind: 'document',
      issuer: 'Vindhya Pharma Legal & IP Compliance Cell',
      referenceNo: 'IP-TM-2026-RENEW',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: Standard 10-year Class-5 wordmark renewal receipts totaling ₹4.20 Lakhs expensed in Legal Fees; has zero connection to the ₹100.00 Cr CardioVex-XL patent DCF.',
      summary:
        'Registry receipts confirming timely 10-year renewal fee payments for packaging brand logos with the Controller General of Patents, Designs and Trade Marks.',
      sections: [
        {
          heading: 'Wordmark Renewal Summary',
          paragraphs: [
            'Vindhya Pharma paid ₹4.20 Lakhs in routine statutory renewal fees across 14 retail packaging wordmarks during Q3 FY 2025–26, correctly expensed under Legal & Professional Charges.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-benchmark-dcf',
      stage: 'testing',
      title: 'Recalculate Patent DCF Valuation Under Industry Benchmarks (12.0% WACC, 5.0% Growth)',
      prompt:
        'Recompute the 4-year CardioVex-XL Patent Present Value using EX-01’s exact Base Gross Cash Flow (`₹23.10 Cr` growing at **`5.0% p.a.`**), subtracting approved annual R&D of `₹2.50 Cr/year`, and discounting at the **`12.0%`** industry peer WACC (EX-02). Enter the **Recalculated NPV in ₹ Crore** (to 2 decimal places).',
      formatHint: 'Enter value in ₹ Crore up to 2 decimal places (e.g., 74.50)',
      unitLabel: '₹ Crore',
      expectedValue: 71.24,
      tolerance: 0.25,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      solutionSteps:
        'Year 1 Net FCF = (23.10 × 1.05 − 2.50) = 21.755 ÷ 1.12¹ = ₹19.42 Cr. Year 2 Net FCF = (23.10 × 1.05² − 2.50) = 22.968 ÷ 1.12² = ₹18.31 Cr. Year 3 Net FCF = (23.10 × 1.05³ − 2.50) = 24.241 ÷ 1.12³ = ₹17.25 Cr. Year 4 Net FCF = (23.10 × 1.05⁴ − 2.50) = 25.581 ÷ 1.12⁴ = ₹16.26 Cr. Total Recalculated Benchmark NPV = 19.42 + 18.31 + 17.25 + 16.26 = ₹71.24 Crore (confirming it sits squarely inside EX-04’s ₹70.00–₹85.00 Cr range).',
    },
    {
      id: 'calc-min-misstatement',
      stage: 'testing',
      title: 'Minimum Quantified Patent Misstatement Under SA 540 ¶23',
      prompt:
        'Compare Management’s carrying value (`₹100.00 Cr` in EX-01) against the SA 620 specialist’s Range of Reasonableness (`₹70.00 – ₹85.00 Cr` in EX-04). Under **SA 540 ¶23 & ¶A141**, compute the **minimum misstatement (`₹ Crore`)** requiring downward adjustment.',
      formatHint: 'Enter value in ₹ Crore up to 2 decimal places (e.g., 12.50)',
      unitLabel: '₹ Crore',
      expectedValue: 15.0,
      tolerance: 0.1,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-04'],
      solutionSteps:
        'Under SA 540 ¶23 & ¶A141, when management’s point estimate (₹100.00 Cr) falls outside the auditor’s Range of Reasonableness (₹70.00 – ₹85.00 Cr), the misstatement is NOT LESS THAN the difference between management’s point estimate and the nearest point of the auditor’s range: ₹100.00 Cr − ₹85.00 Cr = ₹15.00 Crore (6.25× Overall Materiality of ₹2.40 Cr).',
    },
    {
      id: 'calc-restated-pbt',
      stage: 'confrontation',
      title: 'Restated Profit Before Tax After Minimum ₹15.00 Cr Patent Write-Down',
      prompt:
        'Deduct the minimum **`₹15.00 Cr`** patent impairment/fair-value adjustment from Vindhya Pharma’s Draft PBT (**`₹48.00 Cr`** in EX-05) to determine **Restated PBT (`₹ Crore`)**—and compare it with the `₹40.00 Cr` Executive LTIP Bonus threshold.',
      formatHint: 'Enter value in ₹ Crore up to 2 decimal places (e.g., 35.00)',
      unitLabel: '₹ Crore',
      expectedValue: 33.0,
      tolerance: 0.1,
      weight: 1.0,
      referenceExhibitIds: ['ex-04', 'ex-05'],
      solutionSteps:
        'Draft PBT = ₹48.00 Cr. Less minimum patent write-down to the ₹85.00 Cr upper boundary = ₹15.00 Cr → Restated PBT = ₹48.00 Cr − ₹15.00 Cr = ₹33.00 Cr (falling ₹7.00 Cr BELOW the ₹40.00 Cr LTIP senior-executive bonus vesting trigger in EX-05!).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Inspect the valuation inputs, benchmark comparables, historical budgets, and peer accounting estimates below to verify raw numbers across EX-01 through EX-05 and document your Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-dcf-wacc',
        referenceCode: 'DCF-WACC',
        area: 'Discount Rate Input',
        description: 'Management 8.0% WACC (EX-01 / EX-05) vs. Peer WACC (EX-02)',
        recordedAmountLabel: '8.0% vs. 12.0%',
        linkedExhibitId: 'ex-02',
        hasException: true,
        vouchingResult:
          'Management applied 8.0% (equal to Vindhya Pharma’s senior bank borrowing rate in EX-05). Five listed Indian specialty-pharma peers exhibit an average asset-risk WACC of 12.0% (range 10.0%–12.5%). Using 8.0% instead of 12.0% (at 15% growth) adds ₹8.93 Cr alone (₹100.09 Cr vs ₹91.16 Cr in EX-04).',
      },
      {
        id: 'smp-dcf-growth',
        referenceCode: 'DCF-GROWTH',
        area: 'Revenue Growth Input',
        description: 'Management 15.0% CAGR (EX-01) vs. IQVIA Benchmark & Prior Budgets (EX-02 / EX-03)',
        recordedAmountLabel: '15.0% vs. 5.0%',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'IQVIA mature cardiovascular benchmark CAGR is 5.0% p.a. (EX-02). EX-03 records prior-year specialty growth forecasts of 14.0%, 15.5%, 16.0%, and 14.5% (FY22–FY25) against audited realizations of 4.8%, 5.2%, 4.6%, and 5.4%. Replacing 8% WACC & 15% g with 12% & 5% reduces NPV from ₹100.09 Cr to ₹71.24 Cr.',
      },
      {
        id: 'smp-rd-budget',
        referenceCode: 'DCF-RND',
        area: 'Lifecycle R&D Spend',
        description: 'Annual R&D Cost Input in Patent DCF (EX-01 & EX-02)',
        recordedAmountLabel: '₹2.50 Cr / yr (₹10 Cr)',
        linkedExhibitId: 'ex-02',
        hasException: false,
        vouchingResult:
          'Signed 4-year CRO stability/pharmacovigilance contracts support ₹2.50 Cr/yr (₹10.00 Cr over FY27–FY30), matching FY25 actual R&D of ₹2.48 Cr. Corroborated cleanly—not biased.',
      },
      {
        id: 'smp-expert-range',
        referenceCode: 'SA620-RNG',
        area: 'Independent Valuation Band',
        description: 'FinVal Advisors SA 620 Sensitivity Range (EX-04)',
        recordedAmountLabel: '₹70.00 – ₹85.00 Cr',
        linkedExhibitId: 'ex-04',
        hasException: true,
        vouchingResult:
          'Reasonable WACC (10.0%–12.0%) and growth (4.3%–10.0%) pairs yield ₹69.98 Cr to ₹84.53 Cr (Range ₹70.00–₹85.00 Cr; Benchmark Base = ₹71.24 Cr). Carried amount of ₹100.00 Cr lies ₹15.00 Cr above the ₹85.00 Cr upper limit.',
      },
      {
        id: 'smp-other-est',
        referenceCode: 'EST-COLL',
        area: 'Other Year-End Estimates',
        description: 'Warranty (₹3.20 Cr) & Rebates (₹2.00 Cr) vs. Rent (₹1.80 Cr) (EX-03 / EX-05)',
        recordedAmountLabel: '₹1.80 / ₹3.20 / ₹2.00 Cr',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'Office Rent (₹1.80 Cr) matches signed headquarters lease. Actuarial Warranty range is ₹3.20–₹4.80 Cr (booked ₹3.20 Cr); Legal Rebate range is ₹2.00–₹3.50 Cr (booked ₹2.00 Cr). Draft PBT (₹48.00 Cr) is reported alongside the ₹40.00 Cr LTIP vesting clause in EX-05.',
      },
    ],
    findingSlots: [
      {
        id: 'fnd-inherent-bias',
        title: 'Finding 1 — Level 3 Inherent Risk & Biased DCF Assumptions (8% WACC & 15% Growth)',
        prompt:
          'Document Condition (EX-01 inputs vs. EX-02 peer benchmarks & corroborated ₹10 Cr R&D), Criteria (SA 540 ¶3 & Ind AS 113), and Effect.',
        conditionPlaceholder:
          'Contrast Level 3 patent DCF vs. Rent/Warranty and contrast 8% WACC / 15% g vs. 12% / 5% & R&D...',
        criteriaPlaceholder:
          'Cite SA 540 ¶3 (estimation uncertainty/subjectivity) & management bias indicators...',
        effectPlaceholder:
          'State how depressed WACC & inflated growth artificially pushed NPV to ₹100.09 Cr...',
        modelCondition:
          'Among Vindhya’s estimates, Office Rent (₹1.80 Cr contractual) and Warranty (₹3.20 Cr historical claims) carry lower uncertainty than the CardioVex-XL Patent (₹100.00 Cr Ind AS 113 Level 3 DCF). EX-01 applies an 8.0% WACC (bank debt rate) and 15.0% revenue growth vs. EX-02 peer benchmarks of 12.0% WACC and 5.0% growth, whereas ₹2.50 Cr/yr R&D (₹10 Cr total) is corroborated by CRO contracts.',
        modelCriteria:
          'Under SA 540 ¶3, accounting estimates relying on unobservable Level 3 forecasts entail extreme subjectivity, estimation uncertainty, and susceptibility to management bias—triggering Significant Risk procedures.',
        modelEffect:
          'Artificial compression of WACC (−400 bps) and tripling of revenue growth (+1,000 bps) overstated the patent DCF far above market reality.',
      },
      {
        id: 'fnd-recalc-range',
        title: 'Finding 2 — DCF Recalculation (₹71.24 Cr) & Range of Reasonableness (₹15.00 Cr Adjustment)',
        prompt:
          'Document Condition (₹71.24 Cr recalculated NPV vs. EX-04 ₹70–₹85 Cr band vs. ₹100.00 Cr carrying value), Criteria (SA 540 ¶23 & ¶A141, SA 620), and Effect.',
        conditionPlaceholder:
          'Show recalculated 12% WACC / 5% growth NPV, expert ₹70–₹85 Cr band, and gap from ₹100 Cr...',
        criteriaPlaceholder:
          'Cite SA 540 ¶23 & ¶A141 on point estimates falling outside the auditor’s range...',
        effectPlaceholder:
          'Quantify ₹15.00 Cr minimum misstatement (6.25× OM) and impact on PBT / opinion...',
        modelCondition:
          'Recalculating EX-01 at 12.0% WACC and 5.0% growth (EX-02) yields ₹71.24 Cr (₹19.42 + ₹18.31 + ₹17.25 + ₹16.26 Cr). SA 620 specialist FinVal Advisors LLP (EX-04) validates a Range of Reasonableness of ₹70.00–₹85.00 Cr. Management’s ₹100.00 Cr point estimate lies outside this band.',
        modelCriteria:
          'Under SA 540 ¶23 & ¶A141, when management’s point estimate falls outside the auditor’s reasonable range, the misstatement is no less than the difference from the nearest bound (₹100.00 Cr − ₹85.00 Cr = ₹15.00 Cr).',
        modelEffect:
          'Trade/Intangible assets and Draft PBT are overstated by at least ₹15.00 Cr (6.25× Overall Materiality of ₹2.40 Cr). Refusal to write down at least ₹15.00 Cr requires SA 705 modification.',
      },
      {
        id: 'fnd-standback-twist',
        title: 'Finding 3 — Historical Estimate Credibility & SA 540 ¶25 Stand-Back Review',
        prompt:
          'Document Condition (synthesizing EX-01, EX-03, and EX-05 on prior-year forecast track records, other year-end estimates, and incentive thresholds), Criteria (SA 540 ¶14, ¶25 & ¶32), and Effect.',
        conditionPlaceholder:
          'Synthesize prior-year budgets vs. audited growth in EX-03, Warranty/Rebate ranges, and EX-05 PBT thresholds...',
        criteriaPlaceholder:
          'Cite SA 540 ¶25 Stand-Back Review & ¶32 indicators of possible management bias...',
        effectPlaceholder:
          'State holistic FS bias evaluation, TCWG escalation, and disclosure requirements...',
        modelCondition:
          'Cross-checking EX-03 & EX-05 reveals two concealed bias patterns: (1) from FY22–FY25 management consistently budgeted 14%–16% (avg 15.0%) growth when audited actuals achieved only 4.6%–5.4% (avg 5.0%), repeating the exact same 15% bias in EX-01; and (2) all subjective provisions (Warranty ₹3.20 Cr in ₹3.20–₹4.80 Cr; Rebates ₹2.00 Cr in ₹2.00–₹3.50 Cr) cluster at profit-inflating bounds while Draft PBT (₹48.00 Cr) cleared the ₹40.00 Cr LTIP executive bonus hurdle—which fails at ₹33.00 Cr Restated PBT.',
        modelCriteria:
          'SA 540 ¶14/¶32 mandates retrospective review of prior estimates and evaluating cumulative bias; SA 540 ¶25 requires a Stand-Back Review of the financial statements as a whole.',
        modelEffect:
          'Even if management adjusts the Patent down to ₹85.00 Cr, cumulative directional bias across Warranty (up to ₹1.60 Cr potential extra liability) and Rebates (up to ₹1.50 Cr) must be tested holistically, escalated to TCWG (SA 260), and reflected in fair-value sensitivity disclosures.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-inherent-risk',
      stage: 'risk-materiality',
      title: 'SA 540 ¶3 Inherent Risk — Ranking Estimation Uncertainty Across Accounts',
      context:
        'Vindhya Pharma’s Balance Sheet (EX-01, EX-03) carries three accounting estimates: (A) Office Rent Payable of ₹1.80 Cr under signed leases, (B) Warranty Provision of ₹3.20 Cr derived from 5-year rolling batch expiry claims, and (C) CardioVex-XL Specialty Patent of ₹100.00 Cr valued via a 4-year Ind AS 113 Level 3 DCF.',
      prompt:
        'Under SA 540 ¶3, which estimate carries the HIGHEST inherent risk and triggers Significant Risk procedures?',
      options: [
        {
          id: 'opt-ir-patent',
          text: '₹100 Cr Level 3 Patent DCF: unobservable multi-year growth/WACC inputs drive extreme sensitivity & management bias risk.',
        },
        {
          id: 'opt-ir-warranty',
          text: '₹3.20 Cr Warranty Provision: rolling 5-year claims carry higher uncertainty than Level 3 patent DCFs.',
        },
        {
          id: 'opt-ir-rent',
          text: '₹1.80 Cr Office Rent Payable: multi-period signed leases create extreme estimation uncertainty.',
        },
        {
          id: 'opt-ir-equal',
          text: 'All three carry identical low Level 1 inherent risk because each balance is supported by an Excel schedule approved by the CFO.',
        },
      ],
      correctOptionId: 'opt-ir-patent',
      relevantExhibitIds: ['ex-01', 'ex-03'],
      weight: 1.0,
      standardReference: 'SA 540 ¶3 & Ind AS 113',
      debriefExplanation:
        'Under **SA 540 ¶3**, estimation uncertainty rises sharply with subjectivity and unobservable inputs. **Office Rent** (`₹1.80 Cr`) is contractual (`Level 1/observable`, low risk), and **Warranty** (`₹3.20 Cr`) draws on stable empirical claims (moderate risk). The **Level 3 Patent DCF** (`₹100.00 Cr`) relies on unobservable future cash flows and WACC sensitivity—creating extreme estimation uncertainty and **Significant Risk**.',
    },
    {
      id: 'dec-dcf-bias',
      stage: 'risk-materiality',
      title: 'DCF Model Evaluator — Isolating Biased Inputs vs. Corroborated Inputs',
      context:
        'Inspect EX-01 (Management’s 4-year DCF) alongside EX-02 (Peer Market Benchmarks & CRO Budgets). Management used: (1) WACC = 8.0%, (2) Revenue Growth = 15.0% p.a., and (3) Annual R&D = ₹2.50 Cr/yr (₹10.00 Cr total).',
      prompt:
        'Which inputs constitute indicators of optimistic Management Bias, and which input is corroborated?',
      options: [
        {
          id: 'opt-bias-wacc-g',
          text: 'Flag 8% WACC (vs 12% peer asset WACC) & 15% growth (3× 5% CAGR); ₹10 Cr R&D matches signed CRO contracts.',
        },
        {
          id: 'opt-bias-rd-only',
          text: 'Flag ₹10 Cr R&D as understated while accepting 8% corporate debt WACC and 15% target growth.',
        },
        {
          id: 'opt-bias-g-only',
          text: 'Flag 15% growth only, since 8% borrowing cost is required WACC under Ind AS 113.',
        },
        {
          id: 'opt-bias-all-three',
          text: 'Flag all three inputs (8.0% WACC, 15.0% growth, and ₹2.50 Cr/yr R&D) as unsupported distortions absent external market evidence.',
        },
      ],
      correctOptionId: 'opt-bias-wacc-g',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      weight: 1.5,
      standardReference: 'SA 540 ¶14, ¶32 & SA 500',
      debriefExplanation:
        'Cross-checking **EX-01**, **EX-02**, and **EX-03** exposes two biased drivers: **8.0% WACC** (corporate bank debt rate instead of **12.0%** asset-risk peer WACC) and **15.0% Growth** (3× the **5.0%** market CAGR—and **EX-03** quietly proves management over-forecasted 14%–16% for four straight years while actual growth realized only 4.6%–5.4%!). Meanwhile, **`₹2.50 Cr/yr` (`₹10.00 Cr` total) R&D** reconciles to signed CRO contracts (`EX-02`).',
    },
    {
      id: 'dec-range-application',
      stage: 'testing',
      title: 'SA 540 ¶23 Range of Reasonableness & Mandatory Adjustment Quantification',
      context:
        'You recalculated the Patent NPV at 12.0% WACC / 5.0% growth (`₹71.24 Cr`), and your SA 620 expert FinVal Advisors LLP (EX-04) established an overall Range of Reasonableness of ₹70.00–₹85.00 Cr. Management’s Balance Sheet carries ₹100.00 Cr, and Draft PBT is ₹48.00 Cr (Overall Materiality = ₹2.40 Cr).',
      prompt:
        'How must the auditor respond to CFO Kulkarni’s claim (EX-05) that "DCF estimates are subjective so ₹100.00 Cr must be accepted"?',
      options: [
        {
          id: 'opt-rng-15cr',
          text: 'Reject ₹100 Cr (SA 540 ¶23/¶A141): outside ₹70–85 Cr range → ≥₹15 Cr misstatement (6.25× OM); adjust or SA 705.',
        },
        {
          id: 'opt-rng-accept',
          text: 'Accept ₹100 Cr with an SA 580 letter and Note disclosing DCF estimation subjectivity.',
        },
        {
          id: 'opt-rng-1cr',
          text: 'Wait until FY 2026–27 actual patent sales occur before proposing any misstatement adjustment.',
        },
        {
          id: 'opt-rng-only-wacc',
          text: 'Adjust WACC only (retaining 15.0% growth to yield ₹91.16 Cr) and accept the ₹8.84 Cr gap above the ₹85.00 Cr expert range cap.',
        },
      ],
      correctOptionId: 'opt-rng-15cr',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 540 ¶23, ¶A141, SA 620 & SA 705',
      debriefExplanation:
        'Under **SA 540 ¶23 & ¶A141**, when management’s point estimate (`₹100.00 Cr`) lies outside the auditor’s supported **Range of Reasonableness (`₹70.00–₹85.00 Cr`)**, the misstatement is **no less than** the difference to the nearest point of the range: `₹100.00 Cr − ₹85.00 Cr = ₹15.00 Cr` (`6.25×` Overall Materiality `₹2.40 Cr`), while the `12% WACC / 5% g` industry point estimate (`₹71.24 Cr`) flags an even larger `₹28.76 Cr` gap!',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s Bank-Debt WACC & "Point Estimate Subjectivity" Defense',
      context:
        'At the Audit Committee pre-clearance meeting, CFO Rajeev Kulkarni pushes back forcefully on both your 12.0% WACC and your ₹15.00 Cr write-down demand.',
      dialogue: [
        {
          speaker: 'Rajeev Kulkarni',
          role: 'Chief Financial Officer, Vindhya Pharma Ltd.',
          statement:
            'Look—our actual senior bank borrowing rate is 8.0%, so why penalize our own CardioVex-XL cash flows with a 12.0% peer discount rate? And even if FinVal Advisors builds a ₹70–₹85 Crore range, valuation experts always disagree by 15–20%. If we disclose our 8% WACC and 15% growth sensitivities clearly in Note 14 to the financials, Ind AS 113 lets investors judge for themselves without us slashing ₹15.00 Crore off PBT!',
        },
      ],
      prompt: 'Choose the sharpest technical refutation under SA 540, Ind AS 113 & SA 450.',
      options: [
        {
          id: 'opt-c1-refute',
          text: 'Ind AS 113 requires asset-risk WACC (12%), not bank debt (8%); notes cannot cure ₹15 Cr error (SA 450/540 ¶23) → ≤₹85 Cr or SA 705.',
        },
        {
          id: 'opt-c1-disclose',
          text: 'Keep ₹100 Cr on Balance Sheet if Note 14 shows sensitivity at 12% WACC / 5% growth.',
        },
        {
          id: 'opt-c1-split-wacc',
          text: 'Accept 8.0% bank-debt WACC and write down ₹22.12 Cr solely for excess growth.',
        },
        {
          id: 'opt-c1-eom',
          text: 'Issue an Unmodified Opinion on ₹100.00 Cr with an Emphasis of Matter noting management’s planned hospital sales-force expansion.',
        },
      ],
      correctOptionId: 'opt-c1-refute',
      relevantExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 540 ¶23, SA 450, SA 705 & Ind AS 113',
      debriefExplanation:
        'Classic CA Final trap: **Footnote disclosure NEVER replaces recognition/measurement correction** for a material misstatement (`SA 450 / SA 540`). Moreover, a company’s marginal bank loan rate (`8.0%`) measures lender collateral risk, NOT the equity-and-asset risk of a 4-year patent cash stream (`12.0%` peer WACC in **EX-02**). Refusal to write down at least `₹15.00 Cr` triggers **SA 705 (Revised)** modification.',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Partner Stand-Back Challenge on Holistic Directional Bias (SA 540 ¶25)',
      context:
        'Following CFO pushback, CFO Kulkarni hints he may accept a ₹15.00 Cr write-down to ₹85.00 Cr (exact ceiling of EX-04’s range) to close the audit. Engagement Partner Meera Nair tests your completion judgement.',
      dialogue: [
        {
          speaker: 'Engagement Partner Meera Nair, FCA',
          role: 'Engagement Partner',
          statement:
            'Suppose the CFO signs off tonight on a ₹15.00 Crore adjustment bringing CardioVex-XL down to ₹85.00 Crore—inside FinVal’s ₹70–₹85 Crore band—taking Restated PBT from ₹48.00 Crore to ₹33.00 Crore. Since Warranty (₹3.20 Cr) and Rebates (₹2.00 Cr) each sit inside their respective ₹3.20–₹4.80 Cr and ₹2.00–₹3.50 Cr bands, can we stop testing estimates, treat the individual adjustments as isolated, and close the file cleanly?',
        },
      ],
      prompt: 'Which response fulfills SA 540 ¶25 Stand-Back Review and ¶32 bias indicators?',
      options: [
        {
          id: 'opt-c2-standback',
          text: 'No — SA 540 ¶25 Stand-Back review: all estimates skew optimistic (₹3.10 Cr > ₹2.40 Cr OM), 4-yr miss & LTIP cliff → report bias (SA 260).',
        },
        {
          id: 'opt-c2-close',
          text: 'Yes — since ₹85, ₹3.20 & ₹2 Cr each fit inside bands, SA 540 ¶25 bars questioning cumulative bias.',
        },
        {
          id: 'opt-c2-force-70',
          text: 'Force write-down all the way to ₹70 Cr (−₹30 Cr) while ignoring Warranty and Rebates.',
        },
        {
          id: 'opt-c2-adjust-ltip',
          text: 'Ask HR to cut the ₹40.00 Cr LTIP bonus hurdle in EX-05 down to ₹30.00 Cr so management loses its incentive to bias estimates.',
        },
      ],
      correctOptionId: 'opt-c2-standback',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 540 ¶25, ¶32 & SA 260',
      debriefExplanation:
        '**SA 540 ¶25 Stand-Back Review** exists specifically for this scenario: individual estimates that hover near the aggressive edge of acceptable ranges (`Patent ₹85 Cr`, `Warranty ₹3.20 Cr`, `Rebates ₹2.00 Cr` — potential aggregate bias `> ₹2.40 Cr OM`!), combined with 4-year retrospective optimism (`EX-03`) and the `₹40.00 Cr` LTIP bonus threshold (`EX-05`), indicate **cumulative management bias** requiring holistic evaluation, extended corroboration, disclosure scrutiny, and **TCWG communication (SA 260)**.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa540-valuation-memo',
      title: 'SA 540 Independent Valuation Recalculation, Sensitivity Range & Stand-Back Memorandum (WP-SA540-EVAL)',
      prompt:
        'Prepare the formal **SA 540 Accounting Estimates & Fair Value Valuation Memorandum (WP-SA540-EVAL)** for Vindhya Pharma Ltd. (FY 2025–26; Draft PBT ₹48.00 Cr; Overall Materiality ₹2.40 Cr). Your memo MUST present:\n' +
        '1. **Inherent Risk Differentiation (SA 540 ¶3)**: Contrast Office Rent Payable (`₹1.80 Cr`), Warranty Provision (`₹3.20 Cr`), and CardioVex-XL Level 3 Patent (`₹100.00 Cr`).\n' +
        '2. **DCF Model Critique & Own Point Estimate / Sensitivity Range**: Show your step-by-step DCF recalculation at peer benchmarks (**`12.0% WACC, 5.0% growth` → `₹71.24 Cr`**), explain why `8.0% WACC` and `15.0% growth` fail while `₹2.50 Cr/yr` (`₹10.00 Cr`) R&D holds, and contrast sensitivity outcomes across the **`₹70.00–₹85.00 Cr`** SA 620 Range (`69.98 Cr` to `84.53 Cr`, plus single-factor `₹77.88 Cr` / `₹91.16 Cr`).\n' +
        '3. **Quantified Adjustment (`SA 540 ¶23`)**: Establish the minimum **`₹15.00 Cr`** write-down (`₹100.00 Cr − ₹85.00 Cr`, `6.25× OM`), why disclosure alone cannot cure it, and Restated PBT (**`₹33.00 Cr`**).\n' +
        '4. **Retrospective Credibility & SA 540 ¶25 Stand-Back Synthesis**: Cross-check historical forecasts, other year-end estimates, and incentive terms across EX-01, EX-03, and EX-05 to evaluate potential directional management bias and state TCWG / SA 705 conclusions.',
      guidanceNote:
        'Include year-by-year recalculated FCF/PV figures (`₹19.42 + ₹18.31 + ₹17.25 + ₹16.26 = ₹71.24 Cr`), explicit sensitivity bounds, and clear SA 540 citations.',
      recommendedWords: '500–750 words',
      minWordCount: 289,
      modelAnswer: [
        'MEMORANDUM WP-SA540-EVAL — SA 540 ACCOUNTING ESTIMATES, DCF RECALCULATION & STAND-BACK REVIEW',
        'Client: Vindhya Pharma Ltd. (FY 2025–26) | Draft PBT: ₹48.00 Cr | Overall Materiality (5%): ₹2.40 Cr | PM: ₹1.80 Cr',
        '1. SA 540 ¶3 Inherent Risk Classification:',
        'Office Rent Payable (₹1.80 Cr) is contractual with low uncertainty; Warranty Provision (₹3.20 Cr) rests on historical batch-expiry claims with moderate uncertainty; CardioVex-XL Patent (₹100.00 Cr) is an Ind AS 113 Level 3 DCF model relying on unobservable multi-year forecasts and discount rates, carrying extreme estimation uncertainty and Significant Risk.',
        '2. DCF Audit & Independent Benchmark Recalculation (EX-01, EX-02, EX-04):',
        '• Flawed Inputs Flagged: Management used 8.0% WACC (secured bank loan rate rather than 12.0% specialty-pharma peer WACC) and 15.0% revenue growth (3× the 5.0% IQVIA market CAGR), inflating PV to ₹100.09 Cr (carried at ₹100.00 Cr). Approved R&D of ₹2.50 Cr/yr (₹10.00 Cr over FY27–FY30) is corroborated by signed CRO agreements.',
        '• Recalculated Benchmark Point Estimate (12.0% WACC, 5.0% Growth, Base CF₀ = ₹23.10 Cr, R&D = ₹2.50 Cr/yr): Year 1 PV = ₹19.42 Cr (FCF ₹21.76 Cr); Year 2 PV = ₹18.31 Cr (FCF ₹22.97 Cr); Year 3 PV = ₹17.25 Cr (FCF ₹24.24 Cr); Year 4 PV = ₹16.26 Cr (FCF ₹25.58 Cr) → Total NPV = ₹71.24 Crore.',
        '• Sensitivity & Range of Reasonableness (EX-04): WACC 12.0%/g 4.3% = ₹69.98 Cr (~₹70.00 Cr floor); 12.0%/5.0% = ₹71.24 Cr (our preferred point estimate); 10.5%/8.0% = ₹79.45 Cr; 10.0%/10.0% = ₹84.53 Cr (~₹85.00 Cr ceiling). Single-factor tests confirm 8%/5% = ₹77.88 Cr and 12%/15% = ₹91.16 Cr.',
        '3. SA 540 ¶23 Misstatement Quantification & Restated PBT:',
        'Because ₹100.00 Cr lies above the ₹70.00–₹85.00 Cr reasonable range, SA 540 ¶23 & ¶A141 establish a minimum misstatement of ₹100.00 Cr − ₹85.00 Cr = ₹15.00 Cr (6.25× OM; benchmark gap ₹28.76 Cr). Note disclosures cannot substitute for adjusting a material misstatement. Deducting ₹15.00 Cr lowers Draft PBT from ₹48.00 Cr to ₹33.00 Cr.',
        '4. Retrospective Review & SA 540 ¶25 Stand-Back Conclusion (EX-03 & EX-05):',
        'Cross-checking EX-03 and EX-05 reveals systemic directional bias: (a) FY22–FY25 budgets forecast 14%–16% (avg 15.0%) while audited growth averaged 5.0%, demonstrating persistent historical optimism; (b) Warranty (₹3.20 Cr in ₹3.20–₹4.80 Cr) and Rebate (₹2.00 Cr in ₹2.00–₹3.50 Cr) provisions both sit at rock-bottom liability bounds (₹3.10 Cr combined upper exposure > ₹2.40 Cr OM); and (c) ₹48.00 Cr Draft PBT sat above the ₹40.00 Cr executive LTIP bonus hurdle (lost at ₹33.00 Cr restated).',
        'Conclusion: Mandate at least a ₹15.00 Cr patent write-down (preferably toward ₹71.24–₹79.45 Cr), corroborate Warranty/Rebate adequacy via post-year-end claims, escalate directional bias to TCWG (SA 260), and issue a Qualified/Adverse Opinion under SA 705 if unadjusted.',
      ],
      keyTerms: [
        { term: 'Level 3', aliases: ['SA 540 ¶3', 'unobservable', 'estimation uncertainty'], rubricPointId: 'rub-ir-bias', minOccurrences: 1 },
        { term: '71.24', aliases: ['12.0%', '5.0%', '19.42', '18.31'], rubricPointId: 'rub-recalc-sens', minOccurrences: 1 },
        { term: '85.00', aliases: ['70.00', '15.00', 'Range of Reasonableness', 'SA 540 ¶23'], rubricPointId: 'rub-range-15cr', minOccurrences: 1 },
        { term: '33.00', aliases: ['40.00', 'LTIP', 'bonus', 'historical', '5.0%'], rubricPointId: 'rub-hidden-twist', minOccurrences: 1 },
        { term: 'Stand-Back', aliases: ['SA 540 ¶25', 'Warranty', 'Rebate', 'directional bias', 'TCWG'], rubricPointId: 'rub-standback', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-ir-bias',
          criterion: 'SA 540 ¶3 Inherent Risk & Identification of Biased vs. Valid DCF Inputs',
          detail: 'Isolates Level 3 Patent DCF as highest inherent risk, flags 8% WACC & 15% growth vs 12% & 5%, and confirms ₹10 Cr R&D.',
          maxPoints: 6,
        },
        {
          id: 'rub-recalc-sens',
          criterion: 'Own DCF Recalculation (₹71.24 Cr) & Sensitivity Range Analysis',
          detail: 'Computes ₹71.24 Cr at 12% WACC / 5% growth (19.42 + 18.31 + 17.25 + 16.26) and cites EX-04 ₹70–₹85 Cr sensitivity bounds.',
          maxPoints: 7,
        },
        {
          id: 'rub-range-15cr',
          criterion: 'SA 540 ¶23 Range Enforcement & ₹15.00 Cr Minimum Write-Down',
          detail: 'Quantifies ₹100.00 Cr − ₹85.00 Cr = ₹15.00 Cr (6.25× OM), rejects footnote-only cure, and derives ₹33.00 Cr Restated PBT.',
          maxPoints: 6,
        },
        {
          id: 'rub-hidden-twist',
          criterion: 'Hidden Twist — Retrospective 15% vs. 5% Optimism & Bonus Cliff Discovery',
          detail: 'Cross-checks EX-03 (4-yr 14%–16% vs. 4.6%–5.4% actuals) and EX-05 (₹40.00 Cr LTIP bonus cliff) to prove historical bias.',
          maxPoints: 6,
        },
        {
          id: 'rub-standback',
          criterion: 'SA 540 ¶25 Holistic Stand-Back Review (Warranty/Rebates & TCWG/SA 705)',
          detail: 'Identifies lower-bound clustering on Warranty (₹3.20 Cr) & Rebates (₹2.00 Cr), escalates cumulative bias to TCWG, and states SA 705 impact.',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-ir-and-dcf-bias',
      title: 'SA 540 ¶3 Level 3 Inherent Risk & Flawed DCF Assumptions (8% WACC, 15% Growth vs. ₹10 Cr R&D)',
      summary:
        'Identified the Level 3 Patent DCF as highest inherent risk, flagged 8.0% WACC (vs. 12.0% peer benchmark) and 15.0% growth (vs. 5.0% market CAGR) as management bias, while confirming ₹2.50 Cr/yr (₹10.00 Cr) R&D was corroborated by CRO agreements.',
      provingExhibitIds: ['ex-01', 'ex-02'],
      standardReference: 'SA 540 ¶3 & Ind AS 113',
      detectionDecisionIds: ['dec-inherent-risk', 'dec-dcf-bias'],
      detectionSampleIds: ['smp-dcf-wacc', 'smp-rd-budget'],
    },
    {
      id: 'iss-recalc-and-range',
      title: 'DCF Recalculation (₹71.24 Cr) & SA 540 ¶23 Range Enforcement (₹70–₹85 Cr → ₹15.00 Cr Write-Down)',
      summary:
        'Recalculated the 4-year patent DCF at benchmark inputs (12.0% WACC, 5.0% growth = ₹71.24 Cr), applied the SA 620 specialist’s ₹70.00–₹85.00 Cr range to quantify at least a ₹15.00 Cr misstatement (6.25× OM), and rejected disclosure-only defenses.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      standardReference: 'SA 540 ¶23, ¶A141, SA 620 & SA 705',
      detectionDecisionIds: ['dec-range-application', 'dec-conf-1'],
      detectionCalculationIds: ['calc-benchmark-dcf', 'calc-min-misstatement'],
      detectionSampleIds: ['smp-expert-range'],
    },
    {
      id: 'iss-retrospective-standback',
      title: 'Hidden Twist & SA 540 ¶25 Stand-Back Review — 4-Year Optimism, Lower-Bound Clustering & ₹40 Cr Bonus Cliff',
      summary:
        'Cross-checking EX-01, EX-03, and EX-05 uncovered 4 consecutive prior years of 14%–16% forecast optimism (5.0% actual), profit-inflating lower-bound clustering in Warranty (₹3.20 Cr) & Rebates (₹2.00 Cr), and the ₹40.00 Cr LTIP PBT bonus trigger (breached at ₹33.00 Cr Restated PBT)—driving holistic SA 540 ¶25 Stand-Back escalation.',
      provingExhibitIds: ['ex-01', 'ex-03', 'ex-05'],
      standardReference: 'SA 540 ¶14, ¶25, ¶32 & SA 260',
      detectionDecisionIds: ['dec-conf-2'],
      detectionCalculationIds: ['calc-restated-pbt'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-03', 'ex-05'],
      detectionSampleIds: ['smp-dcf-growth', 'smp-other-est'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Under SA 540 ¶23 & ¶A141, why is the quantified misstatement for CardioVex-XL ₹15.00 Crore rather than ₹28.76 Crore (vs. the ₹71.24 Crore benchmark recalculation), and how should the auditor evaluate both figures?',
      standardReference: 'SA 540 ¶23 & ¶A141',
      suggestedAnswer:
        'When the auditor establishes a Range of Reasonableness (₹70.00–₹85.00 Cr) that encompasses multiple supportable outcomes, SA 540 clarifies that the minimum factual misstatement is NO LESS THAN the difference between management’s point estimate (₹100.00 Cr) and the nearest point of the auditor’s range (₹85.00 Cr) = ₹15.00 Cr. Because ₹15.00 Cr is already 6.25× Overall Materiality (₹2.40 Cr), management must adjust at least down to ₹85.00 Cr; simultaneously, the ₹71.24 Cr central peer point estimate signals an additional ₹13.76 Cr upper-bound risk when evaluating cumulative management bias during Stand-Back Review.',
    },
    {
      id: 'fu-2',
      question:
        'Why was management’s defense—that "8.0% reflects Vindhya Pharma’s actual bank loan interest rate, and footnote sensitivity disclosure cures any Level 3 subjectivity"—rejected under Ind AS 113 and SA 450?',
      standardReference: 'SA 540, SA 450 & Ind AS 113',
      suggestedAnswer:
        'First, a DCF valuation requires discounting future free cash flows at the risk-adjusted asset/peer WACC (12.0% specialty-pharma market cost of capital reflecting equity + debt + commercial risk), NOT a company’s lower secured debt borrowing rate (8.0%). Second, under SA 450 and Ind AS presentation principles, footnote sensitivity disclosures NEVER rectify a recognized Balance Sheet carrying value that is materially misstated (₹15.00 Cr > ₹2.40 Cr OM).',
    },
    {
      id: 'fu-3',
      question:
        'What specific insights emerge from executing a retrospective review (SA 540 ¶14) and SA 540 ¶25 Stand-Back Review even if management agrees to record a ₹15.00 Crore write-down to ₹85.00 Crore?',
      standardReference: 'SA 540 ¶14, ¶25, ¶32 & SA 260',
      suggestedAnswer:
        'Reviewing FY 2021–22 through FY 2024–25 budgets (EX-03) shows management consistently forecasted ~15% growth while realizing ~5%, confirming chronic optimism rather than an isolated error. Moreover, Warranty (₹3.20 Cr in ₹3.20–₹4.80 Cr) and Rebates (₹2.00 Cr in ₹2.00–₹3.50 Cr) both cluster at the profit-maximizing minimum liability edge (₹3.10 Cr combined potential understatement > ₹2.40 Cr OM), while Draft PBT (₹48.00 Cr) cleared the ₹40.00 Cr LTIP bonus cliff (EX-05). Under SA 540 ¶25 & ¶32, selecting the aggressive edge across every estimate indicates cumulative management bias requiring holistic testing of Warranty/Rebates, critical disclosure evaluation, and formal communication to Those Charged With Governance (SA 260).',
    },
  ],
};
