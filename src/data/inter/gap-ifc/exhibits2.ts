import type { CaseExhibit } from '../types';

export const GAP_IFC_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Management Inquiry Memo — CFO Rameshwar Kulkarni on CTRL-REV-03 & Bank Rec',
    category: 'Management Arguments',
    date: '2026-04-06',
    kind: 'email',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents two classic CA Intermediate IFC pushbacks: (1) claiming monthly bank reconciliations compensate for bypassed JV/credit-note approvals, and (2) claiming that posting a late April FS adjustment for ₹54.00 L automatically makes the 31 March Sec 143(3)(i) IFC report Unmodified.',
    summary:
      'Email from CFO Kulkarni pushing back against classifying CTRL-REV-03 as a Material Weakness and arguing for an Unmodified Sec 143(3)(i) IFC report.',
    subject: 'RE: IFC Sec 143(3)(i) Testing — CTRL-REV-03 & Proposed Clean IFC Conclusion',
    thread: [
      {
        id: 'em-01',
        from: 'Rameshwar Kulkarni <r.kulkarni@suryaprecision.example>',
        to: 'Engagement Partner Arvind Nair <anair@dkaca.in>',
        cc: 'Sneha Deshmukh <s.deshmukh@suryaprecision.example>',
        timestamp: '06 Apr 2026, 16:30 IST',
        body: [
          'Dear Arvind,',
          'I reviewed your exception sheet on CTRL-REV-03. Frankly, our November walkthrough passed without a hitch (#CN-402), and I only enabled BYPASS_APPROVAL in January so month-end closing wouldn’t stall while I travelled.',
          'Two reasons why we expect a CLEAN Unmodified IFC report under Sec 143(3)(i):',
          '1. Our monthly Deccan Commercial Bank & National Industrial Bank bank reconciliations operated 12/12 months with zero exceptions—that fully compensates for any missed dual signatures on credit notes or manual journals.',
          '2. Even if you treat those 6 entries (₹54.00 Lakhs) as errors, we are happy to record the ₹54.00 Lakh adjustment in the final financial statements today (bringing PBT to ₹666.00 Lakhs). Once the financial statements are adjusted cleanly, there is zero misstatement left, so your Sec 143(3)(i) IFC opinion as at 31 March 2026 must automatically be Unmodified!',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Draft Financial Summary & ICAI Sec 143(3)(i) IFC Reporting Reference',
    category: 'Draft FS & Standards Memo',
    date: '2026-04-05',
    kind: 'document',
    issuer: 'Technical Audit Desk — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-TECH-IFC-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides reconciled Draft PBT (₹720.00 L), Overall Materiality (₹36.00 L), Adjusted PBT (₹666.00 L), Material Weakness threshold principles, and ICAI Guidance Note rules explaining why FS adjustment does NOT cure an as-at-year-end IFC Material Weakness.',
    summary:
      'Financial statement baseline and technical reference checklist for reporting Internal Financial Controls under Section 143(3)(i) of the Companies Act, 2013.',
    sections: [
      {
        heading: '1. Financial & Materiality Baseline (in ₹ Lakhs)',
        paragraphs: [
          'Turnover: ₹21,000.00 Lakhs | Paid-up Share Capital: ₹1,800.00 Lakhs | Bank & FI Borrowings: ₹4,200.00 Lakhs.',
          'Draft PBT: ₹720.00 Lakhs | Unmitigated CTRL-REV-03 Exception Exposure: ₹54.00 Lakhs | Adjusted PBT (if corrected in FS): ₹666.00 Lakhs.',
          'Overall Materiality (5% Draft PBT) = ₹36.00 Lakhs | Performance Materiality (75%) = ₹27.00 Lakhs | Clearly Trivial (5%) = ₹1.80 Lakhs.',
        ],
      },
      {
        heading: '2. Sec 143(3)(i) Reporting Principles',
        paragraphs: [
          'Both Design AND Operating Effectiveness Required: A control that is well-designed (EX-02) but fails systematically in operation across 24.00% of Q4 samples (EX-03) without an effective compensating control constitutes a control deficiency—and where unmitigated exposure (₹54.00 L) exceeds Overall Materiality (₹36.00 L), a Material Weakness exists.',
          'Compensating Control Rule: A compensating control must address the SAME assertion and risk at a sufficiently precise level. Monthly bank reconciliations verify cash/bank clearing—they NEVER detect unapproved P&L accruals, CWIP capitalisations, or omitted dealer credit notes.',
          'Separate Opinions (FS Adjustment Does NOT Cure Year-End IFC): Under ICAI Guidance Note on Audit of IFCoFR, correcting the ₹54.00 L misstatement in final accounts permits an Unmodified FS opinion under SA 700, BUT the Sec 143(3)(i) report expresses an opinion on whether adequate IFCoFR were operating effectively AS AT 31 March 2026. Because the Material Weakness existed and operated unmitigated as at 31 March 2026 (before auditor intervention), the auditor MUST express a Modified (Qualified or Adverse) IFC Opinion separately in Annexure B.',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Shop-Floor CNC Coolant & Carbide Tool-Bit Yield Log (CTRL-OPS-05)',
    category: 'Non-IFCoFR Operational KPI',
    date: '2026-03-31',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Out-of-scope distractor (CTRL-OPS-05): measures shop-floor CNC machine coolant consumption and carbide tool-bit life—an operational efficiency metric outside Sec 143(3)(i) Internal Financial Controls over Financial Reporting.',
    summary:
      'Weekly manufacturing efficiency dashboard tracking CNC machine coolant recovery and tool wear in Pune Plant Bay 2.',
    unitNote: 'Operational engineering KPIs only (non-financial).',
    columns: [
      { key: 'bay', label: 'Machine Shop Bay', type: 'text', align: 'left' },
      { key: 'coolantYieldPct', label: 'Coolant Recovery %', type: 'percent', align: 'right' },
      { key: 'status', label: 'Operational KPI Status', type: 'text', align: 'left' },
    ],
    rows: [
      { bay: 'CNC Forge Line A', coolantYieldPct: 94.2, status: 'Within 92% engineering target' },
      { bay: 'CNC Forge Line B', coolantYieldPct: 93.8, status: 'Within 92% engineering target' },
    ],
    footnote: 'Pure operational KPI outside IFCoFR financial reporting scope.',
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Employee Annual Health Screening & Plant Fire-Drill Register (FY 2025–26)',
    category: 'Routine Admin (Immaterial)',
    date: '2026-03-15',
    kind: 'document',
    issuer: 'EHS & HR Compliance Desk — Surya Precision Forgings Ltd.',
    referenceNo: 'SPF-EHS-2026-08',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: routine annual employee medical check-up & fire drill expenditure of ₹0.90 Lakhs (below ₹1.80 L CTT) properly approved and accounted.',
    summary:
      'Annual occupational health camp invoice and factory fire-evacuation drill sign-off sheet.',
    sections: [
      {
        heading: 'Occupational Health & Fire Drill Summary (#SPF-EHS-2026-08)',
        paragraphs: [
          'Annual factory medical screening (310 shop-floor workers) and quarterly fire-hydrant drill: ₹0.90 Lakhs total cost (below Clearly Trivial Threshold ₹1.80 Lakhs), fully supported by hospital bills and EHS logs.',
        ],
      },
    ],
  },
];
