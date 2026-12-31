import type { InterCaseDefinition } from '../types';
import { ENT_SOLE_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_SOLE_STAGE_3: InterCaseDefinition = {
  id: 'ent-sole-stage-3',
  clientId: 'ent-sole',
  caseCode: 'ENT-SOLE-S3',
  mode: 'inter',
  title: 'Stage 3: Verify Stock, Debtors, Loans & Drawings',
  subtitle:
    '₹6 L Expired Spices (Profit ₹50.60 L), ₹5 L Brother-in-Law Debtor, ₹15 L Mixed Personal Loans & Sec. 269SS',
  auditType:
    'Sole Proprietorship Complete Audit (Stage 3 of 4) — M/s Konkan Spice & Specialty Foods (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Stock NRV, Mixed Loans & Sec. 269SS',
      penaltyPoints: 3,
      summary:
        'Following Stage 2’s flat-loan interest clue, inspect physical stock, external debtor confirmations, and every Unsecured Loan file — exposing the core mixed-loans twist.',
      keyPoints: [
        'Expired Stock (SA 501 / AS 2): Book Stock ₹42.00 L − ₹6.00 L expired spice batches (NRV ₹0) = ₹36.00 L → Adjusted Net Profit = ₹56.60 − ₹6.00 = ₹50.60 Lakhs!',
        'Total Verified Drawings: Booked ₹12.00 + Co-op cash personal ₹25.00 + OpEx ₹9.00 + Interest ₹3.60 + Brother-in-law debtor ₹5.00 = ₹54.60 Lakhs!',
        'Mixed Personal Loans Twist: ₹15.00 L of the ₹22.00 L Unsecured Loans (₹10 L Apex flat + ₹5 L Uncle cash loan) are personal — remove from business liabilities (Dr Loans ₹15 L / Cr Capital ₹15 L → Capital ₹69.00 L, Liabilities ₹47.00 L) AND flag Sec. 269SS on ₹5 L cash loan!',
      ],
      references: [
        'SA 501 (Inventory), SA 505 (Confirmations) & AS 2 (NRV)',
        'Income-tax Act Sec. 269SS / 271D & Form 3CD Clause 31',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the electricity bill (EX-06). Focus on Stages 1–2 carry-over (EX-01), Stock count (EX-02), Debtors confirmation (EX-03), and Unsecured Loans (EX-04).',
        level2: 'Notice the ₹5.00 L cash loan from Uncle Prakash in EX-04 — lump-sum cash breaches Sec. 269SS!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract the ₹6.00 L expired spice write-down (EX-02) from Stage 2’s Pre-Stage-3 Profit (₹56.60 L).',
        level2: '56.60 − 6.00.',
        level3: 'Adjusted FY 2025–26 Net Profit = ₹50.60 Lakhs.',
      },
      testing: {
        level1: 'Add Stage 2 cumulative Drawings (₹49.60 L = 12 + 25 + 9 + 3.60) to the ₹5.00 L brother-in-law advance disguised in Debtors (EX-03).',
        level2: '49.60 + 5.00.',
        level3: 'Total Verified Drawings (before ₹15 L loan offset) = ₹54.60 Lakhs.',
      },
      confrontation: {
        level1: 'Should ₹15.00 L of personal flat & uncle cash loans stay inside Business Unsecured Loans just because they passed through the business bank account?',
        level2: 'Remember: personally borrowed money is NOT a business liability — AND ₹5.00 L cash loan triggers Sec. 269SS reporting in Form 3CD.',
        level3: 'Remove ₹15.00 L personal loans from Business Liabilities to Capital offset, retain only ₹7.00 L Kaveri NBFC business loan, and flag Sec. 269SS for Stage 4.',
      },
      'written-report': {
        level1: 'Reconcile Stock (₹36 L), Debtors (₹21 L), Adjusted Profit (₹50.60 L), Drawings (₹54.60 L), Business Loans (₹31 L total), and Capital (₹69.00 L).',
        level2: 'Verify Adjusted Balance Sheet identity: Assets ₹116.00 L = Capital ₹69.00 L + Liabilities ₹47.00 L.',
        level3: 'Flag Sec. 269SS / 271D risk on the ₹5.00 L Uncle Prakash cash loan carrying into Stage 4.',
      },
    },
  },

  briefing: {
    clientName: 'M/s Konkan Spice & Specialty Foods',
    entityProfile: 'Sole Proprietorship · Stages 1–2 Carry-Over Applied · Ratnagiri / Mumbai (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Stock, Debtors, Loans & Drawings',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 501 (Inventory Verification) & SA 505 (External Confirmations)',
      'Income-tax Act Sec. 269SS / Form 3CD Clause 31',
      'Stages 1–2 Verified Figures (Sales ₹208 L; Profit ₹56.60 L; Drawings ₹49.60 L)',
    ],
    background: [
      'Stage 2 handed you a massive clue: ₹2.40 L of personal residential flat loan interest inside business P&L! Now inspect Stock (₹42.00 L), Trade Debtors (₹26.00 L), and the ₹22.00 L Unsecured Loans ledger.',
      'Your fieldwork exposes expired spices, a brother-in-law’s personal wedding loan hidden in Trade Debtors, and the core twist — ₹15.00 L of personal loans mixed inside Business Unsecured Loans, including a ₹5.00 L CASH loan from Uncle Prakash!',
      'Lock Adjusted Profit (₹50.60 L), Total Verified Drawings (₹54.60 L), and the Adjusted Balance Sheet (₹116.00 L) entering Stage 4.',
    ],
    objectives: [
      'Write down ₹6.00 L expired spice stock (Closing Stock → ₹36.00 L; Adjusted Net Profit → ₹50.60 L).',
      'Reclassify ₹5.00 L brother-in-law loan from Trade Debtors → Drawings (Debtors → ₹21.00 L; Total Drawings → ₹54.60 L).',
      'Reclassify ₹15.00 L personal loans out of Business Unsecured Loans → Capital offset (Adjusted Capital ₹69.00 L; Liabilities ₹47.00 L).',
      'Flag Uncle Prakash’s ₹5.00 L cash loan under Sec. 269SS / Form 3CD Clause 31 for Stage 4 sign-off.',
    ],
    financialSnapshot: [
      { label: 'Pre-S3 Operating Profit', value: '₹56.60 Lakhs', sublabel: 'Before ₹6 L Stock Write-Down' },
      { label: 'Unverified Stock', value: '₹42.00 Lakhs', sublabel: 'Physical Inspection Needed' },
      { label: 'Unverified Debtors', value: '₹26.00 Lakhs', sublabel: 'SA 505 Confirmations Sent' },
      { label: 'Unsecured Loans (Books)', value: '₹22.00 Lakhs', sublabel: 'Stage 2 Red Flag Active!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Here is the heart of the case: Mr. Kulkarni mixed ₹15 L of personal loans into the firm’s Balance Sheet — and ₹5 L came in cash! Reconcile every line cleanly to ₹116.00 L before Stage 4."',
  },

  exhibits: ENT_SOLE_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted FY 2025–26 Net Profit (After Expired Stock Write-Down)',
      prompt:
        'Starting from Stage 2’s Pre-Stage-3 Operating Profit (₹56.60 L), deduct the ₹6.00 L write-down for damp and FSSAI-expired spice stock (EX-02) to compute the Adjusted Net Profit in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 50.60).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 50.6,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-02'],
      solutionSteps:
        'Adjusted Net Profit = Pre-Stage-3 Profit ₹56.60 L − Expired Stock Write-Down ₹6.00 L = ₹50.60 Lakhs. Full P&L check: Sales ₹208.00 − Adjusted COGS ₹118.00 (112 + 6) − Legitimate OpEx ₹37.00 − Business Interest ₹2.40 = ₹50.60 Lakhs!',
      hints: {
        level1: 'Deduct the ₹6.00 L damaged/expired stock write-down (NRV ₹0) from Stage 2 Profit (₹56.60 L).',
        level2: '56.60 − 6.00.',
        level3: 'Adjusted FY 2025–26 Net Profit = ₹50.60 Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Total Verified Proprietor’s Drawings (Before ₹15 L Personal Loan Offset)',
      prompt:
        'Add Stage 2’s cumulative Drawings (₹49.60 L = Booked ₹12.00 + Co-op personal ₹25.00 + OpEx ₹9.00 + Interest ₹3.60) to the ₹5.00 L brother-in-law advance disguised in Trade Debtors (EX-03).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 54.60).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 54.6,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-03'],
      solutionSteps:
        'Total Verified Drawings = Booked ₹12.00 + Co-op Bank personal use ₹25.00 + Personal OpEx ₹9.00 + Personal Loan Interest ₹3.60 + Brother-in-Law Loan ("Gokhale Spice Mart") ₹5.00 = ₹54.60 Lakhs. Closing Adjusted Capital = 58.00 + 50.60 − 54.60 + 15.00 (personal loan offset) = ₹69.00 L!',
      hints: {
        level1: 'Combine Stage 2 Drawings (₹49.60 L) with Suresh Gokhale’s ₹5.00 L disguised debtor in EX-03.',
        level2: '49.60 + 5.00.',
        level3: 'Total Verified Drawings = ₹54.60 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: 'Accounting for ₹6.00 L Expired Spice Stock & ₹5.00 L Brother-in-Law Debtor (EX-02 & EX-03)',
      context:
        'Physical count finds ₹6.00 L spice stock past FSSAI expiry (NRV ₹0). SA 505 reply confirms ₹5.00 L "Gokhale Spice Mart" debtor is a personal wedding loan to the proprietor’s brother-in-law.',
      prompt: 'Which pair of adjustments produces true and fair Stock and Debtors?',
      options: [
        {
          id: 'opt-a',
          text: 'Write down ₹6.00 L expired stock to COGS (Stock → ₹36.00 L; Profit → ₹50.60 L) AND reclassify ₹5.00 L brother-in-law loan from Trade Debtors to Proprietor’s Drawings (Debtors → ₹21.00 L; Drawings → ₹54.60 L).',
        },
        {
          id: 'opt-b',
          text: 'Keep expired spices at ₹42.00 L cost so Sahyadri Bank sees stronger collateral and keep Gokhale inside Trade Debtors.',
        },
        {
          id: 'opt-c',
          text: 'Deduct the ₹5.00 L brother-in-law wedding loan as a tax-allowable Business Bad Debt inside P&L.',
        },
        {
          id: 'opt-d',
          text: 'Move ₹6.00 L expired spices to "Intangible Brand Value" on the Balance Sheet.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'SA 501 / AS 2 (NRV) & SA 505 Confirmations',
      debriefExplanation:
        'Expired food stock has NIL NRV (write down ₹6.00 L to COGS → Profit ₹50.60 L). A relative’s wedding loan is NOT a trade receivable or bad debt — reclassify ₹5.00 L directly to Proprietor’s Drawings!',
      hints: {
        level1: 'Verify: NRV of expired FSSAI food stock is ₹0; a brother-in-law wedding loan is personal Drawings, NOT a bad debt.',
        level2: 'Check updated balances: Stock = ₹36.00 L; Debtors = ₹21.00 L.',
        level3: 'Select writing down ₹6 L stock AND moving ₹5 L Gokhale advance to Drawings.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: 'Reclassifying ₹15.00 L Personal Loans Mixed in Business Unsecured Loans (EX-04)',
      context:
        'Book Unsecured Loans = ₹22.00 L: ₹7.00 L Kaveri NBFC business loan + ₹10.00 L Apex Home Finance residential flat loan + ₹5.00 L cash loan from Uncle Prakash Kulkarni.',
      prompt: 'How must the ₹15.00 L personal loans be treated on the Business Balance Sheet?',
      options: [
        {
          id: 'opt-c',
          text: 'Remove ₹15.00 L personal loans from Business Unsecured Loans (retaining only ₹7.00 L Kaveri NBFC; Total Liabilities → ₹47.00 L), credit Proprietor’s Capital ₹15.00 L (→ ₹69.00 L), AND flag Sec. 269SS / Form 3CD Clause 31 for Uncle Prakash’s ₹5.00 L cash loan.',
        },
        {
          id: 'opt-a',
          text: 'Keep all ₹22.00 L as Business Unsecured Loans because the cash temporarily passed through the business bank account.',
        },
        {
          id: 'opt-b',
          text: 'Write off the ₹15.00 L personal loans as "Other Business Income" in P&L.',
        },
        {
          id: 'opt-d',
          text: 'Remove only the ₹10.00 L Apex Home Finance flat loan and ignore the ₹5.00 L lump-sum cash loan from Uncle Prakash.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s3-ex-04', 's3-ex-05'],
      weight: 1.5,
      standardReference: 'Personal-Business Segregation & Sec. 269SS',
      debriefExplanation:
        'Personal loans routed through business funds belong on the owner’s personal side — NOT business liabilities (Dr Unsecured Loans ₹15.00 L / Cr Proprietor’s Capital ₹15.00 L → Capital ₹69.00 L, Liabilities ₹47.00 L). Uncle Prakash’s ₹5.00 L cash loan ALSO breaches Sec. 269SS (≥ ₹20,000) and requires Form 3CD Clause 31 reporting!',
      hints: {
        level1: 'Check Assets (₹116.00 L) vs Adjusted Liabilities (24 + 7 + 16 = ₹47.00 L) → Capital MUST be ₹69.00 L!',
        level2: 'Remember the lump-sum ₹5,00,000 cash receipt mode from Uncle Prakash triggers Sec. 269SS.',
        level3: 'Select removing ₹15.00 L to Capital offset AND flagging Sec. 269SS on the ₹5.00 L cash loan.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Proprietor Claims "My Relative’s ₹5 L Cash Loan Is Exempt" (EX-04 & EX-05)',
      context:
        'Mr. Kulkarni insists that because Uncle Prakash is family, a ₹5.00 L cash loan carries zero tax-audit consequence, and says you should skip checking Unsecured Loans further.',
      dialogue: [
        {
          speaker: 'Vikramaditya Kulkarni',
          role: 'Sole Proprietor',
          statement:
            'Uncle Prakash gave me ₹5.00 L in cash from his retirement savings — family loans never violate tax laws! And leave my ₹10.00 L flat loan inside business debt!',
        },
      ],
      prompt: 'How must the auditor respond under Sec. 269SS & Form 3CD?',
      options: [
        {
          id: 'opt-d',
          text: 'Reject both claims: Sec. 269SS has NO general exemption for relatives receiving/giving ₹5.00 L cash loans (risk of 100% penalty u/s 271D; disclose in Form 3CD Clause 31), and keep personal flat debt off Business Liabilities.',
        },
        {
          id: 'opt-a',
          text: 'Accept that family cash loans up to ₹10 L are automatically exempt from Sec. 269SS.',
        },
        {
          id: 'opt-b',
          text: 'Record Uncle Prakash’s ₹5.00 L cash loan as "Miscellaneous Cash Sales" to avoid mentioning Sec. 269SS.',
        },
        {
          id: 'opt-c',
          text: 'Delete Uncle Prakash’s ledger row permanently from Tally before locking the audit file.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Income-tax Act Sec. 269SS / 271D',
      debriefExplanation:
        'Sec. 269SS applies to loans from relatives just like third parties! Taking ₹5.00 L in cash triggers potential u/s 271D penalty exposure and mandatory Form 3CD Clause 31 disclosure. Reclassifying all ₹15.00 L personal loans sets up Stage 4’s closing confrontation.',
      hints: {
        level1: 'Does Sec. 269SS exempt a ₹5.00 L lump-sum cash loan just because the lender is an uncle?',
        level2: 'Verify the exact Sec. 271D penalty exposure (100% of cash loan) in EX-05.',
        level3: 'Reject both claims: flag Sec. 269SS/Form 3CD Clause 31 and remove personal flat debt from Business Liabilities.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Audit Memo — Stock, Debtors, Mixed Loans & Adjusted BS Bridge',
      prompt:
        'Draft a concise Stage 3 Audit Memo covering: (1) ₹6.00 L expired spice write-down (Stock ₹36.00 L; Adjusted Net Profit ₹50.60 L); (2) ₹5.00 L brother-in-law advance reclassified from Debtors → Drawings (Debtors ₹21.00 L; Total Drawings ₹54.60 L); (3) ₹15.00 L personal loans removed from Unsecured Loans → Capital offset (Liabilities ₹47.00 L; Capital ₹69.00 L); and (4) Sec. 269SS / Clause 31 cash-loan risk on Uncle Prakash’s ₹5.00 L.',
      guidanceNote:
        'Verify the exact Balance Sheet identity entering Stage 4: Assets ₹116.00 L (36+36+21+14+3+6) = Capital ₹69.00 L (58+50.60−54.60+15) + Liabilities ₹47.00 L (24+7+16).',
      recommendedWords: '170–240 words',
      minWordCount: 118,
      modelAnswer: [
        'STAGE 3 STOCK, DEBTORS, MIXED LOANS & DRAWINGS MEMO — KONKAN SPICE',
        '1. Closing Stock (EX-02, SA 501): ₹6.00 L damp/expired FSSAI spice stock written down to NIL NRV → Verified Stock = ₹36.00 L; Adjusted COGS = ₹118.00 L; Adjusted Net Profit = ₹50.60 L (₹56.60 − ₹6.00).',
        '2. Trade Debtors & Drawings (EX-03, SA 505): ₹5.00 L "Gokhale Spice Mart" confirmed as personal wedding loan to brother-in-law → Verified Debtors = ₹21.00 L; Total Verified Drawings = ₹54.60 L (₹12 + ₹25 + ₹9 + ₹3.60 + ₹5).',
        '3. Mixed Personal Loans Twist (EX-04): Of ₹22.00 L Unsecured Loans, only ₹7.00 L (Kaveri NBFC) is business debt. Remove ₹15.00 L personal loans (₹10 L Apex flat + ₹5 L Uncle Prakash cash) to Capital offset → Adjusted Liabilities = ₹47.00 L (₹24 + ₹7 + ₹16); Adjusted Capital = ₹69.00 L (₹58 + ₹50.60 − ₹54.60 + ₹15).',
        '4. Balance Sheet & Sec. 269SS Flag: Adjusted Assets = ₹116.00 L = Capital ₹69.00 L + Liabilities ₹47.00 L. Uncle Prakash’s ₹5.00 L cash loan breaches Sec. 269SS (penalty risk u/s 271D; Form 3CD Clause 31 disclosure).',
      ],
      keyTerms: [
        { term: '50.60', aliases: ['36.00', '6.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '54.60', aliases: ['21.00', '5.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '15.00', aliases: ['69.00', '47.00', '116.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '269SS', aliases: ['271D', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Stock Write-Down & Debtors-to-Drawings Adjustments',
          detail: 'Records ₹6 L expired stock (Stock ₹36 L, Profit ₹50.60 L) and ₹5 L Gokhale advance (Debtors ₹21 L, Drawings ₹54.60 L).',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Mixed Personal Loans & Balanced ₹116.00 L BS',
          detail: 'Removes ₹15 L personal loans (retaining ₹7 L NBFC), proves Assets ₹116 L = Capital ₹69 L + Liabilities ₹47 L.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Sec. 269SS Cash-Loan Reporting Flag',
          detail: 'Flags Uncle Prakash’s ₹5 L cash loan (no family exemption), Sec. 271D risk, and Form 3CD Clause 31.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Include all 4 numbers: Profit ₹50.60 L, Drawings ₹54.60 L, Personal Loans ₹15.00 L, and Adjusted BS ₹116.00 L.',
        level2: 'Double-check Capital math: 58.00 + 50.60 − 54.60 + 15.00 = 69.00 L.',
        level3: 'Highlight Sec. 269SS / 271D / Clause 31 for Stage 4.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect the Stock Expiry Sheet, Gokhale Confirmation, Unsecured Loans Files, and Shop Electricity Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'Expired Spice Inventory (EX-02)',
        description: 'FSSAI-expired & damp spice batches carrying ₹0.00 NRV',
        recordedAmountLabel: '₹6.00 L Write-Down',
        vouchingResult: 'STOCK EXCEPTION: Adjust Closing Stock ₹42 → ₹36 L; Adjusted Net Profit = ₹50.60 L.',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Unsecured Loans Ledger (EX-04)',
        description: '₹10 L Apex flat loan & ₹5 L Uncle Prakash lump-sum cash loan inside firm books',
        recordedAmountLabel: '₹15.00 L Personal',
        vouchingResult: 'CORE MIXED-LOAN TWIST: Remove ₹15 L to Capital offset; flag Sec. 269SS/Clause 31 on ₹5 L cash loan!',
        linkedExhibitId: 's3-ex-04',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'Shop Electricity Bill (EX-06)',
        description: 'MSEDCL commercial shop meter paid via Sahyadri Bank',
        recordedAmountLabel: '₹0.29 L OpEx',
        vouchingResult: 'Clean comparator: Genuine business utility cost.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Core Twist Finding — Mixed Personal Loans (₹15 L) & Sec. 269SS',
        prompt: 'Record the core mixed-loans finding carrying into Stage 4 closing sign-off.',
        modelCondition: '₹15.00 L personal loans (₹10 L flat + ₹5 L Uncle cash loan) buried inside Business Unsecured Loans; ₹5 L brother-in-law loan inside Debtors.',
        modelCriteria: 'Proprietorship asset/liability segregation, SA 501/505 & Sec. 269SS.',
        modelEffect: 'Adjusted BS = ₹116.00 L (Capital ₹69 L + Liab ₹47 L), Profit ₹50.60 L, Drawings ₹54.60 L; mandatory Form 3CD Clause 31 disclosure.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: 'Expired Spice Stock (₹6.00 L) & Disguised Brother-in-Law Debtor (₹5.00 L)',
      summary: 'Written down expired stock (Profit → ₹50.60 L) and moved Gokhale advance to Drawings (Total Drawings → ₹54.60 L).',
      provingExhibitIds: ['s3-ex-02', 's3-ex-03'],
      standardReference: 'SA 501 / AS 2 & SA 505 Confirmations',
      detectionCalculationIds: ['s3-calc-01', 's3-calc-02'],
      detectionDecisionIds: ['s3-dec-01'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: 'Core Twist — ₹15.00 L Mixed Personal Loans & Sec. 269SS Cash Loan (EX-04)',
      summary: 'Separated ₹15.00 L personal debt to Capital offset (₹69 L Cap / ₹47 L Liab) and flagged Uncle Prakash’s ₹5.00 L cash loan u/s 269SS.',
      provingExhibitIds: ['s3-ex-01', 's3-ex-04', 's3-ex-05'],
      standardReference: 'Proprietorship Segregation & Sec. 269SS / 271D',
      detectionCalculationIds: ['s3-calc-02'],
      detectionDecisionIds: ['s3-dec-02', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why does removing ₹15.00 L personal loans from Business Unsecured Loans INCREASE Proprietor’s Capital rather than decrease it?',
      standardReference: 'Double-Entry Accounting for Sole Proprietorships',
      suggestedAnswer:
        'Funds received from Mr. Kulkarni’s personal borrowing are personally owned obligations, not debts of the business unit. Posting Dr Unsecured Loans ₹15.00 L / Cr Proprietor’s Capital ₹15.00 L correctly shows his net business capital rises when the personal liability is stripped off business creditors.',
    },
    {
      id: 's3-fu-02',
      question: 'Why can’t the ₹5.00 L personal loan to brother-in-law Suresh Gokhale be written off as a Business Bad Debt?',
      standardReference: 'Income-tax Act Sec. 36(1)(vii) & Drawings',
      suggestedAnswer:
        'Only debts arising in the ordinary course of business previously taken into taxable income qualify as Business Bad Debts. A private interest-free wedding loan to a relative is purely Proprietor’s Drawings.',
    },
  ],
};
