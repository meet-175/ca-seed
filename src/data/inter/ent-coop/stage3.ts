import type { InterCaseDefinition } from '../types';
import { ENT_COOP_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_COOP_STAGE_3: InterCaseDefinition = {
  id: 'ent-coop-stage-3',
  clientId: 'ent-coop',
  caseCode: 'ENT-COOP-S3',
  mode: 'inter',
  title: 'Stage 3: Investments, Statutory Reserves & Share Capital Limits',
  subtitle:
    '₹15 L Related-Party Debentures · Vice-Chair ₹24 L Shares (₹4 L Over Cap!) · Mandatory ₹2.00 L Reserve vs Illegal 18% Dividend',
  auditType:
    'Co-operative Society (State) Complete Audit (Stage 3 of 4) — Kaveri Krishi & Gramin Co-op Credit Society Ltd. (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Permitted Investments, Share Cap & 25% Reserve',
      penaltyPoints: 3,
      summary:
        'Depositor protection drives three hard rules: keep investments in permitted institutions, cap individual shareholding to preserve democratic control, and lock 25% of true Net Profit into Statutory Reserve BEFORE declaring any dividend!',
      keyPoints: [
        'Unauthorized Investment (EX-02): ₹15.00 L in unlisted debentures of Chairman’s brother-in-law’s firm (Deccan Agro Pvt. Ltd.)!',
        'Excess Shareholding (EX-03): Vice-Chair holds ₹24.00 L (24.00%) − ₹20.00 L (20% cap) = ₹4.00 L OVER limit!',
        'Statutory Reserve (EX-04): 25% × ₹8.00 L Adjusted Profit = ₹2.00 L mandatory transfer (Reserve ₹40 → ₹42 L; max remaining profit = ₹6.00 L — 18% dividend is impossible!).',
      ],
      references: [
        'Bye-Laws 9, 22, 26 & State Co-op Act (Investments, Share Cap, Reserve)',
        'SA 550 Related Parties & Registrar Special Report Criteria',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore Smt. Lakshmi Devi’s passbook (EX-06). Focus on Investments (EX-02), Share Ledger (EX-03), and Reserve/Dividend Proposal (EX-04).',
        level2: 'Spot ₹15 L Deccan Agro related-party link, ₹24 L Vice-Chair holding (₹4 L over), and ₹0 reserve transfer!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract the 20% individual shareholding ceiling (₹20.00 L) from Vice-Chair’s holding (₹24.00 L).',
        level2: '24.00 − 20.00.',
        level3: 'Excess Shareholding Held by Vice-Chairman = 4.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Multiply 25% by Stage 2’s Adjusted Net Profit (₹8.00 L) — NOT Draft Profit (₹30.00 L)!',
        level2: '0.25 × 8.00.',
        level3: 'Mandatory 25% Statutory Reserve Fund Transfer = 2.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does already having ₹40.00 L in Opening Reserve waive the annual 25% transfer from FY 2025–26 profit?',
        level2: 'Check EX-05: NO! Every profitable year MUST transfer 25% before dividend — and 18% (₹18 L) exceeds ₹6.00 L true surplus!',
        level3: 'Reject the 18% dividend, require ₹2.00 L Reserve transfer (leaving max ₹6.00 L), and escalate ₹15 L debentures + ₹4 L share breach.',
      },
      'written-report': {
        level1: 'Cite ₹65 L permitted vs ₹15 L unauthorized Deccan Agro NCDs, ₹24 L shares (₹4 L excess), ₹2.00 L reserve transfer & ₹6.00 L max surplus.',
        level2: 'Note clean ₹0.25 L ordinary member passbook and mark State Act caps.',
        level3: 'Carry Adjusted BS (₹432.00 L) into Stage 4’s Grade C downgrade & Special Report to the Registrar!',
      },
    },
  },

  briefing: {
    clientName: 'Kaveri Krishi & Gramin Co-op Credit Society Ltd.',
    entityProfile: 'Stage 3 — Investments, Share Capital Ceilings & Statutory Reserve Audit (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Capital, Reserves & Investment Compliance',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'State Co-op Act — Permitted Investments, Share Cap & 25% Reserve',
      'Bye-Laws 9, 22 & 26 + SA 550 Related Parties',
      'Special Report Escalation Criteria',
    ],
    background: [
      'With Stage 2’s Adjusted Net Profit cut to ₹8.00 Lakhs, you now verify the ₹80.00 L Investment Portfolio, ₹100.00 L Share Ledger, and the Secretary’s 18% (₹18.00 L) dividend proposal.',
      'All three areas fail statutory compliance: ₹15.00 L sits in unlisted debentures of Deccan Agro Pvt. Ltd. (Chairman’s brother-in-law’s firm!), Vice-Chairman Smt. Meera Kulkarni holds ₹24.00 L (₹4.00 L OVER the 20% ceiling!), and management skipped the mandatory ₹2.00 L (25%) Statutory Reserve transfer to propose an illegal ₹18.00 L dividend!',
      'Quantify the breaches, lock Reserve Fund at ₹42.00 L (Unappropriated Profit ₹6.00 L), and carry everything into Stage 4’s Special Report.',
    ],
    objectives: [
      'Segregate ₹65.00 L permitted DCCB/G-Secs from ₹15.00 L unauthorized related-party debentures.',
      'Quantify Vice-Chairman’s excess shareholding = ₹4.00 Lakhs (24.00% vs 20.00%).',
      'Compute Mandatory 25% Statutory Reserve Transfer = ₹2.00 Lakhs (leaving ₹6.00 L max).',
      'Reject the unlawful 18% dividend proposal & carry ₹432.00 L BS into Stage 4.',
    ],
    financialSnapshot: [
      { label: 'Unauthorized NCDs', value: '₹15.00 Lakhs', sublabel: 'Deccan Agro (related party!)' },
      { label: 'Excess Shareholding', value: '₹4.00 Lakhs', sublabel: 'Vice-Chair ₹24 L vs ₹20 L' },
      { label: '25% Reserve Transfer', value: '₹2.00 Lakhs', sublabel: '25% × ₹8.00 L Adj. Profit' },
      { label: 'Max Surplus Left', value: '₹6.00 Lakhs', sublabel: '18% (₹18 L) ILLEGAL!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Raghavendra Iyer: "The governance pattern is unmistakable: Chairman self-dealt loans, his brother-in-law got ₹15 L of depositor cash, and the Vice-Chair exceeded the share cap. Stage 4’s Special Report is now mandatory."',
  },

  exhibits: ENT_COOP_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Excess Shareholding Held by Vice-Chairman Over 20% Cap (₹ Lakhs)',
      prompt:
        'Using EX-03, calculate the rupee amount by which Vice-Chairman Smt. Meera Kulkarni’s shareholding (₹24.00 L) exceeds Bye-Law 9’s 20% ceiling (₹20.00 L on ₹100.00 L total capital).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 4.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 4.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-03'],
      solutionSteps:
        'Vice-Chairman Holding ₹24.00 L (24.00%) − Permitted 20% Ceiling ₹20.00 L (0.20 × ₹100.00 L) = ₹4.00 Lakhs excess shareholding requiring immediate divestment/refund!',
      hints: {
        level1: 'Subtract ₹20.00 L from ₹24.00 L.',
        level2: '24.00 − 20.00.',
        level3: 'Excess Shareholding = 4.00 ₹ Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Mandatory 25% Statutory Reserve Fund Transfer (₹ Lakhs)',
      prompt:
        'Using Stage 2’s Adjusted Net Profit (₹8.00 L) and EX-04, compute the mandatory annual 25% transfer to the Statutory Reserve Fund in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 2.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 2.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-04'],
      solutionSteps:
        'Adjusted Net Profit ₹8.00 L × 25% (Bye-Law 22) = ₹2.00 Lakhs! Statutory Reserve rises ₹40.00 → ₹42.00 L, leaving Unappropriated Profit = ₹8.00 − ₹2.00 = ₹6.00 Lakhs (total equity unchanged!).',
      hints: {
        level1: 'Use Adjusted Net Profit (₹8.00 L), NOT Draft Profit (₹30.00 L).',
        level2: '0.25 × 8.00.',
        level3: 'Mandatory Statutory Reserve Transfer = 2.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: '₹15.00 L Unlisted Debentures of Deccan Agro Pvt. Ltd. (EX-02)',
      context:
        '₹15.00 L of depositor funds are invested in 11% unlisted corporate debentures where the Chairman’s brother-in-law is a Director — with zero Registrar approval.',
      prompt: 'What audit action and classification are required?',
      options: [
        {
          id: 'opt-b',
          text: 'Disclose separately as unauthorized RPT (Bye-Law 26); plan exit & include in Special Report.',
        },
        {
          id: 'opt-a',
          text: 'Combine all ₹80.00 L together on one Balance Sheet line labelled "Approved Investments."',
        },
        {
          id: 'opt-c',
          text: 'Approve the NCDs because the Chairman did not personally sign the debenture certificate.',
        },
        {
          id: 'opt-d',
          text: 'Write off the entire ₹15.00 L debenture investment immediately to zero even though Deccan Agro Pvt. Ltd. remains solvent.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Bye-Law 26, SA 550 & Permitted Investments',
      debriefExplanation:
        'Unauthorized private debentures of a related party threaten depositor safety — segregate from ₹65.00 L permitted investments, flag in the Special Report, and monitor recoverability pending divestment.',
      hints: {
        level1: 'Are unlisted private company NCDs permitted under Bye-Law 26?',
        level2: 'Note the Chairman’s brother-in-law directorship (SA 550 related-party link!).',
        level3: 'Disclose ₹15.00 L separately as unauthorized related-party investment & escalate to Registrar.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: 'Vice-Chairman’s ₹24.00 L Holding & Zero-Reserve 18% Dividend Proposal (EX-03/04)',
      context:
        'Vice-Chairman holds ₹24.00 L (24.00% vs 20% cap), and the Secretary wants 18% dividend (₹18.00 L) with ₹0 Reserve transfer because "opening Reserve is already ₹40.00 L."',
      prompt: 'How must the auditor rule on both matters?',
      options: [
        {
          id: 'opt-c',
          text: 'Flag ₹4 L excess; reject 18% div — move ₹2 L (25%) to Reserve (₹42 L), capping surplus at ₹6 L.',
        },
        {
          id: 'opt-a',
          text: 'Waive this year’s 25% transfer because Opening Reserve of ₹40 L looks large enough.',
        },
        {
          id: 'opt-b',
          text: 'Approve the 18% dividend payout by borrowing ₹12.00 L from Member Term Deposits and lowering cash liquidity.',
        },
        {
          id: 'opt-d',
          text: 'Ignore the Vice-Chairman’s ₹4.00 L excess shareholding simply because each member holds only one vote at the AGM under co-operative principles.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Bye-Laws 9 & 22 / State Co-op Act',
      debriefExplanation:
        'Annual 25% Reserve Fund transfer is mandatory every profitable year regardless of opening balance, dividends cannot exceed true surplus (₹6.00 L after reserve!), and ₹4.00 L excess shareholding breaches democratic ownership caps.',
      hints: {
        level1: 'Does Opening Reserve ₹40 L waive this year’s 25% transfer?',
        level2: 'Remember Adjusted Profit = ₹8.00 L − ₹2.00 L Reserve = ₹6.00 L max (NOT ₹18.00 L!).',
        level3: 'Flag ₹4.00 L excess shares, mandate ₹2.00 L Reserve transfer & reject the 18% dividend.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Vice-Chair Claims "11% Deccan Agro Beats 7% DCCB FDs!"',
      context:
        'Vice-Chairman Smt. Meera Kulkarni defends Deccan Agro debentures as "smart yield management" and threatens angry members if dividend falls below 18%.',
      dialogue: [
        {
          speaker: 'Smt. Meera Kulkarni',
          role: 'Vice-Chairman, Managing Committee',
          statement:
            'We earned 11% instead of 7% from DCCB! Members expect 18% dividend — cutting to 6% will cause a revolt at the AGM!',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-a',
          text: 'Safety beats yield: RPT NCDs breach Bye-Law 26, and 18% raids deposits — disclose true ₹6 L surplus at AGM.',
        },
        {
          id: 'opt-b',
          text: 'Allow a 12% dividend payout as a practical middle-ground compromise for members.',
        },
        {
          id: 'opt-c',
          text: 'Endorse Deccan Agro debentures provided a local broker issues a private credit rating letter confirming interest payments.',
        },
        {
          id: 'opt-d',
          text: 'Drop the ₹4.00 L Vice-Chairman shareholding cap breach from the final report to reduce tension at the upcoming AGM and preserve harmony.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-03', 's3-ex-04'],
      weight: 1.25,
      standardReference: 'SA 250 / Co-op Fiduciary Duty & Bye-Law 22/26',
      debriefExplanation:
        'Paying dividends above ₹6.00 L true surplus literally pays members out of depositors’ money! An auditor never compromises statutory safety limits to appease AGM expectations.',
      hints: {
        level1: 'Where would ₹12 L extra cash come from if 18% (₹18 L) dividend is paid on ₹6 L surplus?',
        level2: 'Check Bye-Law 26: private related-party NCDs are prohibited regardless of yield.',
        level3: 'Refuse compromise — uphold Bye-Law 26, ₹2 L Reserve transfer & truthful ₹6 L AGM cap.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Working Paper — Unauthorized Debentures, Share Cap & ₹2.00 L Reserve',
      prompt:
        'Document all Stage 3 findings: (1) ₹65.00 L permitted DCCB/G-Secs vs ₹15.00 L unauthorized Deccan Agro related-party debentures; (2) Vice-Chairman’s ₹24.00 L holding (24.00%) breaching 20% cap (₹20.00 L) by ₹4.00 L; (3) Mandatory 25% Statutory Reserve transfer = ₹2.00 L (Reserve ₹40 → ₹42 L; Unappropriated Profit = ₹6.00 L) rejecting illegal 18% dividend; and (4) Stage 4 Special Report & Grade C handoff.',
      guidanceNote:
        'Cite exact figures (₹65 L, ₹15 L, ₹24 L, ₹20 L, ₹4 L, ₹8 L, ₹2 L, ₹42 L, ₹6 L, ₹18 L), clean ₹0.25 L passbook, and tags.',
      recommendedWords: '150–220 words',
      minWordCount: 103,
      modelAnswer: [
        'STAGE 3 WORKING PAPER — INVESTMENTS, SHARE CAPITAL & STATUTORY RESERVE',
        '1. Investment Compliance (EX-02): Verified ₹65.00 L permitted holdings (DCCB FDs ₹45 L + G-Secs ₹20 L). Flagged ₹15.00 L unlisted 11% debentures of Deccan Agro Pvt. Ltd. (Chairman’s brother-in-law is Director!) as UNAUTHORIZED under Bye-Law 26 — mark for exit & Special Report.',
        '2. Shareholding Ceiling (EX-03): Vice-Chairman Smt. Meera Kulkarni holds ₹24.00 L (24.00%) vs 20% cap (₹20.00 L) → ₹4.00 L EXCESS holding requiring divestment/refund. Clean comparator: ordinary member passbook (₹0.25 L).',
        '3. Statutory Reserve & Dividend (EX-04): Rejected ₹0 reserve & 18% (₹18.00 L) dividend proposal. Mandatory transfer = 25% × ₹8.00 L Adjusted Profit = ₹2.00 L (Reserve ₹40.00 → ₹42.00 L), leaving max ₹6.00 L unappropriated surplus.',
        '4. Stage 4 Carry-Over: Final Adjusted BS = ₹432.00 L; downgrade Grade A → Grade C & draft Special Report to Registrar.',
      ],
      keyTerms: [
        { term: '15.00', aliases: ['Deccan Agro', '65.00', 'unauthorized'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '4.00', aliases: ['24.00', '20.00', 'Meera'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '2.00', aliases: ['42.00', '6.00', 'Reserve'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'Grade C', aliases: ['Special Report', 'VERIFY', '432.00'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Investment Segregation & Related-Party Flag',
          detail: 'Separates ₹65 L permitted from ₹15 L unauthorized Deccan Agro NCDs (brother-in-law link).',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Shareholding Breach & 25% Reserve Transfer',
          detail: 'Quantifies ₹4 L excess shares, ₹2 L Reserve transfer (→ ₹42 L) & rejects 18% dividend.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Clean Sample & Stage 4 Link',
          detail: 'Notes clean ₹0.25 L passbook, cites & hands ₹432 L BS to Stage 4 Special Report.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cite ₹15 L unauthorized NCDs, ₹4 L excess Vice-Chair shares & ₹2 L Reserve transfer (max ₹6 L left).',
        level2: 'Mention ₹65 L permitted holdings & clean ₹0.25 L ordinary member passbook.',
        level3: 'Hand off Adjusted BS (₹432.00 L) to Stage 4’s Grade C downgrade & Special Report.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Investment Register, Share Ledger, Appropriation Proposal, and Member Passbook.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'Deccan Agro NCDs (EX-02)',
        description: '₹15.00 L unlisted corporate debentures linked to Chairman’s brother-in-law',
        recordedAmountLabel: '₹15.00 L Breach',
        vouchingResult: 'BYE-LAW 26 VIOLATION: Unauthorized related-party investment — Special Report item!',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Vice-Chair Shares & Reserve (EX-03/04)',
        description: '₹24 L shares vs ₹20 L cap + ₹0 reserve transfer & 18% dividend',
        recordedAmountLabel: '₹4 L + ₹2 L Breaches',
        vouchingResult: 'EXCEPTION: Refund ₹4 L excess shares; transfer ₹2 L to Reserve (max ₹6 L surplus)!',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'Ordinary Member Passbook (EX-06)',
        description: 'Smt. Lakshmi Devi — 250 shares (₹0.25 L = 0.25%)',
        recordedAmountLabel: '₹0.25 L Valid',
        vouchingResult: 'Clean comparator: Well within 20% individual shareholding limit.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — ₹15 L NCDs, ₹4 L Share Breach & ₹2 L Reserve Mandate',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 4.',
        modelCondition: '₹15 L related-party NCDs; Vice-Chair at ₹24 L (₹4 L excess); ₹0 reserve / 18% dividend proposed.',
        modelCriteria: 'Bye-Laws 9, 22, 26 & State Co-op Act.',
        modelEffect: 'Reserve → ₹42 L, surplus → ₹6 L; Grade C downgrade & Stage 4 Special Report mandatory.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: '₹15.00 L Unauthorized Related-Party Investment (Deccan Agro)',
      summary: 'Separated ₹65 L permitted DCCB/G-Secs from ₹15 L prohibited debentures tied to Chairman’s brother-in-law.',
      provingExhibitIds: ['s3-ex-02', 's3-ex-05'],
      standardReference: 'Bye-Law 26 & SA 550',
      detectionDecisionIds: ['s3-dec-01', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: '₹4.00 L Excess Shareholding & ₹2.00 L Mandatory Reserve Transfer',
      summary: 'Flagged Vice-Chair at 24.00%, transferred ₹2 L to Reserve (→ ₹42 L) & blocked illegal 18% dividend.',
      provingExhibitIds: ['s3-ex-03', 's3-ex-04'],
      standardReference: 'Bye-Laws 9 & 22',
      detectionCalculationIds: ['s3-calc-01', 's3-calc-02'],
      detectionDecisionIds: ['s3-dec-02'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why must a Co-operative Society transfer 25% of Net Profit to Statutory Reserve Fund even when its Opening Reserve is already ₹40.00 Lakhs?',
      standardReference: 'State Co-operative Societies Act',
      suggestedAnswer:
        'The statutory reserve appropriation is a mandatory annual charge on profitable years (until any specified statutory cap is formally reached/exempted by the Registrar) — protecting depositor solvency against future loan losses.',
    },
    {
      id: 's3-fu-02',
      question: 'What happens if a society declares an 18% dividend (₹18.00 L) when Adjusted Profit after Reserve Transfer is only ₹6.00 Lakhs?',
      standardReference: 'Bye-Law 22 & State Act',
      suggestedAnswer:
        'The excess ₹12.00 L constitutes an unlawful dividend out of capital/depositors’ money, violating statutory solvency rules and exposing the Managing Committee to personal surcharge/recovery proceedings under the State Act.',
    },
  ],
};
