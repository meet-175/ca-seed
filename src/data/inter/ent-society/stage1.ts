import type { InterCaseDefinition } from '../types';
import { ENT_SOCIETY_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_SOCIETY_STAGE_1: InterCaseDefinition = {
  id: 'ent-society-stage-1',
  clientId: 'ent-society',
  caseCode: 'ENT-SOCIETY-S1',
  mode: 'inter',
  title: 'Stage 1: Bye-Laws, Registration & Committee Powers',
  subtitle:
    'Balanced ₹280 L TB, 8-Month Overdue Registrar Filing & Two Invalid 4/9 Quorum Meetings',
  auditType:
    'Registered Society Complete Audit (Stage 1 of 4) — Navrang Cultural & Literary Society (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Society Bye-Laws, Quorum & Registrar Filings',
      penaltyPoints: 3,
      summary:
        'A registered society audit begins with the Societies Registration Act, registered Bye-Laws (delegation limits & quorum), restricted-fund rules, and statutory Registrar filings before vouching revenue or expenses.',
      keyPoints: [
        'Bye-Law 10 Limits (EX-01): Secretary ≤ ₹0.50 L; Secretary+Treasurer ≤ ₹2.00 L; Committee > ₹2.00 L (QUORUM 5/9!); AGM > ₹10.00 L; NO invoice splitting!',
        'Invalid Quorum Meetings (EX-03): 14 Nov 2025 & 19 Jan 2026 had ONLY 4/9 members — any approval passed there is INVALID and must be tested in Stage 2!',
        'Draft Baseline (EX-02): Income ₹150.00 L | Exp ₹120.00 L | Surplus ₹30.00 L | Restricted Fund ₹36 L vs Restricted FDs ₹26 L (early warning!).',
      ],
      references: [
        'Societies Registration Act, 1860 & State Rules',
        'Bye-Laws 10 (Authority/Quorum), 16 (Restricted Funds) & 21 (PPE)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Skip the LED tube-light bill (EX-06). Inspect EX-01 (Bye-Laws), EX-02 (TB), EX-03 (Attendance), EX-04 (Registrar), and EX-05 (Law ref).',
        level2: 'Spot the 8-month overdue Registrar return AND the 4/9 attendance on 14 Nov 2025 & 19 Jan 2026 (< 5/9 quorum)!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum the three income credits in EX-02: Membership Fees + State Arts Grants + Hall Hire/Workshops/Interest.',
        level2: '56.00 + 64.00 + 30.00.',
        level3: 'Draft Total Income = 150.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract Draft Expenses (52 + 36 + 32 = ₹120.00 L) from Draft Total Income (₹150.00 L).',
        level2: '150.00 − 120.00.',
        level3: 'Draft Reported Surplus = 30.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does an approval passed by 4 of 9 committee members satisfy Bye-Law 10’s 5-member quorum?',
        level2: 'Check EX-03 (19 Jan 2026 festival catering approval) and EX-04 (overdue Registrar filings).',
        level3: 'Refuse to waive quorum defects: flag both overdue filings & 19 Jan meeting for 100% Stage 2 vouching.',
      },
      'written-report': {
        level1: 'State ₹280 L TB, ₹150 L Income, ₹30 L Surplus, Bye-Law 10 caps, 8-month Registrar default, and invalid 4/9 meetings.',
        level2: 'Mention the ₹36 L Restricted Fund vs ₹26 L FDs warning leading into Stages 2–3!',
        level3: 'Mark State Societies Act & Income-tax status.',
      },
    },
  },

  briefing: {
    clientName: 'Navrang Cultural & Literary Society',
    entityProfile: 'Registered Society · Reg. SOC/PUNE/29417 · Pune (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Bye-Laws, Registration & Powers',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Societies Registration Act, 1860 & State Rules',
      'Registered Bye-Laws 10, 16 & 21 · SA 250 / SA 315',
      'Income-tax Status (Sec. 12AB vs AOP)',
    ],
    background: [
      'Navrang Cultural & Literary Society operates a public library, reading halls, and annual heritage festival, reporting a balanced ₹280.00 Lakhs Draft Trial Balance, ₹150.00 L Draft Income, and ₹30.00 L Draft Surplus for FY 2025–26.',
      'Your opening governance audit catches two serious red flags: FY 2024–25 annual returns with the Registrar of Societies are 8 MONTHS OVERDUE, AND two Committee meetings (14 Nov 2025 & 19 Jan 2026) lacked the mandatory 5/9 quorum (only 4 attended)!',
      'Confirm Draft Income and Surplus, document the Bye-Law 10 delegation matrix, and trigger 100% Stage 2 vouching of festival & repair approvals.',
    ],
    objectives: [
      'Verify balanced ₹280.00 L Draft TB, ₹150.00 L Draft Income, and ₹30.00 L Draft Surplus.',
      'Flag 8-month overdue Registrar filings (Committee list & audited accounts).',
      'Invalidate 14 Nov 2025 & 19 Jan 2026 meetings (4/9 < 5/9 quorum under Bye-Law 10).',
      'Note early Restricted Fund warning (₹36 L fund vs ₹26 L FDs) & launch Stage 2 vouching.',
    ],
    financialSnapshot: [
      { label: 'Draft Trial Balance', value: '₹280.00 Lakhs', sublabel: 'Dr. = Cr. (31 Mar 2026)' },
      { label: 'Draft Total Income', value: '₹150.00 Lakhs', sublabel: 'Fees ₹56 + Grants ₹64 + Other ₹30' },
      { label: 'Draft Surplus', value: '₹30.00 Lakhs', sublabel: 'Exp ₹120.00 L (BS ₹160.00 L)' },
      { label: 'Quorum Failures', value: '2 of 6 Meetings', sublabel: '4/9 present (< 5/9 required!)' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Sanjay Patwardhan: "Always count heads in the attendance register before trusting a single Committee approval! Those two 4/9 meetings on 14 Nov and 19 Jan will blow open Stage 2’s festival expense vouching."',
  },

  exhibits: ENT_SOCIETY_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft Total Income (Before Restricted Grant Check)',
      prompt:
        'Using EX-02, sum all three income credits in the Draft Trial Balance (Annual Membership Fees + State Arts Grants + Hall Hire, Workshops & FD Interest) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 150.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 150.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Total Income = Membership Fees ₹56.00 + State Arts Grants ₹64.00 + Hall Hire/Workshops/FD Interest ₹30.00 = ₹150.00 Lakhs. (Note: Stage 2 will test whether ₹8.00 L inside Grants is restricted/unspent!)',
      hints: {
        level1: 'Sum the bottom three credit accounts in EX-02 (56 + 64 + 30).',
        level2: '120.00 + 30.00.',
        level3: 'Draft Total Income = 150.00 ₹ Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Draft Reported Surplus (Before Stages 2–3 Adjustments)',
      prompt:
        'Subtract Total Draft Expenses (Heritage Festival ₹52 + Library/Workshops ₹36 + Admin/Repairs ₹32) from Draft Total Income (₹150.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 30.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 30.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Total Expenses = ₹52.00 + ₹36.00 + ₹32.00 = ₹120.00 L. Draft Reported Surplus = ₹150.00 − ₹120.00 = ₹30.00 Lakhs (Draft BS = Assets ₹160.00 L = General Fund ₹112 + Restricted Fund ₹36 + Creditors ₹12).',
      hints: {
        level1: 'Add the three expense lines (52 + 36 + 32 = 120) and subtract from ₹150.00 L.',
        level2: '150.00 − 120.00.',
        level3: 'Draft Reported Surplus = 30.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Two Committee Meetings Lacked Mandatory 5/9 Quorum (EX-01 & EX-03)',
      context:
        'Attendance logs prove only 4 of 9 members attended the 14 Nov 2025 & 19 Jan 2026 meetings — below Bye-Law 10’s 5-member quorum — yet 19 Jan minutes are cited as approving Festival Catering!',
      prompt: 'How must the auditor treat decisions taken at those two meetings?',
      options: [
        {
          id: 'opt-a',
          text: 'Treat all resolutions passed at both 4/9 meetings as INVALID for authorisation purposes under Bye-Law 10, and audit 100% of related Festival & Admin expenses in Stage 2!',
        },
        {
          id: 'opt-b',
          text: 'Accept 4/9 as "almost a majority" so the Festival Catering approval remains valid.',
        },
        {
          id: 'opt-c',
          text: 'Ignore quorum defects because the Hon. Secretary signed the minutes.',
        },
        {
          id: 'opt-d',
          text: 'Average attendance across all 6 meetings (35 ÷ 6 = 5.8) to declare every meeting valid.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'Bye-Law 10 Quorum Rule & Ultra Vires Acts',
      debriefExplanation:
        'Quorum is tested meeting-by-meeting — NEVER averaged across the year! A meeting with 4/9 members (< 5/9) cannot legally transact business or approve expenditures above the officer cap.',
      hints: {
        level1: 'Can a 4-member meeting pass valid resolutions when Bye-Law 10 mandates 5/9 quorum?',
        level2: 'Notice Festival Catering approval is cited directly from the invalid 19 Jan 2026 meeting!',
        level3: 'Treat both meetings as INVALID and audit 100% of related Stage 2 expenses.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: '8-Month Overdue Registrar of Societies Annual Returns (EX-04)',
      context:
        'FY 2024–25 Managing Committee list & audited statements have NOT been filed with the Registrar of Societies (8 months overdue).',
      prompt: 'What is the proper audit response?',
      options: [
        {
          id: 'opt-c',
          text: 'Document as a statutory non-compliance (SA 250 / Societies Registration Act), assess late-fee/penalty exposure, and include mandatory remediation in the Committee Letter & final report.',
        },
        {
          id: 'opt-a',
          text: 'Ignore FY 2024–25 overdue filings because your audit covers FY 2025–26.',
        },
        {
          id: 'opt-b',
          text: 'Wait until the Registrar issues a court summons before mentioning it.',
        },
        {
          id: 'opt-d',
          text: 'Backdate an acknowledgement slip to close the file.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'Societies Registration Act, Sec. 4 & SA 250',
      debriefExplanation:
        'Ongoing statutory non-compliance exposes the Society and its office-bearers to fines and regulatory scrutiny — disclose it prominently and recommend immediate filing.',
      hints: {
        level1: 'Is an 8-month overdue statutory return irrelevant just because it relates to last year’s list?',
        level2: 'Apply SA 250 (compliance with laws & regulations).',
        level3: 'Document as statutory non-compliance and escalate in Committee Letter & final report.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Secretary Claims "Cultural Societies Don’t Follow Corporate Caps" (EX-01)',
      context:
        'The Hon. Secretary tells you to ignore Bye-Law 10 caps & split-billing checks because "we are volunteer art lovers, not a listed company."',
      dialogue: [
        {
          speaker: 'Hon. Secretary',
          role: 'Navrang Cultural Society',
          statement:
            'We aren’t a Tata company! Volunteers shouldn’t be bogged down by ₹0.50 L limits or quorum counts — just check that the bank reconciles!',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Firmly refuse: Registered Bye-Laws are legally binding on every office-bearer under the Societies Registration Act — schedule full Stage 2 vouching of Festival, Admin & Grant approvals.',
        },
        {
          id: 'opt-a',
          text: 'Agree to check only bank reconciliations and skip Bye-Law 10 approvals.',
        },
        {
          id: 'opt-c',
          text: 'Waive Bye-Law 10 caps automatically for volunteer office-bearers.',
        },
        {
          id: 'opt-d',
          text: 'Skip reviewing split invoices so the AGM stays friendly.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'Societies Registration Act & Auditor Duty to Members',
      debriefExplanation:
        'Volunteer status never excuses bypassing member-approved Bye-Laws! Bye-Law 10 protects public/member funds from unilateral spending and must be audited in full.',
      hints: {
        level1: 'Are Bye-Laws optional guidelines or legally binding rules protecting members’ funds?',
        level2: 'Check EX-05: who sets the authority matrix?',
        level3: 'Firmly refuse and perform full Stage 2 vouching of approvals and grants.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — Bye-Laws, Quorum Failures & Overdue Filings',
      prompt:
        'Draft a concise Stage 1 Memo covering: (1) Draft TB (₹280 L), Income (₹150 L) & Surplus (₹30 L); (2) Bye-Law 10 spending caps (₹0.50 L / ₹2.00 L / ₹10.00 L), 5/9 quorum & anti-splitting rule; (3) 8-month overdue Registrar filings & two invalid 4/9 meetings (14 Nov & 19 Jan); and (4) Stage 2–3 triggers (Festival/Admin approvals, ₹64 L Grants & ₹36 L Restricted Fund vs ₹26 L FDs).',
      guidanceNote:
        'Include exact figures (₹280 L, ₹150 L, ₹120 L, ₹30 L, ₹0.50 L, ₹2.00 L, 4/9 vs 5/9) and mark State Act.',
      recommendedWords: '150–220 words',
      minWordCount: 105,
      modelAnswer: [
        'STAGE 1 PLANNING MEMO — NAVRANG CULTURAL & LITERARY SOCIETY (FY 2025–26)',
        '1. Draft Baseline (EX-02): Balanced TB = ₹280.00 L. Draft Income = ₹150.00 L (Fees ₹56 + Grants ₹64 + Other ₹30); Draft Exp = ₹120.00 L; Draft Surplus = ₹30.00 L (Draft BS = ₹160.00 L). Early warning: Restricted Fund ₹36 L already exceeds Restricted FDs ₹26 L!',
        '2. Bye-Law Governance Matrix (EX-01): Registered under Societies Registration Act, 1860 & State Rules. Bye-Law 10 caps Secretary ≤ ₹0.50 L, Secretary+Treasurer ≤ ₹2.00 L, Committee > ₹2.00 L (5/9 quorum), AGM > ₹10.00 L; invoice splitting barred. Bye-Law 16 requires ring-fenced FDs; Bye-Law 21 mandates annual PPE checks.',
        '3. Stage 1 Findings (EX-03/04): (a) FY 2024–25 Registrar filings (Committee list & audited accounts) are 8 months overdue; (b) 14 Nov 2025 & 19 Jan 2026 meetings had only 4/9 members (< 5/9 quorum) → invalid!',
        '4. Stage 2–3 Triggers: 100% vouching of Festival/Admin approvals, State Arts Grant restrictions (₹64 L), Restricted Fund FD gap, and PPE physical verification.',
      ],
      keyTerms: [
        { term: '150.00', aliases: ['30.00', '280.00'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'Bye-Law 10', aliases: ['0.50', '2.00', 'split'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'quorum', aliases: ['4/9', '5/9', '19 Jan'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'Registrar', aliases: ['8 month', 'overdue', 'VERIFY'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Draft Baseline & Bye-Law 10 Authority Matrix',
          detail: 'Reports ₹280 L TB, ₹150 L Income, ₹30 L Surplus & Bye-Law 10 limits (₹0.50 / ₹2 / ₹10 L & anti-splitting).',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Invalid Quorum Meetings & Overdue Registrar Filing',
          detail: 'Flags 14 Nov & 19 Jan (4/9 < 5/9) and 8-month overdue Registrar filing with.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Stage 2–3 Investigation Plan',
          detail: 'Triggers Festival/Admin approval checks, Grant restriction audit & ₹36 L vs ₹26 L FD gap review.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Include ₹280 L TB, ₹150 L Income, ₹30 L Surplus, Bye-Law 10 caps, 4/9 quorum & 8-month Registrar delay.',
        level2: 'Flag the early ₹36 L Restricted Fund vs ₹26 L FDs warning.',
        level3: 'Mark State Societies Act & Income-tax status.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Bye-Laws, Attendance Register, Registrar Filing Status, and LED Tube-Light Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'Attendance & Quorum Register (EX-03)',
        description: '14 Nov 2025 & 19 Jan 2026 recorded 4/9 members vs mandatory 5/9',
        recordedAmountLabel: '2 Invalid Mtgs',
        vouchingResult: 'GOVERNANCE EXCEPTION: All resolutions passed on 19 Jan (incl. catering!) are INVALID → audit in S2!',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Registrar Annual Filing File (EX-04)',
        description: 'FY 2024–25 Committee list & accounts unfiled for 8 months',
        recordedAmountLabel: '8 Mo Overdue',
        vouchingResult: 'STATUTORY EXCEPTION: Penalty exposure under Societies Registration Act.',
        linkedExhibitId: 's1-ex-04',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'Reading Hall LED Tubes (EX-06)',
        description: 'Single-signature bill within ₹0.50 L Secretary cap',
        recordedAmountLabel: '₹0.19 L Maint.',
        vouchingResult: 'Clean comparator: Properly authorised routine repair.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Finding — Quorum Failures & Overdue Registrar Filings',
        prompt: 'Record the governance & statutory exceptions carrying into Stage 2.',
        modelCondition: '2 of 6 Committee meetings lacked 5/9 quorum (4/9 present); FY 2024–25 Registrar returns 8 months overdue.',
        modelCriteria: 'Bye-Law 10 & Societies Registration Act.',
        modelEffect: 'Invalidates 19 Jan approvals; launches 100% Stage 2 vouching of Festival/Admin expenses & grants.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Invalid 4/9 Quorum Meetings (EX-01 & EX-03)',
      summary: 'Caught 14 Nov 2025 & 19 Jan 2026 failing Bye-Law 10’s 5/9 quorum — undermining Stage 2’s catering approval.',
      provingExhibitIds: ['s1-ex-01', 's1-ex-03'],
      standardReference: 'Bye-Law 10 Quorum Mandate',
      detectionCalculationIds: ['s1-calc-01', 's1-calc-02'],
      detectionDecisionIds: ['s1-dec-01', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-01'],
    },
    {
      id: 's1-iss-02',
      title: '8-Month Overdue Registrar Filings (EX-04)',
      summary: 'Documented overdue Sec. 4 Committee list & audited statements under Societies Registration Act.',
      provingExhibitIds: ['s1-ex-04', 's1-ex-05'],
      standardReference: 'Societies Registration Act',
      detectionDecisionIds: ['s1-dec-02'],
      detectionSampleIds: ['s1-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why must a Society auditor check the Attendance Register alongside Committee Minute Books?',
      standardReference: 'Bye-Laws & Authority Verification',
      suggestedAnswer:
        'A resolution written in the minutes is legally void if the meeting lacked quorum (here 4/9 vs 5/9 mandatory under Bye-Law 10). Checking attendance proves whether approvals were actually valid.',
    },
    {
      id: 's1-fu-02',
      question: 'What annual filing obligation arises under Section 4 of the Societies Registration Act, 1860?',
      standardReference: 'Societies Registration Act, Sec. 4',
      suggestedAnswer:
        'Filing an annual list of names, addresses, and occupations of Managing Committee members (and audited statements under State Amendments) with the Registrar of Societies within the prescribed time limit.',
    },
  ],
};
