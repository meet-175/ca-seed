import type { InterCaseDefinition } from '../types';
import { ENT_SOCIETY_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_SOCIETY_STAGE_2: InterCaseDefinition = {
  id: 'ent-society-stage-2',
  clientId: 'ent-society',
  caseCode: 'ENT-SOCIETY-S2',
  mode: 'inter',
  title: 'Stage 2: Vouch Fees, Grants & Expense Approvals',
  subtitle:
    'Core Twist: ₹14.50 L Expenses Without Valid Committee Approval & ₹8.00 L Restricted Grant → Income ₹142 L, Fund ₹44 L',
  auditType:
    'Registered Society Complete Audit (Stage 2 of 4) — Navrang Cultural & Literary Society (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Approval Matrix, Split Bills & Restricted Grants',
      penaltyPoints: 3,
      summary:
        'An expense can be genuine (goods delivered) yet UNAUTHORISED if it bypasses Bye-Law delegation caps, splits invoices, or relies on a meeting that lacked quorum. Meanwhile, unspent conditional grants belong in Restricted Funds — never Revenue!',
      keyPoints: [
        'Core Twist (EX-02): ₹6.50 L split bills (14 × ₹0.46 L) + ₹5.00 L invalid 19 Jan quorum + ₹3.00 L single-signature painting = ₹14.50 L WITHOUT valid Committee approval!',
        'Grant Reclassification (EX-03): ₹8.00 L Phase-2 Archive Grant is unspent & refundable → move from Revenue (₹150 → ₹142 L) to Restricted Fund (₹36 → ₹44 L)!',
        'Carry-Over to Stage 3: Raising Restricted Fund to ₹44.00 L widens the FD earmarking gap against ₹26.00 L FDs to ₹18.00 L!',
      ],
      references: [
        'Bye-Law 10 (Anti-Splitting & Quorum) · Bye-Law 16 (Restricted Funds)',
        'AS 12 / ICAI NPO Technical Guide',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore clean membership fees (EX-04) and book-binding bill (EX-06). Focus on EX-02 (approvals) and EX-03 (grant sanction letter).',
        level2: 'Spot the 14 split bills (₹6.50 L), invalid 19 Jan catering (₹5.00 L), single-sig painting (₹3.00 L), and unspent ₹8.00 L grant!',
        level3: 'Flag EX-01, EX-02, EX-03 & EX-05; leave EX-04 and EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum the three Bye-Law 10 exception lines in EX-02: BeatWave + SpiceCraft + ColorCoat.',
        level2: '6.50 + 5.00 + 3.00.',
        level3: 'Total Expenses Without Valid Committee Approval = 14.50 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract the ₹8.00 L unspent Phase-2 Archive Grant from Draft Total Income (₹150.00 L).',
        level2: '150.00 − 8.00.',
        level3: 'Revised Total Revenue Income = 142.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does splitting a ₹6.50 L stage contract into 14 bills of ₹0.46 L make it "within Secretary’s ₹0.50 L cap"?',
        level2: 'No — substance over form! Check Bye-Law 10 anti-splitting clause & 4/9 quorum rule.',
        level3: 'Flag full ₹14.50 L as unauthorised in Committee Letter & Report; defer ₹8.00 L restricted grant to Restricted Fund (₹44.00 L).',
      },
      'written-report': {
        level1: 'List ₹6.50 L split bills, ₹5.00 L no-quorum catering, ₹3.00 L painting (= ₹14.50 L) plus ₹8.00 L restricted grant.',
        level2: 'State Revised Income ₹142.00 L, Post-S2 Surplus ₹22.00 L, and True Restricted Fund ₹44.00 L (triggering Stage 3 FD check!).',
        level3: 'Confirm Membership Fees (₹56.00 L) reconciled cleanly and book-binding bill (₹1.80 L) was jointly approved.',
      },
    },
  },

  briefing: {
    clientName: 'Navrang Cultural & Literary Society',
    entityProfile: 'Stage 2 — Membership Fees, Grants & Expense Authorisation (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Vouching & Governance Approvals',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Bye-Law 10 (Authority, Anti-Splitting & 5/9 Quorum)',
      'Bye-Law 16 & AS 12 / NPO Guide (Restricted Grants)',
      'SA 240 (Override of Controls) & SA 500',
    ],
    background: [
      'Carrying forward Stage 1’s invalid 19 January 2026 meeting (4/9 quorum!), you vouch all Heritage Festival contracts, Admin/Repair bills, Membership Fees (₹56 L), and State Arts Grants (₹64 L).',
      'You uncover the campaign’s core twist: ₹14.50 Lakhs of genuine expenses bypassed valid Managing Committee approval — ₹6.50 L split into 14 invoices < ₹0.50 L, ₹5.00 L approved at the no-quorum 19 Jan meeting, and ₹3.00 L painting signed alone by the Secretary!',
      'Separately, ₹8.00 L of State Arts Grants is an unspent refundable Phase-2 Archive Grant — moving it to Restricted Funds (₹36 → ₹44 L) directly widens Stage 3’s FD earmarking gap!',
    ],
    objectives: [
      'Aggregate split bills & no-quorum approvals → ₹14.50 L expenses without valid Committee approval.',
      'Reclassify ₹8.00 L unspent restricted grant out of Income (₹150 → ₹142 L) into Restricted Fund (₹36 → ₹44 L).',
      'Confirm clean Membership Fees (₹56.00 L) & clean joint-approved ₹1.80 L book-binding bill.',
      'Carry ₹44.00 L Restricted Fund straight into Stage 3’s FD earmarking check.',
    ],
    financialSnapshot: [
      { label: 'Unapproved Spend', value: '₹14.50 Lakhs', sublabel: '₹6.5 L + ₹5.0 L + ₹3.0 L!' },
      { label: 'Restricted Grant Def.', value: '₹8.00 Lakhs', sublabel: 'Phase-2 Archive (unspent)' },
      { label: 'Revised Income', value: '₹142.00 Lakhs', sublabel: 'Post-S2 Surplus ₹22.00 L' },
      { label: 'True Restricted Fund', value: '₹44.00 Lakhs', sublabel: 'vs only ₹26.00 L FDs in S3!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Sanjay Patwardhan: "Fourteen bills of ₹0.46 L to the exact same sound vendor isn’t coincidence — it’s textbook split-billing to dodge Bye-Law 10! And watch how moving ₹8 L back to Restricted Fund blows open Stage 3’s FD shortfall."',
  },

  exhibits: ENT_SOCIETY_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Total Expenses Without Valid Committee Approval (₹ Lakhs)',
      prompt:
        'Using EX-02, sum all three expenditure items lacking valid Managing Committee approval (BeatWave split bills + SpiceCraft no-quorum catering + ColorCoat single-signature painting) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 14.50).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 14.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-01', 's2-ex-02'],
      solutionSteps:
        'BeatWave Audio split bills (14 × ₹0.46 L = ₹6.50 L) + SpiceCraft Catering (invalid 19 Jan 4/9 quorum = ₹5.00 L) + ColorCoat Painting (single-signature > ₹0.50 L cap = ₹3.00 L) = ₹14.50 Lakhs without valid Committee approval!',
      hints: {
        level1: 'Exclude the jointly approved ₹1.80 L book-binding bill (EX-06). Sum the three items in EX-02.',
        level2: '6.50 + 5.00 + 3.00.',
        level3: 'Total Unapproved Expenses = 14.50 ₹ Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Revised Total Revenue Income (After Deferring Restricted Grant)',
      prompt:
        'Using EX-03, subtract the ₹8.00 L unspent refundable Phase-2 Archive Digitisation Grant from Draft Total Income (₹150.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 142.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 142.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-03'],
      solutionSteps:
        'Revised Total Revenue Income = Draft ₹150.00 L − ₹8.00 L unspent restricted grant = ₹142.00 Lakhs (Post-S2 Surplus = ₹142.00 − ₹120.00 = ₹22.00 L; True Restricted Archive Fund = ₹36.00 + ₹8.00 = ₹44.00 L!).',
      hints: {
        level1: 'Reclassify the unspent ₹8.00 L Phase-2 Archive Grant out of Revenue Grants into Restricted Fund.',
        level2: '150.00 − 8.00.',
        level3: 'Revised Total Revenue Income = 142.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: '14 Split Invoices to BeatWave Audio (₹6.50 L Total) (EX-02)',
      context:
        'Hon. Secretary approved 14 separate invoices of ~₹0.46 L each to BeatWave Audio for one single Heritage Festival lighting & sound contract (₹6.50 L total), avoiding Committee approval (> ₹2.00 L).',
      prompt: 'How must these 14 invoices be evaluated under Bye-Law 10?',
      options: [
        {
          id: 'opt-b',
          text: 'Aggregate all 14 invoices as ONE ₹6.50 L contract — classifying it as deliberate split-invoice evasion bypassing Managing Committee approval (> ₹2.00 L) and disclosing it in the Committee Letter & Report.',
        },
        {
          id: 'opt-a',
          text: 'Approve every bill individually because each invoice is under the ₹0.50 L Secretary cap.',
        },
        {
          id: 'opt-c',
          text: 'Delete ₹6.50 L from Expenses even though the festival sound system was delivered.',
        },
        {
          id: 'opt-d',
          text: 'Split only half into the report as a minor clerical oversight.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s2-ex-01', 's2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Bye-Law 10 Anti-Splitting & SA 240 Control Override',
      debriefExplanation:
        'Splitting one vendor engagement into 14 sub-threshold bills is a textbook override of internal controls. Services were delivered (so ₹6.50 L stays in I&E Expense), BUT the authorisation breach MUST be disclosed & sent for AGM ratification!',
      hints: {
        level1: 'Read Bye-Law 10’s anti-splitting rule: should 14 bills for one festival be viewed separately?',
        level2: 'Distinguish genuine expense recognition from authorisation failure.',
        level3: 'Aggregate as one ₹6.50 L unauthorised contract and report in Committee Letter & Report.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: '₹8.00 L Unspent Conditional Phase-2 Archive Grant (EX-03 & EX-05)',
      context:
        'The sanction letter stipulates ₹8.00 L received Feb 2026 is strictly for FY 2026–27 manuscript scanning and refundable if unused — yet Draft books credited it to Revenue Income.',
      prompt: 'What accounting adjustment is required?',
      options: [
        {
          id: 'opt-a',
          text: 'Transfer ₹8.00 L OUT of Revenue Grants Income (₹150 → ₹142.00 L; Post-S2 Surplus ₹22.00 L) INTO the Restricted Archive Digitisation Fund (₹36 → ₹44.00 L) on the Balance Sheet!',
        },
        {
          id: 'opt-b',
          text: 'Leave it inside Revenue Income because cash was received before 31 March 2026.',
        },
        {
          id: 'opt-c',
          text: 'Recognise 50% in FY 2025–26 and 50% in FY 2026–27 arbitrarily.',
        },
        {
          id: 'opt-d',
          text: 'Offset ₹8.00 L against Heritage Festival Catering expenses.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Bye-Law 16 & AS 12 / NPO Technical Guide',
      debriefExplanation:
        'Unspent conditional/refundable grants cannot inflate General Revenue or Surplus! Moving ₹8.00 L into Restricted Fund (now ₹44.00 L) accurately reflects the Society’s obligation and feeds Stage 3’s FD check.',
      hints: {
        level1: 'Has ANY digitisation work been spent against this ₹8.00 L refundable grant by 31 March?',
        level2: 'Check Bye-Law 16 (EX-01) and AS 12 guidance (EX-05).',
        level3: 'Move ₹8.00 L out of Revenue Income (→ ₹142 L) into Restricted Fund (→ ₹44 L).',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Secretary Argues "Festival Was a Huge Success, Skip Approvals!" (EX-02)',
      context:
        'Hon. Secretary insists that because the Heritage Festival drew huge crowds and sound/catering vendors were paid genuine rates, approval paperwork doesn’t matter.',
      dialogue: [
        {
          speaker: 'Hon. Secretary',
          role: 'Navrang Cultural Society',
          statement:
            'Every rupee went to real stage lighting, catering & paint — the festival sold out! Why embarrass me over signatures and meeting headcounts?',
        },
      ],
      prompt: 'How should the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Acknowledge services were rendered (keeping ₹14.50 L in I&E Expenses), BUT insist on reporting the Bye-Law 10 governance breaches to Members & Committee for formal ratification and stronger controls.',
        },
        {
          id: 'opt-a',
          text: 'Drop the ₹14.50 L findings since the festival was popular with members.',
        },
        {
          id: 'opt-b',
          text: 'Ask SpiceCraft & BeatWave to return the money after the event.',
        },
        {
          id: 'opt-d',
          text: 'Remove ₹14.50 L from Expenses to hide it from the AGM agenda.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Audit of Authority & Transparent Reporting',
      debriefExplanation:
        'In non-profit & society audits, "good outcome" NEVER replaces lawful authority! Properly distinguishing genuine expenditure from unauthorised approval keeps the report fair, accurate, and actionable.',
      hints: {
        level1: 'Does a successful event erase deliberate split-billing or a no-quorum meeting?',
        level2: 'Remember to keep the genuine expense inside I&E while reporting the authority breach.',
        level3: 'Report ₹14.50 L breaches transparently for AGM ratification & control reform.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Working Paper — Unapproved Spend & Restricted Grant Reclassification',
      prompt:
        'Draft a concise Stage 2 Working Paper covering: (1) Breakdown of ₹14.50 L expenses without valid Committee approval (₹6.50 L split bills, ₹5.00 L no-quorum 19 Jan catering, ₹3.00 L single-sig painting); (2) ₹8.00 L unspent restricted grant reclassified from Revenue (₹150 → ₹142.00 L; Surplus → ₹22.00 L) to Restricted Fund (₹36 → ₹44.00 L); (3) Clean Membership Fees (₹56 L) & joint-approved ₹1.80 L binding bill; and (4) Stage 3 FD earmarking trigger.',
      guidanceNote:
        'Cite exact figures (₹6.50 L, ₹5.00 L, ₹3.00 L, ₹14.50 L, ₹8.00 L, ₹142.00 L, ₹44.00 L) and mark AS 12/NPO Guide.',
      recommendedWords: '150–220 words',
      minWordCount: 99,
      modelAnswer: [
        'STAGE 2 WORKING PAPER — FEES, GRANTS & EXPENSE AUTHORISATION',
        '1. Unauthorised Expenditure (EX-02 — Core Twist): ₹14.50 L bypassed Bye-Law 10: (a) BeatWave Audio ₹6.50 L split into 14 bills of ₹0.46 L by Secretary (evasion of ₹2.00 L Committee cap); (b) SpiceCraft Catering ₹5.00 L cited from invalid 19 Jan meeting (4/9 < 5/9 quorum); (c) ColorCoat Painting ₹3.00 L signed alone with zero quotes. Services were delivered (retained in I&E Exp), flagged for AGM ratification.',
        '2. Restricted Grant Deferred (EX-03): ₹8.00 L Phase-2 Archive Digitisation Grant (unspent/refundable) transferred out of Income (₹150 → ₹142.00 L; Post-S2 Surplus ₹22.00 L) into Restricted Archive Fund (₹36 → ₹44.00 L).',
        '3. Clean Items & Stage 3 Link: Membership Fees (₹56.00 L = 1,120 × ₹5,000) & joint-approved ₹1.80 L binding bill are clean. Stage 3 must test ₹44.00 L Restricted Fund against only ₹26.00 L earmarked FDs!',
      ],
      keyTerms: [
        { term: '14.50', aliases: ['6.50', '5.00', '3.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'split', aliases: ['BeatWave', '14 bill', 'quorum'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '8.00', aliases: ['142.00', '44.00', '22.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '56.00', aliases: ['AS 12', 'VERIFY', 'Stage 3'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Complete ₹14.50 L Unauthorised Spend Breakdown',
          detail: 'Correctly separates ₹6.50 L split bills, ₹5.00 L no-quorum catering & ₹3.00 L single-sig painting.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: '₹8.00 L Grant Reclassification & True Fund',
          detail: 'Revises Income to ₹142 L, Surplus to ₹22 L & Restricted Fund to ₹44 L with.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Clean Comparators & Stage 3 FD Bridge',
          detail: 'Notes clean ₹56 L fees & ₹1.80 L binding bill; flags ₹44 L vs ₹26 L FD gap for Stage 3.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Break down ₹14.50 L (6.5 + 5 + 3) and show ₹8.00 L shifting Income ₹150 → ₹142 L & Fund ₹36 → ₹44 L.',
        level2: 'Mention clean ₹56.00 L fees and joint-approved ₹1.80 L bill.',
        level3: 'Connect ₹44.00 L Restricted Fund directly to Stage 3’s FD check.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Unapproved Expense Register, State Arts Grant Letter, Membership Fee Roll, and Book-Binding Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Festival & Repairs Approvals (EX-02)',
        description: '14 split bills (₹6.5 L) + 4/9 quorum catering (₹5 L) + single-sig paint (₹3 L)',
        recordedAmountLabel: '₹14.50 L',
        vouchingResult: 'CORE EXCEPTION: Zero valid Committee approval — breaches Bye-Law 10 & anti-splitting rule!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'Phase-2 Archive Grant (EX-03)',
        description: 'Unspent refundable restricted grant credited wrongly to Revenue',
        recordedAmountLabel: '₹8.00 L Grant',
        vouchingResult: 'CLASSIFICATION EXCEPTION: Defer to Restricted Fund (₹36 → ₹44 L; Income ₹150 → ₹142 L)!',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Book-Binding Bill (EX-06)',
        description: 'Jointly approved by Secretary & Treasurer within ₹2.00 L limit',
        recordedAmountLabel: '₹1.80 L Valid',
        vouchingResult: 'Clean comparator: Properly authorised expenditure.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — ₹14.50 L Unapproved Spend & ₹8 L Deferred Grant',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 3.',
        modelCondition: '₹14.50 L bypassed Committee approval (split bills + no-quorum + single-sig); ₹8 L unspent grant inside Income.',
        modelCriteria: 'Bye-Laws 10 & 16; AS 12 / NPO Guide.',
        modelEffect: 'Income ₹142 L, Surplus ₹22 L, True Restricted Fund ₹44 L (widening Stage 3 FD gap!).',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: '₹14.50 L Expenses Without Valid Committee Approval (EX-02)',
      summary: 'Caught 14 split bills (₹6.5 L), no-quorum catering (₹5 L) & single-signature painting (₹3 L) bypassing Bye-Law 10.',
      provingExhibitIds: ['s2-ex-01', 's2-ex-02'],
      standardReference: 'Bye-Law 10 & SA 240',
      detectionCalculationIds: ['s2-calc-01'],
      detectionDecisionIds: ['s2-dec-01', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: '₹8.00 L Unspent Restricted Grant Deferred (EX-03)',
      summary: 'Moved ₹8 L Phase-2 Archive Grant out of Income (→ ₹142 L) into Restricted Fund (→ ₹44 L), feeding Stage 3.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-05'],
      standardReference: 'Bye-Law 16 & AS 12',
      detectionCalculationIds: ['s2-calc-02'],
      detectionDecisionIds: ['s2-dec-02'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Why must split invoices issued to the same vendor for a single event be aggregated during an audit?',
      standardReference: 'SA 240 Control Override & Delegation Limits',
      suggestedAnswer:
        'Because splitting circumvents monetary approval ceilings (here ₹0.50 L Secretary vs ₹2.00 L Committee cap). Substance over form requires testing the total economic transaction against authority limits.',
    },
    {
      id: 's2-fu-02',
      question: 'How does an unspent restricted project grant differ from a general unrestricted grant in Society accounts?',
      standardReference: 'ICAI NPO Guide / AS 12',
      suggestedAnswer:
        'Unrestricted grants are recognised as Income in the I&E Account. Restricted/conditional unspent grants (refundable if unused) MUST be shown as a Restricted Fund liability/reserve on the Balance Sheet until spent on the designated project.',
    },
  ],
};
