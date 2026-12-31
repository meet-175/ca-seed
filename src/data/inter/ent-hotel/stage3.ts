import type { InterCaseDefinition } from '../types';
import { ENT_HOTEL_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_HOTEL_STAGE_3: InterCaseDefinition = {
  id: 'ent-hotel-stage-3',
  clientId: 'ent-hotel',
  caseCode: 'ENT-HOTEL-S3',
  mode: 'inter',
  title: 'Stage 3: Stock, Linen & Wedding Advances Cut-Off',
  subtitle:
    '₹8 L Liquor/F&B Loss · ₹12 L Torn Linen · ₹15 L Premature Wedding Advances → Adj. Advances ₹90 L · Adj. PBT ₹25.00 L!',
  auditType:
    'Hotel Complete Audit (Stage 3 of 4) — 80-Key 4-Star Boutique & Banquet Hotel (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Cellar Corroboration, Linen & Event Advances',
      penaltyPoints: 3,
      summary:
        'Stage 3 proves two powerful audit lessons: (1) physical cellar counts independently confirm POS bar theft (₹5.50 L = ₹5.50 L!), and (2) future-year wedding advances can NEVER inflate current-year F&B revenue!',
      keyPoints: [
        'Cellar Count (EX-02): ₹5.50 L missing imported liquor (matches Stage 2 `BAR_POS_VOID`!) + ₹2.50 L spoiled = ₹8.00 L loss (Stock ₹70 → ₹62 L)!',
        'Linen & Advances (EX-03/04): Write off ₹12 L torn linen/crockery (₹60 → ₹48 L) + defer ₹15 L April–May 2026 wedding advances (Liability ₹75 → ₹90 L)!',
        'Final Adjusted PBT (on-book) = ₹60 − ₹8 − ₹12 − ₹15 = ₹25.00 L exact!',
      ],
      references: [
        'AS 2 (F&B Inventory), AS 9 (Event Cut-Off) & AS 10 (Linen)',
        'State Excise Peg-Register Rules',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹2.45 L laundry bill (EX-06). Focus on Cellar Count (EX-02), Linen Count (EX-03), and Wedding Advances (EX-04).',
        level2: 'Spot ₹8 L stock loss (₹5.5 L matches S2 bar voids!), ₹12 L torn linen & ₹15 L premature wedding advances!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add the ₹15.00 L deferred April–May 2026 wedding advances (EX-04) to Draft Banquet & Guest Advances (₹75.00 L).',
        level2: '75.00 + 15.00.',
        level3: 'Adjusted Banquet & Guest Advances Liability = 90.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract ALL three on-book adjustments (₹8 L + ₹12 L + ₹15 L = ₹35 L) from Draft Profit (₹60.00 L).',
        level2: '60.00 − 8.00 − 12.00 − 15.00.',
        level3: 'Final Adjusted Profit (PBT) = 25.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can March deposits for April–May 2026 weddings stay inside FY 2025–26 F&B Revenue just because they are "non-refundable"?',
        level2: 'NO — AS 9 prohibits recognising revenue before the wedding event is delivered!',
        level3: 'Defer all ₹15.00 L to Banquet & Guest Advances Liability (₹90.00 L) and write off ₹8 L + ₹12 L!',
      },
      'written-report': {
        level1: 'Cite ₹8 L stock loss (₹62 L actual, ₹5.5 L matching S2!), ₹12 L torn linen (₹48 L) & ₹15 L wedding advances (₹90 L liab.).',
        level2: 'Show Final Adjusted PBT = ₹25.00 L (₹435 − ₹410 L) & clean ₹2.45 L laundry bill.',
        level3: 'Hand over exact balances to Stage 4’s ₹1,190.00 L Adjusted BS + ₹30 L fraud escalation!',
      },
    },
  },

  briefing: {
    clientName: 'Malwa Heritage Palace Hotels Pvt. Ltd.',
    entityProfile: 'Stage 3 — Physical Cellar Count, Torn Linen & Wedding Advances (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Inventory, Linen & Revenue Cut-Off',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'AS 2 (Inventory), AS 9 (Cut-Off) & AS 10 (Linen)',
      'State Excise Liquor Register Rules',
      'SA 501 (Inventory Physical Attendance)',
    ],
    background: [
      'Everything connects in Stage 3! Physically counting the wine & spirits cellar exposes ₹5.50 L of missing imported bottles — matching Stage 2’s ₹5.50 L `BAR_POS_VOID` liquor skimming to the exact rupee! — plus ₹2.50 L spoiled dry provisions (total ₹8.00 L loss).',
      'Housekeeping store inspection finds ₹12.00 L of torn bed linen & broken banquet glassware carried inside ₹60.00 L, while the Banquet Register exposes ₹15.00 L of April–May 2026 wedding advances wrongly credited into FY 2025–26 revenue!',
      'Together, these ₹35.00 L on-book adjustments cut Draft Profit ₹60.00 L down to ₹25.00 L PBT — separately from the ₹30.00 L off-book cash-skimming fraud!',
    ],
    objectives: [
      'Compute Adjusted Banquet & Guest Advances Liability = ₹90.00 L (₹75 + ₹15 L).',
      'Compute Final Adjusted Profit (PBT) = ₹25.00 L (₹60 − ₹35 L).',
      'Write down F&B Stock to ₹62.00 L (−₹8 L) & Linen/Cutlery to ₹48.00 L (−₹12 L).',
      'Carry exact balances + ₹30 L fraud exposure into Stage 4.',
    ],
    financialSnapshot: [
      { label: 'Adj. Advances Liab.', value: '₹90.00 Lakhs', sublabel: '₹75 L + ₹15 L weddings!' },
      { label: 'F&B / Liquor Stock', value: '₹62.00 Lakhs', sublabel: '₹5.5 L missing = S2 match!' },
      { label: 'Adj. Linen/Cutlery', value: '₹48.00 Lakhs', sublabel: '₹12 L torn/broken off!' },
      { label: 'Final Adj. PBT', value: '₹25.00 Lakhs', sublabel: 'Down from ₹60 L Draft!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Ritu Malhotra: "When the cellar count matches `BAR_POS_VOID` to the exact ₹5.50 L, that’s ironclad SA 500 evidence! Now carry ₹1,190 L Adjusted BS and ₹30 L fraud into Stage 4."',
  },

  exhibits: ENT_HOTEL_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted Banquet & Guest Advances Liability (₹ Lakhs)',
      prompt:
        'Using EX-04, add the ₹15.00 L April–May 2026 wedding advances prematurely booked in revenue back to Banquet & Guest Advances Liability (₹75.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 90.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 90.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-04'],
      solutionSteps:
        'Draft Banquet & Guest Advances ₹75.00 L + Deferred April–May 2026 Wedding Advances ₹15.00 L = ₹90.00 Lakhs! (Adjusted F&B Revenue drops ₹160.00 → ₹145.00 L.)',
      hints: {
        level1: 'Add ₹15.00 L to ₹75.00 L.',
        level2: '75.00 + 15.00.',
        level3: 'Adjusted Banquet & Guest Advances = 90.00 ₹ Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Final Adjusted Profit Before Tax — PBT (₹ Lakhs)',
      prompt:
        'Calculate Final On-Book Adjusted Profit Before Tax (Draft ₹60.00 L minus ₹8.00 L stock loss, ₹12.00 L torn linen, and ₹15.00 L deferred wedding advances) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 25.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 25.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-02', 's3-ex-03', 's3-ex-04'],
      solutionSteps:
        'Draft PBT ₹60.00 L − ₹8.00 L (F&B/Liquor) − ₹12.00 L (Linen/Cutlery) − ₹15.00 L (Wedding Advances) = ₹25.00 Lakhs! Cross-check: Adjusted Income (₹290 + ₹145 = ₹435 L) − Adjusted Expenses (₹150 + ₹240 + ₹8 + ₹12 = ₹410 L) = ₹25.00 L exact!',
      hints: {
        level1: 'Subtract ₹35.00 L total on-book cuts from ₹60.00 L Draft Profit.',
        level2: '60.00 − (8 + 12 + 15).',
        level3: 'Final Adjusted Profit (PBT) = 25.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: '₹15.00 L April–May 2026 Wedding Advances in Revenue (EX-04)',
      context:
        'Five wedding bookings collected ₹15.00 L in March 2026 for events scheduled in April–May 2026 — credited directly into FY 2025–26 F&B Revenue.',
      prompt: 'How must these advances be adjusted?',
      options: [
        {
          id: 'opt-b',
          text: 'Defer all ₹15.00 L out of FY 2025–26 F&B Revenue into Banquet & Guest Advances Liability (Dr. F&B Revenue ₹15 L / Cr. Advances ₹15 L → Liability ₹90.00 L; Adj. F&B ₹145.00 L) per AS 9!',
        },
        {
          id: 'opt-a',
          text: 'Keep ₹15 L in revenue because deposits are non-refundable.',
        },
        {
          id: 'opt-c',
          text: 'Recognise 50% (₹7.5 L) on booking date and 50% on wedding day.',
        },
        {
          id: 'opt-d',
          text: 'Offset ₹15 L against Corporate/OTA Receivables.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'AS 9 (Revenue Recognition — Cut-Off)',
      debriefExplanation:
        'Until the hotel actually hosts the banquet/catering in FY 2026–27, the performance obligation is unfulfilled — all ₹15.00 L MUST sit inside Advances Liability!',
      hints: {
        level1: 'Have the April–May 2026 weddings taken place by 31 March 2026?',
        level2: 'NO — defer all ₹15.00 L to Banquet & Guest Advances Liability (₹90.00 L)!',
        level3: 'Dr. F&B Revenue ₹15 L / Cr. Advances Liability ₹15 L.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: '₹8.00 L Cellar Shortage & ₹12.00 L Torn Linen Write-Off (EX-02/03)',
      context:
        'Cellar count reveals ₹5.50 L missing imported whisky (matching S2’s ₹5.50 L bar voids!) + ₹2.50 L spoiled stock; housekeeping reveals ₹12.00 L torn linen & broken crockery.',
      prompt: 'What entries & cross-links must be recorded?',
      options: [
        {
          id: 'opt-a',
          text: 'Write down F&B/Liquor ₹70 → ₹62 L (−₹8 L), write off torn linen/crockery ₹60 → ₹48 L (−₹12 L), link the exact ₹5.50 L liquor shortage to Stage 2’s POS void fraud file, and reconcile Excise peg register!',
        },
        {
          id: 'opt-b',
          text: 'Keep torn linen at ₹60 L because guests still use some patched sheets.',
        },
        {
          id: 'opt-c',
          text: 'Treat missing imported liquor as normal evaporation loss.',
        },
        {
          id: 'opt-d',
          text: 'Deduct ₹8 L from Advances Liability instead of Profit.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'AS 2, AS 10 & State Excise Rules',
      debriefExplanation:
        'When the missing ₹5.50 L cellar bottles match Stage 2’s ₹5.50 L voided bar KOTs, calling it "evaporation" is untenable — write down BOTH assets and link directly into the fraud escalation!',
      hints: {
        level1: 'Notice how ₹5.50 L missing liquor matches Stage 2’s Terrace Bar void figure!',
        level2: 'Write down F&B/Liquor to ₹62 L (−₹8 L) & Linen to ₹48 L (−₹12 L)!',
        level3: 'Post both write-downs, cross-link to S2 bar fraud & flag Excise peg register.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Banquet Manager Calls Wedding Deposits "Already Earned"',
      context:
        'Banquet Manager insists non-refundable wedding booking advances belong in March revenue once the cheque clears.',
      dialogue: [
        {
          speaker: 'Banquet Manager',
          role: 'Malwa Heritage Palace',
          statement:
            'Those 5 wedding deposits of ₹15 L are non-refundable in our contract! Why push them to next year when the bank already has the money?',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject cash-date revenue recognition — under AS 9, performance occurs on the wedding dates (April–May 2026), NOT on cheque deposit! Defer all ₹15.00 L to Advances Liability (₹90.00 L), leaving Adjusted PBT at ₹25.00 L.',
        },
        {
          id: 'opt-a',
          text: 'Accept ₹15 L revenue because the contract says non-refundable.',
        },
        {
          id: 'opt-b',
          text: 'Move ₹15 L into Room Revenue instead.',
        },
        {
          id: 'opt-d',
          text: 'Allow ₹10 L now and defer ₹5 L.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'AS 9 (Service Delivery Cut-Off)',
      debriefExplanation:
        'A hotel hasn’t cooked the banquet or provided the hall on 31 March — even non-refundable advance deposits stay in Contract Liability until the event takes place (or is formally cancelled/forfeited)!',
      hints: {
        level1: 'Has the hotel delivered the banquet halls & catering by 31 March?',
        level2: 'NO — performance happens in April–May 2026!',
        level3: 'Defer all ₹15.00 L to Advances Liability (₹90.00 L); Adjusted PBT = ₹25.00 L.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Working Paper — Cellar, Linen, Advances & ₹25 L PBT',
      prompt:
        'Document Stage 3 findings: (1) ₹8.00 L F&B/liquor loss (Stock ₹70 → ₹62 L — highlighting exact ₹5.50 L liquor match to S2 bar voids + Excise note ``); (2) ₹12.00 L torn linen & broken crockery write-off (₹60 → ₹48 L); (3) ₹15.00 L April–May 2026 wedding advances deferred (Advances ₹75 → ₹90 L; F&B Rev ₹160 → ₹145 L); and (4) Final Adjusted PBT ₹25.00 L + clean ₹2.45 L laundry bill.',
      guidanceNote:
        'Cite exact figures (₹8 L, ₹5.5 L, ₹62 L, ₹12 L, ₹48 L, ₹15 L, ₹90 L, ₹25 L, ₹2.45 L) & mark Excise ``.',
      recommendedWords: '140–210 words',
      minWordCount: 95,
      modelAnswer: [
        'STAGE 3 WORKING PAPER — STOCK, LINEN & WEDDING ADVANCES CUT-OFF',
        '1. F&B & Liquor Cellar (EX-02): Physical count recorded ₹8.00 L loss (₹5.50 L missing imported spirits directly corroborating Stage 2 `BAR_POS_VOID` skimming + ₹2.50 L spoiled dry stock) → Adjusted Stock = ₹62.00 L. Flagged State Excise peg-register reconciliation.',
        '2. Linen & Glassware (EX-03): Wrote off ₹8.00 L torn bed linen & ₹4.00 L broken banquet glassware = ₹12.00 L → Adjusted Asset = ₹48.00 L.',
        '3. Wedding Advances Cut-Off (EX-04): Deferred ₹15.00 L March deposits for April–May 2026 weddings out of FY 2025–26 F&B Revenue (₹160 → ₹145 L) into Banquet & Guest Advances Liability (₹75 → ₹90.00 L).',
        '4. Final On-Book PBT & Clean Sample: Draft ₹60.00 − ₹8.00 − ₹12.00 − ₹15.00 = ₹25.00 L exact (₹435 − ₹410 L). Clean comparator: ₹2.45 L external laundry bill verified (corroborating room nights).',
      ],
      keyTerms: [
        { term: '90.00', aliases: ['15.00', '75.00', 'wedding'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '25.00', aliases: ['35.00', '60.00', 'PBT'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '62.00', aliases: ['8.00', '5.50', 'liquor'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '48.00', aliases: ['12.00', '2.45', 'VERIFY'], rubricPointId: 'r-01', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Cellar Match & Linen Write-Off',
          detail: 'Writes down F&B to ₹62 L (linking ₹5.5 L to S2!) & Linen to ₹48 L.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Wedding Advances & ₹90 L Liability',
          detail: 'Defers ₹15 L to Advances Liability (₹90 L; F&B Rev ₹145 L).',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: '₹25 L PBT & Clean Sample',
          detail: 'Reconciles ₹60 − ₹35 = ₹25.00 L PBT & cites ₹2.45 L laundry bill.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cite ₹8 L cellar/F&B loss (₹62 L, ₹5.5 L matching S2) & ₹12 L linen (₹48 L).',
        level2: 'Defer ₹15 L wedding advances → Liability ₹90.00 L & Final PBT ₹25.00 L.',
        level3: 'Mention clean ₹2.45 L laundry bill & mark Excise peg register ``.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Cellar Liquor Count, Basement Linen Store, Wedding Register, and Laundry Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'Cellar & Kitchen Count (EX-02)',
        description: 'Missing imported whisky & spoiled dry stock',
        recordedAmountLabel: '₹8.00 L Loss',
        vouchingResult: 'CORROBORATED: ₹5.50 L liquor shortage matches S2 bar voids!',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Linen & Wedding Advances (EX-03/04)',
        description: '₹12 L torn linen/crockery + ₹15 L April–May advances',
        recordedAmountLabel: '₹27.00 L Impact',
        vouchingResult: 'AS 9/10 BREACH: Linen ₹48 L; Advances Liability ₹90 L!',
        linkedExhibitId: 's3-ex-04',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'External Laundry Bill (EX-06)',
        description: 'March guest-linen washing tied to weight slips',
        recordedAmountLabel: '₹2.45 L Valid',
        vouchingResult: 'Clean comparator: Supports Stage 2 occupancy logs.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — ₹35 L On-Book Cuts & ₹5.5 L Cellar Fraud Proof',
        prompt: 'Record Condition, Criteria & Effect feeding Stage 4.',
        modelCondition: '₹8 L F&B/liquor loss, ₹12 L torn linen & ₹15 L premature wedding advances.',
        modelCriteria: 'AS 2, AS 9, AS 10 & State Excise Rules.',
        modelEffect: 'Final PBT drops ₹60 → ₹25.00 L; Advances ₹90 L → Stage 4 ₹1,190 L BS!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: 'Cellar Liquor Shortage (₹5.5 L) Corroborates S2 Bar Fraud',
      summary: 'Physical count wrote F&B down ₹70 → ₹62 L & torn linen ₹60 → ₹48 L.',
      provingExhibitIds: ['s3-ex-02', 's3-ex-03'],
      standardReference: 'AS 2, AS 10 & State Excise',
      detectionCalculationIds: [],
      detectionDecisionIds: ['s3-dec-02'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: '₹15 L Premature Wedding Advances → ₹90 L Liability & ₹25 L PBT',
      summary: 'Deferred April–May 2026 wedding deposits under AS 9, reconciling PBT to ₹25.00 L.',
      provingExhibitIds: ['s3-ex-04', 's3-ex-05'],
      standardReference: 'AS 9 (Service Cut-Off)',
      detectionCalculationIds: ['s3-calc-01', 's3-calc-02'],
      detectionDecisionIds: ['s3-dec-01', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why does the ₹8.00 L stock write-down reduce the Adjusted Balance Sheet by ₹8.00 L, while the ₹15.00 L wedding advance deferral leaves Total Assets unchanged?',
      standardReference: 'Double-Entry Balance Sheet Impact',
      suggestedAnswer:
        'Writing down F&B inventory credits an Asset (reducing Total Assets ₹1,210 → ₹1,190 L with ₹12 L linen), whereas deferring ₹15 L shifts ₹15 L inside the Liability/Equity side (Equity −₹15 L / Advances Liability +₹15 L = zero net Total Assets change!).',
    },
    {
      id: 's3-fu-02',
      question: 'Why is the external laundry bill (EX-06) useful forensic evidence even though the invoice itself has zero errors?',
      standardReference: 'SA 500 (Analytical & Corroborative Evidence)',
      suggestedAnswer:
        'Wash-cycle weights of bed sheets and towels independently corroborate physical room occupancy — reinforcing Stage 2’s 19,000 RFID occupied room nights vs 18,580 PMS billed!',
    },
  ],
};
