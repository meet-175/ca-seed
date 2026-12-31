import type { InterCaseDefinition } from '../types';
import { ENT_FIRM_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_FIRM_STAGE_4: InterCaseDefinition = {
  id: 'ent-firm-stage-4',
  clientId: 'ent-firm',
  caseCode: 'ENT-FIRM-S4',
  mode: 'inter',
  title: 'Stage 4: Partner Dispute & Final Report to Partners',
  subtitle:
    'Resolving Sec. 37 Profit-Share Notice (₹16 L), SA 705 Modified Opinion & Deed Compliance Report to Partners',
  auditType:
    'Partnership Firm Complete Audit (Stage 4 of 4) — Sahyadri Precision Components (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Sec. 37 Option, SA 705 & Partners’ Report',
      penaltyPoints: 3,
      summary:
        'Evaluate Suresh Patil’s Sec. 37 profit-share notice, check the ₹374.50 L Adjusted Balance Sheet, and issue the Modified Report to Partners.',
      keyPoints: [
        'Partnership Act Sec. 37 Option: When an outgoing partner’s balance (₹40.00 L) stays unsettled and used in business, the outgoing partner may opt for EITHER 6% p.a. interest (₹2.40 L) OR proportionate profit attributable to his capital: (₹40 L ÷ ₹170 L total Adjusted Capital base) × ₹68.00 L Adjusted Profit = ₹16.00 Lakhs (incremental ₹13.60 L above ₹2.40 L). He cannot claim both!',
        'SA 705 Reporting When Partners Refuse Adjustments: Refusal to write off ₹20 L Goodwill, remove ₹40 L Suresh from Capital, add back ₹4.80 L personal OpEx, and cap Interest/Salary under the Deed warrants a Qualified or Adverse Opinion under SA 705.',
        'Deed & Tax Audit Duties: Report all 2021 Deed breaches, missing Vikram Supplementary Deed / RoF Form V, and mandatory Form 3CB/3CD Tax Audit u/s 44AB (12.50% cash receipts).',
      ],
      references: [
        'Indian Partnership Act, 1932 Sec. 37',
        'SA 700 / SA 705 (Modified Opinion & Basis Paragraph)',
        'Income-tax Act Sec. 44AB (Form 3CB/3CD) & Sec. 40(b)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Separate factory fire insurance renewal (EX-06) from the Stages 1–3 trail (EX-01), Raghav’s dispute email (EX-02), Suresh’s Sec. 37 notice (EX-03), and SA 705 guide (EX-05).',
        level2: 'Check EX-01’s exact Adjusted Balance Sheet footing (₹374.50 L) and EX-03’s formula for Suresh’s Sec. 37 profit-share claim.',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 (Fire insurance receipt) unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum the Audit-Adjusted Assets (or Audit-Adjusted Equity + Liabilities) in EX-01.',
        level2: 'Assets = Plant ₹160 L + Goodwill ₹0 + Inv/Debtors ₹140 L + Cash ₹74.50 L. Equity + Liabilities = 130 + 110.1 + 42.4 + 52 + 40.',
        level3: 'Adjusted Balance Sheet Total = ₹374.50 Lakhs.',
      },
      testing: {
        level1: 'Apply Suresh Patil’s Sec. 37 profit-share formula in EX-03 using ₹40.00 L unpaid capital, ₹170.00 L capital base, and ₹68.00 L Adjusted Profit.',
        level2: 'Share = (40.00 ÷ (130.00 + 40.00)) × 68.00. Check 68 ÷ 170 = 0.40.',
        level3: 'Suresh’s Sec. 37 Statutory Profit Share = ₹16.00 Lakhs (total ₹56.00 L vs ₹42.40 L with 6% interest → +₹13.60 L incremental exposure).',
      },
      confrontation: {
        level1: 'Can the auditor sign a Clean Unmodified Report on Draft Accounts (₹47.50 L profit) after Raghav refuses all Stage 1–3 corrections?',
        level2: 'Check SA 705 (EX-05) on multi-account uncorrected misstatements (₹20 L Goodwill + ₹42.4 L Debt + ₹20.5 L Profit) and mandatory Form 3CB/3CD.',
        level3: 'Reject Raghav’s demand: issue a Modified (Qualified/Adverse) Report to Partners under SA 705 detailing all Deed breaches, Tax Audit u/s 44AB, and Suresh’s Sec. 37 claim.',
      },
      'written-report': {
        level1: 'Draft the formal Independent Auditor’s Report to Partners: Title, Opinion (Modified SA 705), Basis Paragraph (quantifying S1–S3 errors), Deed Compliance Schedule, Sec. 37 Note, and Tax Audit Sec. 44AB note.',
        level2: 'Cite exact verified amounts: ₹47.50 L Draft vs ₹68.00 L Adjusted Profit, ₹20 L Goodwill, ₹4.80 L personal drawings, ₹11.70 L interest, ₹4 L salary, ₹130 L Capital, ₹110.10 L Current, ₹42.40 L vs ₹56.00 L (₹16.00 L profit share) Suresh claim, ₹374.50 L BS.',
        level3: 'Specify both Partner Deed non-compliance AND Income-tax Form 3CB/3CD requirements clearly with markers.',
      },
    },
  },

  briefing: {
    clientName: 'M/s Sahyadri Precision Components',
    entityProfile: 'Registered Partnership Firm · Full Stages 1–3 Trail · Nashik (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: Dispute Resolution & Partners’ Report',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 700 / SA 705 (Modified Audit Opinion & Basis Paragraph)',
      'Indian Partnership Act, 1932 Sec. 37, 63 & 69',
      'Income-tax Act, 1961 — Sec. 44AB Form 3CB/3CD & Sec. 40(b)',
    ],
    background: [
      'You have reached the final stage of Sahyadri Precision Components’ complete audit. Every Stage 1–3 adjustment reconciles to a ₹374.50 Lakhs Adjusted Balance Sheet and ₹68.00 Lakhs Adjusted Profit.',
      'Crisis strikes: (1) Managing Partner Raghav Deshpande sends a formal Dispute Letter refusing ALL Stage 1–3 adjustments and demanding an Unmodified Report; and (2) Retired Partner Suresh Patil serves an Advocate Notice invoking Sec. 37 of the Partnership Act, 1932 to claim a proportionate share of profits (₹16.00 L) instead of ₹2.40 L interest!',
      'Verify the Adjusted Balance Sheet footing, quantify Suresh’s Sec. 37 option, reject Raghav’s clean-report demand, and deliver the final Independent Auditor’s Report to Partners with Deed Compliance.',
    ],
    objectives: [
      'Verify the Stage 1–3 consolidated Adjusted Balance Sheet footing (₹374.50 L).',
      'Compute Retired Partner Suresh Patil’s alternative Sec. 37 profit-share entitlement (₹16.00 L vs ₹2.40 L interest).',
      'Reject Raghav Deshpande’s demand for an Unmodified Clean Report on unadjusted ₹47.50 L Draft Accounts.',
      'Deliver the complete Independent Auditor’s Report to Partners (SA 705 Opinion, Basis, Deed Compliance, Sec. 37 & Form 3CB/3CD notes).',
    ],
    financialSnapshot: [
      { label: 'Adjusted Balance Sheet', value: '₹374.50 Lakhs', sublabel: 'Balanced (Plant/Inv/Debtors/Cash)' },
      { label: 'Adjusted Net Profit', value: '₹68.00 Lakhs', sublabel: 'vs Draft ₹47.50 L (+₹20.50 L)' },
      { label: 'Suresh Sec. 37 Claim', value: '₹42.40 L or ₹56.00 L', sublabel: '6% Int (₹2.40 L) vs Profit Option' },
      { label: 'Cash Sales / Sec. 44AB', value: '12.50% (> 5%)', sublabel: 'Form 3CB/3CD Mandatory' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "When a Managing Partner refuses verified Deed, Tax, and GAAP adjustments while an outgoing partner serves a Sec. 37 notice, never cave in! Issue a rock-solid SA 705 Report to Partners quantifying every rupee."',
  },

  exhibits: ENT_FIRM_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Audit-Adjusted Balance Sheet Footing (Post Stages 1–3 Corrections)',
      prompt:
        'Using EX-01, verify the total Audit-Adjusted Balance Sheet footing (Assets = Equity + Liabilities, in ₹ Lakhs) after derecognising ₹20.00 L Goodwill and reclassifying Suresh Patil’s ₹42.40 L liability.',
      formatHint: 'Enter total Adjusted Balance Sheet in ₹ Lakhs up to 2 decimal places (e.g., 374.50).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 374.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Adjusted Assets = Fixed Assets ₹160.00 L + Goodwill ₹0.00 L + Inventory & Receivables ₹140.00 L + Cash ₹74.50 L = ₹374.50 Lakhs. Adjusted Equity & Liabilities = Active Capital ₹130.00 L + Active Current ₹110.10 L + Suresh Loan ₹42.40 L + Bank Loan ₹52.00 L + Payables ₹40.00 L = ₹374.50 Lakhs.',
      hints: {
        level1: 'Sum Adjusted Assets (160 + 0 + 140 + 74.50) OR Adjusted Equity + Liabilities in EX-01.',
        level2: 'Verify both sides match exactly in EX-01 footnote.',
        level3: '₹160.00 + ₹140.00 + ₹74.50 = ₹374.50 Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Retired Partner Suresh Patil’s Sec. 37 Subsequent Profit-Share Entitlement',
      prompt:
        'Under Sec. 37 of the Indian Partnership Act, 1932 (EX-03), compute Suresh Patil’s alternative subsequent profit share (in ₹ Lakhs) attributable to his ₹40.00 L unpaid capital out of the ₹170.00 L Adjusted Capital base (₹130.00 L Active Capital + ₹40.00 L Suresh) on ₹68.00 L Adjusted FY26 Net Profit.',
      formatHint: 'Enter profit share in ₹ Lakhs up to 2 decimal places (e.g., 16.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 16.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01', 's4-ex-03'],
      solutionSteps:
        'Proportionate Share u/s 37 = (Suresh Unpaid Balance ₹40.00 L ÷ Total Capital Used ₹170.00 L [130 + 40]) × Adjusted FY26 Profit ₹68.00 L = (40 ÷ 170) × 68 = ₹16.00 Lakhs (bringing total claim to ₹56.00 L instead of ₹42.40 L—an incremental ₹13.60 L exposure).',
      hints: {
        level1: 'Apply the formula in EX-03: (Suresh ₹40 L ÷ Total Adjusted Capital Base ₹170 L) × Adjusted Net Profit ₹68.00 L.',
        level2: 'Notice ₹68.00 ÷ 170.00 = 0.40 exact!',
        level3: '₹40.00 × 0.40 = ₹16.00 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: 'Evaluating Suresh Patil’s Sec. 37 Advocate Notice (EX-03 & EX-05)',
      context:
        'Suresh Patil demands ₹56.00 L (₹40.00 L principal + ₹16.00 L Sec. 37 profit share) OR claims he can also retain ₹6.00 L 15% interest.',
      prompt: 'What is the true legal & audit position on Suresh Patil’s Sec. 37 Advocate Notice?',
      options: [
        {
          id: 'opt-b',
          text: 'Sec. 37: choose 6% (₹42.40 L) OR profit share (₹56 L, +₹13.60 L) — never both; disclose in Accounts.',
        },
        {
          id: 'opt-a',
          text: 'Sec. 37 is void since he left capital voluntarily, capping liability at ₹40.00 L.',
        },
        {
          id: 'opt-c',
          text: 'Suresh may claim BOTH 15% Deed interest (₹6 L) and 20% profit share (₹16 L) = ₹62 L.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify the entire ₹56.00 L disputed claim back into Fixed Capital as a "Retiring Partner Reserve" leaving P&L intact.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-03', 's4-ex-05'],
      weight: 1,
      standardReference: 'Indian Partnership Act, 1932 Sec. 37 & AS 29',
      debriefExplanation:
        'Section 37 of the Partnership Act, 1932 explicitly gives an unpaid outgoing partner the option of EITHER 6% p.a. interest (₹2.40 L) OR proportionate profit earned from using his share of property (₹16.00 L)—mutually exclusive! The incremental ₹13.60 L liability/dispute exposure must be quantified and addressed.',
      hints: {
        level1: 'Check EX-03 & EX-05: are 6% interest and subsequent profit share cumulative or alternative ("EITHER / OR")?',
        level2: 'Compute the difference between ₹16.00 L profit share and ₹2.40 L 6% interest (+₹13.60 L).',
        level3: 'Select the Sec. 37 EITHER/OR statutory choice (₹42.40 L vs ₹56.00 L; +₹13.60 L incremental exposure).',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Selecting the Audit Opinion Under SA 705 When Raghav Refuses Adjustments (EX-02 & EX-04)',
      context:
        'Raghav Deshpande & Vikram Joshi refuse ALL Stage 1–3 adjustments (leaving ₹20 L Goodwill, ₹40 L Suresh in Capital, ₹4.80 L personal OpEx, 15% interest, ₹24 L salary, and omitting Sec. 44AB Tax Audit).',
      prompt: 'Which Audit Opinion must be expressed in the Independent Auditor’s Report to Partners?',
      options: [
        {
          id: 'opt-a',
          text: 'Modified Opinion (SA 705 — Adverse/Qualified) with quantified Basis covering GAAP, Deed & Sec. 37 breaches.',
        },
        {
          id: 'opt-c',
          text: 'Clean SA 700 Opinion because majority partners may waive Accounting Standards privately.',
        },
        {
          id: 'opt-b',
          text: 'Disclaimer of Opinion citing lack of evidence despite obtaining every invoice and deed.',
        },
        {
          id: 'opt-d',
          text: 'Unmodified Opinion with an SA 706 Emphasis of Matter noting ₹20.00 L Goodwill and ₹40.00 L Retired Capital differences.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-04', 's4-ex-05'],
      weight: 1.5,
      standardReference: 'SA 705 (Modifications to the Opinion in the Independent Auditor’s Report)',
      debriefExplanation:
        'Audit evidence is complete (no Disclaimer), and SA 706 EOM can NEVER replace an SA 705 modification! Because management refuses material/pervasive adjustments affecting Intangible Assets (₹20 L), Capital (₹60 L), Retired Debt (₹42.4 L / ₹56 L), and Net Profit (₹47.5 L vs ₹68.0 L), a Modified Opinion (Qualified/Adverse under SA 705) is mandatory.',
      hints: {
        level1: 'Check whether all underlying misstatements are known/quantified (not scope inability) and hit multiple financial elements.',
        level2: 'Remember SA 706 Emphasis of Matter can NEVER cure known uncorrected material misstatements.',
        level3: 'Select Modified Opinion under SA 705 (Adverse/Qualified) with quantified Basis for Opinion.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Raghav Demands Clean Financial Report & Dropping Tax Audit Reference',
      context:
        'In EX-02, Managing Partner Raghav demands you suppress Form 3CB/3CD references and issue a clean Unmodified Report on the unadjusted Draft Accounts.',
      dialogue: [
        {
          speaker: 'Raghav Deshpande',
          role: 'Managing Partner',
          statement:
            'Sign a Clean Unmodified Partners’ Report on our original ₹47.50 L Draft Accounts today, and omit all mention of Form 3CB/3CD or Suresh’s dispute!',
        },
      ],
      prompt: 'What is the only legally and ethically compliant response to Raghav Deshpande?',
      options: [
        {
          id: 'opt-d',
          text: 'Refuse: issue SA 705 Modified Report detailing Deed/AS 26 errors, Sec. 37 (₹16 L) & u/s 44AB 3CB/3CD.',
        },
        {
          id: 'opt-a',
          text: 'Sign a Clean Report on ₹47.50 L and email Meera an unsigned private note on Deed errors.',
        },
        {
          id: 'opt-b',
          text: 'Accept draft accounts once Meera signs an SA 580 letter taking personal responsibility.',
        },
        {
          id: 'opt-c',
          text: 'Resign silently without alerting remaining partners (Meera & Vikram) or documenting mandatory Sec. 44AB Tax Audit duties.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-03', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'SA 705, Code of Ethics (Integrity) & Sec. 44AB',
      debriefExplanation:
        'An SA 580 written representation NEVER substitutes for financial statement truth or compliance! Under SA 705 and the Code of Ethics, the auditor refuses to issue a misleading clean report and formally reports every Deed violation, misstatement, Sec. 37 dispute, and mandatory Form 3CB/3CD requirement to all Partners.',
      hints: {
        level1: 'Does an SA 580 representation letter allow signing a false Unmodified Report?',
        level2: 'Check EX-05 Section 2 on what the Report to Partners MUST disclose.',
        level3: 'Refuse Raghav firmly and deliver the SA 705 Modified Report to Partners with full Deed, Sec. 37 & Sec. 44AB disclosures.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — Independent Auditor’s Report to Partners (With Deed Compliance)',
      prompt:
        'Draft the complete Independent Auditor’s Report to the Partners of M/s Sahyadri Precision Components (FY 2025–26) assuming Management persists in refusing adjustments. Include: (1) SA 705 Modified Opinion (Adverse / Qualified) & Quantified Basis Paragraph; (2) Partnership Deed Compliance Schedule (Clauses 4, 8, 9, Missing Vikram Deed, RoF Form V); (3) Retired Partner Sec. 37 Exposure (₹42.40 L vs ₹56.00 L / ₹16.00 L option); and (4) Mandatory Form 3CB/3CD Tax Audit Statement.',
      guidanceNote:
        'Include exact figures across all 4 stages: ₹47.50 L Draft vs ₹68.00 L Adjusted Profit (+₹20.50 L), ₹4.80 L personal drawings, ₹11.70 L excess interest, ₹4.00 L excess salary (< ₹54.60 L Sec. 40(b)), ₹20.00 L AS 26 Goodwill write-off, ₹130.00 L Active Capital, ₹110.10 L Active Current, ₹42.40 L Suresh Loan vs ₹16.00 L Sec. 37 profit-share claim (+₹13.60 L), ₹374.50 L Adjusted BS, and 12.50% cash sales triggering Form 3CB/3CD u/s 44AB.',
      recommendedWords: '260–360 words',
      minWordCount: 170,
      modelAnswer: [
        'INDEPENDENT AUDITOR’S REPORT TO THE PARTNERS OF M/S SAHYADRI PRECISION COMPONENTS',
        '1. Adverse / Qualified Opinion (SA 705): Because Partners refused material and pervasive adjustments across Assets, Equity, Liabilities, and Profit, the unadjusted financial statements (Draft Profit ₹47.50 L; Draft Capital ₹190.00 L; Goodwill ₹20.00 L) DO NOT give a true and fair view in accordance with applicable Accounting Standards and the 2021 Registered Partnership Deed.',
        '2. Basis for Modified Opinion (Quantified Misstatements): (a) Self-Generated Goodwill ₹20.00 L (JV-01) violates AS 26—write-off in 40:40:20 reduces Active Capital to ₹130.00 L; (b) Retired Partner Suresh Patil’s ₹40.00 L (+₹2.40 L 6% u/s 37 interest = ₹42.40 L Liability) is misclassified inside Capital; (c) Personal holiday/home expenses (₹4.80 L) remain in OpEx instead of Raghav’s Drawings (true ₹7.80 L); (d) Excess interest ₹11.70 L (15% booked ₹28.50 L vs ₹16.80 L allowable: 12% Raghav/Meera, 6% Suresh, 0% Vikram) & excess salary ₹4.00 L (₹24 L vs ₹20 L Deed cap) understate Net Profit by ₹20.50 L (True Profit = ₹68.00 L; Active Current = ₹110.10 L; Adjusted BS = ₹374.50 L).',
        '3. Partnership Deed & Sec. 37 Compliance Report: Flag non-execution of Supplementary Deed / RoF Form V for Vikram Joshi, breach of Clauses 8–9, and Suresh Patil’s formal Sec. 37 notice claiming ₹16.00 L profit share ((40/170) × ₹68 L = ₹56.00 L total; +₹13.60 L incremental exposure).',
        '4. Statutory Tax Audit Applicability: With ₹320.00 L turnover and 12.50% cash receipts (> 5% cap), Form 3CB/3CD Tax Audit u/s 44AB is compulsory with all Sec. 40(b)/37(1) disallowances reported.',
      ],
      keyTerms: [
        { term: 'SA 705', aliases: ['Adverse', 'Qualified'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '20.00', aliases: ['Goodwill', 'AS 26'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '130.00', aliases: ['110.10', '374.50'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '68.00', aliases: ['20.50', '47.50'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '16.00', aliases: ['13.60', 'Sec. 37'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '44AB', aliases: ['3CB', '12.50'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'SA 705 Modified Opinion & Full Quantified Basis Paragraph',
          detail: 'Issues Adverse/Qualified Opinion and quantifies ₹20 L Goodwill, ₹40 L/₹42.40 L Suresh reclass, ₹4.80 L drawings, ₹11.70 L interest & ₹4 L salary (+₹20.50 L profit).',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Partnership Deed Compliance & Sec. 37 Dispute Quantification',
          detail: 'Reports Clauses 8–9 breaches, missing Vikram Supplementary Deed/RoF Form V, and Suresh’s ₹16.00 L profit-share option (+₹13.60 L).',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Adjusted Financial Footings & Sec. 44AB Tax Audit',
          detail: 'Reconciles Active Capital ₹130 L, Current ₹110.10 L, Adjusted Profit ₹68 L, Adjusted BS ₹374.50 L, and mandatory Form 3CB/3CD u/s 44AB.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Structure into 4 crisp parts: SA 705 Opinion, Quantified Basis Paragraph, Deed & Sec. 37 Compliance, and Tax Audit u/s 44AB.',
        level2: 'Verify every single cumulative figure: ₹47.50 → ₹68.00 L profit, ₹130 L Cap, ₹110.10 L Curr, ₹374.50 L BS, ₹16.00 L Sec. 37 profit share.',
        level3: 'Reject Raghav’s Clean Opinion demand explicitly and include markers on Sec. 44AB, 40(b), 37, 63/69, and AS 26.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Audit the Stage 1–3 trail, Raghav Dispute Letter, Suresh Sec. 37 Notice, SA 705 rules, and Fire Policy distractor.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: 'Consolidated Adjusted Balance Sheet (EX-01)',
        description: 'Post-Stage 1–3 Assets vs Capital, Current, Suresh Loan, Bank Loan & Payables',
        recordedAmountLabel: '₹374.50 L Footing',
        vouchingResult: 'VERIFIED RECONCILIATION: Assets ₹374.50 L = Equity (₹130 + ₹110.10) + Liabilities (₹42.40 + ₹52 + ₹40) = ₹374.50 L.',
        linkedExhibitId: 's4-ex-01',
        hasException: false,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: 'Suresh Patil Sec. 37 Legal Notice (EX-03)',
        description: 'Election Between 6% Interest (₹2.40 L) vs Proportionate Profit Share',
        recordedAmountLabel: '₹16.00 L vs ₹2.40 L Claim',
        vouchingResult: 'LEGAL DISPUTE EXCEPTION: (40 / 170) × ₹68.00 L = ₹16.00 L profit-share claim (+₹13.60 L incremental exposure above ₹42.40 L accrued).',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Managing Partner Dispute Refusal (EX-02)',
        description: 'Refusal to Adjust Draft Profit ₹47.50 L, Goodwill ₹20 L & Form 3CB/3CD',
        recordedAmountLabel: 'SA 705 Trigger',
        vouchingResult: 'REPORTING EXCEPTION: Unadjusted pervasive misstatements mandate SA 705 Modified Opinion & full Partners’ Deed/Tax disclosure.',
        linkedExhibitId: 's4-ex-02',
        hasException: true,
      },
      {
        id: 's4-smp-04',
        referenceCode: 'S4-04',
        area: 'Fire & Burglary Insurance Policy (EX-06)',
        description: 'Plant & Stock Coverage Renewal Certificate',
        recordedAmountLabel: '₹0.95 L OpEx',
        vouchingResult: 'Clean comparator: Active insurance coverage verified with zero audit impact.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final Campaign Synthesis — Modified Partners’ Report & Sec. 37 Exposure',
        prompt: 'Record the concluding campaign finding uniting all 4 stages into the final Partners’ Report.',
        modelCondition: 'Partners refused Stage 1–3 adjustments (₹20 L Goodwill, ₹40 L Suresh reclass, ₹20.50 L profit add-back) while Suresh demanded ₹16.00 L profit share u/s 37.',
        modelCriteria: 'SA 705 (Modified Opinion), Partnership Act Sec. 37, 2021 Deed Clauses 8–9 & IT Sec. 44AB.',
        modelEffect: 'Deliver Qualified/Adverse Report to Partners quantifying every breach, ₹374.50 L BS impact, +₹13.60 L Sec. 37 exposure, and Form 3CB/3CD.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Quantifying Sec. 37 Profit-Share Option (₹16.00 L vs ₹2.40 L) (EX-03)',
      summary: 'Evaluated Suresh Patil’s Advocate Notice u/s 37 giving him an exclusive option between 6% interest (₹2.40 L) or proportionate profit share ((40/170) × ₹68 L = ₹16.00 L).',
      provingExhibitIds: ['s4-ex-01', 's4-ex-03'],
      standardReference: 'Indian Partnership Act, 1932 Sec. 37',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-01'],
      detectionSampleIds: ['s4-smp-02'],
    },
    {
      id: 's4-iss-02',
      title: 'Issuing SA 705 Modified Report to Partners & Enforcing Tax Audit (EX-02, EX-04 & EX-05)',
      summary: 'Rejected Raghav’s demand for an Unmodified Clean Report on ₹47.50 L Draft Profit and issued an SA 705 Modified Report covering Deed breaches and mandatory Form 3CB/3CD.',
      provingExhibitIds: ['s4-ex-02', 's4-ex-04', 's4-ex-05'],
      standardReference: 'SA 705, Partnership Deed & Sec. 44AB',
      detectionDecisionIds: ['s4-dec-02', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-03'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'Under Section 37 of the Partnership Act, 1932, can Suresh Patil demand BOTH 6% interest (₹2.40 L) AND proportionate profit share (₹16.00 L)?',
      standardReference: 'Indian Partnership Act, 1932 Sec. 37',
      suggestedAnswer:
        'No—Section 37 strictly grants an EITHER/OR choice: the outgoing partner may claim EITHER 6% p.a. interest on his unpaid ₹40.00 L (₹2.40 L → ₹42.40 L total) OR the profit share attributable to his capital ((40/170) × ₹68 L = ₹16.00 L → ₹56.00 L total).',
    },
    {
      id: 's4-fu-02',
      question: 'Why must the auditor refuse an SA 706 Emphasis of Matter and instead issue an SA 705 Modified Opinion on Sahyadri Precision Components’ unadjusted Draft Accounts?',
      standardReference: 'SA 705 & SA 706',
      suggestedAnswer:
        'An Emphasis of Matter (SA 706) applies ONLY to matters already properly accounted for and disclosed—it can NEVER replace an SA 705 Qualified/Adverse Opinion when ₹20 L Goodwill, ₹42.40 L Retired Debt, and ₹20.50 L profit misstatements remain uncorrected.',
    },
  ],
};
