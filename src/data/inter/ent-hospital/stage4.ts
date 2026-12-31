import type { InterCaseDefinition } from '../types';
import { ENT_HOSPITAL_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_HOSPITAL_STAGE_4: InterCaseDefinition = {
  id: 'ent-hospital-stage-4',
  clientId: 'ent-hospital',
  caseCode: 'ENT-HOSP-S4',
  mode: 'inter',
  title: 'Stage 4: Billing-After-Discharge Finding & Final Report',
  subtitle:
    'FINAL DELIVERABLE: Adjusted BS ₹1,306.00 L · ₹82.00 L Cuts · Modified Report (SA 705) + SA 265 Internal Control Letter!',
  auditType:
    'Hospital Complete Audit (Stage 4 of 4) — 120-Bed Private Multispeciality Hospital (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Final Hospital Report & SA 265 IC Letter',
      penaltyPoints: 3,
      summary:
        'A hospital audit closes cleanly ONLY when every billing, pharmacy, TPA, PPE, and doctor-fee adjustment reconciles, retrospective addenda are rejected, accreditation pressure is resisted, and BOTH the Audit Report and SA 265 Internal Control Letter go out!',
      keyPoints: [
        'Adjusted BS (EX-01): Assets (gross of ₹24 L TPA prov.) = ₹905 + ₹79 + ₹192 + ₹130 = ₹1,306.00 L exact (Dr. = Cr.)!',
        'Total Profit Cuts (EX-02): ₹18 + ₹11 + ₹24 + ₹15 + ₹14 = ₹82.00 L (Draft ₹120 → Adjusted PBT ₹38.00 L)!',
        'Deliverable (EX-03/04/05): Reject 15 Apr addendum & NABH/TPA pressure email — issue SA 705 Modified Report + Formal SA 265 IC Letter!',
      ],
      references: [
        'SA 705 (Modified Opinion) & SA 265 (Internal Control Letter)',
        'Clinical Establishments Act, GST & Sec. 194J TDS',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the immaterial ₹0.22 L cafeteria bill (EX-06). Focus on EX-01, EX-02, EX-03, EX-04, and EX-05.',
        level2: 'Verify ₹1,306 L BS, ₹82 L profit cuts, 15 Apr addendum, and Medical Director pressure email!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum Adjusted Assets in EX-01 (or subtract ₹18 + ₹11 + ₹15 = ₹44 L from Draft BS ₹1,350.00 L).',
        level2: '905 + 79 + 192 + 130 (same as 1350 − 44).',
        level3: 'Adjusted Total Balance Sheet = 1306.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Sum all five profit adjustments in EX-02 (₹18 + ₹11 + ₹24 + ₹15 + ₹14).',
        level2: '18 + 11 + 24 + 15 + 14 (same as Draft ₹120 − Adjusted ₹38).',
        level3: 'Total Profit Adjustments = 82.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Should an auditor hide billing-after-discharge & expired ICU vials from a formal IC Letter to protect NABH/TPA renewal?',
        level2: 'NO — patient safety, insurer integrity & SA 265 require transparent written reporting!',
        level3: 'Reject EX-03 & EX-04; issue the full SA 705 Modified Report + SA 265 Internal Control Letter!',
      },
      'written-report': {
        level1: 'Cite ₹1,306 L BS, ₹38 L PBT (₹82 L cuts), and all 5 adjustments incl. ₹18 L billing after discharge.',
        level2: 'List concrete SA 265 IC fixes: retire BILL_ADMIN, pharmacy expiry lock, TPA tracking, AS 10 gate & Sec. 194J TDS.',
        level3: 'Explicitly reject 15 Apr addendum & NABH/TPA suppression email; mark laws.',
      },
    },
  },

  briefing: {
    clientName: 'Narmada Multispeciality Hospital Pvt. Ltd.',
    entityProfile: 'Stage 4 — Final Billing-After-Discharge Finding, Report & IC Letter (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: Final Sign-Off & Internal Control Letter',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 705 (Modified Opinion) & SA 265 (Internal Control)',
      'AS 9, AS 2, AS 10 & AS 29',
      'Clinical Establishments Act, GST & Sec. 194J',
    ],
    background: [
      'Every Stage 1–3 entry locks cleanly into the ₹1,306.00 L Adjusted Balance Sheet (Dr. = Cr. exact!), trimming Draft Profit ₹120.00 L by ₹82.00 L down to ₹38.00 L PBT.',
      'Before sign-off, two obstacles arrive: a 15 April retroactive memo trying to bless ₹18.00 L billing-after-discharge charges as "verbal ICU orders," and a 17 April Medical Director email pressing you to drop the Internal Control Letter ahead of NABH & TPA renewals!',
      'Stand firm, reject both, and issue the complete SA 705 Modified Audit Report + Formal SA 265 Internal Control Letter.',
    ],
    objectives: [
      'Verify Adjusted Total Balance Sheet = ₹1,306.00 L (gross of ₹24 L TPA provision).',
      'Verify Total Profit Adjustments = ₹82.00 L (Draft ₹120 → Adjusted PBT ₹38.00 L).',
      'Reject the 15 Apr verbal-order addendum & 17 Apr NABH/TPA pressure email.',
      'Deliver the SA 705 Modified Report + Formal SA 265 Internal Control Letter.',
    ],
    financialSnapshot: [
      { label: 'Adjusted BS Total', value: '₹1,306.00 L', sublabel: 'Dr. = Cr. Exact!' },
      { label: 'Total Profit Cuts', value: '₹82.00 Lakhs', sublabel: '₹120 L Draft → ₹38 L PBT' },
      { label: 'Core Twist Finding', value: '₹18.00 Lakhs', sublabel: 'Billing After Discharge!' },
      { label: 'Final Output', value: 'SA 705 + SA 265', sublabel: 'Report + Formal IC Letter' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Siddharth Joshi: "Hiding post-discharge billing and expired ICU vials behind a clean report risks patient safety and insurer fraud exposure. Deliver both documents completely unmodified."',
  },

  exhibits: ENT_HOSPITAL_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted Total Balance Sheet — Gross of TPA Provision (₹ Lakhs)',
      prompt:
        'Using EX-01, verify the Adjusted Total Balance Sheet on 31 March 2026 (Assets gross of ₹24.00 L TPA provision: Draft ₹1,350.00 L minus ₹18 L − ₹11 L − ₹15 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 1306.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 1306.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Assets: Net PPE ₹905.00 L + Pharmacy Stock ₹79.00 L + TPA Receivables ₹192.00 L + Cash & Bank ₹130.00 L = ₹1,306.00 Lakhs! Equity & Liab.: Share Capital ₹400 + Reserves ₹260 + Adjusted PBT ₹38 + Loans ₹480 + Payables/Adv. ₹90 + Accrued Doctors ₹14 + TPA Prov. ₹24 = ₹1,306.00 Lakhs exact!',
      hints: {
        level1: 'Sum the Adjusted Assets column in EX-01 (or take ₹1,350 − ₹18 − ₹11 − ₹15).',
        level2: '905 + 79 + 192 + 130.',
        level3: 'Adjusted Total Balance Sheet = 1306.00 ₹ Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Total Profit Adjustments Deducted from Draft Profit (₹ Lakhs)',
      prompt:
        'Using EX-02, sum all five profit adjustments deducted from Draft Profit (₹18 L + ₹11 L + ₹24 L + ₹15 L + ₹14 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 82.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 82.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-02'],
      solutionSteps:
        'Billing After Discharge ₹18.00 L + Pharmacy Loss ₹11.00 L + Disallowed TPA ₹24.00 L + MRI Repairs/AMC ₹15.00 L + Unrecorded Doctor Fees ₹14.00 L = ₹82.00 Lakhs! (Draft ₹120.00 − ₹82.00 = ₹38.00 L Adjusted PBT.)',
      hints: {
        level1: 'Add all five P&L hits listed in EX-02.',
        level2: '18 + 11 + 24 + 15 + 14.',
        level3: 'Total Profit Adjustments = 82.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: '15 April "Verbal-Order Discharge Addendum" Memo (EX-03)',
      context:
        'Billing Head issued a post-year-end memo claiming the ₹18.00 L post-discharge charges were "genuine verbal ICU orders" awaiting TPA appeal.',
      prompt: 'How must the auditor handle this memo?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject: post-year-end notes cannot override locked Nursing Charts (AS 9/SA 240); keep ₹18 L reversal.',
        },
        {
          id: 'opt-a',
          text: 'Restore full ₹18 L revenue because the Billing Head signed the April memo.',
        },
        {
          id: 'opt-b',
          text: 'Recognise 50% (₹9.00 L) pending written replies on the insurer appeals.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify the ₹18.00 L disputed post-discharge charges into Pharmacy Sales Revenue to keep total turnover intact.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-03', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'SA 500, SA 240 & AS 9',
      debriefExplanation:
        'Contemporaneous locked clinical records ALWAYS trump retrospective internal memos claiming "verbal orders"!',
      hints: {
        level1: 'Can a post-year-end memo signed by billing override locked Nursing Discharge Charts?',
        level2: 'NO — retain the full ₹18.00 L reversal!',
        level3: 'Reject the addendum completely and preserve the SA 240 / SA 265 findings.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Final Deliverable — Audit Report + SA 265 Internal Control Letter (EX-02/05)',
      context:
        'Draft PBT of ₹120.00 L requires ₹82.00 L adjustments to ₹38.00 L alongside critical HIS, pharmacy, TPA, PPE, and TDS deficiencies.',
      prompt: 'Which final deliverable must be issued?',
      options: [
        {
          id: 'opt-a',
          text: 'BOTH: SA 705 Modified Report (₹82 L cuts; ₹38 L PBT) + written SA 265 IC Letter (HIS, expiry, TDS).',
        },
        {
          id: 'opt-b',
          text: 'Issue a Clean Audit Report without any written Internal Control Letter.',
        },
        {
          id: 'opt-c',
          text: 'Deliver an oral slide briefing in place of the written SA 265 IC Letter.',
        },
        {
          id: 'opt-d',
          text: 'Issue a brief report highlighting only the immaterial ₹0.22 L cafeteria petty-cash voucher exception.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'SA 705 & SA 265',
      debriefExplanation:
        'SA 265 specifically requires communicating significant deficiencies in internal control IN WRITING to Those Charged With Governance — alongside the SA 705 audit opinion!',
      hints: {
        level1: 'Does SA 265 allow significant IT & inventory deficiencies to be communicated purely orally?',
        level2: 'NO — written Internal Control Letter + Modified Audit Report (SA 705)!',
        level3: 'Issue BOTH the SA 705 Report and formal written SA 265 IC Letter.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Medical Director Email Ahead of NABH & TPA Renewals (EX-04)',
      context:
        'Medical Director asks you to suppress the billing-after-discharge finding and withdraw the IC Letter so NABH & TPA renewals succeed.',
      dialogue: [
        {
          speaker: 'Medical Director',
          role: 'Narmada Multispeciality Hospital',
          statement:
            'If TPAs see "billing after discharge" and "expired ICU vials" in writing, we lose empanelment! Issue a clean report on ₹120 L profit and tell us verbally.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-d',
          text: 'Decline: uphold ethics & SA 265/705 independence; log email & issue both written deliverables.',
        },
        {
          id: 'opt-a',
          text: 'Delete billing-after-discharge and pharmacy paragraphs from the IC Letter.',
        },
        {
          id: 'opt-b',
          text: 'Delay issuing the report until after the NABH accreditation inspection ends.',
        },
        {
          id: 'opt-c',
          text: 'Sign clean on ₹120 L Draft Profit in exchange for management’s promise to fix shared HIS logins next quarter.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'IESBA/ICAI Code of Ethics, SA 265 & SA 705',
      debriefExplanation:
        'Accreditation and insurer empanelment depend on honest governance — suppressing billing-after-discharge or expired ICU drugs violates public-interest ethics!',
      hints: {
        level1: 'Can an auditor hide patient-safety & billing-after-discharge flaws to help pass an accreditation visit?',
        level2: 'NEVER — written transparency under SA 265/705 is mandatory!',
        level3: 'Decline firmly, log the email & issue BOTH formal written deliverables.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — Audit Report & SA 265 Internal Control Letter Summary',
      prompt:
        'Draft the executive summary of your final report & IC Letter for Narmada Multispeciality Hospital Pvt. Ltd. (FY 2025–26): (1) Adjusted BS ₹1,306.00 L & Final PBT ₹38.00 L (₹82.00 L cuts); (2) All 5 adjustments incl. Core Twist (₹18 L billing after discharge), ₹11 L pharmacy, ₹24 L disallowed TPA, ₹15 L MRI repairs/AMC & ₹14 L doctor accruals/194J TDS; (3) Written SA 265 IC fixes (`BILL_ADMIN` retirement, discharge lock, pharmacy expiry lock); and (4) Rejection of 15 Apr addendum & NABH/TPA pressure email.',
      guidanceNote:
        'Cite exact figures (₹1,306 L, ₹38 L, ₹82 L, ₹18 L, ₹11 L, ₹24 L, ₹15 L, ₹14 L), note ₹0.22 L cafeteria excluded, and mark citations.',
      recommendedWords: '180–250 words',
      minWordCount: 117,
      modelAnswer: [
        'FINAL AUDIT REPORT & INTERNAL CONTROL LETTER — NARMADA MULTISPECIALITY HOSPITAL (FY 2025–26)',
        '1. Reconciled Position: Adjusted Balance Sheet totals ₹1,306.00 L exact (gross of ₹24 L TPA prov.; Dr. = Cr.). Five non-overlapping adjustments totalling ₹82.00 L cut Draft Profit ₹120.00 L to Final Adjusted PBT ₹38.00 L.',
        '2. SA 705 Basis for Modification: (a) ₹18.00 L billing after discharge via BILL_ADMIN (unsupported vs Nursing Charts); (b) ₹11.00 L expired drugs & ICU pilferage (stock ₹79 L; BMW disposal); (c) ₹24.00 L >180-day disallowed TPA claims (Net TPA ₹168 L); (d) ₹15.00 L MRI coil repair/AMC capitalised (Net PPE ₹905 L); (e) ₹14.00 L omitted March doctor bills with zero Sec. 194J TDS. Immaterial ₹0.22 L cafeteria voucher excluded.',
        '3. SA 265 Internal Control Letter: Retire BILL_ADMIN, enforce individual user IDs & auto-lock discharged folios to Nursing Charts, install pharmacy batch-expiry barcode locks, strengthen TPA pre-auth tracking, institute AS 10 capex gate, and automate Sec. 194J TDS.',
        '4. Independence: Rejected the 15 April verbal-order addendum and 17 April email seeking suppression ahead of NABH & TPA renewals.',
      ],
      keyTerms: [
        { term: '1306.00', aliases: ['1,306', '82.00', '38.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '18.00', aliases: ['discharge', 'BILL_ADMIN', '11.00'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '24.00', aliases: ['15.00', '14.00', '194J'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'SA 265', aliases: ['SA 705', 'rejected', 'VERIFY'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Adjusted BS & ₹82 L Cuts',
          detail: 'Confirms ₹1,306 L BS, ₹38 L PBT, and all 5 adjustments (₹18/11/24/15/14 L).',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Actionable SA 265 IC Letter Fixes',
          detail: 'Covers retiring BILL_ADMIN, discharge auto-lock, pharmacy expiry lock, TPA & 194J TDS.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Independence & Rejection of Pressure',
          detail: 'Rejects 15 Apr addendum & 17 Apr NABH/TPA suppression email.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Open with ₹1,306 L Adjusted BS, ₹38 L PBT & ₹82 L total cuts.',
        level2: 'List all 5 adjustments + concrete SA 265 IC fixes (`BILL_ADMIN`, pharmacy, 194J TDS).',
        level3: 'Reject 15 Apr addendum & 17 Apr NABH/TPA pressure email.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Review Adjusted BS, ₹82 L Adjustment Matrix, 15 Apr Addendum, and Cafeteria Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: 'Adjusted Balance Sheet (EX-01)',
        description: 'Reconciled Dr. = Cr. balance post all S1–S3 entries',
        recordedAmountLabel: '₹1,306.00 L Exact',
        vouchingResult: 'RECONCILED: Net PPE ₹905 L, Stock ₹79 L & Net TPA ₹168 L!',
        linkedExhibitId: 's4-ex-01',
        hasException: false,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: '15 Apr Memo & 17 Apr Email (EX-03/04)',
        description: 'Verbal-order addendum & NABH/TPA suppression request',
        recordedAmountLabel: 'REJECTED',
        vouchingResult: 'INDEPENDENCE BREACH: Rejected & documented in audit file!',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Staff Cafeteria Voucher (EX-06)',
        description: 'Routine night-duty refreshments imprest bill',
        recordedAmountLabel: '₹0.22 L Immaterial',
        vouchingResult: 'Clean immaterial sample excluded from modifications.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final Hospital Conclusion — SA 705 Report + SA 265 IC Letter',
        prompt: 'Record final Condition, Criteria & Effect for governance sign-off.',
        modelCondition: '₹82 L cuts (₹18 L post-discharge, ₹11 L pharmacy, ₹24 L TPA, ₹15 L PPE, ₹14 L doctor/TDS) + shared BILL_ADMIN.',
        modelCriteria: 'SA 705, SA 265, AS 9/2/10/29 & Sec. 194J TDS.',
        modelEffect: 'Issued Modified Report (SA 705) + Formal Written Internal Control Letter (SA 265).',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Adjusted BS (₹1,306 L) & SA 705 + SA 265 Deliverables',
      summary: 'Locked ₹82 L profit cuts and issued both Modified Report & written Internal Control Letter.',
      provingExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      standardReference: 'SA 705 & SA 265',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-02'],
      detectionSampleIds: ['s4-smp-01'],
    },
    {
      id: 's4-iss-02',
      title: 'Rejecting Verbal-Order Addendum & NABH/TPA Pressure',
      summary: 'Rejected 15 Apr addendum & 17 Apr suppression email threatening accreditation.',
      provingExhibitIds: ['s4-ex-03', 's4-ex-04'],
      standardReference: 'Audit Independence & Ethics',
      detectionCalculationIds: [],
      detectionDecisionIds: ['s4-dec-01', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'Why must the auditor report billing-after-discharge in writing under SA 265 even if management promises to reverse ₹18.00 L in the accounts?',
      standardReference: 'SA 265 (Written Communication)',
      suggestedAnswer:
        'Booking the journal entry fixes this year’s numbers, but it does NOT remove the underlying `BILL_ADMIN` weakness — without written remediation to TCWG, post-discharge billing can repeat next year!',
    },
    {
      id: 's4-fu-02',
      question: 'How would a hospital prevent billing after discharge structurally inside its HIS software?',
      standardReference: 'Preventive IT Application Controls',
      suggestedAnswer:
        'Retire shared IDs, auto-lock patient billing folios at the locked `NURSE_CHART` discharge timestamp, and route any post-discharge adjustment through dual Medical + Accounts sign-off with immutable audit logging.',
    },
  ],
};
