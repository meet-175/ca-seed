import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_SA260_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'risk-materiality',
    title: 'Overall Materiality (5% of Draft PBT)',
    prompt:
      'Using Draft Profit Before Tax from EX-01 / EX-06 and the engagement materiality benchmark (5% of Draft PBT), compute Overall Materiality for Deccan Precision Engineering Listed Ltd.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 45.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 45.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-06'],
    solutionSteps:
      'Draft PBT (EX-01 / EX-06) = ₹900.00 Lakhs. Applying the engagement benchmark of 5% × ₹900.00 Lakhs = ₹45.00 Lakhs Overall Materiality (Performance Materiality = 75% × ₹45.00 L = ₹33.75 Lakhs; Clearly Trivial Threshold = 5% × ₹45.00 L = ₹2.25 Lakhs).',
    hints: {
      level1: 'Locate Draft Profit Before Tax in EX-01 Section 2 or EX-06 Section 1 and apply 5%.',
      level2: 'Overall Materiality = 0.05 × ₹900.00 Lakhs.',
      level3: '5% × 900.00 = ₹45.00 Lakhs.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'Combined Uncorrected Misstatements (Above CTT)',
    prompt:
      'Inspect EX-02 (Schedule of Significant Audit Findings) to compute the total uncorrected PBT overstatement above the Clearly Trivial Threshold (₹2.25 Lakhs) across all unadjusted matters.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 63.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 63.0,
    tolerance: 0.3,
    weight: 1,
    referenceExhibitIds: ['ex-02', 'ex-06'],
    solutionSteps:
      'From EX-02: FND-01 OEM Warranty & Tooling Under-Accrual (₹29.00 Lakhs) + FND-02 Export Cut-Off Margin #INV-EXP-441 (₹142.00 L revenue − ₹108.00 L COGS = ₹34.00 Lakhs) = ₹63.00 Lakhs aggregate uncorrected misstatements. Exclude FND-05 (₹0.95 L courier cut-off, waived as below Clearly Trivial Threshold ₹2.25 L). Notice that while each error sits below Overall Materiality (₹45.00 L) on its own, their aggregate (₹63.00 L) exceeds OM by ₹18.00 Lakhs (1.40× OM)!',
    hints: {
      level1:
        'Include only unadjusted errors in EX-02 above the ₹2.25 Lakh Clearly Trivial Threshold—do not use gross revenue ₹142.00 L for the PBT impact.',
      level2:
        'Add FND-01 Warranty Under-Accrual (₹29.00 L) and FND-02 Export Cut-Off net PBT impact (₹34.00 L).',
      level3: '29.00 + 34.00 = ₹63.00 Lakhs.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Adjusted FY 2025–26 Profit Before Tax',
    prompt:
      'Using Draft PBT (₹900.00 Lakhs) and the combined uncorrected misstatements calculated above, compute Adjusted FY 2025–26 Profit Before Tax if management corrects both findings.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 837.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 837.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-02', 'ex-06'],
    solutionSteps:
      'Draft PBT (₹900.00 Lakhs) minus Combined Uncorrected Misstatements (₹29.00 L Warranty + ₹34.00 L Export Cut-Off = ₹63.00 Lakhs) = ₹837.00 Lakhs Adjusted PBT.',
    hints: {
      level1: 'Deduct the combined uncorrected PBT overstatement from Draft PBT (₹900.00 L).',
      level2: 'Adjusted PBT = ₹900.00 L − ₹63.00 L.',
      level3: '900.00 − 63.00 = ₹837.00 Lakhs.',
    },
  },
];

export const GAP_SA260_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Mandatory Matters & Written Form for Listed Entities Under SA 260',
    context:
      'Before locking the 18 May 2026 Audit Committee communication pack (EX-01, EX-03, EX-06), verify what SA 260 requires for a listed company.',
    prompt:
      'Which combination accurately captures mandatory SA 260 matters and communication form for Deccan Precision Engineering Listed Ltd.?',
    options: [
      {
        id: 'opt-a',
        text: 'Share scope/timing, significant findings (practices, difficulties, uncorrected errors) & listed-entity WRITTEN independence statement (₹39 L fees, safeguards).',
      },
      {
        id: 'opt-b',
        text: 'Communicate only corrected misstatements exceeding Overall Materiality orally to the Managing Director, while treating listed-entity independence confirmations as optional internal firm working papers.',
      },
      {
        id: 'opt-c',
        text: 'Send a written communication strictly covering statutory audit fees (₹28.00 L) and exclude qualitative accounting policies, CFO document delays, or uncorrected variances under ₹45.00 Lakhs.',
      },
      {
        id: 'opt-d',
        text: 'Delegate SA 260 reporting to the CFO so management can curate only agreed adjustments in the Audit Committee minutes before the auditor signs the report.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-01', 'ex-03', 'ex-06'],
    weight: 1,
    standardReference: 'SA 260 (Matters to Communicate & Listed-Entity Written Independence)',
    debriefExplanation:
      'SA 260 mandates communicating: (1) auditor responsibilities and planned scope/timing; (2) significant audit findings—including qualitative aspects of accounting practices, significant difficulties encountered (e.g., delayed customs shipping bills), uncorrected misstatements and their effect, and significant control deficiencies; and (3) for listed entities specifically, a mandatory WRITTEN statement confirming compliance with ethical independence requirements, disclosing total audit/non-audit fees (₹39.00 L across firm/network) and applied safeguards.',
    hints: {
      level1:
        'Check EX-03 and EX-06 Section 2: what special written rule applies to a listed company regarding auditor independence?',
      level2:
        'SA 260 covers scope/timing, significant findings (including difficulties & uncorrected errors), AND mandatory written independence for listed entities.',
      level3:
        'Choose the option requiring scope/timing, significant findings + difficulties, and a mandatory WRITTEN listed-entity independence & fee statement.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Cross-Exhibit Detection & SA 260 Timing Before Board Approval',
    context:
      'You compared the Schedule of Significant Findings (EX-02) with the Pre-Circulated Draft Audit Committee Minutes (EX-04) and Timeline Memo (EX-01).',
    prompt:
      'What two governance failures emerge from cross-checking EX-02 against EX-04, and when must SA 260 communication take place?',
    options: [
      {
        id: 'opt-a',
        text: 'EX-04 omits #INV-EXP-441 (₹34 L) & CFO delay (total ₹63 L > ₹45 L OM) plus written independence; SA 260 must finish BEFORE 22 May Board approval.',
      },
      {
        id: 'opt-b',
        text: 'EX-04 correctly excludes #INV-EXP-441 because individual errors below ₹45.00 L never aggregate, and SA 260 allows sending final audit findings up to 30 days AFTER the 22 May Board accounts approval.',
      },
      {
        id: 'opt-c',
        text: 'EX-04 only missed FND-05 (₹0.95 L courier cut-off), so adding that trivial variance after the Annual General Meeting satisfies SA 260 timing and documentation standards.',
      },
      {
        id: 'opt-d',
        text: 'Because the Audit Committee met once on 10 November 2025 for planning (EX-01), no closing SA 260 communication is required before the Board approves the financial statements on 22 May 2026.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-02', 'ex-04', 'ex-01'],
    weight: 1.5,
    standardReference: 'SA 260 (Timely Pre-Approval Communication) & SA 450 (Aggregation)',
    debriefExplanation:
      'Draft Minutes (EX-04) mention only FND-01 (₹29.00 L), concealing FND-02 (#INV-EXP-441 ₹34.00 L) and FND-03 (CFO withholding shipping bills until 12 May) from EX-02. Combined uncorrected misstatements reach ₹63.00 L (> ₹45.00 L OM). Under SA 260, communication must be timely enough to enable TCWG to take appropriate corrective action—which means completing formal written/oral communication BEFORE the 22 May 2026 Board approval, not after.',
    hints: {
      level1:
        'Compare what EX-04 says is the ONLY unadjusted item (₹29.00 L) against all uncorrected items listed in EX-02, and check the 22 May Board date.',
      level2:
        'Check whether ₹29.00 L + ₹34.00 L exceeds ₹45.00 L OM, and whether TCWG can act if you brief them AFTER the Board approves accounts.',
      level3:
        'Select the option exposing EX-04’s omission of #INV-EXP-441/CFO delay (₹63.00 L > OM) and requiring communication BEFORE 22 May Board sign-off.',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'Pushback 1 — MD Kulkarni’s Request to Drop #INV-EXP-441 (₹34.00 L) from TCWG Pack',
    context:
      'In EX-05, MD Sanjay Kulkarni argues that #INV-EXP-441 (₹34.00 L) is below Overall Materiality (₹45.00 L) on its own and asks you to keep it and CFO Joshi’s shipping-bill delay out of the Audit Committee presentation.',
    dialogue: [
      {
        speaker: 'Sanjay Kulkarni',
        role: 'Managing Director',
        statement:
          'Look, ₹34.00 Lakhs is under your ₹45.00 Lakh materiality threshold! Why alarm our independent directors with #INV-EXP-441 and Nitin’s shipping-bill delay? Put only the ₹29.00 Lakh warranty variance in the Audit Committee pack and keep our Board approval smooth.',
      },
      {
        speaker: 'Dr. Shalini Gokhale',
        role: 'Audit Committee Chair',
        statement:
          'My note on the draft minutes asked straight out whether ₹29.00 Lakhs is really the whole picture. Are there any other uncorrected misstatements or audit difficulties?',
      },
    ],
    prompt:
      'How must the engagement team respond to MD Kulkarni’s request to drop #INV-EXP-441 and the CFO’s shipping-bill delay?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse: aggregate errors hit ₹63 L (1.40× OM ₹45 L), and CFO shipping-bill delay is an SA 260 difficulty—both go to Audit Committee.',
      },
      {
        id: 'opt-b',
        text: 'Drop #INV-EXP-441 from the Audit Committee pack because each individual error is below ₹45.00 Lakhs, and mention the CFO shipping-bill delay only privately to the Managing Director.',
      },
      {
        id: 'opt-c',
        text: 'Include #INV-EXP-441 only if it exceeds ₹100.00 Lakhs, and remove CFO Joshi’s document withholding from the SA 260 letter once the shipping bills arrive before 22 May.',
      },
      {
        id: 'opt-d',
        text: 'Compromise by netting FND-01 and FND-02 into an unnamed ₹30.00 Lakh contingency footnote without alerting Dr. Gokhale to the FOB Mundra export cut-off manipulation.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-05', 'ex-02', 'ex-04'],
    weight: 1.5,
    standardReference: 'SA 260 (Significant Findings & Difficulties) & SA 450 (Uncorrected Misstatements)',
    debriefExplanation:
      'Management cannot censor SA 260 communications to TCWG. First, uncorrected misstatements must be evaluated in aggregate (`₹29.00 L + ₹34.00 L = ₹63.00 L > ₹45.00 L` OM) and all non-trivial uncorrected misstatements above CTT (`₹2.25 L`) must be communicated to TCWG with a request to adjust. Second, CFO Joshi’s repeated withholding of customs shipping bills until 12 May is a reportable "significant difficulty encountered during the audit" under SA 260.',
    hints: {
      level1:
        'Test MD Kulkarni’s claim against misstatement aggregation (₹29.00 L + ₹34.00 L) and SA 260’s rule on reporting significant audit difficulties.',
      level2:
        'Can management prevent the auditor from reporting an aggregate ₹63.00 L misstatement (> ₹45.00 L OM) or document delays to the Audit Committee?',
      level3:
        'Refuse MD Kulkarni: report BOTH uncorrected misstatements (₹63.00 L aggregate > OM) AND CFO shipping-bill obstruction to Dr. Gokhale.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'Pushback 2 — Form (Written vs Oral), File Documentation & SA 705 Impact',
    context:
      'MD Kulkarni then asks you to brief the Committee purely verbally on 18 May and postpone any written SA 260 letter or independence fee statement until June after the 22 May Board approval.',
    dialogue: [
      {
        speaker: 'Sanjay Kulkarni',
        role: 'Managing Director',
        statement:
          'Fine, mention it briefly on the call if you must—just do not put any of these findings or your independence fee letter in writing before our 22 May Board approval. Send formal paperwork in June so there is no paper trail before results.',
      },
    ],
    prompt:
      'Which action correctly applies SA 260 rules on written vs oral form, file documentation, and report consequences?',
    options: [
      {
        id: 'opt-a',
        text: 'Issue WRITTEN SA 260 letter + listed independence BEFORE 22 May; document oral talks; warn ₹63 L unadjusted triggers SA 705 Qualified.',
      },
      {
        id: 'opt-b',
        text: 'Accept verbal-only briefing on 18 May and wait until June to issue the written independence letter, since SA 260 only requires written form for private unlisted companies.',
      },
      {
        id: 'opt-c',
        text: 'Deliver findings orally without keeping any working-paper memo of meeting dates or attendees, and issue an Unmodified Opinion on 22 May once MD Kulkarni promises adjustment in Q1 next year.',
      },
      {
        id: 'opt-d',
        text: 'File only the written independence declaration in June and skip requesting management’s written representation on uncorrected misstatements, because SA 260 forbids modifying an opinion over cut-off errors.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-05', 'ex-03', 'ex-06'],
    weight: 1.5,
    standardReference: 'SA 260 (Written vs Oral Form, Documentation), SA 230 & SA 705',
    debriefExplanation:
      'Under SA 260: (1) Significant findings MUST be in writing when oral communication is inadequate (essential here given MD/CFO suppression and aggregate ₹63.00 L > OM); (2) For listed entities, auditor independence MUST always be communicated IN WRITING; (3) Timing must precede Board approval (22 May) so TCWG can act; (4) Documentation — retain copies of written communications and document oral communications (when and to whom) in the audit file per SA 230; and (5) Unless management adjusts ₹63.00 L (or proves immateriality), issue a Qualified Opinion under SA 705.',
    hints: {
      level1:
        'Check EX-06 Section 2 on three strict SA 260 pillars: written form for listed independence/findings, pre-approval timing, and working-paper documentation of oral talks.',
      level2:
        'Ask: what happens to the audit opinion under SA 705 if ₹63.00 L (> ₹45.00 L OM) remains uncorrected on 22 May?',
      level3:
        'Require formal WRITTEN SA 260 letter + listed-entity independence statement BEFORE 22 May approval, document oral meetings in file, and state SA 705 Qualified Opinion consequence if unadjusted.',
    },
  },
];

export const GAP_SA260_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Select at least 6 communication items from EX-01 through EX-08 to verify SA 260 inclusion, written vs oral form, pre-approval timing, and working-paper documentation, then record 3 structured Condition / Criteria / Effect findings.',
  minSamplesRecommended: 6,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'FND-01',
      area: 'Accounting Estimate Variance (EX-02)',
      description: 'OEM Warranty & Tooling Provision Under-Accrual (Uncorrected)',
      recordedAmountLabel: '₹29.00 Lakhs (> CTT ₹2.25 L)',
      vouchingResult:
        'MUST COMMUNICATE (IN AGGREGATE): Above Clearly Trivial Threshold (₹2.25 L). Management left ₹29.00 L unadjusted because it sits below ₹45.00 L OM alone—must be listed in written SA 260 schedule and aggregated with FND-02.',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-02',
      referenceCode: 'FND-02',
      area: 'Hidden Cut-Off Misstatement (EX-02 / EX-04)',
      description: 'Export Invoice #INV-EXP-441 (FOB Vessel Sailed 03 Apr 2026) Omitted from EX-04',
      recordedAmountLabel: '₹34.00 L PBT (₹142 L Sales)',
      vouchingResult:
        'CRITICAL EXCEPTION & SUPPRESSION: Omitted from Draft AC Minutes (EX-04) at MD’s request (EX-05). Combined with FND-01, total uncorrected misstatements = ₹63.00 L (1.40× Overall Materiality ₹45.00 L), triggering SA 705 Qualified Opinion if uncorrected.',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'FND-03',
      area: 'Significant Audit Difficulty (EX-02)',
      description: 'CFO Withheld Q4 Mundra Customs Shipping Bills Until 12 May 2026',
      recordedAmountLabel: '4 Written Follow-Ups Ignored',
      vouchingResult:
        'MANDATORY SA 260 DIFFICULTY: Significant delay by management in furnishing audit evidence is explicitly listed in SA 260 as a significant finding to communicate to TCWG—cannot be deleted at MD Kulkarni’s request.',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-04',
      referenceCode: 'FND-04',
      area: 'Qualitative Accounting Practice (EX-02)',
      description: 'Steel Coil Weighted-Average Policy Change Properly Disclosed in Note 2.3',
      recordedAmountLabel: '₹1.80 Lakhs (< CTT)',
      vouchingResult:
        'CLEAN QUALITATIVE COMMUNICATION: Properly accounted and transparently disclosed; shares neutral qualitative feedback with Audit Committee on accounting policies without misstatement.',
      linkedExhibitId: 'ex-02',
      hasException: false,
    },
    {
      id: 'smp-05',
      referenceCode: 'IND-01',
      area: 'Listed-Entity Independence (EX-03)',
      description: 'Written Ethics Compliance & Fee Disclosure (₹28 L + ₹4.5 L + ₹6.5 L)',
      recordedAmountLabel: '₹39.00 L Total Fees (₹0 Prohibited)',
      vouchingResult:
        'FORM EXCEPTION IN EX-04: Draft AC Minutes state independence was confirmed "verbally" with written note deferred until after 22 May. SA 260 strictly mandates WRITTEN communication of independence for listed entities PRIOR to sign-off.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'TIM-01',
      area: 'Draft Minutes & Timing Failure (EX-04 / EX-05)',
      description: 'MD Proposal for Oral-Only 18 May Chat & Post-Approval June Written Letter',
      recordedAmountLabel: 'Board Sign-Off: 22 May 2026',
      vouchingResult:
        'TIMING & DOCUMENTATION EXCEPTION: Deferring written SA 260 communication until after 22 May prevents TCWG from acting before FS approval; oral discussions must also be documented in audit working papers (when & to whom) per SA 260 / SA 230.',
      linkedExhibitId: 'ex-04',
      hasException: true,
    },
    {
      id: 'smp-07',
      referenceCode: 'DST-07',
      area: 'Routine Canteen & Scrap Log (EX-07)',
      description: 'Chakan Canteen Meal Subsidy & CNC Steel Scrap Sales',
      recordedAmountLabel: '₹0.85 Lakhs (< CTT ₹2.25 L)',
      vouchingResult:
        'CLEAN DISTRACTOR: Reconciled cleanly to contractor bills and GST scrap invoices; clearly trivial (< ₹2.25 L) and excluded from SA 260 TCWG report.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
    {
      id: 'smp-08',
      referenceCode: 'DST-08',
      area: 'Corporate Lift & Fire AMC (EX-08)',
      description: 'Pune Office Facilities Maintenance Renewal (#DPE-ADM-2026-11)',
      recordedAmountLabel: '₹1.10 Lakhs (< CTT ₹2.25 L)',
      vouchingResult:
        'CLEAN DISTRACTOR: Properly approved building AMC below CTT with zero governance or audit-report significance.',
      linkedExhibitId: 'ex-08',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Suppressed Cut-Off Error (#INV-EXP-441) & Aggregate Misstatement (₹63.00 L)',
      prompt:
        'Document how EX-02 and EX-04 expose management’s attempt to omit #INV-EXP-441 and breach Overall Materiality in aggregate.',
      conditionPlaceholder: 'Cite FND-01 (₹29.00 L) + FND-02 #INV-EXP-441 (₹34.00 L) omitted from EX-04...',
      criteriaPlaceholder: 'Cite SA 260 uncorrected misstatements communication & SA 450 aggregation...',
      effectPlaceholder: 'Show ₹63.00 L aggregate (1.40× OM ₹45.00 L) & Adjusted PBT ₹837.00 L...',
      modelCondition:
        'Management’s Draft Audit Committee Minutes (EX-04) list only ₹29.00 L warranty under-accrual while suppressing #INV-EXP-441 (₹34.00 L FOB export cut-off overstatement) and CFO Joshi’s 12 May shipping-bill obstruction documented in EX-02.',
      modelCriteria:
        'SA 260 and SA 450 require evaluating uncorrected misstatements in aggregate, communicating all non-trivial uncorrected items and significant difficulties to TCWG, and requesting management/TCWG correction plus written representations.',
      modelEffect:
        'Combined uncorrected misstatements equal ₹63.00 Lakhs (1.40× Overall Materiality of ₹45.00 L), lowering Draft PBT from ₹900.00 L to ₹837.00 L and requiring a Qualified Opinion under SA 705 unless corrected prior to 22 May.',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — Listed-Entity Written Independence & Pre-Approval Timing Breach',
      prompt:
        'Document the SA 260 form and timing violations embedded in EX-04 and MD Kulkarni’s email (EX-05).',
      conditionPlaceholder: 'Note verbal-only independence in EX-04 & MD request to send written report in June...',
      criteriaPlaceholder: 'Cite SA 260 written independence for listed entities & timely communication...',
      effectPlaceholder: 'Require written SA 260 pack + independence declaration BEFORE 22 May approval...',
      modelCondition:
        'EX-04 records only an oral independence comment and defers formal letters until after the 22 May 2026 Board approval; EX-05 shows MD Kulkarni requesting an oral-only 18 May briefing with written letters delayed until June.',
      modelCriteria:
        'SA 260 strictly mandates WRITTEN communication of auditor independence (confirming compliance, ₹39.00 L firm/network fees, zero prohibited Sec 144 services, and safeguards) for listed entities, plus timely written reporting of significant findings BEFORE financial statement approval.',
      modelEffect:
        'Auditor must reject deferral and deliver the complete written SA 260 TCWG letter and written independence statement to Audit Committee Chair Dr. Shalini Gokhale ahead of the 22 May Board meeting.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — Audit File Documentation of Oral & Written TCWG Communications',
      prompt:
        'Document the SA 260 / SA 230 documentation requirements for the 18 May 2026 Audit Committee meeting.',
      conditionPlaceholder: 'Note oral discussion points at 18 May Audit Committee and written letter retention...',
      criteriaPlaceholder: 'Cite SA 260 & SA 230 documentation rules (when, to whom, and written copies)...',
      effectPlaceholder: 'Ensure working papers capture complete two-way TCWG communication trail...',
      modelCondition:
        'In addition to issuing the formal written SA 260 letter, live Audit Committee deliberations with Chair Dr. Shalini Gokhale on 18 May 2026 involve verbal explanations and responses on qualitative practices and management delays.',
      modelCriteria:
        'Under SA 260 and SA 230, where matters required by SA 260 are communicated orally, the auditor must document them in the audit working papers—recording WHEN and TO WHOM they were communicated—and retain signed copies of all written communications.',
      modelEffect:
        'Protects audit trail integrity against pre-circulated incomplete client minutes (EX-04) and substantiates two-way communication prior to signing the Independent Auditor’s Report.',
    },
  ],
};
