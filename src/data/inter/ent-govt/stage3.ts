import type { InterCaseDefinition } from '../types';
import { ENT_GOVT_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_GOVT_STAGE_3: InterCaseDefinition = {
  id: 'ent-govt-stage-3',
  clientId: 'ent-govt',
  caseCode: 'ENT-GOVT-S3',
  mode: 'inter',
  title: 'Stage 3: Works Bills, Stores Audit & Excess Over Grant',
  subtitle:
    'WITHHELD ₹45 L BILL + ₹14 L OBSOLETE STORES → True Capital ₹525.00 L · Net Excess Over Grant ₹35.00 L!',
  auditType:
    'Government Department Complete Audit (Stage 3 of 4) — Directorate of Rural Irrigation & Minor Works (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Works Cut-Off, Sec. 17 Stores & Art. 205 Excess',
      penaltyPoints: 3,
      summary:
        'Departments under budget pressure routinely defer certified Measurement Book bills into April and skip physical stock counts — hiding BOTH excess over grant and massive stores deterioration!',
      keyPoints: [
        'Withheld Bill (EX-02): Shanti Nagar Canal MB #118 (₹45.00 L, signed 24 Mar) → True Capital = ₹480 + ₹45 = ₹525.00 L (+₹25 L Capital Excess)!',
        'Net Excess Over Grant (EX-04): Revenue +₹10 L + Capital +₹25 L = ₹35.00 L net excess (₹1,235 vs ₹1,200 L) → Art. 205 PAC regularisation!',
        'Sec. 17 Stores Audit (EX-03): ₹14.00 L rusted sluice gates (₹9.5 L) & damaged cement (₹4.5 L) → Usable Stores drops ₹90 → ₹76.00 L!',
      ],
      references: [
        'Constitution Art. 205 / Art. 115 (Excess Grants & PAC)',
        'C&AG (DPC) Act, 1971 Sec. 17 (Stores & Stock)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹3.40 L GeM PVC pipe invoice (EX-06). Focus on MB-118 (EX-02), Stores Count (EX-03), and Appropriation Summary (EX-04).',
        level2: 'Flag withheld ₹45 L bill, ₹14 L obsolete stores, and ₹35 L net excess over grant!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add the withheld Shanti Nagar Canal bill (₹45.00 L, EX-02) to pre-S3 True Capital (₹480.00 L).',
        level2: '480.00 + 45.00.',
        level3: 'True Capital Expenditure = 525.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract Total Voted Grant (₹1,200.00 L) from Total True Expenditure (₹1,235.00 L) in EX-04.',
        level2: '1235.00 − 1200.00 (or 10.00 Rev Excess + 25.00 Cap Excess).',
        level3: 'Net Excess Over Total Grant = 35.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a department defer a Measurement Book certified on 24 March into the next financial year to avoid an excess grant?',
        level2: 'Check EX-05: NO — holding back certified bills distorts Appropriation Audit and masks an Art. 205 excess!',
        level3: 'Reject deferral — accrue ₹45.00 L, report ₹35.00 L excess for PAC regularisation, and write down ₹14.00 L obsolete stores!',
      },
      'written-report': {
        level1: 'Cite ₹45 L withheld bill → True Capital ₹525 L (+₹25 L excess); ₹710 L Revenue (+₹10 L excess); ₹35 L Net Excess.',
        level2: 'Include ₹14 L obsolete stores (₹9.5 L gates + ₹4.5 L cement → usable ₹76 L) & clean ₹3.40 L GeM sample.',
        level3: 'Hand over exact adjusted figures to Stage 4’s ₹1,445.00 L ledger & C&AG Inspection Report!',
      },
    },
  },

  briefing: {
    clientName: 'Directorate of Rural Irrigation & Minor Works',
    entityProfile: 'Stage 3 — Works Bills, C&AG Sec. 17 Stores Audit & Excess Grants (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Capital Works & Physical Stores Scrutiny',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'C&AG (DPC) Act, 1971 Sec. 17 (Stores & Stock)',
      'Constitution Art. 205 / Art. 115 (Excess Grants)',
      'State Public Works Account Code & GFR Cut-Off',
    ],
    background: [
      'Checking Division II’s desk drawers after Stage 2 uncovered the smoking gun: Shanti Nagar Feeder Canal MB #118 (₹45.00 L) was completed and certified on 24 March 2026, yet deliberately withheld to conceal a Capital Grant overflow!',
      'Adding ₹45.00 L pushes True Capital to ₹525.00 L (+₹25.00 L excess) and Total True Expenditure to ₹1,235.00 L vs ₹1,200.00 L Voted Grant — a ₹35.00 L NET EXCESS requiring PAC regularisation under Art. 205!',
      'Simultaneously, the first physical stock count in 3 years revealed ₹14.00 L of rusted steel sluice gates and hardened cement inside the ₹90.00 L Central Irrigation Yard.',
    ],
    objectives: [
      'Compute True Capital Expenditure = ₹525.00 L (₹480 + ₹45 L withheld bill).',
      'Compute Net Excess Over Total Grant = ₹35.00 L (₹10 L Rev + ₹25 L Cap).',
      'Document ₹14.00 L Obsolete Stores Loss (usable stock drops ₹90 → ₹76.00 L).',
      'Carry adjusted balances into Stage 4’s ₹1,445.00 L ledger & C&AG IR.',
    ],
    financialSnapshot: [
      { label: 'True Capital Exp', value: '₹525.00 Lakhs', sublabel: '₹25 L OVER ₹500 L Grant!' },
      { label: 'Net Excess (Total)', value: '₹35.00 Lakhs', sublabel: 'Art. 205 PAC Regularisation!' },
      { label: 'Obsolete Stores Loss', value: '₹14.00 Lakhs', sublabel: 'Usable Stores: ₹76.00 L' },
      { label: 'Unpaid Works Bill', value: '₹45.00 Lakhs', sublabel: 'MB-118 signed 24 Mar!' },
    ],
    partnerMemo:
      'Audit Officer Engagement Partner Pradeep Nair: "Now the entire picture clicks! Illegal head-switching disguised Revenue, and hiding MB-118 disguised Capital — together producing ₹35 L excess over Demand No. 42!"',
  },

  exhibits: ENT_GOVT_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'True Capital Expenditure Including Unrecorded Bill (₹ Lakhs)',
      prompt:
        'Using EX-02 and EX-04, add the withheld Shanti Nagar Feeder Canal bill (₹45.00 L) to Stage 2’s True Capital Expenditure (₹480.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 525.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 525.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-02', 's3-ex-04'],
      solutionSteps:
        'Pre-Stage 3 True Capital ₹480.00 L (₹505 L draft − ₹25 L reclass) + Withheld MB-118 Bill ₹45.00 L = ₹525.00 Lakhs! (Exceeds ₹500.00 L Capital Grant by ₹25.00 L!)',
      hints: {
        level1: 'Add ₹45.00 L to ₹480.00 L.',
        level2: '480.00 + 45.00.',
        level3: 'True Capital Expenditure = 525.00 ₹ Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Net Excess Over Total Voted Grant (₹ Lakhs)',
      prompt:
        'Using EX-04, compute the Net Excess Over Demand No. 42’s Total Voted Grant (Total True Expenditure ₹1,235.00 L minus Total Voted Grant ₹1,200.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 35.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 35.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-04'],
      solutionSteps:
        'True Revenue ₹710.00 L (Grant ₹700 L → +₹10 L excess) + True Capital ₹525.00 L (Grant ₹500 L → +₹25 L excess) = ₹1,235.00 L vs ₹1,200.00 L Voted Grant = ₹35.00 Lakhs Net Excess!',
      hints: {
        level1: 'Subtract ₹1,200.00 L from ₹1,235.00 L (or sum ₹10 L Rev excess + ₹25 L Cap excess).',
        level2: '1235.00 − 1200.00.',
        level3: 'Net Excess Over Total Grant = 35.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: '₹45.00 L Withheld Certified Works Bill — MB #118 (EX-02)',
      context:
        'Shanti Nagar Feeder Canal was physically complete and entered in MB #118 on 24 March 2026, yet kept inside a drawer with a note "HOLD UNTIL 2 APRIL."',
      prompt: 'How must the auditor account for and report this bill?',
      options: [
        {
          id: 'opt-b',
          text: 'Accrue ₹45 L in FY 2025–26 (Capital → ₹525 L, +₹25 L excess); report suppression & Art. 205.',
        },
        {
          id: 'opt-a',
          text: 'Allow the division to pay and book ₹45 L next year since cash was not paid yet.',
        },
        {
          id: 'opt-c',
          text: 'Offset the ₹45.00 L unpaid bill directly against Retention & EMD Contractor Deposits.',
        },
        {
          id: 'opt-d',
          text: 'Mention MB #118 solely as a contingent footnote disclosure without increasing reported Capital Works expenditure.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Constitution Art. 205 & Cut-Off Rules',
      debriefExplanation:
        'Intentionally holding back signed Measurement Book bills suppresses known liabilities and conceals an unconstitutional Excess Over Grant!',
      hints: {
        level1: 'When was the canal work completed and certified in MB #118?',
        level2: '24 March 2026 — squarely inside FY 2025–26!',
        level3: 'Accrue ₹45.00 L in FY 2025–26, bringing True Capital to ₹525 L (+₹25 L excess)!',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: '₹14.00 L Rusted Gates & Hardened Cement (C&AG Sec. 17 — EX-03)',
      context:
        'First physical stock verification in 3 years finds ₹9.50 L rusted steel sluice gates and ₹4.50 L moisture-damaged cement bags stored in the open.',
      prompt: 'What audit treatment and reporting are required?',
      options: [
        {
          id: 'opt-d',
          text: 'Write Stores ₹90 → ₹76 L (₹14 L Loss); report 3-yr lapse (C&AG Sec. 17) & fix custody/disposal.',
        },
        {
          id: 'opt-a',
          text: 'Keep book value at ₹90 L because rusted steel gates still hold scrap weight.',
        },
        {
          id: 'opt-b',
          text: 'Charge ₹14.00 L directly to Revenue Grant as additional cash expenditure this year.',
        },
        {
          id: 'opt-c',
          text: 'Ignore the hardened cement write-down entirely because those bags were originally purchased back in FY 2023–24 under prior budgets.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'C&AG (DPC) Act Sec. 17',
      debriefExplanation:
        'Unusable stores cannot be carried at full historical cost! Separate asset write-down (₹14.00 L Obsolete Stores Loss) from grant cash appropriation (₹1,235.00 L) and highlight the 3-year verification failure.',
      hints: {
        level1: 'Does carrying ruined cement at ₹14.00 L overstate Departmental Stores?',
        level2: 'Check EX-03 footnote: Dr. Obsolete Stores Loss ₹14 L / Cr. Stores ₹14 L → usable ₹76 L!',
        level3: 'Write down to ₹76.00 L, report Sec. 17 non-verification lapse, and fix responsibility.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Executive Engineer Calls ₹45 L Holding "Routine Carry-Forward"',
      context:
        'Division II Executive Engineer insists that pushing March contractor bills into April is "normal public-works practice so we don’t trouble the Legislature."',
      dialogue: [
        {
          speaker: 'Executive Engineer',
          role: 'Division II — Minor Works',
          statement:
            'Every irrigation division slips one big bill into April when the grant is tight! We didn’t steal the money — the canal is built. Why trigger a PAC Excess Grant inquiry?',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject (Art. 205): book ₹45 L in FY 2025–26, quantify ₹35 L excess (₹10+₹25 L) & refer to PAC.',
        },
        {
          id: 'opt-b',
          text: 'Allow the ₹45 L bill to roll into FY 2026–27 if the contractor signs consent.',
        },
        {
          id: 'opt-c',
          text: 'Report only the ₹10 L Revenue excess while dropping the ₹25 L Capital excess.',
        },
        {
          id: 'opt-d',
          text: 'Replace the March sticky note inside the measurement register with a fresh April 2026 receipt date stamp and defer liability booking.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Constitution Art. 205 / PAC Control',
      debriefExplanation:
        'No executive officer may conceal excess expenditure from the Legislature! "Everyone does it" is zero defense against an Art. 205 Excess Grant finding.',
      hints: {
        level1: 'Who alone holds constitutional authority to regularise spending beyond a Voted Grant?',
        level2: 'The Legislature, following Public Accounts Committee (PAC) examination under Art. 205!',
        level3: 'Reject carry-forward — accrue ₹45 L & refer ₹35 L Net Excess for PAC regularisation.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Working Paper — ₹525 L Capital, ₹35 L Excess & ₹14 L Obsolete Stores',
      prompt:
        'Document Stage 3’s complete findings: (1) ₹45.00 L withheld Shanti Nagar Canal MB #118 → True Capital ₹525.00 L (+₹25.00 L Capital Excess); (2) Demand No. 42 Net Excess = ₹35.00 L (₹1,235 vs ₹1,200 L; ₹10 L Rev + ₹25 L Cap) requiring Art. 205 PAC regularisation; (3) ₹14.00 L obsolete/rusted stores (₹9.5 L gates + ₹4.5 L cement → usable ₹76.00 L, 3 yrs unverified under C&AG Sec. 17); and (4) Clean ₹3.40 L GeM PVC pipe invoice.',
      guidanceNote:
        'Include exact figures (₹45 L, ₹525 L, ₹1,235 L, ₹35 L, ₹14 L, ₹76 L, ₹3.40 L) and mark statutory refs.',
      recommendedWords: '150–220 words',
      minWordCount: 105,
      modelAnswer: [
        'STAGE 3 WORKING PAPER — WORKS BILLS, STORES & EXCESS OVER GRANT',
        '1. Withheld Works Bill (EX-02): Shanti Nagar Feeder Canal MB #118 (₹45.00 L, signed 24 Mar 2026) was deliberately held in a drawer to dodge grant overflow. Accruing Dr. Capital Works / Cr. Unpaid Works Bills Payable ₹45.00 L lifts True Capital to ₹525.00 L (+₹25.00 L Capital Excess!).',
        '2. Net Excess Over Grant (EX-04): Revenue ₹710.00 L (+₹10 L excess) + Capital ₹525.00 L (+₹25 L excess) = ₹1,235.00 L vs ₹1,200.00 L Voted Grant = ₹35.00 L Net Excess requiring mandatory PAC examination & Art. 205 regularisation.',
        '3. Sec. 17 Stores Audit (EX-03): First physical count in 3 years identifies ₹14.00 L unusable stock (₹9.50 L rusted sluice gates + ₹4.50 L hardened cement) → Dr. Obsolete Stores Loss ₹14.00 L / Cr. Stores ₹14.00 L; Usable Stores = ₹76.00 L. Clean comparator: ₹3.40 L GeM PVC pipe order verified intact.',
        '4. Stage 4 Carry-Over: Consolidate exact ₹1,445.00 L Adjusted Outlay Ledger and draft C&AG Inspection Report!',
      ],
      keyTerms: [
        { term: '525.00', aliases: ['45.00', 'MB-118', 'Capital'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '35.00', aliases: ['1235', 'PAC', '205'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '14.00', aliases: ['76.00', 'Sec. 17', 'obsolete'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['3.40', 'GeM', 'excess'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Withheld Bill & ₹525 L Capital',
          detail: 'Accrues ₹45 L MB-118 bill → True Capital ₹525 L (+₹25 L excess).',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: '₹35 L Net Excess & Art. 205',
          detail: 'Reconciles ₹1,235 vs ₹1,200 L = ₹35 L excess (₹10 L Rev + ₹25 L Cap) for PAC.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Sec. 17 Stores Write-Down & Clean Sample',
          detail: 'Quantifies ₹14 L loss (usable ₹76 L) & cites clean ₹3.40 L GeM invoice.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Start with ₹45 L MB-118 bill → True Capital ₹525 L, then ₹35 L Net Excess.',
        level2: 'Add ₹14 L obsolete stores (usable ₹76 L) under C&AG Sec. 17.',
        level3: 'Mention clean ₹3.40 L GeM PVC pipe invoice & hand off to Stage 4’s ₹1,445 L ledger.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect MB-118 Withheld Bill, Central Yard Stores Count, and GeM Pipe Order.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'Shanti Nagar Canal MB #118 (EX-02)',
        description: 'Certified March work bill held in drawer until April',
        recordedAmountLabel: '₹45.00 L Omitted',
        vouchingResult: 'CUT-OFF BREACH: True Capital jumps ₹480 → ₹525 L (+₹25 L Excess)!',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Central Yard Stores (EX-03)',
        description: '3-year overdue physical count of gates & cement',
        recordedAmountLabel: '₹14.00 L Loss',
        vouchingResult: 'SEC. 17 BREACH: Usable Stores drops ₹90 → ₹76.00 L!',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'GeM PVC Pipe Order (EX-06)',
        description: '200m irrigation pipes bought cleanly on GeM',
        recordedAmountLabel: '₹3.40 L Valid',
        vouchingResult: 'Clean comparator: Physically verified intact in stock.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — ₹35 L Net Excess Over Grant & ₹14 L Obsolete Stores',
        prompt: 'Record Condition, Criteria & Effect feeding Stage 4.',
        modelCondition: '₹45 L certified MB-118 withheld; ₹14 L rusted gates & damaged cement unverified 3 yrs.',
        modelCriteria: 'Constitution Art. 205 (PAC Excess Regularisation) & C&AG Sec. 17.',
        modelEffect: 'True Capital ₹525 L; Net Excess ₹35 L; Usable Stores ₹76 L → Adjusted TB ₹1,445 L!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: '₹45 L Withheld Bill → ₹35 L Net Excess Over Grant',
      summary: 'Caught drawer-held MB #118 bill, exposing ₹25 L Capital excess + ₹10 L Revenue excess = ₹35 L PAC item.',
      provingExhibitIds: ['s3-ex-02', 's3-ex-04'],
      standardReference: 'Constitution Art. 205',
      detectionCalculationIds: ['s3-calc-01', 's3-calc-02'],
      detectionDecisionIds: ['s3-dec-01', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: '₹14 L Obsolete Stores Write-Down (C&AG Sec. 17)',
      summary: 'Quantified rusted sluice gates & hardened cement inside unverified ₹90 L stores yard.',
      provingExhibitIds: ['s3-ex-03', 's3-ex-05'],
      standardReference: 'C&AG (DPC) Act Sec. 17',
      detectionCalculationIds: [],
      detectionDecisionIds: ['s3-dec-02'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why must Revenue Excess (₹10 L) and Capital Excess (₹25 L) be tracked separately even if total grant were adequate?',
      standardReference: 'Constitution Art. 204/205',
      suggestedAnswer:
        'Revenue and Capital are watertight legislative sections; savings in one cannot automatically absorb excess in the other without formal Appropriation/Supplementary/Excess regularisation.',
    },
    {
      id: 's3-fu-02',
      question: 'Why does the ₹14.00 L Obsolete Stores Loss NOT raise the ₹35.00 L Excess Over Grant figure?',
      standardReference: 'Government Cash-Basis Accounting & Sec. 17',
      suggestedAnswer:
        'The stores were purchased and charged in prior years; ₹14.00 L is a physical asset valuation loss / custody observation under Sec. 17, not new cash outflow against FY 2025–26 grants.',
    },
  ],
};
