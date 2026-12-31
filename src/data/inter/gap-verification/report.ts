import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_VER_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — Verification & Valuation of Assets & Liabilities',
    penaltyPoints: 3,
    summary:
      'Review substantive vouching rules across PPE & title deeds, AS 13 investments, AS 26 intangibles, external loan confirmations & Schedule III, and AS 29 provisions vs contingent liabilities.',
    keyPoints: [
      'PPE & Hidden Capex (AS 10): Any outlay acquiring a new asset or materially expanding capacity/life MUST be capitalised at cost (incl. installation/commissioning) and depreciated pro-rata from put-to-use date. Internal Capex budgets never turn Capex into Repairs.',
      'Title Deeds in Bank Custody: When original immovable property deeds are pledged with a lending bank, direct written bank confirmation plus a certified deed copy is valid audit evidence.',
      'Investments (AS 13) & Intangibles (AS 26): Long-Term investments stay at Cost (unless decline is permanent); Current investments MUST be valued at lower of Cost or Fair Value on 31 March. Internally generated brands/goodwill are strictly banned under AS 26 para 50.',
      'Borrowings & AS 29: Direct bank loan confirmations verify principal, security, and accrued Q4 interest; instalments due within 12 months go to Current Maturities (Schedule III). Probable (> 50%) obligations require Provisions; merely possible (< 50%) claims require Contingent Liability disclosure.',
    ],
    references: [
      'AS 10 (Property, Plant & Equipment) & Schedule II Depreciation',
      'AS 13 (Accounting for Investments) & AS 26 (Intangible Assets — Para 50)',
      'AS 29 (Provisions, Contingent Liabilities & Contingent Assets) & Schedule III',
      'SA 500 / SA 505 (Audit Evidence & External Confirmations) & SA 705 (Modifications)',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate routine employee welfare and campus garden/fire bills from asset registers, investment Demat statements, loan confirmations, Repairs vouchers, and management emails.',
      level2:
        'Compare Note 24 Repairs Voucher R&M-418 in EX-04 against the missing CNC-HP-09 commissioning note at the bottom of EX-01.',
      level3:
        'Flag EX-01 through EX-06 as key evidence. Leave EX-07 (Staff Canteen ₹4.50 L) and EX-08 (Garden & Fire Bills ₹1.80 L) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Verify three clean vs adjusting items first: Chakan Land Bank Custody Certificate (EX-01), Long-Term vs Current Investments (EX-02), and Warranty/Arbitration claim (EX-03).',
      level2:
        'Long-Term NHAI Bonds stay at ₹160 L Cost (never written up to ₹172 L); Current MFs drop to ₹71 L NAV (−₹9.00 L). "Possible (35%)" arbitration stays a Contingent Liability.',
      level3:
        'Choose valid bank custody cert, LT Bonds at ₹160 L / Current MFs down to ₹71 L, and compliant ₹18 L Warranty / ₹32 L Contingent Liability.',
    },
    testing: {
      level1:
        'Compute (1) R&M-418 Capex ₹84.00 L minus 6 months SLM depreciation @ 10%, (2) combined downward errors (MF + Brand + Q4 Loan Interest), and (3) Adjusted PBT from ₹240.00 L.',
      level2:
        'Net Capex = 84.00 − (84.00 × 10% × 6/12) = 79.80. Downward = 9.00 (INV-02) + 24.00 (INT-02) + 6.80 (LOAN-01) = 39.80.',
      level3:
        'calc-01 = ₹79.80 L; calc-02 = ₹39.80 L; calc-03 = ₹240.00 + ₹79.80 − ₹39.80 = ₹280.00 Lakhs (plus ₹90.00 L Schedule III Current Maturities split).',
    },
    confrontation: {
      level1:
        'Test VP Rao’s ₹100 L Capex ceiling argument and CFO Deshmukh’s MF/Brand/Interest excuses against AS 10, AS 13, AS 26, and accrual accounting.',
      level2:
        'Can internal budgets keep a ₹84.00 L new machine inside Repairs? Can April NAV rebounds or brand agency reports override 31 March AS 13 / AS 26 rules?',
      level3:
        'Reject both pushbacks and insist on posting all adjustments (no SA 450 netting of +₹79.80 L against −₹39.80 L), or issue an SA 705 Qualified Opinion.',
    },
    'written-report': {
      level1:
        'Structure your deliverable into Part 1 (Substantive Verification Programme covering all 6 areas) and Part 2 (Audit Adjustments Schedule & PBT Bridge).',
      level2:
        'Include exact verified figures: PPE +₹84.00 L / −₹4.20 L Dep (+₹79.80 L Net → ₹1,399.80 L), INV-02 −₹9.00 L, INT-02 −₹24.00 L, LOAN-01 −₹6.80 L + ₹90.00 L Current Maturities, Adjusted PBT ₹280.00 L.',
      level3:
        'Mention SA 705 Qualified Opinion if management refuses material adjustments (> ₹12.00 L Materiality) and include tags on AS/CARO/Schedule III items.',
    },
  },
};

export const GAP_VER_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'Substantive Verification Programme & Audit Adjustments Schedule (FY 2025–26)',
    prompt:
      'Prepare the statutory audit deliverables for Kaveri Agro-Engineering Products Ltd. (year ended 31 March 2026): (1) Draft a structured Substantive Verification & Valuation Programme covering PPE & Title Deeds, Investments, Intangibles, Term Loans, Provisions, and Contingent Liabilities; and (2) Prepare the Summary of Audit Adjustments Schedule showing exact rupee adjustments, Balance Sheet reclassifications, and the Draft-to-Adjusted PBT bridge (including reporting consequence if unadjusted).',
    guidanceNote:
      'Cover: (1) Verification steps per area (bank custody cert for Chakan Land, Repairs voucher vouching R&M-418, Demat/NAV check AS 13, AS 26 brand check, SA 505 bank loan confirmation & Schedule III, AS 29 warranty/legal counsel letter); (2) Hidden Capex R&M-418 (+₹84.00 L PPE, −₹4.20 L Dep = +₹79.80 L Net → Net PPE ₹1,399.80 L); (3) Downward adjustments (−₹9.00 L INV-02, −₹24.00 L INT-02, −₹6.80 L LOAN-01 = −₹39.80 L) + ₹90.00 L Current Maturities; and (4) Adjusted PBT ₹280.00 L + SA 705 Qualification if unadjusted.',
    recommendedWords: '260–360 words',
    minWordCount: 182,
    modelAnswer: [
      'PART 1 — SUBSTANTIVE VERIFICATION & VALUATION PROGRAMME (FY 2025–26)',
      '1. PPE & Title Deeds (AS 10 / CARO): Reconcile FAR (₹1,840.00 L Gross / ₹1,320.00 L Net) to GL; conduct physical verification; verify original Chakan Plot B-14 title deed via direct Bank Custody Certificate from Sahyadri Bank; scrutinise large Repairs & Maintenance vouchers (EX-04 R&M-418) for unrecorded Capex; test 10.00% SLM pro-rata depreciation from put-to-use date.',
      '2. Investments (AS 13): Trace NSDL/CAMS Demat statements at 31 March; verify Long-Term NHAI Bonds at Cost (₹160.00 L, MV ₹172.00 L); value Current Mutual Funds (INV-02) at lower of Cost (₹80.00 L) or 31 March NAV (₹71.00 L).',
      '3. Intangibles (AS 26): Vouch ERP acquisition & 5-year amortisation (INT-01 ₹36.00 L net clean); test additions for prohibited internally generated goodwill/brands (INT-02 ₹24.00 L).',
      '4. Term Loans, Provisions & Contingencies (SA 505 / Schedule III / AS 29): Obtain direct bank confirmation verifying ₹360.00 L principal, security charge, accrued Q4 interest (₹6.80 L), and 12-month repayment (₹90.00 L Current Maturities); recompute Warranty Provision (1.20% × ₹1,500 L = ₹18.00 L); confirm legal counsel assessment on "possible (35%)" ₹32.00 L arbitration claim (Contingent Liability).',
      'PART 2 — AUDIT ADJUSTMENTS SCHEDULE & PBT BRIDGE (₹ Lakhs)',
      '• Adj 1 (Hidden Capex R&M-418, EX-01 + EX-04): Dr. Plant & Machinery ₹84.00 L / Cr. Repairs ₹84.00 L; Dr. Depreciation ₹4.20 L (10% × 6/12 from 01 Oct 2025) / Cr. Acc. Dep ₹4.20 L → Net PPE +₹79.80 L (to ₹1,399.80 L), PBT +₹79.80 L.',
      '• Adj 2 (Current MFs, EX-02): Dr. Investment Valuation Loss ₹9.00 L / Cr. Current Investments ₹9.00 L (to ₹71.00 L) → PBT −₹9.00 L.',
      '• Adj 3 (Internal Brand, EX-01): Dr. Intangibles Write-Off ₹24.00 L / Cr. Intangible Assets ₹24.00 L (to ₹36.00 L Net) → PBT −₹24.00 L.',
      '• Adj 4 (Q4 Loan Interest & Schedule III, EX-03): Dr. Finance Cost ₹6.80 L / Cr. Accrued Interest ₹6.80 L (PBT −₹6.80 L); reclassify ₹90.00 L Current Maturities under Short-Term Borrowings.',
      '• PBT Bridge & Reporting: Draft PBT ₹240.00 L + ₹79.80 L − ₹39.80 L = ₹280.00 L Adjusted PBT. Both +₹79.80 L and −₹39.80 L gross errors exceed ₹12.00 L Materiality (SA 450 forbids silent netting); if unadjusted, issue a Qualified Opinion under SA 705.',
    ],
    keyTerms: [
      { term: '84.00', aliases: ['R&M-418', 'CNC-HP-09'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '4.20', aliases: ['10%', '6/12'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '79.80', aliases: ['1,399.80', '1399.80'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '9.00', aliases: ['71.00', 'AS 13'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: '24.00', aliases: ['AS 26', 'Brand', 'INT-02'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: '6.80', aliases: ['90.00', 'Current Maturities'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: '280.00', aliases: ['240.00', '39.80'], rubricPointId: 'r-04', minOccurrences: 1 },
      { term: 'Custody', aliases: ['AS 29', 'Contingent', 'SA 705'], rubricPointId: 'r-01', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'Substantive Verification Programme (All 6 Balance Sheet Areas)',
        detail:
          'Covers physical/FAR/Bank Custody title deeds check, Repairs scrutiny, AS 13 Demat/NAV testing, AS 26 intangibles, SA 505 bank confirmation & Schedule III, and AS 29 Warranty/Contingencies.',
        maxPoints: 3,
      },
      {
        id: 'r-02',
        criterion: 'Hidden Capex Correction (R&M-418 & Pro-Rata Depreciation)',
        detail:
          'Capitalises ₹84.00 L CNC-HP-09 out of Repairs, books ₹4.20 L 6-month SLM depreciation (from 01 Oct 2025), and derives +₹79.80 L Net PPE/PBT.',
        maxPoints: 3,
      },
      {
        id: 'r-03',
        criterion: 'AS 13 Investment, AS 26 Brand & Loan Confirmation Adjustments',
        detail:
          'Posts −₹9.00 L MF write-down (Cost ₹80 L vs ₹71 L MV), −₹24.00 L internal brand write-off, −₹6.80 L Q4 loan interest, and ₹90.00 L Current Maturities split.',
        maxPoints: 2,
      },
      {
        id: 'r-04',
        criterion: 'Reconciled PBT Bridge, SA 705 Impact & Discipline',
        detail:
          'Reconciles Draft PBT ₹240.00 L to ₹280.00 L (+₹79.80 L − ₹39.80 L), rejects silent netting (SA 450), cites SA 705 Qualification if unadjusted, and marks flags.',
        maxPoints: 2,
      },
    ],
    hints: {
      level1:
        'Organise into Part 1 (Verification Programme across all 6 topics) and Part 2 (Audit Adjustments + PBT Bridge).',
      level2:
        'Verify every figure: +₹84.00 L Capex − ₹4.20 L Dep (+₹79.80 L), −₹9.00 L MF, −₹24.00 L Brand, −₹6.80 L Q4 Interest (−₹39.80 L), and ₹90.00 L Current Maturities.',
      level3:
        'Show Draft PBT ₹240.00 L + ₹79.80 L − ₹39.80 L = ₹280.00 L Adjusted PBT, state Bank Custody Cert & AS 29 compliance are clean, and note SA 705 Qualified Opinion if unadjusted.',
    },
  },
];

export const GAP_VER_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Hidden Twist — Capital Expenditure R&M-418 Concealed in Repairs (EX-01 + EX-04)',
    summary:
      'Cross-checking EX-01 (CNC-HP-09 absent from Fixed Asset Register) with EX-04 (Voucher R&M-418 ₹84.00 L in Note 24 Repairs) proved a brand-new hydraulic press commissioned 01 Oct 2025 (+28% capacity, 10-yr life) was expensed to stay under a ₹100 L Capex ceiling—requiring +₹84.00 L Capex less ₹4.20 L 6-mo depreciation (+₹79.80 L Net PPE/PBT).',
    provingExhibitIds: ['ex-01', 'ex-04'],
    standardReference: 'AS 10 (Property, Plant & Equipment Recognition & Depreciation)',
    detectionCalculationIds: ['calc-01', 'calc-03'],
    detectionDecisionIds: ['dec-02', 'dec-03'],
    detectionRequiredExhibitIds: ['ex-01', 'ex-04'],
    detectionSampleIds: ['smp-01'],
  },
  {
    id: 'iss-02',
    title: 'Title Deeds Custody, AS 13 Investment Valuation & AS 29 Distinction (EX-01 to EX-03)',
    summary:
      'Verified Chakan Land title deed via Sahyadri Bank safe-custody certificate, retained Long-Term NHAI Bonds at ₹160.00 L Cost (MV ₹172 L), wrote down Current Mutual Funds (INV-02) from ₹80.00 L to ₹71.00 L (−₹9.00 L), and confirmed ₹18.00 L Warranty & ₹32.00 L Contingent Liability disclosure.',
    provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
    standardReference: 'AS 13, AS 29 & Title Deed Bank Custody Rules',
    detectionDecisionIds: ['dec-01'],
    detectionSampleIds: ['smp-03', 'smp-05'],
  },
  {
    id: 'iss-03',
    title: 'AS 26 Internally Generated Brand Write-Off & Unaccrued Bank Interest (EX-01 + EX-03)',
    summary:
      'Identified prohibited ₹24.00 L Internally Generated Brand (INT-02, AS 26 para 50) alongside ₹6.80 L unaccrued Q4 Sahyadri Bank loan interest and ₹90.00 L Schedule III Current Maturities reclassification—bringing total downward PBT adjustments to ₹39.80 L (Adjusted PBT = ₹280.00 L).',
    provingExhibitIds: ['ex-01', 'ex-03'],
    standardReference: 'AS 26 Para 50, SA 505 Confirmations & Schedule III',
    detectionCalculationIds: ['calc-02', 'calc-03'],
    detectionDecisionIds: ['dec-02'],
    detectionSampleIds: ['smp-02', 'smp-04'],
  },
  {
    id: 'iss-04',
    title: 'Refuting Management Pushbacks & SA 450 Anti-Netting Rule (EX-05 + EX-06)',
    summary:
      'Rejected VP Operations Rao’s budget-ceiling excuse for R&M-418 and CFO Deshmukh’s arguments on April MF rebounds, external brand certificates, and cash-basis loan interest; insisted on gross adjustments (or SA 705 Qualified Opinion).',
    provingExhibitIds: ['ex-05', 'ex-06'],
    standardReference: 'AS 10, AS 13, AS 26, SA 450 & SA 705',
    detectionDecisionIds: ['dec-03', 'dec-04'],
  },
];

export const GAP_VER_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'How should an auditor verify immovable property title deeds pledged with a lending bank, and why did R&M-418 require capitalisation despite Management’s internal ₹100.00 L Capex budget limit?',
    standardReference: 'AS 10 & CARO Title Deed Verification',
    suggestedAnswer:
      'Where original sale deeds are pledged as security with a bank, direct written safe-custody confirmation from Sahyadri Bank plus an authenticated copy of the registered deed constitutes valid evidence. Separately, AS 10 classification turns on economic substance (new CNC-HP-09, +28% capacity, 10-year life)—internal Board Capex limits cannot justify expensing ₹84.00 L inside Repairs.',
  },
  {
    id: 'fu-02',
    question:
      'Why are Long-Term NHAI Bonds kept at ₹160.00 L Cost while Current Mutual Funds drop to ₹71.00 L despite an early April NAV rebound, and why must the ₹24.00 L Brand Asset be written off?',
    standardReference: 'AS 13 (Investments) & AS 26 Para 50 (Intangibles)',
    suggestedAnswer:
      'Under AS 13, Long-Term investments are carried at cost (temporary declines ignored and upward market appreciation to ₹172.00 L never recognised), whereas Current investments MUST be valued at lower of cost or fair value on the reporting date (31 March NAV ₹71.00 L → −₹9.00 L write-down; post-year-end April rebounds are non-adjusting). Under AS 26 para 50, internally generated brands are strictly prohibited regardless of external agency valuation reports (−₹24.00 L).',
  },
  {
    id: 'fu-03',
    question:
      'Can the auditor offset the ₹39.80 L of downward errors against the +₹79.80 L hidden Capex adjustment, and how do the ₹90.00 L Loan repayment and ₹32.00 L Arbitration claim appear on the Balance Sheet?',
    standardReference: 'SA 450, Schedule III & AS 29',
    suggestedAnswer:
      'No—under SA 450, misstatements must NOT be netted against opposite errors when both gross items (+₹79.80 L and −₹39.80 L) exceed Materiality (₹12.00 L); management must adjust Draft PBT from ₹240.00 L to ₹280.00 L or face an SA 705 Qualified Opinion. On the Balance Sheet, ₹90.00 L of the ₹360.00 L Term Loan due within 12 months is reclassified as Current Maturities under Short-Term Borrowings, while the 35% "possible" ₹32.00 L claim remains disclosed only under Contingent Liabilities (AS 29).',
  },
];
