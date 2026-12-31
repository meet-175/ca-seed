import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_IFC_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — Internal Financial Controls (Section 143(3)(i))',
    penaltyPoints: 3,
    summary:
      'A concise refresher on IFCoFR scope, testing Design vs Operating Effectiveness, evaluating compensating controls, and reporting under Section 143(3)(i).',
    keyPoints: [
      'IFCoFR Scope (Sec 143(3)(i)): Statutory auditor reporting covers Internal Financial Controls over Financial Reporting (IFCoFR)—controls safeguarding assets, preventing/detecting misstatements, and ensuring accurate accounting records—NOT non-financial operational KPIs like machine coolant yields. Public companies are covered (private-company exemptions apply only to qualifying private firms).',
      'Design vs Operating Effectiveness: Walkthroughs test Design & Implementation at a point in time (e.g., #CN-402 in November). Operating Effectiveness requires full-period sample testing; a control with sound design can fail operationally if super-user overrides (BYPASS_APPROVAL) disable it.',
      'Material Weakness & Compensating Controls: Where sample exceptions create unmitigated exposure above Overall Materiality and no compensating control addresses the SAME assertion with precision (bank reconciliations cannot catch non-cash JVs/credit notes), a Material Weakness exists.',
      'Independent Opinions (FS vs IFC): Even if management posts an auditor-discovered adjustment in the final accounts (allowing a clean SA 700 FS opinion), the Sec 143(3)(i) IFC report evaluates control effectiveness AS AT 31 March 2026 and MUST be Modified (Qualified/Adverse).',
    ],
    references: [
      'Section 143(3)(i) of the Companies Act, 2013 & MCA Exemption Notification',
      'ICAI Guidance Note on Audit of Internal Financial Controls Over Financial Reporting',
      'SA 315 & SA 330 (Walkthroughs & Tests of Controls)',
      'SA 700 & SA 705 (Financial Statement Opinion Independence)',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate shop-floor machine coolant KPIs and routine health/fire-drill logs from the Risk & Control Matrix, walkthroughs, exception log, ERP access logs, and CFO emails.',
      level2:
        'Compare CTRL-REV-03’s clean November walkthrough (#CN-402 in EX-02) directly against Q4 samples (EX-03) and u.deshpande’s ERP role (EX-04).',
      level3:
        'Flag EX-01, EX-02, EX-03, EX-04, EX-05, and EX-06 as key evidence. Leave EX-07 (operational CNC coolant log) and EX-08 (health/fire drill ₹0.90 L < CTT) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Check EX-01’s corporate status (unlisted PUBLIC company, ₹21,000 L turnover) and filter out non-financial operational controls.',
      level2:
        'Confirm whether private-company Sec 143(3)(i) exemptions apply to a public company, and identify which 4 of the 5 RCM controls belong in IFCoFR scope.',
      level3:
        'Section 143(3)(i) applies; scope IN P2P-01, OTC-02, REV-03, PAY-04 and scope OUT operational KPI CTRL-OPS-05.',
    },
    testing: {
      level1:
        'In EX-03, count clean Q1–Q4 samples vs bypassed Q4 samples for CTRL-REV-03, then sum the exposure across CN-811 through JV-925.',
      level2:
        'Deviation % = (6 ÷ 25) × 100; Exposure = sum of the 6 bypassed entries; Adjusted PBT = ₹720.00 L minus Exposure.',
      level3:
        'Deviation Rate = 24.00%; Exposure = ₹54.00 Lakhs (> ₹36.00 L OM); Adjusted PBT = ₹666.00 Lakhs; Sound Design (EX-02) vs Failed Operation (EX-03 + EX-04).',
    },
    confrontation: {
      level1:
        'Evaluate CFO Kulkarni’s two claims: (1) monthly bank recs compensate for bypassed credit-note/JV approvals, and (2) adjusting ₹54.00 L in final FS cures the 31 March IFC opinion.',
      level2:
        'Ask: do bank reconciliations detect non-cash CWIP journals (JV-904)? And does a post-year-end adjustment erase a Material Weakness that existed on 31 March 2026?',
      level3:
        'Reject both claims: bank recs never catch non-cash JVs/credit notes, and even after FS adjustment (clean SA 700 FS opinion), Annexure B Sec 143(3)(i) requires a Modified (Qualified/Adverse) IFC Opinion.',
    },
    'written-report': {
      level1:
        'Draft an Annexure B Section 143(3)(i) IFC Report Paragraph and Partner Conclusion covering Scope, Design vs Operating Test, Material Weakness, and Modified IFC Opinion.',
      level2:
        'Quote exact numbers: CTRL-REV-03 (6/25 = 24.00% failure), BYPASS_APPROVAL (76 days), ₹54.00 L exposure (> ₹36.00 L OM), Adjusted PBT ₹666.00 L, and failure of bank-rec compensating control.',
      level3:
        'Distinguish the clean adjusted SA 700 FS opinion from the Modified (Qualified/Adverse) Sec 143(3)(i) IFC Opinion as at 31 March 2026.',
    },
  },
};

export const GAP_IFC_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'Section 143(3)(i) IFC Report Paragraph (Annexure B) & Engagement Conclusion',
    prompt:
      'Draft the Section 143(3)(i) Independent Auditor’s Report paragraph (Annexure B) and internal partner conclusion for Surya Precision Forgings Ltd. as at 31 March 2026 (assuming management agreed to book the ₹54.00 Lakh FS adjustment so Adjusted PBT = ₹666.00 L). Clearly state IFCoFR scope, the CTRL-REV-03 Material Weakness (sound design vs failed operation), why bank reconciliations do not compensate, and the resulting IFC opinion separate from the financial statement opinion.',
    guidanceNote:
      'Cite exact exhibit facts and reconciled figures (₹21,000 L turnover, ₹720 L Draft PBT → ₹666 L Adjusted PBT, ₹36 L OM, 6/25 = 24.00% CTRL-REV-03 failures, ₹54.00 L exposure, BYPASS_APPROVAL 15 Jan–31 Mar), mark ICAI Guidance Note / statutory wording nuances VERIFY, and separate the FS opinion from the IFC opinion.',
    recommendedWords: '190–270 words',
    minWordCount: 133,
    modelAnswer: [
      'ANNEXURE B — REPORT ON INTERNAL FINANCIAL CONTROLS UNDER SECTION 143(3)(i) OF THE COMPANIES ACT, 2013',
      '1. Scope & Applicability: Surya Precision Forgings Ltd. (unlisted public company; turnover ₹21,000.00 Lakhs; borrowings ₹4,200.00 Lakhs) is subject to Section 143(3)(i) reporting on Internal Financial Controls over Financial Reporting (IFCoFR). Operational KPIs outside financial reporting (CTRL-OPS-05) are excluded.',
      '2. Basis for Qualified / Adverse IFC Opinion (Material Weakness Identified): Although November 2025 walkthrough testing (#CN-402, EX-02) confirmed CTRL-REV-03 (dual Controller + CFO digital approval on credit notes and manual JVs ≥ ₹5.00 L) was soundly designed, year-end operating tests across 25 samples revealed 6 Q4 failures (24.00% deviation rate: CN-811, JV-904, CN-829, JV-918, CN-834, JV-925) driven by an unrevoked BYPASS_APPROVAL ERP role active from 15 January to 31 March 2026 (EX-04). This created ₹54.00 Lakhs of unmitigated PBT overstatement exposure (1.50× Overall Materiality of ₹36.00 L). Monthly bank reconciliations do not compensate because they verify cash clearing only and cannot detect non-cash capitalisations or omitted dealer credit notes.',
      '3. Conclusion & Modified IFC Opinion (Separate from FS Opinion): In our opinion, except for / because of the Material Weakness described above in CTRL-REV-03, the Company did NOT maintain adequate and operating effective IFCoFR as at 31 March 2026 based on internal control criteria. Crucially, we considered this Material Weakness in shaping our SA 700 audit procedures; management’s post-year-end ₹54.00 Lakh adjustment (Adjusted PBT ₹666.00 L) permits an Unmodified Opinion on the financial statements, NOT on IFC operating effectiveness as at 31 March 2026.',
    ],
    keyTerms: [
      { term: '143(3)(i)', aliases: ['IFCoFR', 'IFC'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'CTRL-REV-03', aliases: ['BYPASS_APPROVAL'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '24', aliases: ['24.00%', '6/25'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '54.00', aliases: ['666.00', '36.00'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'operating effectiveness', aliases: ['design'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'Material Weakness', aliases: ['material weakness'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'Modified', aliases: ['Qualified', 'Adverse'], rubricPointId: 'r-04', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'Sec 143(3)(i) Scope & Non-IFCoFR Exclusion',
        detail:
          'Confirms Sec 143(3)(i) applies to this unlisted public company, establishes IFCoFR scope, and excludes operational KPI CTRL-OPS-05.',
        maxPoints: 2,
      },
      {
        id: 'r-02',
        criterion: 'Good Design vs Failed Operation & Reconciled Figures',
        detail:
          'Contrasts clean Nov design walkthrough (#CN-402) with Q4 operating failure (6/25 = 24.00%), BYPASS_APPROVAL role (EX-04), and ₹54.00 L exposure (> ₹36.00 L OM).',
        maxPoints: 3,
      },
      {
        id: 'r-03',
        criterion: 'Material Weakness & Refutation of Bank-Rec Compensating Control',
        detail:
          'Concludes a Material Weakness exists and explains why bank reconciliations fail to catch non-cash JVs or omitted credit notes.',
        maxPoints: 2,
      },
      {
        id: 'r-04',
        criterion: 'Modified IFC Opinion Separate from Adjusted FS Opinion',
        detail:
          'Issues Modified (Qualified/Adverse) IFC Opinion as at 31 March 2026 separately from the Unmodified FS opinion post-₹54.00 L adjustment (Adjusted PBT ₹666.00 L).',
        maxPoints: 3,
      },
    ],
    hints: {
      level1:
        'Organise cleanly into: Applicability/Scope, Basis for Modification (Design vs Operation + Numbers), Compensating Control Refutation, and IFC vs FS Opinion Conclusion.',
      level2:
        'Quote exact numbers: ₹21,000 L turnover, 6/25 = 24.00% failure, ₹54.00 L exposure (> ₹36.00 L OM), BYPASS_APPROVAL (76 days), and ₹666.00 L Adjusted PBT.',
      level3:
        'State clearly that post-year-end ₹54.00 L FS adjustment cleans the SA 700 FS opinion ONLY—Annexure B under Sec 143(3)(i) still carries a Modified (Qualified/Adverse) IFC Opinion as at 31 March 2026.',
    },
  },
];

export const GAP_IFC_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Section 143(3)(i) Applicability & IFCoFR Scoping (Excluding CTRL-OPS-05)',
    summary:
      'Confirmed Sec 143(3)(i) applies to Surya Precision Forgings Ltd. (unlisted public company, ₹21,000 L turnover, ₹4,200 L borrowings) and scoped IN the 4 financial-reporting controls while excluding operational KPI CTRL-OPS-05.',
    provingExhibitIds: ['ex-01', 'ex-06', 'ex-07'],
    standardReference: 'Sec 143(3)(i) Companies Act, 2013 & ICAI Guidance Note on IFCoFR',
    detectionDecisionIds: ['dec-01'],
    detectionSampleIds: ['smp-01', 'smp-02', 'smp-07', 'smp-08'],
  },
  {
    id: 'iss-02',
    title: 'Hidden Twist — Sound Design (#CN-402) vs Q4 Operating Failure in CTRL-REV-03 (24.00% / ₹54.00 L)',
    summary:
      'Cross-checked Nov walkthrough (EX-02) against full-year sample log (EX-03) and ERP role log (EX-04) to uncover 6/25 Q4 bypassed entries (24.00%) enabled by BYPASS_APPROVAL, creating ₹54.00 L exposure (> ₹36.00 L OM).',
    provingExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
    standardReference: 'ICAI Guidance Note on Audit of IFCoFR — Design & Operating Effectiveness',
    detectionCalculationIds: ['calc-01', 'calc-02'],
    detectionDecisionIds: ['dec-02'],
    detectionRequiredExhibitIds: ['ex-02', 'ex-03'],
    detectionSampleIds: ['smp-03', 'smp-04', 'smp-05'],
  },
  {
    id: 'iss-03',
    title: 'Refutation of Monthly Bank Reconciliation as Compensating Control',
    summary:
      'Rejected CFO Kulkarni’s claim (EX-05) that clean monthly bank reconciliations mitigate CTRL-REV-03, demonstrating bank recs verify cash clearing only and fail to detect non-cash accruals, CWIP reclasses, or omitted credit notes.',
    provingExhibitIds: ['ex-05', 'ex-03', 'ex-06'],
    standardReference: 'ICAI Guidance Note on Audit of IFCoFR — Compensating Controls',
    detectionDecisionIds: ['dec-03'],
    detectionSampleIds: ['smp-06'],
  },
  {
    id: 'iss-04',
    title: 'Independent Sec 143(3)(i) Modified IFC Opinion Despite Post-Year-End FS Adjustment',
    summary:
      'Enforced separation between FS and IFC opinions: even after booking ₹54.00 L (Adjusted PBT ₹666.00 L) for a clean SA 700 FS opinion, Annexure B reports a Modified (Qualified/Adverse) IFC Opinion as at 31 March 2026.',
    provingExhibitIds: ['ex-05', 'ex-06'],
    standardReference: 'Sec 143(3)(i), SA 700 & ICAI Guidance Note on Audit of IFCoFR',
    detectionCalculationIds: ['calc-03'],
    detectionDecisionIds: ['dec-04'],
  },
];

export const GAP_IFC_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'Why does passing a single-transaction control walkthrough in November NOT prove operating effectiveness under Section 143(3)(i)?',
    standardReference: 'ICAI Guidance Note on IFCoFR & SA 330',
    suggestedAnswer:
      'A walkthrough verifies Design & Implementation at one point in time (showing the ERP workflow CAN route CTRL-REV-03 entries to the CFO). Operating Effectiveness requires testing whether the control operated consistently across the year—here Q4 sample testing (EX-03) and ERP role logs (EX-04) exposed a 76-day BYPASS_APPROVAL override causing a 24.00% failure rate.',
  },
  {
    id: 'fu-02',
    question:
      'If the CFO posts an adjusting journal entry in April 2026 to correct all ₹54.00 Lakhs of unapproved Q4 errors, why does Annexure B (Sec 143(3)(i)) still carry a Modified IFC Opinion?',
    standardReference: 'Sec 143(3)(i) & ICAI Guidance Note on IFCoFR',
    suggestedAnswer:
      'The Section 143(3)(i) report expresses an opinion on whether adequate internal financial controls over financial reporting were operating effectively AS AT 31 March 2026. Auditor-detected year-end adjustments fix the financial statements (enabling a clean SA 700 FS opinion), NOT the internal control system that failed to prevent or detect ₹54.00 L (> ₹36.00 L OM) of errors by 31 March.',
  },
  {
    id: 'fu-03',
    question:
      'What two conditions must a compensating control satisfy to reduce a Material Weakness, and why did monthly bank reconciliations fail here?',
    standardReference: 'ICAI Guidance Note on IFCoFR',
    suggestedAnswer:
      'A compensating control must (1) address the SAME financial statement assertion and risk of misstatement, and (2) operate at a sufficient level of precision to prevent or detect material misstatements (> ₹36.00 L OM). Monthly bank reconciliations verify cash/bank clearing only and cannot detect non-cash CWIP capitalisations (JV-904), scrap reserve reversals (JV-918), or omitted dealer credit notes (CN-829).',
  },
];
