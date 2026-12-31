import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_SA705_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — SA 705 (Modifications to the Opinion)',
    penaltyPoints: 3,
    summary:
      'Review the 3 types of modified audit opinions, how aggregate pervasiveness turns multiple misstatements into an Adverse Opinion, and mandatory Basis section rules.',
    keyPoints: [
      'Three SA 705 Opinions: (1) Qualified ("Except for") = Material, NOT pervasive (misstatement OR inability to obtain evidence); (2) Adverse ("Do not give a true and fair view") = Sufficient evidence obtained + Misstatements (individually OR in aggregate) are BOTH material AND pervasive; (3) Disclaimer ("Do not express an opinion") = Inability to obtain evidence + Possible effects BOTH material AND pervasive.',
      'Aggregate Pervasiveness Test: Never test pervasiveness strictly item-by-item! If several discrete misstatements across different Balance Sheet & P&L captions combine to wipe out a substantial proportion of profit (here ₹108.00 L = 67.50% of ₹160.00 L Draft PBT across 5 accounts), the aggregate effect is PERVASIVE.',
      'Adverse vs Disclaimer Bright Line: A Disclaimer of Opinion can NEVER be issued as a softer alternative when the auditor ALREADY HAS conclusive audit evidence proving the accounts are misstated.',
      'Report Structure & TCWG Communication: Place the modified opinion paragraph first, followed immediately by "Basis for Adverse Opinion" quantifying the financial effects. Always communicate circumstances and proposed wording with Those Charged With Governance (TCWG) under SA 705.',
    ],
    references: [
      'SA 705 (Modifications to the Opinion in the Independent Auditor’s Report)',
      'SA 450 (Evaluation of Misstatements Identified During the Audit)',
      'SA 700 (Forming an Opinion) & SA 701 (KAM Interaction Prohibition)',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate routine clean payroll and trivial solar credits from the 5 unadjusted audit matters, Draft FS, fieldwork evidence files, CFO/MD emails, and SA 705 matrix.',
      level2:
        'Check whether EX-03 and EX-04 contain conclusive proof for all five items M-01..M-05, and sum M-01..M-05 against EX-02 Draft PBT.',
      level3:
        'Flag EX-01, EX-02, EX-03, EX-04, EX-05, and EX-06 as key evidence. Leave EX-07 (Payroll ₹310 L) and EX-08 (Solar ₹0.25 L < CTT) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Sum the five material unadjusted items M-01 through M-05 in EX-01, ignoring M-06 (₹0.25 L < CTT ₹0.40 L).',
      level2:
        'Check whether every item M-01..M-05 exceeds OM (₹8.00 L) AND has complete audit evidence in EX-03 & EX-04.',
      level3:
        'Aggregate PBT Overstatement = 24 + 28 + 18 + 22 + 16 = ₹108.00 Lakhs; all 5 have full evidence (zero scope limitation).',
    },
    testing: {
      level1:
        'Compare the ₹108.00 L aggregate misstatement against Draft PBT (₹160.00 L) in EX-02 and count how many FS captions are distorted.',
      level2:
        '% of Draft PBT = (108.00 ÷ 160.00) × 100; Adjusted PBT = ₹160.00 L − ₹108.00 L.',
      level3:
        'Aggregate = 67.50% of Draft PBT (Adjusted PBT = ₹52.00 L) across 5 separate captions -> Pervasive Misstatement -> ADVERSE OPINION (not Qualified or Disclaimer).',
    },
    confrontation: {
      level1:
        'Test CFO Pawar’s per-item Qualified pitch and MD Kulkarni’s Disclaimer pitch directly against EX-06’s SA 705 rules.',
      level2:
        'SA 705 aggregates misstatements to evaluate pervasiveness, and strictly prohibits issuing a Disclaimer when audit evidence proves actual misstatements.',
      level3:
        'Reject both Qualified and Disclaimer: issue an Adverse Opinion with Basis for Adverse Opinion after communicating proposed wording to TCWG.',
    },
    'written-report': {
      level1:
        'Draft two crisp report sections in exact SA 705 order: first "Adverse Opinion", immediately followed by "Basis for Adverse Opinion".',
      level2:
        'Use exact SA 705 Adverse phrasing ("because of the significance of the matters described in the Basis for Adverse Opinion section... do not give a true and fair view") and list all 5 items totalling ₹108.00 L.',
      level3:
        'Cite M-01 (₹24 L), M-02 (₹28 L), M-03 (₹18 L), M-04 (₹22 L), and M-05 (₹16 L) = ₹108.00 L (67.50% PBT distortion; Adjusted PBT ₹52.00 L), note SA 700/705 Independence & TCWG notice.',
    },
  },
};

export const GAP_SA705_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'Independent Auditor’s Report: Adverse Opinion & Basis for Adverse Opinion (SA 705)',
    prompt:
      'Godavari Agro-Inputs & Milling Ltd.’s Board refused to adjust M-01 to M-05. Draft the formal "Adverse Opinion" and "Basis for Adverse Opinion" paragraphs for the FY 2025–26 Independent Auditor’s Report strictly following SA 705 structure, wording, and aggregate quantification.',
    guidanceNote:
      'Use exact SA 705 Adverse wording ("In our opinion, because of the significance of the matters discussed in the Basis for Adverse Opinion section... do not give a true and fair view"), place Basis for Adverse Opinion immediately below, detail all 5 unadjusted items totalling ₹108.00 L (67.50% PBT overstatement; Adjusted PBT ₹52.00 L vs ₹160.00 L Draft PBT), mention SA-compliant audit & independence, and note prior TCWG consultation.',
    recommendedWords: '190–270 words',
    minWordCount: 133,
    modelAnswer: [
      'Adverse Opinion',
      'We have audited the financial statements of Godavari Agro-Inputs & Milling Ltd. ("the Company"), which comprise the Balance Sheet as at 31 March 2026, the Statement of Profit and Loss, and Notes to the financial statements. In our opinion, because of the significance of the matters described in the Basis for Adverse Opinion section of our report, the accompanying financial statements do NOT give a true and fair view in conformity with the accounting principles generally accepted in India of the state of affairs of the Company as at 31 March 2026 and its profit for the year ended on that date.',
      'Basis for Adverse Opinion',
      'Management has not recorded five material adjustments across major financial statement captions despite conclusive audit evidence: (1) expired hybrid seed inventories carried at cost instead of NRV (Note 11: overstated by ₹24.00 Lakhs); (2) irrecoverable insolvent dealer receivables left unprovided (Note 12: overstated by ₹28.00 Lakhs); (3) routine annual boiler maintenance wrongly capitalised to PPE net of depreciation (Note 8: overstated by ₹18.00 Lakhs); (4) omitted Q4 bank interest confirmed by lenders (Note 16: liabilities understated by ₹22.00 Lakhs); and (5) unprovided accepted GST Form DRC-07 demand (Note 18: provisions understated by ₹16.00 Lakhs).',
      'Collectively, these uncorrected misstatements overstate Draft Profit Before Tax (₹160.00 Lakhs) by ₹108.00 Lakhs (67.50%, reducing Adjusted PBT to ₹52.00 Lakhs) and materially distort Inventories, Trade Receivables, PPE, Borrowings/Accruals, and Provisions—a pervasive distortion across the financial statements. We conducted our audit in accordance with Standards on Auditing (SAs), are independent under the ICAI Code of Ethics, communicated our proposed Adverse Opinion with Those Charged With Governance under SA 705, and consider our evidence sufficient and appropriate for this Adverse Opinion (neither Qualified nor Disclaimer applies).',
    ],
    keyTerms: [
      { term: 'Adverse Opinion', rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'Basis for Adverse Opinion', rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'do not give a true and fair view', aliases: ['not give a true and fair view'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: '108.00', aliases: ['67.50', '52.00'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'pervasive', rubricPointId: 'r-04', minOccurrences: 1 },
      { term: '24.00', aliases: ['28.00', '18.00', '22.00', '16.00'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'SA 705', aliases: ['Those Charged With Governance', 'TCWG'], rubricPointId: 'r-04', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'Compliant Adverse Opinion Heading & Exact Phraseology',
        detail:
          'Uses "Adverse Opinion" heading and states "because of the significance of the matters described in the Basis for Adverse Opinion section... do not give a true and fair view."',
        maxPoints: 3,
      },
      {
        id: 'r-02',
        criterion: 'Quantified Basis Citing All 5 Matters & Aggregate Impact',
        detail:
          'Quantifies M-01 (₹24 L), M-02 (₹28 L), M-03 (₹18 L), M-04 (₹22 L), and M-05 (₹16 L) = ₹108.00 L total (67.50% of ₹160.00 L Draft PBT; Adjusted PBT ₹52.00 L) across 5 captions.',
        maxPoints: 4,
      },
      {
        id: 'r-03',
        criterion: 'SA 705 Placement & Standards/Independence Statement',
        detail:
          'Places "Basis for Adverse Opinion" immediately after "Adverse Opinion" and states SA audit/independence compliance and sufficient appropriate evidence.',
        maxPoints: 2,
      },
      {
        id: 'r-04',
        criterion: 'TCWG Notice & Why Qualified/Disclaimer Do Not Apply',
        detail:
          'Addresses pervasive distortion across elements, SA 705 prior TCWG communication, and statutory/GAAP wording nuance marked.',
        maxPoints: 1,
      },
    ],
    hints: {
      level1:
        'Use the exact two SA 705 headings in order: "Adverse Opinion" first, then "Basis for Adverse Opinion".',
      level2:
        'State "do not give a true and fair view", list all 5 items (₹24 + ₹28 + ₹18 + ₹22 + ₹16 = ₹108.00 L), state 67.50% PBT distortion (₹52.00 L Adjusted PBT), and include the SA compliance/evidence statement.',
      level3:
        'Explain why the combined impact across 5 Balance Sheet & P&L captions is pervasive (requiring Adverse rather than Qualified or Disclaimer) and cite TCWG notice under SA 705.',
    },
  },
];

export const GAP_SA705_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Triage of Five Proven Misstatements vs Trivial & Clean Items (EX-01, EX-03, EX-04)',
    summary:
      'Verified all five matters M-01..M-05 (₹16.00 L–₹28.00 L) individually exceeded Overall Materiality (₹8.00 L) and carried full supporting audit evidence (EX-03 & EX-04), while excluding trivial M-06 (₹0.25 L < CTT) and clean Payroll (EX-07 ₹310.00 L).',
    provingExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-07'],
    standardReference: 'SA 705, SA 450 & SA 320',
    detectionCalculationIds: ['calc-01'],
    detectionDecisionIds: ['dec-01'],
    detectionSampleIds: ['smp-01', 'smp-02', 'smp-03', 'smp-04', 'smp-05'],
  },
  {
    id: 'iss-02',
    title: 'Hidden Twist — Five Discrete Errors Combine Into Pervasive 67.50% PBT Distortion',
    summary:
      'Reconciled EX-01 (₹108.00 L across Inventories, Debtors, PPE, Accruals, and Provisions) against EX-02 (Draft PBT ₹160.00 L), proving combined misstatements inflate Draft PBT by 67.50% (13.50× OM; Adjusted PBT ₹52.00 L) and distort the FS as a whole.',
    provingExhibitIds: ['ex-01', 'ex-02', 'ex-06'],
    standardReference: 'SA 705 (Aggregate Misstatements & Pervasiveness)',
    detectionCalculationIds: ['calc-02', 'calc-03'],
    detectionDecisionIds: ['dec-02'],
    detectionRequiredExhibitIds: ['ex-01', 'ex-02'],
  },
  {
    id: 'iss-03',
    title: 'Rejection of CFO Pushback for a Qualified Opinion ("Not Pervasive Individually")',
    summary:
      'Refuted CFO Pawar’s per-item claim (EX-05): SA 705 requires testing whether misstatements individually OR IN THE AGGREGATE are pervasive—multi-caption spread (5 accounts) plus 67.50% PBT overstatement requires an Adverse Opinion.',
    provingExhibitIds: ['ex-05', 'ex-01', 'ex-06'],
    standardReference: 'SA 705 (Qualified vs Adverse Opinion)',
    detectionDecisionIds: ['dec-03'],
  },
  {
    id: 'iss-04',
    title: 'Rejection of MD Pushback for a Disclaimer of Opinion (+ TCWG Notice)',
    summary:
      'Refused MD Kulkarni’s request (EX-05) to issue a Disclaimer: SA 705 restricts Disclaimers strictly to scope limitations (inability to obtain evidence), whereas EX-03/EX-04 prove actual pervasive misstatements requiring an Adverse Opinion and prior TCWG communication.',
    provingExhibitIds: ['ex-05', 'ex-03', 'ex-04', 'ex-06'],
    standardReference: 'SA 705 (Adverse vs Disclaimer & Communication with TCWG)',
    detectionDecisionIds: ['dec-04'],
  },
];

export const GAP_SA705_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'When can multiple audit misstatements that appear moderate or non-pervasive individually trigger an Adverse Opinion rather than a Qualified Opinion under SA 705?',
    standardReference: 'SA 705 (Definition of Pervasive & Aggregate Misstatements)',
    suggestedAnswer:
      'SA 705 requires an Adverse Opinion when misstatements—individually OR IN THE AGGREGATE—are both material and pervasive. Effects are pervasive if they are not confined to specific elements/accounts, or if they represent a substantial proportion of the financial statements (here ₹108.00 L across 5 captions = 67.50% of Draft PBT).',
  },
  {
    id: 'fu-02',
    question:
      'State the bright-line distinction between an Adverse Opinion and a Disclaimer of Opinion under SA 705, and explain why management cannot ask for a Disclaimer when misstatements are proven.',
    standardReference: 'SA 705 (Basis for Opinion Modification)',
    suggestedAnswer:
      'Both apply when effects are material and pervasive, BUT an Adverse Opinion is required when the auditor HAS obtained sufficient appropriate audit evidence proving actual misstatements (EX-03/EX-04), whereas a Disclaimer of Opinion applies ONLY when the auditor is UNABLE to obtain sufficient appropriate audit evidence (scope limitation).',
  },
  {
    id: 'fu-03',
    question:
      'List two key reporting structure and governance requirements under SA 705 whenever an auditor proposes to issue an Adverse Opinion.',
    standardReference: 'SA 705 (Form/Content of Modified Report & TCWG Communication)',
    suggestedAnswer:
      'First, replace "Opinion" with "Adverse Opinion" ("do not give a true and fair view"), followed immediately by "Basis for Adverse Opinion" quantifying the financial effects (or explaining why quantification is impracticable) and affirming SA/independence compliance. Second, under SA 705, communicate the circumstances leading to the expected modification and the exact wording to Those Charged With Governance (TCWG) prior to signing.',
  },
];
