import type { InterCaseDefinition } from '../types';
import { ENT_HP_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_HP_STAGE_3: InterCaseDefinition = {
  id: 'ent-hp-stage-3',
  clientId: 'ent-hp',
  caseCode: 'ENT-HP-S3',
  mode: 'inter',
  title: 'Stage 3: Repossessed Assets, Overdues & NPA Provisions',
  subtitle:
    'CORE TWIST: Repossessed Yard Overvalued ₹19.00 L · ₹120 L NPA (>90 DPD) → Final Adjusted Profit Collapses to ₹7.00 L!',
  auditType:
    'Hire Purchase & Leasing Company Complete Audit (Stage 3 of 4) — NBFC-ICC (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Repossessed NRV & RBI IRAC NPA Norms',
      penaltyPoints: 3,
      summary:
        'Unvalued repossessed assets and accrued interest on bounced EMIs are the #1 hidden profit inflators inside HP/NBFC lenders!',
      keyPoints: [
        'CORE TWIST (EX-02): Book ₹48.00 L − NRV ₹29.00 L (₹31 L gross auction − ₹2 L selling costs) = ₹19.00 L impairment loss!',
        'IRAC / NPA (EX-03): ₹120.00 L >90 DPD fleet → Reverse ₹9.00 L unrealised interest (HP Stock ₹780 → ₹771 L) + 10% Sub-Standard provision ₹12.00 L!',
        'P&L Collapse (EX-04): Draft ₹75 − ₹18 − ₹10 − ₹19 − ₹9 − ₹12 = Final Adjusted PBT ₹7.00 L!',
      ],
      references: [
        'RBI IRAC / SBR Master Direction 2023',
        'Lower of Cost or NRV (Selling Costs Deducted)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹18.40 L NACH batch (EX-06). Focus on Valuer Report (EX-02), NPA Schedule (EX-03), and P&L Bridge (EX-04).',
        level2: 'Spot ₹19.00 L repo overvaluation, ₹9.00 L interest reversal, ₹12.00 L NPA provision → ₹7.00 L PBT!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract Net Realisable Value (₹29.00 L) from Book Value (₹48.00 L) in EX-02.',
        level2: '48.00 − 29.00.',
        level3: 'Repossessed Assets Write-Down = 19.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Deduct ALL Stage 2 & 3 hits from Draft Profit (₹75.00 L) in EX-04.',
        level2: '75.00 − 18.00 − 10.00 − 19.00 − 9.00 − 12.00.',
        level3: 'Final Adjusted Profit (PBT) = 7.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can the lender value rusted trucks at ₹31.00 L gross auction price without deducting ₹2.00 L towing/auction costs?',
        level2: 'NO — NRV strictly equals estimated selling price LESS direct costs to sell (₹29.00 L)!',
        level3: 'Enforce full ₹19.00 L write-down, ₹9.00 L NPA interest reversal, and ₹12.00 L provision!',
      },
      'written-report': {
        level1: 'Cite ₹19.00 L repo write-down (₹48 → ₹29 L NRV), ₹9 L NPA int. reversal & ₹12 L Sub-Standard provision.',
        level2: 'Reconcile Draft ₹75.00 L − ₹68.00 L = ₹7.00 L Final Adjusted PBT (₹208 L − ₹201 L).',
        level3: 'Hand over exact adjusted figures to Stage 4’s ₹1,302.00 L Adjusted Balance Sheet!',
      },
    },
  },

  briefing: {
    clientName: 'Vindhya Wheels & Equipment Finance Ltd.',
    entityProfile: 'Stage 3 — Repossessed Yard NRV, Overdue NPAs & IRAC Provisions (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Valuation & Credit Impairment Audit',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'RBI IRAC / SBR Master Direction 2023',
      'Lower of Cost or NRV Valuation',
      'SA 500 & SA 540 (Accounting Estimates)',
    ],
    background: [
      'Your insistence on an independent valuer in Stage 1 uncovers the core twist: the 11 repossessed trucks & loaders carried at ₹48.00 L have a Net Realisable Value of ONLY ₹29.00 L (₹31.00 L gross auction minus ₹2.00 L selling/towing costs) — ₹19.00 L pure overvaluation!',
      'Simultaneously, RBI IRAC testing on the ₹120.00 L >90 DPD fleet forces ₹9.00 L unrealised interest reversal and ₹12.00 L Sub-Standard provision (10%).',
      'Together, Stage 2–3 adjustments slash ₹75.00 L Draft Profit by ₹68.00 L down to just ₹7.00 L!',
    ],
    objectives: [
      'Compute Repossessed Assets Write-Down = ₹19.00 L (₹48.00 − ₹29.00 L).',
      'Compute Final Adjusted Profit (PBT) = ₹7.00 L (₹208 − ₹201 L).',
      'Verify Adjusted HP Stock = ₹771.00 L (gross of ₹12 L provision) & True HP Income = ₹133.00 L.',
      'Carry exact balances into Stage 4’s ₹1,302.00 L Adjusted Balance Sheet.',
    ],
    financialSnapshot: [
      { label: 'Repo Write-Down', value: '₹19.00 Lakhs', sublabel: 'Book ₹48 L → NRV ₹29 L!' },
      { label: 'NPA Int. Reversal', value: '₹9.00 Lakhs', sublabel: 'On ₹120 L >90 DPD fleet!' },
      { label: 'NPA Provision (10%)', value: '₹12.00 Lakhs', sublabel: 'Sub-Standard' },
      { label: 'Final Adj. PBT', value: '₹7.00 Lakhs', sublabel: 'Down from ₹75.00 L Draft!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Kavita Rao: "₹75 L profit collapsing to ₹7 L — that is a 90.7% wipeout! Double-check every single rupee of your ₹208 − ₹201 = ₹7 L bridge before walking into Stage 4!"',
  },

  exhibits: ENT_HP_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Repossessed Assets Impairment Write-Down (₹ Lakhs)',
      prompt:
        'Using EX-02, calculate the mandatory write-down on repossessed assets (Book Value ₹48.00 L minus Net Realisable Value ₹29.00 L after ₹2.00 L selling/towing costs) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 19.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 19.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-02'],
      solutionSteps:
        'Gross Auction Estimate ₹31.00 L − Direct Auction & Towing Costs ₹2.00 L = ₹29.00 L Net Realisable Value (NRV). Write-Down = Book ₹48.00 L − NRV ₹29.00 L = ₹19.00 Lakhs!',
      hints: {
        level1: 'Subtract Net NRV (₹29.00 L) from Book Value (₹48.00 L).',
        level2: '48.00 − 29.00.',
        level3: 'Repossessed Assets Write-Down = 19.00 ₹ Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Final Adjusted Profit Before Tax — PBT (₹ Lakhs)',
      prompt:
        'Using EX-04, calculate Final Adjusted Profit Before Tax (Draft ₹75.00 L minus all Stage 2 & Stage 3 adjustments: ₹18 L + ₹10 L + ₹19 L + ₹9 L + ₹12 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 7.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 7.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-04'],
      solutionSteps:
        'Draft PBT ₹75.00 L − ₹18.00 L (HP SoD) − ₹10.00 L (Lease Eq.) − ₹19.00 L (Repo NRV) − ₹9.00 L (NPA Int.) − ₹12.00 L (NPA Prov.) = ₹7.00 Lakhs! Check: (₹133 HP + ₹75 Lease) − (₹125 OpEx + ₹45 Int. + ₹19 Repo + ₹12 Prov.) = ₹208 − ₹201 = ₹7.00 L.',
      hints: {
        level1: 'Subtract ₹68.00 L total adjustments from ₹75.00 L Draft Profit.',
        level2: '75.00 − (18 + 10 + 19 + 9 + 12).',
        level3: 'Final Adjusted Profit (PBT) = 7.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: '₹48.00 L Repossessed Assets Overvaluation — Core Twist (EX-02)',
      context:
        'IBBI valuer finds gross auction value of ₹31.00 L less ₹2.00 L selling/towing costs = ₹29.00 L NRV against ₹48.00 L carrying book value.',
      prompt: 'What balance-sheet and P&L adjustment is required?',
      options: [
        {
          id: 'opt-b',
          text: 'Write down Repossessed Assets Stock from ₹48.00 L to ₹29.00 L NRV (Dr. Impairment Loss ₹19.00 L / Cr. Repossessed Assets ₹19.00 L) — selling/towing costs MUST be deducted when arriving at NRV!',
        },
        {
          id: 'opt-a',
          text: 'Write down only ₹17.00 L using gross auction price (₹31.00 L).',
        },
        {
          id: 'opt-c',
          text: 'Keep ₹48.00 L until the trucks are actually sold at auction.',
        },
        {
          id: 'opt-d',
          text: 'Capitalise the ₹2.00 L towing estimate into asset cost (₹50 L).',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Lower of Cost or NRV & SA 540',
      debriefExplanation:
        'Net Realisable Value ALWAYS deducts direct estimated costs necessary to make the sale (₹2.00 L towing/auction fees) — yielding ₹29.00 L NRV and a ₹19.00 L loss!',
      hints: {
        level1: 'Does NRV equal Gross Auction Price (₹31 L) or Net after ₹2 L selling costs (₹29 L)?',
        level2: '₹31.00 − ₹2.00 = ₹29.00 L NRV → Write-down = ₹48.00 − ₹29.00 = ₹19.00 L!',
        level3: 'Write down all ₹19.00 L so yard stock stands cleanly at ₹29.00 L NRV.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: '₹120.00 L >90 DPD NPA Accounts — Interest & Provision (EX-03)',
      context:
        'Four commercial fleet borrowers (₹120.00 L) are 124–245 days overdue with ₹9.00 L unrealised interest accrued inside HP Income.',
      prompt: 'What IRAC entries are mandatory?',
      options: [
        {
          id: 'opt-a',
          text: 'BOTH: (1) Reverse ₹9.00 L unrealised interest (Dr. HP Income / Cr. HP Stock ₹9.00 L → ₹771.00 L gross stock, ₹133.00 L true HP income); AND (2) Book 10% Sub-Standard NPA Provision = ₹12.00 L!',
        },
        {
          id: 'opt-b',
          text: 'Book 10% provision (₹12 L) but keep ₹9 L accrued interest inside income.',
        },
        {
          id: 'opt-c',
          text: 'Classify only the 245-day account (₹45 L) as NPA.',
        },
        {
          id: 'opt-d',
          text: 'Apply 0.25% Standard Asset provision only.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'RBI IRAC Norms (SBR Master Direction)',
      debriefExplanation:
        'All four accounts exceed 90 DPD (124–245 days)! Both unrealised income reversal (₹9.00 L) AND Sub-Standard provisioning (₹12.00 L) are compulsory under RBI IRAC norms.',
      hints: {
        level1: 'Check the DPD column in EX-03: are all 4 accounts above 90 days?',
        level2: 'Yes (124 to 245 days) — reverse ₹9 L interest AND provide 10% (₹12 L)!',
        level3: 'Post BOTH ₹9.00 L interest reversal and ₹12.00 L NPA provision.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Recovery Head Demands Ignoring ₹2 L Towing Costs & 180-DPD Claim',
      context:
        'Recovery Head argues that auction fees "haven’t been spent yet" and claims NBFCs only use 180 DPD rather than 90 DPD.',
      dialogue: [
        {
          speaker: 'Recovery Head',
          role: 'Bhopal Yard & Collections',
          statement:
            'Don’t deduct ₹2 L auction fees before auction! And under old Base-Layer rules, HP-342 (152 days) and HP-359 (124 days) aren’t even NPA — only 180+ days count!',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-d',
          text: 'Stand firm — deduct direct selling costs to arrive at true NRV (₹29.00 L → ₹19.00 L loss), apply the FY 2025–26 90+ DPD phased SBR norm, and record the full ₹9.00 L reversal + ₹12.00 L provision (Final PBT = ₹7.00 L)!',
        },
        {
          id: 'opt-a',
          text: 'Remove ₹2 L towing cost and treat only 180+ DPD accounts as NPA.',
        },
        {
          id: 'opt-b',
          text: 'Drop the entire ₹19 L write-down until next year.',
        },
        {
          id: 'opt-c',
          text: 'Offset ₹19 L yard loss against Sec. 45-IC Statutory Reserve.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'RBI SBR 90-DPD Phase-In & NRV Accounting',
      debriefExplanation:
        'Checking the EXACT applicable RBI SBR transition date (``) is crucial — never assume legacy 180-DPD rules still hold without verifying the current Master Direction! And NRV always deducts direct selling costs.',
      hints: {
        level1: 'What are the two rules challenged here: direct selling costs in NRV and legacy 180-DPD vs 90-DPD?',
        level2: 'NRV deducts ₹2 L selling costs; apply 90+ DPD phased norm across all 4 accounts!',
        level3: 'Maintain full ₹19 L write-down, ₹9 L interest reversal & ₹12 L provision (PBT = ₹7.00 L).',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Working Paper — ₹19 L Repo Write-Down, IRAC & ₹7 L PBT',
      prompt:
        'Document Stage 3 findings: (1) Core Twist — Repossessed yard overvaluation ₹19.00 L (₹48 L book vs ₹29 L NRV after ₹2 L selling costs); (2) ₹120.00 L >90 DPD Sub-Standard NPAs (₹9.00 L unrealised interest reversal + ₹12.00 L 10% provision); (3) Complete ₹75 → ₹7.00 L PBT bridge (₹68 L total cuts); and (4) Clean ₹18.40 L NACH batch.',
      guidanceNote:
        'Cite exact numbers (₹48 L, ₹31 L, ₹2 L, ₹29 L, ₹19 L, ₹120 L, ₹9 L, ₹12 L, ₹7 L, ₹18.40 L) & mark IRAC/DPD.',
      recommendedWords: '150–220 words',
      minWordCount: 105,
      modelAnswer: [
        'STAGE 3 WORKING PAPER — REPOSSESSED NRV, IRAC NPAs & ADJUSTED PBT',
        '1. Core Twist — Repossessed Assets Overvalued (EX-02): IBBI valuation of 9 trucks & 2 loaders shows gross auction ₹31.00 L less ₹2.00 L towing/auction costs = ₹29.00 L NRV vs ₹48.00 L book value → Dr. Impairment Loss ₹19.00 L / Cr. Repossessed Assets ₹19.00 L.',
        '2. IRAC / NPA Findings (EX-03): Four bounced fleet accounts (₹120.00 L, 124–245 DPD) breach 90+ DPD norms. Posted: (a) ₹9.00 L unrealised interest reversal (HP Stock ₹780 → ₹771 L; True HP Income ₹133 L); (b) 10% Sub-Standard provision ₹12.00 L.',
        '3. Adjusted PBT Bridge (EX-04): Draft ₹75.00 − ₹18.00 (SoD) − ₹10.00 (Lease Eq.) − ₹19.00 (Repo NRV) − ₹9.00 (NPA Int.) − ₹12.00 (NPA Prov.) = ₹7.00 Lakhs exact (₹208 L − ₹201 L). Clean comparator: ₹18.40 L Standard NACH receipts verified.',
        '4. Stage 4 Carry-Over: Lock ₹1,302.00 L Adjusted BS and draft Modified Report + RBI NBFC Auditor’s Report!',
      ],
      keyTerms: [
        { term: '19.00', aliases: ['29.00', '48.00', 'NRV'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '12.00', aliases: ['9.00', '120.00', 'NPA'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '7.00', aliases: ['68.00', '75.00', 'PBT'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['18.40', 'NACH', 'IRAC'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Repo NRV Write-Down',
          detail: 'Deducts ₹2 L selling costs → ₹29 L NRV & ₹19 L loss (₹48 − ₹29 L).',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'IRAC Reversal & Provision',
          detail: 'Posts ₹9 L unrealised interest reversal & ₹12 L 10% provision on ₹120 L NPAs.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: '₹7 L Adjusted PBT & Clean Sample',
          detail: 'Reconciles ₹75 − ₹68 = ₹7.00 L PBT & cites clean ₹18.40 L NACH batch.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Open with ₹19 L repo write-down (₹48 L − ₹29 L NRV after ₹2 L selling costs).',
        level2: 'Add ₹9 L NPA interest reversal + ₹12 L provision on ₹120 L >90 DPD fleet.',
        level3: 'Reconcile Draft ₹75 − ₹68 = ₹7.00 L PBT & cite clean ₹18.40 L NACH batch.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect IBBI Yard Valuation, >90 DPD NPA Accounts, and Standard NACH Receipts.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'IBBI Yard Valuation (EX-02)',
        description: '9 trucks & 2 loaders appraised vs ₹48.00 L book',
        recordedAmountLabel: '₹19.00 L Loss',
        vouchingResult: 'CORE TWIST: True NRV = ₹29.00 L (₹31 L − ₹2 L selling costs)!',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Overdue Fleet Schedule (EX-03)',
        description: '4 accounts (₹120 L) overdue 124–245 days',
        recordedAmountLabel: '₹9 L + ₹12 L',
        vouchingResult: 'IRAC BREACH: Reverse ₹9 L interest + 10% provision ₹12 L!',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'Standard NACH Batch (EX-06)',
        description: '28 performing EMIs cleared cleanly 10 Mar 2026',
        recordedAmountLabel: '₹18.40 L Valid',
        vouchingResult: 'Clean comparator: 0 DPD standard assets.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — ₹19 L Repo Overvaluation & ₹21 L NPA Hit',
        prompt: 'Record Condition, Criteria & Effect feeding Stage 4.',
        modelCondition: 'Yard stock ₹48 L vs ₹29 L NRV; ₹120 L >90 DPD carrying ₹9 L unrealised interest & zero NPA provision.',
        modelCriteria: 'Lower of Cost/NRV & RBI IRAC Norms.',
        modelEffect: 'Profit collapses ₹75 → ₹7.00 L (−₹68 L total cuts) → Stage 4 ₹1,302 L BS!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: 'Core Twist: Repossessed Assets Overvalued ₹19.00 L',
      summary: 'Independent appraisal cut 11 aged yard units from ₹48.00 L book to ₹29.00 L NRV.',
      provingExhibitIds: ['s3-ex-02', 's3-ex-05'],
      standardReference: 'Lower of Cost or NRV & SA 540',
      detectionCalculationIds: ['s3-calc-01'],
      detectionDecisionIds: ['s3-dec-01', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: '₹120 L >90 DPD NPAs & ₹7.00 L Final PBT',
      summary: 'Posted ₹9 L interest reversal & ₹12 L provision, reconciling Draft ₹75 → ₹7.00 L PBT.',
      provingExhibitIds: ['s3-ex-03', 's3-ex-04'],
      standardReference: 'RBI IRAC Norms',
      detectionCalculationIds: ['s3-calc-02'],
      detectionDecisionIds: ['s3-dec-02'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why must direct auction & towing costs (₹2.00 L) be deducted when computing NRV of repossessed vehicles?',
      standardReference: 'NRV Measurement Principle',
      suggestedAnswer:
        'NRV represents the net cash the company will actually pocket upon disposal; carrying assets at gross auction value hides unavoidable selling expenses and overstates equity.',
    },
    {
      id: 's3-fu-02',
      question: 'If Stage 2 deferred ₹18 L unearned HP charges AND Stage 3 reversed ₹9 L NPA interest, why is there no double-counting?',
      standardReference: 'Revenue Cut-Off & IRAC Accuracy',
      suggestedAnswer:
        'EX-02 tested front-loaded Year-1 unearned charges on new performing batches (₹98 vs ₹80 L SoD), whereas EX-03 reversed accrued unrealised interest on separate seasoned/overdue >90 DPD accounts (₹120 L).',
    },
  ],
};
