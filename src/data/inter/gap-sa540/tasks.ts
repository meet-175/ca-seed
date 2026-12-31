import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_SA540_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'risk-materiality',
    title: '4-Year Weighted-Average Historical Warranty Claim Rate (%)',
    prompt:
      'Using EX-02 (SA 540 Retrospective Review), compute the 4-year weighted-average actual warranty claim rate (%) across FY 2021–22 to FY 2024–25 (Total Actual Claims ÷ Total Eligible Sales × 100).',
    formatHint: 'Enter percentage up to 2 decimal places without the % sign (e.g., 2.26).',
    unitLabel: '%',
    suffix: '%',
    expectedValue: 2.26,
    tolerance: 0.02,
    weight: 1,
    referenceExhibitIds: ['ex-02'],
    solutionSteps:
      'From EX-02: 4-Year Eligible Sales = ₹4,000.00 L + ₹4,200.00 L + ₹4,800.00 L + ₹5,000.00 L = ₹18,000.00 Lakhs. 4-Year Actual Settled Claims = ₹84.00 L + ₹92.40 L + ₹110.40 L + ₹120.00 L = ₹406.80 Lakhs. Weighted-Average Actual Rate = (406.80 ÷ 18,000.00) × 100 = 2.26% (versus management’s flat 1.50% assumption, exposing a 4-of-4 downward bias and ₹136.80 L cumulative under-provision).',
    hints: {
      level1: 'Sum Eligible Sales and Actual Settled Claims across all four prior years in EX-02.',
      level2: 'Weighted-Average Claim Rate (%) = (4-Year Actual Claims ÷ 4-Year Eligible Sales) × 100.',
      level3: '(406.80 ÷ 18,000.00) × 100 = 2.26%.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'Minimum SA 540 Misstatement in Closing Warranty Provision',
    prompt:
      'Compare Management’s booked warranty provision in EX-01 (₹90.00 L at 1.50%) against the Independent Technical Valuer’s reasonable range in EX-03 (2.20%–2.50% of ₹6,000.00 L eligible sales). Under SA 540, compute the MINIMUM misstatement (difference between booked provision and the lower bound of the reasonable range).',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 42.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 42.0,
    tolerance: 0.25,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-03', 'ex-06'],
    solutionSteps:
      'Auditor Valuer Reasonable Range (EX-03): Lower Bound = 2.20% × ₹6,000.00 L = ₹132.00 Lakhs; Upper Bound = 2.50% × ₹6,000.00 L = ₹150.00 Lakhs (Range width = ₹18.00 L < Overall Materiality ₹32.00 L). Because management’s ₹90.00 L sits outside this range, SA 540 minimum misstatement = ₹132.00 L − ₹90.00 L = ₹42.00 Lakhs (> ₹32.00 L OM).',
    hints: {
      level1: 'First convert the 2.20% lower bound of EX-03’s reasonable range into ₹ Lakhs on ₹6,000.00 L eligible sales.',
      level2: 'Minimum SA 540 Misstatement = Auditor Range Lower Bound − Management Booked Provision.',
      level3: '(2.20% × ₹6,000.00 L) − ₹90.00 L = ₹132.00 L − ₹90.00 L = ₹42.00 Lakhs.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Adjusted FY 2025–26 Profit Before Tax (At Minimum SA 540 Adjustment)',
    prompt:
      'Deduct the minimum warranty under-provision computed above from Draft PBT in EX-06 (₹640.00 Lakhs) to determine Konkan Switchgear’s Adjusted FY 2025–26 Profit Before Tax.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 598.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 598.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-06', 'ex-05', 'ex-03'],
    solutionSteps:
      'Draft PBT (EX-06) = ₹640.00 Lakhs minus Minimum Warranty Under-Provision (₹42.00 Lakhs) = ₹598.00 Lakhs Adjusted PBT. Notice that ₹598.00 L breaches management’s ₹615.00 L Bank Tier-1 pricing and Executive Bonus PBT floor (EX-05), explaining why management persisted in clamping the rate at 1.50%.',
    hints: {
      level1: 'Subtract the ₹42.00 L minimum provision shortfall from Draft PBT in EX-06.',
      level2: 'Adjusted PBT = ₹640.00 L − ₹42.00 L.',
      level3: '640.00 − 42.00 = ₹598.00 Lakhs.',
    },
  },
];

export const GAP_SA540_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'SA 540 Risk Assessment & Detecting One-Directional Management Bias',
    context:
      'You reviewed management’s FY 2025–26 warranty model (EX-01), the 4-year retrospective outcomes schedule (EX-02), and the routine gratuity actuarial roll-forward (EX-07).',
    prompt:
      'Which risk assessment conclusion accurately applies SA 540 regarding estimation uncertainty and management bias?',
    options: [
      {
        id: 'opt-b',
        text: 'Warranty is Significant Risk w/ downward bias (4/4 actuals >1.50%, ₹136.80 L gap, ₹615 L floor); Gratuity (EX-07) is low-risk.',
      },
      {
        id: 'opt-a',
        text: 'Both Warranty (EX-01) and Gratuity (EX-07) are low-risk accounting estimates because retaining an unchanged 1.50% policy rate shows consistent method application and eliminates arbitrary year-to-year swings.',
      },
      {
        id: 'opt-c',
        text: 'Warranty errors in EX-02 represent random statistical noise that averages out over economic cycles, whereas Gratuity (EX-07) poses Significant Risk due to its −₹0.20 L actuarial experience gain.',
      },
      {
        id: 'opt-d',
        text: 'Under SA 540, prior-year estimation shortfalls require restating opening FY 2021–22 financial statements for prior-period error before examining FY 2025–26 engineering assumptions.',
      },
    ],
    correctOptionId: 'opt-b',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-05', 'ex-07'],
    weight: 1,
    standardReference: 'SA 540 (Retrospective Review, Significant Risks & Management Bias)',
    debriefExplanation:
      'SA 540 mandates performing a retrospective review of prior-period accounting estimates specifically to evaluate the effectiveness of management’s estimation process and identify indicators of possible management bias. Seeing 4 consecutive under-provisions (2.10%, 2.20%, 2.30%, 2.40% vs 1.50% booked) paired with an incentive to keep Draft PBT above ₹615.00 L (EX-05) proves systematic one-directional bias and elevates Warranty Provision to a Significant Risk. Conversely, EX-07 Gratuity uses observable G-Sec yields with trivial −₹0.20 L variance (< CTT ₹1.60 L).',
    hints: {
      level1:
        'Check EX-02 column by column: did prior warranty estimates ever err upward, or did all 4 years err in the exact same direction?',
      level2:
        'Connect the 4-year downward error pattern in EX-02 with the ₹615.00 L bonus/covenant trigger in EX-05, and check whether EX-07 Gratuity shows any bias.',
      level3:
        'Select the option flagging Warranty as Significant Risk with one-directional management bias (4/4 prior shortfalls; ₹136.80 L cumulative) and treating Gratuity (EX-07) as clean.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Evaluating Management’s Estimate Against the Acceptable Range (EX-01 vs EX-03)',
    context:
      'Dr. Gokhale’s independent engineering note (EX-03) sets a reasonable warranty range of 2.20%–2.50% (₹132.00 L–₹150.00 L), corroborated by post-year-end claims running at 2.38% (EX-04).',
    prompt:
      'How should the auditor evaluate management’s ₹90.00 L provision against Dr. Gokhale’s technical range under SA 540?',
    options: [
      {
        id: 'opt-c',
        text: 'Range width ₹18 L < ₹32 L OM & ₹90 L lies outside it → SA 540 minimum misstatement ₹42 L (> OM); 15% Q4 pilot cannot excuse it.',
      },
      {
        id: 'opt-a',
        text: 'Since estimation uncertainty naturally exists across ₹6,000.00 L of industrial switchgear sales, the auditor should accept ₹90.00 L provided management discloses the historical 2.10%–2.40% rates as background context.',
      },
      {
        id: 'opt-d',
        text: 'The auditor must mandate booking the exact upper bound of ₹150.00 L (₹60.00 L adjustment) because prudence under AS 29 always forbids recording the lower bound or point estimate inside a range.',
      },
      {
        id: 'opt-b',
        text: 'Because post-year-end April–May 2026 claims (EX-04) occurred after 31 March 2026, they are non-adjusting events under AS 4 and must be excluded from testing the 31 March warranty provision.',
      },
    ],
    correctOptionId: 'opt-c',
    relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-06'],
    weight: 1.5,
    standardReference: 'SA 540 (Auditor’s Range & Minimum Misstatement) & AS 29 / AS 4',
    debriefExplanation:
      'Under SA 540, when the auditor narrows the range of reasonable outcomes below Overall Materiality (₹150.00 L − ₹132.00 L = ₹18.00 L < ₹32.00 L OM), any portion of management’s estimate falling outside that range is a misstatement—at minimum ₹132.00 L − ₹90.00 L = ₹42.00 Lakhs (> ₹32.00 L OM). Note also that April–May 2026 warranty claims on FY 2025–26 sales (EX-04: 2.38%) confirm conditions existing at 31 March 2026, making them corroborative adjusting evidence.',
    hints: {
      level1:
        'Check both the width of EX-03’s range (₹150.00 L − ₹132.00 L) against OM (₹32.00 L) and where ₹90.00 L sits relative to ₹132.00 L.',
      level2:
        'Recall SA 540: when management’s estimate lies outside a narrow auditor range, the minimum misstatement equals the gap to the nearest range boundary.',
      level3:
        'Select the option concluding range width ₹18.00 L < ₹32.00 L OM and ₹90.00 L outside ₹132.00–₹150.00 L produces a minimum ₹42.00 L misstatement (> OM).',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'CFO Pushback 1 — "Sensitivity Disclosure in Note 24 Cures Estimation Judgement"',
    context:
      'In EX-05, CFO Subhash Deshpande resists adjusting Draft PBT from ₹640.00 L to ₹598.00 L (which breaks the ₹615.00 L bonus/covenant trigger), proposing instead to leave ₹90.00 L unadjusted and add a Note 24 sensitivity disclosure.',
    dialogue: [
      {
        speaker: 'Subhash Deshpande',
        role: 'Chief Financial Officer',
        statement:
          'Warranty claims are future projections, not hard vendor bills. If we expand Note 24 to disclose the 2.20%–2.50% sensitivity impact, investors are fully warned—so there is zero misstatement in keeping ₹90.00 Lakhs.',
      },
    ],
    prompt: 'How must the audit team respond to CFO Deshpande’s Note 24 disclosure proposal?',
    options: [
      {
        id: 'opt-d',
        text: 'Reject: SA 540 / SA 450 sensitivity notes NEVER cure a material misstatement (₹42 L > ₹32 L OM) once outside the reasonable range.',
      },
      {
        id: 'opt-a',
        text: 'Accept the Note 24 sensitivity table in place of adjustment, provided Konkan Switchgear moves the ₹42.00 L difference into Contingent Liabilities rather than Profit & Loss.',
      },
      {
        id: 'opt-b',
        text: 'Allow ₹90.00 L to remain unadjusted in the primary statements, and highlight Note 24’s sensitivity range inside an Emphasis of Matter paragraph (SA 706) with an Unmodified Opinion.',
      },
      {
        id: 'opt-c',
        text: 'Accept ₹90.00 L for FY 2025–26 on condition that management records an extra catch-up warranty charge prospectively in Q1 FY 2026–27 once actual invoices arrive.',
      },
    ],
    correctOptionId: 'opt-d',
    relevantExhibitIds: ['ex-05', 'ex-03', 'ex-06'],
    weight: 1,
    standardReference: 'SA 540, SA 450 & SA 705 (Disclosure Cannot Cure Misstatement)',
    debriefExplanation:
      'Adequate disclosure of estimation uncertainty is required in addition to—never as a replacement for—a reasonable recognised estimate under AS 29 / Ind AS 37 and SA 540. Because ₹90.00 L lies ₹42.00 L outside the ₹132.00–₹150.00 L reasonable range (> ₹32.00 L OM), leaving ₹90.00 L in the P&L and Balance Sheet constitutes an uncorrected material misstatement that cannot be cured by Note 24 sensitivity text or an SA 706 Emphasis of Matter.',
    hints: {
      level1:
        'Can a footnote disclosure or Emphasis of Matter cure a ₹42.00 L under-statement of liabilities in the Balance Sheet and P&L?',
      level2:
        'Check SA 450 & SA 540: disclosure of sensitivity never cures an estimate recognised outside the auditor’s reasonable range.',
      level3:
        'Reject the Note 24 workaround: require booking at least ₹42.00 L (raising provision to ₹132.00 L; PBT ₹598.00 L) or face SA 705 opinion modification.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'MD Pushback 2 — "Rely on SA 580 Written Representation for the 1.50% Coating Rate"',
    context:
      'Managing Director Raghavendra Sawant offers to sign a personal SA 580 Written Representation Letter affirming 1.50% (₹90.00 L) based on the March 2026 coating presentation, demanding a clean SA 700 Unmodified Opinion.',
    dialogue: [
      {
        speaker: 'Raghavendra Sawant',
        role: 'Managing Director',
        statement:
          'I will personally sign an SA 580 Written Representation confirming our Board’s best estimate is 1.50% due to the new epoxy coating. With that signed management letter on file, you have sufficient evidence for an Unmodified Opinion.',
      },
    ],
    prompt: 'What is the mandatory audit position on relying upon MD Sawant’s SA 580 representation?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse: SA 580 reps never override EX-03 (15% pilot) or EX-04 (2.38% claims); issue SA 705 Qualified Opinion if ₹42 L stays unadjusted.',
      },
      {
        id: 'opt-b',
        text: 'Accept the signed SA 580 representation because accounting estimates rely on management intent, enabling an Unmodified Opinion once the coating presentation slide is placed in the permanent audit file.',
      },
      {
        id: 'opt-c',
        text: 'Issue a Disclaimer of Opinion under SA 705 instead of a Qualified Opinion because management’s willingness to sign a representation letter prevents the auditor from quantifying the ₹42.00 L gap.',
      },
      {
        id: 'opt-d',
        text: 'Accept the SA 580 representation and add an Other Matter paragraph stating that warranty valuation remains solely the responsibility of the Board under Section 134.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-05', 'ex-03', 'ex-04', 'ex-02'],
    weight: 1.5,
    standardReference: 'SA 580 (Written Representations), SA 540 & SA 705 (Qualified Opinion)',
    debriefExplanation:
      'Under SA 580 and SA 540, written representations are necessary corroborative support—NOT sufficient appropriate audit evidence on their own, and they can never override contradicting evidence such as Dr. Gokhale’s reliability note (EX-03: 97.75% uncoated production, zero 12-month endurance test) and post-year-end claims running at 2.38% (EX-04). If management refuses to book at least ₹42.00 L (which is material at 1.31× OM but confined to Warranty Provision/Expense rather than pervasive), issue a Qualified Opinion (“Except for”) under SA 705.',
    hints: {
      level1:
        'Can a signed SA 580 management representation letter ever replace independent technical evidence or justify ignoring contradictory post-year-end claims?',
      level2:
        'Since the ₹42.00 L under-provision is quantified and confined to Warranty Expense/Provision (> ₹32.00 L OM, 6.56% of Draft PBT), check Qualified vs Disclaimer under SA 705.',
      level3:
        'Reject using SA 580 representation as substitute evidence; insist on at least a ₹42.00 L adjustment or issue a SA 705 Qualified Opinion.',
    },
  },
];

export const GAP_SA540_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Select warranty estimation workstreams, retrospective cohorts, subsequent claims, and non-warranty comparators to inspect audit evidence, then document Condition / Criteria / Effect findings.',
  minSamplesRecommended: 6,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'SMP-01',
      area: 'FY 2025–26 Provision Model',
      description: 'Management Warranty Model (WL-01 to WL-03 @ flat 1.50% on ₹6,000.00 L)',
      recordedAmountLabel: '₹90.00 Lakhs',
      vouchingResult:
        'Arithmetic verified (₹2,800 L + ₹2,000 L + ₹1,200 L = ₹6,000.00 L × 1.50% = ₹90.00 L). However, flat 1.50% input lacks empirical backing and rests on an unverified coating upgrade claim.',
      linkedExhibitId: 'ex-01',
      hasException: true,
    },
    {
      id: 'smp-02',
      referenceCode: 'SMP-02',
      area: 'Retrospective Cohort FY22–FY23',
      description: 'FY 2021–22 & FY 2022–23 Booked 1.50% vs Settled 12-Month Warranty Claims',
      recordedAmountLabel: '₹123.00 L Booked vs ₹176.40 L Actual',
      vouchingResult:
        'EXCEPTION (One-Directional Under-Provision): FY22 actuals hit ₹84.00 L (2.10%, +₹24.00 L shortfall); FY23 actuals hit ₹92.40 L (2.20%, +₹29.40 L shortfall). Every prior cohort erred downward.',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'SMP-03',
      area: 'Retrospective Cohort FY24–FY25',
      description: 'FY 2023–24 & FY 2024–25 Booked 1.50% vs Settled 12-Month Warranty Claims',
      recordedAmountLabel: '₹147.00 L Booked vs ₹230.40 L Actual',
      vouchingResult:
        'MATERIAL BIAS TREND: FY24 claims reached ₹110.40 L (2.30%, +₹38.40 L shortfall) and FY25 claims hit ₹120.00 L (2.40%, +₹45.00 L shortfall). 4-year weighted-average actual = 2.26% (₹136.80 L cumulative under-provision).',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-04',
      referenceCode: 'SMP-04',
      area: 'Epoxy Coating Pilot Verification',
      description: 'Stores Issue Slips & Thermal Ageing Logs for "Zero-Defect Coating"',
      recordedAmountLabel: '15% Q4 (~2.25% Annual Units)',
      vouchingResult:
        'EXCEPTION: Coating pilot began only 02 March 2026 on 15% of Q4 dispatches (2.25% of full-year units) with just 6 weeks of lab testing; 97.75% balance used legacy copper arc-chutes.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-05',
      referenceCode: 'SMP-05',
      area: 'Auditor Technical Range',
      description: 'VastuTech Reliability Range (2.20%–2.50%) vs Booked ₹90.00 L',
      recordedAmountLabel: '₹132.00 L – ₹150.00 L (Width ₹18.00 L)',
      vouchingResult:
        'SA 540 MISSTATEMENT CONFIRMED: Range width ₹18.00 L < OM ₹32.00 L; point estimate ₹144.00 L (2.40%). Management’s ₹90.00 L sits ₹42.00 L below lower bound ₹132.00 L (> OM ₹32.00 L).',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'SMP-06',
      area: 'Subsequent Event Cut-Off',
      description: '01 Apr – 15 May 2026 Service Desk Warranty Claims on FY26 Batches',
      recordedAmountLabel: '₹35.70 L on ₹1,500.00 L Window (2.38%)',
      vouchingResult:
        'CORROBORATES BIAS: Observed 45-day post-year-end settlements (₹19.80 L settled + ₹15.90 L approved spares) indicate 2.38% run-rate, directly contradicting management’s 1.50% claim assumption.',
      linkedExhibitId: 'ex-04',
      hasException: true,
    },
    {
      id: 'smp-07',
      referenceCode: 'SMP-07',
      area: 'Gratuity Actuarial Roll-Forward',
      description: 'Note 18 Defined-Benefit Gratuity Valuation vs RBI G-Sec Benchmark',
      recordedAmountLabel: '₹48.20 Lakhs (EX-07)',
      vouchingResult:
        'Clean comparator: Discount rate (7.15% G-Sec) corroborated; prior-year experience variance −₹0.20 L (< CTT ₹1.60 L); zero bias indicators.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
    {
      id: 'smp-08',
      referenceCode: 'SMP-08',
      area: 'Plant Welfare & Canteen Bills',
      description: 'Routine Factory Canteen Subsidy & Safety Uniform Vouchers',
      recordedAmountLabel: '₹1.25 Lakhs (EX-08)',
      vouchingResult:
        'Clean comparator: Fully paid invoices vouched; total ₹1.25 L sits below Clearly Trivial Threshold (₹1.60 L) with zero estimation judgement.',
      linkedExhibitId: 'ex-08',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — One-Directional Retrospective Bias & Coating Assumption Flaw',
      prompt:
        'Document how EX-02 and EX-03 expose systematic downward bias in management’s 1.50% model (EX-01).',
      conditionPlaceholder: 'Contrast 1.50% booked rate against 4-yr actuals (2.10%–2.40%) and 15% Q4 coating pilot...',
      criteriaPlaceholder: 'Cite SA 540 retrospective review & management bias requirements...',
      effectPlaceholder: 'Explain elevation to Significant Risk & ₹615.00 L bonus/covenant motive...',
      modelCondition:
        'Management recorded ₹90.00 L (1.50% × ₹6,000.00 L), yet EX-02 proves actual claims exceeded 1.50% in all 4 prior years (2.10% → 2.40%; weighted average 2.26%; ₹136.80 L cumulative under-provision). EX-03 shows the epoxy coating covers only 15% of Q4 units (~2.25% full-year) with no 12-month endurance history.',
      modelCriteria:
        'SA 540 requires retrospective review of prior accounting estimates to identify management bias; consistent one-directional errors alongside a ₹615.00 L bonus/covenant PBT floor indicate management bias and Significant Risk.',
      modelEffect:
        'Management’s 1.50% model is unsubstantiated and biased downward, triggering heightened professional skepticism and independent range estimation.',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — SA 540 Reasonable Range & Minimum ₹42.00 L Misstatement',
      prompt:
        'Quantify the acceptable estimation range (EX-03), post-year-end corroboration (EX-04), and minimum PBT impact.',
      conditionPlaceholder: 'State ₹132.00 L–₹150.00 L range, 2.38% subsequent run-rate, and ₹90.00 L gap...',
      criteriaPlaceholder: 'Cite SA 540 narrow range rule & AS 29 / Ind AS 37 best estimate...',
      effectPlaceholder: 'Quantify ₹42.00 L minimum misstatement (> ₹32.00 L OM) & Adjusted PBT ₹598.00 L...',
      modelCondition:
        'Dr. Gokhale’s technical range is ₹132.00 L–₹150.00 L (2.20%–2.50%; width ₹18.00 L < ₹32.00 L OM; point estimate ₹144.00 L), corroborated by EX-04’s 2.38% post-year-end run-rate. Management’s ₹90.00 L lies ₹42.00 L below ₹132.00 L.',
      modelCriteria:
        'Under SA 540, when management’s estimate falls outside an auditor range narrower than Overall Materiality, the minimum misstatement equals the distance to the nearest endpoint (here ₹132.00 L − ₹90.00 L).',
      modelEffect:
        'Warranty Provision is understated and Draft PBT overstated by at least ₹42.00 L (1.31× OM ₹32.00 L), reducing Adjusted PBT from ₹640.00 L to ₹598.00 L (below the ₹615.00 L trigger).',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — Rejection of Note 24 Disclosure & SA 580 Rep Workarounds',
      prompt:
        'Document why CFO Note 24 sensitivity disclosure and MD SA 580 written representations cannot replace adjustment.',
      conditionPlaceholder: 'Summarise CFO Note 24 proposal and MD signed SA 580 letter offer (EX-05)...',
      criteriaPlaceholder: 'Cite SA 580, SA 540, SA 450 & SA 705 Qualified Opinion threshold...',
      effectPlaceholder: 'State mandatory ₹42.00 L minimum adjustment or SA 705 Qualified Opinion...',
      modelCondition:
        'Management refused to adjust ₹90.00 L, offering Note 24 sensitivity text and a signed SA 580 Written Representation affirming 1.50% to preserve PBT ≥ ₹615.00 L.',
      modelCriteria:
        'Under SA 450 and SA 540, footnote disclosure never cures an uncorrected material misstatement; under SA 580, management representations cannot substitute for sufficient appropriate audit evidence or override EX-03/EX-04.',
      modelEffect:
        'Unless management increases Closing Warranty Provision by at least ₹42.00 L (to ₹132.00 L; Adjusted PBT ₹598.00 L), issue a Qualified Opinion (“Except for”) under SA 705.',
    },
  ],
};
