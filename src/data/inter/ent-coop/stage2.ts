import type { InterCaseDefinition } from '../types';
import { ENT_COOP_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_COOP_STAGE_2: InterCaseDefinition = {
  id: 'ent-coop-stage-2',
  clientId: 'ent-coop',
  caseCode: 'ENT-COOP-S2',
  mode: 'inter',
  title: 'Stage 2: Member Loans, Overdue Debts & Committee Limit Breach',
  subtitle:
    'CORE TWIST: ₹18 L Chairman Loan (+₹8 L Over Cap) + ₹14 L Split Family Loans (₹32 L Total!), 20.00% Overdue → Profit Drops ₹30 → ₹8.00 L!',
  auditType:
    'Co-operative Society (State) Complete Audit (Stage 2 of 4) — Kaveri Krishi & Gramin Co-op Credit Society Ltd. (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Committee Loans, Overdue % & Unrealised Interest',
      penaltyPoints: 3,
      summary:
        'Committee self-dealing breaks both co-operative trust and statutory Bye-Law ceilings. Meanwhile, Co-op Net Profit cannot include unrealised overdue interest OR skip overdue debt provisioning!',
      keyPoints: [
        'CORE TWIST (EX-02): Chairman took ₹18.00 L (₹8.00 L over ₹10 L cap!) + ₹14.00 L split loans to spouse/son (no land deeds!) = ₹32.00 L total!',
        'Overdue % (EX-03): ₹52.00 L ÷ ₹260.00 L = 20.00% (DOUBLE the 10% Grade-A ceiling!); Provision needed = ₹26.00 L vs ₹10.00 L opening → +₹16.00 L charge!',
        'Adjusted Net Profit (EX-04): ₹30.00 L Draft − ₹6.00 L overdue interest reversal − ₹16.00 L extra provision = ₹8.00 Lakhs!',
      ],
      references: [
        'Bye-Law 14 (₹10 L Cap) & State Registrar Overdue Provisioning Circular',
        'SA 500, SA 550 (Related Parties) & Co-op Overdue Interest Rules',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean tractor loan (EX-06). Focus on the Confidential Loan Folder (EX-02), Overdue Ageing (EX-03), and Interest Memo (EX-04).',
        level2: 'Spot ₹32.00 L committee-linked loans, 20.00% overdue ratio, ₹16.00 L extra provision & ₹6.00 L overdue interest!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Divide Total Overdue Loans (₹52.00 L) by Gross Member Loans (₹260.00 L) and multiply by 100.',
        level2: '(52.00 / 260.00) × 100.',
        level3: 'Overdue Loans % = 20.00%.',
      },
      testing: {
        level1: 'Subtract BOTH ₹6.00 L unrealised overdue interest AND ₹16.00 L extra bad-debt provision from Draft Profit (₹30.00 L).',
        level2: '30.00 − 6.00 − 16.00.',
        level3: 'Adjusted Net Profit = 8.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Are the spouse’s ₹8 L and son’s ₹6 L crop loans genuinely independent without land title deeds?',
        level2: 'Check EX-02: NO land deeds, no crop notes, Chairman chaired his own sanction meeting → classic Bye-Law 14 evasion!',
        level3: 'Report FULL ₹32.00 L committee-linked breach (₹18 L + ₹14 L) AND reject accruing ₹6.00 L overdue interest.',
      },
      'written-report': {
        level1: 'State ₹32 L committee exposure (₹18 L direct + ₹14 L split), ₹52 L overdue (20.00%), ₹16 L extra provision & ₹6 L interest reversal → ₹8.00 L profit!',
        level2: 'Mention clean ₹4.50 L tractor loan comparator & mark provisioning slabs.',
        level3: 'Trigger Stage 3’s audit of ₹15 L Deccan Agro debentures, ₹24 L Vice-Chair shares & illegal 18% dividend!',
      },
    },
  },

  briefing: {
    clientName: 'Kaveri Krishi & Gramin Co-op Credit Society Ltd.',
    entityProfile: 'Stage 2 — Committee Loan Folder, Overdue Ageing & Interest Accrual Audit (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Loans, Overdues & Related-Party Testing',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Bye-Law 14 (Loan Limit) & Related-Party Disclosure',
      'Co-op Overdue Interest & Provisioning Circular',
      'SA 500 Audit Evidence & SA 550 Related Parties',
    ],
    background: [
      'Forcing open Stage 1’s "confidential folder" blows the audit wide open: Chairman Shri Raghavendra Rao took ₹18.00 L directly (₹8.00 L OVER Bye-Law 14’s ₹10.00 L cap!) and pushed another ₹14.00 L to his spouse (₹8 L) and son (₹6 L) as "crop loans" with zero land deeds — totaling ₹32.00 L!',
      'Meanwhile, overdue ageing shows ₹52.00 L overdue out of ₹260.00 L Gross Loans (20.00% — double the Grade-A cap!). Adding ₹16.00 L extra bad-debt provision and reversing ₹6.00 L of unrealised overdue interest slashes profit from ₹30.00 L → ₹8.00 Lakhs!',
      'Document every breach and advance to Stage 3 to examine investments, share capital, and the Secretary’s illegal 18% dividend proposal.',
    ],
    objectives: [
      'Expose ₹32.00 L committee-linked breach (₹18 L direct Chairman + ₹14 L split family loans).',
      'Compute Overdue Ratio = 20.00% (₹52.00 L / ₹260.00 L) and ₹16.00 L extra provision.',
      'Reverse ₹6.00 L unrealised overdue interest → Adjusted Net Profit = ₹8.00 Lakhs.',
      'Trigger Stage 3’s investment, shareholding & Reserve Fund audit.',
    ],
    financialSnapshot: [
      { label: 'Committee Exposure', value: '₹32.00 Lakhs', sublabel: '₹18 L direct + ₹14 L split!' },
      { label: 'Overdue Loans %', value: '20.00%', sublabel: '₹52 L / ₹260 L (2× cap!)' },
      { label: 'Extra Provision', value: '₹16.00 Lakhs', sublabel: '₹26 L req. − ₹10 L open' },
      { label: 'Adjusted Net Profit', value: '₹8.00 Lakhs', sublabel: '₹30 − ₹6 − ₹16 L!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Raghavendra Iyer: "That single \'confidential folder\' clue from Stage 1 just shattered their Grade-A fantasy. Look at the profit crash: ₹30 L → ₹8 L — making an 18% dividend (₹18 L) mathematically illegal!"',
  },

  exhibits: ENT_COOP_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Overdue Loans as a Percentage of Gross Member Loans (%)',
      prompt:
        'Using EX-03, calculate Overdue Loans (₹52.00 L) as a percentage of Gross Member Loans (₹260.00 L).',
      formatHint: 'Enter a percentage up to 2 decimal places (e.g., 20.00).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 20.0,
      tolerance: 0.15,
      weight: 1,
      referenceExhibitIds: ['s2-ex-03'],
      solutionSteps:
        'Overdue Loans = ₹24.00 L (6m–2y) + ₹16.00 L (2–5y) + ₹12.00 L (>5y) = ₹52.00 L. Overdue % = (₹52.00 L / ₹260.00 L) × 100 = 20.00% — DOUBLE the 10.0% Grade-A ceiling!',
      hints: {
        level1: 'Divide ₹52.00 L by ₹260.00 L and multiply by 100.',
        level2: '0.20 × 100.',
        level3: 'Overdue Loans % = 20.00%.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Adjusted Net Profit After Interest Reversal & Provision (₹ Lakhs)',
      prompt:
        'Using EX-03 and EX-04, adjust Draft Net Profit (₹30.00 L) for: (a) ₹6.00 L unrealised overdue interest reversal; and (b) ₹16.00 L additional Bad & Doubtful Debt Provision (₹26.00 L required − ₹10.00 L opening).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 8.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 8.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-03', 's2-ex-04'],
      solutionSteps:
        'Draft Net Profit ₹30.00 L − ₹6.00 L unrealised overdue interest − ₹16.00 L additional provision = ₹8.00 Lakhs! (Adjusted Income = ₹86.00 L; Adjusted Expenses = ₹78.00 L; Net Profit = ₹8.00 L!)',
      hints: {
        level1: 'Start with ₹30.00 L and subtract ₹6.00 L and ₹16.00 L.',
        level2: '30.00 − 22.00.',
        level3: 'Adjusted Net Profit = 8.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: 'Chairman’s ₹18.00 L Direct Loan + ₹14.00 L Family Crop Loans (EX-02)',
      context:
        'Chairman Shri Raghavendra Rao holds ₹18.00 L directly (vs ₹10.00 L cap) while his spouse (₹8 L) and son (₹6 L) hold "crop loans" with zero land title deeds, approved in a meeting he chaired.',
      prompt: 'How must the auditor evaluate and report this transaction cluster?',
      options: [
        {
          id: 'opt-d',
          text: 'Report full ₹32 L breach (₹8 L cap + ₹14 L split loans) in Audit & Special Report to Registrar.',
        },
        {
          id: 'opt-a',
          text: 'Count spouse and son separately under ₹10 L so only ₹8.00 L appears as a minor note.',
        },
        {
          id: 'opt-b',
          text: 'Waive the finding completely because the Chairman serves as an honorary unpaid volunteer.',
        },
        {
          id: 'opt-c',
          text: 'Exclude the ₹14.00 L family crop loans from audit reporting because agricultural advances normally carry lower credit risk and require less documentation.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Bye-Law 14, SA 550 & Special Report Mandate',
      debriefExplanation:
        'Classic substance-over-form evasion: zero land deeds + Chairman chairing his own approval proves the ₹14.00 L family loans bypassed Bye-Law 14. All ₹32.00 L belongs in the Registrar’s Special Report!',
      hints: {
        level1: 'Check EX-02: do the spouse/son crop loans have land deeds or crop inspection notes?',
        level2: 'Remember ₹18 L direct + ₹14 L disguised split = ₹32.00 L committee-linked exposure!',
        level3: 'Report the full ₹32.00 L breach in both the Audit Report and Special Report to the Registrar.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: '₹6.00 L Accrued Overdue Interest & ₹16.00 L Provision Shortfall (EX-03 & EX-04)',
      context:
        '₹6.00 L of unrealised interest on overdue accounts sits inside Income, while Overdue Debt Provision stands at only ₹10.00 L against ₹26.00 L required.',
      prompt: 'What adjusting entries must be passed before finalizing Net Profit?',
      options: [
        {
          id: 'opt-a',
          text: 'Reverse ₹6 L overdue interest & book ₹16 L provision (₹10 → ₹26 L) — Net Profit drops ₹30 L → ₹8.00 Lakhs.',
        },
        {
          id: 'opt-b',
          text: 'Book only the ₹16.00 L provision while leaving ₹6.00 L overdue interest inside Income.',
        },
        {
          id: 'opt-c',
          text: 'Skip the ₹16.00 L bad-debt provision because overdue loans are held by local members.',
        },
        {
          id: 'opt-d',
          text: 'Leave Draft Net Profit untouched at ₹30.00 L and mention both overdue interest and provision shortfalls solely in a footnote.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Co-op Overdue Interest & Provisioning Circular',
      debriefExplanation:
        'Overdue interest cannot be distributed as illusory profit, and under-providing bad debts masks solvency erosion! Passing both entries brings Adjusted Profit to the true ₹8.00 L.',
      hints: {
        level1: 'Can unrealised overdue interest stay in distributable Net Profit?',
        level2: 'Required provision = ₹26.00 L vs Opening ₹10.00 L → ₹16.00 L shortfall.',
        level3: 'Reverse ₹6.00 L interest AND book ₹16.00 L provision → Adjusted Net Profit = ₹8.00 L.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Chairman Says "I Paid My Family’s Interest, Don’t Tell the Registrar!"',
      context:
        'Chairman Rao angrily states he intends to clear the ₹6.00 L overdue tranche in May 2026 and insists his ₹18.00 L + ₹14.00 L loans stay out of the Registrar’s Special Report.',
      dialogue: [
        {
          speaker: 'Shri Raghavendra Rao',
          role: 'Chairman, Managing Committee',
          statement:
            'Look, I’ll settle my overdue interest next month! Keeping ₹32 L out of the Registrar report protects our society’s image — agree?',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Refuse: later interest payment cannot erase FY 2025–26 Bye-Law 14 breaches; file Special Report.',
        },
        {
          id: 'opt-a',
          text: 'Accept the May repayment promise and omit the ₹32.00 L breach from both reports.',
        },
        {
          id: 'opt-b',
          text: 'Report only the ₹8.00 L direct cap excess without naming the Chairman or family loans.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify the ₹6.00 L overdue interest tranche as a fresh performing loan to protect the society’s public reputation.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'SA 250 / State Act Special Report Duty',
      debriefExplanation:
        'A co-operative auditor’s statutory duty protects depositors and the Registrar — not the Chairman’s reputation! Historical FY 2025–26 breaches MUST be reported factually.',
      hints: {
        level1: 'Does paying interest in May undo taking ₹18 L + ₹14 L over the ₹10 L bye-law cap?',
        level2: 'Remember the statutory Special Report duty to the Registrar.',
        level3: 'Refuse firmly — report the full ₹32.00 L breach factually to the Registrar.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Working Paper — Committee Loan Breach, 20.00% Overdue & ₹8.00 L Profit',
      prompt:
        'Summarise all Stage 2 findings: (1) ₹32.00 L committee-linked breach (Chairman ₹18.00 L direct = ₹8 L over cap + ₹14.00 L split family loans without land deeds); (2) ₹52.00 L overdue loans = 20.00% of ₹260.00 L Gross Loans; (3) ₹16.00 L extra bad-debt provision (₹26 L req. − ₹10 L open) + ₹6.00 L unrealised overdue interest reversal → Adjusted Net Profit = ₹8.00 Lakhs; and (4) Stage 3 link (investments, share cap & illegal 18% dividend!).',
      guidanceNote:
        'Cite exact figures (₹32 L, ₹18 L, ₹14 L, ₹8 L, ₹52 L, 20.00%, ₹26 L, ₹16 L, ₹6 L, ₹8.00 L), note clean ₹4.50 L tractor loan, and mark.',
      recommendedWords: '150–220 words',
      minWordCount: 105,
      modelAnswer: [
        'STAGE 2 WORKING PAPER — LOANS, OVERDUES & COMMITTEE LIMIT BREACH',
        '1. Core Twist — Bye-Law 14 Breach (EX-02): Chairman Raghavendra Rao took ₹18.00 L directly (₹8.00 L OVER ₹10.00 L cap) plus ₹14.00 L disguised family crop loans (spouse ₹8 L, son ₹6 L — zero land deeds, self-chaired sanction!). Total committee exposure = ₹32.00 L (₹6.00 L overdue!). Mandatory Special Report item.',
        '2. Overdue Debts & Provisioning (EX-03): Overdue loans total ₹52.00 L (24 + 16 + 12) = 20.00% of ₹260.00 L Gross Loans (double Grade-A 10% cap!). Required provision = ₹26.00 L (25%/50%/100%) vs ₹10.00 L opening → +₹16.00 L charge.',
        '3. Unrealised Interest & Profit Crash (EX-04): Reversed ₹6.00 L overdue interest (Int Rec ₹18 → ₹12 L; Income ₹92 → ₹86 L). Adjusted Net Profit = ₹30.00 − ₹6.00 − ₹16.00 = ₹8.00 L! Clean comparator: ₹4.50 L regular tractor loan verified.',
        '4. Stage 3 Carry-Over: Adjusted ₹8.00 L profit renders the 18% (₹18.00 L) dividend illegal — audit Deccan Agro debentures (₹15 L), Vice-Chair shares (₹24 L) & 25% Statutory Reserve transfer!',
      ],
      keyTerms: [
        { term: '32.00', aliases: ['18.00', '14.00', 'Bye-Law 14'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '20.00', aliases: ['52.00', '26.00', '16.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '8.00', aliases: ['6.00', '30.00', 'overdue'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['Special Report', 'Stage 3', 'dividend'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Committee Loan Limit Breach (Core Twist)',
          detail: 'Quantifies ₹18 L direct (₹8 L excess) + ₹14 L unsecured split family loans = ₹32.00 L.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Overdue %, Provision & Profit Reconciliation',
          detail: 'Computes 20.00% overdue, ₹16 L extra provision & ₹6 L interest reversal → ₹8.00 L profit.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Clean Sample & Stage 3 Link',
          detail: 'Notes clean ₹4.50 L tractor loan & links ₹8.00 L profit to illegal 18% dividend & Stage 3 checks.',
          maxPoints: 2,
        },
      ],
      hints: {
        level1: 'State ₹32 L committee breach, 20.00% overdue (₹52 L), ₹16 L provision & ₹6 L interest reversal.',
        level2: 'Show Adjusted Profit drops ₹30 → ₹8.00 L and note clean ₹4.50 L tractor loan.',
        level3: 'Link ₹8.00 L profit directly to Stage 3’s 18% dividend, ₹15 L debentures & ₹24 L shares!',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Confidential Loan Folder, Overdue Ageing, Interest Accrual Memo, and Tractor Loan File.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Committee Loan Folder (EX-02)',
        description: '₹18.00 L direct Chairman loan + ₹14.00 L spouse/son split crop loans',
        recordedAmountLabel: '₹32.00 L Breach',
        vouchingResult: 'BYE-LAW 14 CORE TWIST: ₹8 L direct cap breach + zero land deeds on family loans!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'Overdue Ageing & Interest Accrual (EX-03/04)',
        description: '₹52.00 L overdue (20.00%), ₹16 L provision shortfall, ₹6 L accrued interest',
        recordedAmountLabel: '−₹22.00 L Adj',
        vouchingResult: 'MATERIAL EXCEPTION: Adjusted Net Profit collapses ₹30.00 → ₹8.00 Lakhs!',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Tractor Loan — Prakash Gowda (EX-06)',
        description: 'Standard non-committee agricultural loan with RC hypothecation',
        recordedAmountLabel: '₹4.50 L Valid',
        vouchingResult: 'Clean comparator: Properly secured, within cap, zero overdue.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — ₹32 L Committee Breach & ₹8 L Adjusted Profit',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 3.',
        modelCondition: '₹32 L committee loans (₹18 L + ₹14 L split); 20% overdue; ₹16 L extra provision + ₹6 L interest reversed.',
        modelCriteria: 'Bye-Law 14 & State Co-op Overdue Interest/Provisioning rules.',
        modelEffect: 'Profit drops ₹30 → ₹8.00 L; Special Report triggered; 18% dividend unsustainable.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: '₹32.00 L Committee Loan Limit Breach (Core Twist)',
      summary: 'Uncovered ₹18 L direct Chairman breach (₹8 L excess) + ₹14 L unsecured split family loans.',
      provingExhibitIds: ['s2-ex-02', 's2-ex-05'],
      standardReference: 'Bye-Law 14 & SA 550',
      detectionDecisionIds: ['s2-dec-01', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: '20.00% Overdue Ratio & Profit Drop (₹30 → ₹8.00 L)',
      summary: 'Quantified ₹52 L overdue (20.00%), booked ₹16 L extra provision & reversed ₹6 L overdue interest.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-04'],
      standardReference: 'Registrar Provisioning Circular',
      detectionCalculationIds: ['s2-calc-01', 's2-calc-02'],
      detectionDecisionIds: ['s2-dec-02'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Why must unrealised interest on overdue loans be excluded from Profit & Loss in a Co-operative Society audit?',
      standardReference: 'Co-operative Accounting Principles',
      suggestedAnswer:
        'To prevent inflating distributable profits and paying out member dividends out of uncollected/doubtful interest (preserving capital & protecting depositors’ liquidity).',
    },
    {
      id: 's2-fu-02',
      question: 'Why is splitting ₹14.00 L of loans across a Chairman’s spouse and son without land deeds a severe audit finding even if each loan is under ₹10.00 L?',
      standardReference: 'Bye-Law 14 & SA 550',
      suggestedAnswer:
        'Substance over form: indirect lending to evade statutory ceilings constitutes self-dealing, lacks genuine security, violates committee fiduciary duty, and mandates a Special Report to the Registrar.',
    },
  ],
};
