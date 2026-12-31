import type { InterCaseDefinition } from '../types';
import { ENT_BANK_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_BANK_STAGE_2: InterCaseDefinition = {
  id: 'ent-bank-stage-2',
  clientId: 'ent-bank',
  caseCode: 'ENT-BANK-S2',
  mode: 'inter',
  title: 'Stage 2: Cash, Deposits & Inter-Branch Vouching',
  subtitle:
    '₹2.00 L Cash Vault Shortage (11 Limit Breaches) · ₹18.00 L DEAF + ₹35.00 L Stale Inter-Branch = ₹53.00 L LFAR Flag!',
  auditType:
    'Bank Branch Complete Audit (Stage 2 of 4) — Scheduled Commercial Bank Branch (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Vault Cash, DEAF & Inter-Branch',
      penaltyPoints: 3,
      summary:
        'Beyond loans, bank branches carry three sharp LFAR audit traps: unexplained physical cash shortages, >10-year unclaimed deposits missing RBI DEAF remittance, and >6-month unreconciled inter-branch entries!',
      keyPoints: [
        'Vault Cash (EX-02): Book ₹280 L vs Physical ₹278 L = ₹2.00 L shortage (MOC hit!) + 11 Q4 breaches of ₹250 L retention cap!',
        'DEAF + Inter-Branch (EX-03): ₹18.00 L overdue DEAF (>10 yrs, Sec. 26A) + ₹35.00 L stale >6-month inter-branch = ₹53.00 L LFAR flag!',
        'Running Profit pre-S3 = ₹270.00 − ₹2.00 = ₹268.00 L — *Aarya* (₹450 L) & *Sahyadri* (₹250 L) files arrive in Stage 3!',
      ],
      references: [
        'Sec. 26A Banking Regulation Act (DEAF)',
        'RBI Revised LFAR — Cash & Inter-Branch',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹12.50 L Senior Citizen FD (EX-06). Focus on Cash Count (EX-02) and DEAF / Inter-Branch Schedule (EX-03).',
        level2: 'Spot ₹2.00 L cash shortage, 11 limit breaches, ₹18.00 L DEAF & ₹35.00 L stale inter-branch!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract Actual Physical Cash (₹278.00 L) from Book Cash (₹280.00 L) in EX-02.',
        level2: '280.00 − 278.00.',
        level3: 'Physical Cash Vault Shortage = 2.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Sum overdue DEAF deposits (₹18.00 L) and >6-month stale inter-branch debits (₹35.00 L) in EX-03.',
        level2: '18.00 + 35.00.',
        level3: 'Total DEAF + Stale Inter-Branch Flag = 53.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a branch leave an unexplained ₹2.00 L vault shortage unrecorded while the cashier "looks for it"?',
        level2: 'NO — pass an MOC entry immediately (Dr. Cash Shortage ₹2 L / Cr. Cash ₹2 L) & report to HO/LFAR!',
        level3: 'Record ₹2 L MOC, report 11 retention breaches, ₹18 L DEAF & ₹35 L inter-branch ageing!',
      },
      'written-report': {
        level1: 'Cite ₹2.00 L cash shortage (₹280 → ₹278 L), 11 breaches of ₹250 L limit, ₹18 L DEAF & ₹35 L inter-branch.',
        level2: 'Note running profit ₹268.00 L, clean ₹12.50 L FD sample & Sec. 26A ``.',
        level3: 'Bridge directly to Stage 3’s *Aarya* (₹450 L) & *Sahyadri* (₹250 L) loan-file audit!',
      },
    },
  },

  briefing: {
    clientName: 'Deccan Pragati Bank Ltd. — Shivaji Nagar Branch (0418)',
    entityProfile: 'Stage 2 — Surprise Vault Cash, DEAF Deposits & Inter-Branch Ageing (FY 2025–26)',
    roleTitle: 'Branch Audit Senior — Stage 2: Cash, Deposits & Reconciliation',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Sec. 26A BR Act (DEAF Transfer)',
      'RBI Revised LFAR — Cash & Inter-Branch',
      'ICAI Guidance Note on Audit of Banks',
    ],
    background: [
      'Your unannounced morning vault count catches ₹2.00 L missing (₹278.00 L physical vs ₹280.00 L book) — plus 11 Q4 nights exceeding HO’s ₹250.00 L overnight cash-retention ceiling!',
      'Deposit & HO reconciliation testing adds ₹53.00 L of LFAR findings: ₹18.00 L of >10-year unclaimed deposits overdue for RBI DEAF transfer, and ₹35.00 L of stale >6-month unreconciled inter-branch debits.',
      'Post the ₹2.00 L cash shortage MOC (running profit ₹268.00 L) and turn to Stage 3’s credit desk where *Aarya Textiles* & *Sahyadri Cold Chain* wait!',
    ],
    objectives: [
      'Compute Physical Cash Vault Shortage = ₹2.00 L (₹280 − ₹278 L).',
      'Compute Total DEAF + Stale Inter-Branch Flag = ₹53.00 L (₹18 + ₹35 L).',
      'Report 11 breaches of the ₹250.00 L overnight retention ceiling in LFAR.',
      'Carry running profit ₹268.00 L & both credit files into Stage 3.',
    ],
    financialSnapshot: [
      { label: 'Cash Vault Shortage', value: '₹2.00 Lakhs', sublabel: '₹280 book vs ₹278 actual!' },
      { label: 'Retention Breaches', value: '11 Q4 Days', sublabel: 'Max ₹294 L vs ₹250 L cap!' },
      { label: 'DEAF + Inter-Branch', value: '₹53.00 Lakhs', sublabel: '₹18 L DEAF + ₹35 L stale' },
      { label: 'Running Profit (S2)', value: '₹268.00 Lakhs', sublabel: 'Before S3 NPA hits!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Vikram Gokhale: "Shortages happen when retention limits break routinely! Document every LFAR exception cleanly — now open *Aarya Textiles* in Stage 3!"',
  },

  exhibits: ENT_BANK_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Physical Cash Vault Shortage (₹ Lakhs)',
      prompt:
        'Using EX-02, compute the unexplained physical cash vault shortage (Book Cash ₹280.00 L minus Actual Verified Cash ₹278.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 2.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 2.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['s2-ex-02'],
      solutionSteps:
        'Book Cash ₹280.00 L − Actual Verified Cash ₹278.00 L (Good ₹212 + ATM ₹62 + Soiled ₹4) = ₹2.00 Lakhs unexplained shortage! MOC: Dr. Cash Shortage Loss ₹2.00 L / Cr. Cash in Hand ₹2.00 L.',
      hints: {
        level1: 'Subtract actual cash (₹278.00 L) from book cash (₹280.00 L).',
        level2: '280.00 − 278.00.',
        level3: 'Physical Cash Vault Shortage = 2.00 ₹ Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Total DEAF Overdue + Stale Inter-Branch Flag (₹ Lakhs)',
      prompt:
        'Using EX-03, sum the overdue >10-year RBI DEAF deposits (₹18.00 L) and >6-month unreconciled inter-branch debits (₹35.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 53.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 53.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-03'],
      solutionSteps:
        'Overdue DEAF Deposits ₹18.00 L + Stale >6-Month Inter-Branch Debits ₹35.00 L = ₹53.00 Lakhs total LFAR compliance/reconciliation flag!',
      hints: {
        level1: 'Add the two rows in EX-03.',
        level2: '18.00 + 35.00.',
        level3: 'Total DEAF + Stale Inter-Branch Flag = 53.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: '₹2.00 L Vault Shortage & 11 Retention Limit Breaches (EX-02)',
      context:
        'Joint count finds ₹278.00 L actual cash vs ₹280.00 L book, and Q4 records show 11 nights above HO’s ₹250.00 L overnight retention ceiling.',
      prompt: 'How must the auditor handle this?',
      options: [
        {
          id: 'opt-d',
          text: 'Propose ₹2.00 L MOC (Dr. Cash Shortage / Cr. Cash → ₹278.00 L) and report shortage plus all 11 retention breaches (max ₹294 L) in LFAR.',
        },
        {
          id: 'opt-a',
          text: 'Keep book cash unchanged at ₹280.00 L while the Head Cashier investigates the discrepancy over the coming week.',
        },
        {
          id: 'opt-b',
          text: 'Classify the ₹4.00 L soiled and torn legal-tender notes as a physical cash shortage alongside the missing ₹2.00 L.',
        },
        {
          id: 'opt-c',
          text: 'Ignore all 11 overnight retention-limit breaches in the LFAR because no theft, robbery, or insurance claim actually occurred during the fourth quarter.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Revised LFAR — Cash & Custody',
      debriefExplanation:
        'Valid soiled/torn notes are exchangeable legal tender (NOT a shortage), whereas ₹2.00 L missing cash requires immediate MOC + LFAR disclosure alongside all 11 excess-cash nights!',
      hints: {
        level1: 'Are ₹4.00 L exchangeable soiled notes a cash shortage?',
        level2: 'No — only ₹2.00 L is missing! Post MOC & report all 11 limit breaches.',
        level3: 'Dr. Cash Shortage ₹2 L / Cr. Cash ₹2 L + report 11 breaches in LFAR.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: '₹18.00 L Overdue DEAF & ₹35.00 L Stale Inter-Branch (EX-03)',
      context:
        '₹18.00 L of deposits remained unclaimed >10 years without RBI DEAF remittance; ₹35.00 L inter-branch debits remain unreconciled >6 months.',
      prompt: 'What reporting actions are required?',
      options: [
        {
          id: 'opt-a',
          text: 'Flag ₹18 L in LFAR/DEAF cert (Sec. 26A transfer) and escalate ₹35 L >6-mo inter-branch debits to HO.',
        },
        {
          id: 'opt-b',
          text: 'Transfer the ₹18.00 L of >10-year unclaimed customer deposits directly into Branch Commission Income at year-end.',
        },
        {
          id: 'opt-c',
          text: 'Write off the ₹35.00 L stale inter-branch debit balances locally at the branch without seeking Head Office approval.',
        },
        {
          id: 'opt-d',
          text: 'Ignore both the overdue DEAF deposits and the stale inter-branch debits because total branch deposits exceed ₹12,800 L, making both balances immaterial.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Sec. 26A BR Act & Revised LFAR',
      debriefExplanation:
        'Banks NEVER absorb unclaimed customer deposits into profit! Transfer to RBI DEAF (Sec. 26A) is statutory, and >6-month inter-branch items must go straight to HO & LFAR.',
      hints: {
        level1: 'Can a bank keep >10-year unclaimed customer deposits or book them as profit?',
        level2: 'NEVER — transfer to RBI DEAF (Sec. 26A) & escalate ₹35 L inter-branch to HO!',
        level3: 'Report both ₹18 L DEAF & ₹35 L stale inter-branch inside LFAR & certificates.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Head Cashier Promises to Put ₹2 L Back Tomorrow',
      context:
        'Head Cashier blames a "busy 31 March rush" and asks to hide the ₹2.00 L shortage from the MOC and LFAR.',
      dialogue: [
        {
          speaker: 'Head Cashier',
          role: 'Shivaji Nagar Branch',
          statement:
            'Probably a teller miscounted a ₹2 L bundle! Give me 24 hours to trace it — don’t put a shortage in the MOC or LFAR.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Decline firmly: record the verified ₹2.00 L year-end shortage in the signed count memo, MOC, and LFAR regardless of later recovery.',
        },
        {
          id: 'opt-a',
          text: 'Hold off recording the ₹2.00 L cash shortage in any working paper for 48 hours to allow teller recounting.',
        },
        {
          id: 'opt-b',
          text: 'Sign the physical vault verification memo as "agreed informally at ₹280.00 L" pending the Head Cashier’s follow-up.',
        },
        {
          id: 'opt-d',
          text: 'Offset the ₹2.00 L cash shortage directly against accrued Locker Rent income so year-end vault cash agrees cleanly with the general ledger balance.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'SA 500 & Bank Audit Integrity',
      debriefExplanation:
        'Cash counts reflect physical reality at the exact moment of verification — concealing a ₹2.00 L shortage undermines branch custody controls!',
      hints: {
        level1: 'What if the cashier never finds the missing ₹2 L bundle after you sign clean?',
        level2: 'The audit record MUST match physical cash verified — ₹278.00 L!',
        level3: 'Document signed joint memo, ₹2 L MOC & LFAR breach immediately.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Working Paper — Cash Shortage, DEAF & Inter-Branch LFAR',
      prompt:
        'Document Stage 2 findings: (1) ₹2.00 L vault cash shortage (₹280 book vs ₹278 actual; ₹4 L soiled OK) MOC + 11 Q4 breaches of ₹250 L retention limit; (2) ₹18.00 L overdue DEAF transfers (Sec. 26A BR Act ``) + ₹35.00 L >6-month stale inter-branch debits (₹53 L LFAR flag); (3) Running profit ₹268.00 L & clean ₹12.50 L FD; and (4) Stage 3 *Aarya* & *Sahyadri* hand-off.',
      guidanceNote:
        'Cite exact figures (₹2 L, ₹278 L, 11 days, ₹18 L, ₹35 L, ₹53 L, ₹268 L, ₹12.50 L) & mark Sec. 26A ``.',
      recommendedWords: '140–210 words',
      minWordCount: 94,
      modelAnswer: [
        'STAGE 2 WORKING PAPER — CASH, DEAF & INTER-BRANCH VOUCHING',
        '1. Cash Vault (EX-02): Joint surprise count verified ₹278.00 L (good ₹212 + ATM ₹62 + soiled ₹4) vs ₹280.00 L book = ₹2.00 L unexplained shortage (MOC passed; Cash → ₹278 L). Exceeded HO ₹250 L retention cap on 11 Q4 days (max ₹294 L).',
        '2. DEAF & Inter-Branch (EX-03): Total ₹53.00 L LFAR flag — ₹18.00 L unclaimed deposits >10 yrs overdue for RBI DEAF remittance (Sec. 26A BR Act) + ₹35.00 L >6-month unreconciled inter-branch debits escalated to HO.',
        '3. Running Profit & Clean Sample: Running profit = ₹270 − ₹2 = ₹268.00 L. Clean comparator: ₹12.50 L Senior Citizen FD renewed with Form 15H.',
        '4. Stage 3 Hand-Off: Full loan files received for *Aarya Textiles LLP* (₹450 L restructured) & *Sahyadri Cold Chain* (₹250 L CC) for IRAC NPA testing!',
      ],
      keyTerms: [
        { term: '2.00', aliases: ['278', '11', 'retention'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '53.00', aliases: ['18.00', '35.00', 'DEAF'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '268.00', aliases: ['12.50', 'FD', 'MOC'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['Aarya', 'Sahyadri', 'LFAR'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Cash Shortage & Retention Breaches',
          detail: 'Records ₹2 L MOC (₹278 L actual) & 11 breaches of ₹250 L limit.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'DEAF & Inter-Branch LFAR Flags',
          detail: 'Quantifies ₹18 L DEAF + ₹35 L inter-branch = ₹53 L flag.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Running Profit, Clean FD & Stage 3 Link',
          detail: 'States ₹268 L profit, ₹12.50 L FD & Stage 3 credit hand-off.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cite ₹2 L shortage (₹278 L actual) + 11 breaches of ₹250 L cap.',
        level2: 'Add ₹18 L DEAF + ₹35 L inter-branch = ₹53 L LFAR flag & running profit ₹268 L.',
        level3: 'Note clean ₹12.50 L FD & hand off *Aarya* / *Sahyadri* to Stage 3 ``.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Perform Joint Cash Count, Check DEAF/Inter-Branch Ageing, and Verify FD Sample.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Surprise Vault Cash (EX-02)',
        description: 'Physical count vs ₹280 L book & ₹250 L HO retention cap',
        recordedAmountLabel: '₹2.00 L Short',
        vouchingResult: 'MOC & LFAR: ₹2 L missing + 11 Q4 excess-cash breaches!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'DEAF & Inter-Branch (EX-03)',
        description: '>10-yr unclaimed deposits & >6-mo inter-branch debits',
        recordedAmountLabel: '₹53.00 L Flag',
        vouchingResult: 'LFAR BREACH: ₹18 L DEAF overdue + ₹35 L stale HO debits!',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Senior Citizen FD (EX-06)',
        description: 'Term FD renewal with Form 15H & KYC check',
        recordedAmountLabel: '₹12.50 L Valid',
        vouchingResult: 'Clean comparator: KYC, Form 15H & interest verified.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — ₹2 L Cash Shortage & ₹53 L DEAF/Inter-Branch',
        prompt: 'Record Condition, Criteria & Effect carrying into Stage 3.',
        modelCondition: '₹2 L missing vault cash, 11 limit breaches, ₹18 L overdue DEAF & ₹35 L stale inter-branch.',
        modelCriteria: 'Sec. 26A BR Act & Revised LFAR.',
        modelEffect: '₹2 L MOC (running profit ₹268 L) + LFAR flags → Stage 3 advances audit!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: '₹2.00 L Vault Shortage & 11 Retention Limit Breaches',
      summary: 'Posted ₹2 L MOC & logged uninsured overnight cash risk inside LFAR.',
      provingExhibitIds: ['s2-ex-02', 's2-ex-05'],
      standardReference: 'Revised LFAR — Cash & Custody',
      detectionCalculationIds: ['s2-calc-01'],
      detectionDecisionIds: ['s2-dec-01', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: '₹18 L DEAF & ₹35 L Stale Inter-Branch (₹53 L Flag)',
      summary: 'Escalated >10-yr unclaimed deposits (Sec. 26A) & >6-mo inter-branch items.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-05'],
      standardReference: 'Sec. 26A BR Act & LFAR',
      detectionCalculationIds: ['s2-calc-02'],
      detectionDecisionIds: ['s2-dec-02'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Why does exceeding the HO overnight cash-retention ceiling on 11 days matter even if no cash is missing?',
      standardReference: 'Bank Insurance & Operational Risk',
      suggestedAnswer:
        'Banker’s Blanket / fidelity insurance generally caps overnight cash coverage at the sanctioned retention limit — leaving excess vault cash completely uninsured in case of theft or fire.',
    },
    {
      id: 's2-fu-02',
      question: 'Can a customer still claim their money after a >10-year dormant deposit is transferred to RBI DEAF?',
      standardReference: 'Sec. 26A Banking Regulation Act',
      suggestedAnswer:
        'YES — transfer to DEAF protects funds without extinguishing customer rights; when the depositor claims later, the bank pays the claim and obtains a refund from RBI DEAF.',
    },
  ],
};
