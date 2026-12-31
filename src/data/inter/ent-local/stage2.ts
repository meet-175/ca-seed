import type { InterCaseDefinition } from '../types';
import { ENT_LOCAL_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_LOCAL_STAGE_2: InterCaseDefinition = {
  id: 'ent-local-stage-2',
  clientId: 'ent-local',
  caseCode: 'ENT-LOCAL-S2',
  mode: 'inter',
  title: 'Stage 2: Property Tax DCB, Cash Shortage & Works Vouching',
  subtitle:
    'CORE TWIST: ₹14.00 L Collections NOT Deposited Same Day (₹11 L Late + ₹3 L Missing!) & ₹12.00 L Split E-Tender Works!',
  auditType:
    'Local Body (Municipality) Complete Audit (Stage 2 of 4) — Indrapura Municipal Council (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Property Tax DCB, Teeming & Lading & Split Works',
      penaltyPoints: 3,
      summary:
        'A municipal audit catches revenue leakage by linking three records together: Demand–Collection–Balance (DCB), Counter Receipt Books, and Treasury Bank Challans — AND catching engineers who split continuous works under ₹5.00 L!',
      keyPoints: [
        'DCB Efficiency (EX-02): ₹150.00 L collected ÷ ₹200.00 L total demand (₹45 + ₹155) = 75.00%!',
        'CORE TWIST (EX-03): ₹150.00 L receipts − ₹136.00 L banked = ₹14.00 L gap (₹11.00 L late 8–24 days + ₹3.00 L missing cash shortage → Cash ₹16 → ₹13 L!).',
        'Split Works (EX-04): 3 × ₹4.00 L same-day orders on one 300m drain = ₹12.00 L bypassing ₹5.00 L e-tender!',
      ],
      references: [
        'Municipal Same-Day Banking Rule & Anti-Splitting Procurement Rules',
        'SA 240 Fraud Risk, SA 500 & DLFA Surcharge Recovery',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹6.80 L e-tendered road work (EX-06). Focus on DCB (EX-02), Challan Trace (EX-03), and Ward-7 Split Works (EX-04).',
        level2: 'Spot ₹14.00 L unbanked gap (₹11 L late + ₹3 L missing shortage!) and 3×₹4 L split storm-drain orders!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract Treasury Bank Deposits (₹136.00 L) from Counter Receipt Collections (₹150.00 L) in EX-03.',
        level2: '150.00 − 136.00.',
        level3: 'Unbanked / Delayed Property Tax Deposit Gap = 14.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Divide Collected Tax (₹150.00 L) by Total Demand Collectible (₹200.00 L) and multiply by 100.',
        level2: '(150.00 / 200.00) × 100.',
        level3: 'Property Tax Collection Efficiency = 75.00%.',
      },
      confrontation: {
        level1: 'Does banking ₹11.00 L late in April cancel the Same-Day Rule breach OR cover the ₹3.00 L missing chest cash?',
        level2: 'Check EX-03 & EX-05: NO — ₹11 L is teeming & lading AND ₹3 L is a physical shortage requiring write-off & DLFA surcharge!',
        level3: 'Record ₹3.00 L Cash Shortage Loss (Cash → ₹13 L) and report BOTH ₹14.00 L cash breach & ₹12.00 L split tender!',
      },
      'written-report': {
        level1: 'State 75.00% DCB efficiency, ₹14.00 L unbanked gap (₹11 L late + ₹3 L shortage → Cash ₹13 L), and ₹12.00 L split tender.',
        level2: 'Note clean ₹6.80 L e-tendered road-patching bill & DLFA surcharge liability.',
        level3: 'Launch Stage 3’s audit of the ₹80.00 L Water-Supply UC (vs ₹58 L spend) & Municipal Asset Register!',
      },
    },
  },

  briefing: {
    clientName: 'Indrapura Municipal Council',
    entityProfile: 'Stage 2 — Property Tax DCB, Cash Shortage & Works Audit (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Revenue Reconciliation & Procurement Vouching',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Municipal Same-Day Banking & Treasury Rules',
      '₹5.00 L Competitive e-Tender Anti-Splitting Rule',
      'SA 240, SA 500 & DLFA Surcharge Recovery',
    ],
    background: [
      'Stage 1’s clue about 10–24 day deposit lags pays off instantly: while Property Tax DCB reconciles cleanly (₹200 L Demand → ₹150 L Collected = 75.00%, ₹50 L Closing Arrears), ONLY ₹136.00 L hit the Municipal Treasury Bank by 31 March — exposing the CORE TWIST of ₹14.00 Lakhs unbanked!',
      'Challan tracing shows ₹11.00 L banked 8–24 days late in April (classic teeming & lading!) AND ₹3.00 L physically missing from the cash chest! Meanwhile, Ward-7’s continuous 300m storm drain was sliced into 3×₹4.00 L orders (₹12.00 L) on the same day to dodge the ₹5.00 L e-tender rule!',
      'Book the ₹3.00 L cash shortage (Cash ₹16 → ₹13 L), document ₹12.00 L split works, and carry forward into Stage 3’s Grant UC audit.',
    ],
    objectives: [
      'Verify Property Tax DCB Collection Efficiency = 75.00% (₹150 L / ₹200 L).',
      'Expose ₹14.00 L unbanked gap (₹11 L delayed + ₹3 L missing cash shortage!).',
      'Record ₹3.00 L Cash Shortage Loss (Cash-in-Hand ₹16.00 → ₹13.00 L).',
      'Flag ₹12.00 L split storm-drain contracts bypassing ₹5.00 L e-tender.',
    ],
    financialSnapshot: [
      { label: 'Tax Collected', value: '₹150.00 Lakhs', sublabel: '75.00% of ₹200 L demand' },
      { label: 'Unbanked Gap', value: '₹14.00 Lakhs', sublabel: '₹11 L late + ₹3 L missing!' },
      { label: 'Adjusted Cash', value: '₹13.00 Lakhs', sublabel: '₹16 L − ₹3 L shortage' },
      { label: 'Split Works', value: '₹12.00 Lakhs', sublabel: '3 × ₹4 L (cap ₹5 L!)' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Anjali Deshpande: "Never trust receipt books alone — ALWAYS cross-foot collections straight to Treasury bank challans! That single step uncovered ₹11 L of lapping and ₹3 L missing cash."',
  },

  exhibits: ENT_LOCAL_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Unbanked / Delayed Property Tax Deposit Gap (₹ Lakhs)',
      prompt:
        'Using EX-02 and EX-03, calculate the gap between Property Tax collected per counter receipt books (₹150.00 L) and deposited into the Municipal Treasury Bank by 31 March 2026 (₹136.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 14.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 14.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-02', 's2-ex-03'],
      solutionSteps:
        'Counter Receipt Collections ₹150.00 L − Treasury Bank Deposits ₹136.00 L = ₹14.00 Lakhs unbanked (₹11.00 L late-deposited in April 2026 + ₹3.00 L missing physical cash shortage)!',
      hints: {
        level1: 'Subtract ₹136.00 L from ₹150.00 L in EX-03.',
        level2: '150.00 − 136.00.',
        level3: 'Unbanked Deposit Gap = 14.00 ₹ Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Property Tax Collection Efficiency (%)',
      prompt:
        'Using the Property Tax DCB reconciliation (EX-02), divide Collected Tax (₹150.00 L) by Total Demand Collectible (₹200.00 L = Opening Arrears ₹45 L + Current Demand ₹155 L) and multiply by 100.',
      formatHint: 'Enter a percentage up to 2 decimal places (e.g., 75.00).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 75.0,
      tolerance: 0.15,
      weight: 1,
      referenceExhibitIds: ['s2-ex-02'],
      solutionSteps:
        'Collection Efficiency = (₹150.00 L / ₹200.00 L) × 100 = 75.00% (leaving ₹50.00 L closing arrears matching Draft TB!).',
      hints: {
        level1: 'Divide ₹150.00 L by ₹200.00 L and multiply by 100.',
        level2: '0.75 × 100.',
        level3: 'Collection Efficiency = 75.00%.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: '₹14.00 L Unbanked Collections — ₹11 L Delayed + ₹3 L Missing (EX-03)',
      context:
        'Treasury challans show ₹11.00 L reached the bank 8–24 days late in April 2026, while ₹3.00 L is physically absent from the cash chest on 31 March.',
      prompt: 'What accounting entry and audit escalation are required?',
      options: [
        {
          id: 'opt-c',
          text: 'Record ₹3.00 L Cash Shortage Loss (Cash-in-Hand ₹16.00 → ₹13.00 L) pending DLFA surcharge recovery AND report the FULL ₹14.00 L Same-Day Banking violation (incl. ₹11.00 L teeming & lading!) in Part-II Audit Observations.',
        },
        {
          id: 'opt-a',
          text: 'Ignore ₹11.00 L because it arrived in April; quietly defer ₹3.00 L till next year.',
        },
        {
          id: 'opt-b',
          text: 'Leave Cash-in-Hand at ₹16.00 L and add no observation.',
        },
        {
          id: 'opt-d',
          text: 'Adjust ₹3.00 L into Property Tax Arrears Receivable.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Municipal Cash Rules & DLFA Surcharge',
      debriefExplanation:
        'Never leave phantom cash on the Balance Sheet or sweep delayed deposits under the rug! Book the ₹3.00 L shortage immediately (Cash → ₹13 L) and report all ₹14.00 L for DLFA review.',
      hints: {
        level1: 'What happened to the ₹3.00 L missing chest cash vs ₹11.00 L delayed cash?',
        level2: 'Remember Cash-in-Hand must reflect physically counted cash (₹13.00 L).',
        level3: 'Write off ₹3.00 L shortage (pending surcharge) AND report the full ₹14.00 L banking breach!',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: 'Ward-7 Storm Drain Split Into 3 × ₹4.00 L Work Orders (EX-04)',
      context:
        'All three contiguous 100m stretches went to Shree Ganesh Builders on 14 Nov 2025 under separate ₹4.00 L orders — bypassing the ₹5.00 L e-tender rule.',
      prompt: 'How should the auditor report this procurement finding?',
      options: [
        {
          id: 'opt-a',
          text: 'Report the entire ₹12.00 L as a deliberate split-tender violation of Municipal Procurement Rules (Part-II DLFA Audit Observation), noting loss of competitive L1 pricing & fixing engineer accountability.',
        },
        {
          id: 'opt-b',
          text: 'Accept all three because each individual order is below ₹5.00 L.',
        },
        {
          id: 'opt-c',
          text: 'Ignore it because the drain physically exists.',
        },
        {
          id: 'opt-d',
          text: 'Approve it if the contractor gives a 1% discount.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Municipal Anti-Splitting Procurement Rules',
      debriefExplanation:
        'One continuous 300m drain awarded to the same contractor on the same day is textbook contract splitting! Competitive e-tendering safeguards taxpayers against inflated rates.',
      hints: {
        level1: 'Look at the dates, location, and contractor name across WO-701, 702 & 703.',
        level2: '3 × ₹4.00 L = ₹12.00 L continuous work (> ₹5.00 L e-tender cap!).',
        level3: 'Report the full ₹12.00 L as a deliberate split-tender violation in Part-II Observations.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Cashier Promises "I Will Repay ₹3.00 L Shortage Before June!"',
      context:
        'The Ward Tax Collector offers to repay ₹3.00 L personally in May and begs the auditor to keep Cash-in-Hand at ₹16.00 L with zero report note.',
      dialogue: [
        {
          speaker: 'Ward Tax Collector',
          role: 'Indrapura Municipal Council',
          statement:
            'Please keep ₹16 L in the Balance Sheet — I’ll put the missing ₹3 L back before June so nobody gets suspended!',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Refuse firmly — a 31 March Balance Sheet MUST show actual physical cash (₹13.00 L), and concealing a public-fund shortage breaks SA 240 & DLFA duty! Record ₹3.00 L shortage & report full ₹14.00 L breach (noting any subsequent recovery separately).',
        },
        {
          id: 'opt-a',
          text: 'Keep Cash at ₹16.00 L to save the employee’s job.',
        },
        {
          id: 'opt-c',
          text: 'Post a fake receipt dated 31 March 2026.',
        },
        {
          id: 'opt-d',
          text: 'Transfer ₹3.00 L silently from Contractor Retention EMD.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'SA 240 / DLFA Misappropriation Reporting',
      debriefExplanation:
        'Misstating Cash-in-Hand to protect an employee violates auditor integrity and conceals misappropriation of taxpayer funds! Subsequent repayment never erases a year-end shortage.',
      hints: {
        level1: 'Does a May repayment promise change how much cash was actually inside the safe on 31 March?',
        level2: 'Check SA 240 & EX-05: concealing a shortage invites disciplinary action.',
        level3: 'Refuse firmly — adjust Cash to ₹13.00 L & report the full ₹14.00 L breach.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Working Paper — ₹14.00 L Unbanked Cash & ₹12.00 L Split Tender',
      prompt:
        'Summarise all Stage 2 findings: (1) Property Tax DCB reconciliation (₹200 L Demand, ₹150 L Collected = 75.00%, ₹50 L Closing Arrears); (2) Core Twist — ₹14.00 L unbanked gap (₹136 L deposited vs ₹150 L receipts: ₹11.00 L late teeming & lading + ₹3.00 L missing physical shortage → Cash ₹16 → ₹13 L!); (3) ₹12.00 L split storm-drain works (3×₹4 L bypassing ₹5 L e-tender); and (4) Stage 3 UC & PPE handoff.',
      guidanceNote:
        'Cite exact figures (₹200 L, ₹150 L, 75.00%, ₹136 L, ₹14 L, ₹11 L, ₹3 L, ₹13 L, ₹12 L), clean ₹6.80 L road work &.',
      recommendedWords: '150–220 words',
      minWordCount: 96,
      modelAnswer: [
        'STAGE 2 WORKING PAPER — PROPERTY TAX DCB, CASH SHORTAGE & WORKS',
        '1. DCB Reconciliation (EX-02): Opening Arrears ₹45 L + Demand ₹155 L = ₹200.00 L; Collected = ₹150.00 L (75.00% efficiency); Closing Arrears = ₹50.00 L (matches TB).',
        '2. Core Twist — Unbanked Tax Cash (EX-03): Only ₹136.00 L hit Treasury Bank vs ₹150.00 L receipts → ₹14.00 L breach! ₹11.00 L deposited 8–24 days late in April (teeming & lading!) + ₹3.00 L physically missing from cash chest → booked ₹3.00 L shortage loss (Cash ₹16 → ₹13 L; pending DLFA surcharge).',
        '3. Split Works (EX-04): Ward-7 drain (300m) split into 3×₹4.00 L orders to same contractor on same day (₹12.00 L total) evading ₹5.00 L e-tender. Clean comparator: ₹6.80 L Bazaar road patching properly e-tendered.',
        '4. Stage 3 Carry-Over: Audit the ₹80.00 L Water-Supply UC (vs ₹58 L spend) and Municipal Asset Register.',
      ],
      keyTerms: [
        { term: '14.00', aliases: ['11.00', '3.00', '136.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '75.00', aliases: ['200.00', '150.00', 'DCB'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '12.00', aliases: ['split', 'e-tender', 'Ward-7'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['surcharge', 'Stage 3', '13.00'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'DCB Reconciliation & 75.00% Efficiency',
          detail: 'Reconciles ₹45+₹155=₹200 L Demand, ₹150 L Collected (75.00%) & ₹50 L Closing Arrears.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: '₹14.00 L Unbanked Cash & ₹3.00 L Shortage',
          detail: 'Separates ₹11 L late banking from ₹3 L missing shortage → Cash ₹13.00 L & DLFA surcharge.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Split Works, Clean Sample & Stage 3 Link',
          detail: 'Flags ₹12 L split drain (3×₹4 L), notes clean ₹6.80 L road work & launches Stage 3 UC audit.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Include 75.00% DCB efficiency, ₹14 L unbanked gap (₹11 L late + ₹3 L missing), Cash → ₹13 L & ₹12 L split works.',
        level2: 'Mention clean ₹6.80 L e-tendered road work and DLFA surcharge recovery.',
        level3: 'Trigger Stage 3’s audit of the ₹80 L Water-Supply UC & Municipal Asset Register.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Property Tax DCB, Treasury Challan Trace, Ward-7 Split Works, and Bazaar Road Contract.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Treasury Challan & Cash Count (EX-03)',
        description: '₹150 L collected vs ₹136 L banked → ₹11 L late + ₹3 L missing',
        recordedAmountLabel: '₹14.00 L Breach',
        vouchingResult: 'CORE TWIST: Same-day rule violated; Cash ₹16 → ₹13 L; DLFA surcharge triggered!',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'Ward-7 Storm-Drain Orders (EX-04)',
        description: '3 × ₹4.00 L same-day orders to same contractor',
        recordedAmountLabel: '₹12.00 L Split',
        vouchingResult: 'PROCUREMENT BREACH: Deliberately bypassed ₹5.00 L competitive e-tender rule!',
        linkedExhibitId: 's2-ex-04',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Main Bazaar Road Patching (EX-06)',
        description: 'Open e-tendered road contract with MB & lab report',
        recordedAmountLabel: '₹6.80 L Valid',
        vouchingResult: 'Clean comparator: Fully compliant procurement & execution.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — ₹14 L Unbanked Cash & ₹12 L Split Works',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 3.',
        modelCondition: '₹14 L tax cash not banked same day (₹11 L late + ₹3 L missing); ₹12 L split into 3×₹4 L drain orders.',
        modelCriteria: 'Municipal Same-Day Banking Rule & ₹5.00 L e-Tender Ceiling.',
        modelEffect: 'Cash → ₹13 L (−₹3 L shortage loss); ₹26 L Part-II irregularities feeding Stage 4.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: '₹14.00 L Unbanked Property Tax & ₹3.00 L Cash Shortage (Core Twist)',
      summary: 'Matched DCB (75.00%) to Treasury challans, exposing ₹11 L late deposits & ₹3 L missing chest cash.',
      provingExhibitIds: ['s2-ex-02', 's2-ex-03'],
      standardReference: 'Same-Day Banking & DLFA Surcharge',
      detectionCalculationIds: ['s2-calc-01', 's2-calc-02'],
      detectionDecisionIds: ['s2-dec-01', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: '₹12.00 L Split E-Tender Works (Ward-7 Storm Drain)',
      summary: 'Detected 3 × ₹4.00 L contiguous work orders evading the ₹5.00 L competitive e-tender rule.',
      provingExhibitIds: ['s2-ex-04', 's2-ex-05'],
      standardReference: 'Municipal Procurement Rules',
      detectionDecisionIds: ['s2-dec-02'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'What are the three components of a Property Tax DCB reconciliation, and why is DCB alone NOT enough to verify cash?',
      standardReference: 'Municipal Revenue Audit',
      suggestedAnswer:
        'Demand (Opening Arrears + Current Demand), Collection (receipt books), and Balance (Closing Arrears). DCB alone misses banking lags/shortages unless cross-footed to actual Treasury bank challans!',
    },
    {
      id: 's2-fu-02',
      question: 'Why does splitting one ₹12.00 L drain into three ₹4.00 L work orders trigger a Part-II DLFA Audit Observation?',
      standardReference: 'Municipal Procurement Rules',
      suggestedAnswer:
        'Because it deliberately circumvents open competitive e-tendering (> ₹5.00 L), creating risk of favouritism, cartel pricing, and avoidable loss to taxpayers.',
    },
  ],
};
