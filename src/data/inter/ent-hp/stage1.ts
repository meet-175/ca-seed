import type { InterCaseDefinition } from '../types';
import { ENT_HP_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_HP_STAGE_1: InterCaseDefinition = {
  id: 'ent-hp-stage-1',
  clientId: 'ent-hp',
  caseCode: 'ENT-HP-S1',
  mode: 'inter',
  title: 'Stage 1: Agreement Portfolio & RBI NBFC Status',
  subtitle:
    'Vindhya Wheels & Equipment Finance Ltd. · Draft Profit ₹75.00 L · PBC Income 65.31% · Missing RTO Liens!',
  auditType:
    'Hire Purchase & Leasing Company Complete Audit (Stage 1 of 4) — NBFC-ICC (FY 2025–26)',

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
      title: 'Quick Concept Refresher — NBFC 50/50 PBC & HP Security Perfection',
      penaltyPoints: 3,
      summary:
        'Before vouching instalments, verify (1) valid RBI Registration & 50/50 Principal Business Criteria, (2) legal title / RTO Form-34 hypothecation perfection, and (3) early clues on HP income loading, leases, and repossessed yard stock!',
      keyPoints: [
        'Draft TB (EX-02): Income ₹245 L (₹160 HP + ₹85 Lease) − Expenses ₹170 L = Draft Profit ₹75.00 L!',
        '50/50 PBC Test (EX-03): HP Assets 58.65% & HP Income 65.31% (>50%) → Mandatory RBI NBFC Audit Report & CARO cl. (xvi)!',
        'Hidden Issue 1 (EX-04): 2 tipper trucks (₹24 L) lack RTO Form-34 lien + 11 repossessed units (₹48 L book) unvalued 8–18 months!',
      ],
      references: [
        'RBI SBR Master Direction 2023 & NBFC Auditor’s Report Directions',
        'CARO 2020 cl. (xvi) & Companies Act Sec. 143',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹1.85 L ERP invoice (EX-06). Focus on Draft TB (EX-02), PBC Test (EX-03), and Walk-Through Red Flags (EX-04).',
        level2: 'Verify Draft Profit ₹75.00 L, PBC 65.31%, missing RTO Form-34 liens, and aged repossessed yard stock!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract total Draft Expenses (₹170.00 L) from total Draft Income (₹160.00 L + ₹85.00 L) in EX-02.',
        level2: '245.00 − 170.00.',
        level3: 'Draft Profit Before Adjustments = 75.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Divide HP Finance Charges Income (₹160.00 L) by Total Draft Income (₹245.00 L) and multiply by 100 (see EX-03).',
        level2: '(160.00 / 245.00) × 100.',
        level3: 'Financial Income Share = 65.31 %.',
      },
      confrontation: {
        level1: 'Can a commercial-vehicle HP lender ignore missing RTO Form-34 hypothecation endorsements just because EMIs are currently paid?',
        level2: 'NO — without RTO lien perfection, the borrower can sell the truck free of encumbrance, destroying security!',
        level3: 'Require immediate Form-34 perfection, log the security gap, and escalate Stage 2–3 income & NRV testing!',
      },
      'written-report': {
        level1: 'Cite ₹1,500 L balanced TB, Draft Profit ₹75.00 L, and PBC ratios (Assets 58.65%, Income 65.31%).',
        level2: 'Flag missing Form-34 liens (₹24 L), aged ₹48 L yard stock, and straight-line HP / cash-basis lease clues.',
        level3: 'Trigger Stage 2 SoD/AS 19 vouching & Stage 3 independent NRV appraisal; mark RBI laws.',
      },
    },
  },

  briefing: {
    clientName: 'Vindhya Wheels & Equipment Finance Ltd.',
    entityProfile: 'Stage 1 — Agreement Portfolio, 50/50 PBC & Legal Setup (NBFC-ICC, FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Planning & Regulatory Status',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'RBI SBR Master Direction 2023 & Auditor’s Report Directions',
      'Companies Act, 2013 & CARO 2020 cl. (xvi)',
      'AS 19 (Leases) & IRAC Income Recognition',
    ],
    background: [
      'You are leading the statutory and NBFC audit of Vindhya Wheels & Equipment Finance Ltd. (FY 2025–26), a Base-Layer NBFC-ICC reporting Draft Profit of ₹75.00 L on ₹1,500.00 L Trial Balance totals.',
      'Your Stage 1 walk-through confirms NBFC status under RBI’s 50/50 test, but immediately spots alarming cracks: 2 financed HP trucks lack RTO Form-34 liens, 11 repossessed vehicles sit outdoors unvalued for up to 18 months (₹48.00 L book!), and management admits booking HP income straight-line.',
      'Establish your regulatory baseline and launch Stage 2’s finance-charge & lease-equalisation vouching.',
    ],
    objectives: [
      'Compute Draft Profit Before Adjustments = ₹75.00 L (₹245 − ₹170 L).',
      'Verify Financial Income Share (PBC 50/50 Test) = 65.31%.',
      'Flag missing RTO Form-34 hypothecation liens (₹24.00 L exposure).',
      'Scope Stage 2 (SoD & Lease Equalisation) and Stage 3 (NRV & NPA) testing.',
    ],
    financialSnapshot: [
      { label: 'Draft Trial Balance', value: '₹1,500.00 L', sublabel: 'Dr. = Cr. Exact' },
      { label: 'Draft Profit (PBT)', value: '₹75.00 Lakhs', sublabel: 'Before S2–S3 adjustments!' },
      { label: 'PBC Financial Inc.', value: '65.31%', sublabel: '> 50% (NBFC Confirmed)' },
      { label: 'Repo Yard (Book)', value: '₹48.00 Lakhs', sublabel: '11 units; unvalued 8–18m!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Kavita Rao: "NBFCs never fail cleanly — look beneath the ₹75 L profit! Whenever a yard holds 11 rusted trucks for 18 months at book cost and income is straight-line, a major adjustment is hiding ahead."',
  },

  exhibits: ENT_HP_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft Profit Before Adjustments (₹ Lakhs)',
      prompt:
        'Using EX-02, compute Draft Profit Before Adjustments (HP Income ₹160.00 L + Lease Rentals ₹85.00 L minus total Expenses ₹170.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 75.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 75.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Income = ₹160.00 L (HP) + ₹85.00 L (Lease) = ₹245.00 L. Draft Expenses = ₹125.00 L (OpEx) + ₹45.00 L (Interest) = ₹170.00 L. Draft Profit = ₹245.00 − ₹170.00 = ₹75.00 Lakhs!',
      hints: {
        level1: 'Sum the two income lines and subtract ₹170.00 L expenses.',
        level2: '245.00 − 170.00.',
        level3: 'Draft Profit = 75.00 ₹ Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Financial Income Share — RBI 50/50 PBC Test (%)',
      prompt:
        'Using EX-03, calculate Financial Income Share as a percentage: HP Finance Charges (₹160.00 L) divided by Total Draft Income (₹245.00 L) × 100.',
      formatHint: 'Enter a percentage rounded to 2 decimal places (e.g., 65.31).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 65.31,
      tolerance: 0.2,
      weight: 1,
      referenceExhibitIds: ['s1-ex-03'],
      solutionSteps:
        'Financial Income Share = (₹160.00 / ₹245.00) × 100 = 65.31% (> 50.00% RBI threshold!). Combined with Financial Assets Share = 58.65% (₹780 / ₹1,330), NBFC-ICC registration & CARO cl. (xvi) apply!',
      hints: {
        level1: 'Divide 160.00 by 245.00 and multiply by 100.',
        level2: '(160 / 245) × 100.',
        level3: 'Financial Income Share = 65.31 %.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'NBFC Classification & Statutory Scope (EX-01/03)',
      context:
        'HP Financial Assets stand at 58.65% (₹780/₹1,330 L) and HP Financial Income stands at 65.31% (₹160/₹245 L).',
      prompt: 'What regulatory reporting framework applies to this audit?',
      options: [
        {
          id: 'opt-b',
          text: 'Treat as a registered NBFC-ICC (Base Layer): verify CoR under CARO 2020 cl. (xvi), apply RBI SBR/IRAC norms & Sec. 45-IC reserve, and issue the separate RBI NBFC Auditor’s Report alongside Sch. III Div. III FS!',
        },
        {
          id: 'opt-a',
          text: 'Skip RBI NBFC reporting because operating leases form ₹320 L of assets.',
        },
        {
          id: 'opt-c',
          text: 'Apply standard manufacturing Sch. III Div. I format only.',
        },
        {
          id: 'opt-d',
          text: 'Test only the asset ratio and ignore the income ratio.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'RBI SBR Directions & CARO 2020 cl. (xvi)',
      debriefExplanation:
        'Both asset AND income shares exceed 50% — full NBFC regulatory audit reporting (CARO cl. (xvi) + separate RBI NBFC Auditor’s Report + Sch. III Div. III) is mandatory.',
      hints: {
        level1: 'Check EX-03: do BOTH Financial Assets and Financial Income exceed 50%?',
        level2: 'Yes: 58.65% and 65.31% — full NBFC-ICC framework applies!',
        level3: 'Apply RBI SBR/IRAC, CARO cl. (xvi), Sch. III Div. III, and separate RBI NBFC Auditor’s Report.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Missing RTO Form-34 Hypothecation Liens — ₹24.00 L Exposure (EX-04)',
      context:
        'Two active HP tipper trucks (HP-408 & HP-411, ₹24.00 L exposure) carry NO RTO Form-34 lien endorsement in their Registration Certificates.',
      prompt: 'What is the proper audit response?',
      options: [
        {
          id: 'opt-a',
          text: 'Log as a control & security perfection deficiency (unsecured exposure risk of ₹24.00 L), demand immediate RTO Form-34 endorsement, and verify whether those loans require elevated risk grading / provisioning!',
        },
        {
          id: 'opt-b',
          text: 'Ignore it because the signed HP agreement is stored in the safe.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify the two trucks into Office Fixed Assets.',
        },
        {
          id: 'opt-d',
          text: 'Defer checking RTO endorsements until the final year of the loan.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'Motor Vehicles Hypothecation & Credit Controls',
      debriefExplanation:
        'Without RTO Form-34 hypothecation stamped on the RC, a borrower can fraudulently transfer title to a third party — leaving the NBFC with zero enforceable collateral!',
      hints: {
        level1: 'What happens if a borrower sells a financed truck whose RC shows NO hypothecation lien?',
        level2: 'The NBFC loses perfected security over ₹24.00 L!',
        level3: 'Flag as security perfection breach, demand Form-34 filing, and elevate credit review.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — VP Operations Downplays Unvalued Yard Stock',
      context:
        'VP Operations claims the 11 repossessed trucks/loaders (₹48.00 L book) "always fetch book value at auction, so no appraisal is needed."',
      dialogue: [
        {
          speaker: 'VP Operations',
          role: 'Bhopal Recovery Yard',
          statement:
            'We parked those 9 trucks and 2 loaders right after repossession — commercial vehicles hold value! Why waste money on an independent valuer?',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Insist on independent NRV appraisal and physical inspection in Stage 3 — vehicles parked 8–18 months outdoors with flat tyres & missing parts face severe obsolescence/depreciation risk and cannot stay blindly at ₹48.00 L book!',
        },
        {
          id: 'opt-a',
          text: 'Accept management’s oral assurance of full auction recovery.',
        },
        {
          id: 'opt-b',
          text: 'Verify only that keys are in the yard locker.',
        },
        {
          id: 'opt-d',
          text: 'Depreciate them flatly by 1% and close the file.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'SA 500 / Lower of Cost or NRV & Asset Impairment',
      debriefExplanation:
        'Oral assurances never substitute for sufficient appropriate audit evidence (SA 500)! Aged outdoor repossessed assets MUST be independently appraised for NRV.',
      hints: {
        level1: 'Does an oral claim that parked trucks "hold value" satisfy SA 500?',
        level2: 'No — flat tyres & 8–18 months outdoor storage demand independent NRV valuation!',
        level3: 'Mandate Stage 3 physical inspection + independent valuer NRV report.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — PBC 50/50, RTO Lien Gap & Carry-Over Risks',
      prompt:
        'Draft a concise Stage 1 planning memo summarizing: (1) Draft TB (₹1,500 L) & Draft Profit (₹75.00 L); (2) RBI 50/50 PBC test (58.65% assets, 65.31% income) & NBFC-ICC reporting scope; (3) Hidden Issue 1 — 2 HP trucks lacking RTO Form-34 lien (₹24.00 L); and (4) Red flags triggering Stage 2 (HP SoD / Lease Equalisation) and Stage 3 (₹48 L yard NRV appraisal).',
      guidanceNote:
        'Cite exact figures (₹1,500 L, ₹75 L, 58.65%, 65.31%, ₹24 L, ₹48 L) & mark RBI rules.',
      recommendedWords: '140–210 words',
      minWordCount: 98,
      modelAnswer: [
        'STAGE 1 PLANNING MEMO — VINDHYA WHEELS & EQUIPMENT FINANCE LTD. (FY 2025–26)',
        '1. Financial Baseline: Balanced Draft TB totals ₹1,500.00 L (Dr. = Cr.), showing Draft Income ₹245.00 L (₹160 HP + ₹85 Lease) less Expenses ₹170.00 L = Draft Profit ₹75.00 L.',
        '2. NBFC Regulatory Status: 50/50 PBC passed — HP Financial Assets = 58.65% (₹780/₹1,330 L) and Financial Income = 65.31% (₹160/₹245 L). Full NBFC-ICC audit scope applies: Sch. III Div. III, CARO 2020 cl. (xvi), RBI SBR/IRAC norms, Sec. 45-IC reserve, and separate RBI NBFC Auditor’s Report.',
        '3. Stage 1 Finding (RTO Lien Gap): Two tipper trucks (HP-408 & HP-411, ₹24.00 L) lack RTO Form-34 hypothecation endorsements — demand immediate perfection. Clean ERP licence ₹1.85 L verified.',
        '4. Stage 2–3 Scope: Test straight-line HP income loading vs SoD, step-down crane leases under AS 19, ₹120 L >90 DPD accounts, and obtain independent NRV valuation of ₹48.00 L aged yard stock (8–18 months outdoors).',
      ],
      keyTerms: [
        { term: '75.00', aliases: ['1500', '1,500', 'Draft'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '65.31', aliases: ['58.65', '50/50', 'PBC'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Form-34', aliases: ['24.00', 'RTO', 'lien'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['48.00', 'NRV', 'CARO'], rubricPointId: 'r-01', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'TB, Profit & 50/50 PBC Ratios',
          detail: 'States ₹1,500 L TB, ₹75 L Draft Profit, 58.65% assets, 65.31% income.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'RTO Form-34 Lien Gap',
          detail: 'Flags ₹24 L unperfected tipper truck liens & control remediation.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Stage 2–3 Progressive Scope',
          detail: 'Links straight-line HP, step-down leases & ₹48 L yard stock to Stages 2–3.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Open with ₹1,500 L TB, ₹75 L Draft Profit, and PBC 58.65% / 65.31%.',
        level2: 'Highlight ₹24 L missing Form-34 liens and clean ₹1.85 L ERP invoice.',
        level3: 'Set Stage 2–3 tests: SoD HP income, AS 19 lease equalisation, and ₹48 L NRV appraisal.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect PBC 50/50 Calculation, HP RTO Lien File, and Annual ERP Subscription.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'PBC 50/50 Working (EX-03)',
        description: 'Check HP assets & income shares vs 50% threshold',
        recordedAmountLabel: '58.65% / 65.31%',
        vouchingResult: 'PASS: NBFC-ICC regulatory & CARO cl. (xvi) duties confirmed!',
        linkedExhibitId: 's1-ex-03',
        hasException: false,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'HP Lien & Yard Walk-Through (EX-04)',
        description: 'Verify RTO Form-34 & physical age of 11 repossessed units',
        recordedAmountLabel: '₹24 L + ₹48 L Flag',
        vouchingResult: 'EXCEPTION: 2 RCs missing Form-34; 11 yard units unvalued 8–18m!',
        linkedExhibitId: 's1-ex-04',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'ERP Software Bill (EX-06)',
        description: 'Annual FinCore loan-software subscription invoice',
        recordedAmountLabel: '₹1.85 L Valid',
        vouchingResult: 'Clean comparator: NEFT & GST invoice verified.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Finding — Unperfected RTO Liens & Aged Repossessed Yard',
        prompt: 'Record Condition, Criteria & Effect carrying into Stages 2–3.',
        modelCondition: '2 HP trucks (₹24 L) lack RTO Form-34 lien; 11 yard units (₹48 L) unvalued 8–18m.',
        modelCriteria: 'RBI NBFC SBR/IRAC, Motor Vehicles perfection & SA 500.',
        modelEffect: 'Title-loss risk + triggers Stage 2 income check & Stage 3 NRV appraisal!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'NBFC Status Confirmed (50/50 PBC Test)',
      summary: 'Verified HP assets (58.65%) & financial income (65.31%) exceed 50%, locking NBFC-ICC audit scope.',
      provingExhibitIds: ['s1-ex-01', 's1-ex-03'],
      standardReference: 'RBI SBR & CARO 2020 cl. (xvi)',
      detectionCalculationIds: ['s1-calc-01', 's1-calc-02'],
      detectionDecisionIds: ['s1-dec-01'],
      detectionSampleIds: ['s1-smp-01'],
    },
    {
      id: 's1-iss-02',
      title: 'Missing RTO Form-34 Liens & Aged Yard Warning',
      summary: 'Flagged ₹24 L unperfected tipper truck liens and seeded Stage 3 appraisal of ₹48 L repossessed stock.',
      provingExhibitIds: ['s1-ex-04', 's1-ex-05'],
      standardReference: 'Security Perfection & SA 500',
      detectionCalculationIds: [],
      detectionDecisionIds: ['s1-dec-02', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why must an NBFC satisfy BOTH the Financial Assets > 50% AND Financial Income > 50% criteria?',
      standardReference: 'RBI 50/50 Principal Business Criteria',
      suggestedAnswer:
        'RBI defines an entity’s principal business as financial activity ONLY when both financial assets exceed 50% of total assets AND financial income exceeds 50% of gross income — determining mandatory CoR & NBFC regulation.',
    },
    {
      id: 's1-fu-02',
      question: 'How does a missing RTO Form-34 hypothecation endorsement affect audit risk even on a currently performing HP loan?',
      standardReference: 'Credit Risk & Recoverability',
      suggestedAnswer:
        'A performing borrower can still sell the unencumbered vehicle legally to an innocent buyer, wiping out collateral protection and turning a secured HP facility into an unsecured recovery risk.',
    },
  ],
};
