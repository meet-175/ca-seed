import type { InterCaseDefinition } from '../types';
import { ENT_CLUB_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_CLUB_STAGE_2: InterCaseDefinition = {
  id: 'ent-club-stage-2',
  clientId: 'ent-club',
  caseCode: 'ENT-CLUB-S2',
  mode: 'inter',
  title: 'Stage 2: Subscription Arrears, Bar Vouching & Cash Handling',
  subtitle:
    '₹6 L Unauthorised Write-Off (Arrears ₹14 L), 3 Self-Waived Committee Members, Cash Lapping & ₹18 L Mutuality Tax',
  auditType:
    'Club Complete Audit (Stage 2 of 4) — The Malabar Gymkhana & Recreation Club (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Arrears Authority, Cash Controls & Mutuality',
      penaltyPoints: 3,
      summary:
        'Following Stage 1’s minutes clue, trace every rupee of OpEx Bad Debts, inspect bar cash custody, and separate taxable non-mutuality income from exempt member receipts.',
      keyPoints: [
        'Core Twist Uncovered (EX-02): ₹6.00 L unauthorised write-off (12× Clause 14’s ₹0.50 L cap!) — ₹2.40 L to 3 sitting Committee members + ₹3.60 L to 9 friends! Reverse back: Arrears ₹8 → ₹14.00 L; OpEx ₹35 → ₹29.00 L; Post-S2 Surplus = ₹43.00 L.',
        'Bar Cash Lapping Risk (EX-03): 14–18 day banking delays + zero segregation of duties (same supervisor holds cash & liquor keys!) → mandates 100% physical bar stock count in Stage 3!',
        'Non-Mutuality Taxable Income (EX-04): Corporate Banquet Rentals ₹12.00 L + Commercial Bank FD Interest ₹6.00 L = ₹18.00 L taxable outside mutuality!',
      ],
      references: [
        'Bye-Law Clause 14 (₹0.50 L AGM-Only Cap) · Fiduciary Conflict',
        'Income-tax Principle of Mutuality',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the trophy engraving bill (EX-06). Focus on Stage 1 carry-over (EX-01), Arrears Write-Off Schedule (EX-02), Bar Cash Scroll (EX-03), and Banquet/FD Extract (EX-04).',
        level2: 'Spot who benefited from the ₹6.00 L write-off in EX-02: 3 sitting Committee members (₹2.40 L) + 9 friends (₹3.60 L)!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add the two unauthorised write-off groups inside EX-02: 3 sitting Committee members + 9 Secretary associates.',
        level2: '2.40 + 3.60.',
        level3: 'Total Unauthorised Subscription Write-Off = ₹6.00 Lakhs (12× Clause 14’s ₹0.50 L limit!).',
      },
      testing: {
        level1: 'Add Corporate Outside Banquet Hall Rentals (₹12.00 L) and Scheduled Bank FD Interest (₹6.00 L) from EX-04.',
        level2: '12.00 + 6.00.',
        level3: 'Total Gross Non-Mutuality Taxable Income = ₹18.00 Lakhs.',
      },
      confrontation: {
        level1: 'Can sitting Committee members quietly forgive ₹2.40 L of their own dues and ₹3.60 L for friends without AGM approval?',
        level2: 'Remember Clause 14 voids write-offs > ₹0.50 L without a General Body AGM resolution!',
        level3: 'Reverse all ₹6.00 L back to Subscription Arrears Receivable (→ ₹14.00 L), expose the self-waiver conflict, and schedule Stage 3 bar stock count.',
      },
      'written-report': {
        level1: 'Cover ₹6.00 L reversal (Arrears ₹14 L, OpEx ₹29 L, Post-S2 Surplus ₹43 L), 3 self-waived members, bar cash lapping & ₹18 L taxable mutuality income.',
        level2: 'Explicitly warn Stage 3 to physically count bar liquor stock given zero segregation of duties (EX-03)!',
        level3: 'Mark Mutuality / Bangalore Club principle & tax slab.',
      },
    },
  },

  briefing: {
    clientName: 'The Malabar Gymkhana & Recreation Club',
    entityProfile: 'Registered Social & Recreation Club · Stage 1 Carry-Over Applied · Mumbai (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Arrears, Bar Cash & Mutuality',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Bye-Law Clause 14 (₹0.50 L Write-Off Cap — AGM Only)',
      'Principle of Mutuality (Member vs Non-Member Income)',
      'Stage 1 Carry-Over (Item 6 Clue & FL-III Expiry)',
    ],
    background: [
      'Acting on Stage 1’s Item 6 minutes clue ("quietly adjusted inside Bad Debts"), you pull the complete Subscription Arrears Ledger and OpEx Bad Debts detail!',
      'Boom — the Hon. Secretary secretly wrote off ₹6.00 Lakhs (12× Bye-Law Clause 14’s ₹0.50 L limit!) across 12 members — INCLUDING ₹2.40 L owed by 3 sitting Managing Committee members!',
      'Meanwhile, bar cash inspections uncover 14–18 day banking delays with zero segregation of duties (screaming for a Stage 3 physical liquor count!), and ₹18.00 L fails mutuality tax exemption.',
    ],
    objectives: [
      'Quantify & reverse the ₹6.00 L unauthorised write-off (Arrears → ₹14.00 L; OpEx → ₹29.00 L; Post-S2 Surplus → ₹43.00 L).',
      'Flag the ₹2.40 L self-waiver conflict of interest by 3 sitting Committee members.',
      'Document bar cash-lapping delays (14–18 days) & trigger Stage 3 physical bar stock count.',
      'Isolate ₹18.00 L gross taxable non-mutuality income (Banquet ₹12 L + FD Interest ₹6 L).',
    ],
    financialSnapshot: [
      { label: 'Draft Arrears (Books)', value: '₹8.00 Lakhs', sublabel: 'True Gross Arrears ₹14.00 L!' },
      { label: 'OpEx (Incl. Bad Debts)', value: '₹35.00 Lakhs', sublabel: 'Hidden ₹6.00 L Write-Off' },
      { label: 'Non-Member + FD Inc.', value: '₹18.00 Lakhs', sublabel: 'Taxable Outside Mutuality' },
      { label: 'Draft Surplus (S1)', value: '₹37.00 Lakhs', sublabel: 'Before ₹6.00 L Reversal' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Self-waiving ₹2.40 L of their own dues is a textbook fiduciary conflict! Reverse every paisa of the ₹6.00 L — and get straight into the liquor room for a surprise count in Stage 3!"',
  },

  exhibits: ENT_CLUB_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Total Unauthorised Subscription Write-Off (Violating Clause 14)',
      prompt:
        'Using EX-02, add the subscription arrears written off without AGM approval for the 3 sitting Committee members (₹2.40 L) and the 9 associates of the Secretary (₹3.60 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 6.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 6.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['s2-ex-01', 's2-ex-02'],
      solutionSteps:
        'Total Unauthorised Write-Off = ₹2.40 L (3 sitting Committee members) + ₹3.60 L (9 friends) = ₹6.00 Lakhs — 12× Bye-Law Clause 14’s ₹0.50 L limit! Entry: Dr Arrears Receivable ₹6.00 L / Cr Bad Debts (OpEx) ₹6.00 L → Arrears = ₹14.00 L; OpEx = ₹29.00 L; Post-S2 Surplus = ₹43.00 L.',
      hints: {
        level1: 'Sum both written-off member groups inside EX-02.',
        level2: '2.40 + 3.60.',
        level3: 'Total Unauthorised Write-Off = ₹6.00 Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Gross Taxable Non-Mutuality Income (Outside Member Identity)',
      prompt:
        'Using EX-04, compute the Club’s total gross income failing the Principle of Mutuality (Corporate Banquet Hall Rentals + External Scheduled Bank FD Interest) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 18.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 18.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-04', 's2-ex-05'],
      solutionSteps:
        'Taxable Non-Mutuality Income = Outside Corporate Banquet Rentals ₹12.00 L + Commercial Bank FD Interest ₹6.00 L = ₹18.00 Lakhs. Member subscriptions (₹64 L) & member bar/canteen (₹74 L) remain mutual.',
      hints: {
        level1: 'Add corporate outside banquet rentals (₹12.00 L) and scheduled bank FD interest (₹6.00 L).',
        level2: '12.00 + 6.00.',
        level3: 'Gross Non-Mutuality Taxable Income = ₹18.00 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: 'Accounting Entry for Unauthorised ₹6.00 L Subscription Write-Off (EX-02)',
      context:
        '₹6.00 L of unpaid member dues (incl. ₹2.40 L owed by 3 sitting Committee members) were quietly written off inside OpEx Bad Debts with zero AGM resolution.',
      prompt: 'Which action complies with Bye-Law Clause 14?',
      options: [
        {
          id: 'opt-d',
          text: 'Reverse full ₹6 L (Arrears ₹14 L, OpEx ₹29 L, Surplus ₹43 L); refer waivers to AGM with conflict disclosure.',
        },
        {
          id: 'opt-a',
          text: 'Keep all ₹6.00 L written off and only mention Bye-Law Clause 14 verbally to the Hon. Secretary after signing.',
        },
        {
          id: 'opt-b',
          text: 'Reverse only ₹2.40 L owed by sitting Committee members while leaving the ₹3.60 L friends’ waiver intact.',
        },
        {
          id: 'opt-c',
          text: 'Deduct ₹6.00 L directly against the Capital Fund without AGM notice or member-conflict disclosure in the accounts.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s2-ex-01', 's2-ex-02', 's2-ex-05'],
      weight: 1.5,
      standardReference: 'Bye-Law Clause 14 (₹0.50 L Cap — Ultra Vires)',
      debriefExplanation:
        'Under Clause 14, the entire ₹6.00 L exceeds the ₹0.50 L Committee limit and lacks AGM approval — so ALL ₹6.00 L (not just the Committee portion!) is legally void and must be restored to Subscription Arrears Receivable (₹14.00 L)!',
      hints: {
        level1: 'Does Clause 14 forbid waiving ₹3.60 L for Secretary’s friends without AGM approval too?',
        level2: 'Check updated balances: Arrears = 8.00 + 6.00 = ₹14.00 L; Surplus = 37.00 + 6.00 = ₹43.00 L.',
        level3: 'Select reversing the entire ₹6.00 L back to Subscription Arrears Receivable.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: 'Bar Cash Handling Defect — 14–18 Day Banking Delays & Stock Risk (EX-03)',
      context:
        'One Bar Supervisor holds cash-drawer access, KOT issuance, stock cards, AND liquor-room keys, depositing cash 14–18 days late.',
      prompt: 'What is the immediate audit & internal-control conclusion?',
      options: [
        {
          id: 'opt-b',
          text: 'Flag major SoD/cash-lapping defect: require daily banking, dual custody & 100% Stage 3 bar count (SA 501).',
        },
        {
          id: 'opt-a',
          text: 'Ignore the 14–18 day delays completely because March bar cash was eventually deposited on 10 April 2026.',
        },
        {
          id: 'opt-c',
          text: 'Skip the Stage 3 physical bar liquor count since the Bar Supervisor already maintains manual stock cards.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify 18-day unbanked bar cash held in the supervisor’s drawer as short-term Fixed Deposits on the Balance Sheet.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s2-ex-03'],
      weight: 1.25,
      standardReference: 'Internal Control & SA 501 Risk Response',
      debriefExplanation:
        'Eventual banking does NOT excuse cash lapping or single-person custody of BOTH cash and liquor inventory! That exact control weakness sets up Stage 3’s discovery of the ₹3.50 L bar liquor shortage.',
      hints: {
        level1: 'What fraud risk arises when one person handles KOTs, cash, stock cards, AND liquor-room keys?',
        level2: 'Verify which Stage 3 procedure directly tests whether liquor was pilfered.',
        level3: 'Flag major control deficiency & trigger a 100% physical bar stock count in Stage 3.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Club Claims ALL ₹37 L Surplus Is Exempt Under Mutuality (EX-04)',
      context:
        'The Hon. Treasurer insists "we are a non-profit members’ club, so zero tax applies to our ₹12.00 L corporate banquet rentals or ₹6.00 L bank FD interest."',
      dialogue: [
        {
          speaker: 'Hon. Treasurer',
          role: 'Managing Committee',
          statement:
            'We are a gymkhana! Everything we earn — including corporate banquet rentals and bank FD interest — is 100% exempt under mutuality!',
        },
      ],
      prompt: 'How must the auditor respond under the Principle of Mutuality?',
      options: [
        {
          id: 'opt-c',
          text: 'Mutuality covers members only; corporate banquet (₹12 L) & FD interest (₹6 L) = ₹18 L taxable.',
        },
        {
          id: 'opt-a',
          text: 'Agree that 100% of any registered gymkhana club’s income automatically qualifies as tax-exempt under mutuality.',
        },
        {
          id: 'opt-b',
          text: 'Tax only the ₹6.00 L bank FD interest while treating outside corporate banquet rentals as mutual member income.',
        },
        {
          id: 'opt-d',
          text: 'Omit ₹12.00 L outside banquet rentals from the Income & Expenditure Account to preserve full mutuality exemption.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Principle of Mutuality',
      debriefExplanation:
        'Mutuality demands complete identity between contributors and participators! Both outside corporate banquet rent (₹12 L) and commercial bank FD interest (₹6 L) fail mutuality and are taxable.',
      hints: {
        level1: 'Are outside corporate companies or commercial banks members of The Malabar Gymkhana?',
        level2: 'Sum both non-mutual sources inside EX-04.',
        level3: 'Select ₹18.00 L gross taxable income (₹12 L banquet + ₹6 L FD interest).',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Audit Memo — Arrears Write-Off, Cash Controls & Mutuality',
      prompt:
        'Draft a concise Stage 2 Memo summarizing: (1) ₹6.00 L unauthorised write-off reversal (₹2.40 L 3 Committee members + ₹3.60 L 9 friends; Clause 14 ₹0.50 L cap; Arrears ₹14 L, OpEx ₹29 L, Post-S2 Surplus ₹43 L); (2) Bar cash-lapping delays (14–18 days) & Stage 3 liquor count mandate; and (3) ₹18.00 L gross taxable non-mutuality income (Banquet ₹12 L + FD ₹6 L).',
      guidanceNote:
        'Verify Surplus bridge: Draft ₹37.00 L + ₹6.00 L reversed = ₹43.00 L. Mention the severe conflict of interest of the 3 sitting Committee members!',
      recommendedWords: '160–230 words',
      minWordCount: 97,
      modelAnswer: [
        'STAGE 2 ARREARS, BAR CASH & MUTUALITY MEMO — MALABAR GYMKHANA',
        '1. Core Twist — Unauthorised Write-Off (EX-02): ₹6.00 L of arrears written off to OpEx Bad Debts WITHOUT AGM resolution (12× Clause 14’s ₹0.50 L limit!) — ₹2.40 L to 3 sitting Committee members (conflict of interest!) + ₹3.60 L to 9 friends. Reversed: Dr Arrears ₹6.00 L / Cr Bad Debts ₹6.00 L → Arrears = ₹14.00 L, OpEx = ₹29.00 L, Post-S2 Surplus = ₹43.00 L.',
        '2. Bar Cash-Handling Deficiency (EX-03): 14–18 day banking delays + zero segregation of duties (single supervisor holds cash, KOTs, stock cards & liquor keys). Mandates daily banking, dual custody & 100% physical bar liquor count in Stage 3.',
        '3. Mutuality Tax Segregation (EX-04): ₹12.00 L non-member corporate banquet rent + ₹6.00 L commercial bank FD interest = ₹18.00 L gross taxable income outside mutuality.',
      ],
      keyTerms: [
        { term: '6.00', aliases: ['2.40', '3.60', 'Clause 14'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '14.00', aliases: ['43.00', '29.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '18.00', aliases: ['12.00', 'mutuality'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'lapping', aliases: ['14–18', 'segregation', 'VERIFY'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Unauthorised Write-Off Reversal & Conflict Flag',
          detail: 'Reverses ₹6 L (₹2.40 L 3 Committee + ₹3.60 L 9 friends) citing Clause 14, yielding Arrears ₹14 L, OpEx ₹29 L & Surplus ₹43 L.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Bar Cash Lapping & Stage 3 Physical Count Mandate',
          detail: 'Documents 14–18 day banking lag, single-person custody & triggers Stage 3 physical bar liquor count.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Non-Mutuality Taxable Income Separation',
          detail: 'Isolates ₹12 L Banquet + ₹6 L FD Interest = ₹18 L gross taxable income.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cover ₹6 L write-off reversal (→ Arrears ₹14 L, Surplus ₹43 L), cash lapping, and ₹18 L taxable mutuality income.',
        level2: 'Highlight the ₹2.40 L self-waiver by 3 sitting Committee members!',
        level3: 'Trigger Stage 3 physical bar stock count and include.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect the Subscription Arrears Schedule, Bar Cash Scroll, Banquet/FD Extract, and Trophy Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Subscription Write-Off Schedule (EX-02)',
        description: '₹6.00 L written off without AGM approval (incl. 3 Committee members ₹2.40 L)',
        recordedAmountLabel: '₹6.00 L Ultra Vires',
        vouchingResult: 'CORE TWIST EXPOSED: 12× Clause 14 cap → reverse to Arrears ₹14.00 L; OpEx ₹29 L; Surplus ₹43 L!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'Bar Cash Scroll & Control Test (EX-03)',
        description: '14–18 day banking lags + single supervisor holds cash & liquor keys',
        recordedAmountLabel: 'Major Control Risk',
        vouchingResult: 'CONTROL EXCEPTION: Lapping risk → triggers 100% physical bar liquor count in Stage 3!',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Billiards Trophy Engraving (EX-06)',
        description: 'Routine member-tournament invoice paid via NEFT',
        recordedAmountLabel: '₹0.18 L OpEx',
        vouchingResult: 'Clean comparator: Authorized member-event cost.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Core Twist Finding — ₹6 L Unauthorised Write-Off & Bar Cash Controls',
        prompt: 'Record Stage 2’s arrears, control & mutuality findings carrying into Stage 3.',
        modelCondition: '₹6.00 L arrears secretly written off (incl. 3 Committee members); 14–18 day bar cash lag; ₹18.00 L non-mutual income unsegregated.',
        modelCriteria: 'Bye-Law Clause 14 (₹0.50 L cap), internal controls & Principle of Mutuality.',
        modelEffect: 'Arrears = ₹14.00 L, OpEx = ₹29 L, Post-S2 Surplus = ₹43.00 L; Stage 3 physical bar stock count triggered.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: 'Unauthorised ₹6.00 L Subscription Write-Off (EX-02)',
      summary: 'Reversed ₹6.00 L (incl. ₹2.40 L self-waiver by 3 sitting Committee members) back to Arrears ₹14.00 L & raised Post-S2 Surplus to ₹43.00 L.',
      provingExhibitIds: ['s2-ex-01', 's2-ex-02', 's2-ex-05'],
      standardReference: 'Bye-Law Clause 14 (₹0.50 L AGM Cap)',
      detectionCalculationIds: ['s2-calc-01'],
      detectionDecisionIds: ['s2-dec-01'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: 'Bar Cash Lapping & ₹18.00 L Non-Mutuality Taxable Income (EX-03 & EX-04)',
      summary: 'Flagged 14–18 day banking lags (triggering Stage 3 bar stock count) and isolated ₹12 L banquet + ₹6 L FD interest as taxable.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-04', 's2-ex-05'],
      standardReference: 'Internal Controls & Mutuality',
      detectionCalculationIds: ['s2-calc-02'],
      detectionDecisionIds: ['s2-dec-02', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Why must the auditor reverse ₹3.60 L waived for the Secretary’s friends as well as the ₹2.40 L owed by Committee members?',
      standardReference: 'Bye-Law Clause 14 (General Body Authority)',
      suggestedAnswer:
        'Bye-Law Clause 14 caps ALL Managing Committee subscription write-offs at ₹0.50 L per year without an AGM resolution — so waiving ₹6.00 L (both Committee members and friends) exceeds committee power and is void until placed before the General Body.',
    },
    {
      id: 's2-fu-02',
      question: 'How does Stage 2’s finding of single-person custody over bar cash and liquor keys guide Stage 3?',
      standardReference: 'SA 315 / SA 330 & SA 501',
      suggestedAnswer:
        'When the same supervisor controls cash collection, stock records, AND liquor-room keys, inventory pilferage risk spikes — requiring a mandatory surprise 100% physical bottle count in Stage 3 (rather than relying on book stock cards).',
    },
  ],
};
