import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_SA706_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'risk-materiality',
    title: 'Net Uninsured Subsequent Cyclone Loss Disclosed in Note 29 (MAT-02)',
    prompt:
      'Using Note 29 in EX-01 (and EX-02), compute the net uninsured FY 2026–27 financial impact of the 14 April 2026 Paradip Terminal cyclone after deducting the insurer’s binding claim acceptance.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 18.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 18.0,
    tolerance: 0.25,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-02'],
    solutionSteps:
      'From Note 29 (EX-01): Gross Paradip terminal gantry switchgear damage = ₹92.00 Lakhs minus confirmed 02 May 2026 insurer settlement acceptance = ₹74.00 Lakhs → Net uninsured non-adjusting FY 2026–27 impact = ₹18.00 Lakhs (< Performance Materiality ₹45.00 L; clean, non-KAM, properly disclosed, fitting SA 706 EOM).',
    hints: {
      level1: 'Find the gross cyclone damage and signed insurer settlement acceptance in EX-01 Note 29.',
      level2: 'Net Uninsured Loss = Gross Equipment Damage − Insurer Accepted Claim.',
      level3: '₹92.00 L − ₹74.00 L = ₹18.00 Lakhs.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'Unprovided Enforceable Customs Liability Under Order #CUS-VIZ-2026-19 (MAT-04)',
    prompt:
      'Cross-check EX-01 (Note 22) against EX-04 (Customs Tribunal Final Order #CUS-VIZ-2026-19) to compute the total unrecorded enforceable liability omitted from Provisions at 31 March 2026.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 85.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 85.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-04'],
    solutionSteps:
      'EX-04 proves the Tribunal dismissed Konark Marine’s appeal on 20 March 2026 confirming ₹72.00 L customs duty + ₹13.00 L mandatory penalty = ₹85.00 Lakhs, and management resolved on 28 March 2026 not to appeal further. Note 22 recorded ₹0.00 L for #CUS-VIZ-2026-19 (₹5.00 L relates solely to municipal cess). Unprovided Liability = ₹85.00 Lakhs (1.42× OM ₹60.00 L).',
    hints: {
      level1: 'Sum the principal duty and mandatory penalty confirmed in EX-04, then check Note 22 in EX-01.',
      level2: 'Verify how much of Note 22’s ₹5.00 L provision relates to #CUS-VIZ-2026-19 (zero!).',
      level3: '₹72.00 L + ₹13.00 L − ₹0.00 L = ₹85.00 Lakhs.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Adjusted FY 2025–26 Profit Before Tax (After Recognising #CUS-VIZ-2026-19)',
    prompt:
      'Deduct the unprovided ₹85.00 Lakhs customs order liability from Draft PBT in EX-01 (₹1,200.00 Lakhs) to compute Konark Marine’s Adjusted Profit Before Tax.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 1115.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 1115.0,
    tolerance: 1.0,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
    solutionSteps:
      'Draft PBT (EX-01) = ₹1,200.00 Lakhs minus unprovided #CUS-VIZ-2026-19 liability (₹85.00 Lakhs) = ₹1,115.00 Lakhs Adjusted PBT.',
    hints: {
      level1: 'Subtract the omitted customs liability from Draft PBT in EX-01.',
      level2: 'Adjusted PBT = ₹1,200.00 L − ₹85.00 L.',
      level3: '1,200.00 − 85.00 = ₹1,115.00 Lakhs.',
    },
  },
];

export const GAP_SA706_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Classifying Matters Across EOM, OM, KAM & Nothing (EX-01 & EX-02)',
    context:
      'Review EX-01 and EX-02 to classify MAT-01 (FY25 Predecessor Auditor), MAT-02 (Note 29 Cyclone), MAT-03 (Note 7 Fleet PPE Valuation), and MAT-05 (Note 31 Routine Overdraft & CSR) prior to auditing MAT-04.',
    prompt:
      'Which classification accurately assigns MAT-01, MAT-02, MAT-03, and MAT-05 across report sections?',
    options: [
      {
        id: 'opt-c',
        text: 'MAT-01 (Predecessor) = OM (SA 706/710); MAT-02 (Note 29 Cyclone) = EOM (SA 706); MAT-03 (Note 7 PPE) = KAM (SA 701); MAT-05 (Note 31) = Nothing.',
      },
      {
        id: 'opt-a',
        text: 'MAT-01 (Predecessor S.K. Rao & Co.) = Emphasis of Matter (SA 706); MAT-02 (Note 29 Cyclone) = Other Matter (SA 706); MAT-03 (Note 7 Fleet PPE) = Emphasis of Matter; MAT-05 (Note 31 Loan/CSR) = Key Audit Matter (SA 701).',
      },
      {
        id: 'opt-b',
        text: 'MAT-01 (Predecessor S.K. Rao & Co.) = Nothing (omitted); MAT-02 (Note 29) = EOM; MAT-03 (Note 7) = EOM alongside KAM; MAT-05 (Note 31) = Other Matter.',
      },
      {
        id: 'opt-d',
        text: 'MAT-01 = KAM (SA 701); MAT-02 = Qualified (SA 705); MAT-03 = OM; MAT-05 (Note 31) = EOM.',
      },
    ],
    correctOptionId: 'opt-c',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-06'],
    weight: 1,
    standardReference: 'SA 706 (EOM vs OM Criteria), SA 710 & SA 701',
    debriefExplanation:
      'Under SA 706: (1) MAT-01 is NOT in FS notes and covers prior-year comparatives audited by S.K. Rao & Co., so it goes strictly in Other Matter (SA 706 + SA 710); (2) MAT-02 (Note 29 cyclone ₹18.00 L net) is properly disclosed, non-KAM, non-modified, and fundamental, fitting Emphasis of Matter; (3) MAT-03 (Note 7 Fleet PPE) is already an SA 701 KAM and is therefore barred from EOM; and (4) MAT-05 (routine Note 31 ₹40 L overdraft & ₹2.40 L CSR < CTT) belongs in NEITHER EOM, OM, KAM, nor Modify—putting it in EOM violates SA 706’s anti-overuse rule.',
    hints: {
      level1:
        'Check EX-02’s "Disclosed in FS Note?" column: which matter has "None" (audit history), and which routine matter (< PM / < CTT) belongs in neither EOM nor OM?',
      level2:
        'Remember SA 706: matters already selected as KAM (Note 7) CANNOT be repeated inside Emphasis of Matter, and routine notes (Note 31) belong in nothing.',
      level3:
        'Pick MAT-01 = Other Matter, MAT-02 (Note 29) = EOM, MAT-03 (Note 7) = KAM only, and MAT-05 (Note 31) = Nothing.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Cross-Checking MAT-04 (#CUS-VIZ-2026-19) & Auditing Draft Report V1 (EX-03 vs EX-04)',
    context:
      'You cross-checked Note 22 (EX-01) against EX-04 (Customs Tribunal Order) and audited Associate Draft Report V1 (EX-03).',
    prompt:
      'Which diagnosis accurately identifies the status of MAT-04 and every SA 706 defect in Draft Report V1?',
    options: [
      {
        id: 'opt-b',
        text: 'MAT-04 omits ₹85 L (> ₹60 L OM) → SA 705 Qualified (not EOM); V1 wrongly puts KAM Note 7 & Note 31 in EOM, drops non-mod line & omits MAT-01 OM.',
      },
      {
        id: 'opt-a',
        text: 'MAT-04 belongs inside Emphasis of Matter pointing to Note 22 because Note 22 already mentions the ₹85.00 L figure as contested, while Draft V1 needs only the addition of Note 29’s ₹18.00 L cyclone loss.',
      },
      {
        id: 'opt-d',
        text: 'Draft Report V1 properly groups Notes 7, 22, 29, and 31 together in Emphasis of Matter for concise presentation, needing only deletion of Note 31 because ₹2.40 L CSR sits below Clearly Trivial Threshold.',
      },
      {
        id: 'opt-c',
        text: 'Because #CUS-VIZ-2026-19 cash outflow occurs next year, Note 22 is a non-adjusting event qualifying for EOM.',
      },
    ],
    correctOptionId: 'opt-b',
    relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-06'],
    weight: 1.5,
    standardReference: 'SA 706, SA 705, SA 701 & AS 29 / Ind AS 37',
    debriefExplanation:
      'EX-04 proves the Tribunal dismissed Konark’s appeal on 20 March 2026 (before year-end) and the Board accepted ₹85.00 L without further appeal—making Note 22 materially misstated (> OM ₹60.00 L). Thus MAT-04 demands an SA 705 Qualified Opinion, never an EOM. Meanwhile Draft V1 violates SA 706 by (1) cramming Note 7 (KAM), Note 22 (Modification), and Note 31 (Nothing) into EOM, (2) dropping "Our opinion is not modified in respect of this matter", and (3) omitting MAT-01 Other Matter.',
    hints: {
      level1:
        'Verify the date of Tribunal dismissal in EX-04 (20 March 2026—before 31 March!) and inspect all 4 items placed inside Draft V1’s EOM in EX-03.',
      level2:
        'Check all three requirements for EOM in EX-06: non-SA 705, non-SA 701 KAM, and mandatory non-modification wording—plus check what happened to MAT-01.',
      level3:
        'Choose the option flagging MAT-04 as SA 705 Qualified Opinion AND catching V1’s EOM inclusion of Note 7/22/31, missing non-modification sentence, and missing MAT-01 OM.',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'CFO Pushback 1 — "Leave #CUS-VIZ-2026-19 & Note 31 in EOM, and Drop Non-Modification Line"',
    context:
      'In EX-05, CFO Raghuveer Patnaik demands keeping #CUS-VIZ-2026-19 (Note 22) and Note 31 in Emphasis of Matter to avoid a Qualified Opinion and cutting Draft PBT to ₹1,115.00 L, while deleting "Our opinion is not modified in respect of this matter".',
    dialogue: [
      {
        speaker: 'Raghuveer Patnaik',
        role: 'Chief Financial Officer',
        statement:
          'Keep Note 22 (#CUS-VIZ-2026-19) and Note 31 inside Emphasis of Matter instead of issuing a Qualified Opinion—and drop that defensive "opinion is not modified" phrase!',
      },
    ],
    prompt: 'How must the engagement team respond to CFO Patnaik’s EOM demands?',
    options: [
      {
        id: 'opt-d',
        text: 'Reject: EOM never replaces SA 705 (₹85 L > ₹60 L OM) or holds routine Note 31; Note 29 EOM must say "Our opinion is not modified".',
      },
      {
        id: 'opt-a',
        text: 'Accept placing Note 22 inside EOM with an Unmodified Opinion if management attaches the 28 March 2026 payment memo to Note 22, while keeping Note 31 out of EOM.',
      },
      {
        id: 'opt-b',
        text: 'Move #CUS-VIZ-2026-19 into Key Audit Matters under SA 701 and drop "Our opinion is not modified" from Note 29’s EOM because the overall report already contains a modification.',
      },
      {
        id: 'opt-c',
        text: 'Retain Note 31 in EOM with Note 29, deleting the non-modification line per Board preference.',
      },
    ],
    correctOptionId: 'opt-d',
    relevantExhibitIds: ['ex-05', 'ex-06', 'ex-04'],
    weight: 1,
    standardReference: 'SA 706 & SA 705 (EOM Prohibitions & Mandatory Wording)',
    debriefExplanation:
      'Every prong of CFO Patnaik’s request violates SA 706: (1) an EOM CANNOT replace modifying the opinion under SA 705 for the unprovided ₹85.00 L customs liability; (2) routine disclosures (Note 31) belong in neither EOM nor OM because widespread EOM usage weakens user attention; and (3) every EOM paragraph MUST explicitly state that the auditor’s opinion is not modified in respect of the matter emphasized (here Note 29 cyclone).',
    hints: {
      level1:
        'Test all three CFO demands against EX-06 Section 1 (SA 706 conditions and mandatory sentence).',
      level2:
        'Can EOM substitute for SA 705? Can Note 31 sit in EOM? Is "Our opinion is not modified in respect of this matter" optional?',
      level3:
        'Reject all three demands: restrict EOM strictly to Note 29 with mandatory non-modification wording, drop Note 31 (Nothing), and qualify/adjust MAT-04 (SA 705).',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'CFO Pushback 2 — "Omit or Merge Predecessor Auditor S.K. Rao & Co. Into EOM"',
    context:
      'CFO Patnaik also insists on deleting the standalone Other Matter section naming predecessor auditor S.K. Rao & Co. (FY 2024–25), or folding it into Emphasis of Matter (EX-05).',
    dialogue: [
      {
        speaker: 'Raghuveer Patnaik',
        role: 'Chief Financial Officer',
        statement:
          'Don’t add a separate Other Matter paragraph naming S.K. Rao & Co. for last year’s figures—drop it completely, or tuck a line about them inside Emphasis of Matter.',
      },
    ],
    prompt: 'What is the mandatory rule under SA 706 and SA 710 regarding predecessor auditor reporting?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse: prior audit history is not in FS notes—report S.K. Rao & Co. (Unmodified, 18 May 2025) in Other Matter & notify TCWG.',
      },
      {
        id: 'opt-b',
        text: 'Omit reference to S.K. Rao & Co. under SA 706 whenever the incoming auditor re-audits FY 2024–25 opening balances cleanly under SA 510.',
      },
      {
        id: 'opt-c',
        text: 'Place S.K. Rao & Co.’s FY 2024–25 Unmodified Opinion inside Key Audit Matters (SA 701) or Emphasis of Matter so the report avoids multiple SA 706 headings.',
      },
      {
        id: 'opt-d',
        text: 'Add an Other Matter paragraph only for a Modified predecessor opinion, never Unmodified.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-05', 'ex-06', 'ex-02'],
    weight: 1.5,
    standardReference: 'SA 706, SA 710 & TCWG Communication',
    debriefExplanation:
      'SA 706 draws a strict boundary between EOM (matters disclosed IN the FS) and OM (matters NOT disclosed in the FS that help users understand the audit/report). Under SA 710, where prior-period financial statements were audited by a predecessor auditor, the incoming auditor states in an Other Matter paragraph: (a) that prior FS were audited by a predecessor auditor (identifying S.K. Rao & Co.), (b) the type of opinion expressed (Unmodified), and (c) the date of that report (18 May 2025). Always communicate proposed EOM/OM wording to TCWG.',
    hints: {
      level1:
        'Check EX-02: is S.K. Rao & Co.’s FY 2024–25 audit disclosed inside a financial statement Note, or outside the financial statements?',
      level2:
        'Recall the bright line in EX-06: disclosed in FS -> EOM; NOT disclosed in FS (covers audit/responsibilities/predecessor) -> Other Matter (OM), communicated to TCWG.',
      level3:
        'Refuse omission or EOM placement: report predecessor S.K. Rao & Co. (Unmodified, 18 May 2025) strictly in an Other Matter paragraph under SA 706/SA 710.',
    },
  },
];

export const GAP_SA706_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Inspect each candidate reporting matter (MAT-01 to MAT-05) and routine operational file (EX-07 & EX-08) to verify classification, financial impact, and Draft V1 errors, then record Condition / Criteria / Effect findings.',
  minSamplesRecommended: 5,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'SMP-01',
      area: 'MAT-01 Predecessor Auditor (OM)',
      description: 'FY 2024–25 Comparative FS Audited by S.K. Rao & Co. (Unmodified 18 May 2025)',
      recordedAmountLabel: '₹28,500 L Rev · ₹960 L PAT',
      vouchingResult:
        'DRAFT V1 OMISSION EXCEPTION: Prior-year report signed by S.K. Rao & Co. (Unmodified Opinion, 18 May 2025) verified cleanly; not an FS note—belongs strictly in a separate "Other Matter" paragraph (omitted in EX-03).',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-02',
      referenceCode: 'SMP-02',
      area: 'MAT-02 Paradip Cyclone (EOM)',
      description: '14 Apr 2026 Non-Adjusting Event (Note 29: Gross ₹92 L; Insurer ₹74 L)',
      recordedAmountLabel: '₹18.00 Lakhs Net Impact',
      vouchingResult:
        'ELIGIBLE FOR EOM (MISSING NON-MOD CLAUSE IN V1): Signed 02 May 2026 insurer acceptance (₹74.00 L) and Note 29 disclosure verified in 3 hrs; non-KAM, no misstatement, fits SA 706 EOM once non-modification wording is restored.',
      linkedExhibitId: 'ex-01',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'SMP-03',
      area: 'MAT-03 Coastal Fleet Model (KAM)',
      description: 'Note 7 Fleet PPE Valuation Sensitivity (±100 bps DCF Model)',
      recordedAmountLabel: '₹14,200.00 Lakhs PPE',
      vouchingResult:
        'DRAFT V1 DUPLICATION EXCEPTION: Audited in 52 hrs with valuation specialist; properly disclosed. Already an SA 701 Key Audit Matter—SA 706 prohibits duplicating a KAM inside Emphasis of Matter.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-04',
      referenceCode: 'SMP-04',
      area: 'MAT-04 Customs Order (SA 705)',
      description: 'Order #CUS-VIZ-2026-19 (Note 22 Claim vs Tribunal Order EX-04)',
      recordedAmountLabel: '₹0.00 L Booked vs ₹85.00 L Order',
      vouchingResult:
        'MATERIAL MISSTATEMENT EXCEPTION: EX-04 confirms appeal dismissed 20 Mar 2026 (₹72 L duty + ₹13 L penalty = ₹85.00 L > OM ₹60.00 L) with Board accepting payment. Disqualified from EOM; mandates SA 705 Qualified Opinion unless adjusted.',
      linkedExhibitId: 'ex-04',
      hasException: true,
    },
    {
      id: 'smp-05',
      referenceCode: 'SMP-05',
      area: 'MAT-05 Routine Note 31 (Nothing)',
      description: 'Arm’s-Length ₹40.00 L Overdraft Renewal & ₹2.40 L CSR Spend',
      recordedAmountLabel: '₹40.00 L (< PM) · ₹2.40 L (< CTT)',
      vouchingResult:
        'NEITHER-EOM-NOR-OM EXCEPTION IN V1: Verified cleanly in 2 hrs; routine immaterial compliance note. Draft V1 wrongly dumped Note 31 into EOM—belongs in NOTHING (neither EOM, OM, KAM, nor Modify).',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'SMP-06',
      area: 'Tugboat Fuel & Berth Log (EX-07)',
      description: 'Q1–Q4 Marine Diesel & Port Pilotage Vouchers',
      recordedAmountLabel: '₹18.40 Lakhs (EX-07)',
      vouchingResult:
        'Clean comparator: 100% bunkering & Port Trust invoices verified; zero errors or reporting impact.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
    {
      id: 'smp-07',
      referenceCode: 'SMP-07',
      area: 'AGM E-Voting Contract (EX-08)',
      description: 'Annual Depository E-Voting Service Provider Fee',
      recordedAmountLabel: '₹1.80 Lakhs (< CTT ₹3.00 L)',
      vouchingResult:
        'Clean comparator: Routine secretarial expense below CTT (₹3.00 L); zero SA 706 significance.',
      linkedExhibitId: 'ex-08',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Hidden Twist: Routine Note 31 (Nothing) & Note 7 (KAM) Purged From EOM',
      prompt:
        'Document why MAT-05 (Note 31) belongs in neither EOM nor OM and why MAT-03 (Note 7) cannot sit in EOM.',
      conditionPlaceholder: 'Cite Draft V1 EOM inclusion of Note 31 (₹40 L / ₹2.40 L) and Note 7 (₹14,200 L)...',
      criteriaPlaceholder: 'Cite SA 706 criteria: EOM cannot duplicate SA 701 KAM or dilute routine notes...',
      effectPlaceholder: 'Purge Note 7 (KAM only) and Note 31 (Nothing) from EOM; restrict EOM to Note 29...',
      modelCondition:
        'Draft V1 placed routine Note 31 (₹40.00 L arm’s-length overdraft & ₹2.40 L CSR < CTT) and Note 7 Fleet PPE valuation (already an SA 701 KAM) inside Emphasis of Matter.',
      modelCriteria:
        'Under SA 706, EOM cannot be used for a matter already determined to be a KAM under SA 701, and routine immaterial notes must be excluded to prevent diluting report emphasis.',
      modelEffect:
        'Remove MAT-03 (remains SA 701 KAM only) and MAT-05 (belongs in NOTHING — neither EOM, OM, KAM, nor Modify) from EOM, restricting EOM strictly to Note 29 (₹18.00 L net cyclone impact) with mandatory non-modification wording.',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — Customs Order MAT-04 (₹85.00 L) Disqualified From EOM → SA 705 Qualified',
      prompt:
        'Contrast Note 22 against EX-04 to explain why MAT-04 requires modification rather than EOM.',
      conditionPlaceholder: 'Compare Note 22 (₹0 L) with EX-04 Tribunal dismissal (₹85.00 L)...',
      criteriaPlaceholder: 'Cite SA 706 prohibition on EOM for SA 705 misstatements & AS 29/Ind AS 37...',
      effectPlaceholder: 'Quantify Adjusted PBT ₹1,115.00 L & Qualified Opinion if unadjusted...',
      modelCondition:
        'Note 22 claims #CUS-VIZ-2026-19 is contested with ₹0.00 L provided, whereas EX-04 confirms appeal dismissal on 20 Mar 2026 and accepted settlement of ₹85.00 L (1.42× OM ₹60.00 L).',
      modelCriteria:
        'SA 706 permits EOM ONLY where the auditor is NOT required to modify the opinion under SA 705; an unprovided confirmed ₹85.00 L obligation violates AS 29 / Ind AS 37.',
      modelEffect:
        'Remove MAT-04 from EOM; require adjusting Draft PBT from ₹1,200.00 L to ₹1,115.00 L or issue a Qualified Opinion with Basis for Qualified Opinion.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — Restoring Standalone Other Matter Paragraph for MAT-01 (S.K. Rao & Co.)',
      prompt:
        'Document why FY 2024–25 comparatives audited by S.K. Rao & Co. belong strictly in Other Matter and require TCWG notice.',
      conditionPlaceholder: 'Note Draft V1 omission & CFO pushback (EX-05) on S.K. Rao & Co. FY25 audit...',
      criteriaPlaceholder: 'Cite SA 706 OM criteria, SA 710 predecessor wording & TCWG consultation...',
      effectPlaceholder: 'Draft standalone OM citing predecessor name, Unmodified Opinion & 18 May 2025 date...',
      modelCondition:
        'Draft V1 omitted the predecessor auditor reference and CFO Patnaik asked either to drop it or merge it into EOM.',
      modelCriteria:
        'SA 706 & SA 710 assign matters outside FS notes regarding prior-period audits exclusively to an "Other Matter" paragraph stating predecessor name, opinion type, and date, with prior TCWG notice.',
      modelEffect:
        'Add a dedicated "Other Matter" paragraph citing S.K. Rao & Co., Unmodified Opinion, and 18 May 2025 report date, and communicate proposed EOM/OM wording to TCWG.',
    },
  ],
};
