import type { InterCaseDefinition } from '../types';
import { ENT_TRUST_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_TRUST_STAGE_2: InterCaseDefinition = {
  id: 'ent-trust-stage-2',
  clientId: 'ent-trust',
  caseCode: 'ENT-TRUST-S2',
  mode: 'inter',
  title: 'Stage 2: Vouch Donations, Corpus & Application Expenses',
  subtitle:
    '₹20 L Undirected Corpus → Income ₹200 L; Disallowed ₹6 L Corpus Grant + ₹8 L Cash → Allowable App ₹146 L (73.00%!)',
  auditType:
    'Public Charitable Trust Complete Audit (Stage 2 of 4) — Seva Jyoti Public Charitable Trust (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Corpus vs Income & Sec. 11 Disallowances',
      penaltyPoints: 3,
      summary:
        'A charitable trust’s Application % can collapse from BOTH sides: the denominator grows when undirected "corpus" shifts into Income, AND the numerator shrinks when cash > ₹10,000 or corpus donations to other trusts are disallowed!',
      keyPoints: [
        'Numerator vs Denominator Trap: Accounting Expense stays ₹160.00 L (Surplus rises ₹20 → ₹40 L), while Tax Income jumps ₹180 → ₹200 L!',
        'Disallowed Application (EX-03 & EX-04): ₹8.00 L cash > ₹10,000/day (Expl. 3 / 40A(3)) + ₹6.00 L Corpus Grant to Asha Health Trust (Expl. 2) = ₹14.00 L disallowed.',
        'Immediate Warning: Allowable Application drops to ₹146.00 L / ₹200.00 L = 73.00% — ₹24.00 L BELOW the 85% requirement (₹170.00 L)!',
      ],
      references: [
        'Sec. 11(1)(d), Expl. 2 & Expl. 3 r.w.s. 40A(3)',
        'Form 10BB Application Reporting Schedules',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean NEFT medicine invoice (EX-06). Focus on EX-02 (Corpus), EX-03 (Cash), and EX-04 (Asha Health Corpus Grant).',
        level2: 'Spot the ₹20 L unsigned internal slip, ₹8 L cash > ₹10k/day, and ₹6 L Corpus grant to another trust!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add the ₹20.00 L undirected Sterling Traders cheque to Draft Total Income (₹180.00 L).',
        level2: '180.00 + 20.00.',
        level3: 'Revised Total Income = 200.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract BOTH disallowed tax applications (₹8.00 L cash + ₹6.00 L corpus grant = ₹14.00 L) from ₹160.00 L.',
        level2: '160.00 − 14.00.',
        level3: 'Allowable Application of Income = 146.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does paying ₹8.00 L in cash to genuine rice dealers still get disallowed for Sec. 11 tax application?',
        level2: 'Distinguish Accounting Expense (valid in I&E) from Tax Application (disallowed under Expl. 3 / 40A(3)).',
        level3: 'Stand firm: reclassify ₹20 L to Income and disallow ₹14 L in the Form 10BB application computation.',
      },
      'written-report': {
        level1: 'State Revised Income ₹200 L, Valid Corpus ₹102 L, Disallowed ₹14 L (₹8 L cash + ₹6 L corpus grant), and Allowable App ₹146 L.',
        level2: 'Highlight that 146 / 200 = 73.00% (₹24.00 L below ₹170 L!) — foreshadowing Stage 4’s core twist!',
        level3: 'Note Accounting Surplus = ₹40.00 L (BS still ₹240.00 L) and mark Sec. 11 rules.',
      },
    },
  },

  briefing: {
    clientName: 'Seva Jyoti Public Charitable Trust',
    entityProfile: 'Stage 2 — Donation, Corpus & Application Voucher Testing (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Corpus & Application Eligibility',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Sec. 11(1)(d) Written Corpus Direction',
      'Sec. 11(1) Expl. 2 (Corpus Grants) & Expl. 3 / 40A(3)',
      'Form 10BB Application Computation Schedules',
    ],
    background: [
      'Following Stage 1’s Board Minutes red flag, you inspect every FY 2025–26 Corpus donor letter, every cash voucher > ₹10,000, and every grant paid to other trusts.',
      'The results flip the Draft 88.89% picture upside down: ₹20.00 L lacks written donor direction (pushing Income up to ₹200.00 L and shrinking Valid Corpus to ₹102.00 L), while ₹8.00 L of cash grocery vouchers > ₹10,000/day and a ₹6.00 L Corpus grant to Asha Health Trust are disallowed for Sec. 11 application!',
      'Quantify Revised Income and Allowable Application — and carry Valid Corpus (₹102.00 L) straight into Stage 3’s investment-mode check.',
    ],
    objectives: [
      'Reclassify ₹20.00 L undirected corpus → Revised Total Income ₹200.00 L (Valid Corpus ₹102.00 L).',
      'Disallow ₹8.00 L cash > ₹10,000/day and ₹6.00 L corpus grant to Asha Health Trust (Total ₹14.00 L).',
      'Distinguish Accounting Surplus (₹40.00 L) from Allowable Tax Application (₹146.00 L = 73.00%!).',
      'Carry Valid Corpus (₹102.00 L) forward to Stage 3 to test Sec. 11(5) earmarking.',
    ],
    financialSnapshot: [
      { label: 'Revised Total Income', value: '₹200.00 Lakhs', sublabel: '₹180 L + ₹20 L undirected' },
      { label: 'Valid Corpus Fund', value: '₹102.00 Lakhs', sublabel: 'Check Sec. 11(5) in Stage 3!' },
      { label: 'Disallowed Application', value: '₹14.00 Lakhs', sublabel: '₹8 L cash + ₹6 L corpus grant' },
      { label: 'Allowable Application', value: '₹146.00 Lakhs', sublabel: '73.00% (₹24 L below 85%!)' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Kavita Gokhale: "Watch the double blow: denominator UP to ₹200 L, numerator DOWN to ₹146 L! Remember — valid Corpus is now ₹102 L, so Stage 3 MUST check whether ₹102 L sits safely in Sec. 11(5) modes!"',
  },

  exhibits: ENT_TRUST_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Revised Total Income (After Reclassifying Undirected Corpus)',
      prompt:
        'Using EX-02, add the ₹20.00 L Sterling Traders cheque (no written donor direction) to Draft Total Income (₹180.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 200.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 200.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-02'],
      solutionSteps:
        'Revised Total Income = Draft ₹180.00 L + ₹20.00 L (undirected M/s Sterling Traders cheque) = ₹200.00 Lakhs. Valid Corpus Fund falls from ₹122.00 L → ₹102.00 L (Opening ₹92 L + Deshmukh Foundation ₹10 L).',
      hints: {
        level1: 'Only ₹10.00 L of FY 2025–26 corpus has a signed written letter; ₹20.00 L shifts to Income.',
        level2: '180.00 + 20.00.',
        level3: 'Revised Total Income = 200.00 ₹ Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Allowable Application of Income (Sec. 11 Tax Basis, ₹ Lakhs)',
      prompt:
        'Using EX-03 and EX-04, subtract total disallowed application (₹8.00 L cash > ₹10,000/day + ₹6.00 L Corpus grant to Asha Health Trust) from Draft Claimed Application (₹160.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 146.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 146.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-03', 's2-ex-04'],
      solutionSteps:
        'Disallowed Application = ₹8.00 L (Expl. 3 r.w.s. 40A(3) cash > ₹10k/day) + ₹6.00 L (Expl. 2 Corpus donation to another trust) = ₹14.00 L. Allowable Application = ₹160.00 − ₹14.00 = ₹146.00 Lakhs (73.00% of ₹200.00 L — ₹24.00 L shortfall below 85%!).',
      hints: {
        level1: 'Subtract BOTH ₹8.00 L (cash vouchers) and ₹6.00 L (corpus grant) from ₹160.00 L.',
        level2: '160.00 − 14.00.',
        level3: 'Allowable Application of Income = 146.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: '₹20.00 L Cheque Without Written Donor Direction (EX-02)',
      context:
        'M/s Sterling Traders sent ₹20.00 L with NO signed corpus letter — only an unsigned internal slip written by the Trust’s clerk.',
      prompt: 'How must this ₹20.00 L receipt be classified?',
      options: [
        {
          id: 'opt-b',
          text: 'Reclassify ₹20.00 L from Corpus Fund to Voluntary Donations Income (Income ₹180 → ₹200 L; Valid Corpus ₹122 → ₹102 L) because Sec. 11(1)(d) requires specific WRITTEN donor direction.',
        },
        {
          id: 'opt-a',
          text: 'Leave it inside Corpus Fund relying on the clerk’s unsigned internal slip.',
        },
        {
          id: 'opt-c',
          text: 'Split it 50–50 between Corpus and Income as a compromise.',
        },
        {
          id: 'opt-d',
          text: 'Show it as a Loan Payable to M/s Sterling Traders.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Sec. 11(1)(d) & Deed Clause 11',
      debriefExplanation:
        'An internal slip signed by staff is NOT a donor direction! Under Sec. 11(1)(d) and Clause 11, only the donor’s written direction establishes Corpus — moving ₹20 L to Income increases Accounting Surplus to ₹40 L and raises the 85% bar to ₹170 L.',
      hints: {
        level1: 'Does a clerk’s internal slip satisfy "specific direction from the donor" in Sec. 11(1)(d)?',
        level2: 'Keep the ₹10 L Deshmukh Foundation receipt in Corpus; reclassify Sterling’s ₹20 L.',
        level3: 'Reclassify ₹20.00 L to Voluntary Income (Total Income ₹200 L; Corpus ₹102 L).',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: 'Accounting Expense vs Tax Application Disallowance (EX-03 & EX-04)',
      context:
        'Both the ₹8.00 L cash grocery purchases (> ₹10k/day) and the ₹6.00 L NEFT corpus grant to Asha Health Trust represent genuine cash outflows from the bank/kitchen.',
      prompt: 'How should these ₹14.00 L outflows be treated in the accounts vs tax computation?',
      options: [
        {
          id: 'opt-a',
          text: 'Retain ₹160.00 L in the Income & Expenditure Account (genuine outflows; Accounting Surplus = ₹40.00 L), BUT disallow ₹14.00 L as Application of Income under Sec. 11 Expl. 2 & 3 (Allowable App = ₹146.00 L).',
        },
        {
          id: 'opt-b',
          text: 'Allow all ₹160.00 L for tax because every rupee helped charity or another trust.',
        },
        {
          id: 'opt-c',
          text: 'Delete ₹14.00 L from the Income & Expenditure Account so cash balances break.',
        },
        {
          id: 'opt-d',
          text: 'Disallow only the ₹6.00 L grant; ignore cash > ₹10,000 for charitable trusts.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Sec. 11(1) Expl. 2 & Expl. 3 r.w.s. 40A(3)',
      debriefExplanation:
        'That’s a classic CA Inter distinction! Genuine disbursements stay in the I&E Account (keeping Balance Sheet balanced at ₹240.00 L), while tax-law exclusions (Expl. 2 & 3) are disallowed solely in the Sec. 11 Application Schedule!',
      hints: {
        level1: 'If rice was bought and eaten at the kitchen, should you delete the payment from accounting books?',
        level2: 'Apply Expl. 2 (corpus grant to another trust) AND Expl. 3 (cash > ₹10,000) in the tax schedule.',
        level3: 'Keep ₹160 L in accounting I&E; disallow ₹14 L in Sec. 11 Application (₹146 L allowable).',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Treasurer Says "Trusts Are Exempt from Cash Limit Rules" (EX-03)',
      context:
        'The Treasurer claims Sec. 40A(3) applies only to business taxpayers, not charitable trusts buying rice.',
      dialogue: [
        {
          speaker: 'Hon. Treasurer',
          role: 'Seva Jyoti Trust',
          statement:
            'We feed hungry families, not run a factory! Cash limits under Sec. 40A(3) don’t apply to charitable trusts — include all ₹8.00 L!',
        },
      ],
      prompt: 'How do you respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Correct the misconception citing Explanation 3 to Sec. 11(1), which explicitly imports Sec. 40A(3) & Sec. 40(a)(ia) disallowances into charitable trust application — ₹8.00 L MUST be disallowed!',
        },
        {
          id: 'opt-a',
          text: 'Agree and allow all ₹8.00 L cash payments in Form 10BB.',
        },
        {
          id: 'opt-b',
          text: 'Re-date the vouchers in the books so each shows ₹9,900 instead of ₹50,000.',
        },
        {
          id: 'opt-d',
          text: 'Deduct ₹8.00 L from Opening Corpus Fund.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Explanation 3 to Sec. 11(1)',
      debriefExplanation:
        'Finance Act inserted Explanation 3 to Sec. 11(1) specifically to apply Sec. 40A(3) cash limits (> ₹10,000/day) and Sec. 40(a)(ia) TDS rules to charitable trusts!',
      hints: {
        level1: 'Does Explanation 3 to Sec. 11(1) apply Sec. 40A(3) cash limits to trusts?',
        level2: 'Check EX-05 statutory reference.',
        level3: 'Cite Expl. 3 to Sec. 11(1) and disallow ₹8.00 L.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Working Paper — Corpus Reclassification & Application Disallowances',
      prompt:
        'Prepare a concise Stage 2 Working Paper covering: (1) Valid Corpus (₹102.00 L) vs ₹20.00 L undirected cheque → Revised Income ₹200.00 L & Accounting Surplus ₹40.00 L; (2) ₹8.00 L cash > ₹10,000/day (Expl. 3 / 40A(3)) + ₹6.00 L Corpus grant to Asha Health Trust (Expl. 2) = ₹14.00 L disallowed; (3) Allowable Application = ₹146.00 L (73.00%, ₹24.00 L shortfall below ₹170 L!); and (4) Stage 3 check of ₹102 L Valid Corpus vs Sec. 11(5) investments.',
      guidanceNote:
        'Distinguish Accounting Surplus (₹40.00 L; BS ₹240.00 L) from Sec. 11 Allowable Application (₹146.00 L).',
      recommendedWords: '150–220 words',
      minWordCount: 93,
      modelAnswer: [
        'STAGE 2 WORKING PAPER — CORPUS & APPLICATION VOUCHING',
        '1. Corpus Reclassification (EX-02): Opening ₹92 L + Deshmukh Foundation ₹10 L (written letter) = ₹102.00 L Valid Corpus. Sterling Traders ₹20.00 L has NO written direction (unsigned slip) → reclassified to Voluntary Donations Income (Revised Income = ₹200.00 L; Accounting Surplus = ₹40.00 L; BS unchanged at ₹240.00 L).',
        '2. Disallowed Tax Application (EX-03/04): Accounting expenses remain ₹160.00 L, while ₹14.00 L is disallowed for Sec. 11 — ₹8.00 L cash grocery payments > ₹10,000/day (Expl. 3 r.w.s. 40A(3)) + ₹6.00 L Corpus donation paid to Asha Health Trust (Expl. 2). Clean NEFT medicines (₹10 L) allowed.',
        '3. Revised 85% Preview: Allowable Application = ₹146.00 L / ₹200.00 L = 73.00% — ₹24.00 L BELOW required ₹170.00 L! Stage 3 will test whether ₹102.00 L Valid Corpus sits in Sec. 11(5) modes.',
      ],
      keyTerms: [
        { term: '200.00', aliases: ['102.00', '20.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '146.00', aliases: ['14.00', '8.00', '6.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '73.00', aliases: ['24.00', '170.00'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'Expl.', aliases: ['40A(3)', '11(1)(d)', 'VERIFY'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Corpus Reclassification & Accounting Bridge',
          detail: 'Moves ₹20 L to Income (₹200 L), sets Valid Corpus ₹102 L, notes ₹40 L Surplus & ₹240 L BS.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Tax Application Disallowances',
          detail: 'Disallows ₹8 L cash (> ₹10k/day) & ₹6 L corpus grant (₹14 L total) while keeping accounting I&E intact.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: '73.00% Shortfall Preview & Stage 3 Link',
          detail: 'Computes ₹146 L (73.00%, ₹24 L shortfall) and triggers Stage 3 Corpus vs Sec. 11(5) check.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'State Income ₹200 L, Valid Corpus ₹102 L, Disallowed ₹14 L, and Allowable App ₹146 L.',
        level2: 'Flag 146 / 200 = 73.00% (₹24.00 L below ₹170.00 L).',
        level3: 'Explain Accounting Surplus (₹40 L) vs Tax Application (₹146 L) with.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Corpus Register, Cash Vouchers > ₹10k, Asha Health Receipt, and NEFT Medicine Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Sterling Traders Corpus Receipt (EX-02)',
        description: 'Unsigned internal slip — zero written donor corpus letter',
        recordedAmountLabel: '₹20.00 L',
        vouchingResult: 'CLASSIFICATION EXCEPTION: Reclassify to Voluntary Income (Total Income ₹200 L; Corpus ₹102 L)!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'Cash Kitchen Vouchers & Corpus Grant (EX-03/04)',
        description: '₹8.00 L cash > ₹10k/day + ₹6.00 L Corpus donation to Asha Health Trust',
        recordedAmountLabel: '₹14.00 L',
        vouchingResult: 'TAX DISALLOWANCE: Allowable Application falls to ₹146.00 L (73.00%)!',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'NEFT Free Medicines Invoice (EX-06)',
        description: 'Unrelated vendor paid digitally with pharmacist distribution log',
        recordedAmountLabel: '₹10.00 L Valid',
        vouchingResult: 'Clean comparator: 100% allowable charitable application.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — Undirected Corpus & Disallowed Application',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stages 3–4.',
        modelCondition: '₹20 L undirected corpus; ₹8 L cash > ₹10k/day; ₹6 L corpus donation to Asha Health Trust.',
        modelCriteria: 'Sec. 11(1)(d), Expl. 2 & Expl. 3 r.w.s. 40A(3).',
        modelEffect: 'Income ₹200 L, Valid Corpus ₹102 L, Allowable App ₹146 L (73.00% — ₹24 L shortfall!).',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: '₹20.00 L Undirected Corpus Reclassified (EX-02)',
      summary: 'Shifted Sterling Traders cheque to Voluntary Income — raising Total Income to ₹200.00 L and Valid Corpus to ₹102.00 L.',
      provingExhibitIds: ['s2-ex-02', 's2-ex-05'],
      standardReference: 'Sec. 11(1)(d)',
      detectionCalculationIds: ['s2-calc-01'],
      detectionDecisionIds: ['s2-dec-01'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: '₹14.00 L Disallowed Application (₹8 L Cash + ₹6 L Corpus Grant)',
      summary: 'Distinguished Accounting Surplus (₹40 L) from Tax Application (₹146 L = 73.00%), exposing ₹24 L shortfall.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-04'],
      standardReference: 'Sec. 11(1) Expl. 2 & Expl. 3',
      detectionCalculationIds: ['s2-calc-02'],
      detectionDecisionIds: ['s2-dec-02', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Does a charitable trust lose its tax deduction for genuine grocery purchases paid in cash of ₹50,000 per voucher?',
      standardReference: 'Expl. 3 to Sec. 11(1) r.w.s. 40A(3)',
      suggestedAnswer:
        'Yes — Explanation 3 explicitly imports Sec. 40A(3) (> ₹10,000 per person per day) disallowances into Sec. 11 application, even though the expense remains validly recorded in the accounting Income & Expenditure Account.',
    },
    {
      id: 's2-fu-02',
      question: 'Why are Corpus donations given to ANOTHER charitable trust disallowed as application of income?',
      standardReference: 'Explanation 2 to Sec. 11(1)',
      suggestedAnswer:
        'To prevent double exemption/parking funds perpetually across trusts without ever spending them on charitable relief — the recipient would claim Corpus exemption while the donor would claim 85% application.',
    },
  ],
};
