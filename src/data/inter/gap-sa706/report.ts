import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_SA706_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — SA 706 (Emphasis of Matter & Other Matter Paragraphs)',
    penaltyPoints: 3,
    summary:
      'Review the exact triage boundaries between Emphasis of Matter, Other Matter, Key Audit Matters (SA 701), Opinion Modifications (SA 705), and routine FS disclosures.',
    keyPoints: [
      'Emphasis of Matter (EOM — SA 706): Highlights a matter ALREADY properly presented/disclosed in FS notes that is fundamental to users’ understanding. Cumulative rules: (1) NOT a modification under SA 705, (2) NOT a Key Audit Matter under SA 701, and (3) MUST state "Our opinion is not modified in respect of this matter."',
      'What Belongs in NOTHING: Routine, immaterial, or ordinary compliance disclosures (e.g., standard Note 31 ₹40 L arm’s-length overdraft or ₹2.40 L CSR < CTT) must be excluded from EOM, OM, KAM, and Modify—overuse weakens SA 706 emphasis.',
      'Other Matter (OM — SA 706 & SA 710): Highlights a matter NOT presented/disclosed in FS notes that is relevant to understanding the audit, auditor’s responsibilities, or report—such as prior-period comparatives audited by a predecessor auditor (name, type of opinion, report date).',
      'Governance Requirement: Under SA 706, always communicate the expectation of including an EOM or OM paragraph and its proposed wording with Those Charged With Governance (TCWG).',
    ],
    references: [
      'SA 706 (Emphasis of Matter Paragraphs and Other Matter Paragraphs in the Independent Auditor’s Report)',
      'SA 710 (Comparative Information — Corresponding Figures and Comparative Financial Statements)',
      'SA 701 (KAM Priority Over EOM) & SA 705 (Modification Exclusion)',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate clean operational files (tugboat fuel & AGM e-voting) from FS Notes, the 5-matter register, Draft Report V1, Customs Order EX-04, and CFO emails.',
      level2:
        'Compare EX-01 Note 22 against EX-04 Customs Order, and inspect all 4 items inside Draft V1’s EOM (EX-03) against EX-02.',
      level3:
        'Flag EX-01, EX-02, EX-03, EX-04, EX-05, and EX-06 as key evidence. Leave EX-07 (Fuel ₹18.40 L) and EX-08 (E-voting ₹1.80 L < CTT) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Compute the net uninsured cyclone impact in Note 29 (EX-01) and check where each of MAT-01, MAT-02, MAT-03, and MAT-05 belongs.',
      level2:
        'Remember: audit history outside FS notes -> OM; Note 7 high-uncertainty valuation -> KAM (never EOM); routine Note 31 -> Nothing (neither).',
      level3:
        'Net Cyclone Loss = ₹92.00 L − ₹74.00 L = ₹18.00 L. Triage: MAT-01 = OM, MAT-02 = EOM, MAT-03 = KAM, MAT-05 = Nothing.',
    },
    testing: {
      level1:
        'Check EX-04’s Tribunal dismissal date (20 March 2026) and sum duty + penalty for #CUS-VIZ-2026-19 vs Note 22’s ₹0.00 L provision.',
      level2:
        'Deduct the unprovided customs order from EX-01 Draft PBT (₹1,200.00 L) and check every Draft V1 defect in EX-03.',
      level3:
        'Unprovided #CUS-VIZ-2026-19 = ₹85.00 L (> ₹60.00 L OM); Adjusted PBT = ₹1,115.00 L. MAT-04 demands SA 705 Qualified Opinion—never EOM.',
    },
    confrontation: {
      level1:
        'Test CFO Patnaik’s two sets of edits (EX-05): EOM hiding MAT-04/Note 31 & dropping non-modification wording vs dropping/merging MAT-01 Other Matter.',
      level2:
        'No CFO preference can drop "Our opinion is not modified in respect of this matter", hide an SA 705 error inside EOM, or shift predecessor auditor history out of OM.',
      level3:
        'Reject all edits: restrict EOM to Note 29 (with non-modification line), keep MAT-01 strictly in Other Matter, qualify MAT-04 (unless adjusted), and drop Note 31.',
    },
    'written-report': {
      level1:
        'Draft two clean paragraphs with exact SA 706 headings: "Emphasis of Matter" (Note 29 ONLY) and "Other Matter" (MAT-01 ONLY).',
      level2:
        'In EOM cite Note 29, 14 April 2026 cyclone, ₹92 L gross, ₹74 L insurer, ₹18 L net, and "Our opinion is not modified in respect of this matter." In OM cite S.K. Rao & Co., FY 2024–25, Unmodified Opinion, and 18 May 2025.',
      level3:
        'Ensure Note 7 (KAM), Note 22 (SA 705), and Note 31 (Nothing) are excluded from both paragraphs, and note TCWG communication under SA 706.',
    },
  },
};

export const GAP_SA706_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'SA 706 Emphasis of Matter (Note 29) & Other Matter (MAT-01) Paragraphs',
    prompt:
      'Following your triage of MAT-01 to MAT-05 (excluding Note 7 KAM, Note 22 SA 705 Modification, and routine Note 31 Nothing), draft the compliant "Emphasis of Matter" and "Other Matter" paragraphs for Konark Marine Logistics Listed Ltd.’s FY 2025–26 Independent Auditor’s Report, plus a brief governance/exclusion note.',
    guidanceNote:
      'Include: (1) Emphasis of Matter covering ONLY Note 29 (14 April 2026 Paradip cyclone, ₹92.00 L gross, ₹74.00 L insurer acceptance, ₹18.00 L net FY27 impact) closing with "Our opinion is not modified in respect of this matter"; (2) Other Matter covering ONLY MAT-01 (FY 2024–25 comparatives audited by S.K. Rao & Co., Unmodified Opinion dated 18 May 2025); and (3) brief note confirming exclusion of Note 7/22/31 and prior TCWG consultation.',
    recommendedWords: '175–250 words',
    minWordCount: 122,
    modelAnswer: [
      'Emphasis of Matter — Subsequent Event at Paradip Terminal (Note 29)',
      'We draw attention to Note 29 to the financial statements, which describes the financial effects of a coastal cyclone on 14 April 2026 at the Company’s Paradip Terminal after the reporting date. As disclosed in Note 29, gross gantry equipment damage of ₹92.00 Lakhs was substantially covered by an insurer settlement acceptance letter dated 02 May 2026 for ₹74.00 Lakhs, leaving a net non-adjusting loss of ₹18.00 Lakhs to be recognised in FY 2026–27, with berth operations having resumed on 22 April 2026. Our opinion is not modified in respect of this matter.',
      'Other Matter — Prior-Period Financial Statements Audited by Predecessor Auditor',
      'The comparative financial statements of the Company for the year ended 31 March 2025 (reporting Revenue of ₹28,500.00 Lakhs and Profit After Tax of ₹960.00 Lakhs) were audited by the predecessor auditor, M/s S.K. Rao & Co., Chartered Accountants, who expressed an Unmodified Opinion on those financial statements vide their report dated 18 May 2025. Our opinion is not modified in respect of this matter.',
      'Drafting & Governance Note (Exclusions & TCWG): Note 7 (KAM under SA 701), Note 22 (#CUS-VIZ-2026-19 ₹85.00 L SA 705 modification unless adjusted), and Note 31 (routine overdraft/CSR — belongs in neither EOM nor OM) are deliberately excluded, and proposed EOM/OM wording was communicated to Those Charged With Governance under SA 706.',
    ],
    keyTerms: [
      { term: 'Emphasis of Matter', rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'Note 29', rubricPointId: 'r-01', minOccurrences: 1 },
      { term: '18.00', aliases: ['92.00', '74.00', 'Paradip'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'not modified', aliases: ['opinion is not modified'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'Other Matter', rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'S.K. Rao', aliases: ['predecessor auditor', '18 May 2025'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'Unmodified', aliases: ['TCWG', 'SA 706'], rubricPointId: 'r-04', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'Compliant EOM Scope (Note 29 Only; Excludes MAT-03/04/05)',
        detail:
          'Targets exclusively Note 29 (14 Apr 2026 cyclone: ₹92.00 L gross, ₹74.00 L insurer, ₹18.00 L net) and excludes KAM (Note 7), SA 705 (Note 22), and routine Note 31.',
        maxPoints: 3,
      },
      {
        id: 'r-02',
        criterion: 'Mandatory Non-Modification Sentence',
        detail:
          'Explicitly includes "Our opinion is not modified in respect of this matter." inside the Emphasis of Matter paragraph.',
        maxPoints: 2,
      },
      {
        id: 'r-03',
        criterion: 'Standalone Other Matter for Predecessor Auditor (MAT-01)',
        detail:
          'Drafts separate "Other Matter" section naming S.K. Rao & Co., Unmodified Opinion, and 18 May 2025 date on FY 2024–25 comparatives.',
        maxPoints: 3,
      },
      {
        id: 'r-04',
        criterion: 'SA 706 / SA 710 Separation & TCWG Notice',
        detail:
          'Maintains strict EOM vs OM distinction, notes TCWG communication of proposed wording, and flags SA 710 comparative nuance.',
        maxPoints: 2,
      },
    ],
    hints: {
      level1:
        'Keep the two sections completely separate: Emphasis of Matter for Note 29 ONLY, and Other Matter for MAT-01 ONLY.',
      level2:
        'Verify every figure: Note 29 (14 Apr 2026, ₹92 L − ₹74 L = ₹18 L net) + "Our opinion is not modified in respect of this matter"; Other Matter (S.K. Rao & Co., FY 2024–25, Unmodified, 18 May 2025).',
      level3:
        'Add a brief closing note confirming exclusion of Note 7 (KAM), Note 22 (SA 705), and Note 31 (Nothing) plus prior TCWG notice under SA 706.',
    },
  },
];

export const GAP_SA706_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Hidden Twist — Note 31 (Nothing) & Note 7 (KAM) Purged From Draft V1 EOM (EX-02 & EX-03)',
    summary:
      'Identified that Draft Report V1 (EX-03) violated SA 706 by dumping routine Note 31 (MAT-05: ₹40.00 L overdraft & ₹2.40 L CSR < CTT — belongs in NEITHER EOM nor OM) and Note 7 (MAT-03: already an SA 701 KAM) into Emphasis of Matter.',
    provingExhibitIds: ['ex-02', 'ex-03', 'ex-01', 'ex-06'],
    standardReference: 'SA 706 (Exclusion of KAMs & Routine Disclosures from EOM)',
    detectionDecisionIds: ['dec-01'],
    detectionRequiredExhibitIds: ['ex-02', 'ex-03'],
    detectionSampleIds: ['smp-03', 'smp-05'],
  },
  {
    id: 'iss-02',
    title: 'Compliant Emphasis of Matter — Note 29 Cyclone (₹18.00 L Net) & Non-Modification Clause',
    summary:
      'Isolated Note 29 (14 April 2026 Paradip cyclone: ₹92.00 L − ₹74.00 L = ₹18.00 L net) as the sole matter eligible for SA 706 Emphasis of Matter and rejected CFO Patnaik’s attempt (EX-05) to delete "Our opinion is not modified in respect of this matter."',
    provingExhibitIds: ['ex-01', 'ex-03', 'ex-05', 'ex-06'],
    standardReference: 'SA 706 (Emphasis of Matter Criteria & Mandatory Non-Modification Wording)',
    detectionCalculationIds: ['calc-01'],
    detectionDecisionIds: ['dec-03'],
    detectionSampleIds: ['smp-02'],
  },
  {
    id: 'iss-03',
    title: 'Customs Order #CUS-VIZ-2026-19 (₹85.00 L) Disqualified From EOM → SA 705 Qualified',
    summary:
      'Cross-checked Note 22 (EX-01) against EX-04 Tribunal Final Order to uncover an unprovided ₹85.00 L liability (> OM ₹60.00 L; Adjusted PBT ₹1,115.00 L), proving MAT-04 cannot sit in EOM and requires an SA 705 Qualified Opinion unless booked.',
    provingExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
    standardReference: 'SA 706, SA 705 & AS 29 / Ind AS 37',
    detectionCalculationIds: ['calc-02', 'calc-03'],
    detectionDecisionIds: ['dec-02'],
    detectionSampleIds: ['smp-04'],
  },
  {
    id: 'iss-04',
    title: 'Restoring Standalone Other Matter Paragraph for Predecessor Auditor (MAT-01)',
    summary:
      'Refuted CFO Patnaik’s request (EX-05) to omit or merge S.K. Rao & Co. into EOM: because FY 2024–25 audit history lies outside FS notes, SA 706 + SA 710 mandate a separate "Other Matter" paragraph naming predecessor, opinion type (Unmodified), and 18 May 2025 date, with prior TCWG notice.',
    provingExhibitIds: ['ex-02', 'ex-03', 'ex-05', 'ex-06'],
    standardReference: 'SA 706, SA 710 & Communication with TCWG',
    detectionDecisionIds: ['dec-04'],
    detectionSampleIds: ['smp-01'],
  },
];

export const GAP_SA706_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'State the exact difference between an Emphasis of Matter (EOM) paragraph and an Other Matter (OM) paragraph under SA 706, giving one example from this case.',
    standardReference: 'SA 706 (Definitions & Distinction)',
    suggestedAnswer:
      'An EOM draws users’ attention to a matter ALREADY appropriately presented or disclosed in the financial statements that is fundamental to users’ understanding (e.g., Note 29 Paradip cyclone ₹18.00 L net loss). An OM draws attention to a matter OTHER THAN those presented/disclosed in the financial statements that is relevant to users’ understanding of the audit, auditor’s responsibilities, or report (e.g., MAT-01 prior-year FS audited by S.K. Rao & Co.).',
  },
  {
    id: 'fu-02',
    question:
      'List two situations where SA 706 strictly prohibits placing a matter inside an Emphasis of Matter paragraph, and explain why routine disclosures (Note 31) should also be left out.',
    standardReference: 'SA 706 (Prohibitions & Anti-Dilution Rule)',
    suggestedAnswer:
      'SA 706 prohibits using an EOM if: (1) the auditor would be required to modify the opinion under SA 705 (e.g., omitted ₹85.00 L Customs Order in Note 22), or (2) the matter has been determined to be a Key Audit Matter under SA 701 (e.g., Note 7 Coastal Fleet valuation). Furthermore, SA 706 warns that widespread overuse of EOM on routine immaterial notes (Note 31) diminishes reporting effectiveness.',
  },
  {
    id: 'fu-03',
    question:
      'What three specific details must an incoming auditor include in an Other Matter paragraph when prior-period financial statements were audited by a predecessor auditor, and what governance step does SA 706 require before signing?',
    standardReference: 'SA 706 & SA 710',
    suggestedAnswer:
      'Under SA 710 and SA 706, the Other Matter paragraph states: (1) that the financial statements of the prior period were audited by a predecessor auditor (here M/s S.K. Rao & Co.), (2) the type of opinion expressed by the predecessor auditor (Unmodified Opinion), and (3) the date of that report (18 May 2025). Prior to signing, SA 706 requires communicating both the expectation of including EOM/OM paragraphs and their proposed wording to Those Charged With Governance (TCWG).',
  },
];
