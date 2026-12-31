import type { InterCaseDefinition } from '../types';
import { ENT_SOLE_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_SOLE_STAGE_2: InterCaseDefinition = {
  id: 'ent-sole-stage-2',
  clientId: 'ent-sole',
  caseCode: 'ENT-SOLE-S2',
  mode: 'inter',
  title: 'Stage 2: Separate Personal vs Business & Test Cash Sales',
  subtitle:
    '₹28 L Unrecorded Cash Sales (16.83% > 5%), ₹12.60 L Personal OpEx/Interest & Pre-S3 Profit (₹56.60 L)',
  auditType:
    'Sole Proprietorship Complete Audit (Stage 2 of 4) — M/s Konkan Spice & Specialty Foods (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Personal Drawings & Cash-Ratio Test',
      penaltyPoints: 3,
      summary:
        'Separate private owner spending from true business costs (Sec. 37(1)) and test total cash sales against the 5% Sec. 44AB / 44AD ceiling.',
      keyPoints: [
        'Personal P&L Add-Back: ₹9.00 L personal OpEx (Maldives holiday ₹3.50 + tuition ₹3.00 + flat interior ₹2.50) + ₹3.60 L personal loan interest = ₹12.60 L → reclassify to Proprietor’s Drawings!',
        'Unrecorded Cash Sales Double-Entry: Dr Ratnagiri Co-op Bank ₹3.00 L + Dr Drawings ₹25.00 L / Cr Sales Turnover ₹28.00 L → True Sales = ₹208.00 L; Pre-Stage-3 Operating Profit = ₹56.60 L (16 + 28 + 12.60).',
        'True Cash Receipts %: (₹7.00 L + ₹28.00 L) ÷ ₹208.00 L = 16.83% (> 5%!) → Tax Audit u/s 44AB is unmistakably mandatory!',
      ],
      references: [
        'Income-tax Act Sec. 37(1), Sec. 40A(3) & Sec. 44AB(a)',
        'Stage 1 Carry-Over (Ratnagiri Co-op Bank ₹28 L Credits / ₹3 L Balance)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the courier invoices (EX-06). Focus on Stage 1 carry-over (EX-01), Cash-counter Z-tapes (EX-02), OpEx vouchers (EX-03), and Loan Interest breakup (EX-04).',
        level2: 'Notice the warning clue in EX-04: ₹2.40 L personal residential flat loan interest is sitting inside business P&L!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add the personal vouchers inside OpEx (EX-03: 3.50 + 3.00 + 2.50) to the personal loan interest in EX-04 (2.40 + 1.20).',
        level2: '9.00 + 3.60.',
        level3: 'Total Personal Expenses & Interest to reclassify to Drawings = ₹12.60 Lakhs.',
      },
      testing: {
        level1: 'Add recorded cash sales (₹7.00 L) and unrecorded Co-op Bank cash sales (₹28.00 L), then divide by True Total Turnover (₹208.00 L).',
        level2: '35.00 ÷ 208.00 × 100.',
        level3: 'True Cash Receipts % = 16.83% (> 5%!).',
      },
      confrontation: {
        level1: 'Are a Maldives family holiday, daughter’s B.Tech tuition, residential kitchen renovation, and personal flat loan interest allowable business expenses?',
        level2: 'Check Sec. 37(1) in EX-05 and note why EX-04 triggers a Stage 3 audit of Unsecured Loans.',
        level3: 'Reject the personal-expense claims: reclassify all ₹12.60 L to Drawings and book ₹28.00 L cash sales (Profit rises to ₹56.60 L before Stage 3 stock check).',
      },
      'written-report': {
        level1: 'Bridge Draft Profit (₹16.00 L) → Pre-Stage-3 Profit (₹56.60 L) and verify Drawings so far (₹12.00 + ₹25.00 + ₹12.60 = ₹49.60 L).',
        level2: 'Include the exact True Cash Receipts % (16.83%) and Sec. 44AB consequence.',
        level3: 'Flag the ₹3.60 L personal loan interest clue to launch Stage 3’s Unsecured Loans verification (₹22.00 L).',
      },
    },
  },

  briefing: {
    clientName: 'M/s Konkan Spice & Specialty Foods',
    entityProfile: 'Sole Proprietorship · Stage 1 Carry-Over Applied · Ratnagiri / Mumbai (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Personal vs Business & Cash Sales',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Income-tax Act Sec. 37(1) — Business vs Personal Disallowance',
      'Sec. 44AB(a) 5% Cash-Receipts Test & Sec. 40A(3)',
      'Stage 1 Carry-Over (Ratnagiri Co-op Bank ₹28.00 L Credits / ₹3.00 L Bal.)',
    ],
    background: [
      'Following Stage 1, Mr. Kulkarni reluctantly released the Ratnagiri Co-op Bank narrations and shop Z-tapes — confirming all ₹28.00 L deposits were cash-counter retail spice sales (₹25.00 L spent personally; ₹3.00 L balance on 31 Mar 2026).',
      'Now vouching Business OpEx (₹46.00 L) and Loan Interest (₹6.00 L) exposes disguised personal bills — including interest on a PERSONAL residential flat loan, tipping you off to Stage 3’s mixed-loans twist!',
      'Quantify the personal add-backs, true cash-receipts percentage, and pre-Stage-3 profit (₹56.60 L) while confirming mandatory Tax Audit u/s 44AB.',
    ],
    objectives: [
      'Verify ₹28.00 L unrecorded cash sales (Dr Co-op Bank ₹3 L + Dr Drawings ₹25 L / Cr Sales ₹28 L) and compute true cash % (16.83%).',
      'Reclassify ₹12.60 L personal OpEx (₹9.00 L) & personal loan interest (₹3.60 L) to Proprietor’s Drawings.',
      'Reconcile Pre-Stage-3 Operating Profit = ₹56.60 Lakhs and cumulative Drawings = ₹49.60 Lakhs.',
      'Flag personal flat/relative loan interest to investigate the ₹22.00 L Unsecured Loans ledger in Stage 3.',
    ],
    financialSnapshot: [
      { label: 'True Total Turnover', value: '₹208.00 Lakhs', sublabel: '₹180 L + ₹28 L Co-op Cash' },
      { label: 'Draft OpEx & Interest', value: '₹52.00 Lakhs', sublabel: '₹46 L OpEx + ₹6 L Int.' },
      { label: 'Draft Net Profit (S1)', value: '₹16.00 Lakhs', sublabel: 'Before Sales/Personal Adj.' },
      { label: 'Co-op Closing Bal.', value: '₹3.00 Lakhs', sublabel: '₹25 L Outflows to Drawings' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Great catch on the Co-op Bank cash sales — 16.83% completely destroys the 5% exemption! And follow that personal flat loan interest straight into the Unsecured Loans ledger in Stage 3."',
  },

  exhibits: ENT_SOLE_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Total Personal Expenses & Interest Reclassified from P&L to Drawings',
      prompt:
        'Using EX-03 (disguised personal OpEx) and EX-04 (personal loan interest), compute the total personal expenditure that must be added back to profit and reclassified to Proprietor’s Drawings in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 12.60).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 12.6,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['s2-ex-03', 's2-ex-04'],
      solutionSteps:
        'Personal OpEx (EX-03): Maldives holiday ₹3.50 + Daughter’s B.Tech tuition ₹3.00 + Personal flat interior ₹2.50 = ₹9.00 L. Personal Interest (EX-04): Apex Home Finance flat loan ₹2.40 + Personal relative/car loan ₹1.20 = ₹3.60 L. Total P&L Add-Back = ₹9.00 + ₹3.60 = ₹12.60 Lakhs (Pre-Stage-3 Operating Profit = 16.00 + 28.00 + 12.60 = ₹56.60 L!).',
      hints: {
        level1: 'Sum the 3 personal vouchers in EX-03 and the 2 personal loan interest lines in EX-04.',
        level2: '9.00 + 3.60.',
        level3: 'Total Personal P&L Reclassification = ₹12.60 Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'True Cash Receipts Percentage of Total Turnover (Sec. 44AB Check)',
      prompt:
        'Combine Tally recorded cash sales (₹7.00 L) with unrecorded Co-op Bank cash-counter sales (₹28.00 L, EX-02), divide by True Total Turnover (₹208.00 L), and multiply by 100 to test the 5% Tax Audit ceiling.',
      formatHint: 'Enter percentage rounded to 2 decimal places (e.g., 16.83).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 16.83,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-01', 's2-ex-02', 's2-ex-05'],
      solutionSteps:
        'True Cash Receipts = ₹7.00 L (Tally) + ₹28.00 L (Co-op Bank Z-tapes) = ₹35.00 L. True Total Turnover = ₹208.00 L. Cash Receipts % = (35.00 ÷ 208.00) × 100 = 16.83% (> 5.00%!), proving Sec. 44AB Tax Audit is mandatory.',
      hints: {
        level1: 'First add ₹7.00 L and ₹28.00 L to get total cash receipts (₹35.00 L).',
        level2: '35.00 ÷ 208.00 × 100.',
        level3: 'True Cash Receipts % = 16.83% (breaches the 5% limit!).',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'testing',
      title: 'Accounting Entry for ₹28.00 L Unrecorded Co-op Bank Cash Sales (EX-02)',
      context:
        'Z-tapes prove ₹28.00 L cash sales landed in Ratnagiri Co-op Bank: ₹25.00 L funded personal household/EMIs and ₹3.00 L remained on 31 March 2026.',
      prompt: 'Which journal entry correctly brings the ₹28.00 L cash sales onto the business books?',
      options: [
        {
          id: 'opt-d',
          text: 'Dr Ratnagiri Co-op Bank ₹3.00 L & Dr Proprietor’s Drawings ₹25.00 L; Cr Sales Turnover ₹28.00 L (keeping Assets = Capital + Liabilities balanced!).',
        },
        {
          id: 'opt-a',
          text: 'Dr Cash-in-Hand ₹28.00 L; Cr Capital Account ₹28.00 L (ignoring Sales Turnover completely so tax stays low).',
        },
        {
          id: 'opt-b',
          text: 'Dr OpEx ₹25.00 L; Cr Sales Turnover ₹25.00 L and omit the ₹3.00 L closing bank balance.',
        },
        {
          id: 'opt-c',
          text: 'Leave all ₹28.00 L completely off-books as "personal gifts from retail customers."',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s2-ex-01', 's2-ex-02'],
      weight: 1.25,
      standardReference: 'Double-Entry Reconciliation & Turnover Completeness',
      debriefExplanation:
        'All ₹28.00 L are taxable business sales (Cr Sales ₹28.00 L → Turnover ₹208.00 L). The ₹25.00 L spent personally hits Drawings, and the ₹3.00 L remaining bank balance enters Business Assets — keeping Capital +3.00 L = Assets +3.00 L exact!',
      hints: {
        level1: 'Verify both sides: Sales rises by ₹28.00 L, while ₹25.00 L was withdrawn personally and ₹3.00 L remains in the bank.',
        level2: 'Check Assets (+3.00 L bank) vs Equity (+28.00 L sales profit − 25.00 L drawings = +3.00 L).',
        level3: 'Select Dr Ratnagiri Co-op Bank ₹3.00 L, Dr Drawings ₹25.00 L, Cr Sales ₹28.00 L.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'risk-materiality',
      title: 'Impact of 16.83% Cash Receipts on Tax Audit Applicability (EX-02 & EX-05)',
      context:
        'True Turnover = ₹208.00 L (₹2.08 Cr) and True Cash Receipts = ₹35.00 L (16.83%).',
      prompt: 'What is the Tax Audit consequence under Sec. 44AB(a) & Sec. 44AD?',
      options: [
        {
          id: 'opt-a',
          text: 'Mandatory Sec. 44AB Tax Audit (Form 3CB–3CD) applies: turnover exceeds ₹2.00 Cr AND cash receipts (16.83%) exceed 5%, eliminating BOTH Sec. 44AD presumptive relief and the ₹10 Cr cashless relaxation.',
        },
        {
          id: 'opt-b',
          text: 'Still exempt because ₹2.08 Cr is well below ₹10 Cr regardless of the 16.83% cash receipts ratio.',
        },
        {
          id: 'opt-c',
          text: 'Sec. 44AD automatically applies up to ₹5 Cr even with 16.83% cash receipts.',
        },
        {
          id: 'opt-d',
          text: 'Only cash sales above ₹50 L trigger a Tax Audit.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Income-tax Act Sec. 44AB(a) & Sec. 44AD',
      debriefExplanation:
        'At 16.83% cash receipts (> 5%) and ₹2.08 Cr turnover (> ₹2.00 Cr), BOTH the ₹3 Cr Sec. 44AD presumptive limit and the ₹10 Cr Sec. 44AB relaxation fail. Full Form 3CB–3CD Tax Audit is compulsory!',
      hints: {
        level1: 'Compare 16.83% against the 5% cash ceiling in EX-05.',
        level2: 'Compare ₹2.08 Cr turnover against both ₹1 Cr (44AB) and ₹2 Cr (44AD).',
        level3: 'Select Mandatory Sec. 44AB Tax Audit (Form 3CB–3CD).',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Proprietor Claims Personal Bills Were "Motivation & Business Travel" (EX-03 & EX-04)',
      context:
        'Mr. Kulkarni argues the Maldives family trip motivated him, his daughter’s tuition helps "future succession," and the personal flat backs business loans so its ₹2.40 L interest belongs in P&L.',
      dialogue: [
        {
          speaker: 'Vikramaditya Kulkarni',
          role: 'Sole Proprietor',
          statement:
            'Keep the Maldives trip, Meera’s tuition, kitchen work, and my flat loan interest in OpEx — running a spice shop is stressful and my flat gives me mental peace!',
        },
      ],
      prompt: 'How must the auditor handle all ₹12.60 L of personal vouchers and loan interest?',
      options: [
        {
          id: 'opt-b',
          text: 'Disallow all ₹12.60 L from business P&L (reclassify to Proprietor’s Drawings u/s 37(1)), lifting Pre-Stage-3 Profit to ₹56.60 L, and trigger a full Stage 3 inspection of the ₹22.00 L Unsecured Loans ledger.',
        },
        {
          id: 'opt-a',
          text: 'Allow 50% (₹6.30 L) as a practical compromise to keep the proprietor happy.',
        },
        {
          id: 'opt-c',
          text: 'Allow the ₹2.40 L flat loan interest purely because the proprietor lives in the flat while thinking about spice orders.',
        },
        {
          id: 'opt-d',
          text: 'Capitalise the Maldives holiday under "Goodwill" on the Balance Sheet.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Income-tax Act Sec. 37(1) & Personal Drawings',
      debriefExplanation:
        'Personal holidays, children’s tuition, residential interiors, and private home loan interest fail the "wholly and exclusively for business" test under Sec. 37(1). Reclassify all ₹12.60 L to Drawings and follow the flat-loan clue directly into Stage 3!',
      hints: {
        level1: 'Does Sec. 37(1) allow 50% compromises on family holidays or private college tuition?',
        level2: 'Remember the red flag inside EX-04: personal flat loan interest links straight to Unsecured Loans!',
        level3: 'Disallow all ₹12.60 L → Drawings, Pre-S3 Profit = ₹56.60 L, and audit Unsecured Loans in Stage 3.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Audit Memo — Personal vs Business Separation & Cash Sales',
      prompt:
        'Draft a concise Stage 2 Audit Memo summarizing: (1) Unrecorded cash sales journal entry (₹28.00 L → Turnover ₹208.00 L; ₹3.00 L Co-op Bank asset); (2) True Cash Receipts % (16.83% > 5%) & Sec. 44AB consequence; (3) ₹12.60 L personal P&L add-backs (₹9.00 L OpEx + ₹3.60 L interest); and (4) Pre-Stage-3 Profit (₹56.60 L) plus the Stage 3 Unsecured Loans investigation trigger.',
      guidanceNote:
        'Show exact cumulative Drawings entering Stage 3 (₹12.00 + ₹25.00 + ₹12.60 = ₹49.60 L) and Profit bridge (₹16.00 + ₹28.00 + ₹12.60 = ₹56.60 L).',
      recommendedWords: '160–230 words',
      minWordCount: 110,
      modelAnswer: [
        'STAGE 2 PERSONAL VS BUSINESS & CASH-SALES MEMO — KONKAN SPICE',
        '1. Cash Sales Confirmed (EX-02): All ₹28.00 L Ratnagiri Co-op Bank deposits trace to counter spice sales (Z-tapes). Entry: Dr Co-op Bank ₹3.00 L + Dr Drawings ₹25.00 L / Cr Sales ₹28.00 L. True Turnover = ₹208.00 L (₹2.08 Cr).',
        '2. Tax Audit Trigger: True Cash Receipts = ₹35.00 L (₹7.00 + ₹28.00) ÷ ₹208.00 L = 16.83% (> 5%). Both Sec. 44AD presumptive relief and Sec. 44AB ₹10 Cr relaxation fail — mandatory Form 3CB–3CD Tax Audit applies.',
        '3. Personal P&L Add-Backs (EX-03/04): Reclassify ₹9.00 L disguised OpEx (holiday ₹3.50, tuition ₹3.00, home interior ₹2.50) + ₹3.60 L personal loan interest (flat loan ₹2.40, relative/car ₹1.20) = ₹12.60 L to Drawings u/s 37(1).',
        '4. Carry-Forward to Stage 3: Pre-Stage-3 Profit = ₹56.60 L (₹16.00 + ₹28.00 + ₹12.60). Cumulative Drawings = ₹49.60 L (₹12.00 + ₹25.00 + ₹12.60). Red flag: personal flat loan interest requires auditing the ₹22.00 L Unsecured Loans ledger in Stage 3.',
      ],
      keyTerms: [
        { term: '12.60', aliases: ['9.00', '3.60'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '16.83', aliases: ['35.00', '208.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '56.60', aliases: ['49.60'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '44AB', aliases: ['37(1)', 'VERIFY'], rubricPointId: 'r-01', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Cash-Sales Entry & 16.83% Tax Audit Trigger',
          detail: 'Posts Dr Co-op Bank ₹3 L / Dr Drawings ₹25 L / Cr Sales ₹28 L, computes 16.83% (> 5%), and flags mandatory Sec. 44AB.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Personal OpEx & Loan Interest Reclassification',
          detail: 'Identifies ₹9.00 L personal OpEx + ₹3.60 L personal interest = ₹12.60 L reclassified to Drawings u/s 37(1).',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Profit Bridge & Stage 3 Mixed-Loan Red Flag',
          detail: 'Reconciles Pre-S3 Profit ₹56.60 L & Drawings ₹49.60 L, explicitly flagging ₹22.00 L Unsecured Loans for Stage 3.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Walk through ₹28 L sales entry, 16.83% cash %, ₹12.60 L personal add-back, and ₹56.60 L Pre-S3 Profit.',
        level2: 'Include cumulative Drawings = ₹49.60 L (12 + 25 + 12.60).',
        level3: 'Highlight the Stage 3 red flag on personal flat loan interest inside ₹22.00 L Unsecured Loans.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Co-op Bank Cash Z-Tapes, OpEx Vouchers, Loan Interest Breakup, and Courier Bills.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Co-op Bank Retail Cash Deposits (EX-02)',
        description: '412 spice-counter cash/UPI deposits traced to daily Z-tapes',
        recordedAmountLabel: '₹28.00 L Unrecorded',
        vouchingResult: 'SALES & TAX AUDIT EXCEPTION: True Turnover = ₹208.00 L; Cash % = 16.83% (> 5%); ₹25 L Drawings + ₹3 L Bank Bal.',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'Disguised Personal OpEx & Interest (EX-03 & EX-04)',
        description: 'Maldives trip, B.Tech tuition, flat interior & flat loan interest',
        recordedAmountLabel: '₹12.60 L Personal',
        vouchingResult: 'DRAWINGS EXCEPTION: Reclassify ₹9.00 L OpEx + ₹3.60 L interest to Drawings; inspect ₹22 L Unsecured Loans in Stage 3!',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Wholesale Courier Dispatch Bills (EX-06)',
        description: '12 digital monthly NEFT invoices for wholesale sample parcels',
        recordedAmountLabel: '₹0.42 L OpEx',
        vouchingResult: 'Clean comparator: Genuine business dispatch costs.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — Off-Books Cash Sales & Disguised Personal Costs',
        prompt: 'Record the combined cash-sales & personal-expense findings carrying into Stage 3.',
        modelCondition: '₹28.00 L retail cash sales omitted from Tally; ₹12.60 L personal bills/interest booked in P&L.',
        modelCriteria: 'Income-tax Act Sec. 37(1), Sec. 44AB(a) 5% rule & Proprietorship Drawings.',
        modelEffect: 'Turnover ₹208.00 L (16.83% cash → mandatory Tax Audit); Pre-S3 Profit ₹56.60 L; Drawings ₹49.60 L; mixed-loan clue triggers Stage 3.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: 'Unrecorded Cash Sales (₹28.00 L) & 16.83% Tax Audit Trigger (EX-02)',
      summary: 'Reconciled all ₹28.00 L Co-op Bank spice deposits (₹25 L Drawings + ₹3 L Bank Bal.), lifting cash ratio to 16.83% and triggering Sec. 44AB.',
      provingExhibitIds: ['s2-ex-01', 's2-ex-02', 's2-ex-05'],
      standardReference: 'Sec. 44AB(a) & Sec. 44AD',
      detectionCalculationIds: ['s2-calc-02'],
      detectionDecisionIds: ['s2-dec-01', 's2-dec-02'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: 'Personal OpEx & Flat Loan Interest in P&L (₹12.60 L) (EX-03 & EX-04)',
      summary: 'Disallowed ₹9.00 L disguised OpEx + ₹3.60 L personal loan interest into Drawings, exposing the clue to Stage 3’s mixed personal loans.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-04'],
      standardReference: 'Sec. 37(1) & Proprietorship Drawings',
      detectionCalculationIds: ['s2-calc-01'],
      detectionDecisionIds: ['s2-dec-03'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Why does adding back ₹12.60 L of personal expenses NOT change Total Cash or Bank Balance?',
      standardReference: 'Proprietorship Double-Entry',
      suggestedAnswer:
        'The cash was already spent during the year — the adjustment only reclassifies the debit from P&L Expenses (OpEx/Interest) to Proprietor’s Drawings, increasing Net Profit by ₹12.60 L and increasing Drawings by ₹12.60 L with zero net effect on closing cash or equity.',
    },
    {
      id: 's2-fu-02',
      question: 'Why is the ₹2.40 L Apex Home Finance interest finding such a critical clue for Stage 3?',
      standardReference: 'Loan Completeness & Personal-Business Segregation',
      suggestedAnswer:
        'Where personal home-loan interest shows up inside business P&L, the underlying personal loan principal is very often mixed inside the business Balance Sheet’s Unsecured Loans ledger — which Stage 3 must inspect!',
    },
  ],
};
