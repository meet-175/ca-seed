import type { InterCaseDefinition } from '../types';
import { ENT_SCHOOL_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_SCHOOL_STAGE_1: InterCaseDefinition = {
  id: 'ent-school-stage-1',
  clientId: 'ent-school',
  caseCode: 'ENT-SCHOOL-S1',
  mode: 'inter',
  title: 'Stage 1: Registration, Trust Deed & Tax-Exemption Conditions',
  subtitle:
    'Balanced ₹400 L TB, Dual-Signature Breach, Trustee-Spouse Flag (₹6 L), Form 10B/10BB & Advance Fee Clue',
  auditType:
    'Educational Institution Complete Audit (Stage 1 of 4) — Nalanda Horizon Public School (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Charitable Trust Deed, Sec. 12AB & Form 10B/10BB',
      penaltyPoints: 3,
      summary:
        'Start every educational-institution audit by checking the Trust Deed, regulatory bans (capitation), Sec. 12AB/10(23C) registration, and internal-authorisation limits before testing fees or funds.',
      keyPoints: [
        'Trust Deed Limits: Clause 9 mandates dual-trustee approval > ₹50,000; Clause 12 bars unapproved pecuniary benefit to trustees or specified relatives (Sec. 13(1)(c)).',
        'Draft Baseline (EX-02): Draft Total Income = ₹178.00 + ₹40.00 = ₹218.00 L; Draft Expenditure = ₹108.00 + ₹46.00 + ₹12.00 = ₹166.00 L → Draft Surplus = ₹52.00 L.',
        'Two Stage 2 Triggers Caught Early: (1) Single-signature ₹6.00 L retainer to trustee’s spouse (audit payroll in Stage 2!); (2) FY 2026–27 Term-1 fee circular collecting advance fees in Feb–Mar 2026!',
      ],
      references: [
        'Income-tax Act Sec. 11, 12AB, 10(23C) merger & Form 10B/10BB',
        'Trust Deed Clauses 4, 9, 12 & 14 · CBSE Affiliation Bye-Laws',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the school bus insurance receipt (EX-06). Inspect the Trust Deed (EX-01), Draft TB (EX-02), Trustee Email (EX-03), and FY 2026–27 Fee Notice (EX-04).',
        level2: 'Notice EX-03 breaks TWO Trust Deed clauses (> ₹50,000 single signature AND trustee-spouse benefit), while EX-04 announces early Term-1 collections in Feb–Mar 2026!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum the two revenue income lines on the credit side of EX-02: Draft Tuition/Term Fees + Draft Grants/Donations.',
        level2: '178.00 + 40.00.',
        level3: 'Draft Total Income = ₹218.00 Lakhs.',
      },
      testing: {
        level1: 'Subtract Draft Revenue Expenditure (Payroll ₹108 + OpEx ₹46 + Scholarships ₹12 = ₹166 L) from Draft Total Income (₹218 L).',
        level2: '218.00 − 166.00.',
        level3: 'Draft Surplus (Before Adjustments) = ₹52.00 Lakhs.',
      },
      confrontation: {
        level1: 'Can a trustee override Clause 9 (> ₹50,000 dual sign-off) and Clause 12 (no relative benefit) — or casually pick "whichever form looks simpler" between 10B and 10BB?',
        level2: 'Check EX-05 on Sec. 13(1)(c) and statutory Form 10B vs 10BB thresholds.',
        level3: 'Reject the single-signature override & casual form choice: apply statutory Form 10B/10BB rules, flag Mrs. Deshpande’s ₹6 L retainer for Stage 2 vouching, and check Feb–Mar 2026 advance fee receipts.',
      },
      'written-report': {
        level1: 'Document Trust Deed Clauses 9/12/14, Draft TB (₹400 L), Draft Income (₹218 L), Draft Surplus (₹52 L), and both Stage 2 triggers.',
        level2: 'Mention why FY 2026–27 Term-1 fee notice (EX-04) requires sequential receipt cut-off testing in Stage 2.',
        level3: 'Mark Finance (No. 2) Act 2024 Sec. 10(23C)/12AB merger and Form 10B/10BB rules with.',
      },
    },
  },

  briefing: {
    clientName: 'Nalanda Horizon Public School (Vidya Vikas Trust)',
    entityProfile: 'Public Charitable Educational Trust · CBSE K–12 · Pune (Reg. E-48291/Pune, FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Registration, Deed & Exemption Rules',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Trust Deed (15 June 2012) & State Public Trusts Act',
      'Income-tax Act Sec. 11/12AB, Sec. 10(23C) Merger & Form 10B/10BB',
      'CBSE Affiliation Bye-Laws (Capitation Prohibition)',
    ],
    background: [
      'Vidya Vikas Public Charitable Trust operates Nalanda Horizon Public School with ₹400.00 Lakhs balanced Trial Balance, ₹218.00 Lakhs Draft Income, and ₹52.00 Lakhs Draft Surplus.',
      'During planning, you discover an internal email where Managing Trustee Mr. Rajeshwar Deshpande unilaterally approved a ₹6.00 L retainer to his spouse — and a parent circular instructing early payment of FY 2026–27 Term-1 fees in February–March 2026!',
      'Confirm the balanced Trial Balance and Draft Surplus, enforce Trust Deed governance and Form 10B/10BB criteria, and launch Stage 2’s sequential fee-receipt and payroll vouching.',
    ],
    objectives: [
      'Verify the balanced ₹400.00 L Draft Trial Balance, Draft Income (₹218.00 L), and Draft Surplus (₹52.00 L).',
      'Flag the single-signature ₹6.00 L trustee-spouse retainer (Trust Deed Clauses 9 & 12 / Sec. 13(1)(c)).',
      'Confirm Form 10B vs 10BB depends on statutory thresholds — never client convenience.',
      'Carry forward the FY 2026–27 Term-1 advance-fee circular to test sequential receipts in Stage 2.',
    ],
    financialSnapshot: [
      { label: 'Draft Trial Balance', value: '₹400.00 Lakhs', sublabel: 'Dr. = Cr. (31 Mar 2026)' },
      { label: 'Draft Fee Income', value: '₹178.00 Lakhs', sublabel: 'Grants & Don. ₹40.00 L' },
      { label: 'Draft Expenditure', value: '₹166.00 Lakhs', sublabel: 'Payroll ₹108 + OpEx ₹46 + Sch. ₹12' },
      { label: 'Restricted Funds', value: '₹87.00 Lakhs', sublabel: 'Endowment ₹52 + Building ₹35' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "In educational trusts, compliance lives in the Deed and the receipt book. Catch that trustee-spouse email and that Feb–Mar 2026 fee circular now — both will reshape Stage 2."',
  },

  exhibits: ENT_SCHOOL_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft Total Revenue Income (Tuition Fees + Grants & Donations)',
      prompt:
        'Using EX-02, sum Draft Tuition & Term Fee Income (₹178.00 L) and Draft Grants & Donations Income (₹40.00 L) — excluding Restricted Endowment and Building Corpus Funds — in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 218.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 218.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Total Revenue Income = Tuition & Term Fees ₹178.00 L + Grants & Donations ₹40.00 L = ₹218.00 Lakhs. Restricted Corpus/Building Funds (₹52 L + ₹35 L) stay on the Balance Sheet!',
      hints: {
        level1: 'Add only the two revenue income lines from EX-02 — do NOT include Endowment or Building Corpus Funds.',
        level2: '178.00 + 40.00.',
        level3: 'Draft Total Income = ₹218.00 Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Draft Revenue Surplus (Before Stages 2–3 Adjustments)',
      prompt:
        'Subtract Total Draft Revenue Expenditure (Payroll ₹108.00 + OpEx ₹46.00 + Merit Scholarships ₹12.00) from Draft Total Income (₹218.00 L) to determine Draft Surplus in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 52.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 52.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Revenue Expenditure = ₹108.00 + ₹46.00 + ₹12.00 = ₹166.00 L. Draft Surplus = ₹218.00 L − ₹166.00 L = ₹52.00 Lakhs (Draft BS = Assets ₹234.00 L = General Fund ₹82 + Surplus ₹52 + Endowment ₹52 + Building ₹35 + Creditors ₹13).',
      hints: {
        level1: 'Add Payroll (108), OpEx (46), and Scholarships (12), then subtract from ₹218.00 L.',
        level2: '218.00 − 166.00.',
        level3: 'Draft Surplus = ₹52.00 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Trust Deed Breach — Single-Signature ₹6.00 L Retainer to Trustee’s Spouse (EX-01 & EX-03)',
      context:
        'Mr. Rajeshwar Deshpande unilaterally approved ₹6.00 L/year for his spouse Mrs. Sunita Deshpande ("Academic Advisor") without a second trustee signature or Board resolution.',
      prompt: 'Which Trust Deed & tax-exemption issues arise immediately?',
      options: [
        {
          id: 'opt-a',
          text: 'Dual violation of Trust Deed Clauses 9 (> ₹50,000 requires 2 signatures) and 12 (no unapproved benefit to trustee’s relative), creating Sec. 13(1)(c)/(3) specified-person tax risk — flag for full Stage 2 payroll vouching.',
        },
        {
          id: 'opt-b',
          text: 'Zero issue because the Managing Trustee has implied authority to hire family members without Board approval.',
        },
        {
          id: 'opt-c',
          text: 'Only a minor filing formality — treat ₹6.00 L as a Merit Scholarship instead.',
        },
        {
          id: 'opt-d',
          text: 'Ignore it unless the payment exceeds ₹50.00 Lakhs in a single cheque.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'Trust Deed Clauses 9/12 & Sec. 13(1)(c)',
      debriefExplanation:
        'Trust Deed Clause 9 mandates dual-trustee sign-off above ₹50,000 and Clause 12 prohibits unapproved private benefit. Paying ₹6.00 L to a trustee’s spouse without commensurate evidence triggers Sec. 13(1)(c)/(3) risk.',
      hints: {
        level1: 'Check the ₹50,000 dual-signature threshold (Clause 9) and relative-benefit ban (Clause 12) in EX-01.',
        level2: 'Who is Mrs. Sunita Deshpande relative to Mr. Rajeshwar Deshpande?',
        level3: 'Select Dual violation of Clauses 9 & 12 + Sec. 13(1)(c)/(3) flag for Stage 2 payroll vouching.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Selecting Form 10B vs Form 10BB & Sec. 10(23C)/12AB Regime (EX-03 & EX-05)',
      context:
        'The school accountant wants to "pick whichever looks simpler" between Form 10B and Form 10BB following the Sec. 10(23C) merger rules.',
      prompt: 'How must the auditor determine the applicable tax-audit form?',
      options: [
        {
          id: 'opt-c',
          text: 'Apply objective statutory criteria (total income > ₹5 Cr, foreign contribution, or outside-India application → Form 10B; otherwise Form 10BB) & verify active Sec. 12AB status.',
        },
        {
          id: 'opt-a',
          text: 'Let the accountant pick whichever form has fewer questions to reduce compliance effort.',
        },
        {
          id: 'opt-b',
          text: 'Educational trusts never file Form 10B or 10BB because education is automatically tax-free.',
        },
        {
          id: 'opt-d',
          text: 'File corporate Tax Audit Form 3CB–3CD instead of Trust forms.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'Form 10B / 10BB & Sec. 12AB',
      debriefExplanation:
        'Form 10B vs 10BB is determined strictly by statutory thresholds — never client convenience! Filing the wrong form can result in invalid tax-audit submission and denial of Sec. 11 exemption.',
      hints: {
        level1: 'Check EX-05 for the exact distinction between Form 10B and Form 10BB.',
        level2: 'Notice the total income of this school is ₹218 L (₹2.18 Cr) — check whether other triggers exist!',
        level3: 'Select applying objective statutory criteria + verifying active Sec. 12AB status.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Early Term-1 Fee Circular Clue for Stage 2 (EX-04)',
      context:
        'Mr. Deshpande argues that because FY 2026–27 Term-1 fees were collected in February–March 2026, "no one needs to check sequential fee receipts — cash received equals this year’s income!"',
      dialogue: [
        {
          speaker: 'Rajeshwar Deshpande',
          role: 'Managing Trustee',
          statement:
            'Don’t waste audit hours pulling February–March 2026 fee receipts! If parents paid early, it’s our FY 2025–26 income!',
        },
      ],
      prompt: 'How must the auditor respond entering Stage 2?',
      options: [
        {
          id: 'opt-b',
          text: 'Refuse the shortcut: mandate 100% sequential fee-receipt testing (RCP-1001..1840) in Stage 2 to isolate advance FY 2026–27 Term-1 fees (accrual cut-off) and check for missing slips or capitation fees.',
        },
        {
          id: 'opt-a',
          text: 'Agree that cash collected in March for next year’s schooling always counts as current-year tuition income.',
        },
        {
          id: 'opt-c',
          text: 'Sample only April 2025 fee receipts since March receipts are immaterial.',
        },
        {
          id: 'opt-d',
          text: 'Record early collections as Endowment Corpus Fund to hide them from income.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-02', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'Revenue Cut-Off & Sequential Receipt Vouching',
      debriefExplanation:
        'Under accrual accounting, advance fees for FY 2026–27 schooling are a Current Liability (unearned revenue) — NOT FY 2025–26 tuition income! Refusing this shortcut launches Stage 2’s discovery of the ₹24.00 L Core Twist.',
      hints: {
        level1: 'When schooling starts on 01 April 2026, does a March 2026 receipt represent earned FY 2025–26 revenue?',
        level2: 'Check EX-04’s warning about sequential ERP fee receipts.',
        level3: 'Refuse the shortcut and mandate sequential receipt cut-off testing in Stage 2.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — Trust Deed, Exemption Rules & Stage 2 Triggers',
      prompt:
        'Draft a concise Stage 1 Planning Memo covering: (1) Registration & Trust Deed Clauses 9/12/14 (incl. capitation ban); (2) Balanced TB (₹400 L), Draft Income (₹218 L), Draft Exp (₹166 L) & Draft Surplus (₹52 L); (3) Single-signature ₹6.00 L trustee-spouse flag & Form 10B/10BB criteria; and (4) Stage 2 test plan for Feb–Mar 2026 advance fees.',
      guidanceNote:
        'Include exact figures (₹400 L, ₹178 L, ₹40 L, ₹218 L, ₹166 L, ₹52 L, ₹6 L), cite Sec. 13(1)(c) & Form 10B/10BB, and reference EX-04’s advance fee clue.',
      recommendedWords: '150–220 words',
      minWordCount: 105,
      modelAnswer: [
        'STAGE 1 PLANNING MEMO — NALANDA HORIZON PUBLIC SCHOOL (FY 2025–26)',
        '1. Constitution & Regulatory Rules: Vidya Vikas Public Charitable Trust (Reg. E-48291/Pune; CBSE K–12). Deed requires dual-trustee approval > ₹50,000 (Clause 9), bans unapproved relative benefit (Clause 12 / Sec. 13(1)(c)), restricts Endowment/Building funds (Clause 14), and prohibits capitation fees.',
        '2. Draft Financial Baseline (EX-02): Balanced TB = ₹400.00 L. Draft Income = ₹218.00 L (Fees ₹178 L + Grants/Donations ₹40 L); Draft Exp = ₹166.00 L (Payroll ₹108 + OpEx ₹46 + Scholarships ₹12); Draft Surplus = ₹52.00 L (Draft BS = ₹234.00 L).',
        '3. Governance & Tax Flags: Single-signature ₹6.00 L retainer to trustee’s spouse (Mrs. Sunita Deshpande) breaches Clauses 9 & 12 — flag for Stage 2 payroll vouching. Verify Sec. 12AB & apply statutory Form 10B vs 10BB criteria.',
        '4. Stage 2 Cut-Off Trigger: EX-04 confirms FY 2026–27 Term-1 fee collection began 18 Feb 2026 → audit 100% sequential ERP fee receipts to defer advance fees out of FY 2025–26 income.',
      ],
      keyTerms: [
        { term: '218.00', aliases: ['52.00', '400.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'Clause 9', aliases: ['Clause 12', '50,000', 'spouse'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '10B', aliases: ['10BB', '12AB', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '2026–27', aliases: ['advance', 'sequential'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Trust Deed Governance & Capitation Ban',
          detail: 'Cites Clauses 9 (> ₹50k dual sign), 12 (relative benefit/Sec. 13(1)(c)), 14 (restricted funds), and CBSE capitation ban.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Draft TB, Income & Surplus Reconciliation',
          detail: 'States ₹400 L TB, ₹218 L Draft Income, ₹166 L Exp, ₹52 L Draft Surplus & ₹6 L trustee-spouse flag.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Form 10B/10BB & Stage 2 Fee-Cutoff Plan',
          detail: 'Applies objective Form 10B/10BB rules and assigns Stage 2 sequential fee-receipt testing for EX-04.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cover Deed Clauses 9/12/14, Draft Income (₹218 L), Draft Surplus (₹52 L), ₹6 L spouse flag, and EX-04 advance fees.',
        level2: 'Remember to include on Sec. 10(23C)/12AB merger and Form 10B/10BB rules.',
        level3: 'Confirm Stage 2 will inspect sequential receipts RCP-1001..1840.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect the Trust Deed, Draft TB, Trustee Email, FY 2026–27 Fee Notice, and Bus Insurance Policy.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'Trustee-Spouse Approval Email (EX-03)',
        description: 'Single-signature ₹6.00 L retainer to Mrs. Sunita Deshpande + Form 10B/10BB guess',
        recordedAmountLabel: '₹6.00 L Flagged',
        vouchingResult: 'GOVERNANCE EXCEPTION: Breaches Trust Deed Clauses 9 & 12; Sec. 13(1)(c) risk → test payroll in Stage 2.',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'FY 2026–27 Term-1 Fee Notice (EX-04)',
        description: 'Parents instructed to remit next year’s fees between 18 Feb & 31 Mar 2026',
        recordedAmountLabel: 'Cut-Off Trigger',
        vouchingResult: 'REVENUE RISK: High risk of advance fees booked in FY 2025–26 → verify sequential receipts in Stage 2.',
        linkedExhibitId: 's1-ex-04',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'School Bus Motor Insurance (EX-06)',
        description: 'Annual insurance policy approved by two trustees via NEFT',
        recordedAmountLabel: '₹1.85 L OpEx',
        vouchingResult: 'Clean comparator: Authorized routine school expense.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Finding — Deed Governance & Advance-Fee Cut-Off Triggers',
        prompt: 'Record the planning exceptions carrying directly into Stage 2.',
        modelCondition: 'Single-signature ₹6.00 L retainer to trustee’s spouse; uncertain Form 10B/10BB filing; Feb–Mar 2026 collections for FY 2026–27 Term-1.',
        modelCriteria: 'Trust Deed Clauses 9/12, Sec. 13(1)(c), Form 10B/10BB & accrual cut-off.',
        modelEffect: 'Mandates full Stage 2 sequential fee-receipt testing (₹178 L) and staff payroll vouching (₹108 L).',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Single-Signature Trustee-Spouse Retainer & Form 10B/10BB Risk (EX-01 & EX-03)',
      summary: 'Caught violation of Clauses 9 (> ₹50k) & 12 (relative benefit) plus improper Form 10B/10BB guesswork.',
      provingExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-05'],
      standardReference: 'Trust Deed Clauses 9/12 & Sec. 13(1)(c)',
      detectionCalculationIds: ['s1-calc-01'],
      detectionDecisionIds: ['s1-dec-01', 's1-dec-02'],
      detectionSampleIds: ['s1-smp-01'],
    },
    {
      id: 's1-iss-02',
      title: 'FY 2026–27 Advance Term-1 Fee Circular Clue (EX-04)',
      summary: 'Refused to skip Feb–Mar 2026 receipts, setting up Stage 2’s discovery of the ₹24.00 L advance-fee core twist.',
      provingExhibitIds: ['s1-ex-02', 's1-ex-04'],
      standardReference: 'Revenue Cut-Off & Sequential Receipt Audit',
      detectionCalculationIds: ['s1-calc-02'],
      detectionDecisionIds: ['s1-dec-03'],
      detectionSampleIds: ['s1-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why must restricted Building and Endowment Corpus Funds (₹35 L + ₹52 L) be excluded from Draft Total Income (₹218 L)?',
      standardReference: 'Fund Accounting & Sec. 11(1)(d)',
      suggestedAnswer:
        'Capital/corpus donations and restricted building funds are credited directly to Balance Sheet fund accounts for dedicated purposes — never mixed into general revenue income or used to inflate current-year surplus.',
    },
    {
      id: 's1-fu-02',
      question: 'What happens if a charitable trust files Form 10BB when statutory thresholds actually require Form 10B?',
      standardReference: 'Form 10B / 10BB Compliance',
      suggestedAnswer:
        'Filing an incorrect audit report form can render the submission defective or invalid during tax processing — risking denial of Sec. 11 exemption on the trust’s entire income.',
    },
  ],
};
