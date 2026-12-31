import type { InterCaseDefinition } from '../types';
import { ENT_BANK_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_BANK_STAGE_3: InterCaseDefinition = {
  id: 'ent-bank-stage-3',
  clientId: 'ent-bank',
  caseCode: 'ENT-BANK-S3',
  mode: 'inter',
  title: 'Stage 3: Advances, NPA Test & Restructured Account',
  subtitle:
    'CORE TWIST: *Aarya Textiles* (₹450 L Restructured) + *Sahyadri* (₹250 L CC) → GNPA ₹1,000 L (11.76%) · Addl. Prov. ₹105 L!',
  auditType:
    'Bank Branch Complete Audit (Stage 3 of 4) — Scheduled Commercial Bank Branch (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Restructuring Downgrades & Out-of-Order CC',
      penaltyPoints: 3,
      summary:
        'A distressed loan restructuring or a 31 March circular transfer does NOT magically turn a sick borrower "Standard" — RBI IRAC forces immediate Sub-Standard downgrade, unrealised interest reversal, and 15% secured provisioning!',
      keyPoints: [
        'CORE TWIST (EX-02): *Aarya Textiles* (₹450 L, Aug 2025 tenor stretch + FITL) → Sub-Standard NPA + ₹22 L int. rev. + ₹67.50 L (15%) provision!',
        'Out-of-Order CC (EX-03): *Sahyadri Cold Chain* (₹250 L, 118 DPD, ₹5 L circular credit) → Sub-Standard NPA + ₹14 L int. rev. + ₹37.50 L (15%) provision!',
        'Totals (EX-04): Revised GNPA = ₹300 + ₹700 = ₹1,000.00 L (11.76%!), Total Int. Rev. = ₹36 L, Total Addl. Prov. = ₹105.00 L!',
      ],
      references: [
        'RBI IRAC Master Circular — Restructuring & 90-DPD',
        '15% Secured Sub-Standard Provision',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹28.00 L housing loan (EX-06). Focus on *Aarya Textiles* (EX-02), *Sahyadri* (EX-03), and NPA Summary (EX-04).',
        level2: 'Spot ₹700 L newly downgraded NPAs → ₹1,000 L GNPA, ₹36 L int. rev., and ₹105 L addl. provision!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum Existing Flagged NPAs (₹300 L) + *Aarya* (₹450 L) + *Sahyadri* (₹250 L) in EX-04.',
        level2: '300.00 + 450.00 + 250.00.',
        level3: 'Total Revised Gross NPAs = 1000.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Multiply the newly downgraded secured NPAs (₹700.00 L) by 15% (or sum ₹67.50 + ₹37.50) in EX-04.',
        level2: '0.15 × 700.00 = 105.00 (same as 67.50 + 37.50).',
        level3: 'Total Additional Sub-Standard NPA Provision = 105.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a 31 March ₹5 L transfer from a sister entity stop a ₹250 L CC account with ₹14 L unpaid interest from becoming NPA?',
        level2: 'NO — circular/token credits insufficient to cover interest NEVER cure out-of-order status!',
        level3: 'Downgrade BOTH *Aarya* & *Sahyadri* (+₹700 L NPA), reverse ₹36 L interest & book ₹105 L provision!',
      },
      'written-report': {
        level1: 'Cite *Aarya* (₹450 L restructured), *Sahyadri* (₹250 L 118d CC) → Revised GNPA ₹1,000 L (11.76%).',
        level2: 'State ₹36 L unrealised interest reversal (₹22+₹14) & ₹105 L 15% provision (₹67.5+₹37.5).',
        level3: 'Note clean ₹28 L housing loan & carry total ₹143 L MOC hit into Stage 4!',
      },
    },
  },

  briefing: {
    clientName: 'Deccan Pragati Bank Ltd. — Shivaji Nagar Branch (0418)',
    entityProfile: 'Stage 3 — Advances Sample, NPA Divergence & Restructured Account (FY 2025–26)',
    roleTitle: 'Branch Audit Senior — Stage 3: Credit & IRAC Deep-Dive',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'RBI IRAC Master Circular — Restructuring & CC',
      '15% Secured Sub-Standard Provision',
      'SA 500 & Bank Audit Guidance Note',
    ],
    background: [
      'Pulling the two loan files flagged in Stage 1 confirms the core twist: *Aarya Textiles LLP* (₹450.00 L) underwent distressed restructuring on 18 August 2025 (36-month tenor stretch + ₹22 L funded unpaid interest) yet was kept "Standard" in CBS!',
      'Alongside it, *Sahyadri Cold Chain* (₹250.00 L CC) stayed out-of-order for 118 days with a ₹5.00 L circular 31 March transfer insufficient to cover ₹14.00 L unpaid interest.',
      'Downgrading BOTH explodes Gross NPAs from ₹300.00 L (3.53%) to ₹1,000.00 L (11.76%!) — triggering ₹36.00 L interest reversal + ₹105.00 L additional 15% Sub-Standard provision!',
    ],
    objectives: [
      'Compute Total Revised Gross NPAs = ₹1,000.00 L (₹300 + ₹450 + ₹250 L).',
      'Compute Total Additional Sub-Standard Provision (15%) = ₹105.00 L.',
      'Reverse ₹36.00 L unrealised interest (₹22 L + ₹14 L).',
      'Carry total MOC profit hit ₹143.00 L (₹2 + ₹36 + ₹105) into Stage 4.',
    ],
    financialSnapshot: [
      { label: 'Revised Gross NPAs', value: '₹1,000.00 L', sublabel: 'GNPA jumps 3.53% → 11.76%!' },
      { label: 'Interest Reversal', value: '₹36.00 Lakhs', sublabel: 'Aarya ₹22 + Sahyadri ₹14' },
      { label: 'Addl. 15% Provision', value: '₹105.00 Lakhs', sublabel: '₹67.50 + ₹37.50 L!' },
      { label: 'Stage 3 MOC Hit', value: '₹141.00 Lakhs', sublabel: 'Total w/ S2 = ₹143.00 L!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Vikram Gokhale: "A restructured account kept Standard + a ₹5 L March circular credit — textbook bank-branch audit gold! Lock that ₹143 L total MOC cleanly for Stage 4."',
  },

  exhibits: ENT_BANK_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Total Revised Gross NPAs (₹ Lakhs)',
      prompt:
        'Using EX-04, calculate Total Revised Gross NPAs (Existing Flagged NPAs ₹300.00 L + *Aarya Textiles* ₹450.00 L + *Sahyadri Cold Chain* ₹250.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 1000.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 1000.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-04'],
      solutionSteps:
        'Existing Flagged NPAs ₹300.00 L + *Aarya Textiles LLP* ₹450.00 L + *Sahyadri Cold Chain* ₹250.00 L = ₹1,000.00 Lakhs! (Revised Gross NPA % = 1,000 / 8,500 × 100 = 11.76%!)',
      hints: {
        level1: 'Sum all three borrower balances in EX-04.',
        level2: '300.00 + 450.00 + 250.00.',
        level3: 'Total Revised Gross NPAs = 1000.00 ₹ Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Total Additional Sub-Standard NPA Provision @ 15% (₹ Lakhs)',
      prompt:
        'Using EX-04, calculate the Total Additional Sub-Standard Provision at 15% secured rate on the ₹700.00 L newly downgraded NPAs (*Aarya* ₹450 L + *Sahyadri* ₹250 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 105.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 105.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-04'],
      solutionSteps:
        '*Aarya Textiles* (15% × ₹450 L = ₹67.50 L) + *Sahyadri Cold Chain* (15% × ₹250 L = ₹37.50 L) = ₹105.00 Lakhs! (Plus ₹36.00 L unrealised interest reversal = ₹141.00 L Stage 3 MOC hit!)',
      hints: {
        level1: 'Multiply ₹700.00 L by 15% (or sum ₹67.50 + ₹37.50).',
        level2: '700.00 × 0.15.',
        level3: 'Total Additional NPA Provision = 105.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: '*Aarya Textiles LLP* (₹450 L) — Restructured Kept "Standard" (EX-02)',
      context:
        'Loan received a 36-month tenor stretch and funded ₹22.00 L unpaid interest in August 2025 due to financial stress, yet CBS remained "Standard."',
      prompt: 'What IRAC classification & MOC entries are mandatory?',
      options: [
        {
          id: 'opt-b',
          text: 'Downgrade to Sub-Standard NPA (+₹450 L), reverse ₹22 L unrealised interest, and book 15% provision = ₹67.50 L.',
        },
        {
          id: 'opt-a',
          text: 'Keep the account "Standard" because the August 2025 restructuring reset days past due back to zero in CBS.',
        },
        {
          id: 'opt-c',
          text: 'Defer any NPA downgrade until the borrower defaults again under the revised 36-month stretched repayment schedule.',
        },
        {
          id: 'opt-d',
          text: 'Continue booking only the 0.40% Standard Asset general provision and recognise the ₹22.00 L funded interest as realised branch revenue pending year-end review.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'RBI IRAC — Restructuring Norms',
      debriefExplanation:
        'Resetting a stressed borrower’s EMI clock via restructuring does NOT cure credit distress — RBI IRAC requires immediate Sub-Standard downgrade unless covered by an explicit regulatory exemption!',
      hints: {
        level1: 'Does stretching tenor by 36 months and funding unpaid interest keep a stressed borrower "Standard"?',
        level2: 'NO — immediate downgrade to Sub-Standard + ₹22 L int. rev. + ₹67.50 L (15%) provision!',
        level3: 'Downgrade ₹450 L, reverse ₹22 L interest & provide ₹67.50 L.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: '*Sahyadri Cold Chain* (₹250 L CC) — Circular ₹5 L Credit (EX-03)',
      context:
        'Balance ₹250 L exceeds revised DP (₹198 L) with zero organic credits for 118 days — only a ₹5.00 L sister-company transfer on 31 March.',
      prompt: 'How must the branch auditor classify *Sahyadri Cold Chain*?',
      options: [
        {
          id: 'opt-a',
          text: 'Downgrade to Sub-Standard (+₹250 L) — ₹5 L cannot cover ₹14 L interest; reverse ₹14 L & book 15% prov (₹37.50 L).',
        },
        {
          id: 'opt-b',
          text: 'Treat as "Standard" because a ₹5.00 L transfer from a sister company was credited on 31 March 2026.',
        },
        {
          id: 'opt-c',
          text: 'Create a provision solely on the ₹52.00 L excess of the ledger balance over the revised ₹198.00 L drawing power.',
        },
        {
          id: 'opt-d',
          text: 'Keep the CC account Standard and defer classification until the delayed March stock statement is eventually submitted by the borrower in May 2026.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'RBI IRAC — Out-of-Order CC',
      debriefExplanation:
        'A CC account is "out of order" if credits over 90 days do not cover interest debited (₹5 L < ₹14 L!) or balance exceeds DP — circular year-end transfers never mask an NPA!',
      hints: {
        level1: 'Does ₹5.00 L circular credit on 31 March cover ₹14.00 L interest debited over 118 days?',
        level2: 'NO — out-of-order NPA! Downgrade ₹250 L, reverse ₹14 L & provide ₹37.50 L!',
        level3: 'Downgrade full ₹250 L balance, reverse ₹14 L interest & book 15% (₹37.50 L).',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Branch Credit Officer Calls Restructuring "Standard Support"',
      context:
        'Credit Officer claims *Aarya Textiles* "just needed breathing room" and objects to jumping Branch GNPA from 3.53% to 11.76%.',
      dialogue: [
        {
          speaker: 'Credit Officer',
          role: 'Shivaji Nagar Branch (0418)',
          statement:
            'We helped a local textile employer survive a rough year! If you downgrade ₹700 L, our GNPA jumps past 11% and HO freezes our lending powers.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-d',
          text: 'Hold firm on IRAC: downgrade ₹450 L & ₹250 L (GNPA ₹1,000 L = 11.76%), reverse ₹36 L interest, book ₹105 L prov in MOC.',
        },
        {
          id: 'opt-a',
          text: 'Downgrade only *Sahyadri Cold Chain* (₹250 L) and spare *Aarya Textiles* (₹450 L) to protect branch lending powers.',
        },
        {
          id: 'opt-b',
          text: 'Agree to a 5% compromise provision across both stressed loans (₹700 L) while leaving their CBS tags as "Standard."',
        },
        {
          id: 'opt-c',
          text: 'Leave CBS classification unchanged to avoid exceeding 11% GNPA and instead send an informal email summarizing the stress to Head Office credit desk.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'RBI IRAC Norms & Audit Independence',
      debriefExplanation:
        'Branch lending-power targets never override statutory NPA classification! Hiding ₹700 L of stressed loans simply delays losses and misleads bank stakeholders.',
      hints: {
        level1: 'Can a bank auditor negotiate a "5% compromise" on statutory RBI IRAC provisioning?',
        level2: 'NEVER — objective rules demand full downgrade, reversal & 15% provision!',
        level3: 'Downgrade full ₹700 L → GNPA ₹1,000 L (11.76%), ₹36 L rev. & ₹105 L provision.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Working Paper — *Aarya*, *Sahyadri* & ₹1,000 L GNPA',
      prompt:
        'Document Stage 3 findings: (1) Core Twist — *Aarya Textiles* (₹450 L restructured Aug 2025, FITL ₹22 L) downgraded → ₹67.50 L (15%) provision; (2) *Sahyadri Cold Chain* (₹250 L, 118d CC w/ ₹5 L circular credit) downgraded → ₹14 L int. rev. & ₹37.50 L (15%) provision; (3) Revised GNPA = ₹1,000.00 L (11.76%), total int. rev. ₹36 L, addl. prov. ₹105 L; and (4) Clean ₹28 L housing loan + `` refs.',
      guidanceNote:
        'Cite exact figures (₹450 L, ₹22 L, ₹67.50 L, ₹250 L, ₹14 L, ₹37.50 L, ₹1,000 L, 11.76%, ₹36 L, ₹105 L, ₹28 L).',
      recommendedWords: '150–220 words',
      minWordCount: 101,
      modelAnswer: [
        'STAGE 3 WORKING PAPER — ADVANCES, NPA DIVERGENCE & RESTRUCTURED ACCOUNT',
        '1. Core Twist — *Aarya Textiles LLP* (₹450.00 L, EX-02): Restructured 18 Aug 2025 (36-month stretch + ₹22.00 L funded unpaid interest) yet manually held "Standard." Downgraded to Sub-Standard NPA; reversed ₹22.00 L unrealised interest; provided 15% secured = ₹67.50 L.',
        '2. *Sahyadri Cold Chain* (₹250.00 L CC, EX-03): Out-of-order 118 days (DP ₹198 L; circular ₹5 L 31 Mar credit < ₹14 L interest). Downgraded to Sub-Standard; reversed ₹14.00 L interest; provided 15% = ₹37.50 L.',
        '3. Combined Divergence (EX-04): Revised GNPA jumps ₹300 → ₹1,000.00 L (3.53% → 11.76%!). Total interest reversal = ₹36.00 L (Interest Earned → ₹824 L); Total additional provision = ₹105.00 L (Stage 3 MOC = ₹141.00 L). Clean comparator: ₹28.00 L zero-DPD housing loan verified.',
        '4. Stage 4 Carry-Over: Total MOC profit cut = ₹143.00 L (₹2 S2 + ₹141 S3) → Adjusted Profit ₹127.00 L!',
      ],
      keyTerms: [
        { term: '1000.00', aliases: ['1,000', '11.76', 'Aarya'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '105.00', aliases: ['67.50', '37.50', '15%'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '36.00', aliases: ['22.00', '14.00', 'Sahyadri'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['28.00', '143.00', 'IRAC'], rubricPointId: 'r-01', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: '*Aarya* Restructuring Downgrade',
          detail: 'Downgrades ₹450 L, reverses ₹22 L interest & books ₹67.50 L (15%).',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: '*Sahyadri* Out-of-Order CC',
          detail: 'Rejects ₹5 L circular credit; downgrades ₹250 L, ₹14 L rev. & ₹37.50 L prov.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: '₹1,000 L GNPA, ₹105 L Prov. & Clean Loan',
          detail: 'Reconciles 11.76% GNPA, ₹105 L addl. prov. & cites ₹28 L housing loan.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Lead with *Aarya* (₹450 L restructured, ₹22 L rev., ₹67.50 L) & *Sahyadri* (₹250 L, ₹14 L, ₹37.50 L).',
        level2: 'Sum Revised GNPA ₹1,000 L (11.76%), ₹36 L interest reversal & ₹105 L provision.',
        level3: 'Mention clean ₹28 L housing loan & total ₹143 L MOC hit ``.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect *Aarya Textiles* Deed, *Sahyadri* CC Statement, and Staff Housing Loan.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'Aarya Textiles LLP (EX-02)',
        description: '₹450 L loan restructured Aug 2025, kept Standard',
        recordedAmountLabel: '₹22 L + ₹67.5 L',
        vouchingResult: 'CORE TWIST: Downgrade Sub-Std + ₹22 L rev. + 15% (₹67.5 L)!',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Sahyadri Cold Chain (EX-03)',
        description: '₹250 L CC out-of-order 118d w/ ₹5 L circular credit',
        recordedAmountLabel: '₹14 L + ₹37.5 L',
        vouchingResult: 'NPA DIVERGENCE: Downgrade Sub-Std + ₹14 L rev. + ₹37.5 L!',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'Staff Housing Loan (EX-06)',
        description: 'Secured zero-DPD performing home loan',
        recordedAmountLabel: '₹28.00 L Valid',
        vouchingResult: 'Clean comparator: CERSAI & salary EMI debit intact.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — ₹700 L NPA Divergence (₹141 L Stage 3 MOC)',
        prompt: 'Record Condition, Criteria & Effect feeding Stage 4.',
        modelCondition: 'Aarya (₹450 L restructured) & Sahyadri (₹250 L 118d CC) held Standard in CBS.',
        modelCriteria: 'RBI IRAC Master Circular — Restructuring, CC & 15% Provision.',
        modelEffect: 'GNPA ₹300 → ₹1,000 L (11.76%); ₹36 L int. rev. + ₹105 L prov. = ₹141 L MOC!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: 'Core Twist: *Aarya Textiles* Restructured Kept Standard',
      summary: 'Downgraded ₹450 L restructured loan with ₹22 L interest reversal & ₹67.50 L provision.',
      provingExhibitIds: ['s3-ex-02', 's3-ex-05'],
      standardReference: 'RBI IRAC Restructuring Rules',
      detectionCalculationIds: ['s3-calc-01'],
      detectionDecisionIds: ['s3-dec-01', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: '*Sahyadri* Out-of-Order CC & ₹105 L Addl. Provision',
      summary: 'Rejected ₹5 L circular credit; pushed GNPA to ₹1,000 L (11.76%) & ₹105 L addl. provision.',
      provingExhibitIds: ['s3-ex-03', 's3-ex-04'],
      standardReference: 'RBI IRAC Out-of-Order CC',
      detectionCalculationIds: ['s3-calc-02'],
      detectionDecisionIds: ['s3-dec-02'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why must ₹22.00 L of funded unpaid interest (FITL) on *Aarya Textiles* NOT be recognised as branch income?',
      standardReference: 'RBI IRAC — Income Recognition',
      suggestedAnswer:
        'Unrealised interest on an NPA or distressed restructured account cannot be booked as income on accrual basis — only actual cash recovery may be credited.',
    },
    {
      id: 's3-fu-02',
      question: 'What distinguishes genuine organic repayment from circular year-end window dressing in a Cash Credit account?',
      standardReference: 'RBI IRAC & SA 240',
      suggestedAnswer:
        'Genuine repayments arise from operating business collections matched to sales and stock movement; circular transfers originate from sister/related entities on 30–31 March solely to mask 90-DPD arrears.',
    },
  ],
};
