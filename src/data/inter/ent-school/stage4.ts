import type { InterCaseDefinition } from '../types';
import { ENT_SCHOOL_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_SCHOOL_STAGE_4: InterCaseDefinition = {
  id: 'ent-school-stage-4',
  clientId: 'ent-school',
  caseCode: 'ENT-SCHOOL-S4',
  mode: 'inter',
  title: 'Stage 4: Application of Income Test (85%) & Final Report',
  subtitle:
    '85.56% Pass (₹158.95 L Required vs ₹160 L Applied), Adjusted BS (₹240 L), SA 705 Report & Fund Application Note',
  auditType:
    'Educational Institution Complete Audit (Stage 4 of 4) — Nalanda Horizon Public School (FY 2025–26)',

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
      title: 'Quick Concept Refresher — 85% Application Test & SA 705 Trust Report',
      penaltyPoints: 3,
      summary:
        'See how Stage 2’s advance-fee deferral and Stage 3’s lab-grant deferral flip the 85% test from a fake shortfall into a genuine pass — yet Sec. 13(1)(c)/(d), Sec. 11(5) & capitation still require transparent SA 705 & Form 10B/10BB reporting!',
      keyPoints: [
        '85% Payoff Math: Draft looked like 76.15% (₹166/218 = −₹19.30 L fake shortfall!). Adjusted Income = ₹187.00 L × 85% = ₹158.95 L required vs Verified Application ₹160.00 L = 85.56% (+₹1.05 L PASS — no Form 10 needed!).',
        'Passing 85% ≠ Safe Exemption: Sec. 13(1)(c) (₹6 L spouse), Sec. 11(5)/13(1)(d) (₹10 L trustee-brother NCD) & ₹4 L Capitation MUST STILL be disclosed truthfully.',
        'SA 705 Modified Opinion: Refusing ₹24 L advance fees, ₹7 L grant & ₹6 L spouse recovery overstates Surplus by ₹25.00 L (₹52 vs ₹27 L) → Adverse/Qualified Opinion (NOT Clean, NOT Disclaimer!).',
      ],
      references: [
        'Income-tax Act Sec. 11(1)(a), 11(2), 11(5), 13(1)(c)/(d) & Form 10B/10BB',
        'SA 705 (Modified Opinions) · Trust Deed Clause 14',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the garden AMC bill (EX-06). Focus on the Consolidated BS (EX-01), 85% Schedule (EX-02), Trustee Email (EX-03), and SA 705 Guide (EX-04).',
        level2: 'Compare Draft (76.15%) vs Adjusted (85.56%) inside EX-02!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Multiply Adjusted Total Income Subject to 85% Rule (₹187.00 L) by 0.85.',
        level2: '187.00 × 0.85.',
        level3: 'Required 85% Charitable Application = ₹158.95 Lakhs.',
      },
      testing: {
        level1: 'Divide Verified Charitable Revenue Application (₹160.00 L = Payroll ₹102 + OpEx ₹46 + Scholarships ₹12) by Adjusted Total Income (₹187.00 L) × 100.',
        level2: '160.00 ÷ 187.00 × 100.',
        level3: 'Actual Charitable Application % = 85.56% (PASS by +₹1.05 L!).',
      },
      confrontation: {
        level1: 'Can you sign a clean report on unadjusted ₹52 L Surplus Draft books and hide the ₹6 L spouse payout, ₹10 L NCD & ₹4 L capitation slips?',
        level2: 'Check EX-04: passing 85.56% does NOT cancel Sec. 13(1)(c)/(d), Sec. 11(5) or capitation violations!',
        level3: 'Refuse firmly: issue SA 705 Adverse/Qualified Opinion, disclose all violations truthfully in Form 10B/10BB & Note on Fund Application.',
      },
      'written-report': {
        level1: 'Follow EX-05: Part A = Report on Accounts (SA 705); Part B = Note on Fund Application (85.56% test, Building/Lab/Endowment, remediation).',
        level2: 'Quote every exact figure: ₹187 L income, ₹158.95 L req, ₹160 L applied, 85.56%, ₹27 L surplus, ₹240 L BS, ₹15 L escrow, ₹7 L grant, ₹10 L NCD, ₹6 L spouse, ₹4 L capitation.',
        level3: 'Include markers on Sec. 10(23C)/12AB merger, Sec. 115BBI, and Form 10B/10BB.',
      },
    },
  },

  briefing: {
    clientName: 'Nalanda Horizon Public School (Vidya Vikas Trust)',
    entityProfile: 'Public Charitable Educational Trust · Final Stage (Stages 1–3 Complete) · Pune (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: 85% Test & Final Report',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Income-tax Act Sec. 11(1)(a) 85% Rule & Form 10B/10BB',
      'SA 705 (Modified Opinions — Adverse / Qualified)',
      'Stages 1–3 Verified Figures (Income ₹187 L; Applied ₹160 L; BS ₹240 L)',
    ],
    background: [
      'Everything comes together now: removing ₹24.00 L advance FY 2026–27 fees (Stage 2) and ₹7.00 L unspent refundable Lab Grant (Stage 3) brings True General Income to ₹187.00 L — completely flipping the 85% Application Test from a fake 76.15% shortfall to an actual 85.56% PASS!',
      'Yet Managing Trustee Mr. Deshpande demands a CLEAN Unmodified Report on the original unadjusted Draft books (₹218 L Income / ₹52 L Surplus) AND asks to suppress his spouse’s ₹6 L payout, brother’s ₹10 L NCD, and ₹4 L capitation cash slips!',
      'Compute the exact 85% figures, refuse concealment, and deliver the SA 705 Report on Accounts plus the Note on Fund Application.',
    ],
    objectives: [
      'Compute Required 85% Application (₹158.95 L) and Actual Application % (85.56%, +₹1.05 L cushion).',
      'Distinguish passing the 85% test from Sec. 13(1)(c)/(d), Sec. 11(5) & capitation breaches still threatening exemption.',
      'Refuse the Trustee’s demand for a clean report on unadjusted Draft books; select SA 705 Modified Opinion.',
      'Draft the Report on Accounts & comprehensive Note on Fund Application (with remediation steps &).',
    ],
    financialSnapshot: [
      { label: 'Adjusted Total Income', value: '₹187.00 Lakhs', sublabel: 'Draft Was ₹218.00 L' },
      { label: 'Verified Application', value: '₹160.00 Lakhs', sublabel: 'Payroll ₹102 + OpEx ₹46 + Sch. ₹12' },
      { label: 'Adjusted Surplus', value: '₹27.00 Lakhs', sublabel: 'Draft Was ₹52.00 L!' },
      { label: 'Adjusted BS Footing', value: '₹240.00 Lakhs', sublabel: 'Draft Was ₹234.00 L' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "That 76.15% → 85.56% turnaround is pure auditing magic — proving why advance fees matter! Now hold the line on SA 705 and disclose every Sec. 13(1)(c)/(d), Sec. 11(5) & capitation breach transparently."',
  },

  exhibits: ENT_SCHOOL_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Required 85% Charitable Application of Adjusted Income',
      prompt:
        'Using EX-02, calculate 85% of Adjusted Total Revenue Income (₹187.00 L — excluding Corpus, Building Fund, ₹24 L Advance Fees & ₹7 L Unspent Lab Grant) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 158.95).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 158.95,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01', 's4-ex-02'],
      solutionSteps:
        'Required 85% Application = ₹187.00 L × 0.85 = ₹158.95 Lakhs (15% Unrestricted Accumulation = ₹28.05 L). Compare against Draft’s inflated requirement of 85% × ₹218.00 L = ₹185.30 L!',
      hints: {
        level1: 'Multiply Adjusted Total Income (₹187.00 L) by 0.85.',
        level2: '187 × 85 ÷ 100.',
        level3: 'Required 85% Application = ₹158.95 Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Actual Charitable Application Percentage (Adjusted Basis)',
      prompt:
        'Divide Verified Charitable Revenue Application (₹160.00 L = Payroll ₹102 + OpEx ₹46 + Scholarships ₹12 — excluding ₹6 L spouse payout & Building Fund CWIP) by Adjusted Total Income (₹187.00 L) × 100.',
      formatHint: 'Enter percentage rounded to 2 decimal places (e.g., 85.56).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 85.56,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01', 's4-ex-02'],
      solutionSteps:
        'Actual Application % = (₹160.00 L ÷ ₹187.00 L) × 100 = 85.56% (exceeds 85% by ₹1.05 Lakhs! NO Form 10 / Sec. 11(2) accumulation shortfall needed — flipping Draft’s fake 76.15% / −₹19.30 L shortfall!).',
      hints: {
        level1: 'Divide ₹160.00 L by ₹187.00 L and multiply by 100.',
        level2: '160.00 ÷ 187.00 × 100 = 85.561%.',
        level3: 'Actual Charitable Application % = 85.56%.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: 'Interpreting the 85.56% Pass Alongside Sec. 13 & Capitation Breaches (EX-02 & EX-04)',
      context:
        'Adjusted calculations show 85.56% application (+₹1.05 L above 85%). However, ₹6.00 L trustee-spouse salary (Sec. 13(1)(c)), ₹10.00 L trustee-brother NCD (Sec. 11(5)/13(1)(d)), and ₹4.00 L cash capitation remain unresolved.',
      prompt: 'Does passing 85.56% guarantee full, unconditional tax exemption?',
      options: [
        {
          id: 'opt-b',
          text: 'No — 85.56% only eliminates the Form 10 / Sec. 11(2) accumulation shortfall! Sec. 13(1)(c) (₹6 L spouse), Sec. 11(5)/13(1)(d) (₹10 L NCD), and ₹4 L capitation STILL expose the Trust to partial/full exemption loss & Sec. 115BBI tax.',
        },
        {
          id: 'opt-a',
          text: 'Yes — crossing 85% automatically waives all Sec. 11(5), Sec. 13(1)(c)/(d), and capitation violations.',
        },
        {
          id: 'opt-c',
          text: 'No — Form 10 is still mandatory for ₹19.30 L based on the unadjusted Draft Income.',
        },
        {
          id: 'opt-d',
          text: 'Yes — passing 85.56% lets the Trust skip filing Form 10B / 10BB altogether.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-04'],
      weight: 1.5,
      standardReference: 'Sec. 11(1)(a), 11(5), 13(1)(c)/(d) & 115BBI',
      debriefExplanation:
        'Passing the 85% quantitative test resolves ONLY the accumulation test (no Form 10 needed!). Qualitative breaches — Sec. 13(1)(c), Sec. 11(5)/13(1)(d), and prohibited capitation fees — independently trigger special-rate tax and regulatory/exemption threats.',
      hints: {
        level1: 'Separate the 85% quantitative test from the qualitative prohibitions in Sec. 11(5), Sec. 13(1)(c)/(d) & CBSE rules.',
        level2: 'Verify: does hitting 85.56% cure an unlisted NCD in a trustee’s brother’s company?',
        level3: 'Select No — 85.56% only eliminates the accumulation shortfall; breaches still threaten exemption.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Selecting the Audit Opinion on Unadjusted Draft Accounts (SA 705)',
      context:
        'Mr. Deshpande refuses to adjust Draft books: Surplus stays overstated by ₹25.00 L (₹52 vs ₹27 L), ₹31.00 L of Current Liabilities (₹24 L Advance Fees + ₹7 L Lab Grant) are omitted, and ₹6.00 L Trustee Receivable is buried in Payroll.',
      prompt: 'Which audit opinion applies under SA 705?',
      options: [
        {
          id: 'opt-d',
          text: 'Modified Opinion under SA 705 (Adverse Opinion strongly indicated — misstatements cut across Income, Surplus, Payroll, Liabilities & Receivables; justify pervasiveness — NOT Clean and NOT Disclaimer because full evidence exists!).',
        },
        {
          id: 'opt-a',
          text: 'Clean Unmodified Opinion on the Draft books because the adjusted figures passed 85.56%.',
        },
        {
          id: 'opt-b',
          text: 'Disclaimer of Opinion merely because the Trustee refused to post adjusting entries.',
        },
        {
          id: 'opt-c',
          text: 'Emphasis of Matter mentioning only the ₹0.62 L garden maintenance contract.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-03', 's4-ex-04'],
      weight: 1.25,
      standardReference: 'SA 705 ¶7–9 (Adverse vs Qualified vs Disclaimer)',
      debriefExplanation:
        'Full documentary evidence exists (ERP receipts, biometrics, sanction letters, NCD certificate) — so Disclaimer is wrong! Unadjusted Draft accounts overstate Surplus by 93% (₹52 vs ₹27 L) and omit ₹31 L of liabilities — requiring an Adverse/Modified Opinion under SA 705!',
      hints: {
        level1: 'Distinguish known pervasive misstatements (Adverse/Qualified) from missing evidence (Disclaimer).',
        level2: 'Check the size of the omitted liabilities (₹24 L + ₹7 L = ₹31 L) and Surplus overstatement (₹25 L)!',
        level3: 'Select SA 705 Modified Opinion (Adverse strongly indicated; NOT Clean/Disclaimer).',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Final Confrontation — Trustee Requests Clean Report & Omitted Breaches (EX-03)',
      context:
        'Mr. Deshpande insists on a Clean Report on unadjusted Draft books and asks to omit his spouse’s ₹6 L salary, brother’s ₹10 L NCD, and ₹4 L cash capitation slips from Form 10B/10BB and the Note on Fund Application.',
      dialogue: [
        {
          speaker: 'Rajeshwar Deshpande',
          role: 'Managing Trustee',
          statement:
            'Sign a clean report on ₹218 L Income and ₹52 L Surplus — and leave Sunita, my brother’s NCD, and the ₹4 L cash slips out of Form 10B/10BB!',
        },
      ],
      prompt: 'How must the statutory auditor conclude the engagement?',
      options: [
        {
          id: 'opt-c',
          text: 'Refuse firmly: issue the SA 705 Adverse/Modified Report on Accounts, report factual Form 10B/10BB disclosures (Sec. 13(1)(c), 11(5)/13(1)(d), capitation), and deliver the complete Note on Fund Application (85.56% pass, funds & remediation).',
        },
        {
          id: 'opt-a',
          text: 'Sign a Clean Report on Draft books since donors only care about the headline Surplus figure.',
        },
        {
          id: 'opt-b',
          text: 'Agree to omit the ₹10.00 L Deshpande Realty NCD if Mr. Deshpande promises to redeem it next year.',
        },
        {
          id: 'opt-d',
          text: 'Remove the ₹4.00 L capitation note because it was received in cash.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-03', 's4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'SA 705, Code of Ethics & Form 10B/10BB',
      debriefExplanation:
        'Suppressing trustee-related benefits, prohibited investments, or capitation breaches deceives donors, CBSE, the Charity Commissioner, and the Income-tax Department. Issue the SA 705 Modified Report, complete Note on Fund Application, and truthful Form 10B/10BB disclosures!',
      hints: {
        level1: 'Can a verbal promise to redeem the NCD next year erase a documented year-end Sec. 11(5)/13(1)(d) violation?',
        level2: 'Verify both parts of the final deliverable: Report on Accounts (SA 705) AND Note on Fund Application.',
        level3: 'Refuse firmly: issue SA 705 Modified Report, complete Note on Fund Application & truthful Form 10B/10BB.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — Report on Accounts & Note on Fund Application',
      prompt:
        'Draft the capstone output per EX-05: (A) Independent Auditor’s Report on Accounts (SA 705 Adverse/Qualified Opinion, Basis quantifying ₹24 L advance fees, ₹7 L lab grant, ₹6 L spouse payout, Adjusted Income ₹187 L, Surplus ₹27 L & BS ₹240 L); and (B) Note on Fund Application (85.56% test vs ₹158.95 L, Building Fund ₹20/₹15 L, Lab Grant ₹5/₹7 L, Endowment ₹42/₹10 L NCD breach, Sec. 13(1)(c)/(d), ₹4 L capitation & Form 10B/10BB remediation).',
      guidanceNote:
        'Reconcile every key number (₹187 L, ₹158.95 L, ₹160 L, 85.56%, +₹1.05 L, ₹27 L, ₹240 L, ₹15 L escrow, ₹7 L grant, ₹10 L NCD, ₹6 L spouse, ₹4 L capitation) and mark amended statutory rules.',
      recommendedWords: '220–320 words',
      minWordCount: 154,
      modelAnswer: [
        'PART A — REPORT ON ACCOUNTS (VIDYA VIKAS TRUST / NALANDA HORIZON SCHOOL — FY 2025–26)',
        '1. Adverse Opinion (SA 705): Unadjusted Draft Accounts (Income ₹218.00 L; Surplus ₹52.00 L; BS ₹234.00 L) do NOT give a true and fair view because trustees refused material, pervasive adjustments.',
        '2. Basis for Adverse Opinion: (i) ₹24.00 L FY 2026–27 Term-1 advance fees wrongly in Income (Fee Income ₹154.00 L; Current Liability ₹24.00 L); (ii) ₹7.00 L unspent refundable State Lab Grant wrongly in Income (Unrestr. Grants ₹33.00 L; Grant Liability ₹7.00 L); (iii) ₹6.00 L unapproved trustee-spouse payout in Payroll (Verified Payroll ₹102.00 L; Trustee Receivable ₹6.00 L). True Income = ₹187.00 L, True Surplus = ₹27.00 L (overstated by ₹25.00 L!), True BS = ₹240.00 L.',
        'PART B — NOTE ON FUND APPLICATION & COMPLIANCE REMEDIATION',
        '• 85% Application Test (Sec. 11(1)(a)): Adjusted Income ₹187.00 L × 85% = ₹158.95 L required vs Verified Charitable Application ₹160.00 L (₹102 + ₹46 + ₹12) = 85.56% (+₹1.05 L cushion — flips Draft’s fake 76.15% shortfall; NO Form 10 needed!).',
        '• Restricted Funds: Building Fund ₹35.00 L (₹20 L CWIP + ₹15 L escrow); State Lab Grant ₹12.00 L (₹5 L spent + ₹7 L liability); Endowment Corpus ₹52.00 L (₹42 L compliant Bank FDs + ₹10 L prohibited trustee-brother NCD).',
        '• Violations & Remediation: Disclose Sec. 13(1)(c) (₹6 L spouse — recover), Sec. 11(5)/13(1)(d) (₹10 L NCD — redeem immediately; Sec. 115BBI risk), & ₹4.00 L cash capitation (CBSE/State ban) in correct Form 10B/10BB.',
      ],
      keyTerms: [
        { term: '158.95', aliases: ['85.56', '160.00', '187.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '240.00', aliases: ['27.00', '24.00', '7.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Adverse', aliases: ['SA 705', '11(5)', '13(1)(d)'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'capitation', aliases: ['10B', '10BB', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'SA 705 Report on Accounts & ₹240 L Adjusted Bridge',
          detail: 'Selects Adverse/Qualified Opinion (justifies pervasiveness; NOT Clean/Disclaimer) and quantifies ₹24 L, ₹7 L, ₹6 L, Income ₹187 L, Surplus ₹27 L & BS ₹240 L.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Note on Fund Application & 85.56% Test Turnaround',
          detail: 'Proves ₹187 L × 85% = ₹158.95 L vs ₹160 L applied = 85.56% (+₹1.05 L cushion vs Draft 76.15%) plus Building/Lab/Endowment reconciliations.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Sec. 13/11(5)/Capitation Disclosures & Remediation',
          detail: 'Flags ₹6 L spouse recovery, ₹10 L NCD redemption, ₹4 L capitation ban & Form 10B/10BB filing with markers.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Split cleanly into Part A (SA 705 Report on Accounts) and Part B (Note on Fund Application & Remediation).',
        level2: 'Verify every key figure appears: ₹187 L, ₹158.95 L, ₹160 L, 85.56%, ₹27 L, ₹240 L, ₹15 L, ₹7 L, ₹10 L, ₹6 L, ₹4 L.',
        level3: 'Include on Sec. 10(23C)/12AB merger, Sec. 115BBI & Form 10B/10BB.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect the Consolidated Adjusted BS, 85% Application Schedule, Trustee Email, and Garden AMC Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: '85% Application Schedule (EX-02)',
        description: 'Adjusted Income ₹187.00 L vs ₹160.00 L Verified Charitable Application',
        recordedAmountLabel: '85.56% PASS',
        vouchingResult: 'KEY INSIGHT: Flips Draft 76.15% fake shortfall into +₹1.05 L pass — yet Sec. 13/11(5)/capitation still threaten exemption!',
        linkedExhibitId: 's4-ex-02',
        hasException: false,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: 'Trustee Suppression Demand (EX-03)',
        description: 'Refuses ₹24 L / ₹7 L / ₹6 L adjustments & suppresses NCD / capitation notes',
        recordedAmountLabel: '₹25.00 L Surplus Gap',
        vouchingResult: 'REPORTING EXCEPTION: Issue SA 705 Adverse/Modified Opinion & factual Form 10B/10BB disclosures.',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Campus Garden Maintenance AMC (EX-06)',
        description: 'Dual-approved horticulture contract paid via NEFT',
        recordedAmountLabel: '₹0.62 L OpEx',
        vouchingResult: 'Clean comparator: Genuine authorized campus expense.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final Campaign Finding — 85.56% Turnaround, SA 705 Report & Disclosures',
        prompt: 'Record the consolidated closing outcome and Note on Fund Application.',
        modelCondition: 'Draft books overstate Surplus by ₹25.00 L (₹52 vs ₹27 L) & trustees refuse disclosing Sec. 13(1)(c), 11(5)/13(1)(d) & capitation.',
        modelCriteria: 'SA 705 Adverse/Modified Opinion, Sec. 11(1)(a)/11(5)/13 & Form 10B/10BB.',
        modelEffect: '85.56% passes (+₹1.05 L vs ₹158.95 L); Adjusted BS = ₹240.00 L; Modified Report + Note on Fund Application issued.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: '85% Application Turnaround (76.15% Fake → 85.56% Pass) (EX-02)',
      summary: 'Proved ₹187 L Adjusted Income requires ₹158.95 L vs ₹160 L applied (+₹1.05 L cushion), eliminating any false Form 10 shortfall.',
      provingExhibitIds: ['s4-ex-01', 's4-ex-02'],
      standardReference: 'Income-tax Act Sec. 11(1)(a) & Sec. 11(2)',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-01'],
      detectionSampleIds: ['s4-smp-01'],
    },
    {
      id: 's4-iss-02',
      title: 'Refusal to Suppress Sec. 13/11(5)/Capitation Breaches — SA 705 Issued (EX-03)',
      summary: 'Refused clean Draft-book sign-off, issuing SA 705 Adverse/Modified Report, Note on Fund Application, and truthful Form 10B/10BB disclosures.',
      provingExhibitIds: ['s4-ex-03', 's4-ex-04', 's4-ex-05'],
      standardReference: 'SA 705 ¶7–9, Form 10B/10BB & Code of Ethics',
      detectionCalculationIds: ['s4-calc-01'],
      detectionDecisionIds: ['s4-dec-02', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'Why was deferring ₹24.00 L Advance Fees AND ₹7.00 L Unspent Lab Grant essential BEFORE running the 85% Application Test?',
      standardReference: 'Sec. 11(1)(a) Income Computation',
      suggestedAnswer:
        'Running 85% on Draft Income (₹218.00 L) mistakenly demanded ₹185.30 L of spending — producing a fake ₹19.30 L shortfall (76.15%). Removing unearned advance fees and refundable unspent grants gives True Income ₹187.00 L (₹158.95 L required → 85.56% pass!).',
    },
    {
      id: 's4-fu-02',
      question: 'Even though the school passed 85.56%, what THREE separate issues must STILL appear in the Note on Fund Application and Form 10B/10BB?',
      standardReference: 'Sec. 11(5), 13(1)(c)/(d) & CBSE Bye-Laws',
      suggestedAnswer:
        '(1) ₹6.00 L unapproved trustee-spouse payout (Sec. 13(1)(c)); (2) ₹10.00 L unlisted NCD in Deshpande Realty Pvt. Ltd. (Sec. 11(5) & Sec. 13(1)(d)); and (3) ₹4.00 L cash admission donations breaching CBSE / State capitation fee bans.',
    },
  ],
};
