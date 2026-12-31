import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_SA620_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — SA 620 (Using the Work of an Auditor’s Expert)',
    penaltyPoints: 3,
    summary:
      'Review how auditors assess an external expert’s competence and objectivity, verify client-supplied source data, evaluate findings, and preserve sole reporting responsibility.',
    keyPoints: [
      'Competence, Capability & Objectivity (SA 620): Evaluate qualifications, relevant industry experience (IBBI Registered Valuer), and independence declarations before relying on an expert—while noting that an auditor’s expert is engaged by the audit firm (unlike a management’s expert under SA 500).',
      'Testing Source Data Completeness (SA 620): Even a highly competent, independent expert produces a wrong conclusion if fed incomplete client data. The auditor MUST reconcile the population evaluated by the expert back to the Fixed Asset Register / General Ledger.',
      'Impairment of Idle Assets (AS 28 / Ind AS 36): An idle discontinued production line held for disposal/auction is tested individually against recoverable amount (higher of net selling price and VIU)—surplus fair value on active units cannot mask its loss.',
      'Sole Responsibility & Audit Report Reference (SA 620): The auditor retains SOLE responsibility for the opinion. Do NOT refer to an auditor’s expert in an Unmodified Opinion unless required by law/regulation; if referenced to explain a Modified Opinion, state explicitly that responsibility is not reduced.',
    ],
    references: [
      'SA 620 (Using the Work of an Auditor’s Expert)',
      'SA 500 (Management’s Expert Distinction) & SA 705 (Modifications to the Opinion)',
      'AS 28 / Ind AS 36 (Impairment of Assets — Individual Asset vs CGU)',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate non-machinery clean comparators (Freehold Land Note 9 and Fire Safety AMC) from the valuer profile, engagement terms, valuation report, FAR, and CFO email.',
      level2:
        'Compare Total WDV covered in EX-03 (₹1,600.00 L) directly against Total FAR WDV in EX-04 (₹1,850.00 L), and check Clause 4 of EX-02.',
      level3:
        'Flag EX-01, EX-02, EX-03, EX-04, EX-05, and EX-06 as key evidence. Leave EX-07 (Land Title ₹420 L) and EX-08 (Fire AMC ₹0.95 L < CTT) unflagged.',
    },
    'risk-materiality': {
      level1:
        'First verify whether EX-01 shows any competence or independence flaw in Mehta & Rao LLP, then subtract EX-03’s total WDV from EX-04’s total WDV.',
      level2:
        'Mehta & Rao LLP passes EX-01 cleanly—the red flag sits in EX-02 Clause 4 + the ₹250.00 L asset missing from EX-03.',
      level3:
        'Omitted Asset WDV = ₹1,850.00 L − ₹1,600.00 L = ₹250.00 L (FA-PM-104); mark valuer competence/objectivity satisfactory while retaining audit duty to verify FAR completeness.',
    },
    testing: {
      level1:
        'Inspect row FA-PM-104 in EX-04: look at its operational status since Aug 2025, Closing WDV, and March 2026 binding auction quotes.',
      level2:
        'Recoverable Amount = higher of FVLCD (₹196.00 L) and scrap VIU (₹180.00 L); deduct loss from EX-06 Draft PBT (₹520.00 L).',
      level3:
        'Unrecorded Impairment = ₹250.00 L − ₹196.00 L = ₹54.00 L (2.08× OM ₹26.00 L); Adjusted PBT = ₹520.00 L − ₹54.00 L = ₹466.00 L.',
    },
    confrontation: {
      level1:
        'Evaluate CFO Kulkarni’s two requests: (1) netting +₹135.00 L active headroom against Unit-IV’s ₹54.00 L loss, and (2) naming Mehta & Rao LLP inside an Unmodified Opinion.',
      level2:
        'Check EX-06 Section 2 on standalone idle-line impairment and SA 620’s prohibition on referencing an auditor’s expert in an Unmodified Opinion.',
      level3:
        'Reject both: active headroom cannot offset idle FA-PM-104 impairment (book ₹54.00 L or qualify under SA 705), and NEVER name Mehta & Rao LLP in an Unmodified Opinion.',
    },
    'written-report': {
      level1:
        'Organise your SA 620 Expert Evaluation Memo into: Competence & Objectivity, Engagement Scope & Source Data Gap, Impairment Impact, and Audit Report Conclusion.',
      level2:
        'Cite exact reconciled figures: ₹1,850.00 L FAR vs ₹1,600.00 L evaluated, ₹250.00 L omitted (FA-PM-104), ₹196.00 L auction quote, ₹54.00 L loss (> ₹26.00 L OM), and ₹466.00 L Adjusted PBT.',
      level3:
        'Confirm sole auditor responsibility under SA 620, prohibit naming the valuer in an Unmodified Opinion, and require ₹54.00 L write-down or SA 705 Qualified Opinion.',
    },
  },
};

export const GAP_SA620_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'SA 620 Evaluation of Auditor’s Expert Work & Reporting Memo',
    prompt:
      'Draft the statutory audit team’s SA 620 Evaluation Memo for Engagement Partner Engagement Partner Arvind Nair regarding Mehta & Rao Industrial Valuers LLP’s engagement on Vindhya Auto Components Ltd. (FY 2025–26). Evaluate the valuer’s competence and objectivity, explain the client source-data omission discovered against the Fixed Asset Register, quantify the impairment and PBT effect, and address CFO Kulkarni’s request to offset headroom and name the valuer in the report.',
    guidanceNote:
      'Include reconciled figures (₹1,850.00 L FAR WDV, ₹1,600.00 L evaluated in EX-03, ₹250.00 L omitted FA-PM-104, ₹196.00 L auction recoverable value, ₹54.00 L impairment > ₹26.00 L OM, Draft PBT ₹520.00 L → Adjusted PBT ₹466.00 L), address SA 620 sole responsibility and Unmodified Opinion naming rules, and mark doubtful legal/GAAP rules VERIFY.',
    recommendedWords: '190–270 words',
    minWordCount: 133,
    modelAnswer: [
      'MEMORANDUM — SA 620 EVALUATION OF AUDITOR’S EXPERT (VINDHYA AUTO COMPONENTS LTD., FY 2025–26)',
      '1. Competence, Capabilities & Objectivity: Under SA 620, CA/RV Vikramaditya Mehta (Mehta & Rao Industrial Valuers LLP) is competent and objective (EX-01: 18 years industrial valuation experience, IBBI Registered Valuer, 3.2% fee ratio, zero 5-year client conflict). Written engagement terms (EX-02) properly defined scope, while Clause 4 left FAR reconciliation with the statutory auditor.',
      '2. Incomplete Source Data & Adequacy Gap: Cross-checking EX-03 (₹1,600.00 Lakhs across 3 active machines) against the complete Fixed Asset Register (EX-04: ₹1,850.00 Lakhs matching Note 10) proves the Finance Controller omitted idle Unit-IV Die-Casting Line FA-PM-104 (₹250.00 L WDV, shut since Aug 2025) from data sent to the valuer. Because SA 620 requires verifying source-data completeness, EX-03’s "nil impairment" finding is invalid for the omitted asset.',
      '3. Impairment Quantification & Offset Rejection: Binding auction bids establish FA-PM-104’s recoverable FVLCD at ₹196.00 Lakhs (above ₹180.00 L scrap VIU), creating an unrecorded ₹54.00 Lakh impairment loss (2.08× Overall Materiality ₹26.00 L) and reducing Draft PBT from ₹520.00 L to ₹466.00 L. Under AS 28 / Ind AS 36, +₹135.00 L active plant headroom cannot offset an idle standalone line’s impairment.',
      '4. Reporting Conclusion & SA 620 Sole Responsibility: Require management to book ₹54.00 L (or issue a SA 705 Qualified Opinion). If adjusted cleanly, issue a standard SA 700 report WITHOUT naming Mehta & Rao LLP—SA 620 prohibits expert references in Unmodified Opinions unless required by law and never reduces sole auditor responsibility.',
    ],
    keyTerms: [
      { term: 'competence', aliases: ['objectivity', 'independent'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: '250.00', aliases: ['FA-PM-104', '1,850.00', '1,600.00'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '54.00', aliases: ['196.00', 'impairment'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: '466.00', aliases: ['520.00'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'SA 620', rubricPointId: 'r-04', minOccurrences: 1 },
      { term: 'sole responsibility', aliases: ['do not refer', 'Unmodified Opinion'], rubricPointId: 'r-04', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'Valuer Competence, Objectivity & Terms Assessment',
        detail:
          'Confirms Mehta & Rao LLP’s qualifications, independence (EX-01), and Clause 4 FAR reconciliation duty under EX-02.',
        maxPoints: 2,
      },
      {
        id: 'r-02',
        criterion: 'Source-Data Completeness Twist (EX-03 vs EX-04)',
        detail:
          'Reconciles ₹1,850.00 L FAR vs ₹1,600.00 L evaluated to expose omitted idle FA-PM-104 (₹250.00 L WDV) and invalidates EX-03 clearance for omitted assets.',
        maxPoints: 3,
      },
      {
        id: 'r-03',
        criterion: '₹54.00 L Impairment Loss, PBT ₹466.00 L & Offset Rejection',
        detail:
          'Quantifies ₹54.00 L impairment (₹250.00 L − ₹196.00 L; > ₹26.00 L OM), computes ₹466.00 L Adjusted PBT, and rejects +₹135.00 L active-headroom netting.',
        maxPoints: 3,
      },
      {
        id: 'r-04',
        criterion: 'SA 620 Sole Responsibility, Report Reference & SA 705 Effect',
        detail:
          'Refuses naming Mehta & Rao LLP in an Unmodified Opinion unless required by law, affirms sole auditor responsibility, and requires ₹54.00 L adjustment or Qualified Opinion.',
        maxPoints: 2,
      },
    ],
    hints: {
      level1:
        'Cover four pillars cleanly: Expert Vetting (EX-01/EX-02), Data Completeness Gap (EX-03/EX-04), Impairment Math & Offset Refutation, and Report Reference Rules.',
      level2:
        'Quote exact numbers: ₹1,850.00 L FAR vs ₹1,600.00 L valuer pack, ₹250.00 L omitted (FA-PM-104), ₹196.00 L auction bid, ₹54.00 L loss (> ₹26.00 L OM), and ₹466.00 L Adjusted PBT.',
      level3:
        'Conclude: auditor retains sole responsibility under SA 620, NEVER name Mehta & Rao LLP in an Unmodified Opinion, and issue a SA 705 Qualified Opinion unless ₹54.00 L is recorded.',
    },
  },
];

export const GAP_SA620_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'SA 620 Vetting Passed — Competence, Objectivity & Clause 4 Audit Duty (EX-01 & EX-02)',
    summary:
      'Verified Mehta & Rao LLP satisfied SA 620 competence, capability, and objectivity (EX-01: IBBI/RICS Registered Valuer, 3.2% fee share, zero 5-year client links) while Clause 4 of EX-02 kept FAR source-data reconciliation strictly with the statutory auditor.',
    provingExhibitIds: ['ex-01', 'ex-02'],
    standardReference: 'SA 620 (Competence, Objectivity & Agreement with Auditor’s Expert)',
    detectionDecisionIds: ['dec-01'],
    detectionSampleIds: ['smp-01', 'smp-02'],
  },
  {
    id: 'iss-02',
    title: 'Hidden Twist — Incomplete Client Data Omitted Idle FA-PM-104 (₹250.00 L WDV)',
    summary:
      'Reconciled Valuation Report EX-03 (₹1,600.00 L across 3 active machines) against the complete Fixed Asset Register EX-04 (₹1,850.00 L matching Note 10), uncovering ₹250.00 L omitted WDV on idle Unit-IV Die-Casting Line FA-PM-104.',
    provingExhibitIds: ['ex-03', 'ex-04', 'ex-02'],
    standardReference: 'SA 620 (Evaluating Completeness of Source Data Used by Expert)',
    detectionCalculationIds: ['calc-01'],
    detectionDecisionIds: ['dec-02'],
    detectionRequiredExhibitIds: ['ex-03', 'ex-04'],
    detectionSampleIds: ['smp-05'],
  },
  {
    id: 'iss-03',
    title: 'Unrecorded ₹54.00 L Impairment & Rejection of Active Headroom Offset',
    summary:
      'Measured FA-PM-104 impairment against March 2026 binding auction bids (₹250.00 L − ₹196.00 L = ₹54.00 L; 2.08× OM ₹26.00 L), reducing Draft PBT to ₹466.00 L and rejecting CFO Kulkarni’s attempt to net +₹135.00 L active plant headroom.',
    provingExhibitIds: ['ex-04', 'ex-05', 'ex-06'],
    standardReference: 'AS 28 / Ind AS 36 & SA 705',
    detectionCalculationIds: ['calc-02', 'calc-03'],
    detectionDecisionIds: ['dec-03'],
    detectionSampleIds: ['smp-06'],
  },
  {
    id: 'iss-04',
    title: 'Sole Auditor Responsibility & Prohibition on Naming Expert in Unmodified Report',
    summary:
      'Refused CFO Kulkarni’s request (EX-05) to name Mehta & Rao LLP inside an Unmodified Opinion: SA 620 places sole responsibility on the auditor and prohibits expert references in Unmodified Opinions unless required by law/regulation.',
    provingExhibitIds: ['ex-05', 'ex-06'],
    standardReference: 'SA 620 (Reference to the Auditor’s Expert in the Auditor’s Report)',
    detectionDecisionIds: ['dec-04'],
  },
];

export const GAP_SA620_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'If an auditor’s expert is fully qualified, experienced, and independent under SA 620, why can the engagement team still NOT accept the expert’s valuation report at face value?',
    standardReference: 'SA 620 (Evaluating the Adequacy of the Auditor’s Expert’s Work)',
    suggestedAnswer:
      'Under SA 620, competence and objectivity alone are insufficient—the auditor must evaluate the relevance, completeness, and accuracy of significant source data used by the expert. Because the client emailed a filtered ₹1,600.00 L schedule that omitted idle FA-PM-104 (₹250.00 L), the valuer’s clean conclusion cannot cover the unexamined ₹250.00 L population.',
  },
  {
    id: 'fu-02',
    question:
      'Distinguish how SA 620 treats referring to an auditor’s expert in an Unmodified Opinion versus a Modified Opinion.',
    standardReference: 'SA 620 (Reference to the Auditor’s Expert in the Auditor’s Report)',
    suggestedAnswer:
      'The auditor shall NOT refer to the work of an auditor’s expert in an Unmodified Opinion unless required by law or regulation. If the auditor does refer to an auditor’s expert—either because law requires it or because it is relevant to understanding a Modified Opinion—the report MUST explicitly state that such reference does not reduce the auditor’s sole responsibility for that opinion.',
  },
  {
    id: 'fu-03',
    question:
      'Why does SA 620 apply to Mehta & Rao Industrial Valuers LLP here, and which Standard applies instead if Vindhya Auto Components Ltd. hired its own corporate valuer to prepare Note 10?',
    standardReference: 'SA 620 vs SA 500 (Auditor’s Expert vs Management’s Expert)',
    suggestedAnswer:
      'SA 620 governs an "auditor’s expert"—an individual or firm with expertise outside accounting/auditing whose work is used by the auditor to obtain sufficient appropriate audit evidence (here Mehta & Rao LLP engaged by Deshmukh & Associates). If management instead engaged a specialist to assist in preparing the financial statements, the auditor evaluates that "management’s expert" under SA 500.',
  },
];
