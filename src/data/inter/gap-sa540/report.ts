import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_SA540_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — SA 540 (Auditing Accounting Estimates)',
    penaltyPoints: 3,
    summary:
      'Use this plain-language guide to review estimation uncertainty, retrospective bias detection, setting an auditor range, and reporting unadjusted estimate misstatements.',
    keyPoints: [
      'Retrospective Review & Management Bias (SA 540): Always compare prior-year accounting estimates against actual subsequent outcomes. When estimates repeatedly err in ONE direction (here under-estimating warranty claims 4 years running), that is a classic indicator of management bias—especially alongside an earnings/bonus threshold.',
      'Reasonable Point Estimate or Range (SA 540): When evaluating management’s assumptions (e.g., an unproven coating claim), the auditor may develop an independent point estimate or narrow range using technical specialists and post-year-end claims. If the range width is narrower than Overall Materiality, any amount outside that range is a misstatement.',
      'Minimum Misstatement Rule: When management’s recorded figure sits outside the auditor’s reasonable range, the minimum misstatement equals the difference between management’s amount and the NEAREST endpoint of the auditor’s range.',
      'Disclosure & Written Reps Never Cure Misstatements (SA 450, SA 580, SA 705): Footnote sensitivity disclosures and SA 580 Written Representations cannot substitute for adjusting an uncorrected material misstatement or for objective contradicting technical evidence.',
    ],
    references: [
      'SA 540 (Auditing Accounting Estimates, Including Fair Value Accounting Estimates, and Related Disclosures)',
      'SA 580 (Written Representations) & SA 450 (Evaluation of Misstatements)',
      'SA 705 (Modifications to the Opinion in the Independent Auditor’s Report)',
      'AS 29 / Ind AS 37 (Provisions, Contingent Liabilities & Best Estimate)',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate clean, low-uncertainty files (gratuity actuarial roll-forward and plant canteen bills) from the warranty model, 4-year retrospective table, valuer note, subsequent claims, and CFO/MD emails.',
      level2:
        'Cross-check EX-01’s flat 1.50% rate directly against the 4 prior-year actual claim rates in EX-02 and Dr. Gokhale’s coating findings in EX-03.',
      level3:
        'Flag EX-01, EX-02, EX-03, EX-04, EX-05, and EX-06 as key evidence. Leave EX-07 (clean gratuity ₹48.20 L) and EX-08 (canteen/uniforms ₹1.25 L < CTT) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Sum Eligible Sales (₹18,000.00 L) and Actual Settled Claims (₹406.80 L) across the 4 rows of EX-02.',
      level2:
        'Watch the direction of every error in EX-02 (+₹24 L, +₹29.4 L, +₹38.4 L, +₹45 L) alongside EX-05’s ₹615.00 L PBT threshold.',
      level3:
        '4-year weighted-average actual rate = 406.80 ÷ 18,000.00 = 2.26%. Flag Warranty as Significant Risk with one-directional management bias; keep EX-07 Gratuity low-risk.',
    },
    testing: {
      level1:
        'Convert EX-03’s 2.20%–2.50% technical range into ₹ Lakhs using ₹6,000.00 L eligible sales, then compare ₹90.00 L to the lower boundary.',
      level2:
        'Minimum Misstatement = (2.20% × ₹6,000.00 L) − ₹90.00 L; Adjusted PBT = ₹640.00 L − Minimum Misstatement.',
      level3:
        'Range = ₹132.00 L to ₹150.00 L (width ₹18.00 L < OM ₹32.00 L). Minimum Misstatement = ₹42.00 L (> OM ₹32.00 L); Adjusted PBT = ₹598.00 L (< ₹615.00 L bonus floor).',
    },
    confrontation: {
      level1:
        'Test CFO Deshpande’s Note 24 disclosure offer and MD Sawant’s SA 580 representation letter against SA 450, SA 580, and SA 705.',
      level2:
        'Neither footnote sensitivity disclosures nor signed management representations can override technical evidence (EX-03) and subsequent claim trends (EX-04).',
      level3:
        'Reject both pushbacks: require booking at least ₹42.00 L (Closing Provision ₹132.00 L; Adjusted PBT ₹598.00 L) or issue a Qualified Opinion under SA 705.',
    },
    'written-report': {
      level1:
        'Organise your Estimate Evaluation Memo cleanly into: Model Flaws, Retrospective Bias Analysis, Acceptable Range & Misstatement, and Pushback Rejection / Reporting Effect.',
      level2:
        'Quote exact numbers: ₹6,000.00 L × 1.50% = ₹90.00 L, 4/4 downward errors (2.10%–2.40%, avg 2.26%, ₹136.80 L cumulative), ₹132.00–₹150.00 L range, ₹42.00 L minimum misstatement, and ₹598.00 L Adjusted PBT.',
      level3:
        'Reject Note 24 cure & SA 580 rep reliance, and conclude that an unadjusted ₹42.00 L gap (> ₹32.00 L OM) requires a Qualified Opinion (“Except for”) under SA 705.',
    },
  },
};

export const GAP_SA540_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'SA 540 Estimate Evaluation Memo & Audit Report Conclusion',
    prompt:
      'Prepare the engagement team’s SA 540 Estimate Evaluation Memo for Partner Engagement Partner Arvind Nair on Konkan Switchgear & Appliances Ltd.’s FY 2025–26 Closing Warranty Provision. Evaluate management’s 1.50% model and coating rationale, present the 4-year retrospective bias findings, set the independent acceptable range and minimum misstatement, refute management’s Note 24 and SA 580 pushbacks, and state the SA 705 audit report effect if unadjusted.',
    guidanceNote:
      'Integrate exact reconciled figures (₹6,000.00 L warranty sales, ₹90.00 L booked @ 1.50%, 4/4 downward errors 2.10%–2.40% averaging 2.26% = ₹136.80 L shortfall, 2.20%–2.50% valuer range = ₹132.00–₹150.00 L, minimum misstatement ₹42.00 L > ₹32.00 L OM, Adjusted PBT ₹598.00 L vs ₹615.00 L bonus floor), and mark statutory/GAAP nuances VERIFY.',
    recommendedWords: '190–270 words',
    minWordCount: 133,
    modelAnswer: [
      'MEMORANDUM — SA 540 EVALUATION OF WARRANTY PROVISION (KONKAN SWITCHGEAR LTD., FY 2025–26)',
      '1. Evaluation of Management Model & Coating Claim: Management’s Note 24 warranty provision of ₹90.00 Lakhs applies a flat 1.50% assumption to ₹6,000.00 Lakhs of eligible sales (EX-01). Independent engineering inspection (EX-03) proves the purported "Zero-Defect Epoxy Coating" entered pilot assembly only in March 2026 on 15% of Q4 dispatches (~2.25% of annual units) with just 6 weeks of testing, while 97.75% of output used legacy copper arc-chutes.',
      '2. Retrospective Review & One-Directional Bias: Comparing past estimates against outcomes (EX-02) shows management erred downward in ALL 4 prior years (actuals of 2.10%, 2.20%, 2.30%, and 2.40% vs 1.50% booked; weighted average 2.26%; cumulative under-provision ₹136.80 Lakhs). Keeping 1.50% preserves Draft PBT (₹640.00 L) above the ₹615.00 L Bank Tier-1 and bonus floor (EX-05)—confirming systematic management bias.',
      '3. Acceptable Range & Minimum Misstatement: Dr. Gokhale’s technical range of 2.20%–2.50% (EX-03) establishes an acceptable range of ₹132.00 Lakhs to ₹150.00 Lakhs (point estimate 2.40% = ₹144.00 L; width ₹18.00 L < Overall Materiality ₹32.00 L), corroborated by post-year-end claims running at 2.38% (EX-04). Under SA 540, ₹90.00 L sits outside this range, creating a minimum misstatement of ₹42.00 Lakhs (1.31× OM), reducing Adjusted PBT to ₹598.00 Lakhs.',
      '4. Pushback Refutation & Reporting Impact: Under SA 450 and AS 29 / Ind AS 37, Note 24 sensitivity disclosure cannot cure an unadjusted P&L/liability misstatement, and under SA 580 a signed MD representation letter cannot override EX-03/EX-04. Unless management books at least ₹42.00 Lakhs, issue a Qualified Opinion (“Except for”) under SA 705.',
    ],
    keyTerms: [
      { term: '132.00', aliases: ['150.00', '2.20%', '2.50%'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: '42.00', aliases: ['42 Lakhs', '42.00 L'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: '2.26', aliases: ['136.80', 'one-directional', 'bias'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '598.00', aliases: ['615.00', '640.00'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'SA 540', rubricPointId: 'r-04', minOccurrences: 1 },
      { term: 'SA 580', aliases: ['Written Representation', 'Note 24'], rubricPointId: 'r-04', minOccurrences: 1 },
      { term: 'Qualified Opinion', aliases: ['SA 705', 'Qualified'], rubricPointId: 'r-04', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'Model Critique & Epoxy Coating Evidence Flaw',
        detail:
          'Critiques the flat 1.50% model (₹90.00 L on ₹6,000.00 L sales) using EX-03 (coating covers only 15% of Q4 / ~2.25% full year; no 12-month test).',
        maxPoints: 2,
      },
      {
        id: 'r-02',
        criterion: '4-Year Retrospective Bias Analysis (4/4 Downward Errors)',
        detail:
          'Cites EX-02 showing 4/4 downward errors (2.10%→2.40%, weighted avg 2.26%, ₹136.80 L cumulative gap) plus ₹615.00 L PBT incentive motive.',
        maxPoints: 3,
      },
      {
        id: 'r-03',
        criterion: 'Auditor Reasonable Range & ₹42.00 L Minimum Misstatement',
        detail:
          'Sets ₹132.00–₹150.00 L range (width ₹18.00 L < OM ₹32.00 L), cites EX-04 (2.38% subsequent run-rate), and computes ₹42.00 L minimum misstatement & ₹598.00 L Adjusted PBT.',
        maxPoints: 3,
      },
      {
        id: 'r-04',
        criterion: 'Rejects Note 24 / SA 580 & Concludes SA 705 Qualified Opinion',
        detail:
          'Explains why Note 24 sensitivity disclosure and SA 580 representations fail to substitute for evidence/adjustment and concludes Qualified Opinion under SA 705 if unadjusted.',
        maxPoints: 2,
      },
    ],
    hints: {
      level1:
        'Structure the memo into 4 paragraphs: Model Critique, Retrospective Bias, Acceptable Range & Misstatement, and Pushback/Reporting Conclusion.',
      level2:
        'Check exact numbers: 2.26% historical avg, ₹132.00–₹150.00 L range, ₹42.00 L minimum adjustment, ₹598.00 L Adjusted PBT vs ₹615.00 L trigger, and 2.38% post-year-end rate.',
      level3:
        'Reject both Note 24 sensitivity cure and MD SA 580 letter reliance, and mandate a SA 705 Qualified Opinion (“Except for”) unless at least ₹42.00 L is provided.',
    },
  },
];

export const GAP_SA540_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Hidden Twist — 4-of-4 One-Directional Management Bias (EX-01 + EX-02)',
    summary:
      'Cross-checked management’s flat 1.50% FY 2025–26 warranty model (EX-01) against the 4-year retrospective schedule (EX-02), uncovering consistent downward errors across every cohort (2.10%–2.40%, 2.26% weighted average, ₹136.80 L cumulative shortfall) motivated by the ₹615.00 L PBT floor (EX-05).',
    provingExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
    standardReference: 'SA 540 (Retrospective Review & Management Bias Indicators)',
    detectionCalculationIds: ['calc-01'],
    detectionDecisionIds: ['dec-01'],
    detectionRequiredExhibitIds: ['ex-01', 'ex-02'],
    detectionSampleIds: ['smp-01', 'smp-02', 'smp-03'],
  },
  {
    id: 'iss-02',
    title: 'Refutation of Unverified Coating Assumption (EX-03 & EX-04)',
    summary:
      'Verified VastuTech’s independent reliability report (EX-03) and post-year-end claims (EX-04), proving the epoxy coating pilot covered just 15% of Q4 dispatches (~2.25% full year) with 6-week lab testing while actual FY26 batch claims run at 2.38%.',
    provingExhibitIds: ['ex-03', 'ex-04'],
    standardReference: 'SA 540 (Evaluating Management Assumptions & Subsequent Events)',
    detectionSampleIds: ['smp-04', 'smp-06'],
  },
  {
    id: 'iss-03',
    title: 'SA 540 Acceptable Range (₹132.00–₹150.00 L) & Minimum ₹42.00 L Misstatement',
    summary:
      'Applied SA 540’s narrow-range rule: valuer range width (₹18.00 L < OM ₹32.00 L) places ₹90.00 L outside acceptable bounds, establishing a ₹42.00 L minimum misstatement (1.31× OM) and cutting Adjusted PBT to ₹598.00 L.',
    provingExhibitIds: ['ex-01', 'ex-03', 'ex-06'],
    standardReference: 'SA 540 (Auditor’s Range) & AS 29 / Ind AS 37',
    detectionCalculationIds: ['calc-02', 'calc-03'],
    detectionDecisionIds: ['dec-02'],
    detectionSampleIds: ['smp-05'],
  },
  {
    id: 'iss-04',
    title: 'Rejecting Note 24 Cure & SA 580 Representation Workarounds (SA 705 Qualified Opinion)',
    summary:
      'Rejected CFO Deshpande’s Note 24 sensitivity disclosure offer and MD Sawant’s SA 580 written representation letter, enforcing at least a ₹42.00 L provision adjustment or a Qualified Opinion (“Except for”) under SA 705.',
    provingExhibitIds: ['ex-05', 'ex-06'],
    standardReference: 'SA 580, SA 450 & SA 705 (Modifications to the Opinion)',
    detectionDecisionIds: ['dec-03', 'dec-04'],
  },
];

export const GAP_SA540_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'Why does SA 540 require auditors to perform a retrospective review of prior-period accounting estimates, and how does it distinguish inherent estimation uncertainty from management bias?',
    standardReference: 'SA 540 (Retrospective Review & Management Bias)',
    suggestedAnswer:
      'A retrospective review compares prior-period estimates against actual subsequent outcomes to test the reliability of management’s model. Neutral inherent uncertainty yields random variations both above and below actuals over time, whereas errors that fall consistently in one direction (4 of 4 warranty cohorts understated, paired with a ₹615.00 L PBT bonus floor) signal intentional or subconscious management bias requiring heightened skepticism.',
  },
  {
    id: 'fu-02',
    question:
      'How is a misstatement quantified under SA 540 when the auditor develops a reasonable range of outcomes instead of a single point estimate?',
    standardReference: 'SA 540 (Developing an Auditor’s Point Estimate or Range)',
    suggestedAnswer:
      'First, the auditor narrows the range until every outcome inside it is supported by audit evidence (ideally narrower than Overall Materiality: here ₹150.00 L − ₹132.00 L = ₹18.00 L < ₹32.00 L OM). Because management’s ₹90.00 L lies outside that range, the minimum misstatement equals the difference between management’s amount and the nearest endpoint of the auditor’s range (₹132.00 L − ₹90.00 L = ₹42.00 L).',
  },
  {
    id: 'fu-03',
    question:
      'Can management avoid an SA 705 modification by disclosing the ₹132.00 L–₹150.00 L sensitivity range in Note 24 and signing an SA 580 Written Representation affirming their 1.50% assumption?',
    standardReference: 'SA 450, SA 580 & SA 705',
    suggestedAnswer:
      'No on both counts. Under SA 450 and SA 540, footnote disclosures cannot cure an uncorrected material misstatement in the recognised Balance Sheet and P&L balances. Under SA 580, written representations are supporting audit evidence only and never substitute for sufficient appropriate evidence or override contradictory technical reports (EX-03) and post-year-end claims (EX-04). If the ₹42.00 L misstatement remains unadjusted, a Qualified Opinion under SA 705 is required.',
  },
];
