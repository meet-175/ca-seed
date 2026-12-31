import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_SA240_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'testing',
    title: 'Total PBT Overstatement from Fraudulent Closing Journal Entries',
    prompt:
      'Filter EX-01 (March 2026 Journal Entry Extract) and cross-check EX-03, EX-05, and EX-06 to compute the total Profit Before Tax (PBT) overstatement caused by unsupported top-side closing journal entries (exclude the two Balance Sheet vendor advance payouts).',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 143.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 143.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-03', 'ex-05', 'ex-06'],
    solutionSteps:
      'Sum the six unsupported P&L-inflating entries in EX-01: JE-895 Prepaid Logistics Retainer (₹30.00 L) + JE-898 Unbilled Rebate Income (₹25.00 L) + JE-902 Damaged Stock Provision Reversal (₹15.00 L) + JE-904 Midnight Unbilled Distributor Revenue (₹45.00 L) + JE-906 Repair-to-CWIP Reclass (₹10.00 L) + JE-909 Late-Night Incentive Income (₹18.00 L) = ₹143.00 Lakhs. Note: JE-901 (₹12.50 L) and JE-912 (₹16.00 L) are Dr. Vendor Advances / Cr. Bank (Balance Sheet asset misappropriation, not immediate PBT inflation).',
    hints: {
      level1:
        'Isolate only the entries in EX-01 that artificially increase revenue or reduce expenses (+PBT), leaving out the two bank-to-vendor-advance entries.',
      level2:
        'Add the six manual top-side P&L entries: JE-895, JE-898, JE-902, JE-904, JE-906, and JE-909.',
      level3: '30.00 + 25.00 + 15.00 + 45.00 + 10.00 + 18.00 = ₹143.00 Lakhs.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'Adjusted FY 2025–26 Profit Before Tax (Bonus Cliff Test)',
    prompt:
      'Using Draft PBT from EX-03 (₹640.00 Lakhs) and the total PBT overstatement calculated above, determine VayuMart’s Adjusted FY 2025–26 Profit Before Tax after reversing all unsupported top-side entries.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 497.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 497.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-03', 'ex-01'],
    solutionSteps:
      'Draft PBT (EX-03) = ₹640.00 Lakhs minus total PBT overstatement of ₹143.00 Lakhs = ₹497.00 Lakhs Adjusted PBT. This drops earnings ₹103.00 Lakhs below the Board’s ₹600.00 Lakhs executive bonus cliff—confirming the whistleblower’s statement in EX-04 that actual trading profit was around ₹500 Lakhs and eliminating the ₹27.00 Lakhs combined MD/FM bonus payout.',
    hints: {
      level1:
        'Start with Draft PBT in EX-03 Section 1 and deduct the total PBT inflation from EX-01.',
      level2: 'Adjusted PBT = Draft PBT (₹640.00 L) − Fraudulent PBT Overstatement.',
      level3: '640.00 − 143.00 = ₹497.00 Lakhs (below the ₹600.00 L bonus trigger).',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Total Unauthorized / Related-Party Vendor Advance Payouts',
    prompt:
      'Cross-check EX-01 (March Journal Entries) with EX-02 (Vendor Master & Bank Exception Schedule) to calculate the total cash siphoned via unauthorized round-sum vendor advances in March 2026.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 28.50).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 28.5,
    tolerance: 0.1,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-02', 'ex-06'],
    solutionSteps:
      'From EX-01 and EX-02: JE-901 to VND-412 Vega Logistics Hub (₹12.50 Lakhs, matching FM spouse’s bank account/mobile) + JE-912 to VND-419 Apex Cold Packaging (₹16.00 Lakhs, onboarded without GSTIN/PAN/KYC) = ₹28.50 Lakhs total unauthorized vendor advances.',
    hints: {
      level1:
        'Check EX-02 for vendors flagged with shared identifiers or missing KYC, then match their March advance payouts in EX-01.',
      level2: 'Add the round-sum vendor advance entries JE-901 (VND-412) and JE-912 (VND-419).',
      level3: '12.50 + 16.00 = ₹28.50 Lakhs.',
    },
  },
];

export const GAP_SA240_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Identifying SA 240 Fraud Risk Factors & Presumed Fraud Risks',
    context:
      'You have reviewed the Executive Bonus Scheme & Draft P&L (EX-03), Anonymous Whistleblower Email (EX-04), and ERP Access Memo (EX-06) during engagement planning.',
    prompt:
      'Under SA 240, which risk assessment accurately captures VayuMart’s presumed fraud risks and fraud triangle drivers for FY 2025–26?',
    options: [
      {
        id: 'opt-a',
        text: 'Treat revenue recognition & management override as SA 240 presumed fraud risks, driven by ₹600 L bonus cliff pressure & Super-Controller ERP / KYC bypass opportunity.',
      },
      {
        id: 'opt-b',
        text: 'Rebut both SA 240 presumed fraud risks because VayuMart is a private unlisted distributor, and rely primarily on analytical ratios over full-year gross margin while testing only weekday entries above ₹50.00 Lakhs.',
      },
      {
        id: 'opt-c',
        text: 'Focus exclusively on physical inventory count theft at the Chakan cold warehouse since anonymous emails are unverified and executive bonus plans are routine board incentives.',
      },
      {
        id: 'opt-d',
        text: 'Accept management’s draft P&L as low fraud risk once Overall Materiality is set at ₹32.00 Lakhs, because individual entries below ₹32.00 Lakhs cannot indicate material fraud under SA 240.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-03', 'ex-04', 'ex-06'],
    weight: 1,
    standardReference: 'SA 240 (Fraud Risk Factors, Presumed Revenue & Override Risks)',
    debriefExplanation:
      'SA 240 mandates two key presumptions in every audit: (1) a presumed risk of fraud in revenue recognition (here heightening cutoff/unbilled accruals like JE-904 and JE-909), and (2) an inherent, non-rebuttable risk of management override of controls (requiring journal entry testing regardless of entity size). The ₹600.00 L bonus cliff (EX-03) creates acute incentive/pressure, while Super-Controller ERP access and KYC overrides (EX-06) create opportunity.',
    hints: {
      level1:
        'Recall the two mandatory risk areas SA 240 requires the auditor to address on every engagement, regardless of whether the company is listed or unlisted.',
      level2:
        'Connect the ₹600.00 L PBT bonus cliff (EX-03) with SA 240’s presumed risk in revenue recognition and the non-rebuttable risk of management override of controls.',
      level3:
        'Select the option addressing both presumed fraud risks (revenue recognition + management override) alongside the bonus cliff pressure and Super-Controller override opportunity.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Uncovering the Cross-Exhibit Hidden Override (JE-904 & Combined Impact)',
    context:
      'In Testing, you filtered EX-01 (March Journal Entries) by weekend, round-sum, and user ID, and compared it with EX-05 (Inquiry Notes & HR Leave Log) and EX-06 (ERP VPN Log).',
    prompt:
      'What decisive fraud proof emerges when EX-01 is read together with EX-05, and why is it material?',
    options: [
      {
        id: 'opt-a',
        text: 'JE-904 (₹45 L, Sun 29 Mar 00:14) used FM Deshpande’s ID while EX-05 shows Goa leave (26–31 Mar) & denied access—alone >₹32 L OM inside ₹143 L PBT inflation.',
      },
      {
        id: 'opt-b',
        text: 'EX-01 shows JE-881 (₹14.25 L freight) posted on 05 March by Priya Nair without GRNs, proving the primary misstatement sits in Sahyadri Transport diesel bills rather than closing revenue accruals.',
      },
      {
        id: 'opt-c',
        text: 'EX-05 proves that GL Accountant Amit Joshi posted JE-904 using Priya Nair’s workstation on Sunday morning, meaning Rohan Deshpande’s credential log was an automated system batch rollover.',
      },
      {
        id: 'opt-d',
        text: 'Because JE-904 occurred after working hours on a Sunday, it represents a routine timing cut-off error that automatically reverses on 01 April without affecting FY 2025–26 audit materiality.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-01', 'ex-05', 'ex-06', 'ex-03'],
    weight: 1.5,
    standardReference: 'SA 240 (Journal Entry Testing, Contradictory Evidence & Professional Scepticism)',
    debriefExplanation:
      'Cross-referencing EX-01 with EX-05 is the crux of the investigation: JE-904 (₹45.00 L, > ₹32.00 L OM) was posted at 00:14 IST on Sunday 29 March 2026 under r.deshpande while Deshpande had zero Pune biometric punches and was on approved Goa leave (26–31 March), directly contradicting his inquiry statement in EX-05 (and corroborated by Goa VPN session #VPN-8812 in EX-06). Combined with five other top-side entries, PBT is overstated by ₹143.00 L.',
    hints: {
      level1:
        'Look at Sunday 29 March 00:14 IST in EX-01 and check what EX-05 says about where that user was between 26 and 31 March.',
      level2:
        'Compare JE-904 (₹45.00 L) against Overall Materiality (₹32.00 L) and against FM Rohan Deshpande’s denial in EX-05 Item 2.',
      level3:
        'Choose the option linking JE-904 in EX-01 (Sunday 29 Mar 00:14, ₹45.00 L) with EX-05’s approved Goa leave log and Deshpande’s false denial.',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'Pushback 1 — MD’s Request to Let Suspected Finance Manager “Fix” Ledgers Privately',
    context:
      'When briefed on the anomalous March entries and vendor advances, Managing Director Vikram Bhosale (who stands to earn an ₹18.00 L bonus at ≥ ₹600.00 L PBT) intervenes to stop formal escalation.',
    dialogue: [
      {
        speaker: 'Vikram Bhosale',
        role: 'Managing Director',
        statement:
          'Hold on before sending anything to the Audit Committee! Rohan has been my Finance Manager for six years. Let me quietly hand him your list of eight entries tonight so he can pass reversal vouchers and sort out Vega Logistics before Monday—no need to embarrass anyone with formal fraud filings.',
      },
      {
        speaker: 'Engagement Partner Arvind Nair',
        role: 'Engagement Partner',
        statement:
          'Remember who holds the ₹18.00 Lakh MD bonus interest at ₹600.00 Lakhs PBT and who is implicated in JE-904 and VND-412. What is our mandatory SA 240 protocol here?',
      },
    ],
    prompt:
      'How must the audit team respond to MD Bhosale’s proposal to delegate remediation quietly to FM Rohan Deshpande?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse: under SA 240, never tip off or delegate to an implicated FM (₹600 L bonus pressure); preserve evidence, escalate to TCWG (Audit Committee), and expand testing.',
      },
      {
        id: 'opt-b',
        text: 'Accept MD Bhosale’s offer if Rohan Deshpande signs a written representation promising to reverse ₹143.00 Lakhs next quarter and refund ₹28.50 Lakhs from his variable bonus.',
      },
      {
        id: 'opt-c',
        text: 'Give Rohan Deshpande 48 hours to produce back-dated warehouse dispatch notes for JE-904 and KYC forms for VND-412/VND-419 so the audit opinion can remain Unmodified without TCWG escalation.',
      },
      {
        id: 'opt-d',
        text: 'Discuss only the two vendor advances with the Audit Committee while allowing MD Bhosale and Deshpande to settle the revenue accruals privately since accruals are management estimates.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-05', 'ex-03', 'ex-06'],
    weight: 1.5,
    standardReference: 'SA 240 (Communication with Management & TCWG; Preserving Integrity of Evidence)',
    debriefExplanation:
      'Under SA 240, when the auditor identifies fraud or suspected fraud involving management or employees with significant roles in internal control—especially where senior management’s own integrity or bonus pressure is implicated—the auditor must NOT discuss findings with or delegate remediation to the suspected party (which enables destruction/fabrication of evidence). Communicate promptly to the appropriate independent level of TCWG (Audit Committee Chair Anjali Gokhale) and evaluate continuation/modified reporting.',
    hints: {
      level1:
        'What happens to audit evidence and legal integrity if you hand a fraud investigation file back to the very person who posted midnight overrides?',
      level2:
        'Check both conflicts of interest: Rohan Deshpande posted JE-904/approved VND-412, and MD Bhosale receives ₹18.00 L if PBT stays ≥ ₹600.00 L.',
      level3:
        'Refuse to tip off or delegate to the Finance Manager; preserve evidence and escalate directly to independent TCWG (Audit Committee).',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'Pushback 2 — Statutory Escalation: TCWG, Sec 143(12) / Rule 13 & CARO 2020',
    context:
      'Audit Committee Chair Anjali Gokhale (Independent Director) convenes an urgent call asking whether Section 143(12) / Form ADT-4 Central Government reporting applies or whether internal Audit Committee notification is enough.',
    dialogue: [
      {
        speaker: 'Anjali Gokhale',
        role: 'Independent Director & Audit Committee Chair',
        statement:
          'We will suspend Rohan immediately and commission a forensic review. Wait—single entry JE-904 is ₹45.00 Lakhs and the vendor payouts are ₹28.50 Lakhs, each individually below ₹1 Crore. Does Section 143(12) stop at reporting to us on the Board, or do we face Central Government and CARO reporting too?',
      },
    ],
    prompt:
      'Which reporting path accurately applies SA 240, Section 143(12) read with Rule 13, and CARO 2020 Clause 3(xi)?',
    options: [
      {
        id: 'opt-a',
        text: 'Report to Board/AC (2d, Rule 13); ₹171.50 L scheme (≥₹1 Cr) triggers Sec. 143(12) ADT-4 (45d reply + 15d); assess CARO 2020 Cl. 3(xi) & SA 705.',
      },
      {
        id: 'opt-b',
        text: 'Skip both Board timelines and Form ADT-4 entirely because every single journal entry in EX-01 is ₹45.00 Lakhs or less, and Section 143(12) excludes financial statement manipulation even when orchestrated by the Finance Manager.',
      },
      {
        id: 'opt-c',
        text: 'File Form ADT-4 directly with the Ministry of Corporate Affairs today without notifying the Audit Committee or seeking the Board’s 45-day reply, because Central Government filings require zero prior Board communication.',
      },
      {
        id: 'opt-d',
        text: 'Wait until the September 2026 Annual General Meeting to mention the suspected fraud verbally to shareholders, as CARO 2020 applies only to listed public companies and never to private distributors.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-06', 'ex-01', 'ex-02'],
    weight: 1.5,
    standardReference: 'SA 240, Sec 143(12) & Rule 13, CARO 2020 Cl. 3(xi)',
    debriefExplanation:
      'Under Section 143(12) read with Rule 13 of the Companies (Audit and Auditors) Rules, 2014, fraud involving ₹1 Crore or above triggers: (1) report to Board/Audit Committee within 2 days seeking reply within 45 days, and (2) forward report + reply (or non-receipt) in Form ADT-4 to the Central Government within 15 days. Where multiple linked entries form one orchestrated scheme totalling ₹171.50 L (≥ ₹1 Cr), partner/legal counsel should evaluate Central Govt reporting; even if treated per-transaction (< ₹1 Cr), 2-day Board/AC reporting, Board’s Report disclosure, and CARO 2020 Clause 3(xi) fraud reporting remain mandatory, alongside SA 705 opinion modification if FS remain misstated.',
    hints: {
      level1:
        'Check EX-06 Section 3 carefully: what is the ₹1 Crore threshold under Sec 143(12)/Rule 13, and what are the 2-day / 45-day / 15-day steps?',
      level2:
        'Contrast individual entry size (JE-904 = ₹45.00 L) against total orchestrated fraud exposure (₹143.00 L + ₹28.50 L = ₹171.50 L ≥ ₹1 Cr) and remember CARO 2020 Clause 3(xi).',
      level3:
        'Select the option enforcing 2-day Board/AC reporting, 45-day reply + 15-day Form ADT-4 evaluation for the ≥ ₹1 Cr scheme, CARO 2020 Clause 3(xi), and SA 705 impact.',
    },
  },
];

export const GAP_SA240_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Filter EX-01 (Day Type, Posted By, Round Sum), cross-check EX-02 and EX-05, and select at least 8 suspicious March 2026 journal entries to inspect vouching evidence, then complete the 3 Condition / Criteria / Effect workpapers.',
  minSamplesRecommended: 8,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'JE-881',
      area: 'Routine Weekday Freight',
      description: '05 Mar 11:15 · Priya Nair (AP) · Sahyadri Transport Bills #ST-412..419',
      recordedAmountLabel: '₹14.25 Lakhs (Exact)',
      vouchingResult:
        'CLEAN: Weekday normal-hours entry matched to verified carrier VND-108 (EX-02), FASTag logs, signed LRs/GRNs, and EX-07 corridor schedule (₹14.25 L exact). Zero exception.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
    {
      id: 'smp-02',
      referenceCode: 'JE-884',
      area: 'Routine Monthly Payroll',
      description: '12 Mar 15:40 · Amit Joshi (GL) · March 142-Staff Payroll Run',
      recordedAmountLabel: '₹22.60 Lakhs (Exact)',
      vouchingResult:
        'CLEAN: Standard weekday automated payroll batch matching HR master attendance and PF challan computations. Zero exception.',
      linkedExhibitId: 'ex-01',
      hasException: false,
    },
    {
      id: 'smp-03',
      referenceCode: 'JE-888',
      area: 'Routine Dairy Procurement',
      description: '18 Mar 16:05 · Priya Nair (AP) · Indrayani Dairy Co-op Batch',
      recordedAmountLabel: '₹11.40 Lakhs (Exact)',
      vouchingResult:
        'CLEAN: Verified cooperative supplier VND-214 (EX-02) with matched GSTR-2B invoices and cold-room weighbridge slips. Zero exception.',
      linkedExhibitId: 'ex-02',
      hasException: false,
    },
    {
      id: 'smp-04',
      referenceCode: 'JE-895',
      area: 'Weekend Cost Deferral (FM)',
      description: 'Sat 21 Mar 19:30 · Rohan Deshpande (FM) · Prepaid Logistics Retainer',
      recordedAmountLabel: '₹30.00 Lakhs (Round Sum)',
      vouchingResult:
        'EXCEPTION (+₹30.00 L PBT): Posted Saturday night without supporting supplier retainer contract or invoice; improperly defers incurred March freight onto Balance Sheet.',
      linkedExhibitId: 'ex-01',
      hasException: true,
    },
    {
      id: 'smp-05',
      referenceCode: 'JE-898',
      area: 'Weekend Rebate Accrual (FM)',
      description: 'Sun 22 Mar 22:10 · Rohan Deshpande (FM) · Unbilled Rebate Income',
      recordedAmountLabel: '₹25.00 Lakhs (Round Sum)',
      vouchingResult:
        'EXCEPTION (+₹25.00 L PBT): Sunday late-night manual entry inflating Other Operating Income with zero supplier credit note or contractual rebate confirmation.',
      linkedExhibitId: 'ex-01',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'JE-901',
      area: 'Related-Party Vendor Advance',
      description: 'Tue 24 Mar 14:20 · Priya Nair (AP per FM) · VND-412 Vega Logistics Hub',
      recordedAmountLabel: '₹12.50 Lakhs (Round Sum)',
      vouchingResult:
        'FRAUD EXCEPTION (Asset Misappropriation ₹12.50 L): EX-02 proves VND-412 shares mobile/bank details with FM’s spouse’s entity ("Deshpande Enterprises") and was activated by single sign-off; zero GRNs or trucks delivered (EX-04).',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-07',
      referenceCode: 'JE-902',
      area: 'Leave-Period Provision Reversal',
      description: 'Thu 26 Mar 23:45 · Rohan Deshpande (FM — ON LEAVE) · Stock Provision Reversal',
      recordedAmountLabel: '₹15.00 Lakhs (Round Sum)',
      vouchingResult:
        'EXCEPTION (+₹15.00 L PBT): Posted at 23:45 IST on day 1 of Deshpande’s approved Goa leave (EX-05); reverses physical spoiled-dairy write-down without warehouse quality clearance.',
      linkedExhibitId: 'ex-05',
      hasException: true,
    },
    {
      id: 'smp-08',
      referenceCode: 'JE-904',
      area: 'Midnight On-Leave Revenue Override',
      description: 'Sun 29 Mar 00:14 · Rohan Deshpande (FM — ON LEAVE) · Unbilled Revenue',
      recordedAmountLabel: '₹45.00 Lakhs (Round Sum)',
      vouchingResult:
        'CRITICAL HIDDEN TWIST (+₹45.00 L PBT > ₹32.00 L OM): Posted 00:14 AM Sunday while Deshpande was officially on Goa leave (EX-05) and claimed zero ERP access. EX-06 confirms Goa VPN Super-Controller direct post with zero e-way bills or dispatches.',
      linkedExhibitId: 'ex-06',
      hasException: true,
    },
    {
      id: 'smp-09',
      referenceCode: 'JE-906',
      area: 'Weekend Expense-to-CWIP Shift',
      description: 'Sun 29 Mar 18:50 · Amit Joshi (per FM WhatsApp) · Cold Room CWIP Reclass',
      recordedAmountLabel: '₹10.00 Lakhs (Round Sum)',
      vouchingResult:
        'EXCEPTION (+₹10.00 L PBT): EX-05 confirms GL Accountant posted from home on WhatsApp instruction specifically to lift PBT above ₹600.00 L; routine compressor repair improperly capitalised without engineer certificate.',
      linkedExhibitId: 'ex-05',
      hasException: true,
    },
    {
      id: 'smp-10',
      referenceCode: 'JE-909',
      area: 'Late-Night On-Leave Income Booking',
      description: 'Mon 30 Mar 23:55 · Rohan Deshpande (FM — ON LEAVE) · Incentive Income',
      recordedAmountLabel: '₹18.00 Lakhs (Round Sum)',
      vouchingResult:
        'EXCEPTION (+₹18.00 L PBT): Posted at 23:55 IST during approved leave period with no signed dealer off-take confirmation or subsequent April billing.',
      linkedExhibitId: 'ex-01',
      hasException: true,
    },
    {
      id: 'smp-11',
      referenceCode: 'JE-912',
      area: 'Ghost Vendor Closing Advance',
      description: 'Tue 31 Mar 21:30 · Priya Nair (AP per FM) · VND-419 Apex Cold Packaging',
      recordedAmountLabel: '₹16.00 Lakhs (Round Sum)',
      vouchingResult:
        'FRAUD EXCEPTION (Asset Misappropriation ₹16.00 L): EX-02 & EX-06 confirm VND-419 was onboarded on 28 Mar without GSTIN, PAN, or KYC via FM override; zero packaging deliveries (EX-04).',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-12',
      referenceCode: 'JE-915',
      area: 'Routine Utility Accrual',
      description: 'Tue 31 Mar 17:10 · Amit Joshi (GL) · Cold-Storage Power & Utilities',
      recordedAmountLabel: '₹19.85 Lakhs (Exact)',
      vouchingResult:
        'CLEAN: Exact-rupee accrual agreed directly to March MSEB feeder meter bills for Pune and Nagpur cold storage units. Zero exception.',
      linkedExhibitId: 'ex-01',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Executive Bonus Pressure & Management Override Across 6 Closing JEs',
      prompt:
        'Document the SA 240 presumed fraud risks, bonus pressure, and total PBT inflation across JE-895, 898, 902, 904, 906, and 909.',
      conditionPlaceholder: 'List the 6 PBT-inflating entries, ₹143.00 L total, and ₹600.00 L bonus cliff...',
      criteriaPlaceholder: 'Cite SA 240 presumed revenue risk & management override of controls...',
      effectPlaceholder: 'Show Draft PBT ₹640.00 L vs Adjusted PBT ₹497.00 L & bonus impact...',
      modelCondition:
        'Six unsupported round-sum entries posted on weekends, late nights, or via WhatsApp overrides (JE-895 ₹30 L, JE-898 ₹25 L, JE-902 ₹15 L, JE-904 ₹45 L, JE-906 ₹10 L, JE-909 ₹18 L) inflated PBT by ₹143.00 Lakhs ahead of the ₹600.00 Lakhs bonus cliff (EX-03).',
      modelCriteria:
        'SA 240 establishes presumed risks in revenue recognition and management override of controls, requiring testing of non-standard closing journal entries and corroboration beyond management explanations.',
      modelEffect:
        'Removing ₹143.00 Lakhs cuts Draft PBT from ₹640.00 Lakhs to ₹497.00 Lakhs (4.47× Overall Materiality of ₹32.00 Lakhs), disqualifying management’s ₹27.00 Lakhs executive bonus payout.',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — Hidden Twist: Midnight On-Leave Entry JE-904 (EX-01 + EX-05 + EX-06)',
      prompt:
        'Document how cross-checking EX-01 timestamps against EX-05 HR leave records and EX-06 VPN logs exposed FM Rohan Deshpande’s false statement.',
      conditionPlaceholder: 'Cite JE-904 (Sun 29 Mar 00:14, ₹45.00 L) vs HR Leave Log (26–31 Mar)...',
      criteriaPlaceholder: 'Cite SA 240 inquiry corroboration & Super-Controller segregation breach...',
      effectPlaceholder: 'Explain single-entry materiality (> ₹32.00 L OM) & management integrity loss...',
      modelCondition:
        'EX-01 shows JE-904 (₹45.00 Lakhs unbilled revenue) posted on Sunday 29 March 2026 at 00:14 IST under r.deshpande. EX-05 proves Deshpande was on approved Goa leave (26–31 Mar) and falsely claimed zero ERP access, while EX-06 confirms Goa VPN Super-Controller direct posting with zero dispatches.',
      modelCriteria:
        'Under SA 240, auditors must corroborate management inquiry responses against independent records (HR/IT access logs) and treat management override of maker-checker controls as a severe fraud indicator.',
      modelEffect:
        'JE-904 alone exceeds Overall Materiality (₹45.00 L > ₹32.00 L OM), discredits Finance Manager reliability, and renders unverified management representations unsafe.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — Unauthorized Vendor Siphoning (VND-412 & VND-419) & Statutory Reporting',
      prompt:
        'Document the ₹28.50 Lakhs unauthorized vendor advances (JE-901, JE-912) and the mandatory escalation steps under SA 240 and Section 143(12).',
      conditionPlaceholder: 'Detail VND-412 (₹12.50 L spouse link) & VND-419 (₹16.00 L missing KYC)...',
      criteriaPlaceholder: 'Cite SA 240 TCWG escalation, Sec 143(12)/Rule 13 & CARO 2020...',
      effectPlaceholder: 'Quantify ₹28.50 L siphoning (₹171.50 L combined fraud) & ADT-4 / SA 705 impact...',
      modelCondition:
        'FM Deshpande overrode Procurement KYC to onboard VND-412 Vega Logistics Hub (₹12.50 L via JE-901, sharing bank/phone with his spouse’s firm) and VND-419 Apex Cold Packaging (₹16.00 L via JE-912, missing GSTIN/PAN) with zero goods/services received.',
      modelCriteria:
        'SA 240 prohibits tipping off or delegating remediation to implicated management and requires immediate escalation to TCWG (Audit Committee). Sec 143(12)/Rule 13 mandates 2-day Board/AC reporting, 45-day reply, and 15-day Form ADT-4 to Central Govt for ≥ ₹1 Cr fraud, plus CARO 2020 Cl. 3(xi).',
      modelEffect:
        'Combined orchestrated fraud reaches ₹171.50 Lakhs (₹143.00 L PBT + ₹28.50 L siphoning), requiring forensic recovery assessment, full write-off/provision evaluation, statutory fraud reporting, and SA 705 modification if uncorrected.',
    },
  ],
};
