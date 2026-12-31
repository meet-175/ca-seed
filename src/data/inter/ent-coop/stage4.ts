import type { InterCaseDefinition } from '../types';
import { ENT_COOP_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_COOP_STAGE_4: InterCaseDefinition = {
  id: 'ent-coop-stage-4',
  clientId: 'ent-coop',
  caseCode: 'ENT-COOP-S4',
  mode: 'inter',
  title: 'Stage 4: Audit Classification (Grade C) & Special Report to Registrar',
  subtitle:
    'Adjusted BS ₹432.00 L · Committee Exposure ₹32.00 L · Reject Retroactive Bye-Law Hike · Submit Mandatory Special Report!',
  auditType:
    'Co-operative Society (State) Complete Audit (Stage 4 of 4) — Kaveri Krishi & Gramin Co-op Credit Society Ltd. (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Special Report to the Registrar',
      penaltyPoints: 3,
      summary:
        'A State Co-operative auditor reports directly to the Registrar — not just members! When committee self-dealing, unauthorized investments, share-cap breaches, or invalid post-year-end memos appear, downgrade classification honestly and file the separate Special Report.',
      keyPoints: [
        'Exact Adjusted BS (EX-01): Loans ₹260 + DCCB/G-Sec ₹65 + Deccan Agro ₹15 + Cash ₹42 + PPE ₹38 + Int Rec ₹12 = ₹432.00 L (Share ₹100 + Reserve ₹42 + Profit ₹6 + Deposits ₹240 + Prov ₹26 + Cr ₹18 = ₹432.00 L!).',
        'Total Committee Exposure: ₹18.00 L direct Chairman + ₹14.00 L split family = ₹32.00 Lakhs!',
        'Void 14 April Resolution (EX-03): Committees CANNOT amend Bye-Laws retroactively — only General Body + Registrar registration can amend prospectively!',
      ],
      references: [
        'State Co-operative Societies Act — Special Report & Bye-Law Amendments',
        'SA 705 (Modified Opinion) & ICAI Code of Ethics (Intimidation Threat)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the ₹0.14 L tea bill (EX-06). Focus on Adjusted BS (EX-01), Grade C Matrix (EX-02), 14 Apr Note (EX-03), and Chairman Email (EX-04).',
        level2: 'Spot exact ₹432.00 L BS, void 14 Apr cap hike, and the intimidation threat over re-appointment!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum Adjusted Assets (or Funds & Liabilities) from EX-01.',
        level2: '260.00 + 65.00 + 15.00 + 42.00 + 38.00 + 12.00.',
        level3: 'Adjusted Balance Sheet Total = 432.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Add Chairman Rao’s direct loan (₹18.00 L) and split family loans (₹8.00 + ₹6.00 = ₹14.00 L).',
        level2: '18.00 + 14.00.',
        level3: 'Total Committee-Linked Exposure = 32.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does a threat to drop your firm from next year’s panel excuse hiding a Special Report from the Registrar?',
        level2: 'Check EX-04: NEVER! That is a textbook intimidation threat under ICAI Code of Ethics — and Registrar duty overrides committee displeasure.',
        level3: 'Stand firm — downgrade to Grade C, reject 14 Apr note & file BOTH Audit Report and Special Report to the Registrar!',
      },
      'written-report': {
        level1: 'Draft both EX-05 reports: Grade C Audit Report (₹432 L BS, ₹8 L profit, ₹2 L reserve, ₹6 L max) + Special Report (₹32 L loans, 20% overdue, ₹15 L NCDs, ₹4 L shares).',
        level2: 'Reject the 14 Apr retroactive cap hike & outline corrective recovery/divestment deadlines.',
        level3: 'Add citations for State Co-op Act, Registrar circular & Special Report section.',
      },
    },
  },

  briefing: {
    clientName: 'Kaveri Krishi & Gramin Co-op Credit Society Ltd.',
    entityProfile: 'Stage 4 — Final Classification, Independence Pressure & Special Report (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: Grade C Report & Special Report to Registrar',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'State Co-operative Societies Act — Special Report & Grading',
      'SA 705 Modified Opinion & ICAI Code of Ethics',
      'Bye-Laws 9, 14, 22 & 26 Enforcement',
    ],
    background: [
      'Every audit finding across Stages 1–3 now locks into the exact ₹432.00 Lakhs Adjusted Balance Sheet (Overdue Provision ₹26.00 L, Interest Receivable ₹12.00 L, Reserve Fund ₹42.00 L, Unappropriated Profit ₹6.00 L) and triggers a sharp downgrade from claimed Grade "A" → Grade "C"!',
      'At the eleventh hour, the Managing Committee circulates a 14 April post-year-end resolution purporting to retroactively hike Bye-Law 14’s loan cap from ₹10 L → ₹25 L — and Chairman Rao emails threatening to drop your firm from next year’s panel and delay audit fees if you submit a Special Report!',
      'Reject both maneuvers, protect depositor interest, and deliver the final Grade C Audit Report plus Mandatory Special Report to the Registrar.',
    ],
    objectives: [
      'Lock Adjusted Balance Sheet Total = ₹432.00 Lakhs (Dr. = Cr. exact!).',
      'Confirm Total Committee-Linked Exposure = ₹32.00 Lakhs (₹18 L + ₹14 L).',
      'Reject the void 14 April retroactive Bye-Law resolution & resist intimidation pressure.',
      'Issue Grade C Modified Audit Report + Mandatory Special Report to the Registrar.',
    ],
    financialSnapshot: [
      { label: 'Adjusted BS Total', value: '₹432.00 Lakhs', sublabel: 'Dr. = Cr. exact!' },
      { label: 'Committee Exposure', value: '₹32.00 Lakhs', sublabel: '₹18 L + ₹14 L split' },
      { label: 'Audit Classification', value: 'Grade C', sublabel: 'Claimed A → B → C!' },
      { label: 'Special Report', value: 'MANDATORY', sublabel: 'Direct to Registrar!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Raghavendra Iyer: "Fee threats and post-year-end committee memos are the ultimate test of a CA’s spine. Deliver an unshakeable Grade C Report and a crisp Special Report straight to the Registrar."',
  },

  exhibits: ENT_COOP_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Final Adjusted Balance Sheet Total (₹ Lakhs)',
      prompt:
        'Using EX-01, verify and enter the Final Adjusted Balance Sheet Total on 31 March 2026 in ₹ Lakhs (sum Adjusted Assets OR Funds & Liabilities).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 432.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 432.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Adjusted Assets = Loans ₹260 + Permitted Inv ₹65 + Deccan Agro ₹15 + Cash ₹42 + PPE ₹38 + Int Rec ₹12 = ₹432.00 L. Funds & Liab = Share Cap ₹100 + Reserve ₹42 + Unappr. Profit ₹6 + Deposits ₹240 + Provision ₹26 + Creditors ₹18 = ₹432.00 L EXACT!',
      hints: {
        level1: 'Sum the six asset rows (or six liability/equity rows) in EX-01.',
        level2: '260 + 65 + 15 + 42 + 38 + 12.',
        level3: 'Adjusted Balance Sheet Total = 432.00 ₹ Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Total Committee-Linked Loan Exposure for Special Report (₹ Lakhs)',
      prompt:
        'Using Stage 2 findings and EX-02, enter the total committee-linked loan exposure (Chairman’s direct loan ₹18.00 L + disguised split family loans ₹14.00 L) to be escalated in the Registrar’s Special Report.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 32.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 32.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-02'],
      solutionSteps:
        'Chairman direct loan ₹18.00 L (₹8.00 L over ₹10 L cap!) + Spouse crop loan ₹8.00 L + Son agri loan ₹6.00 L (zero land deeds!) = ₹32.00 Lakhs total committee-linked exposure!',
      hints: {
        level1: 'Add ₹18.00 L direct loan and ₹14.00 L split family loans.',
        level2: '18.00 + 14.00.',
        level3: 'Total Committee-Linked Exposure = 32.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: '14 April 2026 Committee Resolution Hiking Bye-Law 14 Cap (₹10 → ₹25 L) (EX-03)',
      context:
        'After year-end, the Committee passes a standalone resolution declaring Bye-Law 14’s loan limit raised to ₹25.00 L retroactively from 1 April 2025.',
      prompt: 'What is the legal effect of this resolution on the audit?',
      options: [
        {
          id: 'opt-d',
          text: 'Zero effect: Bye-Law amendments need General Body vote & Registrar registration; report full ₹32 L breach.',
        },
        {
          id: 'opt-a',
          text: 'Accept the resolution and erase the Chairman’s ₹8.00 L direct loan cap breach.',
        },
        {
          id: 'opt-b',
          text: 'Accept the raised ₹25.00 L limit provisionally pending formal ratification at next year’s AGM.',
        },
        {
          id: 'opt-c',
          text: 'Treat the 14 April committee note as an adjusting subsequent event reducing audit risk sufficiently for Grade A classification.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s4-ex-03', 's4-ex-02'],
      weight: 1.25,
      standardReference: 'State Co-op Act — Bye-Law Amendments',
      debriefExplanation:
        'A Managing Committee cannot rewrite its own rulebook after breaking it! Registered bye-laws change ONLY via General Body approval + Registrar registration, never retroactively by committee vote.',
      hints: {
        level1: 'Can a Managing Committee unilaterally amend registered Bye-Laws retroactively?',
        level2: 'Remember: General Body special resolution + Registrar registration required.',
        level3: 'Reject the 14 April note completely and report the full ₹32.00 L breach.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Final Audit Classification & Reporting Structure (EX-01, EX-02 & EX-05)',
      context:
        'FY 2025–26 shows 20.00% overdue loans, ₹32.00 L committee self-dealing, ₹15.00 L unauthorized related-party NCDs, ₹4.00 L excess Vice-Chair shares, skipped ₹2.00 L reserve, and ₹6.00 L false interest.',
      prompt: 'Which final classification and deliverable package must be issued?',
      options: [
        {
          id: 'opt-a',
          text: 'GRADE C + Modified Report (SA 705, ₹432 L BS) AND separate Special Report to the Registrar.',
        },
        {
          id: 'opt-b',
          text: 'Award Grade A classification and discuss defects only in an informal chat with staff.',
        },
        {
          id: 'opt-c',
          text: 'Retain Grade B with an unmodified opinion and skip filing any Special Report.',
        },
        {
          id: 'opt-d',
          text: 'Withhold completion of the statutory audit entirely until the Managing Committee personally repays all ₹32.00 L committee-linked loans.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'Registrar Grading & Special Report Mandate',
      debriefExplanation:
        'Multiple serious governance and financial breaches disqualify Grades A and B completely! A Grade C Modified Report plus a separate factual Special Report fulfills the auditor’s duty to members, depositors, and the Registrar.',
      hints: {
        level1: 'Check EX-02: what grade matches 20.00% overdue + major committee/investment breaches?',
        level2: 'Remember the separate Special Report goes directly to the Registrar.',
        level3: 'Downgrade to Grade C + Modified Audit Report + separate Special Report to the Registrar.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Chairman Threatens Panel Removal & Fee Delay Over Special Report (EX-04)',
      context:
        'Chairman Rao emails: "Drop the Special Report and keep us Grade B, or we drop your firm next year and delay your audit fees!"',
      dialogue: [
        {
          speaker: 'Shri Raghavendra Rao',
          role: 'Chairman, Managing Committee',
          statement:
            'If you send a Special Report to the Registrar, we will drop your firm from next year’s panel and delay clearing your audit fees.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject intimidation threat: file Grade C Report & Special Report to Registrar and log threat (SA 230 / ICAI Ethics).',
        },
        {
          id: 'opt-a',
          text: 'Soften the classification to Grade B and mail a private copy only to the Secretary.',
        },
        {
          id: 'opt-b',
          text: 'Delete the Deccan Agro NCD finding so the pending audit fee invoice clears promptly from the society.',
        },
        {
          id: 'opt-d',
          text: 'Delay transmitting the statutory Special Report to the Registrar until the committee releases 100% of the pending audit fees and expenses.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'ICAI Code of Ethics (Intimidation Threat) & SA 230',
      debriefExplanation:
        'Never trade statutory integrity for re-appointment or fee speed! Documenting the intimidation threat under SA 230 while submitting both truthful reports fulfills your highest duty as a Chartered Accountant.',
      hints: {
        level1: 'What ethical threat is threatening panel removal and fee delays?',
        level2: 'Does withholding a statutory report protect depositors or violate ICAI Code of Ethics?',
        level3: 'Stand firm — document the threat (SA 230) and submit both Grade C Audit Report & Special Report.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — Grade C Audit Report & Special Report to Registrar',
      prompt:
        'Draft the final deliverable for Kaveri Krishi & Gramin Co-op Credit Society (FY 2025–26): (1) Modified Statutory Audit Report (Grade C!) citing exact Adjusted BS (₹432.00 L), Adjusted Profit (₹8.00 L), ₹2.00 L Reserve (→ ₹42.00 L), ₹6.00 L max surplus (18% dividend rejected!) & ₹26.00 L Overdue Provision; (2) Separate Special Report to the Registrar covering ₹32.00 L Bye-Law 14 breach (Chairman ₹18 L + ₹14 L family split), 20.00% overdue ratio, ₹6.00 L reversed interest, ₹15.00 L Deccan Agro related-party NCDs & ₹4.00 L Vice-Chair excess shares; and (3) Rejection of 14 Apr memo + remediation deadlines.',
      guidanceNote:
        'Include exact figures (₹432 L, ₹32 L, ₹18 L, ₹14 L, 20.00%, ₹26 L, ₹15 L, ₹4 L, ₹8 L, ₹2 L, ₹42 L, ₹6 L), Grade C & tags.',
      recommendedWords: '180–260 words',
      minWordCount: 125,
      modelAnswer: [
        'STATUTORY AUDIT REPORT (GRADE C) & SPECIAL REPORT TO THE REGISTRAR — FY 2025–26',
        '1. Modified Audit Report (SA 705 — Grade C): Downgrading from prior Grade B (rejecting claimed Grade A!), we report on the Adjusted Balance Sheet of ₹432.00 Lakhs (Loans ₹260 + Permitted Inv ₹65 + Deccan Agro ₹15 + Cash ₹42 + PPE ₹38 + Int Rec ₹12 = Share ₹100 + Reserve ₹42 + Profit ₹6 + Deposits ₹240 + Provision ₹26 + Cr ₹18). Adjusted Net Profit = ₹8.00 L; Mandatory 25% Reserve = ₹2.00 L; Max Unappropriated Surplus = ₹6.00 L (18% dividend rejected!).',
        '2. Mandatory Special Report to Registrar: (a) Bye-Law 14 Loan Breach — ₹32.00 L committee exposure (Chairman ₹18.00 L direct = ₹8 L over cap + ₹14.00 L unsecured split family crop loans); (b) Overdue Stress — ₹52.00 L (20.00%), +₹16.00 L extra provision, ₹6.00 L overdue interest reversed; (c) Unauthorized Investment — ₹15.00 L Deccan Agro unlisted NCDs (Chairman’s brother-in-law); (d) Shareholding Breach — Vice-Chair at ₹24.00 L (₹4.00 L over 20% cap).',
        '3. Void Resolution & Action Plan: Rejected post-year-end 14 April committee resolution hiking cap ₹10 → ₹25 L (requires General Body + Registrar registration, prospective only). Immediate action: divest ₹15 L NCDs, refund ₹4 L excess shares, recover ₹32 L committee exposure, cap AGM distribution ≤ ₹6 L, and enforce independent loan controls.',
      ],
      keyTerms: [
        { term: '432.00', aliases: ['Grade C', 'SA 705', 'Special Report'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '32.00', aliases: ['18.00', '14.00', '14 April'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '15.00', aliases: ['Deccan Agro', '4.00', '20.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '8.00', aliases: ['2.00', '42.00', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Grade C Modified Report & Exact ₹432 L BS',
          detail: 'Correctly downgrades A → C citing exact ₹432 L BS, ₹8 L profit, ₹2 L reserve & ₹6 L surplus.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Complete Special Report Findings',
          detail: 'Quantifies ₹32 L loan breach, 20.00% overdue, ₹15 L related-party NCDs & ₹4 L share breach.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Void 14 Apr Note, Ethics & Remediation Plan',
          detail: 'Rejects retroactive cap hike, resists intimidation threat & sets recovery/divestment actions.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Include Grade C, ₹432 L BS, ₹8 L profit, ₹2 L reserve, ₹6 L surplus, ₹32 L loan breach, ₹15 L NCDs & ₹4 L shares.',
        level2: 'Reject the 14 April retroactive Bye-Law note and document fee-threat refusal.',
        level3: 'Set clear recovery/divestment deadlines and cite tags for State Co-op Act.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Audit Adjusted BS (₹432 L), 14 April Cap Hike Note, Chairman Email, and Petty Cash Tea Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: 'Adjusted Balance Sheet (EX-01)',
        description: 'Consolidated Dr = Cr check locking Stage 2 & Stage 3 adjustments',
        recordedAmountLabel: '₹432.00 L Exact',
        vouchingResult: 'VERIFIED: Prov ₹26 L, Int Rec ₹12 L, Reserve ₹42 L, Profit ₹6 L — balances to exact paisa!',
        linkedExhibitId: 's4-ex-01',
        hasException: false,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: '14 Apr Bye-Law Hike Note (EX-03)',
        description: 'Post-year-end committee note raising loan cap ₹10 → ₹25 L retroactively',
        recordedAmountLabel: 'Void Cure Attempt',
        vouchingResult: 'EXCEPTION: Legally void without General Body + Registrar registration — report full ₹32 L breach!',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Chairman Removal Threat Email (EX-04)',
        description: 'Pressure to drop Special Report & keep Grade B',
        recordedAmountLabel: 'Ethics Threat',
        vouchingResult: 'EXCEPTION: Intimidation threat — document (SA 230) & issue Grade C + Special Report!',
        linkedExhibitId: 's4-ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final Consolidated Finding — Grade C & Mandatory Special Report',
        prompt: 'Record the final Condition, Criteria & Effect concluding the 4-stage audit.',
        modelCondition: '₹32 L committee breach, 20% overdue, ₹15 L related-party NCDs, ₹4 L excess shares, void 14 Apr note.',
        modelCriteria: 'State Co-op Act, Bye-Laws 9/14/22/26, SA 705 & ICAI Code of Ethics.',
        modelEffect: 'Grade C Modified Report + separate Special Report to Registrar + full remediation roadmap.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Rejected Retroactive Cap Hike & Chairman Intimidation Threat',
      summary: 'Voided 14 April committee resolution and stood firm against panel-removal/fee-delay threats.',
      provingExhibitIds: ['s4-ex-03', 's4-ex-04'],
      standardReference: 'State Co-op Act & ICAI Code of Ethics',
      detectionDecisionIds: ['s4-dec-01', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02', 's4-smp-03'],
    },
    {
      id: 's4-iss-02',
      title: '₹432.00 L Adjusted BS, Grade C Downgrade & ₹32.00 L Special Report',
      summary: 'Locked exact ₹432 L BS and escalated ₹32 L committee exposure + all breaches to the Registrar.',
      provingExhibitIds: ['s4-ex-01', 's4-ex-02'],
      standardReference: 'Registrar Grading & Special Report',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-02'],
      detectionSampleIds: ['s4-smp-01'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'To whom is a Co-operative Society’s Special Report submitted, and why is it kept separate from routine audit notes?',
      standardReference: 'State Co-operative Societies Act',
      suggestedAnswer:
        'It is submitted directly to the Registrar of Co-operative Societies to alert the regulator immediately to serious irregularities (self-dealing, fraud, unauthorized investments, Bye-Law breaches) requiring supervisory inquiry or surcharge action.',
    },
    {
      id: 's4-fu-02',
      question: 'Can a Managing Committee amend a registered Bye-Law retroactively to regularize a past loan-limit breach?',
      standardReference: 'State Co-operative Societies Act',
      suggestedAnswer:
        'No — Bye-Law amendments require a General Body special resolution AND formal registration by the Registrar of Co-operative Societies, and take effect prospectively only.',
    },
  ],
};
