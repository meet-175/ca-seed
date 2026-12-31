import type { InterCaseDefinition } from '../types';
import { ENT_MSCS_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_MSCS_STAGE_2: InterCaseDefinition = {
  id: 'ent-mscs-stage-2',
  clientId: 'ent-mscs',
  caseCode: 'ENT-MSCS-S2',
  mode: 'inter',
  title: 'Stage 2: Test Loans & Book-Entry-Only Transactions',
  subtitle:
    'CORE TWIST: ₹28.00 L Zero-Cash Book Entries (₹18 L Evergreened Loan + ₹10 L Fake Interest!) → Profit Drops ₹40 → ₹20.00 L!',
  auditType:
    'Multi-State Co-operative Society Complete Audit (Stage 2 of 4) — Sahyadri Interstate Agro & Credit MSCS Ltd. (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Sec. 73(2)(b) Book-Entry-Only Transactions',
      penaltyPoints: 3,
      summary:
        'A journal entry cannot create real cash recovery or real interest income! MSCS Act Sec. 73(2)(b) puts a statutory spotlight on transactions represented merely by book entries that hide defaults or inflate profits.',
      keyPoints: [
        'CORE TWIST (EX-02): JV-904 (₹18.00 L evergreened loan) + JV-912 (₹10.00 L fake interest) = ₹28.00 L ZERO-cash book entries!',
        'Impairment (EX-03): Konkan Agro Traders (Director’s cousin) has only ₹8.00 L collateral vs ₹18.00 L → +₹10.00 L doubtful loan provision!',
        'Adjusted Profit (EX-04): ₹40.00 L Draft − ₹10.00 L fake interest − ₹10.00 L doubtful provision = ₹20.00 Lakhs!',
      ],
      references: [
        'MSCS Act Sec. 73(2)(a) & (b)',
        'SA 500 Audit Evidence, SA 550 Related Parties & SA 240',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean dairy loan (EX-06). Focus on Manual JV Ledger (EX-02), Konkan Agro File (EX-03), and Clearing Breakdown (EX-04).',
        level2: 'Spot ₹28.00 L zero-cash book entries, Director cousin evergreening & ₹10.00 L fake interest!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum JV-904 (₹18.00 L) and JV-912 (₹10.00 L) in EX-02.',
        level2: '18.00 + 10.00.',
        level3: 'Total Book-Entry-Only Transactions = 28.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract BOTH ₹10.00 L fake JV-912 interest AND ₹10.00 L Konkan Agro doubtful provision from Draft Profit (₹40.00 L).',
        level2: '40.00 − 10.00 − 10.00.',
        level3: 'Adjusted Net Profit = 20.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does calling JV-904 a "fresh renewal loan" cure 14 months of non-payment with zero cash flow?',
        level2: 'Check EX-05: NO — it is classic evergreening + fake interest reportable under Sec. 73(2)(b)!',
        level3: 'Refuse accepting JV-904/912 — book ₹10 L provision, reverse ₹10 L fake interest & escalate ₹28 L book entries!',
      },
      'written-report': {
        level1: 'State ₹28 L book entries (₹18 L evergreened + ₹10 L fake interest), ₹10 L provision → Profit ₹40 → ₹20.00 L & Clearing ₹24 → ₹14.00 L!',
        level2: 'Note clean ₹6.00 L RTGS dairy loan & Director cousin link (SA 550).',
        level3: 'Launch Stage 3’s Sec. 64 Vindhya Infra check & Sec. 63 Reserve/Education Fund calculation on ₹20.00 L profit!',
      },
    },
  },

  briefing: {
    clientName: 'Sahyadri Interstate Agro & Credit MSCS Ltd.',
    entityProfile: 'Stage 2 — Loans, Related-Party Evergreening & Book-Entry-Only Audit (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Forensic Journal & Bank-Flow Testing',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'MSCS Act Sec. 73(2)(a) & (b) — Loan Security & Book Entries',
      'SA 500 Audit Evidence & SA 550 Related Parties',
      'AS 28 / Loan Impairment Provisioning Principles',
    ],
    background: [
      'Refusing the CEO’s Stage 1 scope limit just paid off massively: pulling the "Manual JV-Only Clearing" ledger uncovers the CORE TWIST — ₹28.00 Lakhs of transactions executed PURELY through journal vouchers with ₹0.00 bank cash movement!',
      'JV-904 (₹18.00 L) rolled over a 14-month defaulted loan to Konkan Agro Traders (Director Mahesh Sawant’s cousin’s firm, collateral worth only ₹8.00 L!) while JV-912 (₹10.00 L) credited fake interest straight into Profit & Loss by debiting Inter-State Clearing!',
      'Quantify the ₹28.00 L book-entry exposure, reverse ₹10.00 L fake interest, book ₹10.00 L doubtful provision (Profit ₹40 → ₹20.00 L!), and carry forward into Stage 3.',
    ],
    objectives: [
      'Quantify Total Book-Entry-Only Transactions = ₹28.00 Lakhs (₹18 L + ₹10 L).',
      'Reverse ₹10.00 L fake JV-912 interest (Clearing ₹24 → ₹14 L; Income ₹120 → ₹110 L).',
      'Book ₹10.00 L Doubtful Loan Provision on Konkan Agro (Prov ₹50 → ₹60 L).',
      'Lock Adjusted Net Profit = ₹20.00 Lakhs & trigger Stage 3 Sec. 63/64 testing.',
    ],
    financialSnapshot: [
      { label: 'Book-Entry Total', value: '₹28.00 Lakhs', sublabel: '₹18 L loan + ₹10 L fake int.' },
      { label: 'Bank Cash Flow', value: '₹0.00 Lakhs', sublabel: '100% paper entries!' },
      { label: 'Doubtful Provision', value: '₹10.00 Lakhs', sublabel: '₹18 L loan − ₹8 L security' },
      { label: 'Adjusted Net Profit', value: '₹20.00 Lakhs', sublabel: '₹40 − ₹10 − ₹10 L!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Vikram Kulkarni: "Textbook MSCS exam scenario! Imagine if we had caved to the CEO’s Stage 1 request to skip clearing JVs — half their reported profit (₹20 L out of ₹40 L!) was pure smoke and mirrors."',
  },

  exhibits: ENT_MSCS_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Total Book-Entry-Only Transactions Under Sec. 73(2)(b) (₹ Lakhs)',
      prompt:
        'Using EX-02, sum both zero-cash manual journal vouchers (JV-904 evergreened loan + JV-912 fake interest income) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 28.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 28.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-02'],
      solutionSteps:
        'JV-904 evergreened loan renewal (₹18.00 L) + JV-912 fictitious clearing interest (₹10.00 L) = ₹28.00 Lakhs total book-entry-only transactions with ₹0.00 bank cash flow!',
      hints: {
        level1: 'Add both journal voucher amounts in EX-02.',
        level2: '18.00 + 10.00.',
        level3: 'Total Book-Entry-Only Transactions = 28.00 ₹ Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Adjusted Net Profit After Reversal & Doubtful Provision (₹ Lakhs)',
      prompt:
        'Using EX-03 and EX-04, adjust Draft Net Profit (₹40.00 L) for: (a) ₹10.00 L fake JV-912 interest reversal; and (b) ₹10.00 L doubtful loan provision on Konkan Agro Traders (₹18 L − ₹8 L security).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 20.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 20.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-03', 's2-ex-04'],
      solutionSteps:
        'Draft Net Profit ₹40.00 L − ₹10.00 L fake JV-912 interest − ₹10.00 L doubtful provision = ₹20.00 Lakhs! (Adjusted Income = ₹110.00 L; Adjusted Expenses = ₹90.00 L; Adjusted Net Profit = ₹20.00 L!)',
      hints: {
        level1: 'Start from ₹40.00 L and subtract ₹10.00 L and ₹10.00 L.',
        level2: '40.00 − 20.00.',
        level3: 'Adjusted Net Profit = 20.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: 'JV-904 (₹18 L Loan Rollover) & JV-912 (₹10 L Clearing Interest) (EX-02)',
      context:
        'Both vouchers passed with zero bank cash movement — closing a defaulted loan to a Director’s cousin and inflating Interest Income by ₹10.00 L.',
      prompt: 'How must these entries be classified under MSCS Act Sec. 73(2)(b)?',
      options: [
        {
          id: 'opt-d',
          text: 'Report ALL ₹28.00 L specifically as prejudicial book-entry-only transactions under Sec. 73(2)(b), plus related-party/security failure under Sec. 73(2)(a) & SA 550 — escalating directly to the Central Registrar!',
        },
        {
          id: 'opt-a',
          text: 'Report only ₹10.00 L fake interest; accept JV-904 as a normal loan renewal.',
        },
        {
          id: 'opt-b',
          text: 'Accept both because debit equals credit in the Trial Balance.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify ₹28.00 L as "Other Non-Current Assets" with no disclosure.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'MSCS Act Sec. 73(2)(a)–(b) & SA 550',
      debriefExplanation:
        'A balanced journal entry proves NOTHING about economic reality! Rolling over a defaulted related-party loan and booking uncollected clearing interest are classic prejudicial book-entry transactions.',
      hints: {
        level1: 'Does Debit = Credit in a journal voucher prove real cash recovery?',
        level2: 'Check EX-02: ₹18 L loan rollover + ₹10 L fake interest = ₹28.00 L!',
        level3: 'Report all ₹28.00 L as prejudicial book-entry transactions under Sec. 73(2)(b)!',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: 'Accounting Adjustments for JV-912 & Konkan Agro Collateral Gap (EX-03/04)',
      context:
        'Konkan Agro holds ₹18.00 L loan vs ₹8.00 L realizable collateral, and ₹10.00 L fictitious clearing interest inflates Draft Income.',
      prompt: 'Which journal adjustments must be booked before closing FY 2025–26 accounts?',
      options: [
        {
          id: 'opt-a',
          text: 'Reverse ₹10.00 L fake interest (Clearing ₹24 → ₹14 L; Income ₹120 → ₹110 L) AND record ₹10.00 L Doubtful Loan Provision (Provisions ₹50 → ₹60 L) — reducing Net Profit ₹40.00 → ₹20.00 Lakhs!',
        },
        {
          id: 'opt-b',
          text: 'Leave Draft Profit at ₹40.00 L and add a brief footnote only.',
        },
        {
          id: 'opt-c',
          text: 'Reverse ₹10.00 L fake interest but skip the ₹10.00 L doubtful provision.',
        },
        {
          id: 'opt-d',
          text: 'Write off all ₹420.00 L member loans.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-04'],
      weight: 1.25,
      standardReference: 'SA 500 & Co-op Revenue/Impairment Principles',
      debriefExplanation:
        'Half of the reported profit (₹20 L out of ₹40 L!) was illusory! Both entries are essential to prevent overstating Adjusted Net Profit and Sec. 63 reserve appropriations in Stage 3.',
      hints: {
        level1: 'Calculate collateral shortfall: ₹18.00 L loan − ₹8.00 L security.',
        level2: 'Remember ₹10.00 L fake interest ALSO needs reversal out of Clearing & Income.',
        level3: 'Pass both ₹10.00 L adjustments → Adjusted Net Profit = ₹20.00 L.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Director Sawant Calls Evergreening "Normal Agricultural Support"',
      context:
        'Director Mahesh Sawant defends his cousin’s ₹18.00 L JV-904 rollover as "flexible cooperative support" and asks you to drop Sec. 73(2)(b) comments.',
      dialogue: [
        {
          speaker: 'Shri Mahesh Sawant',
          role: 'Board Director',
          statement:
            'Konkan Agro is my cousin’s firm — we’re just helping a distressed member with a paper rollover! Leave Sec. 73(2)(b) out of the report.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Reject the excuse — undisclosed related-party evergreening with expired collateral hides bad debts from members and the Central Registrar! Retain the ₹10.00 L provision, reverse ₹10.00 L fake interest, and report full ₹28.00 L book-entry exposure.',
        },
        {
          id: 'opt-a',
          text: 'Accept the cultural explanation and erase JV-904 findings.',
        },
        {
          id: 'opt-c',
          text: 'Accept ₹0 provision if the Director sends a WhatsApp promise.',
        },
        {
          id: 'opt-d',
          text: 'Omit the cousin’s relationship from the audit working papers.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'SA 550 Related Parties & MSCS Act Sec. 73(2)',
      debriefExplanation:
        'Genuine agricultural relief is transparent and formally approved — NEVER a hidden cousin rollover with zero cash flow and fake interest credits!',
      hints: {
        level1: 'Does helping a Director’s cousin excuse hiding 14 months of non-payment via JV-904?',
        level2: 'Check SA 550 & Sec. 73(2)(a)–(b): related-party conflict + zero security + zero cash!',
        level3: 'Reject the excuse — book ₹10 L provision, reverse ₹10 L fake int & report full ₹28 L.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Working Paper — ₹28.00 L Book-Entry Twist & ₹20.00 L Profit',
      prompt:
        'Document all Stage 2 findings: (1) ₹28.00 L zero-cash book-entry transactions (JV-904 ₹18.00 L evergreened loan to Director’s cousin Konkan Agro + JV-912 ₹10.00 L fake clearing interest); (2) ₹10.00 L doubtful loan provision (₹18 L − ₹8 L security → Provisions ₹50 → ₹60 L); (3) Reversal of ₹10.00 L fake interest (Clearing ₹24 → ₹14 L; Profit ₹40 → ₹20.00 L); and (4) Stage 3 Sec. 63/64 carry-over.',
      guidanceNote:
        'Cite exact figures (₹28 L, ₹18 L, ₹10 L, ₹8 L, ₹60 L, ₹14 L, ₹20 L), clean ₹6.00 L dairy loan, and Sec. 73(2)(b).',
      recommendedWords: '150–220 words',
      minWordCount: 96,
      modelAnswer: [
        'STAGE 2 WORKING PAPER — BOOK-ENTRY-ONLY TRANSACTIONS & LOAN AUDIT',
        '1. Core Twist — Sec. 73(2)(b) (EX-02): Two manual JVs totaled ₹28.00 L with ₹0.00 bank cash flow: JV-904 (₹18.00 L) evergreened a 14-month defaulted loan to Konkan Agro Traders (Director Mahesh Sawant’s cousin — SA 550!); JV-912 (₹10.00 L) credited fake interest via Inter-State Clearing.',
        '2. Adjustments & Profit Crash (EX-03/04): Booked ₹10.00 L doubtful loan provision (₹18 L − ₹8 L collateral → Provisions ₹50 → ₹60 L) AND reversed ₹10.00 L fake JV-912 interest (Clearing ₹24 → ₹14 L; Income ₹120 → ₹110 L). Adjusted Net Profit = ₹40.00 − ₹10.00 − ₹10.00 = ₹20.00 L! Clean comparator: ₹6.00 L RTGS dairy loan verified.',
        '3. Stage 3 Carry-Over: Compute Sec. 63 statutory appropriations (25% Reserve + 1% Education Fund) strictly on Adjusted ₹20.00 L profit & test ₹25.00 L Vindhya Infra private equity under Sec. 64!',
      ],
      keyTerms: [
        { term: '28.00', aliases: ['18.00', '10.00', 'JV-904'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Konkan Agro', aliases: ['JV-912', '73(2)', 'evergreen'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '20.00', aliases: ['14.00', '60.00', 'provision'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['Stage 3', 'SA 550', 'Sec. 63'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Book-Entry-Only Identification (Core Twist)',
          detail: 'Traces ₹18 L evergreened JV-904 + ₹10 L fake JV-912 = ₹28.00 L zero-cash exposure & cousin link.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Exact Profit & Balance Adjustments',
          detail: 'Reverses ₹10 L interest (Clearing → ₹14 L), books ₹10 L provision (→ ₹60 L) → Profit ₹20.00 L.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Clean Sample & Stage 3 Link',
          detail: 'Notes clean ₹6.00 L dairy loan & carries ₹20.00 L profit into Stage 3 Sec. 63/64 checks.',
          maxPoints: 2,
        },
      ],
      hints: {
        level1: 'Cite ₹28 L zero-cash JVs (JV-904 ₹18 L + JV-912 ₹10 L), Konkan Agro ₹10 L provision & Profit ₹40 → ₹20 L.',
        level2: 'Show Clearing ₹24 → ₹14 L, Provisions ₹50 → ₹60 L & clean ₹6 L RTGS dairy loan.',
        level3: 'Link Adjusted ₹20 L profit to Stage 3’s 25% Reserve + 1% Education Fund!',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Manual JV Ledger, Konkan Agro Loan File, Clearing Schedule, and Dairy Loan File.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Manual JV-Only Clearing (EX-02)',
        description: 'JV-904 ₹18 L rollover + JV-912 ₹10 L interest — zero bank movement',
        recordedAmountLabel: '₹28.00 L Breach',
        vouchingResult: 'SEC. 73(2)(b) CORE TWIST: Pure book-entry evergreening & fictitious income!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'Konkan Agro Collateral & Clearing (EX-03/04)',
        description: '₹10 L collateral gap + ₹10 L fake interest inside ₹24 L Clearing',
        recordedAmountLabel: '−₹20.00 L Adj',
        vouchingResult: 'MATERIAL EXCEPTION: Adjusted Net Profit drops ₹40.00 → ₹20.00 Lakhs!',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Pune Dairy Cash Loan (EX-06)',
        description: 'RTGS disbursed loan with verified collateral & bank EMI repayments',
        recordedAmountLabel: '₹6.00 L Valid',
        vouchingResult: 'Clean comparator: Genuine cash-flow loan with zero overdue.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — ₹28 L Book-Entry Twist & ₹20 L Profit',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 3.',
        modelCondition: '₹28 L zero-cash book entries (JV-904 ₹18 L cousin evergreening + JV-912 ₹10 L fake interest).',
        modelCriteria: 'MSCS Act Sec. 73(2)(a)–(b) & SA 550.',
        modelEffect: 'Profit → ₹20 L (Clearing → ₹14 L; Prov → ₹60 L); Central Registrar escalation.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: '₹28.00 L Book-Entry-Only Transactions (Core Twist)',
      summary: 'Uncovered JV-904 ₹18 L related-party evergreening + JV-912 ₹10 L fake interest with zero cash flow.',
      provingExhibitIds: ['s2-ex-02', 's2-ex-03'],
      standardReference: 'MSCS Act Sec. 73(2)(b)',
      detectionCalculationIds: ['s2-calc-01'],
      detectionDecisionIds: ['s2-dec-01', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: 'Profit Cut From ₹40.00 L → ₹20.00 L',
      summary: 'Reversed ₹10 L fake interest and booked ₹10 L Konkan Agro doubtful loan provision.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-04'],
      standardReference: 'SA 500 & Sec. 73(2)(a)',
      detectionCalculationIds: ['s2-calc-02'],
      detectionDecisionIds: ['s2-dec-02'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'What is "loan evergreening," and why does it violate both Sec. 73(2)(b) and sound banking?',
      standardReference: 'MSCS Act Sec. 73(2)(b)',
      suggestedAnswer:
        'Sanctioning a fresh paper loan purely to close an overdue loan via journal entry masks non-performing assets, avoids required bad-debt provisions, and hides credit deterioration from members and the Central Registrar.',
    },
    {
      id: 's2-fu-02',
      question: 'If ₹10.00 L of fake JV-912 interest stays in Income, how does it distort Stage 3’s statutory appropriations?',
      standardReference: 'MSCS Act Sec. 63',
      suggestedAnswer:
        'It inflates reported profit by ₹10.00 L, causing excess (unfunded) Statutory Reserve and dividend appropriations out of cash/deposits rather than real earned surplus.',
    },
  ],
};
