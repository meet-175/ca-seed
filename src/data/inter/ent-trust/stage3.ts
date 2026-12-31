import type { InterCaseDefinition } from '../types';
import { ENT_TRUST_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_TRUST_STAGE_3: InterCaseDefinition = {
  id: 'ent-trust-stage-3',
  clientId: 'ent-trust',
  caseCode: 'ENT-TRUST-S3',
  mode: 'inter',
  title: 'Stage 3: Investments, Corpus vs Income Funds & Related Parties',
  subtitle:
    '₹25 L Unlisted NCDs (Sec. 11(5)/13(1)(d)), ₹12 L 0% Loan to Trustee’s Son (Sec. 13(1)(c)) & ₹47 L Corpus Shortfall',
  auditType:
    'Public Charitable Trust Complete Audit (Stage 3 of 4) — Seva Jyoti Public Charitable Trust (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Sec. 11(5), Corpus Earmarking & Sec. 13(3)',
      penaltyPoints: 3,
      summary:
        'Charitable trust funds — especially Corpus — must remain strictly in prescribed Sec. 11(5) modes and NEVER be diverted to Trustees, relatives, or their companies via loans or private debentures.',
      keyPoints: [
        'Prohibited Investment (EX-02): ₹25.00 L in unlisted NCDs of Trustee’s brother-in-law’s company (Horizon Realty) breaches Sec. 11(5) & Sec. 13(1)(d).',
        'Related-Party Loan (EX-03): ₹12.00 L unsecured, 0% loan to Trustee’s son’s firm (Kiran MedLogistics) breaches Clause 14 & Sec. 13(1)(c)/(2)(a).',
        'Corpus Earmarking Gap (EX-04): Valid Corpus ₹102.00 L − Eligible Sec. 11(5) ₹55.00 L = ₹47.00 L shortfall!',
      ],
      references: [
        'Sec. 11(5), Sec. 13(1)(c)/(d), 13(2)(a), 13(3) & Sec. 115BBI',
        'SA 550 (Related Parties) & Trust Deed Clauses 14 / 17',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore printer toner (EX-06). Focus on Investments (EX-02), Loans (EX-03), Corpus Bridge (EX-04), and Sec. 13 Ref (EX-05).',
        level2: 'Spot Horizon Realty unlisted NCDs (₹25 L) and Kiran MedLogistics 0% loan (₹12 L) — plus ₹102 L vs ₹55 L Corpus shortfall!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add BOTH prohibited exposures: unlisted corporate NCDs (₹25 L) + unsecured 0% related-party loan (₹12 L).',
        level2: '25.00 + 12.00.',
        level3: 'Total Prohibited / Related-Party Exposure = 37.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract eligible Sec. 11(5) investments (₹35 L FDs + ₹20 L Govt. Bonds = ₹55 L) from Valid Corpus (₹102 L).',
        level2: '102.00 − 55.00.',
        level3: 'Corpus vs Sec. 11(5) Shortfall = 47.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does earning 10% yield on unlisted NCDs cure a Sec. 11(5) / 13(1)(d) violation?',
        level2: 'Check whether a Trust Deed’s Clause 14 ban allows an interest-free loan to the Trustee’s son.',
        level3: 'Refuse to conceal either breach; mandate full disclosure in Form 10BB & SA 705 report.',
      },
      'written-report': {
        level1: 'State ₹25 L NCDs, ₹2.50 L NCD interest, ₹12 L 0% son’s firm loan (= ₹37 L exposure), and ₹47 L Corpus/11(5) shortfall.',
        level2: 'Cite clean comparators (₹55 L FDs/G-Secs & ₹12 L X-ray advance) to show selective judgement.',
        level3: 'Mark Sec. 115BBI / MMR / 13(1)(c)–(d) rules and carry straight into Stage 4’s 85% test.',
      },
    },
  },

  briefing: {
    clientName: 'Seva Jyoti Public Charitable Trust',
    entityProfile: 'Stage 3 — Investments, Corpus Segregation & Related Parties (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Sec. 11(5) & Sec. 13 Compliance',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Sec. 11(5), Sec. 13(1)(c)/(d), 13(2)(a) & 13(3)',
      'Sec. 115BBI / MMR Exposure',
      'SA 550 Related Parties & Trust Deed Clauses 14 / 17',
    ],
    background: [
      'Carrying forward Stage 2’s ₹102.00 L Valid Corpus balance and Stage 1’s Board Minutes clues, you inspect every investment certificate (₹80.00 L) and every loan/advance file (₹24.00 L).',
      'Two severe exemption breaches emerge: ₹25.00 L sits in unlisted private debentures of the Managing Trustee’s brother-in-law’s company (Horizon Realty Pvt. Ltd.), and ₹12.00 L was lent interest-free without security to the Trustee’s son’s firm (Kiran MedLogistics)!',
      'Quantify the combined prohibited exposure (₹37.00 L) and the Corpus vs Sec. 11(5) shortfall (₹47.00 L) before moving to Stage 4’s final 85% Application Test & Form 10BB reporting.',
    ],
    objectives: [
      'Separate ₹55.00 L valid Sec. 11(5) investments from ₹25.00 L prohibited unlisted NCDs (₹2.50 L interest).',
      'Expose ₹12.00 L unsecured, 0% loan to Trustee’s son’s firm (Kiran MedLogistics) vs clean ₹12.00 L X-ray advance.',
      'Calculate Total Prohibited / Related-Party Exposure (₹37.00 L) & Corpus/Sec. 11(5) Shortfall (₹47.00 L).',
      'Mandate Form 10BB disclosures and escalate Sec. 115BBI/MMR risk into Stage 4.',
    ],
    financialSnapshot: [
      { label: 'Unlisted Realty NCDs', value: '₹25.00 Lakhs', sublabel: 'Sec. 11(5) & 13(1)(d) breach!' },
      { label: 'Son’s Firm 0% Loan', value: '₹12.00 Lakhs', sublabel: 'Sec. 13(1)(c) & Cl. 14 breach!' },
      { label: 'Total Prohibited Exp.', value: '₹37.00 Lakhs', sublabel: '₹25 L NCDs + ₹12 L Loan' },
      { label: 'Corpus vs 11(5) Gap', value: '₹47.00 Lakhs', sublabel: '₹102 L Corpus − ₹55 L 11(5)' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Kavita Gokhale: "That ₹37 L is textbook Sec. 13 territory — trustees’ relatives benefiting with zero security and unlisted NCDs! Report every rupee cleanly in Form 10BB regardless of ‘10% yield’ excuses."',
  },

  exhibits: ENT_TRUST_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Total Prohibited / Related-Party Funds Exposure (₹ Lakhs)',
      prompt:
        'Using EX-02 and EX-03, sum the prohibited unlisted corporate debentures (Horizon Realty Pvt. Ltd.) and the unsecured interest-free loan to a specified person (Kiran MedLogistics) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 37.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 37.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-02', 's3-ex-03'],
      solutionSteps:
        'Prohibited Unlisted NCDs (Sec. 11(5)/13(1)(d)) = ₹25.00 L + Related-Party Interest-Free Loan (Sec. 13(1)(c)/13(2)(a)) = ₹12.00 L = ₹37.00 Lakhs total non-compliant deployment.',
      hints: {
        level1: 'Exclude clean Bank FDs/G-Secs (₹55 L) and the Siemens X-ray advance (₹12 L).',
        level2: '25.00 + 12.00.',
        level3: 'Total Prohibited / Related-Party Exposure = 37.00 ₹ Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Valid Corpus Fund vs Eligible Sec. 11(5) Investment Shortfall',
      prompt:
        'Using EX-02 and EX-04, calculate the shortfall between Valid Corpus Fund (₹102.00 L post-Stage 2) and Eligible Sec. 11(5) Investments (Scheduled Bank FDs ₹35 L + Govt. Bonds ₹20 L = ₹55.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 47.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 47.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-02', 's3-ex-04'],
      solutionSteps:
        'Valid Corpus Fund = ₹102.00 L (Opening ₹92 L + Deshmukh Foundation ₹10 L). Eligible Sec. 11(5) modes = ₹35.00 L + ₹20.00 L = ₹55.00 L. Corpus Earmarking Shortfall = ₹102.00 − ₹55.00 = ₹47.00 Lakhs.',
      hints: {
        level1: 'Do NOT include the ₹25.00 L unlisted debentures inside eligible Sec. 11(5) investments!',
        level2: '102.00 − 55.00.',
        level3: 'Corpus vs Sec. 11(5) Shortfall = 47.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: '₹25.00 L Unlisted Debentures of Brother-in-Law’s Company (EX-02 & EX-05)',
      context:
        'Horizon Realty Pvt. Ltd. pays 10% interest (₹2.50 L earned this year), but its debentures are UNLISTED private securities issued by a relative-controlled company.',
      prompt: 'How does this investment affect tax exemption & reporting?',
      options: [
        {
          id: 'opt-a',
          text: 'Report as a dual violation of Trust Deed Clause 17, Sec. 11(5) & Sec. 13(1)(d), exposing violated investment/income (incl. ₹2.50 L interest) to special tax / MMR u/s 115BBI / 164(2) in Form 10BB.',
        },
        {
          id: 'opt-b',
          text: 'Approve it as Sec. 11(5) compliant because 10% exceeds bank FD rates.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify the debentures as "Scheduled Bank Fixed Deposits" for reporting.',
        },
        {
          id: 'opt-d',
          text: 'Ignore it because ₹55.00 L is already invested in approved modes.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Sec. 11(5), Sec. 13(1)(d) & Sec. 115BBI',
      debriefExplanation:
        'High interest rate NEVER legalises a prohibited investment! Unlisted private NCDs breach Sec. 11(5) and trigger Sec. 13(1)(d) / Sec. 115BBI tax exposure — mandatory full disclosure in Form 10BB.',
      hints: {
        level1: 'Are unlisted debentures of a relative’s private company permitted under Sec. 11(5)?',
        level2: 'Check EX-05 for consequences under Sec. 13(1)(d) & 115BBI.',
        level3: 'Report as dual Clause 17, Sec. 11(5) & 13(1)(d) violation in Form 10BB.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: '₹12.00 L Interest-Free Unsecured Loan to Trustee’s Son (EX-03)',
      context:
        'Kiran MedLogistics (proprietor: Managing Trustee’s son) received ₹12.00 L at 0% interest with ZERO collateral, compared with Siemens MedEquip’s ₹12.00 L genuine X-ray PO advance.',
      prompt: 'How must these two ₹12.00 L balances be differentiated?',
      options: [
        {
          id: 'opt-c',
          text: 'Treat Siemens’ ₹12.00 L as a clean commercial advance; flag Kiran MedLogistics’ ₹12.00 L as a severe Trust Deed Clause 14 & Sec. 13(1)(c) r.w.s. 13(2)(a)/13(3) violation requiring full Form 10BB disclosure & immediate recovery.',
        },
        {
          id: 'opt-a',
          text: 'Flag both ₹12.00 L balances as Sec. 13 violations indiscriminately.',
        },
        {
          id: 'opt-b',
          text: 'Treat Kiran MedLogistics as clean because the firm helps transport eye-camp vans.',
        },
        {
          id: 'opt-d',
          text: 'Write off Kiran MedLogistics’ loan as a charitable medical expense.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Sec. 13(1)(c), 13(2)(a), 13(3) & SA 550',
      debriefExplanation:
        'Distinguishing clean vendor advances (Siemens) from non-arm’s-length specified-person loans (son’s firm, 0%, unsecured) shows genuine audit judgement! Writing off the loan to hide it would compound the breach.',
      hints: {
        level1: 'Which borrower is a "specified person" u/s 13(3) receiving zero-interest, unsecured funds?',
        level2: 'Keep Siemens MedEquip’s legitimate commercial PO advance clean.',
        level3: 'Flag Kiran MedLogistics (₹12 L) under Clause 14 & Sec. 13(1)(c)/(2)(a).',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Trustee Promises to Repay Son’s Loan "Next June" (EX-03)',
      context:
        'The Managing Trustee offers a verbal promise that his son will repay the ₹12.00 L loan in June 2026 if you omit it from Form 10BB.',
      dialogue: [
        {
          speaker: 'Managing Trustee',
          role: 'Seva Jyoti Trust',
          statement:
            'Kiran will return the ₹12.00 L in June! Don’t put it inside Form 10BB or mention Sec. 13 — why ruin the Trust’s 12AB registration?',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Firmly refuse: Sec. 13(1)(c) applies to ANY period during FY 2025–26 when funds were lent to a specified person without adequate interest/security — June repayment does NOT erase the FY 2025–26 breach!',
        },
        {
          id: 'opt-a',
          text: 'Agree to omit the ₹12.00 L loan from Form 10BB based on the verbal June promise.',
        },
        {
          id: 'opt-c',
          text: 'Backdate a loan cancellation voucher to 30 March 2026.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify the loan as "Cash in Hand" so nobody sees the name.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Sec. 13(1)(c) Period-of-Use Rule & Ethics',
      debriefExplanation:
        'If trust money was lent interest-free to a specified person during FY 2025–26, subsequent repayment in June does NOT undo the breach or eliminate the Form 10BB reporting duty!',
      hints: {
        level1: 'Does repaying a related-party loan AFTER year-end erase the breach that occurred during FY 2025–26?',
        level2: 'Think of auditor integrity & Form 10BB truthful reporting.',
        level3: 'Refuse firmly and disclose the full ₹12.00 L breach in Form 10BB.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Audit Note — Sec. 11(5), Related-Party Loan & Corpus Gap',
      prompt:
        'Summarise all Stage 3 findings: (1) ₹25.00 L Horizon Realty unlisted NCDs (₹2.50 L interest) vs ₹55.00 L valid Sec. 11(5) FDs/G-Secs; (2) ₹12.00 L 0% unsecured loan to Trustee’s son’s firm (Kiran MedLogistics) vs clean ₹12.00 L Siemens PO advance; (3) Total ₹37.00 L prohibited/related-party exposure; and (4) ₹47.00 L Valid Corpus (₹102 L) vs Sec. 11(5) (₹55 L) earmarking shortfall — plus tax consequences.',
      guidanceNote:
        'Include exact figures (₹55 L, ₹25 L, ₹2.50 L, ₹12 L, ₹37 L, ₹102 L, ₹47 L) and mark Sec. 115BBI/MMR/13(1).',
      recommendedWords: '150–220 words',
      minWordCount: 98,
      modelAnswer: [
        'STAGE 3 AUDIT NOTE — INVESTMENTS, CORPUS & RELATED PARTIES',
        '1. Sec. 11(5) & 13(1)(d) Breach (EX-02): Only ₹55.00 L (Bank FDs ₹35 L + Govt. Bonds ₹20 L) qualifies u/s 11(5). ₹25.00 L sits in unlisted NCDs of Horizon Realty Pvt. Ltd. (brother-in-law’s firm; ₹2.50 L interest) — prohibited under Deed Clause 17, Sec. 11(5) & Sec. 13(1)(d).',
        '2. Sec. 13(1)(c) Related-Party Loan (EX-03): Siemens MedEquip (₹12.00 L) is a clean PO advance; Kiran MedLogistics (₹12.00 L, Trustee’s son) is an unsecured 0% loan violating Deed Clause 14 & Sec. 13(1)(c)/13(2)(a)/13(3). Verbal June repayment does NOT cure FY 2025–26.',
        '3. Combined Exposure & Corpus Gap (EX-04): Total prohibited/related exposure = ₹37.00 L. Valid Corpus (₹102.00 L) minus eligible Sec. 11(5) investments (₹55.00 L) = ₹47.00 L earmarking shortfall (diverted to NCDs, loan & un-earmarked cash). Disclose fully in Form 10BB & Stage 4 report.',
      ],
      keyTerms: [
        { term: '25.00', aliases: ['Horizon', '11(5)', '13(1)(d)'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '12.00', aliases: ['Kiran', '13(1)(c)', '13(3)'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '37.00', aliases: ['55.00', '2.50'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '47.00', aliases: ['102.00', 'VERIFY', 'Form 10BB'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Sec. 11(5) Investment Split & Unlisted NCD Breach',
          detail: 'Separates ₹55 L valid from ₹25 L Horizon Realty NCDs (₹2.50 L int.) with tax risk.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Related-Party Loan vs Clean Advance',
          detail: 'Flags ₹12 L Kiran MedLogistics 0% loan (Clause 14 & Sec. 13(1)(c)) while keeping ₹12 L Siemens clean.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Combined ₹37 L Exposure & ₹47 L Corpus Shortfall',
          detail: 'Calculates ₹37.00 L exposure and ₹102 − ₹55 = ₹47.00 L Corpus earmarking gap.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'State ₹25 L NCDs, ₹12 L son’s firm loan, ₹37 L combined exposure, and ₹47 L Corpus/11(5) gap.',
        level2: 'Distinguish clean ₹55 L FDs/G-Secs & ₹12 L Siemens PO advance.',
        level3: 'Note June repayment cannot erase FY 2025–26 breach; mark Sec. 115BBI/MMR.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Investment Schedule, Loans Register, Corpus Bridge, and Toner Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'Horizon Realty Unlisted NCDs (EX-02)',
        description: '₹25.00 L @ 10% in relative-controlled private company (₹2.50 L int.)',
        recordedAmountLabel: '₹25.00 L Breach',
        vouchingResult: 'SEC. 11(5) / 13(1)(d) VIOLATION: Non-approved mode → special tax/MMR risk!',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Kiran MedLogistics Loan (EX-03)',
        description: 'Unsecured 0% loan to Managing Trustee’s son’s firm',
        recordedAmountLabel: '₹12.00 L Breach',
        vouchingResult: 'SEC. 13(1)(c) VIOLATION: Breaches Clause 14 & Sec. 13(2)(a)/13(3)!',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'Office Printer Toner Invoice (EX-06)',
        description: '2 laser toner cartridges paid via NEFT',
        recordedAmountLabel: '₹0.14 L Admin',
        vouchingResult: 'Clean comparator: Routine office expense.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — ₹37 L Non-Compliant Funds & ₹47 L Corpus Gap',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 4.',
        modelCondition: '₹25 L unlisted NCDs (brother-in-law) + ₹12 L 0% loan (son’s firm); Valid Corpus ₹102 L vs ₹55 L eligible modes.',
        modelCriteria: 'Deed Clauses 14/17, Sec. 11(5), 13(1)(c)/(d), 13(2)(a), 115BBI.',
        modelEffect: '₹37 L exposure & ₹47 L Corpus shortfall require full Form 10BB & SA 705 disclosure.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: '₹25.00 L Prohibited Unlisted NCDs (EX-02)',
      summary: 'Caught relative-controlled unlisted corporate debentures (₹2.50 L interest) violating Sec. 11(5) & 13(1)(d).',
      provingExhibitIds: ['s3-ex-02', 's3-ex-05'],
      standardReference: 'Sec. 11(5) & 13(1)(d)',
      detectionCalculationIds: ['s3-calc-01'],
      detectionDecisionIds: ['s3-dec-01'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: '₹12.00 L Related-Party 0% Loan & ₹47.00 L Corpus Gap (EX-03 & EX-04)',
      summary: 'Exposed Clause 14 / Sec. 13(1)(c) loan to Trustee’s son & computed ₹102 − ₹55 = ₹47.00 L Corpus shortfall.',
      provingExhibitIds: ['s3-ex-03', 's3-ex-04'],
      standardReference: 'Sec. 13(1)(c)/(3) & SA 550',
      detectionCalculationIds: ['s3-calc-02'],
      detectionDecisionIds: ['s3-dec-02', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Does lending trust funds to a Trustee’s son at 0% interest require reporting in Form 10BB even if repaid before the audit report is signed?',
      standardReference: 'Sec. 13(1)(c) & Form 10BB',
      suggestedAnswer:
        'Yes! Any use or lending of trust property/funds for the benefit of a specified person (Sec. 13(3)) during ANY part of the previous year violates Sec. 13(1)(c)/(2)(a) and must be disclosed in Form 10BB.',
    },
    {
      id: 's3-fu-02',
      question: 'Why must a charitable trust preserve its Corpus Fund in approved Sec. 11(5) modes separately from general revenue funds?',
      standardReference: 'Sec. 11(1)(d) & Sec. 11(5)',
      suggestedAnswer:
        'Statutory amendments require Corpus additions to be invested/deposited in specified Sec. 11(5) modes to retain exemption — tracking earmarking proves Corpus has not been depleted or illegally lent.',
    },
  ],
};
