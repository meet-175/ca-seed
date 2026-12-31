import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_SA620_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'risk-materiality',
    title: 'Omitted Plant & Machinery Carrying Value Excluded from Valuer Data (₹ Lakhs)',
    prompt:
      'Reconcile Total Plant & Machinery Closing WDV in the Complete Fixed Asset Register (EX-04) against the total WDV evaluated in Mehta & Rao LLP’s Valuation Report (EX-03) to determine the carrying value of assets omitted from the client-supplied data pack.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 250.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 250.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-03', 'ex-04', 'ex-06'],
    solutionSteps:
      'Complete Fixed Asset Register & Note 10 Total WDV (EX-04 / EX-06) = ₹680.00 L (FA-PM-101) + ₹540.00 L (FA-PM-102) + ₹380.00 L (FA-PM-103) + ₹250.00 L (FA-PM-104) = ₹1,850.00 Lakhs. Valuation Report Total WDV Covered (EX-03) = ₹1,600.00 Lakhs across 3 active lines. Omitted Asset WDV = ₹1,850.00 L − ₹1,600.00 L = ₹250.00 Lakhs (specifically idle Unit-IV FA-PM-104).',
    hints: {
      level1: 'Compare Total Closing WDV in EX-04 (all 4 lines) with Total WDV evaluated in EX-03 (3 lines).',
      level2: 'Omitted WDV = FAR Total WDV (EX-04) − Valuer Scope WDV (EX-03).',
      level3: '₹1,850.00 L − ₹1,600.00 L = ₹250.00 Lakhs (FA-PM-104).',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'Unrecorded Impairment Loss on Omitted Idle Line FA-PM-104',
    prompt:
      'Using EX-04, compute the unrecorded impairment loss on omitted Unit-IV Die-Casting Line (FA-PM-104) by comparing its Closing WDV against its highest recoverable amount (binding auction quote net of disposal costs vs scrap value-in-use).',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 54.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 54.0,
    tolerance: 0.25,
    weight: 1,
    referenceExhibitIds: ['ex-04', 'ex-06'],
    solutionSteps:
      'Under AS 28 / Ind AS 36, recoverable amount is the higher of Fair Value Less Costs of Disposal (₹196.00 L binding industrial auction quote) and Value in Use (₹180.00 L scrap VIU) = ₹196.00 Lakhs. Carrying WDV of idle FA-PM-104 = ₹250.00 Lakhs. Unrecorded Impairment Loss = ₹250.00 L − ₹196.00 L = ₹54.00 Lakhs (2.08× Overall Materiality of ₹26.00 L).',
    hints: {
      level1: 'Find the Closing WDV and binding net auction recoverable amount of FA-PM-104 in EX-04.',
      level2: 'Impairment Loss = Carrying WDV − Recoverable Amount (higher of net selling price ₹196.00 L or scrap VIU ₹180.00 L).',
      level3: '₹250.00 L − ₹196.00 L = ₹54.00 Lakhs.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Adjusted FY 2025–26 Profit Before Tax (Post-Impairment Write-Down)',
    prompt:
      'Deduct the unrecorded impairment loss on FA-PM-104 from Draft PBT in EX-06 (₹520.00 Lakhs) to calculate Vindhya Auto Components Ltd.’s Adjusted FY 2025–26 Profit Before Tax.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 466.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 466.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-06', 'ex-04', 'ex-05'],
    solutionSteps:
      'Draft PBT (EX-06) = ₹520.00 Lakhs minus unrecorded FA-PM-104 impairment loss (₹54.00 Lakhs) = ₹466.00 Lakhs Adjusted PBT (a 10.38% pre-tax profit reduction).',
    hints: {
      level1: 'Subtract the FA-PM-104 impairment charge from Draft PBT in EX-06.',
      level2: 'Adjusted PBT = ₹520.00 L − ₹54.00 L.',
      level3: '520.00 − 54.00 = ₹466.00 Lakhs.',
    },
  },
];

export const GAP_SA620_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Evaluating Valuer Competence, Objectivity & Scope Responsibilities (EX-01 & EX-02)',
    context:
      'Before examining the valuation figures, review Mehta & Rao LLP’s vetting sheet (EX-01) and the signed SA 620 Engagement Terms (EX-02).',
    prompt:
      'Which conclusion accurately reflects your SA 620 assessment of the auditor’s expert and the engagement terms?',
    options: [
      {
        id: 'opt-c',
        text: 'Mehta & Rao LLP meets SA 620 competence/objectivity (IBBI valuer, 18 yrs, 3.2% fee share, zero client links); per EX-02 Clause 4, the auditor must verify completeness of client-supplied data.',
      },
      {
        id: 'opt-a',
        text: 'Mehta & Rao LLP lacks SA 620 objectivity because any firm receiving more than ₹1.00 Lakh in valuation fees from the statutory auditor becomes a disqualified dependent associate under Section 141.',
      },
      {
        id: 'opt-b',
        text: 'Signing the Clause 4 engagement letter transfers full legal responsibility for asset-register completeness to Mehta & Rao LLP, freeing the audit team from reconciling EX-03 back to the Fixed Asset Register.',
      },
      {
        id: 'opt-d',
        text: 'Because Mehta & Rao LLP is an auditor’s expert engaged by Deshmukh & Associates rather than by management, SA 620 exempts their valuation conclusions from source-data testing.',
      },
    ],
    correctOptionId: 'opt-c',
    relevantExhibitIds: ['ex-01', 'ex-02'],
    weight: 1,
    standardReference: 'SA 620 (Competence, Capabilities, Objectivity & Agreement with Expert)',
    debriefExplanation:
      'Under SA 620, competence, capability, and objectivity are all strongly satisfied here (EX-01: 18-year IBBI/RICS Registered Valuer, 3.2% practice fee ratio, 5-year conflict-free declaration). Furthermore, EX-02 satisfies written scope requirements while explicitly assigning responsibility for testing source-data completeness to the statutory auditor under Clause 4—a duty the auditor can never delegate to an expert.',
    hints: {
      level1:
        'Check EX-01’s independence ratios and qualifications alongside Clause 4 of EX-02 regarding who reconciles client data to the FAR.',
      level2:
        'Competence and objectivity look clean in EX-01—so focus on what duty EX-02 Clause 4 leaves squarely with the audit firm.',
      level3:
        'Select the option confirming Mehta & Rao LLP is competent and objective, while Clause 4 requires the auditor to verify source-data completeness.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Evaluating Adequacy of Expert Work & Incomplete Client Source Data (EX-03 vs EX-04)',
    context:
      'You cross-checked Mehta & Rao LLP’s Valuation Report (EX-03: ₹1,600.00 L evaluated, zero impairment) against the Complete FAR and auction bids (EX-04: ₹1,850.00 L total WDV).',
    prompt:
      'What decisive SA 620 finding arises from testing the completeness of the source data fed to the valuer?',
    options: [
      {
        id: 'opt-b',
        text: 'Incomplete client source data (₹1,600 L vs ₹1,850 L FAR) omitted idle Unit-IV FA-PM-104 (₹250 L WDV), hiding a ₹54 L impairment (> ₹26 L OM) never tested in EX-03.',
      },
      {
        id: 'opt-a',
        text: 'Mehta & Rao LLP’s valuation report adequately covers the entire Plant & Machinery population because 86.49% sample coverage (₹1,600.00 L of ₹1,850.00 L) is sufficient under SA 530 audit sampling.',
      },
      {
        id: 'opt-d',
        text: 'Because freehold land (EX-07) carries ₹760.00 L unrecognised appreciation above historical cost, that surplus automatically covers any depreciation shortfall inside Unit-IV.',
      },
      {
        id: 'opt-c',
        text: 'Since FA-PM-104 was shut down in August 2025 rather than March 2026, it should be derecognised retrospectively by reducing opening reserves.',
      },
    ],
    correctOptionId: 'opt-b',
    relevantExhibitIds: ['ex-03', 'ex-04', 'ex-02', 'ex-06'],
    weight: 1.5,
    standardReference: 'SA 620 (Testing Completeness of Source Data) & AS 28 / Ind AS 36',
    debriefExplanation:
      'SA 620 mandates testing the relevance, completeness, and accuracy of source data used by an auditor’s expert. Comparing EX-03 (₹1,600.00 L) against EX-04 (₹1,850.00 L) proves the client omitted Unit-IV FA-PM-104 (₹250.00 L WDV, idle since Aug 2025), whose ₹196.00 L auction quote triggers a standalone ₹54.00 L impairment loss (2.08× OM ₹26.00 L). Unrecorded impairment is NOT a sampling issue and cannot be offset by freehold land appreciation (EX-07).',
    hints: {
      level1:
        'Reconcile EX-03’s total WDV (₹1,600.00 L) against EX-04’s total FAR WDV (₹1,850.00 L) and check what was left out.',
      level2:
        'Notice that FA-PM-104 (₹250.00 L WDV) has been idle since Aug 2025 with binding auction bids of ₹196.00 L—is ₹54.00 L material against ₹26.00 L OM?',
      level3:
        'Select the option identifying incomplete client data (omitted FA-PM-104 ₹250.00 L WDV) and the resulting unrecorded ₹54.00 L impairment loss (> ₹26.00 L OM).',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'CFO Pushback 1 — "Active Plant Headroom (+₹135.00 L) Covers Idle Unit-IV Without Booking ₹54.00 L"',
    context:
      'In EX-05, CFO Rajesh Kulkarni cites Mehta & Rao LLP’s +₹135.00 L valuation headroom across active Units I–III to refuse booking the ₹54.00 L impairment on idle Unit-IV.',
    dialogue: [
      {
        speaker: 'Rajesh Kulkarni',
        role: 'Chief Financial Officer',
        statement:
          'Your own Registered Valuer certified ₹1,735.00 Lakhs fair value on ₹1,600.00 Lakhs WDV—a +₹135.00 L cushion! Group all four plant units together as one factory block and drop this ₹54.00 L impairment adjustment.',
      },
    ],
    prompt: 'How must the audit team respond to CFO Kulkarni’s offsetting headroom argument?',
    options: [
      {
        id: 'opt-d',
        text: 'Reject: EX-03 never validates omitted FA-PM-104, nor can active CGU headroom offset idle asset impairment u/ AS 28 / Ind AS 36; book ₹54 L or qualify (SA 705).',
      },
      {
        id: 'opt-a',
        text: 'Accept netting the ₹54.00 L Unit-IV loss against the +₹135.00 L active surplus because AS 28 / Ind AS 36 measures entire companies as a single Cash-Generating Unit whenever located inside the same state.',
      },
      {
        id: 'opt-b',
        text: 'Avoid booking the ₹54.00 L expense in Profit & Loss by revaluing active machines FA-PM-101..103 upward by ₹54.00 L directly in Profit & Loss to leave Draft PBT unchanged at ₹520.00 L.',
      },
      {
        id: 'opt-c',
        text: 'Accept keeping ₹250.00 L unadjusted provided management inserts a paragraph in Key Audit Matters noting ₹135.00 L headroom.',
      },
    ],
    correctOptionId: 'opt-d',
    relevantExhibitIds: ['ex-05', 'ex-03', 'ex-04', 'ex-06'],
    weight: 1,
    standardReference: 'SA 620, AS 28 / Ind AS 36 & SA 705',
    debriefExplanation:
      'Under AS 28 / Ind AS 36, a discontinued idle production line slated for disposal/auction (FA-PM-104) generates cash flows independently of continuing production lines and must be written down to recoverable value (₹196.00 L). Active plant headroom cannot be netted in P&L against an impaired idle unit, and EX-03’s clean finding cannot stretch to assets excluded from the valuer’s scope. Require the ₹54.00 L adjustment (PBT ₹466.00 L) or issue a SA 705 Qualified Opinion.',
    hints: {
      level1:
        'Can valuation surplus on active manufacturing units offset a binding auction shortfall on an idle discontinued line?',
      level2:
        'Check AS 28 / Ind AS 36 in EX-06 Section 2: an idle discontinued line held for scrap/auction is tested individually, and ₹54.00 L > ₹26.00 L OM.',
      level3:
        'Reject active-headroom netting: require the ₹54.00 L write-down (Adjusted PBT ₹466.00 L) or issue a Qualified Opinion under SA 705.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'CFO Pushback 2 — "Name Mehta & Rao LLP in the Unmodified Opinion to Share Responsibility"',
    context:
      'CFO Kulkarni asks that, once the impairment issue is resolved cleanly with an Unmodified Opinion, the Independent Auditor’s Report explicitly name Mehta & Rao Industrial Valuers LLP to share valuation responsibility.',
    dialogue: [
      {
        speaker: 'Rajesh Kulkarni',
        role: 'Chief Financial Officer',
        statement:
          'Even after adjusting, our Audit Committee wants "Mehta & Rao Industrial Valuers LLP" named inside your Unmodified Opinion paragraph so users know valuation responsibility is shared with an IBBI Registered Valuer.',
      },
    ],
    prompt: 'What is the mandatory rule under SA 620 regarding referencing an auditor’s expert in the report?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse: the auditor bears SOLE responsibility; SA 620 bars naming an auditor’s expert in an Unmodified Opinion unless required by law or regulation.',
      },
      {
        id: 'opt-b',
        text: 'Accept naming Mehta & Rao LLP inside an Unmodified Opinion paragraph because transparent identification of an IBBI Registered Valuer automatically caps statutory auditor liability under Section 143.',
      },
      {
        id: 'opt-c',
        text: 'Include Mehta & Rao LLP inside an Emphasis of Matter paragraph (SA 706) under an Unmodified Opinion so the engagement partner reduces responsibility for Plant & Machinery valuation.',
      },
      {
        id: 'opt-d',
        text: 'Refer to Mehta & Rao LLP inside the Opinion paragraph whenever the expert is independent, reserving omission for management’s valuer.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-05', 'ex-06', 'ex-02'],
    weight: 1.5,
    standardReference: 'SA 620 (Sole Responsibility & Reference to Auditor’s Expert)',
    debriefExplanation:
      'SA 620 establishes two strict black-letter rules: (1) the auditor has SOLE responsibility for the audit opinion expressed, and that responsibility is NEVER reduced by using an auditor’s expert; and (2) the auditor SHALL NOT refer to the work of an auditor’s expert in an auditor’s report containing an Unmodified Opinion unless required by law or regulation. Even where law requires it—or where reference is relevant to understanding a Modified Opinion—the report must explicitly clarify that the reference does not reduce the auditor’s responsibility.',
    hints: {
      level1:
        'Under SA 620, does hiring an external expert reduce the statutory auditor’s responsibility for the opinion?',
      level2:
        'Check EX-06 Section 2 on naming an auditor’s expert inside an Unmodified Opinion.',
      level3:
        'Refuse naming Mehta & Rao LLP: the auditor has sole responsibility, and SA 620 forbids expert references in an Unmodified Opinion unless required by law.',
    },
  },
];

export const GAP_SA620_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Inspect expert vetting files, scope terms, valuation lines, FAR assets, and non-machinery comparators, then record structured Condition / Criteria / Effect findings.',
  minSamplesRecommended: 6,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'SMP-01',
      area: 'Expert Competence & Objectivity',
      description: 'Vikramaditya Mehta (Mehta & Rao LLP) IBBI Profile & 5-Yr Independence Check',
      recordedAmountLabel: 'Fee ₹2.40 L (3.2% Practice Share)',
      vouchingResult:
        'Clean SA 620 vetting: 18 yrs machinery valuation experience, active IBBI Plant & Machinery registration, and zero equity/client links over 5 years. Competence and objectivity confirmed.',
      linkedExhibitId: 'ex-01',
      hasException: false,
    },
    {
      id: 'smp-02',
      referenceCode: 'SMP-02',
      area: 'SA 620 Engagement Terms',
      description: 'DK-SA620-TOR-02 Clause 4 Source Data Completeness Responsibility',
      recordedAmountLabel: 'Clause 4 Audit Duty',
      vouchingResult:
        'EXCEPTION IN AUDIT EXECUTION: Terms properly assigned scope, confidentiality, and methodology, BUT Clause 4 explicitly left FAR reconciliation with the auditor—which the associate bypassed before draft sign-off.',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'SMP-03',
      area: 'Active Plant Cell FA-PM-101',
      description: 'CNC Machining Cell A (Unit-I) — FAR vs Expert Valuation Report',
      recordedAmountLabel: 'WDV ₹680.00 L · FV ₹740.00 L',
      vouchingResult:
        'Clean item: WDV ₹680.00 L matches FAR (₹1,100 L cost − ₹420 L dep); active 3-shift use; dealer quotes verify ₹740.00 L recoverable value (+₹60.00 L headroom).',
      linkedExhibitId: 'ex-03',
      hasException: false,
    },
    {
      id: 'smp-04',
      referenceCode: 'SMP-04',
      area: 'Active Plant Lines FA-PM-102/103',
      description: 'Robotic Bay B & Furnace C — FAR vs Expert Valuation Report',
      recordedAmountLabel: 'WDV ₹920.00 L · FV ₹995.00 L',
      vouchingResult:
        'Clean items: FA-PM-102 (₹540 L vs ₹590 L) and FA-PM-103 (₹380 L vs ₹405 L) match FAR and show combined +₹75.00 L headroom. Total EX-03 coverage = ₹1,600.00 L.',
      linkedExhibitId: 'ex-03',
      hasException: false,
    },
    {
      id: 'smp-05',
      referenceCode: 'SMP-05',
      area: 'FAR Completeness Reconciliation',
      description: 'Note 10 General Ledger & Complete FAR vs Client Pack Sent to Expert',
      recordedAmountLabel: '₹1,850.00 L FAR vs ₹1,600.00 L Scope',
      vouchingResult:
        'MATERIAL OMISSION EXCEPTION: Complete FAR reconciles to ₹1,850.00 L Closing WDV (EX-04 & EX-06), proving ₹250.00 L (FA-PM-104) was left out of client source data emailed to Mehta & Rao LLP.',
      linkedExhibitId: 'ex-04',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'SMP-06',
      area: 'Idle Unit-IV Line FA-PM-104',
      description: 'Legacy Die-Casting & Press Line — Binding Auction & Scrap Recoverable Check',
      recordedAmountLabel: 'WDV ₹250.00 L vs ₹196.00 L Bid',
      vouchingResult:
        'MATERIAL IMPAIRMENT EXCEPTION: Shut down Aug 2025 after OEM contract exit; two March 2026 binding auction bids verify recoverable FVLCD at ₹196.00 L (scrap VIU ₹180.00 L), leaving a ₹54.00 L unrecorded loss (2.08× OM).',
      linkedExhibitId: 'ex-04',
      hasException: true,
    },
    {
      id: 'smp-07',
      referenceCode: 'SMP-07',
      area: 'Freehold Industrial Land (Note 9)',
      description: 'Aurangabad MIDC Plot E-14 Title Deed & Stamp Duty Benchmark',
      recordedAmountLabel: '₹420.00 Lakhs (EX-07)',
      vouchingResult:
        'Clean comparator: Non-depreciable freehold land in bank safe custody; circle rate ₹1,180.00 L > cost ₹420.00 L; zero impairment indicator and excluded from P&M scope.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
    {
      id: 'smp-08',
      referenceCode: 'SMP-08',
      area: 'Factory Fire Safety AMC (EX-08)',
      description: 'Annual Extinguisher Refill & Hydrant Inspection Invoice',
      recordedAmountLabel: '₹0.95 Lakhs (< CTT ₹1.30 L)',
      vouchingResult:
        'Clean comparator: Vouched paid GST invoice below Clearly Trivial Threshold (₹1.30 L); zero valuation judgement.',
      linkedExhibitId: 'ex-08',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Valuer Competence/Objectivity Clean vs Incomplete Client Data (₹250.00 L)',
      prompt:
        'Document why Mehta & Rao LLP’s report cannot be relied upon as complete despite strong competence and objectivity.',
      conditionPlaceholder: 'State EX-01 vetting outcome vs EX-03 (₹1,600.00 L) against EX-04 FAR (₹1,850.00 L)...',
      criteriaPlaceholder: 'Cite SA 620 requirements for evaluating source-data completeness...',
      effectPlaceholder: 'Identify omitted FA-PM-104 (₹250.00 L WDV) requiring standalone testing...',
      modelCondition:
        'Mehta & Rao LLP met SA 620 competence and objectivity benchmarks (EX-01) under valid terms (EX-02), yet EX-03 evaluated only ₹1,600.00 L across active assets because management omitted FA-PM-104 (₹250.00 L WDV, idle since Aug 2025) from the schedule emailed to the valuer.',
      modelCriteria:
        'SA 620 requires the auditor to evaluate the relevance, completeness, and accuracy of source data used by an auditor’s expert—an auditor cannot rely on expert findings built on incomplete client-filtered schedules (Clause 4 of EX-02).',
      modelEffect:
        'EX-03’s "nil impairment" conclusion is incomplete and cannot clear Note 10 Plant & Machinery (₹1,850.00 L) without testing omitted FA-PM-104.',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — Unrecorded ₹54.00 L Impairment on Idle FA-PM-104 (Adjusted PBT ₹466.00 L)',
      prompt:
        'Quantify the standalone impairment on FA-PM-104 and refute CFO Kulkarni’s headroom-offset claim.',
      conditionPlaceholder: 'Compare ₹250.00 L WDV vs ₹196.00 L auction bid and +₹135.00 L active headroom...',
      criteriaPlaceholder: 'Cite AS 28 / Ind AS 36 standalone asset impairment & ₹26.00 L OM...',
      effectPlaceholder: 'Quantify ₹54.00 L impairment loss (2.08× OM) & Adjusted PBT ₹466.00 L...',
      modelCondition:
        'Idle Unit-IV Die-Casting Line (FA-PM-104) has ₹250.00 L Closing WDV versus ₹196.00 L binding auction FVLCD (scrap VIU ₹180.00 L). CFO Kulkarni sought to offset this loss using +₹135.00 L surplus fair value on active units.',
      modelCriteria:
        'Under AS 28 / Ind AS 36, a discontinued idle line generates independent disposal cash flows and must be impaired individually; active CGU headroom cannot offset its write-down.',
      modelEffect:
        'Draft accounts omit a ₹54.00 L impairment loss (2.08× OM ₹26.00 L), overstating PBT from ₹466.00 L Adjusted PBT to ₹520.00 L Draft PBT.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — SA 620 Sole Auditor Responsibility & Prohibition on Naming Expert',
      prompt:
        'Document the SA 620 audit report consequences regarding CFO Kulkarni’s request to name Mehta & Rao LLP.',
      conditionPlaceholder: 'Note CFO request to name Mehta & Rao LLP in Unmodified Opinion (EX-05)...',
      criteriaPlaceholder: 'Cite SA 620 sole responsibility & Unmodified Opinion reference rules...',
      effectPlaceholder: 'Enforce omission of expert name in unmodified report (or Qualified Opinion if unadjusted)...',
      modelCondition:
        'CFO Kulkarni demanded naming Mehta & Rao Industrial Valuers LLP inside an Unmodified Opinion to signify shared valuation responsibility.',
      modelCriteria:
        'SA 620 vests SOLE responsibility for the audit opinion in the auditor (never reduced by using an expert) and prohibits referring to an auditor’s expert in an Unmodified Opinion unless required by law/regulation.',
      modelEffect:
        'If management adjusts ₹54.00 L (PBT ₹466.00 L), issue a clean SA 700 report with ZERO mention of Mehta & Rao LLP; if unadjusted, issue a SA 705 Qualified Opinion.',
    },
  ],
};
