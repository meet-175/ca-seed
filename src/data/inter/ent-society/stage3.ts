import type { InterCaseDefinition } from '../types';
import { ENT_SOCIETY_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_SOCIETY_STAGE_3: InterCaseDefinition = {
  id: 'ent-society-stage-3',
  clientId: 'ent-society',
  caseCode: 'ENT-SOCIETY-S3',
  mode: 'inter',
  title: 'Stage 3: Restricted Funds & Fixed Assets',
  subtitle:
    '₹44 L Restricted Fund vs ₹26 L FDs (₹18 L Shortfall!) & ₹3 L Missing Sound Board → Adjusted Surplus ₹19.00 L',
  auditType:
    'Registered Society Complete Audit (Stage 3 of 4) — Navrang Cultural & Literary Society (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Restricted Fund Earmarking & PPE Checks',
      penaltyPoints: 3,
      summary:
        'A Restricted Fund on the Balance Sheet must be backed by ring-fenced FDs/cash — otherwise the Society is quietly spending donor/govt grant money on routine bills. And missing assets must be written off immediately!',
      keyPoints: [
        'Stage 2 Ripple (EX-02): Reclassifying ₹8 L grant raised True Restricted Fund to ₹44.00 L vs ₹26.00 L FDs → ₹18.00 L diversion shortfall!',
        'Missing PPE (EX-03): Sound Board #EQ-04 (₹3.00 L WDV) scrapped/missing without Bye-Law 21 approval or insurance claim → write off ₹3.00 L (PPE ₹92 → ₹89 L)!',
        'Adjusted Surplus Bridge: Draft ₹30.00 L − ₹8.00 L deferred grant − ₹3.00 L PPE loss = ₹19.00 Lakhs!',
      ],
      references: [
        'Bye-Law 16 (Restricted Funds) · Bye-Law 21 (Fixed Assets)',
        'AS 10 (PPE Derecognition) & SA 501',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore clean library check (EX-04) and trophy polish (EX-06). Focus on EX-01, EX-02, EX-03 & EX-05.',
        level2: 'Spot ₹44.00 L vs ₹26.00 L FD shortfall (₹18 L) and the missing ₹3.00 L Yamaha sound board!',
        level3: 'Flag EX-01, EX-02, EX-03 & EX-05; leave EX-04 and EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract earmarked Restricted Bank FDs (₹26.00 L) from True Restricted Archive Fund (₹44.00 L).',
        level2: '44.00 − 26.00.',
        level3: 'Restricted Fund vs FD Shortfall = 18.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract BOTH ₹8.00 L deferred grant (S2) and ₹3.00 L missing sound-board loss (S3) from Draft Surplus (₹30.00 L).',
        level2: '30.00 − 8.00 − 3.00 (or 142.00 − 123.00).',
        level3: 'Final Adjusted Surplus = 19.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Should you keep a non-existent ₹3.00 L sound board in PPE because "maybe we’ll find it next year"?',
        level2: 'Check whether General Bank (₹28.00 L) lets the Society immediately restore the ₹18.00 L Restricted FD!',
        level3: 'Write off ₹3.00 L now AND require immediate transfer of ₹18.00 L from General Bank to Restricted Fund FD.',
      },
      'written-report': {
        level1: 'Show ₹44 L fund vs ₹26 L FDs (₹18 L gap) and note ₹28 L General Bank can immediately replenish it!',
        level2: 'Show ₹3.00 L sound-board write-off (PPE ₹92 → ₹89 L) and bridge Surplus ₹30 − ₹8 − ₹3 = ₹19.00 L.',
        level3: 'Note clean library verification (28,450 books) and Bye-Law 16/21 breaches.',
      },
    },
  },

  briefing: {
    clientName: 'Navrang Cultural & Literary Society',
    entityProfile: 'Stage 3 — Restricted Funds & Physical Asset Verification (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Funds & Fixed Assets',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Bye-Law 16 (Restricted Funds) · Bye-Law 21 (PPE)',
      'AS 10 (PPE Derecognition) & SA 501',
      'ICAI NPO Technical Guide',
    ],
    background: [
      'Stage 2’s ₹8.00 L grant reclassification pushed the True Restricted Archive Digitisation Fund to ₹44.00 L — directly amplifying Stage 3’s FD check: ONLY ₹26.00 L sits in ring-fenced Bank FDs, leaving an ₹18.00 L un-earmarked shortfall!',
      'Meanwhile, physical verification of PPE under Bye-Law 21 confirms a missing/damaged Digital Sound Board (₹3.00 L WDV) discarded informally with zero Committee approval or insurance claim — while 28,450 library books verify cleanly.',
      'Quantify the ₹18.00 L Restricted Fund gap, write off ₹3.00 L PPE, and lock Adjusted Surplus at ₹19.00 L ahead of Stage 4’s Committee Letter & Report.',
    ],
    objectives: [
      'Reconcile True Restricted Fund (₹44.00 L) vs Earmarked FDs (₹26.00 L) → ₹18.00 L shortfall.',
      'Check General Bank liquidity (₹28.00 L) to recommend immediate replenishment of ₹18.00 L FD.',
      'Write off ₹3.00 L missing sound board (PPE ₹92 → ₹89 L; Bye-Law 21 breach) & confirm clean library books.',
      'Compute Final Adjusted Surplus (₹19.00 L) bridging into Stage 4’s ₹157.00 L Adjusted BS.',
    ],
    financialSnapshot: [
      { label: 'True Restricted Fund', value: '₹44.00 Lakhs', sublabel: '₹36 L books + ₹8 L S2 grant' },
      { label: 'Fund vs FD Shortfall', value: '₹18.00 Lakhs', sublabel: '₹44 L − ₹26 L FDs (Bye-Law 16!)' },
      { label: 'Missing Sound Board', value: '−₹3.00 Lakhs', sublabel: 'PPE ₹92 L → ₹89 L' },
      { label: 'Adjusted Surplus', value: '₹19.00 Lakhs', sublabel: '30 − 8 − 3 = ₹19.00 L' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Sanjay Patwardhan: "Notice how Stage 2 turned a ₹10 L FD gap into an ₹18 L breach! Thankfully General Bank holds ₹28 L, so our Committee Letter can demand an instant ₹18 L ring-fenced FD transfer — while writing off the ₹3 L sound board today."',
  },

  exhibits: ENT_SOCIETY_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'True Restricted Fund vs Earmarked FD Shortfall (₹ Lakhs)',
      prompt:
        'Using EX-02, calculate the un-earmarked shortfall between True Restricted Archive Fund (₹36.00 L + ₹8.00 L deferred in Stage 2 = ₹44.00 L) and Verified Restricted Bank FDs (₹26.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 18.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 18.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-02'],
      solutionSteps:
        'True Restricted Archive Fund = ₹36.00 + ₹8.00 = ₹44.00 L. Earmarked Restricted Bank FDs = ₹26.00 L. Shortfall (Diverted into general cash/ops) = ₹44.00 − ₹26.00 = ₹18.00 Lakhs!',
      hints: {
        level1: 'Remember to INCLUDE the ₹8.00 L Phase-2 grant deferred in Stage 2 (total fund ₹44.00 L).',
        level2: '44.00 − 26.00.',
        level3: 'Restricted Fund vs FD Shortfall = 18.00 ₹ Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Final Adjusted Surplus (After Stage 2 & Stage 3 Adjustments)',
      prompt:
        'Calculate the Final Adjusted Surplus: Draft Surplus (₹30.00 L) minus Stage 2 Restricted Grant deferred (₹8.00 L) minus Stage 3 Missing Sound Board write-off (₹3.00 L), in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 19.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 19.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-02', 's3-ex-03'],
      solutionSteps:
        'Revised Income = ₹142.00 L (₹150 − ₹8). Adjusted Expenses = ₹123.00 L (₹120 + ₹3 sound-board loss). Final Adjusted Surplus = ₹142.00 − ₹123.00 = ₹19.00 Lakhs (General Fund = ₹82 + ₹19 = ₹101.00 L; Total BS = ₹157.00 L).',
      hints: {
        level1: 'Start at Post-S2 Surplus (₹22.00 L) and subtract the ₹3.00 L missing sound-board write-off.',
        level2: '30.00 − 8.00 − 3.00.',
        level3: 'Final Adjusted Surplus = 19.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: '₹18.00 L Restricted Archive Fund Shortfall (EX-02)',
      context:
        'True Restricted Archive Fund is ₹44.00 L while earmarked FDs total only ₹26.00 L — even though General Bank holds ₹28.00 L.',
      prompt: 'How must this Bye-Law 16 breach be handled?',
      options: [
        {
          id: 'opt-a',
          text: 'Disclose the ₹18.00 L earmarking breach prominently in the Report & Committee Letter, and recommend immediately transferring ₹18.00 L from General Bank (₹28.00 L) into a ring-fenced Archive Digitisation FD.',
        },
        {
          id: 'opt-b',
          text: 'Ignore it because General Bank (₹28.00 L) happens to be higher than ₹18.00 L.',
        },
        {
          id: 'opt-c',
          text: 'Reduce Restricted Archive Fund on the Balance Sheet down to ₹26.00 L silently.',
        },
        {
          id: 'opt-d',
          text: 'Transfer ₹18.00 L out of General Fund Opening Balance without documenting the breach.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-01', 's3-ex-02', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Bye-Law 16 Ring-Fencing & Grant Conditions',
      debriefExplanation:
        'Having cash inside a general operating account does NOT satisfy a ring-fenced Restricted Fund mandate — it can easily be spent on festivals! Disclose the breach and mandate immediate FD creation.',
      hints: {
        level1: 'Does keeping money in a general current account satisfy Bye-Law 16’s dedicated FD requirement?',
        level2: 'Verify General Bank holds ₹28.00 L — enough to fix it immediately once flagged!',
        level3: 'Disclose the ₹18.00 L breach and mandate immediate ring-fenced FD replenishment.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: 'Missing / Damaged Sound Board #EQ-04 (₹3.00 L WDV) (EX-03)',
      context:
        'Physical verification confirms #EQ-04 is missing after the festival — scrapped informally with zero Bye-Law 21 Committee approval, zero insurance claim, and still sitting inside PPE (₹92.00 L).',
      prompt: 'What accounting & governance action is required?',
      options: [
        {
          id: 'opt-c',
          text: 'Write off ₹3.00 L immediately (PPE ₹92 → ₹89.00 L; Exp +₹3.00 L → Adjusted Surplus ₹19.00 L) under AS 10, AND report the missing Bye-Law 21 approval & lack of insurance claim in the Committee Letter.',
        },
        {
          id: 'opt-a',
          text: 'Leave ₹3.00 L inside PPE until next year’s AGM discusses it.',
        },
        {
          id: 'opt-b',
          text: 'Offset ₹3.00 L directly against Restricted Archive Digitisation Fund.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify the missing sound board as Membership Dues Receivable.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'AS 10 Derecognition & Bye-Law 21',
      debriefExplanation:
        'Under AS 10, non-existent/scrapped assets cannot remain on the Balance Sheet! Write off ₹3.00 L cleanly and escalate the control failure (no Committee disposal approval, no insurance claim).',
      hints: {
        level1: 'Can a discarded sound board that no longer exists stay inside Fixed Assets?',
        level2: 'Check both the accounting write-off (AS 10) AND the Bye-Law 21 governance violation.',
        level3: 'Write off ₹3.00 L now (PPE → ₹89 L; Surplus → ₹19 L) and report in Committee Letter.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Caretaker Says "Skip Mentioning the Sound Board, It Was Old" (EX-03)',
      context:
        'Staff ask you to skip the missing ₹3.00 L sound board because "it was already depreciated partly and we bought new mics."',
      dialogue: [
        {
          speaker: 'Hon. Treasurer',
          role: 'Navrang Cultural Society',
          statement:
            'It was only ₹3.00 L left in WDV! Leave it in PPE and let us depreciate it quietly over the next 3 years — no need to upset the AGM.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Decline: ₹3.00 L represents 13.6% of Post-S2 Surplus (₹22 L) — retaining a missing asset overstates PPE & Surplus and hides a Bye-Law 21 control breach. Derecognise now!',
        },
        {
          id: 'opt-a',
          text: 'Agree to leave it in PPE and depreciate it slowly.',
        },
        {
          id: 'opt-c',
          text: 'Charge ₹3.00 L quietly against Library Books catalogue value.',
        },
        {
          id: 'opt-d',
          text: 'Ask the caretaker to pay ₹3.00 L off-the-books without informing the Committee.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'SA 320 Materiality & AS 10',
      debriefExplanation:
        '₹3.00 L is 13.6% of Post-S2 Surplus and signals a physical-custody & insurance-claim failure — depreciating a ghost asset is a clear misstatement!',
      hints: {
        level1: 'Compare ₹3.00 L to ₹22.00 L Post-S2 Surplus — is 13.6% immaterial?',
        level2: 'Think of true & fair view on Fixed Assets.',
        level3: 'Decline and derecognise ₹3.00 L immediately.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Audit Note — Restricted Fund Shortfall & PPE Write-Off',
      prompt:
        'Draft a concise Stage 3 Audit Note covering: (1) True Restricted Fund (₹44.00 L) vs earmarked FDs (₹26.00 L) → ₹18.00 L shortfall (plus ₹28.00 L General Bank liquidity cure); (2) Missing Sound Board #EQ-04 write-off (₹3.00 L; PPE ₹92 → ₹89.00 L; Bye-Law 21 & insurance breach); (3) Clean library verification (28,450 books); and (4) Surplus bridge (₹30 − ₹8 − ₹3 = ₹19.00 L).',
      guidanceNote:
        'Cite exact figures (₹44 L, ₹26 L, ₹18 L, ₹28 L, ₹3 L, ₹89 L, ₹19 L) and mark Bye-Law/NPO Guide rules.',
      recommendedWords: '150–220 words',
      minWordCount: 91,
      modelAnswer: [
        'STAGE 3 AUDIT NOTE — RESTRICTED FUNDS & FIXED ASSETS',
        '1. Restricted Fund Earmarking Breach (EX-02): Including Stage 2’s ₹8.00 L deferred grant, True Restricted Archive Fund = ₹44.00 L vs ₹26.00 L earmarked FDs → ₹18.00 L un-earmarked shortfall (breaching Bye-Law 16 & grant conditions). General Bank holds ₹28.00 L — recommend immediate transfer of ₹18.00 L to a dedicated Restricted FD.',
        '2. Missing Asset Write-Off (EX-03): Acoustic Sound Board #EQ-04 (WDV ₹3.00 L) discarded informally post-festival with zero Bye-Law 21 approval or insurance claim. Under AS 10, write off ₹3.00 L (PPE ₹92.00 L → ₹89.00 L; Exp ₹120.00 L → ₹123.00 L).',
        '3. Clean Library & Surplus Bridge: 28,450 library books verified cleanly (0.18% normal wear). Final Adjusted Surplus = ₹30.00 − ₹8.00 − ₹3.00 = ₹19.00 L (General Fund ₹101.00 L; Adjusted BS ₹157.00 L).',
      ],
      keyTerms: [
        { term: '18.00', aliases: ['44.00', '26.00', 'Bye-Law 16'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '3.00', aliases: ['89.00', 'sound board', 'Bye-Law 21'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '19.00', aliases: ['101.00', '157.00'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '28.00', aliases: ['28,450', 'VERIFY', 'AS 10'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: '₹18.00 L Restricted Fund Shortfall & Cure',
          detail: 'Bridges ₹36 + ₹8 = ₹44 L vs ₹26 L FDs (₹18 L gap) and notes ₹28 L General Bank replenishment.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: '₹3.00 L Missing Sound Board Write-Off',
          detail: 'Derecognises #EQ-04 (PPE → ₹89 L) citing AS 10, Bye-Law 21 & missing insurance claim.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Clean Library Check & ₹19.00 L Surplus Bridge',
          detail: 'Notes 28,450 verified books and calculates ₹30 − ₹8 − ₹3 = ₹19.00 L Adjusted Surplus.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'State ₹44 L − ₹26 L = ₹18 L FD gap, ₹3 L sound-board write-off (PPE → ₹89 L), and ₹19 L Surplus.',
        level2: 'Mention ₹28.00 L General Bank liquidity and clean 28,450 library books.',
        level3: 'Cite Bye-Law 16, Bye-Law 21, AS 10 &.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Restricted Fund FD Bridge, Physical Asset Memo, Library Summary, and Trophy Polish Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'Restricted Fund vs FDs (EX-02)',
        description: '₹44.00 L True Restricted Fund vs ₹26.00 L verified FDs',
        recordedAmountLabel: '₹18.00 L Gap',
        vouchingResult: 'BYE-LAW 16 BREACH: Un-earmarked shortfall — replenish from ₹28 L General Bank!',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Digital Sound Board #EQ-04 (EX-03)',
        description: 'Missing post-festival; informally scrapped without approval/insurance',
        recordedAmountLabel: '₹3.00 L WDV',
        vouchingResult: 'PPE & BYE-LAW 21 EXCEPTION: Write off ₹3.00 L (PPE → ₹89 L; Surplus → ₹19 L)!',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'Library Catalogue Check (EX-04)',
        description: 'Physical count of 28,450 books vs Accession Register',
        recordedAmountLabel: '0.18% Wear',
        vouchingResult: 'Clean comparator: Normal shelf wear; asset verified.',
        linkedExhibitId: 's3-ex-04',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — ₹18 L FD Gap & ₹3 L Missing Sound Board',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 4.',
        modelCondition: 'True Restricted Fund ₹44 L vs ₹26 L FDs (₹18 L shortfall); missing #EQ-04 sound board (₹3 L WDV).',
        modelCriteria: 'Bye-Law 16, Bye-Law 21 & AS 10.',
        modelEffect: 'PPE → ₹89 L, Adjusted Surplus → ₹19 L, General Fund → ₹101 L, Adjusted BS → ₹157 L.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: '₹18.00 L Restricted Fund vs FD Shortfall (EX-02)',
      summary: 'Carried Stage 2’s ₹8 L grant into True Fund (₹44 L), proving ₹18 L un-earmarked shortfall vs ₹26 L FDs.',
      provingExhibitIds: ['s3-ex-01', 's3-ex-02'],
      standardReference: 'Bye-Law 16',
      detectionCalculationIds: ['s3-calc-01'],
      detectionDecisionIds: ['s3-dec-01'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: '₹3.00 L Missing Sound Board Write-Off (EX-03)',
      summary: 'Derecognised ghost PPE (₹92 → ₹89 L) and locked Final Adjusted Surplus at ₹19.00 L.',
      provingExhibitIds: ['s3-ex-03', 's3-ex-05'],
      standardReference: 'Bye-Law 21 & AS 10',
      detectionCalculationIds: ['s3-calc-02'],
      detectionDecisionIds: ['s3-dec-02', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why is it NOT enough for a Society to simply have cash in its General Current Account exceeding its unspent Restricted Fund balance?',
      standardReference: 'Bye-Law 16 & Restricted Fund Controls',
      suggestedAnswer:
        'Commingled cash gets spent on routine salaries and festivals, leaving the Society unable to meet grant commitments or refund conditions. Dedicated FDs enforce physical and legal ring-fencing.',
    },
    {
      id: 's3-fu-02',
      question: 'What control steps should accompany the disposal or scrapping of society equipment?',
      standardReference: 'Bye-Law 21 & Fixed Asset Controls',
      suggestedAnswer:
        'Prior technical condemnation certificate, Managing Committee disposal resolution, insurance claim assessment (if damaged/stolen), competitive scrap quotes, and formal removal from the Fixed Asset Register.',
    },
  ],
};
