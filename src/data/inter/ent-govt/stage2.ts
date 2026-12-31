import type { InterCaseDefinition } from '../types';
import { ENT_GOVT_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_GOVT_STAGE_2: InterCaseDefinition = {
  id: 'ent-govt-stage-2',
  clientId: 'ent-govt',
  caseCode: 'ENT-GOVT-S2',
  mode: 'inter',
  title: 'Stage 2: Sanction, Propriety & Re-Appropriation Vouching',
  subtitle:
    'CORE TWIST: ₹32 L Solo Sanction · ₹18 L March-Rush/Luxury · ₹25 L Rev→Cap Shift → True Revenue ₹710.00 L (+₹10 L Excess!)',
  auditType:
    'Government Department Complete Audit (Stage 2 of 4) — Directorate of Rural Irrigation & Minor Works (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Sanctions, Propriety & Re-Appropriation',
      penaltyPoints: 3,
      summary:
        'A clean Treasury balance means nothing if funds moved WITHOUT competent sanction, failed the prudent-person propriety test, parked money in March Rush, or shifted Revenue bills into Capital Works!',
      keyPoints: [
        'Unauthorised Sanction (EX-02): Director approved ₹32.00 L IT contract alone (DFPR cap = ₹20.00 L — ₹12 L over!).',
        'Propriety & March Rush (EX-03): ₹10.00 L 28 Mar PSU cheque (zero delivery) + ₹8.00 L luxury SUV/VIP tent = ₹18.00 L!',
        'Illegal Shift (EX-04): Moving ₹25.00 L Revenue back from Capital → True Revenue = ₹710.00 L (₹10 L OVER ₹700 L Grant!) & Capital = ₹480.00 L!',
      ],
      references: [
        'C&AG Act Sec. 13 (Sanction & Propriety) & GFR March-Rush Ban',
        'Constitution Art. 204/205 & State DFPR',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹14.20 L staff salary bill (EX-06). Focus on IT Sanction (EX-02), Propriety/March-Rush (EX-03), and Re-Appropriation Trace (EX-04).',
        level2: 'Spot ₹32 L solo sanction, ₹18 L luxury/March-Rush, and ₹25 L shift → True Revenue ₹710.00 L!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add ₹25.00 L reclassified Revenue bills (EX-04) to Draft Revenue Exp (₹685.00 L).',
        level2: '685.00 + 25.00.',
        level3: 'True Revenue Expenditure = 710.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Sum the 28 Mar PSU parking cheque (₹10.00 L) and luxury SUV/VIP tent bill (₹8.00 L) in EX-03.',
        level2: '10.00 + 8.00.',
        level3: 'Total Propriety & March-Rush Irregularities = 18.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does avoiding a "lapsed grant" justify drawing ₹10.00 L on 28 March with zero invoice or delivery?',
        level2: 'Check EX-05: NO — unspent funds MUST lapse; parking cash with a PSU breaches GFR!',
        level3: 'Reject the March-Rush excuse — report ₹32 L sanction breach, ₹18 L propriety/March-Rush & ₹25 L illegal shift!',
      },
      'written-report': {
        level1: 'Cite ₹32 L solo sanction, ₹18 L propriety/March-Rush, ₹25 L Rev→Cap shift → True Rev ₹710 L (+₹10 L excess) & Cap ₹480 L.',
        level2: 'Note clean ₹14.20 L IFMS payroll & mark C&AG Sec. 13/GFR/DFPR.',
        level3: 'Trigger Stage 3’s physical stores count & check for withheld March Capital Works bills!',
      },
    },
  },

  briefing: {
    clientName: 'Directorate of Rural Irrigation & Minor Works',
    entityProfile: 'Stage 2 — Sanction, Propriety, March-Rush & Re-Appropriation Audit (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Expenditure & Propriety Scrutiny',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'C&AG Act Sec. 13 (Sanction & Propriety)',
      'GFR March-Rush Ban & State DFPR ₹20 L Cap',
      'Constitution Art. 204/205 (Re-Appropriation & Excess)',
    ],
    background: [
      'Vouching Stage 1’s red flags exposes the core governance breakdown: the Director solo-approved a ₹32.00 L IT upgrade without Finance Dept. concurrence, parked ₹10.00 L on 28 March with a State PSU without delivery, spent ₹8.00 L on luxury SUV leather seats & a VIP inauguration tent, and illegally dumped ₹25.00 L of Revenue bills into Capital Works!',
      'Once ₹25.00 L is reclassified cleanly back to Revenue, the department’s "₹15 L Revenue saving" flips into a ₹10.00 L EXCESS OVER THE REVENUE GRANT (₹710.00 L vs ₹700.00 L)!',
      'Document every breach and advance to Stage 3 to inspect Stores and hunt for withheld March contractor bills.',
    ],
    objectives: [
      'Compute True Revenue Expenditure = ₹710.00 L (₹10.00 L EXCESS over ₹700 L grant!).',
      'Quantify Total Propriety & March-Rush Irregularities = ₹18.00 L (₹10 L + ₹8 L).',
      'Document the ₹32.00 L unauthorized IT sanction (DFPR cap = ₹20 L).',
      'Launch Stage 3’s Sec. 17 Stores count & withheld Capital Works bill search.',
    ],
    financialSnapshot: [
      { label: 'True Revenue Exp', value: '₹710.00 Lakhs', sublabel: '₹10 L OVER ₹700 L Grant!' },
      { label: 'Solo IT Sanction', value: '₹32.00 Lakhs', sublabel: 'DFPR cap ₹20 L!' },
      { label: 'Propriety/March Rush', value: '₹18.00 Lakhs', sublabel: '₹10 L PSU + ₹8 L SUV/VIP' },
      { label: 'True Capital (Pre-S3)', value: '₹480.00 Lakhs', sublabel: 'Wait for Stage 3 bills!' },
    ],
    partnerMemo:
      'Audit Officer Engagement Partner Pradeep Nair: "Notice how ₹25 L of head-switching disguised a ₹10 L Revenue excess! Now check Stage 3 carefully — whenever Revenue is busted, departments love hiding Capital bills in drawers!"',
  },

  exhibits: ENT_GOVT_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'True Revenue Expenditure After Reclassification (₹ Lakhs)',
      prompt:
        'Using EX-04, add the ₹25.00 L of Revenue bills improperly parked in Capital Works back to Draft Revenue Expenditure (₹685.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 710.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 710.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-04'],
      solutionSteps:
        'Draft Revenue Exp ₹685.00 L + Reclassified Revenue Bills ₹25.00 L = ₹710.00 Lakhs! (EXCEEDS ₹700.00 L Revenue Grant by ₹10.00 Lakhs! Capital drops symmetrically ₹505.00 → ₹480.00 L.)',
      hints: {
        level1: 'Add ₹25.00 L to ₹685.00 L.',
        level2: '685.00 + 25.00.',
        level3: 'True Revenue Expenditure = 710.00 ₹ Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Total Propriety & March-Rush Irregularities (₹ Lakhs)',
      prompt:
        'Using EX-03, sum the 28 March PSU parking cheque (₹10.00 L) and the luxury SUV refurbishment / VIP inauguration tent spend (₹8.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 18.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 18.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-03'],
      solutionSteps:
        'March-Rush PSU Advance ₹10.00 L + Luxury SUV / VIP Tent Propriety Breach ₹8.00 L = ₹18.00 Lakhs total propriety & March-Rush irregularities!',
      hints: {
        level1: 'Add the two rows in EX-03.',
        level2: '10.00 + 8.00.',
        level3: 'Total Propriety & March-Rush = 18.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: '₹25.00 L Illegal Capital→Revenue Re-Appropriation (EX-04)',
      context:
        'Reclassifying ₹25.00 L of travel/office bills back out of Capital Works pushes True Revenue to ₹710.00 L (+₹10.00 L excess over the ₹700 L grant!).',
      prompt: 'How must the auditor handle this finding?',
      options: [
        {
          id: 'opt-d',
          text: 'Reclass ₹25 L to Revenue (₹710 L = ₹10 L excess; Cap ₹480 L); trigger Art. 205 Excess review.',
        },
        {
          id: 'opt-a',
          text: 'Leave ₹25 L inside Capital Works so Revenue continues showing ₹15 L savings.',
        },
        {
          id: 'opt-b',
          text: 'Split ₹25.00 L equally between Revenue and Capital sections to smooth both heads.',
        },
        {
          id: 'opt-c',
          text: 'Ignore the unauthorized re-appropriation because combined Total Expenditure remains unchanged at ₹1,190.00 L overall.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Constitution Arts. 204–205 & GFR',
      debriefExplanation:
        'Hiding a ₹10.00 L Revenue excess inside Capital misleads the Legislature! Accurate head classification is non-negotiable in C&AG Appropriation Audit.',
      hints: {
        level1: 'What happens to the ₹700.00 L Revenue Grant once ₹25.00 L moves back from Capital?',
        level2: '₹685 + ₹25 = ₹710 L (₹10 L excess over Revenue Grant!).',
        level3: 'Reclassify all ₹25.00 L to Revenue & report the unauthorized re-appropriation + ₹10 L excess.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: '₹32.00 L Solo Sanction & ₹18.00 L Propriety / March-Rush (EX-02/03)',
      context:
        'Director approved ₹32.00 L IT alone (cap ₹20 L), drew ₹10 L on 28 March without delivery, and spent ₹8 L on luxury SUV seats & VIP event.',
      prompt: 'How must these items be reported in the Inspection Report?',
      options: [
        {
          id: 'opt-a',
          text: 'Report BOTH paras: ₹32 L DFPR sanction breach AND ₹18 L propriety/March-Rush (₹10 L + ₹8 L).',
        },
        {
          id: 'opt-b',
          text: 'Approve the ₹10 L PSU cheque solely because the payee is government-owned.',
        },
        {
          id: 'opt-c',
          text: 'Waive the ₹8 L luxury SUV seats since the Director uses that vehicle officially.',
        },
        {
          id: 'opt-d',
          text: 'Hold back reporting until next year’s audit to verify whether Finance Department ratifies the ₹32.00 L contract.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'C&AG Act Sec. 13 & GFR March-Rush Ban',
      debriefExplanation:
        'Transferring cash to a government PSU on 28 March to prevent budget lapse IS STILL prohibited March-Rush parking! All three rules — sanction, GFR cash timing, and propriety — must appear cleanly in the IR.',
      hints: {
        level1: 'Does paying a government PSU without an invoice/delivery avoid the March-Rush rule?',
        level2: 'Check EX-02 & EX-03: separate sanction breach (₹32 L) from propriety/March-Rush (₹18 L).',
        level3: 'Report both distinct paras (₹32 L sanction breach + ₹18 L propriety/March-Rush) in the IR!',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Director Defends March Rush ("Otherwise Budget Gets Cut!")',
      context:
        'The Director defends the 28 March ₹10.00 L PSU cheque as "protecting our department’s budget allocation for rural farmers."',
      dialogue: [
        {
          speaker: 'Director',
          role: 'Rural Irrigation & Minor Works',
          statement:
            'If ₹10 L lapses on 31 March, Finance Dept. slashes next year’s budget! Parking it with a PSU is standard practice — please drop that para.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject: GFR bars March Rush parking; surrender unspent funds and keep ₹10 L + ₹8 L IR paras.',
        },
        {
          id: 'opt-a',
          text: 'Accept the budget-protection rationale and drop the ₹10 L observation from IR.',
        },
        {
          id: 'opt-b',
          text: 'Approve ₹10 L parking if the PSU supplies a backdated proforma invoice quote.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify the unspent ₹10.00 L advance cheque into Departmental Stores inventory to avoid surrendering grant money.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'GFR Cash Management & C&AG Sec. 13',
      debriefExplanation:
        'Budget-lapse anxiety is the #1 root cause of March Rush — and NEVER excuses parking taxpayer cash in PSU bank accounts without delivery or billing!',
      hints: {
        level1: 'What does GFR require for unspent grant money on 31 March?',
        level2: 'Surrender honestly — NEVER park cash via advance cheques or backdated quotes!',
        level3: 'Reject the excuse and retain both ₹10 L March-Rush & ₹8 L propriety paras in the IR.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Working Paper — Sanction Breach, Propriety & ₹710 L True Revenue',
      prompt:
        'Document all Stage 2 findings: (1) ₹32.00 L solo IT sanction bypassing ₹20.00 L DFPR cap; (2) ₹18.00 L propriety & March-Rush breach (₹10 L 28 Mar PSU cheque + ₹8 L luxury SUV/VIP tent); (3) Reclassification of ₹25.00 L Revenue bills out of Capital Works → True Revenue ₹710.00 L (+₹10 L excess over ₹700 L grant!) & True Capital ₹480.00 L; and (4) Stage 3 stores & withheld-bill audit.',
      guidanceNote:
        'Cite exact figures (₹32 L, ₹20 L, ₹18 L, ₹10 L, ₹8 L, ₹25 L, ₹710 L, ₹480 L), clean ₹14.20 L payroll &.',
      recommendedWords: '150–220 words',
      minWordCount: 83,
      modelAnswer: [
        'STAGE 2 WORKING PAPER — SANCTION, PROPRIETY & RE-APPROPRIATION',
        '1. Unauthorized Sanction (EX-02): Director alone sanctioned ₹32.00 L IT Telemetry upgrade (exceeds ₹20.00 L DFPR cap by ₹12 L; zero Finance Dept. concurrence).',
        '2. Propriety & March Rush (EX-03): Flagged ₹18.00 L — ₹10.00 L 28 Mar PSU advance parked without delivery (GFR March-Rush ban!) + ₹8.00 L luxury SUV seats & VIP tent (C&AG Sec. 13 propriety breach!).',
        '3. Illegal Shift Reversed (EX-04): Moved ₹25.00 L Revenue bills back from Capital Works → True Revenue = ₹710.00 L (₹10.00 L EXCESS over ₹700 L grant!) & Capital = ₹480.00 L. Clean comparator: ₹14.20 L Treasury IFMS payroll verified.',
        '4. Stage 3 Carry-Over: Perform mandatory Sec. 17 Stores physical verification & hunt for withheld March Capital Works bills!',
      ],
      keyTerms: [
        { term: '32.00', aliases: ['DFPR', '20.00', 'sanction'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '18.00', aliases: ['10.00', '8.00', 'March'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '710.00', aliases: ['25.00', '480.00', 'excess'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['propriety', 'Stage 3', 'IFMS'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Unauthorized Sanction & Propriety Paras',
          detail: 'Flags ₹32 L solo sanction (> ₹20 L DFPR) & ₹18 L propriety/March-Rush (₹10 L + ₹8 L).',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Reclassification & ₹710 L True Revenue',
          detail: 'Reverses ₹25 L shift → True Revenue ₹710 L (+₹10 L excess) & Capital ₹480 L.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Clean Sample & Stage 3 Link',
          detail: 'Notes clean ₹14.20 L payroll & launches Stage 3 stores/pending-bill audit.',
          maxPoints: 2,
        },
      ],
      hints: {
        level1: 'Cite ₹32 L solo sanction, ₹18 L propriety/March-Rush & ₹25 L shift → True Rev ₹710 L (+₹10 L excess).',
        level2: 'Mention clean ₹14.20 L Treasury IFMS payroll & Cap ₹480 L.',
        level3: 'Trigger Stage 3’s Sec. 17 Stores verification & pending Capital Works bill check.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch IT Sanction, Propriety/March-Rush Bills, Re-Appropriation Trace, and Staff Payroll.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'IT Telemetry Sanction (EX-02)',
        description: '₹32.00 L solo Director sanction exceeding ₹20.00 L DFPR cap',
        recordedAmountLabel: '₹32.00 L Breach',
        vouchingResult: 'SANCTION BREACH: Zero Finance Dept. concurrence — Sec. 13 IR para!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'March-Rush & Re-App. (EX-03/04)',
        description: '₹18 L PSU/luxury spend + ₹25 L Rev→Cap shift',
        recordedAmountLabel: '₹710 L True Rev',
        vouchingResult: 'CORE TWIST: True Revenue exceeds ₹700 L Grant by ₹10.00 L!',
        linkedExhibitId: 's2-ex-04',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Treasury e-Payroll Bill (EX-06)',
        description: 'Junior Engineer monthly salaries routed via IFMS',
        recordedAmountLabel: '₹14.20 L Valid',
        vouchingResult: 'Clean comparator: Biometric & sanctioned post strength verified.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — Solo Sanction, Propriety & ₹710 L Revenue Excess',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 3.',
        modelCondition: '₹32 L solo IT sanction; ₹18 L March-Rush/luxury; ₹25 L Rev bills parked in Capital.',
        modelCriteria: 'C&AG Sec. 13, GFR March-Rush Ban, DFPR ₹20 L Cap & Art. 204/205.',
        modelEffect: 'True Revenue ₹710 L (+₹10 L excess); Capital ₹480 L → Stage 3 checks withheld bills!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: '₹32 L Solo Sanction & ₹18 L Propriety / March-Rush',
      summary: 'Caught Director exceeding ₹20 L DFPR cap, ₹10 L 28 Mar PSU parking & ₹8 L luxury SUV/event spend.',
      provingExhibitIds: ['s2-ex-02', 's2-ex-03'],
      standardReference: 'C&AG Sec. 13 & GFR',
      detectionCalculationIds: ['s2-calc-02'],
      detectionDecisionIds: ['s2-dec-02', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: '₹25 L Illegal Re-Appropriation → ₹710 L True Revenue',
      summary: 'Reversed illegal head shift, exposing a hidden ₹10.00 L Revenue excess over the ₹700 L grant.',
      provingExhibitIds: ['s2-ex-04', 's2-ex-05'],
      standardReference: 'Constitution Arts. 204–205',
      detectionCalculationIds: ['s2-calc-01'],
      detectionDecisionIds: ['s2-dec-01'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Why is drawing ₹10.00 L by cheque on 28 March to a State PSU without delivery/invoice considered a GFR violation?',
      standardReference: 'GFR Cash Management / March Rush',
      suggestedAnswer:
        'Funds may be drawn from the Treasury ONLY for immediate payment of verified liabilities — parking money in PSU/agency accounts to prevent grant lapse distorts fiscal discipline ("March Rush").',
    },
    {
      id: 's2-fu-02',
      question: 'How does propriety audit (C&AG Sec. 13) differ from ordinary regularity/vouching audit?',
      standardReference: 'C&AG (DPC) Act Sec. 13',
      suggestedAnswer:
        'Regularity checks whether a bill has sanction, voucher, and grant authority; propriety checks the WISDOM, faithfulness, and economy of the spend (asking whether a prudent person would spend their own money this way).',
    },
  ],
};
