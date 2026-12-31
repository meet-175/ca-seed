import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_SA710_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'risk-materiality',
    title: 'Unresolved Prior-Year NRV Misstatement on Lot #DS-24',
    prompt:
      'Using EX-02 and EX-03 (against EX-01), compute the NRV write-down omitted from FY 2024–25 Closing Inventory and carried forward unrestated into FY 2025–26 Opening Inventory for banned dye Lot #DS-24.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 32.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 32.0,
    tolerance: 0.25,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
    solutionSteps:
      'Lot #DS-24 was carried in FY 2024–25 Closing Inventory (₹640.00 L) at historical cost of ₹46.00 Lakhs versus recoverable salvage NRV of ₹14.00 Lakhs (confirmed by SAL-098 on 16 June 2025). Unresolved NRV Misstatement = ₹46.00 L − ₹14.00 L = ₹32.00 Lakhs (1.88× Overall Materiality of ₹17.00 L).',
    hints: {
      level1: 'Locate Lot #DS-24 historical cost and salvage NRV proceeds in EX-02 and EX-03.',
      level2: 'Unresolved Misstatement = Carried Book Cost − Recoverable Salvage NRV.',
      level3: '₹46.00 L − ₹14.00 L = ₹32.00 Lakhs.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'True Restated FY 2024–25 Profit Before Tax',
    prompt:
      'Adjust FY 2024–25 Reported PBT in EX-01 (₹320.00 Lakhs) for the omitted ₹32.00 Lakhs NRV write-down on Lot #DS-24 to determine the true restated prior-year PBT.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 288.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 288.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
    solutionSteps:
      'Because Lot #DS-24 Closing Inventory at 31 March 2025 was overstated by ₹32.00 Lakhs, FY 2024–25 COGS was understated and Reported PBT (₹320.00 L) was overstated by ₹32.00 Lakhs. True Restated FY 2024–25 PBT = ₹320.00 L − ₹32.00 L = ₹288.00 Lakhs.',
    hints: {
      level1: 'Check how an overstatement of Closing Inventory affects FY 2024–25 Profit Before Tax.',
      level2: 'True FY 2024–25 PBT = Reported FY 2024–25 PBT − Omitted NRV Write-Down.',
      level3: '₹320.00 L − ₹32.00 L = ₹288.00 Lakhs.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'True Standalone FY 2025–26 Profit Before Tax',
    prompt:
      'Because management refused to restate FY 2024–25, the ₹32.00 Lakhs loss on Lot #DS-24 was absorbed inside FY 2025–26 COGS upon June 2025 salvage sale (EX-03). Adjust Draft FY 2025–26 PBT in EX-01 (₹340.00 Lakhs) to compute the true standalone FY 2025–26 PBT.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 372.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 372.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-03'],
    solutionSteps:
      'Carrying Lot #DS-24 into FY 2025–26 Opening Inventory at ₹46.00 L instead of ₹14.00 L meant its June 2025 sale for ₹14.00 L (SAL-098) charged ₹32.00 Lakhs of prior-year impairment loss inside FY 2025–26 COGS (₹12,460.00 L). Adding back that prior-period loss gives True Standalone FY 2025–26 PBT = ₹340.00 L + ₹32.00 L = ₹372.00 Lakhs (showing +29.17% true growth vs +6.25% reported).',
    hints: {
      level1: 'Trace what happened in June 2025 when ₹46.00 L opening inventory sold for ₹14.00 L cash.',
      level2: 'True Standalone FY 2025–26 PBT = Reported Draft FY 2025–26 PBT + Prior-Year Loss Buried in FY26 COGS.',
      level3: '₹340.00 L + ₹32.00 L = ₹372.00 Lakhs.',
    },
  },
];

export const GAP_SA710_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Distinguishing SA 710 Corresponding Figures vs Comparative Financial Statements (EX-04)',
    context:
      'Before evaluating Nila Textiles & Dye-Chem Ltd.’s two-year statements (EX-01), review EX-04 to determine how auditor reporting responsibilities differ between SA 710’s two comparative frameworks.',
    prompt:
      'Which statement accurately contrasts the auditor’s opinion scope under Corresponding Figures versus Comparative Financial Statements?',
    options: [
      {
        id: 'opt-b',
        text: 'Corresponding Figures (Schedule III default): opinion covers current period only; Comparative FS: opinion covers EACH period presented.',
      },
      {
        id: 'opt-a',
        text: 'Under Corresponding Figures, the incoming auditor must re-audit and express a separate opinion on the prior year; under Comparative Financial Statements, the opinion refers exclusively to the current year.',
      },
      {
        id: 'opt-c',
        text: 'Under both frameworks, prior-period figures audited by a predecessor auditor are excluded from audit reporting unless the successor signs a joint report with the predecessor firm.',
      },
      {
        id: 'opt-d',
        text: 'Corresponding Figures applies only to listed entities; Comparative FS is mandatory for unlisted companies.',
      },
    ],
    correctOptionId: 'opt-b',
    relevantExhibitIds: ['ex-01', 'ex-04'],
    weight: 1,
    standardReference: 'SA 710 (Corresponding Figures vs Comparative FS)',
    debriefExplanation:
      'SA 710 establishes two distinct reporting approaches: (1) Under Corresponding Figures (the normal Indian Companies Act / Schedule III presentation), prior-period amounts are an integral part of current-period FS, so the auditor’s opinion refers ONLY to the current period—EXCEPT where an unresolved prior-period modification, undisclosed material misstatement, or prior-period audit history triggers specific SA 710 reporting; (2) Under Comparative Financial Statements, comparative periods are presented for comparison and the auditor’s opinion explicitly covers EACH period presented.',
    hints: {
      level1: 'Read EX-04 Section 1 carefully to compare which period(s) the Opinion section addresses under each framework.',
      level2: 'Which framework limits the Opinion to the current period by default (unless exceptions apply), and which names both years in the Opinion?',
      level3: 'Select Corresponding Figures = current period only (Indian Schedule III default) unless SA 710 exceptions apply; Comparative FS = refers to EACH period.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Evaluating Whether B.K. Iyer & Co.’s Prior-Year Qualification Persists (EX-02 vs EX-03)',
    context:
      'You cross-checked Predecessor Auditor B.K. Iyer & Co.’s 19 May 2025 report (EX-02) against Note 2.8 and June 2025 dispatch invoice SAL-098 (EX-03).',
    prompt:
      'What is the correct audit diagnosis of the prior-year Lot #DS-24 qualification in FY 2025–26?',
    options: [
      {
        id: 'opt-c',
        text: 'Unrestated FY25 Lot #DS-24 (₹46 L opening) distorted FY26 COGS by ₹32 L (> ₹17 L OM) and PBT comparability—qualification persists.',
      },
      {
        id: 'opt-a',
        text: 'Selling Lot #DS-24 in June 2025 for ₹14.00 L automatically resolved the prior-year qualification because zero units of Lot #DS-24 remain in FY 2025–26 Closing Inventory (₹690.00 L).',
      },
      {
        id: 'opt-d',
        text: 'Because FY 2025–26 Reported PBT (₹340.00 L) exceeds FY 2024–25 Reported PBT (₹320.00 L), comparability is preserved and Note 2.8 cures any SA 710 or SA 510 defect.',
      },
      {
        id: 'opt-b',
        text: 'The ₹32.00 L discrepancy is an immaterial cut-off timing shift requiring no modification under SA 710.',
      },
    ],
    correctOptionId: 'opt-c',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-06'],
    weight: 1.5,
    standardReference: 'SA 710, SA 510 & AS 5 / Ind AS 8',
    debriefExplanation:
      'EX-02 proves B.K. Iyer & Co. qualified FY 2024–25 for Lot #DS-24 (₹32.00 L NRV overstatement). EX-03 proves management failed to restate FY 2024–25 comparatives, carried the overstated ₹46.00 L balance into FY 2025–26 opening inventory, and let the June 2025 salvage sale push ₹32.00 L of prior-year impairment into FY 2025–26 COGS. That error (₹32.00 L > OM ₹17.00 L) both understates FY 2025–26 PBT (₹340.00 L vs ₹372.00 L true) and overstates FY 2024–25 PBT (₹320.00 L vs ₹288.00 L true), distorting comparability—so the prior-year qualification persists unresolved.',
    hints: {
      level1: 'Verify in EX-03 whether FY 2024–25 figures were restated and where the ₹32.00 L difference landed in FY 2025–26.',
      level2: 'Check whether ₹32.00 L exceeds Overall Materiality (₹17.00 L) and how it shifts both FY25 PBT (₹320→₹288 L) and FY26 PBT (₹340→₹372 L).',
      level3: 'Pick the diagnosis concluding the ₹32.00 L prior qualification remains unresolved, distorting FY26 COGS and two-year comparability.',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'CFO Pushback 1 — "Closing Inventory ₹690 L Is Clean, So Give an Unmodified FY26 Opinion"',
    context:
      'In EX-05, CFO Devendra Naik argues that under India’s Corresponding Figures framework, your opinion covers ONLY FY 2025–26 and that clean 31 March 2026 closing inventory (₹690.00 L) entitles the company to an Unmodified Opinion.',
    dialogue: [
      {
        speaker: 'Devendra Naik',
        role: 'Chief Financial Officer',
        statement:
          'We sold Lot #DS-24 in June 2025 and our 31 March 2026 Closing Inventory of ₹690.00 L is spotless! Since Corresponding Figures covers only FY 2025–26, issue an Unmodified Opinion.',
      },
    ],
    prompt: 'How must the engagement team respond to CFO Naik’s demand for a clean FY 2025–26 opinion?',
    options: [
      {
        id: 'opt-d',
        text: 'Reject: u/ SA 710 & SA 510, unresolved prior error hitting FY26 COGS (₹32 L > ₹17 L OM) requires a Qualified Opinion covering both years.',
      },
      {
        id: 'opt-a',
        text: 'Issue an Unmodified Opinion on FY 2025–26 with an Emphasis of Matter pointing to Note 2.8’s explanation that Lot #DS-24 was liquidated in June 2025.',
      },
      {
        id: 'opt-b',
        text: 'Issue an Unmodified Opinion because Closing Balance Sheet assets at 31 March 2026 are unadjusted and SA 710 restricts modifications strictly to Balance Sheet errors.',
      },
      {
        id: 'opt-c',
        text: 'Issue a Disclaimer of Opinion simply because the incoming auditor missed the 31 March 2025 stock count.',
      },
    ],
    correctOptionId: 'opt-d',
    relevantExhibitIds: ['ex-03', 'ex-04', 'ex-05', 'ex-06'],
    weight: 1.25,
    standardReference: 'SA 710 (Unresolved Prior Modification) & SA 510',
    debriefExplanation:
      'Under SA 710 (and SA 510), clean closing inventory does NOT cure an opening inventory / comparative misstatement when management refuses prior-period restatement. The ₹32.00 L error hits FY 2025–26 COGS directly and falsifies year-on-year profit growth (+6.25% reported vs +29.17% true). Because ₹32.00 L exceeds Overall Materiality (₹17.00 L) without being pervasive across the entire financial statements, the auditor must issue a Qualified Opinion (not Unmodified and not Disclaimer) and explain both FY26 COGS and FY25 comparability effects in the Basis for Qualified Opinion.',
    hints: {
      level1: 'Check EX-06 Section 1 on what SA 710 requires when a prior-period Qualified Opinion remains unresolved.',
      level2: 'Does an opening inventory error (₹32.00 L > OM ₹17.00 L) that distorts current-year COGS and two-year comparability require modifying the current opinion?',
      level3: 'Reject the Unmodified Opinion (and Note 2.8 EOM) and issue a Qualified Opinion covering both FY26 COGS and FY25 comparability in the Basis.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'CFO Pushback 2 — "Drop B.K. Iyer & Co. From Other Matter to Avoid Alarming Lenders"',
    context:
      'CFO Naik also demands removing any Other Matter reference to predecessor auditor B.K. Iyer & Co.’s 19 May 2025 Qualified Opinion because Deshmukh, Kulkarni & Associates is not re-auditing FY 2024–25 (EX-05).',
    dialogue: [
      {
        speaker: 'Devendra Naik',
        role: 'Chief Financial Officer',
        statement:
          'You aren’t re-auditing FY 2024–25 and Lot #DS-24 is gone—drop B.K. Iyer & Co.’s 2025 Qualified Opinion from Other Matter so our textile lenders don’t panic.',
      },
    ],
    prompt: 'What does SA 710 mandate regarding predecessor auditor reporting when comparatives were audited by another firm?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse: SA 710 requires Other Matter naming predecessor (B.K. Iyer & Co.), Qualified Opinion + reasons & date (19 May 2025).',
      },
      {
        id: 'opt-b',
        text: 'Accept omission under Corresponding Figures whenever the incoming auditor already covers the unresolved ₹32.00 L issue inside the current Basis for Qualified Opinion.',
      },
      {
        id: 'opt-c',
        text: 'Mention only that prior-year figures were audited by another firm without disclosing whether the opinion was Qualified or Unmodified, or its report date.',
      },
      {
        id: 'opt-d',
        text: 'Move B.K. Iyer & Co.’s qualification into Note 2.8 so management owns the disclosure instead.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-02', 'ex-04', 'ex-05', 'ex-06'],
    weight: 1.25,
    standardReference: 'SA 710 (Predecessor Auditor Other Matter) & SA 706',
    debriefExplanation:
      'SA 710 expressly requires an Other Matter paragraph whenever prior-period financial statements were audited by a predecessor auditor (unless prohibited by law/regulation, which does not apply here). That Other Matter paragraph must state: (a) that the prior-period FS were audited by a predecessor auditor (naming M/s B.K. Iyer & Co.), (b) the type of opinion expressed and, since it was modified, the reasons therefor (Qualified Opinion due to ₹32.00 L Lot #DS-24 NRV overstatement), and (c) the date of that report (19 May 2025).',
    hints: {
      level1: 'Review EX-04 Section 2 for the three mandatory elements of an SA 710 Predecessor Auditor Other Matter paragraph.',
      level2: 'When the predecessor issued a Qualified Opinion, can you omit the opinion type, reasons, or date (19 May 2025)?',
      level3: 'Refuse omission: retain the Other Matter citing predecessor M/s B.K. Iyer & Co., Qualified Opinion + Lot #DS-24 reason, and 19 May 2025 date.',
    },
  },
];

export const GAP_SA710_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Reconcile two-year inventory, COGS, PBT, Note 2.8, and the predecessor audit report across EX-01 to EX-08, then record structured Condition / Criteria / Effect findings.',
  minSamplesRecommended: 5,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'SMP-01',
      area: 'FY 2024–25 Audit Report (EX-02)',
      description: 'B.K. Iyer & Co. Qualified Opinion Dated 19 May 2025 (Lot #DS-24)',
      recordedAmountLabel: '₹46.00 L Cost vs ₹14.00 L NRV',
      vouchingResult:
        'KEY PREDECESSOR EXCEPTION: Predecessor auditor issued a Qualified Opinion on 19 May 2025 because banned Lot #DS-24 was held at ₹46.00 L cost vs ₹14.00 L NRV, overstating FY 2024–25 Inventory (₹640 L) and PBT (₹320 L) by ₹32.00 L (> OM ₹17.00 L).',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-02',
      referenceCode: 'SMP-02',
      area: 'Note 2.8 Restatement Check (EX-03)',
      description: 'Comparative Figures Policy & FY25 Retained Balances',
      recordedAmountLabel: '₹640.00 L Inv · ₹320.00 L PBT',
      vouchingResult:
        'UNRESOLVED RESTATEMENT EXCEPTION: Note 2.8 confirms zero retrospective restatement to FY 2024–25 comparatives. Prior-year Closing Inventory (₹640.00 L) and PBT (₹320.00 L vs ₹288.00 L true) remain overstated by ₹32.00 L.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'SMP-03',
      area: 'June 2025 Salvage Sale (EX-03)',
      description: 'Invoice #SAL-098 Liquidation of Lot #DS-24 to Western Industrial Solvents',
      recordedAmountLabel: '₹14.00 L Cash vs ₹46.00 L Opening',
      vouchingResult:
        'CURRENT COGS DISTORTION EXCEPTION: Selling ₹46.00 L carried opening inventory for ₹14.00 L on 16 June 2025 charged ₹32.00 L of prior-year impairment inside FY 2025–26 COGS (₹12,460.00 L), depressing Draft PBT from ₹372.00 L to ₹340.00 L.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-04',
      referenceCode: 'SMP-04',
      area: 'Two-Year Comparability (EX-01)',
      description: 'FY 2024–25 vs FY 2025–26 Profit Growth & Materiality Check',
      recordedAmountLabel: '₹320→₹340 L (+6.25%) vs ₹288→₹372 L (+29.17%)',
      vouchingResult:
        'COMPARABILITY DISTORTION EXCEPTION: Unrestated ₹32.00 L (1.88× OM ₹17.00 L) reverses reported profit trajectory from +29.17% true growth (₹288→₹372 L) down to +6.25% reported growth (₹320→₹340 L).',
      linkedExhibitId: 'ex-01',
      hasException: true,
    },
    {
      id: 'smp-05',
      referenceCode: 'SMP-05',
      area: 'Closing Stock Count (EX-01)',
      description: 'Physical Verification of 31 March 2026 Inventory (Lot #DS-24 = Nil)',
      recordedAmountLabel: '₹690.00 Lakhs Closing',
      vouchingResult:
        'CLEAN CLOSING BALANCE (TRAPS CFO EX-05): Physical count confirmed ₹690.00 L closing stock contains zero Lot #DS-24; however, clean closing inventory does NOT cure distorted FY26 COGS or unrestated FY25 comparatives.',
      linkedExhibitId: 'ex-05',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'SMP-06',
      area: 'PPE Roll-Forward (EX-07)',
      description: 'Two-Year Plant & Machinery WDV & Schedule II Depreciation',
      recordedAmountLabel: '₹4,120.00 L → ₹3,890.00 L',
      vouchingResult:
        'Clean comparator: Additions (₹140 L / ₹185 L) and depreciation (₹400 L / ₹415 L) reconcile 100% cleanly across both years.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
    {
      id: 'smp-07',
      referenceCode: 'SMP-07',
      area: 'Surat ETP Consent Fee (EX-08)',
      description: 'Annual GPCB/SMC Effluent Consent Renewal Fee Voucher',
      recordedAmountLabel: '₹0.65 Lakhs (< CTT ₹0.85 L)',
      vouchingResult:
        'Clean comparator: Routine annual consent fee below CTT (₹0.85 L) paid on time; zero SA 710 impact.',
      linkedExhibitId: 'ex-08',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Hidden Twist: Unresolved Prior-Year Qualification Persists (EX-02 + EX-03)',
      prompt:
        'Trace how B.K. Iyer & Co.’s 19 May 2025 Qualified Opinion combined with Note 2.8 and SAL-098 distorts both years.',
      conditionPlaceholder: 'Cite EX-02 ₹32.00 L qualification & EX-03 zero restatement / SAL-098 ₹14.00 L sale...',
      criteriaPlaceholder: 'Cite SA 710, SA 510 & AS 2 / AS 5 / Ind AS 8 prior-period rules...',
      effectPlaceholder: 'Quantify FY25 True PBT (₹288.00 L), FY26 True PBT (₹372.00 L) & Qualified Opinion...',
      modelCondition:
        'EX-02 shows predecessor B.K. Iyer & Co. qualified FY 2024–25 for ₹32.00 L NRV overstatement on Lot #DS-24 (₹46.00 L cost vs ₹14.00 L NRV). EX-03 proves management refused restatement and buried ₹32.00 L in FY 2025–26 COGS on 16 June 2025.',
      modelCriteria:
        'Under SA 710 and SA 510 (and AS 2 / AS 5 / Ind AS 8), an unresolved prior-period qualification exceeding OM (₹17.00 L) that distorts current COGS and comparability mandates modifying the current opinion.',
      modelEffect:
        'FY 2024–25 PBT is overstated by ₹32.00 L (₹320.00 L reported vs ₹288.00 L true) and FY 2025–26 PBT is understated by ₹32.00 L (₹340.00 L reported vs ₹372.00 L true), requiring a Qualified Opinion.',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — Refuting CFO’s "Clean Closing Inventory" Claim Under Both SA 710 Frameworks',
      prompt:
        'Document why clean FY26 Closing Inventory (₹690.00 L) fails to deliver an Unmodified Opinion under Corresponding Figures or Comparative FS.',
      conditionPlaceholder: 'Cite CFO EX-05 claim on ₹690.00 L clean closing inventory & Corresponding Figures...',
      criteriaPlaceholder: 'Cite SA 710 Corresponding Figures exception & Comparative FS dual-period rule...',
      effectPlaceholder: 'Conclude Qualified Opinion under Corresponding Figures & both periods under Comparative FS...',
      modelCondition:
        'CFO Devendra Naik demanded an Unmodified FY 2025–26 Opinion because Lot #DS-24 was disposed of and 31 March 2026 Closing Inventory (₹690.00 L) is clean.',
      modelCriteria:
        'Under SA 710 Corresponding Figures (Indian Schedule III default), unresolved prior modifications affecting current P&L/comparability still require current-opinion modification; under Comparative FS, BOTH periods are explicitly qualified.',
      modelEffect:
        'Issue Qualified Opinion with Basis for Qualified Opinion explaining both FY 2025–26 COGS distortion (₹32.00 L) and FY 2024–25 comparability distortion.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — Mandatory Other Matter Paragraph Naming Predecessor Auditor (EX-02 & EX-05)',
      prompt:
        'Document why CFO Naik’s request to omit B.K. Iyer & Co. violates SA 710 Other Matter rules.',
      conditionPlaceholder: 'Cite CFO EX-05 demand to omit B.K. Iyer & Co. to avoid alarming lenders...',
      criteriaPlaceholder: 'Cite SA 710 Other Matter elements: predecessor name, opinion type, reasons & date...',
      effectPlaceholder: 'Require standalone Other Matter paragraph citing B.K. Iyer & Co., Qualified Opinion & 19 May 2025...',
      modelCondition:
        'CFO Naik asked to drop any Other Matter reference to predecessor auditor B.K. Iyer & Co. because incoming auditors are not re-auditing FY 2024–25.',
      modelCriteria:
        'SA 710 & SA 706 require an Other Matter paragraph when prior FS were audited by a predecessor auditor, stating predecessor identity, opinion type & reasons (Qualified), and report date.',
      modelEffect:
        'Include an Other Matter paragraph in both frameworks naming M/s B.K. Iyer & Co., Qualified Opinion on Lot #DS-24 (₹32.00 L), and report date 19 May 2025.',
    },
  ],
};
