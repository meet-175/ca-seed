import type { InterCaseDefinition } from '../types';
import { ENT_MSCS_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_MSCS_STAGE_1: InterCaseDefinition = {
  id: 'ent-mscs-stage-1',
  clientId: 'ent-mscs',
  caseCode: 'ENT-MSCS-S1',
  mode: 'inter',
  title: 'Stage 1: Auditor Appointment Route & Sec. 73(2) Reporting Duties',
  subtitle:
    'Sahyadri Interstate MSCS (₹800.00 L TB) — Missing Central Registrar Panel Ref & ₹28.00 L "Manual JV-Only Clearing" Flag',
  auditType:
    'Multi-State Co-operative Society Complete Audit (Stage 1 of 4) — Sahyadri Interstate Agro & Credit MSCS Ltd. (FY 2025–26)',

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
      title: 'Quick Concept Refresher — MSCS Act Sec. 70 & Sec. 73(2) Duties',
      penaltyPoints: 3,
      summary:
        'A Multi-State Co-operative Society operates across states under Central law (MSCS Act, 2002 as amended 2023). Always check appointment validity from the Central Registrar’s panel AND specifically test book-entry-only transactions!',
      keyPoints: [
        'Sec. 70 Gap (EX-01): Auditor nominated directly by Board without Central Registrar-approved panel confirmation.',
        'Draft Baseline (EX-02): Income ₹120.00 L − Exp ₹80.00 L = Draft Profit ₹40.00 L | Draft BS Assets = ₹720.00 L!',
        'Minutes Triggers (EX-03): ₹28.00 L "Manual JV-Only Clearing" (→ Stage 2 Core Twist!) & ₹25.00 L Vindhya Infra private shares (→ Stage 3!).',
      ],
      references: [
        'MSCS Act, 2002 (Amended 2023) — Sec. 70, 72 & 73(2)',
        'SA 210 / SA 315 Audit Acceptance & Planning',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the AGM printing bill (EX-06). Focus on Appointment Resolution (EX-01), Draft TB (EX-02), and Board Minutes (EX-03).',
        level2: 'Spot missing Central Registrar panel ref, ₹28 L Manual JV-Only Clearing, and ₹25 L Vindhya Infra shares!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum Income (₹96 + ₹18 + ₹6) and subtract Expenses (₹44 + ₹26 + ₹10) from EX-02.',
        level2: '120.00 − 80.00.',
        level3: 'Draft Net Profit = 40.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Sum the 6 asset rows (excluding P&L expenses ₹44 + ₹36) in EX-02.',
        level2: '420 + 115 + 25 + 72 + 64 + 24.',
        level3: 'Total Assets on Draft Balance Sheet = 720.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a Board bypass the Central Registrar-approved panel under Sec. 70?',
        level2: 'Check EX-04: Panel compliance & rotation eligibility MUST be ratified before unqualified signing.',
        level3: 'Require Central Registrar panel verification, decline skipping Sec. 73(2) inquiries, and launch Stage 2’s JV-only trace!',
      },
      'written-report': {
        level1: 'State ₹800 L TB, ₹40 L Draft Profit, ₹720 L Draft BS Assets & missing Sec. 70 panel confirmation.',
        level2: 'Flag ₹28 L Manual JV-Only Clearing (Stage 2) and ₹25 L Vindhya Infra private equity (Stage 3).',
        level3: 'Cite Sec. 73(2)(b) book-entry inquiry duty & mark MSCS 2023 Amendment items.',
      },
    },
  },

  briefing: {
    clientName: 'Sahyadri Interstate Agro & Credit MSCS Ltd.',
    entityProfile: 'Stage 1 — Auditor Appointment, Sec. 73(2) Scope & Draft TB Planning (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Engagement Validity & Statutory Duties',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'MSCS Act, 2002 (as amended by 2023 Act) — Sec. 70, 72 & 73(2)',
      'Central Registrar Panel & Concurrent Audit Guidelines',
      'SA 210 Engagement Terms & SA 315 Risk Assessment',
    ],
    background: [
      'You are planning the FY 2025–26 statutory audit of Sahyadri Interstate Agro & Credit MSCS Ltd., operating across Maharashtra, Karnataka, and Gujarat (₹800.00 Lakhs Balanced Trial Balance; Draft Profit ₹40.00 L).',
      'Two immediate compliance alarms ring before fieldwork even begins: (1) the AGM resolution (EX-01) appointed the auditor directly on the Board’s nomination with zero Central Registrar-approved panel reference (Sec. 70); and (2) the Board Minute Book (EX-03) mentions a ₹28.00 L "Manual JV-Only Clearing" batch plus ₹25.00 L in unlisted shares of Vindhya Infra Developers Ltd.!',
      'Confirm Draft baseline figures, document the Sec. 70 panel gap, and launch Stage 2’s forensic audit of book-entry-only transactions.',
    ],
    objectives: [
      'Compute Draft Net Profit (₹40.00 L) and Draft BS Total Assets (₹720.00 L).',
      'Flag the missing Central Registrar auditor-panel confirmation (Sec. 70).',
      'Scope Stage 2 testing for the ₹28.00 L "Manual JV-Only Clearing" entries (Sec. 73(2)(b)!).',
      'Scope Stage 3 verification for ₹25.00 L Vindhya Infra private equity (Sec. 64!).',
    ],
    financialSnapshot: [
      { label: 'Balanced Draft TB', value: '₹800.00 Lakhs', sublabel: 'Dr. = Cr. exact' },
      { label: 'Draft Net Profit', value: '₹40.00 Lakhs', sublabel: 'Income ₹120 L − Exp ₹80 L' },
      { label: 'Draft BS Assets', value: '₹720.00 Lakhs', sublabel: 'Before JV adjustments' },
      { label: 'Manual JV Flag', value: '₹28.00 Lakhs', sublabel: 'Zero-cash clue → Stage 2!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Vikram Kulkarni: "Never start an MSCS audit blindly! Verify your own appointment under Sec. 70 first — and whenever minutes mention \'Manual JV-Only Clearing\', treat it as a textbook Sec. 73(2)(b) red alert."',
  },

  exhibits: ENT_MSCS_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft Net Profit Before Audit Adjustments (₹ Lakhs)',
      prompt:
        'Using the Draft Trial Balance (EX-02), calculate Draft Net Profit (Total Income minus Total Expenses) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 40.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 40.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Income = Loan Interest ₹96.00 + Investment Income ₹18.00 + Misc ₹6.00 = ₹120.00 L. Draft Expenses = Deposit Interest ₹44.00 + Staff/Admin ₹26.00 + Audit/AGM ₹10.00 = ₹80.00 L. Draft Net Profit = ₹120.00 − ₹80.00 = ₹40.00 Lakhs!',
      hints: {
        level1: 'Sum Cr Income (₹96 + ₹18 + ₹6) and subtract Dr Expenses (₹44 + ₹36).',
        level2: '120.00 − 80.00.',
        level3: 'Draft Net Profit = 40.00 ₹ Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Total Assets on Draft Balance Sheet (₹ Lakhs)',
      prompt:
        'Using EX-02, compute Total Assets on the Draft Balance Sheet (excluding the ₹44.00 L and ₹36.00 L revenue expenses) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 720.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 720.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Member Loans ₹420 + Permitted FDs/G-Secs ₹115 + Vindhya Infra Shares ₹25 + Cash & Banks ₹72 + Net PPE ₹64 + Clearing/Interest Rec ₹24 = ₹720.00 Lakhs! (Check Liab & Equity: Share ₹160 + Reserve ₹80 + Deposits ₹390 + Cr ₹50 + Draft Profit ₹40 = ₹720.00 L!)',
      hints: {
        level1: 'Add the first six debit rows of EX-02.',
        level2: '420 + 115 + 25 + 72 + 64 + 24.',
        level3: 'Total Draft BS Assets = 720.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'AGM Appointed Auditor Without Central Registrar Panel Ref (EX-01 & EX-04)',
      context:
        'The AGM appointment resolution cites direct Board nomination with zero Central Registrar-approved panel number or 2023 Amendment concurrent-audit check.',
      prompt: 'What action must the audit firm take before proceeding?',
      options: [
        {
          id: 'opt-c',
          text: 'Formally require Central Registrar panel verification, rotation/eligibility declaration, and concurrent-audit applicability review under Sec. 70 / 70A before finalizing engagement acceptance/signing.',
        },
        {
          id: 'opt-a',
          text: 'Ignore panel requirements because the AGM voted unanimously.',
        },
        {
          id: 'opt-b',
          text: 'Ask the Chairman to verbally confirm the panel status.',
        },
        {
          id: 'opt-d',
          text: 'Proceed under Companies Act Sec. 139 instead of MSCS Act Sec. 70.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'MSCS Act Sec. 70 / 2023 Amendment',
      debriefExplanation:
        'Under MSCS Act Sec. 70 (as amended 2023), auditor appointments MUST comply with Central Registrar panel rules — Companies Act Sec. 139 does NOT govern Multi-State Co-operative Societies!',
      hints: {
        level1: 'Which authority approves the statutory auditor panel for an MSCS?',
        level2: 'Check EX-04: Central Registrar panel + rotation + concurrent-audit threshold check.',
        level3: 'Require formal Central Registrar panel verification before signing!',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: '₹28.00 L "Manual JV-Only Clearing" Batch in Board Minutes (EX-03 & EX-04)',
      context:
        'Minutes reveal a ₹28.00 L year-end batch clearing overdue balances and accruing interest "purely through journal vouchers."',
      prompt: 'Which specific statutory inquiry duty does this trigger?',
      options: [
        {
          id: 'opt-a',
          text: 'Sec. 73(2)(b) mandatory inquiry into whether transactions represented MERELY BY BOOK ENTRIES are prejudicial to the interests of the MSCS — triggering full Stage 2 voucher & bank-flow testing!',
        },
        {
          id: 'opt-b',
          text: 'None — journal vouchers are standard year-end entries needing no bank trace.',
        },
        {
          id: 'opt-c',
          text: 'Defer testing to FY 2026–27 if net profit stays positive.',
        },
        {
          id: 'opt-d',
          text: 'Audit only petty cash vouchers instead of clearing JVs.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'MSCS Act Sec. 73(2)(b) Book-Entry Inquiry',
      debriefExplanation:
        'MSCS Act Sec. 73(2)(b) expressly commands the auditor to inquire into transactions represented merely by book entries! Coupled with last year’s Inter-State Clearing warning (EX-05), this demands 100% tracing in Stage 2.',
      hints: {
        level1: 'Read EX-04 carefully — what unique MSCS inquiry targets "manual JV-only" entries?',
        level2: 'Sec. 73(2)(b): transactions represented merely by book entries.',
        level3: 'Trigger full Stage 2 vouching of all ₹28.00 L zero-cash book entries!',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — CEO Says "Skip Clearing JVs & Just Audit Cash Receipts!"',
      context:
        'The CEO asks the team to focus only on cash/bank receipts since "journal entries don’t move cash anyway."',
      dialogue: [
        {
          speaker: 'Chief Executive',
          role: 'Sahyadri Interstate MSCS Ltd.',
          statement:
            'Why waste hours pulling ₹28 L of journal vouchers? No cash left the bank — stick to regular bank vouchers so we close on time!',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Refuse firmly — the very fact that "no cash moved" IS why Sec. 73(2)(b) mandates checking book-entry-only transactions for loan evergreening and fictitious income! Lock complete Stage 2 JV testing plus Stage 3 Sec. 64 equity check.',
        },
        {
          id: 'opt-a',
          text: 'Accept the scope limit and audit only cash receipts.',
        },
        {
          id: 'opt-c',
          text: 'Accept a signed CEO comfort letter covering ₹28.00 L.',
        },
        {
          id: 'opt-d',
          text: 'Review only ₹2.00 L of the ₹28.00 L clearing batch.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'MSCS Act Sec. 73(2)(b) & SA 240 / SA 500',
      debriefExplanation:
        'Loan evergreening and fictitious interest almost ALWAYS happen via zero-cash journal entries! Accepting a scope limit here would breach both Sec. 73(2) and SA 240.',
      hints: {
        level1: 'Why is "no cash left the bank" a RED FLAG rather than reassurance?',
        level2: 'Remember evergreening and fake interest use journal entries instead of cash!',
        level3: 'Refuse the scope limit — audit 100% of the ₹28.00 L JV-only batch in Stage 2.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — Sec. 70 Validity, Draft TB & Book-Entry Scope',
      prompt:
        'Prepare the Stage 1 planning memo summarizing: (1) Draft ₹800.00 L TB, ₹40.00 L Draft Profit & ₹720.00 L Draft BS Assets; (2) Missing Central Registrar panel confirmation (Sec. 70); (3) Board minute triggers — ₹28.00 L Manual JV-Only Clearing (Sec. 73(2)(b) → Stage 2) & ₹25.00 L Vindhya Infra private equity (Sec. 64 → Stage 3); and (4) Rejection of CEO’s scope limit.',
      guidanceNote:
        'Cite exact figures (₹800 L, ₹40 L, ₹720 L, ₹28 L, ₹25 L), clean ₹0.22 L printing bill, and tags.',
      recommendedWords: '150–220 words',
      minWordCount: 86,
      modelAnswer: [
        'STAGE 1 AUDIT PLANNING MEMO — SAHYADRI INTERSTATE MSCS LTD.',
        '1. Draft Baseline (EX-02): Balanced TB = ₹800.00 L; Draft Income ₹120.00 L − Exp ₹80.00 L = Draft Profit ₹40.00 L; Draft BS Assets = ₹720.00 L.',
        '2. Appointment Validity (EX-01): AGM appointed auditor without Central Registrar-approved panel reference or 2023 Amendment concurrent-audit review. Written confirmation demanded prior to signing.',
        '3. Risk Triggers: (a) ₹28.00 L "Manual JV-Only Clearing" batch (EX-03) + prior-year Inter-State Clearing warning (₹11 L, EX-05) → triggers full Sec. 73(2)(b) book-entry audit in Stage 2; (b) ₹25.00 L unlisted Vindhya Infra shares → triggers Sec. 64 audit in Stage 3. Printing bill (₹0.22 L) verified clean.',
        '4. Scope Integrity: CEO’s request to skip clearing JVs rejected; full book-entry & bank-flow testing locked for Stage 2.',
      ],
      keyTerms: [
        { term: '800.00', aliases: ['40.00', '720.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Sec. 70', aliases: ['Central Registrar', 'panel'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '28.00', aliases: ['JV', 'book entries', '73(2)'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '25.00', aliases: ['Vindhya', 'VERIFY', 'Stage 2'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Draft TB Reconciliation & Sec. 70 Gap',
          detail: 'States ₹800 L TB, ₹40 L Profit, ₹720 L Assets & flags missing Central Registrar panel ref.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Identification of Stage 2 & 3 Triggers',
          detail: 'Flags ₹28 L Manual JV-Only Clearing (Sec. 73(2)(b)) & ₹25 L Vindhya Infra private equity (Sec. 64).',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Scope Refusal & Clean Sample',
          detail: 'Rejects CEO’s scope limit, notes clean ₹0.22 L printing bill & sets Stage 2 testing plan.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cite ₹800 L TB, ₹40 L profit, ₹720 L assets, Sec. 70 panel gap & ₹28 L / ₹25 L minute flags.',
        level2: 'Mention prior-year ₹11 L clearing warning and clean ₹0.22 L AGM printing bill.',
        level3: 'Reject the CEO’s request to skip clearing JVs & trigger Stage 2’s Sec. 73(2)(b) trace.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Appointment Resolution, Draft TB, Board Minutes, and AGM Banner Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'AGM Appointment Resolution (EX-01)',
        description: 'Direct Board nomination with zero Central Registrar panel confirmation',
        recordedAmountLabel: 'Sec. 70 Gap',
        vouchingResult: 'EXCEPTION: Verify Central Registrar panel & 2023 concurrent-audit rules!',
        linkedExhibitId: 's1-ex-01',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Board Minutes — Manual JV & Equity (EX-03)',
        description: '₹28.00 L Manual JV-Only Clearing + ₹25.00 L Vindhya Infra shares',
        recordedAmountLabel: '₹53.00 L Flags',
        vouchingResult: 'HIGH RISK: Triggers Stage 2 book-entry trace & Stage 3 Sec. 64 audit!',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'AGM Welcome Banner Invoice (EX-06)',
        description: 'Routine GST printing invoice inside Audit/AGM/Fees head',
        recordedAmountLabel: '₹0.22 L Valid',
        vouchingResult: 'Clean comparator: Properly approved & immaterial.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Planning Finding — Sec. 70 Gap & JV-Only Clearing Alert',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 2.',
        modelCondition: 'No Central Registrar panel ref; ₹28 L Manual JV-Only Clearing & ₹25 L Vindhya Infra equity flagged.',
        modelCriteria: 'MSCS Act Sec. 70, Sec. 73(2)(b) & Sec. 64.',
        modelEffect: 'Obtain panel verification; enforce 100% Stage 2 book-entry & Stage 3 investment testing.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Sec. 70 Appointment Panel Gap & Draft Baseline',
      summary: 'Verified ₹800 L TB / ₹40 L profit / ₹720 L assets & demanded Central Registrar panel confirmation.',
      provingExhibitIds: ['s1-ex-01', 's1-ex-02'],
      standardReference: 'MSCS Act Sec. 70',
      detectionCalculationIds: ['s1-calc-01', 's1-calc-02'],
      detectionDecisionIds: ['s1-dec-01'],
      detectionSampleIds: ['s1-smp-01'],
    },
    {
      id: 's1-iss-02',
      title: '₹28.00 L Manual JV-Only Trigger & Scope Protection',
      summary: 'Refused CEO’s request to skip clearing JVs and locked full Sec. 73(2)(b) testing for Stage 2.',
      provingExhibitIds: ['s1-ex-03', 's1-ex-04'],
      standardReference: 'MSCS Act Sec. 73(2)(b)',
      detectionDecisionIds: ['s1-dec-02', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'How does auditor appointment under MSCS Act Sec. 70 differ from Companies Act Sec. 139?',
      standardReference: 'MSCS Act Sec. 70',
      suggestedAnswer:
        'MSCS auditors must be selected from a panel approved by the Central Registrar (with Board appointing the first auditor within 1 month), and post-2023 amendments introduce stricter panel/concurrent-audit oversight.',
    },
    {
      id: 's1-fu-02',
      question: 'Why does MSCS Act Sec. 73(2)(b) specifically ask auditors about "transactions represented merely by book entries"?',
      standardReference: 'MSCS Act Sec. 73(2)(b)',
      suggestedAnswer:
        'Because zero-cash journal entries easily mask loan evergreening, fictitious interest/profit inflation, and related-party window-dressing — directly prejudicing depositors and members.',
    },
  ],
};
