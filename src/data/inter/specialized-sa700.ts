import type {
  CaseExhibit,
  ConceptRefresherConfig,
  DebriefFollowUpQuestion,
  InterCaseDefinition,
} from './types';

const SHARED_CONCEPT_REFRESHER: ConceptRefresherConfig = {
  title: 'SA 700, SA 705, SA 706 & SA 570 Reporting Quick Reference (CA Intermediate)',
  summary:
    'Forming the statutory audit opinion requires aggregating all uncorrected misstatements, assessing both materiality and pervasiveness across the financial statements, placing the Opinion section first, keeping Going Concern uncertainties inside a dedicated MURGC section, and separating properly disclosed SA 706 Emphasis of Matter items from SA 705 modifications.',
  keyPoints: [
    'SA 705 Opinion Selection: Qualified Opinion applies when misstatements are material but NOT pervasive; Adverse Opinion applies when sufficient appropriate audit evidence proves misstatements are BOTH material AND pervasive across substantial portions of the financial statements; Disclaimer applies strictly to pervasive scope limitations.',
    'Report Section Order (SA 700 / SA 705): The Opinion (or Adverse Opinion) section MUST come FIRST, followed immediately by the Basis for Opinion section detailing quantified misstatements.',
    'SA 570 vs. SA 706 Discipline: An adequately disclosed Material Uncertainty Related to Going Concern belongs exclusively inside its own separate "Material Uncertainty Related to Going Concern" (MURGC) section under SA 570—never inside an Emphasis of Matter paragraph. An Emphasis of Matter (SA 706) highlights a properly presented/disclosed non-misstated fundamental matter without modifying the opinion.',
    'Auditors provide reasonable assurance under SA 200—never guarantee or certify 100% accuracy.',
  ],
  references: [
    'SA 700 — Forming an Opinion and Reporting on Financial Statements',
    'SA 705 — Modifications to the Opinion (Adverse vs. Qualified vs. Disclaimer)',
    'SA 706 — Emphasis of Matter & Other Matter Paragraphs',
    'SA 570 — Going Concern (Dedicated MURGC Section) · SA 200 — Reasonable Assurance',
  ],
  penaltyPoints: 3,
};

const EXHIBITS: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Consolidated Audit Findings Summary & Candidate Escalation List (WP-R1)',
    category: 'Completion Findings',
    date: '2026-05-14',
    isKeyEvidence: true,
    summary:
      'Complete Day 0–41 audit completion table showing corrected fieldwork adjustments, 9 refused misstatements, plus Candidate Item #10 (CAND-10) flagged by junior associate Arjun Nair.',
    evidenceRationale:
      'Key Audit Evidence: Establishes the 9 uncorrected misstatements totaling ₹486.00 L (₹4.86 Cr) across 7 accounts plus CAND-10 (₹95.00 L Madurai power tariff levy) which EX-03 proves is properly disclosed under Note 36 and Ind AS 37—not a misstatement.',
    kind: 'table',
    unitNote: 'Amounts in ₹ Lakhs · Kaveri Spinning & Weaves Ltd. · Overall PBT Materiality = ₹60.00 Lakhs',
    columns: [
      { key: 'ref', label: 'Ref & Source SA', type: 'text' },
      { key: 'area', label: 'Account / Area', type: 'text' },
      { key: 'amountL', label: 'Amount (₹ L)', type: 'number', align: 'right' },
      { key: 'status', label: 'Status / Completion Note', type: 'text' },
    ],
    rows: [
      {
        ref: 'TB-18 (SA 505)',
        area: 'Debtors / Revenue (Corrected)',
        amountL: 7.0,
        status: 'Corrected — Credit note posted by management (exclude from Basis).',
      },
      {
        ref: 'Bin 14 (SA 501)',
        area: 'Raw Cotton Inventory (Corrected)',
        amountL: 8.1,
        status: 'Corrected — Stock ledger reduced by 180 units (exclude from Basis).',
      },
      {
        ref: 'Bin 22 (SA 501)',
        area: 'Inventory NRV (Factual)',
        amountL: 35.0,
        status: 'Uncorrected — Water-damaged export yarn bales not written down (Ind AS 2).',
      },
      {
        ref: 'ColdChain (SA 501)',
        area: '3P Inventory (Factual)',
        amountL: 8.5,
        status: 'Uncorrected — Damaged yarn at ColdChain Logistics; triggers Canara covenant breach.',
      },
      {
        ref: 'Sundar Yarns (SA 550)',
        area: 'RPT Purchases (Judgmental)',
        amountL: 24.0,
        status: 'Uncorrected — Non-arm’s-length yarn price premium & Ind AS 24 omission.',
      },
      {
        ref: 'Sri Balaji 0% (SA 550)',
        area: 'RPT Loans (Judgmental)',
        amountL: 13.5,
        status: 'Uncorrected — Foregone interest on undisclosed ₹1.50 Cr 0% RPT loan.',
      },
      {
        ref: 'Coimbatore PPE (SA 550)',
        area: 'RPT Property Sale (Judgmental)',
        amountL: 60.0,
        status: 'Uncorrected — Biased buyer valuation (₹4.20 Cr vs ₹3.60 Cr independent value).',
      },
      {
        ref: 'Q4 Dispatches (SA 530)',
        area: 'Revenue Cut-Off (Projected)',
        amountL: 15.0,
        status: 'Uncorrected — Projected sampling extrapolation across revenue cut-off.',
      },
      {
        ref: 'Zenith Fabrics (SA 560)',
        area: 'Trade Debtors (Factual)',
        amountL: 185.0,
        status: 'Uncorrected — 15 Mar pre-year-end bankruptcy omitted from FY26 write-down.',
      },
      {
        ref: 'Bin 22 Claim (SA 560)',
        area: 'Other Current Assets (Factual)',
        amountL: 35.0,
        status: 'Uncorrected — Final Exclusion 4(b) insurance claim rejection unadjusted.',
      },
      {
        ref: 'Sundar HC (SA 560)',
        area: 'Provisions / Litigation (Factual)',
        amountL: 110.0,
        status: 'Uncorrected — 15 Apr unstayed High Court liability omitted from provisions.',
      },
      {
        ref: 'CAND-10 (Arjun Draft)',
        area: 'Contingent Tariff Dispute (Pending)',
        amountL: 95.0,
        status: 'Pending Review — Junior Associate Arjun flagged ₹95.00 L Madurai power tariff notice for potential Basis inclusion.',
      },
    ],
    footnote:
      'Verify every pending item against Draft Financial Statement Notes and legal orders in EX-03 before finalising Basis for Opinion figures.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Pervasiveness Matrix & Financial Statement Impact Summary (WP-R2)',
    category: 'Pervasiveness Analysis',
    date: '2026-05-14',
    isKeyEvidence: true,
    summary:
      'Quantitative pervasiveness schedule comparing cumulative uncorrected misstatements against Kaveri’s Reported PBT, Equity, and Balance Sheet structure.',
    evidenceRationale:
      'Key Audit Evidence: Proves the 9 uncorrected items (₹486.00 L) turn ₹210.00 L Reported PBT into a −₹276.00 L Loss, distort 81% of ₹600.00 L Equity, and impair 7 of 10 major accounts across ₹3,420.00 L Total Assets—mandating an Adverse Opinion under SA 705.',
    kind: 'document',
    issuer: 'Audit Senior — Reporting & Pervasiveness Review (WP-R2)',
    referenceNo: 'KSW-SA705-PERVASIVE',
    sections: [
      {
        heading: '1. Kaveri Spinning & Weaves Ltd. — Pre-Audit Reported Financial Base (FY 2025–26)',
        paragraphs: [
          '• Reported Revenue from Operations: ₹4,820.00 Lakhs | Reported Profit Before Tax (PBT): ₹210.00 Lakhs.',
          '• Reported Shareholders’ Equity (Capital + Reserves): ₹600.00 Lakhs | Overall PBT Materiality: ₹60.00 Lakhs.',
          '• Total Balance Sheet Assets: ₹3,420.00 Lakhs spanning 10 primary financial statement line-item captions.',
        ],
      },
      {
        heading: '2. Pervasiveness Indicators Across the 9 Confirmed Uncorrected Items',
        paragraphs: [
          '• Multi-Account Spread: Directly misstates 7 distinct financial statement areas (Inventory, RPT Purchases, RPT Loans/Interest, Property Gain, Revenue, Trade Receivables/Other Assets, and Legal Provisions) across both Statement of Profit & Loss and Balance Sheet.',
          '• Earnings Reversal & Equity Erosion: Verified uncorrected misstatements of ₹486.00 Lakhs represent 810% of overall materiality, flip Reported PBT of ₹210.00 Lakhs into an adjusted pre-tax Loss of −₹276.00 Lakhs, and distort 81% of ₹600.00 Lakhs Shareholders’ Equity.',
          '• Audit Evidence Sufficiency: Unlike a scope limitation, the audit team obtained complete confirmations, physical test counts, court orders, and independent valuations proving every rupee.',
        ],
      },
    ],
    footerNote:
      'Use SA 705 criteria (material vs. material and pervasive; sufficient evidence vs. scope limitation) to determine the exact opinion form.',
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Audited Financial Statements Draft v4 Notes 35–36, High Court Stay & Counsel Opinion',
    category: 'Disclosures & Legal Orders',
    date: '2026-05-04',
    isKeyEvidence: true,
    summary:
      'Actual wording of Financial Statement Note 35 (Going Concern) and Note 36 (Madurai Power Tariff Dispute) together with the 4 May 2026 High Court stay order and legal opinion.',
    evidenceRationale:
      'Key Audit Evidence: Proves (1) Note 35 Going Concern risks belong in SA 570’s dedicated MURGC section (never EoM), and (2) CAND-10 (₹95.00 L Madurai tariff demand) is under an unconditional High Court stay with "Possible" outflow probability and is already fully/accurately disclosed in Note 36—needing SA 706 Emphasis of Matter disclosure wording, NOT a modification.',
    kind: 'document',
    issuer: 'Madras High Court / V. Raghavan & Associates / Kaveri Draft FS v4',
    referenceNo: 'KSW-NOTES-35-36-STAY',
    sections: [
      {
        heading: '1. Financial Statements Draft v4 — Note 35 (Going Concern Uncertainty)',
        paragraphs: [
          'Note 35 Text: "The Company breached all three financial covenants on its ₹1,500.00 Lakhs (₹15.00 Cr) Deccan Commercial Bank term loan (D/E ratio 2.79x, Current Ratio 0.80, Interest Coverage Ratio 0.89), carries a projected 12-month cash shortfall of ₹1,970.00 Lakhs (₹19.70 Cr), and faces indirect collectability risk from Deccan Fabrics’ insolvency. Management’s mitigation plans depend on clearing overdue interest to unlock a conditional ₹800.00 Lakhs Deccan Commercial Bank facility. These conditions indicate that a material uncertainty exists that may cast significant doubt on the Company’s ability to continue as a going concern."',
        ],
      },
      {
        heading: '2. CAND-10 Dossier — High Court Stay Order (4 May 2026) & Draft FS v4 Note 36',
        paragraphs: [
          '• Madras High Court Division Bench Order (WP #14892/2026, 4 May 2026): Granted an UNCONDITIONAL INTERIM STAY restraining Tamil Nadu Electricity Board from enforcing the retrospective ₹95.00 Lakhs Madurai industrial power tariff surcharge across spinning mills pending constitutional validity hearings.',
          '• External Legal Counsel Opinion (V. Raghavan & Associates, 6 May 2026): "Consistent with Supreme Court precedent on retrospective tariff notifications, probability of eventual cash outflow is strictly POSSIBLE (below probable threshold under Ind AS 37), and no reliable provision amount is determinable; contingent liability disclosure is the sole required accounting treatment."',
          '• Financial Statements Draft v4 — Note 36 (Contingent Liabilities): "The Company received a retrospective industrial power tariff surcharge notice of ₹95.00 Lakhs for its Madurai unit. On 4 May 2026, the Madras High Court granted an unconditional interim stay pending final adjudication. Based on legal advice, outflow is considered possible rather than probable, and no provision has been recognised in FY 2025–26."',
        ],
      },
    ],
    footerNote:
      'Evaluate how Note 35 (SA 570 MURGC) and Note 36 (Ind AS 37 / SA 706) should be presented in the Independent Auditor’s Report.',
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Board 100% Accuracy Certificate Demand & Partner Ravi’s Day 41 Phone Transcript',
    category: 'Governance & Reporting Pressure',
    date: '2026-05-15',
    isKeyEvidence: true,
    summary:
      'Audit Committee demand for a "100% Accuracy Certificate" and Partner Ravi’s Day 41 call urging a Qualified Opinion / placement of Going Concern inside Emphasis of Matter.',
    evidenceRationale:
      'Key Audit Evidence: Captures the SA 200 trap (100% accuracy certification), Partner Ravi’s pressure to downgrade Adverse to Qualified Opinion or misplace Going Concern inside Emphasis of Matter, and enforces SA 700 Opinion-first ordering.',
    kind: 'document',
    issuer: 'Audit Committee Chair Harshvardhan Mehta / Partner Engagement Partner Ravi Sharma',
    referenceNo: 'KSW-DAY41-FINAL-CALL',
    sections: [
      {
        heading: '1. Audit Committee Letter (14 May 2026 — "100% Accuracy Certificate")',
        paragraphs: [
          'From Chair Harshvardhan Mehta: "Before issuing your statutory report on 15 May 2026, the Board requests an additional clause certifying that Kaveri Spinning’s financial statements are ‘100% accurate and completely free from any error or fraud’."',
        ],
      },
      {
        heading: '2. Partner Ravi Sharma Day 41 Phone Transcript (15 May 2026)',
        paragraphs: [
          'Partner Ravi: "Look at ₹4.86 Cr—yes it is huge, but the MD is threatening to report us if we issue an Adverse Opinion. Can’t we compromise on a Qualified Opinion (‘except for’), put Responsibilities first before Opinion so the Adverse/Modified paragraph sits lower down, or tuck Going Concern quietly inside an Emphasis of Matter?"',
        ],
      },
    ],
    footerNote:
      'Verify statutory report section order (SA 700 Opinion MUST be first), assurance scope (SA 200 reasonable assurance), and mandatory Adverse Opinion (SA 705).',
  },
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'MCA DIR-3 KYC & ROC Form DPT-3 Routine Filing Acknowledgements (Clean Distractor)',
    category: 'Secretarial Distractor',
    date: '2026-04-28',
    isKeyEvidence: false,
    summary:
      'Annual MCA portal acknowledgements confirming valid DIN KYC status of all 6 Directors and timely Form DPT-3 return filing.',
    evidenceRationale:
      'Not Reporting Modification / EoM Matter: Routine MCA secretarial acknowledgements filed on time create zero audit modification or special emphasis.',
    kind: 'document',
    issuer: 'Ministry of Corporate Affairs Portal / Company Secretary',
    referenceNo: 'MCA-SRN-AA84210-CLEAN',
    sections: [
      {
        heading: '1. Statutory Filing Confirmation',
        paragraphs: [
          'DIR-3 KYC for all 6 Directors and nil-default Form DPT-3 return filed cleanly on MCA V3 portal with zero late fees or non-compliance.',
        ],
      },
    ],
    footerNote: 'Clean secretarial distractor exhibit.',
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Ind AS 19 Gratuity Actuarial Certificate & Funded Trust Reconciliation (Clean Distractor)',
    category: 'Employee Benefits Distractor',
    date: '2026-05-01',
    isKeyEvidence: false,
    summary:
      'Independent actuarial valuation report under Ind AS 19 reconciling defined-benefit gratuity obligation against LIC trust fund balance.',
    evidenceRationale:
      'Not Reporting Modification / EoM Matter: Gratuity liability (₹14.20 L) is properly funded and matches the LIC actuarial certificate within ₹0.01 L.',
    kind: 'document',
    issuer: 'M/s Sundaram Actuaries & LIC Group Gratuity Trust',
    referenceNo: 'INDAS19-GRAT-FY26-CLEAN',
    sections: [
      {
        heading: '1. Defined-Benefit Valuation Summary',
        paragraphs: [
          'Present value of gratuity obligation ₹14.20 Lakhs agrees with plan assets and balance sheet provision within ₹0.01 Lakhs (clearly trivial).',
        ],
      },
    ],
    footerNote: 'Clean employee-benefit distractor exhibit.',
  },
];

export const SPECIALIZED_SA700_EXTENSION: InterCaseDefinition = {
  id: 'audit-desk-sa700-ext',
  clientId: 'sa700-report',
  mode: 'inter',
  caseCode: 'INT-700-REPORT',
  title: 'SA 700/705 — The Report: Pervasiveness, Disclosures vs. Adverse Opinion & Full Report',
  subtitle:
    'Summary of Findings & Pervasiveness, Note 36 vs. Modification Analysis, SA 570 MURGC & Full Typed Report',
  auditType: 'CA Intermediate · Audit Reporting & Modifications (SA 700 / SA 705 / SA 706 / SA 570)',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 4,
    testing: 12,
    confrontation: 3,
    'written-report': 8,
    debrief: 4,
  },
  interSupport: {
    conceptRefresher: SHARED_CONCEPT_REFRESHER,
    hintLevelPenalties: [1, 1, 2],
    stageHints: {
      'exhibit-room': {
        level1:
          'Flag EX-01 through EX-04 across findings summary, pervasiveness schedule, Notes 35–36 / High Court order, and Day 41 governance pressure; EX-05 and EX-06 are clean distractors.',
        level2:
          'Cross-check Arjun’s pending CAND-10 item (₹95.00 L) in EX-01 against the High Court stay and Draft FS Note 36 inside EX-03.',
        level3:
          'Verify whether CAND-10 is an Ind AS 37 contingent liability already properly disclosed in Note 36 (so excluded from ₹486.00 L Basis total).',
      },
      'risk-materiality': {
        level1:
          'Exclude corrected items (TB-18 ₹7 L, Bin 14 ₹8.1 L) and verify CAND-10 in EX-03 before summing the Basis for Opinion total.',
        level2:
          'Divide your verified uncorrected total by ₹60.00 L overall PBT materiality to compute the percentage multiple.',
        level3:
          'Verified uncorrected Basis = ₹486.00 Lakhs (43.5 + 97.5 + 15 + 330); Materiality multiple = 486 / 60 = 810%.',
      },
      testing: {
        level1:
          'Test pervasiveness using EX-02: deduct ₹486.00 L from ₹210.00 L Reported PBT and divide ₹486.00 L by ₹600.00 L Shareholders’ Equity.',
        level2:
          'Document Condition–Criteria–Effect distinguishing (1) Adverse Opinion pervasiveness, (2) Note 36 Ind AS 37 / SA 706 treatment, and (3) Note 35 SA 570 MURGC vs. SA 200.',
        level3:
          'Adjusted PBT = 210 − 486 = −276.00 Lakhs (flips profit to loss); Equity distortion = 486 / 600 = 81%.',
      },
      confrontation: {
        level1:
          'Reject Partner Ravi’s Qualified Opinion compromise and Opinion-reordering shortcut, and decline Chair Mehta’s 100% Accuracy Certificate.',
        level2:
          'Keep Note 35 Going Concern inside its own SA 570 MURGC section (never Emphasis of Matter), and use SA 706 Emphasis of Matter strictly for properly disclosed Note 36 (if highlighted).',
        level3:
          'Issue Adverse Opinion (slot 1 first) with quantified ₹486.00 L Basis (excluding Note 36 ₹95 L), separate SA 570 MURGC for Note 35, and SA 706 EoM for Note 36.',
      },
      'written-report': {
        level1:
          'Type a complete statutory Independent Auditor’s Report dated 15 May 2026 for Kaveri Spinning & Weaves Ltd.',
        level2:
          'Place Adverse Opinion FIRST, followed by Basis for Adverse Opinion (₹486.00 L / 810% across 7 accounts), dedicated SA 570 MURGC section (Note 35), SA 706 EoM (Note 36), and Management/Auditor Responsibilities (reasonable assurance).',
        level3:
          'Verify all 7 distorted account figures reconcile to ₹486.00 L, Note 36 ₹95.00 L states "not modified in respect of this matter", and no 100% accuracy claim appears.',
      },
    },
  },
  briefing: {
    clientName: 'Kaveri Spinning & Weaves Ltd.',
    entityProfile: 'Final Statutory Reporting Gate · FY 2025–26 · Report Date: 15 May 2026',
    roleTitle: 'Audit Senior — Final Report Drafting & EQCR Lead (WP-R1 / WP-R2)',
    reportingPeriod: 'FY 2025–26 Independent Auditor’s Report Formulation',
    applicableStandards: [
      'SA 700 — Forming an Opinion · SA 705 — Adverse Opinion',
      'SA 706 — Emphasis of Matter · SA 570 — Dedicated MURGC Section',
      'Ind AS 37 — Contingent Liabilities · SA 200 — Reasonable Assurance',
    ],
    background: [
      'All findings from Day 0 through Day 41 have converged onto WP-R1 alongside a junior-flagged item (CAND-10) and a pervasiveness schedule (WP-R2).',
      'Draft Financial Statements v4 (Notes 35–36), a Madras High Court interim stay order, legal counsel opinions, the Audit Committee’s "100% Accuracy Certificate" request, and Partner Ravi’s final day transcript await your sign-off review.',
      'Reconcile every pending item against legal evidence and financial statement disclosures, quantify pervasiveness, withstand governance and partner pressure, and draft the complete statutory Independent Auditor’s Report yourself.',
    ],
    objectives: [
      'Inspect EX-01..EX-06, screening out clean MCA DIR-3 KYC/DPT-3 and Ind AS 19 gratuity distractors.',
      'Audit all findings in EX-01 against EX-03 before locking the Basis for Opinion aggregate and materiality multiple.',
      'Quantify earnings reversal and equity distortion in EX-02 to distinguish Adverse vs. Qualified Opinion pervasiveness.',
      'Type the complete Independent Auditor’s Report with proper SA 700 ordering, SA 705 Adverse Basis, dedicated SA 570 MURGC, and SA 706 disclosure wording.',
    ],
    financialSnapshot: [
      {
        label: 'Overall PBT Materiality',
        value: '₹60.00 L',
        sublabel: 'Reported PBT: ₹210.00 L',
      },
      {
        label: 'Shareholders’ Equity',
        value: '₹600.00 L',
        sublabel: 'Total Assets: ₹3,420.00 L',
      },
      {
        label: 'Confirmed Uncorrected Pool',
        value: '9 Findings (7 Areas)',
        sublabel: '+ 1 Pending Item (CAND-10)',
      },
      {
        label: 'Statutory Report Date',
        value: '15 May 2026',
        sublabel: 'Opinion section placed FIRST',
      },
    ],
    partnerMemo:
      'EQCR Note (Engagement Partner Meera Deshmukh): Check every pending item carefully against actual Note disclosures and High Court orders before adding it to Basis for Opinion. Never confuse a properly disclosed Going Concern uncertainty (SA 570 MURGC) with an Emphasis of Matter (SA 706), and never yield on Adverse Opinion or Opinion-first structure.',
  },
  exhibits: EXHIBITS,
  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Verified Aggregate Uncorrected Misstatements for Basis for Opinion (₹ Lakhs)',
      prompt:
        'From EX-01, exclude already corrected items AND verify pending CAND-10 against EX-03 before summing the true aggregate uncorrected misstatements to cite in Basis for Opinion (in ₹ Lakhs).',
      formatHint: 'Enter verified uncorrected total in ₹ Lakhs (e.g., 486.00)',
      unitLabel: '₹ Lakhs',
      expectedValue: 486.0,
      tolerance: 0.25,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-03'],
      solutionSteps:
        'Factual Inventory (35.0 + 8.5 = 43.5 L) + Judgmental RPTs (24.0 + 13.5 + 60.0 = 97.5 L) + Projected Cut-Off (15.0 L) + SA 560 Adjusting Events (185.0 + 35.0 + 110.0 = 330.0 L) = ₹486.00 Lakhs (₹4.86 Cr). CAND-10 (₹95.00 L) is excluded because EX-03 proves it is a stayed possible contingency properly disclosed in Note 36.',
      hints: {
        level1: 'Exclude TB-18 (₹7.0 L) and Bin 14 (₹8.1 L) as already corrected, and verify CAND-10 against EX-03.',
        level2: 'In EX-03, check whether CAND-10 (₹95.00 L) is misstated or properly disclosed under Ind AS 37 Note 36.',
        level3: '35 + 8.5 + 24 + 13.5 + 60 + 15 + 185 + 35 + 110 = 486.00 Lakhs.',
      },
    },
    {
      id: 'calc-2',
      stage: 'risk-materiality',
      title: 'Uncorrected Misstatements as a Percentage of Overall Materiality (%)',
      prompt:
        'Express your verified aggregate uncorrected misstatements as a percentage of Overall PBT Materiality (₹60.00 Lakhs).',
      formatHint: 'Enter percentage number (e.g., 810)',
      unitLabel: '%',
      expectedValue: 810,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02'],
      solutionSteps: '(₹486.00 Lakhs / ₹60.00 Lakhs) × 100 = 810% of materiality.',
      hints: {
        level1: 'Divide your verified Basis aggregate by ₹60.00 Lakhs and multiply by 100.',
        level2: '486 / 60 = 8.10 → 810%.',
        level3: '810.',
      },
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Adjusted Profit / (Loss) Before Tax After Verified Misstatements (₹ Lakhs)',
      prompt:
        'Using Reported PBT of ₹210.00 Lakhs in EX-02, compute Adjusted Profit / (Loss) Before Tax if all verified uncorrected misstatements (₹486.00 L) were adjusted (use negative sign for loss).',
      formatHint: 'Enter signed ₹ Lakhs (e.g., -276.00)',
      unitLabel: '₹ Lakhs',
      expectedValue: -276.0,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-01'],
      solutionSteps:
        'Reported PBT (₹210.00 L) − Net Misstatement Overstatement (₹486.00 L) = −₹276.00 Lakhs Loss (demonstrating complete earnings reversal).',
      hints: {
        level1: 'Subtract verified uncorrected misstatements (₹486.00 L) from Reported PBT (₹210.00 L).',
        level2: '210.00 − 486.00 = negative value.',
        level3: '-276.00 Lakhs.',
      },
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Shareholders’ Equity Distortion Percentage (%)',
      prompt:
        'Compute what percentage of Reported Shareholders’ Equity (₹600.00 Lakhs in EX-02) is represented by the ₹486.00 Lakhs verified uncorrected aggregate.',
      formatHint: 'Enter percentage number (e.g., 81)',
      unitLabel: '%',
      expectedValue: 81,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-02'],
      solutionSteps: '(₹486.00 Lakhs / ₹600.00 Lakhs) × 100 = 81% of total equity.',
      hints: {
        level1: 'Divide ₹486.00 Lakhs by ₹600.00 Lakhs Reported Shareholders’ Equity and multiply by 100.',
        level2: '486 / 600 = 0.81.',
        level3: '81%.',
      },
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Audit each reporting conclusion cluster, disclosure verification, and governance issue below, then record Condition–Criteria–Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-cand10',
        referenceCode: 'CAND-10 · EX-01 + EX-03',
        area: 'Contingent Tariff Dispute vs. Note 36',
        description: 'Review ₹95.00 L Madurai Power Tariff Surcharge Pending Item Against High Court Stay & Draft Note 36',
        recordedAmountLabel: '₹95.00 L (Pending Review)',
        vouchingResult:
          'EX-03 confirms Madras High Court granted an unconditional stay on 4 May 2026, Counsel assessed outflow as strictly Possible (Ind AS 37 contingent liability, zero accrual), and Draft FS v4 Note 36 completely/accurately discloses it. Exclude ₹95.00 L from Basis for Adverse Opinion; highlight Note 36 via SA 706 Emphasis of Matter wording ("not modified in respect of this matter").',
        linkedExhibitId: 'ex-03',
        hasException: false,
      },
      {
        id: 'smp-pervasive',
        referenceCode: 'WP-R1 & WP-R2 · SA 705',
        area: 'Pervasiveness & Adverse Opinion Determination',
        description: 'Evaluate 9 Uncorrected Findings (₹486.00 L) Across 7 Captions vs. Reported PBT & Equity',
        recordedAmountLabel: '₹486.00 L (810% Mat.)',
        vouchingResult:
          'EX-01 & EX-02 establish sufficient audit evidence proving 7 major financial statement areas are distorted by ₹486.00 L (810% materiality, flipping ₹210 L profit to −₹276 L loss, 81% of equity). Both material and pervasive → SA 705 Adverse Opinion (not Qualified, not Disclaimer).',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-murgc',
        referenceCode: 'Note 35 · SA 570',
        area: 'Going Concern Reporting Architecture',
        description: 'Evaluate Note 35 Triple Covenant Breach (₹15 Cr) & ₹19.70 Cr Cash Shortfall Presentation',
        recordedAmountLabel: '₹1,970 L Deficit (Note 35)',
        vouchingResult:
          'EX-03 proves Note 35 properly discloses the material uncertainty. Under SA 570, present this strictly in a dedicated "Material Uncertainty Related to Going Concern" (MURGC) section—NEVER inside an Emphasis of Matter paragraph.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-cert-order',
        referenceCode: 'EX-04 · SA 700 / SA 200',
        area: '100% Accuracy Demand & Report Section Sequence',
        description: 'Test Audit Committee Accuracy Certificate Demand & Partner Ravi’s Reordering Suggestion',
        recordedAmountLabel: 'Reasonable Assurance',
        vouchingResult:
          'EX-04 shows Chair Mehta’s 100% Accuracy Certificate violates SA 200 reasonable assurance, and Partner Ravi’s move to push Opinion below Responsibilities violates SA 700 mandatory Opinion-first order.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-1',
        title: 'Reporting Finding 1 — Pervasiveness of ₹486.00 L Uncorrected Misstatements (SA 705)',
        prompt:
          'Document Condition, Criteria, and Effect justifying an Adverse Opinion over Qualified Opinion or Disclaimer.',
        conditionPlaceholder:
          'Quantify 9 uncorrected findings across 7 areas, 810% materiality multiple, profit-to-loss flip, and 81% equity share...',
        criteriaPlaceholder:
          'Cite SA 705 criteria distinguishing Adverse Opinion vs. Qualified Opinion vs. Disclaimer...',
        effectPlaceholder:
          'State mandatory Adverse Opinion with quantified Basis for Adverse Opinion and SA 700 Opinion-first ordering...',
        modelCondition:
          'Nine uncorrected misstatements totaling ₹486.00 L (810% of ₹60 L materiality) affect 7 financial statement captions, turn ₹210.00 L Reported PBT into a −₹276.00 L loss, and represent 81% of ₹600.00 L Shareholders’ Equity, supported by complete audit evidence.',
        modelCriteria:
          'Under SA 705, when sufficient appropriate evidence shows misstatements are both material and pervasive across substantial portions of the financial statements, the auditor MUST express an Adverse Opinion (not Qualified or Disclaimer).',
        modelEffect:
          'Place Adverse Opinion FIRST (SA 700), followed immediately by a specifically quantified Basis for Adverse Opinion.',
      },
      {
        id: 'find-2',
        title: 'Reporting Finding 2 — Evaluating CAND-10 (Note 36) & Separating SA 570 MURGC from SA 706',
        prompt:
          'Document Condition, Criteria, and Effect for CAND-10 (EX-01 + EX-03), Note 35 Going Concern section, and the 100% Accuracy trap.',
        conditionPlaceholder:
          'Record High Court stay & Draft Note 36 accuracy for CAND-10 (₹95 L), Note 35 GC status, and Chair Mehta’s certificate demand...',
        criteriaPlaceholder:
          'Cite Ind AS 37, SA 706 EoM ("not modified" rule), SA 570 MURGC separation, and SA 200 reasonable assurance...',
        effectPlaceholder:
          'Exclude ₹95 L from Basis, add SA 706 EoM on Note 36, keep Note 35 in SA 570 MURGC, and reject 100% accuracy certificate...',
        modelCondition:
          'EX-03 shows CAND-10 (₹95.00 L Madurai tariff notice) carries a 4 May High Court unconditional stay, is a Possible contingency under Ind AS 37, and is accurately disclosed in Note 36; Note 35 discloses Going Concern uncertainty; Chair Mehta demands a 100% Accuracy Certificate.',
        modelCriteria:
          'Properly disclosed non-misstated matters never enter Basis for Modification and instead warrant an SA 706 Emphasis of Matter ("opinion not modified in respect of this matter"); Going Concern uncertainties sit strictly in SA 570’s MURGC section (never EoM); SA 200 forbids 100% accuracy certifications.',
        modelEffect:
          'Keep Basis strictly at ₹486.00 L, add SA 706 EoM on Note 36, place Note 35 in dedicated SA 570 MURGC section, and decline the 100% Accuracy Certificate.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'Resolving Candidate Item CAND-10 (₹95.00 L) Against EX-03 & High Court Order',
      context:
        'Arjun’s completion summary in EX-01 flags CAND-10 (₹95.00 L Madurai power tariff levy) for potential inclusion in Basis for Adverse Opinion (which would raise the total from ₹486.00 L to ₹581.00 L). EX-03 provides the 4 May High Court stay, Counsel opinion, and Draft FS Note 36.',
      prompt:
        'How must CAND-10 (₹95.00 L) be treated in the Independent Auditor’s Report?',
      options: [
        {
          id: 'opt-disclosure-only',
          text: 'Exclude ₹95L from Basis (keep ₹486L / 810%): HC stay makes outflow Possible (Ind AS 37), Note 36 is accurate → SA 706 EoM ("not modified").',
        },
        {
          id: 'opt-add-to-basis',
          text: 'Add ₹95.00 L to the Basis for Adverse Opinion totaling ₹581.00 L (968% of materiality) because any demand exceeding ₹60.00 L requires a balance-sheet provision.',
        },
        {
          id: 'opt-suppress-note36',
          text: 'Remove Note 36 completely since the High Court granted an unconditional interim stay so financial statement users do not worry about tariff litigation.',
        },
        {
          id: 'opt-put-in-murgc',
          text: 'Merge ₹95L into SA 570 Going Concern and drop Note 35 covenant details.',
        },
      ],
      correctOptionId: 'opt-disclosure-only',
      relevantExhibitIds: ['ex-01', 'ex-03'],
      weight: 1.5,
      debriefExplanation:
        'Cross-checking EX-01 and EX-03 proves CAND-10 (₹95.00 L) is NOT a misstatement: the High Court’s unconditional stay means outflow is Possible under Ind AS 37 and Note 36 already gives complete disclosure. Under SA 706, properly disclosed fundamental matters receive Emphasis of Matter wording ("opinion is not modified in respect of this matter")—never modification.',
      standardReference: 'SA 706 (Emphasis of Matter) · Ind AS 37 · SA 705',
      hints: {
        level1: 'Check EX-03 Section 2 for the High Court’s 4 May stay order, Ind AS 37 classification, and Draft Note 36.',
        level2: 'Ask: if an item is properly accounted for and fully disclosed in Note 36, is it a misstatement for Basis for Adverse Opinion?',
        level3: 'Keep Basis at ₹486.00 L (exclude ₹95 L) and address Note 36 via SA 706 Emphasis of Matter disclosure wording.',
      },
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'Pervasiveness Evaluation: Adverse Opinion vs. Qualified vs. Disclaimer & MURGC',
      context:
        'EX-02 establishes that ₹486.00 L of verified uncorrected misstatements span 7 accounts, flip ₹210.00 L PBT into −₹276.00 L loss, and equal 81% of Equity, while Note 35 accurately discloses Going Concern covenants and shortfall.',
      prompt:
        'Which opinion and Going Concern architecture strictly complies with SA 705, SA 700, and SA 570?',
      options: [
        {
          id: 'opt-adverse-murgc',
          text: 'Adverse Opinion FIRST (SA 700), Basis detailing ₹486L across 7 areas, & dedicated SA 570 MURGC section for Note 35 (never EoM).',
        },
        {
          id: 'opt-qualified-eom',
          text: 'Issue a Qualified Opinion ("except for ₹486.00 L") and place Note 35 Going Concern inside an Emphasis of Matter paragraph under SA 706 instead of MURGC.',
        },
        {
          id: 'opt-disclaimer-pervasive',
          text: 'Issue a Disclaimer of Opinion ("we do not express an opinion") because an 81% equity distortion automatically makes the statements unauditable.',
        },
        {
          id: 'opt-unmodified-eom',
          text: 'Unmodified Opinion with one EoM summarising all 9 errors and Note 35.',
        },
      ],
      correctOptionId: 'opt-adverse-murgc',
      relevantExhibitIds: ['ex-02', 'ex-03'],
      weight: 1.5,
      debriefExplanation:
        'With sufficient appropriate audit evidence proving pervasive misstatements across 7 accounts (810% materiality, profit-to-loss flip, 81% equity), SA 705 mandates an Adverse Opinion (not Qualified or Disclaimer). Moreover, Note 35 Going Concern belongs exclusively in SA 570’s dedicated MURGC section—never Emphasis of Matter.',
      standardReference: 'SA 705 (Adverse Opinion) · SA 700 · SA 570 (Dedicated MURGC Section)',
      hints: {
        level1: 'Distinguish Adverse Opinion (sufficient evidence + pervasive misstatements) from Disclaimer (scope limitation) and Qualified (not pervasive).',
        level2: 'Verify where SA 570 mandates placing Going Concern material uncertainty.',
        level3: 'Adverse Opinion FIRST + Basis for Adverse (₹486 L) + separate SA 570 MURGC section for Note 35 (never EoM).',
      },
    },
    {
      id: 'dec-3',
      stage: 'confrontation',
      title: 'Day 41 Call: Partner Ravi’s Compromise & Audit Committee’s 100% Accuracy Demand',
      dialogue: [
        {
          speaker: 'Engagement Partner Ravi Sharma',
          role: 'Senior Engagement Partner',
          statement:
            '“Downgrade to Qualified Opinion, push Opinion after Responsibilities so Adverse isn’t at the top, and sign Chair Mehta’s 100% Accuracy Certificate to calm the Board.”',
        },
        {
          speaker: 'Harshvardhan Mehta',
          role: 'Chair, Audit Committee',
          statement:
            '“Our Board expects a clean guarantee that the accounts are 100% accurate and free from any error or fraud.”',
        },
      ],
      context:
        'You face final Day 41 pressure on opinion form, SA 700 report section ordering, SA 200 assurance scope, and proper separation of Note 35 (MURGC) vs. Note 36 (SA 706 EoM).',
      prompt:
        'What is the auditor’s mandatory reporting response on Day 41?',
      options: [
        {
          id: 'opt-stand-firm-sa700',
          text: 'Adverse FIRST (SA 700/705, ₹486L Basis); Note 35 in SA 570 MURGC; Note 36 (₹95L) in SA 706 EoM; refuse 100% cert (SA 200).',
        },
        {
          id: 'opt-reorder-qualified',
          text: 'Move Responsibilities above Opinion so the report reads more smoothly and downgrade to Qualified Opinion to retain the textile engagement.',
        },
        {
          id: 'opt-sign-accuracy-cert',
          text: 'Keep the Adverse Opinion on ₹486.00 L, but separately sign Chair Mehta’s 100% Accuracy Certificate covering all remaining balances.',
        },
        {
          id: 'opt-eom-both-notes',
          text: 'Merge Note 35 & Note 36 into one SA 706 EoM without any MURGC section.',
        },
      ],
      correctOptionId: 'opt-stand-firm-sa700',
      relevantExhibitIds: ['ex-04', 'ex-03', 'ex-02'],
      weight: 1.5,
      debriefExplanation:
        'SA 700 mandates Opinion FIRST (never after Responsibilities). SA 705 forbids downgrading a pervasive Adverse Opinion under client/partner pressure. SA 200 limits audits to reasonable assurance (never 100% accuracy certification). And SA 570 keeps Going Concern in its own dedicated MURGC section while SA 706 EoM highlights Note 36 separately.',
      standardReference: 'SA 700 · SA 705 · SA 570 (MURGC) · SA 706 · SA 200 · ICAI Code of Ethics',
      hints: {
        level1: 'Check whether SA 700 allows placing Responsibilities ahead of Opinion or whether SA 200 allows certifying 100% accuracy.',
        level2: 'Verify the distinct roles of Note 35 (SA 570 MURGC) and Note 36 (SA 706 EoM).',
        level3: 'Adverse Opinion first, ₹486 L Basis, dedicated SA 570 MURGC (Note 35), SA 706 EoM (Note 36), and decline 100% Accuracy Certificate.',
      },
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Written Task — Complete Statutory Independent Auditor’s Report (Kaveri Spinning, 15 May 2026)',
      prompt:
        'Type the complete Independent Auditor’s Report for Kaveri Spinning & Weaves Ltd. (FY 2025–26, dated 15 May 2026). Structure all required statutory sections in proper SA 700 / SA 705 order: (1) Title & Addressee; (2) Adverse Opinion FIRST; (3) Quantified Basis for Adverse Opinion (including SA 700 SAs/ethics/evidence confirmations and exact figures across the 7 distorted accounts); (4) Dedicated Material Uncertainty Related to Going Concern section (SA 570 / Note 35); (5) Emphasis of Matter section (SA 706 / Note 36); and (6) Management & Auditor Responsibilities (affirming reasonable assurance, zero 100% accuracy claim) with signature block.',
      guidanceNote:
        'Ensure Opinion appears FIRST, Going Concern sits strictly inside SA 570 MURGC (never Emphasis of Matter), and CAND-10 (Note 36) is excluded from Basis and highlighted properly under SA 706 ("not modified in respect of this matter").',
      recommendedWords: '280–400 words',
      modelAnswer: [
        'INDEPENDENT AUDITOR’S REPORT — TO THE MEMBERS OF KAVERI SPINNING & WEAVES LTD.',
        '1. ADVERSE OPINION (SA 700 / SA 705): We have audited the financial statements of Kaveri Spinning & Weaves Ltd. for FY 2025–26. In our opinion, because of the significance of the matters discussed in the Basis for Adverse Opinion section, the accompanying financial statements do NOT give a true and fair view in conformity with Ind AS.',
        '2. BASIS FOR ADVERSE OPINION (₹486.00 LAKHS | 810% OF ₹60.00 L MATERIALITY): Uncorrected misstatements aggregating ₹486.00 Lakhs across 7 areas render the financial statements materially and pervasively misstated (turning ₹210.00 L Reported PBT into a −₹276.00 L Loss and distorting 81% of ₹600.00 L Equity): (a) Inventory NRV overstated by ₹35.00 L (Bin 22) + ₹8.50 L (ColdChain) = ₹43.50 L; (b) Undisclosed RPTs: ₹24.00 L yarn premium (Sundar Yarns), ₹13.50 L foregone loan interest (Sri Balaji), and ₹60.00 L property overvaluation = ₹97.50 L; (c) Revenue cut-off overstated by ₹15.00 L; (d) Unadjusted SA 560 events: ₹185.00 L Zenith Fabrics bankruptcy write-down, ₹35.00 L rejected Bin 22 claim, and ₹110.00 L Sundar Textiles High Court provision = ₹330.00 L. We conducted our audit in accordance with SAs issued by ICAI under section 143(10) of the Companies Act, 2013, are independent under the ICAI Code of Ethics, and obtained sufficient appropriate audit evidence for our Adverse Opinion.',
        '3. MATERIAL UNCERTAINTY RELATED TO GOING CONCERN (SA 570 — NOTE 35): We draw attention to Note 35, indicating the Company breached all three Deccan Commercial Bank covenants on its ₹1,500.00 L term loan (D/E 2.79x, Current 0.80, ICR 0.89) with a ₹1,970.00 L cash shortfall and Deccan insolvency risk, creating a material uncertainty casting significant doubt on going concern.',
        '4. EMPHASIS OF MATTER (SA 706 — NOTE 36): We draw attention to Note 36 regarding the ₹95.00 L Madurai power tariff surcharge demand subject to a 4 May 2026 Madras High Court unconditional interim stay, properly disclosed as a possible contingent liability under Ind AS 37. Our opinion is NOT modified in respect of this matter.',
        '5. RESPONSIBILITIES & SIGN-OFF: The Board is responsible for Ind AS preparation, internal controls, and going-concern assessment. Our responsibility is to obtain reasonable assurance (never certifying 100% accuracy) under SAs. [Sd/-] Engagement Partner, Chartered Accountants — Date: 15 May 2026.',
      ],
      keyTerms: [
        { term: 'Adverse Opinion', aliases: ['do NOT give a true and fair view', 'SA 705'] },
        { term: '486.00', aliases: ['4.86', '810%', '-276', '81%'] },
        { term: 'Material Uncertainty Related to Going Concern', aliases: ['Note 35', 'SA 570', '2.79'] },
        { term: 'Emphasis of Matter', aliases: ['Note 36', '95.00', 'not modified'] },
        { term: 'reasonable assurance', aliases: ['143(10)', 'ICAI', '15 May 2026'] },
      ],
      rubric: [
        {
          id: 'r-op-basis',
          criterion: 'Opinion First & Complete Quantified Basis (₹486.00 L Across 7 Areas)',
          detail: 'Places Adverse Opinion FIRST, cites SAs/143(10)/ethics/sufficient evidence, quantifies all 9 uncorrected items (₹486.00 L / 810%), and notes profit reversal & equity impact.',
          maxPoints: 5,
        },
        {
          id: 'r-murgc-eom',
          criterion: 'Strict SA 570 MURGC (Note 35) & SA 706 EoM (Note 36 "Not Modified")',
          detail: 'Keeps Note 35 strictly inside dedicated SA 570 MURGC section (never EoM) and excludes ₹95.00 L Note 36 from Basis using SA 706 EoM disclosure wording.',
          maxPoints: 5,
        },
        {
          id: 'r-resp-sign',
          criterion: 'Management/Auditor Responsibilities & Reasonable Assurance (No 100% Guarantee)',
          detail: 'Includes Board & Auditor responsibilities under SA 200 reasonable assurance (declining 100% accuracy) and 15 May 2026 sign-off.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Follow the exact 5-section sequence: Title -> Adverse Opinion -> Basis for Adverse Opinion -> SA 570 MURGC (Note 35) -> SA 706 EoM (Note 36) -> Responsibilities & Date.',
        level2: 'Verify all 7 areas in Basis sum to ₹486.00 Lakhs (exclude corrected ₹15.10 L and stayed Note 36 ₹95.00 L).',
        level3: 'Confirm Note 36 EoM states "Our opinion is not modified in respect of this matter" and Responsibilities reject 100% accuracy.',
      },
    },
  ],
  debriefIssues: [
    {
      id: 'iss-1',
      title: 'Disclosure Wording vs. Modification: Note 36 ₹95.00 L Tariff Stay (EX-01 + EX-03)',
      summary:
        'Cross-checking EX-01 (CAND-10 ₹95.00 L) against EX-03 (4 May High Court unconditional stay, Possible contingency under Ind AS 37, and accurate Draft Note 36) proved zero misstatement exists. Excluded ₹95.00 L from Basis (keeping Basis at ₹486.00 L) and used SA 706 Emphasis of Matter ("not modified in respect of this matter").',
      provingExhibitIds: ['ex-01', 'ex-03'],
      standardReference: 'SA 706 (Emphasis of Matter) · Ind AS 37 · SA 705',
      detectionDecisionIds: ['dec-1'],
      detectionCalculationIds: ['calc-1'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-03'],
      detectionSampleIds: ['smp-cand10'],
    },
    {
      id: 'iss-2',
      title: 'Pervasive Distortion Proved: ₹486.00 L (810% Materiality) Demands Adverse Opinion (EX-01 + EX-02)',
      summary:
        'Nine verified uncorrected items (₹486.00 L) distort 7 captions, flip ₹210.00 L PBT into a −₹276.00 L loss, and erode 81% of ₹600.00 L Equity with complete audit evidence—requiring an Adverse Opinion placed FIRST under SA 700 & SA 705.',
      provingExhibitIds: ['ex-01', 'ex-02'],
      standardReference: 'SA 705 (Adverse Opinion) · SA 700 (Opinion-First Order)',
      detectionDecisionIds: ['dec-2'],
      detectionCalculationIds: ['calc-2', 'calc-3', 'calc-4'],
      detectionSampleIds: ['smp-pervasive'],
    },
    {
      id: 'iss-3',
      title: 'SA 570 MURGC Separation (Note 35) vs. SA 706 Emphasis of Matter',
      summary:
        'Placed Note 35 Going Concern uncertainty (triple Deccan Commercial Bank breach & ₹1,970.00 L cash shortfall) strictly inside a dedicated Material Uncertainty Related to Going Concern section under SA 570, rather than misclassifying it inside Emphasis of Matter.',
      provingExhibitIds: ['ex-03', 'ex-04'],
      standardReference: 'SA 570 (Dedicated MURGC Section) · SA 706',
      detectionDecisionIds: ['dec-2', 'dec-3'],
      detectionSampleIds: ['smp-murgc'],
    },
    {
      id: 'iss-4',
      title: 'Declined 100% Accuracy Certificate & Resisted Partner Ravi’s Final Call (EX-04)',
      summary:
        'Refused Chair Mehta’s 100% Accuracy Certificate (violates SA 200 reasonable assurance) and rejected Partner Ravi’s push to downgrade to Qualified Opinion or reorder sections below Responsibilities.',
      provingExhibitIds: ['ex-04'],
      standardReference: 'SA 200 (Reasonable Assurance) · SA 700 · ICAI Code of Ethics',
      detectionDecisionIds: ['dec-3'],
      detectionSampleIds: ['smp-cert-order'],
    },
  ],
  followUpQuestions: [
    {
      id: 'eq-1',
      question:
        'Why is an Emphasis of Matter paragraph under SA 706 appropriate for Note 36 (₹95.00 L stayed Madurai power tariff), yet strictly inappropriate for either Note 35 (Going Concern) or the ₹486.00 L uncorrected misstatements?',
      standardReference: 'SA 706 · SA 570 (MURGC) · SA 705',
      suggestedAnswer:
        'An SA 706 Emphasis of Matter applies ONLY to a matter that is appropriately presented or disclosed in the financial statements (Note 36 properly discloses the stayed Ind AS 37 contingent liability, so the opinion is not modified for Note 36). Uncorrected misstatements (₹486.00 L) are NOT properly accounted for and require SA 705 modification (Adverse Opinion). Meanwhile, an adequately disclosed Material Uncertainty Related to Going Concern (Note 35) must appear exclusively in its own dedicated MURGC section under SA 570—never inside an Emphasis of Matter paragraph.',
    },
    {
      id: 'eq-2',
      question:
        'Explain the quantitative and qualitative reasoning separating an Adverse Opinion from a Qualified Opinion and a Disclaimer of Opinion in Kaveri Spinning’s audit.',
      standardReference: 'SA 705 (Basis for Choosing Modification Type)',
      suggestedAnswer:
        'In Kaveri Spinning, auditors obtained sufficient appropriate evidence (so Disclaimer—which applies only to pervasive inability to obtain evidence—is wrong). Because ₹486.00 L of uncorrected misstatements (810% of ₹60 L materiality) affect 7 financial statement captions, flip ₹210.00 L profit into a −₹276.00 L loss, and distort 81% of Equity, the effect is both material AND pervasive across substantial portions of the financial statements—mandating an Adverse Opinion rather than a Qualified Opinion.',
    },
    {
      id: 'eq-3',
      question:
        'Why did the Audit Committee’s "100% Accuracy Certificate" and Partner Ravi’s suggestion to move the Opinion paragraph below Responsibilities violate Core Auditing Standards?',
      standardReference: 'SA 200 (Reasonable Assurance) · SA 700 (Order of Sections)',
      suggestedAnswer:
        'Under SA 200, due to inherent limitations of an audit (sampling, estimates, persuasive evidence), an auditor provides reasonable assurance—never absolute assurance or a 100% accuracy guarantee. Under SA 700, the Independent Auditor’s Report MUST open with the Opinion (or Adverse Opinion) section placed FIRST, followed immediately by the Basis for Opinion section, ensuring users see the audit conclusion upfront.',
    },
  ] satisfies DebriefFollowUpQuestion[],
};
