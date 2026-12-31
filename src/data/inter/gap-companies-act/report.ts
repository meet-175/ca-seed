import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_CA_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — Companies Act, 2013 (Sec. 139–144 Auditor Lifecycle)',
    penaltyPoints: 3,
    summary:
      'Review mandatory firm rotation, Company ADT-1 timeline, Sec. 142 audit remuneration, Sec. 141 indirect disqualifications, Sec. 143(12) fraud reporting, and Sec. 140(1) removal safeguards.',
    keyPoints: [
      'Rotation & ADT-1 (Sec. 139): Unlisted public companies with Paid-Up Capital ≥ ₹10 Cr OR Borrowings ≥ ₹50 Cr cap CA firms at 2×5 = 10 consecutive years + 5-year cooling-off. The COMPANY files Form ADT-1 with ROC within 15 days of AGM appointment.',
      'Indirect Disqualification (Sec. 141(3)(d)(i) & Sec. 141(4)): A firm is disqualified if a partner’s relative holds > ₹1,00,000 FACE VALUE securities in the company OR its subsidiary/holding/associate. Pre-existing excess triggers immediate Sec. 141(4) vacation (deemed casual vacancy under Sec. 139(8)(i): Board fills within 30 days + GM approves within 3 months).',
      'Remuneration (Sec. 142(2)): Statutory audit remuneration includes audit fee + audit expenses/facilities, and EXCLUDES fees for separate non-audit/tax services.',
      'Removal & Fraud Duty (Sec. 140(1) & Sec. 143(12)): Mid-term removal requires Board Resolution + prior CG Form ADT-2 approval + Special Resolution + hearing. Suspected officer fraud ≥ ₹1.00 Cr mandates Form ADT-4 under Sec. 143(12) Rule 13.',
    ],
    references: [
      'Companies Act, 2013 — Sec. 139 (Appointment, Rotation & Casual Vacancy) & Rule 4(2) / Rule 5',
      'Companies Act, 2013 — Sec. 140(1) (Removal via Form ADT-2) & Sec. 141(3)(d)(i)/(4) (Rule 10)',
      'Companies Act, 2013 — Sec. 142(2) (Remuneration) & Sec. 143(1)/(12) Rule 13 (Form ADT-4)',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate routine CSR minutes and warehouse insurance from Board/AGM minutes, ADT-1 & eligibility cert, subsidiary shareholding register, removal notice, and pushback emails.',
      level2:
        'Cross-check EX-02 (no direct parent shares) against EX-03 (Mrs. Priya Menon’s ₹1.80 L FV shares in subsidiary Deccan Ferro-Silicon), and inspect EX-04’s 29 May removal procedure.',
      level3:
        'Flag EX-01 through EX-06 as key evidence. Leave EX-07 (CSR ₹0.42 Cr) and EX-08 (Insurance ₹1.10 L) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Count calendar days from 10 Sep 2025 AGM to 04 Oct 2025 ADT-1 filing vs the 15-day rule, and verify Sec. 139(2) thresholds (₹18 Cr capital; ₹58 Cr debt).',
      level2:
        'Elapsed = 24 days vs 15-day deadline (25 Sep 2025). Check whose legal duty it is to file ADT-1 (Company, not Auditor).',
      level3:
        'ADT-1 Late Delay = 9 days overdue. Ramanathan & Associates hit 10-year rotation (5-year cooling-off); Company breached ADT-1 deadline.',
    },
    testing: {
      level1:
        'Compute Face Value (18,000 × ₹10) in EX-03 (ignore Market Value ₹4.60 L) and check Sec. 142(2) rules on Tax Audit fees.',
      level2:
        'Under Sec. 142(2), include Statutory Audit Fee + Audit Expenses (exclude separate Tax Audit); test whether pre-appointment ₹1.80 L subsidiary shares cure in 60 days.',
      level3:
        'Relative Face Value = ₹1.80 Lakhs (> ₹1.00 L cap); Sec. 142(2) Remuneration = ₹13.20 Lakhs (12.00 + 1.20). Firm vacates immediately under Sec. 141(4).',
    },
    confrontation: {
      level1:
        'Test MD Hegde’s 29 May Ordinary Resolution against Sec. 140(1), and test Partner Menon’s 60-day Rule 10 & ₹16.20 L fee claims against EX-06.',
      level2:
        'Does mid-term removal allow an Ordinary Resolution without CG ADT-2? Does pre-existing July 2024 holding get a 60-day cure?',
      level3:
        'Reject MD Hegde (Sec. 140(1) void; Sec. 143(12) ADT-4 mandatory) and reject CA Menon (Sec. 141(4) casual vacancy via Board 30d + GM 3m; Sec. 142 = ₹13.20 L).',
    },
    'written-report': {
      level1:
        'Organise the Compliance Memo chronologically across every statutory stage: Rotation & ADT-1, Sec. 142 Remuneration, Sec. 141(3)/(4) Indirect Disqualification, Sec. 140 Removal Invalidity, and Sec. 143(12) Fraud Reporting.',
      level2:
        'Cite exact section numbers (Sec. 139(1)/(2)/(8), 140(1), 141(3)(d)(i)/(4), 142(2), 143(1)/(12)), exact dates (10 Sep / 25 Sep / 04 Oct / 14 Jul 2024 / 29 May), and exact figures (9 days, ₹1.80 L, ₹13.20 L, ₹1.35 Cr).',
      level3:
        'Contrast lawful removal (CG ADT-2 + Special Resolution) against Sec. 141(4) casual vacancy (Board 30 days + GM 3 months) and add tags.',
    },
  },
};

export const GAP_CA_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'Companies Act Compliance Memo — Appointment to Removal Lifecycle Review',
    prompt:
      'Draft a formal Companies Act, 2013 Compliance Memo to the Audit Committee / Board of Cauvery Refractories & Alloys Ltd. covering the full auditor lifecycle across EX-01 to EX-06: (1) Sec. 139(2) Rotation & Form ADT-1 Delay, (2) Sec. 142(2) Audit Remuneration, (3) Hidden Sec. 141(3)(d)(i)/(4) Indirect Disqualification & Casual Vacancy Remedy, and (4) Invalidity of the 29 May EGM Removal Attempt & Mandatory Sec. 143(12) Fraud Reporting.',
    guidanceNote:
      'Address all 4 lifecycle pillars clearly with exact sections and reconciled metrics: (1) 10-yr firm rotation (Cap ₹18 Cr ≥ ₹10 Cr; Debt ₹58 Cr ≥ ₹50 Cr) + Company’s 9-day ADT-1 delay (04 Oct 2025); (2) Sec. 142(2) remuneration = ₹13.20 L (excl. ₹3.00 L Tax Audit); (3) Mrs. Priya Menon’s pre-existing ₹1.80 L FV subsidiary shares (> ₹1.00 L cap, no 60-day cure) → Sec. 141(4) vacation & Sec. 139(8)(i) casual vacancy (Board 30 days + GM 3 months); and (4) Sec. 140(1) invalidity of Ordinary Resolution (needs CG ADT-2 + Special Resolution + hearing) + non-suppressible Sec. 143(12) ADT-4 for ₹1.35 Cr fraud.',
    recommendedWords: '250–350 words',
    minWordCount: 175,
    modelAnswer: [
      'COMPANIES ACT, 2013 STATUTORY COMPLIANCE MEMO — CAUVERY REFRACTORIES & ALLOYS LTD.',
      '1. Mandatory Rotation & Form ADT-1 (Sec. 139): With Paid-Up Capital ₹18.00 Cr (≥ ₹10 Cr) and Bank Borrowings ₹58.00 Cr (≥ ₹50 Cr), Rule 5 mandates firm rotation after 2 terms × 5 years (10 years) with 5-year cooling-off. Outgoing firm Ramanathan & Associates rotated out validly on 10 Sep 2025. However, the Company violated Sec. 139(1) Rule 4(2) by filing Form ADT-1 on 04 Oct 2025—9 days overdue past the 15-day statutory deadline (25 Sep 2025).',
      '2. Audit Remuneration (Sec. 142(2)): Statutory audit remuneration totals ₹13.20 Lakhs (Audit Fee ₹12.00 L + Audit Expenses ₹1.20 L), expressly excluding the ₹3.00 Lakhs separate Tax Audit fee.',
      '3. Indirect Subsidiary Disqualification & Casual Vacancy (Sec. 141(3)(d)(i), 141(4) & 139(8)(i)): Although EX-02 confirms zero direct parent shares, EX-03 proves Partner CA R. Menon’s spouse has held 18,000 shares (₹1.80 Lakhs Face Value > ₹1.00 L relative limit; MV ₹4.60 L) in 78% subsidiary Deccan Ferro-Silicon Pvt. Ltd. since 14 July 2024 (prior to appointment, outside Rule 10’s 60-day post-acquisition cure). M/s Nambiar, Menon & Co. is disqualified ab initio and must vacate office under Sec. 141(4); this deemed casual vacancy must be filled by the Board within 30 days and ratified by members in a General Meeting within 3 months.',
      '4. Unlawful Mid-Term Removal & Fraud Duty (Sec. 140(1) & Sec. 143(12)): Management’s proposed 29 May 2026 Ordinary Resolution is void—Sec. 140(1) mandates a Board Resolution, prior Central Government approval (Form ADT-2), Special Resolution, and auditor hearing. Crucially, vacating office under Sec. 141(4) cannot suppress the ₹1.35 Cr officer fraud finding; Sec. 143(1)/(12) Rule 13 Form ADT-4 reporting to the Central Government remains mandatory.',
    ],
    keyTerms: [
      { term: '139', aliases: ['ADT-1', '9 days', 'rotation', 'cooling-off'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: '142', aliases: ['13.20', 'Tax Audit'], rubricPointId: 'r-04', minOccurrences: 1 },
      { term: '141(3)(d)', aliases: ['1.80', 'Deccan Ferro-Silicon', 'casual vacancy', '141(4)'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '30 days', aliases: ['3 months', '139(8)'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '140(1)', aliases: ['ADT-2', 'Special Resolution', 'Central Government'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: '143(12)', aliases: ['ADT-4', '1.35'], rubricPointId: 'r-03', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'Sec. 139(2) Rotation & 9-Day Company ADT-1 Delay',
        detail:
          'Confirms 10-year rotation / 5-yr cooling-off (₹18 Cr Cap / ₹58 Cr Debt) and flags Company’s 9-day delay filing ADT-1 (04 Oct 2025).',
        maxPoints: 2,
      },
      {
        id: 'r-02',
        criterion: 'Sec. 141(3)(d)(i) Indirect Disqualification & Casual Vacancy Remedy',
        detail:
          'Identifies ₹1.80 L FV spouse subsidiary shares (> ₹1 L, pre-existing July 2024 → no 60-day cure) triggering Sec. 141(4) vacation & Sec. 139(8)(i) Board 30d + GM 3m.',
        maxPoints: 3,
      },
      {
        id: 'r-03',
        criterion: 'Sec. 140(1) Removal Invalidity & Sec. 143(12) ADT-4 Duty',
        detail:
          'Rejects 29 May Ordinary Resolution (needs CG ADT-2 + Special Resolution + hearing) and preserves mandatory Form ADT-4 on ₹1.35 Cr fraud.',
        maxPoints: 3,
      },
      {
        id: 'r-04',
        criterion: 'Sec. 142(2) Remuneration (₹13.20 L) & Discipline',
        detail:
          'Separates ₹13.20 L statutory audit package from ₹3.00 L Tax Audit and marks Rule 5 / Rule 10 / ADT-4 timeline nuances.',
        maxPoints: 2,
      },
    ],
    hints: {
      level1:
        'Cover all four lifecycle pillars in numbered paragraphs: (1) Rotation & ADT-1, (2) Sec. 142 Remuneration, (3) Sec. 141 Indirect Disqualification, (4) Sec. 140(1) Removal & Sec. 143(12) Fraud.',
      level2:
        'Verify every exact metric: 9 days ADT-1 delay, ₹13.20 L Sec. 142(2) remuneration, ₹1.80 L subsidiary FV (> ₹1.00 L), and ₹1.35 Cr fraud.',
      level3:
        'Explicitly contrast Sec. 141(4) casual vacancy (Board 30 days + GM 3 months) vs unlawful 29 May removal (needs CG ADT-2 + Special Resolution + hearing) and tag.',
    },
  },
];

export const GAP_CA_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Hidden Twist — Indirect Subsidiary Disqualification Under Sec. 141(3)(d)(i) (EX-02 + EX-03)',
    summary:
      'Cross-referencing EX-02 (zero direct parent shares) with EX-03 proved CA R. Menon’s spouse held 18,000 shares (₹1.80 L FV > ₹1.00 L cap) in 78% subsidiary Deccan Ferro-Silicon since July 2024, triggering Sec. 141(4) automatic vacation (Sec. 139(8)(i) casual vacancy).',
    provingExhibitIds: ['ex-02', 'ex-03', 'ex-06'],
    standardReference: 'Sec. 141(3)(d)(i), Sec. 141(4), Sec. 139(8)(i) & Rule 10',
    detectionCalculationIds: ['calc-02'],
    detectionDecisionIds: ['dec-02', 'dec-04'],
    detectionRequiredExhibitIds: ['ex-02', 'ex-03'],
    detectionSampleIds: ['smp-04'],
  },
  {
    id: 'iss-02',
    title: 'Mandatory 10-Year Firm Rotation & 9-Day Company Form ADT-1 Breach (EX-01 + EX-02)',
    summary:
      'Verified Paid-up Capital (₹18 Cr ≥ ₹10 Cr) & Debt (₹58 Cr ≥ ₹50 Cr) triggered Sec. 139(2) 5-yr cooling-off for Ramanathan & Associates, and caught the Company’s 9-day delay in filing Form ADT-1 on 04 Oct 2025.',
    provingExhibitIds: ['ex-01', 'ex-02', 'ex-06'],
    standardReference: 'Sec. 139(1)/(2) & Audit Rules 4(2) / 5',
    detectionCalculationIds: ['calc-01'],
    detectionDecisionIds: ['dec-01'],
    detectionSampleIds: ['smp-01', 'smp-02'],
  },
  {
    id: 'iss-03',
    title: 'Sec. 142(2) Audit Remuneration Distinction (₹13.20 L vs ₹16.20 L)',
    summary:
      'Separated statutory audit remuneration (₹12.00 L fee + ₹1.20 L expenses = ₹13.20 L) from separate Tax Audit fees (₹3.00 L) excluded under Sec. 142(2).',
    provingExhibitIds: ['ex-01', 'ex-05', 'ex-06'],
    standardReference: 'Companies Act, 2013 Sec. 142(2)',
    detectionCalculationIds: ['calc-03'],
    detectionDecisionIds: ['dec-04'],
    detectionSampleIds: ['smp-03'],
  },
  {
    id: 'iss-04',
    title: 'Unlawful Ordinary Resolution Removal & Sec. 143(12) ADT-4 Protection (EX-04 + EX-05)',
    summary:
      'Blocked MD Hegde’s 29 May 2026 Ordinary Resolution bypassing prior CG Form ADT-2 approval, Special Resolution, and auditor hearing under Sec. 140(1), and enforced mandatory Form ADT-4 on the ₹1.35 Cr fraud.',
    provingExhibitIds: ['ex-04', 'ex-05', 'ex-06'],
    standardReference: 'Sec. 140(1), Sec. 143(1) & Sec. 143(12) Rule 13',
    detectionDecisionIds: ['dec-03'],
    detectionSampleIds: ['smp-05'],
  },
];

export const GAP_CA_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'Why couldn’t Partner CA R. Menon use the 60-day corrective grace period under Rule 10(1) to sell his spouse’s ₹1.80 Lakhs shares in Deccan Ferro-Silicon Pvt. Ltd.?',
    standardReference: 'Sec. 141(3)(d)(i) & Companies (Audit & Auditors) Rules, 2014 Rule 10',
    suggestedAnswer:
      'Rule 10(1)’s 60-day corrective grace period applies only when a relative acquires securities exceeding ₹1,00,000 face value AFTER the auditor’s appointment. Because Mrs. Priya Menon acquired the ₹1.80 Lakhs subsidiary shares on 14 July 2024—over a year BEFORE the 10 September 2025 appointment AGM—M/s Nambiar, Menon & Co. was disqualified ab initio under Sec. 141(3)(d)(i) and vacates office under Sec. 141(4).',
  },
  {
    id: 'fu-02',
    question:
      'Distinguish the exact legal procedure and forms required for mid-term auditor removal (Sec. 140(1)) versus filling a deemed casual vacancy on Sec. 141(4) disqualification (Sec. 139(8)(i)).',
    standardReference: 'Sec. 140(1), Sec. 141(4) & Sec. 139(8)(i)',
    suggestedAnswer:
      'Mid-term removal under Sec. 140(1) requires a Board Resolution, prior Central Government approval via Form ADT-2 (within 30 days), a Special Resolution within 60 days of CG approval, and giving the auditor a reasonable opportunity of being heard. By contrast, a Sec. 141(4) disqualification creates a deemed casual vacancy under Sec. 139(8)(i), filled by the Board of Directors within 30 days and ratified by shareholders at a General Meeting within 3 months.',
  },
  {
    id: 'fu-03',
    question:
      'Who is legally responsible for filing Form ADT-1 (and within what time), and what does Sec. 142(2) include inside statutory audit remuneration?',
    standardReference: 'Sec. 139(1) Rule 4(2) & Sec. 142(2)',
    suggestedAnswer:
      'The COMPANY (not the auditor) must file Form ADT-1 with the Registrar of Companies within 15 days of the AGM appointment (here 04 October 2025 was 9 days late). Under Sec. 142(2), statutory audit remuneration includes the audit fee plus audit-related expenses and facilities (₹12.00 L + ₹1.20 L = ₹13.20 L), while excluding remuneration for other services such as separate Tax Audit (₹3.00 L).',
  },
];
