import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_SA250_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'testing',
    title: 'Omitted Direct-Effect Statutory Liabilities (Tax & GST)',
    prompt:
      'Review EX-01 and EX-03 (#LF-195) to compute the total unprovided liability arising from laws having a direct effect on the determination of material financial statement amounts.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 26.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 26.0,
    tolerance: 0.2,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-03', 'ex-06'],
    solutionSteps:
      'Under SA 250, Income Tax / TDS and GST laws directly determine statutory tax balances and charges. From EX-01: confirmed TDS interest & penalty demand #IT-TDS-2026-14 (₹14.50 Lakhs) + confirmed CGST ITC disallowance demand #GST-DRC-2026-31 (₹11.50 Lakhs) = ₹26.00 Lakhs (already exceeding Overall Materiality of ₹24.00 Lakhs). Exclude indirect-effect Factories Act signage notice (#FAC-IND-2026-09 ₹0.80 L, already complied/expensed) and routine GPCB renewal fee (₹1.10 L).',
    hints: {
      level1:
        'Filter EX-01 to isolate unprovided Direct-Effect statutory demands (tax and GST) rather than already-expensed factory signage or routine fees.',
      level2:
        'Add confirmed TDS demand #IT-TDS-2026-14 and confirmed GST demand #GST-DRC-2026-31.',
      level3: '14.50 + 11.50 = ₹26.00 Lakhs.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'Combined Unprovided Statutory & Environmental Provisions',
    prompt:
      'Combine the omitted direct-effect tax/GST liabilities with the probable environmental compensation discovered via EX-03 (#LF-219) and EX-05 (#GPCB-ENV-2026-88) to determine total unrecorded statutory provisions.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 64.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 64.0,
    tolerance: 0.3,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-03', 'ex-05', 'ex-06'],
    solutionSteps:
      'Omitted Direct-Effect statutory demands (#IT-TDS-2026-14 ₹14.50 L + #GST-DRC-2026-31 ₹11.50 L = ₹26.00 Lakhs) plus probable GPCB environmental damage compensation under undisclosed Order #GPCB-ENV-2026-88 (₹38.00 Lakhs per EX-03 #LF-219 and EX-05 counsel confirmation that stay was refused) = ₹64.00 Lakhs total unprovided liabilities (2.67× Overall Materiality of ₹24.00 Lakhs). Note: the ₹42.00 L ZLD scrubber retrofit is a prospective capital compliance expenditure needed to restart/avoid closure, whereas ₹64.00 L represents past-event incurred obligations.',
    hints: {
      level1:
        'Include both the omitted tax/GST demands (EX-01) and the probable environmental penalty confirmed by Adv. R.K. Malhotra (EX-05).',
      level2:
        'Total Unprovided Provisions = Direct-Effect Demands (₹26.00 L) + GPCB Compensation Order #GPCB-ENV-2026-88 (₹38.00 L). Do not include future capex.',
      level3: '26.00 + 38.00 = ₹64.00 Lakhs.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Adjusted FY 2025–26 Profit Before Tax (After All Provisions)',
    prompt:
      'Using Draft PBT from EX-06 (₹480.00 Lakhs) and the total unprovided statutory and environmental charges calculated above, compute Narmada Specialty Chemicals’ Adjusted FY 2025–26 Profit Before Tax.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 416.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 416.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-06', 'ex-01', 'ex-05'],
    solutionSteps:
      'Draft PBT (EX-06) = ₹480.00 Lakhs minus combined unprovided above-PBT statutory and environmental charges of ₹64.00 Lakhs (₹14.50 L TDS interest/penalty + ₹11.50 L GST ITC write-off + ₹38.00 L GPCB compensation) = ₹416.00 Lakhs Adjusted PBT (a 13.33% overstatement in Draft PBT).',
    hints: {
      level1:
        'Start with Draft PBT from EX-06 Section 1 and deduct all three unprovided above-PBT statutory charges.',
      level2: 'Adjusted PBT = Draft PBT (₹480.00 L) − Total Unprovided Statutory & Environmental Charges.',
      level3: '480.00 − 64.00 = ₹416.00 Lakhs.',
    },
  },
];

export const GAP_SA250_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Classifying Direct-Effect vs Indirect-Effect Laws Under SA 250',
    context:
      'Before testing the regulatory notices and compliance files (EX-01, EX-02, EX-06), determine the auditor’s legal classification and required audit procedures under SA 250.',
    prompt:
      'Which classification accurately distinguishes direct-effect and indirect-effect laws at Narmada Specialty Chemicals under SA 250?',
    options: [
      {
        id: 'opt-a',
        text: 'Tax/TDS & GST are direct-effect (need compliance evidence); Pollution/Factories laws are indirect-effect (inquiry & correspondence inspection).',
      },
      {
        id: 'opt-b',
        text: 'Environmental Pollution Control consents are direct-effect laws governing P&L revenue recognition, whereas Income Tax/TDS and CGST orders are indirect-effect administrative rules tested solely by reading Board minutes.',
      },
      {
        id: 'opt-c',
        text: 'Both Income Tax/GST and GPCB Pollution laws fall outside the statutory auditor’s SA 250 remit because an unlisted chemical company relies exclusively on its internal EHS officer and Company Secretary certificates.',
      },
      {
        id: 'opt-d',
        text: 'Only laws carrying criminal imprisonment are direct-effect laws under SA 250, meaning monetary tax, GST, and pollution compensation orders require neither compliance evidence nor legal-fee inspection.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-06'],
    weight: 1,
    standardReference: 'SA 250 (Direct vs Indirect Effect Laws & Auditor Responsibilities)',
    debriefExplanation:
      'SA 250 divides laws and regulations into: (1) those with a direct effect on determining material amounts and disclosures in financial statements (e.g., Income Tax / TDS and GST laws—where the auditor obtains sufficient appropriate evidence of compliance); and (2) other laws and regulations without direct FS determination effect, where compliance is fundamental to operating aspects, continuing business, or avoiding material penalties (such as pollution board Consents to Operate and Factories Act rules—where the auditor performs specified procedures: inquiry of management/TCWG and inspection of regulatory correspondence and legal fees).',
    hints: {
      level1:
        'Check EX-06 Section 3: which laws directly compute tax/GST amounts on the Balance Sheet & P&L versus which permits keep Unit-III legally allowed to operate?',
      level2:
        'Tax & GST = direct-effect laws; Pollution control consents & Factory safety = indirect-effect laws fundamental to continuing operations.',
      level3:
        'Choose the option assigning TDS/GST to direct-effect laws (sufficient appropriate evidence) and GPCB/Factory laws to indirect-effect laws (inquiry + correspondence inspection).',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Uncovering the Legal-Fee Twist & Choosing Provision vs Disclosure',
    context:
      'You cross-checked the Company Secretary’s Licence Register (EX-02) against the Legal Fees Ledger (EX-03) and External Counsel Reply (EX-05).',
    prompt:
      'What hidden non-compliance did your cross-check uncover, and what is the mandatory accounting treatment in the FY 2025–26 financial statements?',
    options: [
      {
        id: 'opt-a',
        text: '#LF-219 (EX-03) exposed omitted GPCB Order #GPCB-ENV-2026-88 (₹38 L); add ₹26 L tax/GST = ₹64 L provisions & disclose Unit-III closure risk.',
      },
      {
        id: 'opt-b',
        text: 'Voucher #LF-219 shows a routine advance retainer for future Unit-III licence renewal, so the ₹38.00 L GPCB compensation and ₹26.00 L tax/GST demands should be kept off the Balance Sheet and noted only as contingent liabilities in Note 22.',
      },
      {
        id: 'opt-c',
        text: 'Voucher #LF-104 proves Mehta & Shah failed to file ROC Form MGT-7, which creates a ₹64.00 L statutory liability while Unit-III operates safely under deemed GPCB consent continuation per EX-02.',
      },
      {
        id: 'opt-d',
        text: 'Because Adv. R.K. Malhotra has not finalised a court date after 31 March 2026, only ₹4.80 L of legal fees must be disclosed in Note 22 and zero provision is permitted for GPCB, TDS, or GST orders.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-02', 'ex-03', 'ex-05', 'ex-01'],
    weight: 1.5,
    standardReference: 'SA 250, SA 501 & AS 29 / Ind AS 37 (Provisions vs Contingent Disclosure)',
    debriefExplanation:
      'Reading EX-02 alone misleads the auditor into believing Unit-III faces zero notices. Inspecting GL 54120 Legal Fees (EX-03 #LF-219) uncovered Adv. Malhotra’s urgent GPCB stay defence—corroborated by EX-05 confirming the High Court refused an interim stay and that the ₹38.00 L penalty is probable and enforceable alongside ₹26.00 L unappealed tax/GST demands. Under AS 29 / Ind AS 37, probable present obligations from past events (₹64.00 L) require full Balance Sheet/P&L recognition as provisions, not footnote-only disclosure, plus truthful Note 22 & Unit-III operational closure disclosure.',
    hints: {
      level1:
        'Look at Voucher #LF-219 in EX-03 and compare what it reveals against the CS Register’s "NIL notices" claim in EX-02.',
      level2:
        'Check EX-05: since stay was denied and tax/GST demands in EX-01 are confirmed without appeal, are ₹64.00 L contingent liabilities or probable provisions?',
      level3:
        'Select the option linking #LF-219 in EX-03 to omitted Order #GPCB-ENV-2026-88, requiring ₹64.00 L provisions plus full Unit-III disclosure.',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'Pushback 1 — Plant Director & CFO Demand Suppressing Unit-III Closure & Provisions',
    context:
      'In the closing meeting, Plant Director Rajeshwar Desai and CFO Pankaj Dave urge the audit team not to brief Audit Committee Chair Meera Parekh on #GPCB-ENV-2026-88 and to leave Draft Note 22 unchanged.',
    dialogue: [
      {
        speaker: 'Rajeshwar Desai',
        role: 'Plant Director',
        statement:
          'Unit-III generates ₹5,400 Lakhs—38% of our revenue! If you tell Ms. Parekh on the Audit Committee about #GPCB-ENV-2026-88 or force us to book ₹64.00 Lakhs right now, our bank will freeze the working-capital renewal. Leave Unit-III as "routine renewal" in Note 22 and let us settle GPCB quietly next month.',
      },
      {
        speaker: 'Engagement Partner Arvind Nair',
        role: 'Engagement Partner',
        statement:
          'Notice how both EX-02 and Draft Note 22 actively misstate the compliance status, and senior management concealed #LF-219 from TCWG. How do we respond under SA 250?',
      },
    ],
    prompt:
      'What is the auditor’s mandatory response to management’s pressure to withhold #GPCB-ENV-2026-88 from TCWG and omit the ₹64.00 L provisions?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse: intentional concealment goes promptly to independent TCWG (Audit Committee); book ₹64 L provisions & honest Unit-III closure disclosure.',
      },
      {
        id: 'opt-b',
        text: 'Agree to keep #GPCB-ENV-2026-88 out of the Audit Committee file if CFO Dave signs a management representation confirming the bank renewal will fund the ₹42.00 L ZLD scrubber in May 2026.',
      },
      {
        id: 'opt-c',
        text: 'Book only the ₹26.00 L tax and GST liabilities in the accounts while leaving Unit-III’s expired consent and ₹38.00 L GPCB penalty undisclosed under indirect-effect materiality exemptions.',
      },
      {
        id: 'opt-d',
        text: 'Accept Draft Note 22 verbatim and instead add a generic Emphasis of Matter on boiler calibrations so shareholders remain unaware of the pending GPCB closure order.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-04', 'ex-05', 'ex-06'],
    weight: 1.5,
    standardReference: 'SA 250 (Suspected Intentional Non-Compliance & TCWG Escalation) & SA 580',
    debriefExplanation:
      'Under SA 250, when non-compliance is suspected to be intentional and involves senior management (here Plant Director Desai and CFO Dave deliberately running Unit-III unlicensed and hiding #GPCB-ENV-2026-88 in GL 54120), the auditor must communicate immediately with a higher level of authority—Audit Committee Chair Meera Parekh (TCWG)—and refuse to accept falsified Note 22 wording or omitted ₹64.00 L provisions for bank convenience.',
    hints: {
      level1:
        'Under SA 250, who must be informed immediately when executive management intentionally hides non-compliance from the Audit Committee?',
      level2:
        'Bank working-capital renewal never justifies falsifying Note 22 or suppressing ₹64.00 L of probable liabilities.',
      level3:
        'Refuse management’s suppression request, escalate directly to Audit Committee Chair Meera Parekh (TCWG), and insist on full adjustment and disclosure.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'Pushback 2 — Audit Report Effect, Going Concern & External Reporting Duties',
    context:
      'Audit Committee Chair Meera Parekh is shocked by your briefing and asks what happens to the Independent Auditor’s Report and external statutory reporting if management still delays adjustments or cannot halt Unit-III closure.',
    dialogue: [
      {
        speaker: 'Meera Parekh',
        role: 'Independent Director & Audit Committee Chair',
        statement:
          'We will convene an emergency Board meeting. Assuming Finance has not yet posted the ₹64.00 Lakhs adjustments and Unit-III (38% of revenue) faces closure within days against only ₹52.00 Lakhs cash headroom, what is the exact impact on your audit report and statutory reporting obligations?',
      },
    ],
    prompt:
      'Which reporting conclusion accurately integrates SA 250, SA 705, SA 570, and statutory reporting responsibilities?',
    options: [
      {
        id: 'opt-a',
        text: 'SA 705 Modified Opinion (unprovided ₹64 L / false Note 22); SA 570 separate Material Uncertainty section (never EOM); assess Sec. 143(12) / external duties w/ counsel.',
      },
      {
        id: 'opt-b',
        text: 'Issue an Unmodified Opinion and place both the ₹64.00 L unadjusted penalties and the Unit-III Going Concern threat inside a single Emphasis of Matter paragraph under SA 706.',
      },
      {
        id: 'opt-c',
        text: 'Personally file a criminal complaint directly with the Gujarat Pollution Control Board without consulting legal counsel or the Audit Committee, and withdraw without issuing an audit report.',
      },
      {
        id: 'opt-d',
        text: 'Issue a Clean Report because non-compliance with pollution laws is classified as an indirect-effect law under SA 250 and therefore can never trigger an SA 705 modification or SA 570 assessment.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-05', 'ex-06', 'ex-01'],
    weight: 1.5,
    standardReference: 'SA 250, SA 705, SA 570 & Sec 143(12) / Legal Counsel Evaluation',
    debriefExplanation:
      'SA 250 prescribes clear reporting outcomes: (1) Financial Statement Effect — if ₹64.00 L (> ₹24.00 L OM) remains unprovided or Note 22 remains misleading, modify the opinion under SA 705 (Qualified, or Adverse if pervasive across P&L, liabilities, and Going Concern omission); (2) Going Concern — closure of Unit-III (38.03% of sales) and ₹106.00 L cash demand (₹64 L fines + ₹42 L retrofit) vs ₹52.00 L liquidity requires a separate SA 570 “Material Uncertainty Related to Going Concern” section if adequately disclosed—never an Emphasis of Matter; (3) External Authorities — evaluate legal duty to report non-compliance outside the entity (including Sec 143(12) fraud/concealment assessment and obtaining legal advice on confidentiality vs statutory override) and re-evaluate engagement withdrawal if TCWG fails to act.',
    hints: {
      level1:
        'Check all three pillars of SA 250 reporting: impact on the audit opinion (SA 705), Going Concern (SA 570), and duties to external authorities.',
      level2:
        'Remember: Going Concern uncertainty NEVER goes into an Emphasis of Matter, and unadjusted ₹64.00 L misstatements require SA 705 modification.',
      level3:
        'Choose the option combining SA 705 modification for unadjusted ₹64.00 L/Note 22, separate SA 570 Going Concern evaluation (never EOM), and legal-counsel assessment of statutory/Sec 143(12) external reporting.',
    },
  },
];

export const GAP_SA250_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Inspect at least 6 notices, licence entries, legal-fee vouchers, and routine compliance logs (EX-01, EX-02, EX-03, EX-07, EX-08) to sort Direct vs Indirect effect laws, expose the hidden GPCB notice in legal fees, and document 3 Condition / Criteria / Effect findings.',
  minSamplesRecommended: 6,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'IT-TDS-2026-14',
      area: 'Direct-Effect Tax Notice (EX-01)',
      description: 'Income Tax TDS Short-Deduction Interest & Late Fee Order (18 Feb 2026)',
      recordedAmountLabel: '₹14.50 Lakhs (Unprovided)',
      vouchingResult:
        'DIRECT-EFFECT EXCEPTION (₹14.50 L): Confirmed demand u/s 201(1A); EX-03 #LF-195 confirms tax counsel advised paying with zero appeal. Omitted from Draft FS to protect Draft PBT.',
      linkedExhibitId: 'ex-01',
      hasException: true,
    },
    {
      id: 'smp-02',
      referenceCode: 'GST-DRC-2026-31',
      area: 'Direct-Effect GST Notice (EX-01)',
      description: 'CGST Audit Wing ITC Disallowance & Penalty Order (04 Mar 2026)',
      recordedAmountLabel: '₹11.50 Lakhs (Unprovided)',
      vouchingResult:
        'DIRECT-EFFECT EXCEPTION (₹11.50 L): Confirmed order under CGST Act; EX-03 #LF-195 confirms management accepted demand without appeal. Combined omitted direct-effect tax/GST = ₹26.00 L (> ₹24.00 L OM).',
      linkedExhibitId: 'ex-01',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'FAC-IND-2026-09',
      area: 'Indirect-Effect Safety Notice (EX-01)',
      description: 'Factories Act Unit-I Signage & Aisle Improvement Notice',
      recordedAmountLabel: '₹0.80 Lakhs (Expensed)',
      vouchingResult:
        'CLEAN: Indirect-effect compliance notice rectified and closed on 28 Mar 2026; ₹0.80 L properly expensed (< ₹1.20 L CTT). Zero ongoing penalty or closure risk.',
      linkedExhibitId: 'ex-01',
      hasException: false,
    },
    {
      id: 'smp-04',
      referenceCode: 'CTO-ANK-2021-304',
      area: 'Unit-III Licence Register (EX-02)',
      description: 'Ankleshwar Unit-III (₹5,400 L Sales) GPCB Consent to Operate Entry',
      recordedAmountLabel: 'Expired 31 Dec 2025 (Unlicensed)',
      vouchingResult:
        'CRITICAL REGISTER MISSTATEMENT: EX-02 marks status "Renewal filed; NIL show-cause or closure orders." Cross-check against EX-03 #LF-219 & EX-04 proves Unit-III operated unlicensed using an effluent bypass since 01 Jan 2026.',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-05',
      referenceCode: 'LF-195',
      area: 'Legal Fees Voucher — Tax (EX-03)',
      description: '24 Feb 2026 · Desai Tax Chambers · Review of TDS & GST Demands',
      recordedAmountLabel: '₹1.50 Lakhs Legal Fee',
      vouchingResult:
        'CORROBORATING EXCEPTION EVIDENCE: Tax counsel memo explicitly advised paying #IT-TDS-2026-14 (₹14.50 L) & #GST-DRC-2026-31 (₹11.50 L) with no viable appeal, disproving Draft Note 22 claim that tax queries are unsettled.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'LF-219',
      area: 'Legal Fees Voucher — Hidden Twist (EX-03)',
      description: '19 Mar 2026 · Adv. R.K. Malhotra · Misclassified "General Consultancy"',
      recordedAmountLabel: '₹4.80 L Fee → ₹38.00 L Order',
      vouchingResult:
        'HIDDEN TWIST UNCOVERED: Reveals concealed GPCB Closure Warning & ₹38.00 L Compensation Order #GPCB-ENV-2026-88 dated 06 Mar 2026! EX-05 confirms High Court refused stay (outflow probable) and Unit-III faces 30-day shutdown without ₹42.00 L ZLD scrubber.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-07',
      referenceCode: 'GUJ-BOI-2026',
      area: 'Routine Boiler Log (EX-07)',
      description: 'Annual Steam Boiler Hydrostatic Safety & Calibration Register',
      recordedAmountLabel: '₹0.65 Lakhs (< CTT ₹1.20 L)',
      vouchingResult:
        'CLEAN DISTRACTOR: Valid inspection certificates #GUJ-BOI-8821..8823 through Mar 2027; ₹0.65 L calibration fees properly expensed below CTT.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
    {
      id: 'smp-08',
      referenceCode: 'BV-ISO-2026-412',
      area: 'Routine ISO 9001 Invoice (EX-08)',
      description: 'Bureau Veritas Voluntary QMS Surveillance Renewal',
      recordedAmountLabel: '₹0.90 Lakhs (< CTT ₹1.20 L)',
      vouchingResult:
        'CLEAN DISTRACTOR: Voluntary certification with zero NCRs; ₹0.90 L below Clearly Trivial Threshold and unrelated to statutory non-compliance.',
      linkedExhibitId: 'ex-08',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Omitted Direct-Effect Statutory Tax & GST Liabilities (₹26.00 L)',
      prompt:
        'Sort EX-01 notices into direct-effect vs indirect-effect laws under SA 250 and quantify the omitted direct-effect provisions.',
      conditionPlaceholder: 'Cite #IT-TDS-2026-14 (₹14.50 L) and #GST-DRC-2026-31 (₹11.50 L)...',
      criteriaPlaceholder: 'Cite SA 250 direct-effect laws & AS 29 / Ind AS 37...',
      effectPlaceholder: 'Show ₹26.00 L omission (> ₹24.00 L OM) and false Draft Note 22...',
      modelCondition:
        'Confirmed, non-appealed direct-effect demands—#IT-TDS-2026-14 (₹14.50 L) and #GST-DRC-2026-31 (₹11.50 L)—were omitted from FY 2025–26 liabilities despite Desai Tax Chambers’ advice (#LF-195) to pay.',
      modelCriteria:
        'Under SA 250, Income Tax/TDS and GST laws directly determine material FS amounts and require sufficient appropriate evidence of compliance; confirmed probable obligations require provision under AS 29 / Ind AS 37.',
      modelEffect:
        'Understates current liabilities and overstates PBT by ₹26.00 Lakhs (exceeding Overall Materiality of ₹24.00 Lakhs) and renders Draft Note 22 ("no material outflow probable") false.',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — Hidden Twist: Concealed GPCB Order #GPCB-ENV-2026-88 in Legal Fees (#LF-219)',
      prompt:
        'Document how cross-checking EX-02 against EX-03 (#LF-219) and EX-05 uncovered the ₹38.00 L environmental penalty and unlicensed Unit-III operations.',
      conditionPlaceholder: 'Contrast EX-02 CS Register against EX-03 #LF-219 & EX-05 Adv. Malhotra reply...',
      criteriaPlaceholder: 'Cite SA 250 indirect-effect inspection of legal fees & correspondence...',
      effectPlaceholder: 'Quantify ₹38.00 L probable compensation (₹64.00 L total; Adjusted PBT ₹416.00 L)...',
      modelCondition:
        'EX-02 claims zero regulatory notices at Unit-III, but EX-03 Voucher #LF-219 (₹4.80 L to Adv. R.K. Malhotra) and EX-05 expose undisclosed GPCB Order #GPCB-ENV-2026-88 (₹38.00 L environmental compensation for running on an expired consent since 01 Jan 2026; interim stay denied 30 Mar 2026).',
      modelCriteria:
        'SA 250 requires inspecting regulatory correspondence and legal fee accounts to identify indirect-effect non-compliance causing material penalties or operational disruption; probable compensation requires full provision.',
      modelEffect:
        'Combined unprovided statutory and environmental charges equal ₹64.00 Lakhs (2.67× OM), cutting Draft PBT from ₹480.00 Lakhs to ₹416.00 Lakhs.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — Going Concern, Intentional Concealment, TCWG Escalation & Report Impact',
      prompt:
        'Document the operational/liquidity impact of Unit-III’s 30-day closure notice, mandatory TCWG communication, and SA 705 / SA 570 report effect.',
      conditionPlaceholder: 'Note Unit-III ₹5,400 L (38.03%) sales, ₹106 L cash need vs ₹52 L cash, and management suppression...',
      criteriaPlaceholder: 'Cite SA 250 TCWG escalation, SA 570 separate MURGC section, SA 705 & external reporting...',
      effectPlaceholder: 'State immediate Audit Committee escalation and Modified Opinion / Going Concern path...',
      modelCondition:
        'Unit-III (₹5,400.00 L / 38.03% of total revenue) faces a 30-day shutdown requiring ₹64.00 L overdue liabilities plus ₹42.00 L ZLD scrubber capex (₹106.00 L total cash need) against ₹52.00 L liquidity, while Plant Director Desai & CFO Dave withheld #GPCB-ENV-2026-88 from Audit Committee Chair Meera Parekh.',
      modelCriteria:
        'SA 250 mandates prompt TCWG communication when senior management intentionally conceals non-compliance and requires assessing external reporting duties with legal counsel. SA 570 requires a separate Going Concern section (never EOM) if adequately disclosed; SA 705 requires a Qualified or Adverse Opinion if misstatements/omissions remain.',
      modelEffect:
        'Refuse management suppression, brief Audit Committee Chair immediately, require ₹64.00 L adjustment and full Unit-III Going Concern disclosure, or issue an SA 705 Modified Opinion alongside legal-counsel evaluation of external regulator reporting.',
    },
  ],
};
