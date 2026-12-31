import type { CaseExhibit } from '../types';

export const GAP_IFC_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Risk & Control Matrix (RCM) & Sec 143(3)(i) Applicability Sheet',
    category: 'Control Matrix',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Maps 4 key Internal Financial Controls over Financial Reporting (IFCoFR) versus 1 non-IFCoFR operational KPI (CTRL-OPS-05), sets Sec 143(3)(i) scope for Surya Precision Forgings Ltd. (unlisted public company; ₹21,000 L turnover; ₹4,200 L bank borrowings), and identifies CTRL-REV-03 as the high-value manual JV & credit-note approval control.',
    summary:
      'Master Risk & Control Matrix defining assertion-level controls across P2P, OTC, Close/Credit Notes, Payroll, and Shop-Floor Operations.',
    unitNote:
      'Entity Status: Unlisted Public Company (Turnover ₹21,000.00 L; Borrowings ₹4,200.00 L; Draft PBT ₹720.00 L; Overall Materiality ₹36.00 L). Sec 143(3)(i) IFCoFR applies.',
    columns: [
      { key: 'controlId', label: 'Control ID', type: 'text', align: 'left' },
      { key: 'process', label: 'Process & Assertion', type: 'text', align: 'left' },
      { key: 'ifcScope', label: 'IFCoFR Scope', type: 'text', align: 'left', filterable: true },
      { key: 'description', label: 'Control Activity & Frequency', type: 'text', align: 'left' },
      { key: 'owner', label: 'Control Owner', type: 'text', align: 'left' },
    ],
    rows: [
      {
        controlId: 'CTRL-P2P-01',
        process: 'Purchases & Payables (Occurrence / Valuation)',
        ifcScope: 'In Scope (IFCoFR)',
        description: 'Automated 3-way match (PO vs GRN vs Invoice > ₹0.50 L) prevents unapproved vendor booking (Preventive, Automated).',
        owner: 'AP Manager',
      },
      {
        controlId: 'CTRL-OTC-02',
        process: 'Revenue Dispatch Cut-Off (Cut-Off / Accuracy)',
        ifcScope: 'In Scope (IFCoFR)',
        description: 'WMS e-way bill date locks ERP billing period automatically at dispatch gate (Preventive, Automated).',
        owner: 'Dispatch Lead',
      },
      {
        controlId: 'CTRL-REV-03',
        process: 'Credit Notes & Manual JVs ≥ ₹5.00 L (Occurrence / Valuation)',
        ifcScope: 'In Scope (IFCoFR)',
        description: 'Dual digital workflow requiring BOTH Financial Controller preparation AND CFO final approval before posting any credit note or closing manual JV ≥ ₹5.00 Lakhs (Preventive, IT-Dependent).',
        owner: 'Financial Controller & CFO',
      },
      {
        controlId: 'CTRL-PAY-04',
        process: 'Payroll Disbursement (Completeness / Accuracy)',
        ifcScope: 'In Scope (IFCoFR)',
        description: 'Monthly HR-to-Bank NEFT payroll reconciliation signed by HR & Finance Manager (Detective, Monthly).',
        owner: 'Payroll Lead',
      },
      {
        controlId: 'CTRL-OPS-05',
        process: 'Shop-Floor CNC Coolant Yield (Operational Efficiency)',
        ifcScope: 'Out of Scope (Non-IFCoFR)',
        description: 'Weekly shop-floor machine coolant scrap reduction & safety KPI review (Operational efficiency only; no direct FS misstatement control link).',
        owner: 'Plant Maintenance Head',
      },
    ],
    footnote:
      'Scope Check: Under Sec 143(3)(i) and ICAI Guidance Note on IFCoFR, statutory reporting covers Internal Financial Controls over Financial Reporting (CTRL-P2P-01, OTC-02, REV-03, PAY-04), excluding pure operational efficiency KPIs (CTRL-OPS-05).',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Walkthrough & Design Effectiveness Evaluation Workpapers (Nov 2025)',
    category: 'Control Walkthroughs',
    date: '2025-11-22',
    kind: 'document',
    issuer: 'Audit Walkthrough Team — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-IFC-WALK-02',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 1 of the hidden twist: single-transaction design walkthroughs passed cleanly across all 4 IFCoFR controls—including CTRL-REV-03 on Nov 2025 sample #CN-402 (₹6.20 L)—confirming that CONTROL DESIGN was sound on paper prior to Q4 operating breakdown.',
    summary:
      'Interim walkthrough documentation verifying "Cradle-to-Grave" design and implementation of key IFCoFR controls as at November 2025.',
    sections: [
      {
        heading: '1. Walkthrough Results for Automated & Monthly Controls',
        paragraphs: [
          'CTRL-P2P-01 (PO #4418, ₹3.80 L steel billets): Three-way match blocked excess quantity variance as designed; control implemented.',
          'CTRL-OTC-02 (Dispatch #DIS-1904, ₹11.40 L forgings): E-way bill timestamp cleanly governed invoice period; control implemented.',
          'CTRL-PAY-04 (Oct 2025 Payroll ₹46.20 L): HR-to-bank reconciliation agreed to the rupee with dual signatures; control implemented.',
        ],
      },
      {
        heading: '2. Walkthrough of CTRL-REV-03 — Sample #CN-402 (Nov 2025, ₹6.20 Lakhs)',
        paragraphs: [
          'Traced Credit Note #CN-402 (₹6.20 Lakhs defective flange return). Financial Controller u.deshpande initiated the entry; the ERP workflow automatically locked posting and routed an approval request to CFO Rameshwar Kulkarni, who verified quality-inspection notes and digitally approved before GL posting.',
          'Design Conclusion (Nov 2025): Control design of CTRL-REV-03 is EFFECTIVE on paper and implemented during the interim walkthrough. Full-year operating effectiveness remains subject to year-end sample testing across all 4 quarters.',
        ],
      },
    ],
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Full-Year Control Exception Log & Sample Operating Test Sheet (25 Items)',
    category: 'Exception Log & Testing',
    date: '2026-04-04',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 2 of the hidden twist alongside EX-02: full-year operating testing of 25 sampled ≥ ₹5.00 L manual JVs/credit notes under CTRL-REV-03 exposes 6 Q4 failures (24.00% deviation rate) bypassed without CFO sign-off, creating ₹54.00 L unmitigated misstatement exposure (1.50× OM of ₹36.00 L).',
    summary:
      'Year-end operating effectiveness test log covering automated controls (clean) and 25 sampled ≥ ₹5.00 L manual JVs/credit notes under CTRL-REV-03.',
    unitNote:
      'CTRL-P2P-01 (0/25 exceptions), CTRL-OTC-02 (0/25 exceptions), CTRL-PAY-04 (0/12 exceptions) all tested clean. Table below lists the 25 CTRL-REV-03 samples (grouped by clean Q1–Q3/Q4 vs 6 Q4 exceptions). Amounts in ₹ Lakhs.',
    columns: [
      { key: 'docNo', label: 'Ref / Batch', type: 'text', align: 'left' },
      { key: 'period', label: 'Date / Quarter', type: 'text', align: 'left', filterable: true },
      { key: 'sampleCount', label: 'Samples', type: 'number', align: 'right' },
      { key: 'cfoSignOff', label: 'CFO Dual Approval', type: 'text', align: 'left', filterable: true },
      { key: 'exposureLakhs', label: 'Exposure (₹ L)', type: 'currency', align: 'right' },
      { key: 'detail', label: 'Operating Test & Financial Impact', type: 'text', align: 'left' },
    ],
    rows: [
      {
        docNo: 'REV-Q1..Q3',
        period: 'Q1–Q3 (Apr–Dec 2025)',
        sampleCount: 15,
        cfoSignOff: 'Approved (Clean)',
        exposureLakhs: 0.0,
        detail: '15/15 manual JVs & credit notes ≥ ₹5.00 L routed properly and digitally approved by CFO before GL posting.',
      },
      {
        docNo: 'REV-Q4-OK',
        period: 'Q4 (Jan–Mar 2026)',
        sampleCount: 4,
        cfoSignOff: 'Approved (Clean)',
        exposureLakhs: 0.0,
        detail: '4 routine Q4 entries properly routed and approved by CFO prior to posting.',
      },
      {
        docNo: 'CN-811',
        period: 'Q4 (18 Feb 2026)',
        sampleCount: 1,
        cfoSignOff: 'BYPASSED (No CFO Sign)',
        exposureLakhs: 9.5,
        detail: 'EXCEPTION: Premature reversal of sales-return credit note posted solely by u.deshpande without quality report (+₹9.50 L PBT).',
      },
      {
        docNo: 'JV-904',
        period: 'Q4 (09 Mar 2026)',
        sampleCount: 1,
        cfoSignOff: 'BYPASSED (No CFO Sign)',
        exposureLakhs: 12.0,
        detail: 'EXCEPTION: Unapproved manual capitalisation of routine die-maintenance costs to Tooling CWIP (+₹12.00 L PBT).',
      },
      {
        docNo: 'CN-829',
        period: 'Q4 (22 Mar 2026)',
        sampleCount: 1,
        cfoSignOff: 'BYPASSED (No CFO Sign)',
        exposureLakhs: 8.5,
        detail: 'EXCEPTION: Eligible OEM dealer volume rebate credit note blocked/omitted from Q4 accrual (+₹8.50 L PBT).',
      },
      {
        docNo: 'JV-918',
        period: 'Q4 (28 Mar 2026)',
        sampleCount: 1,
        cfoSignOff: 'BYPASSED (No CFO Sign)',
        exposureLakhs: 11.0,
        detail: 'EXCEPTION: Unsupported manual reversal of slow-moving forging scrap provision (+₹11.00 L PBT).',
      },
      {
        docNo: 'CN-834',
        period: 'Q4 (30 Mar 2026)',
        sampleCount: 1,
        cfoSignOff: 'BYPASSED (No CFO Sign)',
        exposureLakhs: 7.0,
        detail: 'EXCEPTION: Defective export batch credit note deferred improperly to 02 April (+₹7.00 L PBT).',
      },
      {
        docNo: 'JV-925',
        period: 'Q4 (31 Mar 2026)',
        sampleCount: 1,
        cfoSignOff: 'BYPASSED (No CFO Sign)',
        exposureLakhs: 6.0,
        detail: 'EXCEPTION: Year-end freight accrual reversal posted manually without transporter confirmation (+₹6.00 L PBT).',
      },
    ],
    footnote:
      'Summary: 6 exceptions out of 25 sampled CTRL-REV-03 items = 24.00% deviation rate. Total PBT overstatement exposure = 9.50 + 12.00 + 8.50 + 11.00 + 7.00 + 6.00 = ₹54.00 Lakhs (1.50× OM of ₹36.00 L).',
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'ERP User Role Assignment & Super-User Access Log (FY 2025–26)',
    category: 'IT Access Reports',
    date: '2026-04-04',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Explains the root cause of CTRL-REV-03’s operating failure: CFO Kulkarni granted Financial Controller u.deshpande the emergency "BYPASS_APPROVAL" role on 15 January 2026 during an ERP patch and never revoked it through 31 March 2026, allowing self-approval of Q4 entries.',
    summary:
      'IT General Control (ITGC) privilege-change log extracted from SAP/ERP Security Module covering FY 2025–26.',
    unitNote: 'Inspect user role changes granted during Q4 vs segregation-of-duties (SoD) rules.',
    columns: [
      { key: 'userId', label: 'ERP User', type: 'text', align: 'left' },
      { key: 'roleCode', label: 'Assigned Role', type: 'text', align: 'left', filterable: true },
      { key: 'window', label: 'Active Dates', type: 'text', align: 'left' },
      { key: 'approvedBy', label: 'Authorised By', type: 'text', align: 'left' },
      { key: 'sodAlert', label: 'SoD & Control Assessment', type: 'text', align: 'left' },
    ],
    rows: [
      {
        userId: 'ap.clerk01',
        roleCode: 'P2P_3WAY_USER',
        window: '01 Apr 25 – 31 Mar 26',
        approvedBy: 'IT Admin (Ticket #102)',
        sodAlert: 'Clean — Read/park only; cannot override 3-way match.',
      },
      {
        userId: 'wms.dispatch',
        roleCode: 'OTC_BILL_AUTO',
        window: '01 Apr 25 – 31 Mar 26',
        approvedBy: 'IT Admin (Ticket #105)',
        sodAlert: 'Clean — Automated period lock intact.',
      },
      {
        userId: 'u.deshpande',
        roleCode: 'BYPASS_APPROVAL',
        window: '15 Jan 26 – 31 Mar 26',
        approvedBy: 'CFO Rameshwar Kulkarni (Email)',
        sodAlert: 'CRITICAL SoD BREACH: Disabled dual-checker workflow on CTRL-REV-03 for 76 days during Q4; used to self-post CN-811, JV-904, CN-829, JV-918, CN-834 & JV-925 (₹54.00 L).',
      },
    ],
  },
];
