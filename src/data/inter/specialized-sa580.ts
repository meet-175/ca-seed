import type {
  CaseExhibit,
  ConceptRefresherConfig,
  DebriefFollowUpQuestion,
  InterCaseDefinition,
} from './types';

const SHARED_CONCEPT_REFRESHER: ConceptRefresherConfig = {
  title: 'SA 580 Written Representations Quick Reference (CA Intermediate)',
  summary:
    'Written representations are mandatory audit evidence obtained from management with appropriate responsibilities near the date of the auditor’s report, but they never substitute for other audit evidence—and any proposed representation that contradicts audit evidence undermines reliability.',
  keyPoints: [
    'Mandatory representations cover management’s responsibility for Ind AS financial statements, completeness of information/transactions, known or suspected fraud (SA 240), RPT completeness, uncorrected misstatements summary, liabilities/litigation, subsequent events, and going-concern plans.',
    'Dating & Signatories: Date as near as practicable to (not after) the auditor’s report date (15 May 2026) and obtain signatures from authorised officers holding primary financial/governance responsibility (both MD and CFO per Board authority).',
    'Never accept responsibility-shifting traps ("auditor detects all fraud", "100% accurate", or "no fraud clause needed") and always cross-check every factual assertion in a draft letter against underlying ledgers and third-party confirmations.',
    'If management refuses required representations (such as fraud disclosure) or provides unreliable representations contradicting evidence, discuss with management, escalate to TCWG, evaluate integrity/reliability of all representations, and assess Disclaimer of Opinion under SA 580 & SA 705.',
  ],
  references: [
    'SA 580 — Written Representations',
    'SA 240 — Auditor’s Responsibilities Relating to Fraud',
    'SA 570 — Going Concern (Dedicated MURGC Section)',
    'SA 705 — Modifications to the Opinion · SA 260 — Communication with TCWG',
  ],
  penaltyPoints: 3,
};

const EXHIBITS: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Management Draft v1 Representation Letter & Proposed Clause Addendum (P-1..P-4)',
    category: 'Draft Representations',
    date: '2026-05-12',
    isKeyEvidence: true,
    summary:
      'CFO’s Draft v1 written representation letter (dated 25 April 2026) together with Management’s Proposed Clause Addendum v2 (Clauses P-1 to P-4) submitted on 12 May 2026.',
    evidenceRationale:
      'Key Audit Evidence: Captures all 6 Draft v1 defects (wrong 25 April date, missing fraud/uncorrected misstatements/litigation clauses, false going-concern statement, missing CFO co-signature) plus Proposed Clause P-4 asserting zero encumbrance on ₹1,840 L debtors and ₹125 L FDs—which conflicts with EX-03.',
    kind: 'document',
    issuer: 'Office of CFO Ananya Rao — Kaveri Spinning & Weaves Ltd.',
    referenceNo: 'KSW-SA580-DRAFT-V1-P4',
    sections: [
      {
        heading: '1. Draft v1 Representation Letter Text Submitted by Management',
        paragraphs: [
          'Date Line: 25 April 2026 (Addressed to Statutory Auditors, Kaveri Spinning & Weaves Ltd., FY 2025–26 Audit).',
          '• Clause 1 (FS Prep): "We are responsible for the preparation of the financial statements in accordance with Ind AS."',
          '• Clause 2 (Access): "We have provided you with all relevant information and access to records."',
          '• Clause 3 (Completeness): "All transactions have been recorded and are reflected in the financial statements."',
          '• Clause 4 (RPTs): "We have disclosed all related party relationships and transactions."',
          '• Clause 5 (Subsequent Events): "All subsequent events requiring adjustment or disclosure have been adjusted or disclosed."',
          '• Clause 6 (Going Concern): "The company has adequate resources to continue as a going concern."',
          'Signatory Block: "Signed: Anil Khanna, Managing Director [No CFO signature line included]."',
        ],
      },
      {
        heading: '2. Management’s Proposed Addendum Clauses & Trap Alternatives (12 May 2026)',
        paragraphs: [
          '• Proposed Clause P-1 (Trap Option A): "We are not aware of any fraud, and therefore no fraud representation is necessary."',
          '• Proposed Clause P-2 (Trap Option B): "The auditor is responsible for detecting all fraud, and the financial statements are 100% accurate."',
          '• Proposed Clause P-3 (Uncorrected Misstatements Draft): "Remaining audit differences after Bin 14 and TB-18 are minor administrative rounding items."',
          '• Proposed Clause P-4 (Asset Encumbrance & Title): "All trade receivables of ₹1,840.00 Lakhs (₹18.40 Cr) and Term Fixed Deposits of ₹125.00 Lakhs reported at 31 March 2026 are wholly unencumbered, free of any bank pledge, lien, or third-party charge."',
        ],
      },
    ],
    footerNote:
      'Audit every Draft v1 line item and Proposed Clause P-1..P-4 against supporting ledgers, emails, and external confirmations.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Clause-by-Clause Supporting Ledgers & Email Pack (GL Tie-Out, RPT, SA 450, GC & Legal)',
    category: 'Supporting Ledgers',
    date: '2026-05-10',
    isKeyEvidence: true,
    summary:
      'Supporting general ledger tie-outs, working-paper schedules, and email extracts verifying underlying balances tied to each SA 580 clause.',
    evidenceRationale:
      'Key Audit Evidence: Reconciles Trial Balance carrying amounts (₹1,840.00 L Trade Receivables, ₹125.00 L Term FDs, ₹1,970.00 L Going Concern cash shortfall, ₹156.00 L uncorrected misstatements, ₹110.00 L High Court liability) used to test every Draft v1 and Proposed Addendum clause.',
    kind: 'table',
    unitNote: 'Amounts in ₹ Lakhs · Reconciled to Kaveri Audited Trial Balance & WP-C1/C2/E4/E5',
    columns: [
      { key: 'clauseRef', label: 'Clause & Area', type: 'text' },
      { key: 'ledgerSource', label: 'Supporting Ledger / WP Summary', type: 'text' },
      { key: 'amountL', label: 'Amount (₹ L)', type: 'number', align: 'right' },
      { key: 'emailNote', label: 'Corroborating Email / Note', type: 'text' },
    ],
    rows: [
      {
        clauseRef: 'Clauses 1–3 · GL & Debtors',
        ledgerSource: 'Audited Trade Receivables closing control ledger (18.40 Cr across 42 debtors, net of TB-18 credit note).',
        amountL: 1840.0,
        emailNote: 'Accounts Controller confirmed GL agrees to Debtor Ageing Schedule.',
      },
      {
        clauseRef: 'Clause P-4 Baseline · FDs',
        ledgerSource: 'Treasury Term Deposit Register (4 FDRs held with Deccan Commercial Bank Commercial Branch & National Industrial Bank at 31 Mar 2026).',
        amountL: 125.0,
        emailNote: 'Treasury ledger lists face value ₹125.00 L without notation of lien flags.',
      },
      {
        clauseRef: 'Clause 4 · RPT Ledger',
        ledgerSource: 'Sri Balaji Traders (₹320 L receivable + ₹150 L 0% loan) & Sundar Yarns (₹24 L RPT premium).',
        amountL: 494.0,
        emailNote: 'WP-E4 confirmed undisclosed RPT nature prior to SA 550 confrontation.',
      },
      {
        clauseRef: 'Missing · Uncorrected (SA 450)',
        ledgerSource: 'WP-C1 Schedule of 6 refused misstatements (Factual ₹43.5 L + Judg ₹97.5 L + Projected ₹15.0 L).',
        amountL: 156.0,
        emailNote: 'Exceeds ₹60.00 L PBT materiality by 160%; schedule must be attached.',
      },
      {
        clauseRef: 'Clause 6 · Going Concern Deficit',
        ledgerSource: 'WP-E5 12-Month Rolling Cash Forecast shortfall (₹19.70 Cr) + Deccan Commercial Bank loan covenant breach (₹15.00 Cr).',
        amountL: 1970.0,
        emailNote: 'Note 35 / SA 570 establishes material uncertainty; adequacy claim in Draft v1 is false.',
      },
      {
        clauseRef: 'Missing · Litigation (Sundar)',
        ledgerSource: 'WP-03 & High Court Order (15 April 2026, no appellate stay) fixing Sundar Textiles liability.',
        amountL: 110.0,
        emailNote: 'External counsel confirmed enforceable liability (must cover litigation/claims clause).',
      },
    ],
    footnote:
      'Compare GL carrying figures above against external third-party bank confirmations and governance correspondence in EX-03 and EX-04.',
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Deccan Commercial Bank Direct Balance Confirmation & Registered Charge Extract (3 May 2026)',
    category: 'External Confirmation',
    date: '2026-05-03',
    isKeyEvidence: true,
    summary:
      'Direct SA 505 / SA 570 external bank confirmation received from Deccan Commercial Bank Commercial Branch detailing term loan breaches and specific asset security charges.',
    evidenceRationale:
      'Key Audit Evidence: Cross-referencing Item #2 & #3 against EX-01 proves Proposed Clause P-4 is directly false because ₹50.00 L of Trade Receivables (Batch DR-DCB-09) and ₹75.00 L of Term FDs (FDR #DCB-88412)—totaling ₹125.00 L—are formally pledged/lien-marked to Deccan Commercial Bank.',
    kind: 'document',
    issuer: 'Deccan Commercial Bank Ltd. — Corporate Banking Operations (Direct to Auditor)',
    referenceNo: 'DCB-BAL-CONF-2026-814',
    sections: [
      {
        heading: '1. Term Loan Facility & Covenant Default Status',
        paragraphs: [
          '• Outstanding Term Loan Principal (Account #TL-44091): ₹1,500.00 Lakhs (₹15.00 Crore).',
          '• Covenant Status at 31 March 2026: Three financial covenants (D/E 2.79x, DSCR, and Current Ratio) remain in formal default; recall waiver withheld pending overdue interest cure.',
        ],
      },
      {
        heading: '2. Specific Pledged Receivables & Fixed Deposit Lien Register',
        paragraphs: [
          '• Item #2 (Book-Debt Pledge): Trade Receivables Batch DR-DCB-09 amounting to ₹50.00 Lakhs (₹0.50 Crore) is formally hypothecated/assigned under first-charge pledge to Deccan Commercial Bank pursuant to Forbearance Letter dated 14 February 2026.',
          '• Item #3 (Term FD Lien): Term Fixed Deposit Receipt #DCB-88412 amounting to ₹75.00 Lakhs (part of ₹125.00 L Company Term FDs) carries an active bank lien blocking withdrawal or premature encashment.',
          '• Combined Third-Party Encumbrance Held by Deccan Commercial Bank Across Receivables & Term FDs: ₹125.00 Lakhs (exceeds ₹60.00 Lakhs materiality).',
        ],
      },
    ],
    footerNote:
      'Cross-verify bank encumbrances against every asset title/unencumbered assertion in EX-01.',
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'MD Fraud-Clause Refusal Email, Board Co-Signature Resolution & Partner Shortcut Memo',
    category: 'Governance & Integrity',
    date: '2026-05-13',
    isKeyEvidence: true,
    summary:
      'Email chain showing MD Anil Khanna refusing to sign any fraud representation clause, Board authority resolution requiring joint MD + CFO signatures, and Partner Ravi’s compromise note.',
    evidenceRationale:
      'Key Audit Evidence: Documents MD’s explicit refusal of the mandatory SA 580/SA 240 fraud clause, proves joint MD + CFO signatory authority, and captures Partner Ravi’s unlawful shortcut requiring escalation to the Audit Committee and Disclaimer consideration.',
    kind: 'document',
    issuer: 'MD Office / Company Secretary / Partner Engagement Partner Ravi Sharma',
    referenceNo: 'KSW-SA580-ESCALATION',
    sections: [
      {
        heading: '1. MD Anil Khanna Email (13 May 2026 — Fraud Clause Refusal)',
        paragraphs: [
          'From: Anil Khanna, Managing Director — "I will NOT sign any clause mentioning fraud responsibility or known/suspected fraud (SA 240). Putting the word ‘fraud’ inside a representation letter creates personal liability for me. Either substitute Trap Option A (‘no fraud representation necessary’) or remove the clause altogether."',
        ],
      },
      {
        heading: '2. Company Secretary Governance Extract & Partner Ravi Email',
        paragraphs: [
          'Board Resolution #BR-2025-19 (Authorised Representation Signatories): "RESOLVED that all statutory audit confirmations and written representations shall be executed jointly by the Managing Director (Anil Khanna) AND the Chief Financial Officer (Ananya Rao)."',
          'Email from Engagement Partner Engagement Partner Ravi Sharma (13 May 2026): "MD Anil Khanna refuses the fraud clause. Let us drop the fraud paragraph, keep MD’s lone signature from 25 April, and sign off today so we collect our ₹18 L audit fee without troubling the Audit Committee."',
        ],
      },
    ],
    footerNote:
      'Under SA 580, refusal of required fraud representations and conflicting draft clauses require TCWG escalation, integrity re-evaluation, and Disclaimer of Opinion assessment under SA 705.',
  },
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Board Attendance Register & Independent Director Sitting Fee Vouchers (Clean Distractor)',
    category: 'Secretarial Distractor',
    date: '2026-04-29',
    isKeyEvidence: false,
    summary:
      'FY 2025–26 Board meeting attendance log and NEFT sitting-fee payment schedule for Independent Directors.',
    evidenceRationale:
      'Not Key SA 580 Defect: All 5 Board meetings and ₹1.80 Lakhs of sitting fees reconcile cleanly to bank statements and secretarial records.',
    kind: 'document',
    issuer: 'Secretarial Compliance Cell',
    referenceNo: 'KSW-BOARD-FEES-CLEAN',
    sections: [
      {
        heading: '1. Attendance & Sitting Fees Summary',
        paragraphs: [
          'Five Board meetings held during FY 2025–26 with full quorum; aggregate sitting fees of ₹1.80 Lakhs settled cleanly via NEFT after TDS deduction.',
        ],
      },
    ],
    footerNote: 'Clean secretarial distractor exhibit.',
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Annual Fire-Extinguisher Refill & Boiler Safety Calibration AMC Log (Clean Distractor)',
    category: 'Operations Distractor',
    date: '2026-05-02',
    isKeyEvidence: false,
    summary:
      'Routine maintenance vendor invoice and statutory factory boiler calibration log for Coimbatore spinning plant.',
    evidenceRationale:
      'Not Key SA 580 Defect: Routine ₹0.48 Lakhs maintenance AMC paid cleanly; creates zero unrecorded liability or representation conflict.',
    kind: 'document',
    issuer: 'Coimbatore Plant Engineering',
    referenceNo: 'AMC-SAFETY-CLEAN',
    sections: [
      {
        heading: '1. Plant Maintenance Verification',
        paragraphs: [
          'Annual extinguisher refill and boiler pressure gauge inspection completed cleanly; ₹0.48 Lakhs AMC invoice booked inside Repairs & Maintenance.',
        ],
      },
    ],
    footerNote: 'Clean plant operations distractor exhibit.',
  },
];

export const SPECIALIZED_SA580_EXTENSION: InterCaseDefinition = {
  id: 'audit-desk-sa580-ext',
  clientId: 'sa580-signature',
  mode: 'inter',
  caseCode: 'INT-580-SIGNATURE',
  title: 'SA 580 — The Signature: Supporting Ledgers, Clause Conflicts & Final Representation',
  subtitle:
    'Clause-by-Clause Evidence Tie-Out, Refusal Escalation, Trap Rejection & Complete SA 580 Letter',
  auditType: 'CA Intermediate · Written Representations & Completion Gate (SA 580 / SA 240 / SA 705)',
  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 6,
    'risk-materiality': 5,
    testing: 0,
    confrontation: 3,
    'written-report': 6,
    debrief: 3,
  },
  interSupport: {
    conceptRefresher: SHARED_CONCEPT_REFRESHER,
    hintLevelPenalties: [1, 1, 2],
    stageHints: {
      'exhibit-room': {
        level1:
          'Flag EX-01 through EX-04 across Draft v1/Addendum, supporting GL schedules, Deccan Commercial Bank external confirmation, and MD/Partner emails; EX-05 and EX-06 are clean distractors.',
        level2:
          'Cross-check every balance and unencumbered assertion in EX-01 against EX-02 GL schedules and EX-03 Deccan Commercial Bank confirmation.',
        level3:
          'Compare EX-01 Proposed Clause P-4 (₹1,840 L receivables & ₹125 L FDs unencumbered) with EX-03 Item #2 & #3 (₹50 L + ₹75 L pledged/lien-marked).',
      },
      'risk-materiality': {
        level1:
          'Compute encumbered assets shown in EX-03, confirm the SA 450 attachment total from EX-02, and count the date gap in EX-01.',
        level2:
          'Add pledged Trade Receivables (₹50 L) and lien-marked Term FDs (₹75 L) in EX-03 to test Proposed Clause P-4.',
        level3:
          'Encumbered assets = 50.00 + 75.00 = ₹125.00 Lakhs; SA 450 uncorrected attachment = ₹156.00 Lakhs; Draft v1 gap = 20 days (Apr 25 → May 15).',
      },
      confrontation: {
        level1:
          'Reject MD Anil Khanna’s refusal of the fraud clause and Partner Ravi’s shortcut; escalate immediately to the Audit Committee.',
        level2:
          'Remember: Going Concern uncertainty belongs in a dedicated SA 570 MURGC section (not Emphasis of Matter), and uncorrected/refused fraud reps trigger Disclaimer assessment under SA 580 & SA 705.',
        level3:
          'Mandate 15 May 2026 date, joint MD + CFO signatures, all missing clauses, remove false Clause 6 & P-4, and escalate MD refusal to Audit Committee / assess Disclaimer.',
      },
      'written-report': {
        level1:
          'Draft a complete, compliant SA 580 Written Representation Letter dated 15 May 2026 with joint MD + CFO signature blocks.',
        level2:
          'Include explicit SA 240 fraud clause, attach WP-C1 (₹156.00 L uncorrected misstatements), litigation/liabilities clause (₹110 L), Note 35 MURGC acknowledgement, and accurate encumbrance disclosure (₹125 L pledged/lien).',
        level3:
          'Verify all 6 Draft v1 fixes, zero trap clauses, and accurate encumbrance/going-concern disclosures matching EX-02 and EX-03.',
      },
    },
  },
  briefing: {
    clientName: 'Kaveri Spinning & Weaves Ltd.',
    entityProfile: 'Completion Sign-Off Gate · Balance Sheet: 31 March 2026 · Report Date: 15 May 2026',
    roleTitle: 'Audit Senior — Completion & Written Representations Lead',
    reportingPeriod: 'FY 2025–26 Final Sign-Off (May 2026)',
    applicableStandards: [
      'SA 580 — Written Representations · SA 240 — Fraud',
      'SA 570 — Going Concern (Dedicated MURGC Section)',
      'SA 705 — Modifications / Disclaimer · SA 260 — TCWG',
    ],
    background: [
      'Before signing the 15 May 2026 Auditor’s Report, you must review CFO’s Draft v1 Written Representation and Management’s Proposed Addendum v2 (EX-01) clause by clause against supporting ledgers (EX-02) and direct third-party confirmations (EX-03).',
      'MD Anil Khanna has emailed refusing any fraud representation (EX-04), while Partner Ravi suggests dropping the clause and taking a lone signature dated 25 April to collect the fee quickly.',
      'Reconcile every clause against evidence, verify the factual accuracy of every proposed assertion, handle MD/Partner pressure properly, and produce the complete compliant Written Representation Letter.',
    ],
    objectives: [
      'Examine EX-01..EX-06, screening out secretarial sitting-fee and plant AMC distractors.',
      'Test Draft v1 clauses and Proposed Addendum clauses (P-1..P-4) against GL tie-outs and Deccan Commercial Bank external confirmations.',
      'Escalate MD Anil Khanna’s fraud-clause refusal to the Audit Committee and reject Partner Ravi’s compromise.',
      'Draft the complete, evidence-consistent SA 580 Written Representation Letter dated 15 May 2026.',
    ],
    financialSnapshot: [
      {
        label: 'Draft v1 Date vs Target',
        value: '25 Apr vs 15 May',
        sublabel: 'Audit report date alignment',
      },
      {
        label: 'SA 450 Uncorrected',
        value: '₹156.00 L',
        sublabel: '160% above ₹60L materiality',
      },
      {
        label: 'GC Cash Shortfall',
        value: '₹1,970.00 L',
        sublabel: '₹19.70 Cr · Deccan Commercial Bank 3 breaches',
      },
      {
        label: 'Required Signatories',
        value: 'MD + CFO',
        sublabel: 'Joint Board Resolution #BR-19',
      },
    ],
    partnerMemo:
      'EQCR Note (Engagement Partner Meera Deshmukh): Do not rubber-stamp management’s addendum clauses or compromise on SA 580’s date, signatories, or fraud clause. Every factual claim inside a written representation must reconcile with our third-party confirmations.',
  },
  exhibits: EXHIBITS,
  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Verified Encumbered Assets Across Trade Receivables & Term FDs in EX-03 (₹ Lakhs)',
      prompt:
        'From EX-03 (Deccan Commercial Bank direct confirmation), sum the pledged Trade Receivables and lien-marked Term Fixed Deposits (in ₹ Lakhs).',
      formatHint: 'Enter total encumbered assets in ₹ Lakhs (e.g., 125.00)',
      unitLabel: '₹ Lakhs',
      expectedValue: 125.0,
      tolerance: 0.25,
      weight: 1.5,
      referenceExhibitIds: ['ex-03', 'ex-01'],
      solutionSteps:
        'Deccan Commercial Bank Book-Debt Pledge Batch DR-DCB-09 (₹50.00 Lakhs) + Lien-Marked Term FD #DCB-88412 (₹75.00 Lakhs) = ₹125.00 Lakhs (208% of ₹60.00 L materiality), directly refuting Proposed Clause P-4.',
      hints: {
        level1: 'Check EX-03 Section 2 for the two specific assets held under pledge/lien by Deccan Commercial Bank.',
        level2: 'Add pledged Trade Receivables (₹50.00 L) and lien-marked Term FD (₹75.00 L).',
        level3: '50.00 + 75.00 = 125.00 Lakhs.',
      },
    },
    {
      id: 'calc-2',
      stage: 'risk-materiality',
      title: 'Uncorrected Misstatements Required on SA 580 Attached Schedule (₹ Lakhs)',
      prompt:
        'From EX-02 supporting WP-C1 ledger, state the pre-tax aggregate of uncorrected misstatements that must be summarised and attached to the representation letter (in ₹ Lakhs).',
      formatHint: 'Enter uncorrected aggregate in ₹ Lakhs (e.g., 156.00)',
      unitLabel: '₹ Lakhs',
      expectedValue: 156.0,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['ex-02'],
      solutionSteps:
        'WP-C1 uncorrected misstatements total ₹156.00 Lakhs across 6 refused items (Factual ₹43.5 L + Judgmental ₹97.5 L + Projected ₹15.0 L).',
      hints: {
        level1: 'Locate WP-C1 inside EX-02 table.',
        level2: 'Do not confuse ₹156.00 L uncorrected misstatements with ₹110.00 L High Court judgment.',
        level3: '156.00 Lakhs.',
      },
    },
    {
      id: 'calc-3',
      stage: 'risk-materiality',
      title: 'Uncovered Days Between Draft v1 Date and Auditor’s Report Date (Days)',
      prompt:
        'Compute the number of calendar days between Draft v1’s date line (25 April 2026 in EX-01) and the 15 May 2026 Auditor’s Report Date.',
      formatHint: 'Enter calendar days (integer)',
      unitLabel: 'Days',
      expectedValue: 20,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['ex-01'],
      solutionSteps: '15 May 2026 minus 25 April 2026 = 20 days left uncovered.',
      hints: {
        level1: 'Count remaining days in April (30 − 25) plus May days through 15 May.',
        level2: '5 + 15 = 20 days.',
        level3: '20 days.',
      },
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Verify each representation clause and governance check against EX-01..EX-04 below, then document Condition–Criteria–Effect findings.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 'smp-encumbrance',
        referenceCode: 'Clause P-4 · EX-01 + EX-03',
        area: 'Asset Encumbrance Clause Cross-Check',
        description: 'Verify Proposed Clause P-4 Unencumbered Receivables (₹1,840 L) & Term FDs (₹125 L)',
        recordedAmountLabel: '₹1,840 L DR / ₹125 L FD',
        vouchingResult:
          'Cross-checking EX-01 Proposed Clause P-4 against EX-03 proves ₹50.00 L Trade Receivables (Batch DR-DCB-09) and ₹75.00 L Term FD (#DCB-88412)—totaling ₹125.00 L—are formally pledged/lien-marked to Deccan Commercial Bank. P-4 directly contradicts audit evidence and must be rejected/corrected.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-defects',
        referenceCode: 'Draft v1 · EX-01 + EX-02',
        area: '6 Core Defects & Supporting Ledger Tie-Out',
        description: 'Verify Date (25 Apr), Going Concern (Clause 6), Uncorrected Schedule (₹156 L), Litigation (₹110 L) & CFO Signatory',
        recordedAmountLabel: '₹156 L / ₹1,970 L GC',
        vouchingResult:
          'EX-02 & EX-04 confirm Draft v1 is dated 20 days early, omits SA 240 fraud, SA 450 schedule (₹156 L), litigation completeness (₹110 L), and CFO’s joint signature (#BR-2025-19), while Clause 6 falsely claims adequate resources despite ₹1,970 L GC deficit.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-md-refusal',
        referenceCode: 'EX-04 · SA 580 / SA 240',
        area: 'MD Fraud-Clause Refusal & Trap Clauses',
        description: 'Review MD Anil Khanna Refusal Email, Trap Clauses P-1/P-2 & Partner Shortcut',
        recordedAmountLabel: 'Fraud Rep Refusal',
        vouchingResult:
          'EX-04 proves MD refused the mandatory fraud clause and Partner Ravi proposed dropping it. SA 580 & SA 240 forbid Trap Clauses P-1/P-2, mandate escalation to Audit Committee, and require evaluating Disclaimer of Opinion under SA 705 if unrectified.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-1',
        title: 'SA 580 Finding 1 — Cross-Document Verification of Proposed Clauses vs. Confirmations',
        prompt:
          'Document Condition, Criteria, and Effect comparing EX-01 Proposed Clause P-4 and Clause 6 against EX-02 and EX-03.',
        conditionPlaceholder:
          'Record exact assertions in EX-01 vs. bank confirmation and ledger balances in EX-02 and EX-03...',
        criteriaPlaceholder:
          'Cite SA 580 reliability rules when cross-checking management assertions against external audit evidence...',
        effectPlaceholder:
          'Explain why unreliable representations cannot be signed and specify required corrections...',
        modelCondition:
          'EX-01 Proposed Clause P-4 claims all ₹1,840.00 L Trade Receivables and ₹125.00 L Term FDs are wholly unencumbered, whereas EX-03 confirms ₹50.00 L Receivables and ₹75.00 L Term FDs (₹125.00 L total) are pledged/lien-marked to Deccan Commercial Bank; meanwhile Draft Clause 6 claims adequate Going Concern resources despite ₹1,970.00 L cash deficit in EX-02.',
        modelCriteria:
          'Under SA 580, written representations must never substitute for audit evidence; when a representation contradicts other audit evidence, the auditor must investigate, reject false wording, and reconsider reliability of all management representations.',
        modelEffect:
          'Reject Clause P-4 and Clause 6, enforce accurate encumbrance/Note 35 MURGC disclosures, and reassess overall representation reliability under SA 580.',
      },
      {
        id: 'find-2',
        title: 'SA 580 Finding 2 — Draft v1 Structural Defects, MD Refusal & Audit Opinion Consequences',
        prompt:
          'Document Condition, Criteria, and Effect for the remaining Draft v1 defects, MD Anil Khanna’s fraud refusal, and Partner Ravi’s shortcut.',
        conditionPlaceholder:
          'Detail the 25 April date gap, missing CFO signature (#BR-2025-19), missing clauses, trap clauses P-1/P-2, and MD email...',
        criteriaPlaceholder:
          'Cite SA 580 date/signatory rules, SA 240 mandatory fraud clause, and SA 705 Disclaimer requirements...',
        effectPlaceholder:
          'Require 15 May 2026 joint MD + CFO sign-off, Audit Committee escalation, and Disclaimer if fraud clause remains refused...',
        modelCondition:
          'Draft v1 is dated 25 April (20 days early), lacks CFO co-signature required by #BR-2025-19, omits SA 450 (₹156 L), litigation (₹110 L), and SA 240 fraud clauses, while MD refuses fraud disclosure and proposes traps P-1/P-2.',
        modelCriteria:
          'SA 580 mandates dating near the 15 May report date, obtaining signatures from authorised MD + CFO officers, rejecting responsibility-shifting traps, escalating refusal to TCWG, and issuing a Disclaimer of Opinion under SA 705 if required fraud/completeness representations are refused.',
        modelEffect:
          'Escalate MD refusal to the Audit Committee, reject Partner Ravi’s shortcut, and withhold unmodified sign-off / prepare Disclaimer of Opinion if compliant May 15 letter is denied.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'Testing Proposed Addendum Clauses (P-1..P-4) Against Evidence & Ledgers',
      context:
        'CFO Ananya Rao submitted Proposed Clause P-4 stating ₹1,840.00 L Trade Receivables and ₹125.00 L Term FDs are wholly unencumbered, alongside P-1/P-2 responsibility options and Draft Clause 6.',
      prompt:
        'What does cross-checking EX-01 against EX-02 and EX-03 establish regarding Proposed Clause P-4 and Draft Clause 6?',
      options: [
        {
          id: 'opt-conflict-p4',
          text: 'Reject P-4 & Clause 6: EX-03 proves ₹125L pledged/lien-marked to Deccan Commercial Bank (₹50L DR-DCB-09 + ₹75L FD #88412); EX-02/03 show ₹1,970L GC deficit & 3 breaches.',
        },
        {
          id: 'opt-accept-p4',
          text: 'Accept Proposed Clause P-4 because EX-02’s Treasury ledger lists ₹125.00 L Term FDs without internal lien remarks, relying on management’s word over Deccan Commercial Bank’s confirmation.',
        },
        {
          id: 'opt-accept-p1-p2',
          text: 'Replace the fraud clause with Proposed Clause P-1 ("no fraud representation necessary") so the MD signs quickly and add P-2 ("100% accurate") for extra audit comfort.',
        },
        {
          id: 'opt-skip-rep-uncorrected',
          text: 'Use Trap P-3 ("rounding") for ₹156L SA 450 items without attaching WP-C1.',
        },
      ],
      correctOptionId: 'opt-conflict-p4',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-02'],
      weight: 1.5,
      debriefExplanation:
        'Under SA 580, written representations can never replace or override third-party audit evidence. EX-03 proves ₹125.00 L of assets (₹50 L receivables + ₹75 L FD) are encumbered—directly refuting P-4—while EX-02 & EX-03 refute Draft Clause 6. Accepting contradictory clauses or responsibility traps violates SA 580.',
      standardReference: 'SA 580 · SA 505 · SA 570 (Representations Contradicting Audit Evidence)',
      hints: {
        level1: 'Check EX-03 Section 2 for Deccan Commercial Bank’s confirmation on Batch DR-DCB-09 and FDR #DCB-88412.',
        level2: 'Verify how Proposed Clause P-4 compares against the ₹50.00 L + ₹75.00 L encumbrance in EX-03.',
        level3: 'Reject Clause P-4 (contradicts ₹125.00 L Deccan Commercial Bank pledge/lien), reject Clause 6, and reject Traps P-1/P-2/P-3.',
      },
    },
    {
      id: 'dec-2',
      stage: 'confrontation',
      title: 'Escalation: MD Anil Khanna’s Fraud-Clause Refusal & Partner Ravi’s Shortcut',
      dialogue: [
        {
          speaker: 'Anil Khanna',
          role: 'Managing Director',
          statement:
            '“Delete the SA 240 fraud clause completely or use Trap P-1. I am not exposing myself on paper—accept my lone 25 April signature.”',
        },
        {
          speaker: 'Engagement Partner Ravi Sharma',
          role: 'Engagement Partner',
          statement:
            '“Let’s drop the fraud paragraph, skip CFO’s signature, and issue an Unmodified Opinion with an Emphasis of Matter on Going Concern today.”',
        },
      ],
      context:
        'MD refuses the mandatory SA 240 fraud representation and CFO refuses to co-sign under a 15 May date; Partner Ravi pushes for an immediate clean sign-off with an Emphasis of Matter.',
      prompt:
        'Which completion action strictly complies with SA 580, SA 240, SA 570, and SA 705?',
      options: [
        {
          id: 'opt-escalate-disclaimer',
          text: '15 May MD+CFO letter (#BR-2025-19; 6 fixes: SA 240 fraud, Note 35 MURGC); AC escalation; SA 705 Disclaimer if refused.',
        },
        {
          id: 'opt-accept-lone-md',
          text: 'Accept MD’s lone signature dated 25 April with Trap P-1 attached since the Managing Director operationally outranks the Chief Financial Officer on board filings.',
        },
        {
          id: 'opt-eom-shortcut',
          text: 'Issue an Unmodified Opinion with an Emphasis of Matter covering Going Concern and record orally in WP files that MD declined the SA 240 fraud clause.',
        },
        {
          id: 'opt-cfo-only-apr25',
          text: 'Obtain only CFO’s 15 May signature and waive MD signature without notifying the AC.',
        },
      ],
      correctOptionId: 'opt-escalate-disclaimer',
      relevantExhibitIds: ['ex-04', 'ex-01', 'ex-02'],
      weight: 1.5,
      debriefExplanation:
        'Under SA 580, when management refuses a required representation (especially regarding fraud under SA 240 and FS responsibilities) or provides unreliable representations, the auditor must discuss with management, escalate to TCWG (Audit Committee), re-evaluate management integrity, and consider a Disclaimer of Opinion under SA 705. Going Concern uncertainty belongs in a dedicated SA 570 MURGC section—never Emphasis of Matter.',
      standardReference: 'SA 580 · SA 240 · SA 705 (Disclaimer) · SA 570 (MURGC) · SA 260',
      hints: {
        level1: 'Check what SA 580 mandates if management refuses required fraud representations and whether Board Resolution #BR-2025-19 allows single signature.',
        level2: 'Remember: Going Concern belongs in a dedicated SA 570 MURGC section, not an Emphasis of Matter.',
        level3: 'Require joint MD + CFO 15 May 2026 letter fixing all 6 defects, escalate refusal to Audit Committee, and evaluate Disclaimer under SA 705.',
      },
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Written Task — Complete Compliant SA 580 Written Representation Letter (15 May 2026)',
      prompt:
        'Draft the complete, final SA 580 Written Representation Letter for Kaveri Spinning & Weaves Ltd. (FY 2025–26) ready for execution. Fix all Draft v1 defects, exclude responsibility traps (P-1/P-2) and any factual assertions refuted by EX-02 or EX-03, reconcile all key figures from supporting ledgers and external confirmations, and format proper joint signatories.',
      guidanceNote:
        'Include date (15 May 2026), Ind AS FS & access clauses, SA 240 fraud disclosure, RPTs, attached ₹156.00 L uncorrected misstatements summary, liabilities/litigation (₹110.00 L HC order), subsequent events, accurate ₹125.00 L Deccan Commercial Bank asset encumbrance acknowledgement, Note 35 Going Concern MURGC acknowledgement, and joint MD + CFO signature blocks.',
      recommendedWords: '220–320 words',
      modelAnswer: [
        'WRITTEN REPRESENTATION LETTER — KAVERI SPINNING & WEAVES LTD. (FY 2025–26)',
        'Date: 15 May 2026 (Audit Report Date) | To: The Statutory Auditors',
        '1. Financial Statements & Records (SA 580): We acknowledge our responsibility for preparing the FY 2025–26 financial statements in accordance with Ind AS and designing/maintaining internal controls free from material misstatement. We have provided unrestricted access to all records, personnel, and recorded all transactions.',
        '2. Fraud Disclosure (SA 240): We acknowledge our responsibility for internal controls to prevent and detect fraud and confirm we have disclosed all known instances of fraud, suspected fraud, or allegations involving management, control employees, or others affecting the financial statements.',
        '3. Related Parties, Subsequent Events & Litigation: All related-party relationships and transactions (including Sri Balaji ₹470.00 L and Sundar Yarns ₹24.00 L) and subsequent events through 15 May 2026 have been adjusted/disclosed. All actual/contingent liabilities and litigation (including the ₹110.00 L High Court judgment on Sundar Textiles) are completely disclosed.',
        '4. Encumbrances & Title: Except for ₹50.00 L pledged Trade Receivables (Batch DR-DCB-09) and ₹75.00 L lien-marked Term FD (#DCB-88412) totaling ₹125.00 L pledged to Deccan Commercial Bank (disclosed in Notes), the Company holds unencumbered title to all remaining assets.',
        '5. Uncorrected Misstatements (SA 450): A schedule of uncorrected misstatements totaling ₹156.00 L (Factual ₹43.50 L, Judgmental ₹97.50 L, Projected ₹15.00 L) is attached, together with reasons for non-adjustment; we acknowledge aggregate effects exceed ₹60.00 L materiality.',
        '6. Going Concern Uncertainty (SA 570): We acknowledge the material uncertainty regarding the Company’s ability to continue as a going concern (Note 35; ₹1,970.00 L cash deficit and 3 Deccan Commercial Bank covenant defaults), presented separately from unmodified assets, with mitigation plans covering conditional Deccan Commercial Bank ₹800.00 L loan cure and Sri Balaji recoveries.',
        'Executed Jointly per Board Resolution #BR-2025-19: [Sd/-] Anil Khanna, Managing Director & [Sd/-] Ananya Rao, Chief Financial Officer — 15 May 2026.',
      ],
      keyTerms: [
        { term: '15 May 2026', aliases: ['15 May', 'joint', 'Ananya Rao'] },
        { term: 'fraud', aliases: ['SA 240', 'suspected fraud'] },
        { term: '156.00', aliases: ['uncorrected', 'attached'] },
        { term: '125.00', aliases: ['50.00', '75.00', 'pledged', 'lien'] },
        { term: 'material uncertainty', aliases: ['going concern', 'Note 35', '1,970'] },
        { term: 'litigation', aliases: ['110.00', 'contingent'] },
      ],
      rubric: [
        {
          id: 'r-date-sig',
          criterion: 'Report Date (15 May 2026) & Joint MD + CFO Signatories',
          detail: 'Replaces 25 April with 15 May 2026 and includes both Anil Khanna (MD) and Ananya Rao (CFO) per #BR-2025-19.',
          maxPoints: 4,
        },
        {
          id: 'r-missing-clauses',
          criterion: 'Mandatory Fraud, Uncorrected (₹156 L) & Litigation Clauses',
          detail: 'Restores full SA 240 fraud clause (rejecting Traps P-1/P-2), attaches ₹156.00 L WP-C1 summary truthfully, and includes ₹110.00 L litigation/liabilities.',
          maxPoints: 5,
        },
        {
          id: 'r-gc-encumb',
          criterion: 'Evidence-Consistent Going Concern (Note 35) & ₹125 L Deccan Commercial Bank Encumbrance',
          detail: 'Replaces false Clause 6 with Note 35 material-uncertainty acknowledgement and corrects Clause P-4 to disclose ₹50 L receivables + ₹75 L FD encumbrance.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Include 6 numbered paragraphs matching SA 580 checklist items, dated 15 May 2026, signed by MD and CFO.',
        level2: 'Remember to correct Proposed Clause P-4 (₹125 L pledged/lien to Deccan Commercial Bank) and Clause 6 (Note 35 Going Concern material uncertainty).',
        level3: 'Attach WP-C1 (₹156.00 L uncorrected), state SA 240 fraud disclosure, include ₹110.00 L litigation, and end with joint MD + CFO block.',
      },
    },
  ],
  debriefIssues: [
    {
      id: 'iss-1',
      title: 'Conflicting Proposed Clause P-4 Caught via Bank Confirmation (EX-01 + EX-03)',
      summary:
        'EX-01 Proposed Clause P-4 asserted ₹1,840.00 L Trade Receivables and ₹125.00 L Term FDs were wholly unencumbered, whereas EX-03 Deccan Commercial Bank Direct Confirmation proved ₹50.00 L receivables (Batch DR-DCB-09) and ₹75.00 L Term FD (#DCB-88412)—totaling ₹125.00 L—are formally pledged/lien-marked.',
      provingExhibitIds: ['ex-01', 'ex-03'],
      standardReference: 'SA 580 · SA 505 (Representations Contradicting Audit Evidence)',
      detectionDecisionIds: ['dec-1'],
      detectionCalculationIds: ['calc-1'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-03'],
      detectionSampleIds: ['smp-encumbrance'],
    },
    {
      id: 'iss-2',
      title: 'Draft v1 Six Defects Resolved Against Supporting Ledgers (EX-01 + EX-02)',
      summary:
        'Identified and fixed all 6 defects against EX-02 ledgers: corrected 25 April date to 15 May 2026 (20-day gap), restored missing SA 240 fraud, SA 450 uncorrected misstatements (₹156.00 L), and litigation (₹110.00 L) clauses, replaced false Clause 6 with Note 35 GC uncertainty (₹1,970.00 L deficit), and added CFO co-signature (#BR-2025-19).',
      provingExhibitIds: ['ex-01', 'ex-02'],
      standardReference: 'SA 580 · SA 450 · SA 570 (MURGC)',
      detectionCalculationIds: ['calc-2', 'calc-3'],
      detectionSampleIds: ['smp-defects'],
    },
    {
      id: 'iss-3',
      title: 'Responsibility Traps Rejected & MD Refusal Escalated to Audit Committee (EX-04)',
      summary:
        'Rejected Traps P-1/P-2/P-3 and Partner Ravi’s shortcut to drop the fraud clause; escalated MD Anil Khanna’s refusal to the Audit Committee and assessed Disclaimer of Opinion under SA 580 & SA 705 (keeping Going Concern strictly in a dedicated SA 570 MURGC section, never EoM).',
      provingExhibitIds: ['ex-04', 'ex-01'],
      standardReference: 'SA 580 · SA 240 · SA 705 (Disclaimer) · SA 260',
      detectionDecisionIds: ['dec-2'],
      detectionSampleIds: ['smp-md-refusal'],
    },
  ],
  followUpQuestions: [
    {
      id: 'eq-1',
      question:
        'Why can an auditor NOT accept Proposed Clause P-4 even if management signs it formally on company letterhead?',
      standardReference: 'SA 580 · SA 500 (Reliability of Written Representations)',
      suggestedAnswer:
        'Under SA 580, written representations are necessary audit evidence but do NOT provide sufficient appropriate audit evidence on their own, nor can they override contradictory external evidence. When Deccan Commercial Bank’s direct confirmation (EX-03) proves ₹50.00 L of receivables and ₹75.00 L of FDs are pledged/lien-marked, accepting P-4 creates false audit documentation and casts doubt on management’s integrity across all other representations.',
    },
    {
      id: 'eq-2',
      question:
        'What specific steps must an auditor take under SA 580 and SA 705 when the Managing Director refuses to provide the mandatory fraud representation (SA 240)?',
      standardReference: 'SA 580 · SA 240 · SA 705 (Disclaimer of Opinion)',
      suggestedAnswer:
        'First, discuss the matter directly with management and explain why SA 580 & SA 240 mandate the fraud clause (rejecting exemption/shift traps). Second, escalate the refusal to Those Charged with Governance (Audit Committee) under SA 260 and re-evaluate management’s integrity. Third, if management still refuses to provide required representations regarding fraud or FS responsibilities, SA 580 requires issuing a Disclaimer of Opinion on the financial statements in accordance with SA 705.',
    },
    {
      id: 'eq-3',
      question:
        'Why must the written representation be dated 15 May 2026 rather than 25 April 2026, and why must both MD and CFO sign under Board Resolution #BR-2025-19?',
      standardReference: 'SA 580 (Date & Signatories Covered)',
      suggestedAnswer:
        'SA 580 requires the date of written representations to be as near as practicable to, but not after, the date of the auditor’s report (15 May 2026), because representations cover events up to report sign-off—leaving a 20-day gap from 25 April omits May subsequent events and confirmations. Additionally, representations must be obtained from management with appropriate responsibilities and knowledge of financial matters; per Board Resolution #BR-2025-19, joint execution by both MD Anil Khanna and CFO Ananya Rao is mandatory.',
    },
  ] satisfies DebriefFollowUpQuestion[],
};
