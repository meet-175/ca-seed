/**
 * SA 330 — "The Control Room" | Engagement Dataset & Scoring Types
 *
 * README / WIRING GUIDE:
 * - Exports `ENGAGEMENT_BRIEF`, `RISK_CONTROL_POOL` (all 8 typed risk dossiers with 2 controls each,
 *   substantive procedures, decoys, trap alerts, and SA 330/315/500/530 statutory citations), and
 *   `selectEngagementRisks()` which draws 4 balanced risks (2 Significant + 2 Normal) whose ideal
 *   token spend sits right around 17–18 tokens out of the 24-token budget.
 * - Consumed by `src/components/workbenches/RiskControlWorkbench.tsx`.
 * - Expected `onComplete` payload type: `RiskControlResult`.
 */

export type RiskRating = 'Significant' | 'Normal';

export type ResponsePath = 'A' | 'B' | 'C';

export type TestType =
  | 'None'
  | 'Inquiry'
  | 'Observation'
  | 'Inspection'
  | 'Reperformance';

export type SampleSize = 'None' | 'Small' | 'Medium' | 'Large';

export type TestTiming = 'Interim' | 'Year-end';

export type ControlDesignVerdict = 'Adequate' | 'Deficient';

export type TimingRule = 'any' | 'interim-ok' | 'year-end-required';

export interface RiskControlControl {
  id: string;
  riskId: string;
  code: string;
  title: string;
  owner: string;
  description: string;
  designVerdict: ControlDesignVerdict;
  deficiencyReason: string;
  isRedHerring: boolean;
  worthTesting: boolean;
}

export interface SubstantiveProcedureCard {
  id: string;
  riskId: string;
  label: string;
  detail: string;
  isCorrect: boolean;
  isSecondaryCorrect?: boolean;
  isDecoyFor?: string;
}

export interface RiskControlRisk {
  id: string;
  code: string;
  title: string;
  accountArea: string;
  exposureAmount: string;
  memoFrom: string;
  memoDate: string;
  memoSubject: string;
  description: string;
  inherentIndicators: string[];
  correctRating: RiskRating;
  correctPath: 'A' | 'B';
  idealTokens: number;
  minTokensForSignificant: number;
  minTestType: Exclude<TestType, 'None'>;
  idealSampleSize: Exclude<SampleSize, 'None'>;
  timingRule: TimingRule;
  trapAlert: string;
  statutoryBasis: string[];
  examinerTip: string;
  controls: [RiskControlControl, RiskControlControl];
  substantiveProcedures: SubstantiveProcedureCard[];
}

export interface RiskControlEngagement {
  id: string;
  clientName: string;
  industry: string;
  location: string;
  financialYear: string;
  turnover: string;
  materiality: string;
  contextBlurb: string;
  priorYearFinding: string;
  partnerNote: string;
  timeBudget: number;
  redPenCap: number;
  sa330Extract: {
    heading: string;
    clauses: { ref: string; text: string }[];
  };
}

export interface RedPenItem {
  id: string;
  riskId: string;
  riskTitle: string;
  reason: string;
  saRef: string;
  penalty: number;
}

export interface RiskBreakdownItem {
  riskId: string;
  riskTitle: string;
  correctRating: RiskRating;
  playerRating: RiskRating | null;
  effectiveSignificant: boolean;
  tokensSpent: number;
  idealTokens: number;
  pointsEarned: number;
  maxPoints: number;
}

export interface RiskControlResult {
  score: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  redPens: number;
  failed: boolean;
  tokensSpent: number;
  idealTotalTokens: number;
  efficiencyBonus: number;
  riskBreakdown: RiskBreakdownItem[];
  completedAt: string;
}

export const TEST_TYPE_OPTIONS: {
  id: TestType;
  label: string;
  cost: number;
  strengthLabel: string;
  rank: number;
}[] = [
  { id: 'None', label: 'None', cost: 0, strengthLabel: 'No test', rank: 0 },
  { id: 'Inquiry', label: 'Inquiry', cost: 1, strengthLabel: 'Weak', rank: 1 },
  {
    id: 'Observation',
    label: 'Observation',
    cost: 2,
    strengthLabel: 'Moderate',
    rank: 2,
  },
  {
    id: 'Inspection',
    label: 'Inspection',
    cost: 3,
    strengthLabel: 'Strong',
    rank: 3,
  },
  {
    id: 'Reperformance',
    label: 'Reperformance',
    cost: 4,
    strengthLabel: 'Strongest',
    rank: 4,
  },
];

export const SAMPLE_SIZE_OPTIONS: {
  id: Exclude<SampleSize, 'None'>;
  label: string;
  cost: number;
  rank: number;
}[] = [
  { id: 'Small', label: 'Small (5–10 items)', cost: 1, rank: 1 },
  { id: 'Medium', label: 'Medium (20–30 items)', cost: 2, rank: 2 },
  { id: 'Large', label: 'Large (45+ / Stratified)', cost: 3, rank: 3 },
];

export const RESPONSE_PATH_LABELS: Record<ResponsePath, string> = {
  A: '(A) Substantive only',
  B: '(B) Test of controls + substantive',
  C: '(C) Full reliance on controls',
};

export const ENGAGEMENT_BRIEF: RiskControlEngagement = {
  id: 'vindhya-forgings-fy26',
  clientName: 'Vindhya Precision Forgings Ltd.',
  industry: 'Mid-Market Auto Components & Industrial Castings',
  location: 'Chakan MIDC, Pune (Maharashtra)',
  financialYear: 'FY 2025–26 (Year Ended 31 March 2026)',
  turnover: '₹142.80 Crore',
  materiality: '₹57.00 Lakhs (5% of PBT ₹11.40 Cr)',
  contextBlurb:
    'You are the Audit Senior assigned to the statutory audit of Vindhya Precision Forgings Ltd. Engagement Partner Meera Deshmukh (EQCR) has handed you four risk dossiers from the SA 315 planning phase and a hard budget of 24 Time Tokens. Allocate audit effort strictly in proportion to risk.',
  priorYearFinding:
    'Prior-year management letter flagged informal cut-off adjustments in March dispatches and delayed reconciliations at the Aurangabad stockyard. Management promised remediation before Q3.',
  partnerNote:
    'Engagement Partner Ravi Sharma (Engagement Partner): "The Board wants draft clearance in six days. Do not blow our hours over-auditing low-risk areas—but do not leave a single significant risk exposed to Meera’s red pen."',
  timeBudget: 24,
  redPenCap: 3,
  sa330Extract: {
    heading: 'SA 330 — Auditor’s Responses to Assessed Risks (Quick Reference)',
    clauses: [
      {
        ref: 'SA 330 ¶6',
        text: 'Design and perform further audit procedures whose nature, timing, and extent are based on and responsive to assessed risks of material misstatement at the assertion level.',
      },
      {
        ref: 'SA 330 ¶8',
        text: 'Perform tests of controls ONLY when the auditor expects controls to be operating effectively, or when substantive procedures alone cannot provide sufficient appropriate audit evidence.',
      },
      {
        ref: 'SA 330 ¶15 & ¶21',
        text: 'For a significant risk, perform substantive procedures that are specifically responsive to that risk. Relying solely on inquiry or controls without substantive testing is non-compliant.',
      },
      {
        ref: 'SA 330 ¶18',
        text: 'Irrespective of the assessed risks of material misstatement, design and perform substantive procedures for each material class of transactions, account balance, and disclosure.',
      },
    ],
  },
};

export const RISK_CONTROL_POOL: RiskControlRisk[] = [
  // 1. SALES & RECEIVABLES — SIGNIFICANT
  {
    id: 'risk-sales',
    code: 'R-01',
    title: 'Sales & Receivables Cut-Off',
    accountArea: 'Revenue & Trade Receivables',
    exposureAmount: '₹14.60 Crore (Q4 Surge)',
    memoFrom: 'Engagement Partner Meera Deshmukh (EQCR)',
    memoDate: 'Day 3 · 09:15 AM',
    memoSubject: 'Memo R-01: Unexplained 38% March Revenue Spike & Informal Credit Approvals',
    description:
      'Revenue jumped 38% in the final 18 days of March 2026, adding ₹14.60 Crore in receivables from four newly onboarded Tier-2 distributors. Credit limits were granted verbally by the Regional Sales Head to meet quarterly bank-covenant turnover targets, with ₹3.40 Crore of dispatches awaiting transporter PODs.',
    inherentIndicators: [
      '38% revenue surge concentrated in final 18 days of March',
      'Bank working-capital covenant tied to ₹140 Cr turnover milestone',
      'Verbal credit-limit overrides without formal creditworthiness check',
    ],
    correctRating: 'Significant',
    correctPath: 'A',
    idealTokens: 5,
    minTokensForSignificant: 5,
    minTestType: 'Inspection',
    idealSampleSize: 'Medium',
    timingRule: 'year-end-required',
    trapAlert:
      'An undocumented verbal credit-approval control cannot be tested for operating effectiveness under SA 330 ¶8. Inquiry alone never satisfies a significant revenue-recognition risk (SA 240 ¶26 & SA 500 ¶A2), and cut-off testing must occur at year-end.',
    statutoryBasis: [
      'SA 330 ¶15 & ¶21 (Substantive procedures specifically responsive to significant risks)',
      'SA 240 ¶26 (Presumed fraud risk in revenue recognition)',
      'SA 315 ¶29 (Control design & implementation evaluation)',
    ],
    examinerTip:
      'Whenever revenue spikes near March 31 alongside covenant pressure and undocumented approvals, default to a substantive-only year-end cut-off & external confirmation strategy.',
    controls: [
      {
        id: 'ctrl-sales-1',
        riskId: 'risk-sales',
        code: 'C-01A',
        title: 'Distributor Credit-Limit Approval',
        owner: 'Regional Sales Head (S. Kulkarni)',
        description:
          'New distributor credit limits above ₹25 Lakhs are approved by the Regional Sales Head over WhatsApp or phone calls during peak quarter-end dispatches. No formal credit-limit register or written approval trail is retained in the ERP.',
        designVerdict: 'Deficient',
        deficiencyReason:
          'Control exists only informally without documentation or independent Finance sign-off; sales personnel approving their own customers’ credit creates an overstatement/bad-debt hole.',
        isRedHerring: true,
        worthTesting: false,
      },
      {
        id: 'ctrl-sales-2',
        riskId: 'risk-sales',
        code: 'C-01B',
        title: 'Sequential E-Invoice IRN Generation',
        owner: 'Billing Desk & ERP System',
        description:
          'The ERP enforces sequential tax-invoice numbering and validates each GST e-invoice against the NIC portal for IRN generation before printing.',
        designVerdict: 'Adequate',
        deficiencyReason:
          'Control is properly designed for invoice completeness, though it does not prevent premature March 31 billing before physical dispatch.',
        isRedHerring: false,
        worthTesting: false,
      },
    ],
    substantiveProcedures: [
      {
        id: 'sub-sales-correct',
        riskId: 'risk-sales',
        label: 'Year-end sales cut-off & POD inspection + direct debtor confirmations',
        detail:
          'Inspect March 20–April 10 lorry receipts/PODs against invoice dates and send positive SA 505 confirmations for top March debtors.',
        isCorrect: true,
      },
      {
        id: 'sub-sales-decoy-1',
        riskId: 'risk-sales',
        label: 'Recompute monthly depreciation schedules on CNC forging presses',
        detail: 'Check useful life rates under Schedule II against the Fixed Asset Register.',
        isCorrect: false,
        isDecoyFor: 'Fixed Assets',
      },
      {
        id: 'sub-sales-decoy-2',
        riskId: 'risk-sales',
        label: 'Reconcile quarterly GSTR-3B tax paid against electronic cash ledger',
        detail: 'Match GST portal challans to statutory liability ledger.',
        isCorrect: false,
        isDecoyFor: 'Statutory Dues',
      },
    ],
  },

  // 2. INVENTORY — SIGNIFICANT (YEAR-END MANDATORY + PAIR SUPPORT)
  {
    id: 'risk-inventory',
    code: 'R-02',
    title: 'Inventory Existence & Valuation',
    accountArea: 'Inventories (Raw Steel & Castings)',
    exposureAmount: '₹21.40 Crore (31% of Total Assets)',
    memoFrom: 'Engagement Partner Meera Deshmukh (EQCR)',
    memoDate: 'Day 3 · 09:40 AM',
    memoSubject: 'Memo R-02: Perpetual vs. Physical Stock Mismatch at Chakan & Aurangabad',
    description:
      'Interim cycle-count sheets at the Chakan forging yard showed a ₹1.95 Crore book-to-physical shortage in alloy steel billets that management attributed to "unposted scrap entries." Additionally, ₹2.80 Crore of custom automotive castings for an insolvent OEM have been sitting unmoved for 14 months.',
    inherentIndicators: [
      'Material balance representing 31% of total assets (37× materiality)',
      'Unexplained ₹1.95 Cr perpetual-to-physical variance at interim count',
      '14-month slow-moving custom castings facing Ind AS 2 NRV impairment',
    ],
    correctRating: 'Significant',
    correctPath: 'A',
    idealTokens: 6,
    minTokensForSignificant: 5,
    minTestType: 'Inspection',
    idealSampleSize: 'Large',
    timingRule: 'year-end-required',
    trapAlert:
      'When perpetual inventory records have known discrepancies, interim testing with roll-forward is unreliable—SA 501 ¶4 and SA 330 ¶22 require year-end physical inventory attendance and direct inspection of count tags and NRV workings.',
    statutoryBasis: [
      'SA 330 ¶22 (Timing of substantive procedures when significant risks exist)',
      'SA 501 ¶4–6 (Attendance at physical inventory counting)',
      'SA 500 ¶A14 (Inspection & physical examination reliability)',
    ],
    examinerTip:
      'Inventory with broken perpetual records is an automatic Year-End Mandatory trap. Always pair physical count observation/test-counts with NRV testing for slow-moving stock.',
    controls: [
      {
        id: 'ctrl-inv-1',
        riskId: 'risk-inventory',
        code: 'C-02A',
        title: 'Storekeeper Goods-Return & Bin Adjustment',
        owner: 'Warehouse Storekeeper (R. Shinde)',
        description:
          'The Warehouse Storekeeper receives customer goods-return notes, updates the perpetual bin cards, and directly posts stock-adjustment entries into the ERP without supervisory approval so production lines never stall.',
        designVerdict: 'Deficient',
        deficiencyReason:
          'Classic segregation-of-duties breakdown: the custodian of physical stock also approves and posts inventory adjustments, enabling concealment of shortages or pilferage.',
        isRedHerring: true,
        worthTesting: false,
      },
      {
        id: 'ctrl-inv-2',
        riskId: 'risk-inventory',
        code: 'C-02B',
        title: 'Security Gate Outward Weighbridge Slip',
        owner: 'Main Gate Security Team',
        description:
          'Every truck exiting the Chakan plant is weighed at the main gate; sequential weighbridge slips are logged independently by contracted security guards and archived daily.',
        designVerdict: 'Adequate',
        deficiencyReason:
          'Properly segregated physical gate control, though it covers outward dispatch rather than internal scrap or NRV valuation.',
        isRedHerring: false,
        worthTesting: true,
      },
    ],
    substantiveProcedures: [
      {
        id: 'sub-inv-correct-1',
        riskId: 'risk-inventory',
        label: 'Attend March 31 physical inventory count & perform floor-to-sheet test counts',
        detail:
          'Observe year-end counting across Chakan/Aurangabad yards, trace cut-off slips, and reconcile variances to the final valuation sheet.',
        isCorrect: true,
      },
      {
        id: 'sub-inv-correct-2',
        riskId: 'risk-inventory',
        label: 'Test lower of cost or NRV on 14-month slow-moving OEM castings',
        detail:
          'Compare carrying cost of ₹2.80 Cr stagnant castings against post-year-end scrap/realisable quotes under Ind AS 2.',
        isCorrect: true,
        isSecondaryCorrect: true,
      },
      {
        id: 'sub-inv-decoy-1',
        riskId: 'risk-inventory',
        label: 'Send external bank balance confirmations to Deccan Commercial Bank & National Industrial Bank',
        detail: 'Obtain direct standard bank confirmation letters for cash & credit lines.',
        isCorrect: false,
        isDecoyFor: 'Cash & Bank',
      },
    ],
  },

  // 3. PAYROLL — SIGNIFICANT (SEGREGATION RED HERRING)
  {
    id: 'risk-payroll',
    code: 'R-03',
    title: 'Contract & Plant Payroll Disbursements',
    accountArea: 'Employee Benefit Expense',
    exposureAmount: '₹18.20 Crore (410 Plant & Contract Workers)',
    memoFrom: 'Engagement Partner Meera Deshmukh (EQCR)',
    memoDate: 'Day 3 · 10:05 AM',
    memoSubject: 'Memo R-03: Rising Contract-Labour Cost & Single-Desk Payroll Processing',
    description:
      'Plant payroll expense rose 24% YoY despite flat production tonnage and unchanged headcount in HR records. Management attributes the increase to overtime shifts, but internal audit noted 14 separated workers still appearing on active contractor attendance rolls.',
    inherentIndicators: [
      '24% payroll spike inconsistent with flat production output',
      'Separated workers still present on active contractor muster rolls',
      'High risk of ghost employees and duplicate overtime payouts',
    ],
    correctRating: 'Significant',
    correctPath: 'A',
    idealTokens: 5,
    minTokensForSignificant: 5,
    minTestType: 'Inspection',
    idealSampleSize: 'Medium',
    timingRule: 'any',
    trapAlert:
      'A control narrative that sounds smooth and efficient ("one experienced executive prepares and releases NEFT batches on time") hides a fatal segregation-of-duties flaw. Accepting it as Adequate triggers an automatic EQCR red pen.',
    statutoryBasis: [
      'SA 330 ¶8 & ¶15 (Do not rely on deficient controls; perform targeted substantive tests)',
      'SA 315 ¶A98 (Segregation of custody, authorization, and recording)',
      'SA 530 ¶7 (Audit sampling for substantive tests of details)',
    ],
    examinerTip:
      'Always read WHO initiates, WHO approves, and WHO releases cash/NEFT in payroll narratives—combining master-file changes with payment release is an automatic Design Deficiency.',
    controls: [
      {
        id: 'ctrl-pay-1',
        riskId: 'risk-payroll',
        code: 'C-03A',
        title: 'End-to-End Payroll Preparation & NEFT Release',
        owner: 'Senior Payroll Executive (K. Deshmukh)',
        description:
          'To ensure salaries are always credited on the 1st without delay, Senior Payroll Executive Kavita Deshmukh adds new joinees to the payroll master, calculates overtime, and uploads/releases the final NEFT payment batch directly on the corporate banking portal.',
        designVerdict: 'Deficient',
        deficiencyReason:
          'Severe segregation-of-duties red herring: the same individual creates employee records, computes pay, and releases bank funds with no independent checker.',
        isRedHerring: true,
        worthTesting: false,
      },
      {
        id: 'ctrl-pay-2',
        riskId: 'risk-payroll',
        code: 'C-03B',
        title: 'Biometric Gate Attendance Export',
        owner: 'Factory IT Administrator',
        description:
          'Factory turnstiles capture Aadhaar-linked biometric punch-ins and export read-only monthly attendance summaries directly to the Finance shared drive.',
        designVerdict: 'Adequate',
        deficiencyReason:
          'Read-only biometric export is properly segregated from Payroll, making it a reliable independent source for substantive cross-checking.',
        isRedHerring: false,
        worthTesting: true,
      },
    ],
    substantiveProcedures: [
      {
        id: 'sub-pay-correct',
        riskId: 'risk-payroll',
        label: 'Cross-match payroll bank NEFT advices against biometric logs & HR exit list',
        detail:
          'Reconcile disbursed bank accounts to biometric attendance and physically verify sampled contract workers on the shop floor.',
        isCorrect: true,
      },
      {
        id: 'sub-pay-decoy-1',
        riskId: 'risk-payroll',
        label: 'Inspect MCA Form MBP-1 disclosures for director-linked LLPs',
        detail: 'Trace related-party entities from board minutes and MCA filings.',
        isCorrect: false,
        isDecoyFor: 'Related Party',
      },
      {
        id: 'sub-pay-decoy-2',
        riskId: 'risk-payroll',
        label: 'Perform March 31 physical count of alloy steel billets',
        detail: 'Count raw material stacks and test warehouse weighbridge slips.',
        isCorrect: false,
        isDecoyFor: 'Inventory',
      },
    ],
  },

  // 4. PURCHASES — SIGNIFICANT (OPERATING DEFICIENCY IN Q4, NOT DESIGN)
  {
    id: 'risk-purchases',
    code: 'R-04',
    title: 'Raw Material Purchases & Q4 Cut-Off',
    accountArea: 'Cost of Materials Consumed & Trade Payables',
    exposureAmount: '₹78.50 Crore (Annual Spend)',
    memoFrom: 'Engagement Partner Meera Deshmukh (EQCR)',
    memoDate: 'Day 3 · 10:30 AM',
    memoSubject: 'Memo R-04: ERP 3-Way Match Disabled During Q4 System Upgrade',
    description:
      'During a Q4 ERP migration (Jan–Mar 2026), the automated 3-way match between Purchase Order, GRN, and Vendor Invoice was switched off to avoid payment bottlenecks. Over ₹19.20 Crore of Q4 alloy purchases were booked manually, creating risk of unrecorded liabilities or duplicate vendor billing.',
    inherentIndicators: [
      'Automated 3-way match control did not operate throughout Q4',
      '₹19.20 Cr of Q4 purchases posted manually during ERP cutover',
      'High risk of unrecorded March liabilities and duplicate invoices',
    ],
    correctRating: 'Significant',
    correctPath: 'A',
    idealTokens: 5,
    minTokensForSignificant: 5,
    minTestType: 'Inspection',
    idealSampleSize: 'Medium',
    timingRule: 'year-end-required',
    trapAlert:
      'Look closely at C-04A: the 3-way match control is properly DESIGNED in the ERP, but it was NOT OPERATING in Q4. Do not confuse an operating failure with a design flaw—and do not waste tokens testing a control you already know failed in Q4 (SA 330 ¶8 & ¶10).',
    statutoryBasis: [
      'SA 330 ¶8 & ¶10 (Operating effectiveness across the entire period of reliance)',
      'SA 330 ¶15 & ¶22 (Year-end substantive search for unrecorded liabilities)',
      'SA 500 ¶7 (Sufficiency and appropriateness of audit evidence)',
    ],
    examinerTip:
      'Design adequacy vs. Operating effectiveness is a favorite ICAI trap: an ERP 3-way match switched off in Q4 is Adequate in design, Not Worth Testing, and forces Substantive-Only year-end testing.',
    controls: [
      {
        id: 'ctrl-pur-1',
        riskId: 'risk-purchases',
        code: 'C-04A',
        title: 'ERP Automated 3-Way Match (PO–GRN–Invoice)',
        owner: 'Accounts Payable Module',
        description:
          'The ERP is configured to block vendor invoice posting unless quantities and unit rates match an approved Purchase Order and Store GRN within ±1%. However, management confirms this automated block was toggled off from January 5 to March 31 during ERP migration.',
        designVerdict: 'Adequate',
        deficiencyReason:
          'Design is sound, but operating effectiveness failed in Q4—so mark Design Adequate and Not Worth Testing, shifting effort to substantive year-end testing.',
        isRedHerring: false,
        worthTesting: false,
      },
      {
        id: 'ctrl-pur-2',
        riskId: 'risk-purchases',
        code: 'C-04B',
        title: 'New Vendor Onboarding Approval',
        owner: 'Purchase Officer (M. Pawar)',
        description:
          'New vendor bank accounts and GSTINs can be created directly in the vendor master by the Purchase Officer without independent verification by Treasury or Finance.',
        designVerdict: 'Deficient',
        deficiencyReason:
          'Lack of independent vendor-master governance permits creation of fictitious vendors or diversion of supplier bank details.',
        isRedHerring: true,
        worthTesting: false,
      },
    ],
    substantiveProcedures: [
      {
        id: 'sub-pur-correct',
        riskId: 'risk-purchases',
        label: 'Search for unrecorded liabilities via April bank payments & Q4 GRN-to-invoice vouching',
        detail:
          'Vouch post-year-end April vendor payments and unmatched March GRNs to confirm completeness and prevent duplicate Q4 bookings.',
        isCorrect: true,
      },
      {
        id: 'sub-pur-decoy-1',
        riskId: 'risk-purchases',
        label: 'Inspect signed employee appointment letters for new shop-floor hires',
        detail: 'Verify HR onboarding documents and salary structure approvals.',
        isCorrect: false,
        isDecoyFor: 'Payroll',
      },
      {
        id: 'sub-pur-decoy-2',
        riskId: 'risk-purchases',
        label: 'Verify Active Directory password policy & login lockouts',
        detail: 'Inspect IT domain settings for password rotation enforcement.',
        isCorrect: false,
        isDecoyFor: 'ITGC',
      },
    ],
  },

  // 5. RELATED PARTY — SIGNIFICANT (MD OVERRIDE)
  {
    id: 'risk-rpt',
    code: 'R-05',
    title: 'Related Party Transactions & MD Override',
    accountArea: 'Related Party Advances & Subcontracting',
    exposureAmount: '₹6.85 Crore (Undisclosed Associate Flows)',
    memoFrom: 'Engagement Partner Meera Deshmukh (EQCR)',
    memoDate: 'Day 3 · 10:55 AM',
    memoSubject: 'Memo R-05: Direct Advances to Sahyadri Alloys LLP Bypassing Audit Committee',
    description:
      'Bank ledger scrutiny revealed ₹6.85 Crore paid as "tooling advances" to Sahyadri Alloys LLP, a newly formed entity sharing a registered address with Managing Director Vikramaditya Joshi’s brother-in-law. Payments were cleared on the MD’s direct instruction without Audit Committee omnibus approval.',
    inherentIndicators: [
      'Management override of Audit Committee approval controls by MD',
      'Shared registered address linking vendor LLP to MD’s relative',
      'Out-of-ordinary ₹6.85 Cr tooling advances at 12× materiality',
    ],
    correctRating: 'Significant',
    correctPath: 'A',
    idealTokens: 6,
    minTokensForSignificant: 5,
    minTestType: 'Reperformance',
    idealSampleSize: 'Medium',
    timingRule: 'any',
    trapAlert:
      'Under SA 550 ¶18 and SA 330 ¶15, related-party transactions outside the normal course of business involving management override are always Significant Risks. You cannot rely on controls bypassed by the MD.',
    statutoryBasis: [
      'SA 330 ¶15 & ¶21 (Substantive response to significant risks of management override)',
      'SA 550 ¶18 & ¶23 (Significant RPTs outside normal course of business)',
      'SA 240 ¶31 (Risk of management override of controls)',
    ],
    examinerTip:
      'Whenever the MD or CFO personally overrides an approval gate, mark the control Deficient, choose Substantive Only, and allocate strong evidence (Inspection or Reperformance) to verify arm’s-length pricing and Ind AS 24 disclosure.',
    controls: [
      {
        id: 'ctrl-rpt-1',
        riskId: 'risk-rpt',
        code: 'C-05A',
        title: 'Audit Committee Related-Party Pre-Approval Gate',
        owner: 'Managing Director & Secretarial Team',
        description:
          'Policy states all related-party contracts require Audit Committee pre-approval, yet the treasury system allows the Managing Director to authorize urgent RTGS advances up to ₹10 Crore unilaterally without Audit Committee reference numbers.',
        designVerdict: 'Deficient',
        deficiencyReason:
          'Systemic override hole in control design: allowing unilateral MD RTGS releases nullifies the Audit Committee approval gate.',
        isRedHerring: false,
        worthTesting: false,
      },
      {
        id: 'ctrl-rpt-2',
        riskId: 'risk-rpt',
        code: 'C-05B',
        title: 'Annual Form MBP-1 Director Disclosures',
        owner: 'Company Secretary',
        description:
          'The Company Secretary collects signed Form MBP-1 declarations of director shareholdings and firm interests at the first Board meeting of each financial year.',
        designVerdict: 'Adequate',
        deficiencyReason:
          'Statutory disclosure collection is properly designed, but relies on self-declaration and does not catch undisclosed relatives’ LLPs when overridden.',
        isRedHerring: false,
        worthTesting: false,
      },
    ],
    substantiveProcedures: [
      {
        id: 'sub-rpt-correct',
        riskId: 'risk-rpt',
        label: 'Inspect Sahyadri Alloys LLP MCA filings, reperform arm’s-length pricing & Ind AS 24 disclosure check',
        detail:
          'Verify beneficial ownership via MCA registry, benchmark subcontract rates against independent quotes, and audit Note 38 disclosures.',
        isCorrect: true,
      },
      {
        id: 'sub-rpt-decoy-1',
        riskId: 'risk-rpt',
        label: 'Vouch March sales invoices to transporter POD delivery challans',
        detail: 'Check revenue recognition cut-off around March 31.',
        isCorrect: false,
        isDecoyFor: 'Sales & Receivables',
      },
      {
        id: 'sub-rpt-decoy-2',
        riskId: 'risk-rpt',
        label: 'Test workshop hand-tool bills against ₹25,000 capitalisation policy',
        detail: 'Check small asset additions expensed vs. capitalised.',
        isCorrect: false,
        isDecoyFor: 'Fixed Assets',
      },
    ],
  },

  // 6. ITGC — NORMAL (DESIGN VS OPERATING SPLIT — RESIST OVER-TESTING)
  {
    id: 'risk-itgc',
    code: 'R-06',
    title: 'IT General Controls — ERP Access Logs',
    accountArea: 'IT General Controls (Non-Financial Posting Logs)',
    exposureAmount: 'Indirect IT Support Layer',
    memoFrom: 'Engagement Partner Meera Deshmukh (EQCR)',
    memoDate: 'Day 3 · 11:20 AM',
    memoSubject: 'Memo R-06: ERP Access Logs Generated Automatically, Periodic Review Informal',
    description:
      'The TallyPrime/SAP middleware automatically generates weekly user-access logs, though the IT Administrator admits he rarely signs off on routine review sheets because every manual journal voucher still undergoes dual Finance Controller approval. Zero unauthorized posting incidents occurred in the last 3 years.',
    inherentIndicators: [
      'Automated access logging is active; mitigating manual Finance controls exist',
      'No history of unauthorized ERP entries or data tampering',
      'Low direct risk of material misstatement (tempts unnecessary over-testing)',
    ],
    correctRating: 'Normal',
    correctPath: 'B',
    idealTokens: 3,
    minTokensForSignificant: 3,
    minTestType: 'Observation',
    idealSampleSize: 'Small',
    timingRule: 'interim-ok',
    trapAlert:
      'Classic over-testing trap: ITGC access logs with compensating Finance review controls represent a Normal risk. Spending 6–7 tokens on Reperformance + Large sampling here starves your Significant risks of budget.',
    statutoryBasis: [
      'SA 330 ¶6 & ¶7 (Proportionate audit effort aligned to assessed risk level)',
      'SA 315 ¶21 (Evaluating IT controls relevant to the audit)',
      'SA 330 ¶A12 (Using observation/limited testing for lower-risk controls)',
    ],
    examinerTip:
      'Watch the Design vs. Operating split: an automatically generated access log that is never formally reviewed is an operating gap, not a catastrophic financial misstatement risk when Finance dual-approval mitigates it. Keep token spend lean (3 tokens).',
    controls: [
      {
        id: 'ctrl-itgc-1',
        riskId: 'risk-itgc',
        code: 'C-06A',
        title: 'Automated ERP User-Access Audit Trail',
        owner: 'ERP Infrastructure & IT Manager',
        description:
          'The ERP system automatically records every super-user login and role-change event in an uneditable log, though the IT Manager only opens the report when a user ticket is raised rather than performing a formal monthly review.',
        designVerdict: 'Adequate',
        deficiencyReason:
          'Automated logging is properly designed; lack of periodic review is an operating weakness rather than a design flaw—so mark Adequate, Not Worth Testing.',
        isRedHerring: false,
        worthTesting: false,
      },
      {
        id: 'ctrl-itgc-2',
        riskId: 'risk-itgc',
        code: 'C-06B',
        title: 'Active Directory Password & Lockout Policy',
        owner: 'IT Operations Desk',
        description:
          'System-enforced 12-character password complexity, 90-day mandatory expiry, and automatic account lockout after 5 failed attempts apply to all Finance ERP logins.',
        designVerdict: 'Adequate',
        deficiencyReason:
          'Preventive automated control is cleanly designed and quick to observe.',
        isRedHerring: false,
        worthTesting: true,
      },
    ],
    substantiveProcedures: [
      {
        id: 'sub-itgc-correct',
        riskId: 'risk-itgc',
        label: 'Run targeted analytical review of manual journal entries posted on weekends/holidays',
        detail:
          'Filter full-year JV dump for off-hour or super-user entries above ₹10 Lakhs and confirm Finance Controller approval.',
        isCorrect: true,
      },
      {
        id: 'sub-itgc-decoy-1',
        riskId: 'risk-itgc',
        label: 'Attend year-end physical verification of Chakan raw material yards',
        detail: 'Perform blind count sheets for steel billets and scrap.',
        isCorrect: false,
        isDecoyFor: 'Inventory',
      },
      {
        id: 'sub-itgc-decoy-2',
        riskId: 'risk-itgc',
        label: 'Confirm March 31 trade receivables balances directly with distributors',
        detail: 'Dispatch SA 505 positive confirmation requests.',
        isCorrect: false,
        isDecoyFor: 'Sales & Receivables',
      },
    ],
  },

  // 7. FIXED ASSETS — NORMAL (LOW VALUE, RESIST OVER-TESTING)
  {
    id: 'risk-ppe',
    code: 'R-07',
    title: 'Fixed Assets — Small Tools Threshold',
    accountArea: 'Property, Plant & Equipment (Minor Additions)',
    exposureAmount: '₹1.80 Lakhs (3% of Materiality)',
    memoFrom: 'Engagement Partner Meera Deshmukh (EQCR)',
    memoDate: 'Day 3 · 11:45 AM',
    memoSubject: 'Memo R-07: Minor Inconsistency on ₹25,000 Workshop Tool Capitalisation',
    description:
      'Plant accountants expensed six replacement workshop gauges costing ₹28,000–₹32,000 each instead of capitalising them under the company’s ₹25,000 threshold. Total cumulative impact is ₹1.80 Lakhs—well below ₹57 Lakhs materiality—while major CNC machinery additions above ₹5 Lakhs carry full Board approval and asset tags.',
    inherentIndicators: [
      'Total potential misstatement is ₹1.80 Lakhs (3.1% of materiality)',
      'Major machinery additions follow strict CFO approval & tagging',
      'Classic Normal-risk area where heavy testing wastes precious Time Tokens',
    ],
    correctRating: 'Normal',
    correctPath: 'A',
    idealTokens: 3,
    minTokensForSignificant: 3,
    minTestType: 'Observation',
    idealSampleSize: 'Small',
    timingRule: 'interim-ok',
    trapAlert:
      'SA 330 requires effort to follow risk and materiality. Spending Large sample tokens on a ₹1.80 Lakh workshop-tool threshold issue is textbook over-auditing that destroys your efficiency bonus.',
    statutoryBasis: [
      'SA 330 ¶6 & ¶7 (Tailoring extent of procedures to assessed risk)',
      'SA 320 ¶10 (Materiality & clearly trivial thresholds)',
      'SA 330 ¶18 (Proportionate substantive procedures for material balances)',
    ],
    examinerTip:
      'Compare exposure against Materiality (₹57L) before allocating tokens. Normal risks with immaterial variances deserve lean interim testing (e.g., 3 tokens total).',
    controls: [
      {
        id: 'ctrl-ppe-1',
        riskId: 'risk-ppe',
        code: 'C-07A',
        title: 'Capital Expenditure Sign-Off (> ₹5 Lakhs)',
        owner: 'CFO & Plant Engineering Head',
        description:
          'All machinery purchases above ₹5 Lakhs require a signed Capex Note approved by the CFO, competitive vendor quotes, and physical asset-tag assignment before capitalization.',
        designVerdict: 'Adequate',
        deficiencyReason:
          'Strong preventive control over material capex additions; low residual risk.',
        isRedHerring: false,
        worthTesting: false,
      },
      {
        id: 'ctrl-ppe-2',
        riskId: 'risk-ppe',
        code: 'C-07B',
        title: 'Annual Major CNC Asset Register Verification',
        owner: 'Maintenance Engineer & Accounts',
        description:
          'Fixed Asset Register serial numbers for all CNC forging presses are physically verified annually by an Accounts team member independent of plant operations.',
        designVerdict: 'Adequate',
        deficiencyReason:
          'Segregated physical verification of major machinery is properly designed.',
        isRedHerring: false,
        worthTesting: false,
      },
    ],
    substantiveProcedures: [
      {
        id: 'sub-ppe-correct',
        riskId: 'risk-ppe',
        label: 'Scan Repairs & Maintenance ledger above ₹1 Lakh & verify Fixed Asset Register schedule',
        detail:
          'Perform a quick high-value scan for uncapitalised major equipment and tie the PPE roll-forward to the trial balance.',
        isCorrect: true,
      },
      {
        id: 'sub-ppe-decoy-1',
        riskId: 'risk-ppe',
        label: 'Match shop-floor biometric logs to contract payroll NEFT bank batches',
        detail: 'Check for ghost employees on plant contractor payroll.',
        isCorrect: false,
        isDecoyFor: 'Payroll',
      },
      {
        id: 'sub-ppe-decoy-2',
        riskId: 'risk-ppe',
        label: 'Trace April vendor bank payments to March GRNs for unrecorded liabilities',
        detail: 'Test Q4 raw-material purchase completeness.',
        isCorrect: false,
        isDecoyFor: 'Purchases',
      },
    ],
  },

  // 8. STATUTORY DUES — NORMAL (CLEAN CONTROLS, RESIST OVER-TESTING)
  {
    id: 'risk-gst',
    code: 'R-08',
    title: 'Statutory Dues — Quarterly GST Reconciliation',
    accountArea: 'Indirect Tax Liabilities (GST & TDS)',
    exposureAmount: '₹42.00 Lakhs (Routine Monthly Filings)',
    memoFrom: 'Engagement Partner Meera Deshmukh (EQCR)',
    memoDate: 'Day 3 · 12:10 PM',
    memoSubject: 'Memo R-08: Routine Quarterly GST Reconciliation Status',
    description:
      'The Tax Manager prepares quarterly GSTR-2B vs. Purchase Register and GSTR-1 vs. Books reconciliations, which are reviewed and countersigned by the Financial Controller. All monthly GSTR-3B and TDS challans were deposited on or before statutory due dates with zero interest or penalty notices.',
    inherentIndicators: [
      'Consistent, documented quarterly reconciliations reviewed by Controller',
      'Zero late-filing interest, notices, or historical exceptions',
      'Textbook Normal-risk area suited for combined lean testing (3 tokens)',
    ],
    correctRating: 'Normal',
    correctPath: 'B',
    idealTokens: 3,
    minTokensForSignificant: 3,
    minTestType: 'Observation',
    idealSampleSize: 'Small',
    timingRule: 'interim-ok',
    trapAlert:
      'Even when controls are clean and documented, NEVER pick Option (C) "Full reliance on controls"—SA 330 ¶18 mandates substantive procedures for every material balance. Pair light control testing with lean substantive reconciliation.',
    statutoryBasis: [
      'SA 330 ¶8 (Combined approach when controls operate effectively)',
      'SA 330 ¶18 (Substantive procedures still required regardless of low risk)',
      'SA 330 ¶A42 (Using interim testing with concise roll-forward for low-risk areas)',
    ],
    examinerTip:
      'Clean, documented statutory reconciliations are the prime candidate for Path (B) Combined Approach with a lean 3-token budget—saving tokens for Significant Risks.',
    controls: [
      {
        id: 'ctrl-gst-1',
        riskId: 'risk-gst',
        code: 'C-08A',
        title: 'Controller Sign-Off on Quarterly GSTR-2B Reconciliation',
        owner: 'Tax Manager & Financial Controller',
        description:
          'At each quarter-end, the Tax Manager reconciles ERP input tax credit with GSTR-2B and GSTR-1 turnover; the Financial Controller independently verifies variances and signs the archived PDF pack.',
        designVerdict: 'Adequate',
        deficiencyReason:
          'Cleanly segregated, documented review control operating consistently.',
        isRedHerring: false,
        worthTesting: true,
      },
      {
        id: 'ctrl-gst-2',
        riskId: 'risk-gst',
        code: 'C-08B',
        title: 'Statutory Due-Date Compliance Calendar',
        owner: 'Finance Compliance Desk',
        description:
          'Automated calendar alerts fire 5 days ahead of TDS (7th) and GSTR-3B (20th) due dates, with challan CIN numbers logged in the statutory tracker.',
        designVerdict: 'Adequate',
        deficiencyReason:
          'Well-designed preventive reminder and challan-tracking control.',
        isRedHerring: false,
        worthTesting: true,
      },
    ],
    substantiveProcedures: [
      {
        id: 'sub-gst-correct',
        riskId: 'risk-gst',
        label: 'Tie year-end GST & TDS payable ledger balances to April portal challans and GSTR-3B',
        detail:
          'Verify closing statutory dues against subsequent April tax payment receipts and scan for any >6 month CARO 3(vii)(a) arrears.',
        isCorrect: true,
      },
      {
        id: 'sub-gst-decoy-1',
        riskId: 'risk-gst',
        label: 'Benchmark tooling advances to Sahyadri Alloys LLP against market quotes',
        detail: 'Check arm’s-length pricing for MD-linked related parties.',
        isCorrect: false,
        isDecoyFor: 'Related Party',
      },
      {
        id: 'sub-gst-decoy-2',
        riskId: 'risk-gst',
        label: 'Inspect March 25–31 lorry receipts to test revenue cut-off',
        detail: 'Verify physical dispatch dates against year-end sales invoices.',
        isCorrect: false,
        isDecoyFor: 'Sales & Receivables',
      },
    ],
  },
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Draws 4 risks from the 8-risk pool:
 * - Always 2 Significant risks (with at least 1 year-end-mandatory risk & 1 red-herring control)
 * - Always 2 Normal risks (so over-testing resistance & efficiency bonus are genuinely testable)
 * Ideal total token spend lands tightly at 16–18 tokens out of the 24-token budget (~75%).
 */
export function selectEngagementRisks(previousIds: string[] = []): RiskControlRisk[] {
  const significantPool = RISK_CONTROL_POOL.filter(
    (r) => r.correctRating === 'Significant'
  );
  const normalPool = RISK_CONTROL_POOL.filter(
    (r) => r.correctRating === 'Normal'
  );

  // Prefer fresh risks if reshuffling after a prior session
  const pickTwo = (pool: RiskControlRisk[], requireYearEnd: boolean) => {
    const fresh = shuffleArray(pool.filter((r) => !previousIds.includes(r.id)));
    const stale = shuffleArray(pool.filter((r) => previousIds.includes(r.id)));
    const ordered = [...fresh, ...stale];

    if (requireYearEnd) {
      const yearEndCandidate = ordered.find(
        (r) => r.timingRule === 'year-end-required'
      );
      const otherCandidate = ordered.find(
        (r) => r.id !== yearEndCandidate?.id
      );
      if (yearEndCandidate && otherCandidate) {
        return [yearEndCandidate, otherCandidate];
      }
    }
    return ordered.slice(0, 2);
  };

  const chosenSig = pickTwo(significantPool, true);
  const chosenNorm = pickTwo(normalPool, false);

  return shuffleArray([...chosenSig, ...chosenNorm]);
}

export function getRiskById(id: string): RiskControlRisk | undefined {
  return RISK_CONTROL_POOL.find((r) => r.id === id);
}
