import type { InterCaseDefinition } from '../types';
import { ENT_SCHOOL_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_SCHOOL_STAGE_2: InterCaseDefinition = {
  id: 'ent-school-stage-2',
  clientId: 'ent-school',
  caseCode: 'ENT-SCHOOL-S2',
  mode: 'inter',
  title: 'Stage 2: Vouch Fee Receipts in Sequence & Payroll',
  subtitle:
    '₹24 L Advance Fees Twist (Fee Income ₹154 L), ₹4 L Capitation Slips & ₹6 L Spouse Payroll (Verified ₹102 L)',
  auditType:
    'Educational Institution Complete Audit (Stage 2 of 4) — Nalanda Horizon Public School (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Advance Fees, Capitation & Payroll',
      penaltyPoints: 3,
      summary:
        'Test ERP fee receipts sequentially for academic-year cut-off and capitation clues, and verify staff payroll against biometric logs and Trust Deed limits.',
      keyPoints: [
        'Advance Fees Core Twist (RCP-1601..1840): ₹24.00 L of FY 2026–27 Term-1 fees MUST be deferred to Current Liability → True FY 2025–26 Fee Income = ₹154.00 L (NOT ₹178.00 L)!',
        'Capitation Risk (RCP-1412..1415): ₹4.00 L cash "Admission Development Donations" violate CBSE / State capitation bans — must be flagged for regulatory/refund disclosure.',
        'Payroll Disallowance (Sec. 13(1)(c)): ₹6.00 L spouse retainer (zero attendance, single signature) reclassified to Recoverable from Trustee → Verified Payroll = ₹102.00 L (Post-S2 Surplus = ₹34.00 L!).',
      ],
      references: [
        'AS 9 / Accrual Cut-Off & CBSE Capitation Ban',
        'Income-tax Act Sec. 13(1)(c)/(3) & Stage 1 Triggers',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the exam-booklet printing invoice (EX-06). Focus on Stage 1 carry-over (EX-01), Fee Sequence Register (EX-02), Payroll Audit (EX-03), and Trustee Email (EX-04).',
        level2: 'Check RCP-1601..1840 (₹24 L advance Term-1) AND RCP-1412..1415 (₹4 L cash capitation) in EX-02!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract the ₹24.00 L FY 2026–27 Advance Fees (RCP-1601..1840) from Draft Fee Income (₹178.00 L).',
        level2: '178.00 − 24.00.',
        level3: 'Adjusted FY 2025–26 Fee Income = ₹154.00 Lakhs.',
      },
      testing: {
        level1: 'Subtract Mrs. Sunita Deshpande’s ₹6.00 L unverified retainer (EX-03) from Draft Staff Payroll (₹108.00 L).',
        level2: '108.00 − 6.00.',
        level3: 'Verified Charitable Staff Payroll = ₹102.00 Lakhs.',
      },
      confrontation: {
        level1: 'Can a school inflate FY 2025–26 income with next year’s Term-1 fees or claim home-talk "advisory" as ₹6 L charitable payroll?',
        level2: 'Note what happens to the Stage 4 85% Application Test if ₹24 L stays wrongly inside Income!',
        level3: 'Defer ₹24.00 L to Current Liability, reclassify ₹6.00 L to Recoverable from Trustee, and flag ₹4.00 L Capitation slips.',
      },
      'written-report': {
        level1: 'Reconcile Fee Income (₹178 → ₹154 L), Advance Liability (₹24 L), Capitation (₹4 L), Payroll (₹108 → ₹102 L), and Post-S2 Surplus (₹34.00 L).',
        level2: 'Explain why deferring ₹24 L also lowers the Stage 4 85% Application denominator!',
        level3: 'Cite Trust Deed Clauses 9/12, Sec. 13(1)(c), and CBSE capitation ban with.',
      },
    },
  },

  briefing: {
    clientName: 'Nalanda Horizon Public School (Vidya Vikas Trust)',
    entityProfile: 'Public Charitable Educational Trust · Stage 1 Carry-Over Applied · Pune (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Fee Sequence & Payroll Vouching',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Sequential Fee-Receipt Cut-Off (AS 9 / Accrual Concept)',
      'CBSE / State Capitation Fee Prohibition',
      'Trust Deed Clauses 9/12 & Sec. 13(1)(c)/(3)',
    ],
    background: [
      'Acting on Stage 1’s EX-04 circular and EX-03 spouse-retainer alert, you vouch all 840 sequential ERP fee receipts (RCP-1001..1840) and all 35 staff payroll records.',
      'Your sequence check uncovers the core twist — ₹24.00 L of FY 2026–27 Term-1 ADVANCE fees booked into FY 2025–26 income — plus ₹4.00 L of cash "Admission Development Donations" (capitation risk) and ₹6.00 L of unjustified trustee-spouse salary!',
      'Adjust Fee Income (₹154.00 L) and Payroll (₹102.00 L) to lock Post-Stage-2 Surplus (₹34.00 L) before Stage 3’s fund-wise audit.',
    ],
    objectives: [
      'Defer ₹24.00 L Advance FY 2026–27 Term-1 fees out of Income (Fee Income → ₹154.00 L; Advance Liability ₹24.00 L).',
      'Flag ₹4.00 L cash admission donations (RCP-1412..1415) as capitation regulatory breach.',
      'Disallow ₹6.00 L trustee-spouse salary (Verified Payroll → ₹102.00 L; Recoverable from Trustee ₹6.00 L).',
      'Reconcile Post-Stage-2 Surplus = ₹34.00 Lakhs (Draft ₹52 − ₹24 + ₹6).',
    ],
    financialSnapshot: [
      { label: 'Draft Fee Income', value: '₹178.00 Lakhs', sublabel: 'RCP-1001..1840 (840 Receipts)' },
      { label: 'Draft Staff Payroll', value: '₹108.00 Lakhs', sublabel: '35 Records Under Check' },
      { label: 'Draft Surplus (S1)', value: '₹52.00 Lakhs', sublabel: 'Before Cut-Off & Payroll Adj.' },
      { label: 'Grants & Don. (S3)', value: '₹40.00 Lakhs', sublabel: 'Pending Stage 3 Fund Audit' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "That ₹24.00 L advance-fee deferral is huge — watch how it completely flips the 85% Application Test in Stage 4! Lock payroll at ₹102.00 L and flag those 4 cash capitation slips."',
  },

  exhibits: ENT_SCHOOL_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted FY 2025–26 Fee Income (After Deferring Advance Term-1 Fees)',
      prompt:
        'Using the sequential ERP fee register in EX-02, deduct the ₹24.00 L of FY 2026–27 Term-1 Advance Tuition Fees (RCP-1601..1840) from Draft Fee Income (₹178.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 154.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 154.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-01', 's2-ex-02'],
      solutionSteps:
        'Adjusted FY 2025–26 Fee Income = Draft ₹178.00 L − Advance FY 2026–27 Term-1 Fees ₹24.00 L (RCP-1601..1840) = ₹154.00 Lakhs (₹24.00 L moves to Current Liability — Advance Fees Received!). Note: ₹4.00 L capitation cash receipts stay flagged for regulatory/refund review.',
      hints: {
        level1: 'Deduct RCP-1601..1840 (₹24.00 L advance fees) from Draft Fee Income (₹178.00 L).',
        level2: '178.00 − 24.00.',
        level3: 'Adjusted FY 2025–26 Fee Income = ₹154.00 Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Verified Charitable Staff Payroll (Excluding Unverified Spouse Retainer)',
      prompt:
        'Using EX-03, deduct Mrs. Sunita Deshpande’s unapproved ₹6.00 L "Academic Advisor" payout (zero biometric logs, single signature) from Draft Staff Payroll (₹108.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 102.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 102.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-01', 's2-ex-03'],
      solutionSteps:
        'Verified Charitable Staff Payroll = Draft ₹108.00 L − Disallowed Spouse Payout ₹6.00 L = ₹102.00 Lakhs (34 active teachers/staff verified by biometric & bank scroll). Reclassify ₹6.00 L to Recoverable from Trustee. Post-Stage-2 Surplus = ₹52.00 − ₹24.00 + ₹6.00 = ₹34.00 L!',
      hints: {
        level1: 'Deduct the single unverified trustee-spouse record (₹6.00 L) from Draft Payroll (₹108.00 L).',
        level2: '108.00 − 6.00.',
        level3: 'Verified Charitable Staff Payroll = ₹102.00 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: 'Treatment of ₹24.00 L Advance FY 2026–27 Term-1 Fees (EX-02)',
      context:
        'Receipts RCP-1601..1840 (18 Feb – 31 Mar 2026) total ₹24.00 L for academic sessions starting 01 April 2026, yet are credited inside FY 2025–26 Fee Income.',
      prompt: 'Which accounting entry correctly treats the ₹24.00 L advance fees?',
      options: [
        {
          id: 'opt-d',
          text: 'Dr Fee Income ₹24.00 L / Cr Advance Fees Received (Current Liability) ₹24.00 L — cutting Fee Income to ₹154.00 L and avoiding artificial inflation of the 85% Application denominator!',
        },
        {
          id: 'opt-a',
          text: 'Leave all ₹24.00 L inside FY 2025–26 Fee Income because cash reached the bank before 31 March 2026.',
        },
        {
          id: 'opt-b',
          text: 'Move ₹24.00 L to Restricted Endowment Corpus Fund permanently.',
        },
        {
          id: 'opt-c',
          text: 'Set off ₹24.00 L against School Campus PPE directly.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.5,
      standardReference: 'AS 9 / Accrual Cut-Off & Stage 4 85% Impact',
      debriefExplanation:
        'Advance tuition for FY 2026–27 is unearned revenue (Current Liability) — NOT current-year income. Deferring ₹24.00 L reduces Fee Income to ₹154.00 L and protects the trust from a fake 85% Application shortfall in Stage 4!',
      hints: {
        level1: 'When schooling has not yet been provided as of 31 March 2026, is the receipt Income or a Liability?',
        level2: 'Verify updated Fee Income: 178.00 − 24.00 = ₹154.00 L.',
        level3: 'Select Dr Fee Income ₹24.00 L / Cr Advance Fees Received (Current Liability) ₹24.00 L.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: 'Sequential Receipt Red Flag — ₹4.00 L Cash "Admission Donations" (EX-02)',
      context:
        'Four sequential receipts (RCP-1412..1415) record ₹4.00 L cash collected during new student admissions labelled "Admission Development Donation" above published fees.',
      prompt: 'How must the auditor handle these ₹4.00 L cash admission receipts?',
      options: [
        {
          id: 'opt-b',
          text: 'Flag as prohibited Capitation Fee risk (breaching CBSE Affiliation Bye-Laws & State Fee Acts) — disclose regulatory/refund exposure and document in audit report & Form 10B/10BB review.',
        },
        {
          id: 'opt-a',
          text: 'Ignore them completely because ₹4.00 L is smaller than ₹178.00 L total fees.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify them as tax-exempt Endowment Corpus Donations without donor letters.',
        },
        {
          id: 'opt-d',
          text: 'Cancel the four receipt numbers in ERP to clean up the sequence.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'CBSE Bye-Laws & Capitation Prohibition',
      debriefExplanation:
        'Capitation fees are qualitatively critical regardless of rupee size — violating CBSE/State education laws and threatening affiliation and tax-exemption status! Never cancel receipts or hide them as corpus.',
      hints: {
        level1: 'Are mandatory admission-linked cash donations permitted under CBSE/State rules?',
        level2: 'Notice the qualitative severity: regulatory ban + affiliation/exemption threat.',
        level3: 'Flag as prohibited Capitation Fee risk and disclose regulatory/refund exposure.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Trustee Defends ₹6.00 L Spouse Retainer & ₹24.00 L Advance Fees (EX-04)',
      context:
        'Mr. Deshpande refuses to defer the ₹24.00 L Term-1 advance fees and insists his spouse’s Sunday-home discussions justify ₹6.00 L charitable payroll.',
      dialogue: [
        {
          speaker: 'Rajeshwar Deshpande',
          role: 'Managing Trustee',
          statement:
            'Higher income impresses donors — leave the ₹24.00 L in this year! And Sunita’s home advice is worth ₹6.00 L of payroll!',
        },
      ],
      prompt: 'How must the auditor respond under Sec. 13(1)(c) and accrual accounting?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject both: defer ₹24.00 L to Advance Fees Liability (Fee Income ₹154.00 L), disallow ₹6.00 L spouse payout to Recoverable from Trustee (Payroll ₹102.00 L; Sec. 13(1)(c)), and retain the ₹4.00 L capitation flag.',
        },
        {
          id: 'opt-a',
          text: 'Defer ₹12.00 L as a compromise while keeping ₹3.00 L for Sunita inside charitable payroll.',
        },
        {
          id: 'opt-b',
          text: 'Accept Sunday-home discussions as sufficient audit evidence for ₹6.00 L salary.',
        },
        {
          id: 'opt-d',
          text: 'Issue a clean opinion on Fees and Payroll to avoid upsetting donors.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-03', 's2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Sec. 13(1)(c) & Revenue Recognition',
      debriefExplanation:
        'Zero attendance logs, zero deliverables, and single-signature approval fail every evidence and Trust Deed test. Reject both compromises — locking Fee Income ₹154.00 L, Payroll ₹102.00 L, and Post-S2 Surplus ₹34.00 L!',
      hints: {
        level1: 'Does a verbal claim of "Sunday home advice" substitute for biometric attendance, deliverables, and Board approval?',
        level2: 'Verify Post-Stage-2 Surplus = 52.00 − 24.00 + 6.00 = ₹34.00 L.',
        level3: 'Reject both: defer ₹24 L, disallow ₹6 L to Trustee Receivable, and retain the ₹4 L capitation flag.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Audit Memo — Sequential Fee Receipts, Advance Fees & Payroll',
      prompt:
        'Draft a concise Stage 2 Memo confirming: (1) Advance FY 2026–27 Term-1 fees deferral (₹24.00 L → Fee Income ₹154.00 L & Current Liability ₹24.00 L); (2) ₹4.00 L cash capitation slips (RCP-1412..1415) regulatory risk; (3) ₹6.00 L trustee-spouse payroll disallowance (Payroll ₹102.00 L; Recoverable from Trustee ₹6.00 L; Sec. 13(1)(c)); and (4) Post-Stage-2 Surplus (₹34.00 L).',
      guidanceNote:
        'Reconcile Draft Surplus (₹52.00 L) − ₹24.00 L + ₹6.00 L = ₹34.00 L and note why Stage 3 must now audit Grants/Donations (₹40 L), Building Fund (₹35 L) & Endowment (₹52 L).',
      recommendedWords: '160–230 words',
      minWordCount: 99,
      modelAnswer: [
        'STAGE 2 FEE SEQUENCE & PAYROLL AUDIT MEMO — NALANDA HORIZON',
        '1. Advance Fees Core Twist (EX-02): Sequential check of RCP-1001..1840 proves RCP-1601..1840 (₹24.00 L, 18 Feb–31 Mar 2026) are FY 2026–27 Term-1 advance fees. Entry: Dr Fee Income ₹24.00 L / Cr Advance Fees Liability ₹24.00 L → True Fee Income = ₹154.00 L.',
        '2. Capitation Fee Red Flag: RCP-1412..1415 (₹4.00 L cash "Admission Development Donation" above published fees) breaches CBSE Bye-Laws & State capitation bans — disclose refund/regulatory exposure.',
        '3. Payroll & Sec. 13(1)(c) (EX-03): 34 staff (₹102.00 L) verified via biometrics/bank scroll. Disallow ₹6.00 L unapproved payout to trustee’s spouse (zero attendance/deliverables, single signature) → Dr Recoverable from Trustee ₹6.00 L / Cr Payroll ₹6.00 L (Sec. 13(1)(c) risk).',
        '4. Post-Stage-2 Bridge: Surplus = ₹52.00 − ₹24.00 + ₹6.00 = ₹34.00 L. Stage 3 now verifies Grants (₹40 L), Building Fund (₹35 L) & Endowment Investments (₹52 L).',
      ],
      keyTerms: [
        { term: '154.00', aliases: ['24.00', 'RCP-1601'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '102.00', aliases: ['6.00', 'Sunita'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'capitation', aliases: ['4.00', 'RCP-1412'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '34.00', aliases: ['13(1)(c)', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Advance Fee Deferral & Capitation Flag',
          detail: 'Defers ₹24.00 L (RCP-1601..1840) to Current Liability (Fee Income ₹154.00 L) and flags ₹4.00 L capitation (RCP-1412..1415).',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Trustee-Spouse Payroll Disallowance',
          detail: 'Disallows ₹6.00 L to Recoverable from Trustee (Verified Payroll ₹102.00 L) citing Sec. 13(1)(c) & Clauses 9/12.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Post-Stage-2 Surplus Bridge & Stage 3 Handover',
          detail: 'Reconciles Surplus = ₹34.00 L (52 − 24 + 6) and tees up Stage 3 fund-wise checks.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cover ₹24 L deferral (→ ₹154 L), ₹4 L capitation, ₹6 L spouse disallowance (→ ₹102 L), and ₹34 L Surplus.',
        level2: 'Include receipt ranges RCP-1601..1840 and RCP-1412..1415.',
        level3: 'Cite Sec. 13(1)(c) & CBSE capitation ban.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect the Sequential Fee Register, Payroll Audit, Trustee Email, and Exam Printing Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Advance Term-1 Fee Receipts (EX-02)',
        description: 'RCP-1601..1840 (FY 2026–27 Term-1) + RCP-1412..1415 (cash capitation)',
        recordedAmountLabel: '₹24 L + ₹4 L Flag',
        vouchingResult: 'CORE TWIST EXPOSED: Defer ₹24.00 L to Advance Liability (Fees ₹154 L); flag ₹4.00 L capitation breach!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'Trustee-Spouse Payroll Entry (EX-03)',
        description: 'Mrs. Sunita Deshpande — zero biometric logs, zero deliverables, single signature',
        recordedAmountLabel: '₹6.00 L Disallowed',
        vouchingResult: 'SEC. 13(1)(c) EXCEPTION: Reclassify ₹6.00 L to Recoverable from Trustee → Verified Payroll ₹102.00 L.',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Exam Answer-Booklet Printing (EX-06)',
        description: 'Dual-approved GST vendor invoice paid via NEFT',
        recordedAmountLabel: '₹0.95 L OpEx',
        vouchingResult: 'Clean comparator: Genuine academic operating cost.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Core Twist Finding — ₹24 L Advance Fees, ₹4 L Capitation & ₹6 L Spouse Payout',
        prompt: 'Record Stage 2’s verified revenue & payroll adjustments carrying into Stage 3.',
        modelCondition: '₹24.00 L FY 2026–27 advance fees booked as income; ₹4.00 L cash capitation slips; ₹6.00 L unverified spouse salary.',
        modelCriteria: 'Accrual cut-off (AS 9), CBSE capitation ban, Trust Deed Clauses 9/12 & Sec. 13(1)(c).',
        modelEffect: 'Fee Income = ₹154.00 L; Advance Liability = ₹24.00 L; Payroll = ₹102.00 L; Trustee Rec = ₹6.00 L; Post-S2 Surplus = ₹34.00 L.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: 'Advance FY 2026–27 Fees (₹24.00 L) & Capitation Risk (₹4.00 L) (EX-02)',
      summary: 'Deferred ₹24.00 L Term-1 advance fees to Current Liability (Fee Income ₹154.00 L) and flagged ₹4.00 L cash capitation receipts.',
      provingExhibitIds: ['s2-ex-01', 's2-ex-02', 's2-ex-05'],
      standardReference: 'AS 9 Cut-Off & CBSE Capitation Ban',
      detectionCalculationIds: ['s2-calc-01'],
      detectionDecisionIds: ['s2-dec-01', 's2-dec-02'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: 'Disallowed Trustee-Spouse Payroll (₹6.00 L) (EX-03 & EX-04)',
      summary: 'Excluded ₹6.00 L unverified single-signature spouse payout to Recoverable from Trustee, locking Payroll at ₹102.00 L and Surplus at ₹34.00 L.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-04'],
      standardReference: 'Trust Deed Clauses 9/12 & Sec. 13(1)(c)',
      detectionCalculationIds: ['s2-calc-02'],
      detectionDecisionIds: ['s2-dec-03'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Why does deferring ₹24.00 L of advance fees help — rather than hurt — the school’s Stage 4 85% Application of Income test?',
      standardReference: 'Income-tax Act Sec. 11(1)(a)',
      suggestedAnswer:
        'Leaving ₹24.00 L of unearned next-year fees inside current-year income inflates the 85% spending denominator by ₹20.40 L (85% × ₹24 L) even though the school hasn’t incurred next year’s teaching expenses yet! Removing it restores the true 85% threshold.',
    },
    {
      id: 's2-fu-02',
      question: 'Why did checking biometric attendance logs prove decisive for Mrs. Sunita Deshpande’s ₹6.00 L payout?',
      standardReference: 'SA 500 Audit Evidence & Sec. 13(1)(c)',
      suggestedAnswer:
        'A bank transfer proves cash left the trust, NOT that services were rendered. Biometric logs, timetables, and Board approvals distinguish genuine charitable staff payroll (34 teachers, ₹102.00 L) from an unjustified specified-person payout.',
    },
  ],
};
