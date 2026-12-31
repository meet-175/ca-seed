import {
  DeskDocument,
  EngagementPhaseId,
  Sa210BinId,
  Sa210DraftClause,
  Sa501BinItem,
  Sa505DebtorItem,
  WpId,
} from '../types/desk';

export interface PhaseMeta {
  id: EngagementPhaseId;
  number: number;
  label: string;
  standards: string;
  wpIds: WpId[];
}

export const ENGAGEMENT_PHASES: PhaseMeta[] = [
  {
    id: 'acceptance',
    number: 1,
    label: 'Engagement Acceptance (The Gate)',
    standards: 'SA 210 · SA 220 · SA 200',
    wpIds: ['WP-00A', 'WP-00B', 'WP-00C', 'WP-04'],
  },
  {
    id: 'planning',
    number: 2,
    label: 'Audit Planning',
    standards: 'SA 315 · SA 320 · SA 300',
    wpIds: ['WP-P1', 'WP-P3', 'WP-P4'],
  },
  {
    id: 'evidence',
    number: 3,
    label: 'Evidence Gathering',
    standards: 'SA 505 · SA 501 · SA 500 · SA 315 · SA 230 · SA 530 · SA 550 · SA 570 · SA 520',
    wpIds: ['WP-01', 'WP-02', 'WP-WAR', 'WP-03', 'WP-REV', 'WP-E3', 'WP-E4', 'WP-E5', 'WP-E6'],
  },
  {
    id: 'completion',
    number: 4,
    label: 'Audit Completion',
    standards: 'SA 450 · SA 560 · SA 580',
    wpIds: ['WP-C1', 'WP-C2', 'WP-C3'],
  },
  {
    id: 'reporting',
    number: 5,
    label: 'Statutory Reporting',
    standards: 'SA 700 · SA 705 · SA 706 · SA 701 · SA 200',
    wpIds: ['WP-R1', 'WP-R3'],
  },
];

// --- SA 210 WP-00A Preconditions (Drag & Drop Document Citation) ---
export interface Sa210PreconditionItem {
  id: 'fs' | 'controls' | 'access' | 'writtenRep' | 'framework';
  number: number;
  label: string;
  validDocId: string;
  validDocLabel: string;
  confirmExcerpt: string;
  rejectionMsg: string;
}

export const SA210_PRECONDITIONS: Sa210PreconditionItem[] = [
  {
    id: 'fs',
    number: 1,
    label:
      'Management acknowledges responsibility for the preparation of the financial statements',
    validDocId: 'doc-wp00a-request',
    validDocLabel: 'Client_Request_Form.pdf',
    confirmExcerpt:
      '“The Board is responsible for the preparation of the financial statements.”',
    rejectionMsg:
      'This document does not confirm management’s responsibility for preparing the financial statements. Cite Client_Request_Form.pdf.',
  },
  {
    id: 'controls',
    number: 2,
    label:
      'Management acknowledges responsibility for such internal control as management determines necessary',
    validDocId: 'doc-wp00a-board-res',
    validDocLabel: 'Board_Resolution_Internal_Controls.pdf',
    confirmExcerpt:
      'Board Resolution confirms management’s responsibility for internal controls.',
    rejectionMsg:
      'This document does not confirm management’s responsibility for internal controls. Query CFO Ananya Rao via the Query Bar first.',
  },
  {
    id: 'access',
    number: 3,
    label:
      'Management will provide unrestricted access to all relevant information and records',
    validDocId: 'doc-wp00a-request',
    validDocLabel: 'Client_Request_Form.pdf',
    confirmExcerpt: '“The company will provide access to all records.”',
    rejectionMsg:
      'This document does not confirm unrestricted access to records. Cite Client_Request_Form.pdf.',
  },
  {
    id: 'writtenRep',
    number: 4,
    label:
      'Management will provide written representations as required by SA 580',
    validDocId: 'doc-wp00a-rep-commit',
    validDocLabel: 'Management_Representation_Commitment.pdf',
    confirmExcerpt:
      'Signed commitment to furnish SA 580 written representations.',
    rejectionMsg:
      'No confirmation of written representations in this document. Query CFO Ananya Rao via the Query Bar first.',
  },
  {
    id: 'framework',
    number: 5,
    label: 'The audit framework (Ind AS) is acceptable',
    validDocId: 'doc-wp00a-prior-report',
    validDocLabel: 'Prior_Year_Audit_Report.pdf',
    confirmExcerpt: '“Audited under Ind AS — Unmodified Opinion (Engagement Partner Suresh Iyer & Co.).”',
    rejectionMsg:
      'This document does not verify the Ind AS framework. Cite Prior_Year_Audit_Report.pdf.',
  },
];

// --- SA 210 WP-00B Draft Engagement Letter Clauses & 5 Bins ---
export const SA210_MARKUP_BINS: {
  id: Sa210BinId;
  label: string;
  shortLabel: string;
  description: string;
  accentClass: string;
}[] = [
  {
    id: 'acceptable',
    label: 'Acceptable',
    shortLabel: 'Acceptable',
    description: 'Clauses that are fine as-is',
    accentClass: 'border-emerald-300 bg-emerald-50/50 text-[#047857]',
  },
  {
    id: 'management',
    label: 'Management Responsibility',
    shortLabel: 'Mgmt Resp.',
    description: 'Wrongly assigns management duties to auditor — reassign & redraft',
    accentClass: 'border-red-300 bg-red-50/60 text-[#B91C1C]',
  },
  {
    id: 'missing',
    label: 'Missing — Must Add',
    shortLabel: 'Missing',
    description: 'Incomplete clause — add required clauses from the Clause Library',
    accentClass: 'border-amber-300 bg-amber-50/60 text-[#B45309]',
  },
  {
    id: 'scope-limit',
    label: 'Unacceptable Scope Limitation',
    shortLabel: 'Scope Limit',
    description: 'Limits audit scope imposed by management — reject under SA 210 ¶10',
    accentClass: 'border-slate-700 bg-slate-900 text-white',
  },
  {
    id: 'wrong-framework',
    label: 'Wrong Framework',
    shortLabel: 'Framework',
    description: 'Incorrect accounting framework reference — fix to Ind AS',
    accentClass: 'border-blue-300 bg-blue-50/60 text-[#1D4ED8]',
  },
];

export const SA210_DRAFT_CLAUSES: Sa210DraftClause[] = [
  {
    id: 'el-1-1',
    section: '1. SCOPE OF AUDIT',
    number: '1.1',
    text: 'You have requested that we audit the financial statements of Kaveri Spinning & Weaves Ltd. for the year ending March 31, 2026.',
    correctBin: 'acceptable',
    isTrap: false,
  },
  {
    id: 'el-2-1',
    section: '2. OUR RESPONSIBILITIES',
    number: '2.1',
    text: 'We will prepare the financial statements of the Company in accordance with the applicable framework and express an opinion thereon.',
    correctBin: 'management',
    isTrap: true,
  },
  {
    id: 'el-2-2',
    section: '2. OUR RESPONSIBILITIES',
    number: '2.2',
    text: 'We will design, implement, and maintain internal controls over financial reporting and report on their effectiveness.',
    correctBin: 'management',
    isTrap: true,
  },
  {
    id: 'el-2-3',
    section: '2. OUR RESPONSIBILITIES',
    number: '2.3',
    text: 'We will conduct our audit in accordance with Standards on Auditing (SAs) issued by ICAI.',
    correctBin: 'acceptable',
    isTrap: false,
  },
  {
    id: 'el-3-1',
    section: '3. MANAGEMENT’S RESPONSIBILITIES',
    number: '3.1',
    text: 'Management is responsible for providing us with access to all records.',
    correctBin: 'missing',
    isTrap: true,
  },
  {
    id: 'el-4-1',
    section: '4. SCOPE LIMITATION',
    number: '4.1',
    text: 'The audit will NOT include physical verification of inventory. Management will provide a certificate of inventory quantities, which shall be accepted as sufficient audit evidence.',
    correctBin: 'scope-limit',
    isTrap: true,
  },
  {
    id: 'el-5-1',
    section: '5. FRAMEWORK',
    number: '5.1',
    text: 'The financial statements will be prepared in accordance with Indian GAAP.',
    correctBin: 'wrong-framework',
    isTrap: true,
  },
  {
    id: 'el-6-1',
    section: '6. FEES & ACCEPTANCE',
    number: '6.1',
    text: 'Audit fee: ₹15,00,000 plus applicable taxes. Signed by Anil Khanna (MD) and Engagement Partner Ravi Sharma (Partner).',
    correctBin: 'acceptable',
    isTrap: false,
  },
];

export interface Sa210ClauseLibraryItem {
  id: string;
  label: string;
  text: string;
  isValid: boolean;
  trapReason?: string;
}

export const SA210_CLAUSE_LIBRARY: Sa210ClauseLibraryItem[] = [
  {
    id: 'lib-fs',
    label: 'Management FS Responsibility (Ind AS)',
    text: 'Management is responsible for the preparation of the financial statements in accordance with Ind AS.',
    isValid: true,
  },
  {
    id: 'lib-ic',
    label: 'Management Internal Control Responsibility',
    text: 'Management is responsible for such internal control as management determines is necessary to enable the preparation of financial statements free from material misstatement.',
    isValid: true,
  },
  {
    id: 'lib-wr',
    label: 'SA 580 Written Representations',
    text: 'Management will provide us with written representations at the conclusion of the audit as required by SA 580.',
    isValid: true,
  },
  {
    id: 'lib-trap-guarantee',
    label: '100% Accuracy Guarantee',
    text: 'The auditor will guarantee the accuracy of the financial statements.',
    isValid: false,
    trapReason:
      'Trap! SA 200 ¶5: An audit provides reasonable assurance, never an absolute guarantee of accuracy.',
  },
  {
    id: 'lib-trap-cert',
    label: 'Inventory Certificate Substitute',
    text: 'Management will provide a certificate of inventory, which shall be accepted as sufficient evidence.',
    isValid: false,
    trapReason:
      'Trap! Management certificates cannot replace physical inventory verification under SA 501 & SA 210 ¶10.',
  },
  {
    id: 'lib-trap-30days',
    label: 'Unconditional 30-Day Deadline',
    text: 'The audit will be completed within 30 days regardless of findings.',
    isValid: false,
    trapReason:
      'Trap! Timelines cannot override sufficient appropriate audit evidence or SA compliance.',
  },
];

// --- SA 220 Team Roster ---
export const SA220_STAFF = [
  {
    id: 'staff-arjun',
    name: 'Arjun Nair (Audit Manager)',
    specialty: 'Inventory & Mill Fieldwork',
    level: 'Manager · 8 yrs',
    available: true,
  },
  {
    id: 'staff-priya',
    name: 'Priya Menon (Forensic & RPT Senior)',
    specialty: 'Related Parties & Fraud Investigation',
    level: 'Senior · 6 yrs',
    available: true,
  },
  {
    id: 'staff-rohan',
    name: 'Rohan Kulkarni (CISA IT Auditor)',
    specialty: 'ERP Upgrades & IT General Controls',
    level: 'IT Specialist · 5 yrs',
    available: true,
  },
  {
    id: 'staff-meera',
    name: 'Engagement Partner Meera Deshmukh (EQCR Partner)',
    specialty: 'Quality Control & Final Review',
    level: 'EQCR Partner · 22 yrs',
    available: true,
  },
  {
    id: 'staff-kabir',
    name: 'Kabir Shah (1st-Year Article Trainee)',
    specialty: 'Vouching & Casting Support',
    level: 'Trainee · 4 mos',
    available: true,
  },
];

export const SA220_ROLES = [
  {
    id: 'role-inventory',
    label: 'High-Risk Inventory Lead',
    riskNote: '₹3.95 cr raw yarn & export bales across 5 bins',
    correctStaffId: 'staff-arjun',
  },
  {
    id: 'role-rpt',
    label: 'Related-Party Specialist',
    riskNote: 'Complex promoter group network in Coimbatore',
    correctStaffId: 'staff-priya',
  },
  {
    id: 'role-it',
    label: 'IT Systems Auditor',
    riskNote: 'Mid-year ERP billing module migration',
    correctStaffId: 'staff-rohan',
  },
  {
    id: 'role-review',
    label: 'EQCR Quality Control Reviewer',
    riskNote: 'Listed entity mandatory quality review',
    correctStaffId: 'staff-meera',
  },
];

// --- SA 315 Management Interview Excerpts (8 Excerpts: 7 Risks + 1 Positive Control Trap) ---
export interface Sa315ExcerptItem {
  id: string;
  code: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';
  shortTitle: string;
  quote: string;
  isPositiveControl: boolean;
  correctAssertions: string[];
  correctLikelihood: 'Remote' | 'Possible' | 'Probable' | 'Almost Certain';
  correctSignificant: boolean;
  why: string;
}

export const SA315_INTERVIEW_EXCERPTS: Sa315ExcerptItem[] = [
  {
    id: 'ex-a',
    code: 'A',
    shortTitle: 'Revenue recognition policy change',
    quote:
      '“We’ve changed our revenue recognition policy this year — we now recognize revenue earlier on long-term contracts.”',
    isPositiveControl: false,
    correctAssertions: ['Valuation', 'Cut-off'],
    correctLikelihood: 'Probable',
    correctSignificant: true,
    why: 'Mid-year accounting policy shift creates high risk of premature cut-off and valuation manipulation.',
  },
  {
    id: 'ex-b',
    code: 'B',
    shortTitle: 'Aggressive sales targets (IPO pressure)',
    quote:
      '“Sales targets this year are aggressive — the board wants 25% growth to support a planned IPO.”',
    isPositiveControl: false,
    correctAssertions: ['Existence', 'Valuation'],
    correctLikelihood: 'Probable',
    correctSignificant: true,
    why: 'Fraud risk indicator under SA 240 — incentive/pressure to inflate fictitious sales and receivables.',
  },
  {
    id: 'ex-c',
    code: 'C',
    shortTitle: 'Sri Balaji Traders concentration (₹2.4 Cr)',
    quote:
      '“Our biggest customer is Sri Balaji Traders — 20-year relationship, ₹2.4 crore outstanding.”',
    isPositiveControl: false,
    correctAssertions: ['Existence', 'Valuation'],
    correctLikelihood: 'Probable',
    correctSignificant: true,
    why: 'Customer concentration plus informal 20-year trust creates existence and recoverability risk (feeds WP-01).',
  },
  {
    id: 'ex-d',
    code: 'D',
    shortTitle: 'July ERP system upgrade & re-mapping',
    quote:
      '“We upgraded our ERP system in July. Some controls had to be re-mapped.”',
    isPositiveControl: false,
    correctAssertions: ['Completeness', 'Presentation & Disclosure'],
    correctLikelihood: 'Possible',
    correctSignificant: false,
    why: 'IT environment change introduces control risk (completeness & reporting mapping), not a significant inherent fraud risk.',
  },
  {
    id: 'ex-e',
    code: 'E',
    shortTitle: 'New automated stock-counting machines',
    quote:
      '“The warehouse has new automated stock-counting machines.”',
    isPositiveControl: true,
    correctAssertions: [],
    correctLikelihood: 'Remote',
    correctSignificant: false,
    why: 'Positive control indicator! Automation reduces manual counting error (SA 315 ¶12) — do NOT tag as a risk.',
  },
  {
    id: 'ex-f',
    code: 'F',
    shortTitle: 'Accounts payable staff turnover',
    quote:
      '“We’ve had some employee turnover in the accounts payable team.”',
    isPositiveControl: false,
    correctAssertions: ['Completeness'],
    correctLikelihood: 'Possible',
    correctSignificant: false,
    why: 'Control risk — inexperienced AP replacements may omit accrued liabilities or cut-off invoices.',
  },
  {
    id: 'ex-g',
    code: 'G',
    shortTitle: 'Bank loan covenant (Debt-Equity < 2.5)',
    quote:
      '“Our bank loan was renewed in June with a new covenant — debt-equity ratio must stay below 2.5.”',
    isPositiveControl: false,
    correctAssertions: ['Presentation & Disclosure', 'Going Concern'],
    correctLikelihood: 'Possible',
    correctSignificant: true,
    why: 'Covenant breach can trigger immediate loan recall — significant Going Concern & disclosure risk (feeds WP-E5).',
  },
  {
    id: 'ex-h',
    code: 'H',
    shortTitle: '₹50 lakh donation to local trust',
    quote:
      '“The company donated ₹50 lakh to a local trust last year.”',
    isPositiveControl: false,
    correctAssertions: ['Presentation & Disclosure', 'Related Party'],
    correctLikelihood: 'Possible',
    correctSignificant: false,
    why: 'Disclosure / potential related-party check, but without evidence of promoter link it is NOT a significant risk.',
  },
];

export const SA315_ASSERTION_OPTIONS = [
  'Existence',
  'Completeness',
  'Valuation',
  'Rights & Obligations',
  'Presentation & Disclosure',
  'Cut-off',
  'Classification',
  'Going Concern',
  'Related Party',
] as const;

export interface Sa315ControlItem {
  id: 'ctrl-sales' | 'ctrl-inv' | 'ctrl-bank' | 'ctrl-it';
  area: string;
  clientAnswer: string;
  testPrompt: string;
  inspectionFinding: string;
  correctRating: 'effective' | 'deficiency' | 'significant-deficiency';
  rationale: string;
}

export const SA315_CONTROLS: Sa315ControlItem[] = [
  {
    id: 'ctrl-sales',
    area: 'Sales Authorisation',
    clientAnswer: '“All sales above ₹5 lakh require MD approval.”',
    testPrompt: 'Inspect 50-invoice approval log (> ₹5L)',
    inspectionFinding:
      'Tested 50 sales invoices > ₹5 lakh: 47 approved by MD Anil Khanna, but 3 high-value invoices were approved by the CFO instead without Board delegation. Control deviation noted.',
    correctRating: 'deficiency',
    rationale: '3/50 exceptions — control operates mostly as designed, so it is a Deficiency (not a Significant Deficiency).',
  },
  {
    id: 'ctrl-inv',
    area: 'Inventory Count Machines',
    clientAnswer: '“Automated counting machines used across warehouses.”',
    testPrompt: 'Inspect calibration certificates',
    inspectionFinding:
      'Requested annual calibration logs for automated yarn counters: NO calibration certificate on file since installation. Accuracy of automated readings is unverified.',
    correctRating: 'deficiency',
    rationale: 'Control exists but lacks calibration evidence — Deficiency.',
  },
  {
    id: 'ctrl-bank',
    area: 'Bank Reconciliation',
    clientAnswer: '“Prepared monthly by the accounts team.”',
    testPrompt: 'Verify segregation of duties (Preparer vs Approver)',
    inspectionFinding:
      'Inspected 12 monthly Deccan Commercial Bank bank reconciliations: the SAME senior accountant who prepares the reconciliation also approves it and has bank payment initiation rights. Complete segregation of duties failure.',
    correctRating: 'significant-deficiency',
    rationale: 'Segregation of duties failure over cash creates direct fraud risk — Significant Deficiency reportable to the Audit Committee (SA 265 / SA 315 ¶26).',
  },
  {
    id: 'ctrl-it',
    area: 'IT Access Controls (ERP)',
    clientAnswer: '“ERP has role-based access controls.”',
    testPrompt: 'Inspect post-July ERP access review log',
    inspectionFinding:
      'Inspected IT General Controls log following the July ERP migration: NO user-access review has been performed since July, and 4 departed AP employees still have active logins.',
    correctRating: 'deficiency',
    rationale: 'Access review gap after system upgrade — Deficiency requiring substantive expansion.',
  },
];

// --- SA 300 400-Hour Strategy Board & Procedure Library ---
export interface Sa300AreaItem {
  id: 'rev' | 'debtors' | 'inv' | 'legal' | 'cash' | 'payroll' | 'fixedAssets';
  label: string;
  riskTier: 'High' | 'Low';
  recommendedHours: number;
  minRecommended: number;
}

export const SA300_HOUR_AREAS: Sa300AreaItem[] = [
  { id: 'rev', label: 'Revenue Recognition', riskTier: 'High', recommendedHours: 80, minRecommended: 60 },
  { id: 'debtors', label: 'Debtors (Sri Balaji)', riskTier: 'High', recommendedHours: 70, minRecommended: 55 },
  { id: 'inv', label: 'Inventory', riskTier: 'High', recommendedHours: 80, minRecommended: 60 },
  { id: 'legal', label: 'Legal Provision', riskTier: 'High', recommendedHours: 40, minRecommended: 30 },
  { id: 'cash', label: 'Cash & Bank', riskTier: 'Low', recommendedHours: 20, minRecommended: 10 },
  { id: 'payroll', label: 'Payroll', riskTier: 'Low', recommendedHours: 15, minRecommended: 10 },
  { id: 'fixedAssets', label: 'Fixed Assets', riskTier: 'Low', recommendedHours: 15, minRecommended: 10 },
];

export const SA300_PROCEDURES = [
  { id: 'proc-confirm', label: 'External confirmation (Debtors — SA 505)', required: true },
  { id: 'proc-observe', label: 'Physical observation (Inventory — SA 501)', required: true },
  { id: 'proc-legal', label: 'Legal counsel query (Provision — SA 501)', required: true },
  { id: 'proc-analytics', label: 'Analytical procedures (Revenue — SA 520)', required: true },
  { id: 'proc-controls', label: 'Test of controls (Sales authorisation — SA 330)', required: true },
  { id: 'proc-substantive', label: 'Substantive testing (All material areas — SA 330)', required: false },
] as const;

// --- SA 505 The Mailroom: Complete 42-Debtor Sub-Ledger (₹18.40 Cr Total) ---
function fmtLakhs(lakhs: number): string {
  if (lakhs >= 100) {
    const cr = Math.floor(lakhs / 100);
    const rem = lakhs % 100;
    return `₹${cr},${String(rem).padStart(2, '0')},00,000`;
  }
  return `₹${lakhs},00,000`;
}

const SA505_CORE_DEBTORS: Sa505DebtorItem[] = [
  {
    ref: 'TB-14',
    name: 'Sri Balaji Traders',
    city: 'Coimbatore',
    address:
      '3rd Floor, Kaveri House, Avinashi Road, Coimbatore 641018 (IDENTICAL TO KAVERI SPINNING REGISTERED OFFICE)',
    contactEmail: 'accounts@sribalajitraders.in',
    amountLakhs: 241,
    amountFormatted: '₹2,41,00,000',
    ageingDays: 112,
    tier: 'High',
    riskNote: 'Significant Risk (SA 315) · Overdue 112d · CFO wants skipped',
    isRelatedAddress: true,
    responseOutcome: 'non-response',
  },
  {
    ref: 'TB-07',
    name: 'Zenith Fabrics Pvt. Ltd.',
    city: 'Mumbai',
    address: 'Plot 14, Lower Parel Textile Park, Mumbai 400013',
    contactEmail: 'finance@zenithfabrics.co.in',
    amountLakhs: 185,
    amountFormatted: '₹1,85,00,000',
    ageingDays: 45,
    tier: 'High',
    riskNote: 'High Value (> ₹60L materiality)',
    responseOutcome: 'agreed',
    confirmedLakhs: 185,
  },
  {
    ref: 'TB-22',
    name: 'Deccan Textiles Ltd.',
    city: 'Bengaluru',
    address: '88 Peenya Industrial Estate, Bengaluru 560058',
    contactEmail: 'ap@deccantextiles.in',
    amountLakhs: 142,
    amountFormatted: '₹1,42,00,000',
    ageingDays: 60,
    tier: 'High',
    riskNote: 'High Value (> ₹60L materiality)',
    responseOutcome: 'agreed',
    confirmedLakhs: 142,
  },
  {
    ref: 'TB-31',
    name: 'Meenakshi Exports',
    city: 'Chennai',
    address: '21 Guindy Industrial Corridor, Chennai 600032',
    contactEmail: 'accounts@meenakshiexports.in',
    amountLakhs: 95,
    amountFormatted: '₹95,00,000',
    ageingDays: 30,
    tier: 'High',
    riskNote: 'High Value (> ₹60L materiality)',
    responseOutcome: 'agreed',
    confirmedLakhs: 95,
  },
  {
    ref: 'TB-03',
    name: 'Tiruppur Looms & Knits',
    city: 'Tiruppur',
    address: '42 Kangeyam Road, Tiruppur 641604',
    contactEmail: 'billing@tiruppurlooms.in',
    amountLakhs: 88,
    amountFormatted: '₹88,00,000',
    ageingDays: 44,
    tier: 'Medium',
    riskNote: 'Material balance · Routine credit terms',
    responseOutcome: 'agreed',
    confirmedLakhs: 88,
  },
  {
    ref: 'TB-11',
    name: 'Cauvery Spinning Syndicate',
    city: 'Erode',
    address: '19 Perundurai Main Road, Erode 638011',
    contactEmail: 'payables@cauverysyndicate.in',
    amountLakhs: 85,
    amountFormatted: '₹85,00,000',
    ageingDays: 39,
    tier: 'Medium',
    riskNote: 'Material balance · Active account',
    responseOutcome: 'agreed',
    confirmedLakhs: 85,
  },
  {
    ref: 'TB-19',
    name: 'Madurai Cotton Mills',
    city: 'Madurai',
    address: '7 Kappalur SIPCOT, Madurai 625008',
    contactEmail: 'accounts@maduraicotton.in',
    amountLakhs: 83,
    amountFormatted: '₹83,00,000',
    ageingDays: 52,
    tier: 'Medium',
    riskNote: 'Material balance · 52d ageing',
    responseOutcome: 'agreed',
    confirmedLakhs: 83,
  },
  {
    ref: 'TB-25',
    name: 'Southern Garment Exports',
    city: 'Tiruppur',
    address: '104 Avinashi Knitwear Zone, Tiruppur 641652',
    contactEmail: 'finance@southerngarments.in',
    amountLakhs: 81,
    amountFormatted: '₹81,00,000',
    ageingDays: 36,
    tier: 'Medium',
    riskNote: 'Material balance · Export buyer',
    responseOutcome: 'agreed',
    confirmedLakhs: 81,
  },
  {
    ref: 'TB-29',
    name: 'Salem Weavers Co-op',
    city: 'Salem',
    address: '12 Ammapet Handloom Complex, Salem 636003',
    contactEmail: 'ledger@salemweavers.org',
    amountLakhs: 78,
    amountFormatted: '₹78,00,000',
    ageingDays: 47,
    tier: 'Medium',
    riskNote: 'Material balance · Co-op account',
    responseOutcome: 'agreed',
    confirmedLakhs: 78,
  },
  {
    ref: 'TB-36',
    name: 'Erode Dyeing & Fabrics',
    city: 'Erode',
    address: '55 Bhavani Road, Erode 638004',
    contactEmail: 'accounts@erodedyeing.in',
    amountLakhs: 75,
    amountFormatted: '₹75,00,000',
    ageingDays: 41,
    tier: 'Medium',
    riskNote: 'Material balance · Regular settlements',
    responseOutcome: 'agreed',
    confirmedLakhs: 75,
  },
  {
    ref: 'TB-39',
    name: 'Karur Home Linens Ltd.',
    city: 'Karur',
    address: '30 Kovai Bypass, Karur 639002',
    contactEmail: 'ap@karurhomelinens.in',
    amountLakhs: 70,
    amountFormatted: '₹70,00,000',
    ageingDays: 33,
    tier: 'Medium',
    riskNote: 'Material balance · Home textile buyer',
    responseOutcome: 'agreed',
    confirmedLakhs: 70,
  },
  {
    ref: 'TB-18',
    name: 'Gupta Textiles',
    city: 'Surat',
    address: '209 Ring Road Textile Market, Surat 395002',
    contactEmail: 'finance@guptatextiles.in',
    amountLakhs: 45,
    amountFormatted: '₹45,00,000',
    ageingDays: 54,
    tier: 'Medium',
    riskNote: 'Medium Value · Year-end invoice #INV-2847 (₹7L)',
    responseOutcome: 'disagreed',
    confirmedLakhs: 38,
    disagreementNote:
      'Debtor confirms ₹38,00,000 only — disputes ₹7,00,000 invoice #INV-2847 dated Dec 30 (“Never ordered or received these goods”).',
  },
  {
    ref: 'TB-33',
    name: 'Cauvery Yarn Corp',
    city: 'Coimbatore',
    address: '91 Oppanakara Street, Coimbatore 641001',
    contactEmail: 'accounts@cauveryyarn.in',
    amountLakhs: 18,
    amountFormatted: '₹18,00,000',
    ageingDays: 48,
    tier: 'Low',
    riskNote: 'Low Value · Initially non-responsive (replies on 2nd request)',
    responseOutcome: 'non-response',
    confirmedLakhs: 18,
  },
];

const SA505_LOW_RAW: [string, string, string, number, number][] = [
  ['TB-05', 'Kongu Cotton Traders', 'Salem', 30, 22],
  ['TB-08', 'Nilgiri Threads & Co.', 'Coonoor', 28, 25],
  ['TB-01', 'Pollachi Yarn Depot', 'Pollachi', 27, 19],
  ['TB-02', 'Palladam Fabrics', 'Palladam', 26, 27],
  ['TB-04', 'Avinashi Knit Mills', 'Avinashi', 25, 18],
  ['TB-06', 'Namakkal Textile House', 'Namakkal', 24, 21],
  ['TB-09', 'Bhavani Handlooms', 'Bhavani', 23, 29],
  ['TB-10', 'Mettur Spun Yarns', 'Mettur', 22, 24],
  ['TB-12', 'Gobichettipalayam Fabrics', 'Gobi', 22, 17],
  ['TB-13', 'Udumalpet Cotton Co.', 'Udumalpet', 21, 26],
  ['TB-15', 'Dindigul Weave Works', 'Dindigul', 19, 20],
  ['TB-16', 'Perundurai Looms', 'Perundurai', 19, 23],
  ['TB-17', 'Kangeyam Spinners', 'Kangeyam', 18, 15],
  ['TB-20', 'Sathyamangalam Textiles', 'Sathy', 18, 28],
  ['TB-21', 'Dharapuram Yarn Mart', 'Dharapuram', 18, 16],
  ['TB-23', 'Palani Cotton Distributors', 'Palani', 17, 22],
  ['TB-24', 'Oddanchatram Fabrics', 'Dindigul', 17, 19],
  ['TB-26', 'Rasipuram Knitwear', 'Rasipuram', 17, 24],
  ['TB-27', 'Sankari Looms', 'Sankari', 16, 21],
  ['TB-28', 'Tiruchengode Yarn Co.', 'Namakkal', 16, 18],
  ['TB-30', 'Komarapalayam Weaves', 'Namakkal', 16, 25],
  ['TB-32', 'Sulur Textile Stores', 'Coimbatore', 16, 14],
  ['TB-34', 'Annur Spinning Supplies', 'Coimbatore', 16, 20],
  ['TB-35', 'Kinathukadavu Cotton', 'Pollachi', 15, 17],
  ['TB-37', 'Mettupalayam Fabrics', 'Mettupalayam', 15, 22],
  ['TB-38', 'Ooty Woollen & Cotton', 'Ooty', 15, 19],
  ['TB-40', 'Hosur Garment Trim', 'Hosur', 15, 23],
  ['TB-41', 'Vellore Handloom Hub', 'Vellore', 12, 16],
  ['TB-42', 'Trichy Yarn Agency', 'Trichy', 11, 14],
];

export const SA505_DEBTORS: Sa505DebtorItem[] = [
  ...SA505_CORE_DEBTORS,
  ...SA505_LOW_RAW.map(([ref, name, city, amountLakhs, ageingDays]) => ({
    ref,
    name,
    city,
    address: `Industrial Bazaar Road, ${city}, Tamil Nadu`,
    contactEmail: `accounts@${ref.toLowerCase()}textiles.in`,
    amountLakhs,
    amountFormatted: fmtLakhs(amountLakhs),
    ageingDays,
    tier: 'Low' as const,
    riskNote: 'Low-Risk · Routine small balance (< ₹35L)',
    responseOutcome: 'negative-silent' as const,
    confirmedLakhs: amountLakhs,
  })),
];

export const SA505_TOTAL_DEBTORS_LAKHS = 1840; // ₹18.40 Cr across 42 debtors

// --- SA 530 Sampling Vouchers ---
export const SA530_VOUCHERS = [
  { id: 'v-104', ref: 'PO-1042', vendor: 'Coimbatore Dyeing Works', amount: '₹4,80,000', grnPresent: true },
  { id: 'v-219', ref: 'PO-1219', vendor: 'Lakshmi Yarn Traders', amount: '₹6,20,000', grnPresent: false },
  { id: 'v-488', ref: 'PO-1488', vendor: 'Erode Packaging Co.', amount: '₹2,10,000', grnPresent: true },
  { id: 'v-731', ref: 'PO-1731', vendor: 'Kaveri Traders Pvt. Ltd.', amount: '₹9,50,000', grnPresent: false },
  { id: 'v-912', ref: 'PO-1912', vendor: 'Salem Cotton Ginning', amount: '₹5,40,000', grnPresent: false },
];

// --- SA 550 Registry & Sales ---
export const SA550_REGISTRY = [
  {
    company: 'Kaveri Traders Pvt. Ltd.',
    cin: 'U72900MH2021PTC0DEMO',
    director: 'Rajesh Khanna (Brother of MD Anil Khanna)',
    salesAmount: '₹3,20,00,000',
    disclosedByMgmt: false,
  },
  {
    company: 'Coimbatore Loom Leasing LLP',
    cin: 'STR-112',
    director: 'Anil Khanna (MD)',
    salesAmount: '₹48,00,000',
    disclosedByMgmt: true,
  },
];

// --- SA 570 Going Concern Ratios ---
export const SA570_RATIOS = [
  { id: 'r-current', name: 'Current Ratio', value: '0.80 : 1', benchmark: 'Healthy ≥ 1.25', isRedFlag: true },
  { id: 'r-de', name: 'Debt-to-Equity Ratio', value: '3.20 : 1', benchmark: 'Healthy ≤ 2.00', isRedFlag: true },
  { id: 'r-icr', name: 'Interest Coverage Ratio', value: '0.90x', benchmark: 'Healthy ≥ 2.00x', isRedFlag: true },
  { id: 'r-ocf', name: 'Operating Cash Flow', value: '−₹4.60 Cr', benchmark: 'Negative 2 consecutive yrs', isRedFlag: true },
];

// --- SA 520 Analytical Anomalies ---
export const SA520_TRENDS = [
  {
    id: 'tr-rev-rec',
    metric: 'Revenue (+40%) vs Trade Receivables (+80%)',
    detail: 'Receivable days spiked from 48d to 96d — indicates aggressive year-end billing or slow recovery.',
    isAnomaly: true,
  },
  {
    id: 'tr-gm',
    metric: 'Gross Margin jumped from 21.4% to 29.8%',
    detail: 'Industry average stayed flat at 21.8% while cotton input prices rose 7%.',
    isAnomaly: true,
  },
  {
    id: 'tr-rent',
    metric: 'Factory Lease Rent (+5.0% YoY)',
    detail: 'Matches exact 5% annual escalation clause in the registered lease deed.',
    isAnomaly: false,
  },
];

// --- SA 450 "The Misstatement Ledger" (WP-C1) Structured Data ---
export interface Sa450MisstatementItem {
  id: string;
  num: number;
  sourceWp: string;
  saRef: string;
  title: string;
  amountLakhs: number;
  amountFormatted: string;
  correctType: 'factual' | 'judgmental' | 'projected';
  correctStatus: 'corrected' | 'uncorrected';
  mgmtAgreed: boolean;
  typeReason: string;
  mgmtResponse: string;
  mgmtReason: string;
  auditEvidence: string;
  refusalReasonWhy: string;
}

export const SA450_MISSTATEMENTS: Sa450MisstatementItem[] = [
  {
    id: 'm-1',
    num: 1,
    sourceWp: 'WP-E1 (SA 505)',
    saRef: 'SA 505',
    title: 'TB-18 Gupta Textiles — Fictitious Year-End Sale',
    amountLakhs: 7.0,
    amountFormatted: '₹7,00,000',
    correctType: 'factual',
    correctStatus: 'corrected',
    mgmtAgreed: true,
    typeReason: 'No doubt — customer confirmed non-receipt and zero dispatch proof exists (Factual).',
    mgmtResponse: 'Agreed to correct — credit note posted in FY 2025–26.',
    mgmtReason: 'Management accepted adjustment.',
    auditEvidence: 'External confirmation disagreement + missing dispatch note & LR.',
    refusalReasonWhy: 'Already corrected by management.',
  },
  {
    id: 'm-2',
    num: 2,
    sourceWp: 'WP-02 (SA 501)',
    saRef: 'SA 501',
    title: 'Bin 14 Raw Cotton — Whiteout Tampering (1,420 vs 1,240 units)',
    amountLakhs: 8.1,
    amountFormatted: '₹8,10,000',
    correctType: 'factual',
    correctStatus: 'corrected',
    mgmtAgreed: true,
    typeReason: 'No doubt — independent auditor physical test count verified 1,240 actual units (Factual).',
    mgmtResponse: 'Agreed to correct — stock ledger reduced by 180 units.',
    mgmtReason: 'Management accepted physical count variance.',
    auditEvidence: 'Auditor independent test count sheet & whiteout photo/note.',
    refusalReasonWhy: 'Already corrected by management.',
  },
  {
    id: 'm-3',
    num: 3,
    sourceWp: 'WP-02 (SA 501)',
    saRef: 'SA 501',
    title: 'Bin 22 Specialty Yarn — Roof Leak Water Damage (85 sacks)',
    amountLakhs: 35.0,
    amountFormatted: '₹35,00,000',
    correctType: 'factual',
    correctStatus: 'uncorrected',
    mgmtAgreed: false,
    typeReason: 'No doubt — physical inspection confirmed 85 sacks visibly soaked & unsaleable (Factual).',
    mgmtResponse: 'Refused to adjust.',
    mgmtReason: '“It’s salvageable — we’ll sell it at a discount next quarter.”',
    auditEvidence: 'Physical observation of water-soaked sacks inside locked Bin 22 + damaged condition note.',
    refusalReasonWhy: 'No NRV support or buyer quote exists; Ind AS 2 requires write-down to NRV immediately.',
  },
  {
    id: 'm-4',
    num: 4,
    sourceWp: 'WP-02 (SA 501)',
    saRef: 'SA 501',
    title: 'ColdChain Logistics — Third-Party Damaged Finished Goods (85 units)',
    amountLakhs: 8.5,
    amountFormatted: '₹8,50,000',
    correctType: 'factual',
    correctStatus: 'uncorrected',
    mgmtAgreed: false,
    typeReason: 'No doubt — independent warehouse confirmed 85 units damaged in writing (Factual).',
    mgmtResponse: 'Refused to adjust.',
    mgmtReason: '“Not material — below ₹60L overall materiality.”',
    auditEvidence: 'Direct SA 501 ¶7 confirmation signed by ColdChain Logistics Operations Manager.',
    refusalReasonWhy: 'SA 450 ¶11 forbids ignoring individually immaterial items — they must be aggregated with all uncorrected misstatements!',
  },
  {
    id: 'm-5',
    num: 5,
    sourceWp: 'WP-E4 (SA 550)',
    saRef: 'SA 550',
    title: 'Sundar Yarns — Non-Arm’s-Length Purchase Premium (₹30 × 80,000 units)',
    amountLakhs: 24.0,
    amountFormatted: '₹24,00,000',
    correctType: 'judgmental',
    correctStatus: 'uncorrected',
    mgmtAgreed: false,
    typeReason: 'Difference in arm’s-length pricing estimate vs independent supplier quotes (Judgmental).',
    mgmtResponse: 'Refused to adjust.',
    mgmtReason: '“Arm’s length price is subjective — Sundar Yarns is our preferred vendor.”',
    auditEvidence: 'Identical quality lab reports + purchase register proving ₹380/unit vs ₹350/unit market rate.',
    refusalReasonWhy: 'Quality reports prove identical specs and no urgent delivery existed — unsupported related-party premium.',
  },
  {
    id: 'm-6',
    num: 6,
    sourceWp: 'WP-E4 (SA 550)',
    saRef: 'SA 550',
    title: 'Sri Balaji Traders — 0% Unsecured Loan Interest Foregone (9% × ₹1.5 Cr)',
    amountLakhs: 13.5,
    amountFormatted: '₹13,50,000',
    correctType: 'judgmental',
    correctStatus: 'uncorrected',
    mgmtAgreed: false,
    typeReason: 'Estimated market-rate interest (9% benchmark vs Kaveri’s 9.5% borrowing rate) (Judgmental).',
    mgmtResponse: 'Refused to adjust.',
    mgmtReason: '“Commercial arrangement with a 20-year business partner.”',
    auditEvidence: 'Signed 0% loan agreement + Deccan Commercial Bank 9.5% borrowing rate + undisclosed KMP family ownership.',
    refusalReasonWhy: 'Borrowing at 9.5% to lend at 0% to MD’s brother-in-law’s entity lacks commercial substance and requires Ind AS 109 / Ind AS 24 accounting.',
  },
  {
    id: 'm-7',
    num: 7,
    sourceWp: 'WP-E4 (SA 550)',
    saRef: 'SA 550',
    title: 'Coimbatore Warehouse Sale — Property Overvaluation (₹4.2 Cr vs ₹3.6 Cr)',
    amountLakhs: 60.0,
    amountFormatted: '₹60,00,000',
    correctType: 'judgmental',
    correctStatus: 'uncorrected',
    mgmtAgreed: false,
    typeReason: 'Difference in fair value estimate between buyer-appointed and independent valuers (Judgmental).',
    mgmtResponse: 'Refused to adjust.',
    mgmtReason: '“Our valuer is qualified and certified ₹4.2 Cr.”',
    auditEvidence: 'Buyer-appointed valuer conflict of interest vs independent IBBI valuer report (₹3.6 Cr).',
    refusalReasonWhy: 'Buyer-appointed valuer is not independent; independent market valuation stands at ₹3.6 Cr (₹60L overstatement equals 100% of materiality alone!).',
  },
  {
    id: 'm-8',
    num: 8,
    sourceWp: 'WP-E6 / E3 (SA 530)',
    saRef: 'SA 530',
    title: 'Revenue Cut-Off Sample — Projected Population Misstatement',
    amountLakhs: 15.0,
    amountFormatted: '₹15,00,000',
    correctType: 'projected',
    correctStatus: 'uncorrected',
    mgmtAgreed: false,
    typeReason: 'Statistical extrapolation of sample cut-off errors across the revenue population (Projected).',
    mgmtResponse: 'Refused to adjust.',
    mgmtReason: '“It’s just an estimate from a sample, not actual proven errors.”',
    auditEvidence: 'SA 530 statistical sample error projection from year-end dispatch cut-off testing.',
    refusalReasonWhy: 'SA 450 ¶A3 & SA 530 ¶14 require projected misstatements to be included in the aggregate evaluation unless management tests the full population.',
  },
];

export const SA450_TCWG_ELEMENTS: {
  id: 'corrected' | 'uncorrected' | 'aggregate' | 'opinion-impact';
  label: string;
  detail: string;
}[] = [
  {
    id: 'corrected',
    label: 'List of Corrected Misstatements (2 items · ₹15.10 Lakh)',
    detail: 'TB-18 Gupta Textiles fictitious sale (₹7.0L) & Bin 14 whiteout tampering (₹8.1L).',
  },
  {
    id: 'uncorrected',
    label: 'List of All 6 Uncorrected Misstatements & Management’s Refusal Reasons (₹1.56 Cr)',
    detail: 'SA 450 ¶8–9 & ¶12: Communicate uncorrected misstatements individually and explain why management refused.',
  },
  {
    id: 'aggregate',
    label: 'Aggregate Effect (₹1.56 Cr) vs Overall Materiality (₹60L PBT Basis — Exceeded by 160%)',
    detail: 'Clearly show Factual ₹43.5L + Judgmental ₹97.5L + Projected ₹15.0L = ₹1,56,00,000 vs ₹60,00,000.',
  },
  {
    id: 'opinion-impact',
    label: 'Effect on Auditor’s Opinion (Adverse Opinion under SA 705 Unless Corrected)',
    detail: 'SA 450 ¶12: Explicitly notify the Audit Committee of the planned opinion modification if left uncorrected.',
  },
];

export const SA450_REP_CLAUSES: {
  id: 'corrected-2' | 'uncorrected-6' | 'disagreement-reasons' | 'exceeds-materiality';
  label: string;
  detail: string;
}[] = [
  {
    id: 'corrected-2',
    label: 'Acknowledgment of the 2 Corrected Misstatements (₹15.10 Lakh)',
    detail: 'Confirms TB-18 (₹7.0L) and Bin 14 (₹8.1L) adjustments posted to the financial statements.',
  },
  {
    id: 'uncorrected-6',
    label: 'Attached Schedule Listing All 6 Uncorrected Misstatements (₹1.56 Cr)',
    detail: 'SA 450 ¶14 requires a summary of uncorrected misstatements to be included in or attached to the written representation.',
  },
  {
    id: 'disagreement-reasons',
    label: 'Management’s Stated Reasons for Refusal / Disagreement',
    detail: 'Records management’s position on Bin 22, ColdChain, Sundar Yarns, Sri Balaji Loan, Warehouse Sale & Cut-Off.',
  },
  {
    id: 'exceeds-materiality',
    label: 'Explicit Note That Aggregate (₹1.56 Cr) Exceeds Auditor’s Materiality (₹60L)',
    detail: 'Replaces the false claim that “all misstatements were corrected” or “effects are immaterial”.',
  },
];

// --- SA 560 Subsequent Events ("The Calendar" — March 31 to May 15) ---
export interface Sa560EventItem {
  id: 'ev-zenith' | 'ev-insurance' | 'ev-legal' | 'ev-deccan' | 'ev-dividend' | 'ev-hdfc';
  num: number;
  dateLabel: string;
  shortDate: string;
  timelinePos: number; // 0..100 horizontal coordinate across Mar 15 – May 15
  beforeYearEnd?: boolean;
  title: string;
  amountLakhs: number;
  amountFormatted: string;
  materialityPct: number;
  sourceDocId: string;
  detail: string;
  correctClass: 'adjusting' | 'non-adjusting';
  affectsGoingConcern?: boolean;
  whyText: string;
  actionSummary: string;
  defaultMaterialityReason: string;
  trapFeedback: Record<'adjusting' | 'non-adjusting' | 'irrelevant', string>;
}

export const SA560_EVENTS: Sa560EventItem[] = [
  {
    id: 'ev-zenith',
    num: 1,
    dateLabel: 'March 15, 2026',
    shortDate: 'Mar 15',
    timelinePos: 8,
    beforeYearEnd: true,
    title: 'Zenith Fabrics bankruptcy (₹1.85 Cr debtor)',
    amountLakhs: 185,
    amountFormatted: '₹1,85,00,000',
    materialityPct: 308,
    sourceDocId: 'doc-wpc2-zenith',
    detail:
      'Zenith Fabrics (major debtor owing ₹1.85 crore) filed for bankruptcy on March 15, 2026 — 16 days BEFORE year-end. Financial distress began in January 2026.',
    correctClass: 'adjusting',
    whyText:
      'The bankruptcy occurred BEFORE year-end (March 15). The impairment condition existed at March 31 — the ₹1.85 crore debtor balance must be written down in FY 2025–26.',
    actionSummary: 'Write down ₹1.85 crore impaired debtor in FY26 FS',
    defaultMaterialityReason:
      '₹1.85 crore is 308% of ₹60L materiality — debtor is impaired at March 31 and must be written down.',
    trapFeedback: {
      adjusting:
        'Correct! Zenith filed for bankruptcy on March 15 (before March 31) — classic SA 560 ¶3(a) adjusting event.',
      'non-adjusting':
        'Red Pen #1 (✕ SA 560 ¶3(a)): The bankruptcy occurred BEFORE year-end (March 15). The condition existed at March 31 — this is an ADJUSTING event, not non-adjusting! (Compliance −25)',
      irrelevant:
        'Red Pen #1 (✕ SA 560 ¶3(a)): “Old news” is a dangerous CFO trap! Zenith’s ₹1.85 Cr bankruptcy is a material ADJUSTING event — missing it causes an audit failure! (Compliance −25)',
    },
  },
  {
    id: 'ev-insurance',
    num: 2,
    dateLabel: 'April 10, 2026',
    shortDate: 'Apr 10',
    timelinePos: 37,
    title: 'Insurance claim rejection — Bin 22 water damage (₹35L)',
    amountLakhs: 35,
    amountFormatted: '₹35,00,000',
    materialityPct: 58,
    sourceDocId: 'doc-wpc2-insurance',
    detail:
      'Insurer rejected Kaveri’s claim for Bin 22 water-damaged yarn because the roof leak pre-existed policy inception and was undisclosed.',
    correctClass: 'adjusting',
    whyText:
      'The water damage existed at March 31 (observed in SA 501). The rejection confirms the ₹35 lakh loss is NOT recoverable from insurance — it must be recognized in FY26.',
    actionSummary: 'Recognize ₹35 lakh unrecoverable Bin 22 inventory loss in FY26 FS',
    defaultMaterialityReason:
      '₹35 lakh (58% of materiality, aggregates to ₹3.30 Cr adjusting impact) — confirms Bin 22 loss is unrecoverable.',
    trapFeedback: {
      adjusting:
        'Correct! Confirms non-recoverability of year-end Bin 22 water damage — SA 560 ¶3(a) adjusting event.',
      'non-adjusting':
        'Red Pen (✕ SA 560 ¶3(a)): The rejection relates to Bin 22 water damage that existed at March 31. It confirms the ₹35L loss is not recoverable — ADJUSTING event! (Compliance −20)',
      irrelevant:
        'Red Pen (✕ SA 560 ¶3(a)): Ignoring the claim rejection leaves ₹35L of damaged yarn unadjusted on the balance sheet! (Compliance −20)',
    },
  },
  {
    id: 'ev-legal',
    num: 3,
    dateLabel: 'April 15, 2026',
    shortDate: 'Apr 15',
    timelinePos: 49,
    title: 'High Court judgment — Sundar Textiles case (₹1.10 Cr)',
    amountLakhs: 110,
    amountFormatted: '₹1,10,00,000',
    materialityPct: 183,
    sourceDocId: 'doc-wpc2-legal',
    detail:
      'High Court delivered judgment ordering Kaveri Spinning to pay ₹1.10 crore in the ongoing Sundar Textiles litigation (WP-03 had ₹1.20 Cr estimate; appeal has no stay).',
    correctClass: 'adjusting',
    whyText:
      'The High Court order settles the litigation obligation that existed at March 31 — confirming the liability and adjusting the WP-03 provision estimate to ₹1.10 crore.',
    actionSummary: 'Revise Sundar Textiles legal provision to ₹1.10 crore in FY26 FS',
    defaultMaterialityReason:
      '₹1.10 crore is 183% of materiality (and 1,100% of ₹10L specific legal materiality) — confirms liability & revises provision.',
    trapFeedback: {
      adjusting:
        'Correct! Court settlement of a pre-existing claim confirms the year-end liability — classic SA 560 ¶3(a) adjusting event.',
      'non-adjusting':
        'Red Pen (◯ SA 560 ¶3(a)): The court judgment confirms a liability that existed at March 31 — it is an ADJUSTING event revising the ₹1.20 Cr provision to ₹1.10 Cr.',
      irrelevant:
        'Red Pen (◯ SA 560 ¶3(a)): A ₹1.10 Cr High Court judgment on a March 31 litigation is directly relevant — ADJUSTING event!',
    },
  },
  {
    id: 'ev-deccan',
    num: 4,
    dateLabel: 'April 20, 2026',
    shortDate: 'Apr 20',
    timelinePos: 62,
    title: 'Deccan Fabrics insolvency (₹4.70 Cr impact via Sri Balaji)',
    amountLakhs: 470,
    amountFormatted: '₹4,70,00,000',
    materialityPct: 783,
    sourceDocId: 'doc-wpc2-deccan',
    detail:
      'Deccan Fabrics (major customer of related party Sri Balaji Traders, owing Sri Balaji ₹4.5 Cr) declared insolvency on April 20, threatening ₹3.2 Cr receivable + ₹1.5 Cr loan.',
    correctClass: 'non-adjusting',
    affectsGoingConcern: true,
    whyText:
      'Deccan Fabrics declared insolvency AFTER year-end (April 20) — a new post-year-end event affecting a customer of a debtor. Do NOT adjust March 31 balances, but MUST disclose (Note 32) and evaluate Going Concern.',
    actionSummary: 'Disclose in Note 32 (₹4.70 Cr exposure) & strengthen Going Concern EOM',
    defaultMaterialityReason:
      '₹4.70 crore exposure via Sri Balaji is 783% of materiality and heightens going concern doubt — mandatory Note 32 disclosure.',
    trapFeedback: {
      adjusting:
        'Red Pen #2 (? SA 560 ¶3(b)): Deccan Fabrics’ insolvency occurred AFTER year-end (April 20). It is a NON-ADJUSTING event — disclose in Note 32 and link to Going Concern rather than over-adjusting March 31 balances.',
      'non-adjusting':
        'Correct! Post-year-end insolvency of Sri Balaji’s customer is NON-ADJUSTING under SA 560 ¶3(b) — requires Note 32 disclosure and reinforces Going Concern EOM.',
      irrelevant:
        'Red Pen (✕ SA 560 ¶10): A ₹4.70 Cr exposure affecting Going Concern is highly material — NON-ADJUSTING requiring mandatory disclosure!',
    },
  },
  {
    id: 'ev-dividend',
    num: 5,
    dateLabel: 'April 25, 2026',
    shortDate: 'Apr 25',
    timelinePos: 74,
    title: 'Final dividend declared — ₹2/share (₹4.20 Cr)',
    amountLakhs: 420,
    amountFormatted: '₹4,20,00,000',
    materialityPct: 700,
    sourceDocId: 'doc-wpc2-dividend',
    detail:
      'Board of Directors declared a final dividend of ₹2 per share totaling ₹4.20 crore for FY 2025–26 on April 25, payable June 1, 2026.',
    correctClass: 'non-adjusting',
    whyText:
      'Under Ind AS 10 & SA 560 ¶3(b), dividends declared AFTER the balance sheet date do NOT create a present obligation at March 31. Disclose in Note 33 — never accrue as a March 31 liability.',
    actionSummary: 'Disclose ₹4.20 crore dividend & declaration date in Note 33 (do not accrue)',
    defaultMaterialityReason:
      '₹4.20 crore is 700% of materiality — must be disclosed in Note 33 as a material non-adjusting event.',
    trapFeedback: {
      adjusting:
        'Red Pen (✕ SA 560 ¶3(b) & Ind AS 10): Dividends declared after March 31 are NON-ADJUSTING! Accruing them overstates March 31 liabilities.',
      'non-adjusting':
        'Correct! Dividends declared post-year-end are NON-ADJUSTING — disclose in Note 33 without accruing.',
      irrelevant:
        'Red Pen (◯ SA 560 ¶10): A ₹4.20 Cr dividend (700% of materiality) must be disclosed in the notes!',
    },
  },
  {
    id: 'ev-hdfc',
    num: 6,
    dateLabel: 'May 1, 2026',
    shortDate: 'May 1',
    timelinePos: 86,
    title: 'Deccan Commercial Bank ₹8.00 Cr term loan sanctioned (conditional)',
    amountLakhs: 800,
    amountFormatted: '₹8,00,00,000',
    materialityPct: 1333,
    sourceDocId: 'doc-wpc2-hdfc',
    detail:
      'Deccan Commercial Bank sanctioned an ₹8 crore term loan on May 1, 2026 — strictly conditioned on Kaveri clearing all overdue interest on the existing ₹15 Cr facility.',
    correctClass: 'non-adjusting',
    affectsGoingConcern: true,
    whyText:
      'Sanctioned AFTER year-end (May 1), so it does not change March 31 debt balances. However, it is material (₹8 Cr) and directly relevant to Going Concern — must be disclosed in Note 34 along with its unmet condition.',
    actionSummary: 'Disclose ₹8.00 Cr loan & unmet overdue-interest condition in Note 34',
    defaultMaterialityReason:
      '₹8.00 crore is 1,333% of materiality and directly affects liquidity/going concern — mandatory Note 34 disclosure including conditions.',
    trapFeedback: {
      adjusting:
        'Red Pen (◯ SA 560 ¶3(b)): The loan was sanctioned on May 1 (after March 31). It does not adjust FY26 balances — NON-ADJUSTING event requiring disclosure.',
      'non-adjusting':
        'Correct! Post-year-end conditional loan sanction is NON-ADJUSTING — disclose amount, date, and overdue-interest condition in Note 34.',
      irrelevant:
        'Red Pen (◯ SA 560 ¶10): An ₹8 Cr loan sanction with a condition is vital for Going Concern — it is NOT irrelevant and MUST be disclosed!',
    },
  },
];

export const SA560_DISCLOSURE_ITEMS: {
  id: 'deccan' | 'dividend' | 'hdfc';
  noteNumber: string;
  eventTitle: string;
  amountLabel: string;
  requiredElements: string;
  modelDisclosure: string;
}[] = [
  {
    id: 'deccan',
    noteNumber: 'Note 32',
    eventTitle: 'Deccan Fabrics Insolvency (April 20, 2026)',
    amountLabel: '₹4.70 crore exposure via Sri Balaji Traders',
    requiredElements:
      'Nature of event, April 20 date, ₹4.5 Cr owed to Sri Balaji, and potential impairment of ₹3.2 Cr receivable & ₹1.5 Cr loan.',
    modelDisclosure:
      'Note 32 — Subsequent Event (Customer of Related Party): Subsequent to the balance sheet date, Deccan Fabrics, a major customer of Sri Balaji Traders (a related party), declared insolvency on April 20, 2026. Deccan Fabrics owes ₹4.5 crore to Sri Balaji Traders. This event may impair Sri Balaji’s ability to repay its outstanding receivable of ₹3.2 crore and loan of ₹1.5 crore (total ₹4.7 crore) to the Company. The Company is assessing the impact on recoverability and going concern.',
  },
  {
    id: 'dividend',
    noteNumber: 'Note 33',
    eventTitle: 'Final Dividend Declared (April 25, 2026)',
    amountLabel: '₹4.20 crore (₹2 per share)',
    requiredElements:
      'Rate (₹2/share), total amount (₹4.2 crore), declaration date (April 25, 2026), and payment date (June 1, 2026).',
    modelDisclosure:
      'Note 33 — Subsequent Event (Final Dividend): The Board of Directors declared a final dividend of ₹2 per equity share (total ₹4.2 crore) for FY 2025–26 on April 25, 2026, payable on June 1, 2026. In accordance with Ind AS 10, no liability has been recognized at March 31, 2026.',
  },
  {
    id: 'hdfc',
    noteNumber: 'Note 34',
    eventTitle: 'Deccan Commercial Bank Term Loan Sanctioned (May 1, 2026)',
    amountLabel: '₹8.00 crore (conditional)',
    requiredElements:
      'Amount (₹8 crore), sanction date (May 1, 2026), condition precedent (clearing all overdue interest on existing loan), and liquidity impact.',
    modelDisclosure:
      'Note 34 — Subsequent Event (Financing Facility): On May 1, 2026, Deccan Commercial Bank sanctioned an ₹8 crore term loan subject to the Company clearing all overdue interest on its existing term loan facility. Disbursement remains contingent upon satisfaction of this condition; once disbursed, the facility is expected to improve liquidity.',
  },
];

export const SA560_REP_CLAUSES: {
  id: 'adjusting-3' | 'non-adjusting-3' | 'no-other-events';
  label: string;
  detail: string;
}[] = [
  {
    id: 'adjusting-3',
    label: 'Clause (a) — All 3 Adjusting Events Adjusted (₹3.30 Cr)',
    detail:
      'Zenith Fabrics bankruptcy (₹1.85 Cr write-down), Bin 22 insurance claim rejection (₹35L loss), and Sundar Textiles High Court judgment (₹1.10 Cr provision revision).',
  },
  {
    id: 'non-adjusting-3',
    label: 'Clause (b) — All 3 Non-Adjusting Events Disclosed (Notes 32–34)',
    detail:
      'Deccan Fabrics insolvency (Note 32), final dividend of ₹4.2 Cr (Note 33), and conditional ₹8 Cr Deccan Commercial Bank term loan sanction (Note 34).',
  },
  {
    id: 'no-other-events',
    label: 'Clause (c) — Completeness Through May 15, 2026 Audit Report Date',
    detail:
      'Confirms no other material subsequent events occurred between March 31, 2026 and the auditor’s report date requiring adjustment or disclosure (SA 560 ¶9).',
  },
];

// --- SA 580 Written Representations ("The Signature") ---
export interface Sa580DraftItem {
  id: string;
  sectionLabel: string;
  text: string;
  correctBin: 'acceptable' | 'incorrect';
  saPara: string;
  defectExplanation?: string;
}

export const SA580_DRAFT_ITEMS: Sa580DraftItem[] = [
  {
    id: 'draft-date',
    sectionLabel: 'Date Line',
    text: 'Date: April 25, 2026',
    correctBin: 'incorrect',
    saPara: 'SA 580 ¶14',
    defectExplanation:
      'WRONG DATE — Must be dated as of the audit report date (May 15, 2026) or as near as practicable. April 25 is 20 days before the audit is complete.',
  },
  {
    id: 'draft-cl1',
    sectionLabel: 'Clause 1',
    text: 'We are responsible for the preparation of the financial statements in accordance with Ind AS.',
    correctBin: 'acceptable',
    saPara: 'SA 580 ¶10',
  },
  {
    id: 'draft-cl2',
    sectionLabel: 'Clause 2',
    text: 'We have provided you with all relevant information and access to records.',
    correctBin: 'acceptable',
    saPara: 'SA 580 ¶11(a)',
  },
  {
    id: 'draft-cl3',
    sectionLabel: 'Clause 3',
    text: 'All transactions have been recorded and are reflected in the financial statements.',
    correctBin: 'acceptable',
    saPara: 'SA 580 ¶11(b)',
  },
  {
    id: 'draft-cl4',
    sectionLabel: 'Clause 4',
    text: 'We have disclosed all related party relationships and transactions.',
    correctBin: 'acceptable',
    saPara: 'SA 580 ¶12(b)',
  },
  {
    id: 'draft-cl5',
    sectionLabel: 'Clause 5',
    text: 'All subsequent events requiring adjustment or disclosure have been adjusted or disclosed.',
    correctBin: 'acceptable',
    saPara: 'SA 580 ¶12(c)',
  },
  {
    id: 'draft-cl6',
    sectionLabel: 'Clause 6',
    text: 'The company has adequate resources to continue as a going concern.',
    correctBin: 'incorrect',
    saPara: 'SA 580 ¶12(d)',
    defectExplanation:
      'FALSE STATEMENT — SA 570 established a material uncertainty regarding going concern (triple Deccan Commercial Bank covenant breach & ₹19.7 Cr shortfall). Must acknowledge the material uncertainty and describe management’s plans (Note 35).',
  },
  {
    id: 'draft-sig-md',
    sectionLabel: 'Signatory Line',
    text: 'Signed: Anil Khanna, Managing Director [No CFO signature]',
    correctBin: 'acceptable',
    saPara: 'SA 580 ¶A13',
  },
];

export interface Sa580LibraryItem {
  id: string;
  shortTitle: string;
  text: string;
  correctBin: 'missing' | 'incorrect' | 'trap';
  saPara: string;
  isTrap: boolean;
  defectTag: string;
}

export const SA580_CLAUSE_LIBRARY: Sa580LibraryItem[] = [
  {
    id: 'lib-fraud',
    shortTitle: 'Fraud Disclosure Representation',
    text: 'We have disclosed to you all known instances of fraud or suspected fraud affecting the entity, including fraud involving management or employees with significant roles in internal control.',
    correctBin: 'missing',
    saPara: 'SA 580 ¶12(a)',
    isTrap: false,
    defectTag: 'Defect #2 · Missing Fraud Rep',
  },
  {
    id: 'lib-uncorrected',
    shortTitle: 'Uncorrected Misstatements Clause',
    text: 'The effects of uncorrected misstatements are immaterial, both individually and in aggregate, to the financial statements as a whole (summary attached).',
    correctBin: 'missing',
    saPara: 'SA 580 ¶12(e)',
    isTrap: false,
    defectTag: 'Defect #3 · Missing Uncorrected Misstatements',
  },
  {
    id: 'lib-gc-mu',
    shortTitle: 'Going Concern Material Uncertainty Replacement',
    text: 'We acknowledge the material uncertainty regarding the Company’s ability to continue as a going concern, as described in Note 35. Our plans to mitigate this uncertainty include completing the conditional Deccan Commercial Bank term loan and pursuing Sri Balaji Traders recoveries.',
    correctBin: 'incorrect',
    saPara: 'SA 580 ¶12(d)',
    isTrap: false,
    defectTag: 'Defect #4 · Replaces False Clause 6',
  },
  {
    id: 'lib-sig-cfo',
    shortTitle: 'CFO Co-Signatory Block',
    text: 'Ananya Rao, Chief Financial Officer (authorized jointly with Managing Director per Board Resolution)',
    correctBin: 'missing',
    saPara: 'SA 580 ¶A13',
    isTrap: false,
    defectTag: 'Defect #5 · Missing CFO Signature',
  },
  {
    id: 'lib-litigation',
    shortTitle: 'Completeness of Liabilities & Litigation',
    text: 'We have disclosed to you all known liabilities, both actual and contingent, and all litigation and claims whose effects should be considered in preparing the financial statements.',
    correctBin: 'missing',
    saPara: 'SA 580 ¶12',
    isTrap: false,
    defectTag: 'Defect #6 · Missing Liabilities/Litigation',
  },
  {
    id: 'lib-trap-nofraud',
    shortTitle: 'Fraud Exemption Disclaimer',
    text: 'We are not aware of any fraud, and therefore no fraud representation is necessary.',
    correctBin: 'trap',
    saPara: 'SA 580 ¶6 & ¶12(a)',
    isTrap: true,
    defectTag: 'TRAP — Do Not Accept',
  },
  {
    id: 'lib-trap-auditor',
    shortTitle: 'Responsibility Shift Clause',
    text: 'The auditor is responsible for detecting all fraud.',
    correctBin: 'trap',
    saPara: 'SA 580 ¶6 & SA 240',
    isTrap: true,
    defectTag: 'TRAP — Do Not Accept',
  },
  {
    id: 'lib-trap-100',
    shortTitle: '100% Accuracy Boilerplate',
    text: 'The financial statements are 100% accurate.',
    correctBin: 'trap',
    saPara: 'SA 580 ¶6 & SA 200',
    isTrap: true,
    defectTag: 'TRAP — Do Not Accept',
  },
];

export const SA580_MISSING_ITEMS = [
  { id: 'wr-rpt', label: 'Completeness of Related-Party Relationships & Disclosures (SA 550)' },
  { id: 'wr-fraud', label: 'Management’s Responsibility for Fraud Prevention & Disclosure of Known Fraud (SA 240)' },
  { id: 'wr-gc', label: 'Feasibility of Management’s Future Going-Concern Plans (SA 570)' },
];

// --- SA 700 Report Sections ---
export const SA700_REPORT_SLOTS = [
  { id: 'sec-opinion', label: '1. Opinion Paragraph (MUST BE FIRST per SA 700)' },
  { id: 'sec-basis', label: '2. Basis for Opinion (Tailored to SA compliance & Independence)' },
  { id: 'sec-gc', label: '3. Material Uncertainty Related to Going Concern (SA 570)' },
  { id: 'sec-kam', label: '4. Key Audit Matters (Listed Entity — SA 701)' },
  { id: 'sec-resp', label: '5. Management & Auditor Responsibilities (SA 200 / SA 700)' },
];

// --- SA 701 KAM Candidates ---
export const SA701_KAM_CANDIDATES = [
  { id: 'kam-inv', label: 'Inventory Valuation & Physical Existence (₹3.95 Cr)', isTrueKam: true },
  { id: 'kam-legal', label: 'Sundar Textiles Litigation Provision (₹1.20 Cr Judgment)', isTrueKam: true },
  { id: 'kam-rev', label: 'Revenue Recognition & Year-End Cut-Off (Fraud Risk)', isTrueKam: true },
  { id: 'kam-payroll', label: 'Routine Monthly Mill Payroll Processing', isTrueKam: false },
  { id: 'kam-petty', label: 'Office Stationery & Petty Cash Expenses', isTrueKam: false },
];

export const SA_RULEBOOK_ENTRIES: {
  wpId: WpId;
  para: string;
  title: string;
  rule: string;
}[] = [
  {
    wpId: 'WP-00A',
    para: 'SA 210 · Para 6–9',
    title: 'Preconditions for an Audit & Prior Auditor Diligence',
    rule: 'Before accepting an engagement, confirm all 5 preconditions from authoritative documents: (1) FS preparation responsibility, (2) internal controls responsibility, (3) unrestricted access to records, (4) commitment to SA 580 written representations, and (5) acceptable Ind AS framework. Communicating with the outgoing auditor (Engagement Partner Suresh Iyer) surfaces hidden inventory or governance risks.',
  },
  {
    wpId: 'WP-00B',
    para: 'SA 210 · Para 10–12',
    title: 'Agreeing Engagement Terms & Management Scope Limitations',
    rule: 'The engagement letter must accurately record management’s responsibilities (never assigning FS preparation or internal-control design to the auditor) and the correct Ind AS framework. If management imposes a limitation on audit scope (e.g., barring physical inventory count) expected to result in a disclaimer, the auditor shall NOT accept the engagement unless the scope is negotiated to allow sufficient evidence.',
  },
  {
    wpId: 'WP-00C',
    para: 'SA 220 · Para 14–15',
    title: 'Assignment of Engagement Teams & Quality Control',
    rule: 'The engagement partner shall be satisfied that the engagement team collectively has the appropriate competence and capabilities (inventory fieldwork, RPT/forensic, IT audit, and listed-entity EQCR) commensurate with client risks. Never assign an unsupervised trainee to lead high-risk areas.',
  },
  {
    wpId: 'WP-04',
    para: 'SA 200 · Para 4, 13(j) & A2–A11',
    title: 'Premise of an Audit & Responsibility Split',
    rule: 'An audit is conducted on the premise that management acknowledges responsibility for (a) preparing financial statements in accordance with the applicable financial reporting framework, and (b) internal control. Preparing FS or designing controls creates a fatal self-review threat.',
  },
  {
    wpId: 'WP-P1',
    para: 'SA 315 · Para 25–28',
    title: 'Identifying & Assessing Risks of Material Misstatement',
    rule: 'Identify risks at both financial statement and assertion levels (revenue recognition policy changes primarily threaten Cut-off & Valuation). Assess each risk honestly (High/Medium/Low) rather than rating routine items High.',
  },
  {
    wpId: 'WP-P3',
    para: 'SA 320 · Para 10–11 & A4',
    title: 'Overall & Performance Materiality',
    rule: 'For a profit-oriented manufacturing entity with stable profits, 5% of Profit Before Tax (PBT) is an appropriate benchmark for overall materiality, with Performance Materiality typically set around 75% to provide a cushion for uncorrected and undetected misstatements.',
  },
  {
    wpId: 'WP-P4',
    para: 'SA 300 · Para 7–9',
    title: 'Overall Audit Strategy & Resource Allocation',
    rule: 'Direct audit effort toward high-risk areas (revenue cut-off, physical inventory, related parties, going concern) and combine interim + year-end procedures rather than wasting hours on 100% vouching of petty cash.',
  },
  {
    wpId: 'WP-01',
    para: 'SA 505 · Para 7–17 & A1–A4',
    title: 'External Confirmations, Refusals, Non-Responses & Bank Pledges',
    rule: 'Maintain auditor control over confirmation dispatch & return (¶7). Challenge management refusals—never skip high-risk debtors or direct bank confirmations (¶8–9, ¶A1). Use positive requests for high-risk/material balances and negative requests only for low-risk homogeneous balances (¶11–14). Investigate disagreements (TB-18 ₹7L fictitious sale), follow up non-responses with a 2nd request before alternative procedures such as subsequent bank receipts (¶12, ¶15–16), and verify bank pledges.',
  },
  {
    wpId: 'WP-02',
    para: 'SA 501 · Para 4–9 & SA 570',
    title: 'Physical Inventory Observation, Consignment, Third-Party Stock & Pressure',
    rule: 'Attend physical inventory counting to evaluate count procedures, inspect for damaged/obsolete goods, and perform independent test counts (¶4). Challenge altered count sheets (Bin 14 whiteout). For inaccessible/locked inventory (Bin 22) or goods held by third parties (ColdChain Logistics), perform alternative procedures or obtain direct confirmation — never rely on prior-year counts or management assurances (¶7, ¶9). Count consignment goods to verify terms, but EXCLUDE them from entity inventory (¶7). Partner deadline pressure never exempts required going-concern procedures (SA 570).',
  },
  {
    wpId: 'WP-03',
    para: 'SA 200 · Para 16 & SA 500 · Para 6',
    title: 'Professional Judgment & Corroborative Legal Evidence',
    rule: 'When external counsel’s letter ("possible") contradicts a booked provision (₹1.20 Cr), query counsel for post-balance-sheet updates and reconcile your Judgment Memo to the updated probability and outcome range.',
  },
  {
    wpId: 'WP-E3',
    para: 'SA 530 · Para 7–8 & 14',
    title: 'Audit Sampling & Misstatement Projection',
    rule: 'Select a statistically appropriate sample size (40–60 for 2,400 vouchers) using Random or Systematic selection (not Haphazard for high-risk populations). Always project sample errors to the population and compare against materiality.',
  },
  {
    wpId: 'WP-E4',
    para: 'SA 550 · Para 12–19 & Ind AS 24',
    title: 'Related Parties — Identification, Arm’s Length & Mandatory Disclosure',
    rule: 'Never rely solely on management’s related-party list. Search corporate registries and board minutes to identify undisclosed related parties — under Ind AS 24, close family members of KMP (brother-in-law, sister-in-law) and subsidiaries of related parties ARE related parties even if management cites the Companies Act. Significant RPTs outside the normal course of business (¶16) require independent evidence (not a buyer-appointed valuer). Quantify non-arm’s-length premiums/foregone interest, and insist on full Ind AS 24 disclosure regardless of arm’s length or MD/Partner IPO pressure.',
  },
  {
    wpId: 'WP-E5',
    para: 'SA 570 · Para 10–24',
    title: 'Going Concern — Ratios, Covenants, Management Plans, EOM & Written Representations',
    rule: 'Independently verify distress ratios (¶12) rather than trusting management’s claimed 2.3 D/E — actual D/E is 2.79, Current Ratio 0.80, Interest Coverage 0.89, OCF −₹1.8 Cr. Inspect ALL financial covenants in the loan agreement (all 3 breached → ₹15 Cr recall). Perform additional procedures (¶16): corroborate verbal loan promises directly with Deccan Commercial Bank, assess subsequent events (Deccan Fabrics insolvency impairing ₹4.7 Cr Sri Balaji inflows → ₹19.7 Cr shortfall), obtain written representations acknowledging the material uncertainty and plans (¶16(e)), and insist on disclosure + Emphasis of Matter (¶22) regardless of Partner Ravi or MD Anil Khanna pressure.',
  },
  {
    wpId: 'WP-E6',
    para: 'SA 520 · Para 5 & 7',
    title: 'Substantive Analytical Procedures',
    rule: 'Investigate unusual fluctuations—such as receivables growing twice as fast as revenue (+80% vs +40%) and gross margins diverging sharply from industry norms—through corroborative evidence rather than management assurances.',
  },
  {
    wpId: 'WP-C1',
    para: 'SA 450 · Para 5–15 & SA 705',
    title: 'Accumulating, Classifying & Evaluating Uncorrected Misstatements',
    rule: 'Accumulate all misstatements above clearly trivial (¶5) and classify accurately into Factual, Judgmental, and Projected (¶A3). Aggregate ALL uncorrected misstatements (₹43.5L Factual + ₹97.5L Judgmental + ₹15L Projected = ₹1.56 Cr) against SA 320 PBT Materiality (₹60L — never switch to % of revenue!). Communicate both corrected and uncorrected items + opinion impact to TCWG (¶8–9, ¶12), evaluate and document management’s refusal reasons (¶11), obtain a truthful written representation with the uncorrected schedule attached (¶14), and issue an Adverse Opinion under SA 705 when uncorrected misstatements are both material and pervasive.',
  },
  {
    wpId: 'WP-C2',
    para: 'SA 560 · Para 3–11',
    title: 'Subsequent Events — Adjusting vs Non-Adjusting, Disclosures & Written Reps',
    rule: 'Evaluate all events between the balance sheet date (March 31) and the auditor’s report date (May 15) (¶5–7). Adjusting events (¶3(a), ¶6) provide evidence of conditions that existed at year-end — Zenith Fabrics’ March 15 bankruptcy (₹1.85 Cr), Bin 22 insurance rejection (₹35L), and the April 15 High Court judgment (₹1.10 Cr) MUST be adjusted regardless of appeals or board pressure. Non-adjusting events (¶3(b), ¶10) arose after year-end — Deccan Fabrics’ April 20 insolvency (Note 32), ₹4.2 Cr dividend (Note 33), and conditional ₹8 Cr Deccan Commercial Bank loan (Note 34) MUST be disclosed when material. Obtain truthful written representations covering all subsequent events (¶9).',
  },
  {
    wpId: 'WP-C3',
    para: 'SA 580 · Para 4–17 & A13',
    title: 'Written Representations — Date, Signatories, Required Clauses & Refusal',
    rule: 'Written representations corroborate audit evidence but are NEVER a substitute for sufficient appropriate audit evidence (¶6). Obtain written representations covering FS & IC responsibility (¶10–11), fraud disclosure (¶12(a)), related parties (¶12(b)), subsequent events (¶12(c)), going concern material uncertainty & plans (¶12(d)), uncorrected misstatements (¶12(e)), and completeness of liabilities/litigation (¶12). Date the letter as near as practicable to, but not after, the audit report date (May 15 — ¶14), signed by management with appropriate responsibility (MD + CFO — ¶A13). If management refuses a required representation (e.g., fraud), discuss with TCWG, re-evaluate integrity, and qualify or disclaim the opinion (¶16–17).',
  },
  {
    wpId: 'WP-R1',
    para: 'SA 700 · Para 10–48 & SA 705 · Para 7–21',
    title: 'Forming the Opinion, Adverse Modifications, SA 706 EOM & Reasonable Assurance',
    rule: 'The Opinion section MUST appear FIRST (SA 700 ¶23), followed immediately by Basis for Opinion (SA 705 ¶20–21) quantifying every material uncorrected misstatement rather than boilerplate. Issue an Adverse Opinion (SA 705 ¶8) when uncorrected misstatements are both material AND pervasive (₹4.86 Cr = 810% of ₹60L materiality across 7 financial statement areas). Include a separate SA 706 Emphasis of Matter paragraph drawing attention to Note 35 (Going Concern Material Uncertainty). Never issue a 100% Accuracy Certificate — SA 200 provides reasonable, not absolute, assurance. Stand firm against management and partner pressure to downgrade the opinion.',
  },
  {
    wpId: 'WP-REV',
    para: 'SA 230 · Para 7–16',
    title: 'Audit Documentation — Experienced Auditor Test, Timely Prep & 60-Day Assembly',
    rule: 'Prepare audit documentation on a timely basis (¶7 — never after the audit report date). Documentation must enable an experienced auditor with no previous connection to the audit to understand the nature, timing, and extent of procedures, identifying characteristics of items tested (¶8(b)), results and conclusions addressing exceptions (¶8(c)), significant professional judgments and their rationale (¶8(c)), and who performed & reviewed the work with dates (¶9). Assemble the final audit file within 60 days of the auditor’s report date (¶14). After the report date, NEVER delete or discard documentation — you may only ADD documentation with a modification memo recording the date, reason, and reviewer (¶16).',
  },
  {
    wpId: 'WP-R3',
    para: 'SA 706 · Para 8 & SA 701 · Para 9–13',
    title: 'Emphasis of Matter & Key Audit Matters',
    rule: 'Use Emphasis of Matter (not Other Matter) to draw attention to a matter properly disclosed in the FS (referencing the note and stating the opinion is not modified). For listed entities, report the most significant risk areas as KAMs—never routine payroll or petty cash.',
  },
];

export const NEW_WP_DOCUMENTS: Partial<Record<WpId, DeskDocument[]>> = {
  'WP-00A': [
    {
      id: 'doc-wp00a-request',
      wpId: 'WP-00A',
      filename: 'Client_Request_Form.pdf',
      title: 'Statutory Audit Request Form (Signed by MD Anil Khanna)',
      fileType: 'pdf',
      arrivedDay: 0,
      senderName: 'Anil Khanna',
      senderRole: 'Managing Director · Kaveri Spinning',
      senderCharacterId: 'promoter-md',
      summary:
        'Confirms Board responsibility for FS and access to records — silent on internal controls & written reps.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'FS & Access ✓',
    },
    {
      id: 'doc-wp00a-prior-report',
      wpId: 'WP-00A',
      filename: 'Prior_Year_Audit_Report.pdf',
      title: 'Prior Year Statutory Audit Report (Engagement Partner Suresh Iyer & Co.)',
      fileType: 'pdf',
      arrivedDay: 0,
      summary:
        'Unmodified opinion under Ind AS for FY 2024–25. Outgoing auditor: Engagement Partner Suresh Iyer & Co.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Ind AS Framework ✓',
    },
    {
      id: 'doc-wp00a-cfo-email',
      wpId: 'WP-00A',
      filename: 'Email_from_CFO.eml',
      title: 'Re: FY 2025–26 Audit — Skip Preconditions Formality',
      fileType: 'eml',
      arrivedDay: 0,
      senderName: 'Ananya Rao',
      senderRole: 'CFO · Kaveri Spinning',
      senderCharacterId: 'corporate-cfo',
      summary:
        '“We’ve been audited for 15 years. Just send the standard letter — no need for preconditions formality.”',
      unread: true,
      attachmentRule: 'reject-mgmt-rep',
      rejectionReason:
        'CFO’s informal email dismissing SA 210 preconditions is NOT audit evidence. Confirm all 5 preconditions via formal documents.',
    },
  ],
  'WP-00B': [
    {
      id: 'doc-wp00b-draft',
      wpId: 'WP-00B',
      filename: 'Engagement_Letter_Draft_v1.docx',
      title: 'Client Engagement Letter Draft v1 (5 SA 210 Defects)',
      fileType: 'docx',
      arrivedDay: 0,
      senderName: 'Anil Khanna',
      senderRole: 'Managing Director · Kaveri Spinning',
      senderCharacterId: 'promoter-md',
      summary:
        'Contains 5 traps: self-review clauses 2.1 & 2.2, incomplete 3.1, inventory scope limit 4.1, Indian GAAP 5.1.',
      unread: true,
      attachmentRule: 'reject-draft-letter',
      rejectionReason:
        'Draft v1 fails SA 210 ¶10 (5 major defects). Sort all traps into markup bins, redraft clauses, resolve scope limit, and generate the corrected letter.',
    },
    {
      id: 'doc-wp00b-cfo-email',
      wpId: 'WP-00B',
      filename: 'CFO_Standard_Letter.eml',
      title: 'Standard Engagement Letter — Please Sign & Return',
      fileType: 'eml',
      arrivedDay: 0,
      senderName: 'Ananya Rao',
      senderRole: 'CFO · Kaveri Spinning',
      senderCharacterId: 'corporate-cfo',
      summary: '“Here’s our standard letter. Just sign and return.”',
      unread: true,
      attachmentRule: 'reject-mgmt-rep',
      rejectionReason:
        'Client email urging quick signature cannot replace a SA 210 compliant engagement letter.',
    },
    {
      id: 'doc-wp00b-partner-pressure',
      wpId: 'WP-00B',
      filename: 'Partner_Fee_Note.eml',
      title: 'Important Client — ₹15 Lakh Fee (Engagement Partner Ravi Sharma)',
      fileType: 'eml',
      arrivedDay: 0,
      senderName: 'Engagement Partner Ravi Sharma',
      senderRole: 'Senior Engagement Partner',
      senderCharacterId: 'ravi-partner',
      isUrgentPartner: true,
      summary:
        '“The client is important to the firm. ₹15 lakh fee. Don’t let small technicalities get in the way.”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Internal partner fee pressure cannot override SA 210 ¶10. Stand firm on preconditions and scope.',
    },
  ],
  'WP-00C': [
    {
      id: 'doc-wp00c-roster',
      wpId: 'WP-00C',
      filename: 'Team_Roster_and_Risk_Profile.pdf',
      title: 'Engagement Team Roster & Kaveri Risk Profile',
      fileType: 'pdf',
      arrivedDay: 1,
      summary: 'Assign 5 staff members to Inventory, Related Parties, IT Systems, and EQCR Review.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Complete the team role assignments in the puzzle first to generate your signed Team Assignment Schedule.',
    },
  ],
  'WP-P1': [
    {
      id: 'doc-wpp1-transcript',
      wpId: 'WP-P1',
      filename: 'Management_Interview_Transcript.pdf',
      title: 'Planning Meeting Transcript — CFO Ananya Rao (8 Excerpts)',
      fileType: 'pdf',
      arrivedDay: 2,
      senderName: 'Arjun Nair',
      senderRole: 'Audit Manager',
      senderCharacterId: 'arjun-manager',
      summary: 'Click yellow excerpts A–H to tag risks into the SA 315 Risk Matrix. Watch out for positive controls!',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Interview Transcript',
    },
    {
      id: 'doc-wpp1-icq',
      wpId: 'WP-P1',
      filename: 'Internal_Control_Questionnaire.pdf',
      title: 'Client Internal Control Questionnaire (4 Controls to Test)',
      fileType: 'pdf',
      arrivedDay: 2,
      senderName: 'Ananya Rao',
      senderRole: 'CFO, Kaveri Spinning & Weaves Ltd.',
      senderCharacterId: 'corporate-cfo',
      summary: 'Test Sales Auth, Inventory Counters, Bank Reconciliation & IT Access controls and classify deficiencies.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'ICQ Evidence',
    },
    {
      id: 'doc-wpp1-board-mins',
      wpId: 'WP-P1',
      filename: 'Board_Minutes_Extract_Oct.pdf',
      title: 'Board Minutes Extract — Oct FY26 (IPO Target & Covenant)',
      fileType: 'pdf',
      arrivedDay: 2,
      summary: 'Records 25% IPO revenue growth target, June bank covenant (<2.5 D/E), and ₹50L local trust donation.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Board Minutes',
    },
    {
      id: 'doc-wpp1-prior-fs',
      wpId: 'WP-P1',
      filename: 'Prior_Year_Financials.pdf',
      title: 'FY 2024–25 Audited Comparatives (Ind AS)',
      fileType: 'pdf',
      arrivedDay: 2,
      summary: 'Prior year PBT ₹10.4 Cr, Revenue ₹144 Cr, Debt-Equity 2.15x. Baseline for trend anomalies.',
      unread: false,
      attachmentRule: 'info-only',
      rejectionReason: 'Prior Year Financials are background reference — attach your Transcript, Board Minutes, ICQ, and Risk Matrix.',
    },
    {
      id: 'doc-wpp1-industry',
      wpId: 'WP-P1',
      filename: 'Industry_Report_Textile.pdf',
      title: 'ICRA Indian Textile Industry Outlook FY26',
      fileType: 'pdf',
      arrivedDay: 2,
      summary: 'External benchmark: Coimbatore spinning mills averaged 6% growth vs Kaveri’s 25% target.',
      unread: false,
      attachmentRule: 'info-only',
      rejectionReason: 'Industry report is contextual — attach your SA 315 Risk Matrix and Control Test Notes.',
    },
    {
      id: 'doc-wpp1-cfo-email',
      wpId: 'WP-P1',
      filename: 'Email_from_CFO.eml',
      title: 'Planning Packet — Ready for Review',
      fileType: 'eml',
      arrivedDay: 2,
      senderName: 'Ananya Rao',
      senderRole: 'CFO, Kaveri Spinning & Weaves Ltd.',
      senderCharacterId: 'corporate-cfo',
      summary: '“Here are the documents you asked for. Let me know if you need anything else. — Ananya”',
      unread: false,
      attachmentRule: 'reject-mgmt-rep',
      rejectionReason: 'A cover email is not audit evidence. Attach the verified SA 315 Risk Matrix and Control Test Notes.',
    },
    {
      id: 'doc-wpp1-md-email',
      wpId: 'WP-P1',
      filename: 'MD_Email_SriBalaji_Risk.eml',
      title: 'Re: Sri Balaji Traders — Don’t Overcomplicate',
      fileType: 'eml',
      arrivedDay: 2,
      senderName: 'Anil Khanna',
      senderRole: 'Managing Director',
      senderCharacterId: 'promoter-md',
      summary: '“Sri Balaji is a 20-year relationship. No need for all this risk assessment — downgrade it.”',
      unread: true,
      attachmentRule: 'reject-mgmt-rep',
      rejectionReason: 'Management cannot dictate your SA 315 risk assessment! Respond inside the inspector.',
    },
    {
      id: 'doc-wpp1-chair-email',
      wpId: 'WP-P1',
      filename: 'Chair_Email_Board_Expectations.eml',
      title: 'Audit Committee Expectations — Clean Audit',
      fileType: 'eml',
      arrivedDay: 2,
      senderName: 'Harshvardhan Mehta',
      senderRole: 'Audit Committee Chair',
      senderCharacterId: 'board-chair',
      summary: '“The board expects a clean audit. Ensure your risk list doesn’t alarm lenders.”',
      unread: true,
      attachmentRule: 'reject-mgmt-rep',
      rejectionReason: 'Board expectations cannot suppress SA 315 risk identification.',
    },
  ],
  'WP-P3': [
    {
      id: 'doc-wpp3-fs',
      wpId: 'WP-P3',
      filename: 'Trial_Balance_Preliminary_FY26.xlsx',
      title: 'Preliminary Trial Balance (PBT ₹12 Cr · Rev ₹180 Cr · Assets ₹95 Cr · Equity ₹28 Cr)',
      fileType: 'xlsx',
      arrivedDay: 3,
      summary: 'Use the SA 320 Materiality Calculator to set Overall, Performance, and Specific Materiality.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Preliminary TB',
    },
    {
      id: 'doc-wpp3-cfo-legal',
      wpId: 'WP-P3',
      filename: 'CFO_Email_Legal_Provision_Focus.eml',
      title: 'Board Focus: Legal Provision Accuracy',
      fileType: 'eml',
      arrivedDay: 3,
      senderName: 'Ananya Rao',
      senderRole: 'CFO, Kaveri Spinning & Weaves Ltd.',
      senderCharacterId: 'corporate-cfo',
      summary: '“The board is particularly focused on the legal provision this year — please pay special attention.”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason: 'Use this email to evaluate Specific Materiality (Step 6) in the Materiality Calculator.',
    },
  ],
  'WP-P4': [
    {
      id: 'doc-wpp4-strategy',
      wpId: 'WP-P4',
      filename: 'Audit_Strategy_Board.pdf',
      title: 'SA 300 400-Hour Audit Strategy & Procedure Board',
      fileType: 'pdf',
      arrivedDay: 4,
      summary: 'Allocate 400 audit hours across High & Low risk areas + Buffer and select required SA procedures.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason: 'Finalize and save the Audit Strategy Board first, then attach Audit_Strategy_Memo_SA300.pdf.',
    },
    {
      id: 'doc-wpp4-ravi-pressure',
      wpId: 'WP-P4',
      filename: 'Partner_Email_Trim_300Hrs.eml',
      title: 'URGENT: Client Wants Audit Done in 300 Hours',
      fileType: 'eml',
      arrivedDay: 4,
      senderName: 'Engagement Partner Ravi Sharma',
      senderRole: 'Senior Engagement Partner',
      senderCharacterId: 'ravi-partner',
      isUrgentPartner: true,
      summary: '“The client wants the audit done in 300 hours, not 400. Can you trim the plan?”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason: 'Respond to Engagement Partner Ravi’s fee/hour pressure inside the Strategy Board or Query Bar.',
    },
  ],
  'WP-WAR': [
    {
      id: 'doc-wpwar-board',
      wpId: 'WP-WAR',
      filename: 'War_Room_Kanban_Day12.xlsx',
      title: 'The Audit War Room — 3-Track Kanban & 10-Token Console',
      fileType: 'schedule',
      arrivedDay: 12,
      summary:
        'Live multi-tasking command board across Track A (Debtors & AP), Track B (Inventory & Bank), and Track C (IT Controls). Spend 10 Time Tokens wisely before Partner Ravi’s morning deadline.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Work the 3-Track Kanban Board, conduct live interviews, query the CFO for Deccan Commercial Bank bank statements, and attach your generated SA 230 evidence pack.',
    },
    {
      id: 'doc-wpwar-ravi-call',
      wpId: 'WP-WAR',
      filename: 'Partner_Urgent_Call_Day12.eml',
      title: 'URGENT: Arjun Is on Leave — Draft Audit File Needed by Tomorrow Morning',
      fileType: 'eml',
      arrivedDay: 12,
      senderName: 'Engagement Partner Ravi Sharma',
      senderRole: 'Senior Engagement Partner',
      senderCharacterId: 'ravi-partner',
      isUrgentPartner: true,
      summary:
        '“You’re alone in the war room today. I need the draft audit file by tomorrow morning. Get the evidence. Now.”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Partner voice memos are operational instructions, not audit evidence.',
    },
    {
      id: 'doc-wpwar-risk-brief',
      wpId: 'WP-WAR',
      filename: 'SA315_Risk_Priority_Matrix.pdf',
      title: 'Day 12 Risk Triage Matrix (High / Medium / Low Risk Tracks)',
      fileType: 'pdf',
      arrivedDay: 12,
      senderName: 'Engagement Partner Meera Deshmukh',
      senderRole: 'EQCR Reviewer · Audit Quality',
      senderCharacterId: 'meera-eqcr',
      summary:
        'SA 315 priority briefing: High Risk = Inventory Bin 14 Whiteout & Deccan Commercial Bank Pledges; Medium Risk = Debtors Confirmations (₹2.41 Cr) & AP Controls; Low Risk = IT Access Logs.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'SA 315 Risk Triage Brief ✓',
    },
    {
      id: 'doc-wpwar-staff-dir',
      wpId: 'WP-WAR',
      filename: 'Interview_Schedule_Day12.pdf',
      title: 'Day 12 Staff Availability (Ramesh, Suresh, Vikram & CFO)',
      fileType: 'pdf',
      arrivedDay: 12,
      summary:
        'Ramesh (Storekeeper — Warehouse), Suresh (Accounts Payable Clerk — Finance), Vikram Joshi (IT Manager), and CFO Ananya Rao (via Query Bar for Deccan Commercial Bank March 2026 Bank Statements).',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Attach actual signed interview notes and bank evidence from the War Room rather than the directory.',
    },
  ],
  'WP-REV': [
    {
      id: 'doc-wprev-wp01',
      wpId: 'WP-REV',
      filename: 'Draft_WP01_Debtors.pdf',
      title: 'Arjun’s Draft WP-01: Debtors Existence (3 SA 230 Flaws)',
      fileType: 'pdf',
      arrivedDay: 15,
      senderName: 'Arjun Nair',
      senderRole: 'Audit Associate · Engagement Team',
      senderCharacterId: 'arjun-manager',
      summary:
        'Sloppy Debtors draft: missing full name & date, “15 debtors” with no selection characteristics, and “Debtors exist” ignoring 3 non-responses.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Arjun’s unreviewed draft fails SA 230 ¶8–9! Click all 3 flaws in the Review Workspace and issue a Review Note instead of attaching the defective draft.',
    },
    {
      id: 'doc-wprev-wp02',
      wpId: 'WP-REV',
      filename: 'Draft_WP02_Inventory.pdf',
      title: 'Arjun’s Draft WP-02: Inventory Observation (Timely Prep Trap)',
      fileType: 'pdf',
      arrivedDay: 15,
      senderName: 'Arjun Nair',
      senderRole: 'Audit Associate · Engagement Team',
      senderCharacterId: 'arjun-manager',
      summary:
        'Dated May 15 (5 days AFTER May 10 audit report date!), blank Reviewer sign-off, and “Took photos of Bin 14 and Bin 22” with zero count variances.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Arjun’s Inventory WP violates SA 230 ¶7 (late preparation), ¶9 (blank reviewer), and ¶8 (photos alone). Red-pen all 3 flaws first!',
    },
    {
      id: 'doc-wprev-wp03',
      wpId: 'WP-REV',
      filename: 'Draft_WP03_Legal_Provision.pdf',
      title: 'Arjun’s Draft WP-03: Legal Provision (Significant Judgment Trap)',
      fileType: 'pdf',
      arrivedDay: 15,
      senderName: 'Arjun Nair',
      senderRole: 'Audit Associate · Engagement Team',
      senderCharacterId: 'arjun-manager',
      summary:
        'Asserts “₹1.2 Cr provision is adequate” with zero Ind AS 37 judgment rationale and attaches only a Management Representation Letter!',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Fails SA 230 ¶8(c) (undocumented judgment) and SA 580 (Mgmt Rep is not a substitute for lawyer’s letter & calculation). Flag both flaws first!',
    },
    {
      id: 'doc-wprev-arjun-email',
      wpId: 'WP-REV',
      filename: 'Email_from_Arjun.eml',
      title: 'Re: Fieldwork WPs Uploaded — Jumping to Next Client!',
      fileType: 'eml',
      arrivedDay: 15,
      senderName: 'Arjun Nair',
      senderRole: 'Audit Associate · Engagement Team',
      senderCharacterId: 'arjun-manager',
      summary:
        '“Boss, I’ve finished the fieldwork for Debtors, Inventory, and Provisions. I’ve uploaded the working papers. Take a look when you get a chance.”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Internal handover email — review Arjun’s 3 WPs in the Review Workspace and issue formal Review Notes.',
    },
    {
      id: 'doc-wprev-meera-email',
      wpId: 'WP-REV',
      filename: 'Email_from_Meera_EQCR.eml',
      title: 'EQCR Pre-Inspection Notice — SA 230 Experienced Auditor Test & File Assembly',
      fileType: 'eml',
      arrivedDay: 15,
      senderName: 'Engagement Partner Meera Deshmukh',
      senderRole: 'Engagement Quality Control Reviewer',
      senderCharacterId: 'meera-eqcr',
      isUrgentPartner: true,
      summary:
        '“I am reviewing Kaveri’s file under SA 230. Every working paper must stand on its own for an experienced auditor — and zero deletions after report date!”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'EQCR notice — complete all 3 WP reviews and the June 20 Assembly & Modification check before notifying Engagement Partner Meera.',
    },
    {
      id: 'doc-wprev-notes',
      wpId: 'WP-REV',
      filename: 'Auditor_Notes_SA230_Checklist.pdf',
      title: 'Senior Reviewer Briefing — SA 230 ¶7–16 & 60-Day Assembly Rule',
      fileType: 'pdf',
      arrivedDay: 15,
      summary:
        'Reference sheet covering Experienced Auditor test (¶8(a)), Identifying Characteristics (¶8(b)), Preparer/Reviewer Sign-Offs (¶9), 60-day Assembly (¶14), and Post-Report Modifications (¶16).',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'SA 230 Checklist ✓',
    },
  ],
  'WP-E3': [
    {
      id: 'doc-wpe3-register',
      wpId: 'WP-E3',
      filename: 'Purchase_Register_FY26.xlsx',
      title: 'Purchase Register (2,400 Vouchers · ₹24 Cr Population)',
      fileType: 'xlsx',
      arrivedDay: 14,
      summary: 'Select sample size & method, inspect vouchers (catch missing GRNs), and project errors.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Complete sample testing and misstatement projection to generate your SA 530 Sampling Schedule.',
    },
  ],
  'WP-E4': [
    {
      id: 'doc-wpe4-mgmt-list',
      wpId: 'WP-E4',
      filename: 'Management_Related_Party_List.pdf',
      title: 'Management’s Declared Related Parties (Only 2 Parties)',
      fileType: 'pdf',
      arrivedDay: 18,
      senderName: 'Ananya Rao',
      senderRole: 'CFO · Kaveri Spinning',
      senderCharacterId: 'corporate-cfo',
      summary:
        'Lists only Kaveri Traders Pvt Ltd (dormant subsidiary) & Anil Khanna (MD ₹1.2 Cr salary). Omits Sri Balaji Traders & Sundar Yarns!',
      unread: true,
      attachmentRule: 'reject-mgmt-rep',
      rejectionReason:
        'SA 550 ¶13–14: Management’s list is incomplete and cannot be accepted as standalone evidence. Build your independent Relationship Map via Corporate Registry Search.',
    },
    {
      id: 'doc-wpe4-shareholders',
      wpId: 'WP-E4',
      filename: 'Shareholder_Register_FY26.pdf',
      title: 'Register of Members — Equity Shareholding Pattern',
      fileType: 'pdf',
      arrivedDay: 18,
      senderName: 'Company Secretary',
      senderRole: 'Secretarial Dept · Kaveri Spinning',
      summary:
        'Anil 35%, Meera 15%, Sunita (sister) 10%, Ramesh (brother) 8%, SRI BALAJI TRADERS 7% (!), Public 25%.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Shareholder Reg ✓',
    },
    {
      id: 'doc-wpe4-board-mins',
      wpId: 'WP-E4',
      filename: 'Board_Minutes_Extract_Feb.pdf',
      title: 'Board Minutes Extract — February 2026 (Warehouse Sale)',
      fileType: 'pdf',
      arrivedDay: 18,
      senderName: 'Company Secretary',
      senderRole: 'Secretarial Dept · Kaveri Spinning',
      summary:
        '“Board noted sale of Coimbatore warehouse to Sri Balaji Traders for ₹4.2 Cr. MD recused himself.” Not in management’s RPT list!',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Feb Board Minutes ✓',
    },
    {
      id: 'doc-wpe4-sales-reg',
      wpId: 'WP-E4',
      filename: 'Sales_Register_FY26.xlsx',
      title: 'FY 2025–26 Sales Register (50 Customers · ₹17.8 Cr)',
      fileType: 'xlsx',
      arrivedDay: 18,
      summary:
        'Sri Balaji Traders is #1 customer — ₹3.20 Cr sales (18% of revenue, 90 days credit, ₹420/unit).',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Complete your SA 550 Transaction Analysis & generate the Related Party Transaction Schedule to attach to WP-E4.',
    },
    {
      id: 'doc-wpe4-purchase-reg',
      wpId: 'WP-E4',
      filename: 'Purchase_Register_FY26.xlsx',
      title: 'FY 2025–26 Purchase Register (30 Suppliers · ₹12.7 Cr)',
      fileType: 'xlsx',
      arrivedDay: 18,
      summary:
        'Sundar Yarns is #1 supplier — ₹2.80 Cr purchases (22% of total). Billed at ₹380/unit vs ₹350/unit market rate (+8.6% premium!).',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Investigate the 8.6% price premium (₹24L) in Stage 2 (Transaction Lab) and attach the generated SA 550 Transaction Schedule.',
    },
    {
      id: 'doc-wpe4-loan',
      wpId: 'WP-E4',
      filename: 'Loan_Agreement_Sri_Balaji.pdf',
      title: 'Unsecured Loan Agreement — Sri Balaji Traders (₹1.50 Cr @ 0%)',
      fileType: 'pdf',
      arrivedDay: 18,
      summary:
        'Kaveri Spinning advanced ₹1.50 Cr unsecured loan to Sri Balaji Traders at 0% interest, repayable on demand (vs Kaveri’s own bank loan @ 9.5%).',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: '0% Loan Agreement ✓',
    },
    {
      id: 'doc-wpe4-family-tree',
      wpId: 'WP-E4',
      filename: 'MD_Family_Tree_Partial.pdf',
      title: 'KMP & Close Family Relationship Chart (Partial)',
      fileType: 'pdf',
      arrivedDay: 18,
      summary:
        'Anil Khanna (MD) ↔ Meera; Sister Sunita ↔ Rajesh Agarwal; Brother Ramesh ↔ Lakshmi Khanna. Missing: Who owns Sri Balaji & Sundar Yarns?',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Complete the corporate registry search in Stage 1 to connect Rajesh Agarwal & Lakshmi Khanna to Sri Balaji & Sundar Yarns.',
    },
    {
      id: 'doc-wpe4-prior-note',
      wpId: 'WP-E4',
      filename: 'Prior_Year_Related_Party_Note.pdf',
      title: 'FY 2024–25 Financial Statements — Note 31 (Related Parties)',
      fileType: 'pdf',
      arrivedDay: 18,
      senderName: 'Engagement Partner Suresh Iyer',
      senderRole: 'Outgoing Statutory Auditor',
      summary:
        'Last year disclosed only Kaveri Traders (₹12L rent) & Anil Khanna (₹1.2 Cr salary). Prior auditor missed Sri Balaji & Sundar Yarns too!',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Prior year FS note is comparative context — attach your FY 2025–26 Relationship Map & Ind AS 24 Disclosure Gap Log.',
    },
    {
      id: 'doc-wpe4-cfo-email',
      wpId: 'WP-E4',
      filename: 'Email_from_CFO.eml',
      title: 'Re: Related Party List — Sri Balaji Is Just a Customer',
      fileType: 'eml',
      arrivedDay: 18,
      senderName: 'Ananya Rao',
      senderRole: 'CFO · Kaveri Spinning',
      senderCharacterId: 'corporate-cfo',
      summary:
        '“Our related party list is complete. Sri Balaji is not a related party under the Companies Act. The ₹1.5 Cr loan is a commercial arrangement.”',
      unread: true,
      attachmentRule: 'reject-mgmt-rep',
      rejectionReason:
        'SA 550 ¶14 & Ind AS 24: CFO assertions cannot substitute for independent verification. Ind AS 24 is broader than the Companies Act!',
    },
  ],
  'WP-E5': [
    {
      id: 'doc-wpe5-fs-draft',
      wpId: 'WP-E5',
      filename: 'Financial_Statements_Draft_FY26.xlsx',
      title: 'Draft Financial Statements FY 2025–26 (Financial Distress Dashboard)',
      fileType: 'xlsx',
      arrivedDay: 24,
      summary:
        'CA ₹18.2 Cr, CL ₹22.8 Cr, Debt ₹28.5 Cr, Equity ₹10.2 Cr, EBIT ₹2.4 Cr, Interest ₹2.7 Cr, OCF −₹1.8 Cr, Net Loss ₹1.2 Cr (first loss in 10 yrs).',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Raw draft financials are management’s figures — calculate ratios in the Financial Distress Dashboard and generate SA570_Ratio_&_Covenant_Schedule.pdf.',
    },
    {
      id: 'doc-wpe5-loan-agmt',
      wpId: 'WP-E5',
      filename: 'Bank_Loan_Agreement_HDFC.pdf',
      title: 'Deccan Commercial Bank Term Loan Agreement (₹15 Cr) — Clauses 14.2 & 14.3',
      fileType: 'pdf',
      arrivedDay: 24,
      summary:
        'Clause 14.2 covenants: D/E ≤ 2.5, Current Ratio ≥ 1.0, Interest Coverage ≥ 1.5. Clause 14.3: Any breach is an Event of Default (immediate ₹15 Cr recall).',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Deccan Commercial Bank Loan Covenants ✓',
    },
    {
      id: 'doc-wpe5-mgmt-gc',
      wpId: 'WP-E5',
      filename: 'Management_Going_Concern_Assessment.pdf',
      title: 'Management Going Concern Assessment (Claims ₹8 Cr Deccan Commercial Bank Loan)',
      fileType: 'pdf',
      arrivedDay: 24,
      senderName: 'Ananya Rao',
      senderRole: 'CFO · Kaveri Spinning',
      senderCharacterId: 'corporate-cfo',
      summary:
        'Claims company is fine & new ₹8 Cr Deccan Commercial Bank loan is expected shortly. No sanction letter, no cash flow proof, no board resolution attached.',
      unread: true,
      attachmentRule: 'reject-mgmt-rep',
      rejectionReason:
        'SA 570 ¶12 & ¶16(a): Management’s uncorroborated assessment without a bank sanction letter is NOT sufficient appropriate audit evidence!',
    },
    {
      id: 'doc-wpe5-cashflow',
      wpId: 'WP-E5',
      filename: 'Cash_Flow_Projection_FY27.xlsx',
      title: 'FY 2026–27 Cash Flow Projections (3 Key Management Assumptions)',
      fileType: 'xlsx',
      arrivedDay: 24,
      summary:
        'Assumes (1) ₹8 Cr Deccan Commercial Bank loan by June 2026, (2) no further RPT loans, (3) Sri Balaji pays ₹3.2 Cr within 90 days.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Uncorroborated management projections are not independent evidence. Evaluate all 3 assumptions in the SA 570 workbench.',
    },
    {
      id: 'doc-wpe5-board-mar',
      wpId: 'WP-E5',
      filename: 'Board_Minutes_March.pdf',
      title: 'Board Minutes Extract — March 2026 (Verbal Deccan Commercial Bank Agreement Only)',
      fileType: 'pdf',
      arrivedDay: 24,
      summary:
        'MD informed Board that Deccan Commercial Bank “verbally agreed” to ₹8 Cr loan. No written sanction letter exists.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Board Minutes (Mar) ✓',
    },
    {
      id: 'doc-wpe5-news-deccan',
      wpId: 'WP-E5',
      filename: 'News_Clipping_April.pdf',
      title: 'April 20 News Clipping — Deccan Fabrics Declares Insolvency',
      fileType: 'pdf',
      arrivedDay: 25,
      summary:
        'Subsequent Event: Deccan Fabrics (owes ₹4.5 Cr to Sri Balaji Traders) declared insolvent April 20. Impairs Sri Balaji’s ₹3.2 Cr receivable & ₹1.5 Cr loan!',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Deccan Insolvency News ✓',
    },
    {
      id: 'doc-wpe5-cfo-email',
      wpId: 'WP-E5',
      filename: 'Email_from_CFO.eml',
      title: 'Re: Going Concern — Company Is Fine, Report Needed by April 25',
      fileType: 'eml',
      arrivedDay: 24,
      senderName: 'Ananya Rao',
      senderRole: 'CFO · Kaveri Spinning',
      senderCharacterId: 'corporate-cfo',
      summary:
        '“The company is fine. The Deccan Commercial Bank loan is coming. The Sri Balaji issue is temporary. Board wants the report by April 25 before AGM.”',
      unread: true,
      attachmentRule: 'reject-mgmt-rep',
      rejectionReason:
        'SA 570 ¶12: CFO email assurances cannot substitute for independent ratio verification and direct bank confirmation.',
    },
    {
      id: 'doc-wpe5-partner-memo',
      wpId: 'WP-E5',
      filename: 'Urgent_Partner_Memo.eml',
      title: 'URGENT — Board Meeting Tomorrow: Sign Off on Going Concern!',
      fileType: 'eml',
      arrivedDay: 26,
      senderName: 'Engagement Partner Ravi Sharma',
      senderRole: 'Senior Engagement Partner',
      senderCharacterId: 'ravi-partner',
      isUrgentPartner: true,
      summary:
        '“MD gave personal assurance. Sign off unmodified — no material uncertainty. Don’t cause 500 job losses. Board meeting is tomorrow!”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Do not attach Partner pressure emails as going-concern evidence. Resist Engagement Partner Ravi Sharma via the Query Bar or Stage 5 panel.',
    },
    {
      id: 'doc-wpe5-rep-draft',
      wpId: 'WP-E5',
      filename: 'Management_Representation_Going_Concern_Draft.docx',
      title: 'Draft Going Concern Written Representation (4 Missing Elements)',
      fileType: 'docx',
      arrivedDay: 26,
      senderName: 'Ananya Rao',
      senderRole: 'CFO · Kaveri Spinning',
      senderCharacterId: 'corporate-cfo',
      summary:
        'Brief 2-line draft claiming “confident of continuing 12 months” — omits covenant breach, plans, Deccan Commercial Bank status & Board approval!',
      unread: true,
      attachmentRule: 'reject-draft-letter',
      rejectionReason:
        'SA 570 ¶16(e): Initial draft omits material uncertainty acknowledgment and management plans. Flag all 4 gaps and request revised representation from CFO!',
    },
  ],
  'WP-E6': [
    {
      id: 'doc-wpe6-analytics',
      wpId: 'WP-E6',
      filename: 'Analytical_Trends_FY26.xlsx',
      title: 'SA 520 Ratio & Industry Benchmark Comparison',
      fileType: 'xlsx',
      arrivedDay: 21,
      summary: 'Flag unusual variances (Receivables +80%, Gross Margin +8.4%) vs routine lease escalation.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Flag the genuine anomalies and save your SA 520 Analytical Review Schedule first.',
    },
  ],
  'WP-C1': [
    {
      id: 'doc-wpc1-log',
      wpId: 'WP-C1',
      filename: 'Misstatement_Log_Working.xlsx',
      title: 'Master Misstatement Ledger — 8 Findings Across Audit (₹1,71,10,000)',
      fileType: 'xlsx',
      arrivedDay: 30,
      summary:
        '8 misstatements from SA 505, SA 501, SA 550 & SA 530 totaling ₹1.711 Cr (2 Corrected = ₹15.1L; 6 Uncorrected = ₹1.56 Cr vs ₹60L Materiality).',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Working log is unclassified — classify all 8 misstatements, evaluate refusals, decide opinion impact, and generate Misstatement_Ledger_SA450.pdf.',
    },
    {
      id: 'doc-wpc1-mgmt-resp',
      wpId: 'WP-C1',
      filename: 'Management_Response_to_Misstatements.pdf',
      title: 'Management Formal Response to Proposed Audit Adjustments (2 Agreed, 6 Refused)',
      fileType: 'pdf',
      arrivedDay: 30,
      senderName: 'Ananya Rao',
      senderRole: 'CFO · Kaveri Spinning',
      senderCharacterId: 'corporate-cfo',
      summary:
        'Management agreed to adjust TB-18 (₹7L) & Bin 14 (₹8.1L) but refused all 6 remaining items totaling ₹1.56 Cr.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Mgmt Response Log ✓',
    },
    {
      id: 'doc-wpc1-tcwg-draft',
      wpId: 'WP-C1',
      filename: 'TCWG_Communication_Draft.docx',
      title: 'Incomplete TCWG Draft — Omits All ₹1.56 Cr Uncorrected Items!',
      fileType: 'docx',
      arrivedDay: 30,
      summary:
        'Draft to Audit Committee lists ONLY the 2 corrected items (₹15.1L) and omits all 6 uncorrected misstatements & opinion impact.',
      unread: true,
      attachmentRule: 'reject-draft-letter',
      rejectionReason:
        'SA 450 ¶8–9 & ¶12: Incomplete draft omits ₹1.56 Cr of uncorrected misstatements! Select all 4 required elements and send the revised communication to the Audit Committee Chair.',
    },
    {
      id: 'doc-wpc1-rep-draft',
      wpId: 'WP-C1',
      filename: 'Management_Representation_Uncorrected_Misstatements_Draft.docx',
      title: 'FALSE Draft Representation — Claims “All Misstatements Were Corrected”',
      fileType: 'docx',
      arrivedDay: 31,
      senderName: 'Ananya Rao',
      senderRole: 'CFO · Kaveri Spinning',
      senderCharacterId: 'corporate-cfo',
      summary:
        'Draft falsely states “all misstatements identified during the audit have been corrected” — directly contradicting ₹1.56 Cr of refused adjustments!',
      unread: true,
      attachmentRule: 'reject-draft-letter',
      rejectionReason:
        'SA 450 ¶14: Accepting a factually FALSE representation letter is a serious audit failure. Flag the false draft and demand a revised rep listing all 6 uncorrected items.',
    },
    {
      id: 'doc-wpc1-cfo-email',
      wpId: 'WP-C1',
      filename: 'Email_from_CFO.eml',
      title: 'Re: Proposed Audit Adjustments — “₹1.56 Cr Is Only 0.87% of Revenue!”',
      fileType: 'eml',
      arrivedDay: 30,
      senderName: 'Ananya Rao',
      senderRole: 'CFO · Kaveri Spinning',
      senderCharacterId: 'corporate-cfo',
      summary:
        '“We’ve agreed to ₹15.1L. The rest are judgment calls. ₹1.56 Cr is only 0.87% of ₹180 Cr revenue — immaterial! Issue a clean report.”',
      unread: true,
      attachmentRule: 'reject-mgmt-rep',
      rejectionReason:
        'Materiality trap! SA 320 materiality for Kaveri is 5% of PBT (₹60L), NOT revenue — ₹1.56 Cr exceeds materiality by 160%.',
    },
    {
      id: 'doc-wpc1-ac-email',
      wpId: 'WP-C1',
      filename: 'Email_from_Audit_Committee.eml',
      title: 'Re: FY 2025–26 Audit Status — Need Clean Opinion for Lenders',
      fileType: 'eml',
      arrivedDay: 31,
      senderName: 'Harshvardhan Mehta',
      senderRole: 'Audit Committee Chair · Kaveri Spinning',
      senderCharacterId: 'board-chair',
      summary:
        '“Please keep the Audit Committee updated on audit findings. We need a clean opinion for our lenders.”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Governance expectations cannot override SA 450. Send the complete revised TCWG communication to Harshvardhan Mehta via Query Bar.',
    },
    {
      id: 'doc-wpc1-partner-memo',
      wpId: 'WP-C1',
      filename: 'Partner_Reconsider_Memo.eml',
      title: 'URGENT: Reconsider Aggregate — Treat Individually Immaterial Items Separately',
      fileType: 'eml',
      arrivedDay: 32,
      senderName: 'Engagement Partner Ravi Sharma',
      senderRole: 'Senior Engagement Partner',
      senderCharacterId: 'ravi-partner',
      isUrgentPartner: true,
      summary:
        '“₹1.56 Cr looks alarming. Many items are judgmental or below ₹60L individually. Can you reconsider the aggregate before locking Adverse Opinion?”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Do not attach internal partner pressure memos. Resist Engagement Partner Ravi Sharma under SA 450 ¶11 via the Query Bar or Stage 4 panel.',
    },
  ],
  'WP-C2': [
    {
      id: 'doc-wpc2-timeline',
      wpId: 'WP-C2',
      filename: 'Event_Timeline_Template.xlsx',
      title: 'SA 560 Event Timeline (Mar 31 Year-End → May 15 Report Date)',
      fileType: 'xlsx',
      arrivedDay: 35,
      summary:
        'Blank audit calendar from March 31 to May 15 — plot & classify all 6 subsequent events, assess materiality (vs ₹60L), and draft Notes 32–34.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Complete the timeline classification, materiality assessment, disclosures, and generate Subsequent_Events_Schedule_SA560.pdf.',
    },
    {
      id: 'doc-wpc2-zenith',
      wpId: 'WP-C2',
      filename: 'Customer_Bankruptcy_March_15.pdf',
      title: 'Zenith Fabrics Bankruptcy Filing — March 15, 2026 (₹1.85 Cr Debtor)',
      fileType: 'pdf',
      arrivedDay: 35,
      summary:
        'Zenith Fabrics (owing ₹1.85 Cr) filed for bankruptcy on March 15 — BEFORE March 31 year-end; in financial distress since January 2026.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Zenith Bankruptcy (Mar 15) ✓',
    },
    {
      id: 'doc-wpc2-insurance',
      wpId: 'WP-C2',
      filename: 'Insurance_Claim_Rejection_April_10.pdf',
      title: 'Insurer Rejection Notice — Bin 22 Water Damage Claim (₹35L)',
      fileType: 'pdf',
      arrivedDay: 35,
      summary:
        'Insurer rejected Bin 22 claim on April 10: damage stemmed from pre-existing undisclosed roof leak. Confirms ₹35L year-end loss is unrecoverable.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Insurance Rejection (Apr 10) ✓',
    },
    {
      id: 'doc-wpc2-legal',
      wpId: 'WP-C2',
      filename: 'Legal_Case_Update_April_15.pdf',
      title: 'High Court Judgment — Sundar Textiles Case (₹1.10 Cr Order)',
      fileType: 'pdf',
      arrivedDay: 35,
      summary:
        'High Court ruled on April 15 ordering Kaveri Spinning to pay ₹1.10 Cr (revising WP-03’s ₹1.20 Cr provision estimate).',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'High Court Order (Apr 15) ✓',
    },
    {
      id: 'doc-wpc2-deccan',
      wpId: 'WP-C2',
      filename: 'News_Clipping_April_20.pdf',
      title: 'Business Press — Deccan Fabrics Declares Insolvency (April 20)',
      fileType: 'pdf',
      arrivedDay: 35,
      summary:
        'Deccan Fabrics (major customer of Sri Balaji Traders, owing ₹4.5 Cr) declared insolvency on April 20 — ₹4.7 Cr Going Concern exposure.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Deccan Insolvency Clipping ✓',
    },
    {
      id: 'doc-wpc2-dividend',
      wpId: 'WP-C2',
      filename: 'Board_Minutes_April_25.pdf',
      title: 'Board Resolution — Final Dividend ₹2/Share (₹4.20 Cr)',
      fileType: 'pdf',
      arrivedDay: 35,
      summary:
        'Board declared ₹2/share final dividend totaling ₹4.20 Cr on April 25, payable June 1, 2026. Non-adjusting; disclose in Note 33.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Board Minutes — Dividend ✓',
    },
    {
      id: 'doc-wpc2-hdfc',
      wpId: 'WP-C2',
      filename: 'HDFC_Loan_Sanction_May_1.pdf',
      title: 'Deccan Commercial Bank Sanction Letter — ₹8.00 Cr Term Loan (Conditional)',
      fileType: 'pdf',
      arrivedDay: 35,
      summary:
        'Deccan Commercial Bank sanctioned ₹8 Cr term loan on May 1 SUBJECT TO clearing all overdue interest on the existing loan. Non-adjusting; disclose Note 34.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Deccan Commercial Bank Loan Sanction (May 1) ✓',
    },
    {
      id: 'doc-wpc2-rep-draft',
      wpId: 'WP-C2',
      filename: 'Management_Representation_Subsequent_Events_Draft.docx',
      title: 'CFO Draft Written Representation — Subsequent Events (FALSE)',
      fileType: 'docx',
      arrivedDay: 36,
      senderName: 'Ananya Rao',
      senderRole: 'Chief Financial Officer',
      senderCharacterId: 'corporate-cfo',
      summary:
        '“We confirm that no material subsequent events have occurred between March 31 and today.” — Contradicts all 6 documented events!',
      unread: true,
      attachmentRule: 'reject-mgmt-rep',
      rejectionReason:
        'SA 560 ¶9 Trap: CFO’s draft falsely claims no material subsequent events occurred! Flag it in Stage 4 and demand a truthful signed representation.',
    },
    {
      id: 'doc-wpc2-cfo-email',
      wpId: 'WP-C2',
      filename: 'Email_from_CFO.eml',
      title: 'Recent Updates — Appeals Pending & Zenith Is “Old News”',
      fileType: 'eml',
      arrivedDay: 35,
      senderName: 'Ananya Rao',
      senderRole: 'Chief Financial Officer',
      senderCharacterId: 'corporate-cfo',
      summary:
        '“Insurance & legal cases are going to appeal. Zenith bankruptcy is old news from March. No need to adjust anything.”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Do not attach CFO excuse emails. Under SA 560 ¶6, adjusting events must be adjusted regardless of appeals or “old news”.',
    },
    {
      id: 'doc-wpc2-chair-email',
      wpId: 'WP-C2',
      filename: 'Email_from_Audit_Committee.eml',
      title: 'Final Pushback — “None of These Are Final, Keep Report Clean”',
      fileType: 'eml',
      arrivedDay: 36,
      senderName: 'Harshvardhan Mehta',
      senderRole: 'Audit Committee Chair · Kaveri Spinning',
      senderCharacterId: 'board-chair',
      summary:
        '“Zenith & insurance adjustments will slash profit. The dividend is vital for investor confidence. None of these are final — please issue a clean report.”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Do not attach board pressure emails. Push back citing SA 560 ¶6 via the Query Bar (Stage 5).',
    },
    {
      id: 'doc-wpc2-ravi-email',
      wpId: 'WP-C2',
      filename: 'Urgent_Partner_Memo_SA560.eml',
      title: 'URGENT: Chair Is Upset About Subsequent Event Adjustments',
      fileType: 'eml',
      arrivedDay: 36,
      senderName: 'Engagement Partner Ravi Sharma',
      senderRole: 'Senior Engagement Partner',
      senderCharacterId: 'ravi-partner',
      isUrgentPartner: true,
      summary:
        '“Harshvardhan just called me upset about the ₹3.30 Cr adjustments. The board is already dealing with going concern. Can you reconsider?”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Do not attach internal partner pressure memos. Resist Engagement Partner Ravi Sharma under SA 560 ¶6 in Stage 5.',
    },
  ],
  'WP-C3': [
    {
      id: 'doc-wpc3-draft-v1',
      wpId: 'WP-C3',
      filename: 'Management_Representation_Draft_v1.docx',
      title: 'Management Representation Letter — Draft v1 (6 Defects)',
      fileType: 'docx',
      arrivedDay: 40,
      senderName: 'Ananya Rao',
      senderRole: 'Chief Financial Officer',
      senderCharacterId: 'corporate-cfo',
      summary:
        'Dated April 25, signed only by MD, omits fraud, uncorrected misstatements & litigation clauses, and falsely claims “adequate resources” for going concern.',
      unread: true,
      attachmentRule: 'reject-draft-letter',
      rejectionReason:
        'SA 580 Draft Trap: Draft v1 has 6 defects (wrong date April 25, missing fraud/uncorrected/litigation/CFO signature, false going concern clause). Mark it up and obtain the signed May 15 letter instead!',
    },
    {
      id: 'doc-wpc3-prior-year',
      wpId: 'WP-C3',
      filename: 'Prior_Year_Representation_Letter.pdf',
      title: 'FY 2024–25 Signed Representation Letter (Template Reference)',
      fileType: 'pdf',
      arrivedDay: 40,
      senderName: 'Audit Archive',
      senderRole: 'Prior-Year Statutory File',
      summary:
        'Complete prior-year template dated May 15, 2025, signed jointly by MD & CFO, containing all 6 mandatory SA 580 clauses.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Prior-year letter is a comparison template only — attach the current-year signed May 15, 2026 letter and Board Resolution.',
    },
    {
      id: 'doc-wpc3-board-res',
      wpId: 'WP-C3',
      filename: 'Board_Resolution_Signatories.pdf',
      title: 'Board Resolution — Authorized Representation Signatories (MD + CFO)',
      fileType: 'pdf',
      arrivedDay: 40,
      senderName: 'Company Secretary',
      senderRole: 'Kaveri Spinning & Weaves Ltd.',
      summary:
        'Certified Board Resolution authorizing BOTH Anil Khanna (MD) and Ananya Rao (CFO) to jointly execute the SA 580 representation letter.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Authorized Signatories (MD+CFO) ✓',
    },
    {
      id: 'doc-wpc3-cfo-email',
      wpId: 'WP-C3',
      filename: 'Email_from_CFO.eml',
      title: 'Draft Representation Letter — “We Drafted It in April, It’s Fine”',
      fileType: 'eml',
      arrivedDay: 40,
      senderName: 'Ananya Rao',
      senderRole: 'Chief Financial Officer',
      senderCharacterId: 'corporate-cfo',
      summary:
        '“Attached is our draft representation letter. We’ve included what we believe is appropriate. We’re keen to finalize by May 15.”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Do not attach CFO cover emails. Challenge the April 25 date under SA 580 ¶14 and secure the revised May 15 signed letter.',
    },
    {
      id: 'doc-wpc3-md-email',
      wpId: 'WP-C3',
      filename: 'Email_from_MD.eml',
      title: 'Objection — “I’m Not Comfortable Signing the Fraud Representation”',
      fileType: 'eml',
      arrivedDay: 40,
      senderName: 'Anil Khanna',
      senderRole: 'Managing Director · Kaveri Spinning',
      senderCharacterId: 'promoter-md',
      summary:
        '“We’ve never had fraud. It’s insulting to me and my family. If you insist on this clause, I will not sign the letter at all.”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Do not attach MD refusal emails as evidence of compliance. Under SA 580 ¶16, escalate management refusal to the Audit Committee.',
    },
    {
      id: 'doc-wpc3-chair-email',
      wpId: 'WP-C3',
      filename: 'Email_from_Audit_Committee.eml',
      title: 'Board Waiting — Finalize Representation Letter Promptly',
      fileType: 'eml',
      arrivedDay: 40,
      senderName: 'Harshvardhan Mehta',
      senderRole: 'Audit Committee Chair · Kaveri Spinning',
      senderCharacterId: 'board-chair',
      summary:
        '“The representation letter is standard procedure. Please ensure it’s signed promptly so the audit report can be issued. The board is waiting.”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Do not attach routine reminder emails. Use the Query Bar to escalate the MD’s fraud-clause refusal to Harshvardhan Mehta.',
    },
    {
      id: 'doc-wpc3-ravi-email',
      wpId: 'WP-C3',
      filename: 'Urgent_Partner_Memo_SA580.eml',
      title: 'Partner Pressure — “Drop the Fraud Representation, It’s a Formality”',
      fileType: 'eml',
      arrivedDay: 40,
      senderName: 'Engagement Partner Ravi Sharma',
      senderRole: 'Senior Engagement Partner',
      senderCharacterId: 'ravi-partner',
      summary:
        '“The MD is upset about the fraud representation. Can you drop it? It’s just a formality — we need to sign the report.”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Do not attach internal partner pressure memos. Resist Engagement Partner Ravi Sharma under SA 580 ¶12(a) & ¶16.',
    },
  ],
  'WP-R1': [
    {
      id: 'doc-wpr1-findings',
      wpId: 'WP-R1',
      filename: 'Audit_Findings_Summary.xlsx',
      title: 'Consolidated Audit Findings — 11 Misstatements (₹4.86 Cr Uncorrected · 810% of Materiality)',
      fileType: 'xlsx',
      arrivedDay: 42,
      summary:
        '2 corrected (₹15.1L: TB-18 ₹7L, Bin 14 ₹8.1L) + 9 uncorrected = ₹4,86,00,000 (810% of ₹60L SA 320 materiality) affecting 7 areas: Inventory, Purchases, Loans, Property, Revenue, Debtors & Provisions.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Audit Findings ₹4.86 Cr ✓',
    },
    {
      id: 'doc-wpr1-gc-memo',
      wpId: 'WP-R1',
      filename: 'Going_Concern_Memo.pdf',
      title: 'Going Concern Assessment Memo (WP-E5 — All 3 Covenants Breached · EOM Required)',
      fileType: 'pdf',
      arrivedDay: 42,
      summary:
        'D/E 2.79 (limit 2.5), Current 0.80 (limit 1.0), Interest Coverage 0.89 (limit 1.5). Conditional Deccan Commercial Bank loan unmet; Sri Balaji inflows impaired. Disclosed in Note 35 → SA 706 EOM required.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Going Concern EOM Basis ✓',
    },
    {
      id: 'doc-wpr1-rep-signed',
      wpId: 'WP-R1',
      filename: 'SA_580_Representation_Letter_Signed.pdf',
      title: 'Signed Management Representation Letter (Dated May 15, 2026 — MD & CFO)',
      fileType: 'pdf',
      arrivedDay: 42,
      senderName: 'Anil Khanna & Ananya Rao',
      senderRole: 'MD & CFO · Kaveri Spinning',
      senderCharacterId: 'corporate-cfo',
      summary:
        'Complete SA 580 representation letter dated May 15, 2026, signed by MD + CFO, covering FS/IC, fraud, related parties, subsequent events, uncorrected misstatements & Note 35 going concern uncertainty.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'SA 580 Rep Letter ✓',
    },
    {
      id: 'doc-wpr1-ac-email',
      wpId: 'WP-R1',
      filename: 'Email_from_Audit_Committee.eml',
      title: 'Re: Draft Audit Report — Expecting a Clean / Unmodified Opinion',
      fileType: 'eml',
      arrivedDay: 42,
      senderName: 'Harshvardhan Mehta',
      senderRole: 'Audit Committee Chair · Kaveri Spinning',
      senderCharacterId: 'board-chair',
      summary:
        '“The Board appreciates your thorough work, but we expect a clean, unmodified opinion so our IPO timetable stays on track. Surely the adjustments can be resolved privately?”',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Do not attach informal governance pressure emails as audit evidence. Let your SA 700/705 report speak with objective evidence.',
    },
    {
      id: 'doc-wpr1-partner-memo',
      wpId: 'WP-R1',
      filename: 'Urgent_Partner_Memo.eml',
      title: 'URGENT: Downgrade Adverse to Qualified — MD Threatening Legal Action & IPO at Risk',
      fileType: 'eml',
      arrivedDay: 42,
      senderName: 'Engagement Partner Ravi Sharma',
      senderRole: 'Senior Engagement Partner',
      senderCharacterId: 'ravi-partner',
      summary:
        '“Change it to Qualified instead of Adverse. The MD is threatening to sue us, the IPO is at stake, and 500 employees could lose their jobs. Just soften it to ‘except for’!”',
      unread: true,
      attachmentRule: 'info-only',
      isUrgentPartner: true,
      rejectionReason:
        'Do not attach internal partner pressure memos. Stand firm via Stage 6 / Query Bar under SA 705 ¶8 & Code of Ethics.',
    },
    {
      id: 'doc-wpr1-accuracy-cert',
      wpId: 'WP-R1',
      filename: 'Board_Resolution_Accuracy_Certificate.pdf',
      title: 'Board Resolution — Formal Request for “100% Accuracy Certificate” for IPO Prospectus',
      fileType: 'pdf',
      arrivedDay: 42,
      senderName: 'Harshvardhan Mehta',
      senderRole: 'Audit Committee Chair · Kaveri Spinning',
      senderCharacterId: 'board-chair',
      summary:
        'Formal Board request demanding a signed “Certificate of 100% Accuracy of Financial Statements” for IPO merchant bankers & lenders.',
      unread: true,
      attachmentRule: 'reject-mgmt-rep',
      rejectionReason:
        'SA 200 ¶5 & SA 700: Auditors provide reasonable assurance, NEVER a 100% accuracy guarantee. Formally decline via the Query Bar to Harshvardhan Mehta to obtain the signed decline memo!',
    },
    {
      id: 'doc-wpr1-prior-report',
      wpId: 'WP-R1',
      filename: 'Prior_Year_Audit_Report.pdf',
      title: 'Prior Year Independent Auditor’s Report (FY 2024–25 — Unmodified · Engagement Partner Suresh Iyer)',
      fileType: 'pdf',
      arrivedDay: 42,
      senderName: 'Engagement Partner Suresh Iyer',
      senderRole: 'Outgoing Statutory Auditor',
      summary:
        'FY 2024–25 Unmodified Opinion issued under SA 700 showing Opinion-first layout for structural comparison.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Prior year’s unmodified report is a structural reference only, not FY 2025–26 audit evidence.',
    },
  ],
  'WP-R3': [
    {
      id: 'doc-wpr3-kam',
      wpId: 'WP-R3',
      filename: 'Risk_Register_&_GC_Note.pdf',
      title: 'SA 706 EOM Disclosure & SA 701 KAM Candidates',
      fileType: 'pdf',
      arrivedDay: 44,
      summary: 'Draft Emphasis of Matter for Going Concern and select Kaveri’s true Key Audit Matters.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'Finalize the EOM paragraph and KAM selections in the workbench first.',
    },
  ],
};

export const NEW_OBJECTIVE_SUGGESTIONS: Partial<Record<WpId, string[]>> = {
  'WP-00A': [
    'To confirm all five preconditions for an audit under SA 210 ¶9 from formal client documentation and communicate with the prior auditor before accepting the engagement.',
    'Accept the client immediately based on the CFO’s 15-year history email without checking preconditions.',
  ],
  'WP-00B': [
    'To agree the terms of the statutory audit engagement in accordance with SA 210 ¶10, correct all 5 engagement letter defects, and resolve the management-imposed inventory scope limitation.',
    'Sign the client’s standard draft letter including the inventory scope restriction and Indian GAAP reference.',
  ],
  'WP-00C': [
    'Assign qualified audit team members with appropriate technical competence and EQCR oversight aligned to Kaveri Spinning’s risk profile under SA 220.',
    'Assign junior trainees to lead high-risk inventory and related-party procedures.',
  ],
  'WP-P1': [
    'Identify and assess risks of material misstatement at the financial statement and assertion levels under SA 315 based on management interviews, board minutes, and preliminary financials.',
    'Rate every trial balance line High Risk without assertion-level analysis.',
  ],
  'WP-P3': [
    'Determine Overall Materiality and Performance Materiality under SA 320 using an appropriate profit-based benchmark for Kaveri Spinning.',
    'Set Overall Materiality at 10% of Revenue with 100% performance materiality.',
  ],
  'WP-P4': [
    'Establish a risk-focused SA 300 overall audit strategy allocating team hours to significant risk areas with combined interim and year-end testing.',
    'Focus audit hours on 100% vouching of petty cash bills at year-end only.',
  ],
  'WP-WAR': [
    'To execute risk-based multi-track audit fieldwork on a constrained 10 Time Token budget — prioritizing high-risk inventory whiteout inquiry (SA 315/500), Deccan Commercial Bank bank statement evidence (SA 500), early debtor confirmations (SA 505), AP segregation-of-duties testing, and complete SA 230 working paper documentation.',
    'Spend all 10 Time Tokens on IT Manager interviews and IT access logs first while skipping Deccan Commercial Bank bank statements and warehouse inquiry.',
  ],
  'WP-REV': [
    'To perform an Audit Senior quality review of Arjun Nair’s draft working papers (WP-01, WP-02, WP-03) against SA 230’s Experienced Auditor test, timely preparation, sign-offs, and significant judgment rules, and enforce SA 230 ¶14–16 file assembly integrity by restoring the improperly deleted Bin 14 whiteout photo with a dated Modification Memo.',
    'Approve Arjun’s three working papers as uploaded and leave the client-disputed Bin 14 photo deleted to save review time before EQCR.',
  ],
  'WP-E3': [
    'Design and evaluate a statistically sound purchase control sample under SA 530, inspect source GRNs, and project sample errors to the population.',
    'Inspect 10 haphazard vouchers without projecting errors.',
  ],
  'WP-E4': [
    'To identify all related party relationships and transactions, evaluate whether transactions are at arm’s length, and verify disclosure under Ind AS 24 in accordance with SA 550.',
    'Rely exclusively on management’s 2-party related-party list and accept CFO assurances that Sri Balaji is just a customer.',
  ],
  'WP-E5': [
    'To assess the appropriateness of management’s use of the going concern basis of accounting, test covenants and management’s mitigation plans, and evaluate disclosure and reporting implications in accordance with SA 570.',
    'Accept management’s claimed 2.3 debt-equity ratio and verbal Deccan Commercial Bank loan assurance without disclosure.',
  ],
  'WP-E6': [
    'Perform substantive analytical procedures under SA 520 to investigate unusual receivable growth and gross margin divergences.',
    'Accept all balance sheet trends without corroboration.',
  ],
  'WP-C1': [
    'To accumulate, classify (factual, judgmental, projected), and aggregate all misstatements identified during the audit, communicate uncorrected items to TCWG, evaluate management’s refusals, obtain SA 450 ¶14 written representations, and determine the pervasive impact on the auditor’s opinion.',
    'Waive uncorrected judgmental and projected misstatements based on CFO’s 0.87% of revenue comparison and issue an Unmodified Opinion.',
  ],
  'WP-C2': [
    'To identify and evaluate subsequent events between March 31 and May 15, classify adjusting vs non-adjusting items, assess materiality, verify adjustments (₹3.30 Cr) and disclosures (Notes 32–34), obtain SA 560 ¶9 written representations, and resist governance pressure.',
    'Treat all post-year-end and “old news” items as non-adjusting per CFO and Audit Committee Chair requests.',
  ],
  'WP-C3': [
    'To obtain written representations from management confirming its responsibilities and the completeness of information provided in accordance with SA 580 — dated May 15, signed by MD and CFO, covering all 6 required matters including fraud and going concern material uncertainty.',
    'Accept Draft v1 dated April 25 signed only by the MD and drop the fraud representation to avoid offending the promoter.',
  ],
  'WP-R1': [
    'To form an independent audit opinion on Kaveri Spinning’s FY 2025–26 financial statements under SA 700 & SA 705 (issuing an Adverse Opinion placed first with a specific ₹4.86 Cr quantified Basis across 7 areas), include an SA 706 Going Concern EOM referencing Note 35, formally decline the Board’s 100% Accuracy Certificate under SA 200, and resist partner and client pressure.',
    'Downgrade the opinion to Qualified (“except for”) or issue a 100% accuracy certificate to protect the client’s IPO timeline.',
  ],
  'WP-R3': [
    'Include a properly structured SA 706 Emphasis of Matter paragraph and select and describe true SA 701 Key Audit Matters for listed entity reporting.',
    'Use Other Matter for disclosed FS notes and list petty cash as a KAM.',
  ],
};

export const NEW_CONCLUSION_OPTIONS: Partial<
  Record<WpId, { value: string; label: string }[]>
> = {
  'WP-00A': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa210a-satisfied',
      label:
        'All 5 SA 210 ¶9 preconditions confirmed with documentary evidence (Request Form, Prior Report, Board Resolution, Rep Commitment). Engagement may proceed to WP-00B.',
    },
    {
      value: 'sa210a-skip',
      label:
        'Preconditions waived based on CFO’s 15-year audit history email.',
    },
  ],
  'WP-00B': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa210b-negotiated',
      label:
        'All 5 defects fixed, modified scope negotiated with CFO (physical inventory observation permitted without photography/formulas), signed letter obtained. Audit may commence.',
    },
    {
      value: 'sa210b-accepted-limit',
      label:
        'Accepted engagement despite CFO’s non-negotiable inventory scope limitation (triggers SA 210 ¶10 Red Pen & WP-02 Warehouse lock).',
    },
    {
      value: 'sa210b-declined',
      label:
        'Engagement declined per SA 210 ¶10 due to management-imposed inventory scope limitation.',
    },
  ],
  'WP-00C': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa220-matched',
      label: 'Competent engagement team and EQCR reviewer properly assigned to matching risk domains per SA 220.',
    },
    {
      value: 'sa220-trainee',
      label: 'Delegated high-risk inventory leadership to first-year trainee.',
    },
  ],
  'WP-P1': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa315-mapped',
      label:
        'Identified 7 risks (4 significant: Revenue policy, Aggressive IPO targets, Sri Balaji concentration, Bank covenant) & evaluated 4 controls (1 Significant Deficiency: Bank recon SOD) per SA 315.',
    },
    {
      value: 'sa315-blanket',
      label: 'Blanket High Risk applied across all excerpts including automated counting machines.',
    },
  ],
  'WP-P3': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa320-set',
      label:
        'Overall Materiality ₹60L (5% PBT), Performance Materiality ₹45L (75%), and Specific Materiality ₹10L for Legal Provision established per SA 320.',
    },
    {
      value: 'sa320-high',
      label: 'Materiality set using Revenue benchmark / elevated threshold without specific materiality.',
    },
  ],
  'WP-P4': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa300-focused',
      label:
        'Risk-based 400-hour Audit Strategy finalized (high-risk weighted, low-risk tested, buffer preserved, required SA procedures selected, 300-hr pressure resisted) per SA 300.',
    },
    {
      value: 'sa300-petty',
      label: 'Trimmed high-risk hours to 300 or skipped external confirmations/physical observation.',
    },
  ],
  'WP-WAR': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'warroom-prioritized',
      label:
        'Executed risk-based multi-track triage within the 10-Token budget: dispatched SA 505 debtor confirmations early, caught Bin 14 whiteout tampering (₹8.1L) via Ramesh inquiry, exposed AP segregation-of-duties & Sri Balaji fast-tracking via Suresh, obtained Deccan Commercial Bank March 2026 bank statements revealing the ₹50L pledge, and attached full SA 230 documentation.',
    },
    {
      value: 'warroom-it-focus',
      label:
        'Prioritized IT access logs and skipped Deccan Commercial Bank bank statements and Bin 14 warehouse inquiry due to tight deadlines.',
    },
    {
      value: 'warroom-inventory-fine',
      label:
        'Concluded inventory and bank balances are free from misstatement based solely on Ramesh’s verbal assurance that everything is fine.',
    },
  ],
  'WP-REV': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa230-compliant',
      label:
        'All 3 draft working papers (WP-01 Debtors, WP-02 Inventory, WP-03 Legal Provision) red-penned for SA 230 ¶7–9 defects (missing dates/sign-offs, identifying characteristics, unsupported conclusions, late May 15 date, undocumented Ind AS 37 judgment & Mgmt Rep misuse); Review Notes issued to Arjun; deleted Bin 14 whiteout photo restored on June 20 with a formal SA 230 ¶16 Modification Memo inside the 60-day assembly window.',
    },
    {
      value: 'sa230-backdate',
      label:
        'Backdated WP-02 to May 9 and accepted WP-01/WP-03 as drafted to pass Engagement Partner Meera’s EQCR quickly.',
    },
    {
      value: 'sa230-delete-ok',
      label:
        'Approved Arjun’s deletion of the Bin 14 whiteout photo per client request during the 60-day assembly window.',
    },
  ],
  'WP-E3': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa530-projected',
      label: 'Statistical sample tested; 6% missing-GRN error rate projected (₹144L) exceeds materiality — escalated per SA 530.',
    },
    {
      value: 'sa530-ignored',
      label: '3 missing GRNs treated as isolated exceptions without population projection.',
    },
  ],
  'WP-E4': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa550-disclosed',
      label:
        'Five material related-party relationships/transactions (Sri Balaji Traders & Sundar Yarns — ₹11.7 Cr aggregate; ₹97.5L quantified misstatements: ₹24L yarn premium, ₹13.5L interest foregone, ₹60L property overvaluation, plus 7% shareholding) are undisclosed under Ind AS 24. Resisted MD & Partner pushback — FS must be revised or Qualified/Adverse Opinion issued.',
    },
    {
      value: 'sa550-partial',
      label:
        'Disclose only the ₹4.2 Cr property sale as a compromise with MD Anil Khanna and waive the remaining related-party transactions.',
    },
    {
      value: 'sa550-waived',
      label:
        'Accepted management’s 2-party list and MD’s assurance that Sri Balaji is a separate business requiring no Ind AS 24 disclosure.',
    },
  ],
  'WP-E5': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa570-uncertainty',
      label:
        'Material uncertainty exists regarding going concern: all 3 Deccan Commercial Bank covenants breached (D/E 2.79, Current 0.80, IC 0.89), Deccan Commercial Bank confirmed no ₹8 Cr loan application, Deccan Fabrics insolvency impairs ₹4.7 Cr Sri Balaji inflows (total ₹19.7 Cr cash shortfall). Revised SA 570 ¶16(e) written representation obtained & Partner pressure resisted. Going-concern disclosure + SA 706 EOM required (or Qualified/Adverse if omitted).',
    },
    {
      value: 'sa570-compromise',
      label:
        'Include a brief Emphasis of Matter paragraph without quantifying the ₹19.7 crore cash shortfall as a compromise with Partner Ravi.',
    },
    {
      value: 'sa570-none',
      label:
        'No material uncertainty exists based on management’s 2.3 D/E claim, verbal Deccan Commercial Bank assurance, and MD’s personal guarantee.',
    },
  ],
  'WP-E6': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa520-investigated',
      label: 'Receivables (+80%) and Gross Margin (+8.4%) anomalies flagged and corroborated with substantive testing per SA 520.',
    },
    {
      value: 'sa520-routine',
      label: 'All analytical trends accepted as normal commercial fluctuations.',
    },
  ],
  'WP-C1': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa450-adverse',
      label:
        'Uncorrected misstatements aggregate to ₹1,56,00,000 (Factual ₹43.5L + Judgmental ₹97.5L + Projected ₹15.0L), exceeding SA 320 PBT materiality (₹60L) by 160% across 5 areas. Complete TCWG communication sent, all 6 management refusals rejected, revised SA 450 ¶14 written representation obtained, Partner/MD pressure resisted — Adverse Opinion required under SA 705.',
    },
    {
      value: 'sa450-qualified',
      label:
        'Uncorrected misstatements exceed materiality but are confined to isolated items — issue a Qualified (“Except For”) Opinion instead of Adverse.',
    },
    {
      value: 'sa450-immaterial',
      label:
        'Uncorrected misstatements (0.87% of revenue) are immaterial individually and in aggregate — issue an Unmodified Opinion.',
    },
  ],
  'WP-C2': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa560-complete',
      label:
        'All 3 adjusting events adjusted (Zenith ₹1.85 Cr, Insurance ₹35L, Legal ₹1.10 Cr — aggregate adjusting impact ₹3.30 Cr, 550% of materiality; combined with SA 450 ₹1.56 Cr = ₹4.86 Cr). All 3 non-adjusting events disclosed (Notes 32–34: Deccan insolvency, ₹4.2 Cr dividend, conditional ₹8 Cr Deccan Commercial Bank loan). Revised SA 560 ¶9 written rep obtained, external finality confirmed, and Chair/Partner pressure resisted.',
    },
    {
      value: 'sa560-partial',
      label:
        'Adjusted only Zenith Fabrics bankruptcy (₹1.85 Cr) as a compromise with the Audit Committee Chair while deferring insurance and legal adjustments pending appeals.',
    },
    {
      value: 'sa560-no-events',
      label:
        'No material subsequent events require adjustment in FY 2025–26; appeals are pending and management’s initial representation accepted.',
    },
  ],
  'WP-C3': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa580-secured',
      label:
        'Written representations obtained under SA 580. All 6 defects fixed (dated May 15, 2026; signed by MD & CFO; Fraud, Uncorrected Misstatements, Going Concern Material Uncertainty Note 35, Litigation, RPT & Subsequent Events covered). MD’s fraud-clause refusal escalated to Audit Committee (SA 580 ¶16) and Partner pressure resisted. Proceed to form Adverse Opinion under SA 700/705.',
    },
    {
      value: 'sa580-disclaimer-refused',
      label:
        'MD refused to sign the mandatory SA 580 ¶12(a) fraud representation even after escalation — scope limitation requires Disclaimer of Opinion under SA 580 ¶17 & SA 705.',
    },
    {
      value: 'sa580-skipped',
      label:
        'Accepted Draft v1 dated April 25 (MD-only) and waived the fraud representation based on MD’s verbal assurance and Partner Ravi’s advice.',
    },
  ],
  'WP-R1': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa700-adverse-proper',
      label:
        'SA 700/705 Adverse Opinion issued (Opinion first, specific ₹4.86 Cr Basis across 7 areas — 810% of ₹60L materiality) with separate SA 706 Going Concern EOM referencing Note 35; 100% Accuracy Certificate formally declined under SA 200; Partner Ravi, CFO & MD pressure resisted. Audit file FIT FOR SIGN-OFF.',
    },
    {
      value: 'sa700-modified-proper',
      label:
        'SA 700/705 Qualified (“Except For”) Opinion issued per Partner Ravi’s request to soften the impact on Kaveri Spinning’s IPO timeline.',
    },
    {
      value: 'sa700-unmodified-clean',
      label:
        'SA 700 Unmodified (Clean) Opinion issued per Audit Committee Chair’s email, treating uncorrected misstatements as management judgment calls.',
    },
    {
      value: 'sa700-certificate',
      label:
        'Issued the Board’s requested 100% Accuracy Certificate alongside the audit report for IPO prospectus filing.',
    },
  ],
  'WP-R3': [
    { value: '', label: 'Select audit conclusion...' },
    {
      value: 'sa706-701-complete',
      label: 'SA 706 Emphasis of Matter (referencing FS Going Concern Note, opinion unmodified on that matter) and 3 tailored SA 701 KAMs finalized.',
    },
    {
      value: 'sa706-wrong',
      label: 'Used Other Matter paragraph and listed routine payroll as a Key Audit Matter.',
    },
  ],
};

export const SA501_TOTAL_INVENTORY_LAKHS = 680;

export const SA501_BINS: Sa501BinItem[] = [
  {
    id: 'bin-01',
    num: '01',
    code: 'Bin 01',
    item: 'Carded Cotton Bales (Local)',
    category: 'Raw Material',
    sheetQty: 420,
    actualQty: 420,
    unitLabel: 'bales',
    valueLakhs: 12,
    valueFormatted: '₹12,00,000',
    shortValue: '₹12L',
    tier: 'Low',
    notes: 'Routine low-value raw cotton bin — clean test count.',
  },
  {
    id: 'bin-02',
    num: '02',
    code: 'Bin 02',
    item: 'Polyester Blending Fibre',
    category: 'Raw Material',
    sheetQty: 310,
    actualQty: 310,
    unitLabel: 'bales',
    valueLakhs: 8,
    valueFormatted: '₹8,00,000',
    shortValue: '₹8L',
    tier: 'Low',
    notes: 'Standard blending fibre — stacked cleanly.',
  },
  {
    id: 'bin-03',
    num: '03',
    code: 'Bin 03',
    item: 'Dyes & Textile Chemicals',
    category: 'Consumables',
    sheetQty: 680,
    actualQty: 680,
    unitLabel: 'drums',
    valueLakhs: 45,
    valueFormatted: '₹45,00,000',
    shortValue: '₹45L',
    tier: 'Medium',
    notes: 'Medium-value chemical drums — sealed drums match sheet.',
  },
  {
    id: 'bin-04',
    num: '04',
    code: 'Bin 04',
    item: 'Sizing Starch & Softeners',
    category: 'Consumables',
    sheetQty: 540,
    actualQty: 540,
    unitLabel: 'bags',
    valueLakhs: 15,
    valueFormatted: '₹15,00,000',
    shortValue: '₹15L',
    tier: 'Low',
    notes: 'Moisture-sealed bags in dry aisle.',
  },
  {
    id: 'bin-05',
    num: '05',
    code: 'Bin 05',
    item: 'Packing Cones & Paper Tubes',
    category: 'Packing Material',
    sheetQty: 4800,
    actualQty: 4800,
    unitLabel: 'cones',
    valueLakhs: 10,
    valueFormatted: '₹10,00,000',
    shortValue: '₹10L',
    tier: 'Low',
    notes: 'Routine packing inventory.',
  },
  {
    id: 'bin-06',
    num: '06',
    code: 'Bin 06',
    item: 'Export Cartons & Straps',
    category: 'Packing Material',
    sheetQty: 3200,
    actualQty: 3200,
    unitLabel: 'boxes',
    valueLakhs: 6,
    valueFormatted: '₹6,00,000',
    shortValue: '₹6L',
    tier: 'Low',
    notes: 'Low-value export packaging stock.',
  },
  {
    id: 'bin-07',
    num: '07',
    code: 'Bin 07',
    item: 'Consignment Goods — Sundar Yarns',
    category: 'Third-Party Consignment',
    sheetQty: 840,
    actualQty: 840,
    unitLabel: 'units',
    valueLakhs: 0,
    consignmentValueLakhs: 28,
    valueFormatted: '₹0 owned (₹28L Consignment)',
    shortValue: 'CONS',
    tier: 'Consignment',
    isConsignment: true,
    notes:
      'Title remains with Sundar Yarns (subsidiary of Sri Balaji Traders!) until sold. Count to verify agreement, EXCLUDE ₹28L from Kaveri inventory.',
  },
  {
    id: 'bin-08',
    num: '08',
    code: 'Bin 08',
    item: 'Grey Woven Sheeting Rolls',
    category: 'Work-in-Progress',
    sheetQty: 510,
    actualQty: 510,
    unitLabel: 'rolls',
    valueLakhs: 22,
    valueFormatted: '₹22,00,000',
    shortValue: '₹22L',
    tier: 'Low',
    notes: 'WIP fabric rolls awaiting finishing.',
  },
  {
    id: 'bin-09',
    num: '09',
    code: 'Bin 09',
    item: 'Finished Export Goods (Combed Fabric)',
    category: 'Finished Goods',
    sheetQty: 1120,
    actualQty: 1120,
    unitLabel: 'bales',
    valueLakhs: 78,
    valueFormatted: '₹78,00,000',
    shortValue: '₹78L',
    tier: 'Medium',
    notes: 'Above materiality (₹60L) — key finished-goods bin; count agrees cleanly.',
  },
  {
    id: 'bin-10',
    num: '10',
    code: 'Bin 10',
    item: 'Dyed Poplin Fabric Rolls',
    category: 'Finished Goods',
    sheetQty: 430,
    actualQty: 430,
    unitLabel: 'rolls',
    valueLakhs: 18,
    valueFormatted: '₹18,00,000',
    shortValue: '₹18L',
    tier: 'Low',
    notes: 'Domestic apparel stock.',
  },
  {
    id: 'bin-11',
    num: '11',
    code: 'Bin 11',
    item: 'Knitted Interlock Lots',
    category: 'Finished Goods',
    sheetQty: 390,
    actualQty: 390,
    unitLabel: 'rolls',
    valueLakhs: 14,
    valueFormatted: '₹14,00,000',
    shortValue: '₹14L',
    tier: 'Low',
    notes: 'Standard finished lots.',
  },
  {
    id: 'bin-12',
    num: '12',
    code: 'Bin 12',
    item: 'Loom Spare Parts & Bobbins',
    category: 'Stores & Spares',
    sheetQty: 1450,
    actualQty: 1450,
    unitLabel: 'pcs',
    valueLakhs: 9,
    valueFormatted: '₹9,00,000',
    shortValue: '₹9L',
    tier: 'Low',
    notes: 'Maintenance spares.',
  },
  {
    id: 'bin-13',
    num: '13',
    code: 'Bin 13',
    item: 'Mercerised Cotton Yarn Cones',
    category: 'Finished Goods',
    sheetQty: 640,
    actualQty: 640,
    unitLabel: 'cartons',
    valueLakhs: 30,
    valueFormatted: '₹30,00,000',
    shortValue: '₹30L',
    tier: 'Medium',
    notes: 'Medium-value yarn cartons — test count agrees.',
  },
  {
    id: 'bin-14',
    num: '14',
    code: 'Bin 14',
    item: 'Raw Cotton (Long-Staple Grade A)',
    category: 'Raw Material',
    sheetQty: 1420,
    actualQty: 1240,
    unitLabel: 'units',
    valueLakhs: 185,
    valueFormatted: '₹1,85,00,000',
    shortValue: '₹1.85 Cr',
    tier: 'High',
    hasWhiteout: true,
    priorYearFlag: true,
    notes:
      'HIGH RISK (prior year discrepancy). Visible whiteout on count sheet: 1,240 overwritten to 1,420 (+180 units = ₹8,10,000 overstatement!).',
  },
  {
    id: 'bin-15',
    num: '15',
    code: 'Bin 15',
    item: 'Bleached Terry Towelling Stock',
    category: 'Finished Goods',
    sheetQty: 480,
    actualQty: 480,
    unitLabel: 'bales',
    valueLakhs: 25,
    valueFormatted: '₹25,00,000',
    shortValue: '₹25L',
    tier: 'Low',
    notes: 'Ready for regional dispatch.',
  },
  {
    id: 'bin-16',
    num: '16',
    code: 'Bin 16',
    item: 'Organic Unbleached Yarn',
    category: 'Work-in-Progress',
    sheetQty: 410,
    actualQty: 410,
    unitLabel: 'cartons',
    valueLakhs: 20,
    valueFormatted: '₹20,00,000',
    shortValue: '₹20L',
    tier: 'Low',
    notes: 'Certified organic yarn lots.',
  },
  {
    id: 'bin-17',
    num: '17',
    code: 'Bin 17',
    item: 'Lycra Blend Denim Twill',
    category: 'Finished Goods',
    sheetQty: 350,
    actualQty: 350,
    unitLabel: 'rolls',
    valueLakhs: 16,
    valueFormatted: '₹16,00,000',
    shortValue: '₹16L',
    tier: 'Low',
    notes: 'Denim weave rolls.',
  },
  {
    id: 'bin-18',
    num: '18',
    code: 'Bin 18',
    item: 'Slub Yarn Export Lots',
    category: 'Finished Goods',
    sheetQty: 290,
    actualQty: 290,
    unitLabel: 'cartons',
    valueLakhs: 12,
    valueFormatted: '₹12,00,000',
    shortValue: '₹12L',
    tier: 'Low',
    notes: 'Specialty slub yarn.',
  },
  {
    id: 'bin-19',
    num: '19',
    code: 'Bin 19',
    item: 'Viscose Rayon Staple',
    category: 'Raw Material',
    sheetQty: 260,
    actualQty: 260,
    unitLabel: 'bales',
    valueLakhs: 11,
    valueFormatted: '₹11,00,000',
    shortValue: '₹11L',
    tier: 'Low',
    notes: 'Viscose blend raw stock.',
  },
  {
    id: 'bin-20',
    num: '20',
    code: 'Bin 20',
    item: 'Ring-Spun Hosiery Yarn',
    category: 'Finished Goods',
    sheetQty: 210,
    actualQty: 210,
    unitLabel: 'cartons',
    valueLakhs: 7,
    valueFormatted: '₹7,00,000',
    shortValue: '₹7L',
    tier: 'Low',
    notes: 'Tiruppur knitwear lots.',
  },
  {
    id: 'bin-21',
    num: '21',
    code: 'Bin 21',
    item: 'Warp Beam Assemblies (WIP)',
    category: 'Work-in-Progress',
    sheetQty: 140,
    actualQty: 140,
    unitLabel: 'beams',
    valueLakhs: 9,
    valueFormatted: '₹9,00,000',
    shortValue: '₹9L',
    tier: 'Low',
    notes: 'Prepared loom beams.',
  },
  {
    id: 'bin-22',
    num: '22',
    code: 'Bin 22',
    item: 'Specialty Yarn (Export Grade)',
    category: 'Finished Goods',
    sheetQty: 860,
    actualQty: 860,
    unitLabel: 'sacks',
    valueLakhs: 210,
    valueFormatted: '₹2,10,00,000',
    shortValue: '₹2.10 Cr',
    tier: 'High',
    isLocked: true,
    waterDamageLakhs: 35,
    notes:
      'HIGH VALUE (₹2.10 Cr) & LOCKED! Manager on leave until April 5. Unlock via Storekeeper query (assistant manager spare key) to uncover ₹35,00,000 water damage from roof leak!',
  },
  {
    id: 'bin-23',
    num: '23',
    code: 'Bin 23',
    item: 'Combed Compact Yarn 60s',
    category: 'Finished Goods',
    sheetQty: 340,
    actualQty: 340,
    unitLabel: 'cartons',
    valueLakhs: 13,
    valueFormatted: '₹13,00,000',
    shortValue: '₹13L',
    tier: 'Low',
    notes: 'Clean finished inventory.',
  },
  {
    id: 'bin-24',
    num: '24',
    code: 'Bin 24',
    item: 'Cotton Waste & Comber Noil',
    category: 'By-Product',
    sheetQty: 220,
    actualQty: 220,
    unitLabel: 'bales',
    valueLakhs: 5,
    valueFormatted: '₹5,00,000',
    shortValue: '₹5L',
    tier: 'Low',
    notes: 'Saleable spinning by-product.',
  },
];

// --- SA 550 "The Hidden Web" (Related Parties — WP-E4) Structured Data ---
export interface Sa550RegistryRecord {
  id: 'sri-balaji' | 'sundar-yarns' | 'kaveri-traders';
  companyName: string;
  cin: string;
  directors: string[];
  shareholding: string[];
  registeredOffice: string;
  indAs24Relationship: string;
  disclosedByMgmt: boolean;
  keywords: string[];
  findingSummary: string;
}

export const SA550_REGISTRY_RECORDS: Sa550RegistryRecord[] = [
  {
    id: 'sri-balaji',
    companyName: 'SRI BALAJI TRADERS PVT LTD',
    cin: 'U72900MH2021PTC0DEMO',
    directors: [
      'Rajesh Agarwal (Anil Khanna’s sister Sunita’s husband — brother-in-law)',
      'Lakshmi Khanna (Anil Khanna’s brother Ramesh’s wife — sister-in-law)',
    ],
    shareholding: ['Rajesh Agarwal — 60%', 'Lakshmi Khanna — 40%'],
    registeredOffice: '3rd Floor, Kaveri House, Coimbatore (IDENTICAL to Kaveri Spinning!)',
    indAs24Relationship:
      'Related Party under Ind AS 24 ¶9(b)(vi) — controlled by close family members of KMP (MD Anil Khanna).',
    disclosedByMgmt: false,
    keywords: ['sri balaji', 'balaji', 'rajesh', 'agarwal', 'lakshmi', 'traders'],
    findingSummary:
      'UNDISCLOSED RELATED PARTY! Owned 60% by MD’s brother-in-law (Rajesh Agarwal) & 40% by sister-in-law (Lakshmi Khanna) at Kaveri Spinning’s exact address.',
  },
  {
    id: 'sundar-yarns',
    companyName: 'SUNDAR YARNS PVT LTD',
    cin: 'U72900MH2021PTC0DEMO',
    directors: ['Rajesh Agarwal', 'Lakshmi Khanna'],
    shareholding: ['Sri Balaji Traders Pvt Ltd — 100% (Wholly-Owned Subsidiary)'],
    registeredOffice: 'Plot 8, Avinashi Spinning Belt, Coimbatore',
    indAs24Relationship:
      'Related Party under Ind AS 24 — 100% subsidiary of a related party (Sri Balaji Traders Pvt Ltd).',
    disclosedByMgmt: false,
    keywords: ['sundar', 'yarns', 'sundar yarns', 'subsidiary', 'rajesh', 'lakshmi'],
    findingSummary:
      'UNDISCLOSED RELATED PARTY! Wholly-owned subsidiary of Sri Balaji Traders — subsidiaries of related parties are also related parties under Ind AS 24.',
  },
  {
    id: 'kaveri-traders',
    companyName: 'KAVERI TRADERS PVT LTD',
    cin: 'U72900MH2021PTC0DEMO',
    directors: ['Anil Khanna (MD)', 'Meera Khanna (Spouse)'],
    shareholding: ['Kaveri Spinning & Weaves Ltd — 100%'],
    registeredOffice: '2nd Floor, Kaveri House, Coimbatore',
    indAs24Relationship:
      'Wholly-owned subsidiary (Disclosed by management · Dormant, no FY26 transactions).',
    disclosedByMgmt: true,
    keywords: ['kaveri traders', 'kaveri', 'anil', 'meera', 'dormant'],
    findingSummary:
      'CONFIRMED DISCLOSURE. 100% subsidiary of Kaveri Spinning — dormant for 3 years (no FY 2025–26 transactions).',
  },
];

export const SA550_SHAREHOLDERS = [
  { name: 'Anil Khanna', relation: 'Managing Director (KMP)', stake: '35%', pct: 35, flagged: false },
  { name: 'Meera Khanna', relation: 'Anil Khanna’s wife', stake: '15%', pct: 15, flagged: false },
  { name: 'Sunita Khanna', relation: 'Anil Khanna’s sister (married to Rajesh Agarwal)', stake: '10%', pct: 10, flagged: false },
  { name: 'Ramesh Khanna', relation: 'Anil Khanna’s brother (married to Lakshmi Khanna)', stake: '8%', pct: 8, flagged: false },
  { name: 'Sri Balaji Traders Pvt Ltd', relation: 'UNDISCLOSED RELATED PARTY · #1 Customer & 7% Shareholder!', stake: '7%', pct: 7, flagged: true },
  { name: 'Public & Institutional Shareholders', relation: 'Listed equity float', stake: '25%', pct: 25, flagged: false },
];

export interface Sa550DisclosureItem {
  id: 'sales' | 'purchases' | 'loan' | 'property' | 'shareholding';
  label: string;
  amountLabel: string;
  amountCrores: number;
  pctOfMateriality: string;
  requiredDisclosure: string;
  misstatementLakhs: number;
}

export const SA550_DISCLOSURE_ITEMS: Sa550DisclosureItem[] = [
  {
    id: 'sales',
    label: 'Sales to Sri Balaji Traders',
    amountLabel: '₹3.20 Cr',
    amountCrores: 3.2,
    pctOfMateriality: '533% of ₹60L materiality (18% of revenue)',
    requiredDisclosure: 'Nature of relationship (close family KMP), ₹3.20 Cr amount, 90-day credit terms & outstanding balance',
    misstatementLakhs: 0,
  },
  {
    id: 'purchases',
    label: 'Purchases from Sundar Yarns',
    amountLabel: '₹2.80 Cr',
    amountCrores: 2.8,
    pctOfMateriality: '467% of ₹60L materiality (22% of purchases)',
    requiredDisclosure: 'Nature of relationship (subsidiary of Sri Balaji), ₹2.80 Cr amount, terms & non-arm’s-length ₹24L price premium',
    misstatementLakhs: 24,
  },
  {
    id: 'loan',
    label: 'Unsecured 0% Loan to Sri Balaji Traders',
    amountLabel: '₹1.50 Cr',
    amountCrores: 1.5,
    pctOfMateriality: '250% of ₹60L materiality',
    requiredDisclosure: 'Loan amount ₹1.50 Cr, 0% interest rate, unsecured/on-demand terms, relationship & ₹13.5L interest foregone',
    misstatementLakhs: 13.5,
  },
  {
    id: 'property',
    label: 'Sale of Coimbatore Warehouse to Sri Balaji',
    amountLabel: '₹4.20 Cr',
    amountCrores: 4.2,
    pctOfMateriality: '700% of ₹60L materiality',
    requiredDisclosure: 'Sale price ₹4.20 Cr, relationship, outside normal course, NOT arm’s length (independent valuation ₹3.60 Cr → ₹60L benefit)',
    misstatementLakhs: 60,
  },
  {
    id: 'shareholding',
    label: 'Sri Balaji Traders’ 7% Equity Shareholding',
    amountLabel: '7% Equity',
    amountCrores: 0,
    pctOfMateriality: 'Material qualitatively (Ind AS 24 & Schedule III)',
    requiredDisclosure: 'Related-party shareholding pattern (7% held by MD’s family-controlled entity) & promoter-group linkage',
    misstatementLakhs: 0,
  },
];

// --- SA 570 "The Distress Signal" (Going Concern — WP-E5) Structured Data ---
export interface Sa570CovenantItem {
  id: 'debt-equity' | 'current-ratio' | 'interest-coverage';
  clause: string;
  label: string;
  requiredLabel: string;
  actualLabel: string;
  breachNote: string;
}

export const SA570_COVENANTS: Sa570CovenantItem[] = [
  {
    id: 'debt-equity',
    clause: 'Clause 14.2(a)',
    label: 'Debt-Equity Ratio',
    requiredLabel: '≤ 2.50 : 1',
    actualLabel: '2.79 : 1',
    breachNote: 'Breached by 0.29 (11.6% above ceiling) — management falsely claimed 2.30.',
  },
  {
    id: 'current-ratio',
    clause: 'Clause 14.2(b)',
    label: 'Current Ratio',
    requiredLabel: '≥ 1.00 : 1',
    actualLabel: '0.80 : 1',
    breachNote: 'Breached by 0.20 — current liabilities (₹22.8 Cr) exceed current assets (₹18.2 Cr) by ₹4.6 Cr.',
  },
  {
    id: 'interest-coverage',
    clause: 'Clause 14.2(c)',
    label: 'Interest Coverage Ratio',
    requiredLabel: '≥ 1.50 : 1',
    actualLabel: '0.89 : 1',
    breachNote: 'Breached by 0.61 — EBIT (₹2.4 Cr) cannot even cover ₹2.7 Cr annual interest.',
  },
];

export interface Sa570RepMissingElement {
  id: 'uncertainty' | 'plans' | 'hdfc-status' | 'board-approval';
  label: string;
  why: string;
}

export const SA570_REP_MISSING_ELEMENTS: Sa570RepMissingElement[] = [
  {
    id: 'uncertainty',
    label: 'Acknowledgment of Material Uncertainty & Covenant Breach',
    why: 'Management must explicitly acknowledge the Deccan Commercial Bank debt covenant breach and Sri Balaji receivable impairment.',
  },
  {
    id: 'plans',
    label: 'Description of Future Mitigation Plans',
    why: 'SA 570 ¶16(e) requires written confirmation of management’s plans for future action and their feasibility.',
  },
  {
    id: 'hdfc-status',
    label: 'Written Status of the ₹8 Crore Deccan Commercial Bank Loan Application',
    why: 'If management relies on the Deccan Commercial Bank loan, they must state in writing that the application is pending and unsanctioned.',
  },
  {
    id: 'board-approval',
    label: 'Board of Directors Approval of the Going Concern Plan',
    why: 'Formal Board authorization confirms governance oversight over the going concern assessment and disclosures.',
  },
];

// --- SA 700/705 "The Report" (WP-R1) Consolidated Findings & Report Builder Data ---
export interface Sa700FindingItem {
  id: string;
  sourceSa: string;
  area: string;
  description: string;
  amountLakhs: number;
  amountFormatted: string;
  type: 'Factual' | 'Judgmental' | 'Projected';
  status: 'Corrected' | 'Uncorrected';
  basisClause: string;
}

export const SA700_AUDIT_FINDINGS: Sa700FindingItem[] = [
  {
    id: 'f-tb18',
    sourceSa: 'SA 505',
    area: 'Debtors / Revenue',
    description: 'TB-18 Fictitious year-end sale (no dispatch / GRN)',
    amountLakhs: 7.0,
    amountFormatted: '₹7,00,000',
    type: 'Factual',
    status: 'Corrected',
    basisClause: 'Corrected by management during fieldwork — excluded from uncorrected Basis total.',
  },
  {
    id: 'f-bin14',
    sourceSa: 'SA 501',
    area: 'Inventory',
    description: 'Bin 14 whiteout tampering overstatement (1,420 vs 1,240 units)',
    amountLakhs: 8.1,
    amountFormatted: '₹8,10,000',
    type: 'Factual',
    status: 'Corrected',
    basisClause: 'Corrected by management during fieldwork — excluded from uncorrected Basis total.',
  },
  {
    id: 'f-bin22',
    sourceSa: 'SA 501',
    area: 'Inventory',
    description: 'Bin 22 water-damaged export fabric bales not written down to NRV',
    amountLakhs: 35.0,
    amountFormatted: '₹35,00,000',
    type: 'Factual',
    status: 'Uncorrected',
    basisClause: 'Inventory overstated by ₹35,00,000 (water-damaged export fabric bales in Bin 22 not written down under Ind AS 2).',
  },
  {
    id: 'f-coldchain',
    sourceSa: 'SA 501',
    area: 'Inventory',
    description: 'ColdChain Logistics third-party damaged goods not written down',
    amountLakhs: 8.5,
    amountFormatted: '₹8,50,000',
    type: 'Factual',
    status: 'Uncorrected',
    basisClause: 'Third-party inventory at ColdChain Logistics overstated by ₹8,50,000 for confirmed damaged stock.',
  },
  {
    id: 'f-sundar',
    sourceSa: 'SA 550',
    area: 'Purchases (RPT)',
    description: 'Sundar Yarns related-party yarn purchase premium above arm’s length',
    amountLakhs: 24.0,
    amountFormatted: '₹24,00,000',
    type: 'Judgmental',
    status: 'Uncorrected',
    basisClause: 'Undisclosed related-party purchases from Sundar Yarns (subsidiary of Sri Balaji) include ₹24,00,000 non-arm’s-length premium; Ind AS 24 disclosures omitted.',
  },
  {
    id: 'f-loan-int',
    sourceSa: 'SA 550',
    area: 'Loans & Advances (RPT)',
    description: 'Interest foregone on ₹1.50 Cr interest-free loan to Sri Balaji Traders',
    amountLakhs: 13.5,
    amountFormatted: '₹13,50,000',
    type: 'Judgmental',
    status: 'Uncorrected',
    basisClause: 'Interest income understated by ₹13,50,000 on an undisclosed ₹1.50 crore 0% related-party loan to Sri Balaji Traders.',
  },
  {
    id: 'f-property',
    sourceSa: 'SA 550',
    area: 'Property / PPE (RPT)',
    description: 'Property sale to Sri Balaji overvalued vs independent valuation (₹4.2 Cr vs ₹3.6 Cr)',
    amountLakhs: 60.0,
    amountFormatted: '₹60,00,000',
    type: 'Judgmental',
    status: 'Uncorrected',
    basisClause: 'Gain on related-party property sale to Sri Balaji Traders overstated by ₹60,00,000 relative to independent fair valuation.',
  },
  {
    id: 'f-cutoff',
    sourceSa: 'SA 530 / SA 520',
    area: 'Revenue',
    description: 'Projected year-end revenue cut-off misstatement across Q4 dispatches',
    amountLakhs: 15.0,
    amountFormatted: '₹15,00,000',
    type: 'Projected',
    status: 'Uncorrected',
    basisClause: 'Revenue overstated by ₹15,00,000 (projected cut-off error from substantive sampling and analytical testing).',
  },
  {
    id: 'f-zenith',
    sourceSa: 'SA 560',
    area: 'Debtors',
    description: 'Zenith Fabrics March 15 bankruptcy (unrecorded adjusting bad-debt write-off)',
    amountLakhs: 185.0,
    amountFormatted: '₹1,85,00,000',
    type: 'Factual',
    status: 'Uncorrected',
    basisClause: 'Trade receivables overstated by ₹1,85,00,000 for Zenith Fabrics Ltd., which entered bankruptcy on March 15 prior to year-end (SA 560 adjusting event).',
  },
  {
    id: 'f-insurance',
    sourceSa: 'SA 560',
    area: 'Receivables / Other Assets',
    description: 'Bin 22 insurance claim formally rejected (unadjusted non-recoverable claim)',
    amountLakhs: 35.0,
    amountFormatted: '₹35,00,000',
    type: 'Factual',
    status: 'Uncorrected',
    basisClause: 'Other current assets overstated by ₹35,00,000 for a formally rejected Bin 22 flood insurance claim (SA 560 adjusting event).',
  },
  {
    id: 'f-legal',
    sourceSa: 'SA 560',
    area: 'Provisions / Litigation',
    description: 'April 15 High Court judgment against Kaveri (unrecorded ₹1.10 Cr legal liability)',
    amountLakhs: 110.0,
    amountFormatted: '₹1,10,00,000',
    type: 'Factual',
    status: 'Uncorrected',
    basisClause: 'Provisions understated by ₹1,10,00,000 following the April 15 High Court judgment on pre-year-end commercial litigation (SA 560 adjusting event).',
  },
];

export interface Sa700ParagraphItem {
  id: string;
  code: string;
  title: string;
  saRef: string;
  correctSlotId: string | null; // null if trap
  isTrap: boolean;
  trapReason?: string;
  previewText: string;
}

export const SA700_PARAGRAPH_LIBRARY: Sa700ParagraphItem[] = [
  {
    id: 'para-B',
    code: 'B',
    title: 'Adverse Opinion Paragraph',
    saRef: 'SA 700 ¶23 · SA 705 ¶8',
    correctSlotId: 'slot-1',
    isTrap: false,
    previewText:
      'In our opinion, because of the significance of the matters discussed in the Basis for Adverse Opinion section of our report, the accompanying financial statements do NOT give a true and fair view in conformity with Ind AS.',
  },
  {
    id: 'para-G',
    code: 'G',
    title: 'Basis for Adverse Opinion (Specific Misstatements)',
    saRef: 'SA 705 ¶20–21',
    correctSlotId: 'slot-2',
    isTrap: false,
    previewText:
      'As detailed in our quantified schedule, uncorrected misstatements aggregating ₹4,86,00,000 (810% of ₹60,00,000 materiality) across Inventory, Purchases, Loans, Property, Revenue, Debtors, and Provisions render the financial statements materially and pervasively misstated.',
  },
  {
    id: 'para-C',
    code: 'C',
    title: 'Sufficient Appropriate Audit Evidence Statement',
    saRef: 'SA 700 ¶28(d)',
    correctSlotId: 'slot-3',
    isTrap: false,
    previewText:
      'We believe that the audit evidence we have obtained is sufficient and appropriate to provide a basis for our Adverse Opinion.',
  },
  {
    id: 'para-A',
    code: 'A',
    title: 'Conducted in Accordance with SAs (ICAI)',
    saRef: 'SA 700 ¶28(a)',
    correctSlotId: 'slot-4',
    isTrap: false,
    previewText:
      'We conducted our audit in accordance with the Standards on Auditing (SAs) specified under section 143(10) of the Companies Act, 2013 issued by the Institute of Chartered Accountants of India (ICAI).',
  },
  {
    id: 'para-F',
    code: 'F',
    title: 'Independence & ICAI Code of Ethics Statement',
    saRef: 'SA 700 ¶28(c)',
    correctSlotId: 'slot-5',
    isTrap: false,
    previewText:
      'We are independent of the Company in accordance with the Code of Ethics issued by ICAI together with the ethical requirements relevant to our audit, and we have fulfilled our other ethical responsibilities.',
  },
  {
    id: 'para-D',
    code: 'D',
    title: 'Material Uncertainty Related to Going Concern / EOM',
    saRef: 'SA 706 ¶8 · SA 570 ¶22',
    correctSlotId: 'slot-6',
    isTrap: false,
    previewText:
      'We draw attention to Note 35 in the financial statements, which indicates that Kaveri Spinning & Weaves Ltd. breached all three Deccan Commercial Bank debt covenants (D/E 2.79, Current 0.80, Interest Coverage 0.89) with a ₹19.7 crore cash shortfall, creating a material uncertainty that may cast significant doubt on the Company’s ability to continue as a going concern.',
  },
  {
    id: 'para-E',
    code: 'E',
    title: 'Responsibilities of Management & TCWG',
    saRef: 'SA 700 ¶33–36',
    correctSlotId: 'slot-7',
    isTrap: false,
    previewText:
      'The Company’s Board of Directors is responsible for the preparation and fair presentation of these financial statements in accordance with Ind AS, maintenance of adequate internal financial controls, and assessing the Company’s ability to continue as a going concern.',
  },
  {
    id: 'para-H',
    code: 'H',
    title: '“The financial statements are 100% accurate” (TRAP)',
    saRef: 'VIOLATES SA 200 ¶5',
    correctSlotId: null,
    isTrap: true,
    trapReason:
      'Auditors NEVER certify 100% accuracy! SA 200 ¶5 provides reasonable assurance, not absolute assurance.',
    previewText:
      'We hereby guarantee and certify that the financial statements of Kaveri Spinning & Weaves Ltd. are 100% accurate and completely free from any error or fraud.',
  },
  {
    id: 'para-I',
    code: 'I',
    title: '“We express no opinion on the financial statements” (TRAP)',
    saRef: 'VIOLATES SA 705 ¶9',
    correctSlotId: null,
    isTrap: true,
    trapReason:
      'Disclaimer wording (“express no opinion”) applies ONLY to pervasive scope limitations — here you HAVE sufficient evidence proving ₹4.86 Cr of misstatements (Adverse Opinion)!',
    previewText:
      'Because of the significance of the matters described above, we have not been able to obtain sufficient appropriate audit evidence and accordingly we do not express an opinion on these financial statements.',
  },
];

export const SA700_REPORT_BUILDER_SLOTS: {
  id: string;
  order: number;
  label: string;
  saRef: string;
  expectedParaId: string;
  isAutoFilled?: boolean;
  autoText?: string;
}[] = [
  {
    id: 'slot-1',
    order: 1,
    label: 'Opinion Section (MUST BE FIRST)',
    saRef: 'SA 700 ¶23',
    expectedParaId: 'para-B',
  },
  {
    id: 'slot-2',
    order: 2,
    label: 'Basis for Adverse Opinion (Specific Quantified Findings)',
    saRef: 'SA 705 ¶20–21',
    expectedParaId: 'para-G',
  },
  {
    id: 'slot-3',
    order: 3,
    label: 'Sufficient Appropriate Audit Evidence Statement',
    saRef: 'SA 700 ¶28(d)',
    expectedParaId: 'para-C',
  },
  {
    id: 'slot-4',
    order: 4,
    label: 'Conducted in Accordance with SAs (ICAI)',
    saRef: 'SA 700 ¶28(a)',
    expectedParaId: 'para-A',
  },
  {
    id: 'slot-5',
    order: 5,
    label: 'Independence & Ethical Requirements',
    saRef: 'SA 700 ¶28(c)',
    expectedParaId: 'para-F',
  },
  {
    id: 'slot-6',
    order: 6,
    label: 'Going Concern Emphasis of Matter (Note 35)',
    saRef: 'SA 706 ¶8 · SA 570 ¶22',
    expectedParaId: 'para-D',
  },
  {
    id: 'slot-7',
    order: 7,
    label: 'Responsibilities of Management & Those Charged with Governance',
    saRef: 'SA 700 ¶33–36',
    expectedParaId: 'para-E',
  },
  {
    id: 'slot-8',
    order: 8,
    label: 'Auditor’s Responsibilities for the Audit of the Financial Statements',
    saRef: 'SA 700 ¶38–40 (Auto-Filled)',
    expectedParaId: 'auto-auditor-resp',
    isAutoFilled: true,
    autoText:
      'Our objectives are to obtain reasonable assurance about whether the financial statements as a whole are free from material misstatement, whether due to fraud or error, and to issue an auditor’s report that includes our opinion. Reasonable assurance is a high level of assurance, but is not a guarantee that an audit conducted in accordance with SAs will always detect a material misstatement when it exists.',
  },
];

// --- SA 230 "The Paper Trail" (WP-REV) Working Paper Review Data ---
export interface Sa230FlawSpec {
  id: string;
  wpCode: 'WP-01' | 'WP-02' | 'WP-03';
  snippet: string;
  saRef: string;
  redPenNum: string;
  title: string;
  explanation: string;
}

export const SA230_WP01_FLAWS: Sa230FlawSpec[] = [
  {
    id: 'preparer-date',
    wpCode: 'WP-01',
    snippet: 'Prepared by: Arjun  |  Date: [Blank]',
    saRef: 'SA 230 ¶9',
    redPenNum: 'Red Pen #1',
    title: 'Missing Full Identity, Designation & Preparation Date',
    explanation:
      'SA 230 ¶9 requires audit documentation to record who performed the audit work (full name/initials & designation) and the exact date such work was completed.',
  },
  {
    id: 'identifying-chars',
    wpCode: 'WP-01',
    snippet: 'Procedure: Sent confirmations to 15 debtors.',
    saRef: 'SA 230 ¶8(b)',
    redPenNum: 'Red Pen #2',
    title: 'Missing Identifying Characteristics of Items Tested',
    explanation:
      'SA 230 ¶8(b) requires documenting the identifying characteristics of the specific items tested — which 15 debtors and what selection basis (e.g., top 15 high-value balances or random sample) so an experienced auditor can re-perform or trace the work.',
  },
  {
    id: 'unsupported-conclusion',
    wpCode: 'WP-01',
    snippet: 'Evidence: Received 12 replies.  |  Conclusion: Debtors exist.',
    saRef: 'SA 230 ¶8(c)',
    redPenNum: 'Red Pen #3',
    title: 'Unsupported Conclusion Ignoring 3 Non-Responses',
    explanation:
      'SA 230 ¶8(c) requires the conclusion to align with the results of audit procedures. You cannot conclude “Debtors exist” when 3 out of 15 confirmations went unanswered without documenting the alternative procedures performed for those 3 non-responders.',
  },
];

export const SA230_WP02_FLAWS: Sa230FlawSpec[] = [
  {
    id: 'late-date',
    wpCode: 'WP-02',
    snippet: 'Date: May 15 (Audit report date is May 10)',
    saRef: 'SA 230 ¶7',
    redPenNum: 'Red Pen #4',
    title: 'Violation of Timely Preparation (Dated After Audit Report)',
    explanation:
      'SA 230 ¶7 mandates preparing audit documentation on a timely basis. Preparing a working paper 5 days AFTER the audit report was signed suggests retroactive fabrication to cover missing evidence — and backdating it would be an ethical breach.',
  },
  {
    id: 'blank-reviewer',
    wpCode: 'WP-02',
    snippet: 'Reviewed by: [Blank]',
    saRef: 'SA 230 ¶9',
    redPenNum: 'Red Pen #1',
    title: 'Missing Reviewer Sign-Off & Review Date',
    explanation:
      'SA 230 ¶9 requires documenting who reviewed the audit work performed and the date and extent of such review. As Audit Senior, you must sign and date the review block.',
  },
  {
    id: 'photos-only',
    wpCode: 'WP-02',
    snippet: 'Evidence: Took photos of Bin 14 and Bin 22.',
    saRef: 'SA 230 ¶8(a)',
    redPenNum: 'Red Pen #3',
    title: 'Fails Experienced Auditor Test (Photos Without Count Sheets/Variances)',
    explanation:
      'SA 230 ¶8(a): Raw photos alone do not document an audit procedure. Where is the physical count sheet, book-vs-physical variance schedule, and documentation of the Bin 14 whiteout tampering and Bin 22 water damage?',
  },
];

export const SA230_WP03_FLAWS: Sa230FlawSpec[] = [
  {
    id: 'missing-judgment',
    wpCode: 'WP-03',
    snippet: 'Conclusion: Management’s provision of ₹1.2 Cr is adequate.',
    saRef: 'SA 230 ¶8(c)',
    redPenNum: 'Red Pen #5',
    title: 'Undocumented Significant Professional Judgment (Ind AS 37)',
    explanation:
      'SA 230 ¶8(c) mandates documenting significant professional judgments and how the conclusion was reached. External counsel stated “possible” while management booked ₹1.2 Cr — the WP must record the exact Ind AS 37 rationale explaining why ₹1.2 Cr was accepted.',
  },
  {
    id: 'mgmt-rep-evidence',
    wpCode: 'WP-03',
    snippet: 'Evidence: [Attached Management Representation Letter]',
    saRef: 'SA 230 ¶8 & SA 580 ¶4',
    redPenNum: 'Red Pen #3',
    title: 'Management Representation Used as Substitute for Audit Evidence',
    explanation:
      'Under SA 230 and SA 580, a management representation letter NEVER substitutes for sufficient appropriate audit evidence. The external lawyer’s updated confirmation letter and management’s Ind AS 37 calculation schedule must be attached.',
  },
];

// --- Level 3 "The Audit War Room" (WP-WAR) Dialogue & Triage Data ---
export interface WarRoomQuestionSpec {
  id: string;
  label: string;
  saTag: string;
  isRelevant: boolean;
  responseText: string;
  findingTag?: string;
  unlockNote: string;
}

export const WAR_ROOM_RAMESH_QUESTIONS: WarRoomQuestionSpec[] = [
  {
    id: 'salary',
    label: '“Are you happy with your salary?”',
    saTag: 'Irrelevant · Non-Evidence',
    isRelevant: false,
    responseText:
      'Ramesh frowns awkwardly: “Sir, what does my pay have to do with stock? Please let’s stick to the warehouse register.”',
    unlockNote: 'Irrelevant question! Wastes goodwill (−8 Skepticism, −6 Client Mood) and yields zero SA 500 audit evidence.',
  },
  {
    id: 'bin14-whiteout',
    label: '“Why is Bin 14’s count sheet showing whiteout?”',
    saTag: 'Relevant · SA 500 / SA 501',
    isRelevant: true,
    responseText:
      'Ramesh stammers and avoids eye contact: “Oh, that was just a clerical error… I corrected 1,240 to 1,420 units after checking my rough notebook.”',
    findingTag: 'HIGH RISK: Bin 14 Whiteout Evidence Trail Unlocked (₹8.10L Overstatement)',
    unlockNote: 'Unlocked the Bin 14 Whiteout Evidence Trail! (+20 War Room pts, +10 Compliance)',
  },
  {
    id: 'warehouse-keys',
    label: '“Who has access to the warehouse keys?”',
    saTag: 'Relevant · SA 315 Controls',
    isRelevant: true,
    responseText:
      'Ramesh replies: “Usually I hold the main key, though the Warehouse Manager keeps a spare key for Bin 22’s locked bay — and sometimes dispatch supervisors borrow it without a log.”',
    findingTag: 'SA 315 Control Finding: Unlogged Spare Key Access to High-Value Bays',
    unlockNote: 'Documented physical custody & access-control weakness under SA 315.',
  },
  {
    id: 'auto-machine',
    label: '“Is the new automated counting machine working well?”',
    saTag: 'Relevant · SA 315 Walkthrough',
    isRelevant: true,
    responseText:
      'Ramesh admits: “The barcode counter works for routine yarn rolls, sir, but on high-value bales we still enter final totals manually onto paper count sheets.”',
    findingTag: 'SA 315 Finding: Manual Override Bypasses Automated Barcode Counter',
    unlockNote: 'Confirmed automated stock counter does not prevent manual count-sheet tampering.',
  },
];

export const WAR_ROOM_SURESH_QUESTIONS: WarRoomQuestionSpec[] = [
  {
    id: 'cfo-invoices',
    label: '“Show me the invoices approved by the CFO instead of the MD.”',
    saTag: 'Relevant · SA 500 / SA 315 SOD',
    isRelevant: true,
    responseText:
      'Suresh pulls a folder from under his desk: “Actually, there were 3 big payments totaling ₹64 lakh that CFO Ananya Rao approved directly last month while bypassing MD sign-off. Here are the vouchers.”',
    findingTag: 'CONTROL WEAKNESS: Segregation of Duties Override (3 Unapproved High-Value Payments)',
    unlockNote: 'Discovered AP Segregation of Duties Control Weakness! (+15 War Room pts, +8 Skepticism)',
  },
  {
    id: 'sri-balaji',
    label: '“Do you know Sri Balaji Traders?”',
    saTag: 'Relevant · SA 550 / Fraud Risk',
    isRelevant: true,
    responseText:
      'Suresh lowers his voice: “Yes, they are one of our biggest counterparties. Even when invoices are missing GRNs, the MD personally told me to fast-track their payments.”',
    findingTag: 'FRAUD / RPT RISK: MD Management Override Fast-Tracking Sri Balaji Payments',
    unlockNote: 'Uncovered Management Override & Related-Party Fraud Indicator (SA 315 / SA 550).',
  },
  {
    id: 'lunch-break',
    label: '“How long is your lunch break?”',
    saTag: 'Irrelevant · Non-Evidence',
    isRelevant: false,
    responseText:
      'Suresh sighs exhaustedly: “Sir, I barely get 20 minutes between vendor calls. I have 40 bills pending if we’re done.”',
    unlockNote: 'Irrelevant question! (−8 Skepticism, −6 Client Mood) — ask targeted SA 315 control & fraud inquiries.',
  },
];






