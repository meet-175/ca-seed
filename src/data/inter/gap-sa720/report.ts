import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_SA720_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — SA 720 (The Auditor’s Responsibilities Relating to Other Information)',
    penaltyPoints: 3,
    summary:
      'Review what counts as Other Information in an Annual Report, how to test consistency against Audited FS, and how to report uncorrected misstatements without modifying a clean FS opinion.',
    keyPoints: [
      'Scope of Other Information (SA 720): Covers financial and non-financial content inside the Annual Report (Financial Highlights, Segment KPIs, Chairman’s Message, MD&A, Board’s Report). Standalone web press releases outside the Annual Report fall outside SA 720.',
      'No Audit Opinion / Assurance on OI: The auditor reads and considers OI for material inconsistency with the FS or audit knowledge (and internal misstatements), and MUST state that our FS opinion does not cover OI and we express NO form of assurance conclusion thereon.',
      'When Management Refuses to Fix Pre-Report OI: Do NOT modify the Audited FS Opinion (if the FS themselves are accurate!). Instead, communicate to Those Charged With Governance (TCWG) and describe the uncorrected material misstatements inside the "Other Information" section of the Independent Auditor’s Report (or withdraw where legally permitted).',
      'Listed-Entity Timing Rule: Where OI is obtained prior to the report date (here EX-02 & EX-03 received 14 May 2026), it MUST be read and reported on sign-off; for listed entities, expected post-report OI must still be identified and read upon receipt.',
    ],
    references: [
      'SA 720 (Revised — The Auditor’s Responsibilities Relating to Other Information)',
      'SA 700 (Forming an Opinion) & SA 260 (Communication with TCWG)',
      'Companies Act, 2013 Sec. 134 (Board’s Report) & SEBI LODR Annual Report Rules',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate routine items outside the Annual Report (standalone website press release & print vendor bill) from Audited FS, Glossy Proof, Chairman’s Message, SA 720 guides, and CFO/CS emails.',
      level2:
        'Cross-check EX-02 Page 4 (R&D unit header) and Page 6 (segment addition) against EX-01 Audited FS, and compare EX-03 Borrowings against EX-01 Note 14.',
      level3:
        'Flag EX-01 through EX-06 as key evidence. Leave EX-07 (Standalone Press Release) and EX-08 (Print Invoice ₹0.11 Cr < CTT) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Compare EX-02 Page 4 R&D under "₹ Crores" against EX-01 Note 21 (₹4.80 Cr = ₹480.00 Lakhs) and verify which files count as SA 720 Other Information.',
      level2:
        'Compute ₹480.00 Cr − ₹4.80 Cr for the unit-swap overstatement, and recall that standalone web press releases (EX-07) lie outside the Annual Report.',
      level3:
        'R&D Overstatement = ₹475.20 Cr. Flag EX-02 & EX-03 as SA 720 OI (not EX-07), read without expressing an assurance opinion.',
    },
    testing: {
      level1:
        'Add the three segment revenue rows on EX-02 Page 6 and compare Chairman’s Total Borrowings in EX-03 against EX-01 Note 14.',
      level2:
        'Check 310 + 130 + 65 vs printed ₹480.00 Cr (Export ₹65 vs ₹40 Cr), and check ₹130.00 Cr Total Debt vs Chairman’s ₹95.00 Cr claim.',
      level3:
        'Segment/Total Mismatch = ₹25.00 Cr (505 − 480); Omitted Short-Term Debt = ₹35.00 Cr (130 − 95). All 3 errors lie in OI, leaving EX-01 FS Unmodified.',
    },
    confrontation: {
      level1:
        'Test both EX-05 demands: CFO treating Annual Report highlights as ignorable PR vs CS wanting to omit the OI section or add positive assurance.',
      level2:
        'Check EX-04 and EX-06: refusal to amend pre-report OI goes to TCWG + "Other Information" report section (never FS qualification or EOM), with explicit "no assurance" wording.',
      level3:
        'Reject both pushbacks: escalate to TCWG, keep FS Opinion Unmodified, retain the OI section with no-assurance disclaimer, and describe all 3 uncorrected misstatements.',
    },
    'written-report': {
      level1:
        'Draft TWO distinct parts: (1) SA 720 Findings Note to TCWG listing all 3 quantified mismatches, and (2) the "Other Information" section of the Auditor’s Report.',
      level2:
        'Make sure the Findings Note explicitly separates clean Audited FS (₹480 Cr Rev, ₹60 Cr PBT, ₹4.80 Cr R&D, ₹130 Cr Debt) from EX-02/EX-03 errors (₹475.20 Cr, ₹25.00 Cr, ₹35.00 Cr).',
      level3:
        'In the "Other Information" report section, state management responsibility, "we do not express any form of assurance conclusion", and describe all 3 uncorrected misstatements clearly.',
    },
  },
};

export const GAP_SA720_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'SA 720 Findings Note to TCWG & Independent Auditor’s Report "Other Information" Section',
    prompt:
      'Assuming management refuses to correct the Glossy Annual Report proof before sign-off (EX-05), draft: (1) a concise SA 720 Findings Note to Those Charged With Governance (Audit Committee) listing all material inconsistencies against the Audited FS, and (2) the compliant "Other Information" section for the FY 2025–26 Independent Auditor’s Report of Deccan Precision Bearings Listed Ltd.',
    guidanceNote:
      'Include: (1) Findings Note quantifying all 3 misstatements (₹475.20 Cr R&D unit swap, ₹25.00 Cr segment arithmetic/Export error, ₹35.00 Cr omitted short-term debt) vs OM (₹3.00 Cr) and confirming EX-01 Audited FS remain clean; (2) Auditor’s Report "Other Information" section identifying Annual Report pages obtained pre-signing, management responsibility, explicit "no opinion / no assurance conclusion" disclaimer, and description of the 3 uncorrected material misstatements.',
    recommendedWords: '230–330 words',
    minWordCount: 161,
    modelAnswer: [
      'PART 1 — SA 720 FINDINGS NOTE TO THOSE CHARGED WITH GOVERNANCE (AUDIT COMMITTEE)',
      'Our audit of Deccan Precision Bearings Listed Ltd.’s FY 2025–26 Financial Statements (Revenue ₹480.00 Cr, PBT ₹60.00 Cr, PAT ₹45.00 Cr, OM ₹3.00 Cr) is complete with zero FS misstatements, supporting an Unmodified Opinion on the Financial Statements. However, reading the Annual Report proof (EX-02, EX-03) obtained on 14 May 2026 revealed three uncorrected material misstatements:',
      '1. R&D Unit-Swap Misstatement (EX-02 p.4): Prints R&D spend as ₹480.00 Cr under a "₹ in Crores" heading whereas Note 21 audited spend is ₹4.80 Cr (₹480.00 Lakhs) — an overstatement of ₹475.20 Crores.',
      '2. Segment Total & Export Mismatch (EX-02 p.6 vs Note 28): Prints Export Spares at ₹65.00 Cr (audited ₹40.00 Cr) so printed segments sum to ₹505.00 Cr while the Total row prints ₹480.00 Cr — a ₹25.00 Crores error.',
      '3. Borrowings Understatement (EX-03 Chairman & MD&A vs Note 14): Quotes Total Borrowings as ₹95.00 Cr (0.37:1 D/E), omitting ₹35.00 Crores of Short-Term Debt from audited ₹130.00 Cr Borrowings (actual 0.50:1 D/E). As management declined revision, SA 720 requires reporting these facts in our Auditor’s Report.',
      'PART 2 — INDEPENDENT AUDITOR’S REPORT: OTHER INFORMATION SECTION',
      'Other Information (Annual Report Pages Obtained Prior to Report Date): Management is responsible for the other information, which comprises the Financial Highlights, Segment Overview, Chairman’s Message, MD&A, and Board’s Report included in the FY 2025–26 Annual Report, but does not include the financial statements and our auditor’s report thereon.',
      'Our opinion on the financial statements does not cover the other information and we do not express any form of assurance conclusion thereon.',
      'In connection with our audit, our responsibility is to read the other information and consider whether it is materially inconsistent with the financial statements or our audit knowledge, or otherwise appears materially misstated. Based on our work on the other information obtained prior to the date of this report, we conclude that material misstatements exist therein because: (a) Page 4 states R&D spend as ₹480.00 Crores instead of ₹4.80 Crores (₹475.20 Crores unit error); (b) Page 6 states Export Spares as ₹65.00 Crores (segments summing to ₹505.00 Crores vs ₹480.00 Crores reported total, a ₹25.00 Crores error); and (c) the Chairman’s Statement and MD&A state Total Borrowings as ₹95.00 Crores instead of ₹130.00 Crores (omitting ₹35.00 Crores short-term borrowings).',
    ],
    keyTerms: [
      { term: '475.20', aliases: ['480.00', '4.80', 'unit'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: '25.00', aliases: ['505.00', '65.00', 'Export'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: '35.00', aliases: ['130.00', '95.00', 'Borrowings'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'Unmodified', aliases: ['financial statements are', 'clean'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'Other Information', rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'assurance conclusion', aliases: ['does not cover', 'no opinion'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'TCWG', aliases: ['Audit Committee', 'Those Charged With Governance'], rubricPointId: 'r-04', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'TCWG Findings Note — All 3 Quantified Inconsistencies',
        detail:
          'Accurately lists R&D unit swap (₹475.20 Cr), segment arithmetic/Export error (₹25.00 Cr), and omitted short-term debt (₹35.00 Cr) vs EX-01 Audited FS.',
        maxPoints: 4,
      },
      {
        id: 'r-02',
        criterion: 'Preserves Unmodified FS Opinion & "No Assurance on OI" Disclaimer',
        detail:
          'Confirms EX-01 FS carry an Unmodified Opinion and explicitly states no opinion/assurance conclusion is expressed on Other Information.',
        maxPoints: 2,
      },
      {
        id: 'r-03',
        criterion: 'Compliant "Other Information" Report Section',
        detail:
          'Identifies Annual Report OI obtained pre-report, management responsibility, reading duty, and clear description of uncorrected misstatements.',
        maxPoints: 3,
      },
      {
        id: 'r-04',
        criterion: 'TCWG Escalation & Discipline',
        detail:
          'Documents pre-report TCWG escalation, excludes standalone web press release (EX-07), and flags Sec 134 / withdrawal nuances.',
        maxPoints: 1,
      },
    ],
    hints: {
      level1:
        'Include two clearly titled sections: (1) Findings Note to TCWG and (2) Independent Auditor’s Report — "Other Information" section.',
      level2:
        'Verify all three exact variance figures: R&D ₹475.20 Cr (480 − 4.80), Segments ₹25.00 Cr (505 − 480), and Borrowings ₹35.00 Cr (130 − 95).',
      level3:
        'Make sure Part 2 explicitly states: FS opinion stays Unmodified, auditor expresses NO assurance conclusion on OI, and describes all 3 uncorrected misstatements.',
    },
  },
];

export const GAP_SA720_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Hidden Twist — R&D Unit Swap (₹475.20 Cr) & Segment Total Mismatch (₹25.00 Cr) (EX-01 + EX-02)',
    summary:
      'Detected BOTH subtle errors inside EX-02 Glossy Proof against EX-01: R&D expenditure of ₹4.80 Cr (₹480.00 Lakhs) pasted as ₹480.00 Cr under a ₹ Crores header (+₹475.20 Cr), and Export Spares inflated to ₹65.00 Cr so segments sum to ₹505.00 Cr against a ₹480.00 Cr total (+₹25.00 Cr).',
    provingExhibitIds: ['ex-01', 'ex-02'],
    standardReference: 'SA 720 (Inconsistency with FS & Internal Misstatement in OI)',
    detectionCalculationIds: ['calc-01', 'calc-02'],
    detectionDecisionIds: ['dec-02'],
    detectionRequiredExhibitIds: ['ex-01', 'ex-02'],
    detectionSampleIds: ['smp-01', 'smp-02'],
  },
  {
    id: 'iss-02',
    title: 'Chairman’s Statement & MD&A Omission of ₹35.00 Cr Short-Term Debt (EX-03)',
    summary:
      'Exposed EX-03 quoting only Long-Term Debt (₹95.00 Cr; D/E 0.37:1) as Total Borrowings while omitting ₹35.00 Cr Short-Term Debt verified in Note 14 (₹130.00 Cr; actual D/E 0.50:1).',
    provingExhibitIds: ['ex-01', 'ex-03'],
    standardReference: 'SA 720 (Financial Narratives Consistency)',
    detectionCalculationIds: ['calc-03'],
    detectionSampleIds: ['smp-03'],
  },
  {
    id: 'iss-03',
    title: 'Refuting CFO PR-Brochure Pushback & Preserving Unmodified FS Opinion (EX-05)',
    summary:
      'Established that Annual Report highlights ARE SA 720 Other Information (whereas standalone website press release EX-07 is excluded); escalated refused edits to TCWG while keeping the clean EX-01 Financial Statements Opinion Unmodified.',
    provingExhibitIds: ['ex-04', 'ex-05', 'ex-07'],
    standardReference: 'SA 720 (Annual Report Scope & TCWG Escalation)',
    detectionDecisionIds: ['dec-01', 'dec-03'],
    detectionSampleIds: ['smp-05'],
  },
  {
    id: 'iss-04',
    title: 'Mandatory "Other Information" Report Section & "No Assurance" Disclaimer (EX-05 + EX-06)',
    summary:
      'Rejected CS Deshpande’s requests to omit the OI section or express positive assurance: drafted the SA 720 "Other Information" section disclaiming assurance and describing all 3 uncorrected material misstatements.',
    provingExhibitIds: ['ex-04', 'ex-05', 'ex-06'],
    standardReference: 'SA 720 (Reporting Elements & Disclaimers)',
    detectionDecisionIds: ['dec-04'],
  },
];

export const GAP_SA720_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'Define "Other Information" under SA 720 and explain why the Glossy Annual Report Proof (EX-02) is covered while the standalone Website Press Release (EX-07) is excluded.',
    standardReference: 'SA 720 (Scope & Annual Report)',
    suggestedAnswer:
      'Under SA 720, Other Information is financial or non-financial information (other than the financial statements and auditor’s report) included inside an entity’s Annual Report—including glossy financial highlights, segment overviews, Chairman’s Message, MD&A, and the Board’s Report. Standalone website press releases (EX-07) not accompanying the Annual Report fall outside SA 720.',
  },
  {
    id: 'fu-02',
    question:
      'When an auditor discovers a material misstatement inside the Annual Report’s Highlights or Chairman’s Statement while the Audited Financial Statements are 100% accurate, should the Financial Statements Audit Opinion be Qualified?',
    standardReference: 'SA 720 vs SA 705',
    suggestedAnswer:
      'No. If the Audited Financial Statements themselves are free of material misstatement, the audit opinion on the Financial Statements remains Unmodified. Instead, if management refuses to correct the Annual Report after TCWG communication, the auditor describes the uncorrected material misstatement(s) inside the dedicated "Other Information" section of the Auditor’s Report (or considers legal withdrawal).',
  },
  {
    id: 'fu-03',
    question:
      'List the four essential disclosures required in the "Other Information" section of a listed company’s Independent Auditor’s Report when pre-report OI contains uncorrected material misstatements.',
    standardReference: 'SA 720 (Auditor’s Report Elements)',
    suggestedAnswer:
      'Under SA 720, the "Other Information" section states: (1) management’s responsibility for the OI and identification of OI obtained prior to the report date; (2) that the auditor’s opinion on the financial statements does NOT cover the OI and the auditor does NOT express an audit opinion or any form of assurance conclusion thereon; (3) the auditor’s responsibility to read and consider OI for material inconsistency/misstatement; and (4) a clear description of the uncorrected material misstatement(s) in the OI.',
  },
];
