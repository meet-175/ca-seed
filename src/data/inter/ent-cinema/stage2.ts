import type { InterCaseDefinition } from '../types';
import { ENT_CINEMA_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_CINEMA_STAGE_2: InterCaseDefinition = {
  id: 'ent-cinema-stage-2',
  clientId: 'ent-cinema',
  caseCode: 'ENT-CINEMA-S2',
  mode: 'inter',
  title: 'Stage 2: Ticket Reconciliation, Booking Register & Cash',
  subtitle:
    'Core Twist: 10,000 Unreconciled Missing Tickets (₹15.00 L Net / ₹17.70 L Gross), Counter Cash Gap & Stage 3 Ripple',
  auditType:
    'Cinema Theatre Complete Audit (Stage 2 of 4) — M/s Royal Plaza Multiplex Pvt. Ltd. (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Ticket Serial & Cash Reconciliation',
      penaltyPoints: 3,
      summary:
        'Never trust a client’s Booking Register alone in a cinema audit. Always start from physical opening-to-closing ticket serial numbers, subtract only VERIFIED cancelled dual stubs and AUTHORISED complimentary passes, and compare expected cash to bank deposits.',
      keyPoints: [
        'Serial Roll Formula (EX-02): Expected Paid = Serials Consumed (43,000) − Valid Cancels (2,000) − Approved Comps (1,000) = 40,000 tickets.',
        'Core Twist Gap: 40,000 expected − 30,000 recorded = 10,000 missing tickets (₹15.00 L net ex-GST + ₹2.70 L GST = ₹17.70 L gross!).',
        'Downstream Ripple to Stage 3: CineMax’s 40% blended NBOC clause applies to ₹15.00 L missing tickets too (+₹6.00 L extra Distributor Share Payable in Stage 3!).',
      ],
      references: [
        'SA 240 (Fraud Risk / Cash Skimming) & SA 500 (Audit Evidence)',
        'GST 18% on > ₹100 tickets & CineMax Clause 8',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore poster printing (EX-06). Focus on the Serial Roll Audit (EX-02), Booking Register (EX-03), and Cash/Bank Rec (EX-04).',
        level2: 'Compare 40,000 expected Screen 4/Fallback tickets against 30,000 recorded — and check the −₹17.70 L counter cash gap!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Take 43,000 serials consumed, subtract 2,000 valid cancels and 1,000 approved comps, then subtract 30,000 recorded.',
        level2: '40,000 − 30,000.',
        level3: 'Unreconciled Missing Tickets = 10000.',
      },
      testing: {
        level1: 'Multiply 10,000 missing tickets by the ₹150.00 net admission price per ticket (ex-GST), then convert to ₹ Lakhs.',
        level2: '10,000 × 150 = ₹15,00,000.',
        level3: 'Omitted Net Box Office Revenue = 15.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can you write off 6,000 missing peak-day serials as "printer jams" or 1,500 "VIP passes" with ZERO dual stubs or authorisation?',
        level2: 'Check EX-02 and EX-04: Counter Cash bank deposits are ₹17.70 L gross short!',
        level3: 'Refuse to waive the 10,000-ticket gap; record ₹15.00 L net (+₹2.70 L GST) exception and test Distributor Share in Stage 3.',
      },
      'written-report': {
        level1: 'Show the full serial bridge (43k − 2k − 1k = 40k vs 30k = 10,000 gap) and breakdown (6k offline + 2.5k S4 cash + 1.5k VIP).',
        level2: 'State ₹15.00 L net, ₹2.70 L GST, ₹17.70 L cash gap, and warn that 40% CineMax share (+₹6.00 L) is triggered for Stage 3!',
        level3: 'Note BookMyShow/UPI reconciled 100% — leakage is strictly in counter cash/manual rolls.',
      },
    },
  },

  briefing: {
    clientName: 'M/s Royal Plaza Multiplex Pvt. Ltd.',
    entityProfile: 'Stage 2 — Show-Wise Ticket Serials, Booking Register & Cash (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Box Office Completeness & Cash',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 240 (Revenue Completeness & Cash Skimming) · SA 500',
      'GST @ 18% on Tickets > ₹100',
      'CineMax Clause 8 (40% NBOC on Unexplained Serial Gaps)',
    ],
    background: [
      'Acting on Stage 1’s IT outage email (EX-03), you pull the physical pre-printed manual rolls (M-26/0001–43000) used on Screen 4 and the 6 peak offline weekend days.',
      'Screens 1–3 Cloud POS, BookMyShow, and UPI terminals reconcile 100% (1,30,000 tickets = ₹195.00 L net). However, Screen 4 & offline rolls reveal a massive discrepancy: 10,000 serial tickets CANNOT be reconciled to the Booking Register or bank cash deposits!',
      'Quantify the missing tickets and omitted net revenue, pinpoint the channel leak, and pass the updated ₹255.00 L NBOC figure forward to Stage 3’s Distributor Share check.',
    ],
    objectives: [
      'Reconcile physical serials (43,000 − 2,000 − 1,000 = 40,000) vs Booking Register (30,000) → 10,000 missing tickets.',
      'Compute omitted Net Box Office Revenue (₹15.00 L) and GST @ 18% (₹2.70 L) = ₹17.70 L gross cash shortfall.',
      'Distinguish clean online/UPI channels (₹0 variance) from counter cash leakage (−₹17.70 L).',
      'Escalate ₹255.00 L revised NBOC to Stage 3 to test understated 40% Distributor Share Payable (+₹6.00 L).',
    ],
    financialSnapshot: [
      { label: 'Draft Box Office (NBOC)', value: '₹240.00 Lakhs', sublabel: '1,60,000 booked tickets' },
      { label: 'Missing Ticket Serials', value: '10,000 Units', sublabel: '40,000 exp. vs 30,000 booked' },
      { label: 'Omitted Net Revenue', value: '₹15.00 Lakhs', sublabel: '10,000 × ₹150.00 net' },
      { label: 'Gross Cash Shortfall', value: '₹17.70 Lakhs', sublabel: 'Incl. ₹2.70 L GST @ 18%' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Mehul Deshmukh: "Online channels reconciled to the rupee — the entire ₹17.70 L hole sits in manual counter cash! Document the 6,000 ‘printer jams’, 2,500 Screen 4 shows, and 1,500 unauthorised VIP passes separately, and immediately re-run CineMax’s 40% film hire in Stage 3."',
  },

  exhibits: ENT_CINEMA_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Unreconciled Missing Ticket Count (Screen 4 & Fallback Rolls)',
      prompt:
        'Using EX-02, compute the unreconciled missing ticket gap: (Serials Consumed 43,000 − Valid Cancelled Dual Stubs 2,000 − Approved Complimentary Passes 1,000) minus Recorded Booking Register Tickets (30,000). Enter units.',
      formatHint: 'Enter whole ticket units (e.g., 10000).',
      unitLabel: 'tickets',
      expectedValue: 10000,
      tolerance: 5,
      weight: 1,
      referenceExhibitIds: ['s2-ex-02', 's2-ex-03'],
      solutionSteps:
        'Expected Paid Tickets = 43,000 − 2,000 − 1,000 = 40,000 tickets. Recorded in Daily Booking Register = 30,000 tickets. Unreconciled Missing Ticket Gap = 40,000 − 30,000 = 10,000 tickets (6,000 peak offline + 2,500 S4 evening cash + 1,500 unapproved VIP).',
      hints: {
        level1: 'First find Expected Paid = 43,000 − 2,000 − 1,000.',
        level2: '40,000 − 30,000.',
        level3: 'Unreconciled Missing Ticket Gap = 10000 tickets.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Omitted Net Box Office Revenue (Ex-GST, ₹ Lakhs)',
      prompt:
        'Multiply the 10,000 unreconciled missing tickets by the ₹150.00 average net admission price (ex-GST) and express the omitted Net Box Office Revenue in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 15.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 15.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-02', 's2-ex-04'],
      solutionSteps:
        'Omitted Net Box Office = 10,000 × ₹150.00 = ₹15,00,000 = ₹15.00 Lakhs. Adding 18% GST (₹2.70 L) = ₹17.70 Lakhs gross — matching EX-04’s exact counter cash bank shortfall! Revised NBOC = ₹240.00 + ₹15.00 = ₹255.00 Lakhs.',
      hints: {
        level1: 'Compute 10,000 × ₹150 (exclude 18% GST since the question asks for Net NBOC).',
        level2: '₹15,00,000 divided by 1,00,000.',
        level3: 'Omitted Net Box Office Revenue = 15.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: 'Treatment of 1,500 Unapproved "VIP Passes" & 6,000 "Printer Jams" (EX-02)',
      context:
        'Inside the 10,000 missing serials, staff claim 6,000 were "thermal printer jams" (no torn/cancelled stubs retained) and 1,500 were "VIP passes" (no promoter or distributor approval).',
      prompt: 'Can these 7,500 tickets be deducted as valid exemptions from Expected Paid Tickets?',
      options: [
        {
          id: 'opt-b',
          text: 'No — deduct only 2,000 dual-stub cancels & 1,000 approved passes; keep 10,000 gaps flagged (₹15 L net + ₹2.70 L GST).',
        },
        {
          id: 'opt-a',
          text: 'Yes — accept verbal "thermal printer jam" claims so the Monday Excel Booking Register reconciles cleanly.',
        },
        {
          id: 'opt-c',
          text: 'Yes — deduct all 1,500 VIP passes simply because counter staff typed the label "VIP" inside the spreadsheet.',
        },
        {
          id: 'opt-d',
          text: 'Deduct 50% of both disputed categories as a practical audit compromise despite lacking intact dual stubs or promoter approvals.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'SA 500 Evidence, SA 240 & CineMax Clause 8',
      debriefExplanation:
        'Valid ticket cancellations REQUIRE intact dual stubs retained in the roll/register; complimentary passes REQUIRE prior written authorisation. Unsubstantiated verbal explanations do NOT constitute audit evidence under SA 500!',
      hints: {
        level1: 'What physical proof makes a cancelled ticket or complimentary pass audit-valid?',
        level2: 'Compare EX-02’s verified 2,000/1,000 lines against the unsubstantiated 6,000/1,500 claims.',
        level3: 'Deduct only verified cancels/approved comps; keep all 10,000 as unreconciled exceptions.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: 'Channel Leak & Downstream Stage 3 Impact (EX-04 & EX-05)',
      context:
        'Aggregator & UPI feeds show ₹0.00 variance, while Counter Cash bank deposits are ₹17.70 L gross short — matching 10,000 missing tickets (₹15.00 L net + ₹2.70 L GST).',
      prompt: 'Which two downstream consequences must now be tested in Stage 3?',
      options: [
        {
          id: 'opt-a',
          text: 'Extra Film Hire (+40% × ₹15 L = +₹6 L, Cl. 8) & unremitted GST (₹2.70 L @ 18%), plus surprise F&B stock count.',
        },
        {
          id: 'opt-b',
          text: 'None — offline counter cash shortfalls are automatically absorbed by BookMyShow aggregator settlement deposits.',
        },
        {
          id: 'opt-c',
          text: 'Only multiplex electricity utility bills and projection-room maintenance logs require additional review in Stage 3.',
        },
        {
          id: 'opt-d',
          text: 'Write off ₹17.70 L directly against Share Capital without alerting CineMax or recording any pending GST output liability.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-01', 's2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'SA 330 Further Audit Procedures & Contract Accrual',
      debriefExplanation:
        'Because counter cash controls failed badly enough to lose ₹17.70 L of tickets, Stage 3 MUST (a) accrue the extra ₹6.00 L Distributor Share, (b) record ₹2.70 L GST risk, AND (c) test Canteen/F&B stock shrinkage where cash is handled by the same counter!',
      hints: {
        level1: 'What happens to CineMax’s 40% share when NBOC jumps from ₹240 L to ₹255 L?',
        level2: 'Which other revenue counter handles cash under the same weak controls?',
        level3: 'Test extra Film Hire (+₹6.00 L), GST (₹2.70 L), and Canteen/F&B physical stock in Stage 3.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Theatre Accountant Blames "Rounding Off" for ₹17.70 L Cash Gap (EX-04)',
      context:
        'The Accountant argues ₹17.70 L is just "minor rounding and cash change variance" across 1.60 lakh patrons.',
      dialogue: [
        {
          speaker: 'Chief Accountant',
          role: 'Royal Plaza Multiplex',
          statement:
            'We served 1,60,000 moviegoers — a ₹17.70 Lakh difference between cash and rolls is just loose-change rounding!',
        },
      ],
      prompt: 'How do you refute this argument?',
      options: [
        {
          id: 'opt-c',
          text: 'Refute: ₹17.70 L = 10,000 full tickets (₹177 gross; 35.4% of ₹50 L profit), isolated in manual rolls & Screen 4 cash.',
        },
        {
          id: 'opt-a',
          text: 'Accept the rounding explanation because serving 1,60,000 moviegoers naturally generates substantial coin change.',
        },
        {
          id: 'opt-b',
          text: 'Reclassify the entire ₹17.70 L shortfall silently into "Misc. Bank Charges" to eliminate the reconciliation variance.',
        },
        {
          id: 'opt-d',
          text: 'Request BookMyShow to reimburse the missing physical counter cash despite aggregator settlement feeds showing zero variance.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-04'],
      weight: 1.25,
      standardReference: 'SA 320 Materiality & SA 240 Professional Scepticism',
      debriefExplanation:
        'Calling 10,000 full missing tickets (35% of Draft Profit!) "loose-change rounding" fails elementary materiality and logic — especially since POS/UPI showed ₹0.00 variance!',
      hints: {
        level1: 'Divide ₹17.70 L by ₹50.00 L Draft Profit — is 35% immaterial "rounding"?',
        level2: 'Notice Online Aggregator & UPI variances are exactly ₹0.00!',
        level3: 'Refute mathematically and carry the ₹15.00 L net / ₹17.70 L gross exception forward.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Working Paper — Ticket Serial Reconciliation & Cash Gap Note',
      prompt:
        'Summarise the Stage 2 Box Office Reconciliation: (1) POS Screens 1–3 (1,30,000 tickets = ₹195.00 L, zero variance) vs Screen 4/Fallback serial bridge (43,000 − 2,000 − 1,000 = 40,000 vs 30,000 booked → 10,000 missing tickets); (2) Breakdown of missing tickets (6k offline + 2.5k S4 cash + 1.5k VIP); (3) ₹15.00 L net NBOC, ₹2.70 L GST @ 18%, and −₹17.70 L counter cash gap; and (4) Stage 3 ripple (+₹6.00 L distributor share & F&B count).',
      guidanceNote:
        'Include exact ticket counts (43,000, 40,000, 30,000, 10,000) and rupee figures (₹15.00 L, ₹2.70 L, ₹17.70 L, ₹255.00 L NBOC).',
      recommendedWords: '150–220 words',
      minWordCount: 97,
      modelAnswer: [
        'STAGE 2 WORKING PAPER — BOX OFFICE SERIAL & CASH RECONCILIATION',
        '1. Clean Channels (EX-03/04): Screens 1–3 Cloud POS = 1,30,000 tickets (₹195.00 L net). Online aggregators (₹141.60 L gross) & Card/UPI (₹35.40 L gross) match bank statements with ₹0.00 variance.',
        '2. Manual Roll Serial Gap (EX-02): Screen 4 & 6 peak offline days consumed 43,000 serials (M-26/0001–43000). Deducting ONLY verified cancelled dual stubs (2,000) and approved passes (1,000) leaves 40,000 expected paid tickets vs 30,000 booked (₹45.00 L) → 10,000 UNRECONCILED MISSING TICKETS (6,000 offline "printer jams", 2,500 S4 evening cash shows, 1,500 unapproved VIP passes).',
        '3. Financial & Cash Impact: Omitted Net NBOC = ₹15.00 L (Revised NBOC = ₹255.00 L) + unremitted GST @ 18% = ₹2.70 L → Gross Counter Cash shortfall = ₹17.70 L.',
        '4. Stage 3 Ripple: Triggers 40% CineMax share check (+₹6.00 L Film Hire Payable) and surprise physical Canteen/F&B stock count.',
      ],
      keyTerms: [
        { term: '10,000', aliases: ['10000', '40,000', '43,000'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '15.00', aliases: ['255.00', 'NBOC'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '17.70', aliases: ['2.70', 'GST'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '6.00', aliases: ['Stage 3', 'F&B', 'distributor'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Complete Serial-to-Register Reconciliation',
          detail: 'Shows 43,000 − 2,000 − 1,000 = 40,000 vs 30,000 → 10,000 missing tickets with category split.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Net Revenue, GST & Cash Variance Link',
          detail: 'States ₹15.00 L net, ₹2.70 L GST, ₹17.70 L cash gap vs ₹0 online/UPI variance.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Stage 3 Carry-Over Impact',
          detail: 'Connects Revised ₹255 L NBOC to extra Film Hire (+₹6.00 L) and F&B stock testing.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Write out 43,000 − 2,000 − 1,000 = 40,000 vs 30,000 booked = 10,000 gap.',
        level2: 'Show ₹15.00 L net + ₹2.70 L GST = ₹17.70 L cash shortfall.',
        level3: 'Link directly to Stage 3 Distributor Share (+₹6.00 L) and Canteen stock count.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch the Serial Roll Audit, Daily Booking Register, Cash Reconciliation, and Poster Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Screen 4 / Offline Serial Rolls (EX-02)',
        description: 'M-26/0001–43000 roll audit vs 30,000 booked tickets',
        recordedAmountLabel: '10,000 Gap',
        vouchingResult: 'CORE EXCEPTION: 10,000 unreconciled serials (₹15.00 L net / ₹17.70 L gross) lack dual stubs/approvals!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'Counter Cash Bank Deposits (EX-04)',
        description: 'Expected ₹123.90 L gross vs ₹106.20 L deposited (online/UPI = ₹0 variance)',
        recordedAmountLabel: '−₹17.70 L',
        vouchingResult: 'CASH SHORTFALL: Exact rupee match to 10,000 missing tickets @ ₹177.00 gross!',
        linkedExhibitId: 's2-ex-04',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Promotional Movie Posters (EX-06)',
        description: 'Offset printer tax invoice paid via bank transfer',
        recordedAmountLabel: '₹0.45 L Mktg',
        vouchingResult: 'Clean comparator: Routine marketing expense.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — 10,000 Unreconciled Missing Tickets & Cash Gap',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 3.',
        modelCondition: '10,000 serial tickets missing from Booking Register & Counter Cash deposits (−₹17.70 L gross).',
        modelCriteria: 'SA 500 (dual stubs/authorisation), SA 240, GST 18%, CineMax Clause 8.',
        modelEffect: 'Omitted Net NBOC ₹15.00 L, GST ₹2.70 L & triggers ₹6.00 L extra Distributor Share in Stage 3.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: '10,000 Unreconciled Missing Tickets (EX-02 & EX-03)',
      summary: 'Proved 40,000 expected paid tickets vs 30,000 booked — ₹15.00 L net omitted NBOC hidden in manual rolls & Screen 4.',
      provingExhibitIds: ['s2-ex-02', 's2-ex-03'],
      standardReference: 'SA 240 & SA 500',
      detectionCalculationIds: ['s2-calc-01', 's2-calc-02'],
      detectionDecisionIds: ['s2-dec-01'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: 'Counter Cash Shortfall (−₹17.70 L) & Stage 3 Ripple (EX-04)',
      summary: 'Isolated leakage exclusively to Counter Cash (online/UPI = ₹0), triggering Stage 3 Distributor Share & F&B testing.',
      provingExhibitIds: ['s2-ex-04', 's2-ex-05'],
      standardReference: 'GST 18% & CineMax Clause 8',
      detectionDecisionIds: ['s2-dec-02', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'What documentary evidence is strictly required before accepting a cancelled cinema ticket as a valid deduction from serial consumption?',
      standardReference: 'Internal Controls & SA 500 Audit Evidence',
      suggestedAnswer:
        'BOTH halves of the sequentially numbered cancelled ticket (original + counter stub) securely retained, cross-signed by the Duty Manager with timestamp, show code, and refund voucher/log — never verbal "printer jam" notes.',
    },
    {
      id: 's2-fu-02',
      question: 'Why is a surprise physical inspection of patrons’ stubs inside the auditorium an effective theatre audit procedure?',
      standardReference: 'SA 240 Surprise Audit Procedures',
      suggestedAnswer:
        'Checking seated patrons’ ticket stubs against the live Booking Register catches "recycled" (re-sold) stubs, unissued cash entries, and unauthorised complimentary seating in real time.',
    },
  ],
};
