import type { InterCaseDefinition } from '../types';
import { ENT_NGO_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_NGO_STAGE_3: InterCaseDefinition = {
  id: 'ent-ngo-stage-3',
  clientId: 'ent-ngo',
  caseCode: 'ENT-NGO-S3',
  mode: 'inter',
  title: 'Stage 3: Trace Local Bank Commingling & FCRA Fixed Assets',
  subtitle:
    'CORE TWIST: ₹14.00 L Foreign Money Swept Into Local Bank (₹9 L Spent + ₹5 L Trapped) & ₹4.00 L Missing FC Solar Pump → Surplus ₹36.00 L',
  auditType:
    'NGO With Foreign Contributions Complete Audit (Stage 3 of 4) — Aasha Rural Health Foundation (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Sec. 17 Commingling & FCRA Asset Register',
      penaltyPoints: 3,
      summary:
        'Using foreign money from a local (domestic) account breaks the core segregation rule of FCRA Sec. 17 — even when spent on legitimate charity! Meanwhile, every FC-funded asset must be separately tagged and physically accounted for.',
      keyPoints: [
        'CORE TWIST (EX-02): ₹4.80 + ₹4.20 + ₹5.00 = ₹14.00 L foreign money swept into Local Bank (₹9.00 L spent + ₹5.00 L trapped inside ₹28.00 L Local Bank!).',
        'Asset Mislabel (EX-03): ₹20.00 L FC assets (₹14 L ambulances + ₹6 L solar pumps) wrongly tagged "Domestic General Assets."',
        'Missing Asset Write-Off: ₹4.00 L Khargone solar pump missing → PPE ₹90.00 → ₹86.00 L; Adjusted Surplus = ₹40.00 − ₹4.00 = ₹36.00 L!',
      ],
      references: [
        'FCRA Sec. 17 (Zero Commingling) & Form FC-4 Asset Register',
        'AS 10 (PPE Derecognition) · SA 501 & SA 505',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore clinic brooms (EX-06). Focus on the NEFT Sweep Trace (EX-02), PPE Register (EX-03), and Bank Confirmations (EX-04).',
        level2: 'Spot ₹14.00 L FC swept to Local Bank & ₹4.00 L missing Khargone solar pump inside ₹20.00 L mislabelled FC assets!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum the three NEFT sweeps from Bhopal FCRA Utilisation Bank into Local Bank (EX-02).',
        level2: '4.80 + 4.20 + 5.00.',
        level3: 'Total Foreign Funds Commingled into Local Account = 14.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract the ₹4.00 L missing FC solar pump write-off (EX-03) from Draft Surplus (₹40.00 L).',
        level2: '40.00 − 4.00.',
        level3: 'Adjusted Total Surplus = 36.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does spending the ₹9.00 L on real clinic bills erase a Sec. 17 Local Bank mixing violation?',
        level2: 'Check EX-05: NO! FCRA Sec. 17 demands strict bank segregation — charitable end-use never cures commingling.',
        level3: 'Report full ₹14.00 L Sec. 17 mixing breach, return trapped ₹5.00 L to FCRA bank, re-tag ₹16.00 L FC PPE, and write off ₹4.00 L missing pump.',
      },
      'written-report': {
        level1: 'Cite ₹14.00 L sweep (₹9 L spent + ₹5 L unspent), ₹22 L total Sec. 17 exposure (+ ₹8 L Deccan Commercial Bank), ₹20 L mislabelled FC PPE, ₹4 L write-off → PPE ₹86 L & Surplus ₹36 L.',
        level2: 'Note SA 505 confirmation of ₹66 L total cash/bank and clean ₹0.45 L broom bill.',
        level3: 'Carry Adjusted BS (₹176.00 L) into Stage 4’s Modified Audit Report & Compliance Memo!',
      },
    },
  },

  briefing: {
    clientName: 'Aasha Rural Health Foundation',
    entityProfile: 'Stage 3 — Forensic Bank Sweep Trace & FCRA Fixed Asset Audit (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Fund Segregation & PPE Verification',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'FCRA Sec. 17 (Zero Commingling) & FCRA Asset Register',
      'AS 10 Property, Plant & Equipment (Derecognition)',
      'SA 501 Physical Verification & SA 505 Bank Confirmations',
    ],
    background: [
      'Following Stage 1’s clue about an informal "FC-to-Local sweep" policy, you pull NEFT records out of Bhopal FCRA Utilisation Bank — exposing the CORE TWIST: ₹14.00 Lakhs of foreign money swept directly into the Local (Domestic) Bank Account!',
      '₹9.00 L has already been spent from the Local Account on mixed clinic/vendor bills, while ₹5.00 L STILL sits trapped inside the ₹28.00 L Local Bank closing balance. Meanwhile, physical PPE inspection reveals ₹20.00 L of FC-funded ambulances and solar pumps mislabelled as "Domestic General Assets" — and one ₹4.00 L solar pump is missing!',
      'Quantify the commingling, adjust PPE (₹90.00 → ₹86.00 L) and Surplus (₹40.00 → ₹36.00 L), and prepare the complete breach pack for Stage 4.',
    ],
    objectives: [
      'Quantify ₹14.00 L FC swept into Local Bank (₹9 L spent + ₹5 L unspent trapped).',
      'Flag ₹20.00 L mislabelled FC-funded PPE & verify remaining ₹16.00 L for FCRA Asset Register re-tagging.',
      'Write off ₹4.00 L missing Khargone solar pump (PPE → ₹86.00 L; Surplus → ₹36.00 L).',
      'Reconcile SA 505 bank balances (₹66.00 L total; ₹43.00 L true liquid FC after ₹5 L return).',
    ],
    financialSnapshot: [
      { label: 'FC in Local A/c', value: '₹14.00 Lakhs', sublabel: '₹9 L spent + ₹5 L trapped!' },
      { label: 'Mislabelled FC PPE', value: '₹20.00 Lakhs', sublabel: '₹16 L re-tag + ₹4 L missing' },
      { label: 'Adjusted Net PPE', value: '₹86.00 Lakhs', sublabel: '₹90 L − ₹4 L write-off' },
      { label: 'Adjusted Surplus', value: '₹36.00 Lakhs', sublabel: '₹40 L − ₹4 L write-off' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Ritu Sharma: "This is the smoking gun. Never accept \'it was spent on charity anyway\' — Sec. 17 mandates bank-account isolation, and a missing FC solar pump cannot stay buried in Domestic PPE!"',
  },

  exhibits: ENT_NGO_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Total Foreign Funds Commingled Into Local Bank Account (₹ Lakhs)',
      prompt:
        'Using EX-02, sum all three NEFT sweeps transferring foreign contribution from Bhopal FCRA Utilisation Bank into the Domestic (Local) Bank Account in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 14.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 14.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-02'],
      solutionSteps:
        'NEFT-8821 (₹4.80 L) + NEFT-9104 (₹4.20 L) + NEFT-9477 (₹5.00 L) = ₹14.00 Lakhs total foreign contribution commingled into Local Bank (₹9.00 L already spent + ₹5.00 L unspent still inside ₹28.00 L Local Bank!).',
      hints: {
        level1: 'Add the three rows in EX-02.',
        level2: '4.80 + 4.20 + 5.00.',
        level3: 'Total Foreign Funds Commingled into Local Account = 14.00 ₹ Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Adjusted Consolidated Surplus After Missing PPE Write-Off (₹ Lakhs)',
      prompt:
        'Using EX-03, adjust Draft Surplus (₹40.00 L = ₹220.00 L Income − ₹180.00 L Exp) for the ₹4.00 L missing FC-funded Khargone solar water pump write-off.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 36.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 36.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-03'],
      solutionSteps:
        'Draft Surplus ₹40.00 L − Missing FC Solar Pump write-off ₹4.00 L = ₹36.00 Lakhs! (Consolidated Income ₹220.00 L − Adjusted Exp ₹184.00 L = ₹36.00 L; Net PPE drops ₹90.00 → ₹86.00 L!)',
      hints: {
        level1: 'Subtract the missing solar pump WDV (₹4.00 L) from Draft Surplus (₹40.00 L).',
        level2: '40.00 − 4.00.',
        level3: 'Adjusted Total Surplus = 36.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: '₹14.00 L Foreign Funds Swept Into Local (Domestic) Bank (EX-02 & EX-04)',
      context:
        '₹9.00 L of the swept FC was spent on genuine clinic bills (diesel, medicines, printing) and ₹5.00 L remains unspent inside the ₹28.00 L Local Bank.',
      prompt: 'How should the auditor classify and remediate this finding?',
      options: [
        {
          id: 'opt-d',
          text: 'Report the FULL ₹14.00 L as a material FCRA Sec. 17 commingling breach, disclose ₹9.00 L mixed spend reclassification in Form FC-4, and require immediate transfer of ₹5.00 L unspent FC back to the FCRA Utilisation Bank (₹38 → ₹43 L).',
        },
        {
          id: 'opt-a',
          text: 'Ignore ₹9.00 L because clinic bills were genuine; report only ₹5.00 L.',
        },
        {
          id: 'opt-b',
          text: 'Approve a permanent "revolving float" between FCRA and Local accounts.',
        },
        {
          id: 'opt-c',
          text: 'Ignore the entire ₹14.00 L since total bank cash reconciles to ₹66.00 L.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'FCRA Sec. 17 (Zero Commingling)',
      debriefExplanation:
        'Sec. 17 prohibits mixing foreign and domestic funds regardless of how laudable the expenditure is! Both the ₹9.00 L spent and ₹5.00 L unspent constitute reportable Sec. 17 violations, and the trapped ₹5.00 L must return to the FCRA account immediately.',
      hints: {
        level1: 'Does charitable end-use excuse mixing FC funds in a Local Bank account?',
        level2: 'Remember ₹9.00 L spent + ₹5.00 L unspent = ₹14.00 L total breach!',
        level3: 'Report the full ₹14.00 L Sec. 17 breach and require immediate return of ₹5.00 L.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: '₹20.00 L Mislabelled FC Assets & ₹4.00 L Missing Solar Pump (EX-03)',
      context:
        'Two FC-funded ambulances (₹14 L) and two solar pumps (₹6 L) sat inside "Domestic General Assets." Physical verification reveals the ₹4.00 L Khargone solar pump is missing.',
      prompt: 'What accounting and FCRA asset-register adjustments are required?',
      options: [
        {
          id: 'opt-b',
          text: 'Write off the missing ₹4.00 L solar pump (PPE ₹90 → ₹86 L; Surplus ₹40 → ₹36 L under AS 10), disclose unauthorized disposal/loss in Form FC-4, and re-tag the verified ₹16.00 L (ambulances ₹14 L + pump ₹2 L) inside the FCRA Asset Register.',
        },
        {
          id: 'opt-a',
          text: 'Leave all ₹20.00 L in Domestic General Assets to simplify Form FC-4.',
        },
        {
          id: 'opt-c',
          text: 'Re-tag ₹16.00 L but keep the missing ₹4.00 L pump capitalised until next year.',
        },
        {
          id: 'opt-d',
          text: 'Write off all ₹20.00 L immediately to Income & Expenditure.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'AS 10 Derecognition & FCRA Asset Register',
      debriefExplanation:
        'Verified FC assets (₹16.00 L) MUST be moved to the FCRA Asset Register, while the missing ₹4.00 L pump MUST be derecognised now (AS 10) and reported for MHA transparency!',
      hints: {
        level1: 'Separate verified assets (₹14 L + ₹2 L = ₹16 L) from the missing unit (₹4 L).',
        level2: 'Missing PPE must be derecognised immediately under AS 10.',
        level3: 'Write off ₹4.00 L (PPE → ₹86 L; Surplus → ₹36 L) & re-tag ₹16.00 L as FCRA Assets.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Accountant Claims "We Will Repay ₹14 L Next Quarter!"',
      context:
        'The Accountant argues that because Local Bank holds ₹28.00 L, the society can "quietly wire back ₹14 L in June" and skip mentioning the sweeps in FY 2025–26 audit papers.',
      dialogue: [
        {
          speaker: 'Chief Accountant',
          role: 'Aasha Rural Health Foundation',
          statement:
            'Look at SA 505 — Domestic Bank has ₹28 L! We will wire ₹14 L back to National Industrial Bank in June, so please leave Local Bank sweeps out of this year’s report.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject quiet concealment — historical FY 2025–26 Sec. 17 mixing CANNOT be erased by a subsequent refund. Record the ₹14.00 L breach in FY 2025–26 Form FC-4 & Compliance Memo, while recommending immediate return of the trapped ₹5.00 L (and board review of the ₹9.00 L spent).',
        },
        {
          id: 'opt-a',
          text: 'Accept the June promise and remove EX-02 from working papers.',
        },
        {
          id: 'opt-b',
          text: 'Backdate a ₹14.00 L bank entry to 31 March 2026.',
        },
        {
          id: 'opt-d',
          text: 'Report only the ₹8.00 L Deccan Commercial Bank deposit and skip the ₹14.00 L sweep.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'FCRA Sec. 17 & SA 250 / SA 230',
      debriefExplanation:
        'Subsequent remediation reduces ongoing exposure, but NEVER erases a non-compliance that actually occurred during FY 2025–26! Concealing or backdating bank entries violates ICAI ethics and SA 250.',
      hints: {
        level1: 'Can a June 2026 transfer erase a Sec. 17 breach that happened in Aug 2025–Feb 2026?',
        level2: 'Remember SA 230/250: audit evidence reflects facts as they occurred.',
        level3: 'Reject quiet concealment — disclose ₹14.00 L breach in FY 2025–26 & note ₹5.00 L immediate refund needed.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Working Paper — ₹14.00 L Local Bank Mixing & FCRA Asset Adjustments',
      prompt:
        'Document all Stage 3 findings: (1) ₹14.00 L FC swept into Local Bank (₹9.00 L spent + ₹5.00 L trapped inside ₹28.00 L Local Bank → total Sec. 17 exposure ₹22.00 L incl. ₹8 L Deccan Commercial Bank); (2) SA 505 bank reconciliation (₹66.00 L total; ₹43.00 L true liquid FC after ₹5 L return); (3) ₹20.00 L mislabelled FC assets (₹16.00 L re-tagged + ₹4.00 L missing Khargone pump written off → PPE ₹86.00 L, Surplus ₹36.00 L); and (4) Stage 4 final report readiness.',
      guidanceNote:
        'Cite exact values (₹14 L, ₹9 L, ₹5 L, ₹22 L, ₹66 L, ₹43 L, ₹20 L, ₹16 L, ₹4 L, ₹86 L, ₹36 L) and tags.',
      recommendedWords: '150–220 words',
      minWordCount: 105,
      modelAnswer: [
        'STAGE 3 WORKING PAPER — LOCAL BANK COMMINGLING & FCRA ASSETS',
        '1. Core Twist — Sec. 17 Commingling (EX-02): Three NEFT sweeps totaling ₹14.00 L (₹4.80 + ₹4.20 + ₹5.00 L) moved FC funds into Local Bank. ₹9.00 L was spent on mixed clinic bills and ₹5.00 L sits unspent inside ₹28.00 L Local Bank. Combined Sec. 17 exposure (incl. ₹8.00 L Deccan Commercial Bank receipt) = ₹22.00 L.',
        '2. SA 505 Bank Reconciliation (EX-04): Total cash/bank confirmed = ₹66.00 L (FCRA ₹38.00 L + Local ₹28.00 L). Immediately transfer ₹5.00 L unspent FC back to Bhopal FCRA Utilisation Bank → true liquid FC = ₹43.00 L.',
        '3. FCRA PPE & Write-Off (EX-03): ₹20.00 L FC assets were mislabelled Domestic General. Re-tag verified ₹16.00 L (ambulances ₹14 L + solar pump ₹2 L) into FCRA Asset Register. Write off missing ₹4.00 L Khargone pump (AS 10) → Net PPE = ₹86.00 L; Total Exp = ₹184.00 L; Adjusted Surplus = ₹36.00 L. Routine ₹0.45 L cleaning bill verified clean.',
        '4. Stage 4 Carry-Over: Adjusted BS = ₹176.00 L; finalize SA 705 Modified Audit Report & Form FC-4 / Form 10B Compliance Memo.',
      ],
      keyTerms: [
        { term: '14.00', aliases: ['9.00', '5.00', '22.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'Sec. 17', aliases: ['commingling', 'Local Bank'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '86.00', aliases: ['36.00', '4.00', 'Khargone'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '16.00', aliases: ['20.00', '43.00', 'VERIFY'], rubricPointId: 'r-01', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Local Bank Commingling Trace',
          detail: 'Breaks down ₹14 L sweep (₹9 L spent + ₹5 L unspent) and ₹22 L combined Sec. 17 exposure.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'FCRA Asset Segregation & Write-Off',
          detail: 'Re-tags ₹16 L FC assets, writes off ₹4 L missing pump → PPE ₹86 L & Surplus ₹36 L.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'SA 505 Cash Link & Stage 4 Handoff',
          detail: 'Confirms ₹66 L bank total / ₹43 L liquid FC & hands Adjusted BS (₹176 L) to Stage 4.',
          maxPoints: 2,
        },
      ],
      hints: {
        level1: 'State ₹14 L sweep (₹9 L spent + ₹5 L unspent), ₹22 L total Sec. 17, and ₹4 L missing pump write-off.',
        level2: 'Show Net PPE ₹90 → ₹86 L and Adjusted Surplus ₹40 → ₹36 L.',
        level3: 'Mention ₹66 L SA 505 bank total (₹43 L true liquid FC) and hand off to Stage 4.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch FC→Local NEFT Sweeps, PPE Physical Verification, SA 505 Bank Confirmations, and Cleaning Supplies Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'FC→Local Bank NEFT Sweeps (EX-02)',
        description: '3 sweeps (₹4.80 + ₹4.20 + ₹5.00 L) moving FC cash into Domestic account',
        recordedAmountLabel: '₹14.00 L Breach',
        vouchingResult: 'SEC. 17 CORE TWIST: ₹9.00 L spent via local account + ₹5.00 L trapped inside ₹28 L Local Bank!',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Khargone Solar Pump & FC PPE (EX-03)',
        description: '₹20.00 L FC assets buried inside Domestic PPE; 1 pump missing',
        recordedAmountLabel: '₹4.00 L Missing',
        vouchingResult: 'EXCEPTION: Write off ₹4.00 L (PPE → ₹86 L; Surplus → ₹36 L) & re-tag ₹16.00 L as FCRA PPE!',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'Clinic Cleaning Supplies (EX-06)',
        description: 'Routine domestic brooms & disinfectant cash memo',
        recordedAmountLabel: '₹0.45 L Valid',
        vouchingResult: 'Clean comparator: Genuine domestic petty-cash expense.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — ₹14 L Commingling & Missing ₹4 L FC Solar Pump',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 4.',
        modelCondition: '₹14 L FC swept to Local Bank (₹9 L spent + ₹5 L unspent); ₹20 L FC PPE mislabelled; ₹4 L pump missing.',
        modelCriteria: 'FCRA Sec. 17, FCRA Asset Register & AS 10.',
        modelEffect: 'PPE → ₹86 L, Surplus → ₹36 L, ₹22 L combined Sec. 17 breach → Stage 4 Modified Report.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: '₹14.00 L Foreign Funds Used From Local Bank (Core Twist)',
      summary: 'Traced all 3 NEFT sweeps (₹9 L spent + ₹5 L trapped) and refused quiet concealment via a June repayment.',
      provingExhibitIds: ['s3-ex-02', 's3-ex-04'],
      standardReference: 'FCRA Sec. 17',
      detectionCalculationIds: ['s3-calc-01'],
      detectionDecisionIds: ['s3-dec-01', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: '₹20.00 L Mislabelled FC PPE & ₹4.00 L Missing Solar Pump',
      summary: 'Re-tagged verified ₹16.00 L FC assets and wrote off missing ₹4.00 L Khargone pump (Surplus ₹36.00 L).',
      provingExhibitIds: ['s3-ex-03', 's3-ex-05'],
      standardReference: 'AS 10 & FCRA Asset Register',
      detectionCalculationIds: ['s3-calc-02'],
      detectionDecisionIds: ['s3-dec-02'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'If foreign funds swept into a Local (Domestic) Bank Account are spent exclusively on legitimate village health clinics, is there still a violation of FCRA Sec. 17?',
      standardReference: 'FCRA Sec. 17',
      suggestedAnswer:
        'Yes — Sec. 17 mandates strict segregation of foreign and domestic funds in designated/utilisation FCRA accounts. Charitable end-use does NOT cure commingling or unauthorized local-account disbursement.',
    },
    {
      id: 's3-fu-02',
      question: 'Why must ₹16.00 L of verified FC-funded ambulances and solar pumps be segregated from "Domestic General Assets" even though the society owns both?',
      standardReference: 'FCRA Asset Register / Form FC-4',
      suggestedAnswer:
        'FCRA requires separate tracking of assets acquired out of foreign contributions — for Form FC-4 disclosure, disposal restrictions, and statutory custody rules if registration is suspended or cancelled.',
    },
  ],
};
