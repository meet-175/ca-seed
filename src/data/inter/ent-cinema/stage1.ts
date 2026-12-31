import type { InterCaseDefinition } from '../types';
import { ENT_CINEMA_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_CINEMA_STAGE_1: InterCaseDefinition = {
  id: 'ent-cinema-stage-1',
  clientId: 'ent-cinema',
  caseCode: 'ENT-CINEMA-S1',
  mode: 'inter',
  title: 'Stage 1: Licence, Ticketing System, Taxes & Film Hire',
  subtitle:
    'Balanced ₹480 L TB, Expired Screen 4 Fire NOC, Offline Manual POS Rolls & 40% NBOC Contract',
  auditType:
    'Cinema Theatre Complete Audit (Stage 1 of 4) — M/s Royal Plaza Multiplex Pvt. Ltd. (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Cinema Licensing, GST & Film Hire',
      penaltyPoints: 3,
      summary:
        'A cinema theatre audit starts with exhibition/fire licences, ticketing system controls (serial completeness), GST slabs on tickets vs F&B, and distributor revenue-share contracts before vouching cash collections.',
      keyPoints: [
        'Screen 4 Licence Lapse (EX-01): Fire NOC expired 15 Feb 2026 — 45 days of unlicensed screenings through 31 Mar 2026.',
        'IT Offline Fallback Risk (EX-03): 6 peak weekend blockbuster days used pre-printed manual rolls (M-26/0001 to 43000) without attaching cancelled stubs or IT sync logs!',
        'Contractual Ripple (EX-04): Blended 40% NBOC film hire means Draft Film Hire (₹96.00 L) = 40% × ₹240.00 L — any missing tickets found in Stage 2 raise Distributor Payable too!',
      ],
      references: [
        'State Cinemas (Regulation) Act & Fire NOC',
        'GST Ticket Slabs (≤ ₹100 @ 12% / > ₹100 @ 18%) & F&B 5% w/o ITC',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Skip the lobby plant invoice (EX-06). Inspect EX-01 (NOC), EX-02 (TB), EX-03 (IT email), EX-04 (CineMax contract), and EX-05 (Tax/Law ref).',
        level2: 'Spot Screen 4 Fire NOC expiring 15 Feb 2026 and the manual carbon roll fallback during 6 peak weekend days!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add the three credit revenue lines in EX-02: Box Office + Canteen/F&B + Advertising & Parking.',
        level2: '240.00 + 64.00 + 16.00.',
        level3: 'Draft Total Revenue = ₹320.00 Lakhs.',
      },
      testing: {
        level1: 'Sum all five debit expense lines (96 + 36 + 48 + 42 + 48 = 270) and subtract from ₹320.00 L.',
        level2: '320.00 − 270.00.',
        level3: 'Draft Net Profit = ₹50.00 Lakhs.',
      },
      confrontation: {
        level1: 'Should you skip serial-number testing of manual ticket rolls just because management typed Monday totals into Excel?',
        level2: 'Check EX-03 (missing dual stubs / IT sync logs) and EX-04 Clause 8 (unexplained serial gap deemed sold!).',
        level3: 'Firmly refuse: flag Screen 4 Fire NOC lapse and mandate 100% serial-number reconciliation in Stage 2.',
      },
      'written-report': {
        level1: 'Cite ₹480 L TB, ₹320 L Revenue, ₹50 L Profit, Screen 4 Fire NOC expiry (15 Feb 2026), offline manual rolls, and 40% CineMax clause.',
        level2: 'Explain why missing tickets automatically affect GST (18%) and Distributor Share (40%)!',
        level3: 'Mark State Cinemas Act & GST rates/F&B ITC rules.',
      },
    },
  },

  briefing: {
    clientName: 'M/s Royal Plaza Multiplex Pvt. Ltd.',
    entityProfile: '4-Screen Multiplex Cinema · 880 Seats · Pune (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Licence, Systems, Taxes & Film Hire',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'State Cinemas (Regulation) Act & Fire NOC',
      'GST on Tickets (12%/18%) & Cinema F&B (5% w/o ITC)',
      'SA 240, SA 315 & Film Distribution Contract (40% NBOC)',
    ],
    background: [
      'M/s Royal Plaza Multiplex Pvt. Ltd. runs 4 screens (880 seats) and presents a balanced ₹480.00 Lakhs Draft Trial Balance, ₹320.00 L Revenue, and ₹50.00 L Draft Net Profit for FY 2025–26.',
      'Your opening audit review spots two immediate red flags: Screen 4’s annual Fire NOC lapsed on 15 February 2026 (45 days unlicensed shows!), AND an IT email discloses that POS went offline on 6 peak weekend days, shifting counter staff to manual pre-printed ticket rolls without stub reconciliation!',
      'Establish the Draft baseline, assess statutory tax/licence risks, and trigger Stage 2’s 100% physical ticket serial reconciliation.',
    ],
    objectives: [
      'Confirm the balanced ₹480.00 L Draft TB, ₹320.00 L Revenue, and ₹50.00 L Net Profit.',
      'Flag Screen 4’s expired Fire NOC (45 days unlicensed screenings).',
      'Identify control failure from offline manual ticket rolls (M-26/0001–43000) & CineMax’s 40% NBOC clause.',
      'Note GST slabs on tickets vs F&B (5% w/o ITC) and trigger Stage 2 serial check.',
    ],
    financialSnapshot: [
      { label: 'Draft Trial Balance', value: '₹480.00 Lakhs', sublabel: 'Dr. = Cr. (31 Mar 2026)' },
      { label: 'Draft Total Revenue', value: '₹320.00 Lakhs', sublabel: 'BO ₹240 + F&B ₹64 + Ads ₹16' },
      { label: 'Draft Net Profit', value: '₹50.00 Lakhs', sublabel: 'Exp ₹270.00 L (40% Film Hire)' },
      { label: 'Screen 4 Fire NOC', value: '15 Feb 2026', sublabel: 'Expired — 45 Days Unlicensed!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Mehul Deshmukh: "In a cinema audit, a ‘server outage on 6 blockbuster weekends’ is never just an IT glitch. Trace every single manual serial number in Stage 2 — because every missing stub leaks Revenue, GST, AND Distributor Share!"',
  },

  exhibits: ENT_CINEMA_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft Total Revenue (Before Ticket Reconciliation)',
      prompt:
        'Using EX-02, sum all three operating revenue credits in the Draft Trial Balance (Box Office Ticket Sales + Canteen/F&B Sales + On-Screen Ads & Parking) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 320.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 320.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Total Revenue = Box Office (net of GST) ₹240.00 + Canteen/F&B ₹64.00 + Ads & Parking ₹16.00 = ₹320.00 Lakhs.',
      hints: {
        level1: 'Sum the three revenue lines at the bottom of the credit side in EX-02.',
        level2: '240.00 + 64.00 + 16.00.',
        level3: 'Draft Total Revenue = ₹320.00 Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Draft Net Profit (Before Stages 2–3 Adjustments)',
      prompt:
        'Subtract Total Draft Expenses (Film Hire ₹96 + F&B COGS ₹36 + Wages ₹48 + Utilities ₹42 + Rent/OpEx ₹48) from Draft Total Revenue (₹320.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 50.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 50.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Total Expenses = ₹96.00 + ₹36.00 + ₹48.00 + ₹42.00 + ₹48.00 = ₹270.00 L. Draft Net Profit = ₹320.00 − ₹270.00 = ₹50.00 Lakhs (Draft BS = Assets ₹210.00 L = Equity ₹162 + Liabilities ₹48).',
      hints: {
        level1: 'Add the five expense accounts (96 + 36 + 48 + 42 + 48), then subtract from ₹320.00 L.',
        level2: '320.00 − 270.00.',
        level3: 'Draft Net Profit = ₹50.00 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Screen 4 Fire NOC Expired 15 February 2026 (EX-01 & EX-05)',
      context:
        'Screen 4 (160 seats) operated commercial shows for 45 days after its Fire NOC expired on 15 Feb 2026; fresh inspection fee was only paid on 29 March 2026.',
      prompt: 'What is the appropriate audit risk assessment and action?',
      options: [
        {
          id: 'opt-a',
          text: 'Flag as serious statutory non-compliance (fines, closure & contingent liability under State Cinemas Act); disclose in report.',
        },
        {
          id: 'opt-b',
          text: 'Treat Screen 4 as fully compliant during FY 2025–26 simply because Screens 1–3 hold valid Fire NOCs and clearances.',
        },
        {
          id: 'opt-c',
          text: 'Ignore the 45-day lapse because the fresh inspection fee challan was deposited at the municipal office on 29 March 2026.',
        },
        {
          id: 'opt-d',
          text: 'Exclude Screen 4’s 160-seat auditorium from the audit planning file so statutory non-compliance remains outside the scope of engagement.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'State Cinemas (Regulation) Act & SA 250',
      debriefExplanation:
        'Each auditorium requires a valid Fire NOC and cinematograph endorsement. Paying an inspection fee on 29 March does NOT legalise 45 days of unlicensed screenings; assess penalty/suspension risk and report transparently.',
      hints: {
        level1: 'Does paying a renewal fee at the end of March erase 45 days of running Screen 4 without a Fire NOC?',
        level2: 'Consider SA 250 (laws & regulations) and State Cinemas Act penalty exposure.',
        level3: 'Classify as serious statutory non-compliance and disclose in the audit file & final report.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Offline Manual Ticket Rolls During 6 Peak Weekend Days (EX-03 & EX-04)',
      context:
        'Cloud POS went offline on 6 peak blockbuster weekends, switching sales to manual pre-printed rolls (M-26/0001–43000) typed manually into Excel without dual stubs.',
      prompt: 'How must this IT outage shape Stage 2 substantive testing?',
      options: [
        {
          id: 'opt-c',
          text: 'Run 100% serial-number reconciliation (stubs less verified cancels/comps) vs Booking Register & cash — impacts GST & 40% NBOC.',
        },
        {
          id: 'opt-a',
          text: 'Rely solely on the Monday Excel Booking Register totals since online aggregator settlement feeds reconciled to bank.',
        },
        {
          id: 'opt-b',
          text: 'Accept verbal assurance from box-office counter staff that any missing manual ticket stubs were swept away in cleaning.',
        },
        {
          id: 'opt-d',
          text: 'Restrict Stage 2 testing to lobby advertising contracts because the offline cloud POS outage lasted less than a single calendar week.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'Completeness Assertion, SA 240 & CineMax Clause 8',
      debriefExplanation:
        'In a cash-intensive cinema, offline manual rolls create prime opportunity for suppressed ticket sales, GST evasion, and understated distributor share (Clause 8 deems unexplained serial gaps sold!). Full serial testing in Stage 2 is mandatory.',
      hints: {
        level1: 'What risk arises when peak weekend cash sales bypass cloud POS without attaching cancelled stubs?',
        level2: 'Read CineMax Clause 8 (EX-04) — how are unexplained serial gaps treated?',
        level3: 'Mandate 100% Stage 2 serial-number reconciliation vs Booking Register & cash deposits.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — GM Requests Skipping Manual Roll Reconciliation (EX-03)',
      context:
        'The Multiplex General Manager insists you skip checking physical manual ticket rolls because "our POS was down only 6 days and BookMyShow matches."',
      dialogue: [
        {
          speaker: 'General Manager',
          role: 'Royal Plaza Multiplex',
          statement:
            'Peak weekend lines were chaotic when the server crashed — just take the Monday Excel summary and leave the dusty manual rolls alone!',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Decline: peak weekends carry maximum cash/cut-off risk — reconcile roll serials, dual stubs & cash deposits in Stage 2.',
        },
        {
          id: 'opt-a',
          text: 'Agree to skip physical manual rolls because BookMyShow online sales already match the bank statements.',
        },
        {
          id: 'opt-c',
          text: 'Promise management not to document the offline IT outage or Screen 4 Fire NOC lapse in any working paper.',
        },
        {
          id: 'opt-d',
          text: 'Apply a rough 5% downward estimate to Draft Box Office revenue as a substitute for inspecting physical cancelled ticket stubs and bank slips.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-02', 's1-ex-03', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'SA 500 Sufficient Appropriate Evidence & SA 240',
      debriefExplanation:
        'Online aggregator reconciliation does NOT cover counter cash manual rolls! Peak weekends carry disproportionate revenue-leakage risk, so declining physical roll verification would violate SA 500 & SA 240.',
      hints: {
        level1: 'Does verifying online portal tickets prove completeness of offline manual counter cash tickets?',
        level2: 'Think about professional scepticism on high-volume blockbuster weekends.',
        level3: 'Decline and perform full physical roll serial reconciliation in Stage 2.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — Licences, POS Fallback, GST & Film Hire Scope',
      prompt:
        'Draft a concise Stage 1 Planning Memo covering: (1) Balanced Draft TB (₹480 L), Revenue (₹320 L) & Net Profit (₹50 L); (2) Screen 4’s expired Fire NOC (15 Feb 2026 — 45 days unlicensed); (3) GST ticket slabs vs F&B 5% w/o ITC & CineMax 40% blended NBOC clause (₹96 L); and (4) Stage 2 trigger from the 6-day offline manual POS roll outage.',
      guidanceNote:
        'Cite exact figures (₹480 L, ₹320 L, ₹270 L, ₹50 L, ₹96 L, 40%) and mark State Cinemas Act & GST rates.',
      recommendedWords: '150–220 words',
      minWordCount: 105,
      modelAnswer: [
        'STAGE 1 PLANNING MEMO — ROYAL PLAZA MULTIPLEX PVT. LTD. (FY 2025–26)',
        '1. Draft Financial Baseline (EX-02): Balanced TB = ₹480.00 L. Draft Revenue = ₹320.00 L (Box Office ₹240 + F&B ₹64 + Ads/Parking ₹16); Draft Expenses = ₹270.00 L; Draft Net Profit = ₹50.00 L (Draft BS = ₹210.00 L).',
        '2. Statutory Licence Lapse (EX-01): Screen 4 (160 seats) Fire NOC expired 15 Feb 2026 — 45 days of unlicensed commercial screenings expose the entity to fines/closure.',
        '3. Tax & Film Hire Framework (EX-04/05): Tickets ≤ ₹100 @ 12% GST, > ₹100 @ 18% GST; standalone F&B @ 5% without ITC. CineMax agreement mandates 40% blended NBOC film hire (₹96.00 L = 40% × ₹240 L); Clause 8 treats unexplained serial gaps as sold.',
        '4. Stage 2 Trigger (EX-03): Cloud POS failed on 6 peak weekend days, forcing manual rolls (M-26/0001–43000) into Excel without stubs → 100% serial-to-cash reconciliation scheduled in Stage 2.',
      ],
      keyTerms: [
        { term: '320.00', aliases: ['50.00', '480.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Fire NOC', aliases: ['15 Feb', '45 days', 'Screen 4'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '40%', aliases: ['96.00', 'NBOC', 'CineMax'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'manual', aliases: ['offline', 'serial', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Draft Financial Reconciliation & 40% Contract Link',
          detail: 'Correctly reports ₹480 L TB, ₹320 L Revenue, ₹50 L Profit & ₹96 L = 40% × ₹240 L NBOC.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Screen 4 Fire NOC Expiry & GST Framework',
          detail: 'Identifies 15 Feb 2026 expiry (45 days) and ticket/F&B GST rules marked.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Offline POS Control Failure & Stage 2 Trigger',
          detail: 'Explains why 6 peak days of manual rolls mandate 100% serial reconciliation in Stage 2.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'State ₹480 L TB, ₹320 L Revenue, ₹50 L Profit, Screen 4 NOC expiry, and manual POS outage.',
        level2: 'Link 40% CineMax NBOC Clause 8 directly to unexplained serial gaps!',
        level3: 'Include on State Cinemas Act and GST ticket/F&B notifications.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Licence File, IT POS Outage Email, CineMax Contract, and Lobby Plant Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'Screen 4 Fire NOC (EX-01)',
        description: 'NOC expired 15 Feb 2026; 160-seat auditorium operated 45 days without renewal',
        recordedAmountLabel: '45 Days Lapsed',
        vouchingResult: 'STATUTORY EXCEPTION: Unlicensed operation → State Cinemas Act penalty exposure.',
        linkedExhibitId: 's1-ex-01',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Offline Manual Roll POS Fallback (EX-03)',
        description: '6 peak weekend days issued manual rolls M-26/0001–43000 without attached stubs',
        recordedAmountLabel: '43,000 Serials',
        vouchingResult: 'CONTROL EXCEPTION: High revenue-suppression risk → triggers 100% Stage 2 serial check!',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'Lobby Decorative Plants (EX-06)',
        description: 'Monthly plant maintenance invoice paid via NEFT',
        recordedAmountLabel: '₹0.28 L OpEx',
        vouchingResult: 'Clean comparator: Routine approved admin expense.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Finding — Expired Fire NOC & Offline Ticketing Risk',
        prompt: 'Record the licensing & ticketing-control exceptions carrying into Stage 2.',
        modelCondition: 'Screen 4 Fire NOC lapsed 15 Feb 2026 (45 days); POS failed on 6 peak weekends generating unreconciled manual rolls.',
        modelCriteria: 'State Cinemas (Regulation) Act & CineMax Clause 8 (unbroken serial numbering).',
        modelEffect: 'Mandates 100% Stage 2 serial-to-register-to-cash reconciliation impacting NBOC, GST & Film Hire.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Expired Screen 4 Fire NOC (EX-01)',
      summary: 'Caught 45 days of unlicensed commercial screenings on Screen 4 (160 seats) after 15 Feb 2026 expiry.',
      provingExhibitIds: ['s1-ex-01', 's1-ex-05'],
      standardReference: 'State Cinemas Act & SA 250',
      detectionCalculationIds: ['s1-calc-01'],
      detectionDecisionIds: ['s1-dec-01'],
      detectionSampleIds: ['s1-smp-01'],
    },
    {
      id: 's1-iss-02',
      title: 'Offline Manual POS Roll Outage & 40% NBOC Ripple (EX-03 & EX-04)',
      summary: 'Refused to skip manual roll verification, triggering Stage 2’s 100% serial audit of M-26/0001–43000.',
      provingExhibitIds: ['s1-ex-03', 's1-ex-04'],
      standardReference: 'SA 240, SA 500 & CineMax Clause 8',
      detectionCalculationIds: ['s1-calc-02'],
      detectionDecisionIds: ['s1-dec-02', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why does reconciling ticket serial numbers matter to BOTH the Tax Authority and the Film Distributor?',
      standardReference: 'GST Law & Revenue-Share Contracts',
      suggestedAnswer:
        'Unrecorded tickets simultaneously evade GST on admission (12%/18%) AND understate Net Box Office Collections (NBOC), cheating the distributor of its contractual percentage share (here 40%).',
    },
    {
      id: 's1-fu-02',
      question: 'State the standard GST rates on cinema admission tickets versus standalone multiplex food & beverage (popcorn/drinks).',
      standardReference: 'GST Council Notifications',
      suggestedAnswer:
        'Tickets ≤ ₹100 attract 12% GST; tickets > ₹100 attract 18% GST. Standalone cinema F&B generally attracts 5% GST WITHOUT Input Tax Credit (whereas bundled combos face higher composite rates).',
    },
  ],
};
