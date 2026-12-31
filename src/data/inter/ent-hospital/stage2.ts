import type { InterCaseDefinition } from '../types';
import { ENT_HOSPITAL_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_HOSPITAL_STAGE_2: InterCaseDefinition = {
  id: 'ent-hospital-stage-2',
  clientId: 'ent-hospital',
  caseCode: 'ENT-HOSP-S2',
  mode: 'inter',
  title: 'Stage 2: Patient Bills & Pharmacy Issues Vouching',
  subtitle:
    'CORE TWIST: ₹18.00 L Billing After Discharge! · ₹11.00 L Expired/Missing Pharmacy → Adj. Stock ₹79.00 L!',
  auditType:
    'Hospital Complete Audit (Stage 2 of 4) — 120-Bed Private Multispeciality Hospital (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Post-Discharge Billing & Pharmacy AS 2',
      penaltyPoints: 3,
      summary:
        'Cross-checking `BILL_ADMIN` edits against locked `NURSE_CHART` discharge timestamps exposes fictitious post-discharge billing — while physical counts reveal expired drugs and ICU shrinkage!',
      keyPoints: [
        'CORE TWIST (EX-02): ₹18.00 L added 4–14 days after discharge with zero nursing chart → Dr. IP Revenue ₹18 L / Cr. TPA Receivables ₹18 L (IP Rev ₹402 L; TPA pre-S3 ₹192 L)!',
        'Pharmacy Loss (EX-03): ₹7.50 L expired injectables + ₹3.50 L ICU pilferage = ₹11.00 L → Adjusted Stock drops ₹90 → ₹79.00 L!',
        'Running Profit pre-S3 = ₹120 − ₹18 − ₹11 = ₹91.00 L — watch Stage 3 for ₹24 L SEPARATE >180-day TPA rejections!',
      ],
      references: [
        'AS 9 (Revenue Cut-Off), SA 240 & AS 2 (Inventory NRV)',
        'Bio-Medical Waste Rules & Drugs Act',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹3.80 L OPD batch (EX-06). Focus on Post-Discharge Trace (EX-02), Pharmacy Count (EX-03), and TPA Alert (EX-04).',
        level2: 'Spot ₹18.00 L billing after discharge & ₹11.00 L pharmacy expiry/shortage (₹79 L usable)!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum the three unsupported post-discharge batches in EX-02 (₹8.50 + ₹6.00 + ₹3.50).',
        level2: '8.50 + 6.00 + 3.50.',
        level3: 'Billing-After-Discharge Overstatement = 18.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract Pharmacy Expiry & Pilferage Loss (₹11.00 L) from Book Pharmacy Stock (₹90.00 L) in EX-03.',
        level2: '90.00 − 11.00.',
        level3: 'Adjusted Pharmacy & Consumables Stock = 79.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can billing staff add ventilator days & implants 4–14 days after discharge with NO nursing chart or OT log?',
        level2: 'NO — violates AS 9 & SA 240! Insurers will reject it and revenue is fictitious.',
        level3: 'Reverse all ₹18.00 L (IP Rev & TPA) and write down ₹11.00 L pharmacy stock!',
      },
      'written-report': {
        level1: 'Cite ₹18 L post-discharge billing (IP Rev ₹420 → ₹402 L; TPA ₹210 → ₹192 L pre-S3) & ₹11 L pharmacy loss (₹90 → ₹79 L).',
        level2: 'Note running profit ₹91.00 L, clean ₹3.80 L OPD sample & bio-medical waste disposal.',
        level3: 'Carry TPA pre-S3 (₹192 L) into Stage 3’s >180-day rejection check!',
      },
    },
  },

  briefing: {
    clientName: 'Narmada Multispeciality Hospital Pvt. Ltd.',
    entityProfile: 'Stage 2 — Post-Discharge Billing Twist & Pharmacy Verification (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Billing Forensics & Inventory Count',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'AS 9 (Revenue Cut-Off) & SA 240',
      'AS 2 (Inventory) & Drugs / Bio-Medical Rules',
      'SA 501 (Inventory Physical Attendance)',
    ],
    background: [
      'Pulling `BILL_ADMIN` logs against locked Nursing Discharge Charts uncovers the core twist: 14 discharged TPA/corporate folios were re-opened 4–14 days after discharge to post ₹18.00 L of unsupported ventilator days, implants, and duplicate dressings!',
      'Meanwhile, physical pharmacy counting catches ₹7.50 L of expired injectables plus ₹3.50 L of ICU Schedule-H pilferage inside ₹90.00 L book stock — cutting stock to ₹79.00 L.',
      'Reversing ₹18.00 L + ₹11.00 L drops running profit from ₹120.00 L to ₹91.00 L before Stage 3 even touches TPA rejections, PPE repairs, or doctor accruals!',
    ],
    objectives: [
      'Quantify Billing-After-Discharge Overstatement = ₹18.00 L.',
      'Compute Adjusted Pharmacy & Consumables Stock = ₹79.00 L (₹90 − ₹11 L).',
      'Update TPA pre-Stage 3 balance = ₹192.00 L & Running Profit = ₹91.00 L.',
      'Trigger Stage 3 TPA SA 505 confirmation, MRI repair trace & doctor-fee check.',
    ],
    financialSnapshot: [
      { label: 'Post-Discharge Billing', value: '₹18.00 Lakhs', sublabel: '14 folios, 4–14 days late!' },
      { label: 'Adj. Pharmacy Stock', value: '₹79.00 Lakhs', sublabel: '₹11 L expired/missing!' },
      { label: 'TPA Pre-S3 Balance', value: '₹192.00 Lakhs', sublabel: '₹210 L − ₹18 L twist' },
      { label: 'Running Profit (S2)', value: '₹91.00 Lakhs', sublabel: 'Before S3 cuts!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Siddharth Joshi: "Brilliant detective work linking `BILL_ADMIN` straight to the locked nursing charts! Keep ₹18 L crystal clear from Stage 3’s ₹24 L >180-day TPA rejections — zero double-counting!"',
  },

  exhibits: ENT_HOSPITAL_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Billing-After-Discharge Revenue Overstatement (₹ Lakhs)',
      prompt:
        'Using EX-02, sum the three unsupported post-discharge batches posted via `BILL_ADMIN` (ICU ₹8.50 L + Surgical ₹6.00 L + Package ₹3.50 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 18.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 18.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-02'],
      solutionSteps:
        'ICU Ventilator/Bed Add-ons ₹8.50 L + Surgical Implant Add-ons ₹6.00 L + Duplicate Dressing Fees ₹3.50 L = ₹18.00 Lakhs! Entry: Dr. In-Patient Revenue ₹18.00 L / Cr. TPA Receivables ₹18.00 L.',
      hints: {
        level1: 'Add the three rows in EX-02.',
        level2: '8.50 + 6.00 + 3.50.',
        level3: 'Billing-After-Discharge Overstatement = 18.00 ₹ Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Adjusted Pharmacy & Consumables Stock (₹ Lakhs)',
      prompt:
        'Using EX-03, calculate Adjusted Pharmacy & Consumables Stock after deducting ₹11.00 L expired injectables & ICU shrinkage from ₹90.00 L book stock in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 79.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 79.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-03'],
      solutionSteps:
        'Book Pharmacy Stock ₹90.00 L − Expired Injectables ₹7.50 L − ICU Pilferage/Shortage ₹3.50 L = ₹79.00 Lakhs Adjusted Usable Stock!',
      hints: {
        level1: 'Subtract ₹11.00 L total loss from ₹90.00 L book stock.',
        level2: '90.00 − 11.00.',
        level3: 'Adjusted Pharmacy Stock = 79.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: '₹18.00 L Billing-After-Discharge Add-ons — Core Twist (EX-02)',
      context:
        '14 discharged TPA/corporate folios received ₹18.00 L of extra charges 4–14 days after discharge clearance with ZERO Nursing Chart or OT support.',
      prompt: 'How must these entries be treated?',
      options: [
        {
          id: 'opt-d',
          text: 'Reverse full ₹18 L (IP Rev → ₹402 L, TPA → ₹192 L); escalate under SA 240 cut-off & SA 265 IC breach.',
        },
        {
          id: 'opt-a',
          text: 'Retain ₹18 L in revenue and wait to see whether TPAs reject claims next year.',
        },
        {
          id: 'opt-b',
          text: 'Reverse only the ₹3.50 L duplicate dressing fees while leaving other add-ons intact.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify the ₹18.00 L post-discharge charges from TPA Receivables into Patient Advances pending insurer scrutiny.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'AS 9 (Revenue Cut-Off) & SA 240',
      debriefExplanation:
        'Charges invented days after discharge with zero clinical record are NOT valid revenue — reversing both Revenue AND TPA Receivables prevents inflating profits AND debtors!',
      hints: {
        level1: 'Is there any nursing chart or OT record supporting the ₹18.00 L post-discharge charges?',
        level2: 'None — reverse full ₹18.00 L from BOTH Revenue & TPA Receivables!',
        level3: 'Dr. In-Patient Revenue ₹18 L / Cr. TPA Receivables ₹18 L.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: '₹11.00 L Expired Drugs & ICU Pilferage (EX-03)',
      context:
        'Physical count uncovers ₹7.50 L expired critical-care injectables and ₹3.50 L missing Schedule-H vials inside ₹90.00 L book stock.',
      prompt: 'What accounting & control actions are required?',
      options: [
        {
          id: 'opt-a',
          text: 'Write stock ₹90 → ₹79 L (₹11 L Loss), dispose safely & log Schedule-H gap in SA 265.',
        },
        {
          id: 'opt-b',
          text: 'Carry expired injectables at 50% cost hoping pharma suppliers accept returns.',
        },
        {
          id: 'opt-c',
          text: 'Write off only the ₹3.50 L missing vials while keeping ₹7.50 L expired drugs.',
        },
        {
          id: 'opt-d',
          text: 'Offset the entire ₹11.00 L pharmacy expiry and pilferage loss directly against Pharmacy Sales Revenue at year-end.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'AS 2 (Inventory) & Bio-Medical Waste Rules',
      debriefExplanation:
        'Expired medicines pose lethal patient-safety risk and carry ZERO net realisable value — write down immediately and enforce batch-expiry barcode locks!',
      hints: {
        level1: 'What is the NRV of expired critical-care injectables under AS 2?',
        level2: 'Zero — write off full ₹11.00 L (₹7.5 L expired + ₹3.5 L shortage) to ₹79.00 L!',
        level3: 'Write down to ₹79.00 L, mandate safe disposal & log in SA 265 IC Letter.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Admin Manager Calls Post-Discharge Edits "Late Ward Entry"',
      context:
        'Admin Manager claims doctors forgot to tick ventilator days before discharge and the ₹18 L entries are "just late typing."',
      dialogue: [
        {
          speaker: 'Admin Manager',
          role: 'In-Patient Billing',
          statement:
            'Busy ICUs forget entries during discharge! Billing added those ₹18 L lines a week later — please leave them in Revenue until the TPAs reply.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject: locked `NURSE_CHART` shows no clinical orders; reverse ₹18 L & escalate to SA 265/705.',
        },
        {
          id: 'opt-a',
          text: 'Accept the oral late-typing explanation since ICU wards remain busy at night.',
        },
        {
          id: 'opt-b',
          text: 'Leave ₹18.00 L inside Revenue pending an informal phone check with one doctor.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify the ₹18.00 L unsupported post-discharge add-ons from In-Patient Revenue into Pharmacy & OPD Sales.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'SA 500, SA 240 & AS 9',
      debriefExplanation:
        'Locked clinical charts outrank after-the-fact billing edits every time — oral claims of "late typing" cannot validate ₹18.00 L of unsupported charges!',
      hints: {
        level1: 'What independent source proves whether a ventilator or implant was actually used?',
        level2: 'The locked `NURSE_CHART` & OT log — both show ZERO matching orders!',
        level3: 'Reject oral excuse, reverse all ₹18.00 L & flag in SA 265 IC Letter.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Working Paper — ₹18 L Billing After Discharge & ₹79 L Pharmacy',
      prompt:
        'Document Stage 2 findings: (1) ₹18.00 L billing-after-discharge edits (14 folios via `BILL_ADMIN`, 4–14 days late, zero nursing chart) reversed from IP Revenue (₹420 → ₹402 L) & TPA Receivables (₹210 → ₹192 L pre-S3); (2) ₹11.00 L pharmacy expiry & ICU pilferage → Stock ₹79.00 L; (3) Running profit ₹91.00 L; and (4) Clean ₹3.80 L OPD batch + Stage 3 TPA trigger.',
      guidanceNote:
        'Cite exact figures (₹18 L, ₹402 L, ₹192 L, ₹11 L, ₹79 L, ₹91 L, ₹3.80 L) and mark Bio-Medical Waste ``.',
      recommendedWords: '140–210 words',
      minWordCount: 98,
      modelAnswer: [
        'STAGE 2 WORKING PAPER — POST-DISCHARGE BILLING & PHARMACY AUDIT',
        '1. Core Twist — Billing After Discharge (EX-02): Reconciling `BILL_ADMIN` logs to locked `NURSE_CHART` records exposed ₹18.00 L (ICU ₹8.5 L, surgical ₹6 L, dressings ₹3.5 L) posted 4–14 days after discharge with zero clinical support. Reversed: Dr. IP Revenue ₹18.00 L / Cr. TPA Receivables ₹18.00 L (IP Rev → ₹402 L; TPA pre-S3 → ₹192 L).',
        '2. Pharmacy Write-Down (EX-03): Physical count caught ₹7.50 L expired injectables + ₹3.50 L missing Schedule-H ICU vials = ₹11.00 L loss. Adjusted Stock drops ₹90 → ₹79.00 L; mandate Bio-Medical Waste disposal & expiry-lock controls.',
        '3. Running Profit & Clean Sample: Running profit = ₹120 − ₹18 − ₹11 = ₹91.00 L. Clean comparator: ₹3.80 L OPD cash/pharmacy receipts verified.',
        '4. Stage 3 Carry-Over: Confirm ₹192 L TPA balance for separate >180-day disallowed claims, vouch MRI PPE repairs, and check March doctor accruals & Sec. 194J TDS!',
      ],
      keyTerms: [
        { term: '18.00', aliases: ['402.00', '192.00', 'discharge'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '79.00', aliases: ['11.00', '7.50', 'expired'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '91.00', aliases: ['3.80', 'OPD', 'TPA'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['BILL_ADMIN', 'AS 2', 'AS 9'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Billing-After-Discharge Reversal',
          detail: 'Reverses ₹18 L from BOTH IP Revenue (₹402 L) & TPA Receivables (₹192 L).',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Pharmacy Write-Down & Running Profit',
          detail: 'Writes stock down to ₹79 L (−₹11 L) & shows ₹91 L running profit.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Clean Sample & Stage 3 Trigger',
          detail: 'Notes clean ₹3.80 L OPD batch & triggers Stage 3 TPA/PPE/doctor tests.',
          maxPoints: 2,
        },
      ],
      hints: {
        level1: 'Cite ₹18 L post-discharge reversal (IP Rev ₹402 L, TPA ₹192 L pre-S3).',
        level2: 'Include ₹11 L pharmacy loss (stock ₹79 L) & running profit ₹91 L.',
        level3: 'Mention clean ₹3.80 L OPD batch & trigger Stage 3 >180-day TPA confirmation.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Post-Discharge Folios, Physical Pharmacy Count, and OPD Cash Batch.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Post-Discharge Folios (EX-02)',
        description: '14 discharged TPA folios edited 4–14 days later via BILL_ADMIN',
        recordedAmountLabel: '₹18.00 L Fake',
        vouchingResult: 'CORE TWIST: Zero nursing/OT chart match — reverse IP Rev & TPA!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'Pharmacy Stock-Take (EX-03)',
        description: 'Central Pharmacy & ICU crash-cart physical count',
        recordedAmountLabel: '₹11.00 L Loss',
        vouchingResult: 'AS 2 BREACH: ₹7.5 L expired + ₹3.5 L missing → stock ₹79.00 L!',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'OPD Cash Batch (EX-06)',
        description: '140 walk-in consultations & retail pharmacy bills',
        recordedAmountLabel: '₹3.80 L Valid',
        vouchingResult: 'Clean comparator: Prescriptions & bank deposit verified.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — ₹18 L Post-Discharge Billing & ₹11 L Pharmacy Loss',
        prompt: 'Record Condition, Criteria & Effect carrying into Stage 3.',
        modelCondition: '₹18 L added 4–14 days post-discharge via BILL_ADMIN; ₹11 L expired/missing drugs.',
        modelCriteria: 'AS 9 Revenue Cut-Off, SA 240, AS 2 & Bio-Medical Rules.',
        modelEffect: 'Running profit ₹120 → ₹91 L; TPA pre-S3 ₹192 L; Stock ₹79 L → Stage 3!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: 'Core Twist: ₹18.00 L Billing After Discharge',
      summary: 'Cross-checked BILL_ADMIN edits to locked nursing charts, reversing ₹18 L from Revenue & TPA.',
      provingExhibitIds: ['s2-ex-02', 's2-ex-05'],
      standardReference: 'AS 9 & SA 240',
      detectionCalculationIds: ['s2-calc-01'],
      detectionDecisionIds: ['s2-dec-01', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: '₹11.00 L Expired Drugs & ICU Pilferage',
      summary: 'Wrote pharmacy stock down ₹90 → ₹79 L and flagged missing batch-expiry lock.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-04'],
      standardReference: 'AS 2 & Bio-Medical Waste Rules',
      detectionCalculationIds: ['s2-calc-02'],
      detectionDecisionIds: ['s2-dec-02'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Why must reversing ₹18.00 L of post-discharge billing reduce BOTH Revenue AND TPA Receivables?',
      standardReference: 'Double-Entry & AS 9',
      suggestedAnswer:
        'Each fictitious folio edit originally debited TPA Receivables and credited In-Patient Revenue; reversing the entry clears both overstated debtors and overstated current-year income.',
    },
    {
      id: 's2-fu-02',
      question: 'How does Schedule-H / ICU pharmacy pilferage create legal risk beyond the ₹3.50 L financial loss?',
      standardReference: 'Drugs & Cosmetics Act, 1940',
      suggestedAnswer:
        'Unaccounted controlled/prescription vials violate statutory pharmacy dispensing records, triggering licensing penalties and patient-safety liability under the Drugs & Cosmetics Act.',
    },
  ],
};
