import type { InterCaseDefinition } from '../types';
import { ENT_CLUB_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_CLUB_STAGE_1: InterCaseDefinition = {
  id: 'ent-club-stage-1',
  clientId: 'ent-club',
  caseCode: 'ENT-CLUB-S1',
  mode: 'inter',
  title: 'Stage 1: Bye-Laws, Committee Powers & Licences',
  subtitle:
    'Balanced ₹300 L TB, Clause 14 Write-Off Cap (₹0.50 L), Expired FL-III Liquor Licence & Minutes Clue',
  auditType:
    'Club Complete Audit (Stage 1 of 4) — The Malabar Gymkhana & Recreation Club (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Club Bye-Laws, Licences & Mutuality',
      penaltyPoints: 3,
      summary:
        'A club audit begins with its Bye-Laws (committee powers), statutory licences (excise/FSSAI), and Income-tax Principle of Mutuality before vouching subscriptions or bar stock.',
      keyPoints: [
        'Bye-Law Limits (EX-01): Clause 14 bars Committee subscription write-offs > ₹0.50 L without AGM approval; Clause 19 requires 100% capitalisation of Entrance Fees to Capital Fund.',
        'FL-III Licence Breach (EX-03): Club bar liquor licence expired on 31 Jan 2026 — 2 full months of unlicensed operations PLUS prohibited non-member corporate banquet liquor service.',
        'Draft Financial Baseline (EX-02): Draft Income = ₹168.00 L (incl. ₹12 L Entrance Fees & ₹18 L Non-Member/FD) | Draft Exp = ₹131.00 L | Draft Surplus = ₹37.00 L.',
      ],
      references: [
        'Club Bye-Laws Clauses 11, 14, 19 & 24 · State Societies Act',
        'State Excise FL-III Licence & Principle of Mutuality',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the tennis-net invoice (EX-06). Focus on Bye-Laws (EX-01), Draft TB (EX-02), Licence Register (EX-03), and Committee Minutes (EX-04).',
        level2: 'Check the expiry date of the FL-III Club Bar Liquor Licence (31 Jan 2026!) and Item 6 in the minutes ("quietly adjusted into Bad Debts")!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum all four credit income lines in EX-02: Member Subscriptions + Bar/Canteen Sales + Non-Member/FD + Entrance Fees.',
        level2: '64.00 + 74.00 + 18.00 + 12.00.',
        level3: 'Draft Total Income = ₹168.00 Lakhs.',
      },
      testing: {
        level1: 'Subtract Draft Revenue Expenditure (COGS ₹58 + Wages ₹38 + OpEx ₹35 = ₹131 L) from Draft Total Income (₹168 L).',
        level2: '168.00 − 131.00.',
        level3: 'Draft Surplus (Before Adjustments) = ₹37.00 Lakhs.',
      },
      confrontation: {
        level1: 'Can a Managing Committee instruct the bar to "continue serving quietly" on an expired FL-III licence AND write off member arrears without disclosing amounts to the AGM?',
        level2: 'Check EX-01 (Clause 14 ₹0.50 L cap) and EX-05 (FL-III excise penalties & ultra vires acts).',
        level3: 'Refuse to overlook either: flag FL-III expiry/non-member sales immediately and schedule full Stage 2 vouching of OpEx Bad Debts & subscription arrears.',
      },
      'written-report': {
        level1: 'State balanced TB (₹300 L), Draft Income (₹168 L), Draft Surplus (₹37 L), FL-III 2-month expiry + non-member sales, and Clause 14 / 19 rules.',
        level2: 'Highlight Item 6 minutes clue ("quiet arrears adjustment") launching Stage 2’s investigation!',
        level3: 'Include on State Societies/Excise Act and Mutuality tax principle.',
      },
    },
  },

  briefing: {
    clientName: 'The Malabar Gymkhana & Recreation Club',
    entityProfile: 'Registered Social & Recreation Club · Reg. BOM/SOC/11842 · Mumbai (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Bye-Laws, Powers & Licences',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Club Bye-Laws (Clauses 11, 14, 19 & 24) & Societies Act',
      'State Excise FL-III Club Bar Liquor Licence',
      'Income-tax Principle of Mutuality',
    ],
    background: [
      'The Malabar Gymkhana & Recreation Club presents a ₹300.00 Lakhs balanced Trial Balance, ₹168.00 L Draft Income, and ₹37.00 L Draft Surplus for FY 2025–26.',
      'Your opening governance review uncovers an expired FL-III Bar Liquor Licence (lapsed 31 January 2026 — operated illegally for 2 months!) and a suspicious sentence in Committee minutes noting "quiet adjustment of old member arrears into Bad Debts" without AGM notice!',
      'Confirm Draft Income and Surplus, flag the excise and Bye-Law breaches, and set up Stage 2’s forensic audit of subscription arrears, bar cash handling, and non-mutuality income.',
    ],
    objectives: [
      'Verify the balanced ₹300.00 L Draft TB, Draft Income (₹168.00 L), and Draft Surplus (₹37.00 L).',
      'Flag the expired FL-III liquor licence (2 months unlicensed ops + non-member banquet service).',
      'Identify Bye-Law Clause 14 (₹0.50 L write-off cap) and Clause 19 (Entrance Fees capitalised) triggers.',
      'Mandate full Stage 2 vouching of Subscription Arrears & Bad Debts inside ₹35.00 L OpEx.',
    ],
    financialSnapshot: [
      { label: 'Draft Trial Balance', value: '₹300.00 Lakhs', sublabel: 'Dr. = Cr. (31 Mar 2026)' },
      { label: 'Draft Total Income', value: '₹168.00 Lakhs', sublabel: 'Incl. ₹12 L Entrance Fees!' },
      { label: 'Draft Expenditure', value: '₹131.00 Lakhs', sublabel: 'COGS ₹58 + Wages ₹38 + OpEx ₹35' },
      { label: 'FL-III Expiry Date', value: '31 Jan 2026', sublabel: '2 Months Unlicensed Ops!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "When a Committee writes ‘quietly adjusted inside Bad Debts’ in the minutes, grab the entire arrears ledger in Stage 2! And never sweep an expired liquor licence under the carpet."',
  },

  exhibits: ENT_CLUB_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft Total Income (Before Bye-Law Clause 19 Check)',
      prompt:
        'Using EX-02, sum all four revenue income credits in the Draft Trial Balance (Subscriptions + Bar/Canteen Sales + Non-Member Banquet & FD Interest + Entrance Fees) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 168.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 168.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Total Income = Subscriptions ₹64.00 + Bar/Canteen Sales ₹74.00 + Non-Member Banquet & FD Interest ₹18.00 + Entrance Fees ₹12.00 = ₹168.00 Lakhs. (Note: Stage 3 will test Clause 19 requiring Entrance Fees ₹12.00 L to move to Capital Fund!)',
      hints: {
        level1: 'Sum the four income lines on the credit side of EX-02 (64 + 74 + 18 + 12).',
        level2: '138.00 + 30.00.',
        level3: 'Draft Total Income = ₹168.00 Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Draft Reported Surplus (Before Stages 2–3 Adjustments)',
      prompt:
        'Subtract Total Draft Expenditure (COGS ₹58.00 + Wages ₹38.00 + Admin/Write-Off OpEx ₹35.00) from Draft Total Income (₹168.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 37.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 37.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Total Expenditure = ₹58.00 + ₹38.00 + ₹35.00 = ₹131.00 L. Draft Reported Surplus = ₹168.00 − ₹131.00 = ₹37.00 Lakhs (Draft BS = Assets ₹169.00 L = Capital Fund ₹118 + Surplus ₹37 + Creditors ₹14).',
      hints: {
        level1: 'Add COGS (58), Wages (38), and OpEx (35), then subtract from ₹168.00 L.',
        level2: '168.00 − 131.00.',
        level3: 'Draft Reported Surplus = ₹37.00 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Expired FL-III Club Bar Liquor Licence & Non-Member Service (EX-03 & EX-05)',
      context:
        'FL-III liquor licence expired on 31 January 2026 (renewal applied 6 April 2026). Bar operated 2 full months unlicensed AND served alcohol to non-member corporate banquet guests.',
      prompt: 'How must the auditor treat this statutory licence breach?',
      options: [
        {
          id: 'opt-a',
          text: 'Document 2-mo unlicensed & non-member service; quantify penalty risk and report to Members.',
        },
        {
          id: 'opt-b',
          text: 'Ignore the expired FL-III licence completely because renewal application fees were eventually paid on 06 April 2026.',
        },
        {
          id: 'opt-c',
          text: 'Approve bar operations informally because the Club’s FSSAI food licence and municipal permits remain valid.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify February and March bar liquor receipts as "Soft Drink Sales" to avoid flagging State Excise non-compliance.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'State Excise FL-III Licence & Non-Compliance',
      debriefExplanation:
        'Applying on 6 April 2026 does NOT cure 2 months of unlicensed liquor sales or prohibited non-member banquet service! It exposes the Club to heavy fines, stock seizure, and licence cancellation — requiring transparent disclosure to members.',
      hints: {
        level1: 'Does filing a late renewal in April erase illegal alcohol service in February and March?',
        level2: 'Check whether club-only FL-III permits serving alcohol to non-member corporate guests.',
        level3: 'Document as a serious statutory non-compliance and escalate in the final Report to Members.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Committee Minutes Clue — "Quiet Adjustment of Arrears" (EX-01 & EX-04)',
      context:
        'Item 6 minutes state member arrears were "quietly adjusted into Bad Debts" with zero member list, zero rupee figure, and NO AGM resolution — despite Bye-Law Clause 14 capping Committee write-offs at ₹0.50 Lakhs.',
      prompt: 'What audit response is triggered for Stage 2?',
      options: [
        {
          id: 'opt-c',
          text: '100% Stage 2 audit of Arrears & Bad Debts: amounts, member conflicts, and missing AGM approval under Clause 14.',
        },
        {
          id: 'opt-a',
          text: 'Accept the Hon. Secretary’s summary wording without checking amounts so the upcoming AGM remains harmonious.',
        },
        {
          id: 'opt-b',
          text: 'Assume any Managing Committee minute automatically overrides the ₹0.50 L write-off ceiling inside Bye-Law Clause 14.',
        },
        {
          id: 'opt-d',
          text: 'Skip arrears testing altogether because annual Subscription Income of ₹64.00 L is already credited in Draft Income.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-02', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'Bye-Law Clause 14 & Ultra Vires Committee Acts',
      debriefExplanation:
        'Under Clause 14, ANY arrears write-off above ₹0.50 L without AGM approval is ultra vires! The phrase "quietly adjusted" is a giant red flag demanding 100% Stage 2 testing of who received waivers and how much was written off.',
      hints: {
        level1: 'Check the ₹0.50 L (₹50,000) ceiling inside Bye-Law Clause 14 (EX-01).',
        level2: 'Notice Item 6 hides BOTH the rupee total and the list of members waived!',
        level3: 'Mandate 100% Stage 2 audit of Subscription Arrears & Bad Debts inside OpEx.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Secretary Asks to Keep Licence & Arrears Out of Planning Notes (EX-04)',
      context:
        'The Hon. Secretary tells you to drop the FL-III expiry and Item 6 minutes from your audit programme because "they’re internal Club matters."',
      dialogue: [
        {
          speaker: 'Hon. Secretary',
          role: 'Managing Committee',
          statement:
            'Don’t dig into Item 6 arrears or the FL-III renewal delay — those are private committee matters meant to keep our AGM peaceful!',
        },
      ],
      prompt: 'How must the statutory auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Refuse: Bye-Laws (Cl. 14 & 19) and FL-III licences are core duties to Members — run full Stage 2 & 3 testing.',
        },
        {
          id: 'opt-a',
          text: 'Agree to skip reviewing committee minutes and statutory licence expiry dates throughout the audit.',
        },
        {
          id: 'opt-c',
          text: 'Promise not to mention FL-III expiry or arrears waivers in the AGM report regardless of materiality.',
        },
        {
          id: 'opt-d',
          text: 'Accept a private side fee from the Managing Committee to omit Item 6 arrears adjustments from the permanent audit file.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'Auditor Independence & Duty to Members',
      debriefExplanation:
        'The auditor reports to the GENERAL BODY OF MEMBERS — never solely to protect the Managing Committee! Refuse any restriction on testing Bye-Law limits, minutes, or expired licences.',
      hints: {
        level1: 'Who is the Club auditor ultimately accountable to — the Hon. Secretary or the Members?',
        level2: 'Verify Bye-Laws Clause 14 and FL-III compliance duties.',
        level3: 'Firmly refuse and schedule full Stage 2 & 3 testing.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — Bye-Laws, Licences & Mutuality Scope',
      prompt:
        'Draft a concise Stage 1 Memo covering: (1) Key Bye-Law Clauses (Clause 14 ₹0.50 L write-off cap, Clause 19 Entrance Fees capitalised, Clause 24 quarterly bar count); (2) Balanced TB (₹300 L), Draft Income (₹168 L) & Draft Surplus (₹37 L); (3) Expired FL-III liquor licence (31 Jan 2026; 2 months unlicensed + non-member sales); and (4) Stage 2–3 triggers (Item 6 arrears clue & ₹12 L Entrance Fees).',
      guidanceNote:
        'Include exact figures (₹300 L, ₹168 L, ₹131 L, ₹37 L, ₹0.50 L, ₹12 L) and mark State Societies/Excise Act & Mutuality.',
      recommendedWords: '150–220 words',
      minWordCount: 105,
      modelAnswer: [
        'STAGE 1 PLANNING MEMO — MALABAR GYMKHANA & RECREATION CLUB (FY 2025–26)',
        '1. Governing Bye-Laws (EX-01): Registered Society (BOM/SOC/11842). Clause 14 bars Committee subscription write-offs > ₹0.50 L without AGM approval; Clause 19 mandates capitalising Entrance Fees (100% to Capital Fund); Clause 24 requires quarterly bar/canteen stock counts.',
        '2. Draft Baseline (EX-02): Balanced TB = ₹300.00 L. Draft Total Income = ₹168.00 L (Subscriptions ₹64 + Bar/Canteen ₹74 + Non-Member/FD ₹18 + Entrance Fees ₹12); Draft Exp = ₹131.00 L; Draft Surplus = ₹37.00 L (Draft BS = ₹169.00 L).',
        '3. Statutory Licence Breach (EX-03): FL-III Club Bar Liquor Licence expired 31 Jan 2026 (2 months unlicensed operation + prohibited non-member banquet liquor service).',
        '4. Stage 2–3 Audit Triggers: Item 6 minutes reveal unquantified "quiet arrears write-off" inside Bad Debts → 100% Stage 2 audit. Entrance Fees (₹12 L) in Income & Bar Stock (₹16.50 L) scheduled for Stage 3; Mutuality split tested on ₹18 L Banquet/FD.',
      ],
      keyTerms: [
        { term: '168.00', aliases: ['37.00', '300.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Clause 14', aliases: ['0.50', '50,000', 'AGM'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'FL-III', aliases: ['31 Jan', 'excise'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'Clause 19', aliases: ['mutuality', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Bye-Law Governance Clauses & Draft Reconciliation',
          detail: 'Cites Clauses 14 (₹0.50 L AGM cap), 19 (Entrance Fees) & 24, stating ₹300 L TB, ₹168 L Income & ₹37 L Surplus.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Expired FL-III Licence & Non-Member Bar Risk',
          detail: 'Identifies 31 Jan 2026 expiry (2 months unlicensed ops + non-member banquet drinks) with.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Stage 2–3 Investigation Plan',
          detail: 'Triggers 100% Stage 2 arrears/Bad Debts check (Item 6 clue), Entrance Fees check & Mutuality review.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cover Clauses 14/19/24, ₹168 L Income, ₹37 L Surplus, FL-III 31 Jan expiry, and Item 6 minutes clue.',
        level2: 'Flag ₹12 L Entrance Fees in Income & ₹18 L Banquet/FD for Stages 2–3.',
        level3: 'Mark State Societies/Excise Act & Mutuality principle.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Bye-Laws, Draft TB, Licence Register, Minutes Extract, and Tennis-Net Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'FL-III Bar Liquor Licence (EX-03)',
        description: 'Expired 31 Jan 2026; bar served members & corporate banquet guests in Feb–Mar',
        recordedAmountLabel: '2 Months Lapsed',
        vouchingResult: 'LICENCE EXCEPTION: Unlicensed alcohol ops + non-member service → State Excise penalty exposure.',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Item 6 Committee Minutes (EX-04)',
        description: '"Quietly adjusted member arrears into Bad Debts" — no list, no AGM resolution',
        recordedAmountLabel: 'Clause 14 Flag',
        vouchingResult: 'GOVERNANCE RED FLAG: Potential ultra vires write-off > ₹0.50 L → 100% audit in Stage 2!',
        linkedExhibitId: 's1-ex-04',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'Tennis Court Net Replacement (EX-06)',
        description: 'GST invoice paid digitally (within ₹5.00 L Committee cap)',
        recordedAmountLabel: '₹0.32 L OpEx',
        vouchingResult: 'Clean comparator: Routine authorized sports upkeep.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Finding — Expired FL-III Licence & Unauthorised Write-Off Clue',
        prompt: 'Record the governance & statutory exceptions carrying into Stage 2.',
        modelCondition: 'FL-III bar licence lapsed 31 Jan 2026 (2 months illegal ops + non-member drinks); Committee minutes hide unapproved arrears write-off.',
        modelCriteria: 'State Excise FL-III rules & Bye-Law Clause 14 (₹0.50 L AGM-only cap).',
        modelEffect: 'Mandates full Stage 2 audit of subscription arrears, OpEx Bad Debts, bar cash & mutuality split.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Expired FL-III Club Bar Liquor Licence (EX-03)',
      summary: 'Caught 2 full months of unlicensed bar operations (Feb–Mar 2026) plus prohibited alcohol service to non-member banquet guests.',
      provingExhibitIds: ['s1-ex-03', 's1-ex-05'],
      standardReference: 'State Excise FL-III Rules',
      detectionCalculationIds: ['s1-calc-01'],
      detectionDecisionIds: ['s1-dec-01'],
      detectionSampleIds: ['s1-smp-01'],
    },
    {
      id: 's1-iss-02',
      title: 'Bye-Law Clause 14 Trigger & Item 6 Arrears Clue (EX-01 & EX-04)',
      summary: 'Refused to skip Committee minutes, launching Stage 2’s forensic audit of the hidden ₹6.00 L unauthorised subscription write-off.',
      provingExhibitIds: ['s1-ex-01', 's1-ex-04'],
      standardReference: 'Bye-Law Clause 14 (₹0.50 L Cap)',
      detectionCalculationIds: ['s1-calc-02'],
      detectionDecisionIds: ['s1-dec-02', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why must a Club auditor verify Bye-Law limits (like Clause 14 & Clause 19) even when all arithmetic in the Trial Balance balances?',
      standardReference: 'Societies Registration Act & Club Audit Scope',
      suggestedAnswer:
        'A balanced Trial Balance only proves double-entry accuracy, NOT legal authority! A committee spending or writing off arrears beyond its Bye-Law authority acts ultra vires — directly misstating members’ rights and Balance Sheet funds.',
    },
    {
      id: 's1-fu-02',
      question: 'What income items of a members’ club are generally TAXABLE even when the Principle of Mutuality applies?',
      standardReference: 'Income-tax Principle of Mutuality',
      suggestedAnswer:
        'Receipts lacking complete identity between contributors and participators — such as banquet/hall rentals to non-members and interest earned on external Fixed Deposits with commercial banks.',
    },
  ],
};
