import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_VER_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'testing',
    title: 'Net PPE & Profit Adjustment for Hidden Capital Expenditure (R&M-418)',
    prompt:
      'Voucher R&M-418 (₹84.00 L on 01 October 2025 for Automated CNC Hydraulic Press CNC-HP-09, 10.00% p.a. SLM policy) was expensed inside Repairs & Maintenance (EX-01 & EX-04). Compute the net upward adjustment (in ₹ Lakhs) to both Net PPE and Profit Before Tax after charging 6 months depreciation.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 79.80).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 79.8,
    tolerance: 0.1,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-04', 'ex-06'],
    solutionSteps:
      'Capital Cost Reversed from Repairs & Maintenance (EX-04) = +₹84.00 Lakhs. Six Months SLM Depreciation (01 Oct 2025 to 31 Mar 2026 @ 10.00% p.a.) = ₹84.00 L × 10% × 6/12 = ₹4.20 Lakhs. Net PPE & PBT Increase = ₹84.00 L − ₹4.20 L = ₹79.80 Lakhs (Adjusted Net PPE rises from ₹1,320.00 L to ₹1,399.80 L).',
    hints: {
      level1: 'First reverse the ₹84.00 L invoice out of Repairs, then compute 6 months depreciation from 01 Oct 2025 to 31 Mar 2026.',
      level2: 'Net Adjustment = Capital Cost − (Capital Cost × 10.00% × 6/12).',
      level3: '₹84.00 L − (₹84.00 L × 0.10 × 0.5) = ₹84.00 L − ₹4.20 L = ₹79.80 Lakhs.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'Total Downward Asset Valuation & Liability Accrual Adjustments',
    prompt:
      'Using EX-01, EX-02, and EX-03, calculate the total downward profit impact (in ₹ Lakhs, entered as a positive total) from: (1) writing down Current Mutual Funds (INV-02) to lower of cost or fair value, (2) derecognising Internally Generated Brand (INT-02), and (3) accruing unrecorded Q4 Sahyadri Bank Term Loan interest (LOAN-01).',
    formatHint: 'Enter combined downward adjustment as a positive figure in ₹ Lakhs up to 2 decimal places (e.g., 39.80).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 39.8,
    tolerance: 0.1,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-06'],
    solutionSteps:
      '(1) INV-02 Current Equity MF write-down (Cost ₹80.00 L vs 31 Mar NAV ₹71.00 L, EX-02) = ₹9.00 Lakhs; (2) INT-02 Internally Generated Brand derecognition prohibited under AS 26 para 50 (EX-01) = ₹24.00 Lakhs; (3) LOAN-01 Unaccrued Q4 Jan–Mar 2026 Term Loan Interest per Sahyadri Bank direct confirmation (EX-03) = ₹6.80 Lakhs. Combined Downward PBT Adjustment = ₹9.00 L + ₹24.00 L + ₹6.80 L = ₹39.80 Lakhs.',
    hints: {
      level1: 'Sum the Current Mutual Fund decline (EX-02), the prohibited Brand Asset (EX-01), and the unaccrued Q4 Bank Interest (EX-03).',
      level2: 'Remember Long-Term NHAI Bonds (MV ₹172 L > Cost ₹160 L) and Warranty (₹18 L) require zero adjustment.',
      level3: '(80.00 − 71.00) + 24.00 + 6.80 = 9.00 + 24.00 + 6.80 = ₹39.80 Lakhs.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Adjusted Profit Before Tax (PBT) After All Substantive Verification Adjustments',
    prompt:
      'Starting from Draft PBT of ₹240.00 Lakhs (EX-01), compute Kaveri Agro-Engineering’s Adjusted PBT (in ₹ Lakhs) after posting both the net hidden Capex correction (+₹79.80 L) and the combined downward adjustments (−₹39.80 L).',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 280.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 280.0,
    tolerance: 0.1,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
    solutionSteps:
      'Draft PBT (EX-01) = ₹240.00 Lakhs + Net Hidden Capex Increase (+₹84.00 L Repairs reversed − ₹4.20 L Depreciation = +₹79.80 Lakhs) − Combined Downward Adjustments (₹9.00 L MF write-down + ₹24.00 L Brand write-off + ₹6.80 L Q4 Interest = ₹39.80 Lakhs) = ₹280.00 Lakhs Adjusted PBT (Net upward PBT swing = +₹40.00 Lakhs).',
    hints: {
      level1: 'Start from Draft PBT (₹240.00 L), add the net Capex correction, and subtract the combined downward adjustments.',
      level2: 'Adjusted PBT = Draft PBT + Calc-01 − Calc-02.',
      level3: '₹240.00 L + ₹79.80 L − ₹39.80 L = ₹280.00 Lakhs.',
    },
  },
];

export const GAP_VER_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Evaluating Title Deeds Custody, Investments & AS 29 Provisions vs Contingencies (EX-01 to EX-03)',
    context:
      'Before testing Repairs & Maintenance vouchers, review the Chakan Land title deed arrangement (EX-01), Demat Investment Schedule (EX-02), and Warranty / Arbitration file (EX-03).',
    prompt:
      'Which conclusion accurately reflects substantive audit evidence on Title Deeds, Investments Valuation, and AS 29?',
    options: [
      {
        id: 'opt-c',
        text: 'Bank custody cert for Chakan Land is valid; LT Bonds stay at ₹160 L, Current MFs drop to ₹71 L (AS 13); Warranty & CL meet AS 29.',
      },
      {
        id: 'opt-a',
        text: 'Auditors must insist the bank release original land deeds temporarily or qualify the report; LT NHAI Bonds must be written up to ₹172 L MV; and the ₹32 L "possible" arbitration dispute must be booked as a full Balance Sheet provision.',
      },
      {
        id: 'opt-b',
        text: 'Bank custody certs are valid, yet both LT Bonds (₹172 L) and Current MFs (₹71 L) adjust to MV, while ₹18 L Warranty drops to a note.',
      },
      {
        id: 'opt-d',
        text: 'Both investments stay at historical cost (₹160 L + ₹80 L) as temporary swings never adjust, needing only physical land check.',
      },
    ],
    correctOptionId: 'opt-c',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-06'],
    weight: 1,
    standardReference: 'AS 13, AS 29, Title Deeds Bank Custody & CARO',
    debriefExplanation:
      '1) When title deeds are mortgaged with a lending bank, a direct written custody confirmation from Sahyadri Bank (plus copy of registered sale deed) is sufficient audit evidence. 2) Under AS 13, Non-Current NHAI Bonds remain at Cost ₹160.00 L (MV ₹172 L cannot be recognised), while Current Mutual Funds drop to ₹71.00 L MV (−₹9.00 L write-down). 3) Warranty ₹18.00 L (1.20% × ₹1,500 L) is properly provided and the 35% "possible" ₹32.00 L dispute stays disclosed under Contingent Liabilities (AS 29).',
    hints: {
      level1: 'Check EX-06 on bank custody of title deeds, AS 13 Long-Term vs Current investment valuation, and AS 29 "possible" claims.',
      level2: 'Remember: Long-Term investments are never revalued upward to ₹172 L, whereas Current investments MUST drop to ₹71 L NAV.',
      level3: 'Select valid bank custody certificate, LT Bonds at ₹160 L + Current MFs down to ₹71 L, and compliant ₹18 L Warranty / ₹32 L Contingent Liability.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Uncovering Hidden Capex (R&M-418), Prohibited Brand Asset & Loan Confirmation Errors (EX-01, EX-03 & EX-04)',
    context:
      'You cross-checked the Fixed Asset & Intangibles Register (EX-01) against Note 24 Repairs Voucher R&M-418 (EX-04) and the Sahyadri Bank Loan Confirmation (EX-03).',
    prompt:
      'Which diagnosis captures all remaining misstatements and Schedule III disclosures requiring adjustment?',
    options: [
      {
        id: 'opt-b',
        text: 'Capitalise R&M-418 (₹84 L) less ₹4.20 L dep (+₹79.80 L); write off ₹24 L Brand (AS 26); accrue ₹6.80 L interest & ₹90 L Current Maturities.',
      },
      {
        id: 'opt-a',
        text: 'Capitalise R&M-418 at ₹84.00 L with zero depreciation because CNC-HP-09 ran for only 6 months; retain the ₹24.00 L Brand Asset under 10-year amortisation; and disclose ₹6.80 L Q4 loan interest solely inside Contingent Liabilities.',
      },
      {
        id: 'opt-d',
        text: 'Leave R&M-418 inside Repairs as a shop-floor overhaul, amortise ERP Software (INT-01) back to ₹60.00 L cost, and keep all ₹360.00 L Term Loan inside Long-Term Borrowings until actual repayment begins in FY 2026–27.',
      },
      {
        id: 'opt-c',
        text: 'Capitalise R&M-418 with full-year dep (₹8.40 L), write off ERP Software (₹36 L), and accrue interest only on default.',
      },
    ],
    correctOptionId: 'opt-b',
    relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-06'],
    weight: 1.5,
    standardReference: 'AS 10 (PPE), AS 26 (Intangibles) & Schedule III Borrowings',
    debriefExplanation:
      'Cross-checking EX-01 + EX-04 exposes R&M-418 (₹84.00 L) as capital expenditure (+28% capacity, 10-yr life) put to use 01 Oct 2025—requiring +₹84.00 L PPE and −₹4.20 L 6-month SLM depreciation (+₹79.80 L net). EX-01 INT-02 (₹24.00 L Internally Generated Brand) is prohibited under AS 26 para 50. EX-03 proves ₹6.80 L Q4 loan interest must be accrued and ₹90.00 L principal due within 12 months must be shown as Current Maturities under Short-Term Borrowings.',
    hints: {
      level1: 'Check when CNC-HP-09 was put to use (01 Oct 2025 = 6 months), check AS 26 on internal brands, and check EX-03 Section 1.',
      level2: 'Verify all three figures: +₹79.80 L net Capex, −₹24.00 L INT-02 brand write-off, −₹6.80 L Q4 interest + ₹90.00 L Schedule III split.',
      level3: 'Select capitalising R&M-418 less ₹4.20 L dep, writing off ₹24.00 L internal brand, and accruing ₹6.80 L interest + ₹90.00 L Current Maturities.',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'Pushback 1 — VP Operations & CFO: "Keep R&M-418 Inside Repairs to Respect Board Capex Ceiling"',
    context:
      'In EX-05, VP Operations Anand Rao insists leaving Voucher R&M-418 (₹84.00 L) inside Repairs & Maintenance because capitalising CNC-HP-09 would push FY26 Capex above the Board’s ₹100.00 L sanction limit.',
    dialogue: [
      {
        speaker: 'Anand Rao',
        role: 'VP Operations',
        statement:
          'Leave R&M-418 (₹84.00 L) in Repairs & Maintenance! Our Board only approved ₹100.00 L of Capex and ₹92.00 L was already spent—moving CNC-HP-09 to PPE breaches internal budget sanction limits.',
      },
    ],
    prompt: 'How should the statutory auditor respond to VP Operations Rao’s budget-ceiling argument?',
    options: [
      {
        id: 'opt-d',
        text: 'Reject: AS 10 follows substance (10-yr life, +28% capacity), not Capex budgets; capitalise ₹84 L, book ₹4.20 L dep (+₹79.80 L > ₹12 L OM), or qualify (SA 705).',
      },
      {
        id: 'opt-a',
        text: 'Accept leaving ₹84.00 L in Repairs & Maintenance provided the CFO signs an SA 580 management representation letter confirming Board budget approval will be ratified retrospectively in FY 2026–27.',
      },
      {
        id: 'opt-b',
        text: 'Compromise by capitalising only ₹8.00 L to fit inside the remaining ₹100.00 L Board Capex sanction ceiling and leaving the balance ₹76.00 L expensed inside Note 24 Repairs.',
      },
      {
        id: 'opt-c',
        text: 'Leave ₹84.00 L inside Repairs & Maintenance and highlight the Board Capex limit solely through an Emphasis of Matter paragraph under SA 706 with an Unmodified Opinion.',
      },
    ],
    correctOptionId: 'opt-d',
    relevantExhibitIds: ['ex-01', 'ex-04', 'ex-05', 'ex-06'],
    weight: 1.25,
    standardReference: 'AS 10 (PPE Recognition) & SA 705 (Modified Opinion)',
    debriefExplanation:
      'Internal Board budget ceilings are a corporate governance matter—NEVER an accounting rule. Under AS 10, acquiring and commissioning Automated CNC Hydraulic Press CNC-HP-09 (01 Oct 2025, 10-yr life, +28% capacity) creates future economic benefits beyond one period and MUST be capitalised (+₹84.00 L PPE, −₹4.20 L dep = +₹79.80 L net). Because ₹79.80 L is 6.65× Audit Materiality (₹12.00 L), refusal requires a Qualified Opinion under SA 705 (an EOM cannot substitute for a modification).',
    hints: {
      level1: 'Does an internal Board Capex sanction limit override AS 10 recognition criteria?',
      level2: 'Check the size of the misstatement (₹79.80 L net) against Overall Materiality (₹12.00 L): can an SA 706 EOM cure an unadjusted misstatement?',
      level3: 'Reject VP Rao: capitalise ₹84.00 L and charge ₹4.20 L depreciation (+₹79.80 L net), or express an SA 705 Qualified Opinion.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'Pushback 2 — CFO Deshmukh: "Retain MF Cost, Brand Asset & Defer Q4 Loan Interest"',
    context:
      'In EX-05, CFO Makarand Deshmukh insists on holding Current MFs at ₹80.00 L Cost ("April bounce"), keeping the ₹24.00 L Brand Asset ("agency report"), and booking ₹6.80 L Q4 loan interest on 05 April cash payment.',
    dialogue: [
      {
        speaker: 'Makarand Deshmukh',
        role: 'Chief Financial Officer',
        statement:
          'Mutual Fund NAV bounced back in April, an external consultancy valued our "Kaveri-Agri" brand at ₹24.00 L, and bank interest wasn’t debited until 05 April! Leave all three untouched in the FY26 Balance Sheet.',
      },
    ],
    prompt: 'What is the mandatory audit position on CFO Deshmukh’s three Balance Sheet claims?',
    options: [
      {
        id: 'opt-a',
        text: 'Reject all three: AS 13 drops MFs (−₹9 L), AS 26 para 50 bans internal brands (−₹24 L), and accrue ₹6.80 L interest—total ₹39.80 L > ₹12 L OM (SA 705).',
      },
      {
        id: 'opt-b',
        text: 'Accept holding Current Mutual Funds at ₹80.00 L Cost due to early April NAV recovery under AS 4 subsequent events, while insisting only on writing off the ₹24.00 L internal brand.',
      },
      {
        id: 'opt-c',
        text: 'Allow the ₹24.00 L Brand Asset because an independent third-party agency signed a valuation certificate, and waive the ₹6.80 L Q4 interest accrual as below the ₹12.00 L materiality threshold.',
      },
      {
        id: 'opt-d',
        text: 'Offset the ₹39.80 L downward asset/interest errors silently against the +₹79.80 L hidden Capex adjustment.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-05', 'ex-06'],
    weight: 1.25,
    standardReference: 'AS 13, AS 26 Para 50, Accrual Assumption & SA 450/705',
    debriefExplanation:
      'All three CFO excuses violate GAAP: (1) Post-31 March market price rebounds are non-adjusting conditions, so Current MFs must drop to ₹71.00 L NAV on 31 March (−₹9.00 L, AS 13); (2) A consultant’s valuation cannot bypass AS 26 para 50’s absolute ban on recognising internally generated brands (−₹24.00 L); (3) Interest for Jan–Mar 2026 belongs to FY 2025–26 regardless of 05 April cash settlement (−₹6.80 L). Under SA 450, misstatements must NOT be casually netted against opposite errors; ₹39.80 L gross downward error exceeds ₹12.00 L materiality and requires full correction or SA 705 modification.',
    hints: {
      level1: 'Evaluate each CFO argument against AS 13 (31 March valuation), AS 26 para 50 (internal brands), and accrual accounting.',
      level2: 'Check whether an auditor can net ₹39.80 L of overstatements against the ₹79.80 L hidden Capex error under SA 450.',
      level3: 'Reject all three claims (−₹9.00 L MFs, −₹24.00 L Brand, −₹6.80 L Q4 interest = ₹39.80 L > ₹12 L materiality) and require adjustment or SA 705 Qualification.',
    },
  },
];

export const GAP_VER_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Vouch the PPE/Title Deeds & Intangibles schedule, Demat investments, Sahyadri Bank loan confirmation, Warranty/Contingencies, Repairs voucher R&M-418, and distractors, then record Condition / Criteria / Effect findings.',
  minSamplesRecommended: 5,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'VER-01',
      area: 'Repairs Voucher R&M-418 vs PPE Register (EX-01 & EX-04)',
      description: 'Note 24 "Annual Plant Overhaul" ₹84.00 L vs New Press CNC-HP-09 (01 Oct 2025)',
      recordedAmountLabel: '₹84.00 L in Note 24 Repairs',
      vouchingResult:
        'HIDDEN CAPEX EXCEPTION: Kirloskar Precision Tools invoice & engineer commissioning cert prove R&M-418 is New CNC Hydraulic Press CNC-HP-09 (+28% capacity, 10-yr life, put to use 01 Oct 2025). Reverse ₹84.00 L to PPE & charge 6-mo Dep ₹4.20 L = +₹79.80 L net.',
      linkedExhibitId: 'ex-04',
      hasException: true,
    },
    {
      id: 'smp-02',
      referenceCode: 'VER-02',
      area: 'Intangible Assets — INT-01 ERP & INT-02 Brand (EX-01)',
      description: 'Purchased ERP (₹36.00 L Net) & Internally Generated Brand "Kaveri-Agri" (₹24.00 L)',
      recordedAmountLabel: '₹60.00 L Net Intangibles',
      vouchingResult:
        'AS 26 EXCEPTION ON INT-02: ERP Licence INT-01 (₹60 L − ₹24 L amort = ₹36 L) is clean, whereas Internally Generated Brand INT-02 (₹24.00 L) is strictly prohibited under AS 26 para 50 and must be written off (−₹24.00 L).',
      linkedExhibitId: 'ex-01',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'VER-03',
      area: 'Investment Portfolio Demat Statements (EX-02)',
      description: 'INV-01 LT NHAI Bonds (₹160 L Cost / ₹172 L MV) & INV-02 Current MF (₹80 L / ₹71 L NAV)',
      recordedAmountLabel: '₹240.00 L Draft Investments',
      vouchingResult:
        'AS 13 VALUATION EXCEPTION ON INV-02: LT Bonds (INV-01) stay cleanly at ₹160.00 L Cost, whereas Current Equity MFs (INV-02) carried at ₹80.00 L Cost ignore 31 March NAV of ₹71.00 L → −₹9.00 L write-down required.',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-04',
      referenceCode: 'VER-04',
      area: 'Sahyadri Bank Loan Confirmation & Schedule III (EX-03)',
      description: 'Term Loan Principal ₹360.00 L · Q4 Unaccrued Interest ₹6.80 L · 12-Mo Maturity ₹90 L',
      recordedAmountLabel: '₹360.00 L LT Debt · ₹0 Interest',
      vouchingResult:
        'LIABILITY ACCRUAL & DISCLOSURE EXCEPTION: Principal matches at ₹360.00 L, but Q4 Jan–Mar 2026 interest of ₹6.80 L confirmed by bank was omitted (−₹6.80 L), and ₹90.00 L due within 12 months needs Current Maturities reclassification.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-05',
      referenceCode: 'VER-05',
      area: 'Chakan Land Title Deed, Warranty & Contingencies (EX-01/03)',
      description: 'Freehold Land Bank Custody Cert (₹450 L), Warranty (₹18 L) & Claim Note (₹32 L)',
      recordedAmountLabel: '₹450 L Land · ₹18 L Prov · ₹32 L CL',
      vouchingResult:
        'Clean verification: Bank safe-custody certificate verifies Chakan Plot B-14 title deed; ₹18.00 L Warranty matches 1.20% × ₹1,500 L sales; ₹32.00 L "possible (35%)" dispute properly disclosed as Contingent Liability under AS 29.',
      linkedExhibitId: 'ex-03',
      hasException: false,
    },
    {
      id: 'smp-06',
      referenceCode: 'VER-06',
      area: 'Staff Canteen & Safety Uniforms (EX-07)',
      description: '240 Shop-Floor Employees Subsidised Meals & Safety Gear',
      recordedAmountLabel: '₹4.50 Lakhs Welfare',
      vouchingResult:
        'Clean comparator: Caterer invoices and muster rolls agree 100% to Note 22 Employee Welfare with zero exceptions.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
    {
      id: 'smp-07',
      referenceCode: 'VER-07',
      area: 'Garden Maintenance & Fire Refilling Bills (EX-08)',
      description: 'Annual Campus Landscaping & CO2/ABC Extinguisher Servicing',
      recordedAmountLabel: '₹1.80 Lakhs Admin',
      vouchingResult:
        'Clean comparator: Tax invoices and TDS deductions vouched cleanly; routine revenue expense.',
      linkedExhibitId: 'ex-08',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Hidden Twist: Capital Expenditure R&M-418 Expensed as Repairs (EX-01 + EX-04)',
      prompt:
        'Document how Voucher R&M-418 concealed CNC Hydraulic Press CNC-HP-09 inside Repairs & Maintenance.',
      conditionPlaceholder: 'Cite EX-01 missing asset CNC-HP-09 & EX-04 Voucher R&M-418 (₹84.00 L on 01 Oct 2025)...',
      criteriaPlaceholder: 'Cite AS 10 recognition (+28% capacity, 10-yr life) & 10% SLM 6-mo depreciation...',
      effectPlaceholder: 'Capitalise +₹84.00 L to PPE, charge ₹4.20 L Dep → +₹79.80 L Net PPE & PBT...',
      modelCondition:
        'EX-01 commissioning log flagged CNC-HP-09 absent from the Asset Register; EX-04 proved ₹84.00 L Voucher R&M-418 (01 Oct 2025) was expensed to Note 24 Repairs to stay under a ₹100 L internal Capex budget.',
      modelCriteria:
        'Under AS 10, expenditure acquiring a new asset (+28% capacity, 10-year useful life) MUST be capitalised at cost and depreciated from put-to-use date (10% SLM × 6/12 = ₹4.20 L).',
      modelEffect:
        'Reclassify +₹84.00 L from Repairs to Plant & Machinery and book ₹4.20 L depreciation, increasing Net PPE (₹1,320.00 L → ₹1,399.80 L) and PBT by +₹79.80 Lakhs.',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — Current Investment Write-Down & Brand Derecognition (EX-01 + EX-02)',
      prompt:
        'Summarise the downward valuation adjustments on Current Mutual Funds (INV-02) and Internal Brand (INT-02).',
      conditionPlaceholder: 'Cite INV-02 Cost ₹80.00 L vs MV ₹71.00 L (EX-02) and INT-02 ₹24.00 L Brand (EX-01)...',
      criteriaPlaceholder: 'Cite AS 13 lower-of-cost/MV rule & AS 26 para 50 ban on internal brands...',
      effectPlaceholder: 'Write down INV-02 by −₹9.00 L and write off INT-02 by −₹24.00 L (−₹33.00 L combined)...',
      modelCondition:
        'Current Equity MFs (INV-02) are held at ₹80.00 L Cost despite ₹71.00 L 31 March NAV (EX-02), and Internally Generated Brand "Kaveri-Agri" (INT-02) is capitalised at ₹24.00 L (EX-01).',
      modelCriteria:
        'AS 13 mandates valuing Current Investments at lower of cost or fair value, and AS 26 para 50 prohibits recognising internally generated brands regardless of third-party agency valuations.',
      modelEffect:
        'Reduce Current Investments by ₹9.00 L (to ₹71.00 L) and derecognise Intangibles by ₹24.00 L (Net Intangibles ₹60.00 L → ₹36.00 L), reducing PBT by ₹33.00 Lakhs.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — Unaccrued Bank Loan Interest & Schedule III Current Maturities (EX-03 + EX-05)',
      prompt:
        'Record the Sahyadri Bank loan confirmation discrepancy and Schedule III reclassification.',
      conditionPlaceholder: 'Cite EX-03 Sahyadri Bank confirmation (₹360 L loan, ₹6.80 L unaccrued Q4 interest, ₹90 L due < 12m)...',
      criteriaPlaceholder: 'Cite accrual concept & Schedule III Current Maturities disclosure...',
      effectPlaceholder: 'Accrue ₹6.80 L Finance Cost, split ₹90.00 L to Short-Term Borrowings & reconcile PBT ₹280.00 L...',
      modelCondition:
        'Direct confirmation from Sahyadri Bank (EX-03) verified ₹360.00 L principal (₹90.00 L due within 12 months) plus ₹6.80 L unrecorded Jan–Mar 2026 interest.',
      modelCriteria:
        'Accrual accounting mandates recognising FY 2025–26 Q4 interest on 31 March, and Schedule III requires separating ₹90.00 L repayable within 12 months under Short-Term Borrowings.',
      modelEffect:
        'Record ₹6.80 L Finance Cost / Accrued Interest (−₹6.80 L PBT; net Adjusted PBT = ₹240.00 + ₹79.80 − ₹39.80 = ₹280.00 Lakhs) and reclassify ₹90.00 L Current Maturities.',
    },
  ],
};
