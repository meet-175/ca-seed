import type { InterCaseDefinition } from '../types';
import { ENT_SOLE_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_SOLE_STAGE_1: InterCaseDefinition = {
  id: 'ent-sole-stage-1',
  clientId: 'ent-sole',
  caseCode: 'ENT-SOLE-S1',
  mode: 'inter',
  title: 'Stage 1: Scope When There Is No Separate Legal Entity',
  subtitle:
    'Balanced ₹300 L TB, Proprietor vs Business Boundary, Undisclosed Co-op Bank (₹28 L) & Sec. 44AB Scope Check',
  auditType:
    'Sole Proprietorship Complete Audit (Stage 1 of 4) — M/s Konkan Spice & Specialty Foods (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Sole Proprietorship Scope & Sec. 44AB',
      penaltyPoints: 3,
      summary:
        'A sole proprietorship is legally NOT separate from its owner — both share one PAN. Audit scope covers the business books PLUS any personal bank account used for business receipts or payments.',
      keyPoints: [
        'No Separate Legal Entity: Pure personal wealth stays off the Balance Sheet, but a "personal" savings account receiving ₹28.00 L of spice-shop sales CANNOT be excluded from audit scope.',
        'Draft Cash % Illusion: Main Tally books show ₹7.00 L cash sales ÷ ₹180.00 L turnover = 3.89% (≤ 5%!), misleading the proprietor into thinking Sec. 44AB ₹10 Cr / Sec. 44AD ₹3 Cr limits exempt him.',
        'SA 210 Engagement Gate: Including the undisclosed ₹28.00 L credits lifts potential turnover to ₹208.00 L (₹2.08 Cr) — requiring full Stage 2 personal-vs-business separation & cash-sale testing!',
      ],
      references: [
        'Income-tax Act, 1961 Sec. 44AB(a) & Sec. 44AD',
        'SA 200 & SA 210 (Agreeing Terms & Scope of Audit)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the FSSAI licence receipt (EX-06). Compare the single-bank Draft TB (EX-02) against the Ratnagiri Co-op Bank passbook (EX-03) and proprietor email (EX-04).',
        level2: 'Notice EX-03 carries the exact same PAN COOLP456B and 412 deposits tagged "Spice Shop / Masala Sales" totalling ₹28.00 L!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Compute the Draft Books cash-sales percentage from EX-02: Draft Cash Sales (₹7.00 L) ÷ Draft Turnover (₹180.00 L) × 100.',
        level2: '7 ÷ 180 × 100 = 3.888...%.',
        level3: 'Draft Cash Receipts % = 3.89% (why the proprietor mistakenly assumed he was under 5%!).',
      },
      testing: {
        level1: 'Add the ₹28.00 L Ratnagiri Co-op Bank spice-sales deposits (EX-03) to Draft Turnover ₹180.00 L (EX-02).',
        level2: '180.00 + 28.00.',
        level3: 'Potential Total Turnover = ₹208.00 Lakhs (₹2.08 Cr).',
      },
      confrontation: {
        level1: 'Can you accept signing off on Sahyadri Commercial Bank alone when AIS/SFT exposes ₹28.00 L spice deposits in a second account under the same PAN?',
        level2: 'Check EX-01 & EX-05 on commingled personal accounts and SA 210 preconditions.',
        level3: 'Refuse the Tally-only restriction: insist on full access to Ratnagiri Co-op Bank & warn that Sec. 44AB tax audit may apply once Stage 2 tests cash receipts.',
      },
      'written-report': {
        level1: 'Confirm the balanced TB (₹300 L), Draft Profit (₹16 L), Draft Cash % (3.89%), Co-op Bank deposits (₹28 L), and ₹208 L potential turnover.',
        level2: 'Explicitly explain why "no separate legal entity" pulls commingled accounts inside scope while excluding unrelated private household wealth.',
        level3: 'Flag Sec. 44AB/44AD thresholds with and carry Ratnagiri Co-op Bank (₹3.00 L balance; ₹28.00 L receipts) into Stage 2.',
      },
    },
  },

  briefing: {
    clientName: 'M/s Konkan Spice & Specialty Foods',
    entityProfile: 'Sole Proprietorship · Proprietor: Mr. Vikramaditya Kulkarni · Ratnagiri / Mumbai (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Scope & Entity Boundary',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Sole Proprietorship Legal Nature — No Separate Legal Entity',
      'Income-tax Act Sec. 44AB(a) & Sec. 44AD Thresholds',
      'SA 200 & SA 210 (Engagement Terms & Scope Limitation Check)',
    ],
    background: [
      'Mr. Vikramaditya Kulkarni runs M/s Konkan Spice & Specialty Foods, a sole proprietorship showing ₹180.00 Lakhs turnover, ₹16.00 Lakhs Draft Net Profit, and ₹300.00 Lakhs balanced Trial Balance.',
      'He claims he is exempt from Sec. 44AB Tax Audit because main Tally books show only ₹7.00 L cash sales (3.89% ≤ 5%), and he insists only Sahyadri Commercial Bank belongs inside audit scope.',
      'During acceptance checks, your team discovers an undisclosed Ratnagiri Co-op Bank savings account under the same PAN showing ₹28.00 Lakhs of "Spice Shop / Masala Sales" credits!',
    ],
    objectives: [
      'Confirm the balanced ₹300.00 L Draft Trial Balance and compute the Draft Cash % (3.89%).',
      'Identify the undisclosed Ratnagiri Co-op Bank account (₹28.00 L credits; ₹3.00 L closing balance) and compute potential turnover (₹208.00 L).',
      'Reject Mr. Kulkarni’s attempt to restrict audit scope strictly to Sahyadri Commercial Bank.',
      'Issue a Stage 1 Scoping Memo carrying the undisclosed account forward into Stage 2.',
    ],
    financialSnapshot: [
      { label: 'Draft Trial Balance', value: '₹300.00 Lakhs', sublabel: 'Dr. = Cr. (31 Mar 2026)' },
      { label: 'Draft Sales Turnover', value: '₹180.00 Lakhs', sublabel: 'Only ₹7.00 L Cash in Books' },
      { label: 'Draft Net Profit', value: '₹16.00 Lakhs', sublabel: 'Before Personal/Stock Adj.' },
      { label: 'Co-op Bank Credits', value: '₹28.00 Lakhs', sublabel: 'Closing Balance ₹3.00 L (EX-03)' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Because there is no separate legal entity, Mr. Kulkarni cannot hide business sales in a ‘personal’ savings account under the same PAN. Lock down the full scope before touching vouchers in Stage 2."',
  },

  exhibits: ENT_SOLE_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft-Book Cash Receipts Percentage (Before Co-op Bank Discovery)',
      prompt:
        'Using EX-02, divide the cash sales recorded in the main Tally books (₹7.00 L) by Draft Sales Turnover (₹180.00 L) and multiply by 100 to see why the proprietor claims he stays under 5%.',
      formatHint: 'Enter percentage rounded to 2 decimal places (e.g., 3.89).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 3.89,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02', 's1-ex-04'],
      solutionSteps:
        'Draft Cash Sales % = (₹7.00 L ÷ ₹180.00 L) × 100 = 3.89% (≤ 5%). This creates the illusion that the proprietor qualifies for the higher ₹10 Cr Sec. 44AB limit (or ₹3 Cr Sec. 44AD limit) — until the undisclosed Co-op Bank is tested!',
      hints: {
        level1: 'Divide ₹7.00 L recorded cash sales by ₹180.00 L Draft Turnover.',
        level2: '7 ÷ 180 × 100.',
        level3: 'Draft Cash Receipts % = 3.89%.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Potential Total Business Turnover (Including Co-op Bank Credits)',
      prompt:
        'Add the ₹28.00 Lakhs of "Spice Shop / Masala Sales" deposits uncovered in the Ratnagiri Co-op Bank savings account (EX-03) to Draft Sales Turnover (₹180.00 L) to determine potential total turnover in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 208.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 208.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02', 's1-ex-03'],
      solutionSteps:
        'Potential Total Turnover = Draft Sales ₹180.00 L + Co-op Bank Spice-Sales Credits ₹28.00 L = ₹208.00 Lakhs (₹2.08 Crore) — exceeding ₹2.00 Cr Sec. 44AD standard limit and requiring Stage 2 cash-sales verification.',
      hints: {
        level1: 'Combine Draft Turnover from EX-02 (₹180.00 L) with Ratnagiri Co-op Bank sales deposits in EX-03 (₹28.00 L).',
        level2: '180.00 + 28.00.',
        level3: 'Potential Total Turnover = ₹208.00 Lakhs (₹2.08 Cr).',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Audit Scope When There Is No Separate Legal Entity (EX-01 & EX-03)',
      context:
        'Mr. Kulkarni refuses to include his Ratnagiri Co-op Bank savings account in the audit file, claiming it is "in my personal name, not the firm’s name."',
      prompt: 'What is the legally and professionally correct audit scope boundary?',
      options: [
        {
          id: 'opt-a',
          text: 'Include Ratnagiri Co-op Bank inside audit scope to separate and verify all business receipts (₹28.00 L) & closing balance (₹3.00 L), while excluding unrelated private household assets (e.g., family jewellery).',
        },
        {
          id: 'opt-b',
          text: 'Exclude Ratnagiri Co-op Bank automatically because its passbook carries Mr. Kulkarni’s individual name rather than "M/s Konkan Spice."',
        },
        {
          id: 'opt-c',
          text: 'Audit every single private family possession including his wife’s jewellery and personal home furniture onto the business Balance Sheet.',
        },
        {
          id: 'opt-d',
          text: 'Skip bank-statement checks entirely since Sahyadri Commercial Bank already reconciles to ₹14.00 L in Tally.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'Sole Proprietorship Scope & SA 200',
      debriefExplanation:
        'Because a sole proprietorship has no separate legal entity, bank accounts in the proprietor’s name are NOT insulated from business audit. Any commingled account must be inspected and reconciled for business items (₹28 L sales / ₹3 L closing balance), while unrelated private wealth stays outside the business balance sheet.',
      hints: {
        level1: 'Distinguish commingled bank accounts used for shop deposits from purely private household assets.',
        level2: 'Check whether PAN COOLP456B matches both M/s Konkan Spice and Ratnagiri Co-op Bank.',
        level3: 'Include Ratnagiri Co-op Bank for business testing, while excluding unrelated pure private assets.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Evaluating the Proprietor’s Sec. 44AB / 44AD Exemption Claim (EX-02, EX-03 & EX-05)',
      context:
        'Draft books show ₹180.00 L sales with ₹7.00 L cash (3.89%). Co-op Bank reveals ₹28.00 L additional cash/UPI spice deposits — lifting potential turnover to ₹208.00 L (₹2.08 Cr).',
      prompt: 'Can the auditor accept Mr. Kulkarni’s claim that no Tax Audit (Sec. 44AB) applies before testing EX-03?',
      options: [
        {
          id: 'opt-c',
          text: 'No — cannot rely on the 3.89% draft figure. Once undisclosed Co-op Bank receipts (₹28.00 L) are examined, turnover crosses ₹2.00 Cr (₹208.00 L) and Stage 2 must test whether cash receipts exceed 5%.',
        },
        {
          id: 'opt-a',
          text: 'Yes — ₹180.00 L is below ₹10 Crore, so Sec. 44AB can never apply regardless of how much cash is received.',
        },
        {
          id: 'opt-b',
          text: 'Yes — sole proprietorships are permanently exempt from Tax Audit u/s 44AB regardless of turnover.',
        },
        {
          id: 'opt-d',
          text: 'Only if turnover crosses ₹25 Crore in a single retail branch.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-02', 's1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'Income-tax Act Sec. 44AB(a) & Sec. 44AD',
      debriefExplanation:
        'The ₹10 Cr Sec. 44AB limit (and ₹3 Cr Sec. 44AD limit) require cash receipts ≤ 5%! Draft Tally books hide ₹28.00 L in Co-op Bank deposits. Stage 2 MUST quantify actual cash receipts vs ₹208.00 L before concluding on Tax Audit applicability.',
      hints: {
        level1: 'Check the 5% cash condition for Sec. 44AB’s ₹10 Cr limit and Sec. 44AD’s ₹2 Cr / ₹3 Cr limits in EX-05.',
        level2: 'Draft turnover (₹180 L) ignores ₹28 L Co-op Bank spice deposits.',
        level3: 'Select No — cannot rely on 3.89%; potential ₹208.00 L turnover requires Stage 2 cash-ratio testing.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Proprietor Demands Tally-Only Audit Sign-Off (EX-04)',
      context:
        'Mr. Kulkarni refuses to release full Ratnagiri Co-op Bank deposit narrations, pressing for an immediate clean sign-off based solely on Sahyadri Commercial Bank.',
      dialogue: [
        {
          speaker: 'Vikramaditya Kulkarni',
          role: 'Sole Proprietor',
          statement:
            'Please just sign off on Tally and Sahyadri Bank! My Ratnagiri Co-op Bank savings account is private and has nothing to do with Sahyadri Bank’s loan renewal.',
        },
      ],
      prompt: 'How must the auditor respond under SA 210?',
      options: [
        {
          id: 'opt-b',
          text: 'Decline the Tally-only scope restriction: require full access to Ratnagiri Co-op Bank & cash/UPI records (SA 210 precondition) or decline/modify the engagement for scope limitation.',
        },
        {
          id: 'opt-a',
          text: 'Agree verbally to ignore Ratnagiri Co-op Bank so the client finishes loan renewal on time.',
        },
        {
          id: 'opt-c',
          text: 'Accept a one-line email saying "Co-op Bank is personal" with zero corroborating bank narration checks.',
        },
        {
          id: 'opt-d',
          text: 'Reduce audit fee by 50% and sign a clean report with an informal disclaimer note.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'SA 210 (Preconditions & Scope Limitation)',
      debriefExplanation:
        'Accepting an artificial restriction that excludes ₹28.00 L of probable business sales violates SA 210 and misleads Sahyadri Commercial Bank. Require full passbook/UPI evidence entering Stage 2, or treat refusal as a scope limitation.',
      hints: {
        level1: 'Can an auditor knowingly accept a scope limitation hiding ₹28.00 L of shop deposits?',
        level2: 'Check SA 210 requirements on management-imposed scope restrictions.',
        level3: 'Decline the Tally-only restriction and demand full access to Ratnagiri Co-op Bank.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Audit Scoping Memo — Sole Proprietorship Boundary & Undisclosed Account',
      prompt:
        'Draft a crisp Stage 1 Scoping Memo covering: (1) Legal status (no separate legal entity, PAN COOLP456B) and why pure personal assets stay off BS while commingled accounts enter scope; (2) Balanced TB (₹300 L), Draft Profit (₹16 L) & Draft Cash % (3.89%); (3) Undisclosed Ratnagiri Co-op Bank (₹28 L credits, ₹3 L balance → ₹208 L potential turnover); and (4) Mandatory Stage 2 testing & Sec. 44AB/44AD notice.',
      guidanceNote:
        'Include exact figures (₹300 L, ₹180 L, ₹7 L, 3.89%, ₹28 L, ₹3 L, ₹208 L, ₹16 L), cite SA 210 & Sec. 44AB/44AD with, and specify records demanded for Stage 2.',
      recommendedWords: '150–220 words',
      minWordCount: 105,
      modelAnswer: [
        'STAGE 1 SCOPING MEMO — M/S KONKAN SPICE & SPECIALTY FOODS (FY 2025–26)',
        '1. Legal Entity & Scope: Sole proprietorship of Mr. Vikramaditya Kulkarni (PAN COOLP456B) — NO separate legal entity. Pure private wealth stays outside the business balance sheet, but ANY commingled account in the proprietor’s name carrying business receipts/payments MUST be audited (SA 200/210).',
        '2. Draft Financial Baseline (EX-02): Balanced Trial Balance = ₹300.00 L (Dr = Cr). Draft Turnover = ₹180.00 L (₹7.00 L cash = 3.89%), Draft Net Profit = ₹16.00 L, Draft Closing Capital = ₹62.00 L (BS = ₹124.00 L).',
        '3. Undisclosed Bank Finding (EX-03): Ratnagiri Co-op Bank savings account (same PAN) received ₹28.00 L across 412 "Spice Shop / Masala Sales" deposits (₹25.00 L personal outflows; ₹3.00 L closing balance). Potential Total Turnover rises to ₹208.00 L (₹2.08 Cr).',
        '4. Tax Audit & Stage 2 Action: Proprietor’s Tally-only / 3.89% exemption claim cannot be accepted. Stage 2 must obtain full Co-op Bank UPI/cash narrations, test personal OpEx/interest, and recalculate true cash receipts %.',
      ],
      keyTerms: [
        { term: '300.00', aliases: ['180.00', '16.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '3.89', aliases: ['7.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '208.00', aliases: ['28.00', 'Co-op'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '44AB', aliases: ['SA 210', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'No Separate Legal Entity Scope Distinction',
          detail: 'Explains why pure personal assets stay off BS while commingled Ratnagiri Co-op Bank (same PAN) enters audit scope.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Draft TB & Turnover Reconciliation Math',
          detail: 'States ₹300 L TB, ₹16 L Draft Profit, 3.89% Draft Cash %, ₹28 L Co-op Bank credits, ₹3 L balance & ₹208 L potential turnover.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Rejection of Scope Limit & Sec. 44AB',
          detail: 'Rejects Tally-only restriction under SA 210, marks Sec. 44AB/44AD, and assigns Stage 2 cash/personal-expense testing.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'State clearly: no separate legal entity, ₹300 L TB, 3.89% Draft Cash %, ₹28 L Co-op Bank deposits, and ₹208 L turnover.',
        level2: 'Mention why ₹3.00 L closing Co-op Bank balance carries directly into Stage 2.',
        level3: 'Cite SA 210 refusal of Tally-only restriction and mark Sec. 44AB/44AD.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect the Draft TB, Undisclosed Co-op Bank Passbook, Proprietor Email, and FSSAI Licence Receipt.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'Ratnagiri Co-op Bank Savings A/c (EX-03)',
        description: '412 deposits tagged "Spice Shop / Masala Sales" omitted from Tally ERP',
        recordedAmountLabel: '₹28.00 L Off-Books',
        vouchingResult: 'SCOPE EXCEPTION: Same PAN COOLP456B; lifts potential turnover to ₹208.00 L (₹3.00 L closing balance omitted from BS).',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Proprietor Exemption Email (EX-04)',
        description: 'Claims Tally-only audit & 3.89% cash receipts exempt from Sec. 44AB',
        recordedAmountLabel: '3.89% Draft Cash',
        vouchingResult: 'EXCEPTION: Invalid scope restriction (SA 210); cash ratio must be re-tested after Stage 2 Co-op Bank extraction.',
        linkedExhibitId: 's1-ex-04',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'FSSAI Retail Licence Receipt (EX-06)',
        description: 'Annual food safety licence renewal via Sahyadri Commercial Bank',
        recordedAmountLabel: '₹0.08 L OpEx',
        vouchingResult: 'Clean comparator: Valid statutory licence fee paid digitally.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Finding — Undisclosed Commingled Bank Account',
        prompt: 'Record the scope exception carrying forward into Stage 2.',
        modelCondition: 'Ratnagiri Co-op Bank savings account (₹28.00 L spice deposits, ₹3.00 L balance) omitted from Tally ERP.',
        modelCriteria: 'Sole proprietorship entity boundary (same PAN), SA 210 & Sec. 44AB/44AD.',
        modelEffect: 'Potential turnover jumps from ₹180.00 L to ₹208.00 L; Stage 2 must separate personal vs business flows and re-test 5% cash limit.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Undisclosed Ratnagiri Co-op Bank Savings Account (₹28.00 L) (EX-03)',
      summary: 'Refused to exclude the personal-name bank account carrying ₹28.00 L spice-shop credits and ₹3.00 L closing balance under PAN COOLP456B.',
      provingExhibitIds: ['s1-ex-01', 's1-ex-03'],
      standardReference: 'SA 200 / SA 210 & Proprietorship Scope',
      detectionCalculationIds: ['s1-calc-02'],
      detectionDecisionIds: ['s1-dec-01', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-01'],
    },
    {
      id: 's1-iss-02',
      title: 'False 3.89% Cash-Sales Exemption Claim (Sec. 44AB/44AD) (EX-02 & EX-04)',
      summary: 'Exposed why Draft Tally books (3.89% cash; ₹180 L sales) mislead Tax Audit applicability pending Stage 2 verification of ₹208 L turnover.',
      provingExhibitIds: ['s1-ex-02', 's1-ex-04', 's1-ex-05'],
      standardReference: 'Income-tax Act Sec. 44AB(a) & Sec. 44AD',
      detectionCalculationIds: ['s1-calc-01'],
      detectionDecisionIds: ['s1-dec-02'],
      detectionSampleIds: ['s1-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why do unrelated private household assets (like Mr. Kulkarni’s personal jewellery) stay off the business Balance Sheet if a sole proprietorship has no separate legal entity?',
      standardReference: 'Proprietorship Accounting & SA 200',
      suggestedAnswer:
        'For accounting, tax, and bank-lending clarity, the business entity concept prepares financial statements specifically for the business undertaking. Only commingled accounts, assets, expenses, and loans tied to business funds (like Ratnagiri Co-op Bank) must be pulled in and segregated.',
    },
    {
      id: 's1-fu-02',
      question: 'Under Sec. 44AB(a), what TWO conditions must BOTH be met for a business between ₹1 Cr and ₹10 Cr turnover to avoid Tax Audit?',
      standardReference: 'Income-tax Act Sec. 44AB(a)',
      suggestedAnswer:
        'Aggregate CASH receipts must NOT exceed 5% of total receipts AND aggregate CASH payments must NOT exceed 5% of total payments during the financial year.',
    },
  ],
};
