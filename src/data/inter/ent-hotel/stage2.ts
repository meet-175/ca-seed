import type { InterCaseDefinition } from '../types';
import { ENT_HOTEL_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_HOTEL_STAGE_2: InterCaseDefinition = {
  id: 'ent-hotel-stage-2',
  clientId: 'ent-hotel',
  caseCode: 'ENT-HOTEL-S2',
  mode: 'inter',
  title: 'Stage 2: POS vs Room Nights & F&B Vouching',
  subtitle:
    'CORE TWIST: 420 Unaccounted Room Nights (₹21.00 L) + ₹9.00 L Bar KOT Voids = ₹30.00 L Cash-Skimming Fraud!',
  auditType:
    'Hotel Complete Audit (Stage 2 of 4) — 80-Key 4-Star Boutique & Banquet Hotel (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Room-Night Reconciliation & Skimming',
      penaltyPoints: 3,
      summary:
        'Comparing automated physical logs (RFID door locks & laundry turnaround) against PMS billed nights catches off-book cash skimming instantly — and never fabricate stolen cash onto the balance sheet!',
      keyPoints: [
        'CORE TWIST (EX-02): 19,000 RFID nights − 18,580 PMS billed = 420 unaccounted nights (240 fake OOO + 180 unauthorized Comp) × ₹5,000 = ₹21.00 L!',
        'POS Bar Voids (EX-03): ₹5.50 L liquor + ₹3.50 L dining cancelled post-dispatch = ₹9.00 L → Total Fraud = ₹30.00 L!',
        'Crucial Rule (EX-05): Do NOT add ₹30.00 L stolen cash to Cash & Bank — report via Sec. 143(12) (< ₹1 Cr → Board/Audit Committee) & CARO cl. (xi)!',
      ],
      references: [
        'SA 240 (Fraud) & Sec. 143(12) Board Reporting',
        'GST Room Tariff 12% ≤₹7,500/night',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹14.60 L OTA payout (EX-06). Focus on RFID vs PMS (EX-02), Bar Void Log (EX-03), and Field Tip (EX-04).',
        level2: 'Spot 420 unaccounted room nights (₹21 L) + ₹9 L voided cash KOTs = ₹30 L fraud!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract PMS Billed Nights (18,580) from Total RFID Occupied Nights (19,000) in EX-02.',
        level2: '19000 − 18580 (same as 240 OOO + 180 Comp).',
        level3: 'Unaccounted Room Nights = 420.',
      },
      testing: {
        level1: 'Multiply 420 unaccounted room nights by ₹5,000 (₹0.05 L) per night in EX-02.',
        level2: '420 × 0.05 (same as ₹12.00 L OOO + ₹9.00 L Comp).',
        level3: 'Unaccounted Room Cash Skimming = 21.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Should you book ₹21.00 L of skimmed unrecovered room cash straight into Cash & Bank on 31 March?',
        level2: 'Check EX-05: NO — stolen cash is NOT in the bank! Report it as SA 240 / Sec. 143(12) fraud exposure.',
        level3: 'Quantify ₹30.00 L fraud (₹21 L + ₹9 L), keep Cash & Bank honest, and trigger Stage 3 liquor cellar count!',
      },
      'written-report': {
        level1: 'Cite 420 unaccounted room nights (₹21 L), ₹9 L bar KOT voids → ₹30 L total fraud exposure.',
        level2: 'Explain why stolen cash is NOT added to Cash & Bank; note 12% GST risk & clean ₹14.60 L OTA batch.',
        level3: 'Escalate under Sec. 143(12) (< ₹1 Cr) & trigger Stage 3 stock/linen/wedding-advance checks!',
      },
    },
  },

  briefing: {
    clientName: 'Malwa Heritage Palace Hotels Pvt. Ltd.',
    entityProfile: 'Stage 2 — RFID vs PMS Room-Night Forensics & Bar KOT Voids (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Revenue Completeness & Fraud Detection',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 240 (Fraud) & Sec. 143(12) (< ₹1 Cr)',
      'CARO 2020 cl. (xi)',
      'GST Hotel Tariff & Interest Rules',
    ],
    background: [
      'Cross-matching independent RFID door-lock logs & housekeeping laundry turnaround sheets against PMS billed nights blew the lid off the entire audit: 19,000 occupied nights vs 18,580 billed = 420 UNACCOUNTED ROOM NIGHTS (240 bogus OOO + 180 unauthorized Comp) worth ₹21.00 L!',
      'POS audit logs compound the hit: ₹9.00 L of cash KOT bills (₹5.50 L imported liquor + ₹3.50 L poolside dining) were voided AFTER dispatch via `BAR_POS_VOID` — pushing total cash-skimming fraud to ₹30.00 L!',
      'Remember the golden rule: NEVER invent fake Cash & Bank balances for stolen cash — quantify the fraud accurately, flag GST exposure, and carry the ₹5.50 L liquor clue into Stage 3’s cellar count!',
    ],
    objectives: [
      'Compute Unaccounted Room Nights = 420 nights (19,000 − 18,580).',
      'Compute Unaccounted Room Cash Skimming = ₹21.00 L (420 × ₹5,000).',
      'Document ₹9.00 L post-dispatch POS voids (₹30.00 L total fraud!).',
      'Trigger Stage 3 physical cellar count, linen inspection & wedding-advance cut-off.',
    ],
    financialSnapshot: [
      { label: 'Unaccounted Nights', value: '420 nights', sublabel: '240 OOO + 180 Comp!' },
      { label: 'Skimmed Room Cash', value: '₹21.00 Lakhs', sublabel: 'At ₹5,000 avg. tariff!' },
      { label: 'Voided Bar/F&B KOT', value: '₹9.00 Lakhs', sublabel: '₹5.5 L liquor + ₹3.5 L dine' },
      { label: 'Total Fraud Exposure', value: '₹30.00 Lakhs', sublabel: 'Sec. 143(12) < ₹1 Cr!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Ritu Malhotra: "Textbook hotel audit catch! Keep off-book skimmed cash (₹30 L) cleanly separated from on-book accounting adjustments in Stage 3 — and watch whether the liquor cellar matches that ₹5.50 L!"',
  },

  exhibits: ENT_HOTEL_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Unaccounted Room Nights (RFID vs PMS)',
      prompt:
        'Using EX-02, calculate the number of unaccounted room nights (Total RFID Occupied Nights 19,000 minus PMS Billed Nights 18,580).',
      formatHint: 'Enter a whole number of nights (e.g., 420).',
      unitLabel: 'nights',
      suffix: 'nights',
      expectedValue: 420,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['s2-ex-02'],
      solutionSteps:
        'Total RFID Occupied Nights (19,000) − PMS Billed Nights (18,580) = 420 unaccounted room nights! Breakdown: 240 bogus "Out-of-Order" + 180 unauthorized "Complimentary" = 420 nights.',
      hints: {
        level1: 'Subtract 18,580 from 19,000 (or sum 240 + 180).',
        level2: '19000 − 18580.',
        level3: 'Unaccounted Room Nights = 420.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Unaccounted Room Cash Skimming (₹ Lakhs)',
      prompt:
        'Using EX-02, compute the estimated skimmed cash room revenue for the 420 unaccounted nights at ₹5,000 (₹0.05 L) average walk-in tariff in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 21.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 21.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-02'],
      solutionSteps:
        '420 unaccounted nights × ₹5,000 (₹0.05 Lakhs) = ₹21.00 Lakhs! (Bogus OOO ₹12.00 L + Unauthorized Comp ₹9.00 L = ₹21.00 L; plus ₹9.00 L bar/F&B voids = ₹30.00 L total fraud!)',
      hints: {
        level1: 'Multiply 420 nights by ₹0.05 L (or sum ₹12.00 L + ₹9.00 L).',
        level2: '420 × 0.05.',
        level3: 'Unaccounted Room Cash Skimming = 21.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: 'Accounting & Fraud Handling of ₹21.00 L Skimmed Room Cash (EX-02)',
      context:
        '420 room nights (₹21.00 L cash) were bypassed via fake OOO/Comp codes and pocketed off-book; zero cash reached the hotel bank account.',
      prompt: 'How must the auditor handle this ₹21.00 L in the audit file?',
      options: [
        {
          id: 'opt-d',
          text: 'Do NOT fabricate ₹21.00 L into Cash & Bank — document it as SA 240 unrecovered cash-skimming fraud (₹30.00 L w/ bar voids), flag 12% GST evasion risk, and trigger Sec. 143(12) Board/Audit Committee escalation!',
        },
        {
          id: 'opt-a',
          text: 'Debit Cash & Bank ₹21 L and credit Room Revenue ₹21 L right now.',
        },
        {
          id: 'opt-b',
          text: 'Ignore it because ₹21 L is below 2% of ₹1,600 L TB.',
        },
        {
          id: 'opt-c',
          text: 'Report only the 240 OOO nights and waive the 180 Complimentary nights.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'SA 240 & Sec. 143(12)',
      debriefExplanation:
        'Debiting Cash & Bank for stolen money would FALSELY overstate actual bank cash on 31 March! Quantitative materiality does NOT shield intentional cash-skimming fraud.',
      hints: {
        level1: 'Is that ₹21.00 L physically sitting inside the hotel’s bank account on 31 March?',
        level2: 'NO — stolen cash must NEVER be fabricated into Cash & Bank!',
        level3: 'Report as SA 240 / Sec. 143(12) fraud exposure (₹30 L total) + GST evasion risk.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: '₹9.00 L Post-Dispatch `BAR_POS_VOID` Cash Bills (EX-03)',
      context:
        'Terrace bar liquor (₹5.50 L) and poolside dining (₹3.50 L) cash KOTs were voided after preparation with zero manager sign-off.',
      prompt: 'Which Sec. 143(12) route & follow-up test apply to ₹30.00 L total fraud?',
      options: [
        {
          id: 'opt-a',
          text: 'Because ₹30.00 L < ₹1 Cr Central-Govt threshold, report suspected fraud to the Audit Committee / Board within 2 days under Sec. 143(12), disclose under CARO cl. (xi), AND test liquor cellar physically in Stage 3!',
        },
        {
          id: 'opt-b',
          text: 'File ADT-4 straight to Central Govt. only without informing the Board.',
        },
        {
          id: 'opt-c',
          text: 'Accept "Guest Disputed" reasons on terrace bar bills without proof.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify ₹9 L voids into Complimentary Staff Meals.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Sec. 143(12), Rule 13 & CARO cl. (xi)',
      debriefExplanation:
        '₹30.00 L is below the ₹1 Cr Central Government ADT-4 trigger — meaning mandatory 2-day reporting to the Audit Committee / Board plus Board’s Report & CARO cl. (xi) disclosures!',
      hints: {
        level1: 'Is ₹30.00 Lakhs above or below the ₹1 Crore (₹100 Lakhs) ADT-4 threshold?',
        level2: 'Below ₹1 Cr → report to Audit Committee / Board within 2 days under Sec. 143(12)!',
        level3: 'Follow the Board/Audit Committee route + test liquor cellar physically in Stage 3.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Bar Captain Claims "Guests Walked Out Without Paying"',
      context:
        'Bar Captain blames ₹5.50 L voided imported-whisky bills on "walk-outs and kitchen spills."',
      dialogue: [
        {
          speaker: 'Bar Captain',
          role: 'Terrace Bar & Poolside',
          statement:
            'Waiters accidentally punched ₹5.5 L twice or guests disliked the cocktails! There’s zero theft here — please close the POS void exception.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject unverified oral claims — demand signed spill/waste reports & CCTV/inventory reconciliation, and count the liquor cellar physically in Stage 3! Keep ₹9.00 L POS voids inside the ₹30.00 L fraud escalation.',
        },
        {
          id: 'opt-a',
          text: 'Close the exception since hospitality always has cocktail spills.',
        },
        {
          id: 'opt-b',
          text: 'Write off only ₹1 L and ignore the remaining ₹4.5 L.',
        },
        {
          id: 'opt-d',
          text: 'Trust the Bar Captain’s signature alone without counting bottles.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-04'],
      weight: 1.25,
      standardReference: 'SA 500 & SA 240 (Professional Skepticism)',
      debriefExplanation:
        'Professional skepticism means checking whether ₹5.50 L of missing imported whisky shows up physically in Stage 3’s cellar count — NEVER accepting "guests disliked cocktails" on faith!',
      hints: {
        level1: 'What independent check proves whether ₹5.50 L liquor was actually wasted vs stolen?',
        level2: 'Stage 3’s physical cellar bottle count!',
        level3: 'Reject oral excuses, retain ₹9 L in fraud total & test liquor cellar physically in Stage 3.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Working Paper — 420 Unaccounted Nights & ₹30 L Fraud',
      prompt:
        'Document Stage 2 findings: (1) 420 unaccounted room nights (19,000 RFID vs 18,580 PMS; 240 OOO + 180 Comp) × ₹5,000 = ₹21.00 L skimmed cash; (2) ₹9.00 L post-dispatch `BAR_POS_VOID` bills (₹5.5 L liquor + ₹3.5 L dining) → ₹30.00 L total fraud; (3) Why stolen cash is NOT fabricated into Cash & Bank + Sec. 143(12) `< ₹1 Cr` route ``; and (4) Clean ₹14.60 L OTA batch + Stage 3 cellar/linen/advance scope.',
      guidanceNote:
        'Cite exact figures (420 nights, ₹21 L, ₹9 L, ₹30 L, ₹14.60 L) & mark GST/Sec. 143(12) ``.',
      recommendedWords: '140–210 words',
      minWordCount: 98,
      modelAnswer: [
        'STAGE 2 WORKING PAPER — RFID ROOM NIGHTS & POS BAR VOIDS',
        '1. Core Twist — Unaccounted Room Nights (EX-02): Independent RFID door-lock & laundry logs record 19,000 occupied nights vs 18,580 PMS billed = 420 unaccounted nights (240 bogus OOO + 180 unauthorized Comp) × ₹5,000 avg. tariff = ₹21.00 L skimmed cash (plus ~₹2.52 L GST evasion risk at 12%).',
        '2. POS Bar/F&B Voids (EX-03): ₹9.00 L cash KOTs (₹5.50 L imported liquor + ₹3.50 L poolside dining) cancelled post-dispatch via `BAR_POS_VOID` without manager approval.',
        '3. Fraud Accounting & Escalation (EX-05): Total fraud = ₹30.00 L — NOT fabricated into Cash & Bank. Being < ₹1 Cr, report to Audit Committee/Board within 2 days under Sec. 143(12) & CARO cl. (xi). Clean comparator: ₹14.60 L OTA payout verified.',
        '4. Stage 3 Carry-Over: Physically count liquor cellar (correlate ₹5.50 L!), inspect basement torn linen & verify April–May 2026 wedding advances!',
      ],
      keyTerms: [
        { term: '420', aliases: ['19,000', '18,580', '21.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '30.00', aliases: ['9.00', '5.50', 'BAR_POS_VOID'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '143(12)', aliases: ['Audit Committee', 'Board', 'CARO'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['14.60', 'OTA', 'GST'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: '420 Nights & ₹21 L Room Skimming',
          detail: 'Reconciles 19,000 vs 18,580 = 420 nights × ₹5,000 = ₹21.00 L & GST risk.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: '₹9 L Voids & Sec. 143(12) Route',
          detail: 'Sums ₹30 L total fraud, excludes from fake cash & cites < ₹1 Cr Board route.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Clean Sample & Stage 3 Link',
          detail: 'Notes clean ₹14.60 L OTA batch & triggers Stage 3 liquor/linen/advance tests.',
          maxPoints: 2,
        },
      ],
      hints: {
        level1: 'Cite 420 unaccounted nights (₹21 L) + ₹9 L bar voids = ₹30 L total fraud.',
        level2: 'Explain why stolen cash is NOT debited to Bank & cite Sec. 143(12) < ₹1 Cr route.',
        level3: 'Mention clean ₹14.60 L OTA batch & trigger Stage 3 cellar/linen/advance count!',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Reconcile RFID vs PMS Room Nights, Vouch Bar KOT Voids, and Verify OTA Batch.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'RFID vs PMS Nights (EX-02)',
        description: '19,000 physical occupied nights vs 18,580 billed',
        recordedAmountLabel: '420 Nights / ₹21 L',
        vouchingResult: 'CORE TWIST: Bogus OOO (240) + Comp (180) skimmed cash!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'POS Bar Void Log (EX-03)',
        description: 'Cash KOTs voided post-dispatch via BAR_POS_VOID',
        recordedAmountLabel: '₹9.00 L Void',
        vouchingResult: 'FRAUD: Combined ₹30.00 L — test liquor cellar in Stage 3!',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'OTA Settlement Batch (EX-06)',
        description: 'Automated MakeMyTrip payouts reconciled to bank',
        recordedAmountLabel: '₹14.60 L Valid',
        vouchingResult: 'Clean comparator: 100% matched across PMS & bank.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — ₹30 L Cash-Skimming Fraud (420 Nights + Bar Voids)',
        prompt: 'Record Condition, Criteria & Effect carrying into Stage 3.',
        modelCondition: '420 unaccounted nights (₹21 L) + ₹9 L post-dispatch voided bar/F&B KOTs.',
        modelCriteria: 'SA 240, Sec. 143(12) (< ₹1 Cr Board route), CARO cl. (xi) & GST.',
        modelEffect: '₹30 L fraud escalation + triggers Stage 3 cellar liquor count!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: 'Core Twist: 420 Unaccounted Room Nights (₹21.00 L)',
      summary: 'RFID & laundry logs exposed bogus OOO/Comp nights skimmed off-book.',
      provingExhibitIds: ['s2-ex-02', 's2-ex-05'],
      standardReference: 'SA 240 & GST Hotel Rules',
      detectionCalculationIds: ['s2-calc-01', 's2-calc-02'],
      detectionDecisionIds: ['s2-dec-01'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: '₹9.00 L Bar KOT Voids & Sec. 143(12) Route',
      summary: 'Combined ₹30 L total fraud triggered Board/Audit Committee reporting & Stage 3 cellar count.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-04'],
      standardReference: 'Sec. 143(12) & CARO cl. (xi)',
      detectionCalculationIds: [],
      detectionDecisionIds: ['s2-dec-02', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Why does skipping journal debit to Cash & Bank for ₹21.00 L skimmed cash reflect sound audit integrity?',
      standardReference: 'Existence Assertion & SA 240',
      suggestedAnswer:
        'Only cash actually owned and held by the hotel can sit in Cash & Bank on 31 March; unrecovered theft is quantified and escalated as fraud (and receivable only if legally established & recoverable).',
    },
    {
      id: 's2-fu-02',
      question: 'How does the ₹5.50 L voided terrace-bar liquor figure change your expectation for Stage 3’s cellar count?',
      standardReference: 'SA 500 (Corroborative Evidence)',
      suggestedAnswer:
        'If cash bills were voided AFTER drinks were served, physical cellar bottle inventory MUST fall short of book records — independently corroborating the POS fraud!',
    },
  ],
};
