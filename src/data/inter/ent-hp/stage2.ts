import type { InterCaseDefinition } from '../types';
import { ENT_HP_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_HP_STAGE_2: InterCaseDefinition = {
  id: 'ent-hp-stage-2',
  clientId: 'ent-hp',
  caseCode: 'ENT-HP-S2',
  mode: 'inter',
  title: 'Stage 2: Instalments, Finance Charges & Lease Equalisation',
  subtitle:
    '₹18.00 L Front-Loaded HP Charges · ₹10.00 L Lease Equalisation → Adjusted Lease ₹75.00 L · Running Profit ₹47.00 L!',
  auditType:
    'Hire Purchase & Leasing Company Complete Audit (Stage 2 of 4) — NBFC-ICC (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Sum-of-Digits HP & AS 19 Lease Equalisation',
      penaltyPoints: 3,
      summary:
        'Cash received does NOT equal earned revenue! Front-loaded HP contracts and step-down operating leases both require deferring unearned Year-1 income into balance-sheet liabilities.',
      keyPoints: [
        'HP SoD Reversal (EX-02): Booked ₹160 L vs Earned SoD ₹142 L → Defer ₹18.00 L to Unearned HP Finance Charges Liability!',
        'Lease Equalisation (EX-03): 5-yr step-down total ₹375 L ÷ 5 = ₹75.00 L/yr straight-line → Defer ₹10.00 L (₹85 − ₹75) to Lease Equalisation Reserve!',
        'Running Profit pre-S3 = ₹75.00 − ₹18.00 − ₹10.00 = ₹47.00 L — AND EX-04 flags ₹120 L >90 DPD bounced fleet for Stage 3!',
      ],
      references: [
        'AS 19 (Leases) & ICAI Lease Equalisation Guidance',
        'HP Effective-Rate / Sum-of-Digits Allocation',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the flat-rate ₹4.80 L HO rent receipts (EX-06). Focus on HP SoD Schedule (EX-02), Step-Down Lease (EX-03), and 90+ DPD Alert (EX-04).',
        level2: 'Flag ₹18.00 L unearned HP charges, ₹10.00 L lease deferral, and the ₹120 L overdue fleet trigger!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract Earned SoD (₹142.00 L) from Booked HP Income (₹160.00 L) in EX-02.',
        level2: '160.00 − 142.00.',
        level3: 'Unearned HP Finance Charges Overbooked = 18.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Divide the 5-year total lease contract (₹375.00 L) by 5 years in EX-03 (or subtract ₹10.00 L from ₹85.00 L).',
        level2: '375.00 / 5 = 75.00 (same as 85.00 − 10.00).',
        level3: 'Adjusted Operating Lease Income = 75.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does cash collected under a step-down 5-year operating lease justify booking all ₹85.00 L as Year-1 income?',
        level2: 'Check EX-05: NO — AS 19 requires straight-line recognition (₹75.00 L/yr) with ₹10.00 L deferred!',
        level3: 'Reject cash-basis booking — defer ₹18 L unearned HP charges AND ₹10 L Lease Equalisation Reserve!',
      },
      'written-report': {
        level1: 'Cite ₹18.00 L unearned HP reversal (₹160 → ₹142 L pre-S3) & ₹10.00 L AS 19 lease equalisation (₹85 → ₹75 L).',
        level2: 'Compute running profit ₹47.00 L & flag clean ₹4.80 L HO rent sample.',
        level3: 'Trigger Stage 3 for ₹120 L >90 DPD NPA fleet & ₹48 L repossessed yard NRV appraisal!',
      },
    },
  },

  briefing: {
    clientName: 'Vindhya Wheels & Equipment Finance Ltd.',
    entityProfile: 'Stage 2 — Instalment Vouching, HP SoD & AS 19 Lease Equalisation (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Revenue Recognition Scrutiny',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'AS 19 (Leases) / Lease Equalisation',
      'HP Sum-of-Digits (SoD) Income Allocation',
      'RBI IRAC Cut-Off Clue (>90 DPD)',
    ],
    background: [
      'Testing Stage 1’s policy warning pays off immediately: management overbooked ₹18.00 L of unearned Year-1 HP finance charges above the actuarial Sum-of-Digits schedule, AND recognised ₹85.00 L cash rent on a 5-year step-down crane lease instead of straight-line ₹75.00 L!',
      'Deferring ₹18.00 L + ₹10.00 L cuts profit from ₹75.00 L down to ₹47.00 L — before Stage 3 even touches the yard or overdue EMIs!',
      'Worse, bank-clearing vouching flags 4 commercial fleet accounts (₹120.00 L) bouncing EMIs for 4–9 months (>90 DPD) while still accruing interest!',
    ],
    objectives: [
      'Compute Unearned HP Finance Charges Overbooked = ₹18.00 L (₹160 − ₹142 L).',
      'Compute Adjusted Operating Lease Income (AS 19) = ₹75.00 L (₹375 ÷ 5).',
      'Record running profit = ₹47.00 L (pre-Stage 3).',
      'Trigger Stage 3 NPA audit (₹120 L >90 DPD) & repossessed yard NRV appraisal.',
    ],
    financialSnapshot: [
      { label: 'Unearned HP Deferral', value: '₹18.00 Lakhs', sublabel: 'Booked ₹160 vs SoD ₹142' },
      { label: 'Adj. Lease Income', value: '₹75.00 Lakhs', sublabel: '₹10 L Equalisation Reserve!' },
      { label: 'Running Profit (S2)', value: '₹47.00 Lakhs', sublabel: 'Before S3 NRV & NPA hits!' },
      { label: 'Overdue >90 DPD Flag', value: '₹120.00 Lakhs', sublabel: '4 fleet accts → Stage 3!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Kavita Rao: "We already shaved ₹28 L off that rosy ₹75 L profit! Now carry the ₹120 L bounced fleet AND the ₹48 L outdoor yard straight into Stage 3 — that’s where the real shock lives."',
  },

  exhibits: ENT_HP_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Unearned HP Finance Charges Overbooked (₹ Lakhs)',
      prompt:
        'Using EX-02, compute the front-loaded unearned HP finance charges overbooked in Year 1 (Booked ₹160.00 L minus Actuarial SoD Earned ₹142.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 18.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 18.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-02'],
      solutionSteps:
        'Booked HP Income ₹160.00 L − Earned Sum-of-Digits (SoD) ₹142.00 L = ₹18.00 Lakhs unearned excess! Entry: Dr. HP Income ₹18.00 L / Cr. Unearned HP Finance Charges Liability ₹18.00 L.',
      hints: {
        level1: 'Subtract Earned SoD (₹142.00 L) from Booked HP Income (₹160.00 L).',
        level2: '160.00 − 142.00.',
        level3: 'Unearned HP Finance Charges = 18.00 ₹ Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Adjusted Operating Lease Income — AS 19 Straight-Line (₹ Lakhs)',
      prompt:
        'Using EX-03, calculate the correct Year-1 Operating Lease Income on a straight-line basis under AS 19 (Total 5-year contract ₹375.00 L ÷ 5 years) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 75.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 75.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-03'],
      solutionSteps:
        'Total 5-Year Lease Rentals (₹85 + ₹80 + ₹75 + ₹70 + ₹65) = ₹375.00 L ÷ 5 = ₹75.00 Lakhs/year! Excess billed in Year 1 (₹85 − ₹75 = ₹10.00 L) moves to Lease Equalisation Reserve!',
      hints: {
        level1: 'Divide ₹375.00 L by 5 years (or deduct ₹10.00 L excess from ₹85.00 L).',
        level2: '375.00 / 5.',
        level3: 'Adjusted Operating Lease Income = 75.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: '₹18.00 L Front-Loaded HP Finance Charges (EX-02)',
      context:
        'New commercial-vehicle batches booked ₹98.00 L in Year 1 against ₹80.00 L earned under Sum-of-Digits (SoD) — overstating HP income by ₹18.00 L.',
      prompt: 'How must this be adjusted?',
      options: [
        {
          id: 'opt-d',
          text: 'Reverse ₹18.00 L from HP Income to Unearned HP Finance Charges Liability (Dr. HP Income ₹18 L / Cr. Unearned HP Charges ₹18 L), cutting pre-S3 HP income to ₹142.00 L!',
        },
        {
          id: 'opt-a',
          text: 'Leave ₹160 L intact since total contract income over 4 years matches.',
        },
        {
          id: 'opt-b',
          text: 'Defer only half (₹9 L) as a compromise.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify ₹18 L into Operating Lease Rentals.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Effective-Rate / SoD HP Revenue Recognition',
      debriefExplanation:
        'Time-value allocation matters every single fiscal year! Front-loading ₹18.00 L of unearned interest inflates current-year NBFC profit and prematurely distributes uncollected earnings.',
      hints: {
        level1: 'Does matching total income over 4 years excuse overstating Year 1 by ₹18.00 L?',
        level2: 'NO — defer all ₹18.00 L into Unearned HP Finance Charges Liability!',
        level3: 'Dr. HP Income ₹18 L / Cr. Unearned HP Charges Liability ₹18 L.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: '₹10.00 L Step-Down Crane Lease Equalisation (EX-03)',
      context:
        'Year-1 contract rent billed on the 5-year step-down crane lease is ₹85.00 L vs ₹75.00 L straight-line annual average.',
      prompt: 'What entry is required under AS 19?',
      options: [
        {
          id: 'opt-a',
          text: 'Recognise ₹75.00 L Operating Lease Income and credit ₹10.00 L (₹85 − ₹75) to Lease Equalisation Reserve Liability (Dr. Lease Rentals ₹10 L / Cr. Lease Equalisation Reserve ₹10 L)!',
        },
        {
          id: 'opt-b',
          text: 'Book full ₹85.00 L because the customer paid cash in full.',
        },
        {
          id: 'opt-c',
          text: 'Deduct ₹10.00 L from Operating Lease WDV (₹320 → ₹310 L).',
        },
        {
          id: 'opt-d',
          text: 'Disclose ₹10 L only in a footnote without adjusting P&L.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'AS 19 (Leases) Straight-Line Equalisation',
      debriefExplanation:
        'Under AS 19, step-down operating leases cannot harvest extra early income purely from front-loaded billing schedules — ₹10.00 L MUST be parked in Lease Equalisation Reserve to unwind in Years 4–5!',
      hints: {
        level1: 'Look at Years 4 & 5 in EX-03 — billed rent drops to ₹70 L and ₹65 L.',
        level2: 'Credit ₹10.00 L to Lease Equalisation Reserve so every year reports ₹75.00 L.',
        level3: 'Dr. Lease Rentals ₹10 L / Cr. Lease Equalisation Reserve ₹10 L.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — CFO Argues "Cash In Bank = Income Earned!"',
      context:
        'The CFO resists the ₹10.00 L Lease Equalisation credit because the lessee actually transferred ₹85.00 L into the bank.',
      dialogue: [
        {
          speaker: 'CFO',
          role: 'Vindhya Wheels & Equipment Finance',
          statement:
            'The crane customer already paid ₹85 L cash! Deferring ₹10 L makes our bank-loan EBITDA look weaker right before renewal. Can’t we book ₹85 L as billed?',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject cash-basis recognition — AS 19 mandates straight-line operating-lease income (₹75.00 L/yr) to prevent front-loading step-down contracts. Defer ₹10.00 L plus ₹18.00 L unearned HP charges (running profit ₹47.00 L).',
        },
        {
          id: 'opt-a',
          text: 'Accept ₹85 L income since cash cleared with zero bad-debt risk.',
        },
        {
          id: 'opt-b',
          text: 'Waive Lease Equalisation for Year 1 and start it in Year 2.',
        },
        {
          id: 'opt-d',
          text: 'Move ₹10 L into Miscellaneous Other Income instead.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'AS 19 & Accrual Principle',
      debriefExplanation:
        'Cash collection timing NEVER overrides accrual matching on non-cancellable step-down leases — protecting bank lenders from inflated Year-1 EBITDA is precisely why AS 19 exists!',
      hints: {
        level1: 'Does cash clearing in the bank override AS 19’s straight-line mandate?',
        level2: 'NO — especially not to flatter bank-loan EBITDA!',
        level3: 'Reject cash-basis recognition and defer ₹10.00 L Lease Equalisation + ₹18.00 L HP charges.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Working Paper — ₹18 L Unearned HP, ₹10 L Lease Eq. & NPA Trigger',
      prompt:
        'Document Stage 2 findings: (1) ₹18.00 L front-loaded unearned HP finance charges reversed (₹160 → ₹142 L pre-S3); (2) ₹10.00 L AS 19 Lease Equalisation deferral on 5-year step-down crane lease (₹85 → ₹75 L); (3) Running profit ₹47.00 L; and (4) Carry-over trigger for ₹120 L >90 DPD bounced fleet & ₹48 L yard appraisal in Stage 3.',
      guidanceNote:
        'Cite exact figures (₹18 L, ₹142 L, ₹10 L, ₹75 L, ₹47 L, ₹120 L, ₹4.80 L clean rent) and mark standards.',
      recommendedWords: '140–210 words',
      minWordCount: 96,
      modelAnswer: [
        'STAGE 2 WORKING PAPER — HP FINANCE CHARGES & LEASE EQUALISATION',
        '1. Unearned HP Finance Charges (EX-02): Reversed ₹18.00 L front-loaded Year-1 excess (Booked ₹160 L vs Earned SoD ₹142 L) → Dr. HP Income ₹18.00 L / Cr. Unearned HP Charges Liability ₹18.00 L.',
        '2. Lease Equalisation (EX-03): 5-year step-down crane contract totals ₹375.00 L (₹75.00 L/yr straight-line under AS 19). Year-1 excess billed (₹85 − ₹75 = ₹10.00 L) deferred via Dr. Lease Rentals ₹10.00 L / Cr. Lease Equalisation Reserve ₹10.00 L.',
        '3. Running Profit & Clean Comparator: Running profit drops ₹75.00 − ₹18.00 − ₹10.00 = ₹47.00 L. Clean sample: flat-rate HO office rent ₹4.80 L verified with TDS.',
        '4. Stage 3 Carry-Over: Bank-clearing trace flags 4 commercial fleet accounts (₹120.00 L) >90 DPD with zero EMIs cleared in 4–9 months — test unrealised NPA interest, 10% provision & ₹48.00 L repossessed yard NRV!',
      ],
      keyTerms: [
        { term: '18.00', aliases: ['142.00', 'SoD', 'Unearned'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '75.00', aliases: ['10.00', 'Equalisation', 'AS 19'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '47.00', aliases: ['120.00', '90', 'DPD'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['4.80', 'Stage 3', 'NRV'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'HP SoD Reversal',
          detail: 'Defers ₹18.00 L unearned HP income (₹160 → ₹142 L pre-S3).',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'AS 19 Lease Equalisation & Running Profit',
          detail: 'Credits ₹10.00 L reserve (₹85 → ₹75 L) & shows ₹47.00 L running profit.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Clean Sample & Stage 3 Trigger',
          detail: 'Notes clean ₹4.80 L HO rent & flags ₹120 L >90 DPD fleet for Stage 3.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cite ₹18 L unearned HP deferral and ₹10 L AS 19 lease equalisation (₹75 L income).',
        level2: 'State running profit ₹47.00 L and clean ₹4.80 L HO rent.',
        level3: 'Link ₹120 L >90 DPD bounced fleet & ₹48 L yard stock directly to Stage 3!',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch HP SoD Schedule, Step-Down Crane Lease, 90+ DPD Trace, and HO Rent.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'HP SoD Schedule (EX-02)',
        description: 'New fleet booked ₹98 L vs ₹80 L earned on SoD',
        recordedAmountLabel: '₹18.00 L Excess',
        vouchingResult: 'DEFERRAL: Move ₹18.00 L to Unearned HP Charges Liability!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'Crane Operating Lease (EX-03)',
        description: '5-year step-down rent billed ₹85 L vs ₹75 L SLM',
        recordedAmountLabel: '₹10.00 L Excess',
        vouchingResult: 'AS 19 BREACH: Credit ₹10.00 L to Lease Equalisation Reserve!',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'HO Flat-Rate Rent (EX-06)',
        description: '12 × ₹0.40 L office rent paid with TDS',
        recordedAmountLabel: '₹4.80 L Valid',
        vouchingResult: 'Clean comparator: No step-up/equalisation clause.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — ₹28 L Deferred Income & ₹120 L >90 DPD Flag',
        prompt: 'Record Condition, Criteria & Effect carrying into Stage 3.',
        modelCondition: '₹18 L front-loaded HP charges; ₹10 L step-down lease excess; ₹120 L fleet >90 DPD.',
        modelCriteria: 'SoD / effective-rate HP, AS 19 Lease Equalisation & RBI IRAC.',
        modelEffect: 'Running profit drops ₹75 → ₹47 L; triggers Stage 3 NPA & yard NRV audit!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: '₹18 L Unearned HP Finance Charges Reversed',
      summary: 'Deferred front-loaded Year-1 HP charges (₹160 → ₹142 L pre-S3) to liability.',
      provingExhibitIds: ['s2-ex-02', 's2-ex-05'],
      standardReference: 'Effective-Rate / SoD HP Allocation',
      detectionCalculationIds: ['s2-calc-01'],
      detectionDecisionIds: ['s2-dec-01'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: '₹10 L AS 19 Lease Equalisation & 90+ DPD Trigger',
      summary: 'Deferred step-down crane excess (₹85 → ₹75 L) & flagged ₹120 L bounced fleet for Stage 3.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-04'],
      standardReference: 'AS 19 (Leases)',
      detectionCalculationIds: ['s2-calc-02'],
      detectionDecisionIds: ['s2-dec-02', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Why does the Sum-of-Digits (SoD) method produce declining HP interest income across a loan’s tenure?',
      standardReference: 'HP Finance Charge Allocation',
      suggestedAnswer:
        'Each instalment repays principal, reducing the outstanding balance financed over time; allocating finance charges in proportion to remaining principal reflects the true declining return.',
    },
    {
      id: 's2-fu-02',
      question: 'How does the ₹10.00 L Lease Equalisation Reserve unwind over Years 4 and 5 of the crane lease?',
      standardReference: 'AS 19 (Leases)',
      suggestedAnswer:
        'In Year 4 (billed ₹70 L vs ₹75 L SLM) and Year 5 (billed ₹65 L vs ₹75 L SLM), the company debits the reserve by ₹5 L and ₹10 L (after Year 2’s +₹5 L credit = ₹15 L pool), smoothing income to ₹75 L every single year!',
    },
  ],
};
