import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_SA710_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — SA 710 (Comparative Information)',
    penaltyPoints: 3,
    summary:
      'Review Corresponding Figures vs Comparative Financial Statements, unresolved prior-year modifications, and mandatory predecessor auditor Other Matter disclosures.',
    keyPoints: [
      'Corresponding Figures (Indian Schedule III Default): Prior-period amounts are integral to current-period FS. The auditor’s opinion refers ONLY to the current period—UNLESS an unresolved prior-year modification still affects current figures or comparability, or an undisclosed prior-period misstatement remains uncorrected.',
      'Comparative Financial Statements: Prior-period FS are presented alongside current FS for comparison, and the auditor’s opinion explicitly refers to EACH period (here BOTH FY 2025–26 and FY 2024–25).',
      'Persisting Prior Qualification (SA 710 + SA 510): Even when closing inventory (₹690.00 L) is physically clean, carrying an overstated prior-year inventory balance (₹46.00 L vs ₹14.00 L NRV) into current opening stock distorts current COGS (+₹32.00 L) and comparability, keeping the qualification alive.',
      'Predecessor Auditor Other Matter (SA 710 & SA 706): Unless prohibited by law, state in Other Matter that prior FS were audited by a predecessor auditor (M/s B.K. Iyer & Co.), the type of opinion and reasons (Qualified Opinion on Lot #DS-24), and the report date (19 May 2025).',
    ],
    references: [
      'SA 710 (Comparative Information — Corresponding Figures and Comparative Financial Statements)',
      'SA 510 (Initial Audit Engagements — Opening Balances)',
      'SA 705 (Modifications to Opinion) & SA 706 (Other Matter Paragraphs)',
      'AS 2 / AS 5',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate clean operational schedules (PPE & Surat ETP fee) from the two-year FS, predecessor report, Note 2.8 restatement log, SA 710 notes, and CFO emails.',
      level2:
        'Pair EX-02 (B.K. Iyer & Co. 19 May 2025 Qualified Opinion on Lot #DS-24) with EX-03 (Note 2.8 zero restatement & SAL-098 June 2025 liquidation) against EX-01.',
      level3:
        'Flag EX-01 through EX-06 as key evidence. Leave EX-07 (PPE ₹3,890 L) and EX-08 (ETP Fee ₹0.65 L < CTT) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Calculate the NRV write-down omitted on Lot #DS-24 (EX-02 & EX-03) and distinguish SA 710’s two frameworks (EX-04).',
      level2:
        'Subtract salvage NRV (₹14.00 L) from historical cost (₹46.00 L), then match Corresponding Figures (current period default) vs Comparative FS (each period).',
      level3:
        'Unresolved Lot #DS-24 misstatement = ₹32.00 Lakhs (> OM ₹17.00 L). Pick Corresponding Figures = current period unless SA 710 triggers; Comparative FS = each period.',
    },
    testing: {
      level1:
        'Trace how the ₹32.00 L error shifted both FY 2024–25 PBT (EX-01: ₹320.00 L) and FY 2025–26 Draft PBT (EX-01: ₹340.00 L).',
      level2:
        'FY25 overstated inventory inflated FY25 PBT; carrying it unrestated into FY26 opening stock pushed ₹32.00 L into FY26 COGS upon June 2025 sale.',
      level3:
        'True FY 2024–25 PBT = ₹288.00 L (320 − 32); True Standalone FY 2025–26 PBT = ₹372.00 L (340 + 32). The prior qualification persists unresolved.',
    },
    confrontation: {
      level1:
        'Test both CFO Devendra Naik claims (EX-05) against EX-04 and EX-06: clean FY26 closing inventory and omitting predecessor B.K. Iyer & Co.',
      level2:
        'Check whether clean closing stock cures distorted FY26 COGS & comparability, and check the 3 mandatory items in SA 710’s predecessor Other Matter.',
      level3:
        'Reject both pushbacks: issue a Qualified Opinion (explaining both FY26 & FY25 in Basis) plus an Other Matter citing B.K. Iyer & Co., Qualified Opinion, Lot #DS-24, and 19 May 2025.',
    },
    'written-report': {
      level1:
        'Draft TWO clearly labelled parts covering BOTH frameworks: Part A (Corresponding Figures) and Part B (Comparative Financial Statements).',
      level2:
        'Include Qualified Opinion, Basis for Qualified Opinion (with ₹32.00 L, ₹288.00 L vs ₹320.00 L, and ₹372.00 L vs ₹340.00 L), and Other Matter (B.K. Iyer & Co., 19 May 2025) in each.',
      level3:
        'Note the exact distinction: Part A’s Opinion names FY 2025–26 alone while Part B’s Opinion explicitly covers BOTH FY 2025–26 and FY 2024–25.',
    },
  },
};

export const GAP_SA710_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'SA 710 Dual-Framework Audit Report Paragraphs (Corresponding Figures & Comparative FS)',
    prompt:
      'Draft the Qualified Opinion, Basis for Qualified Opinion, and Other Matter paragraphs for Nila Textiles & Dye-Chem Ltd. (FY 2025–26) under BOTH SA 710 comparative reporting frameworks: Part A (Corresponding Figures — Indian Schedule III default) and Part B (Comparative Financial Statements).',
    guidanceNote:
      'Under BOTH Part A and Part B include: (1) Opinion wording matching the specific framework (current period only vs EACH period), (2) Basis quantifying the ₹32.00 L Lot #DS-24 distortion across FY25 (₹320.00 L reported vs ₹288.00 L true) and FY26 COGS/PBT (₹340.00 L reported vs ₹372.00 L true), and (3) Other Matter naming M/s B.K. Iyer & Co., Qualified Opinion (Lot #DS-24), and 19 May 2025 date.',
    recommendedWords: '220–320 words',
    minWordCount: 154,
    modelAnswer: [
      'PART A — CORRESPONDING FIGURES FRAMEWORK (Indian Schedule III Default)',
      'Qualified Opinion: We have audited the financial statements of Nila Textiles & Dye-Chem Ltd. for the year ended 31 March 2026. In our opinion, except for the possible/actual effects on the current period’s figures and corresponding figures of the matter described in the Basis for Qualified Opinion section, the financial statements give a true and fair view as at and for the year ended 31 March 2026.',
      'Basis for Qualified Opinion: Predecessor auditors expressed a Qualified Opinion on 19 May 2025 because banned Lot #DS-24 was carried at ₹46.00 Lakhs cost instead of ₹14.00 Lakhs NRV at 31 March 2025 (₹32.00 Lakhs overstatement; FY 2024–25 PBT ₹320.00 Lakhs vs ₹288.00 Lakhs restated). Management did not restate the corresponding figures and disposed of Lot #DS-24 for ₹14.00 Lakhs in June 2025, charging ₹32.00 Lakhs inside FY 2025–26 COGS (understating Draft PBT at ₹340.00 Lakhs vs ₹372.00 Lakhs true standalone and distorting year-on-year comparability).',
      'Other Matter: The financial statements for the year ended 31 March 2025 were audited by predecessor auditor M/s B.K. Iyer & Co., who expressed a Qualified Opinion (Lot #DS-24 NRV overstatement of ₹32.00 Lakhs) vide their report dated 19 May 2025.',
      'PART B — COMPARATIVE FINANCIAL STATEMENTS FRAMEWORK',
      'Qualified Opinion (Each Period): In our opinion, except for the effects of the matter described in the Basis for Qualified Opinion section, the financial statements give a true and fair view of the state of affairs and profit for EACH of the years ended 31 March 2026 and 31 March 2025.',
      'Basis for Qualified Opinion: For FY 2024–25, Closing Inventory (₹640.00 Lakhs) and PBT (₹320.00 Lakhs vs ₹288.00 Lakhs true) are overstated by ₹32.00 Lakhs under AS 2 / Ind AS 2. For FY 2025–26, carrying Lot #DS-24 unrestated overstated Opening Inventory and COGS (₹12,460.00 Lakhs), understating FY 2025–26 PBT (₹340.00 Lakhs vs ₹372.00 Lakhs true) by ₹32.00 Lakhs.',
      'Other Matter: FY 2024–25 financial statements were audited by predecessor auditor M/s B.K. Iyer & Co., who expressed a Qualified Opinion on Lot #DS-24 dated 19 May 2025.',
    ],
    keyTerms: [
      { term: 'Corresponding Figures', rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'Comparative Financial Statements', aliases: ['Comparative FS', 'each period'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'Qualified Opinion', rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '32.00', aliases: ['32 Lakhs', 'Lot #DS-24'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: '288.00', aliases: ['372.00', '320.00', '340.00'], rubricPointId: 'r-04', minOccurrences: 1 },
      { term: 'Other Matter', rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'B.K. Iyer', aliases: ['19 May 2025', 'predecessor'], rubricPointId: 'r-03', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'Part A — Corresponding Figures Opinion & Basis',
        detail:
          'Expresses Qualified Opinion on FY 2025–26 only while Basis addresses both current COGS/PBT distortion and unresolved FY 2024–25 comparability.',
        maxPoints: 3,
      },
      {
        id: 'r-02',
        criterion: 'Part B — Comparative FS Dual-Period Opinion & Basis',
        detail:
          'Expresses Qualified Opinion explicitly covering BOTH FY 2025–26 and FY 2024–25 with period-specific Basis quantification.',
        maxPoints: 3,
      },
      {
        id: 'r-03',
        criterion: 'SA 710 Other Matter for Predecessor Auditor',
        detail:
          'Includes Other Matter naming M/s B.K. Iyer & Co., Qualified Opinion (Lot #DS-24), and 19 May 2025 report date.',
        maxPoints: 2,
      },
      {
        id: 'r-04',
        criterion: 'Reconciled Figures & Discipline',
        detail:
          'Accurately cites ₹32.00 L misstatement, ₹288.00 L restated FY25 PBT, ₹372.00 L standalone FY26 PBT, and flags Schedule III / GAAP nuances.',
        maxPoints: 2,
      },
    ],
    hints: {
      level1:
        'Organise your draft into two clear sections: Part A (Corresponding Figures) and Part B (Comparative Financial Statements).',
      level2:
        'Ensure Part A’s Opinion names FY 2025–26 while Part B’s Opinion explicitly refers to BOTH FY 2025–26 and FY 2024–25, with identical underlying numbers.',
      level3:
        'Include ₹32.00 L, FY25 (₹320→₹288 L), FY26 (₹340→₹372 L), Other Matter (B.K. Iyer & Co., Qualified Opinion, 19 May 2025), and flags.',
    },
  },
];

export const GAP_SA710_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Hidden Twist — Prior-Year Lot #DS-24 Qualification Persists Unresolved (EX-02 + EX-03)',
    summary:
      'Cross-referencing B.K. Iyer & Co.’s 19 May 2025 Qualified Opinion (EX-02) with Note 2.8 & Invoice SAL-098 (EX-03) proved management never restated FY 2024–25, pushing ₹32.00 L of prior NRV loss into FY 2025–26 COGS.',
    provingExhibitIds: ['ex-02', 'ex-03', 'ex-01'],
    standardReference: 'SA 710 (Unresolved Prior Modification) & SA 510',
    detectionCalculationIds: ['calc-01'],
    detectionDecisionIds: ['dec-02'],
    detectionRequiredExhibitIds: ['ex-02', 'ex-03'],
    detectionSampleIds: ['smp-01', 'smp-02', 'smp-03'],
  },
  {
    id: 'iss-02',
    title: 'Two-Year Profit & Comparability Distortion Quantified (₹288 L vs ₹372 L)',
    summary:
      'Quantified that leaving ₹32.00 L (> OM ₹17.00 L) unrestated inflated FY 2024–25 PBT (₹320.00 L vs ₹288.00 L true) and understated FY 2025–26 PBT (₹340.00 L vs ₹372.00 L true), distorting profit growth from +29.17% to +6.25%.',
    provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
    standardReference: 'SA 710 & AS 2 / AS 5 / Ind AS 8',
    detectionCalculationIds: ['calc-02', 'calc-03'],
    detectionSampleIds: ['smp-04'],
  },
  {
    id: 'iss-03',
    title: 'Refuting CFO’s Clean Closing Stock Pushback Across Both Frameworks (EX-05)',
    summary:
      'Rejected CFO Devendra Naik’s demand for an Unmodified FY 2025–26 Opinion despite clean ₹690.00 L closing stock: SA 710 requires modifying the current period under Corresponding Figures and qualifying BOTH periods under Comparative FS.',
    provingExhibitIds: ['ex-04', 'ex-05', 'ex-06'],
    standardReference: 'SA 710 (Corresponding Figures vs Comparative FS)',
    detectionDecisionIds: ['dec-01', 'dec-03'],
    detectionSampleIds: ['smp-05'],
  },
  {
    id: 'iss-04',
    title: 'Mandatory Predecessor Auditor Other Matter Disclosure (B.K. Iyer & Co.)',
    summary:
      'Rejected CFO Naik’s attempt to drop predecessor auditor details: SA 710 requires an Other Matter paragraph naming M/s B.K. Iyer & Co., stating their Qualified Opinion (Lot #DS-24 ₹32.00 L), and citing 19 May 2025.',
    provingExhibitIds: ['ex-02', 'ex-04', 'ex-05', 'ex-06'],
    standardReference: 'SA 710 & SA 706 (Predecessor Auditor Other Matter)',
    detectionDecisionIds: ['dec-04'],
  },
];

export const GAP_SA710_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'Contrast the scope of the auditor’s opinion under SA 710’s Corresponding Figures framework versus the Comparative Financial Statements framework.',
    standardReference: 'SA 710 (Frameworks)',
    suggestedAnswer:
      'Under Corresponding Figures (Indian Schedule III default), prior-period figures are integral to current FS and the opinion refers ONLY to the current period unless SA 710 exceptions (such as an unresolved prior modification affecting current figures/comparability) trigger. Under Comparative Financial Statements, the opinion explicitly refers to EACH period presented.',
  },
  {
    id: 'fu-02',
    question:
      'Why couldn’t Nila Textiles & Dye-Chem Ltd. receive an Unmodified Opinion for FY 2025–26 even though physical count verified that 31 March 2026 Closing Inventory (₹690.00 L) had zero errors?',
    standardReference: 'SA 710 & SA 510',
    suggestedAnswer:
      'Because management refused to restate FY 2024–25 Closing Inventory (overstated by ₹32.00 L for Lot #DS-24), the overstated ₹46.00 L carrying value entered FY 2025–26 Opening Inventory and shifted ₹32.00 L of prior-year NRV loss into FY 2025–26 COGS upon June 2025 salvage sale—materially distorting FY 2025–26 profit (₹340 vs ₹372 L) and two-year comparability (> OM ₹17.00 L).',
  },
  {
    id: 'fu-03',
    question:
      'What three specific details must an incoming auditor state in an Other Matter paragraph when prior-period financial statements were audited by a predecessor auditor?',
    standardReference: 'SA 710 & SA 706',
    suggestedAnswer:
      'Unless prohibited by law, the Other Matter paragraph states: (1) prior-period financial statements were audited by a predecessor auditor (here M/s B.K. Iyer & Co.), (2) the type of opinion expressed and, if modified, the reasons therefor (Qualified Opinion on Lot #DS-24 ₹32.00 L NRV overstatement), and (3) the date of that report (19 May 2025).',
  },
];
