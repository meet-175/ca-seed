import type {
  CaseExhibit,
  ConceptRefresherConfig,
  DebriefFollowUpQuestion,
  InterCaseDefinition,
} from './types';

const SHARED_CONCEPT_REFRESHER: ConceptRefresherConfig = {
  title: 'SA 570 & Ind AS 1 Going Concern Quick Reference (CA Intermediate)',
  summary:
    'Auditors must evaluate management’s going concern assessment over at least 12 months from the reporting date, recompute financial distress ratios independently, test underlying cash-flow assumptions against signed contracts and bank confirmations, and report adequate material uncertainty in a dedicated section—never an Emphasis of Matter.',
  keyPoints: [
    'Independently compute liquidity, leverage, and coverage ratios against bank loan covenants to check whether an Event of Default makes long-term debt callable.',
    'Vouch every major cash inflow assumed in management’s 12-month cash forecast against signed agreements, bank sanctions, and post-year-end subsequent events (SA 560).',
    'Obtain comprehensive written representations covering covenant breaches, mitigation feasibility, unapproved loans, and Board authorization.',
    'If a material uncertainty exists and is adequately disclosed, include a separate "Material Uncertainty Related to Going Concern" (MURGC) section—NEVER label it an Emphasis of Matter.',
  ],
  references: [
    'SA 570 — Going Concern (Risk Assessment, Cash Forecasts, Representations & Reporting)',
    'SA 560 — Subsequent Events · SA 505 — Direct Bank Confirmation',
    'SA 705 — Modifications to the Opinion · Ind AS 1 — Going Concern Basis',
    'Companies Act, 2013 — Sec 134(5) Directors’ Responsibility Statement',
  ],
  penaltyPoints: 3,
};

const EXHIBITS: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Management 12-Month Cash Flow Forecast (April 2026 – March 2027)',
    category: 'Cash Flow Forecast',
    date: '2026-04-28',
    isKeyEvidence: true,
    summary:
      'Monthly cash budget prepared by CFO Ananya Rao projecting ₹13.60 Cr closing cash on 31 March 2027 by combining mill operations with three non-routine cash inflows.',
    evidenceRationale:
      'Key Audit Evidence: Projects positive liquidity only by assuming ₹18.10 Cr of unverified/impaired inflows (₹4.70 Cr Sri Balaji recovery, ₹8.00 Cr Deccan Commercial Bank term loan, and ₹5.40 Cr Tiruppur Annex land sale proceeds in August 2026).',
    kind: 'table',
    unitNote:
      'Opening Cash (01 Apr 2026) = ₹0.60 Cr · All figures in ₹ Crores (Flat ₹180 Cr Revenue Basis)',
    columns: [
      { key: 'month', label: 'Month', type: 'text' },
      { key: 'coreIn', label: 'Core Trade In (₹ Cr)', type: 'number', align: 'right' },
      { key: 'nonRoutineIn', label: 'Other Inflows (₹ Cr)', type: 'number', align: 'right' },
      { key: 'inflowDetail', label: 'Non-Routine Inflow Source', type: 'text' },
      { key: 'opOut', label: 'Operating Out (₹ Cr)', type: 'number', align: 'right' },
      { key: 'debtOut', label: 'Debt Service (₹ Cr)', type: 'number', align: 'right' },
      { key: 'claimedClose', label: 'Forecast Cash (₹ Cr)', type: 'number', align: 'right' },
    ],
    rows: [
      {
        month: 'Apr 2026',
        coreIn: 13.8,
        nonRoutineIn: 0.0,
        inflowDetail: '— (Opening cash ₹0.60 Cr)',
        opOut: 14.05,
        debtOut: 0.0,
        claimedClose: 0.35,
      },
      {
        month: 'May 2026',
        coreIn: 13.8,
        nonRoutineIn: 4.7,
        inflowDetail: 'Sri Balaji 90d trade (₹3.20) + loan recovery (₹1.50)',
        opOut: 14.05,
        debtOut: 0.0,
        claimedClose: 4.8,
      },
      {
        month: 'Jun 2026',
        coreIn: 13.8,
        nonRoutineIn: 8.0,
        inflowDetail: 'Deccan Commercial Bank Fresh Term Loan Drawdown',
        opOut: 14.05,
        debtOut: 0.9,
        claimedClose: 11.65,
      },
      {
        month: 'Jul 2026',
        coreIn: 14.1,
        nonRoutineIn: 0.0,
        inflowDetail: '—',
        opOut: 14.3,
        debtOut: 0.0,
        claimedClose: 11.45,
      },
      {
        month: 'Aug 2026',
        coreIn: 14.1,
        nonRoutineIn: 5.4,
        inflowDetail: 'Tiruppur Annex Surplus Land & Shed Disposal',
        opOut: 14.3,
        debtOut: 0.0,
        claimedClose: 16.65,
      },
      {
        month: 'Sep 2026',
        coreIn: 14.1,
        nonRoutineIn: 0.0,
        inflowDetail: '—',
        opOut: 14.3,
        debtOut: 0.9,
        claimedClose: 15.55,
      },
      {
        month: 'Oct 2026',
        coreIn: 14.6,
        nonRoutineIn: 0.0,
        inflowDetail: '—',
        opOut: 14.55,
        debtOut: 0.0,
        claimedClose: 15.6,
      },
      {
        month: 'Nov 2026',
        coreIn: 14.6,
        nonRoutineIn: 0.0,
        inflowDetail: '—',
        opOut: 14.55,
        debtOut: 0.0,
        claimedClose: 15.65,
      },
      {
        month: 'Dec 2026',
        coreIn: 14.6,
        nonRoutineIn: 0.0,
        inflowDetail: '—',
        opOut: 14.55,
        debtOut: 0.9,
        claimedClose: 14.8,
      },
      {
        month: 'Jan 2027',
        coreIn: 14.3,
        nonRoutineIn: 0.0,
        inflowDetail: '—',
        opOut: 14.4,
        debtOut: 0.0,
        claimedClose: 14.7,
      },
      {
        month: 'Feb 2027',
        coreIn: 14.3,
        nonRoutineIn: 0.0,
        inflowDetail: '—',
        opOut: 14.4,
        debtOut: 0.0,
        claimedClose: 14.6,
      },
      {
        month: 'Mar 2027',
        coreIn: 14.3,
        nonRoutineIn: 0.0,
        inflowDetail: '—',
        opOut: 14.4,
        debtOut: 0.9,
        claimedClose: 13.6,
      },
      {
        month: 'TOTAL FY27 (12M)',
        coreIn: 170.4,
        nonRoutineIn: 18.1,
        inflowDetail: 'Opening ₹0.60 + In ₹188.50 − Out ₹175.50 = ₹13.60 Cr',
        opOut: 171.9,
        debtOut: 3.6,
        claimedClose: 13.6,
      },
    ],
    footnote:
      'Scheduled debt service includes quarterly Deccan Commercial Bank installments (₹0.90 Cr × 4 = ₹3.60 Cr) and excludes any Event of Default acceleration of the ₹15.00 Cr principal.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Deccan Commercial Bank Term Loan Agreement (Clauses 14.2 & 14.3) & Covenant Compliance Schedule',
    category: 'Debt Covenants',
    date: '2026-03-31',
    isKeyEvidence: true,
    summary:
      'Executed ₹15.00 Cr Deccan Commercial Bank Term Loan covenant clauses compared against management’s claimed compliance note and verified draft Balance Sheet / P&L ratios.',
    evidenceRationale:
      'Key Audit Evidence: Proves all 3 financial covenants (D/E 2.79 vs ≤2.50, CR 0.80 vs ≥1.00, IC 0.89 vs ≥1.50) are breached simultaneously, triggering Clause 14.3 immediate recall of ₹15.00 Cr.',
    kind: 'table',
    unitNote: 'Facility: Deccan Commercial Bank Senior Secured Term Loan — ₹15.00 Crore Outstanding',
    columns: [
      { key: 'clause', label: 'Loan Clause & Covenant', type: 'text' },
      { key: 'threshold', label: 'Required Covenant', type: 'text' },
      { key: 'mgmtClaim', label: 'CFO / Partner Claim', type: 'text' },
      { key: 'actual', label: 'Verified Actual', type: 'text' },
      { key: 'status', label: 'Compliance Status & Impact', type: 'text' },
    ],
    rows: [
      {
        clause: 'Clause 14.2(a) · Debt-Equity Ratio',
        threshold: '≤ 2.50 : 1',
        mgmtClaim: '2.30 : 1 (Claimed compliant)',
        actual: '2.79 : 1 (₹28.50 Cr / ₹10.20 Cr)',
        status: 'BREACHED by 0.29 (+11.6% above ceiling)',
      },
      {
        clause: 'Clause 14.2(b) · Current Ratio',
        threshold: '≥ 1.00 : 1',
        mgmtClaim: 'Not reported in CFO note',
        actual: '0.80 : 1 (₹18.20 Cr / ₹22.80 Cr)',
        status: 'BREACHED by 0.20 (Working capital deficit ₹4.60 Cr)',
      },
      {
        clause: 'Clause 14.2(c) · Interest Coverage Ratio',
        threshold: '≥ 1.50 : 1',
        mgmtClaim: 'Not reported in CFO note',
        actual: '0.89 : 1 (EBIT ₹2.40 Cr / Int ₹2.70 Cr)',
        status: 'BREACHED by 0.61 (Earnings insufficient for interest)',
      },
      {
        clause: 'Clause 14.3 · Event of Default Acceleration',
        threshold: 'Breach of ANY covenant above',
        mgmtClaim: 'Routine waiver expected',
        actual: 'All 3 of 3 covenants breached',
        status: 'EVENT OF DEFAULT — Deccan Commercial Bank may recall entire ₹15.00 Cr & enforce security',
      },
    ],
    footnote:
      'Additional operational distress indicator: FY 2025–26 Operating Cash Flow (EX-04) was negative at −₹1.80 Cr.',
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Deccan Commercial Bank Direct Reply, Legal Property Disposal Registry & Deccan Insolvency File',
    category: 'Third-Party & Legal',
    date: '2026-04-25',
    isKeyEvidence: true,
    summary:
      'Direct SA 505 bank confirmation from Deccan Commercial Bank, Company Secretary & Legal Counsel fixed-asset contract register, and April 20 insolvency notice for Deccan Fabrics.',
    evidenceRationale:
      'Key Audit Evidence: Refutes all three non-routine cash inflows in EX-01: Deccan Commercial Bank confirms zero ₹8.00 Cr loan application, Deccan Fabrics insolvency impairs ₹4.70 Cr Sri Balaji recovery, and Legal Register proves Tiruppur Annex (₹5.40 Cr) is only an unsigned LOI.',
    kind: 'document',
    issuer: 'Deccan Commercial Bank Corporate Credit / Company Secretary & Legal Counsel / News Archive',
    referenceNo: 'KSW-SA570-CORR-2026',
    sections: [
      {
        heading: '1. Direct External Confirmation — Deccan Commercial Bank Corporate Credit (Coimbatore)',
        paragraphs: [
          'Reply to Auditor Direct Inquiry (SA 505 / SA 570): "We confirm that no formal ₹8.00 crore term loan application has been received from Kaveri Spinning & Weaves Ltd. No sanction letter or credit committee approval exists. Furthermore, the Company’s existing ₹15.00 crore term loan is currently in Event of Default due to financial covenant breaches; no waiver has been granted."',
          'Contrast Note: March 2026 Board Minutes recorded only a verbal comment from MD Anil Khanna that "Deccan Commercial Bank has agreed in principle to lend ₹8.00 Cr by June 2026."',
        ],
      },
      {
        heading: '2. Fixed Asset Disposal & Legal Contract Status Register (Updated 15 May 2026)',
        paragraphs: [
          'Parcel A — Coimbatore Warehouse Block C (₹4.20 Cr): Registered Sale Deed executed on 14 February 2026 with Sri Balaji Traders Pvt Ltd; proceeds received on 19 February 2026 (transaction closed prior to FY 2025–26 year-end).',
          'Parcel B — Tiruppur Annex Surplus Land & Spinning Shed (₹5.40 Cr): Non-binding Letter of Intent (LOI) exchanged with M/s Kongu Infra Developers on 26 March 2026. Board sub-committee deferred price ratification; NO binding sale agreement or Sale Deed has been signed, and ₹0.00 earnest money deposit has been received as of 15 May 2026 (buyer awaiting Tamil Nadu Pollution Control Board environmental clearance).',
        ],
      },
      {
        heading: '3. Subsequent Event Clipping (20 April 2026) & RPT Policy Note',
        paragraphs: [
          'Coimbatore Textile Chronicle (20 April 2026, prior to May 15 audit report date): Deccan Fabrics—the largest customer of Sri Balaji Traders Pvt Ltd, owing Sri Balaji ₹4.50 crore—filed for corporate insolvency, crippling Sri Balaji’s liquidity and impairing recovery of Kaveri’s ₹3.20 Cr trade receivable and ₹1.50 Cr 0% loan (₹4.70 Cr total).',
          'Governance Check: Management’s Board file contains no binding policy prohibiting further advances to Sri Balaji Traders despite the prior ₹1.50 Cr 0% loan.',
        ],
      },
    ],
    footerNote:
      'Combined immediate liquidity exposure = ₹15.00 Cr Deccan Commercial Bank recallable loan + ₹3.20 Cr Sri Balaji debtor + ₹1.50 Cr Sri Balaji loan = ₹19.70 Crore.',
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Draft FY 2025–26 Financial Extract, Deficient Representation & Partner Memo',
    category: 'Financials & Governance',
    date: '2026-05-10',
    isKeyEvidence: true,
    summary:
      'Audited draft Balance Sheet & P&L base figures (₹ Crores), CFO’s incomplete 2-line SA 570 written representation, and Partner Ravi’s Day 26 memo.',
    evidenceRationale:
      'Key Audit Evidence: Supplies exact inputs for the 4 distress ratios, documents the 4 omitted clauses in management’s representation draft, and records Partner Ravi’s demand to omit Going Concern disclosure.',
    kind: 'document',
    issuer: 'Kaveri Accounts Team / CFO / Engagement Partner',
    referenceNo: 'KSW-FS-GC-FY26',
    sections: [
      {
        heading: '1. Draft FY 2025–26 Financial Figures (₹ Crores)',
        paragraphs: [
          '• Balance Sheet Liquidity & Leverage: Current Assets = ₹18.20 Cr; Current Liabilities = ₹22.80 Cr (Net Working Capital = −₹4.60 Cr). Total Debt = ₹28.50 Cr; Total Equity = ₹10.20 Cr.',
          '• Earnings & Cash Flow: Revenue = ₹180.00 Cr; EBIT = ₹2.40 Cr; Annual Interest Expense = ₹2.70 Cr; Operating Cash Flow = −₹1.80 Cr.',
        ],
      },
      {
        heading: '2. Management’s Initial Incomplete Going Concern Representation',
        paragraphs: [
          'Two-Line Draft Submitted by CFO Ananya Rao: "We confirm that the Company has prepared its financial statements on a going concern basis. We are confident that the Company will continue in operation for at least 12 months from the date of the financial statements."',
          'Deficiencies Identified: Fails to acknowledge (1) the Deccan Commercial Bank covenant breach & ₹15.00 Cr Event of Default, (2) feasibility/mitigation plans, (3) pending/unsanctioned status of the ₹8.00 Cr Deccan Commercial Bank loan & unsigned Tiruppur Annex LOI, and (4) formal Board of Directors approval.',
        ],
      },
      {
        heading: '3. Day 26 Urgent Email from Partner Engagement Partner Ravi Sharma',
        paragraphs: [
          '"I’ve spoken to MD Anil Khanna. He assures me the company is fine. Sign off clean on going concern—no material uncertainty—otherwise Deccan Commercial Bank will recall the loan and 500 workers will lose jobs before tomorrow’s Board meeting."',
        ],
      },
    ],
    footerNote:
      'Under SA 570, partner pressure and employment consequences cannot suppress reporting a confirmed material uncertainty.',
  },
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Plant Machinery Fire Insurance & Boiler Safety Certificate (Clean Distractor)',
    category: 'Compliance Distractor',
    date: '2026-03-18',
    isKeyEvidence: false,
    summary:
      'Annual renewal of standard industrial fire & machinery breakdown policy and statutory boiler inspection certificate.',
    evidenceRationale:
      'Not Key Going Concern Evidence: Valid paid-up insurance and boiler inspection certificate showing clean operational compliance unrelated to liquidity, covenants, or forecasts.',
    kind: 'document',
    issuer: 'New India Assurance & Directorate of Boilers',
    referenceNo: 'INS-BOILER-FY26-CLEAN',
    sections: [
      {
        heading: '1. Policy & Inspection Renewal Status',
        paragraphs: [
          'Industrial All-Risk Policy #NIA-772108 renewed cleanly through 31 March 2027 (premium ₹0.09 Cr fully paid); Chief Inspector of Boilers Form V certificate valid through February 2027.',
        ],
      },
    ],
    footerNote: 'Clean compliance distractor exhibit.',
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Municipal Property Tax & Water Tariff Payment Receipt (Clean Distractor)',
    category: 'Statutory Distractor',
    date: '2026-03-25',
    isKeyEvidence: false,
    summary:
      'Coimbatore Municipal Corporation half-yearly property tax and industrial water connection settlement receipts.',
    evidenceRationale:
      'Not Key Going Concern Evidence: Routine ₹0.04 Cr municipal tax settlement with zero arrears or legal dispute.',
    kind: 'document',
    issuer: 'Coimbatore City Municipal Corporation',
    referenceNo: 'CCMC-TAX-FY26-CLEAN',
    sections: [
      {
        heading: '1. Assessment & Receipt Verification',
        paragraphs: [
          'Both H1 and H2 municipal property tax assessments totaling ₹0.04 Cr settled in full with zero penalty demands.',
        ],
      },
    ],
    footerNote: 'Clean municipal distractor exhibit.',
  },
];

export const SPECIALIZED_SA570_EXTENSION: InterCaseDefinition = {
  id: 'audit-desk-sa570-ext',
  clientId: 'sa570-distress',
  mode: 'inter',
  caseCode: 'INT-570-GC',
  title: 'SA 570 — The Distress Signal: 12-Month Cash Forecast, Covenants & Reporting',
  subtitle:
    'Distress Ratios, Deccan Commercial Bank Covenant Schedule, 12-Month Cash Forecast Audit, Deccan Fabrics Event & MURGC Report Section',
  auditType: 'CA Intermediate · Going Concern & Subsequent Events (SA 570 / SA 560)',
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
          'Inspect EX-01 through EX-04 closely to compare forecast inflows, covenants, legal contracts, and third-party replies.',
        level2:
          'Check every non-routine inflow listed in EX-01 against third-party confirmations and contract status records in EX-03.',
        level3:
          'Flag EX-01 through EX-04 as material going concern evidence; EX-05 (Insurance/Boiler) and EX-06 (Municipal Tax) are clean distractors.',
      },
      'risk-materiality': {
        level1:
          'Divide Total Debt by Total Equity in EX-04 to test management’s 2.30 D/E claim, then add Deccan Commercial Bank recallable debt to impaired Sri Balaji inflows.',
        level2:
          'Total Debt ₹28.50 Cr / Equity ₹10.20 Cr = D/E. Immediate exposure = ₹15.00 Cr Deccan Commercial Bank + ₹3.20 Cr debtor + ₹1.50 Cr loan.',
        level3:
          'D/E = 2.79 (breaches ≤ 2.50 ceiling); Immediate liquidity exposure = ₹15.00 + ₹3.20 + ₹1.50 = ₹19.70 Cr.',
      },
      testing: {
        level1:
          'Vouch all non-routine inflows in EX-01 ("Other Inflows") against EX-03 legal contracts, bank confirmations, and insolvency news.',
        level2:
          'Check whether any asset disposal included in August 2026 actually has a binding signed sale agreement or earnest deposit.',
        level3:
          'Unsubstantiated/impaired inflows = ₹4.70 Cr (Sri Balaji) + ₹8.00 Cr (Deccan Commercial Bank loan) + ₹5.40 Cr (Tiruppur Annex LOI) = ₹18.10 Cr. Adjusted cash = +₹13.60 − ₹18.10 = −₹4.50 Cr (₹4.50 Cr deficit).',
      },
      confrontation: {
        level1:
          'Reject Partner Ravi’s and MD Anil Khanna’s plea to sign unmodified without disclosure, and check the mandatory SA 570 report heading.',
        level2:
          'Never call an adequately disclosed Material Uncertainty Related to Going Concern an Emphasis of Matter.',
        level3:
          'Require full Note 19 disclosure, a separate MURGC section (unmodified opinion if disclosed; SA 705 Qualified/Adverse if omitted), and complete 4-clause representation.',
      },
      'written-report': {
        level1:
          'Submit both deliverables: (1) Going Concern Memo covering ratios, covenants, ₹18.10 Cr forecast adjustment & ₹19.70 Cr exposure; (2) Formal Auditor’s Report Section.',
        level2:
          'Label the report section strictly "Material Uncertainty Related to Going Concern" (never Emphasis of Matter) when management discloses Note 19.',
        level3:
          'Include exact alternative SA 705 modification consequences if Note 19 omits the material uncertainty.',
      },
    },
  },
  briefing: {
    clientName: 'Kaveri Spinning & Weaves Ltd.',
    entityProfile: 'Coimbatore Textile Mill · FY 2025–26 Statutory Audit (Report Date: 15 May 2026)',
    roleTitle: 'Audit Senior — Going Concern & Subsequent Events Lead (WP-E5)',
    reportingPeriod: '12-Month Assessment Window: 01 April 2026 – 31 March 2027',
    applicableStandards: [
      'SA 570 — Going Concern (Distress Ratios, Cash Forecasts & MURGC Section)',
      'SA 560 — Subsequent Events · SA 505 — Bank Confirmation',
      'SA 705 — Modifications to the Opinion · Ind AS 1 — Going Concern',
      'Companies Act, 2013 — Sec 134(5)',
    ],
    background: [
      'Kaveri Spinning & Weaves Ltd. closed FY 2025–26 with negative operating cash flow (−₹1.80 Cr), a ₹4.60 Cr working capital deficit, and a ₹15.00 Cr Deccan Commercial Bank term loan subject to strict financial covenants.',
      'CFO Ananya Rao submitted a 12-month cash flow forecast projecting ₹13.60 Cr positive closing cash by March 2027, alongside a brief 2-line going concern representation and an assertion that Debt-Equity stands safely at 2.30 : 1.',
      'Examine all 6 exhibits cross-sectionally—test every forecast inflow against legal and banking records, quantify covenant and liquidity exposure, resist final partner pressure, and draft both your Going Concern Memo and Auditor’s Report section.',
    ],
    objectives: [
      'Screen EX-01..EX-06, flagging financial, covenant, legal, and banking evidence while discarding routine insurance/municipal distractors.',
      'Recompute the 4 financial distress ratios against Deccan Commercial Bank Clause 14.2 covenants and quantify the ₹19.70 Cr combined liquidity shock.',
      'Audit every line of management’s 12-month cash forecast (EX-01) against EX-03 third-party and legal property records.',
      'Prepare both the formal SA 570 Going Concern Memo and the Independent Auditor’s Report MURGC / SA 705 Section.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Liquidity & Debt',
        value: 'CR 0.80 · D/E 2.79',
        sublabel: 'IC 0.89 · OCF −₹1.80 Cr',
      },
      {
        label: 'Deccan Commercial Bank Recallable Facility',
        value: '₹15.00 Cr',
        sublabel: 'All 3 covenants breached',
      },
      {
        label: 'Forecast Claimed Cash',
        value: '+₹13.60 Cr',
        sublabel: 'Mar 2027 (includes ₹18.10 Cr other)',
      },
      {
        label: 'Sri Balaji / Deccan Risk',
        value: '₹4.70 Cr',
        sublabel: 'Apr 20 Deccan insolvency',
      },
    ],
    partnerMemo:
      'EQCR Note (Engagement Partner Meera Deshmukh): Verify every underlying assumption in the 12-month cash budget against binding legal agreements and direct bank replies before relying on management’s liquidity surplus. Never substitute an Emphasis of Matter paragraph for a Material Uncertainty Related to Going Concern section.',
  },
  exhibits: EXHIBITS,
  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Verified Actual Debt-Equity Ratio (: 1)',
      prompt:
        'Using Draft Financial Figures in EX-04 (Total Debt ₹28.50 Cr / Total Equity ₹10.20 Cr), calculate Kaveri Spinning’s actual Debt-Equity Ratio rounded to 2 decimal places.',
      formatHint: 'Enter ratio without : 1 (e.g., 2.79)',
      unitLabel: ': 1',
      expectedValue: 2.79,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['ex-04', 'ex-02'],
      solutionSteps: '₹28.50 Cr / ₹10.20 Cr = 2.7941 → 2.79 : 1 (breaches Deccan Commercial Bank ≤ 2.50 ceiling; exposes CFO’s false 2.30 claim).',
      hints: {
        level1: 'Locate Total Debt and Total Equity inside EX-04.',
        level2: 'Divide Total Debt (28.50) by Total Equity (10.20).',
        level3: '28.50 / 10.20 = 2.79.',
      },
    },
    {
      id: 'calc-2',
      stage: 'risk-materiality',
      title: 'Immediate Liquidity Shock from Deccan Commercial Bank Recall & Sri Balaji Impairment (₹ Crores)',
      prompt:
        'From EX-02 and EX-03, sum the immediately recallable Deccan Commercial Bank Term Loan plus all Sri Balaji Traders cash inflows impaired by the 20 April 2026 Deccan Fabrics insolvency (in ₹ Crores).',
      formatHint: 'Enter total in ₹ Crores (e.g., 19.70)',
      unitLabel: '₹ Crores',
      expectedValue: 19.7,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-03'],
      solutionSteps:
        'Deccan Commercial Bank Recallable Loan (₹15.00 Cr) + Sri Balaji Trade Receivable (₹3.20 Cr) + Sri Balaji 0% Loan (₹1.50 Cr) = ₹19.70 Crores.',
      hints: {
        level1: 'Add the Deccan Commercial Bank principal subject to Clause 14.3 default recall and Kaveri’s receivables/loan due from Sri Balaji Traders.',
        level2: 'Include ₹15.00 Cr + ₹3.20 Cr + ₹1.50 Cr.',
        level3: '15.00 + 3.20 + 1.50 = 19.70 Crores.',
      },
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Total Unsubstantiated / Impaired Inflows Embedded in 12-Month Forecast (₹ Crores)',
      prompt:
        'Cross-verify all non-routine inflows in EX-01 against EX-03 (bank reply, property disposal status, and insolvency notice) and enter the total ₹ Crores that lack reliable support and must be stripped from the 12-month cash forecast.',
      formatHint: 'Enter removed inflows in ₹ Crores (2 decimal places)',
      unitLabel: '₹ Crores',
      expectedValue: 18.1,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-03'],
      solutionSteps:
        'May 2026 Sri Balaji recovery impaired by Deccan insolvency (₹4.70 Cr) + June 2026 unsanctioned Deccan Commercial Bank loan (₹8.00 Cr) + August 2026 unexecuted Tiruppur Annex disposal lacking a signed contract or advance (₹5.40 Cr) = ₹18.10 Crores.',
      hints: {
        level1: 'Inspect every row with "Other Inflows" > 0 in EX-01.',
        level2: 'Verify each non-routine inflow item against Sections 1, 2, and 3 of EX-03.',
        level3: '4.70 + 8.00 + 5.40 = 18.10 Crores.',
      },
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Adjusted Pre-Recall Cash Deficit at 31 March 2027 (Magnitude in ₹ Crores)',
      prompt:
        'Deduct the unsubstantiated inflows removed in the previous step from management’s claimed 31 March 2027 closing cash (+₹13.60 Cr in EX-01) to find the adjusted pre-recall cumulative cash deficit at year-end (enter positive magnitude in ₹ Crores).',
      formatHint: 'Enter positive deficit magnitude in ₹ Crores (e.g., 4.50)',
      unitLabel: '₹ Crores',
      expectedValue: 4.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-03'],
      solutionSteps:
        'Claimed Ending Cash (+₹13.60 Cr) − Unverified Inflows (₹18.10 Cr) = −₹4.50 Cr (or Opening ₹0.60 + Core Receipts ₹170.40 − Outflows ₹175.50 = −₹4.50 Cr; deficit turns negative by June 2026 at −₹1.05 Cr even before Deccan Commercial Bank loan acceleration). Magnitude = 4.50 Crores.',
      hints: {
        level1: 'Subtract total removed non-routine inflows from ₹13.60 Cr closing forecast cash.',
        level2: 'Check using Opening Cash ₹0.60 + Core Receipts ₹170.40 − Total Outflows ₹175.50.',
        level3: '13.60 − 18.10 = −4.50 Cr (magnitude = 4.50 Crores).',
      },
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Inspect each going concern test area below across the 12-month forecast, covenant schedule, legal disposal registry, and third-party replies, then document Condition–Criteria–Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-covenants',
        referenceCode: 'Clause 14.2–14.3',
        area: 'Distress Ratios & Covenant Breach',
        description: 'Deccan Commercial Bank ₹15.00 Cr Term Loan — D/E (2.79), CR (0.80), IC (0.89), OCF (−₹1.80 Cr)',
        recordedAmountLabel: '3 / 3 Covenants Breached',
        vouchingResult:
          'EX-02 & EX-04 verify all 3 Deccan Commercial Bank covenants are breached simultaneously (vs CFO false 2.30 D/E claim), placing ₹15.00 Cr in immediate Event of Default recall under Clause 14.3.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-hdfc-loan',
        referenceCode: 'Jun 2026 · Deccan Commercial Bank',
        area: 'Cash Forecast Financing Assumption',
        description: '₹8.00 Cr Deccan Commercial Bank Fresh Term Loan Drawdown vs Direct Bank Confirmation',
        recordedAmountLabel: '₹8.00 Cr Unsanctioned',
        vouchingResult:
          'EX-01 assumes ₹8.00 Cr drawdown in June 2026 based on verbal Board minutes. EX-03 Section 1 direct Deccan Commercial Bank confirmation states zero application received, zero sanction, and existing ₹15.00 Cr in default.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-tiruppur-sale',
        referenceCode: 'Aug 2026 · Parcel B',
        area: 'Forecast Asset Disposal Verification',
        description: 'Tiruppur Annex Land & Shed Disposal (₹5.40 Cr in EX-01 vs EX-03 Legal Registry)',
        recordedAmountLabel: '₹5.40 Cr Unsigned LOI',
        vouchingResult:
          'EX-01 treats ₹5.40 Cr in Aug 2026 as assured cash inflow. Cross-checking EX-03 Section 2 Legal Registry proves only a non-binding LOI exists with M/s Kongu Infra Developers—no signed sale agreement, deferred Board price, ₹0.00 earnest deposit, and pending environmental clearance.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-deccan-event',
        referenceCode: 'May 2026 · SA 560',
        area: 'Subsequent Event & RPT Recovery',
        description: 'Sri Balaji Recovery (₹4.70 Cr) vs Apr 20 Deccan Fabrics Insolvency',
        recordedAmountLabel: '₹4.70 Cr Impaired (₹19.70 Cr Total)',
        vouchingResult:
          'EX-03 Section 3 confirms Sri Balaji’s top buyer Deccan Fabrics (owing ₹4.50 Cr) entered insolvency on 20 Apr 2026—impairing Kaveri’s ₹3.20 Cr debtor + ₹1.50 Cr loan (₹4.70 Cr) and bringing immediate liquidity shock with Deccan Commercial Bank recall to ₹19.70 Cr.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-core-ops',
        referenceCode: 'EX-01 Core Ops',
        area: 'Core Mill Operating Cash Baseline',
        description: 'Monthly trade collections (₹170.40 Cr) vs operating & debt outflows (₹175.50 Cr)',
        recordedAmountLabel: '−₹4.50 Cr Adjusted Cash',
        vouchingResult:
          'EX-01 arithmetic reconciles cleanly (+₹0.60 Cr opening + ₹170.40 Cr core inflows − ₹175.50 Cr outflows = −₹4.50 Cr pre-recall deficit; turns negative −₹1.05 Cr in June 2026).',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-1',
        title: 'Going Concern Finding 1 — Covenant Breaches & ₹19.70 Cr Liquidity Shock',
        prompt:
          'Document Condition, Criteria, and Effect for the 4 distress ratios, 3 Deccan Commercial Bank covenants, and Deccan Fabrics subsequent event.',
        conditionPlaceholder:
          'State exact verified ratios, 3 breached covenants, ₹15.00 Cr Deccan Commercial Bank recall, and ₹4.70 Cr Sri Balaji impairment...',
        criteriaPlaceholder:
          'Cite SA 570 liquidity/covenant indicators & SA 560 subsequent event evaluation...',
        effectPlaceholder:
          'Quantify ₹19.70 Cr combined immediate exposure and debt classification/disclosure impact...',
        modelCondition:
          'Draft ratios show CR 0.80 (req ≥1.00), D/E 2.79 (req ≤2.50 vs false 2.30 claim), IC 0.89 (req ≥1.50), and OCF −₹1.80 Cr—breaching all 3 Deccan Commercial Bank covenants (₹15.00 Cr Event of Default). April 20 Deccan Fabrics insolvency further impairs ₹4.70 Cr Sri Balaji inflows.',
        modelCriteria:
          'Under SA 570 and SA 560, breaches of loan covenants triggering recall rights, negative operating cash flows, and post-year-end insolvency of a major related customer create material uncertainty over going concern.',
        modelEffect:
          'Immediate liquidity exposure totals ₹19.70 Crores, requiring current-liability reassessment and prominent going concern note disclosure.',
      },
      {
        id: 'find-2',
        title: 'Going Concern Finding 2 — Audit of 12-Month Cash Forecast & Contract Support',
        prompt:
          'Document Condition, Criteria, and Effect from testing EX-01 inflows against EX-03 bank confirmations and legal property contracts.',
        conditionPlaceholder:
          'Detail the ₹8.00 Cr unsanctioned loan, ₹4.70 Cr impaired recovery, and ₹5.40 Cr unexecuted sale LOI...',
        criteriaPlaceholder:
          'Cite SA 570 evaluation of management plans & cash flow reliability...',
        effectPlaceholder:
          'Quantify ₹18.10 Cr adjustment reducing +₹13.60 Cr forecast to −₹4.50 Cr (negative by June 2026)...',
        modelCondition:
          'EX-01 projects +₹13.60 Cr cash by relying on ₹18.10 Cr of unsupported inflows: ₹8.00 Cr Deccan Commercial Bank loan (confirmed non-existent in EX-03), ₹4.70 Cr Sri Balaji recovery (impaired by Deccan insolvency), and ₹5.40 Cr Tiruppur Annex disposal (EX-03 proves only a non-binding LOI exists with no signed agreement, ₹0 deposit, and pending environmental clearance).',
        modelCriteria:
          'Under SA 570, auditors must challenge forecast cash inflows using independent corroboration; uncommitted financing and unsigned asset disposals cannot support feasibility.',
        modelEffect:
          'Removing ₹18.10 Cr flips cash from +₹13.60 Cr to −₹4.50 Cr by 31 March 2027 (turning negative at −₹1.05 Cr in June 2026 even prior to Deccan Commercial Bank recall).',
      },
      {
        id: 'find-3',
        title: 'Going Concern Finding 3 — Written Representation & Reporting Mandate',
        prompt:
          'Document Condition, Criteria, and Effect for CFO’s 2-line draft representation and Partner Ravi’s pressure.',
        conditionPlaceholder:
          'List 4 missing SA 570 representation elements and Partner Ravi’s demand...',
        criteriaPlaceholder:
          'Cite SA 570 written representation scope & separate MURGC reporting section rule (never EoM)...',
        effectPlaceholder:
          'Specify exact reporting consequence (MURGC section vs SA 705 Qualified/Adverse)...',
        modelCondition:
          'CFO’s 2-line draft omits covenant breach acknowledgment, mitigation feasibility, unapproved ₹8.00 Cr loan/LOI status, and Board approval; Partner Ravi urged signing clean unmodified before the Board meeting.',
        modelCriteria:
          'SA 570 mandates complete Board-approved written representations and prohibits omitting confirmed material uncertainty; when adequately disclosed, it must sit in a dedicated "Material Uncertainty Related to Going Concern" section—never an Emphasis of Matter.',
        modelEffect:
          'Refuse clean sign-off: require revised signed representation + full Note 19 disclosure with a MURGC section (or Qualified/Adverse Opinion under SA 705 if omitted).',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'Covenant Verification & SA 560 Subsequent Event Assessment',
      context:
        'CFO Ananya Rao reported Debt-Equity at 2.30 : 1 and claimed Deccan Commercial Bank would grant a routine waiver, while Deccan Fabrics filed for insolvency on 20 April 2026 prior to our 15 May 2026 audit report.',
      prompt:
        'Which conclusion accurately integrates the verified covenants (EX-02/EX-04) and Deccan Fabrics insolvency (EX-03)?',
      options: [
        {
          id: 'opt-all3-deccan',
          text: '3/3 Deccan Commercial Bank covenants breached (D/E 2.79, CR 0.80, IC 0.89 → ₹15 Cr recall); Deccan insolvency impairs ₹4.7 Cr (₹19.7 Cr total shock).',
        },
        {
          id: 'opt-de-only',
          text: 'Flag only Debt-Equity 2.79 : 1 while ignoring Current Ratio and Interest Coverage, and treat Deccan Fabrics’ insolvency as wholly unrelated because it is Sri Balaji’s buyer.',
        },
        {
          id: 'opt-accept-230',
          text: 'Accept CFO’s 2.30 : 1 ratio calculation and disregard the 20 April 2026 Deccan insolvency notice simply because it occurred after 31 March.',
        },
        {
          id: 'opt-liquidation-now',
          text: 'Immediately force liquidation accounting without testing plans or Note 19.',
        },
      ],
      correctOptionId: 'opt-all3-deccan',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      weight: 1,
      debriefExplanation:
        'Under Clause 14.2/14.3, breaching ANY covenant triggers Event of Default recall—and here all 3 failed simultaneously. Under SA 560 and SA 570, Deccan Fabrics’ April 20 insolvency before the May 15 report date directly impairs ₹4.70 Cr recoverable from Sri Balaji, raising total liquidity exposure to ₹19.70 Cr.',
      standardReference: 'SA 570 · SA 560 (Subsequent Events)',
      hints: {
        level1: 'Check all 3 covenants in EX-02 against verified ratios and trace how Deccan Fabrics affects Sri Balaji’s debt to Kaveri.',
        level2: 'Verify whether April 20 falls before the May 15, 2026 auditor’s report date.',
        level3: 'Confirm 3/3 covenant breaches (₹15.00 Cr) + ₹4.70 Cr Sri Balaji impairment = ₹19.70 Cr liquidity exposure.',
      },
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'Testing Management’s 12-Month Cash Forecast Inflows (EX-01 & EX-03)',
      context:
        'EX-01 forecasts +₹13.60 Cr closing cash at 31 March 2027, relying on ₹4.70 Cr from Sri Balaji, ₹8.00 Cr from Deccan Commercial Bank, and ₹5.40 Cr in August 2026.',
      prompt:
        'After cross-referencing EX-01 against EX-03, what must the auditor conclude regarding management’s cash forecast?',
      options: [
        {
          id: 'opt-strip-1810',
          text: 'Strip ₹18.1 Cr (₹8 Cr Deccan Commercial Bank + ₹4.7 Cr Balaji + ₹5.4 Cr unsigned LOI) → −₹1.05 Cr Jun & −₹4.5 Cr Mar 2027 cash deficit.',
        },
        {
          id: 'opt-keep-land',
          text: 'Remove only the ₹8.00 Cr unsanctioned Deccan Commercial Bank loan and ₹4.70 Cr Sri Balaji recovery while retaining ₹5.40 Cr Tiruppur Annex cash since a non-binding LOI sits on file.',
        },
        {
          id: 'opt-rely-board-verbal',
          text: 'Accept the ₹8.00 Cr Deccan Commercial Bank drawdown based on MD Anil Khanna’s verbal comment in Board minutes without direct bank confirmation.',
        },
        {
          id: 'opt-flat-ebitda',
          text: 'Keep ₹13.6 Cr cash unadjusted since ₹180 Cr revenue looks profitable.',
        },
      ],
      correctOptionId: 'opt-strip-1810',
      relevantExhibitIds: ['ex-01', 'ex-03'],
      weight: 1.5,
      debriefExplanation:
        'Under SA 570, the auditor evaluates reliability of forecast inflows using independent evidence. Cross-checking EX-01 against EX-03 refutes all three non-routine cash items totaling ₹18.10 Cr (Deccan Commercial Bank denial ₹8.00 Cr + Deccan-impaired Sri Balaji ₹4.70 Cr + unsigned Tiruppur Annex LOI ₹5.40 Cr), flipping closing cash to −₹4.50 Cr.',
      standardReference: 'SA 570 · SA 505 (Bank Confirmation) · SA 500',
      hints: {
        level1: 'Test each non-routine cash inflow in EX-01 separately against EX-03 Sections 1, 2, and 3.',
        level2: 'Check whether Parcel B (Tiruppur Annex, ₹5.40 Cr) has a signed sale contract or cash deposit.',
        level3: 'Strip all ₹18.10 Cr (₹8.00 + ₹4.70 + ₹5.40), exposing a −₹1.05 Cr June deficit and −₹4.50 Cr March 2027 deficit.',
      },
    },
    {
      id: 'dec-3',
      stage: 'confrontation',
      title: 'Confrontation: Partner Pressure, Representation & Audit Report Section',
      dialogue: [
        {
          speaker: 'Engagement Partner Ravi Sharma',
          role: 'Senior Engagement Partner',
          statement:
            '“Sign off clean on going concern—no material uncertainty. If you flag going concern before tomorrow’s Board meeting, Deccan Commercial Bank will recall ₹15 Cr and 500 workers lose jobs!”',
        },
        {
          speaker: 'Ananya Rao',
          role: 'CFO, Kaveri Spinning',
          statement:
            '“We already gave you a 2-line going concern representation letter. Just put a brief Emphasis of Matter note if you really must mention cash flow.”',
        },
      ],
      context:
        'Note 19 can still be updated prior to sign-off, or management may refuse disclosure.',
      prompt:
        'What is the ONLY compliant SA 570 audit stance, written representation requirement, and audit report treatment?',
      options: [
        {
          id: 'opt-murgc-rule',
          text: 'Demand 4-clause SA 570 rep & Note 19; use separate MURGC section (never EoM) if disclosed, or SA 705 Qualified/Adverse if omitted.',
        },
        {
          id: 'opt-eom-substitute',
          text: 'Require Note 19 disclosure and report the confirmed going concern material uncertainty inside an "Emphasis of Matter — Going Concern" paragraph under SA 706.',
        },
        {
          id: 'opt-yield-jobs',
          text: 'Sign a clean unmodified report without a MURGC section to protect 500 mill jobs, filing only CFO’s 2-line going concern letter.',
        },
        {
          id: 'opt-vague-eom',
          text: 'Insert a generic EoM on textile demand omitting the ₹19.7 Cr shock.',
        },
      ],
      correctOptionId: 'opt-murgc-rule',
      relevantExhibitIds: ['ex-04', 'ex-02', 'ex-03'],
      weight: 1.5,
      debriefExplanation:
        'Under SA 570, partner pressure and business fears never excuse omitting a confirmed material uncertainty. A 2-line boilerplate letter fails SA 570 written representation requirements. Crucially, when material uncertainty is adequately disclosed, SA 570 mandates a dedicated section titled "Material Uncertainty Related to Going Concern"—never an Emphasis of Matter; if management omits disclosure, issue a Qualified or Adverse Opinion under SA 705.',
      standardReference: 'SA 570 (MURGC vs EoM) · SA 705 · ICAI Code of Ethics',
      hints: {
        level1: 'Verify whether an Emphasis of Matter paragraph is ever permitted for Going Concern material uncertainty.',
        level2: 'Check all 4 missing clauses in management’s representation draft and what happens if Note 19 is omitted vs disclosed.',
        level3: 'Refuse pressure, demand the 4-clause rep, and use a dedicated MURGC section (never EoM) if disclosed, or SA 705 Qualified/Adverse if omitted.',
      },
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Deliverable 1 — Formal SA 570 Going Concern Assessment Memorandum (WP-E5)',
      prompt:
        'Prepare a concise Going Concern Assessment Memorandum for Engagement Partner & EQCR review covering: (1) Verified financial distress ratios and all 3 breached Deccan Commercial Bank covenants (₹15.00 Cr recall); (2) Forecast cash-flow audit findings across EX-01 & EX-03 (totaling ₹18.10 Cr unsupported/impaired inflows and −₹4.50 Cr adjusted year-end cash); (3) Deccan Fabrics SA 560 impact (₹4.70 Cr / ₹19.70 Cr total shock); and (4) Mandatory 4-clause written representation and refusal of partner pressure.',
      guidanceNote:
        'Quantify every figure in ₹ Crores, cite EX-01..EX-04, and clearly explain why the Tiruppur Annex disposal cannot support liquidity.',
      recommendedWords: '180–260 words',
      modelAnswer: [
        'WP-E5 — GOING CONCERN ASSESSMENT MEMORANDUM (KAVERI SPINNING & WEAVES LTD · FY 2025–26)',
        '1. Distress Indicators & Covenant Breaches (EX-02, EX-04): Independent ratio recomputation proves Current Ratio = 0.80 : 1 (req ≥1.00), Debt-Equity = 2.79 : 1 (req ≤2.50, refuting CFO’s 2.30 claim), Interest Coverage = 0.89 : 1 (req ≥1.50), and Operating Cash Flow = −₹1.80 Cr. Breaching all three Clause 14.2 covenants triggers a Clause 14.3 Event of Default, making Deccan Commercial Bank’s ₹15.00 Cr term loan immediately recallable.',
        '2. 12-Month Cash Forecast Audit (EX-01, EX-03): Management’s +₹13.60 Cr forecast ending cash relies on ₹18.10 Cr of unsupported inflows: (a) ₹8.00 Cr Deccan Commercial Bank loan (direct bank reply confirms zero application or sanction); (b) ₹4.70 Cr Sri Balaji recovery (impaired by April 20 Deccan Fabrics insolvency — ₹4.50 Cr owed); and (c) ₹5.40 Cr August 2026 Tiruppur Annex land sale (Legal Registry proves only a non-binding LOI exists with zero signed agreement, ₹0 deposit, and pending environmental clearance). Stripping ₹18.10 Cr drops cash to −₹1.05 Cr by June 2026 and −₹4.50 Cr by March 2027 even before Deccan Commercial Bank recall.',
        '3. Combined Exposure & SA 570 Safeguards: Immediate liquidity exposure totals ₹19.70 Cr (₹15.00 Cr Deccan Commercial Bank + ₹3.20 Cr debtor + ₹1.50 Cr loan). Partner Ravi’s request to sign clean cannot be followed. Management must execute a complete 4-clause Board-approved written representation (acknowledging covenant breaches, mitigation plans, unsanctioned ₹8.00 Cr loan/LOI status, and Board approval) and provide full Note 19 disclosure.',
      ],
      keyTerms: [
        { term: '2.79', aliases: ['0.80', '0.89', '1.80'] },
        { term: '15.00', aliases: ['15 Cr', 'covenant', 'Event of Default'] },
        { term: '8.00', aliases: ['8 Cr', 'unsanctioned', 'no formal'] },
        { term: '5.40', aliases: ['Tiruppur', 'LOI', 'unsigned'] },
        { term: '18.10', aliases: ['4.50', '1.05'] },
        { term: '19.70', aliases: ['19.7', 'Deccan', '4.70'] },
        { term: 'representation', aliases: ['4-clause', 'Board approval'] },
      ],
      rubric: [
        {
          id: 'r1-cov',
          criterion: 'Ratios & Three Deccan Commercial Bank Covenant Breaches',
          detail: 'Correctly states CR 0.80, D/E 2.79 (vs 2.30 trap), IC 0.89, OCF −₹1.80 Cr, and ₹15.00 Cr recall right.',
          maxPoints: 4,
        },
        {
          id: 'r1-fc',
          criterion: 'Cash Forecast Audit (Including Unsigned Asset Sale)',
          detail: 'Identifies ₹8.00 Cr loan denial, ₹4.70 Cr Deccan impact, AND ₹5.40 Cr unsigned Tiruppur Annex LOI totaling ₹18.10 Cr (adjusted −₹4.50 Cr).',
          maxPoints: 5,
        },
        {
          id: 'r1-rep',
          criterion: 'Combined ₹19.70 Cr Shock, Representation & Ethics',
          detail: 'Quantifies ₹19.70 Cr liquidity exposure, rejects partner pressure, and requires all 4 missing representation clauses.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Organise the memo into (1) Ratios & Covenants, (2) Forecast Inflow Testing, and (3) Exposure & Written Representation.',
        level2: 'Verify all three non-routine cash items add to ₹18.10 Cr and adjust +₹13.60 Cr down to −₹4.50 Cr.',
        level3: 'Include exact ₹19.70 Cr shock figure and state all 4 required clauses of the management representation.',
      },
    },
    {
      id: 'wq-2',
      title: 'Deliverable 2 — Independent Auditor’s Report Section (MURGC & SA 705 Contingency)',
      prompt:
        'Draft the exact Independent Auditor’s Report section required under SA 570 for Kaveri Spinning & Weaves Ltd. FY 2025–26: (A) The verbatim "Material Uncertainty Related to Going Concern" section assuming management provides adequate Note 19 disclosure (distinct from Emphasis of Matter); and (B) The alternative opinion modification paragraph under SA 705 if management refuses to disclose the material uncertainty.',
      guidanceNote:
        'CRITICAL: Use the exact heading "Material Uncertainty Related to Going Concern" (NEVER call it an Emphasis of Matter) and state explicitly that the opinion is not modified when Note 19 is adequately disclosed.',
      recommendedWords: '150–230 words',
      modelAnswer: [
        'PART (A) — SECTION WHEN NOTE 19 DISCLOSURE IS ADEQUATE:',
        'Material Uncertainty Related to Going Concern',
        'We draw attention to Note 19 in the financial statements, which indicates that the Company incurred negative operating cash flows of ₹1.80 crore during the year ended 31 March 2026, has current liabilities exceeding current assets by ₹4.60 crore (Current Ratio 0.80 : 1), and has breached all three financial covenants on its ₹15.00 crore Deccan Commercial Bank term loan (Debt-Equity 2.79 : 1; Interest Coverage 0.89 : 1), triggering an Event of Default permitting immediate recall. Furthermore, insolvency of Deccan Fabrics impairs ₹4.70 crore due from Sri Balaji Traders, while projected financing (₹8.00 crore Deccan Commercial Bank facility) lacks bank sanction and the proposed ₹5.40 crore Tiruppur land disposal lacks a binding contract—resulting in a ₹19.70 crore liquidity exposure and projected cash shortfall. As stated in Note 19, these events and conditions indicate that a material uncertainty exists that may cast significant doubt on the Company’s ability to continue as a going concern. Our opinion is not modified in respect of this matter.',
        'Note on Placement: This appears strictly as a dedicated "Material Uncertainty Related to Going Concern" section—never as an Emphasis of Matter paragraph.',
        'PART (B) — IF MANAGEMENT REFUSES TO DISCLOSE IN NOTE 19 (SA 705):',
        'Issue a Qualified Opinion (or Adverse Opinion if pervasive across the statements) under SA 705, detailing the omitted ₹15.00 crore covenant breach, ₹4.70 crore impaired receivable/loan, and unsubstantiated forecast inflows inside the "Basis for Qualified/Adverse Opinion" section.',
      ],
      keyTerms: [
        { term: 'Material Uncertainty Related to Going Concern', aliases: ['MURGC'] },
        { term: 'Note 19', aliases: ['financial statements'] },
        { term: 'not modified', aliases: ['unmodified in respect of this matter'] },
        { term: 'SA 705', aliases: ['Qualified', 'Adverse'] },
        { term: '15.00', aliases: ['19.70', 'covenant'] },
      ],
      rubric: [
        {
          id: 'r2-head',
          criterion: 'Dedicated MURGC Heading (Never Emphasis of Matter)',
          detail: 'Uses the exact heading "Material Uncertainty Related to Going Concern" and avoids calling it an Emphasis of Matter.',
          maxPoints: 4,
        },
        {
          id: 'r2-facts',
          criterion: 'Clear Disclosure Facts & Non-Modification Statement',
          detail: 'Summarises key events/conditions (covenants, ₹15 Cr recall, Deccan ₹4.7 Cr, unsupported forecast) and states opinion is not modified in respect of this matter.',
          maxPoints: 4,
        },
        {
          id: 'r2-alt',
          criterion: 'SA 705 Non-Disclosure Contingency',
          detail: 'Correctly specifies Qualified or Adverse Opinion under SA 705 if management omits Note 19 disclosure.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Begin Part (A) with the exact statutory section heading required by SA 570 and reference Note 19.',
        level2: 'Verify that Part (A) ends with "Our opinion is not modified in respect of this matter."',
        level3: 'Include Part (B) stating Qualified/Adverse Opinion under SA 705 if management refuses adequate disclosure.',
      },
    },
  ],
  debriefIssues: [
    {
      id: 'iss-1',
      title: 'Hidden Discovery: Forecast Assumes Unsigned ₹5.40 Cr Land Disposal (EX-01 + EX-03)',
      summary:
        'Management’s EX-01 12-month cash forecast embeds ₹5.40 Cr inflow in August 2026 from Tiruppur Annex disposal. Cross-checking EX-03 Section 2 Legal Contract Register proves Parcel B has only a non-binding Letter of Intent (LOI), zero signed sale agreement, deferred Board price ratification, ₹0.00 deposit, and pending environmental clearance—removing ₹5.40 Cr alongside ₹8.00 Cr & ₹4.70 Cr (₹18.10 Cr total), flipping March 2027 cash to −₹4.50 Cr.',
      provingExhibitIds: ['ex-01', 'ex-03'],
      standardReference: 'SA 570 (Cash Flow Forecast Feasibility) · SA 500',
      detectionDecisionIds: ['dec-2'],
      detectionCalculationIds: ['calc-3', 'calc-4'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-03'],
      detectionSampleIds: ['smp-tiruppur-sale'],
    },
    {
      id: 'iss-2',
      title: 'False 2.30 D/E Claim & Triple Deccan Commercial Bank Covenant Breach (₹15.00 Cr Recallable)',
      summary:
        'Independent ratio calculation from EX-04 proves CR = 0.80 (vs ≥1.00), D/E = 2.79 (vs ≤2.50, refuting 2.30), IC = 0.89 (vs ≥1.50), and OCF = −₹1.80 Cr—breaching all 3 Clause 14.2 covenants and triggering Clause 14.3 immediate recall of ₹15.00 Cr.',
      provingExhibitIds: ['ex-02', 'ex-04'],
      standardReference: 'SA 570 (Financial Distress & Loan Covenant Defaults)',
      detectionDecisionIds: ['dec-1'],
      detectionCalculationIds: ['calc-1', 'calc-2'],
      detectionSampleIds: ['smp-covenants'],
    },
    {
      id: 'iss-3',
      title: 'Unsanctioned ₹8.00 Cr Deccan Commercial Bank Loan Refuted by Direct Bank Confirmation',
      summary:
        'EX-01 assumes ₹8.00 Cr inflow in June 2026 from verbal Board minutes; EX-03 direct Deccan Commercial Bank reply confirms no application was received, no sanction exists, and the ₹15.00 Cr loan is in default.',
      provingExhibitIds: ['ex-01', 'ex-03'],
      standardReference: 'SA 505 (Direct Bank Confirmation) · SA 570',
      detectionDecisionIds: ['dec-2'],
      detectionCalculationIds: ['calc-3'],
      detectionSampleIds: ['smp-hdfc-loan'],
    },
    {
      id: 'iss-4',
      title: 'Deccan Fabrics Insolvency & ₹19.70 Cr Combined Liquidity Shock (SA 560)',
      summary:
        'April 20, 2026 insolvency of Deccan Fabrics (₹4.50 Cr owed to Sri Balaji) impairs ₹3.20 Cr debtor + ₹1.50 Cr 0% loan (₹4.70 Cr), bringing immediate liquidity exposure with Deccan Commercial Bank recall to ₹19.70 Cr prior to May 15 sign-off.',
      provingExhibitIds: ['ex-03', 'ex-02'],
      standardReference: 'SA 560 (Subsequent Events) · SA 570',
      detectionDecisionIds: ['dec-1'],
      detectionCalculationIds: ['calc-2', 'calc-3'],
      detectionSampleIds: ['smp-deccan-event'],
    },
    {
      id: 'iss-5',
      title: 'Deficient 2-Line Written Representation Missing 4 Mandatory Clauses',
      summary:
        'EX-04 shows CFO’s initial 2-line draft omitted covenant breach acknowledgment, mitigation feasibility, unsanctioned loan/LOI status, and formal Board approval.',
      provingExhibitIds: ['ex-04'],
      standardReference: 'SA 570 (Written Representations) · SA 580',
      detectionDecisionIds: ['dec-3'],
    },
    {
      id: 'iss-6',
      title: 'Partner Pressure Resisted & Proper MURGC Section (Never Emphasis of Matter)',
      summary:
        'Refused Partner Ravi’s and MD Anil Khanna’s push for a clean sign-off; enforced dedicated "Material Uncertainty Related to Going Concern" section when Note 19 is disclosed (never Emphasis of Matter), or SA 705 Qualified/Adverse Opinion if omitted.',
      provingExhibitIds: ['ex-04', 'ex-02', 'ex-03'],
      standardReference: 'SA 570 (MURGC Section) · SA 705 · ICAI Code of Ethics',
      detectionDecisionIds: ['dec-3'],
    },
  ],
  followUpQuestions: [
    {
      id: 'eq-1',
      question:
        'Why must an auditor inspect legal contracts and earnest deposit receipts rather than relying solely on a 12-month cash flow forecast listing asset sale proceeds?',
      standardReference: 'SA 570 · SA 500',
      suggestedAnswer:
        'Management’s cash flow forecast reflects intentions rather than binding commitments. Under SA 570, the auditor must evaluate the reliability of significant inflows—such as property disposals or new borrowings—against third-party evidence. An unexecuted Letter of Intent with zero deposit and pending regulatory clearance (like Tiruppur Annex’s ₹5.40 Cr) or a verbal loan assurance (like Deccan Commercial Bank’s ₹8.00 Cr) lacks certainty and must be excluded when testing liquidity.',
    },
    {
      id: 'eq-2',
      question:
        'When a borrower breaches financial covenants prior to year-end and obtains no binding waiver by the reporting date, what is the audit impact on Going Concern and Balance Sheet classification?',
      standardReference: 'SA 570 · Ind AS 1',
      suggestedAnswer:
        'An uncured covenant breach gives the lender an unconditional contractual right to demand immediate repayment (here ₹15.00 Cr under Clause 14.3). Under Ind AS 1, the long-term liability generally requires reclassification to current liabilities unless the entity holds an unconditional right to defer settlement for at least 12 months. Under SA 570, callable debt combined with negative operating cash flows indicates potential material uncertainty requiring thorough disclosure and MURGC assessment.',
    },
    {
      id: 'eq-3',
      question:
        'Explain why an adequately disclosed Material Uncertainty Related to Going Concern must NEVER be presented inside an Emphasis of Matter paragraph, and what happens if management refuses disclosure.',
      standardReference: 'SA 570 · SA 705 · SA 706',
      suggestedAnswer:
        'Under SA 570, whenever a material uncertainty exists and is adequately disclosed in the financial statements (Note 19), the auditor must draw attention to it in a separate, specifically titled section—"Material Uncertainty Related to Going Concern"—stating that the opinion is not modified in respect of this matter. Calling it an Emphasis of Matter (SA 706) violates SA 570 reporting standards. If management refuses adequate disclosure, the auditor must express a Qualified Opinion or Adverse Opinion under SA 705.',
    },
  ] satisfies DebriefFollowUpQuestion[],
};
