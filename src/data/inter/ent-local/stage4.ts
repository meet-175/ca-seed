import type { InterCaseDefinition } from '../types';
import { ENT_LOCAL_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_LOCAL_STAGE_4: InterCaseDefinition = {
  id: 'ent-local-stage-4',
  clientId: 'ent-local',
  caseCode: 'ENT-LOCAL-S4',
  mode: 'inter',
  title: 'Stage 4: Audit Observations & Local Body Audit Report',
  subtitle:
    'Adjusted BS ₹652.00 L · ₹48.00 L Part-II DLFA Paras · Reject 14 Apr Float Note · Issue Modified Local Body Report!',
  auditType:
    'Local Body (Municipality) Complete Audit (Stage 4 of 4) — Indrapura Municipal Council (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Local Body Audit Report & Part-II DLFA Paras',
      penaltyPoints: 3,
      summary:
        'Local Fund Audit protects taxpayers regardless of election calendars! Reject retrospective committee memos, quantify non-overlapping Part-II financial irregularities clearly, and trigger surcharge & remediation accountability.',
      keyPoints: [
        'Exact Adjusted BS (EX-01): PPE ₹340 + Treasury/FDs ₹199 + Cash ₹13 + Arrears ₹50 + Adv ₹50 = ₹652.00 L (General ₹410 + Cap Res ₹150 + Surplus ₹10 + Unspent Grant ₹22 + Ret/EMD ₹60 = ₹652.00 L!).',
        'Total Part-II Irregularities (EX-02): ₹14.00 L unbanked tax + ₹12.00 L split works + ₹22.00 L false UC = ₹48.00 Lakhs!',
        'Void 14 Apr Memo (EX-03) & Election Email (EX-04): Zero retroactive cure & zero suppression before civic polls!',
      ],
      references: [
        'State Municipal Act, Local Fund Audit Act & DLFA Surcharge Rules',
        'SA 705 (Modified Opinions) & ICAI Code of Ethics',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the ₹0.12 L photocopy bill (EX-06). Focus on Adjusted BS (EX-01), Part-II Paras (EX-02), 14 Apr Memo (EX-03), and Commissioner Email (EX-04).',
        level2: 'Spot exact ₹652.00 L BS, ₹48.00 L irregularities, void 14 Apr float note & election-pressure email!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum Adjusted Assets (or Funds & Liabilities) in EX-01.',
        level2: '340 + 199 + 13 + 50 + 50.',
        level3: 'Final Adjusted Balance Sheet Total = 652.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Sum the 3 non-overlapping Part-II Audit Paras in EX-02.',
        level2: '14.00 + 12.00 + 22.00.',
        level3: 'Total Major Financial Irregularities = 48.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Should ₹48.00 L of taxpayer irregularities be hidden in a "verbal briefing" because elections are in 45 days?',
        level2: 'Check EX-04: NEVER — public accountability matters MOST before civic elections!',
        level3: 'Stand firm — reject 14 Apr float note, issue Modified Local Body Report & publish Part-II DLFA Observations!',
      },
      'written-report': {
        level1: 'Draft EX-05 deliverable: Modified Report (₹652 L BS, ₹10 L Surplus, ₹13 L Cash, ₹22 L Grant Liab) + Part-II Paras (₹14 + ₹12 + ₹22 = ₹48 L) + asset para.',
        level2: 'Reject 14 Apr float note, recommend DLFA surcharge & revised ₹58 L UC.',
        level3: 'Mark State Municipal / Local Fund Audit Acts.',
      },
    },
  },

  briefing: {
    clientName: 'Indrapura Municipal Council',
    entityProfile: 'Stage 4 — Audit Observations, Election Pressure & Final Local Body Report (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: Modified Report & Part-II DLFA Observations',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Local Fund Audit Act / DLFA Part-II Reporting & Surcharge',
      'SA 705 Modified Opinions & ICAI Code of Ethics',
      'NMAM Final Accounts Presentation',
    ],
    background: [
      'Every Stage 1–3 adjustment now balances cleanly in the exact ₹652.00 Lakhs Adjusted Balance Sheet (Cash ₹13.00 L, Unspent Tied Grant Liability ₹22.00 L, Adjusted Surplus ₹10.00 L) — exposing ₹48.00 Lakhs of non-overlapping Part-II financial irregularities!',
      'At sign-off, the Municipal President issues a 14 April memo purporting to retroactively allow 25-day counter-cash holding, AND the Commissioner emails asking to bury ₹48.00 L inside a "confidential verbal briefing" until after civic elections in 45 days!',
      'Reject both maneuvers and deliver the final Modified Local Body Audit Report plus Part-II DLFA Audit Observations Schedule.',
    ],
    objectives: [
      'Lock Final Adjusted Balance Sheet Total = ₹652.00 Lakhs (Dr. = Cr. exact!).',
      'Confirm Total Major Financial Irregularities = ₹48.00 Lakhs (₹14 + ₹12 + ₹22 L).',
      'Reject the void 14 April float note & withstand civic-election pressure.',
      'Issue Modified Local Body Audit Report + Part-II DLFA Observations Schedule.',
    ],
    financialSnapshot: [
      { label: 'Adjusted BS Total', value: '₹652.00 Lakhs', sublabel: 'Dr. = Cr. exact!' },
      { label: 'Part-II Paras', value: '₹48.00 Lakhs', sublabel: '₹14 + ₹12 + ₹22 L' },
      { label: 'Adjusted Surplus', value: '₹10.00 Lakhs', sublabel: 'Draft ₹35 → ₹10 L' },
      { label: 'DLFA Action', value: 'Surcharge', sublabel: 'Cash & false UC review!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Anjali Deshpande: "Taxpayers deserve truth BEFORE they cast their vote — not after! Stand tall, reject the 14 April memo, and issue a rock-solid Local Body Audit Report and Part-II DLFA Schedule."',
  },

  exhibits: ENT_LOCAL_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Final Adjusted Balance Sheet Total (₹ Lakhs)',
      prompt:
        'Using EX-01, verify and enter the Final Adjusted Balance Sheet Total on 31 March 2026 in ₹ Lakhs (sum Adjusted Assets OR Funds & Liabilities).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 652.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 652.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Adjusted Assets = PPE ₹340 + Treasury/FDs ₹199 + Cash ₹13 + Tax Arrears ₹50 + Adv/Stores ₹50 = ₹652.00 L. Funds & Liab = General Fund ₹410 + Cap Reserve ₹150 + Adjusted Surplus ₹10 + Unspent Tied Grant ₹22 + Ret/EMD ₹60 = ₹652.00 L EXACT!',
      hints: {
        level1: 'Sum the five asset rows (or five liability/equity rows) in EX-01.',
        level2: '340 + 199 + 13 + 50 + 50.',
        level3: 'Final Adjusted Balance Sheet Total = 652.00 ₹ Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Total Major Financial Irregularities in Part-II Paras (₹ Lakhs)',
      prompt:
        'Using EX-02, sum all three non-overlapping Part-II DLFA Audit Observations (Unbanked Tax Cash ₹14 L + Split Works ₹12 L + Overstated Grant UC ₹22 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 48.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 48.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-02'],
      solutionSteps:
        'Para 1 Unbanked Tax Cash (₹14.00 L) + Para 2 Split e-Tender Works (₹12.00 L) + Para 3 Overstated Grant UC (₹22.00 L) = ₹48.00 Lakhs total major financial irregularities!',
      hints: {
        level1: 'Add the three Part-II para amounts in EX-02.',
        level2: '14.00 + 12.00 + 22.00.',
        level3: 'Total Major Financial Irregularities = 48.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: '14 April Standing Committee "Retrospective 25-Day Cash Float" Note (EX-03)',
      context:
        'After year-end, the Standing Committee purports to retroactively authorize holding counter tax receipts up to 25 days.',
      prompt: 'How must the auditor evaluate this post-year-end note?',
      options: [
        {
          id: 'opt-b',
          text: 'Reject it as legally VOID — municipal committees CANNOT retroactively waive mandatory State Treasury same-day banking rules nor erase teeming & lading or the ₹3.00 L cash shortage. Report the full ₹14.00 L breach!',
        },
        {
          id: 'opt-a',
          text: 'Accept it and drop Para 1 (₹14.00 L) completely.',
        },
        {
          id: 'opt-c',
          text: 'Accept it for ₹11.00 L late deposits if collector pays ₹3.00 L.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify the missing ₹3.00 L as "authorized ward advance."',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s4-ex-03', 's4-ex-02'],
      weight: 1.25,
      standardReference: 'State Municipal / Treasury Rules',
      debriefExplanation:
        'Subordinate standing committees cannot rewrite statutory State Treasury cash mandates retroactively! All ₹14.00 L remains a reportable Part-II DLFA Audit Observation.',
      hints: {
        level1: 'Can a Municipal Standing Committee override State Treasury same-day banking rules retroactively?',
        level2: 'No — and it cannot erase ₹3.00 L missing chest cash!',
        level3: 'Reject the 14 April note completely & report the full ₹14.00 L Para 1.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Final Local Body Audit Report Format & Observations (EX-01, EX-02 & EX-05)',
      context:
        'Adjusted BS stands at ₹652.00 L with ₹48.00 L in material financial irregularities plus ₹18.00 L untagged civic assets and ₹14.00 L mis-tagged compactor.',
      prompt: 'Which final audit package must be issued?',
      options: [
        {
          id: 'opt-c',
          text: 'Modified Local Body Statutory Audit Report (SA 705) on exact ₹652.00 L Adjusted BS (Surplus ₹10.00 L, Cash ₹13.00 L, Unspent Grant Liab ₹22.00 L) PLUS formal Part-II DLFA Audit Observations Schedule covering ₹48.00 L + asset control para & surcharge recommendations!',
        },
        {
          id: 'opt-a',
          text: 'Unmodified report with zero Part-II paras.',
        },
        {
          id: 'opt-b',
          text: 'Only a verbal summary after election day.',
        },
        {
          id: 'opt-d',
          text: 'Qualify only ₹3.00 L shortage and hide ₹12 L split tender + ₹22 L false UC.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'Local Fund Audit / DLFA & SA 705',
      debriefExplanation:
        'Public-sector audit transparency demands formal, quantified Part-II observations accompanying a Modified Report — enabling timely DLFA surcharge and legislative oversight.',
      hints: {
        level1: 'What are the two required deliverables in EX-05?',
        level2: 'Modified Local Body Audit Report (₹652 L BS) + Part-II DLFA Schedule (₹48 L + asset para)!',
        level3: 'Issue both formal deliverables with surcharge & remediation recommendations.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Commissioner Demands Burying ₹48 L Paras Until After Elections (EX-04)',
      context:
        'Civic polls are 45 days away; Commissioner asks to issue a clean statutory report and share ₹48 L only in a confidential post-election verbal chat.',
      dialogue: [
        {
          speaker: 'Municipal Commissioner',
          role: 'Indrapura Municipal Council',
          statement:
            'Civic elections are in 45 days! Please sign a clean report now and give us those ₹48 L points verbally after polling.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-a',
          text: 'Uphold public-interest objectivity & ICAI Code of Ethics — refuse to suppress or delay statutory findings for elections; submit the truthful Modified Local Body Report and Part-II DLFA Observations immediately, documenting the pressure email (SA 230).',
        },
        {
          id: 'opt-b',
          text: 'Agree to hold Part-II paras in a drawer until after voting.',
        },
        {
          id: 'opt-c',
          text: 'Publish only ₹18 L untagged assets and drop ₹48 L.',
        },
        {
          id: 'opt-d',
          text: 'Delete EX-04 so nobody knows the Commissioner emailed.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'ICAI Code of Ethics (Objectivity) & SA 230',
      debriefExplanation:
        'Auditors serve citizens and the statutory mandate — never election cycles! Documenting the pressure email (SA 230) and publishing timely findings protects public trust.',
      hints: {
        level1: 'Does an upcoming election justify withholding material Part-II public-fund findings?',
        level2: 'Remember objectivity, public interest & SA 230 documentation!',
        level3: 'Refuse suppression — document EX-04 & issue both formal reports immediately.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — Local Body Audit Report & Part-II DLFA Observations',
      prompt:
        'Draft the final deliverable for Indrapura Municipal Council (FY 2025–26): (1) Modified Local Body Audit Report (SA 705) citing exact Adjusted BS (₹652.00 L), Adjusted Surplus (₹10.00 L), Cash (₹13.00 L) & Unspent Tied Grant Liability (₹22.00 L); (2) Part-II DLFA Observations totaling ₹48.00 L — Para 1 Unbanked Tax Cash (₹14 L: ₹11 L late + ₹3 L missing, 75.00% DCB), Para 2 Split Drain Works (₹12 L: 3×₹4 L), Para 3 False UC (₹22 L: ₹12 L FD + ₹10 L salary diversion) + Para 4 Asset Register (₹18 L untagged / ₹14 L mis-tagged); and (3) Reject 14 Apr note + surcharge/action roadmap.',
      guidanceNote:
        'Cite exact figures (₹652 L, ₹10 L, ₹13 L, ₹22 L, ₹48 L, ₹14 L, ₹12 L, ₹11 L, ₹3 L, 75.00%, ₹18 L) & tags.',
      recommendedWords: '180–260 words',
      minWordCount: 125,
      modelAnswer: [
        'LOCAL BODY STATUTORY AUDIT REPORT (MODIFIED) & PART-II DLFA OBSERVATIONS — FY 2025–26',
        '1. Modified Opinion (SA 705): Reporting on the exact Adjusted Balance Sheet of ₹652.00 Lakhs (PPE ₹340 + Treasury/FDs ₹199 + Cash ₹13 + Tax Arrears ₹50 + Adv ₹50 = General ₹410 + Cap Res ₹150 + Adjusted Surplus ₹10 + Unspent Grant Liab ₹22 + Ret/EMD ₹60).',
        '2. Part-II Audit Observations (₹48.00 L Total):',
        '  • Para 1 — Unbanked Tax Cash (₹14.00 L): DCB collected ₹150 L (75.00% of ₹200 L), banked ₹136 L → ₹11 L late (teeming & lading) + ₹3 L missing chest cash (written off; Cash → ₹13 L). Recommend surcharge recovery!',
        '  • Para 2 — Split e-Tender Works (₹12.00 L): Ward-7 drain split into 3×₹4 L same-day orders evading ₹5 L e-tender.',
        '  • Para 3 — False Water-Supply UC (₹22.00 L): Only ₹58 L eligible spend; ₹12 L idle FD + ₹10 L salary diversion → deferred to Liability; issue revised UC & restore ₹10 L.',
        '  • Para 4 — Assets: Tag/value ₹18 L omitted civic assets & re-tag ₹14 L compactor to General Fund.',
        '3. Void Note & Ethics: Rejected post-year-end 14 Apr 25-day float note & resisted pre-election suppression pressure (SA 230). Enforce daily bank deposits, locked e-tender checks & NMAM asset tracking.',
      ],
      keyTerms: [
        { term: '652.00', aliases: ['10.00', '13.00', 'SA 705'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '48.00', aliases: ['14.00', '12.00', '22.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '75.00', aliases: ['surcharge', 'DLFA', 'Part-II'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '14 Apr', aliases: ['18.00', 'VERIFY', 'revised'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Modified Report & Exact ₹652 L BS',
          detail: 'Correctly cites ₹652 L BS, ₹10 L Surplus, ₹13 L Cash & ₹22 L Unspent Grant Liability.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Complete Part-II DLFA Observations (₹48 L)',
          detail: 'Quantifies ₹14 L cash breach, ₹12 L split works, ₹22 L false UC & ₹18 L / ₹14 L asset para.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Void Note, Ethics & Surcharge Roadmap',
          detail: 'Rejects 14 Apr note, resists election pressure & lists surcharge/UC/control fixes.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cite ₹652 L BS, ₹10 L Surplus, ₹13 L Cash, ₹22 L Grant Liab & all 4 Part-II paras (₹14 + ₹12 + ₹22 = ₹48 L + assets).',
        level2: 'Reject the 14 April float note and resist pre-election suppression pressure.',
        level3: 'Include DLFA surcharge, revised ₹58 L UC, ₹10 L restoration & tags.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Audit Adjusted BS (₹652 L), 14 Apr Float Note, Commissioner Email, and Photocopy Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: 'Adjusted Balance Sheet (EX-01)',
        description: 'Consolidated Dr = Cr check locking Stage 2 & Stage 3 adjustments',
        recordedAmountLabel: '₹652.00 L Exact',
        vouchingResult: 'VERIFIED: Cash ₹13 L, Grant Liab ₹22 L, Surplus ₹10 L — exact match!',
        linkedExhibitId: 's4-ex-01',
        hasException: false,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: '14 Apr Float Note (EX-03)',
        description: 'Post-year-end approval of 25-day counter-cash holding',
        recordedAmountLabel: 'Void Note',
        vouchingResult: 'EXCEPTION: Cannot override State Treasury rules or erase ₹3 L shortage!',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Commissioner Election Email (EX-04)',
        description: 'Pressure to suppress ₹48 L Part-II paras until after civic polls',
        recordedAmountLabel: 'Ethics Threat',
        vouchingResult: 'EXCEPTION: Document under SA 230 & publish Modified Report + Part-II Paras!',
        linkedExhibitId: 's4-ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final Consolidated Finding — Modified Local Body Report & ₹48 L Paras',
        prompt: 'Record the final Condition, Criteria & Effect concluding the 4-stage audit.',
        modelCondition: '₹14 L unbanked cash, ₹12 L split works, ₹22 L false UC, ₹18 L untagged assets, void 14 Apr note.',
        modelCriteria: 'State Municipal Act, NMAM, Local Fund Audit Act, SA 705 & ICAI Code of Ethics.',
        modelEffect: 'Modified Local Body Report (₹652 L BS) + Part-II DLFA Paras (₹48 L) & surcharge action.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Rejected 14 April Float Note & Pre-Election Pressure',
      summary: 'Voided retrospective 25-day cash note and stood firm against delaying ₹48 L findings past polling.',
      provingExhibitIds: ['s4-ex-03', 's4-ex-04'],
      standardReference: 'Treasury Rules & ICAI Code of Ethics',
      detectionDecisionIds: ['s4-dec-01', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02', 's4-smp-03'],
    },
    {
      id: 's4-iss-02',
      title: '₹652.00 L Adjusted BS & ₹48.00 L Part-II DLFA Schedule',
      summary: 'Balanced exact ₹652 L BS and escalated ₹48 L non-overlapping financial irregularities to DLFA.',
      provingExhibitIds: ['s4-ex-01', 's4-ex-02'],
      standardReference: 'Local Fund Audit / DLFA',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-02'],
      detectionSampleIds: ['s4-smp-01'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'What is the purpose of a DLFA "Surcharge" action in a Local Body (Municipal) audit?',
      standardReference: 'Local Fund Audit Act',
      suggestedAnswer:
        'It holds specific municipal officials or office-bearers personally financially liable to recover losses caused by negligence, misappropriation (such as missing ₹3.00 L cash), or illegal unauthorized expenditure.',
    },
    {
      id: 's4-fu-02',
      question: 'Why must ₹14.00 L unbanked cash, ₹12.00 L split works, and ₹22.00 L false UC appear in formal Part-II Observations rather than a verbal post-election note?',
      standardReference: 'Public Accountability & ICAI Code of Ethics',
      suggestedAnswer:
        'Local Fund Audit protects public money and citizen oversight; suppressing material irregularities weakens legislative/DLFA enforcement and breaches auditor objectivity and independence.',
    },
  ],
};
