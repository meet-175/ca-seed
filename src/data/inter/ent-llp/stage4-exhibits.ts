import type { CaseExhibit } from '../types';

export const ENT_LLP_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Consolidated Adjusted Statement of Assets, Liabilities & Income (Stages 1–3)',
    category: 'Carried-Over Evidence',
    date: '2026-04-10',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Carries every verified adjustment from Stages 1–3 into the final reporting & MCA filing audit: Turnover = ₹44.00 L, Paid-Up Contribution = ₹24.00 L (₹28.00 L committed), Excess DP Drawings = ₹2.40 L, Horizon Bad Debt = ₹14.00 L, Adjusted Net Loss = −₹17.40 L, Solvency Deficit = ₹5.80 L (0.74x), and exact Adjusted Balance Sheet footing = ₹40.20 Lakhs (Assets ₹40.20 L = Equity ₹8.20 L + Liabilities ₹32.00 L).',
    summary:
      'Final reconciled Balance Sheet and P&L bridge consolidating all audit adjustments from Stages 1 to 3 for statutory reporting and Forms 8/11 verification.',
    unitNote: 'Amounts in ₹ Lakhs as at 31 March 2026. All figures reflect verified adjustments from Stages 1–3.',
    columns: [
      { key: 'head', label: 'Balance Sheet / Statement Line Item', type: 'text', align: 'left' },
      { key: 'draftLakhs', label: 'Draft Books (₹ L)', type: 'currency', align: 'right' },
      { key: 'adjLakhs', label: 'Adjusted (₹ L)', type: 'currency', align: 'right' },
      { key: 'basis', label: 'Audit Adjustment Source', type: 'text', align: 'left' },
    ],
    rows: [
      { head: 'Net Diagnostic Equipment (PPE)', draftLakhs: 24.0, adjLakhs: 24.0, basis: 'Verified fixed asset schedule' },
      { head: 'Inventory (Medical Sensor Kits)', draftLakhs: 5.0, adjLakhs: 5.0, basis: 'Physically verified; NRV confirmed' },
      { head: 'Trade Receivables', draftLakhs: 21.0, adjLakhs: 7.0, basis: 'S3: −₹14.00 L Horizon CIRP bad debt' },
      { head: 'Vendor & Partner Advances', draftLakhs: 6.0, adjLakhs: 2.0, basis: 'S2: −₹4.00 L Rohan JV-04 sham IP' },
      { head: 'Cash & Bank Balance', draftLakhs: 2.2, adjLakhs: 2.2, basis: 'Direct bank confirmation matched' },
      { head: 'TOTAL ASSETS', draftLakhs: 58.2, adjLakhs: 40.2, basis: 'Adjusted Balance Sheet footing = ₹40.20 L' },
      { head: 'Paid-Up Contribution (Committed ₹28 L)', draftLakhs: 28.0, adjLakhs: 24.0, basis: 'S2: ₹4.00 L Rohan unpaid obligation' },
      { head: 'Opening Reserves', draftLakhs: 4.0, adjLakhs: 4.0, basis: 'Opening audited balance' },
      { head: 'Less: Excess DP Drawings', draftLakhs: 0.0, adjLakhs: -2.4, basis: 'S2: Ananya ₹1.50 L + Rohan ₹0.90 L' },
      { head: 'Less: Net Loss for FY 2025–26', draftLakhs: -11.8, adjLakhs: -17.4, basis: 'S1 +₹6 L AMC; S2 +₹2.4 L; S3 −₹14 L' },
      { head: 'TOTAL PARTNERS’ EQUITY', draftLakhs: 20.2, adjLakhs: 8.2, basis: '₹24.00 + ₹4.00 − ₹2.40 − ₹17.40 (70% drop vs ₹28 L)' },
      { head: 'Bank Term Loan (> 12 Months LT)', draftLakhs: 10.0, adjLakhs: 10.0, basis: 'Deccan Mercantile Bank sanction' },
      { head: 'Bank Term Loan (< 12 Months ST)', draftLakhs: 8.0, adjLakhs: 8.0, basis: 'Current maturity included in 12m test' },
      { head: 'Trade Payables & Overdue GST/PF', draftLakhs: 12.0, adjLakhs: 12.0, basis: 'Includes ₹3.00 L overdue statutory dues' },
      { head: 'Customer Advances', draftLakhs: 8.0, adjLakhs: 2.0, basis: 'S1: −₹6.00 L earned Mar AMCs (Rev = ₹44 L)' },
      { head: 'TOTAL EQUITY & LIABILITIES', draftLakhs: 58.2, adjLakhs: 40.2, basis: 'Exact match: ₹8.20 L + ₹32.00 L = ₹40.20 L' },
    ],
    footnote:
      'Memo: Adjusted Turnover = ₹44.00 L (Draft ₹38.00 L + ₹6.00 L earned AMCs). Realisable Current Assets = ₹16.20 L vs 12-Month Liabilities = ₹22.00 L → Working-Capital Solvency Deficit = ₹5.80 L (0.74x).',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Draft MCA Form 11 (Annual Return) & Draft Form 8 (Statement of Account & Solvency)',
    category: 'Statutory Filings Under Audit',
    date: '2026-04-10',
    kind: 'document',
    issuer: 'Client Compliance Consultant — Draft Pre-Upload Extracts',
    referenceNo: 'DMS-MCA-F11-F8-02',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4 (Multi-Error Filing Defects): Draft Form 11 erroneously names non-DP Kiran Nair as a Designated Partner (Form 3 shows Ananya & Rohan only), leaves the Rule 24(8) mandatory audit tick blank, reports ₹28.00 L fully paid (vs ₹24.00 L paid / ₹4.00 L unpaid), and schedules filing on 30 October 2026 instead of 30 May 2026 (153 days late!). Draft Form 8 reports draft ₹38.00 L turnover (vs ₹44.00 L) and retains the false "ABLE TO PAY" solvency tick despite the ₹5.80 L deficit. Form 3 has also not been updated for any partner/contribution changes.',
    summary:
      'Draft pre-filing extracts of Form 11, Form 8, and Form 3 status prepared by the client’s compliance consultant.',
    sections: [
      {
        heading: '1. Draft Form 11 — Annual Return (FY 2025–26)',
        paragraphs: [
          'Statutory Due Date: 30 May 2026 (60 days from 31 March 2026). Consultant Note: "Upload planned together with Form 8 on 30 October 2026 to save coordination effort" → 153 days late (May: 1, Jun: 30, Jul: 31, Aug: 31, Sep: 30, Oct: 30).',
          'Partner Table Error: Lists Kiran Nair as "Designated Partner" (contradicting LLP Agreement & Form 3 — DPs are ONLY Ananya Rao [DPIN 0012345] and Rohan Deshmukh [DPIN 0012345]).',
          'Contribution Error: Shows Total Contribution Received = ₹28.00 Lakhs (overstated by ₹4.00 L; actual bank-verified paid-up = ₹24.00 L; ₹4.00 L unpaid from Rohan JV-04).',
          'Audit Requirement Box: "Whether audit of accounts is mandatory under Rule 24(8)?" left BLANK / unchecked despite Turnover ₹44.00 L (> ₹40 L) and Form 3 Contribution ₹28.00 L (> ₹25 L).',
        ],
      },
      {
        heading: '2. Draft Form 8 — Statement of Account & Solvency (Part A & Part B)',
        paragraphs: [
          'Statutory Due Date: 30 October 2026 (30 days from 6 months after financial year-end).',
          'Part A (Solvency Declaration): Ticks "YES — the LLP is able to pay its debts in full as they become due in the normal course of business" (unsupported — ₹5.80 L deficit, 0.74x, ₹3.00 L overdue GST/PF, zero funding commitment!).',
          'Part B (Statement of Account): Carries Draft Turnover = ₹38.00 Lakhs (omitting ₹6.00 L earned Mar AMCs), Unadjusted Receivables = ₹21.00 L (omitting ₹14.00 L Horizon bad debt), and Gross Assets = ₹58.20 L (vs ₹40.20 L).',
        ],
      },
      {
        heading: '3. Form 3 Status (LLP Agreement Changes)',
        paragraphs: [
          'Last filed Form 3 dated 10 April 2023. No supplementary Form 3 filed to revise partner roles, ratify Kiran Nair’s appointment as DP, or amend remuneration/valuation clauses for JV-04.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Final DP Email — Demand for Clean Unmodified Report & Pre-Clearance of Form 8',
    category: 'Management Confrontation',
    date: '2026-04-11',
    kind: 'email',
    subject: 'URGENT: Sign Clean Unmodified Report & Clear Form 8 Today',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents the final confrontation: Designated Partners refuse to book the ₹14.00 L Horizon Bio-Labs bad debt, refuse to provide written funding/moratorium support for the ₹5.80 L solvency deficit, ask the auditor to "ignore" the Form 11 Kiran Nair / 30 Oct filing delay, and demand a clean Unmodified Report so Deccan Mercantile Bank does not recall the ₹18.00 L Term Loan.',
    summary:
      'Final closing-meeting email from Ananya Rao and Rohan Deshmukh refusing adjustments and demanding a clean report.',
    thread: [
      {
        id: 'em-01',
        from: 'Ananya Rao & Rohan Deshmukh <dps@deccanmedtech.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '11 Apr 2026 · 11:30 AM',
        body: [
          'Our board meeting with Deccan Mercantile Bank is tomorrow morning. We will NOT record the ₹14.00 L Horizon Bio-Labs write-off, we will NOT adjust Rohan’s ₹4.00 L IP contribution (JV-04), and we are NOT signing any personal funding letter.',
          'Please issue a CLEAN Unmodified Independent Auditor’s Report right now and leave out any Material Uncertainty paragraph. As for Form 11 showing Kiran as DP and filing on 30 October together with Form 8 — just ignore it, MCA rarely notices!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'LLP Statutory Filing Deadlines, Additional Fees & SA 705/570 Reporting Guide',
    category: 'Legal & Auditing Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Assurance & MCA Compliance Technical Desk',
    referenceNo: 'LLP-FIL-S4-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Sets out exact statutory deadlines, additional fee calculation rules, ITR-5 tax return requirement (due 31 Oct for audited LLPs), and SA 705 / SA 570 reporting obligations when management refuses material adjustments and omits going-concern disclosures.',
    summary:
      'Consolidated reference covering Form 3, Form 11, Form 8, ITR-5 deadlines, late fee risks, and modified audit report triggers.',
    sections: [
      {
        heading: '1. LLP Statutory Filing Calendar & Late Fees',
        paragraphs: [
          'Form 3 (LLP Agreement & Changes): Within 30 days of execution/modification. Failure blocks valid alteration of DP status or profit/remuneration terms.',
          'Form 11 (Annual Return — Sec. 35): Due 30 May 2026 (within 60 days of year-end). Baseline additional fee: ₹100 per day of default → 153 days late (30 May → 30 Oct 2026) = ₹15,300 baseline.',
          'Form 8 (Statement of Account & Solvency — Sec. 34): Due 30 October 2026 (within 30 days from end of 6 months of FY close). Requires DP solvency signature & auditor certification where Rule 24(8) applies.',
          'ITR-5 (Income Tax Return — Audited LLP): Due 31 October 2026.',
        ],
      },
      {
        heading: '2. Audit Opinion Selection — SA 705 & SA 570',
        paragraphs: [
          'Qualified Opinion (SA 705): Appropriate where misstatements (refused ₹14.00 L Horizon bad debt + ₹4.00 L unvalued JV-04 IP + ₹2.40 L excess DP payout + ₹6.00 L unrecognised AMC revenue) are material but NOT pervasive — OR Adverse Opinion if judged pervasive to the financial statements as a whole (verify & justify explicitly; ₹14 L + ₹4 L = ₹18 L vs ₹8.20 L equity is massive!).',
          'Material Uncertainty Related to Going Concern (SA 570): Mandatory separate section (NEVER buried in EOM!) where ₹5.80 L working-capital deficit (0.74x), −₹17.40 L net loss, ₹2.20 L cash, and ₹3.00 L overdue GST/PF cast significant doubt on going concern. If management OMITS adequate disclosure, issue Qualified/Adverse Opinion per SA 570.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Deliverable Template — Auditor’s Report & LLP Filing Checklist Matrix',
    category: 'Working Paper Template',
    date: '2026-04-10',
    kind: 'document',
    issuer: 'Deshmukh & Associates, Chartered Accountants',
    referenceNo: 'DMS-TMPL-S4-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the required structure for the Stage 4 capstone written deliverable: Independent Auditor’s Report (Opinion, Basis for Qualified/Adverse Opinion, SA 570 Material Uncertainty Related to Going Concern, Report on Other Legal/Regulatory Requirements covering Rule 24(8) & Form 8 solvency warning) plus the complete Filing Checklist for Forms 3, 8, 11, and ITR-5.',
    summary:
      'Structured template guiding the final written Independent Auditor’s Report and statutory compliance checklist.',
    sections: [
      {
        heading: 'Part A — Independent Auditor’s Report (LLP Act, 2008 & Rule 24)',
        paragraphs: [
          '1. Title, Addressee (Designated Partners / Partners of M/s Deccan MedTech Solutions LLP), & Qualified/Adverse Opinion header (SA 705).',
          '2. Basis for Modified Opinion — quantify all unadjusted misstatements: ₹6.00 L AMC revenue (Turnover ₹44.00 L vs ₹38.00 L), ₹4.00 L JV-04 unvalued IP (Paid-Up ₹24.00 L vs ₹28.00 L), ₹2.40 L excess DP drawings, and ₹14.00 L Horizon Bio-Labs CIRP bad debt (Net Loss −₹17.40 L; Equity ₹8.20 L; BS ₹40.20 L).',
          '3. Material Uncertainty Related to Going Concern (SA 570) — ₹5.80 L deficit (0.74x), ₹2.20 L cash, ₹3.00 L overdue GST/PF, zero funding commitment.',
          '4. Legal & Regulatory Note — Rule 24(11) invalid appointment by non-DP Kiran (ratification required) & Form 8 Part A unsupported "Able to Pay" solvency warning.',
        ],
      },
      {
        heading: 'Part B — LLP Filing Checklist (Action Owner, Deadline & Status)',
        paragraphs: [
          'Form 3 (Agreement & partner role/DP check, 30 days) · Form 11 (30 May 2026 — fix Kiran DP error, audit tick, ₹24 L paid-up; avoid 153-day delay / ₹15,300+ penalty) · Form 8 (30 Oct 2026 — fix ₹44 L turnover, ₹40.20 L BS, remove false solvency tick until ₹5.80 L+ cured) · ITR-5 (31 Oct 2026).',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Pune Office Lease Renewal & March Electricity Utility Bill (₹0.54 Lakhs)',
    category: 'Routine Admin Record',
    date: '2026-03-31',
    kind: 'document',
    issuer: 'Office Admin — Deccan MedTech Solutions LLP',
    referenceNo: 'DMS-ADM-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: documents a routine renewed Pune office electricity bill and lease receipt (₹0.54 L) paid cleanly with zero filing, solvency, or reporting impact.',
    summary: 'Routine office lease renewal acknowledgement and electricity bill receipt.',
    sections: [
      {
        heading: 'Clean Admin Expense Record',
        paragraphs: [
          'Baner office monthly electricity bill & renewal stamp duty of ₹0.54 Lakhs paid cleanly on 29 March 2026 (included in ₹35.00 L OpEx). Zero Form 8, Form 11, or solvency implication.',
        ],
      },
    ],
  },
];
