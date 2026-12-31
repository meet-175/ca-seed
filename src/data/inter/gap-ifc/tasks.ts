import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_IFC_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'testing',
    title: 'CTRL-REV-03 Operating Sample Deviation Rate (%)',
    prompt:
      'Inspect EX-03 (Full-Year Control Exception Log for CTRL-REV-03) and compute the percentage operating deviation rate across all 25 sampled high-value manual entries and credit notes.',
    formatHint: 'Enter percentage up to 2 decimal places without the % sign (e.g., 24.00).',
    unitLabel: '%',
    suffix: '%',
    expectedValue: 24.0,
    tolerance: 0.2,
    weight: 1,
    referenceExhibitIds: ['ex-03'],
    solutionSteps:
      'From EX-03: 15 Q1–Q3 entries + 4 Q4 entries tested clean (= 19 clean), while 6 Q4 entries (CN-811, JV-904, CN-829, JV-918, CN-834, JV-925) bypassed dual CFO approval. Total sampled = 15 + 4 + 6 = 25 items. Deviation Rate = (6 ÷ 25) × 100 = 24.00%.',
    hints: {
      level1: 'Count both the total number of CTRL-REV-03 samples in EX-03 and the number marked BYPASSED.',
      level2: 'Deviation Rate (%) = (Bypassed Exceptions ÷ Total Sampled Items) × 100.',
      level3: '(6 ÷ 25) × 100 = 24.00%.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'Unmitigated Misstatement Exposure from CTRL-REV-03 Operating Failures',
    prompt:
      'Sum the PBT overstatement exposure across all 6 bypassed Q4 entries in EX-03 caused by the active BYPASS_APPROVAL access gap (EX-04).',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 54.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 54.0,
    tolerance: 0.3,
    weight: 1,
    referenceExhibitIds: ['ex-03', 'ex-04', 'ex-06'],
    solutionSteps:
      'From EX-03: CN-811 (₹9.50 L) + JV-904 (₹12.00 L) + CN-829 (₹8.50 L) + JV-918 (₹11.00 L) + CN-834 (₹7.00 L) + JV-925 (₹6.00 L) = ₹54.00 Lakhs total unmitigated misstatement exposure. Because ₹54.00 Lakhs exceeds Overall Materiality of ₹36.00 Lakhs (1.50× OM), the control deficiency escalates to a Material Weakness.',
    hints: {
      level1: 'Add the exposure figures for all six Q4 entries marked BYPASSED (No CFO Sign) in EX-03.',
      level2: 'Sum CN-811 + JV-904 + CN-829 + JV-918 + CN-834 + JV-925.',
      level3: '9.50 + 12.00 + 8.50 + 11.00 + 7.00 + 6.00 = ₹54.00 Lakhs.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Adjusted FY 2025–26 Profit Before Tax (Post-Error Correction)',
    prompt:
      'Using Draft PBT from EX-06 (₹720.00 Lakhs) and the ₹54.00 Lakhs misstatement exposure quantified above, compute Surya Precision Forgings’ Adjusted FY 2025–26 Profit Before Tax once management posts the financial statement correction.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 666.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 666.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-06', 'ex-05', 'ex-03'],
    solutionSteps:
      'Draft PBT (EX-06) = ₹720.00 Lakhs minus total unapproved Q4 PBT overstatements (₹54.00 Lakhs) = ₹666.00 Lakhs Adjusted PBT. Remember: while adjusting ₹54.00 L cures the financial statements, it does NOT make the as-at-31-March Sec 143(3)(i) IFC report Unmodified!',
    hints: {
      level1: 'Deduct the ₹54.00 L misstatement exposure from Draft PBT in EX-06.',
      level2: 'Adjusted PBT = ₹720.00 L − ₹54.00 L.',
      level3: '720.00 − 54.00 = ₹666.00 Lakhs.',
    },
  },
];

export const GAP_IFC_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Mapping IFCoFR Scope & Sec 143(3)(i) Statutory Applicability',
    context:
      'Review Surya Precision Forgings Ltd.’s corporate profile and Risk & Control Matrix (EX-01, EX-06) before commencing walkthroughs.',
    prompt:
      'Which conclusion accurately defines statutory applicability and control scope under Section 143(3)(i)?',
    options: [
      {
        id: 'opt-a',
        text: 'Sec. 143(3)(i) applies (public company); test only the 4 IFCoFR controls (P2P-01, OTC-02, REV-03, PAY-04), excluding operational CTRL-OPS-05.',
      },
      {
        id: 'opt-b',
        text: 'Because Surya Precision is unlisted, it is automatically exempt from Section 143(3)(i) IFC reporting alongside small private companies, limiting audit work solely to CTRL-OPS-05 coolant yield.',
      },
      {
        id: 'opt-c',
        text: 'Section 143(3)(i) requires the statutory auditor to certify operational machine efficiency (CTRL-OPS-05) and employee health camps (EX-08) in Annexure B alongside financial controls.',
      },
      {
        id: 'opt-d',
        text: 'Only automated controls (CTRL-P2P-01 and CTRL-OTC-02) fall within IFCoFR scope; manual/IT-dependent approval controls like CTRL-REV-03 are excluded from Section 143(3)(i).',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-01', 'ex-06', 'ex-07'],
    weight: 1,
    standardReference: 'Sec 143(3)(i) Companies Act, 2013 & ICAI Guidance Note on IFCoFR',
    debriefExplanation:
      'Under Section 143(3)(i) and the MCA exemption notification, an unlisted public company with ₹210 Cr turnover and ₹42 Cr bank borrowings MUST be reported on for IFCoFR. Statutory IFCoFR scope covers controls preventing or detecting material financial statement misstatements (P2P-01, OTC-02, REV-03, PAY-04), excluding pure shop-floor operational KPIs (CTRL-OPS-05).',
    hints: {
      level1:
        'Check EX-01’s entity status (unlisted PUBLIC company, ₹210 Cr turnover) and check the IFCoFR Scope column.',
      level2:
        'Private-company Sec 143(3)(i) exemptions do not exempt a ₹210 Cr public company; pure operational efficiency KPIs like CTRL-OPS-05 sit outside IFCoFR.',
      level3:
        'Choose the option confirming Sec 143(3)(i) applies to this public company and scoping IN P2P-01, OTC-02, REV-03, PAY-04 while scoping OUT CTRL-OPS-05.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Design Effectiveness vs Operating Breakdown in CTRL-REV-03',
    context:
      'You verified design walkthroughs (EX-02), full-year exception samples (EX-03), and ERP access logs (EX-04).',
    prompt:
      'What decisive IFC finding emerges when EX-02 is tested against EX-03 and EX-04?',
    options: [
      {
        id: 'opt-a',
        text: 'Sound design (#CN-402, EX-02) but FAILED Q4 operating effectiveness (6/25 = 24%; ₹54 L > ₹36 L OM) due to BYPASS_APPROVAL (EX-04)—a Material Weakness.',
      },
      {
        id: 'opt-b',
        text: 'Because the November 2025 walkthrough (#CN-402 in EX-02) confirmed dual approval worked as intended, CTRL-REV-03 is both design and operating effective across the whole year regardless of Q4 access overrides.',
      },
      {
        id: 'opt-c',
        text: 'CTRL-REV-03 suffers purely from bad design because automated three-way match (CTRL-P2P-01) failed on 6 vendor invoices, whereas Q4 manual credit notes had zero errors.',
      },
      {
        id: 'opt-d',
        text: 'Since each of the 6 bypassed entries (₹6.00 L to ₹12.00 L) sits below ₹36.00 L Overall Materiality individually, a 24.00% sample deviation rate requires zero IFC escalation.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
    weight: 1.5,
    standardReference: 'ICAI Guidance Note on Audit of IFCoFR — Design vs Operating Testing',
    debriefExplanation:
      'This is the core IFC lesson: passing a single walkthrough (EX-02 #CN-402) ONLY tests whether a control is properly designed and implemented at a point in time. Operating effectiveness requires testing whether the control operated consistently throughout the period. EX-03 proves a 24.00% failure rate (6/25 Q4 items = ₹54.00 L > ₹36.00 L OM) caused by the active BYPASS_APPROVAL SoD override (EX-04)—a clear Material Weakness.',
    hints: {
      level1:
        'Compare November’s walkthrough outcome (#CN-402 in EX-02) against Q4 sample testing (EX-03) and the BYPASS_APPROVAL role log (EX-04).',
      level2:
        'A control can pass Design Effectiveness yet fail Operating Effectiveness—and check ₹54.00 L combined exposure against ₹36.00 L OM.',
      level3:
        'Select the option concluding SOUND DESIGN (EX-02) + FAILED OPERATING EFFECTIVENESS (EX-03 6/25 = 24%, ₹54 L > OM via EX-04 BYPASS_APPROVAL) = Material Weakness.',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'Pushback 1 — CFO Claims Monthly Bank Reconciliations Compensate for CTRL-REV-03',
    context:
      'In EX-05, CFO Rameshwar Kulkarni argues that 12/12 clean monthly bank reconciliations compensate for bypassed dual approvals on CTRL-REV-03, eliminating any Material Weakness.',
    dialogue: [
      {
        speaker: 'Rameshwar Kulkarni',
        role: 'Chief Financial Officer',
        statement:
          'Sure, u.deshpande had BYPASS_APPROVAL active for 76 days in Q4, but every single Deccan Commercial Bank and National Industrial Bank bank reconciliation was signed off monthly with zero unreconciled cheques! Doesn’t bank reconciliation act as a compensating control eliminating the CTRL-REV-03 deficiency?',
      },
      {
        speaker: 'Prof. Madhuri Joshi',
        role: 'Audit Committee Chair',
        statement:
          'Please clarify for the Board whether bank reconciliations actually catch unapproved credit notes, CWIP journal entries, or reversed scrap provisions.',
      },
    ],
    prompt:
      'How should the engagement team respond to CFO Kulkarni’s compensating-control claim?',
    options: [
      {
        id: 'opt-a',
        text: 'Reject: compensating controls must cover the same assertions; bank recs check cash only and miss non-cash accruals, CWIP (JV-904), or omitted credit notes (CN-829).',
      },
      {
        id: 'opt-b',
        text: 'Accept monthly bank reconciliations as a full compensating control because cash eventually settles every company asset, revenue accrual, and liability over subsequent years.',
      },
      {
        id: 'opt-c',
        text: 'Downgrade CTRL-REV-03 to "no deficiency" provided CFO Kulkarni retroactively co-signs printouts of CN-811 through JV-925 during the April 2026 audit fieldwork phase.',
      },
      {
        id: 'opt-d',
        text: 'Treat CTRL-PAY-04 payroll reconciliation as an additional compensating control for dealer volume rebate credit notes and tooling capitalisations in the general ledger.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-05', 'ex-03', 'ex-06'],
    weight: 1.5,
    standardReference: 'ICAI Guidance Note on IFCoFR — Evaluating Compensating Controls',
    debriefExplanation:
      'Under IFC auditing principles, a compensating control only mitigates a deficiency if it prevents or detects a material misstatement of the SAME assertion with sufficient precision. Monthly bank reconciliations only match bank statement cash flows against cash ledgers; they cannot detect unapproved non-cash journal adjustments (JV-904, JV-918, JV-925) or missing credit notes (CN-811, CN-829, CN-834).',
    hints: {
      level1:
        'Test whether reconciling a bank statement catches a non-cash journal entry moving die maintenance to CWIP (JV-904) or omitting a rebate credit note (CN-829).',
      level2:
        'A compensating control must target the same assertion and precision—bank recs only verify cash clearing.',
      level3:
        'Reject the claim because bank reconciliations verify cash clearing only and cannot detect non-cash JVs or omitted credit notes.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'Pushback 2 — Does Late FS Adjustment Clean the Sec 143(3)(i) IFC Opinion?',
    context:
      'CFO Kulkarni offers to post the ₹54.00 Lakh adjustment in final FY 2025–26 accounts today (bringing PBT to ₹666.00 L) and insists that clean final financial statements mandate an Unmodified Sec 143(3)(i) IFC opinion.',
    dialogue: [
      {
        speaker: 'Rameshwar Kulkarni',
        role: 'Chief Financial Officer',
        statement:
          'Fine—I will pass the ₹54.00 Lakh journal adjustment right now so Adjusted PBT is ₹666.00 Lakhs and the financial statements have zero misstatement! Since the accounts are clean, you have to give us an Unmodified IFC report under Sec 143(3)(i), correct?',
      },
    ],
    prompt:
      'What is the mandatory Section 143(3)(i) IFC reporting conclusion even after management adjusts the ₹54.00 Lakhs in the financial statements?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse: adjusting ₹54 L enables clean FS (SA 700), but Sec. 143(3)(i) covers IFCoFR at 31 Mar—issue Modified (Qualified/Adverse) IFC Opinion in Annexure B.',
      },
      {
        id: 'opt-b',
        text: 'Issue an Unmodified Sec 143(3)(i) IFC opinion once the ₹54.00 Lakh adjusting voucher is posted in April 2026, because audit detection and late correction prove the client’s controls worked effectively.',
      },
      {
        id: 'opt-c',
        text: 'Issue an Adverse Opinion on the Financial Statements even after management corrects all ₹54.00 Lakhs, while keeping the Sec 143(3)(i) IFC report completely Unmodified.',
      },
      {
        id: 'opt-d',
        text: 'Omit Annexure B (Sec 143(3)(i)) entirely from the FY 2025–26 audit report and place CTRL-REV-03 solely in an Emphasis of Matter paragraph inside the main SA 700 report.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-05', 'ex-06', 'ex-03'],
    weight: 1.5,
    standardReference: 'Sec 143(3)(i), SA 700 & ICAI Guidance Note on Audit of IFCoFR',
    debriefExplanation:
      'Crucial exam principle under Sec 143(3)(i): the financial statement audit opinion (True & Fair view) and the IFC opinion (whether adequate IFCoFR were operating effectively as at 31 March 2026) are INDEPENDENT opinions. Booking auditor-identified adjustments in April 2026 fixes the financial statements (enabling a clean SA 700 FS opinion), NOT the internal control environment that failed to operate effectively on 31 March 2026—in fact, the auditor catching ₹54.00 L proves the client’s controls failed! Therefore, express a Modified (Qualified or Adverse) IFC Opinion separately.',
    hints: {
      level1:
        'Can a post-year-end adjustment requested by the external auditor prove that the company’s own internal controls operated effectively as at 31 March 2026?',
      level2:
        'Separate the two opinions: SA 700 FS opinion (clean once adjusted) vs Sec 143(3)(i) IFC opinion as at 31 March 2026 (Material Weakness remains!).',
      level3:
        'Choose the option giving an Unmodified FS opinion once adjusted, BUT expressing a Modified (Qualified/Adverse) Sec 143(3)(i) IFC Opinion separately for the 31 March Material Weakness.',
    },
  },
];

export const GAP_IFC_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Select at least 6 control, walkthrough, exception-log, and access items (EX-01 through EX-08) to separate Design vs Operating effectiveness, diagnose the CTRL-REV-03 breakdown, and document 3 Condition / Criteria / Effect findings.',
  minSamplesRecommended: 6,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'CTRL-P2P-01',
      area: 'Automated 3-Way Match (EX-01 / EX-03)',
      description: 'Purchases & Payables PO-GRN-Invoice Match (> ₹0.50 L)',
      recordedAmountLabel: '0 / 25 Exceptions',
      vouchingResult:
        'DESIGN & OPERATING EFFECTIVE: Passed Nov walkthrough (#PO-4418, EX-02) AND tested 0/25 exceptions at year-end (EX-03); ap.clerk01 lacks override rights (EX-04). Clean IFCoFR control.',
      linkedExhibitId: 'ex-01',
      hasException: false,
    },
    {
      id: 'smp-02',
      referenceCode: 'CTRL-OTC-02',
      area: 'Dispatch Cut-Off Period Lock (EX-01 / EX-03)',
      description: 'WMS E-Way Bill Timestamp Locking ERP Billing Period',
      recordedAmountLabel: '0 / 25 Exceptions',
      vouchingResult:
        'DESIGN & OPERATING EFFECTIVE: Walkthrough (#DIS-1904, EX-02) and 25 year-end samples (EX-03) verified cleanly with intact OTC_BILL_AUTO lock (EX-04). Clean IFCoFR control.',
      linkedExhibitId: 'ex-01',
      hasException: false,
    },
    {
      id: 'smp-03',
      referenceCode: 'REV-WALK-CN402',
      area: 'Design Walkthrough — CTRL-REV-03 (EX-02)',
      description: 'Nov 2025 Credit Note #CN-402 Dual Controller + CFO Workflow Trace',
      recordedAmountLabel: '₹6.20 Lakhs (Passed Design)',
      vouchingResult:
        'DESIGN SOUND AT WALKTHROUGH: EX-02 proves CTRL-REV-03 was properly designed and implemented in Nov 2025 (u.deshpande parked -> CFO approved). However, single-item walkthroughs NEVER prove full-year operating effectiveness!',
      linkedExhibitId: 'ex-02',
      hasException: false,
    },
    {
      id: 'smp-04',
      referenceCode: 'REV-Q4-FAIL',
      area: 'Operating Breakdown — CTRL-REV-03 (EX-03)',
      description: '6 Q4 Bypassed Manual JVs & Credit Notes (CN-811 through JV-925)',
      recordedAmountLabel: '6 / 25 (24%) · ₹54.00 L',
      vouchingResult:
        'MATERIAL WEAKNESS (HIDDEN TWIST): Despite clean Nov design walkthrough, 6 of 25 sampled ≥ ₹5.00 L Q4 items bypassed CFO approval (24.00% deviation rate), creating ₹54.00 L PBT overstatement (> ₹36.00 L OM).',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-05',
      referenceCode: 'ITGC-BYPASS',
      area: 'ERP Role Access Log (EX-04)',
      description: 'Emergency Role "BYPASS_APPROVAL" Assigned to u.deshpande (15 Jan–31 Mar)',
      recordedAmountLabel: '76 Days Unrevoked',
      vouchingResult:
        'ROOT-CAUSE ITGC & SoD FAILURE: CFO Kulkarni granted u.deshpande self-approval override privilege on 15 Jan 2026 and never revoked it—directly breaking CTRL-REV-03 operating effectiveness during Q4.',
      linkedExhibitId: 'ex-04',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'COMP-BANKREC',
      area: 'CFO Compensating Control Claim (EX-05)',
      description: 'Monthly Deccan Commercial Bank/National Industrial Bank Bank Reconciliations Tested as Substitute for CTRL-REV-03',
      recordedAmountLabel: '12 / 12 Clean Bank Recs',
      vouchingResult:
        'DOES NOT COMPENSATE: Bank reconciliations match cash clearing only; they completely miss non-cash CWIP reclasses (JV-904 ₹12 L), scrap reserve reversals (JV-918 ₹11 L), and unbooked rebate credit notes (CN-829 ₹8.5 L).',
      linkedExhibitId: 'ex-05',
      hasException: true,
    },
    {
      id: 'smp-07',
      referenceCode: 'CTRL-PAY-04',
      area: 'Payroll Master-to-Bank Rec (EX-01 / EX-03)',
      description: 'Monthly HR-to-NEFT Payroll Reconciliation',
      recordedAmountLabel: '0 / 12 Exceptions',
      vouchingResult:
        'DESIGN & OPERATING EFFECTIVE: 12/12 monthly payroll reconciliations verified cleanly with dual HR and Finance signatures.',
      linkedExhibitId: 'ex-02',
      hasException: false,
    },
    {
      id: 'smp-08',
      referenceCode: 'OUT-OF-SCOPE',
      area: 'Non-IFCoFR & Trivial Items (EX-07 / EX-08)',
      description: 'Shop-Floor CNC Coolant KPI (CTRL-OPS-05) & Employee Health Camp (₹0.90 L)',
      recordedAmountLabel: 'Out of Sec 143(3)(i) Scope',
      vouchingResult:
        'CLEAN OUT-OF-SCOPE DISTRACTORS: Operational CNC yield KPIs and below-CTT health/fire-drill costs sit outside Section 143(3)(i) ICFR reporting.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — IFCoFR Scope & Good Design Verification (EX-01 & EX-02)',
      prompt:
        'Document Sec 143(3)(i) scoping and why CTRL-REV-03 passed Design Effectiveness during November walkthroughs.',
      conditionPlaceholder: 'Identify 4 in-scope IFCoFR controls (excl. CTRL-OPS-05) & #CN-402 design walkthrough...',
      criteriaPlaceholder: 'Cite Sec 143(3)(i) applicability & difference between Design and Operation...',
      effectPlaceholder: 'Confirm good design alone cannot justify an Unmodified IFC report without operating tests...',
      modelCondition:
        'Surya Precision Forgings (unlisted public company, ₹21,000 L turnover) has 4 in-scope IFCoFR controls (excluding operational CTRL-OPS-05). Nov 2025 walkthrough #CN-402 (EX-02) confirmed CTRL-REV-03’s dual approval workflow was properly designed.',
      modelCriteria:
        'Under Sec 143(3)(i) and ICAI Guidance Note on IFCoFR, the auditor must test BOTH design effectiveness AND full-period operating effectiveness across in-scope financial reporting controls.',
      modelEffect:
        'Design confirmation in November did not prevent Q4 control override, requiring full-year sample testing across all 25 high-value entries.',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — Hidden Operating Failure in CTRL-REV-03 & BYPASS_APPROVAL Root Cause',
      prompt:
        'Quantify the Q4 operating failure across EX-03 (25 samples) and link it to the ITGC privilege grant in EX-04.',
      conditionPlaceholder: 'State 6/25 failed samples (24.00%), ₹54.00 L exposure, and BYPASS_APPROVAL role...',
      criteriaPlaceholder: 'Cite Material Weakness criteria (> ₹36.00 L OM) & SoD / ITGC standards...',
      effectPlaceholder: 'Conclude a Material Weakness existed in CTRL-REV-03 as at 31 March 2026...',
      modelCondition:
        'Operating tests of 25 CTRL-REV-03 items (EX-03) uncovered 6 Q4 failures (24.00% deviation: CN-811, JV-904, CN-829, JV-918, CN-834, JV-925) totalling ₹54.00 L PBT overstatement because CFO Kulkarni left BYPASS_APPROVAL active on u.deshpande for 76 days (EX-04).',
      modelCriteria:
        'A control deficiency or combination of deficiencies with a reasonable possibility of failing to prevent or detect a material misstatement (> ₹36.00 L OM) constitutes a Material Weakness.',
      modelEffect:
        'Establishes an unmitigated ₹54.00 L (1.50× OM) Material Weakness in manual JV and credit-note review controls as at 31 March 2026.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — Failure of Compensating Control & Independent Sec 143(3)(i) Opinion',
      prompt:
        'Refute CFO Kulkarni’s bank-rec and late-FS-adjustment arguments and state the resulting Annexure B IFC opinion.',
      conditionPlaceholder: 'Evaluate 12/12 bank recs (EX-05) and ₹54.00 L FS adjustment (Adjusted PBT ₹666 L)...',
      criteriaPlaceholder: 'Cite compensating-control precision rule & dual-opinion separation...',
      effectPlaceholder: 'Require Modified (Qualified/Adverse) Sec 143(3)(i) IFC Opinion separately from FS opinion...',
      modelCondition:
        'CFO Kulkarni argues clean monthly bank reconciliations compensate for CTRL-REV-03 and that adjusting ₹54.00 L in the final FS (Adjusted PBT ₹666.00 L) cleans the IFC report.',
      modelCriteria:
        'Bank reconciliations verify cash clearing only and never detect non-cash JVs/omitted credit notes; further, Sec 143(3)(i) opines on IFCoFR operating effectiveness AS AT 31 March 2026 independently of auditor-triggered FS adjustments.',
      modelEffect:
        'While final adjusted FS may carry a clean SA 700 opinion, Annexure B under Sec 143(3)(i) MUST express a Modified (Qualified or Adverse) IFC Opinion citing the CTRL-REV-03 Material Weakness.',
    },
  ],
};
