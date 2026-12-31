import type { InterCaseDefinition } from '../types';
import { ENT_BANK_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_BANK_STAGE_1: InterCaseDefinition = {
  id: 'ent-bank-stage-1',
  clientId: 'ent-bank',
  caseCode: 'ENT-BANK-S1',
  mode: 'inter',
  title: 'Stage 1: Appointment, Scope & LFAR Format',
  subtitle:
    'Deccan Pragati Bank (Shivaji Nagar, 0418) · Draft Profit ₹270.00 L · Advances ₹8,500.00 L · Restructuring Clue!',
  auditType:
    'Bank Branch Complete Audit (Stage 1 of 4) — Scheduled Commercial Bank Branch (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Bank Branch Scope, MOC & LFAR',
      penaltyPoints: 3,
      summary:
        'A statutory bank-branch audit pairs the Branch Audit Report & Memorandum of Changes (MOC) with the Revised Long Form Audit Report (LFAR) — starting with scanning large "Standard" files for disguised restructuring!',
      keyPoints: [
        'Draft TB (EX-02): Income ₹950 L (₹860 Int. + ₹90 Comm.) − Expenses ₹680 L = Draft Profit ₹270.00 L!',
        'Gross Advances (EX-02): Standard ₹8,200 L + Flagged NPA ₹300 L = ₹8,500.00 L (Draft GNPA = 3.53%)!',
        'Hidden Issue 1 (EX-03): Margin notes flag *Aarya Textiles* (₹450 L, Aug 2025 restructuring) & *Sahyadri Cold Chain* (₹250 L, stagnant CC) inside "Standard"!',
      ],
      references: [
        'Banking Regulation Act, 1949 & Revised LFAR',
        'RBI IRAC Master Circular — Restructuring & 90-DPD',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹400.00 L HO Treasury bond (EX-06). Focus on Draft TB (EX-02), Credit Margin Note (EX-03), and LFAR Alerts (EX-04).',
        level2: 'Spot *Aarya Textiles* (₹450 L restructuring) & *Sahyadri Cold Chain* (₹250 L stagnant CC) + vault cash limit!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract Draft Expenses (₹460 + ₹220 = ₹680.00 L) from Draft Income (₹860 + ₹90 = ₹950.00 L) in EX-02.',
        level2: '950.00 − 680.00.',
        level3: 'Draft Branch Profit = 270.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Add Standard Advances (₹8,200.00 L) and Flagged NPAs (₹300.00 L) in EX-02.',
        level2: '8200.00 + 300.00.',
        level3: 'Draft Gross Advances = 8500.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a branch auditor skip pulling the full restructuring file for a ₹450 L account labeled "Standard" in CBS?',
        level2: 'NO — CBS asset tags NEVER substitute for reviewing sanction notes & IRAC restructuring rules!',
        level3: 'Flag ₹700 L (*Aarya* + *Sahyadri*) for full Stage 3 IRAC & restructuring verification!',
      },
      'written-report': {
        level1: 'Cite ₹15,000 L TB, ₹270 L Draft Profit, ₹8,500 L Gross Advances (3.53% Draft GNPA).',
        level2: 'Flag *Aarya* (₹450 L), *Sahyadri* (₹250 L), ₹250 L cash limit, DEAF & inter-branch scope.',
        level3: 'Note clean ₹400 L Treasury bond & mark RBI IRAC / LFAR ``.',
      },
    },
  },

  briefing: {
    clientName: 'Deccan Pragati Bank Ltd. — Shivaji Nagar Branch (0418)',
    entityProfile: 'Stage 1 — Audit Appointment, Scope, TB & LFAR Planning (FY 2025–26)',
    roleTitle: 'Branch Audit Senior — Stage 1: Planning & File Scan',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Banking Regulation Act, 1949 Secs. 26A, 29–30',
      'RBI IRAC Master Circular & Revised LFAR',
      'ICAI Guidance Note on Audit of Banks',
    ],
    background: [
      'You are auditing Shivaji Nagar Branch (Code 0418) of Deccan Pragati Bank Ltd., showing ₹270.00 L Draft Profit, ₹12,800.00 L deposits, and ₹8,500.00 L gross advances (Draft GNPA 3.53%!).',
      'Right inside your pre-audit file scan, handwritten margin notes expose two suspicious "Standard" borrowers totalling ₹700.00 L: *Aarya Textiles LLP* (₹450 L, Aug 2025 restructuring!) and *Sahyadri Cold Chain* (₹250 L stagnant CC).',
      'Lock your Stage 1 baseline, plan Stage 2’s surprise cash/DEAF/inter-branch checks, and prepare to pull both loan files in Stage 3.',
    ],
    objectives: [
      'Compute Draft Branch Profit = ₹270.00 L (₹950 − ₹680 L).',
      'Compute Draft Gross Advances Total = ₹8,500.00 L (₹8,200 + ₹300 L).',
      'Flag *Aarya Textiles* (₹450 L) & *Sahyadri Cold Chain* (₹250 L) for Stage 3.',
      'Schedule Stage 2 surprise cash count, DEAF & inter-branch ageing checks.',
    ],
    financialSnapshot: [
      { label: 'Draft Trial Balance', value: '₹15,000.00 L', sublabel: 'Dr. = Cr. Exact' },
      { label: 'Draft Branch Profit', value: '₹270.00 Lakhs', sublabel: 'Before MOC cuts!' },
      { label: 'Gross Advances', value: '₹8,500.00 L', sublabel: 'Draft GNPA = 3.53%!' },
      { label: 'Risk Flagged Files', value: '₹700.00 Lakhs', sublabel: 'Aarya ₹450 + Sahyadri ₹250' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Vikram Gokhale: "A 3.53% Gross NPA branch with ₹280 L vault cash and a handwritten `keep Standard` note? Pull the cash box first thing in Stage 2, then dissect those two files in Stage 3!"',
  },

  exhibits: ENT_BANK_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft Branch Profit Before MOC (₹ Lakhs)',
      prompt:
        'Using EX-02, compute Draft Branch Profit (Interest Earned ₹860 L + Commission ₹90 L minus Interest Paid ₹460 L + OpEx ₹220 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 270.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 270.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Income = ₹860.00 L + ₹90.00 L = ₹950.00 L. Draft Expenses = ₹460.00 L + ₹220.00 L = ₹680.00 L. Draft Branch Profit = ₹950.00 − ₹680.00 = ₹270.00 Lakhs!',
      hints: {
        level1: 'Subtract ₹680.00 L expenses from ₹950.00 L total income.',
        level2: '950.00 − 680.00.',
        level3: 'Draft Branch Profit = 270.00 ₹ Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Draft Gross Advances Total (₹ Lakhs)',
      prompt:
        'Using EX-02, sum Standard Advances (₹8,200.00 L) and Flagged NPAs (₹300.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 8500.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 8500.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Standard Advances ₹8,200.00 L + Flagged NPAs ₹300.00 L = ₹8,500.00 Lakhs (Draft GNPA = 300 / 8,500 × 100 = 3.53%!).',
      hints: {
        level1: 'Add the two advances debit lines in EX-02.',
        level2: '8200.00 + 300.00.',
        level3: 'Draft Gross Advances = 8500.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Credit Officer Margin Note on ₹700 L "Standard" Loans (EX-03)',
      context:
        'CBS classifies *Aarya Textiles* (₹450 L, Aug 2025 restructuring) and *Sahyadri Cold Chain* (₹250 L stagnant CC) as "Standard."',
      prompt: 'How must the branch auditor plan around this clue?',
      options: [
        {
          id: 'opt-b',
          text: 'Do not rely on CBS "Standard" tags — treat ₹700.00 L as high NPA risk and inspect files under RBI IRAC 90-DPD/restructuring norms.',
        },
        {
          id: 'opt-a',
          text: 'Trust CBS automation directly since system-generated asset classification tags rarely contain manual errors or overrides.',
        },
        {
          id: 'opt-c',
          text: 'Skip *Sahyadri Cold Chain* (₹250 L) because ₹5 L landed during March, reducing any immediate concern over its stagnation.',
        },
        {
          id: 'opt-d',
          text: 'Audit only the ₹300 L already-flagged NPAs and exclude CBS "Standard" loans entirely from the Stage 3 sample to conserve audit hours for treasury verification.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'RBI IRAC Master Circular & SA 315',
      debriefExplanation:
        'CBS cannot always detect manual evergreening, restructuring suppressions, or circular ₹5 L credits — human judgment & loan-file reading are the heart of bank branch audit!',
      hints: {
        level1: 'Does CBS tagging alone prove a restructured account qualifies as "Standard"?',
        level2: 'NO — pull both full loan files (*Aarya* + *Sahyadri*) in Stage 3!',
        level3: 'Elevate ₹700 L to high NPA risk and inspect thoroughly in Stage 3.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Cash Retention, DEAF & Inter-Branch Planning (EX-04)',
      context:
        'Branch book cash is ₹280.00 L (above HO ₹250.00 L retention cap), plus potential >10-yr unclaimed deposits & >6-month inter-branch pending items.',
      prompt: 'Which Stage 2 audit procedures are mandatory?',
      options: [
        {
          id: 'opt-a',
          text: 'Run an unannounced cash count (₹250 L cap), verify >10-yr DEAF transfers (Sec. 26A BR Act), and age >6-mo inter-branch items for LFAR.',
        },
        {
          id: 'opt-b',
          text: 'Accept yesterday’s signed Head Cashier vault slip without performing a physical count of currency notes or bundles.',
        },
        {
          id: 'opt-c',
          text: 'Skip inter-branch reconciliation ageing since Head Office consolidates pending branch entries eventually at year-end.',
        },
        {
          id: 'opt-d',
          text: 'Focus Stage 2 procedures solely on verifying the ₹400 L HO Treasury bond balance and defer vault cash, DEAF, and inter-branch reviews to the next quarter.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'Revised LFAR & Sec. 26A BR Act',
      debriefExplanation:
        'Revised LFAR specifically calls for reporting vault-limit breaches, DEAF transfer compliance, and long-pending inter-branch entries >6 months!',
      hints: {
        level1: 'Should a vault cash count be announced in advance or unannounced?',
        level2: 'Unannounced joint count — plus DEAF & >6-month inter-branch ageing!',
        level3: 'Schedule surprise cash count, DEAF review & inter-branch ageing in Stage 2.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Branch Manager Calls Margin Note "Draft Discussion Only"',
      context:
        'Branch Manager asks you to ignore the handwritten note on *Aarya Textiles* because "Central Office hasn’t downgraded CBS."',
      dialogue: [
        {
          speaker: 'Branch Manager',
          role: 'Shivaji Nagar Branch (0418)',
          statement:
            'Look, if *Aarya Textiles* were an NPA, CBS would turn red! That note is just old credit banter — let’s skip it and save time.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Stand firm: substance overrides CBS tags. Pull *Aarya* (₹450 L) and *Sahyadri* (₹250 L) files and statements under RBI IRAC.',
        },
        {
          id: 'opt-a',
          text: 'Drop *Aarya Textiles* from the sample since CBS currently displays a green "Standard" status tag.',
        },
        {
          id: 'opt-b',
          text: 'Ask the Credit Officer to erase the handwritten margin note so it does not clutter the permanent audit working paper file.',
        },
        {
          id: 'opt-d',
          text: 'Check only whether *Aarya Textiles* maintains an active fire insurance policy and omit reviewing restructuring deeds or account statements to save branch staff time.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'RBI IRAC Norms & Professional Skepticism',
      debriefExplanation:
        'Manual suppression inside CBS is the single biggest cause of branch NPA divergence — ALWAYS inspect the underlying restructuring deed & account conduct!',
      hints: {
        level1: 'Does CBS showing "Standard" relieve the auditor from inspecting a restructuring file?',
        level2: 'NEVER — substance governs IRAC classification!',
        level3: 'Pull both full files (*Aarya* + *Sahyadri*) in Stage 3.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — TB, LFAR Scope & Restructuring Flag',
      prompt:
        'Draft a concise Stage 1 planning memo summarizing: (1) Draft TB (₹15,000 L), Draft Profit (₹270 L) & Gross Advances (₹8,500 L; Draft GNPA 3.53%); (2) Margin-note clues on *Aarya Textiles* (₹450 L restructured) & *Sahyadri Cold Chain* (₹250 L stagnant CC); (3) Stage 2 vault cash (₹250 L limit), DEAF & inter-branch plan; and (4) Clean ₹400 L Treasury bond + `` refs.',
      guidanceNote:
        'Cite exact figures (₹15,000 L, ₹270 L, ₹8,500 L, 3.53%, ₹450 L, ₹250 L, ₹400 L) & mark RBI/LFAR ``.',
      recommendedWords: '140–210 words',
      minWordCount: 91,
      modelAnswer: [
        'STAGE 1 PLANNING MEMO — DECCAN PRAGATI BANK, SHIVAJI NAGAR BRANCH (0418)',
        '1. Financial Baseline: Balanced Draft TB = ₹15,000.00 L (Dr. = Cr.); Draft Income ₹950 L − Expenses ₹680 L = Draft Profit ₹270.00 L. Gross Advances = ₹8,500.00 L (Standard ₹8,200 L + Flagged NPA ₹300 L = 3.53% Draft GNPA).',
        '2. High-Risk Credit Clues (EX-03): Two "Standard" accounts totalling ₹700 L flagged for Stage 3 — *Aarya Textiles LLP* (₹450 L, Aug 2025 restructuring/FITL) and *Sahyadri Cold Chain* (₹250 L stagnant CC w/ single ₹5 L March entry).',
        '3. Stage 2 Scope (EX-04): Surprise vault count (book ₹280 L vs ₹250 L HO limit), >10-yr DEAF transfers (Sec. 26A BR Act), and >6-month inter-branch ageing inside ₹3,920 L. Clean comparator: ₹400 L HO Treasury bond verified.',
        '4. Deliverables: Branch Report, MOC & Revised LFAR.',
      ],
      keyTerms: [
        { term: '270.00', aliases: ['15000', '15,000', '8500'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Aarya', aliases: ['450', 'restructuring', 'Sahyadri'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'DEAF', aliases: ['250', 'LFAR', 'inter-branch'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['400', 'IRAC', '3.53'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Draft TB, Profit & Advances',
          detail: 'States ₹15,000 L TB, ₹270 L Profit, ₹8,500 L Advances & 3.53% Draft GNPA.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Restructuring & CC Red Flags',
          detail: 'Flags *Aarya* (₹450 L) & *Sahyadri* (₹250 L) for Stage 3 IRAC check.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Stage 2 LFAR Scope & Clean Bond',
          detail: 'Covers cash limit, DEAF, inter-branch & clean ₹400 L bond.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Open with ₹15,000 L TB, ₹270 L Draft Profit & ₹8,500 L Gross Advances.',
        level2: 'Highlight *Aarya* (₹450 L restructured) & *Sahyadri* (₹250 L stagnant CC).',
        level3: 'Include Stage 2 vault/DEAF/inter-branch scope & clean ₹400 L bond ``.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Credit Margin Note, LFAR Alerts, and HO Treasury Bond Confirmation.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'Credit Margin Note (EX-03)',
        description: 'Scan large "Standard" borrower files for restructuring clues',
        recordedAmountLabel: '₹700 L Flagged',
        vouchingResult: 'EXCEPTION: Aarya (₹450 L) & Sahyadri (₹250 L) need Stage 3 audit!',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'LFAR Planning Alerts (EX-04)',
        description: 'Cash retention ₹250 L, DEAF >10 yrs & inter-branch ageing',
        recordedAmountLabel: '3 Stage 2 Checks',
        vouchingResult: 'SCOPE SET: Drives Stage 2 surprise cash & DEAF testing!',
        linkedExhibitId: 's1-ex-04',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'HO Treasury SGL Bond (EX-06)',
        description: '7.15% State Development Loan custody check',
        recordedAmountLabel: '₹400.00 L Valid',
        vouchingResult: 'Clean comparator: SGL custody & coupon verified.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Finding — Hidden Restructuring & CC Clues',
        prompt: 'Record Condition, Criteria & Effect carrying into Stages 2–3.',
        modelCondition: 'Margin notes show Aug 2025 restructuring on Aarya (₹450 L) & stagnant CC on Sahyadri (₹250 L).',
        modelCriteria: 'RBI IRAC Master Circular & Revised LFAR.',
        modelEffect: 'Mandates full Stage 3 loan-file & bank-statement testing!',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Credit Margin Note Exposes ₹700 L High-Risk Loans',
      summary: 'Refused blind CBS reliance; flagged *Aarya* (₹450 L) & *Sahyadri* (₹250 L) for Stage 3.',
      provingExhibitIds: ['s1-ex-03', 's1-ex-05'],
      standardReference: 'RBI IRAC Norms',
      detectionCalculationIds: ['s1-calc-01', 's1-calc-02'],
      detectionDecisionIds: ['s1-dec-01', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-01'],
    },
    {
      id: 's1-iss-02',
      title: 'LFAR Scope: Cash Limit, DEAF & Inter-Branch',
      summary: 'Planned surprise cash count (vs ₹250 L cap), DEAF & >6-month inter-branch ageing.',
      provingExhibitIds: ['s1-ex-04'],
      standardReference: 'Revised LFAR & Sec. 26A BR Act',
      detectionCalculationIds: [],
      detectionDecisionIds: ['s1-dec-02'],
      detectionSampleIds: ['s1-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'What is the purpose of a Memorandum of Changes (MOC) in a bank branch audit?',
      standardReference: 'ICAI Guidance Note on Audit of Banks',
      suggestedAnswer:
        'An MOC quantifies every branch-level profit, asset, NPA-downgrade, and provisioning adjustment proposed by the branch auditor so Head Office can incorporate them cleanly into the bank’s consolidated financial statements.',
    },
    {
      id: 's1-fu-02',
      question: 'How does the Revised LFAR differ from the main Branch Statutory Audit Report?',
      standardReference: 'RBI Revised LFAR Circular',
      suggestedAnswer:
        'The Branch Report states the overall audit opinion on financial statements, whereas LFAR is a detailed operational/control questionnaire covering cash, advances, NPAs, inter-branch, deposits, and branch compliance submitted for RBI/management supervision.',
    },
  ],
};
