import type { InterCaseDefinition } from '../types';
import { ENT_LOCAL_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_LOCAL_STAGE_1: InterCaseDefinition = {
  id: 'ent-local-stage-1',
  clientId: 'ent-local',
  caseCode: 'ENT-LOCAL-S1',
  mode: 'inter',
  title: 'Stage 1: Fund Structure, Municipal Framework & Grants',
  subtitle:
    'Indrapura Municipal Council (₹1,000.00 L TB) — Counter Cash Float Clue & Premature ₹80.00 L Tied Grant UC!',
  auditType:
    'Local Body (Municipality) Complete Audit (Stage 1 of 4) — Indrapura Municipal Council (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Municipal Fund Accounting & Same-Day Banking',
      penaltyPoints: 3,
      summary:
        'A Municipality runs on public taxes and tied government grants under strict fund separation (NMAM). Same-day banking prevents teeming & lading fraud, and tied grants become income ONLY when spent on approved purposes!',
      keyPoints: [
        'Draft Baseline (EX-02): Income ₹380.00 L − Exp ₹345.00 L = Draft Surplus ₹35.00 L | Draft BS = ₹655.00 L.',
        'Total Grants (EX-03): ₹100.00 L Untied + ₹80.00 L Tied Water-Supply Grant = ₹180.00 L (notice only ₹58.00 L project spend in TB!).',
        'Stage 1 Triggers (EX-04): 10–24 day counter-cash float (→ Stage 2 Core Twist!) & premature 100% UC filed in February!',
      ],
      references: [
        'State Municipal Act, NMAM Fund Manual & Local Fund Audit Act',
        'Same-Day Banking Rule & ₹5.00 L e-Tender Ceiling',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the park-bench paint bill (EX-06). Focus on Draft TB (EX-02), Grants (EX-03), and Council Note (EX-04).',
        level2: 'Spot the 10–24 day cash float, premature ₹80 L UC & ₹80 L grant vs ₹58 L water spend in TB!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum Cr Income (₹155 + ₹100 + ₹80 + ₹45) and subtract Dr Expenses (₹110 + ₹58 + ₹177) in EX-02.',
        level2: '380.00 − 345.00.',
        level3: 'Draft Consolidated Surplus = 35.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Add Untied State/FC Grants (₹100.00 L) and Tied Water-Supply Grant (₹80.00 L) in EX-03.',
        level2: '100.00 + 80.00.',
        level3: 'Total Grants Released = 180.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Is holding tax cash for 10–24 days "normal civic efficiency" or a classic teeming & lading risk?',
        level2: 'Check EX-01: Mandatory SAME-DAY / next-working-day Treasury banking applies with zero informal float!',
        level3: 'Reject the informal float policy and schedule full Stage 2 DCB + physical cash count & Stage 3 UC audit!',
      },
      'written-report': {
        level1: 'Cite ₹1,000 L TB, ₹35 L Draft Surplus, ₹180 L grants (₹100 L untied + ₹80 L tied) & ₹58 L project spend.',
        level2: 'Flag 10–24 day cash float (Stage 2), premature UC (Stage 3) & prior DLFA split-tender warning.',
        level3: 'Note clean ₹0.28 L park-bench bill & mark State Municipal Act / NMAM.',
      },
    },
  },

  briefing: {
    clientName: 'Indrapura Municipal Council',
    entityProfile: 'Stage 1 — Fund Structure, Grants & Internal Control Planning (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Planning & Grant Segregation',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'State Municipal Act & Rules',
      'National/State Municipal Accounting Manual (NMAM)',
      'Director of Local Fund Audit (DLFA) & CAG Technical Guidance',
    ],
    background: [
      'You are leading the statutory Local Fund Audit of Indrapura Municipal Council (₹1,000.00 Lakhs Balanced Trial Balance; Draft Surplus ₹35.00 L). Officials claim healthy finances and already submitted a "100% utilised" certificate for the ₹80.00 L Urban Water-Supply Grant.',
      'Even in Stage 1, two warning bells ring loudly: (1) the TB shows ₹80.00 L Tied Grant credited as income against only ₹58.00 L Water Project expenditure; and (2) an internal memo (EX-04) casually admits tax counters hold cash receipts for 10–24 days before banking!',
      'Confirm Draft baseline figures, enforce NMAM fund rules, and launch Stage 2’s Property Tax DCB & cash-float trace.',
    ],
    objectives: [
      'Compute Draft Surplus (₹35.00 L) and Total Grants Released (₹180.00 L).',
      'Flag the 10–24 day counter-cash float as a same-day banking violation.',
      'Flag the premature February UC & ₹80 L vs ₹58 L water-grant gap.',
      'Carry prior DLFA split-tender & asset-register warnings into Stages 2–3.',
    ],
    financialSnapshot: [
      { label: 'Balanced Draft TB', value: '₹1,000.00 Lakhs', sublabel: 'Dr. = Cr. exact' },
      { label: 'Draft Surplus', value: '₹35.00 Lakhs', sublabel: '₹380 L − ₹345 L' },
      { label: 'Total Grants', value: '₹180.00 Lakhs', sublabel: '₹100 L untied + ₹80 L tied' },
      { label: 'Cash-in-Hand Flag', value: '₹16.00 Lakhs', sublabel: '10–24 day bank lag!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Anjali Deshpande: "Two classic municipal audit traps jump right off Stage 1’s Trial Balance: unspent tied grants booked as income, and counter cash sitting out of the bank for weeks. Trace every rupee!"',
  },

  exhibits: ENT_LOCAL_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft Consolidated Municipal Surplus (₹ Lakhs)',
      prompt:
        'Using the Draft Trial Balance (EX-02), calculate Draft Surplus (Total Revenue Income minus Total Revenue Expenditure) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 35.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 35.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Income = Property Tax ₹155 + Untied Grants ₹100 + Tied Grant ₹80 + Licences/Fees ₹45 = ₹380.00 L. Draft Exp = Works ₹110 + Water Project ₹58 + Salaries/Admin ₹127 + Sanitation ₹50 = ₹345.00 L. Draft Surplus = ₹380.00 − ₹345.00 = ₹35.00 Lakhs!',
      hints: {
        level1: 'Sum Cr Income heads (₹155 + ₹100 + ₹80 + ₹45) and subtract Dr Expense heads (₹110 + ₹58 + ₹127 + ₹50).',
        level2: '380.00 − 345.00.',
        level3: 'Draft Surplus = 35.00 ₹ Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Total State & Finance Commission Grants Released (₹ Lakhs)',
      prompt:
        'Using EX-03, calculate total grants released to Indrapura Municipal Council in FY 2025–26 (Untied + Tied) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 180.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 180.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-03'],
      solutionSteps:
        'State Finance Commission Untied Grant ₹100.00 L + Urban Water-Supply Tied Grant ₹80.00 L = ₹180.00 Lakhs total grants!',
      hints: {
        level1: 'Add both grant rows in EX-03.',
        level2: '100.00 + 80.00.',
        level3: 'Total Grants Released = 180.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: '₹80.00 L Tied Grant Credited vs ₹58.00 L Actual Project Spend (EX-02/03)',
      context:
        'The Draft TB credits the entire ₹80.00 L Urban Water-Supply Tied Grant to Income even though project expenditure is only ₹58.00 L, and a premature 100% UC was sent in February.',
      prompt: 'How should the auditor evaluate this under NMAM fund accounting?',
      options: [
        {
          id: 'opt-b',
          text: 'Flag as high-risk premature revenue recognition & false UC risk — tied grants are recognised ONLY to the extent of eligible spend; schedule full Stage 3 UC & bank-earmarking audit to test the ₹22.00 L gap.',
        },
        {
          id: 'opt-a',
          text: 'Accept 100% grant income because the State Treasury already transferred cash.',
        },
        {
          id: 'opt-c',
          text: 'Merge tied and untied grants into one General Income line.',
        },
        {
          id: 'opt-d',
          text: 'Wait for next year’s grant release before checking the UC.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-02', 's1-ex-03', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'NMAM Fund Accounting & Grant UC Rules',
      debriefExplanation:
        'Cash receipt ≠ revenue for a tied municipal grant! Unspent tied funds belong in Earmarked Grant Liabilities — never in General Surplus — and signing an overstated UC jeopardizes future public funding.',
      hints: {
        level1: 'Compare ₹80.00 L tied grant income against ₹58.00 L actual Water Project expenditure.',
        level2: 'Remember tied grants are conditional — unspent portion = liability!',
        level3: 'Flag premature income & false UC risk for full Stage 3 verification.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: '10–24 Day "Receipt-to-Bank Float" at Ward Tax Counters (EX-01 & EX-04)',
      context:
        'Internal memo EX-04 discloses that tax collectors routinely retain cash receipts for 10–24 days before depositing them into the Municipal Treasury Bank.',
      prompt: 'What control failure and audit risk does this trigger?',
      options: [
        {
          id: 'opt-a',
          text: 'Direct breach of the Same-Day Banking Rule creating severe teeming & lading / temporary misappropriation & cash-shortage risk — triggering full Stage 2 Property Tax DCB reconciliation, Treasury challan lag trace & surprise physical cash count!',
        },
        {
          id: 'opt-c',
          text: 'Minor clerical convenience needing no extra audit work.',
        },
        {
          id: 'opt-b',
          text: 'Acceptable as long as total annual cash looks close to ₹16 L.',
        },
        {
          id: 'opt-d',
          text: 'Replace DCB testing with a verbal chat with the Revenue Superintendent.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'Municipal Same-Day Banking Rule & SA 315 / SA 240',
      debriefExplanation:
        'Multi-week deposit lags are the textbook indicator of teeming & lading (lapping) and unauthorized cash retention! Stage 2 MUST reconcile every receipt book rupee against Treasury bank challans.',
      hints: {
        level1: 'What fraud risk spikes when cash receipts wait 10–24 days to reach the bank?',
        level2: 'Check EX-01: Mandatory same-day / next-working-day banking!',
        level3: 'Flag the breach and trigger full Stage 2 DCB trace + Treasury challan audit + physical cash count.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Revenue Officer Says "We Save Bank Trips With Batch Deposits!"',
      context:
        'The Revenue Superintendent argues batching counter cash twice a month saves courier time and costs zero interest.',
      dialogue: [
        {
          speaker: 'Revenue Superintendent',
          role: 'Indrapura Municipal Council',
          statement:
            'Daily trips waste staff hours! What harm is there in keeping property-tax cash in our ward safe for 2–3 weeks before depositing?',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-d',
          text: 'Reject the practice firmly — Municipal Treasury Rules prohibit holding public cash; delayed banking loses interest, hides shortages/teeming & lading, and invites unauthorized spending. Expand Stage 2 testing to trace every receipt book against bank challans.',
        },
        {
          id: 'opt-a',
          text: 'Approve 20-day deposit cycles as a "cost-saving best practice."',
        },
        {
          id: 'opt-b',
          text: 'Limit deposits only to cheques and leave cash unmonitored.',
        },
        {
          id: 'opt-c',
          text: 'Remove EX-04 from the planning file.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'Municipal Cash Rules & SA 330',
      debriefExplanation:
        'Saving a 20-minute bank trip never justifies leaving lakhs of taxpayer cash exposed to lapping, theft, or loss of municipal bank interest!',
      hints: {
        level1: 'Name two concrete harms of holding public cash for 2–3 weeks.',
        level2: 'Teeming & lading, cash shortages, unauthorized spending, and lost interest!',
        level3: 'Reject the practice and expand Stage 2 DCB + challan-lag testing.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — Fund Structure, Grants & Cash-Float Risk',
      prompt:
        'Prepare the Stage 1 planning memo covering: (1) Draft ₹1,000.00 L TB, ₹35.00 L Draft Surplus & ₹655.00 L Draft BS; (2) Total Grants ₹180.00 L (₹100.00 L untied vs ₹80.00 L tied Water-Supply Grant against ₹58.00 L actual spend); (3) High-risk triggers — 10–24 day counter-cash float (Same-Day Rule breach → Stage 2!) & premature February UC (→ Stage 3!); and (4) Prior DLFA split-tender/asset-register risks.',
      guidanceNote:
        'Cite exact figures (₹1,000 L, ₹35 L, ₹180 L, ₹100 L, ₹80 L, ₹58 L, ₹16 L), clean ₹0.28 L park-bench bill & tags.',
      recommendedWords: '150–220 words',
      minWordCount: 96,
      modelAnswer: [
        'STAGE 1 AUDIT PLANNING MEMO — INDRAPURA MUNICIPAL COUNCIL',
        '1. Draft Baseline (EX-02): Balanced TB = ₹1,000.00 L; Draft Income ₹380.00 L − Exp ₹345.00 L = Draft Surplus ₹35.00 L (BS ₹655.00 L).',
        '2. Grants Profile (EX-03): Total Grants = ₹180.00 L (₹100.00 L Untied FC Grant + ₹80.00 L Tied Water-Supply Grant). TB flags immediate ₹22.00 L variance (₹80 L credited vs ₹58 L project spend) plus premature Feb 2026 UC!',
        '3. Cash & Governance Triggers (EX-04/05): (a) 10–24 day counter-cash deposit float breaches Same-Day Banking Rule → triggers Stage 2 DCB & challan-lag forensic trace; (b) Prior DLFA memo flags split tenders (< ₹5 L) & missing fixed assets. Park-bench paint bill (₹0.28 L) verified clean.',
        '4. Audit Scope: Reject informal cash float; execute DCB, Treasury lag, physical cash & works testing in Stage 2, followed by UC & PPE verification in Stage 3.',
      ],
      keyTerms: [
        { term: '1,000', aliases: ['35.00', '180.00', '80.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '58.00', aliases: ['UC', 'tied', 'NMAM'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'same-day', aliases: ['float', '10–24', 'teeming'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['DLFA', 'Stage 2', '5.00'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'TB Baseline & Grant Reconciliation',
          detail: 'States ₹1,000 L TB, ₹35 L Draft Surplus, ₹180 L total grants & ₹80 L vs ₹58 L tied grant flag.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Same-Day Banking & Premature UC Risks',
          detail: 'Flags 10–24 day cash float (teeming & lading) + premature Feb UC + prior DLFA warnings.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Clean Sample & Stage 2–3 Scope',
          detail: 'Notes clean ₹0.28 L park-bench bill, rejects float & sets Stages 2–3 testing plan.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cite ₹1,000 L TB, ₹35 L surplus, ₹180 L grants, ₹80 L vs ₹58 L gap & 10–24 day cash float.',
        level2: 'Mention premature February UC, prior DLFA split-tender warning & clean ₹0.28 L park bill.',
        level3: 'Set exact Stage 2 (DCB/cash/works) and Stage 3 (UC/PPE) scope with tags.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Fund Charter, Draft TB, Grant Sanctions, Council Memo, and Park Bench Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'Counter-Cash Float & Premature UC (EX-04)',
        description: '10–24 day deposit lag + Feb 2026 100% Water-Supply UC',
        recordedAmountLabel: '2 Major Flags',
        vouchingResult: 'HIGH RISK: Triggers Stage 2 DCB/cash-shortage trace & Stage 3 UC audit!',
        linkedExhibitId: 's1-ex-04',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Draft TB — Tied Grant Income (EX-02/03)',
        description: '₹80.00 L tied grant credited vs ₹58.00 L actual project expenditure',
        recordedAmountLabel: '₹22.00 L Gap',
        vouchingResult: 'EXCEPTION: Potential premature revenue recognition & overstated UC!',
        linkedExhibitId: 's1-ex-02',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'Park Bench Painting Bill (EX-06)',
        description: 'Routine Central Park maintenance bill under petty limit',
        recordedAmountLabel: '₹0.28 L Valid',
        vouchingResult: 'Clean comparator: Properly authorized & immaterial.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Planning Finding — Cash Float & Tied Grant Gap',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 2.',
        modelCondition: '10–24 day cash deposit lag; ₹80 L tied grant vs ₹58 L spend; premature Feb UC filed.',
        modelCriteria: 'Municipal Same-Day Banking Rule, NMAM Fund Manual & DLFA Guidance.',
        modelEffect: 'Launch Stage 2 DCB/challan/works testing & Stage 3 UC/PPE audit.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Draft Surplus & Tied Grant Variance (₹80 L vs ₹58 L)',
      summary: 'Verified ₹1,000 L TB / ₹35 L Draft Surplus / ₹180 L grants and spotted premature ₹80 L UC.',
      provingExhibitIds: ['s1-ex-02', 's1-ex-03'],
      standardReference: 'NMAM Fund Accounting',
      detectionCalculationIds: ['s1-calc-01', 's1-calc-02'],
      detectionDecisionIds: ['s1-dec-01'],
      detectionSampleIds: ['s1-smp-02'],
    },
    {
      id: 's1-iss-02',
      title: '10–24 Day Counter-Cash Float (Same-Day Rule Breach)',
      summary: 'Rejected informal batch-deposit excuse and locked Stage 2 DCB & physical cash count.',
      provingExhibitIds: ['s1-ex-01', 's1-ex-04'],
      standardReference: 'Same-Day Banking Rule',
      detectionDecisionIds: ['s1-dec-02', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-01'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Under NMAM fund accounting, why should a tied government grant NOT be credited to income in full upon bank receipt?',
      standardReference: 'NMAM / Accrual Fund Manual',
      suggestedAnswer:
        'Because tied grants carry specific-purpose conditions; revenue is recognised ONLY to the extent of eligible expenditure incurred, and the unspent balance must remain an Earmarked Liability.',
    },
    {
      id: 's1-fu-02',
      question: 'What classic fraud mechanism is enabled when tax collectors delay banking counter collections by 10–24 days?',
      standardReference: 'Municipal Cash Controls / SA 240',
      suggestedAnswer:
        'Teeming and lading (lapping) — using today’s taxpayer receipts to cover earlier missing collections while holding personal/unauthorized floats off the Treasury bank statement.',
    },
  ],
};
