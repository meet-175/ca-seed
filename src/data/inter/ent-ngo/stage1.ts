import type { InterCaseDefinition } from '../types';
import { ENT_NGO_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_NGO_STAGE_1: InterCaseDefinition = {
  id: 'ent-ngo-stage-1',
  clientId: 'ent-ngo',
  caseCode: 'ENT-NGO-S1',
  mode: 'inter',
  title: 'Stage 1: Foreign Contribution Registration, Deeds & Bank Setup',
  subtitle:
    'Balanced ₹360 L TB, ₹8 L Non-SBI Receipt, Form 10B Mandate, 20% Admin Cap (₹30 L) & Local-Sweep Red Flag',
  auditType:
    'NGO With Foreign Contributions Complete Audit (Stage 1 of 4) — Aasha Rural Health Foundation (FY 2025–26)',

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
      title: 'Quick Concept Refresher — FCRA 2020 Banking, Caps & Form 10B',
      penaltyPoints: 3,
      summary:
        'Auditing an FCRA NGO requires separating foreign and domestic funds completely — designated National Industrial Bank New Delhi banking, zero sub-grants, 20% admin cap, Form FC-4, and mandatory Income-tax Form 10B.',
      keyPoints: [
        'Sec. 17 Banking Red Flags (EX-03): ₹8.00 L foreign grant landed in legacy Deccan Commercial Bank (not National Industrial Bank New Delhi!) + informal FC→Local sweep rule!',
        'Zero Headroom Admin Cap (EX-02): Draft FC Admin ₹30.00 L = EXACTLY 20.00% of ₹150.00 L FC received — check Stage 2 for hidden admin!',
        'Form 10B Mandate (EX-01): Receiving ANY foreign contribution triggers Form 10B (NOT Form 10BB!).',
      ],
      references: [
        'FCRA, 2010 & Amendment Act, 2020 (Sec. 7, 8, 17 & Form FC-4)',
        'Income-tax Form 10B (Rule 16CC/17B)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Skip prior-year FC-4 ack (EX-05) and water-jar bill (EX-06). Focus on EX-01 through EX-04.',
        level2: 'Spot the ₹8.00 L legacy Deccan Commercial Bank credit, the FC→Local sweep rule, and ₹12.00 L Sub-Grant in Draft TB!',
        level3: 'Flag EX-01 through EX-04; leave EX-05 and EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum the three credit income lines in EX-02: Foreign Contributions + FC Bank Interest + Domestic Grants.',
        level2: '150.00 + 5.00 + 65.00.',
        level3: 'Draft Total Income = 220.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Multiply Foreign Contributions Received (₹150.00 L) by the statutory 20% FCRA admin limit (Sec. 8).',
        level2: '150.00 × 0.20.',
        level3: 'Maximum Permitted FC Admin Expenses = 30.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can foreign funds legally pass through a legacy regional Deccan Commercial Bank bank or sweep into a local domestic account "for fast petty cash"?',
        level2: 'Check Sec. 17 FCRA (EX-04) — National Industrial Bank New Delhi designated account & strict non-commingling!',
        level3: 'Firmly refuse to overlook Sec. 17 breaches; schedule full Stage 2 sub-grant/admin audit & Stage 3 sweep trace.',
      },
      'written-report': {
        level1: 'State ₹360 L TB, ₹220 L Income, ₹40 L Surplus, ₹30 L (20%) admin ceiling, Form 10B & FCRA renewal (30 Sep 2026).',
        level2: 'Highlight ₹8 L legacy Deccan Commercial Bank Sec. 17 breach, FC→Local sweep clue & ₹12 L Sub-Grant flag!',
        level3: 'Mark MHA FCRA Rules, State Society Act & Income-tax Form 10B.',
      },
    },
  },

  briefing: {
    clientName: 'Aasha Rural Health Foundation',
    entityProfile: 'FCRA-Registered NGO · Reg. 063160942 · Bhopal (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: FCRA Setup, Deeds & Bank Accounts',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'FCRA, 2010 & Amendment Act, 2020 (Sec. 7, 8, 17)',
      'Income-tax Form 10B (NOT 10BB!)',
      'State Societies Act · SA 250 / SA 315',
    ],
    background: [
      'Aasha Rural Health Foundation executes rural maternal health and clean-water projects funded by both domestic donations and ₹150.00 L foreign contributions (₹360.00 L balanced Draft TB; ₹40.00 L Draft Surplus).',
      'Stage 1 immediately exposes red flags: (1) an ₹8.00 L foreign grant landed in an old Regional Deccan Commercial Bank account instead of the mandatory National Industrial Bank New Delhi FCRA Account; (2) an informal sweep shifts FC funds into the Local Domestic Bank "for fast petty cash"; and (3) Draft FC Admin sits right at 20.00% (₹30.00 L) alongside a ₹12.00 L Sub-Grant!',
      'Establish the Draft baseline, confirm Form 10B applicability & the 20% admin ceiling (₹30.00 L), and launch full Stages 2–3 testing.',
    ],
    objectives: [
      'Confirm balanced ₹360.00 L Draft TB, ₹220.00 L Income, and ₹30.00 L (20%) FC Admin cap.',
      'Flag FCRA renewal date (30 Sep 2026) & Form 10B requirement.',
      'Document ₹8.00 L legacy Deccan Commercial Bank Sec. 17 breach and the suspicious FC→Local bank sweep clue.',
      'Trigger Stage 2 audit of ₹12 L Sub-Grant & ₹90 L Direct Field costs + Stage 3 bank-sweep trace.',
    ],
    financialSnapshot: [
      { label: 'Draft Trial Balance', value: '₹360.00 Lakhs', sublabel: 'Dr. = Cr. (31 Mar 2026)' },
      { label: 'FC Received (Gross)', value: '₹150.00 Lakhs', sublabel: '+ ₹5 L FC Bank Interest' },
      { label: '20% FC Admin Cap', value: '₹30.00 Lakhs', sublabel: 'Draft = ₹30 L (Zero buffer!)' },
      { label: 'Sec. 17 Bank Alerts', value: '₹8 L + Sweep', sublabel: 'Deccan Commercial Bank Receipt & Local Transfer' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Ritu Sharma: "Any time Draft FC Admin lands at EXACTLY 20.00% and someone casually mentions ‘sweeping FC into Local Bank for fast petty cash,’ dig relentlessly! Both Stages 2 and 3 will explode open from those clues."',
  },

  exhibits: ENT_NGO_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft Total Consolidated Income (FC + Domestic, ₹ Lakhs)',
      prompt:
        'Using EX-02, sum all three income credits (Foreign Contributions Received + FC Bank Interest + Domestic Grants & Local Donations) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 220.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 220.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Total Income = Foreign Contributions ₹150.00 + FC Bank Interest ₹5.00 + Domestic Grants/Donations ₹65.00 = ₹220.00 Lakhs (Draft Expenses = ₹180.00 L → Draft Surplus = ₹40.00 L).',
      hints: {
        level1: 'Sum the bottom three credit lines in EX-02 (150 + 5 + 65).',
        level2: '155.00 + 65.00.',
        level3: 'Draft Total Consolidated Income = 220.00 ₹ Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Maximum Permitted FC Administrative Expenses (20% Cap, ₹ Lakhs)',
      prompt:
        'Using EX-02 and EX-04, calculate the statutory 20% FCRA administrative expense limit on Foreign Contributions Received (₹150.00 L principal receipt; excluding FC interest for base clarity) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 30.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 30.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02', 's1-ex-04'],
      solutionSteps:
        'Max Permitted FC Admin (Sec. 8, FCRA 2020 Amendment) = 20% × ₹150.00 L = ₹30.00 Lakhs. Draft FC Admin is ALREADY ₹30.00 L — zero cushion if Stage 2 uncovers disguised HO costs!',
      hints: {
        level1: 'Take 20% of ₹150.00 L Foreign Contributions Received.',
        level2: '150.00 × 0.20.',
        level3: 'Maximum Permitted FC Admin Limit = 30.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: '₹8.00 L Foreign Grant Received in Legacy Regional Deccan Commercial Bank Account (EX-03 & EX-04)',
      context:
        'A European donor wired ₹8.00 L directly into an old Regional Deccan Commercial Bank account in July 2025 instead of the mandatory National Industrial Bank New Delhi Main Branch FCRA Account.',
      prompt: 'How must this banking exception be classified?',
      options: [
        {
          id: 'opt-a',
          text: 'Classify as a serious FCRA Sec. 17 banking breach even though funds were later forwarded to Bhopal — document for Form FC-4 & Compliance Memo, and notify MHA counsel.',
        },
        {
          id: 'opt-b',
          text: 'Ignore it because the ₹8.00 L was later transferred into the Bhopal Utilisation Account.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify the European grant as "Domestic Donation" to avoid FCRA reporting.',
        },
        {
          id: 'opt-d',
          text: 'Exclude ₹8.00 L from the ₹150.00 L FC Receipts total.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'FCRA Sec. 17 Designated National Industrial Bank Account',
      debriefExplanation:
        'Post-2020 FCRA Amendment, ALL foreign contributions must be received FIRST inside the designated National Industrial Bank New Delhi Main Branch account — later forwarding does NOT erase a Sec. 17 breach!',
      hints: {
        level1: 'Does later forwarding funds cure receiving foreign money in a non-SBI bank account?',
        level2: 'Read EX-04 on Sec. 17 mandatory National Industrial Bank New Delhi banking.',
        level3: 'Classify as a serious Sec. 17 breach and document for FC-4 & Compliance Memo.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Income-Tax Audit Form — Form 10B vs Form 10BB (EX-01 & EX-04)',
      context:
        'Aasha Foundation’s consolidated income is ₹2.20 Cr (below ₹5 Cr), BUT it received ₹150.00 L of foreign contributions during FY 2025–26.',
      prompt: 'Which Income-tax audit report form applies?',
      options: [
        {
          id: 'opt-c',
          text: 'Form 10B (Rule 16CC/17B) — mandatory whenever ANY foreign contribution is received, even when total income is under ₹5 Crore!',
        },
        {
          id: 'opt-a',
          text: 'Form 10BB, purely because ₹2.20 Crore is below ₹5 Crore.',
        },
        {
          id: 'opt-b',
          text: 'Only Form FC-4 — Income-tax audit is waived for FCRA NGOs.',
        },
        {
          id: 'opt-d',
          text: 'Form 3CD only.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'Rule 16CC / 17B — Form 10B Trigger',
      debriefExplanation:
        'Great CA Inter exam trap! Unlike domestic-only trusts ≤ ₹5 Cr (Form 10BB), receiving ANY foreign contribution triggers the detailed **Form 10B** audit report!',
      hints: {
        level1: 'Remember the special trigger besides the ₹5 Cr income threshold for Form 10B!',
        level2: 'Does receiving foreign contribution override the ≤ ₹5 Cr Form 10BB relaxation?',
        level3: 'Select Form 10B (Rule 16CC/17B).',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Director Calls FC→Local Sweep "Just Convenience" (EX-03)',
      context:
        'The Executive Director says sweeping FC funds into the Local Domestic Account saves time for petty cash and asks you not to trace it.',
      dialogue: [
        {
          speaker: 'Executive Director',
          role: 'Aasha Rural Health Foundation',
          statement:
            'Transferring from our FC Utilisation Account to our Local Account saves bank trips for village staff — leave the Domestic Bank alone!',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Firmly refuse: mixing FC and domestic bank accounts is strictly forbidden under FCRA Sec. 17 — mandate a 100% Stage 3 trace of EVERY sweep entering the Domestic Account plus Stage 2 audit of Sub-Grants & Admin!',
        },
        {
          id: 'opt-a',
          text: 'Agree to skip Domestic Bank testing since it is a "local" account.',
        },
        {
          id: 'opt-c',
          text: 'Approve FC→Local sweeps as long as vouchers have handwritten memos.',
        },
        {
          id: 'opt-d',
          text: 'Net the sweeps off against FC Bank Interest quietly.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'FCRA Sec. 17 Non-Commingling & SA 250',
      debriefExplanation:
        'Convenience NEVER justifies commingling foreign funds in a local bank account! Tracing those sweeps in Stage 3 is essential to expose the campaign’s core ₹14.00 L mixing twist.',
      hints: {
        level1: 'Does FCRA allow sweeping foreign money into a local domestic bank for petty cash?',
        level2: 'Think what happens to audit traceability when FC & domestic funds share one account.',
        level3: 'Refuse firmly and schedule 100% Stage 3 bank-sweep tracing.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — FCRA Setup, Form 10B & Banking Red Flags',
      prompt:
        'Draft a concise Stage 1 Memo covering: (1) Draft TB (₹360 L), Income (₹220 L), Surplus (₹40 L) & 20% Admin Cap (₹30 L); (2) FCRA renewal (30 Sep 2026) & Form 10B trigger (vs 10BB!); (3) Sec. 17 breach (₹8 L legacy Deccan Commercial Bank grant) & FC→Local sweep clue; and (4) Stage 2–3 plan (₹12 L Sub-Grant, ₹90 L Direct Field, Local Bank trace).',
      guidanceNote:
        'Cite exact figures (₹360 L, ₹220 L, ₹150 L, ₹30 L, ₹8 L, ₹12 L) and mark FCRA/Tax rules.',
      recommendedWords: '150–220 words',
      minWordCount: 94,
      modelAnswer: [
        'STAGE 1 PLANNING MEMO — AASHA RURAL HEALTH FOUNDATION (FY 2025–26)',
        '1. Draft Baseline (EX-02): Balanced TB = ₹360.00 L. Draft Income = ₹220.00 L (FC ₹150 + Int. ₹5 + Domestic ₹65); Draft Exp = ₹180.00 L; Draft Surplus = ₹40.00 L (Draft BS = ₹180.00 L). Sec. 8 FCRA 20% admin cap = ₹30.00 L (Draft = ₹30.00 L — zero buffer!).',
        '2. Registration & Tax Form (EX-01/04): FCRA 063160942 valid until 30 Sep 2026 (Form FC-3C renewal). Receiving foreign contributions mandates Form 10B (NOT 10BB!).',
        '3. Sec. 17 Banking Red Flags (EX-03): ₹8.00 L European grant arrived in legacy Deccan Commercial Bank (bypassing National Industrial Bank New Delhi); informal FC→Local sweep breaches non-commingling.',
        '4. Stages 2–3 Plan: Audit ₹12 L Sub-Grant (Sec. 7 ban), ₹90 L Direct Field for disguised admin, trace all FC→Local sweeps, and segregate FC-funded PPE.',
      ],
      keyTerms: [
        { term: '220.00', aliases: ['360.00', '40.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '30.00', aliases: ['20%', '150.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Form 10B', aliases: ['10B', 'Deccan Commercial Bank', '8.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'Sec. 17', aliases: ['sweep', 'Sec. 7', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Draft Baseline & ₹30.00 L (20%) Admin Cap',
          detail: 'Reports ₹360 L TB, ₹220 L Income, ₹40 L Surplus & ₹30 L cap (zero headroom).',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Form 10B Trigger & FCRA Renewal',
          detail: 'Explains why FC > ₹0 triggers Form 10B (not 10BB) & notes 30 Sep 2026 renewal with.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Sec. 17 Deccan Commercial Bank Breach, Sweep Clue & Stage 2–3 Plan',
          detail: 'Flags ₹8 L Deccan Commercial Bank grant, FC→Local sweep & ₹12 L Sub-Grant driving Stages 2–3.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Include ₹360 L TB, ₹220 L Income, ₹30 L (20%) admin cap, Form 10B & 30 Sep 2026 renewal.',
        level2: 'Flag ₹8 L Deccan Commercial Bank grant, FC→Local sweep clue & ₹12 L Sub-Grant.',
        level3: 'Mark FCRA 2020, MHA Rules & Income-tax provisions.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect FCRA/Form 10B File, Bank Mandate Email, Prior-Year FC-4 Ack, and Water-Jar Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'Legacy Deccan Commercial Bank Foreign Grant (EX-03)',
        description: '₹8.00 L European grant wired into Regional Deccan Commercial Bank instead of National Industrial Bank New Delhi',
        recordedAmountLabel: '₹8.00 L Breach',
        vouchingResult: 'SEC. 17 EXCEPTION: Bypassed designated National Industrial Bank New Delhi FCRA Account!',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'FC→Local Bank Sweep Rule (EX-03)',
        description: 'Informal transfers from FC Utilisation Account into Local Domestic Bank',
        recordedAmountLabel: 'Commingling Risk',
        vouchingResult: 'CONTROL & SEC. 17 RED FLAG: Triggers 100% Stage 3 bank-sweep trace!',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'Office Water-Jar Bill (EX-06)',
        description: 'Domestic-funded drinking water paid digitally',
        recordedAmountLabel: '₹0.08 L Dom.',
        vouchingResult: 'Clean comparator: Unrelated routine domestic expense.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Finding — Sec. 17 Deccan Commercial Bank Receipt, Sweep Clue & Form 10B',
        prompt: 'Record the FCRA setup exceptions carrying into Stages 2–3.',
        modelCondition: '₹8 L foreign grant bypassed National Industrial Bank New Delhi; informal FC→Local sweep rule; Draft Admin at 20.00% ceiling.',
        modelCriteria: 'FCRA Sec. 17, 7, 8 & Form 10B.',
        modelEffect: 'Mandates Stage 2 Sub-Grant/Admin audit & Stage 3 Domestic Bank sweep trace.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: '₹8.00 L Legacy Deccan Commercial Bank Receipt & Sweep Red Flag (EX-03)',
      summary: 'Caught Sec. 17 non-SBI foreign inflow and refused to ignore informal FC→Local bank sweeps.',
      provingExhibitIds: ['s1-ex-03', 's1-ex-04'],
      standardReference: 'FCRA Sec. 17',
      detectionCalculationIds: ['s1-calc-01', 's1-calc-02'],
      detectionDecisionIds: ['s1-dec-01', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-01', 's1-smp-02'],
    },
    {
      id: 's1-iss-02',
      title: 'Form 10B Trigger & 30 Sep 2026 Renewal (EX-01)',
      summary: 'Correctly identified Form 10B (NOT 10BB) triggered by foreign contributions even under ₹5 Cr income.',
      provingExhibitIds: ['s1-ex-01', 's1-ex-04'],
      standardReference: 'Rule 16CC/17B',
      detectionDecisionIds: ['s1-dec-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why does an NGO receiving ₹150 L foreign contribution file Form 10B instead of Form 10BB even though total income is below ₹5 Crore?',
      standardReference: 'Rule 16CC / 17B',
      suggestedAnswer:
        'Under the revised trust audit rules, receiving ANY foreign contribution independently triggers the more comprehensive Form 10B report regardless of the ₹5 Crore threshold.',
    },
    {
      id: 's1-fu-02',
      question: 'Which bank branch is legally mandated under FCRA Sec. 17 (post-2020 Amendment) to receive foreign contributions first?',
      standardReference: 'FCRA, 2010 Sec. 17',
      suggestedAnswer:
        'The designated "FCRA Account" at National Industrial Bank (National Industrial Bank), New Delhi Main Branch. Funds may subsequently be transferred to scheduled bank FCRA utilisation accounts, NEVER into domestic/local accounts.',
    },
  ],
};
