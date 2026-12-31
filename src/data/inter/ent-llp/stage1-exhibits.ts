import type { CaseExhibit } from '../types';

export const ENT_LLP_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Registered LLP Agreement & Form 3 Extract (Executed 10 April 2023)',
    category: 'Constitution & Governance',
    date: '2023-04-10',
    kind: 'document',
    issuer: 'Registrar of Companies (RoC Pune) & Partners of Deccan MedTech Solutions LLP',
    referenceNo: 'LLPIN-DMO-123-F3',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the registered contribution commitment of ₹28.00 Lakhs (Ananya ₹12 L, Rohan ₹10 L, Kiran ₹6 L) — already ABOVE the ₹25.00 L Rule 24(8) statutory audit & Small LLP baseline! Also confirms ONLY Ananya Rao and Rohan Deshmukh are Designated Partners (DPIN holders), while Kiran Nair is a Non-Designated Partner; caps Interest at 10% p.a. on paid-up contribution and Working DP Remuneration at ₹6.00 L (Ananya) + ₹4.00 L (Rohan) = ₹10.00 L.',
    summary:
      'Original LLP Agreement and MCA Form 3 summary governing partner designations, capital contributions, interest, remuneration, and profit sharing.',
    sections: [
      {
        heading: 'Clause 3 — Partners, Designations & Committed Contributions (Form 3)',
        paragraphs: [
          '1. Ananya Rao — Designated Partner (DPIN: 0012345), Profit Share: 45%, Committed Contribution: ₹12.00 Lakhs.',
          '2. Rohan Deshmukh — Designated Partner (DPIN: 0012345), Profit Share: 35%, Committed Contribution: ₹10.00 Lakhs.',
          '3. Kiran Nair — Non-Designated Partner (Sleeping Investor; No DPIN), Profit Share: 20%, Committed Contribution: ₹6.00 Lakhs.',
          'Aggregate Committed Contribution recorded in Form 3 = ₹28.00 Lakhs (no Supplementary Agreement or revised Form 3 has been filed since inception).',
        ],
      },
      {
        heading: 'Clause 7 & Clause 8 — Interest & Designated Partner Remuneration',
        paragraphs: [
          'Interest on Contribution (Clause 7): Simple interest up to 10.00% p.a. strictly on actually contributed and paid-up capital balances.',
          'Remuneration (Clause 8): Working Designated Partners only — Ananya Rao up to ₹6.00 Lakhs p.a. and Rohan Deshmukh up to ₹4.00 Lakhs p.a. (Total ₹10.00 Lakhs p.a.; Kiran Nair Nil), subject to Income-tax Act Sec. 40(b) limits.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Unadjusted Trial Balance (As at 31 March 2026)',
    category: 'Financial Baseline',
    date: '2026-04-04',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the balanced Trial Balance (Dr. = Cr. = ₹108.00 L) and Draft Net Loss (−₹11.80 L), showing ₹38.00 L Turnover, ₹8.00 L Customer Advances (requiring cut-off check vs EX-03), ₹28.00 L Contribution, ₹12.00 L DP Remuneration, ₹2.80 L Interest, and low Cash (₹2.20 L) — setting up the progressive solvency investigation.',
    summary:
      'Balanced Trial Balance of M/s Deccan MedTech Solutions LLP as at 31 March 2026 prior to statutory audit adjustments.',
    unitNote: 'Amounts in ₹ Lakhs. Total Debits = ₹108.00 L; Total Credits = ₹108.00 L (Balanced).',
    columns: [
      { key: 'acct', label: 'Ledger Head', type: 'text', align: 'left', filterable: true },
      { key: 'nature', label: 'Nature', type: 'text', align: 'left' },
      { key: 'debitLakhs', label: 'Debit (₹ L)', type: 'currency', align: 'right' },
      { key: 'creditLakhs', label: 'Credit (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { acct: 'Medical Diagnostic Equipment & Servers (Net)', nature: 'Fixed Asset', debitLakhs: 24.0, creditLakhs: 0.0 },
      { acct: 'Inventory (Medical Sensor Kits)', nature: 'Current Asset', debitLakhs: 5.0, creditLakhs: 0.0 },
      { acct: 'Trade Receivables (incl. Horizon Bio-Labs ₹14.00 L)', nature: 'Current Asset', debitLakhs: 21.0, creditLakhs: 0.0 },
      { acct: 'Vendor / IP Advances (Check Stage 2)', nature: 'Current Asset', debitLakhs: 6.0, creditLakhs: 0.0 },
      { acct: 'Cash & Bank Balances', nature: 'Current Asset', debitLakhs: 2.2, creditLakhs: 0.0 },
      { acct: 'Operating Expenses (Purchases, Staff, Cloud, Rent)', nature: 'Expense', debitLakhs: 35.0, creditLakhs: 0.0 },
      { acct: 'DP Remuneration Paid (Ananya ₹7.50 L + Rohan ₹4.50 L)', nature: 'Expense', debitLakhs: 12.0, creditLakhs: 0.0 },
      { acct: 'Interest on Contribution Paid (10% × ₹28.00 L)', nature: 'Expense', debitLakhs: 2.8, creditLakhs: 0.0 },
      { acct: 'Partners’ Contribution (A ₹12 + R ₹10 + K ₹6)', nature: 'Equity / Contrib.', debitLakhs: 0.0, creditLakhs: 28.0 },
      { acct: 'Opening Accumulated Reserves / Current A/c Surplus', nature: 'Equity', debitLakhs: 0.0, creditLakhs: 4.0 },
      { acct: 'Secured Bank Term Loan (₹8.00 L due < 12m)', nature: 'Liability', debitLakhs: 0.0, creditLakhs: 18.0 },
      { acct: 'Trade Payables & Statutory Dues (GST/PF ₹3.00 L)', nature: 'Current Liability', debitLakhs: 0.0, creditLakhs: 12.0 },
      { acct: 'Customer Advances (AMC Pre-receipts — see EX-03)', nature: 'Current Liability', debitLakhs: 0.0, creditLakhs: 8.0 },
      { acct: 'Gross Turnover (Diagnostic Kits & AMC Services)', nature: 'Revenue', debitLakhs: 0.0, creditLakhs: 38.0 },
    ],
    footnote:
      'TB Check: Debits = 24 + 5 + 21 + 6 + 2.2 + 35 + 12 + 2.8 = ₹108.00 L; Credits = 28 + 4 + 18 + 12 + 8 + 38 = ₹108.00 L. Draft Net Loss = 38.00 − 35.00 − 12.00 − 2.80 = −₹11.80 Lakhs.',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'March 2026 Hospital AMC Dispatch & Acceptance Register (Customer Advances Audit)',
    category: 'Revenue Cut-Off & Turnover Test',
    date: '2026-04-04',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1 (Part A): inside the ₹8.00 L "Customer Advances" liability, ₹6.00 Lakhs relates to diagnostic AMC upgrades and calibration kits already delivered, installed, and signed off by hospital clients BEFORE 31 March 2026! Adding ₹6.00 L to ₹38.00 L raises true FY 2025–26 Turnover to ₹44.00 Lakhs (above the ₹40.00 L Rule 24(8) mandatory audit threshold), leaving only ₹2.00 L as genuine FY 2026–27 Customer Advance.',
    summary:
      'Schedule breaking down the ₹8.00 Lakhs Customer Advances account against physical delivery challans and client sign-off certificates.',
    unitNote: 'Amounts in ₹ Lakhs. Reconciles to Customer Advances credit balance ₹8.00 L in EX-02.',
    columns: [
      { key: 'ref', label: 'Contract Ref', type: 'text', align: 'left' },
      { key: 'client', label: 'Hospital Client & Scope', type: 'text', align: 'left' },
      { key: 'amountLakhs', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
      { key: 'status', label: 'Delivery / Sign-Off Status as at 31 Mar 2026', type: 'text', align: 'left' },
    ],
    rows: [
      {
        ref: 'AMC-26-01',
        client: 'Sahyadri Heart Care — Sensor Upgrade & Annual Calibration',
        amountLakhs: 3.5,
        status: 'Installed & Client Sign-Off Certificate dated 21 Mar 2026 (Earned)',
      },
      {
        ref: 'AMC-26-02',
        client: 'Deccan City Diagnostics — Diagnostic Kit Batch Dispatch',
        amountLakhs: 2.5,
        status: 'Dispatched & Accepted Delivery Challan dated 28 Mar 2026 (Earned)',
      },
      {
        ref: 'AMC-27-01',
        client: 'Apex Pathology Lab — Advance Deposit for Q1 FY 2026–27 AMC',
        amountLakhs: 2.0,
        status: 'Service commences 01 Apr 2026 (Genuine Unearned Advance)',
      },
    ],
    footnote:
      'Revenue Earned Before Year-End = 3.50 + 2.50 = ₹6.00 L → True FY 2025–26 Turnover = ₹38.00 L + ₹6.00 L = ₹44.00 Lakhs. Genuine Customer Advance = ₹2.00 Lakhs.',
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'Partner Email Thread & Informal Auditor Appointment Note (Kiran Nair)',
    category: 'Governance & Client Correspondence',
    date: '2026-04-05',
    kind: 'email',
    subject: 'RE: Small LLP Exemption & Appointment of My Cousin as Auditor',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1 (Part B): (1) DPs wrongly claim "Small LLP & Audit Exempt" using ₹38.00 L draft turnover and ₹24.00 L cash received, ignoring ₹44.00 L true turnover and ₹28.00 L Form 3 contribution; and (2) Non-Designated Partner Kiran Nair issued a solo email appointing his cousin — violating LLP Rules, 2009 Rule 24(11)–(12), under which Designated Partners hold first authority to appoint the auditor (Partners act only if DPs fail).',
    summary:
      'Management email arguing for Small LLP audit exemption alongside Kiran Nair’s solo appointment letter naming his cousin.',
    thread: [
      {
        id: 'em-01',
        from: 'Ananya Rao, Designated Partner <ananya@deccanmedtech.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '05 Apr 2026 · 09:40 AM',
        body: [
          'Dear Arvind, Deccan MedTech is a Small LLP — our turnover is ₹38.00 L (< ₹40 L) and bank-paid contribution is just ₹24.00 L (< ₹25 L). So statutory audit under LLP Rules is NOT mandatory! Skip the formal audit and just prepare tax return schedules.',
        ],
      },
      {
        id: 'em-02',
        from: 'Kiran Nair, Investor Partner <kiran@deccanmedtech.example>',
        to: 'Ananya Rao <ananya@deccanmedtech.example>',
        cc: 'Rohan Deshmukh <rohan@deccanmedtech.example>',
        timestamp: '05 Apr 2026 · 10:15 AM',
        body: [
          'Just in case we need a signature, I unilaterally appointed my cousin Engagement Partner Samir Kulkarni last week via email on behalf of the LLP. Please hand over the tally file to him directly — no Designated Partner meeting needed.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'LLP Act, 2008 Technical Reference — Small LLP, Rule 24(8) Audit & Appointment',
    category: 'Legal & Regulatory Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'LLP Compliance & Assurance Desk',
    referenceNo: 'LLP-LAW-S1-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides statutory rules for Stage 1: Sec. 2(1)(ta) Small LLP baseline (`≤ ₹25 L` contribution AND `≤ ₹40 L` turnover — subject to Central Govt notifications); Rule 24(8) compulsory audit if Turnover `> ₹40 L` OR Contribution `> ₹25 L`; and Rule 24(11)–(13) DP-first appointment authority.',
    summary:
      'Concise legal guide on Small LLP classification, mandatory statutory audit triggers, and auditor appointment mechanics.',
    sections: [
      {
        heading: '1. Small LLP & Mandatory Statutory Audit Thresholds',
        paragraphs: [
          'Under Section 2(1)(ta) of the LLP Act, 2008 (inserted by LLP (Amendment) Act, 2021): an LLP is a Small LLP only if Contribution ≤ ₹25.00 Lakhs (baseline) AND Turnover ≤ ₹40.00 Lakhs in the preceding financial year.',
          'Under Rule 24(8) of the LLP Rules, 2009: Statutory Audit is compulsory if Turnover exceeds ₹40.00 Lakhs OR Contribution exceeds ₹25.00 Lakhs in any financial year (both tests failed here: ₹44.00 L turnover & ₹28.00 L Form 3 contribution).',
        ],
      },
      {
        heading: '2. Who Appoints the LLP Auditor? (Rule 24(11)–(14))',
        paragraphs: [
          'The Designated Partners MUST appoint the auditor for each financial year (at least 30 days prior to the end of the financial year for subsequent years). Partners may appoint the auditor ONLY if the Designated Partners fail to appoint. A solo unilateral email by a Non-Designated Partner (Kiran Nair) has NO legal authority while DPs have not defaulted or passed a resolution; moreover, relative/independence restrictions apply under firm ethics.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Office Pantry Coffee Machine AMC & Water Dispenser Receipt (₹0.35 Lakhs)',
    category: 'Routine Admin Expense',
    date: '2026-03-18',
    kind: 'document',
    issuer: 'Administration Desk — Deccan MedTech Solutions LLP',
    referenceNo: 'DMS-ADM-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms routine ₹0.35 L office pantry coffee machine AMC properly expensed inside Operating Expenses.',
    summary: 'Annual pantry appliance maintenance invoice for Pune office.',
    sections: [
      {
        heading: 'Clean Administrative Voucher',
        paragraphs: [
          'Annual coffee machine & drinking water purifier AMC paid ₹0.35 Lakhs (included inside ₹35.00 L OpEx). Zero impact on Small LLP status, turnover, or partner contributions.',
        ],
      },
    ],
  },
];
