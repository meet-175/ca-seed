import type { InterCaseDefinition } from '../types';
import { ENT_HOTEL_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_HOTEL_STAGE_1: InterCaseDefinition = {
  id: 'ent-hotel-stage-1',
  clientId: 'ent-hotel',
  caseCode: 'ENT-HOTEL-S1',
  mode: 'inter',
  title: 'Stage 1: Licences, PMS/POS Systems & Revenue Streams',
  subtitle:
    'Malwa Heritage Palace Hotels · Draft Profit ₹60.00 L · Assets ₹1,210.00 L · Shared `FRONTDESK_SUP` Defect!',
  auditType:
    'Hotel Complete Audit (Stage 1 of 4) — 80-Key 4-Star Boutique & Banquet Hotel (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Hotel Revenue Controls & Fraud Risk',
      penaltyPoints: 3,
      summary:
        'Hotels are cash-intensive businesses where revenue completeness is the #1 audit risk! Unmonitored "Out-of-Order" / "Complimentary" PMS overrides and post-kitchen POS voids enable silent cash skimming.',
      keyPoints: [
        'Draft TB (EX-02): Income ₹450 L (₹290 Room + ₹160 F&B/Bar) − Expenses ₹390 L = Draft Profit ₹60.00 L!',
        'Draft BS Assets (EX-02): PPE ₹880 + Linen ₹60 + F&B/Liquor ₹70 + OTA/Corp ₹95 + Cash/Bank ₹105 = ₹1,210.00 L!',
        'Hidden Issue 1 (EX-03): Shared `FRONTDESK_SUP` marks rooms OOO/Comp w/o GM sign-off or RFID link — launching Stage 2’s room-night reconciliation!',
      ],
      references: [
        'Sec. 143(12) Fraud Reporting & CARO 2020 cl. (xi)',
        'GST Hotel / "Specified Premises" & AS 9 Cut-Off',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹1.60 L elevator AMC (EX-06). Focus on Draft TB (EX-02), PMS/POS Matrix (EX-03), and Walk-Through Notes (EX-04).',
        level2: 'Spot `FRONTDESK_SUP` OOO/Comp override & `BAR_POS_VOID` privileges + liquor, linen & wedding-advance clues!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract Draft Expenses (₹150 + ₹240 = ₹390.00 L) from Draft Income (₹290 + ₹160 = ₹450.00 L) in EX-02.',
        level2: '450.00 − 390.00.',
        level3: 'Draft Profit Before Adjustments = 60.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Sum the five Draft Asset lines in EX-02 (PPE + Linen + F&B Stock + OTA/Corp + Cash/Bank).',
        level2: '880 + 60 + 70 + 95 + 105.',
        level3: 'Draft Total Balance Sheet Assets = 1210.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a hotel rely on the Front-Desk Manager’s own Complimentary / OOO register without RFID door-lock cross-checks?',
        level2: 'NO — classic SA 240 completeness/skimming fraud risk!',
        level3: 'Mandate Stage 2 RFID key-card vs PMS night reconciliation & `BAR_POS_VOID` vouching!',
      },
      'written-report': {
        level1: 'Cite ₹1,600 L TB, ₹60 L Draft Profit, ₹1,210 L Assets & `FRONTDESK_SUP` / `BAR_POS_VOID` flaws.',
        level2: 'Mention liquor peg-register, torn linen, mixed wedding advances & clean ₹1.60 L elevator AMC.',
        level3: 'Scope Stage 2–3 substantive tests & mark GST / Sec. 143(12) ``.',
      },
    },
  },

  briefing: {
    clientName: 'Malwa Heritage Palace Hotels Pvt. Ltd.',
    entityProfile: 'Stage 1 — Licences, PMS/POS Access & Revenue Streams (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Planning & System Walk-Through',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Companies Act Sec. 143(12) & CARO cl. (xi)',
      'GST Hotel & "Specified Premises" Rules',
      'SA 240 (Fraud), SA 315 & AS 9',
    ],
    background: [
      'You are auditing Malwa Heritage Palace Hotels Pvt. Ltd. (80 keys, 4-star boutique & banquet hotel), showing ₹60.00 L Draft Profit on ₹1,600.00 L Trial Balance totals.',
      'Your Stage 1 system walk-through spots two blazing red flags: `FRONTDESK_SUP` can mark occupied rooms "Out-of-Order" or "Complimentary" with zero GM sign-off or RFID key-card link, AND `BAR_POS_VOID` cancels paid liquor bills after kitchen/bar dispatch!',
      'Establish your financial baseline and launch Stage 2’s forensic room-night and F&B/bar vouching.',
    ],
    objectives: [
      'Compute Draft Profit Before Adjustments = ₹60.00 L (₹450 − ₹390 L).',
      'Compute Draft Total Balance Sheet Assets = ₹1,210.00 L.',
      'Flag `FRONTDESK_SUP` & `BAR_POS_VOID` fraud risks (Hidden Issue 1).',
      'Scope Stage 2 RFID/POS tests and Stage 3 stock/linen/wedding-advance checks.',
    ],
    financialSnapshot: [
      { label: 'Draft Trial Balance', value: '₹1,600.00 L', sublabel: 'Dr. = Cr. Exact' },
      { label: 'Draft Profit (PBT)', value: '₹60.00 Lakhs', sublabel: 'Before S2–S3 findings!' },
      { label: 'Draft BS Assets', value: '₹1,210.00 L', sublabel: 'PPE ₹880 + Inv ₹70...' },
      { label: 'PMS / POS Risk', value: 'CRITICAL', sublabel: 'OOO/Comp + KOT Void!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Ritu Malhotra: "In hotel audits, NEVER rely on the front-desk summary! Independent RFID door-lock logs and housekeeping laundry sheets never lie — pull them right into Stage 2."',
  },

  exhibits: ENT_HOTEL_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft Profit Before Adjustments (₹ Lakhs)',
      prompt:
        'Using EX-02, compute Draft Profit Before Adjustments (Draft Revenue ₹450.00 L minus Draft Expenses ₹390.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 60.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 60.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Income = ₹290.00 L (Room) + ₹160.00 L (F&B/Bar) = ₹450.00 L. Draft Expenses = ₹150.00 L (F&B Cost) + ₹240.00 L (Staff/OpEx) = ₹390.00 L. Draft Profit = ₹450.00 − ₹390.00 = ₹60.00 Lakhs!',
      hints: {
        level1: 'Subtract ₹390.00 L total expenses from ₹450.00 L total income.',
        level2: '450.00 − 390.00.',
        level3: 'Draft Profit = 60.00 ₹ Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Draft Total Balance Sheet Assets (₹ Lakhs)',
      prompt:
        'Using EX-02, sum all five Draft Asset lines (Net PPE ₹880 L + Linen ₹60 L + F&B Stock ₹70 L + OTA/Corp ₹95 L + Cash/Bank ₹105 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 1210.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 1210.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        '₹880 + ₹60 + ₹70 + ₹95 + ₹105 = ₹1,210.00 Lakhs! (Check: TB ₹1,600 L − Expenses ₹390 L = ₹1,210.00 L exact!)',
      hints: {
        level1: 'Add the first five debit rows in EX-02.',
        level2: '880 + 60 + 70 + 95 + 105.',
        level3: 'Draft Total Assets = 1210.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Shared `FRONTDESK_SUP` OOO / Complimentary Override (EX-03)',
      context:
        'Front-Desk Manager & Night Auditor share `FRONTDESK_SUP`, allowing rooms to be coded Out-of-Order or Complimentary with zero GM sign-off or RFID link.',
      prompt: 'How must the auditor assess this control weakness?',
      options: [
        {
          id: 'opt-b',
          text: 'Elevate Room Revenue completeness to SA 240 Fraud Risk, reject PMS control reliance, and schedule Stage 2 reconciliation against independent RFID door-lock logs & housekeeping linen sheets!',
        },
        {
          id: 'opt-a',
          text: 'Test only automated OTA Booking/MMT receipts since they reconcile cleanly.',
        },
        {
          id: 'opt-c',
          text: 'Accept the Front-Desk Manager’s monthly Excel summary of OOO rooms.',
        },
        {
          id: 'opt-d',
          text: 'Check only rooms priced above ₹7,500/night.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'SA 240 (Fraud) & SA 315 (Completeness Risk)',
      debriefExplanation:
        'Walk-in cash guests checked into fake "OOO" or "Complimentary" rooms vanish from PMS unless reconciled to physical RFID key-card swipes & laundry linen counts!',
      hints: {
        level1: 'Does checking only OTA Booking/MMT feeds catch walk-in cash room skimming?',
        level2: 'NO — pull independent RFID door-lock & housekeeping logs in Stage 2!',
        level3: 'Elevate to SA 240 Fraud Risk and test against independent logs in Stage 2.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Walk-Through Liquor, Linen & Wedding-Advance Risks (EX-04)',
      context:
        'Walk-through spots missing daily bar peg-registers, stacks of torn basement linen inside ₹60 L book value, and unsegregated April–May 2026 wedding advances.',
      prompt: 'How should the audit plan address all three items?',
      options: [
        {
          id: 'opt-a',
          text: 'Plan targeted Stage 2–3 testing: vouch `BAR_POS_VOID` KOTs (S2), attend physical liquor/F&B count + basement linen/crockery inspection (S3), and cut-off vouch March wedding advances into Liability (S3)!',
        },
        {
          id: 'opt-b',
          text: 'Treat all March wedding advances as earned FY 2025–26 revenue.',
        },
        {
          id: 'opt-c',
          text: 'Skip physical bar count since liquor is locked in the cellar.',
        },
        {
          id: 'opt-d',
          text: 'Depreciate torn linen normally over 10 years.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'AS 2, AS 9, AS 10 & SA 330',
      debriefExplanation:
        'Linking Stage 1 walk-through clues directly to Stage 2 POS voids and Stage 3 physical counts & cut-off tests maximizes fraud detection.',
      hints: {
        level1: 'Can March deposits for April–May 2026 weddings be recognised as FY 2025–26 income?',
        level2: 'NO — AS 9 defers them to Liability until the wedding takes place!',
        level3: 'Schedule S2 bar-void vouching & S3 liquor, linen & wedding-advance tests.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Front-Desk Manager Calls RFID Logs "Unnecessary IT Data"',
      context:
        'Front-Desk Manager resists sharing the electronic RFID door-lock database, claiming "our PMS register is the only official room count."',
      dialogue: [
        {
          speaker: 'Front-Desk Manager',
          role: 'Malwa Heritage Palace',
          statement:
            'Door-lock logs are just security data — nobody audits them! Why not trust our PMS OOO & Complimentary report?',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Insist on full read-only RFID door-lock & housekeeping laundry logs for Stage 2 — under SA 500 & SA 240, independent operational logs are essential to corroborate completeness of cash room nights!',
        },
        {
          id: 'opt-a',
          text: 'Skip RFID logs and rely solely on PMS reports.',
        },
        {
          id: 'opt-b',
          text: 'Check only 1 weekend of door-lock logs selected by the manager.',
        },
        {
          id: 'opt-d',
          text: 'Accept a signed statement from the Night Auditor instead.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'SA 500 (Audit Evidence) & SA 240',
      debriefExplanation:
        'Management resistance to sharing independent operational logs (like RFID door unlocks) is itself a classic SA 240 red flag — insist on complete read-only extraction!',
      hints: {
        level1: 'Why is resistance to independent door-lock logs a classic audit red flag?',
        level2: 'Independent physical logs prove rooms were actually occupied even if deleted from PMS!',
        level3: 'Insist on full read-only RFID & laundry logs for Stage 2.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — TB, `FRONTDESK_SUP` & Audit Plan',
      prompt:
        'Draft a concise Stage 1 planning memo summarizing: (1) Balanced Draft TB (₹1,600 L), Draft Profit (₹60 L) & Draft Assets (₹1,210 L); (2) `FRONTDESK_SUP` & `BAR_POS_VOID` fraud risks (SA 240); (3) Liquor, linen & wedding-advance walk-through clues; and (4) Clean ₹1.60 L elevator AMC + `` GST / Sec. 143(12) refs.',
      guidanceNote:
        'Cite exact numbers (₹1,600 L, ₹60 L, ₹1,210 L, ₹1.60 L) and mark GST / Sec. 143(12) ``.',
      recommendedWords: '140–210 words',
      minWordCount: 91,
      modelAnswer: [
        'STAGE 1 PLANNING MEMO — MALWA HERITAGE PALACE HOTELS PVT. LTD. (FY 2025–26)',
        '1. Financial Baseline: Balanced Draft TB = ₹1,600.00 L (Dr. = Cr.); Draft Income ₹450.00 L (₹290 Room + ₹160 F&B/Bar) − Expenses ₹390.00 L = Draft Profit ₹60.00 L; Draft BS Assets = ₹1,210.00 L.',
        '2. Critical Fraud / IT Weaknesses (EX-03): Shared `FRONTDESK_SUP` marks occupied rooms OOO/Comp with no GM sign-off or RFID link; `BAR_POS_VOID` cancels paid KOTs post-dispatch. Control reliance rejected (SA 240).',
        '3. Carry-Over Risks (EX-04): Missing daily bar peg-register, torn basement linen inside ₹60 L book value, and unsegregated April–May 2026 wedding advances. Clean comparator: ₹1.60 L elevator AMC verified.',
        '4. Stage 2–3 Scope: Reconcile RFID door-lock logs to PMS (18,580 billed nights), vouch `BAR_POS_VOID`, count liquor & linen, and apply cut-off to wedding advances. Note GST specified-premises & Sec. 143(12) rules.',
      ],
      keyTerms: [
        { term: '60.00', aliases: ['1600', '1,600', '1210'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'FRONTDESK_SUP', aliases: ['BAR_POS_VOID', 'RFID', 'OOO'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'liquor', aliases: ['linen', 'wedding', 'advances'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['143(12)', '1.60', 'GST'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Draft TB, Profit & Assets',
          detail: 'States ₹1,600 L TB, ₹60 L Draft Profit & ₹1,210 L Assets.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'PMS / POS Fraud Risks',
          detail: 'Flags `FRONTDESK_SUP`, `BAR_POS_VOID` & RFID/laundry reconciliation plan.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Stage 2–3 Clues & Clean Sample',
          detail: 'Links liquor, linen & wedding advances; notes ₹1.60 L AMC &.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Open with ₹1,600 L TB, ₹60 L Draft Profit & ₹1,210 L Assets.',
        level2: 'Flag `FRONTDESK_SUP`, `BAR_POS_VOID` & RFID door-lock test plan.',
        level3: 'Link liquor, linen & wedding advances + clean ₹1.60 L AMC & `` refs.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect PMS/POS Matrix, Walk-Through Notes, and Elevator AMC Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'PMS/POS Role Matrix (EX-03)',
        description: 'Check OOO/Comp room overrides & bar KOT voids',
        recordedAmountLabel: 'CRITICAL RISK',
        vouchingResult: 'EXCEPTION: Unmonitored FRONTDESK_SUP & BAR_POS_VOID privileges!',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Walk-Through Notes (EX-04)',
        description: 'Bar peg register, torn linen & wedding advance mix',
        recordedAmountLabel: '3 Risk Flags',
        vouchingResult: 'SCOPE SET: Drives Stage 2 POS & Stage 3 stock/linen/cut-off!',
        linkedExhibitId: 's1-ex-04',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'Elevator AMC Invoice (EX-06)',
        description: 'Annual Otis lift maintenance invoice & service logs',
        recordedAmountLabel: '₹1.60 L Valid',
        vouchingResult: 'Clean comparator: NEFT, GST & 12 safety tags verified.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Finding — Uncontrolled OOO/Comp & POS Void Access',
        prompt: 'Record Condition, Criteria & Effect carrying into Stage 2.',
        modelCondition: 'Shared FRONTDESK_SUP edits OOO/Comp rooms w/o RFID link; BAR_POS_VOID cancels paid KOTs.',
        modelCriteria: 'SA 240, SA 315 & Sec. 143(12) Fraud Vigilance.',
        modelEffect: 'Control reliance rejected → mandates Stage 2 RFID key-card & POS void forensics!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Shared `FRONTDESK_SUP` & `BAR_POS_VOID` Fraud Risk',
      summary: 'Rejected PMS/POS reliance & scheduled independent RFID door-lock reconciliation.',
      provingExhibitIds: ['s1-ex-03', 's1-ex-05'],
      standardReference: 'SA 240 & SA 315',
      detectionCalculationIds: ['s1-calc-01', 's1-calc-02'],
      detectionDecisionIds: ['s1-dec-01', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-01'],
    },
    {
      id: 's1-iss-02',
      title: 'Liquor, Torn Linen & Wedding-Advance Risk Flags',
      summary: 'Connected walk-through observations to Stage 2–3 physical counts & AS 9 cut-off.',
      provingExhibitIds: ['s1-ex-04'],
      standardReference: 'AS 2, AS 9 & AS 10',
      detectionCalculationIds: [],
      detectionDecisionIds: ['s1-dec-02'],
      detectionSampleIds: ['s1-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why are electronic RFID door-lock logs stronger evidence than the hotel’s own PMS room-night summary?',
      standardReference: 'SA 500 (Reliability of Audit Evidence)',
      suggestedAnswer:
        'Door-lock logs are automatically generated by physical guest entry events and sit outside the billing clerk’s edit permissions — making suppressed cash check-ins immediately visible.',
    },
    {
      id: 's1-fu-02',
      question: 'Under Companies Act Sec. 143(12), what determines whether fraud is reported to the Audit Committee/Board vs the Central Government?',
      standardReference: 'Sec. 143(12) & Rule 13',
      suggestedAnswer:
        'Individual suspected fraud involving ₹1 Crore or more requires reporting to the Central Government (Form ADT-4); fraud below ₹1 Crore is reported to the Audit Committee / Board within 2 days and disclosed in the Board’s Report.',
    },
  ],
};
