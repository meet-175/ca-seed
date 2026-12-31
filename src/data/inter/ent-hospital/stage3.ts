import type { InterCaseDefinition } from '../types';
import { ENT_HOSPITAL_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_HOSPITAL_STAGE_3: InterCaseDefinition = {
  id: 'ent-hospital-stage-3',
  clientId: 'ent-hospital',
  caseCode: 'ENT-HOSP-S3',
  mode: 'inter',
  title: 'Stage 3: TPA Receivables, Equipment & Doctor Payments',
  subtitle:
    '₹24 L TPA Disallowed · ₹15 L MRI Repair-in-PPE · ₹14 L Doctor Accrual → Net TPA ₹168 L · Final PBT ₹38.00 L!',
  auditType:
    'Hospital Complete Audit (Stage 3 of 4) — 120-Bed Private Multispeciality Hospital (FY 2025–26)',

  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 5,
    'risk-materiality': 3,
    testing: 7,
    confrontation: 2,
    'written-report': 4,
    debrief: 2,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Quick Concept Refresher — TPA Hygiene, AS 10 PPE & Sec. 194J Doctors',
      penaltyPoints: 3,
      summary:
        'Hospitals routinely hide three classic profit inflators outside billing: permanently rejected TPA claims, routine equipment repairs capitalised into PPE, and unpaid March consultant-doctor fee bills!',
      keyPoints: [
        'TPA Reconciliation (EX-02): Gross ₹210 − ₹18 (S2 twist) − ₹24 (S3 disallowed >180d) = Net Recoverable TPA ₹168.00 L!',
        'PPE & Doctors (EX-03/04): Expense ₹15 L MRI repairs/AMC (Net PPE ₹920 → ₹905 L) + accrue ₹14 L March doctor bills (zero Sec. 194J TDS)!',
        'Final Adjusted PBT = ₹120 − ₹18 − ₹11 − ₹24 − ₹15 − ₹14 = ₹38.00 L exact!',
      ],
      references: [
        'AS 10 (PPE Repairs vs Capex) & SA 505 (TPA Confirmations)',
        'Income-tax Sec. 194J TDS & Sec. 40(a)(ia)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹4.20 L oxygen bill (EX-06). Focus on TPA Schedule (EX-02), MRI PPE Trace (EX-03), and Doctor Accruals (EX-04).',
        level2: 'Spot ₹24 L disallowed TPA, ₹15 L MRI repairs-in-PPE, and ₹14 L unrecorded doctor fees (zero TDS)!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Deduct BOTH Stage 2’s ₹18 L post-discharge reversal AND Stage 3’s ₹24 L disallowed claims from Draft TPA ₹210 L.',
        level2: '210.00 − 18.00 − 24.00 (same as 192.00 − 24.00).',
        level3: 'Net Recoverable TPA Receivables = 168.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract ALL five adjustments (₹18 + ₹11 + ₹24 + ₹15 + ₹14 = ₹82 L) from Draft Profit ₹120.00 L.',
        level2: '120.00 − 82.00 (or running ₹91 − ₹24 − ₹15 − ₹14).',
        level3: 'Final Adjusted Profit (PBT) = 38.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a hospital capitalise a routine MRI breakdown repair & 12-month AMC into PPE just because the MRI machine is expensive?',
        level2: 'Check EX-05: NO — AS 10 expenses day-to-day maintenance and repairs restoring original capacity!',
        level3: 'Expense ₹15.00 L MRI repairs/AMC, book ₹24.00 L TPA provision & accrue ₹14.00 L doctor fees!',
      },
      'written-report': {
        level1: 'Cite Net TPA ₹168 L (−₹18 S2 −₹24 S3), Net PPE ₹905 L (−₹15 L) & Doctor Fees ₹229 L (+₹14 L).',
        level2: 'Reconcile Final PBT = ₹38.00 L (₹552 − ₹514 L), note zero Sec. 194J TDS & clean ₹4.20 L oxygen.',
        level3: 'Hand over exact balances to Stage 4’s ₹1,306.00 L Adjusted BS & SA 265 IC Letter!',
      },
    },
  },

  briefing: {
    clientName: 'Narmada Multispeciality Hospital Pvt. Ltd.',
    entityProfile: 'Stage 3 — TPA Receivables, Equipment PPE & Doctor Payments (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Debtors, Capex & Cut-Off Scrutiny',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'AS 10 (PPE), AS 29 (Provisions) & SA 505',
      'Income-tax Sec. 194J TDS & Sec. 40(a)(ia)',
      'AS 9 / Accrual Accounting Cut-Off',
    ],
    background: [
      'Stage 3 completes the substantive sweep: SA 505 TPA confirmations expose ₹24.00 L of >180-day disallowed claims (separate from Stage 2’s ₹18.00 L post-discharge bills!), dropping Net Recoverable TPA from ₹210.00 L to ₹168.00 L!',
      'Vouching PPE additions catches ₹15.00 L of routine MRI coil repairs & 12-month AMC wrongly capitalised (Net PPE ₹920 → ₹905.00 L).',
      'Finally, unpaid March visiting-doctor fee-sharing bills of ₹14.00 L were omitted completely — AND carry ZERO Sec. 194J TDS! Final Adjusted PBT lands at ₹38.00 L (down ₹82.00 L from ₹120.00 L Draft!).',
    ],
    objectives: [
      'Compute Net Recoverable TPA Receivables = ₹168.00 L (₹210 − ₹18 − ₹24 L).',
      'Compute Final Adjusted Profit (PBT) = ₹38.00 L (₹120 − ₹82 L).',
      'Expense ₹15.00 L MRI repairs/AMC & accrue ₹14.00 L March doctor fees.',
      'Flag Sec. 194J TDS non-deduction & carry exact balances to Stage 4.',
    ],
    financialSnapshot: [
      { label: 'Net Recoverable TPA', value: '₹168.00 Lakhs', sublabel: '₹210 − ₹18 S2 − ₹24 S3!' },
      { label: 'Adj. Net PPE', value: '₹905.00 Lakhs', sublabel: '₹920 − ₹15 L MRI AMC!' },
      { label: 'Doctor Accrual (TDS!)', value: '₹14.00 Lakhs', sublabel: 'Zero Sec. 194J TDS!' },
      { label: 'Final Adj. PBT', value: '₹38.00 Lakhs', sublabel: 'Down from ₹120 L Draft!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Siddharth Joshi: "Clean work keeping ₹18 L post-discharge separate from ₹24 L >180-day disallowed claims! ₹120 L down to ₹38 L PBT is material beyond any doubt — lock Stage 4 tightly."',
  },

  exhibits: ENT_HOSPITAL_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Net Recoverable TPA Receivables (₹ Lakhs)',
      prompt:
        'Using EX-02 (and Stage 2’s ₹18.00 L post-discharge reversal), calculate Net Recoverable TPA Receivables (Draft ₹210.00 L minus ₹18.00 L S2 reversal minus ₹24.00 L S3 disallowed claims) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 168.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 168.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-02'],
      solutionSteps:
        'Draft TPA ₹210.00 L − Stage 2 Billing-After-Discharge Reversal ₹18.00 L = ₹192.00 L Gross Adjusted TPA − Stage 3 Disallowed Claims Provision ₹24.00 L = ₹168.00 Lakhs Net Recoverable TPA!',
      hints: {
        level1: 'Subtract both ₹18.00 L and ₹24.00 L from ₹210.00 L.',
        level2: '210.00 − 18.00 − 24.00.',
        level3: 'Net Recoverable TPA Receivables = 168.00 ₹ Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Final Adjusted Profit Before Tax — PBT (₹ Lakhs)',
      prompt:
        'Calculate Final Adjusted Profit Before Tax after ALL Stage 2 & Stage 3 adjustments (Draft ₹120.00 L minus ₹18 L − ₹11 L − ₹24 L − ₹15 L − ₹14 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 38.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 38.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-02', 's3-ex-03', 's3-ex-04'],
      solutionSteps:
        'Draft PBT ₹120.00 L − ₹18.00 L (Post-discharge) − ₹11.00 L (Pharmacy) − ₹24.00 L (TPA Prov.) − ₹15.00 L (MRI Repairs/AMC) − ₹14.00 L (Doctor Accrual) = ₹38.00 Lakhs! Check: (₹402 IP + ₹150 Pharm/OPD = ₹552) − (₹229 + ₹165 + ₹70 + ₹11 + ₹24 + ₹15 = ₹514) = ₹38.00 L exact!',
      hints: {
        level1: 'Subtract ₹53.00 L Stage 3 cuts from running ₹91.00 L (or ₹82.00 L from Draft ₹120.00 L).',
        level2: '120.00 − (18 + 11 + 24 + 15 + 14).',
        level3: 'Final Adjusted Profit (PBT) = 38.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: '₹24.00 L Disallowed TPA Claims >180 Days (EX-02)',
      context:
        'SA 505 insurer confirmations prove ₹24.00 L of >180-day claims (separate from ₹18.00 L post-discharge bills) were rejected for exclusions/missing pre-auth.',
      prompt: 'How must these disallowed claims be reflected?',
      options: [
        {
          id: 'opt-b',
          text: 'Book 100% Provision of ₹24 L (Net TPA ₹192 → ₹168 L); zero double-counting with Stage 2’s ₹18 L.',
        },
        {
          id: 'opt-a',
          text: 'Provide only ₹6.00 L since the ₹18 L Stage 2 reversal already covers most claims.',
        },
        {
          id: 'opt-c',
          text: 'Leave TPA Receivables at ₹192 L until insurers stop replying to reminder emails.',
        },
        {
          id: 'opt-d',
          text: 'Charge the ₹24.00 L disallowed insurer claims directly against Reserves & Surplus instead of current-year P&L.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'SA 505 & AS 29 / Doubtful Receivables',
      debriefExplanation:
        'Because the ₹24.00 L >180-day rejections are completely distinct claims from the ₹18.00 L post-discharge bills, BOTH adjustments are required — giving ₹168.00 L Net Recoverable TPA!',
      hints: {
        level1: 'Are the ₹24.00 L disallowed claims the same bills as Stage 2’s ₹18.00 L post-discharge edits?',
        level2: 'NO — EX-02 explicitly marks them separate! Provide full ₹24.00 L → Net TPA ₹168.00 L.',
        level3: 'Post ₹24.00 L provision leaving Net Recoverable TPA = ₹168.00 L.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: '₹15.00 L MRI Repairs/AMC & ₹14.00 L Doctor Accrual + TDS (EX-03/04)',
      context:
        'Routine MRI coil repair (₹9 L) & AMC (₹6 L) sit in PPE; March doctor bills (₹14 L) are unrecorded with zero Sec. 194J TDS.',
      prompt: 'Which combined adjustments are mandatory?',
      options: [
        {
          id: 'opt-a',
          text: 'Expense ₹15 L (PPE → ₹905 L), accrue ₹14 L doctor fees & flag 194J TDS / 40(a)(ia).',
        },
        {
          id: 'opt-b',
          text: 'Expense only the ₹6 L AMC while leaving the ₹9 L MRI coil repair inside PPE.',
        },
        {
          id: 'opt-c',
          text: 'Book ₹14.00 L March doctor fees in April when settlement cheques are signed.',
        },
        {
          id: 'opt-d',
          text: 'Skip TDS compliance review on visiting consultants simply because they are not salaried full-time employees.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'AS 10, Accrual Principle & Sec. 194J TDS',
      debriefExplanation:
        'Visiting doctors on fee-sharing are independent professionals — triggering Sec. 194J TDS (NOT salary TDS)! Routine repairs & AMCs NEVER qualify for PPE capitalisation under AS 10.',
      hints: {
        level1: 'Does replacing a broken MRI coil extend useful life beyond original capacity?',
        level2: 'No — expense full ₹15 L (₹9 + ₹6 L) AND accrue ₹14 L March doctor fees with Sec. 194J check!',
        level3: 'Post both ₹15 L PPE write-out and ₹14 L doctor accrual + flag Sec. 194J TDS.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Finance Head Claims MRI Coil Was "High-Value So Capitalise It!"',
      context:
        'Finance Head insists ₹9.00 L is too big to expense and keeps pushing ₹14 L doctor bills into FY 2026–27.',
      dialogue: [
        {
          speaker: 'Finance Head',
          role: 'Narmada Multispeciality Hospital',
          statement:
            'A ₹9 L MRI coil isn’t petty stationery — we capitalised it to smooth profits! And since Dr. Kulkarni hasn’t collected his cheque yet, let April handle ₹14 L.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-d',
          text: 'Reject both: AS 10 follows nature, not size; accrue ₹14 L in FY 2025–26 with 194J review.',
        },
        {
          id: 'opt-a',
          text: 'Leave ₹9.00 L coil repair in PPE and depreciate it evenly over ten years.',
        },
        {
          id: 'opt-b',
          text: 'Agree to shift ₹14.00 L earned March doctor fees forward into FY 2026–27.',
        },
        {
          id: 'opt-c',
          text: 'Split the ₹15.00 L MRI expenditure evenly between Repairs Expense and Fixed Assets to smooth reported profit.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'AS 10 & Accrual Matching',
      debriefExplanation:
        'Amount size never turns a breakdown repair into a capital asset — and cheque-collection timing never excuses omitting earned March expenses!',
      hints: {
        level1: 'Does a large rupee amount automatically turn a repair into a fixed asset under AS 10?',
        level2: 'NO — nature governs AS 10, and service date governs accrual of ₹14 L doctor fees!',
        level3: 'Reject both excuses — expense ₹15 L & accrue ₹14 L in FY 2025–26.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Working Paper — Net TPA ₹168 L, PPE ₹905 L & Final PBT ₹38 L',
      prompt:
        'Document Stage 3 findings: (1) ₹24.00 L disallowed TPA claims (>180d, separate from S2’s ₹18 L) → Net Recoverable TPA ₹168.00 L; (2) ₹15.00 L MRI repair/AMC expensed out of PPE (₹920 → ₹905.00 L); (3) ₹14.00 L unrecorded March doctor bills accrued + Sec. 194J TDS lapse ``; (4) Final PBT ₹38.00 L (₹120 − ₹82 L) & clean ₹4.20 L oxygen bill.',
      guidanceNote:
        'Cite exact numbers (₹24 L, ₹168 L, ₹15 L, ₹905 L, ₹14 L, ₹229 L, ₹38 L, ₹4.20 L) & mark TDS.',
      recommendedWords: '150–220 words',
      minWordCount: 94,
      modelAnswer: [
        'STAGE 3 WORKING PAPER — TPA RECEIVABLES, EQUIPMENT PPE & DOCTOR FEES',
        '1. TPA Disallowed Claims (EX-02): SA 505 insurer confirmations reveal ₹24.00 L >180-day rejected claims (distinct from Stage 2’s ₹18.00 L post-discharge bills). Provisioned 100% → Net Recoverable TPA = ₹210 − ₹18 − ₹24 = ₹168.00 L.',
        '2. Equipment PPE (EX-03): Routine MRI coil repair (₹9 L) & annual AMC (₹6 L) = ₹15.00 L improperly capitalised. Reclassified to Repairs & AMC → Adjusted Net PPE = ₹920 − ₹15 = ₹905.00 L (AS 10).',
        '3. Doctor Accruals & TDS (EX-04): Accrued ₹14.00 L unpaid March visiting-doctor bills (Dr. Fees ₹215 → ₹229 L; Accrued Payable ₹14 L). Flagged zero Sec. 194J TDS & Sec. 40(a)(ia) 30% disallowance risk. Clean comparator: ₹4.20 L oxygen bill verified.',
        '4. Final PBT: Draft ₹120.00 − ₹82.00 (₹18+₹11+₹24+₹15+₹14) = ₹38.00 L exact (₹552 − ₹514 L)!',
      ],
      keyTerms: [
        { term: '168.00', aliases: ['24.00', '192.00', 'TPA'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '905.00', aliases: ['15.00', 'MRI', 'AS 10'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '38.00', aliases: ['14.00', '194J', '229'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['4.20', 'oxygen', '40(a)(ia)'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'TPA Reconciliation & ₹168 L Net',
          detail: 'Deducts both ₹18 L S2 & ₹24 L S3 cleanly → Net TPA ₹168.00 L.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'PPE Repairs & Doctor Accrual / TDS',
          detail: 'Expenses ₹15 L (PPE ₹905 L) & accrues ₹14 L doctor fees flagging 194J.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Final PBT ₹38 L & Clean Sample',
          detail: 'Reconciles ₹120 − ₹82 = ₹38.00 L & cites clean ₹4.20 L oxygen invoice.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Open with Net TPA ₹168 L (₹210 − ₹18 S2 − ₹24 S3).',
        level2: 'Add ₹15 L MRI repair/AMC (PPE ₹905 L) & ₹14 L doctor accrual flagging Sec. 194J.',
        level3: 'Reconcile Draft ₹120 − ₹82 = ₹38.00 L PBT & cite clean ₹4.20 L oxygen bill.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect TPA SA 505 Reconciliations, MRI Repair Bills, Doctor File, and Oxygen Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'TPA SA 505 Schedule (EX-02)',
        description: '>180-day rejected claims across 3 TPAs/panels',
        recordedAmountLabel: '₹24.00 L Prov.',
        vouchingResult: 'ALLOWANCE REQUIRED: Net Recoverable TPA = ₹168.00 L!',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'MRI PPE & Doctor File (EX-03/04)',
        description: '₹15 L coil repair/AMC + ₹14 L unpaid March doctors',
        recordedAmountLabel: '₹29.00 L Impact',
        vouchingResult: 'AS 10 & TDS BREACH: Expense ₹15 L + accrue ₹14 L (zero 194J TDS)!',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'Oxygen Manifold Bill (EX-06)',
        description: 'March medical oxygen refills matched to gate passes',
        recordedAmountLabel: '₹4.20 L Valid',
        vouchingResult: 'Clean comparator: Delivery & batch certificates verified.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — ₹24 L TPA, ₹15 L PPE Repair & ₹14 L Doctor Accrual',
        prompt: 'Record Condition, Criteria & Effect feeding Stage 4.',
        modelCondition: '₹24 L >180d disallowed TPA; ₹15 L MRI repair/AMC in PPE; ₹14 L March doctor fees omitted (no TDS).',
        modelCriteria: 'SA 505, AS 10, Accrual Principle & Sec. 194J TDS.',
        modelEffect: 'Net TPA ₹168 L; Net PPE ₹905 L; Final PBT ₹38.00 L → Stage 4 ₹1,306 L BS!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: '₹24 L Disallowed TPA Claims → ₹168 L Net TPA',
      summary: 'Provisioned >180-day rejected claims cleanly without double-counting Stage 2’s ₹18 L twist.',
      provingExhibitIds: ['s3-ex-02', 's3-ex-05'],
      standardReference: 'SA 505 & AS 29',
      detectionCalculationIds: ['s3-calc-01'],
      detectionDecisionIds: ['s3-dec-01'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: '₹15 L MRI Repairs-in-PPE & ₹14 L Doctor Accrual / TDS',
      summary: 'Expensed routine repairs/AMC, accrued March doctor fees & reconciled Final PBT to ₹38.00 L.',
      provingExhibitIds: ['s3-ex-03', 's3-ex-04'],
      standardReference: 'AS 10 & Sec. 194J TDS',
      detectionCalculationIds: ['s3-calc-02'],
      detectionDecisionIds: ['s3-dec-02', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why must visiting doctors on fee-sharing basis be checked under Sec. 194J rather than Sec. 192 salary TDS?',
      standardReference: 'Income-tax TDS Sec. 194J',
      suggestedAnswer:
        'Independent visiting consultants retain professional autonomy and lack an employer-employee contract — placing their share under professional-fee TDS (Sec. 194J) with Sec. 40(a)(ia) disallowance exposure if omitted.',
    },
    {
      id: 's3-fu-02',
      question: 'How does Stage 3’s ₹24.00 L TPA provision differ in accounting effect from Stage 2’s ₹18.00 L revenue reversal?',
      standardReference: 'AS 9 vs AS 29 Presentation',
      suggestedAnswer:
        'Stage 2’s ₹18.00 L was never valid revenue (reversed directly off In-Patient Revenue & TPA Debtors), whereas Stage 3’s ₹24.00 L came from valid clinical stays later rejected by insurers (charged as bad-debt / allowance expense while gross TPA stays ₹192 L less ₹24 L provision).',
    },
  ],
};
