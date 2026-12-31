import type { InterCaseDefinition } from '../types';
import { ENT_HOTEL_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_HOTEL_STAGE_4: InterCaseDefinition = {
  id: 'ent-hotel-stage-4',
  clientId: 'ent-hotel',
  caseCode: 'ENT-HOTEL-S4',
  mode: 'inter',
  title: 'Stage 4: Unaccounted Room Nights, Fraud Escalation & Report',
  subtitle:
    'FINAL DELIVERABLE: Adjusted BS ₹1,190.00 L · ₹30.00 L Fraud Exposure · Modified Report + Sec. 143(12) + CARO cl. (xi)!',
  auditType:
    'Hotel Complete Audit (Stage 4 of 4) — 80-Key 4-Star Boutique & Banquet Hotel (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Hotel Fraud Escalation & Final Reporting',
      penaltyPoints: 3,
      summary:
        'A hotel fraud audit concludes ONLY when on-book adjustments balance cleanly (₹1,190 L), stolen cash stays off Cash & Bank, cover-up IOUs are rejected, and Sec. 143(12) + CARO cl. (xi) disclosures go straight to the Audit Committee / Board!',
      keyPoints: [
        'Adjusted BS (EX-01): ₹880 + ₹48 + ₹62 + ₹95 + ₹105 = ₹1,190.00 L exact (Dr. = Cr.; zero fake stolen cash)!',
        'Total Fraud Exposure (EX-02): ₹21.00 L (420 unaccounted room nights) + ₹9.00 L (bar/F&B voids) = ₹30.00 L (< ₹1 Cr → Board/AC in 2 days)!',
        'Independence (EX-03/04): Reject 16 Apr IOU/OOO memo & GM franchise-pressure email — issue SA 705 Report + Sec. 143(12) + CARO cl. (xi)!',
      ],
      references: [
        'Companies Act Sec. 143(12), Rule 13 & CARO 2020 cl. (xi)',
        'SA 240, SA 705 & GST Room-Night Rules',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the immaterial ₹0.16 L flower voucher (EX-06). Focus on EX-01, EX-02, EX-03, EX-04, and EX-05.',
        level2: 'Verify ₹1,190 L Adjusted BS, ₹30 L fraud vs ₹35 L on-book cuts, 16 Apr IOU memo & GM pressure email!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum Adjusted Assets in EX-01 (or subtract ₹8 L stock + ₹12 L linen = ₹20 L from Draft BS ₹1,210.00 L).',
        level2: '880 + 48 + 62 + 95 + 105 (same as 1210 − 20).',
        level3: 'Adjusted Total Balance Sheet = 1190.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Sum the two off-book cash-skimming fraud items in EX-02 (₹21.00 L rooms + ₹9.00 L bar/F&B voids).',
        level2: '21.00 + 9.00.',
        level3: 'Total Cash-Skimming Fraud Exposure = 30.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does taking an informal staff IOU allow skipping Sec. 143(12) & CARO cl. (xi) before a franchise inspection?',
        level2: 'NO — statutory fraud reporting CANNOT be suppressed by private IOUs or brand pressure!',
        level3: 'Reject EX-03 & EX-04; issue SA 705 Modified Report + Sec. 143(12) Board Letter + CARO cl. (xi)!',
      },
      'written-report': {
        level1: 'Cite ₹1,190 L BS, ₹25 L PBT (₹35 L cuts), AND separate ₹30 L fraud (420 nights ₹21 L + ₹9 L bar voids).',
        level2: 'Include Sec. 143(12) (< ₹1 Cr Board route), CARO cl. (xi), GST (~₹2.52 L) & Excise alerts.',
        level3: 'Explicitly reject 16 Apr IOU/OOO memo & 18 Apr GM franchise-pressure email!',
      },
    },
  },

  briefing: {
    clientName: 'Malwa Heritage Palace Hotels Pvt. Ltd.',
    entityProfile: 'Stage 4 — Fraud Escalation, Adjusted BS & Final Report (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: Final Reporting & Sec. 143(12) Escalation',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 705 (Modified Opinion) & SA 240 (Fraud)',
      'Companies Act Sec. 143(12) & CARO 2020 cl. (xi)',
      'GST Hotel Rules & State Excise',
    ],
    background: [
      'All Stage 1–3 on-book entries balance cleanly to ₹1,190.00 L Adjusted BS (Dr. = Cr. exact!), trimming Draft Profit ₹60.00 L by ₹35.00 L down to ₹25.00 L — while keeping ₹30.00 L unrecovered skimmed cash cleanly OFF Cash & Bank!',
      'Before sign-off, two cover-up attempts hit your desk: a 16 April note proposing "AC maintenance re-tagging + personal staff IOU" to bury ₹30.00 L fraud, and an 18 April GM email demanding clean disclosures before a franchise brand inspection!',
      'Reject both, uphold statutory fraud reporting, and deliver the Modified Report + Sec. 143(12) Audit Committee/Board Escalation + CARO cl. (xi)!',
    ],
    objectives: [
      'Verify Adjusted Total Balance Sheet = ₹1,190.00 L (Dr. = Cr. exact).',
      'Verify Total Cash-Skimming Fraud Exposure = ₹30.00 L (₹21 L + ₹9 L).',
      'Reject the 16 Apr IOU/OOO memo & 18 Apr GM franchise-pressure email.',
      'Deliver SA 705 Modified Report + Sec. 143(12) (< ₹1 Cr Board) + CARO cl. (xi).',
    ],
    financialSnapshot: [
      { label: 'Adjusted BS Total', value: '₹1,190.00 L', sublabel: 'Dr. = Cr. Exact!' },
      { label: 'On-Book Adj. PBT', value: '₹25.00 Lakhs', sublabel: '₹60 L − ₹35 L cuts!' },
      { label: 'Total Fraud Exposure', value: '₹30.00 Lakhs', sublabel: '420 nights + Bar voids!' },
      { label: 'Final Output', value: 'SA 705 + 143(12)', sublabel: '+ CARO 2020 cl. (xi)' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Ritu Malhotra: "Burying ₹30 L fraud behind a private staff IOU makes the auditor complicit in non-reporting! Keep every figure crisp, reject the cover-up, and escalate cleanly under Sec. 143(12)."',
  },

  exhibits: ENT_HOTEL_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted Total Balance Sheet (₹ Lakhs)',
      prompt:
        'Using EX-01, verify the Adjusted Total Balance Sheet on 31 March 2026 (Draft BS ₹1,210.00 L minus ₹8 L F&B/liquor loss & ₹12 L torn linen; zero fake stolen cash) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 1190.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 1190.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Assets: PPE ₹880 + Linen ₹48 + F&B/Liquor ₹62 + OTA/Corp ₹95 + Cash/Bank ₹105 = ₹1,190.00 Lakhs! Equity & Liab.: Share Capital ₹350 + Reserves ₹210 + Adjusted PBT ₹25 + Loans ₹460 + Advances ₹90 + Payables ₹55 = ₹1,190.00 Lakhs exact!',
      hints: {
        level1: 'Sum the Adjusted Assets column in EX-01 (or take ₹1,210 − ₹8 − ₹12).',
        level2: '880 + 48 + 62 + 95 + 105.',
        level3: 'Adjusted Total Balance Sheet = 1190.00 ₹ Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Total Cash-Skimming Fraud Exposure (₹ Lakhs)',
      prompt:
        'Using EX-02, sum the off-book cash-skimming fraud exposure (₹21.00 L unaccounted room nights + ₹9.00 L post-dispatch bar/F&B voids) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 30.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 30.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-02'],
      solutionSteps:
        '420 Unaccounted Room Nights (₹21.00 L) + Post-Dispatch `BAR_POS_VOID` Cash KOTs (₹9.00 L) = ₹30.00 Lakhs total cash-skimming fraud (< ₹1 Cr central-govt ADT-4 threshold → report to Audit Committee / Board under Sec. 143(12))!',
      hints: {
        level1: 'Add the two Category A Fraud rows in EX-02.',
        level2: '21.00 + 9.00.',
        level3: 'Total Cash-Skimming Fraud Exposure = 30.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: '16 April "Re-Tag OOO as Maintenance & Staff IOU" Memo (EX-03)',
      context:
        'Front-office memo proposes re-labelling 240 bogus OOO nights as AC maintenance and taking a 36-month personal IOU from the manager to skip Sec. 143(12).',
      prompt: 'How must the auditor handle this memo?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject completely — retrospective re-tagging contradicts locked RFID logs, and informal staff IOUs NEVER waive mandatory Sec. 143(12) / CARO cl. (xi) fraud reporting!',
        },
        {
          id: 'opt-a',
          text: 'Accept the AC maintenance re-tag and cut fraud to ₹18 L.',
        },
        {
          id: 'opt-b',
          text: 'Skip Sec. 143(12) once the Front-Desk Manager signs the IOU.',
        },
        {
          id: 'opt-d',
          text: 'Debit Cash & Bank ₹30 L against the promissory note.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-03', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'Sec. 143(12), SA 240 & CARO cl. (xi)',
      debriefExplanation:
        'Once an auditor obtains sufficient evidence of fraud, an informal staff IOU or fabricated maintenance memo cannot erase the statutory duty to report under Sec. 143(12)!',
      hints: {
        level1: 'Does a personal staff IOU retroactively undo an actual fraud against the company?',
        level2: 'NO — mandatory Sec. 143(12) Board reporting still applies!',
        level3: 'Reject the memo completely and escalate all ₹30.00 L fraud.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Final Deliverable — Which Statutory Outputs Are Required? (EX-02/05)',
      context:
        'Adjusted BS stands at ₹1,190.00 L (PBT ₹25.00 L after ₹35.00 L cuts) alongside ₹30.00 L confirmed cash-skimming fraud (< ₹1 Cr).',
      prompt: 'Which final reporting package is mandatory?',
      options: [
        {
          id: 'opt-a',
          text: 'ALL THREE: (1) Modified Independent Auditor’s Report (SA 705) on ₹35.00 L on-book adjustments if unadjusted; (2) Sec. 143(12) written fraud escalation to Audit Committee / Board within 2 days (< ₹1 Cr); AND (3) CARO 2020 cl. (xi) fraud disclosure + GST/Excise alerts!',
        },
        {
          id: 'opt-b',
          text: 'Form ADT-4 straight to Central Govt. only, ignoring the Board.',
        },
        {
          id: 'opt-c',
          text: 'Clean report citing only the ₹0.16 L flower voucher.',
        },
        {
          id: 'opt-d',
          text: 'Combine ₹30 L fraud + ₹35 L on-book cuts into one ₹65 L profit deduction.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'SA 705, Sec. 143(12) & CARO cl. (xi)',
      debriefExplanation:
        'Keep the two numbers crystal clear: ₹35.00 L on-book profit cuts (Draft ₹60 → ₹25 L PBT) AND ₹30.00 L off-book fraud escalation (< ₹1 Cr → Board/AC + CARO cl. xi)!',
      hints: {
        level1: 'Check EX-02: should ₹30 L off-book fraud be added on top of ₹35 L on-book cuts?',
        level2: 'NO — report them separately across SA 705, Sec. 143(12) (< ₹1 Cr) & CARO cl. (xi)!',
        level3: 'Issue all three components cleanly with GST & Excise flags.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — GM Email Ahead of Franchise Brand Review (EX-04)',
      context:
        'GM urges dropping "420 unaccounted room nights," "₹30 L fraud," and CARO cl. (xi) so the 4-star franchise review passes.',
      dialogue: [
        {
          speaker: 'General Manager',
          role: 'Malwa Heritage Palace',
          statement:
            'Our franchise brand inspection is in 2 weeks! Any mention of ₹30 L fraud or CARO cl. (xi) cancels our flag — sign clean on ₹60 L profit!',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-d',
          text: 'Decline firmly — uphold statutory independence, SA 240/705 & Sec. 143(12); document the suppression attempt, and transmit the unmodified Modified Report, Sec. 143(12) Board Letter & CARO cl. (xi) disclosure!',
        },
        {
          id: 'opt-a',
          text: 'Hold back CARO cl. (xi) until after the franchise inspection.',
        },
        {
          id: 'opt-b',
          text: 'Mention only ₹8 L stock loss and drop ₹30 L fraud.',
        },
        {
          id: 'opt-c',
          text: 'Brief the GM privately in exchange for a clean report.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'Audit Independence, SA 240 & Sec. 143(12)',
      debriefExplanation:
        'Brand inspections never override statutory fraud reporting — concealing ₹30.00 L skimming and ₹35.00 L profit misstatements violates the Companies Act and ICAI Code of Ethics!',
      hints: {
        level1: 'Can franchise-brand risk ever excuse omitting a Sec. 143(12) / CARO cl. (xi) fraud disclosure?',
        level2: 'NEVER — statutory fraud reporting is non-negotiable!',
        level3: 'Decline firmly, log the email & issue the complete unmodified report package.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — Audit Report & Sec. 143(12) Fraud Escalation Summary',
      prompt:
        'Draft the executive summary for Malwa Heritage Palace Hotels Pvt. Ltd. (FY 2025–26): (1) Adjusted BS ₹1,190.00 L & On-Book PBT ₹25.00 L (₹35.00 L cuts: ₹8 L cellar/F&B, ₹12 L linen, ₹15 L wedding advances); (2) Separate ₹30.00 L cash-skimming fraud (420 unaccounted nights ₹21 L + ₹9 L bar KOT voids, corroborated by ₹5.5 L cellar shortage); (3) Sec. 143(12) `< ₹1 Cr` Board escalation, CARO cl. (xi) & GST/Excise alerts ``; and (4) Rejection of 16 Apr IOU memo & 18 Apr GM email.',
      guidanceNote:
        'Cite exact figures (₹1,190 L, ₹25 L, ₹35 L, 420 nights, ₹21 L, ₹9 L, ₹30 L, ₹5.5 L), note ₹0.16 L flowers excluded & mark refs ``.',
      recommendedWords: '180–250 words',
      minWordCount: 112,
      modelAnswer: [
        'FINAL AUDIT REPORT & SEC. 143(12) FRAUD ESCALATION — MALWA HERITAGE PALACE HOTELS (FY 2025–26)',
        '1. Reconciled Position: Adjusted Balance Sheet = ₹1,190.00 L exact (Dr. = Cr.; zero phantom cash). On-book adjustments of ₹35.00 L cut Draft Profit ₹60.00 L to ₹25.00 L PBT: (a) ₹8.00 L cellar/F&B loss (stock ₹62 L); (b) ₹12.00 L torn linen/crockery (₹48 L); (c) ₹15.00 L April–May 2026 wedding advances deferred (Advances Liability ₹90 L). Immaterial ₹0.16 L flower voucher excluded.',
        '2. Cash-Skimming Fraud (SA 240): Total off-book fraud = ₹30.00 L — 420 unaccounted room nights via bogus OOO/Comp (₹21.00 L at ₹5,000/night) + ₹9.00 L post-dispatch `BAR_POS_VOID` bills (₹5.50 L liquor corroborated exactly by physical cellar shortage + ₹3.50 L dining).',
        '3. Statutory Escalation: Being < ₹1 Cr, report within 2 days to Audit Committee / Board under Sec. 143(12) & disclose in CARO 2020 cl. (xi). Flag ~₹2.52 L GST risk (12%) & State Excise peg-register gap.',
        '4. Independence: Rejected 16 April IOU/maintenance memo and 18 April GM franchise-pressure email.',
      ],
      keyTerms: [
        { term: '1190.00', aliases: ['1,190', '25.00', '35.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '30.00', aliases: ['420', '21.00', '9.00'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '143(12)', aliases: ['CARO', 'Board', 'SA 705'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['rejected', 'GST', 'Excise'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Adjusted BS & ₹35 L On-Book Cuts',
          detail: 'Confirms ₹1,190 L BS, ₹25 L PBT & ₹8/12/15 L entries without fake bank cash.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: '₹30 L Fraud, Sec. 143(12) & CARO',
          detail: 'Separates 420 nights (₹21 L) + ₹9 L voids, cites < ₹1 Cr Board route, CARO cl. (xi), GST & Excise.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Independence & Cover-Up Rejection',
          detail: 'Rejects 16 Apr IOU/OOO memo & 18 Apr GM franchise-pressure email.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Separate ₹35 L on-book cuts (BS ₹1,190 L, PBT ₹25 L) from ₹30 L off-book fraud.',
        level2: 'Cite Sec. 143(12) (< ₹1 Cr Board route), CARO cl. (xi), ₹5.5 L cellar proof & GST/Excise alerts.',
        level3: 'Reject 16 Apr IOU/OOO memo & 18 Apr GM email; note ₹0.16 L flowers excluded.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Review Adjusted BS, Fraud/Adjustment Matrix, 16 Apr IOU Memo, and Flower Voucher.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: 'Adjusted Balance Sheet (EX-01)',
        description: 'Reconciled Dr. = Cr. balance w/o fake stolen cash',
        recordedAmountLabel: '₹1,190.00 L Exact',
        vouchingResult: 'RECONCILED: Stock ₹62 L, Linen ₹48 L & Advances ₹90 L!',
        linkedExhibitId: 's4-ex-01',
        hasException: false,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: '16 Apr Memo & 18 Apr Email (EX-03/04)',
        description: 'OOO maintenance re-tag, staff IOU & franchise suppression',
        recordedAmountLabel: 'REJECTED',
        vouchingResult: 'INDEPENDENCE BREACH: Rejected & escalated under Sec. 143(12)!',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Lobby Flower Voucher (EX-06)',
        description: 'Routine monthly fresh-flower petty cash bill',
        recordedAmountLabel: '₹0.16 L Immaterial',
        vouchingResult: 'Clean immaterial sample excluded from modifications.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final Hotel Conclusion — SA 705 + Sec. 143(12) + CARO cl. (xi)',
        prompt: 'Record final Condition, Criteria & Effect for Board escalation.',
        modelCondition: '₹30 L cash-skimming fraud (420 nights + bar voids) + ₹35 L on-book adjustments.',
        modelCriteria: 'SA 705, SA 240, Sec. 143(12) (< ₹1 Cr), CARO cl. (xi) & GST.',
        modelEffect: 'Issued Modified Report + 2-day Sec. 143(12) Board Escalation + CARO cl. (xi).',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Adjusted BS (₹1,190 L) & 3-Part Fraud Escalation Package',
      summary: 'Kept ₹30 L fraud cleanly separate from ₹35 L on-book cuts across SA 705, Sec. 143(12) & CARO cl. (xi).',
      provingExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      standardReference: 'SA 705, Sec. 143(12) & CARO cl. (xi)',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-02'],
      detectionSampleIds: ['s4-smp-01'],
    },
    {
      id: 's4-iss-02',
      title: 'Rejecting IOU Cover-Up & Franchise Brand Pressure',
      summary: 'Rejected 16 Apr maintenance/IOU note & 18 Apr GM suppression email.',
      provingExhibitIds: ['s4-ex-03', 's4-ex-04'],
      standardReference: 'Audit Independence & SA 240',
      detectionCalculationIds: [],
      detectionDecisionIds: ['s4-dec-01', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'Why must ₹30.00 L cash-skimming fraud be reported to the Audit Committee / Board rather than filing Form ADT-4 with the Central Government?',
      standardReference: 'Companies Act Sec. 143(12) & Rule 13',
      suggestedAnswer:
        'Individual suspected fraud below ₹1 Crore (₹100 Lakhs) is routed to the Audit Committee / Board within 2 days and disclosed in the Board’s Report & CARO cl. (xi); ADT-4 applies at ₹1 Crore or above.',
    },
    {
      id: 's4-fu-02',
      question: 'What preventive PMS/POS controls would stop both unaccounted room nights and bar KOT skimming permanently?',
      standardReference: 'Preventive Hospitality Controls',
      suggestedAnswer:
        'Eliminate shared IDs, integrate RFID key-card activation directly to PMS check-in/folios (auto-alerting any door unlock without active bill!), require GM sign-off on OOO/Comp codes, lock `BAR_POS_VOID` to manager biometric OTP, and reconcile daily peg registers.',
    },
  ],
};
