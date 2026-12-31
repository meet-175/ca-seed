import type { InterCaseDefinition } from '../types';
import { ENT_HOSPITAL_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_HOSPITAL_STAGE_1: InterCaseDefinition = {
  id: 'ent-hospital-stage-1',
  clientId: 'ent-hospital',
  caseCode: 'ENT-HOSP-S1',
  mode: 'inter',
  title: 'Stage 1: Registration, HIS Controls & Risk Assessment',
  subtitle:
    'Narmada Multispeciality Hospital · Draft Profit ₹120.00 L · Assets ₹1,350.00 L · Shared `BILL_ADMIN` Defect!',
  auditType:
    'Hospital Complete Audit (Stage 1 of 4) — 120-Bed Private Multispeciality Hospital (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Hospital IT Controls & Revenue Cut-Off',
      penaltyPoints: 3,
      summary:
        'In a hospital audit, the Hospital Information System (HIS) controls patient revenue integrity! Shared generic admin logins allowing edits AFTER patient discharge create extreme revenue-inflation & TPA fraud risk.',
      keyPoints: [
        'Draft TB (EX-02): Income ₹570 L (₹420 IP + ₹150 Pharm/OPD) − Expenses ₹450 L = Draft Profit ₹120.00 L!',
        'Draft Assets (EX-02): PPE ₹920 + Pharm. ₹90 + TPA ₹210 + Cash/Bank ₹130 = ₹1,350.00 L!',
        'Hidden Issue 1 (EX-03): Shared `BILL_ADMIN` login re-opens discharged patient folios with ZERO audit trail — launching Stage 2’s billing-after-discharge investigation!',
      ],
      references: [
        'Clinical Establishments Act & Companies Act 2013',
        'AS 9 (Revenue Cut-Off) & SA 265 (IT Control Deficiencies)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹2.10 L laundry invoice (EX-06). Focus on Draft TB (EX-02), HIS Access Log (EX-03), and Walk-Through Notes (EX-04).',
        level2: 'Spot shared `BILL_ADMIN` post-discharge edit rights + pharmacy expiry, MRI capex & doctor-fee clues!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract Draft Expenses (₹215 + ₹165 + ₹70 = ₹450.00 L) from Draft Income (₹420 + ₹150 = ₹570.00 L) in EX-02.',
        level2: '570.00 − 450.00.',
        level3: 'Draft Profit Before Adjustments = 120.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Sum the four asset lines in EX-02 (Net PPE + Pharmacy Stock + TPA Receivables + Cash/Bank).',
        level2: '920.00 + 90.00 + 210.00 + 130.00.',
        level3: 'Draft Total Balance Sheet Assets = 1350.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a hospital allow 3 billing staff to share one `BILL_ADMIN` ID that edits discharged bills with zero audit trail?',
        level2: 'NO — it breaks segregation of duties, non-repudiation, and SA 240 revenue cut-off integrity!',
        level3: 'Rate it a CRITICAL IT control deficiency for the SA 265 Internal Control Letter & test post-discharge edits in Stage 2!',
      },
      'written-report': {
        level1: 'Cite ₹1,800 L TB, ₹120 L Draft Profit, ₹1,350 L Draft Assets, and the shared `BILL_ADMIN` defect.',
        level2: 'Mention pharmacy expiry, MRI repairs-in-PPE, unpaid March doctor fees & clean ₹2.10 L laundry.',
        level3: 'Set Stage 2–3 substantive audit plan & mark CEA/GST/194J citations.',
      },
    },
  },

  briefing: {
    clientName: 'Narmada Multispeciality Hospital Pvt. Ltd.',
    entityProfile: 'Stage 1 — Registration, HIS Billing Controls & Risk Notes (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Planning & IT Walkthrough',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Clinical Establishments Act & State Rules',
      'GST Room-Rent Rules & Sec. 194J TDS',
      'AS 9, SA 265 (Controls) & SA 315 (Risk)',
    ],
    background: [
      'You are leading the FY 2025–26 audit of Narmada Multispeciality Hospital Pvt. Ltd. (120 beds), showing ₹120.00 L Draft Profit on ₹1,800.00 L Trial Balance totals.',
      'During your Stage 1 IT walk-through, one glaring flaw jumps off the screen: four people share a single `BILL_ADMIN` login with unrestricted authority to re-open DISCHARGED patient folios and post extra charges days later — with NO audit log!',
      'Document this critical IT weakness alongside pharmacy expiry, MRI repair-in-PPE, and unpaid March doctor-fee clues to drive Stage 2.',
    ],
    objectives: [
      'Compute Draft Profit Before Adjustments = ₹120.00 L (₹570 − ₹450 L).',
      'Compute Draft Total Balance Sheet Assets = ₹1,350.00 L.',
      'Flag the critical shared `BILL_ADMIN` post-discharge editing defect (Hidden Issue 1).',
      'Scope Stage 2 (post-discharge bills & pharmacy) and Stage 3 (TPA, PPE & doctors).',
    ],
    financialSnapshot: [
      { label: 'Draft Trial Balance', value: '₹1,800.00 L', sublabel: 'Dr. = Cr. Exact' },
      { label: 'Draft Profit (PBT)', value: '₹120.00 Lakhs', sublabel: 'Before S2–S3 cuts!' },
      { label: 'Draft BS Assets', value: '₹1,350.00 L', sublabel: 'PPE ₹920 + TPA ₹210...' },
      { label: 'HIS Access Risk', value: 'CRITICAL', sublabel: 'Shared BILL_ADMIN ID!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Siddharth Joshi: "Never trust hospital revenue until you test who can re-open a discharged file! That `BILL_ADMIN` log is your smoking gun — follow every edit into Stage 2."',
  },

  exhibits: ENT_HOSPITAL_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft Profit Before Adjustments (₹ Lakhs)',
      prompt:
        'Using EX-02, compute Draft Profit Before Adjustments (Draft Revenue ₹570.00 L minus Draft Expenses ₹450.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 120.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 120.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Income = ₹420.00 L (In-Patient) + ₹150.00 L (Pharmacy/OPD) = ₹570.00 L. Draft Expenses = ₹215.00 L (Doctors) + ₹165.00 L (Staff/OpEx) + ₹70.00 L (Pharm. Cons.) = ₹450.00 L. Draft Profit = ₹570.00 − ₹450.00 = ₹120.00 Lakhs!',
      hints: {
        level1: 'Subtract ₹450.00 L total expenses from ₹570.00 L total revenue.',
        level2: '570.00 − 450.00.',
        level3: 'Draft Profit = 120.00 ₹ Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Draft Total Balance Sheet Assets (₹ Lakhs)',
      prompt:
        'Using EX-02, sum all four Draft Asset lines (Net PPE ₹920 L + Pharmacy Stock ₹90 L + TPA Receivables ₹210 L + Cash & Bank ₹130 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 1350.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 1350.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        '₹920.00 L (Net PPE) + ₹90.00 L (Pharmacy Stock) + ₹210.00 L (TPA Receivables) + ₹130.00 L (Cash & Bank) = ₹1,350.00 Lakhs! (Check: TB ₹1,800 L − Expenses ₹450 L = ₹1,350.00 L!)',
      hints: {
        level1: 'Add the first four debit rows in EX-02.',
        level2: '920 + 90 + 210 + 130.',
        level3: 'Draft Total Assets = 1350.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Shared `BILL_ADMIN` Login Re-Opening Discharged Folios (EX-03)',
      context:
        'Three billing clerks and the Billing Head share one `BILL_ADMIN` ID permitting edits to already-discharged patient bills with zero audit trail.',
      prompt: 'How must the auditor classify and respond to this finding?',
      options: [
        {
          id: 'opt-b',
          text: 'Elevate to High/Fraud risk (SA 240/315), flag `BILL_ADMIN` in SA 265 Letter & vouch all post-discharge edits.',
        },
        {
          id: 'opt-a',
          text: 'Rely on HIS controls and test only a small sample of regular OPD cash receipts.',
        },
        {
          id: 'opt-c',
          text: 'Ignore the shared login since ward nurses cannot edit discharged patient charts directly.',
        },
        {
          id: 'opt-d',
          text: 'Defer reporting the shared `BILL_ADMIN` ID until next year’s audit after IT upgrades the system password policy.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'SA 240, SA 315 & SA 265 (Internal Control)',
      debriefExplanation:
        'Because `BILL_ADMIN` defeats non-repudiation and allows silent post-discharge billing edits, control reliance is IMPOSSIBLE — forcing expanded substantive testing right in Stage 2!',
      hints: {
        level1: 'Can you rely on IT controls when 4 people share an ID that silently edits discharged bills?',
        level2: 'NO — elevate to SA 240/315 High risk and expand Stage 2 substantive vouching!',
        level3: 'Flag for SA 265 IC Letter and test post-discharge edits in Stage 2.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Walk-Through Pharmacy, PPE & Doctor-Fee Risks (EX-04)',
      context:
        'Walk-through spots expired ICU injectables, MRI repairs routed into PPE, and unpaid March visiting-doctor fee bills awaiting April cheques.',
      prompt: 'How should the audit plan sequence these areas?',
      options: [
        {
          id: 'opt-a',
          text: 'S2: pharmacy expiry count & bill edits; S3: TPA SA 505, MRI PPE & doctor accrual / 194J TDS.',
        },
        {
          id: 'opt-b',
          text: 'Skip pharmacy verification because ₹90 L represents less than 10% of the TB.',
        },
        {
          id: 'opt-c',
          text: 'Accept visiting doctor fees on cash-paid basis since FY 2025–26 closes 31 March.',
        },
        {
          id: 'opt-d',
          text: 'Restrict substantive audit testing solely to reviewing the ₹2.10 L annual hospital laundry service contract invoices.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'SA 300/330, AS 2, AS 10 & Sec. 194J',
      debriefExplanation:
        'Effective audit planning links every walk-through clue directly to risk-aligned substantive tests in Stages 2 and 3 — never ignore accrued fees, repairs-in-PPE, or expired drugs!',
      hints: {
        level1: 'Which stage tests pharmacy & billing, and which stage tests TPA, PPE & doctor fees?',
        level2: 'Stage 2 = bills & pharmacy; Stage 3 = TPA, MRI PPE repairs & March doctor accrual/TDS!',
        level3: 'Build targeted substantive testing across both Stages 2 and 3.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Billing Head Defends Shared `BILL_ADMIN` Login',
      context:
        'Billing Head claims shared logins keep emergency night-shift discharges moving quickly without waiting for IT tickets.',
      dialogue: [
        {
          speaker: 'Billing Head',
          role: 'Narmada Multispeciality Hospital',
          statement:
            'Emergency wards discharge at 2 AM! Having separate IDs and locking discharged files creates delays — our staff are trustworthy, so just note it verbally.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject verbal-only: require individual IDs, auto-lock & adjustment logs; log in SA 265 & test in S2.',
        },
        {
          id: 'opt-a',
          text: 'Drop the finding to avoid slowing down emergency night-shift patient discharges.',
        },
        {
          id: 'opt-b',
          text: 'Recommend only rotating the shared `BILL_ADMIN` password every six months internally.',
        },
        {
          id: 'opt-d',
          text: 'Request the Billing Head to send an email promising night-shift clerks will exercise extra care while editing bills.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'SA 265 & Healthcare IT General Controls',
      debriefExplanation:
        'Speed never justifies unverifiable financial records! Proper role-based IDs with mandatory adjustment-memo logging fix both night-shift billing AND revenue integrity.',
      hints: {
        level1: 'Does changing a shared password fix lack of individual accountability?',
        level2: 'NO — individual IDs + auto-lock on discharge + logged approvals are mandatory!',
        level3: 'Reject verbal handling, include in SA 265 IC Letter & audit edits in Stage 2.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — TB Baseline, `BILL_ADMIN` Defect & Test Plan',
      prompt:
        'Draft a concise Stage 1 planning memo covering: (1) Balanced Draft TB (₹1,800 L), Draft Profit (₹120 L) & Draft Assets (₹1,350 L); (2) Shared `BILL_ADMIN` post-discharge editing defect & SA 240/265 impact; (3) Walk-through clues (pharmacy expiry, MRI repairs-in-PPE, unpaid March doctor fees); and (4) Clean ₹2.10 L laundry bill + `` statutory refs.',
      guidanceNote:
        'Cite exact figures (₹1,800 L, ₹120 L, ₹1,350 L, ₹2.10 L) and mark CEA/GST/194J.',
      recommendedWords: '140–210 words',
      minWordCount: 92,
      modelAnswer: [
        'STAGE 1 PLANNING MEMO — NARMADA MULTISPECIALITY HOSPITAL PVT. LTD. (FY 2025–26)',
        '1. Financial Baseline: Balanced Draft TB = ₹1,800.00 L (Dr. = Cr.); Draft Income ₹570.00 L (₹420 IP + ₹150 Pharm/OPD) − Expenses ₹450.00 L = Draft Profit ₹120.00 L; Draft BS Assets = ₹1,350.00 L.',
        '2. Critical IT Control Defect (`BILL_ADMIN`, EX-03): Shared generic login allows 4 staff to re-open and modify discharged patient folios without audit logs. Control reliance rejected; escalated to SA 240 revenue risk & SA 265 IC Letter.',
        '3. Carry-Over Risks (EX-04): Open ICU pharmacy expiry risk; MRI repairs routed inside PPE (₹920 L); >180-day TPA deductions; unpaid March doctor fee bills (check accrual & Sec. 194J TDS). Clean comparator: ₹2.10 L laundry invoice verified.',
        '4. Statutory Scope: Companies Act 2013, Clinical Establishments Act, GST >₹5,000/day non-ICU room rent & Sec. 194J TDS.',
      ],
      keyTerms: [
        { term: '120.00', aliases: ['1800', '1,800', '1350'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'BILL_ADMIN', aliases: ['discharged', 'audit trail', 'log'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'pharmacy', aliases: ['MRI', 'TPA', 'doctor'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['SA 265', '2.10', '194J'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Draft TB, Profit & Assets',
          detail: 'States ₹1,800 L TB, ₹120 L Draft Profit & ₹1,350 L Assets.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'HIS `BILL_ADMIN` Control Defect',
          detail: 'Flags shared login, post-discharge edits & SA 240/265 escalation.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Stage 2–3 Scope & Clean Sample',
          detail: 'Links pharmacy, PPE, TPA & doctor fees; cites ₹2.10 L laundry &.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Open with ₹1,800 L TB, ₹120 L Draft Profit, and ₹1,350 L Assets.',
        level2: 'Highlight shared `BILL_ADMIN` post-discharge editing & zero log.',
        level3: 'Scope Stage 2–3 tests + clean ₹2.10 L laundry & `` legal refs.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Draft TB, HIS Role Matrix, Walk-Through Notes, and Laundry Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'HIS Access Log (EX-03)',
        description: 'Check user-role segregation for discharged patient folios',
        recordedAmountLabel: 'CRITICAL DEFECT',
        vouchingResult: 'EXCEPTION: Shared BILL_ADMIN ID re-opens discharged bills with no log!',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Walk-Through Notes (EX-04)',
        description: 'Inspect ICU pharmacy, MRI repair routing & doctor bills',
        recordedAmountLabel: '3 Risk Flags',
        vouchingResult: 'SCOPE SET: Drives Stage 2 pharmacy & Stage 3 TPA/PPE/doctor tests!',
        linkedExhibitId: 's1-ex-04',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'Laundry Invoice (EX-06)',
        description: 'Monthly linen laundry bill & weight log check',
        recordedAmountLabel: '₹2.10 L Valid',
        vouchingResult: 'Clean comparator: NEFT, TDS & weight slips verified.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Finding — Shared `BILL_ADMIN` Post-Discharge Access',
        prompt: 'Record Condition, Criteria & Effect carrying into Stage 2.',
        modelCondition: '4 billing staff share `BILL_ADMIN` ID editing discharged bills with zero audit trail.',
        modelCriteria: 'SA 240, SA 315, SA 265 & AS 9 Revenue Cut-Off.',
        modelEffect: 'Control reliance rejected → mandates 100% Stage 2 vouching of post-discharge edits!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Shared `BILL_ADMIN` Post-Discharge Edit Defect',
      summary: 'Uncovered unrestricted generic login modifying discharged patient folios without audit logs.',
      provingExhibitIds: ['s1-ex-03', 's1-ex-05'],
      standardReference: 'SA 240, SA 315 & SA 265',
      detectionCalculationIds: ['s1-calc-01', 's1-calc-02'],
      detectionDecisionIds: ['s1-dec-01', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-01'],
    },
    {
      id: 's1-iss-02',
      title: 'Pharmacy, PPE & Doctor-Fee Walk-Through Risks',
      summary: 'Mapped expired ICU stock, MRI repairs-in-PPE & unpaid March doctor fees into Stages 2–3.',
      provingExhibitIds: ['s1-ex-04'],
      standardReference: 'AS 2, AS 10 & Sec. 194J',
      detectionCalculationIds: [],
      detectionDecisionIds: ['s1-dec-02'],
      detectionSampleIds: ['s1-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why does a hospital’s billing module require strict cross-locking to the Nursing Discharge Chart?',
      standardReference: 'AS 9 (Revenue Cut-Off) & IT Controls',
      suggestedAnswer:
        'A patient’s clinical care legally ends at discharge time; cross-locking billing stops fictitious room-rent, ventilator, or drug charges from being added days later.',
    },
    {
      id: 's1-fu-02',
      question: 'Under what recent GST rule must hospitals check inpatient room-rent tariffs?',
      standardReference: 'GST Healthcare Exemption Notification',
      suggestedAnswer:
        'Non-ICU hospital room rent exceeding ₹5,000 per day per patient attracts GST — requiring automated tariff checks inside HIS.',
    },
  ],
};
