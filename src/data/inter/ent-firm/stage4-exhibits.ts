import type { CaseExhibit } from '../types';

export const ENT_FIRM_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Stages 1–3 Carried-Over Audit Trail & Adjusted Balance Sheet Schedule',
    category: 'Carried-Over Evidence',
    date: '2026-04-10',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates all findings from Stages 1–3 into the fully reconciled ₹374.50 L Adjusted Balance Sheet (eliminating ₹20.00 L self-generated Goodwill, moving Suresh’s ₹40.00 L + ₹2.40 L u/s 37 interest to Debt, restoring ₹4.80 L personal OpEx to Raghav Drawings, and capping Interest/Remuneration at ₹16.80 L / ₹20.00 L).',
    summary:
      'Complete Draft-to-Adjusted Balance Sheet reconciliation incorporating every verified Stage 1–3 adjustment.',
    unitNote: 'Amounts in ₹ Lakhs. Adjusted Assets = ₹374.50 L = Adjusted Equity & Liabilities (Balanced).',
    columns: [
      { key: 'head', label: 'Balance Sheet Line Item', type: 'text', align: 'left' },
      { key: 'draftLakhs', label: 'Pre-Audit Draft (₹ L)', type: 'currency', align: 'right' },
      { key: 'adjLakhs', label: 'Audit-Adjusted (₹ L)', type: 'currency', align: 'right' },
      { key: 'originStage', label: 'Stage & Basis', type: 'text', align: 'left' },
    ],
    rows: [
      { head: 'Plant, Machinery & Shed (Net)', draftLakhs: 160.0, adjLakhs: 160.0, originStage: 'Verified Clean' },
      { head: 'Self-Generated Goodwill (JV-01)', draftLakhs: 20.0, adjLakhs: 0.0, originStage: 'S3: Written off against Capital (AS 26)' },
      { head: 'Inventory (₹75 L) & Debtors (₹65 L)', draftLakhs: 140.0, adjLakhs: 140.0, originStage: 'Verified Clean' },
      { head: 'Cash & Bank Balances', draftLakhs: 74.5, adjLakhs: 74.5, originStage: 'S1: 12.50% cash sales trigger Sec. 44AB' },
      { head: 'Active Partners’ Fixed Capital (52/52/26)', draftLakhs: 190.0, adjLakhs: 130.0, originStage: 'S1/S3: Less ₹40 L Suresh & ₹20 L Goodwill' },
      { head: 'Active Current A/cs (46.60/49.90/13.60)', draftLakhs: 70.5, adjLakhs: 110.1, originStage: 'S2/S3: Net Profit ₹68 L less Drawings ₹10.3 L' },
      { head: 'Retired Suresh Patil Loan u/s 37', draftLakhs: 0.0, adjLakhs: 42.4, originStage: 'S1–S3: ₹40 L Principal + ₹2.40 L (6% Int)' },
      { head: 'Sahyadri Co-op Bank Term Loan', draftLakhs: 52.0, adjLakhs: 52.0, originStage: 'S3: SA 505 Direct Confirmation Clean' },
      { head: 'Trade Payables & Statutory Dues', draftLakhs: 40.0, adjLakhs: 40.0, originStage: 'Verified Clean' },
    ],
    footnote:
      'Adjusted Assets = 160 + 0 + 140 + 74.5 = ₹374.50 L. Adjusted Equity + Liabilities = 130 + 110.1 + 42.4 + 52 + 40 = ₹374.50 L.',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Managing Partner Formal Dispute Letter & Refusal to Adjust Accounts',
    category: 'Partner Dispute Correspondence',
    date: '2026-04-11',
    kind: 'email',
    subject: 'DISPUTE NOTICE: We Reject Audit Adjustments & Form 3CB/3CD Filings',
    isKeyEvidence: true,
    evidenceRationale:
      'Formalises Stage 4’s first crisis: Raghav Deshpande (with Vikram Joshi’s backing) refuses to sign the Adjusted Balance Sheet (₹374.50 L), demanding a clean Unmodified Report on the original ₹47.50 L draft profit (retaining ₹20 L Goodwill, ₹4.80 L personal trip in OpEx, 15% interest, ₹24 L salary, and omitting Tax Audit u/s 44AB)—directly triggering a Qualified / Adverse Opinion under SA 705.',
    summary:
      'Written refusal by Managing Partner Raghav Deshpande rejecting Stage 1–3 audit adjustments and demanding an unmodified report.',
    thread: [
      {
        id: 'em-01',
        from: 'Raghav Deshpande, Managing Partner <raghav@sahyadriprecision.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        cc: 'Meera Kulkarni <meera@sahyadriprecision.example>; Vikram Joshi <vikram@sahyadriprecision.example>',
        timestamp: '11 Apr 2026 · 09:15 AM',
        body: [
          'Dear Arvind,',
          'Following yesterday’s draft adjustments table, Vikram and I formally DISPUTE your report. We will NOT adjust the accounts: keep our ₹20.00 L Goodwill, leave Suresh’s ₹40.00 L inside Capital, retain 15% interest (₹28.50 L) and ₹24.00 L remuneration, keep my ₹4.80 L travel/home bills in OpEx, and drop Form 3CB/3CD Tax Audit.',
          'Issue an Unmodified Clean Report on our original Draft Accounts (₹47.50 L Profit) or clarify how you intend to qualify your Partners’ Report.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Advocate Legal Notice From Retired Partner Suresh Patil (Sec. 37 Option)',
    category: 'Legal Notice & Sec. 37 Claim',
    date: '2026-04-11',
    kind: 'document',
    issuer: 'M/s Kale & Sane Advocates (Counsel for Suresh Patil)',
    referenceNo: 'LEGAL-SP-2026-09',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4: Retired Partner Suresh Patil formally invokes Section 37 of the Indian Partnership Act, 1932, asserting that because his ₹40.00 L balance was used throughout FY 2025–26 without final settlement, he elects the proportionate subsequent profit share (`₹40 L / ₹170 L Adjusted Capital Base × ₹68.00 L Adjusted Profit = ₹16.00 Lakhs`) INSTEAD of the 6% default interest (`₹2.40 L`)—exposing the firm to ₹13.60 Lakhs additional liability (`₹56.00 L` total claim vs `₹42.40 L` accrued).',
    summary:
      'Advocate notice from Retired Partner Suresh Patil exercising his statutory Section 37 election to claim subsequent profit share instead of 6% interest.',
    sections: [
      {
        heading: 'Statutory Election Under Section 37 of Indian Partnership Act, 1932',
        paragraphs: [
          'Take Notice that our client Shri Suresh Patil retired on 31 March 2025 leaving ₹40.00 Lakhs unsettled in M/s Sahyadri Precision Components, which the continuing partners utilised without final settlement or express contract for FY 2025–26.',
          'Under Section 37 of the Partnership Act, 1932, our client hereby exercises his statutory option to claim SUCH SHARE OF THE PROFITS made since retirement as may be attributable to the use of his share of property/capital (₹40.00 L ÷ ₹170.00 L total Adjusted Capital Base [₹130 L Active Capital + ₹40 L Suresh Balance] × ₹68.00 L Adjusted FY26 Net Profit = ₹16.00 Lakhs), bringing his total claim to ₹56.00 Lakhs INSTEAD of ₹2.40 Lakhs (6% interest)—an incremental ₹13.60 Lakhs claim.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'Quantified Misstatement Impact Summary & Dispute Resolution Note',
    category: 'Audit Evaluation Workpaper',
    date: '2026-04-11',
    kind: 'document',
    issuer: 'Audit Senior — Reporting & Opinion Workpaper',
    referenceNo: 'SPC-RPT-EVAL-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Aggregates every unadjusted misstatement if Raghav refuses Stage 1–3 corrections: ₹20.00 L Goodwill overstatement, ₹40.00 L / ₹42.40 L Debt-Equity misclassification (plus ₹13.60 L incremental Sec. 37 profit-share election risk), ₹4.80 L personal drawings inside OpEx, ₹11.70 L excess interest, and ₹4.00 L excess salary—pervasive/material across P&L, Capital, Current Accounts, Assets, and Liabilities under SA 705.',
    summary:
      'Summary of uncorrected misstatements, Deed violations, and Section 37 exposure feeding the Independent Auditor’s Report to Partners.',
    sections: [
      {
        heading: '1. Materiality & Cumulative Impact if Unadjusted',
        paragraphs: [
          'If Management retains original Draft Accounts (₹47.50 L Profit, ₹190 L Capital, ₹20 L Goodwill, ₹0 Retired Loan): (a) Intangible Assets overstated by ₹20.00 L; (b) Fixed Capital overstated by ₹60.00 L (₹40 L Suresh + ₹20 L Goodwill); (c) Retired Loan understated by ₹42.40 L (up to ₹56.00 L if Sec. 37 profit share of ₹16.00 L succeeds); (d) Net Profit understated by ₹20.50 L; and (e) Form 3CB/3CD Tax Audit compliance violated.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Auditing Standards Guide: SA 700, SA 705, Deed Compliance & Form 3CB',
    category: 'Reporting Standards Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'Assurance Practice Technical Committee',
    referenceNo: 'SPC-SA705-S4-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides reporting rules for the Partners’ Report: when multiple major Balance Sheet & P&L items remain uncorrected (or pervasive), issue a Qualified or Adverse Opinion under SA 705 with an explicit Basis paragraph detailing Deed breaches, AS 26 Goodwill, Sec. 37 dispute disclosure, and compulsory Form 3CB/3CD reporting.',
    summary:
      'Reporting template rules for partnership firm audit opinions, deed compliance disclosures, and Sec. 44AB tax audit duties.',
    sections: [
      {
        heading: '1. Reporting When Partners Refuse Adjustments (SA 705)',
        paragraphs: [
          'When partners refuse material adjustments across Goodwill, Retired Partner Capital/Loan, Personal Expenses, Interest, and Remuneration, the Auditor MUST express a Modified Opinion (Qualified "except for", or Adverse if pervasive across Equity, Debt, Assets & Profit) under SA 705—stating quantified impacts in the Basis for Opinion paragraph.',
        ],
      },
      {
        heading: '2. Deed Compliance & Sec. 37 Legal Dispute Disclosure',
        paragraphs: [
          'Report to Partners must document every Registered Deed breach (Clause 8 interest 15% vs 12%, Clause 9 salary ₹24 L vs ₹20 L, missing Vikram Supplementary Deed/RoF Form V) AND disclose Suresh Patil’s Sec. 37 profit-share election (₹16.00 L vs ₹2.40 L = +₹13.60 L incremental exposure).',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Annual Standard Fire & Burglary Insurance Policy Receipt (₹0.95 Lakhs)',
    category: 'Routine Insurance File',
    date: '2026-03-15',
    kind: 'document',
    issuer: 'Admin Desk — Sahyadri Precision Components',
    referenceNo: 'SPC-INS-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹0.95 L factory machinery & inventory fire policy is active through February 2027 with no partner dispute or misstatement.',
    summary:
      'Routine factory plant and stock insurance policy renewal certificate.',
    sections: [
      {
        heading: 'Clean Insurance Coverage',
        paragraphs: [
          'New India Assurance Policy covering ₹160.00 L Plant & ₹75.00 L Inventory verified intact (annual premium ₹0.95 L cleanly expensed). Zero partner dispute impact.',
        ],
      },
    ],
  },
];
