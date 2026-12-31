import type { InterCaseDefinition } from '../types';
import { ENT_FIRM_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_FIRM_STAGE_1: InterCaseDefinition = {
  id: 'ent-firm-stage-1',
  clientId: 'ent-firm',
  caseCode: 'ENT-FIRM-S1',
  mode: 'inter',
  title: 'Stage 1: Partnership Deed, Partners’ Consent & Audit Basis',
  subtitle:
    'Deed Authorisation, Retired Partner Capital Misclassification, Missing Supplementary Deed & Sec. 44AB Tax Audit',
  auditType:
    'Partnership Firm Complete Audit (Stage 1 of 4) — Sahyadri Precision Components (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Partnership Deed, Sec. 69 & Sec. 44AB Scope',
      penaltyPoints: 3,
      summary:
        'Check constitutional validity of the Partnership Deed, impact of unexecuted partner admission/retirement changes, and when Tax Audit u/s 44AB becomes mandatory.',
      keyPoints: [
        'Deed & Supplementary Deed: Under the Indian Partnership Act, 1932 and Income-tax Sec. 40(b), partner rights, interest caps (here 12%), and remuneration require an executed deed. An incoming partner without a supplementary deed lacks deed interest/remuneration backing.',
        'Retired Partner Capital (Sec. 37): Once a partner retires (here Suresh Patil on 31 March 2025), his unpaid ₹40.00 L balance is a liability/loan u/s 37—NOT active Partner Capital.',
        'Sec. 44AB Tax Audit Threshold: The enhanced ₹10 Crore limit applies ONLY if cash receipts AND cash payments are ≤ 5%. Whenever cash exceeds 5% and turnover exceeds ₹1 Crore, Tax Audit (Form 3CB/3CD) is compulsory.',
      ],
      references: [
        'Indian Partnership Act, 1932 (Sec. 37, Sec. 63 & Sec. 69)',
        'Income-tax Act, 1961 Sec. 44AB(a) & Sec. 40(b)',
        'SA 210 (Agreeing the Terms of Audit Engagements)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Separate routine GST/Shop Act renewal (EX-06) from Deed, Retirement Memo, Balanced TB, Tax Rules, and Cash Receipts Email.',
        level2: 'Compare EX-02 (Suresh retired 31 Mar 2025; Vikram joined 01 Apr 2025 without deed) against EX-03 Capital table and EX-05 Cash Receipts.',
        level3: 'Flag EX-01 through EX-05 as key evidence. Leave EX-06 (GST & Shop Act renewal) unflagged.',
      },
      'risk-materiality': {
        level1: 'Divide Cash Receipts (₹40.00 L in EX-05) by Total Receipts (₹320.00 L) and check the 5% digital-exemption rule in EX-04.',
        level2: 'Cash Share = 40.00 / 320.00 × 100. Does 12.50% qualify for the ₹10 Crore exemption?',
        level3: 'Cash Receipts = 12.50% (> 5%), so Tax Audit u/s 44AB IS mandatory alongside the financial audit.',
      },
      testing: {
        level1: 'Identify Suresh Patil’s retired balance left inside Partners’ Capital in EX-03 and check Vikram’s missing supplementary deed.',
        level2: 'Suresh Patil retired on 31 Mar 2025 (EX-02), yet ₹40.00 L still sits inside EX-03 Partners’ Fixed Capital.',
        level3: 'Misclassified Retired Capital = ₹40.00 Lakhs; flag missing Supplementary Deed for Vikram Joshi and Sec. 44AB Tax Audit.',
      },
      confrontation: {
        level1: 'Evaluate Managing Partner Raghav’s claim that ₹3.20 Cr < ₹10 Cr exempts Tax Audit and Suresh’s exit stays "informal".',
        level2: 'Can a firm claim ₹10 Cr exemption with 12.50% cash receipts, or leave a retired partner inside Capital?',
        level3: 'Reject Raghav completely: mandate Form 3CB/3CD Tax Audit u/s 44AB, reclassify Suresh’s ₹40.00 L u/s 37, and require a Supplementary Deed.',
      },
      'written-report': {
        level1: 'Summarise Audit Basis (Partnership Deed + SA 210 + Mandatory Tax Audit u/s 44AB) and constitutional defects.',
        level2: 'State exact numbers: ₹320.00 L turnover, ₹40.00 L cash (12.50% > 5%), Suresh ₹40.00 L retired capital, and missing Vikram deed.',
        level3: 'Flag Stage 2 carry-over impacts: Suresh ₹40.00 L moves to 6% u/s 37 rules and Vikram ₹30.00 L lacks deed interest/remuneration clauses.',
      },
    },
  },

  briefing: {
    clientName: 'M/s Sahyadri Precision Components',
    entityProfile: 'Registered Partnership Firm · ₹320.00 L Turnover · Nashik (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Engagement Basis & Constitution',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Indian Partnership Act, 1932 (Sec. 37, 63 & 69)',
      'Registered Partnership Deed (01 April 2021) & SA 210',
      'Income-tax Act, 1961 — Sec. 44AB Tax Audit & Sec. 40(b)',
    ],
    background: [
      'You are starting Stage 1 of the 4-stage complete audit of M/s Sahyadri Precision Components (fictional Nashik partnership firm reporting ₹320.00 Lakhs turnover and ₹47.50 Lakhs draft net profit on a ₹672.50 Lakhs balanced Trial Balance).',
      'Managing Partner Raghav Deshpande wants a private financial audit ONLY, claiming ₹3.20 Crore turnover is exempt under the ₹10 Crore limit, while leaving retired partner Suresh Patil inside Capital and onboarding Vikram Joshi without amending the 2021 Deed.',
      'Examine EX-01 to EX-06 to lock the statutory audit basis, test Sec. 44AB applicability, uncover the retired partner capital misclassification, and establish carried-over evidence for Stage 2.',
    ],
    objectives: [
      'Verify Cash & Payment percentages against the Sec. 44AB ₹10 Crore digital-transaction condition.',
      'Identify Suresh Patil’s 31 March 2025 retirement and Vikram Joshi’s undocumented 01 April 2025 admission.',
      'Reject Managing Partner Raghav’s attempt to drop Tax Audit and hide Suresh’s retirement.',
      'Issue the Stage 1 Audit Basis & Deed Compliance Scope Memo carrying forward exact findings to Stage 2.',
    ],
    financialSnapshot: [
      { label: 'Draft TB Footing', value: '₹672.50 Lakhs', sublabel: 'Balanced (Dr. = Cr.)' },
      { label: 'Gross Turnover / Cash', value: '₹320.00 L / ₹40.00 L', sublabel: 'Check Sec. 44AB 5% Rule' },
      { label: 'Draft Capital Shown', value: '₹190.00 Lakhs', sublabel: 'Incl. ₹40 L Suresh & ₹30 L Vikram' },
      { label: 'Draft Net Profit', value: '₹47.50 Lakhs', sublabel: 'Pre-audit P&L (EX-03)' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "In partnership audits, everything hinges on the registered Deed and statutory tax triggers. Verify who actually remains a partner at year-end before testing a single rupee of interest or remuneration in Stage 2!"',
  },

  exhibits: ENT_FIRM_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Cash Receipts as a Percentage of Total Receipts (Sec. 44AB Test)',
      prompt:
        'Using EX-05, calculate Cash Receipts (₹40.00 Lakhs) as a percentage of Total Receipts (₹320.00 Lakhs) to test whether the ₹10.00 Crore digital-only Tax Audit exemption applies.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 12.50).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 12.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-04', 's1-ex-05'],
      solutionSteps:
        'Cash Receipts = ₹40.00 Lakhs ÷ Total Receipts ₹320.00 Lakhs = 12.50% (furthermore Cash Payments = 5.38%). Both exceed the 5.00% maximum cash cap under Sec. 44AB(a).',
      hints: {
        level1: 'Locate Cash Counter Receipts and Total Receipts in EX-05.',
        level2: 'Percentage = (Cash Receipts ÷ Total Receipts) × 100.',
        level3: '(40.00 ÷ 320.00) × 100 = 12.50%.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Retired Partner Capital Balance Misclassified Inside Partners’ Capital',
      prompt:
        'Cross-check EX-02 against EX-03 to determine the total rupee balance (in ₹ Lakhs) belonging to a retired partner still improperly presented inside Active Partners’ Fixed Capital.',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 40.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 40.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02', 's1-ex-03'],
      solutionSteps:
        'EX-02 reveals Suresh Patil retired effective 31 March 2025, yet EX-03 still carries his ₹40.00 Lakhs balance inside Partners’ Fixed Capital (₹190.00 L total) instead of Retired Partner’s Loan u/s 37.',
      hints: {
        level1: 'Find which partner retired on 31 March 2025 in EX-02 and read his Capital figure in EX-03.',
        level2: 'Suresh Patil retired on 31 March 2025; check his Fixed Capital component inside ₹190.00 L.',
        level3: 'Suresh Patil’s misclassified Capital balance = ₹40.00 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Determining Mandatory Tax Audit Scope u/s 44AB (EX-04 & EX-05)',
      context:
        'Turnover is ₹320.00 Lakhs (₹3.20 Crore). Cash receipts are ₹40.00 Lakhs (12.50%) and cash payments are 5.38%.',
      prompt: 'Is Income-tax Tax Audit u/s 44AB (Form 3CB/3CD) required for FY 2025–26?',
      options: [
        {
          id: 'opt-b',
          text: 'Yes — mandatory u/s 44AB: turnover > ₹1 Cr and cash receipts (12.50%) / payments (5.38%) exceed 5%.',
        },
        {
          id: 'opt-a',
          text: 'No — Tax Audit is optional because ₹3.20 Cr turnover stays below ₹10.00 Cr regardless of cash ratios.',
        },
        {
          id: 'opt-c',
          text: 'No — firms are exempt from Sec. 44AB once audited under their Registered Partnership Deed.',
        },
        {
          id: 'opt-d',
          text: 'Yes — Tax Audit is triggered solely because Suresh Patil retired last year, even if turnover were strictly under ₹1.00 Crore.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-04', 's1-ex-05'],
      weight: 1,
      standardReference: 'Income-tax Act, 1961 Sec. 44AB(a)',
      debriefExplanation:
        'Section 44AB(a) requires Tax Audit above ₹1.00 Crore turnover unless BOTH cash receipts and cash payments remain ≤ 5%. At 12.50% cash receipts and 5.38% cash payments, the ₹10.00 Crore enhanced limit is unavailable, so Tax Audit (Form 3CB/3CD) is compulsory.',
      hints: {
        level1: 'Check the two conditions needed for the ₹10 Crore limit in EX-04 Section 1.',
        level2: 'Compare 12.50% cash receipts and 5.38% cash payments against the 5% maximum cash ceiling.',
        level3: 'Select mandatory Tax Audit u/s 44AB because turnover > ₹1 Crore and cash ratios exceed 5%.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Constitution & Deed Compliance Defects (EX-01, EX-02 & EX-03)',
      context:
        'Review EX-01 (2021 Deed), EX-02 (Retirement/Admission Memo), and EX-03 (Trial Balance Capital ₹190.00 L).',
      prompt: 'Which diagnosis captures the constitution and deed-compliance breaches?',
      options: [
        {
          id: 'opt-a',
          text: 'Move Suresh’s ₹40 L to Loan u/s 37; Vikram’s ₹30 L lacks Supplementary Deed & RoF Form V.',
        },
        {
          id: 'opt-c',
          text: 'An internal two-line memo automatically amends the registered 2021 Deed for Vikram’s salary.',
        },
        {
          id: 'opt-b',
          text: 'Suresh’s ₹40 L stays in Capital until paid out; RoF filings apply only to private limited companies.',
        },
        {
          id: 'opt-d',
          text: 'The partnership firm stands automatically dissolved under Section 42 upon Suresh’s retirement, barring any FY 2025–26 audit.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-02', 's1-ex-03', 's1-ex-04'],
      weight: 1.5,
      standardReference: 'Indian Partnership Act, 1932 (Sec. 37, 63, 69) & Sec. 40(b)',
      debriefExplanation:
        '1) Suresh Patil ceased to be a partner on 31 March 2025—his ₹40.00 L is a debt/loan u/s 37, not active capital. 2) Vikram Joshi’s entry without an executed Supplementary Deed (and without RoF Form V notice) means Sec. 40(b) and the 2021 Deed grant him zero authorised interest or remuneration. This carries forward directly into Stage 2 testing!',
      hints: {
        level1: 'Check whether an informal memo replaces a Supplementary Deed and how Sec. 37 treats a retired partner’s unpaid capital.',
        level2: 'Remember what EX-04 says about Sec. 40(b) authorisation for an incoming partner without an amended deed.',
        level3: 'Select moving Suresh’s ₹40.00 L to Sec. 37 Loan and flagging Vikram’s missing Supplementary Deed / RoF Form V.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Managing Partner Raghav Demands Skipping Tax Audit & Retaining Suresh in Capital',
      context:
        'In EX-05, Managing Partner Raghav Deshpande instructs you to skip Form 3CB/3CD Tax Audit and keep retired partner Suresh Patil’s ₹40.00 L inside Capital on paper.',
      dialogue: [
        {
          speaker: 'Raghav Deshpande',
          role: 'Managing Partner',
          statement:
            'Our ₹3.20 Crore turnover is under ₹10 Crore, so drop Tax Audit completely! Also leave Suresh Patil’s ₹40.00 L inside Capital—his exit was an internal family matter.',
        },
      ],
      prompt: 'How must the auditor respond under SA 210, Partnership Act, and Sec. 44AB?',
      options: [
        {
          id: 'opt-d',
          text: 'Refuse both: add Form 3CB/3CD (12.50% > 5%), reclass Suresh u/s 37, require Vikram’s deed, or modify SA 210.',
        },
        {
          id: 'opt-a',
          text: 'Skip Tax Audit since management representation letters override cash receipt limits above ₹1.00 Crore.',
        },
        {
          id: 'opt-b',
          text: 'Keep Suresh in Capital if Vikram transfers ₹40.00 L personally into the firm bank before 30 June 2026.',
        },
        {
          id: 'opt-c',
          text: 'Upload Form 3CB/3CD silently to the tax portal while omitting all Tax Audit and retirement notes from the partners’ financial report.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s1-ex-02', 's1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'SA 210, Sec. 44AB & Partnership Act, 1932',
      debriefExplanation:
        'Management cannot impose an unlawful scope restriction (SA 210) that omits compulsory statutory Tax Audit u/s 44AB or misrepresents a retired partner’s liability as active equity capital.',
      hints: {
        level1: 'Can management waive mandatory Section 44AB Tax Audit when cash receipts equal 12.50%?',
        level2: 'Check SA 210 rules on management-imposed scope limitations and Sec. 37 status of Suresh Patil.',
        level3: 'Refuse both demands: expand engagement scope to cover Form 3CB/3CD Tax Audit and reclassify Suresh’s ₹40.00 L.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Memo — Partnership Deed, Consent & Audit Basis Determination',
      prompt:
        'Draft a concise Stage 1 Audit Planning & Scope Memo to Partner Engagement Partner Arvind Nair confirming: (1) Mandatory Tax Audit applicability u/s 44AB with exact calculations; (2) Constitutional/Deed breaches regarding Suresh Patil (₹40.00 L) and Vikram Joshi (₹30.00 L); and (3) Exact instructions carried forward into Stage 2 vouching.',
      guidanceNote:
        'Cite ₹320.00 L turnover, ₹40.00 L cash receipts (12.50% > 5% cap), 5.38% cash payments, Suresh Patil retired 31 March 2025 (₹40.00 L u/s 37 loan), missing Supplementary Deed / RoF Form V for Vikram Joshi, 12% deed interest cap, ₹20.00 L remuneration cap, and flags.',
      recommendedWords: '180–250 words',
      minWordCount: 120,
      modelAnswer: [
        'STAGE 1 AUDIT BASIS & CONSTITUTION MEMO — M/S SAHYADRI PRECISION COMPONENTS (FY 2025–26)',
        '1. Mandatory Tax Audit Basis (Sec. 44AB): Although Gross Turnover (₹320.00 L) is below ₹10.00 Cr, Cash Counter Receipts equal ₹40.00 L (12.50% of total receipts) and Cash Payments equal 5.38%—both breaching the 5.00% digital threshold. Form 3CB/3CD Tax Audit is compulsory alongside the financial audit; Managing Partner Raghav’s restriction request must be refused (SA 210).',
        '2. Constitution & Deed Breaches: (a) Suresh Patil retired on 31 March 2025 (EX-02), so his ₹40.00 L cannot stay in Partners’ Capital (EX-03)—it must be reclassified to Retired Partner’s Loan u/s 37 of the Partnership Act, 1932; (b) Vikram Joshi (admitted 01 Apr 2025, ₹30.00 L) has no Supplementary Deed or RoF Form V notice, barring deed interest/remuneration under Sec. 40(b).',
        '3. Carry-Forward to Stage 2: Test ₹28.50 L interest against Deed 12% (Raghav/Meera ₹60 L each) + 6% u/s 37 (Suresh ₹40 L) + 0% (Vikram ₹30 L), and test ₹24.00 L remuneration against Clause 9 ₹20.00 L cap & Sec. 40(b).',
      ],
      keyTerms: [
        { term: '12.50', aliases: ['40.00', '320.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '44AB', aliases: ['3CB', '3CD'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Suresh', aliases: ['Retired', 'Sec. 37'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'Supplementary Deed', aliases: ['Vikram', 'Form V'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '12', aliases: ['40(b)', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Sec. 44AB Tax Audit & Cash-Threshold Calculation',
          detail: 'Proves 12.50% cash receipts (and 5.38% cash payments) > 5% cap require Form 3CB/3CD Tax Audit.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Retired Partner & Unamended Deed Findings',
          detail: 'Flags Suresh Patil’s ₹40.00 L retired balance u/s 37 and Vikram Joshi’s missing Supplementary Deed / RoF Form V.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Refusal of Management Pushback & Stage 2 Instructions',
          detail: 'Refuses SA 210 scope restriction and carries forward 12% / 6% / 0% interest & ₹20 L remuneration rules + flags.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cover Tax Audit applicability (12.50% cash), Suresh’s retirement (₹40 L u/s 37), and Vikram’s missing Supplementary Deed.',
        level2: 'State exact percentages (12.50%, 5.38%) and numbers (₹320 L turnover, ₹40 L Suresh, ₹30 L Vikram).',
        level3: 'Include rejection of Raghav’s scope restriction under SA 210 and note how Stage 1 findings carry into Stage 2.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect the 2021 Deed, Retirement/Admission Memo, Trial Balance Capital, Cash Receipts, and GST distractor.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'Turnover Cash-Receipt Test (EX-04 & EX-05)',
        description: '₹40.00 L Cash Counter Receipts vs ₹320.00 L Total Receipts',
        recordedAmountLabel: '₹320.00 L Turnover',
        vouchingResult: 'TAX AUDIT EXCEPTION: 12.50% cash receipts (& 5.38% cash payouts) > 5% cap; Form 3CB/3CD Tax Audit u/s 44AB mandatory.',
        linkedExhibitId: 's1-ex-05',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Retired Partner Capital Classification (EX-02 & EX-03)',
        description: 'Suresh Patil (Retired 31 Mar 2025) ₹40.00 L Shown in Partners’ Fixed Capital',
        recordedAmountLabel: '₹40.00 L in Fixed Capital',
        vouchingResult: 'CONSTITUTION EXCEPTION: Retired on 31 Mar 2025—must move out of Capital to Retired Partner Loan u/s 37.',
        linkedExhibitId: 's1-ex-02',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'New Partner Admission Deed Check (EX-01 & EX-02)',
        description: 'Vikram Joshi Admitted 01 Apr 2025 (₹30.00 L) Without Supplementary Deed',
        recordedAmountLabel: '₹30.00 L in Fixed Capital',
        vouchingResult: 'DEED COMPLIANCE EXCEPTION: Zero Supplementary Deed or RoF Form V filing; Sec. 40(b) bars deed interest/remuneration.',
        linkedExhibitId: 's1-ex-01',
        hasException: true,
      },
      {
        id: 's1-smp-04',
        referenceCode: 'S1-04',
        area: 'GST Registration & Shop Act Renewal (EX-06)',
        description: 'Nashik Plant Statutory Licenses & ₹0.05 L Renewal Fee',
        recordedAmountLabel: '₹0.05 L Expense',
        vouchingResult: 'Clean comparator: GSTIN & Shop Act renewals verified cleanly without exception.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Carry-Over Finding — Suresh Patil Retired Capital & Missing Supplementary Deed',
        prompt: 'Record the Stage 1 constitution defect that changes Stage 2 interest & remuneration testing.',
        modelCondition: 'Suresh Patil retired 31 Mar 2025 (₹40.00 L left in Capital) and Vikram Joshi joined 01 Apr 2025 (₹30.00 L) with zero Supplementary Deed.',
        modelCriteria: 'Partnership Act Sec. 37 & Sec. 40(b) limit deed interest/remuneration strictly to active deed-authorised partners.',
        modelEffect: 'Reclassify Suresh’s ₹40.00 L (6% u/s 37 in Stage 2) and disallow deed interest on Vikram’s ₹30.00 L; enforce mandatory Sec. 44AB Tax Audit.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Retired Partner Capital Misclassification & Unamended Deed (EX-01, EX-02 & EX-03)',
      summary: 'Caught Suresh Patil’s ₹40.00 L retired capital sitting in Partners’ Capital and Vikram Joshi’s admission without a Supplementary Deed or RoF Form V.',
      provingExhibitIds: ['s1-ex-01', 's1-ex-02', 's1-ex-03'],
      standardReference: 'Partnership Act, 1932 (Sec. 37, 63, 69) & Sec. 40(b)',
      detectionCalculationIds: ['s1-calc-02'],
      detectionDecisionIds: ['s1-dec-02'],
      detectionSampleIds: ['s1-smp-02', 's1-smp-03'],
    },
    {
      id: 's1-iss-02',
      title: 'Mandatory Section 44AB Tax Audit & SA 210 Pushback (EX-04 & EX-05)',
      summary: 'Proved 12.50% cash receipts breach the 5% digital threshold, mandating Form 3CB/3CD Tax Audit despite Raghav’s objection.',
      provingExhibitIds: ['s1-ex-04', 's1-ex-05'],
      standardReference: 'Income-tax Act Sec. 44AB & SA 210',
      detectionCalculationIds: ['s1-calc-01'],
      detectionDecisionIds: ['s1-dec-01', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-01'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why does ₹320.00 Lakhs turnover still require compulsory Tax Audit u/s 44AB despite the ₹10 Crore limit?',
      standardReference: 'Income-tax Act Sec. 44AB(a) Proviso',
      suggestedAnswer:
        'The ₹10.00 Crore limit applies ONLY when aggregate cash receipts AND cash payments are each ≤ 5%. Here cash receipts equal ₹40.00 L / ₹320.00 L = 12.50% (and cash payouts 5.38%), disqualifying the higher limit and mandating Form 3CB/3CD Tax Audit.',
    },
    {
      id: 's1-fu-02',
      question: 'How does Stage 1’s discovery of Suresh Patil’s retirement and Vikram Joshi’s missing deed alter Stage 2 testing?',
      standardReference: 'Partnership Act Sec. 37 & Income-tax Sec. 40(b)',
      suggestedAnswer:
        'Suresh Patil’s ₹40.00 L ceases to earn active 12% Partnership Deed interest and shifts to 6% statutory interest u/s 37 (or profit-share option), while Vikram Joshi’s ₹30.00 L earns 0% interest because no executed Supplementary Deed authorises him.',
    },
  ],
};
