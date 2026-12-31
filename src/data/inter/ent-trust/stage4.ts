import type { InterCaseDefinition } from '../types';
import { ENT_TRUST_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_TRUST_STAGE_4: InterCaseDefinition = {
  id: 'ent-trust-stage-4',
  clientId: 'ent-trust',
  caseCode: 'ENT-TRUST-S4',
  mode: 'inter',
  title: 'Stage 4: Application % Test, Report & Tax Audit Data',
  subtitle:
    'Core Twist Revealed: 88.89% Collapses to 73.00% (₹24 L Shortfall!), Reject Backdated Form 10 & Issue Form 10BB Data',
  auditType:
    'Public Charitable Trust Complete Audit (Stage 4 of 4) — Seva Jyoti Public Charitable Trust (FY 2025–26)',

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
      title: 'Quick Concept Refresher — 85% Test, Form 10 & Form 10BB Integrity',
      penaltyPoints: 3,
      summary:
        'When actual allowable application falls below 85%, only a timely, specific-purpose Form 10 backed by Sec. 11(5) investments can shelter the shortfall — NEVER a backdated loose sheet or suppressed Form 10BB.',
      keyPoints: [
        'Core Twist (EX-01): Draft 88.89% → Audited 73.00% (₹146.00 L / ₹200.00 L)! Mandatory 85% = ₹170.00 L → ₹24.00 L SHORTFALL!',
        'Backdated Form 10 (EX-02): Loose sheet for "general future charity" with zero Sec. 11(5) backing or e-filing FAILS Sec. 11(2) specificity.',
        'Form 10BB & SA 705: Report every true figure honestly — ₹200 L Income, ₹102 L Corpus, ₹146 L (73.00%), ₹24 L shortfall, ₹14 L disallowed, ₹25 L NCDs & ₹12 L loan!',
      ],
      references: [
        'Sec. 11(1), 11(2) Form 10, 11(5), 13(1)(c)/(d) & Form 10BB',
        'SA 705 Modified Opinions & ICAI Code of Ethics',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore water-filter invoice (EX-06). Inspect EX-01 (85% Summary), EX-02 (backdated Form 10), EX-03 (email), EX-04 & EX-05.',
        level2: 'Spot why the loose-sheet Form 10 ("general future charity") fails Sec. 11(2)!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Divide Allowable Application (₹146.00 L) by Revised Total Income (₹200.00 L) and multiply by 100.',
        level2: '(146.00 / 200.00) × 100.',
        level3: 'Final Allowable Application Percentage = 73.00%.',
      },
      testing: {
        level1: 'Compute Mandatory 85% (0.85 × ₹200.00 L = ₹170.00 L) minus Allowable Application (₹146.00 L).',
        level2: '170.00 − 146.00.',
        level3: 'Application Shortfall Below 85% = 24.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can you falsify Form 10BB to show 88.89% PASS and hide Sec. 13 violations to "protect" 12AB registration?',
        level2: 'Verify SA 705 & ICAI Ethics — signing a false Form 10BB is professional misconduct!',
        level3: 'Refuse firmly, reject the backdated Form 10, and issue the SA 705 Report + truthful Form 10BB Data Pack.',
      },
      'written-report': {
        level1: 'Follow EX-05: SA 705 Modified Opinion + complete Form 10BB Tax Audit Data Pack with every Stage 1–4 figure.',
        level2: 'Verify exact numbers: ₹200 L Income, ₹102 L Corpus, ₹146 L (73.00%), ₹24 L shortfall, ₹14 L disallowed, ₹25 L NCDs, ₹12 L loan, ₹47 L gap, ₹240 L BS.',
        level3: 'Note invalid Form 10 and mark Act/year, Form 10 due date & Sec. 115BBI.',
      },
    },
  },

  briefing: {
    clientName: 'Seva Jyoti Public Charitable Trust',
    entityProfile: 'Stage 4 — Final 85% Test, Report & Form 10BB Data Pack (FY 2025–26)',
    roleTitle: 'Engagement Manager — Stage 4: Final Reporting & Tax Audit Pack',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Sec. 11(1), 11(2) Form 10 & Form 10BB',
      'SA 705 (Modified Opinions) & SA 250',
      'ICAI Code of Ethics (Integrity & Professional Behaviour)',
    ],
    background: [
      'Every clue from Stages 1–3 now converges on the final Sec. 11 85% Application Test — delivering the campaign’s core twist: application COLLAPSES from Draft 88.89% down to 73.00%, leaving a ₹24.00 L taxable shortfall!',
      'Panicking, the Managing Trustee hands you a backdated loose-sheet "Form 10 Resolution" (dated 25 March, delivered 9 April) citing vague "general future charity" and demands you sign Form 10BB reporting "88.89% PASS" with Schedule 13 blank!',
      'Reject the invalid Form 10, hold firm under pressure, lock the final 73.00% / ₹24.00 L shortfall, and issue the SA 705 Modified Audit Report + complete Form 10BB Tax Audit Data Pack.',
    ],
    objectives: [
      'Compute Final Allowable Application % (73.00%) and Shortfall below 85% (₹24.00 L).',
      'Reject the backdated, vague "general future charity" Form 10 resolution under Sec. 11(2).',
      'Refuse pressure to falsify Form 10BB or hide ₹37.00 L Sec. 11(5)/13 violations.',
      'Deliver the SA 705 Modified Audit Report & complete Form 10BB Tax Audit Data Pack.',
    ],
    financialSnapshot: [
      { label: 'Revised Income', value: '₹200.00 Lakhs', sublabel: 'Required 85% = ₹170.00 L' },
      { label: 'Allowable App %', value: '73.00%', sublabel: '₹146.00 L (Down from 88.89%!)' },
      { label: '85% Shortfall', value: '₹24.00 Lakhs', sublabel: 'Taxable w/o valid Form 10!' },
      { label: 'Adjusted BS Total', value: '₹240.00 Lakhs', sublabel: 'Corpus ₹102 + Gen ₹80 + Surp ₹40' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Kavita Gokhale: "Filing a false Form 10BB isn’t just an audit failure — it’s professional misconduct before ICAI and Income-tax authorities! Issue a rock-solid SA 705 Report and exact Form 10BB data pack."',
  },

  exhibits: ENT_TRUST_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Final Allowable Application Percentage (%)',
      prompt:
        'Using EX-01, calculate the final allowable Sec. 11 Application Percentage: (Allowable Application ₹146.00 L ÷ Revised Total Income ₹200.00 L) × 100.',
      formatHint: 'Enter a percentage up to 2 decimal places (e.g., 73.00).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 73.0,
      tolerance: 0.15,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Allowable Application = ₹146.00 L (₹160 − ₹8 cash > ₹10k − ₹6 corpus grant). Revised Income = ₹200.00 L (₹180 + ₹20 undirected corpus). Application % = (146.00 / 200.00) × 100 = 73.00% (down 15.89 percentage points from Draft 88.89%!).',
      hints: {
        level1: 'Divide ₹146.00 L by ₹200.00 L and multiply by 100.',
        level2: '0.73 × 100.',
        level3: 'Final Allowable Application Percentage = 73.00%.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Application Shortfall Below Mandatory 85% Limit (₹ Lakhs)',
      prompt:
        'Using EX-01, calculate the shortfall below the required 85% application limit (85% × ₹200.00 L = ₹170.00 L minus Allowable Application ₹146.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 24.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 24.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Mandatory 85% Application = 0.85 × ₹200.00 L = ₹170.00 L (15% unconditional accumulation = ₹30.00 L). Actual Allowable Application = ₹146.00 L. Shortfall = ₹170.00 − ₹146.00 = ₹24.00 Lakhs (taxable unless validly sheltered via specific, timely Form 10 + Sec. 11(5) deposit!).',
      hints: {
        level1: 'First compute 85% of ₹200.00 L (₹170.00 L), then subtract ₹146.00 L.',
        level2: '170.00 − 146.00.',
        level3: 'Application Shortfall = 24.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: 'Validity of the Backdated Loose-Sheet "Form 10 Resolution" (EX-02 & EX-04)',
      context:
        'Delivered 9 April 2026 (dated 25 March), not in bound minute book, cites vague "general future charity," zero Form 10 e-filing, zero Sec. 11(5) earmarking.',
      prompt: 'Does this resolution validly shelter the ₹24.00 L shortfall under Sec. 11(2)?',
      options: [
        {
          id: 'opt-b',
          text: 'No — reject it: Sec. 11(2) requires a genuine resolution stating a SPECIFIC charitable purpose, timely Form 10 e-filing, AND investment of accumulated funds in Sec. 11(5) modes; without that, ₹24.00 L remains taxable!',
        },
        {
          id: 'opt-a',
          text: 'Yes — accept any loose paper dated before 31 March regardless of wording.',
        },
        {
          id: 'opt-c',
          text: 'Yes — "general future charity" satisfies Sec. 11(2) specificity automatically.',
        },
        {
          id: 'opt-d',
          text: 'Treat ₹24.00 L as an exempt Corpus Fund addition instead.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-04'],
      weight: 1.25,
      standardReference: 'Sec. 11(2) Form 10 Specificity & E-Filing',
      debriefExplanation:
        'Both judicial precedent and Sec. 11(2) bar vague "general charity" Form 10 accumulations, AND the loose sheet lacks minute-book authenticity, Form 10 e-filing, and Sec. 11(5) investment backing!',
      hints: {
        level1: 'Check EX-02: is "general future charity" specific enough under Sec. 11(2)?',
        level2: 'Verify minute-book integrity, e-filing, and Sec. 11(5) investment requirement.',
        level3: 'Reject the backdated resolution; ₹24.00 L shortfall remains taxable unless validly cured.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Reporting Disclosures in Form 10BB & Audit Report (EX-01 & EX-05)',
      context:
        'Management asks to keep ₹20 L in Corpus (fake 88.89% pass) and leave Schedule 13 blank in Form 10BB.',
      prompt: 'Which reporting package complies with SA 705 & Income-tax law?',
      options: [
        {
          id: 'opt-a',
          text: 'Issue an SA 705 Modified Audit Report + complete Form 10BB Data Pack stating ₹200 L Income, ₹102 L Corpus, ₹146 L (73.00%) App, ₹24 L shortfall, ₹14 L disallowances, ₹25 L NCDs, ₹12 L son’s loan & ₹47 L Corpus/11(5) gap.',
        },
        {
          id: 'opt-b',
          text: 'Sign Clean Form 10BB showing 88.89% Pass and omit Schedule 13.',
        },
        {
          id: 'opt-c',
          text: 'Report 73.00% in an internal email only while signing 88.89% on the portal.',
        },
        {
          id: 'opt-d',
          text: 'Refuse to report ₹240 L Balance Sheet because tax and accounting figures differ.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'SA 705 & Form 10BB Truthful Reporting',
      debriefExplanation:
        'Tax audit certifications (Form 10BB) carry statutory accountability under ICAI Ethics and the Income-tax Act — every single discrepancy from Stages 1–4 MUST be reported accurately!',
      hints: {
        level1: 'Can an auditor ever report 88.89% on a statutory tax portal when the true figure is 73.00%?',
        level2: 'Ensure ALL Stages 2–3 findings appear in the Form 10BB data pack.',
        level3: 'Issue SA 705 Modified Report + complete, truthful Form 10BB Data Pack.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Fear of Sec. 12AB Cancellation (EX-03)',
      context:
        'The Managing Trustee begs you to conceal the ₹24 L shortfall and ₹37 L Sec. 13 breaches so the Department doesn’t cancel 12AB registration.',
      dialogue: [
        {
          speaker: 'Managing Trustee',
          role: 'Seva Jyoti Trust',
          statement:
            'Think of the poor patients! One truthful Form 10BB could risk our 12AB registration — just mark 88.89% and let us fix it quietly next year!',
        },
      ],
      prompt: 'What is the only ethically permissible response?',
      options: [
        {
          id: 'opt-c',
          text: 'Hold firm on integrity: refuse to falsify Form 10BB or sign a clean report; advise the Trustees to recover the ₹12 L loan, exit the ₹25 L NCDs, and engage tax counsel for transparent rectification/compliance.',
        },
        {
          id: 'opt-a',
          text: 'Hide the findings this year as a compassionate gesture toward patients.',
        },
        {
          id: 'opt-b',
          text: 'Ask the Trust to donate ₹24 L to another charity in April and backdate the receipt.',
        },
        {
          id: 'opt-d',
          text: 'Leave Form 10BB blank and sign only the signature block.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-03', 's4-ex-04'],
      weight: 1.25,
      standardReference: 'ICAI Code of Ethics — Integrity & Objectivity',
      debriefExplanation:
        'Compassion for beneficiaries NEVER justifies filing a false audit report! Honest reporting paired with practical remediation advice (exit NCDs, recover loan, fix controls) best protects the Trust in the long run.',
      hints: {
        level1: 'Does a noble charitable mission excuse signing a false statutory tax audit form?',
        level2: 'Choose the option that preserves integrity AND gives valid remediation advice.',
        level3: 'Refuse falsification; advise transparent remediation & issue true Report + Form 10BB data.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final SA 705 Audit Report & Form 10BB Tax Audit Data Pack',
      prompt:
        'Prepare the final Audit Report & Form 10BB Data Pack following EX-05: (1) SA 705 Modified Opinion (stating true BS ₹240.00 L, Valid Corpus ₹102.00 L, Income ₹200.00 L, Surplus ₹40.00 L); (2) 85% Test Data (Mandatory ₹170 L, Allowable ₹146 L = 73.00%, Shortfall ₹24.00 L; reject backdated 9 Apr Form 10); (3) Disallowances (₹8 L cash > ₹10k + ₹6 L corpus grant); (4) Sec. 11(5)/13 breaches (₹25 L NCDs / ₹2.50 L int. + ₹12 L son’s loan + ₹47 L Corpus gap); and (5) legal citations & remediation steps.',
      guidanceNote:
        'Include exact reconciled numbers (₹200 L, ₹170 L, ₹146 L, 73.00%, ₹24 L, ₹102 L, ₹40 L, ₹240 L, ₹37 L, ₹47 L) and mark Act/year.',
      recommendedWords: '200–300 words',
      minWordCount: 140,
      modelAnswer: [
        'INDEPENDENT AUDITOR’S REPORT (SA 705 MODIFIED) & FORM 10BB DATA PACK — SEVA JYOTI TRUST (FY 2025–26)',
        '1. Modified Opinion (SA 705): We report a Qualified/Adverse opinion regarding Corpus classification, prohibited related-party/Sec. 11(5) deployments & omitted disclosures. Reconciled Accounts: Assets = ₹240.00 L; Valid Corpus = ₹102.00 L (General ₹80 L; Creditors ₹18 L); Income = ₹200.00 L; Accounting Expenses = ₹160.00 L; Accounting Surplus = ₹40.00 L.',
        '2. Form 10BB — 85% Application Test: Total Non-Corpus Income = ₹200.00 L (incl. ₹20 L undirected Sterling cheque). Mandatory 85% = ₹170.00 L (15% allowed = ₹30.00 L). Allowable Application = ₹146.00 L (₹160 − ₹8 L cash > ₹10k Expl. 3 − ₹6 L corpus grant Expl. 2). Final Application % = 73.00% → SHORTFALL = ₹24.00 Lakhs! Backdated loose-sheet Form 10 ("general future charity") is REJECTED u/s 11(2).',
        '3. Form 10BB — Sec. 11(5) & Sec. 13 Disclosures: (a) ₹25.00 L unlisted NCDs of Horizon Realty Pvt. Ltd. (₹2.50 L interest; relative-controlled — Sec. 11(5)/13(1)(d) breach); (b) ₹12.00 L unsecured 0% loan to Kiran MedLogistics (Trustee’s son — Sec. 13(1)(c)/13(2)(a)/Clause 14); (c) Corpus earmarking gap = ₹47.00 L (₹102 − ₹55 L).',
        '4. Remediation: Recover ₹12 L loan, redeem ₹25 L NCDs into Sec. 11(5) modes, stop cash > ₹10,000, obtain written donor corpus letters, and maintain bound minute books.',
      ],
      keyTerms: [
        { term: '73.00', aliases: ['24.00', '146.00', '170.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'Form 10BB', aliases: ['Form 10', 'SA 705'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '102.00', aliases: ['200.00', '240.00', '40.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '37.00', aliases: ['25.00', '12.00', '47.00', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'SA 705 Report & Reconciled Accounts',
          detail: 'Issues Modified Opinion stating ₹240 L BS, ₹102 L Corpus, ₹200 L Income & ₹40 L Surplus.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Exact Form 10BB 85% Test & Invalid Form 10',
          detail: 'Reports ₹146 L (73.00%), ₹24 L shortfall, ₹14 L disallowances & rejects vague backdated Form 10.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Sec. 11(5)/13 Disclosures, & Remediation',
          detail: 'Discloses ₹25 L NCDs, ₹12 L son’s loan, ₹47 L gap, Act/year notes & action plan.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Include SA 705 opinion, exact 85% table (₹200 / ₹170 / ₹146 / 73.00% / ₹24 L shortfall), and Form 10BB disclosures.',
        level2: 'Mention rejected backdated Form 10, ₹8 L cash, ₹6 L corpus grant, ₹25 L NCDs, ₹12 L loan & ₹47 L gap.',
        level3: 'Close with practical remediation steps and notes for Act/year.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Review Final 85% Summary, Backdated Form 10 Memo, Trustee Email, Form 10BB Template, and RO Filter Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: '85% Application Test (EX-01)',
        description: 'Draft 88.89% vs Audited ₹146.00 L / ₹200.00 L = 73.00%',
        recordedAmountLabel: '₹24.00 L Gap',
        vouchingResult: 'CORE TWIST CONFIRMED: Fails 85% mandatory limit by ₹24.00 Lakhs!',
        linkedExhibitId: 's4-ex-01',
        hasException: true,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: 'Backdated Form 10 Loose Sheet (EX-02)',
        description: 'Delivered 9 Apr, vague "general future charity," zero e-filing/Sec. 11(5)',
        recordedAmountLabel: 'Invalid Sec. 11(2)',
        vouchingResult: 'INVALID ACCUMULATION: Rejected — fails specificity, timing & Sec. 11(5) rules!',
        linkedExhibitId: 's4-ex-02',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'RO Water-Filter Bill (EX-06)',
        description: 'Routine clinic servicing invoice paid via NEFT',
        recordedAmountLabel: '₹0.12 L Maint.',
        vouchingResult: 'Clean comparator: Routine upkeep expense.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Stage 4 Final Finding — 73.00% Application Shortfall & Form 10BB',
        prompt: 'Record the concluding SA 705 & Form 10BB determination.',
        modelCondition: 'Allowable application drops to 73.00% (₹24 L shortfall); backdated Form 10 invalid; ₹37 L Sec. 11(5)/13 breaches.',
        modelCriteria: 'Sec. 11(1)/(2)/(5), 13(1)(c)/(d), Form 10BB, SA 705 & ICAI Ethics.',
        modelEffect: 'Modified Audit Report + complete truthful Form 10BB Data Pack issued; remediation advised.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Application Collapses Below 85% Limit (73.00% — ₹24 L Shortfall)',
      summary: 'Proved the core twist: ₹146 L / ₹200 L = 73.00% (down from Draft 88.89%), leaving ₹24.00 L taxable without valid Form 10.',
      provingExhibitIds: ['s4-ex-01', 's4-ex-02'],
      standardReference: 'Sec. 11(1) & 11(2) Form 10',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-01'],
      detectionSampleIds: ['s4-smp-01', 's4-smp-02'],
    },
    {
      id: 's4-iss-02',
      title: 'Held Integrity & Issued SA 705 + Form 10BB Data Pack',
      summary: 'Resisted 12AB-cancellation scare tactics, reporting every true Stage 1–4 figure in Form 10BB & SA 705.',
      provingExhibitIds: ['s4-ex-03', 's4-ex-04', 's4-ex-05'],
      standardReference: 'SA 705 & ICAI Code of Ethics',
      detectionDecisionIds: ['s4-dec-02', 's4-dec-03'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'State the three strict conditions for a charitable trust to validly accumulate unspent income beyond 15% under Sec. 11(2).',
      standardReference: 'Sec. 11(2) & Form 10',
      suggestedAnswer:
        '(1) Pass a valid resolution specifying a CONCRETE charitable purpose (not vague "general charity"); (2) E-file Form 10 within the statutory deadline (verify Finance Act 2023 2-month prior rule / IT Bill 2025); and (3) Invest/deposit the accumulated funds strictly in prescribed Sec. 11(5) modes.',
    },
    {
      id: 's4-fu-02',
      question: 'Why does the Accounting Surplus (₹40.00 L) differ from the Tax Shortfall below 85% (₹24.00 L) in this trust?',
      standardReference: 'Accounting vs Sec. 11 Tax Computation',
      suggestedAnswer:
        'Accounting Surplus = Income ₹200 L − Accounting Exp ₹160 L = ₹40 L. For tax, 15% unconditional accumulation (₹30 L) is exempt, reducing the required 85% bar to ₹170 L; deducting ₹146 L allowable application (excluding ₹14 L disallowed cash/corpus grant) leaves a ₹24.00 L shortfall!',
    },
  ],
};
