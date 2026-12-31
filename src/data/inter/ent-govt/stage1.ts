import type { InterCaseDefinition } from '../types';
import { ENT_GOVT_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_GOVT_STAGE_1: InterCaseDefinition = {
  id: 'ent-govt-stage-1',
  clientId: 'ent-govt',
  caseCode: 'ENT-GOVT-S1',
  mode: 'inter',
  title: 'Stage 1: Authority, Grants & Appropriation Baseline',
  subtitle:
    'Demand No. 42 (₹1,200.00 L Voted Grant vs ₹1,190.00 L Draft Exp) — Solo ₹32 L Sanction & ₹25 L Illegal Re-Appropriation Clue!',
  auditType:
    'Government Department Complete Audit (Stage 1 of 4) — Directorate of Rural Irrigation & Minor Works (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Appropriation Audit & Financial Powers',
      penaltyPoints: 3,
      summary:
        'Government Audit goes beyond arithmetic: verify Legislative authority (Appropriation Act), competent sanction (DFPR), proper head-of-account classification (zero Capital↔Revenue shifts!), propriety, and physical stock.',
      keyPoints: [
        'Total Voted Grant (EX-01): Revenue ₹700.00 L + Capital ₹500.00 L = ₹1,200.00 L!',
        'Draft Booked Exp (EX-02): Revenue ₹685.00 L (₹485+₹190+₹10) + Capital ₹505.00 L = ₹1,190.00 L (already ₹5 L over Capital!).',
        'Stage 1 Triggers (EX-03): Solo ₹32 L IT sanction (> ₹20 L DFPR cap!) & ₹25 L illegal Capital→Revenue head shift!',
      ],
      references: [
        'Constitution Arts. 148–151, 204–205 & C&AG (DPC) Act, 1971',
        'GFR 2017 & State DFPR Sanction Rules',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the ₹0.19 L stationery bill (EX-06). Focus on Appropriation Act (EX-01), Draft TB (EX-02), and Director Note (EX-03).',
        level2: 'Spot ₹505 L Capital > ₹500 L grant, solo ₹32 L IT sanction & ₹25 L Revenue bills shifted into Capital!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add Revenue Section (₹700.00 L) and Capital Section (₹500.00 L) in EX-01.',
        level2: '700.00 + 500.00.',
        level3: 'Total Voted Appropriation Grant = 1200.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Sum Revenue Exp (₹485 + ₹190 + ₹10 = ₹685 L) and Capital Exp (₹505 L) in EX-02.',
        level2: '685.00 + 505.00.',
        level3: 'Draft Total Booked Expenditure = 1190.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a Director shift ₹25.00 L of Revenue bills into the Capital Works head to create "savings"?',
        level2: 'Check EX-01 & EX-04: Capital→Revenue re-appropriation without Legislative/Finance approval is ILLEGAL!',
        level3: 'Reject the ₹10 L saving claim & launch Stage 2 vouching of sanctions, propriety & the ₹25 L head shift!',
      },
      'written-report': {
        level1: 'Cite ₹1,200 L Grant, ₹1,190 L Draft Exp (₹685 Rev / ₹505 Cap), solo ₹32 L IT sanction & ₹25 L illegal shift.',
        level2: 'Note prior AG IR warnings (2-yr unverified stores & withheld March bills) + clean ₹0.19 L stationery.',
        level3: 'Trigger Stage 2 sanction/propriety testing & Stage 3 stores/works audit; mark.',
      },
    },
  },

  briefing: {
    clientName: 'Directorate of Rural Irrigation & Minor Works',
    entityProfile: 'Stage 1 — Authority, Appropriation Grants & Planning (Demand No. 42, FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Appropriation & Financial Powers Scope',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Constitution Arts. 148–151 & 204–205 (Appropriation & Excess)',
      'C&AG (DPC) Act, 1971 — Sec. 13 & Sec. 17',
      'GFR 2017 & State DFPR / Treasury Rules',
    ],
    background: [
      'You are opening a C&AG-pattern inspection audit of the Directorate of Rural Irrigation & Minor Works (Demand No. 42, ₹1,400.00 L Balanced Trial Balance). Officials boast of "₹10.00 L overall savings" (₹1,190 L spent vs ₹1,200 L Grant).',
      'Yet the Appropriation schedule & internal Director file note immediately expose trouble: Capital is ALREADY ₹5.00 L over its ₹500 L grant, ₹25.00 L of Revenue bills were shoved into Capital Works, and the Director solo-approved a ₹32.00 L IT contract above his ₹20.00 L DFPR ceiling!',
      'Confirm Appropriation baselines and launch Stage 2’s forensic sanction, propriety & re-appropriation audit.',
    ],
    objectives: [
      'Compute Total Voted Grant (₹1,200.00 L) and Draft Booked Expenditure (₹1,190.00 L).',
      'Flag Capital section already exceeding ₹500.00 L grant (at ₹505.00 L).',
      'Flag solo ₹32.00 L IT sanction (> ₹20 L DFPR) & ₹25.00 L illegal Capital↔Revenue shift.',
      'Carry prior AG warnings (unverified stores & withheld bills) into Stages 2–3.',
    ],
    financialSnapshot: [
      { label: 'Total Voted Grant', value: '₹1,200.00 Lakhs', sublabel: 'Rev ₹700 L + Cap ₹500 L' },
      { label: 'Draft Booked Exp', value: '₹1,190.00 Lakhs', sublabel: 'Rev ₹685 L + Cap ₹505 L' },
      { label: 'DFPR Director Cap', value: '₹20.00 Lakhs', sublabel: '₹32 L IT order exceeds!' },
      { label: 'Shift Flagged', value: '₹25.00 Lakhs', sublabel: 'Rev bills in Capital!' },
    ],
    partnerMemo:
      'Audit Officer Engagement Partner Pradeep Nair: "In Government Audit, \'overall saving\' means nothing if Revenue hides inside Capital or bills sit in drawers. Test EVERY rupee against the Appropriation Act and DFPR ceiling!"',
  },

  exhibits: ENT_GOVT_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Total Voted Appropriation Grant — Demand No. 42 (₹ Lakhs)',
      prompt:
        'Using the Appropriation Act Extract (EX-01), calculate the Total Voted Grant (Revenue Section + Capital Section) for Demand No. 42 in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 1200.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 1200.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-01'],
      solutionSteps:
        'Revenue Section Voted Grant ₹700.00 L + Capital Section Voted Grant ₹500.00 L = ₹1,200.00 Lakhs Total Voted Appropriation!',
      hints: {
        level1: 'Add Revenue Grant (₹700 L) and Capital Grant (₹500 L).',
        level2: '700.00 + 500.00.',
        level3: 'Total Voted Grant = 1200.00 ₹ Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Draft Total Booked Expenditure (₹ Lakhs)',
      prompt:
        'Using the Draft Trial Balance (EX-02), sum all Revenue and Capital expenditure heads (excluding Stores, Cash, and Treasury balances) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 1190.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 1190.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Capital Works ₹505.00 + Revenue Salaries/Office/Travel ₹485.00 + Canal Maint. ₹190.00 + PSU Advance ₹10.00 = ₹1,190.00 Lakhs! (Rev = ₹685.00 L; Cap = ₹505.00 L.)',
      hints: {
        level1: 'Add the first four debit rows of EX-02.',
        level2: '505 + 485 + 190 + 10.',
        level3: 'Draft Total Booked Expenditure = 1190.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Director Shifted ₹25.00 L Revenue Bills Into Capital Works Head (EX-01 & EX-03)',
      context:
        'File note EX-03 shows the Director instructed Accounts to book ₹25.00 L of Revenue establishment bills under Capital Works so Revenue shows ₹15 L savings.',
      prompt: 'Is this internal shifting permissible under Government financial rules?',
      options: [
        {
          id: 'opt-c',
          text: 'No — shifting Revenue to Capital without approval breaches Art. 204; test fully in Stage 2.',
        },
        {
          id: 'opt-a',
          text: 'Yes — ₹1,190 L total stays safely below the ₹1,200 L combined grant ceiling.',
        },
        {
          id: 'opt-b',
          text: 'Yes — Heads of Departments hold unlimited authority to switch budget heads.',
        },
        {
          id: 'opt-d',
          text: 'Ignore the misclassification if total Revenue establishment bills exceed ₹20.00 L in the appropriation register.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'Constitution Art. 204 & GFR Re-Appropriation',
      debriefExplanation:
        'In Government accounting, Revenue and Capital are watertight Legislative compartments! Total savings NEVER excuse hiding Revenue excess inside Capital Works.',
      hints: {
        level1: 'Does total ₹1,190 L < ₹1,200 L allow moving Revenue bills into Capital?',
        level2: 'Check EX-01 & EX-04: Capital↔Revenue shifting is strictly prohibited!',
        level3: 'Flag as illegal re-appropriation/misclassification and trace fully in Stage 2.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Solo ₹32.00 L IT Telemetry Sanction vs ₹20.00 L DFPR Ceiling (EX-03 & EX-04)',
      context:
        'The Director approved a ₹32.00 L IT upgrade contract solely at Directorate level with zero Secretary or Finance Dept. concurrence.',
      prompt: 'What audit issue does this raise under C&AG Act Sec. 13?',
      options: [
        {
          id: 'opt-a',
          text: 'Spend lacks competent sanction (+₹12 L over ₹20 L DFPR cap); vouch & draft audit observation.',
        },
        {
          id: 'opt-b',
          text: 'Valid automatically because the Director serves as Head of Department.',
        },
        {
          id: 'opt-c',
          text: 'Valid without concurrence since IT telemetry contracts promote modernization.',
        },
        {
          id: 'opt-d',
          text: 'Report the missing Finance Department sanction only if the vendor subsequently fails to deliver the software upgrade within schedule.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-03', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'C&AG Act Sec. 13 & State DFPR',
      debriefExplanation:
        'C&AG Sec. 13 requires verifying that EVERY rupee bears sanction from a competent authority. Exceeding the ₹20.00 L DFPR ceiling renders the expenditure irregular until properly addressed.',
      hints: {
        level1: 'Compare ₹32.00 L against the Director’s DFPR limit in EX-04.',
        level2: '₹32.00 L > ₹20.00 L cap (zero Finance Dept. approval!).',
        level3: 'Flag as expenditure without competent sanction for Stage 2 vouching.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Accounts Officer Boasts of "₹10.00 L Overall Departmental Savings!"',
      context:
        'The Departmental Accounts Officer claims Demand No. 42 performed cleanly because ₹1,190 L < ₹1,200 L.',
      dialogue: [
        {
          speaker: 'Departmental Accounts Officer',
          role: 'Directorate of Rural Irrigation',
          statement:
            'Look at the bottom line — ₹1,190 L spent out of ₹1,200 L voted! That’s a ₹10 L saving, so let’s skip voucher scrutiny.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Reject: Capital +₹5 L over, ₹25 L Rev shift, ₹10 L March Rush & held bills — run full Stages 2–3.',
        },
        {
          id: 'opt-a',
          text: 'Accept the ₹10 L net saving and close voucher scrutiny early to save time.',
        },
        {
          id: 'opt-c',
          text: 'Test only the ₹10 L PSU advance cheque and skip Capital Works vouchers entirely.',
        },
        {
          id: 'opt-d',
          text: 'Remove EX-03 file notes from the audit inspection file because overall Demand No. 42 spend stayed under ₹1,200 L.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-02', 's1-ex-03', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'Appropriation Audit & SA 315 / C&AG Sec. 13',
      debriefExplanation:
        'A neat bottom-line variance often hides misclassifications, unapproved sanctions, March-Rush parking, and unbooked liabilities! Stage 2 & Stage 3 will expose the true ₹35.00 L excess over grant.',
      hints: {
        level1: 'Check Capital Works (₹505 L vs ₹500 L) AND the ₹25 L shift + prior AG warning of withheld March bills.',
        level2: 'Remember ₹10 L PSU cheque dated 28 March!',
        level3: 'Reject the excuse and execute full Stage 2 sanction/propriety + Stage 3 stores/works audit.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — Appropriation Baseline & Sanction Risks',
      prompt:
        'Draft a planning memo covering: (1) Voted Grant ₹1,200.00 L (Rev ₹700 L / Cap ₹500 L) vs Draft Exp ₹1,190.00 L (Rev ₹685 L / Cap ₹505 L); (2) Solo ₹32.00 L IT sanction (> ₹20 L DFPR cap) & ₹25.00 L illegal Capital↔Revenue shift; (3) ₹10.00 L 28 Mar PSU advance (March-Rush risk) & prior AG warnings (2-yr unverified stores & withheld bills); and (4) Stage 2–3 testing scope.',
      guidanceNote:
        'Cite exact figures (₹1,200 L, ₹700 L, ₹500 L, ₹1,190 L, ₹685 L, ₹505 L, ₹32 L, ₹25 L, ₹10 L), clean ₹0.19 L bill & tags.',
      recommendedWords: '150–220 words',
      minWordCount: 97,
      modelAnswer: [
        'STAGE 1 AUDIT PLANNING MEMO — DEMAND NO. 42 (RURAL IRRIGATION)',
        '1. Appropriation Baseline (EX-01/02): Total Voted Grant = ₹1,200.00 L (Rev ₹700 L + Cap ₹500 L). Draft TB (₹1,400.00 L) shows Draft Exp = ₹1,190.00 L (Rev ₹685 L + Cap ₹505 L — already ₹5 L over Capital grant!).',
        '2. Key Authority & Shift Triggers (EX-03/04): (a) ₹32.00 L IT telemetry contract approved by Director alone (exceeds ₹20.00 L DFPR cap by ₹12 L); (b) ₹25.00 L Revenue bills shifted into Capital Works (illegal re-appropriation violating Art. 204); (c) ₹10.00 L 28 Mar PSU advance signals March-Rush parking.',
        '3. Prior AG Risks (EX-05): 2 years without physical stores verification & risk of withheld March contractor bills. Stationery bill (₹0.19 L) verified clean.',
        '4. Next Steps: Stage 2 audits sanctions, propriety & head shifts; Stage 3 audits stores, pending works bills & true Excess over Grant.',
      ],
      keyTerms: [
        { term: '1,200', aliases: ['1,190', '700', '500'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '32.00', aliases: ['DFPR', '20.00', 'sanction'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '25.00', aliases: ['re-appropriation', 'Capital', 'Revenue'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['March', 'Stage 2', 'stores'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Appropriation & Draft TB Baseline',
          detail: 'States ₹1,200 L Grant (₹700/₹500) & ₹1,190 L Draft Exp (₹685/₹505, ₹5 L Cap excess).',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Sanction, Shift & Prior Risk Flags',
          detail: 'Flags solo ₹32 L IT sanction, ₹25 L illegal shift, ₹10 L PSU cheque & prior AG IR warnings.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Clean Sample & Stage 2–3 Scope',
          detail: 'Notes clean ₹0.19 L stationery bill & launches Stage 2/3 testing.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cite ₹1,200 L Grant, ₹1,190 L Draft Exp, ₹32 L solo sanction, ₹25 L shift & ₹10 L PSU advance.',
        level2: 'Mention prior AG IR warnings (stores + withheld bills) & clean ₹0.19 L stationery bill.',
        level3: 'Link straight to Stage 2 (sanctions/propriety) and Stage 3 (stores/pending bills/excess).',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Appropriation Act, Draft TB, Director Note, and Stationery Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'Director File Note (EX-03)',
        description: 'Solo ₹32 L IT sanction + ₹25 L Capital↔Revenue shift',
        recordedAmountLabel: '₹57.00 L Flags',
        vouchingResult: 'HIGH RISK: Triggers Stage 2 sanction, propriety & re-appropriation audit!',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Draft TB — Capital & PSU Advance (EX-02)',
        description: '₹505 L Capital (> ₹500 L Grant) + ₹10 L 28 Mar PSU cheque',
        recordedAmountLabel: '₹15.00 L Alert',
        vouchingResult: 'EXCEPTION: Immediate Capital excess & March-Rush parking risk!',
        linkedExhibitId: 's1-ex-02',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'HQ Stationery GeM Bill (EX-06)',
        description: 'Routine office registers & supplies under petty limit',
        recordedAmountLabel: '₹0.19 L Valid',
        vouchingResult: 'Clean comparator: Properly sanctioned & GeM-verified.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Planning Finding — Authority & Re-Appropriation Risks',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 2.',
        modelCondition: 'Solo ₹32 L IT sanction, ₹25 L Rev→Cap shift, ₹505 L Capital (> ₹500 L) & ₹10 L 28 Mar cheque.',
        modelCriteria: 'Constitution Art. 204, C&AG Sec. 13 & State DFPR / GFR.',
        modelEffect: 'Reject "overall saving" claim; launch full Stage 2 sanction & propriety testing.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Appropriation Baseline & Draft Capital Excess',
      summary: 'Reconciled ₹1,200 L Voted Grant vs ₹1,190 L Draft Exp (spotting Capital already ₹5 L over ₹500 L!).',
      provingExhibitIds: ['s1-ex-01', 's1-ex-02'],
      standardReference: 'Constitution Art. 204',
      detectionCalculationIds: ['s1-calc-01', 's1-calc-02'],
      detectionDecisionIds: ['s1-dec-03'],
      detectionSampleIds: ['s1-smp-02'],
    },
    {
      id: 's1-iss-02',
      title: 'Solo ₹32 L Sanction & ₹25 L Illegal Re-Appropriation Flag',
      summary: 'Challenged Director’s DFPR limit breach & illegal Capital↔Revenue shift before Stage 2.',
      provingExhibitIds: ['s1-ex-03', 's1-ex-04'],
      standardReference: 'C&AG Sec. 13 & DFPR',
      detectionDecisionIds: ['s1-dec-01', 's1-dec-02'],
      detectionSampleIds: ['s1-smp-01'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why does a net saving across Demand No. 42 NOT excuse exceeding the Capital Section grant?',
      standardReference: 'Constitution Arts. 204–205',
      suggestedAnswer:
        'Revenue and Capital Sections are separately voted by the Legislature — excess under one Section cannot be offset silently against savings in the other without proper Legislative/Finance approval.',
    },
    {
      id: 's1-fu-02',
      question: 'Name the four key pillars tested in C&AG expenditure audit under Sec. 13 of the C&AG (DPC) Act, 1971.',
      standardReference: 'C&AG (DPC) Act Sec. 13',
      suggestedAnswer:
        '(1) Audit against rules & orders; (2) Audit of competent sanction; (3) Audit against provision of funds; and (4) Audit of propriety (plus financial regularity/efficiency).',
    },
  ],
};
