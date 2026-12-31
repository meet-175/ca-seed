import type { InterCaseDefinition } from '../types';
import { ENT_COOP_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_COOP_STAGE_1: InterCaseDefinition = {
  id: 'ent-coop-stage-1',
  clientId: 'ent-coop',
  caseCode: 'ENT-COOP-S1',
  mode: 'inter',
  title: 'Stage 1: Bye-Laws, State Act & Audit Classification Setup',
  subtitle:
    'Kaveri Krishi Co-op Credit Society (₹500.00 L Balanced TB) — Red Flags Behind Claimed "Grade A" & 18% Dividend',
  auditType:
    'Co-operative Society (State) Complete Audit (Stage 1 of 4) — Kaveri Krishi & Gramin Co-op Credit Society Ltd. (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Co-operative Society Statutory Setup',
      penaltyPoints: 3,
      summary:
        'A State Co-operative Society audit differs from a company audit: you verify strict Bye-Law ceilings, Registrar audit classification (Grades A–D), overdue loan provisioning, Statutory Reserve Fund transfers, and issue a Special Report when governance breaches occur.',
      keyPoints: [
        'Shareholding Cap (EX-01 & EX-02): Individual ceiling = 20% × ₹100.00 L = ₹20.00 L.',
        'Draft Net Profit (EX-02): ₹92.00 L Income − ₹62.00 L Expenses = ₹30.00 L (before overdue interest & provision adjustments!).',
        'Stage 1 Red Flags (EX-03): Unindexed committee loans, ₹15.00 L Deccan Agro corporate debentures, and ₹24.00 L Vice-Chair shareholding!',
      ],
      references: [
        'State Co-operative Societies Act & Rules',
        'Bye-Laws 9, 14, 22, 26 & Registrar Audit Classification Circular',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the AGM hall receipt (EX-06). Focus on Bye-Laws (EX-01), Draft TB (EX-02), Minutes (EX-03), and Grading Matrix (EX-04).',
        level2: 'Spot the 3 red flags in EX-03: committee loans folder, ₹15 L corporate debentures, and ₹24 L Vice-Chair share cap!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Multiply 20% (Bye-Law 9) by Total Paid-Up Share Capital (₹100.00 L) in EX-02.',
        level2: '0.20 × 100.00.',
        level3: 'Maximum Individual Shareholding Ceiling = 20.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Sum Cr Income heads (₹74 + ₹12 + ₹6 = ₹92 L) and subtract Dr Expenses (₹34 + ₹22 + ₹6 = ₹62 L).',
        level2: '92.00 − 62.00.',
        level3: 'Draft Net Profit = 30.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can you promise "Grade A" right at Stage 1 based on the Secretary’s draft profit?',
        level2: 'Check EX-03 & EX-04: Grade A requires ≤ 10% overdue & ZERO statutory/bye-law breaches — we just spotted 3 major red flags!',
        level3: 'Refuse early Grade A sign-off; expand audit scope into Stages 2–3 (committee loans, overdue ageing, debentures & share ledger).',
      },
      'written-report': {
        level1: 'Cite ₹500 L TB, ₹30 L Draft Profit, ₹20 L 20% Share Cap, ₹10 L Bye-Law 14 loan cap & Grade A criteria.',
        level2: 'List the 3 EX-03 risk triggers (confidential loan folder, ₹15 L debentures, ₹24 L shares) + ₹6 L overdue interest in TB.',
        level3: 'Set exact Stage 2 & 3 testing plan and mark State Act provisions.',
      },
    },
  },

  briefing: {
    clientName: 'Kaveri Krishi & Gramin Co-op Credit Society Ltd.',
    entityProfile: 'Stage 1 — Bye-Laws, State Act Compliance & Audit Classification Planning (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Planning & Statutory Scope',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'State Co-operative Societies Act & Rules',
      'Registered Bye-Laws 9, 14, 22 & 26 + Registrar Grading Circular',
      'SA 300 / SA 315 Audit Planning & Risk Assessment',
    ],
    background: [
      'You are starting the statutory audit of Kaveri Krishi & Gramin Co-operative Credit Society Ltd. (₹500.00 Lakhs Balanced Trial Balance). The Secretary proudly presents Draft Net Profit of ₹30.00 Lakhs, requests an "upgrade to Grade A," and wants approval for an 18% dividend (₹18.00 L).',
      'Yet the Minute Book (EX-03) and Draft TB (EX-02) immediately flash warning lights: a "confidential folder" for committee loans, ₹15.00 L placed in unlisted corporate debentures of Deccan Agro Pvt. Ltd., ₹24.00 L shareholding concentrated with the Vice-Chairman, and ₹6.00 L of accrued interest sitting on overdue loans!',
      'Establish statutory ceilings, reject premature Grade A promises, and lock your forensic testing scope for Stages 2 and 3.',
    ],
    objectives: [
      'Compute the 20% Individual Shareholding Ceiling (₹20.00 L) and Draft Net Profit (₹30.00 L).',
      'Review Bye-Laws 9, 14, 22 & 26 against State Act requirements.',
      'Flag all 3 Managing Committee red flags + ₹6.00 L overdue interest receivable.',
      'Decline premature Grade A assurance and initiate Stage 2 committee-loan testing.',
    ],
    financialSnapshot: [
      { label: 'Balanced Draft TB', value: '₹500.00 Lakhs', sublabel: 'Dr. = Cr. exact' },
      { label: 'Draft Net Profit', value: '₹30.00 Lakhs', sublabel: 'Income ₹92 L − Exp ₹62 L' },
      { label: '20% Shareholding Cap', value: '₹20.00 Lakhs', sublabel: 'Vice-Chair at ₹24 L!' },
      { label: 'Loan Cap (Bye-Law 14)', value: '₹10.00 Lakhs', sublabel: 'Per single member' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Raghavendra Iyer: "Co-op societies hide their sharpest risks inside \'confidential\' committee folders and aggressive Grade-A claims. Nail every bye-law cap in Stage 1 so Stages 2 and 3 cut straight to the breaches."',
  },

  exhibits: ENT_COOP_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Individual Shareholding Ceiling at 20% (₹ Lakhs)',
      prompt:
        'Using Bye-Law 9 (EX-01) and Paid-Up Share Capital in the Draft Trial Balance (EX-02), compute the maximum permitted shareholding for any single individual member in ₹ Lakhs (20% cap).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 20.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 20.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-01', 's1-ex-02'],
      solutionSteps:
        'Total Paid-Up Share Capital = ₹100.00 L × 20% (Bye-Law 9) = ₹20.00 Lakhs max. Note: Vice-Chairman’s ₹24.00 L holding in EX-03 immediately triggers a Stage 3 audit breach!',
      hints: {
        level1: 'Multiply 20% by Total Paid-Up Share Capital (₹100.00 L).',
        level2: '0.20 × 100.00.',
        level3: 'Maximum Individual Shareholding Ceiling = 20.00 ₹ Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Draft Net Profit Before Audit Adjustments (₹ Lakhs)',
      prompt:
        'Using the Draft Trial Balance (EX-02), calculate Draft Net Profit (Total Income minus Total Expenses) in ₹ Lakhs before checking overdue interest and bad-debt provisions.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 30.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 30.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Income = Interest on Loans ₹74.00 + Investment Return ₹12.00 + Entrance/Misc ₹6.00 = ₹92.00 L. Draft Expenses = Interest on Deposits ₹34.00 + Salaries/Overheads ₹22.00 + Audit/AGM/Fees ₹6.00 = ₹62.00 L. Draft Net Profit = ₹92.00 − ₹62.00 = ₹30.00 Lakhs!',
      hints: {
        level1: 'Add Income (₹74 + ₹12 + ₹6) and subtract Expenses (₹34 + ₹22 + ₹6).',
        level2: '92.00 − 62.00.',
        level3: 'Draft Net Profit = 30.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Confidential "Committee Members’ Loan Register" Mentioned in Minutes (EX-03)',
      context:
        'Managing Committee minutes state that the Chairman’s loan renewals and two family agricultural loans sit in a "separate confidential folder" outside the main loan ledger.',
      prompt: 'How must the auditor handle this observation during Stage 1 planning?',
      options: [
        {
          id: 'opt-b',
          text: 'Treat as high fraud risk (SA 315/240): demand the folder and test committee loans vs Bye-Law 14’s ₹10 L cap.',
        },
        {
          id: 'opt-a',
          text: 'Respect committee confidentiality and skip auditing loans in the separate folder.',
        },
        {
          id: 'opt-c',
          text: 'Rely solely on a verbal summary from the Society Secretary covering all committee-linked renewals.',
        },
        {
          id: 'opt-d',
          text: 'Restrict Stage 2 loan testing strictly to non-committee agricultural advances under ₹2.00 L to avoid delaying AGM preparations.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'Bye-Law 14 & SA 315 / SA 240',
      debriefExplanation:
        'Under a statutory co-operative audit, NO loan file may be hidden from the auditor! Unindexed committee loans scream related-party self-dealing and Bye-Law 14 breach risk — demand full access immediately in Stage 2.',
      hints: {
        level1: 'Can a Managing Committee withhold a "confidential" loan folder from statutory auditors?',
        level2: 'Check Bye-Law 14: ₹10.00 L cap + disinterested quorum + Registrar intimation.',
        level3: 'Demand full production in Stage 2 and test every committee & relative loan against ₹10.00 L!',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: '₹15.00 L Investment in Unlisted Corporate Debentures (EX-01 & EX-02)',
      context:
        'The Draft TB reveals ₹15.00 L invested in 11% unlisted debentures of Deccan Agro Pvt. Ltd., ratified by the Committee for "higher yield."',
      prompt: 'What initial audit conclusion applies under Bye-Law 26 and the State Act?',
      options: [
        {
          id: 'opt-c',
          text: 'Flag as unauthorized outside DCCB/G-Sec/Trustee limits; check Registrar approval in Stage 3.',
        },
        {
          id: 'opt-a',
          text: 'Approve automatically because 11% corporate yield beats DCCB fixed deposit rates.',
        },
        {
          id: 'opt-b',
          text: 'Reclassify the ₹15.00 L debentures into "Loans & Advances to Members" on the Balance Sheet.',
        },
        {
          id: 'opt-d',
          text: 'Defer checking legality under Bye-Law 26 until the unlisted debentures reach final maturity and principal repayment falls due.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-02', 's1-ex-03'],
      weight: 1.25,
      standardReference: 'Bye-Law 26 / State Co-op Act Investment Restrictions',
      debriefExplanation:
        'Higher yield NEVER justifies investing co-operative depositors’ money in unlisted private debentures! State Acts strictly limit investments to safe notified channels unless prior Registrar approval exists.',
      hints: {
        level1: 'Check Bye-Law 26 in EX-01: are private corporate debentures permitted?',
        level2: 'Permitted = DCCB / State Co-op Bank, Govt. & Trustee Securities.',
        level3: 'Flag ₹15.00 L as prima facie unauthorized and schedule full Stage 3 verification.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Secretary Requests Early "Grade A" Sign-Off & 18% Dividend',
      context:
        'At the kick-off meeting, the Secretary pushes for an immediate assurance that the society will move from Grade B → Grade A so members applaud an 18% dividend.',
      dialogue: [
        {
          speaker: 'Society Secretary',
          role: 'Kaveri Krishi Co-op Society',
          statement:
            'Draft profit hit ₹30 Lakhs! Please confirm Grade A classification in writing today so we can print the 18% dividend proposal in the AGM notice.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-a',
          text: 'Decline Grade A: await overdue % (≤10%), Bye-Law 14/26 checks & 25% Statutory Reserve before dividend.',
        },
        {
          id: 'opt-b',
          text: 'Confirm Grade A provisionally today based solely on verbal assurances from management.',
        },
        {
          id: 'opt-c',
          text: 'Approve printing the 18% dividend notice immediately because Draft Profit (₹30 L) exceeds ₹18 L.',
        },
        {
          id: 'opt-d',
          text: 'Remove prior-year Grade B audit history from the permanent working papers so members only see current-year draft figures.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-02', 's1-ex-03', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'Registrar Audit Classification & Bye-Law 22',
      debriefExplanation:
        'Audit classification is the RESULT of the completed audit — never a kick-off promise! Three major red flags are already visible in Stage 1, and dividend cannot precede adjusted profit and Statutory Reserve transfer.',
      hints: {
        level1: 'Look at EX-04: what disqualifies Grade A regardless of draft profits?',
        level2: 'Remember 25% Statutory Reserve Fund transfer MUST precede dividend (Bye-Law 22).',
        level3: 'Refuse premature Grade A sign-off and condition classification on full Stages 2–3 testing.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — Statutory Caps, Red Flags & Stage 2–3 Scope',
      prompt:
        'Draft a concise planning memo covering: (1) Draft ₹500.00 L TB & ₹30.00 L Draft Profit; (2) Statutory ceilings (Bye-Law 14 ₹10.00 L loan cap, 20% share cap = ₹20.00 L, 25% Reserve Fund, permitted investments); (3) Four Stage 1 red flags (confidential committee loans folder, ₹15.00 L corporate debentures, ₹24.00 L Vice-Chair shares, ₹6.00 L overdue interest); and (4) Refusal of early Grade A classification & Stage 2–3 testing plan.',
      guidanceNote:
        'Include exact figures (₹500 L, ₹30 L, ₹20 L, ₹10 L, ₹15 L, ₹24 L, ₹6 L), cite clean ₹0.35 L AGM sample, and mark.',
      recommendedWords: '150–220 words',
      minWordCount: 105,
      modelAnswer: [
        'STAGE 1 AUDIT PLANNING MEMO — KAVERI KRISHI CO-OP CREDIT SOCIETY',
        '1. Draft Baseline (EX-02): Balanced TB = ₹500.00 L; Draft Income ₹92.00 L − Draft Exp ₹62.00 L = Draft Net Profit ₹30.00 L (BS ₹438.00 L).',
        '2. Statutory & Bye-Law Caps (EX-01): Bye-Law 14 single-member loan cap = ₹10.00 L; Bye-Law 9 individual share cap = 20% × ₹100.00 L = ₹20.00 L; Bye-Law 22 = 25% mandatory Reserve Fund before dividend; Bye-Law 26 = DCCB/G-Sec/Trustee investments only.',
        '3. Red Flags Triggering Stages 2–3: (a) Confidential committee loan folder (EX-03); (b) ₹15.00 L unlisted Deccan Agro debentures; (c) Vice-Chair holding ₹24.00 L shares (> ₹20 L cap!); (d) ₹6.00 L overdue interest inside ₹18.00 L receivable. Prior FY 2024–25 was Grade B (11.4% overdue). AGM hall receipt (₹0.35 L) verified clean.',
        '4. Classification Decision: Early Grade A sign-off & 18% dividend declined. Stage 2 audits committee loans, overdue ageing & interest accrual; Stage 3 audits investments, shareholding & Statutory Reserve.',
      ],
      keyTerms: [
        { term: '500.00', aliases: ['30.00', '20.00', '10.00'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'Deccan Agro', aliases: ['15.00', 'debentures'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '24.00', aliases: ['6.00', 'overdue', 'committee'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'Grade A', aliases: ['VERIFY', 'Stage 2', 'Reserve'], rubricPointId: 'r-01', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'TB Baseline & Statutory Ceilings',
          detail: 'States ₹500 L TB, ₹30 L Draft Profit, ₹20 L share cap, ₹10 L loan cap & 25% reserve.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Identification of All 4 Red Flags',
          detail: 'Captures confidential loan folder, ₹15 L debentures, ₹24 L shares & ₹6 L overdue interest.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Grade A Refusal & Stage 2–3 Scope',
          detail: 'Declines early Grade A / 18% dividend, notes clean ₹0.35 L AGM sample & launches Stage 2.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cite ₹500 L TB, ₹30 L profit, ₹20 L share cap, ₹10 L loan cap, and 4 red flags from EX-02/EX-03.',
        level2: 'Mention prior-year Grade B (11.4% overdue) and clean ₹0.35 L AGM hall receipt.',
        level3: 'Refuse early Grade A / 18% dividend and link directly to Stages 2–3.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Bye-Laws, Draft TB, Committee Minutes, and AGM Hall Receipt.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'Committee Minutes Red Flags (EX-03)',
        description: 'Unindexed committee loans, ₹15 L Deccan Agro & ₹24 L Vice-Chair shares',
        recordedAmountLabel: '3 Major Flags',
        vouchingResult: 'HIGH RISK: Triggers full Stage 2 loan limit trace & Stage 3 investment/share audit!',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Draft TB — Overdue Interest & Debentures (EX-02)',
        description: '₹6.00 L overdue interest receivable + ₹15.00 L unlisted debentures',
        recordedAmountLabel: '₹21.00 L Flag',
        vouchingResult: 'EXCEPTION: Violates cash-basis overdue interest & Bye-Law 26 permitted investment rules!',
        linkedExhibitId: 's1-ex-02',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'AGM Hall Rental Receipt (EX-06)',
        description: 'Routine community hall rental & water booking for annual meeting',
        recordedAmountLabel: '₹0.35 L Valid',
        vouchingResult: 'Clean comparator: Routine approved AGM expenditure.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Planning Finding — Red Flags Blocking Early Grade A',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 2.',
        modelCondition: 'Confidential loan folder, ₹15 L corporate debentures, ₹24 L shares & ₹6 L overdue interest flagged.',
        modelCriteria: 'Bye-Laws 9, 14, 22, 26 & State Registrar Grading Circular.',
        modelEffect: 'Refuse premature Grade A & expand substantive testing across Stages 2–3.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Statutory Ceilings & Draft Profit Reconciliation',
      summary: 'Verified ₹500 L TB, ₹30 L Draft Profit, and computed ₹20 L individual shareholding cap.',
      provingExhibitIds: ['s1-ex-01', 's1-ex-02'],
      standardReference: 'Bye-Law 9 & Draft TB',
      detectionCalculationIds: ['s1-calc-01', 's1-calc-02'],
      detectionDecisionIds: ['s1-dec-02'],
      detectionSampleIds: ['s1-smp-02'],
    },
    {
      id: 's1-iss-02',
      title: 'Committee Minutes Red Flags & Grade A Refusal',
      summary: 'Uncovered confidential loan folder & refused premature Grade A / 18% dividend sign-off.',
      provingExhibitIds: ['s1-ex-03', 's1-ex-04'],
      standardReference: 'Bye-Law 14 & Registrar Grading',
      detectionDecisionIds: ['s1-dec-01', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-01'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why is audit classification (Grades A–D) critical for a State Co-operative Credit Society?',
      standardReference: 'State Co-operative Societies Act',
      suggestedAnswer:
        'It signals financial health, overdue discipline, and statutory compliance to depositors, DCCB/refinance banks, and the Registrar — directly affecting borrowing eligibility, public confidence, and whether a Special Report/inquiry is triggered.',
    },
    {
      id: 's1-fu-02',
      question: 'Under typical State Co-operative rules, why is there a cap (e.g., 20%) on individual member shareholding?',
      standardReference: 'Bye-Law 9 / State Co-op Act',
      suggestedAnswer:
        'To uphold the co-operative principle of democratic member control (preventing one wealthy member or office-bearer from dominating capital/voting power or turning the society into a private vehicle).',
    },
  ],
};
