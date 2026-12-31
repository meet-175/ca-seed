import type {
  CaseExhibit,
  ConceptRefresherConfig,
  DebriefFollowUpQuestion,
  InterCaseDefinition,
} from './types';

const SHARED_CONCEPT_REFRESHER: ConceptRefresherConfig = {
  title: 'SA 450 & SA 705 Evaluation of Misstatements Quick Reference (CA Intermediate)',
  summary:
    'Auditors must accumulate all identified misstatements (other than clearly trivial), classify them as Factual, Judgmental, or Projected, evaluate both quantitative materiality and qualitative effects (such as loan covenant breaches, prior-year carryover, and tax adjustments), communicate individually to TCWG, and modify the opinion under SA 705 when uncorrected misstatements remain material.',
  keyPoints: [
    'Aggregate ALL uncorrected misstatements—never exclude Judgmental estimates, Projected sampling errors, or individually smaller items.',
    'Evaluate qualitative materiality strictly: even a seemingly small misstatement becomes material if it flips profit to loss or causes non-compliance with debt covenants.',
    'Assess prior-year uncorrected misstatements under both Rollover (current-year P&L flow) and Iron Curtain (cumulative Balance Sheet equity) perspectives alongside corporate tax effects.',
    'Obtain a written representation attaching the schedule of uncorrected misstatements and stating why management believes non-adjustment is immaterial; modify under SA 705 if overall aggregate is material and pervasive.',
  ],
  references: [
    'SA 450 — Evaluation of Misstatements Identified During the Audit',
    'SA 320 — Materiality · SA 530 — Audit Sampling (Projected Errors)',
    'SA 260 — Communication with TCWG · SA 705 — Adverse / Qualified Opinions',
    'SA 580 — Written Representations · Ind AS 12 — Income Taxes',
  ],
  penaltyPoints: 3,
};

const EXHIBITS: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Raw Audit Fieldwork Testing Memos — Debtors, Inventory, RPT & Revenue Cut-Off',
    category: 'Fieldwork Evidence File',
    date: '2026-05-06',
    isKeyEvidence: true,
    summary:
      'Unpackaged working-paper extracts from SA 505, SA 501, SA 550, and SA 530 testing teams showing 8 raw exceptions alongside management’s informal responses.',
    evidenceRationale:
      'Key Audit Evidence: Supplies all 8 raw exceptions requiring classification into Factual/Judgmental/Projected and Corrected (₹15.10 L) vs. Uncorrected (₹156.00 L), including the ₹8.50 L ColdChain damage dismissed by CFO as immaterial.',
    kind: 'table',
    unitNote: 'Amounts in ₹ Lakhs · Compiled from Individual Audit Team Testing Logs (Overall PBT Materiality = ₹60.00 Lakhs)',
    columns: [
      { key: 'ref', label: 'WP & Area', type: 'text' },
      { key: 'finding', label: 'Raw Fieldwork Observation', type: 'text' },
      { key: 'amountL', label: 'Pre-Tax (₹ L)', type: 'number', align: 'right' },
      { key: 'mgmtStance', label: 'CFO / Management Response', type: 'text' },
    ],
    rows: [
      {
        ref: 'WP-E1 (SA 505)',
        finding:
          'TB-18 Gupta Textiles: Customer reply confirmed non-receipt; zero dispatch note or lorry receipt exists for year-end billing.',
        amountL: 7.0,
        mgmtStance: 'Accepted — Credit note posted in FY 2025–26 ledger.',
      },
      {
        ref: 'WP-02A (SA 501)',
        finding:
          'Bin 14 Raw Cotton: Count sheet altered with whiteout from 1,240 to 1,420 units; independent test count confirmed 180-unit shortage.',
        amountL: 8.1,
        mgmtStance: 'Accepted — Stock ledger reduced by 180 units.',
      },
      {
        ref: 'WP-02B (SA 501)',
        finding:
          'Bin 22 Specialty Yarn: 85 export sacks soaked by roof leak inside locked cage; zero salvage buyer quotes.',
        amountL: 35.0,
        mgmtStance: 'Refused — "Salvageable at discount next quarter."',
      },
      {
        ref: 'WP-02C (SA 501)',
        finding:
          'ColdChain Logistics: Direct warehouse confirmation verified 85 finished yarn units damaged by chiller coil failure.',
        amountL: 8.5,
        mgmtStance: 'Refused — "Too small (~14% of ₹60L materiality); waive it."',
      },
      {
        ref: 'WP-E4A (SA 550)',
        finding:
          'Sundar Yarns (RPT sub): 80,000 standard yarn units billed at ₹30/unit above independent supplier quote with identical lab specs.',
        amountL: 24.0,
        mgmtStance: 'Refused — "Arm’s length price is subjective."',
      },
      {
        ref: 'WP-E4B (SA 550)',
        finding:
          'Sri Balaji Traders (RPT): ₹1.50 Cr unsecured loan lent at 0% vs 9.0% market lending benchmark (Kaveri borrows at 9.5%).',
        amountL: 13.5,
        mgmtStance: 'Refused — "Commercial arrangement with 20-year partner."',
      },
      {
        ref: 'WP-E4C (SA 550)',
        finding:
          'Coimbatore Warehouse Sale: Property sold at ₹4.20 Cr (buyer-appointed valuer) vs ₹3.60 Cr auditor’s independent valuation.',
        amountL: 60.0,
        mgmtStance: 'Refused — "Our valuer is IBBI-registered and certified ₹4.20 Cr."',
      },
      {
        ref: 'WP-E3 (SA 530)',
        finding:
          'Revenue Cut-Off Sampling: Statistical extrapolation of sample dispatch cut-off errors across the unsampled revenue population.',
        amountL: 15.0,
        mgmtStance: 'Refused — "Merely a statistical projection, not proven actual errors."',
      },
    ],
    footnote:
      'Audit senior must classify each item into Factual / Judgmental / Projected and separate Corrected items from Uncorrected items.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Prior-Year Uncorrected Misstatement Carry-Forward Schedule (FY 2024–25 → FY 2025–26)',
    category: 'Prior-Year & Tax Effects',
    date: '2026-04-02',
    isKeyEvidence: true,
    summary:
      'Summary of two prior-year (FY 2024–25) uncorrected errors waived below last year’s ₹55.00 L materiality threshold and their carryover impact on FY 2025–26.',
    evidenceRationale:
      'Key Audit Evidence: Establishes PY-A (₹6.00 L reversing accrual shifting FY26 Rollover pre-tax net to ₹150.00 L) and PY-B (₹14.00 L unadjusted balance-sheet carry-forward bringing Iron Curtain cumulative pre-tax misstatement to ₹170.00 L).',
    kind: 'table',
    unitNote: 'Amounts in ₹ Lakhs · Verified Against Engagement Partner Suresh Iyer & Co. FY 2024–25 Carry-Forward File',
    columns: [
      { key: 'pyId', label: 'PY Item', type: 'text' },
      { key: 'description', label: 'Nature of Prior-Year Uncorrected Error', type: 'text' },
      { key: 'amountL', label: 'Pre-Tax (₹ L)', type: 'number', align: 'right' },
      { key: 'rollover', label: 'FY26 P&L (Rollover)', type: 'text' },
      { key: 'ironCurtain', label: 'FY26 BS (Iron Curtain)', type: 'text' },
    ],
    rows: [
      {
        pyId: 'PY-A',
        description:
          'Unrecorded March 2025 power & mill maintenance accrual paid and expensed inside April 2025 (FY26).',
        amountL: 6.0,
        rollover: '−₹6.00 L (Understates FY26 PBT; reverses FY25 overstatement)',
        ironCurtain: '₹0.00 L (Self-corrected in closing FY26 balance sheet)',
      },
      {
        pyId: 'PY-B',
        description:
          'Irrecoverable FY 2024–25 export duty drawback claim still sitting unadjusted inside Closing Other Current Assets at 31 Mar 2026.',
        amountL: 14.0,
        rollover: '₹0.00 L (No FY26 P&L transaction posted)',
        ironCurtain: '+₹14.00 L (Overstates FY26 Assets & Opening Equity cumulatively)',
      },
    ],
    footnote:
      'Evaluate how PY-A affects FY 2025–26 P&L (Rollover basis) and how PY-B affects closing Balance Sheet assets at 31 Mar 2026 (Iron Curtain basis) alongside current-year uncorrected misstatements.',
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Canara Working Capital Collateral Schedule & Clause 7.3 Stock Covenant',
    category: 'Bank Facility & Covenants',
    date: '2026-03-31',
    isKeyEvidence: true,
    summary:
      'Executed ₹4.00 Cr Canara Bank Cash Credit hypothecation agreement and management’s Q4 Eligible Inventory Certificate submitted prior to year-end sign-off.',
    evidenceRationale:
      'Key Audit Evidence: Cross-referencing the ₹671.90 L post-Bin-14 stock certificate against EX-01’s ₹35.00 L (Bin 22) and ₹8.50 L (ColdChain) reduces net qualifying inventory from ₹636.90 L (compliant) to ₹628.40 L—proving the "small" ₹8.50 L item triggers a ₹1.60 L breach of Clause 7.3 (≥ ₹630.00 L).',
    kind: 'document',
    issuer: 'Canara Bank Commercial Branch & Kaveri Treasury Cell',
    referenceNo: 'CANARA-CC-7.3-FY26',
    sections: [
      {
        heading: '1. Canara Bank Working Capital Facility (₹4.00 Cr Cash Credit) — Clause 7.3',
        paragraphs: [
          'Clause 7.3 (Minimum Qualifying Inventory Floor): "The Borrower shall maintain audited Net Unimpaired Owned Inventory (excluding damaged, obsolete, or third-party consignment stock) of at least ₹630.00 Lakhs at quarter-end and financial year-end."',
          'Clause 7.4 (Consequence of Default): "Failure to maintain the ₹630.00 Lakhs inventory floor freezes remaining Cash Credit drawing power immediately and triggers +2.00% p.a. penal interest across outstanding balances."',
        ],
      },
      {
        heading: '2. Management’s Closing Inventory Collateral Certificate (31 March 2026)',
        paragraphs: [
          '• Reported Gross In-House & Third-Party Book Inventory: ₹680.00 Lakhs (Consignment stock held for Sundar Yarns already excluded at ₹0.00 L).',
          '• Less Accepted Audit Adjustment Posted by Management (WP-02A Bin 14 Whiteout): −₹8.10 Lakhs.',
          '• Net Qualifying Inventory Certified by CFO Ananya Rao: ₹671.90 Lakhs ("Comfortably above the ₹630.00 Lakhs Clause 7.3 floor; no further write-downs reflected").',
        ],
      },
    ],
    footerNote:
      'Auditors must reconcile certified inventory collateral against all unadjusted inventory impairment findings.',
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Corporate Tax Effect Schedule (25% Rate), CFO Draft Rep & Partner Memo',
    category: 'Tax, Governance & Opinion',
    date: '2026-05-12',
    isKeyEvidence: true,
    summary:
      'Effective corporate income tax computation on uncorrected misstatements, management’s defective written representation draft, and Partner Ravi’s Day 28 email.',
    evidenceRationale:
      'Key Audit Evidence: Establishes the 25.00% illustrative tax shield (₹39.00 L on ₹156.00 L CY uncorrected = ₹117.00 L post-tax), documents the false representation claim, and captures MD/Partner pressure for an unmodified/qualified compromise.',
    kind: 'document',
    issuer: 'Tax Working Paper WP-T2 / CFO / Engagement Partner',
    referenceNo: 'KSW-SA450-TAX-REP',
    sections: [
      {
        heading: '1. Corporate Income Tax Effect Computation (WP-T2)',
        paragraphs: [
          '• Illustrative Effective Corporate Tax Rate Adopted on Audit Schedule (Ind AS 12 / Tax Working Paper): 25.00%.',
          '• Tax Treatment Note: All current-year and prior-year inventory, debtor, revenue cut-off, and RPT earnings misstatements above are taxable/deductible at the 25.00% effective corporate tax rate when deriving net post-tax earnings and equity effects.',
          '• Carry-Forward Instruction: Reconcile pre-tax totals from EX-01 (current year) and EX-02 (Rollover and Iron Curtain bases) first, then apply the 25.00% tax shield to compute net post-tax impacts.',
        ],
      },
      {
        heading: '2. CFO Written Representation Draft & Partner Pressure Email',
        paragraphs: [
          'Defective Draft Submitted by CFO Ananya Rao: "All misstatements identified during the audit have been corrected, and any remaining items are individually and in aggregate immaterial."',
          'Day 28 Email from Partner Engagement Partner Ravi Sharma: "The MD threatens to switch auditors unless we soften our SA 450 stance. Can we include only Factual misstatements (₹43.50 L) in our evaluation, waive ColdChain, or issue a Qualified Opinion instead of Adverse?"',
        ],
      },
    ],
    footerNote:
      'Evaluate overall aggregation across all misstatement categories, 25% corporate tax effects, qualitative covenant compliance, and pervasiveness under SA 450 and SA 705.',
  },
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Fixed Asset Depreciation & Useful Life Verification Log (Clean Distractor)',
    category: 'PPE Testing Distractor',
    date: '2026-04-15',
    isKeyEvidence: false,
    summary:
      'Recomputation of straight-line depreciation across Spinning Ring Frames and Looms under Schedule II useful lives.',
    evidenceRationale:
      'Not Key SA 450 Exception: Schedule II useful-life recomputation agreed cleanly within ₹0.02 Lakhs (clearly trivial below threshold).',
    kind: 'document',
    issuer: 'Audit Team — PPE Section',
    referenceNo: 'PPE-DEPR-FY26-CLEAN',
    sections: [
      {
        heading: '1. Depreciation Recomputation (Clean)',
        paragraphs: [
          'Recomputed annual depreciation across ₹24.60 Cr Plant & Machinery block at ₹1.84 Cr; difference vs ledger (₹0.02 Lakhs) is clearly trivial.',
        ],
      },
    ],
    footerNote: 'Clean PPE distractor exhibit.',
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Monthly GSTR-3B & GSTR-1 Output Tax Reconciliation (Clean Distractor)',
    category: 'Indirect Tax Distractor',
    date: '2026-04-18',
    isKeyEvidence: false,
    summary:
      'Quarterly GST portal matching of output IGST/CGST/SGST liabilities against sales daybook postings.',
    evidenceRationale:
      'Not Key SA 450 Exception: All 12 monthly GST returns reconciled cleanly to the sales register with zero tax variance.',
    kind: 'document',
    issuer: 'Kaveri Indirect Tax Team',
    referenceNo: 'GST-RECON-FY26-CLEAN',
    sections: [
      {
        heading: '1. GSTR-1 vs GSTR-3B Reconciliation',
        paragraphs: [
          'Taxable turnover and output GST across all 12 returns match general ledger output tax ledgers with ₹0.00 variance.',
        ],
      },
    ],
    footerNote: 'Clean indirect-tax distractor exhibit.',
  },
];

export const SPECIALIZED_SA450_EXTENSION: InterCaseDefinition = {
  id: 'audit-desk-sa450-ext',
  clientId: 'sa450-ledger',
  mode: 'inter',
  caseCode: 'INT-450-LEDGER',
  title: 'SA 450 — Misstatement Ledger: Prior-Year Carryover, Tax & Qualitative Covenant Impact',
  subtitle:
    'Unpackaged Exception Triage, Prior-Year Rollover/Iron Curtain Effects, 25% Tax Impact, Collateral & TCWG Letter',
  auditType: 'CA Intermediate · Evaluation of Misstatements & Opinion Formulation (SA 450 / SA 705)',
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
    conceptRefresher: SHARED_CONCEPT_REFRESHER,
    hintLevelPenalties: [1, 1, 2],
    stageHints: {
      'exhibit-room': {
        level1:
          'Examine EX-01 through EX-04 closely across fieldwork exceptions, prior-year carryover, bank collateral covenants, and tax schedules.',
        level2:
          'Compare all unadjusted inventory exceptions in EX-01 against the collateral certificate and facility terms in EX-03.',
        level3:
          'Flag EX-01 through EX-04 as material audit evidence; EX-05 (PPE Depreciation) and EX-06 (GST Reconciliation) are clean distractors.',
      },
      'risk-materiality': {
        level1:
          'From EX-01, separate the 2 accepted adjustments from the 6 refused items, then apply the 25.00% corporate tax rate in EX-04.',
        level2:
          'Sum Factual (₹35.00 + ₹8.50) + Judgmental (₹24.00 + ₹13.50 + ₹60.00) + Projected (₹15.00), then compute 75% net post-tax.',
        level3:
          'Current-year uncorrected pre-tax = ₹156.00 Lakhs (160% above ₹60L materiality); Net post-tax at 25% = ₹117.00 Lakhs (₹39.00 L tax).',
      },
      testing: {
        level1:
          'Deduct ALL unadjusted inventory write-downs in EX-01 from CFO’s certified ₹671.90 L inventory in EX-03, and add PY-B in EX-02 for Iron Curtain basis.',
        level2:
          'Compare ₹671.90 L less ₹35.00 L (Bin 22) vs further deducting ₹8.50 L (ColdChain) against EX-03’s ₹630.00 L minimum floor.',
        level3:
          'Qualifying stock = 671.90 − 35.00 − 8.50 = ₹628.40 Lakhs (breaching ₹630.00 L); Iron Curtain pre-tax = ₹156.00 + ₹14.00 = ₹170.00 Lakhs.',
      },
      confrontation: {
        level1:
          'Reject Partner Ravi’s suggestion to aggregate Factual errors only or stop at Qualified Opinion, and require a truthful 4-clause SA 450 written representation.',
        level2:
          'Assess pervasiveness across Inventory, Debtors, RPTs, and Revenue cut-off (160% above materiality) plus the qualitative covenant breach.',
        level3:
          'Insist on an Adverse Opinion under SA 705 (not Qualified or EoM), escalate all 6 refused items to TCWG, and attach the uncorrected schedule to the representation.',
      },
      'written-report': {
        level1:
          'Deliver both: (1) Complete Schedule of Uncorrected Misstatements with pre-tax, 25% tax, prior-year effects & covenant impact; (2) Formal TCWG Letter.',
        level2:
          'Ensure both tables reconcile cleanly: Corrected ₹15.10 L; CY Uncorrected ₹156.00 L pre-tax (₹117.00 L post-tax); Rollover ₹150.00 L; Iron Curtain ₹170.00 L.',
        level3:
          'State clearly why ₹8.50 L cannot be waived under SA 450 (triggers ₹628.40 L vs ₹630.00 L breach) and specify SA 705 Adverse Opinion.',
      },
    },
  },
  briefing: {
    clientName: 'Kaveri Spinning & Weaves Ltd.',
    entityProfile: 'Consolidation & Completion Stage · Overall Materiality ₹60.00 Lakhs (PBT Basis)',
    roleTitle: 'Audit Senior — Misstatement Aggregation & Reporting Lead (WP-C1)',
    reportingPeriod: 'FY 2025–26 Statutory Audit Completion (May 2026)',
    applicableStandards: [
      'SA 450 — Evaluation of Misstatements Identified During the Audit',
      'SA 530 — Projected Errors · SA 260 — Communication with TCWG',
      'SA 705 — Adverse Opinion · SA 580 — Written Representations',
      'Ind AS 12 — Income Taxes · Ind AS 2 · Ind AS 24',
    ],
    background: [
      'Audit teams across Receivables (SA 505), Physical Inventory (SA 501), Related Parties (SA 550), and Revenue Cut-Off Sampling (SA 530) have handed over raw exception logs alongside management’s responses.',
      'In addition, you now hold Engagement Partner Suresh Iyer’s prior-year uncorrected carry-forward file, Canara Bank’s working capital stock hypothecation schedule, and WP-T2 showing corporate tax adjustments.',
      'Triage every raw exception yourself, reconcile prior-year and tax effects, test qualitative covenant consequences, withstand Partner Ravi’s compromise plea, and prepare both the Schedule of Uncorrected Misstatements and TCWG Letter.',
    ],
    objectives: [
      'Inspect EX-01..EX-06, flagging material fieldwork, prior-year, covenant, and tax evidence while screening out clean PPE and GST distractors.',
      'Classify all 8 raw findings into Factual, Judgmental, and Projected misstatements and aggregate uncorrected pre-tax & post-tax totals.',
      'Cross-verify unadjusted inventory exceptions against bank hypothecation floors (EX-03) and evaluate prior-year Rollover vs Iron Curtain carryover (EX-02).',
      'Prepare both the formal Schedule of Uncorrected Misstatements and the SA 450/SA 260 TCWG Communication Letter.',
    ],
    financialSnapshot: [
      {
        label: 'Overall PBT Materiality',
        value: '₹60.00 L',
        sublabel: 'Benchmark for SA 450 evaluation',
      },
      {
        label: 'Raw Findings Pool',
        value: '8 Exceptions',
        sublabel: '2 accepted · 6 refused by CFO',
      },
      {
        label: 'PY Carryover Scope',
        value: 'PY-A ₹6L / PY-B ₹14L',
        sublabel: 'Rollover vs Iron Curtain file',
      },
      {
        label: 'Effective Tax Rate',
        value: '25.00%',
        sublabel: 'WP-T2 tax shield basis',
      },
    ],
    partnerMemo:
      'EQCR Note (Engagement Partner Meera Deshmukh): Do not rely on management’s claim that individually small errors can be waived. Verify every exception quantitatively (including tax and prior-year effects) and qualitatively against financing covenants before concluding on the audit opinion.',
  },
  exhibits: EXHIBITS,
  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Current-Year Uncorrected Misstatements — Pre-Tax Aggregate (₹ Lakhs)',
      prompt:
        'From the 8 raw exceptions in EX-01, exclude the 2 items management agreed to correct and sum all remaining UNCORRECTED pre-tax misstatements across Factual, Judgmental, and Projected categories (in ₹ Lakhs).',
      formatHint: 'Enter pre-tax total in ₹ Lakhs (e.g., 156.00)',
      unitLabel: '₹ Lakhs',
      expectedValue: 156.0,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['ex-01'],
      solutionSteps:
        'Factual (Bin 22 ₹35.00 + ColdChain ₹8.50 = ₹43.50 L) + Judgmental (Sundar Yarns ₹24.00 + 0% Loan ₹13.50 + Warehouse ₹60.00 = ₹97.50 L) + Projected (Cut-off ₹15.00 L) = ₹156.00 Lakhs (160% above ₹60.00 L materiality).',
      hints: {
        level1: 'Exclude WP-E1 (₹7.00 L) and WP-02A (₹8.10 L) since management already adjusted them.',
        level2: 'Include ALL Factual, Judgmental, and Projected refused items.',
        level3: '35.00 + 8.50 + 24.00 + 13.50 + 60.00 + 15.00 = 156.00 Lakhs.',
      },
    },
    {
      id: 'calc-2',
      stage: 'risk-materiality',
      title: 'Net Post-Tax Impact of Current-Year Uncorrected Misstatements (₹ Lakhs)',
      prompt:
        'Apply the 25.00% illustrative corporate tax rate in EX-04 to your ₹156.00 Lakhs current-year uncorrected aggregate to find the net post-tax earnings misstatement (in ₹ Lakhs).',
      formatHint: 'Enter net post-tax amount in ₹ Lakhs (e.g., 117.00)',
      unitLabel: '₹ Lakhs',
      expectedValue: 117.0,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['ex-04', 'ex-01'],
      solutionSteps: 'Pre-Tax ₹156.00 L − 25.00% Tax Shield (₹39.00 L) = ₹117.00 Lakhs post-tax.',
      hints: {
        level1: 'Compute 25.00% tax shield on ₹156.00 Lakhs and subtract it.',
        level2: '156.00 × (1 − 0.25) = net post-tax effect.',
        level3: '156.00 − 39.00 = 117.00 Lakhs.',
      },
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Verified Net Qualifying Stock After All Inventory Write-Downs (₹ Lakhs)',
      prompt:
        'Starting from CFO’s certified post-Bin-14 stock collateral in EX-03 (₹671.90 Lakhs), deduct ALL unadjusted inventory impairments identified in EX-01 to determine audited Net Qualifying Inventory (in ₹ Lakhs).',
      formatHint: 'Enter net qualifying stock in ₹ Lakhs (e.g., 628.40)',
      unitLabel: '₹ Lakhs',
      expectedValue: 628.4,
      tolerance: 0.1,
      weight: 1.5,
      referenceExhibitIds: ['ex-03', 'ex-01'],
      solutionSteps:
        'Certified ₹671.90 L − Bin 22 Water Damage (₹35.00 L) = ₹636.90 L (passes ₹630.00 L floor) − ColdChain Damaged Stock (₹8.50 L) = ₹628.40 Lakhs (breaches Clause 7.3 ₹630.00 L floor by ₹1.60 Lakhs!).',
      hints: {
        level1: 'Start with ₹671.90 Lakhs in EX-03 (Bin 14 ₹8.10 L is already deducted).',
        level2: 'Deduct both Bin 22 (₹35.00 L) and ColdChain (₹8.50 L) from ₹671.90 Lakhs.',
        level3: '671.90 − 35.00 − 8.50 = 628.40 Lakhs.',
      },
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Cumulative Pre-Tax Balance Sheet Misstatement — Iron Curtain Basis (₹ Lakhs)',
      prompt:
        'Combine current-year uncorrected misstatements (₹156.00 L) with the unadjusted prior-year Balance Sheet overstatement still sitting in 31 March 2026 Current Assets in EX-02 (in ₹ Lakhs).',
      formatHint: 'Enter Iron Curtain cumulative total in ₹ Lakhs (e.g., 170.00)',
      unitLabel: '₹ Lakhs',
      expectedValue: 170.0,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-01'],
      solutionSteps:
        'Current-Year Uncorrected (₹156.00 L) + PY-B Unadjusted Export Drawback Asset (₹14.00 L) = ₹170.00 Lakhs cumulative Iron Curtain pre-tax overstatement (Post-tax equity impact at 25% = ₹127.50 Lakhs).',
      hints: {
        level1: 'Check which item in EX-02 still overstates closing Balance Sheet Assets at 31 March 2026.',
        level2: 'PY-A (₹6.00 L) reversed in FY26 P&L, whereas PY-B (₹14.00 L) remains unadjusted on the Balance Sheet.',
        level3: '156.00 + 14.00 = 170.00 Lakhs.',
      },
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Review each misstatement group, prior-year carryover, and covenant collateral test below, then document Condition–Criteria–Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-factual',
        referenceCode: 'SA 501 · Factual',
        area: 'Inventory Collateral & Qualitative Covenant',
        description: 'Bin 22 Water Damage (₹35.00 L) + ColdChain Damage (₹8.50 L) vs Canara Clause 7.3',
        recordedAmountLabel: '₹43.50 L Unadj. / ₹671.90 L Cert.',
        vouchingResult:
          'EX-03 shows CFO certified ₹671.90 L qualifying stock against a ₹630.00 L minimum floor. Deducting Bin 22 leaves ₹636.90 L (compliant), whereas ColdChain’s ₹8.50 L pushes stock to ₹628.40 L—breaching Clause 7.3 by ₹1.60 L and triggering CC freeze & +2.00% penal interest.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-rpt-judg',
        referenceCode: 'SA 550 · Judgmental',
        area: 'Related Party Estimates & Biased Valuation',
        description: 'Sundar Yarns (₹24.00 L), 0% Loan (₹13.50 L) & Warehouse Overvaluation (₹60.00 L)',
        recordedAmountLabel: '₹97.50 L Judgmental',
        vouchingResult:
          'EX-01 proves all three judgmental misstatements remain uncorrected. Management’s subjective-price and buyer-valuer excuses fail SA 450 & SA 500; Warehouse alone (₹60.00 L) equals 100% of overall materiality.',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-cutoff-proj',
        referenceCode: 'SA 530 · Projected',
        area: 'Statistical Sampling Extrapolation',
        description: 'Revenue Cut-Off Population Projection (₹15.00 L)',
        recordedAmountLabel: '₹15.00 L Projected',
        vouchingResult:
          'EX-01 WP-E3 records ₹15.00 L statistical projection. CFO refused calling it an estimate; SA 450 & SA 530 mandate aggregating projected misstatements unless full population testing eliminates error.',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-py-tax',
        referenceCode: 'EX-02 & EX-04',
        area: 'Prior-Year Effects & 25% Tax Adjustment',
        description: 'PY-A (₹6.00 L Rollover) · PY-B (₹14.00 L Iron Curtain) · Tax Rate 25%',
        recordedAmountLabel: 'PY-A ₹6L · PY-B ₹14L · 25% Tax',
        vouchingResult:
          'EX-02 & EX-04 reconcile CY post-tax impact at ₹117.00 L (₹156.00 L − ₹39.00 L tax), Rollover pre-tax at ₹150.00 L (₹112.50 L post-tax), and Iron Curtain Balance Sheet pre-tax at ₹170.00 L (₹127.50 L post-tax).',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-corrected',
        referenceCode: 'TB-18 & Bin 14',
        area: 'Corrected Items Verification',
        description: 'Gupta Textiles Fictitious Sale (₹7.00 L) & Bin 14 Whiteout (₹8.10 L)',
        recordedAmountLabel: '₹15.10 L Adjusted Clean',
        vouchingResult:
          'EX-01 confirms management posted credit note and stock reduction totaling ₹15.10 L; must still be communicated in TCWG summary alongside uncorrected items.',
        linkedExhibitId: 'ex-01',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'find-1',
        title: 'SA 450 Finding 1 — Aggregation Across Factual, Judgmental & Projected Errors',
        prompt:
          'Document Condition, Criteria, and Effect for classifying and aggregating all 8 raw exceptions.',
        conditionPlaceholder:
          'Classify all 8 EX-01 items into corrected vs uncorrected (Factual, Judgmental, Projected) and net post-tax impact...',
        criteriaPlaceholder:
          'Cite SA 450 classification rules & mandatory inclusion of judgmental/projected items...',
        effectPlaceholder:
          'Compare aggregate uncorrected total against ₹60.00 L PBT materiality and address management’s refusal arguments...',
        modelCondition:
          'Out of 8 raw exceptions, 2 Factual items were corrected (₹15.10 L) and 6 remain uncorrected totaling ₹156.00 L pre-tax: Factual ₹43.50 L (Bin 22 + ColdChain), Judgmental ₹97.50 L (Sundar Yarns + 0% Loan + Warehouse), and Projected ₹15.00 L (SA 530 Cut-Off). Net post-tax impact at 25% is ₹117.00 L.',
        modelCriteria:
          'SA 450 requires accumulating all non-trivial misstatements across Factual, Judgmental, and Projected categories and forbids excluding estimates, projections, or individually smaller items.',
        modelEffect:
          'Aggregate ₹156.00 L exceeds ₹60.00 L PBT materiality by 160%, distorting Inventory, Debtors, Revenue, RPTs, and Profit pervasively.',
      },
      {
        id: 'find-2',
        title: 'SA 450 Finding 2 — Qualitative Collateral Check & Prior-Year Carryover',
        prompt:
          'Document Condition, Criteria, and Effect connecting unadjusted inventory items in EX-01 to EX-03 covenants plus EX-02 prior-year effects.',
        conditionPlaceholder:
          'Compare certified net stock in EX-03 against all unadjusted inventory items in EX-01, plus PY-A & PY-B from EX-02...',
        criteriaPlaceholder:
          'Cite SA 450 qualitative materiality (covenant compliance) & prior-year carryover evaluation...',
        effectPlaceholder:
          'Assess covenant compliance status against Clause 7.3 and quantify Rollover vs Iron Curtain impact...',
        modelCondition:
          'Combining EX-01 & EX-03 proves CFO’s certified stock (₹671.90 L) falls to ₹636.90 L after Bin 22 (compliant) and drops to ₹628.40 L once "small" ₹8.50 L ColdChain damage is deducted—breaching Canara Bank Clause 7.3 (≥ ₹630.00 L). Meanwhile EX-02 adds PY-A (−₹6.00 L rollover) and PY-B (+₹14.00 L unadjusted asset).',
        modelCriteria:
          'Under SA 450, misstatements causing loan covenant breaches are qualitatively material regardless of rupee size, and prior-year uncorrected misstatements must be assessed under Rollover and Iron Curtain lenses.',
        modelEffect:
          'Triggers Clause 7.4 CC freeze & +2.00% penal interest; cumulative Iron Curtain pre-tax overstatement reaches ₹170.00 L (₹127.50 L post-tax).',
      },
      {
        id: 'find-3',
        title: 'SA 450 Finding 3 — Written Representation, TCWG & Adverse Opinion',
        prompt:
          'Document Condition, Criteria, and Effect for CFO’s defective representation, Partner Ravi’s compromise, and SA 705 opinion.',
        conditionPlaceholder:
          'Note CFO’s false "immaterial" representation and Partner Ravi’s Factual-only / Qualified proposal...',
        criteriaPlaceholder:
          'Cite SA 450 TCWG/representation duties & SA 705 Adverse Opinion vs Qualified/EoM...',
        effectPlaceholder:
          'Require 4-clause representation + full TCWG escalation + Adverse Opinion...',
        modelCondition:
          'CFO submitted a false representation claiming all effects are immaterial; Partner Ravi proposed aggregating Factual items only (₹43.50 L) or dropping to a Qualified Opinion under MD pressure.',
        modelCriteria:
          'SA 450 requires a truthful representation with the uncorrected schedule attached and full TCWG communication; when pervasive material misstatements remain across multiple accounts, SA 705 mandates an Adverse Opinion.',
        modelEffect:
          'Reject Partner Ravi’s compromise, escalate all items to the Audit Committee Chair, demand the 4-clause representation, and issue an Adverse Opinion.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'Aggregating Misstatement Categories & Rejecting Factual-Only Shortcut',
      context:
        'Partner Ravi asks whether the team can count only Factual uncorrected misstatements (₹43.50 L) so the total stays below ₹60.00 L materiality, and CFO asks to waive ColdChain (₹8.50 L) & Cut-Off Projection (₹15.00 L).',
      prompt:
        'Which evaluation complies strictly with SA 450 and SA 530?',
      options: [
        {
          id: 'opt-agg-all',
          text: 'Aggregate all 6: Factual ₹43.5L + Judgmental ₹97.5L + Projected ₹15L = ₹156L pre-tax (₹117L post-tax at 25%), +160% over ₹60L OM.',
        },
        {
          id: 'opt-factual-only',
          text: 'Count only proven Factual uncorrected items (₹43.50 L) because Judgmental valuations and SA 530 statistical projections involve inherent estimation uncertainty.',
        },
        {
          id: 'opt-waive-small',
          text: 'Exclude ColdChain (₹8.50 L) as individually below ₹60.00 L materiality and aggregate only individual findings exceeding ₹20.00 L.',
        },
        {
          id: 'opt-net-corrected',
          text: 'Offset ₹15.10L posted adjustments against ₹156L refused before checking materiality.',
        },
      ],
      correctOptionId: 'opt-agg-all',
      relevantExhibitIds: ['ex-01', 'ex-04'],
      weight: 1,
      debriefExplanation:
        'SA 450 requires aggregating every non-trivial uncorrected misstatement—including Factual, Judgmental, and Projected items—even if individually below overall materiality. Excluding estimates or offsetting already-corrected items understates pervasive financial distortion.',
      standardReference: 'SA 450 · SA 530 (Aggregation & Misstatement Categories)',
      hints: {
        level1: 'Check whether Judgmental valuations and SA 530 statistical projections can be left out of SA 450 aggregation.',
        level2: 'Remember individually smaller items like ₹8.50 L must be accumulated with all other uncorrected errors.',
        level3: 'Sum Factual (₹43.50 L) + Judgmental (₹97.50 L) + Projected (₹15.00 L) = ₹156.00 L pre-tax (₹117.00 L post-tax).',
      },
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'Qualitative Materiality & Prior-Year Carryover Assessment',
      context:
        'You hold CFO’s certified stock collateral certificate (₹671.90 L vs ₹630.00 L Canara Clause 7.3 floor in EX-03), raw inventory damages in EX-01, and the prior-year rollover file in EX-02.',
      prompt:
        'Which conclusion accurately captures the collateral covenant impact and prior-year carryover?',
      options: [
        {
          id: 'opt-cov-breach',
          text: 'Bin 22 (₹35L) + ColdChain (₹8.5L) drop stock to ₹628.4L, breaching Cl. 7.3 (₹630L) by ₹1.6L; PY-B (₹14L) lifts Iron Curtain to ₹170L.',
        },
        {
          id: 'opt-cov-pass',
          text: 'Inventory remains compliant at ₹636.90 L after deducting Bin 22 because ColdChain’s ₹8.50 L is quantitatively immaterial, and prior-year errors never affect current-year SA 450 evaluation.',
        },
        {
          id: 'opt-py-ignore',
          text: 'Add PY-A (₹6.00 L) upward to ₹156.00 L so Rollover totals ₹162.00 L, ignoring Canara Bank covenants since Bin 14 (₹8.10 L) was already adjusted.',
        },
        {
          id: 'opt-py-waived',
          text: 'Carry over FY25 waiver permanently so PY-B (₹14L) stays in Current Assets.',
        },
      ],
      correctOptionId: 'opt-cov-breach',
      relevantExhibitIds: ['ex-03', 'ex-01', 'ex-02'],
      weight: 1.5,
      debriefExplanation:
        'Combining EX-01 and EX-03 proves CFO’s certified stock (₹671.90 L) survives Bin 22 (₹636.90 L) yet breaches the ₹630.00 L Clause 7.3 floor by ₹1.60 L once ColdChain (₹8.50 L) is deducted—a classic SA 450 qualitative materiality trigger. EX-02 further establishes ₹150.00 L Rollover and ₹170.00 L cumulative Iron Curtain pre-tax exposure.',
      standardReference: 'SA 450 (Qualitative Materiality & Prior-Year Misstatements)',
      hints: {
        level1: 'Subtract Bin 22 and ColdChain from ₹671.90 L in EX-03 and compare the result to ₹630.00 L.',
        level2: 'Check EX-02 for which prior-year item reverses in FY26 P&L (PY-A) versus which remains on the closing Balance Sheet (PY-B).',
        level3: '671.90 − 35.00 − 8.50 = ₹628.40 L (breaches ₹630.00 L); Iron Curtain = 156.00 + 14.00 = ₹170.00 L.',
      },
    },
    {
      id: 'dec-3',
      stage: 'confrontation',
      title: 'Confrontation: Written Representation, Partner Compromise & Final Audit Opinion',
      dialogue: [
        {
          speaker: 'Engagement Partner Ravi Sharma',
          role: 'Senior Engagement Partner',
          statement:
            '“MD Anil Khanna is threatening to replace our firm. Can we settle for a Qualified Opinion—or attach an Emphasis of Matter—and sign the CFO’s representation as drafted?”',
        },
        {
          speaker: 'Ananya Rao',
          role: 'CFO, Kaveri Spinning',
          statement:
            '“Our draft already states remaining differences are immaterial. Why attach a full ₹1.56 Cr list?”',
        },
      ],
      context:
        'Uncorrected misstatements total ₹156.00 L CY pre-tax (₹170.00 L Iron Curtain), affect Inventory, Receivables, Revenue, RPTs, and Loan Covenants, and management refused all 6 adjustments.',
      prompt:
        'What is the required response on written representation, TCWG communication, and audit opinion?',
      options: [
        {
          id: 'opt-adverse-opinion',
          text: 'Require 4-clause SA 450 rep (with 6-item schedule); escalate ₹156L/₹170L to AC Chair; issue Adverse Opinion u/s SA 705 (not Qualified/EoM).',
        },
        {
          id: 'opt-qualified-compromise',
          text: 'Compromise with Partner Ravi by issuing a Qualified Opinion while waiving formal TCWG communication of management’s specific refusal reasons and prior-year carryover.',
        },
        {
          id: 'opt-eom-solution',
          text: 'Issue an Unmodified Opinion with an Emphasis of Matter listing all 6 uncorrected misstatements so the MD keeps the audit firm retained.',
        },
        {
          id: 'opt-accept-short-rep',
          text: 'File CFO’s 2-line rep and qualify solely on the ₹60L Warehouse valuation.',
        },
      ],
      correctOptionId: 'opt-adverse-opinion',
      relevantExhibitIds: ['ex-04', 'ex-01', 'ex-02'],
      weight: 1.5,
      debriefExplanation:
        'When uncorrected misstatements exceed materiality by 160%, span Inventory, Revenue, Debtors, and Related Parties, and breach a bank stock covenant, the effect is both material and pervasive—requiring an Adverse Opinion under SA 705 (never Qualified or Emphasis of Matter). SA 450 also mandates truthful representation attaching the schedule of uncorrected items and full TCWG escalation.',
      standardReference: 'SA 705 (Adverse Opinion) · SA 450 · SA 260 · SA 580',
      hints: {
        level1: 'Evaluate pervasiveness when ₹156.00 L (160% above materiality) distorts 4+ major financial statement areas and breaches covenants.',
        level2: 'Can a client retention threat or Emphasis of Matter override an Adverse Opinion under SA 705?',
        level3: 'Require the 4-clause representation with attached schedule, notify TCWG fully, and issue an Adverse Opinion under SA 705.',
      },
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Deliverable 1 — Schedule of Uncorrected Misstatements (With Tax, PY & Covenant Impact)',
      prompt:
        'Draft the formal Schedule of Corrected and Uncorrected Misstatements for Kaveri Spinning & Weaves Ltd. FY 2025–26 (WP-C1). Include: (1) Corrected items; (2) All Uncorrected items classified by Factual, Judgmental, and Projected with pre-tax totals; (3) Corporate tax shield (25%) and net post-tax impact; (4) Prior-year Rollover & Iron Curtain reconciliations; and (5) Qualitative covenant compliance assessment under EX-03 plus SA 705 opinion conclusion.',
      guidanceNote:
        'Show exact ₹ Lakhs sub-totals by category and distinguish pre-tax vs. post-tax vs. cumulative Iron Curtain figures clearly.',
      recommendedWords: '180–260 words',
      modelAnswer: [
        'WP-C1 — SCHEDULE OF MISSTATEMENTS & AGGREGATION SUMMARY (MATERIALITY: ₹60.00 L PBT)',
        '(A) Corrected Misstatements (2 Factual Items = ₹15.10 Lakhs):',
        '  1. TB-18 Gupta Textiles Fictitious Sale (SA 505): ₹7.00 L (Credit note posted).',
        '  2. Bin 14 Raw Cotton Whiteout Shortage (SA 501): ₹8.10 L (Stock ledger adjusted).',
        '(B) Uncorrected Misstatements (6 Items = ₹156.00 Lakhs Pre-Tax | 160% Above Materiality):',
        '  • Factual (₹43.50 L): Bin 22 Water-Damaged Yarn NRV (₹35.00 L) + ColdChain Chiller Damage (₹8.50 L).',
        '  • Judgmental (₹97.50 L): Sundar Yarns RPT Premium (₹24.00 L) + Sri Balaji 0% Loan Interest Foregone (₹13.50 L) + Warehouse Property Overvaluation (₹60.00 L).',
        '  • Projected (₹15.00 L): SA 530 Revenue Cut-Off Sample Extrapolation (₹15.00 L).',
        '(C) Tax Effect (25% Rate) & Prior-Year Carryover (EX-02, EX-04):',
        '  • Current-Year Pre-Tax: ₹156.00 L | Tax Shield (25%): ₹39.00 L | Net Post-Tax: ₹117.00 L.',
        '  • Rollover Pre-Tax (less PY-A ₹6.00 L accrual reversal): ₹150.00 L (Post-Tax ₹112.50 L).',
        '  • Iron Curtain Cumulative Pre-Tax (plus PY-B ₹14.00 L unadjusted asset): ₹170.00 L (Post-Tax ₹127.50 L).',
        '(D) Qualitative Covenant Finding & Opinion Conclusion: Deducting Bin 22 (₹35.00 L) and ColdChain (₹8.50 L) reduces CFO’s certified ₹671.90 L qualifying stock to ₹628.40 L—breaching Canara Bank Clause 7.3 (≥ ₹630.00 L) by ₹1.60 L. Because uncorrected misstatements are material and pervasive across Inventory, Receivables, Revenue, and RPTs, issue an Adverse Opinion under SA 705.',
      ],
      keyTerms: [
        { term: '156.00', aliases: ['1.56 Cr', '160%'] },
        { term: '43.50', aliases: ['97.50', '15.00'] },
        { term: '117.00', aliases: ['39.00', '25%'] },
        { term: '170.00', aliases: ['150.00', 'Iron Curtain', 'Rollover'] },
        { term: '628.40', aliases: ['630.00', '8.50', 'Clause 7.3'] },
        { term: 'Adverse Opinion', aliases: ['SA 705', 'pervasive'] },
      ],
      rubric: [
        {
          id: 'r1-agg',
          criterion: 'Complete Breakdown & Pre-Tax Aggregation',
          detail: 'Separates ₹15.10 L corrected from ₹156.00 L uncorrected across Factual (₹43.50 L), Judgmental (₹97.50 L), and Projected (₹15.00 L).',
          maxPoints: 4,
        },
        {
          id: 'r1-taxpy',
          criterion: 'Corporate Tax & Prior-Year Rollover / Iron Curtain Reconciliation',
          detail: 'Correctly computes 25% tax shield (₹39.00 L → ₹117.00 L post-tax), Rollover ₹150.00 L, and Iron Curtain ₹170.00 L.',
          maxPoints: 5,
        },
        {
          id: 'r1-qual',
          criterion: 'Qualitative Covenant Breach & SA 705 Conclusion',
          detail: 'Demonstrates ColdChain (₹8.50 L) turns ₹636.90 L into ₹628.40 L breaching ₹630.00 L, and concludes Adverse Opinion.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Organise into (A) Corrected, (B) Uncorrected by Category, (C) Tax & Prior-Year Reconciliations, and (D) Covenant & SA 705 Conclusion.',
        level2: 'Verify 25% tax deduction gives ₹117.00 L post-tax (CY) and ₹127.50 L post-tax (Iron Curtain).',
        level3: 'State explicitly that ₹671.90 − ₹35.00 − ₹8.50 = ₹628.40 L breaches Canara Clause 7.3 (₹630.00 L).',
      },
    },
    {
      id: 'wq-2',
      title: 'Deliverable 2 — Formal SA 450 / SA 260 Communication Letter to Audit Committee (TCWG)',
      prompt:
        'Draft a formal letter addressed to the Chairperson of the Audit Committee (TCWG) under SA 450 and SA 260. Address: (1) Request to correct all uncorrected misstatements (CY and prior-year carryover) alongside management’s refusal reasons; (2) Qualitative evaluation of individually smaller unadjusted items against Canara Clause 7.3; (3) Required truthful 4-clause SA 450 written representation; and (4) Expected audit opinion under SA 705 unless corrected prior to sign-off.',
      guidanceNote:
        'Keep a formal partner-level tone. Note clearly that an Emphasis of Matter (SA 706) cannot cure pervasive uncorrected misstatements, and SA 570 Going Concern uncertainties belong in their own dedicated MURGC section rather than Emphasis of Matter.',
      recommendedWords: '160–240 words',
      modelAnswer: [
        'CONFIDENTIAL COMMUNICATION TO THOSE CHARGED WITH GOVERNANCE (AUDIT COMMITTEE)',
        'To: The Chairperson & Members of the Audit Committee, Kaveri Spinning & Weaves Ltd.',
        'Subject: Uncorrected Misstatements (₹156.00 L Pre-Tax), Covenant Breach & Proposed Adverse Opinion (SA 450 / SA 260 / SA 705)',
        '1. Summary of Corrected & Uncorrected Misstatements: Management corrected 2 Factual items totaling ₹15.10 Lakhs (TB-18 ₹7.00 L & Bin 14 ₹8.10 L). However, 6 misstatements remain uncorrected totaling ₹156.00 Lakhs pre-tax (₹117.00 L post-tax at 25%; Rollover ₹150.00 L; Iron Curtain ₹170.00 L including PY-B ₹14.00 L)—exceeding our ₹60.00 L PBT materiality by 160%.',
        '2. Management Refusal Reasons & Qualitative Materiality: Management rejected adjustments citing salvage hopes (Bin 22 ₹35.00 L), individual immateriality (ColdChain ₹8.50 L), subjective RPT pricing (Sundar Yarns ₹24.00 L; 0% Loan ₹13.50 L), a buyer-appointed property appraisal (Warehouse ₹60.00 L), and sampling nature (Cut-Off ₹15.00 L). Crucially, deducting ColdChain’s ₹8.50 L lowers Net Qualifying Inventory from ₹636.90 L to ₹628.40 L—breaching Canara Bank Clause 7.3 (≥ ₹630.00 L) and triggering credit freeze & +2.00% penal interest.',
        '3. Required Governance Action & Written Representation: We request the Audit Committee to direct full correction prior to financial statement approval and replace CFO’s defective draft with a truthful representation listing all 2 corrected and 6 uncorrected items, management’s disagreement reasons, and acknowledgement that aggregate effects exceed ₹60.00 L materiality.',
        '4. Opinion Impact (SA 705): Unless corrected, we must issue an Adverse Opinion under SA 705 because misstatements are both material and pervasive across the financial statements (an Emphasis of Matter cannot be used, and separate Going Concern uncertainties sit strictly in a dedicated MURGC section).',
      ],
      keyTerms: [
        { term: 'SA 450', aliases: ['SA 260', 'Audit Committee'] },
        { term: '156.00', aliases: ['170.00', '15.10'] },
        { term: 'ColdChain', aliases: ['628.40', '630.00', '8.50'] },
        { term: 'representation', aliases: ['4 clauses', 'schedule', 'attached'] },
        { term: 'Adverse Opinion', aliases: ['SA 705', 'pervasive'] },
      ],
      rubric: [
        {
          id: 'r2-list',
          criterion: 'Complete Reporting of Corrected, Uncorrected & Management Reasons',
          detail: 'Reports ₹15.10 L corrected, all 6 uncorrected items (₹156.00 L CY / ₹170.00 L cumulative), and management’s stated refusal excuses.',
          maxPoints: 4,
        },
        {
          id: 'r2-cov',
          criterion: 'Qualitative Covenant & Truthful Representation Requirement',
          detail: 'Highlights Canara Clause 7.3 breach caused by ₹8.50 L and demands replacing CFO’s false "immaterial" draft with the 4-clause attached schedule.',
          maxPoints: 4,
        },
        {
          id: 'r2-op',
          criterion: 'SA 705 Adverse Opinion Notice',
          detail: 'Formally notifies Audit Committee of the planned Adverse Opinion (rejecting Qualified compromise or Emphasis of Matter).',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Address the Audit Committee Chair in 4 structured paragraphs matching SA 450 duties.',
        level2: 'Explain specifically why CFO’s "below ₹60L" waiver of ColdChain ₹8.50 L fails due to the ₹628.40 L vs ₹630.00 L covenant.',
        level3: 'State plainly that unrectified pervasive misstatements totaling ₹156.00 L require an Adverse Opinion under SA 705.',
      },
    },
  ],
  debriefIssues: [
    {
      id: 'iss-1',
      title: 'Hidden Qualitative Breach: "Small" ₹8.50 L ColdChain Error Tips Canara Covenant (EX-01 + EX-03)',
      summary:
        'Combining EX-01 (Bin 22 ₹35.00 L + ColdChain ₹8.50 L) with EX-03 (CFO’s certified ₹671.90 L stock vs Canara Clause 7.3 ₹630.00 L floor) reveals net qualifying inventory falls to ₹636.90 L (passes) and then drops to ₹628.40 L once ColdChain’s ₹8.50 L is deducted—breaching Clause 7.3 by ₹1.60 L and triggering CC freeze & +2.00% penal interest.',
      provingExhibitIds: ['ex-01', 'ex-03'],
      standardReference: 'SA 450 (Qualitative Materiality — Covenant Non-Compliance)',
      detectionDecisionIds: ['dec-2'],
      detectionCalculationIds: ['calc-3'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-03'],
      detectionSampleIds: ['smp-factual'],
    },
    {
      id: 'iss-2',
      title: 'Unpackaged Exception Classification & ₹156.00 L Aggregate (160% Above Materiality)',
      summary:
        'Triaged 8 raw findings in EX-01 into 2 corrected Factual items (₹15.10 L) and 6 uncorrected items across Factual (₹43.50 L), Judgmental (₹97.50 L), and Projected (₹15.00 L) totaling ₹156.00 L pre-tax against ₹60.00 L PBT materiality.',
      provingExhibitIds: ['ex-01'],
      standardReference: 'SA 450 · SA 530 (Misstatement Types & Aggregation)',
      detectionDecisionIds: ['dec-1'],
      detectionCalculationIds: ['calc-1'],
      detectionSampleIds: ['smp-rpt-judg', 'smp-cutoff-proj'],
    },
    {
      id: 'iss-3',
      title: 'Corporate Tax Effect (25% Rate → ₹117.00 L Post-Tax CY Impact)',
      summary:
        'EX-04 calculates a 25.00% tax shield of ₹39.00 L on ₹156.00 L CY uncorrected misstatements, leaving a ₹117.00 L net post-tax overstatement (plus ₹112.50 L post-tax Rollover / ₹127.50 L post-tax Iron Curtain).',
      provingExhibitIds: ['ex-04', 'ex-01'],
      standardReference: 'SA 450 (Tax Effect Evaluation) · Ind AS 12',
      detectionCalculationIds: ['calc-2'],
      detectionSampleIds: ['smp-py-tax'],
    },
    {
      id: 'iss-4',
      title: 'Prior-Year Carryover — Rollover (₹150.00 L) vs. Iron Curtain (₹170.00 L)',
      summary:
        'EX-02 documents PY-A (₹6.00 L unrecorded accrual reversing in FY26 P&L) and PY-B (₹14.00 L unadjusted export drawback inflating FY26 closing Current Assets), lifting cumulative Iron Curtain pre-tax misstatement to ₹170.00 L.',
      provingExhibitIds: ['ex-02'],
      standardReference: 'SA 450 (Effect of Prior-Period Uncorrected Misstatements)',
      detectionDecisionIds: ['dec-2'],
      detectionCalculationIds: ['calc-4'],
      detectionSampleIds: ['smp-py-tax'],
    },
    {
      id: 'iss-5',
      title: 'Rejection of CFO’s False Written Representation Draft (EX-04)',
      summary:
        'CFO’s draft falsely claimed all misstatements were corrected or immaterial; SA 450 requires attaching the complete uncorrected schedule, stating management’s disagreement reasons, and reflecting material aggregate effects.',
      provingExhibitIds: ['ex-04', 'ex-01'],
      standardReference: 'SA 450 (Written Representations) · SA 580',
      detectionDecisionIds: ['dec-3'],
    },
    {
      id: 'iss-6',
      title: 'Partner & MD Threat Resisted — Mandatory TCWG Letter & SA 705 Adverse Opinion',
      summary:
        'Refused Partner Ravi’s Factual-only shortcut and Qualified/EoM compromise under auditor-switch threat; escalated all items to Audit Committee Chair and concluded Adverse Opinion under SA 705.',
      provingExhibitIds: ['ex-04', 'ex-01', 'ex-03'],
      standardReference: 'SA 705 (Adverse Opinion) · SA 260 · ICAI Code of Ethics',
      detectionDecisionIds: ['dec-3'],
    },
  ],
  followUpQuestions: [
    {
      id: 'eq-1',
      question:
        'Under SA 450, why can an individually small uncorrected misstatement (such as ₹8.50 Lakhs compared to ₹60.00 Lakhs PBT materiality) still be judged material and require modification if uncorrected?',
      standardReference: 'SA 450 (Qualitative Materiality)',
      suggestedAnswer:
        'SA 450 requires evaluating misstatements both quantitatively (in aggregate, where ₹8.50 L combines into ₹156.00 L) and qualitatively. Even an individually small error is material if surrounding circumstances cause significant impact—for example, masking a trend reversal, turning profit into loss, or causing non-compliance with a debt covenant (here lowering qualifying stock from ₹636.90 L to ₹628.40 L below the ₹630.00 L Clause 7.3 floor).',
    },
    {
      id: 'eq-2',
      question:
        'How do the Rollover method and the Iron Curtain method treat uncorrected misstatements carried over from the prior financial year?',
      standardReference: 'SA 450 (Prior-Period Misstatements)',
      suggestedAnswer:
        'The Rollover approach measures misstatements arising or reversing in the current-year income statement (so PY-A’s ₹6.00 L prior expense reversal offsets FY26 profit overstatement from ₹156.00 L to ₹150.00 L). The Iron Curtain approach quantifies the cumulative misstatement remaining in the closing Balance Sheet regardless of which year it originated (so PY-B’s ₹14.00 L unadjusted asset adds to ₹156.00 L for ₹170.00 L cumulative overstatement). Auditors evaluate whether either basis causes material misstatement.',
    },
    {
      id: 'eq-3',
      question:
        'Distinguish when an auditor issues an Adverse Opinion under SA 705 for pervasive misstatements versus when an Emphasis of Matter (SA 706) or MURGC section (SA 570) applies.',
      standardReference: 'SA 705 · SA 706 · SA 570',
      suggestedAnswer:
        'When uncorrected misstatements are both material and pervasive across multiple core elements (Inventory, Debtors, Revenue, Related Parties, and Covenants totaling 160% above materiality), SA 705 mandates an Adverse Opinion. An Emphasis of Matter paragraph (SA 706) can only highlight matters already properly presented or disclosed—never excuse unadjusted errors. Similarly, an adequately disclosed Material Uncertainty Related to Going Concern belongs exclusively in its own dedicated MURGC section under SA 570, never an Emphasis of Matter.',
    },
  ] satisfies DebriefFollowUpQuestion[],
};
