import type { InterCaseDefinition } from '../types';
import { ENT_FIRM_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_FIRM_STAGE_3: InterCaseDefinition = {
  id: 'ent-firm-stage-3',
  clientId: 'ent-firm',
  caseCode: 'ENT-FIRM-S3',
  mode: 'inter',
  title: 'Stage 3: Capital & Current Accounts, Goodwill & Partner Loans',
  subtitle:
    'Derecognising Self-Generated Goodwill (₹20 L), Active Capital (₹130 L), Current Accounts (₹110.10 L) & Bank Loan Check',
  auditType:
    'Partnership Firm Complete Audit (Stage 3 of 4) — Sahyadri Precision Components (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Capital, Current A/cs, Goodwill & Partner Loans',
      penaltyPoints: 3,
      summary:
        'Verify Goodwill write-offs under AS 26, reclassify retired partners to Sec. 37 Loans, and rebuild Active Current Accounts using Stage 2 adjusted profit & drawings.',
      keyPoints: [
        'Self-Generated Goodwill (AS 26): Internally valued Goodwill raised via JV-01 (₹20.00 L) MUST be written off against Active Partners’ Capital in new PSR (40:40:20 → ₹8 L / ₹8 L / ₹4 L), reducing Active Capital from ₹150.00 L to ₹130.00 L.',
        'Retired Partner Loan (Sec. 37): Suresh Patil’s ₹40.00 L + ₹2.40 L (6% interest) = ₹42.40 L liability—never Partner Capital, regardless of bank Debt-Equity optics.',
        'Closing Active Current Accounts: Opening Current + Allowable Interest (12%/12%/0%) + Allowable Remuneration (₹10 L / ₹10 L / ₹0) + 40:40:20 Profit Share (₹68.00 L) − True Drawings (₹7.80 L / ₹2.50 L / ₹0) = ₹110.10 Lakhs.',
      ],
      references: [
        'AS 26 (Intangible Assets — Internally Generated Goodwill Ban)',
        'Indian Partnership Act, 1932 Sec. 37 & Bank Confirmation (SA 505)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore routine PF/ESIC challans (EX-06); focus on Stage 1–2 carry-over (EX-01), Goodwill JV-01 (EX-02), Capital/Loan table (EX-03), and Partner email (EX-04).',
        level2: 'Check JV-01 (₹20.00 L internal Goodwill) and how writing it off in 40:40:20 changes EX-03 Fixed Capital.',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Start with ₹190.00 L Draft Capital, remove Retired Suresh (₹40.00 L to Loan), then subtract the ₹20.00 L prohibited Goodwill write-off.',
        level2: 'Raghav (60 − 8 = 52) + Meera (60 − 8 = 52) + Vikram (30 − 4 = 26).',
        level3: 'Adjusted Active Partners’ Capital = ₹130.00 Lakhs (with Goodwill Asset = ₹0.00 L).',
      },
      testing: {
        level1: 'Recompute each active partner’s closing Current Account (EX-01 & EX-03): Op + Allowable Int + Allowable Rem + 40:40:20 of ₹68.00 L Profit − Adjusted Drawings.',
        level2: 'Raghav = 10 + 7.2 + 10 + 27.2 − 7.8 = 46.60; Meera = 8 + 7.2 + 10 + 27.2 − 2.5 = 49.90; Vikram = 0 + 0 + 0 + 13.6 − 0 = 13.60.',
        level3: 'Combined Closing Active Current Accounts = 46.60 + 49.90 + 13.60 = ₹110.10 Lakhs (plus Suresh Loan ₹42.40 L & Bank Loan ₹52.00 L).',
      },
      confrontation: {
        level1: 'Can a private valuer’s report put ₹20.00 L internal Goodwill on the Balance Sheet, or can Suresh stay in Equity to please Sahyadri Co-op Bank?',
        level2: 'Check EX-05 on AS 26 applicability and misstating Debt-Equity covenants.',
        level3: 'Reject Vikram & Raghav completely: eliminate ₹20.00 L Goodwill against Capital (→ ₹130.00 L) and show Suresh’s ₹42.40 L as Debt.',
      },
      'written-report': {
        level1: 'Present Adjusted Capital Table (₹130.00 L), Closing Current Accounts (₹110.10 L), Suresh Loan (₹42.40 L), and clean Bank Loan (₹52.00 L).',
        level2: 'Verify Asset/Liability balance: Assets ₹374.50 L = Equity (₹130 + ₹110.10) + Liabilities (₹42.40 + ₹52 + ₹40).',
        level3: 'Cite AS 26 Goodwill ban, Partnership Act Sec. 37, and warn that Suresh’s unresolved loan sets up Stage 4’s dispute.',
      },
    },
  },

  briefing: {
    clientName: 'M/s Sahyadri Precision Components',
    entityProfile: 'Registered Partnership Firm · Stages 1 & 2 Carry-Over Applied · Nashik (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Capital, Current, Goodwill & Loans',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'AS 26 (Internally Generated Goodwill Prohibition)',
      'Indian Partnership Act, 1932 Sec. 37 (Retired Partner Liability)',
      'SA 505 (External Bank Loan Confirmation — ₹52.00 L Term Loan)',
    ],
    background: [
      'With Stage 1 (Suresh ₹40.00 L retired; Vikram no deed) and Stage 2 (₹68.00 L Adjusted Profit; ₹7.80 L Raghav Drawings; ₹16.80 L Permissible Interest; ₹20.00 L Remuneration) locked in, Stage 3 audits Fixed Capital, Current Accounts, the ₹20.00 L Goodwill asset, and the ₹52.00 L Sahyadri Co-op Bank Loan.',
      'Draft Balance Sheet carries ₹20.00 Lakhs of Goodwill raised via JV-01 on 01 April 2025, inflating Partners’ Capital.',
      'Audit EX-01 to EX-06 to eliminate prohibited Goodwill, rebuild Active Capital & Current Accounts, verify the Bank Loan, and reject Vikram & Raghav’s Debt-Equity pushback.',
    ],
    objectives: [
      'Reverse ₹20.00 L self-generated Goodwill against Active Partners’ Capital in new PSR (40:40:20).',
      'Reclassify Retired Partner Suresh Patil to a ₹42.40 L Sec. 37 Loan and compute ₹130.00 L Adjusted Active Capital.',
      'Rebuild closing Current Accounts (Raghav ₹46.60 L, Meera ₹49.90 L, Vikram ₹13.60 L = ₹110.10 L) and verify ₹52.00 L Bank Loan.',
      'Reject Debt-Equity window-dressing pushbacks and reconcile Balance Sheet equity + liabilities (₹374.50 L).',
    ],
    financialSnapshot: [
      { label: 'Draft Fixed Capital', value: '₹190.00 Lakhs', sublabel: 'Incl. ₹40 L Suresh & ₹20 L Goodwill' },
      { label: 'Goodwill (JV-01)', value: '₹20.00 Lakhs', sublabel: 'Internal Valuation 01 Apr 2025' },
      { label: 'Stage 2 Adj. Net Profit', value: '₹68.00 Lakhs', sublabel: 'Shared 40:40:20 (27.2 / 27.2 / 13.6)' },
      { label: 'Bank Term Loan', value: '₹52.00 Lakhs', sublabel: 'Sahyadri Co-op Bank Confirmed' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Self-generated Goodwill never belongs on a Balance Sheet! Write it off cleanly in the new 40:40:20 ratio, carry every Stage 2 interest, salary, and drawing figure into Current Accounts, and never hide Suresh’s debt inside Equity."',
  },

  exhibits: ENT_FIRM_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted Active Partners’ Fixed Capital (After Suresh Reclass & Goodwill Write-Off)',
      prompt:
        'Start from Draft Fixed Capital (₹190.00 L), move Retired Partner Suresh Patil (₹40.00 L) to Sec. 37 Loan, and write off ₹20.00 L self-generated Goodwill (EX-02) against Active Partners in 40:40:20 ratio to find Adjusted Active Fixed Capital (in ₹ Lakhs).',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 130.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 130.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-02', 's3-ex-03'],
      solutionSteps:
        'Active Partners pre-Goodwill write-off = Raghav ₹60 L + Meera ₹60 L + Vikram ₹30 L = ₹150.00 L (excluding Retired Suresh ₹40.00 L). Less ₹20.00 L Goodwill write-off (Raghav ₹8.00 L, Meera ₹8.00 L, Vikram ₹4.00 L) → Adjusted Active Capital = ₹52.00 L + ₹52.00 L + ₹26.00 L = ₹130.00 Lakhs.',
      hints: {
        level1: 'Exclude Suresh’s ₹40.00 L retired capital, then deduct the ₹20.00 L Goodwill written off.',
        level2: '₹190.00 L − ₹40.00 L − ₹20.00 L (split 8 / 8 / 4 across 52 / 52 / 26).',
        level3: '₹52.00 + ₹52.00 + ₹26.00 = ₹130.00 Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Combined Closing Balance of Active Partners’ Current Accounts',
      prompt:
        'Using Stage 1–2 carried-over rules in EX-01 and EX-03, compute the combined closing credit balance (in ₹ Lakhs) of Raghav Deshpande, Meera Kulkarni, and Vikram Joshi’s Current Accounts (Op + Allowable Int + Allowable Rem + 40:40:20 of ₹68.00 L Profit − Adjusted Drawings).',
      formatHint: 'Enter combined closing Current Accounts in ₹ Lakhs up to 2 decimal places (e.g., 110.10).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 110.1,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-03'],
      solutionSteps:
        'Raghav = 10.00 + 7.20 + 10.00 + 27.20 − 7.80 = ₹46.60 L; Meera = 8.00 + 7.20 + 10.00 + 27.20 − 2.50 = ₹49.90 L; Vikram = 0.00 + 0.00 + 0.00 + 13.60 − 0.00 = ₹13.60 L. Total Closing Active Current Accounts = 46.60 + 49.90 + 13.60 = ₹110.10 Lakhs.',
      hints: {
        level1: 'Calculate each active partner’s closing Current Account separately using EX-01 items 1 & 2.',
        level2: 'Do not forget Raghav’s adjusted drawings (₹3.00 + ₹4.80 = ₹7.80 L) and Vikram’s 20% share of ₹68.00 L (₹13.60 L).',
        level3: '₹46.60 L + ₹49.90 L + ₹13.60 L = ₹110.10 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: 'Accounting for Self-Generated Goodwill & Sahyadri Bank Loan (EX-02 & EX-03)',
      context:
        'Audit JV-01 (₹20.00 L Goodwill raised on 01 April 2025) and the ₹52.00 L Sahyadri Co-op Bank Loan confirmation.',
      prompt: 'Which treatment complies with AS 26 and external loan confirmation evidence?',
      options: [
        {
          id: 'opt-a',
          text: 'Write off ₹20 L Goodwill in 40:40:20 (8/8/4 → ₹0); confirm Bank Loan at ₹52 L (₹12 L <12m).',
        },
        {
          id: 'opt-b',
          text: 'Keep ₹20 L Goodwill permanently on the valuer report and write back ₹12 L of the Bank Loan.',
        },
        {
          id: 'opt-c',
          text: 'Amortise ₹20.00 L Goodwill over 10 years (₹2 L/yr to P&L), carrying ₹18.00 L on Balance Sheet.',
        },
        {
          id: 'opt-d',
          text: 'Write off ₹4.00 L Goodwill specifically against retired partner Suresh Patil’s balance, lowering his u/s 37 loan to ₹36.00 L.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-03', 's3-ex-05'],
      weight: 1,
      standardReference: 'AS 26 Para 35/50 & SA 505 External Confirmation',
      debriefExplanation:
        'Self-generated goodwill where no consideration was paid CANNOT be recognised as an asset (nor amortised—AS 26 bans capitalisation outright). Writing off ₹20.00 L against Active Partners (8/8/4) keeps Suresh Patil’s agreed ₹40.00 L intact while Bank Loan ₹52.00 L reconciles cleanly.',
      hints: {
        level1: 'Check EX-02 & EX-05: was any cash/consideration paid for the ₹20.00 L Goodwill?',
        level2: 'Remember Stage 1–2 left Suresh Patil’s retirement entitlement at ₹40.00 L (+ ₹2.40 L u/s 37 interest = ₹42.40 L).',
        level3: 'Select writing off ₹20.00 L Goodwill in 40:40:20 (8/8/4) and confirming Bank Loan cleanly at ₹52.00 L.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: 'Reconciling Active Current Accounts & Retired Partner Liability (EX-01 & EX-03)',
      context:
        'After writing off Goodwill and applying Stage 2 profit (₹68.00 L) & drawings, verify the final Partner Capital, Current, and Retired Loan balances.',
      prompt: 'Which set of adjusted closing balances accurately reconciles the Partner Equity & Retired Liability section?',
      options: [
        {
          id: 'opt-c',
          text: 'Capital ₹130 L (52/52/26); Current ₹110.10 L (46.60/49.90/13.60); Suresh u/s 37 Loan ₹42.40 L.',
        },
        {
          id: 'opt-a',
          text: 'Capital ₹150 L (60/60/30); Current ₹110.10 L; Suresh Loan ₹46.00 L (40 + 15% interest).',
        },
        {
          id: 'opt-b',
          text: 'Capital ₹130 L; Current ₹114.90 L (omitting ₹4.80 L drawings); Suresh Loan ₹42.40 L.',
        },
        {
          id: 'opt-d',
          text: 'Active Capital ₹170.00 L (keeping retired Suresh inside Capital); Current ₹104.10 L; Retired Loan ₹0.00 L.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s3-ex-01', 's3-ex-02', 's3-ex-03'],
      weight: 1.5,
      standardReference: 'Partnership Accounting, Stages 1–2 Carry-Over & Sec. 37',
      debriefExplanation:
        'Summing Adjusted Active Capital (₹130.00 L) + Closing Active Current Accounts (₹110.10 L) + Suresh Retired Loan (₹42.40 L) + Bank Loan (₹52.00 L) + Payables (₹40.00 L) equals ₹374.50 L—matching Tangible Assets (₹160 + ₹140 + ₹74.50 = ₹374.50 L) to the exact rupee!',
      hints: {
        level1: 'Verify all three sums: Active Capital (₹130.00 L), Active Current (₹110.10 L), and Suresh Loan (₹40 + ₹2.40).',
        level2: 'Check Raghav’s Current Account specifically: did you deduct ₹7.80 L total drawings?',
        level3: 'Select Active Capital ₹130.00 L, Active Current ₹110.10 L, and Retired Loan ₹42.40 L.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Vikram & Raghav Oppose Goodwill Write-Off & Debt-Equity Reclassification',
      context:
        'In EX-04, Vikram Joshi & Raghav Deshpande insist on retaining ₹20.00 L Goodwill (citing an external valuer report) and keeping Suresh’s ₹40.00 L inside Capital to preserve Sahyadri Bank’s Debt-Equity ratio.',
      dialogue: [
        {
          speaker: 'Vikram Joshi & Raghav Deshpande',
          role: 'Partners',
          statement:
            'An external valuer priced our brand at ₹20.00 L, so keep Goodwill on the Balance Sheet! And keep Uncle Suresh’s ₹40.00 L inside Capital so Sahyadri Bank’s Debt-Equity covenant looks healthy.',
        },
      ],
      prompt: 'How must the auditor respond to the Partners’ Debt-Equity and Goodwill pushback?',
      options: [
        {
          id: 'opt-d',
          text: 'Reject both: AS 26 bars self-generated Goodwill and hiding ₹42.40 L debt as Equity misleads bank (SA 705).',
        },
        {
          id: 'opt-a',
          text: 'Keep Suresh’s ₹40 L in Equity with a footnote since Co-op Banks are outside Schedule III.',
        },
        {
          id: 'opt-b',
          text: 'Keep ₹20 L Goodwill on valuer affidavit; move only ₹2.40 L interest into Debt for now.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify ₹20.00 L Goodwill into Plant & Machinery (raising Fixed Assets to ₹180.00 L) to preserve Capital at ₹150.00 L for bank ratios.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'AS 26, Partnership Act Sec. 37 & SA 705',
      debriefExplanation:
        'A valuer’s opinion cannot legitimise unpurchased self-generated Goodwill (AS 26), and hiding ₹42.40 L of outgoing partner debt inside Equity Capital specifically to deceive a lending bank on Debt-Equity covenants destroys true and fair view presentation.',
      hints: {
        level1: 'Does an external valuation certificate allow capitalising self-generated goodwill under AS 26?',
        level2: 'Can a retired partner’s debt stay inside Capital just to make a bank’s Debt-Equity ratio look better?',
        level3: 'Reject both demands completely: derecognise ₹20.00 L Goodwill and report Suresh’s ₹42.40 L as Debt (or qualify SA 705).',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Verification Memo — Capital, Current Accounts, Goodwill & Loans Reconciliation',
      prompt:
        'Draft a concise Stage 3 Partner Equity & Debt Verification Memo reconciling: (1) Elimination of ₹20.00 L self-generated Goodwill (AS 26); (2) Rebuilt Fixed Capital (₹130.00 L) and Closing Current Accounts (₹110.10 L) integrating Stages 1 & 2; and (3) Retired Partner Loan (₹42.40 L) & clean Sahyadri Bank Loan (₹52.00 L).',
      guidanceNote:
        'Show partner-wise Fixed Capital (52 / 52 / 26 = ₹130.00 L), Current Accounts (46.60 / 49.90 / 13.60 = ₹110.10 L), Suresh Retired Loan u/s 37 (₹42.40 L), clean Bank Loan (₹52.00 L), rejection of Debt-Equity window-dressing, and exact Asset = Equity + Liability footing (₹374.50 L).',
      recommendedWords: '180–250 words',
      minWordCount: 122,
      modelAnswer: [
        'STAGE 3 CAPITAL, CURRENT, GOODWILL & LOANS MEMO — SAHYADRI PRECISION COMPONENTS',
        '1. Self-Generated Goodwill Derecognition (EX-02/05): JV-01 (₹20.00 L internal valuation) lacks external purchase consideration and violates AS 26. Written off in new PSR (40:40:20: Raghav ₹8 L, Meera ₹8 L, Vikram ₹4 L), leaving Goodwill = ₹0.00 L.',
        '2. Rebuilt Fixed Capital & Retired Loan (EX-01/03): Moving Suresh Patil (₹40.00 L + ₹2.40 L 6% u/s 37 interest = ₹42.40 L Liability) out of Equity yields Adjusted Active Capital = ₹130.00 Lakhs (Raghav ₹52.00 L, Meera ₹52.00 L, Vikram ₹26.00 L). Partners’ request to disguise Suresh inside Equity for Debt-Equity covenants is rejected.',
        '3. Closing Active Current Accounts (Post Stages 1–2): Raghav ₹46.60 L (10 + 7.2 + 10 + 27.2 − 7.8); Meera ₹49.90 L (8 + 7.2 + 10 + 27.2 − 2.5); Vikram ₹13.60 L (0 + 0 + 0 + 13.6 − 0) = ₹110.10 Lakhs.',
        '4. External Loan & Footing Check: Sahyadri Bank Term Loan verified cleanly at ₹52.00 L. Total Adjusted Equity & Liabilities (130 + 110.10 + 42.40 + 52 + 40) = ₹374.50 L = Total Tangible Assets.',
      ],
      keyTerms: [
        { term: '130.00', aliases: ['52.00', '26.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '110.10', aliases: ['46.60', '49.90', '13.60'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '20.00', aliases: ['AS 26', 'Goodwill'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '42.40', aliases: ['52.00', '374.50'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Self-Generated Goodwill Derecognition & Active Capital',
          detail: 'Writes off ₹20.00 L Goodwill in 40:40:20 and derives ₹130.00 L Adjusted Active Capital (52 / 52 / 26).',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Closing Current Accounts & Retired Partner Loan',
          detail: 'Reconciles ₹110.10 L Active Current (46.60 / 49.90 / 13.60) plus ₹42.40 L Suresh Loan & clean ₹52.00 L Bank Loan.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Debt-Equity Pushback Refutation & ₹374.50 L Balance Check',
          detail: 'Rejects bank Debt-Equity window-dressing, confirms ₹374.50 L Asset/Liability reconciliation, and marks.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Show Goodwill write-off (₹20 L → ₹0), Active Capital (₹130 L), Current Accounts (₹110.10 L), and Loans (₹42.40 L & ₹52 L).',
        level2: 'Verify every Current Account uses Stage 2 profit shares (27.2 / 27.2 / 13.6) and Raghav’s ₹7.80 L drawings.',
        level3: 'Include the final Balance Sheet check (₹374.50 L) and reject the Debt-Equity pushback.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Goodwill JV-01, Partner Capital/Current reconciliations, Sahyadri Bank Loan confirmation, and PF/ESIC distractor.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'Goodwill JV-01 (EX-02)',
        description: '₹20.00 L Goodwill Raised on 01 Apr 2025 Internal Valuation',
        recordedAmountLabel: '₹20.00 L Intangible',
        vouchingResult: 'AS 26 EXCEPTION: Self-generated Goodwill with zero cash consideration must be written off against Active Capital in 40:40:20 (8/8/4).',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Capital & Current Re-Computation (EX-01 & EX-03)',
        description: 'Reclass Suresh ₹40 L & Integrate Stage 2 Profit (₹68 L) / Drawings (₹10.30 L)',
        recordedAmountLabel: '₹130 L Cap · ₹110.10 L Curr',
        vouchingResult: 'EQUITY EXCEPTION RESOLVED: Active Capital = ₹130.00 L; Active Current = ₹110.10 L; Retired Suresh Loan = ₹42.40 L (Liability).',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'Sahyadri Co-op Bank Loan Confirmation (EX-03)',
        description: 'Term Loan Principal ₹52.00 L & ₹12.00 L Due < 12 Months',
        recordedAmountLabel: '₹52.00 L Bank Loan',
        vouchingResult: 'Clean external confirmation: Principal and interest verified 100% accurately.',
        linkedExhibitId: 's3-ex-03',
        hasException: false,
      },
      {
        id: 's3-smp-04',
        referenceCode: 'S3-04',
        area: 'Shop-Floor Workers PF & ESIC Challans (EX-06)',
        description: '12 Monthly Statutory Payroll Remittances',
        recordedAmountLabel: '₹4.10 L OpEx',
        vouchingResult: 'Clean comparator: Deposited on time with zero overlap into partner accounts.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Carry-Over Finding — ₹374.50 L Adjusted Balance Sheet & Unsettled Suresh Loan',
        prompt: 'Record Stage 3’s closing Balance Sheet structure carrying into Stage 4 Partner Dispute.',
        modelCondition: 'Self-generated Goodwill ₹20.00 L removed and Retired Partner Suresh Patil moved to ₹42.40 L Sec. 37 Liability.',
        modelCriteria: 'AS 26 & Indian Partnership Act Sec. 37.',
        modelEffect: 'Adjusted Assets = Equity & Liabilities = ₹374.50 L; sets up Stage 4’s formal Sec. 37 dispute from Suresh Patil.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: 'Derecognising ₹20.00 L Self-Generated Goodwill & Active Capital Reconciliation (EX-02)',
      summary: 'Removed prohibited internal Goodwill (JV-01) in 40:40:20 PSR, yielding ₹130.00 L Active Capital and rejecting bank Debt-Equity pushback.',
      provingExhibitIds: ['s3-ex-02', 's3-ex-04', 's3-ex-05'],
      standardReference: 'AS 26 & Partnership Accounting',
      detectionCalculationIds: ['s3-calc-01'],
      detectionDecisionIds: ['s3-dec-01', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: 'Rebuilding Active Current Accounts (₹110.10 L) & Suresh Loan (₹42.40 L) (EX-01 & EX-03)',
      summary: 'Carried Stage 1–2 findings cleanly into closing Current Accounts (₹46.60 + ₹49.90 + ₹13.60 = ₹110.10 L) and Suresh’s ₹42.40 L Loan.',
      provingExhibitIds: ['s3-ex-01', 's3-ex-03'],
      standardReference: 'Partnership Act Sec. 37 & SA 505',
      detectionCalculationIds: ['s3-calc-02'],
      detectionDecisionIds: ['s3-dec-02'],
      detectionSampleIds: ['s3-smp-02', 's3-smp-03'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why was the ₹20.00 L Goodwill written off specifically against Raghav, Meera, and Vikram in 40:40:20 rather than deducting ₹4.00 L from Suresh Patil?',
      standardReference: 'AS 26 & ICAI Partnership Retirement Accounting',
      suggestedAnswer:
        'Suresh Patil retired on 31 March 2025 with a crystallised settlement value of ₹40.00 L (including ₹4.00 L retiring goodwill share). Under AS 26, raising an intangible asset is banned, so the remaining continuing/gaining partners (40:40:20) absorb the ₹20.00 L write-off through Capital (8/8/4), leaving Suresh’s ₹40.00 L debt untouched.',
    },
    {
      id: 's3-fu-02',
      question: 'How does Stage 3’s ₹42.40 L Sec. 37 Retired Partner Liability create legal tension in Stage 4?',
      standardReference: 'Indian Partnership Act, 1932 Sec. 37',
      suggestedAnswer:
        'Because Suresh’s ₹40.00 L remained unsettled without final agreement throughout FY 2025–26, Sec. 37 entitles Suresh (at his option) to claim EITHER 6% p.a. interest (₹2.40 L) OR the proportionate profit share earned from using his ₹40.00 L inside the business—triggering his Stage 4 Advocate Notice!',
    },
  ],
};
