import type { CaseExhibit } from '../types';

export const ENT_COOP_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Registered Bye-Laws Extract — Loan Caps, Shares, Reserves & Investments',
    category: 'Governing Document',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Kaveri Krishi & Gramin Co-op Credit Society Ltd.',
    referenceNo: 'KKCS-BL-2014',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes every bright-line ceiling tested across Stages 1–4: Bye-Law 14 (₹10.00 L max single-member loan, disinterested quorum for committee loans), 20% individual shareholding cap (₹20.00 L on ₹100 L share capital), 25% mandatory Statutory Reserve transfer, and permitted DCCB/G-Sec investments.',
    summary:
      'Key extracts from the society’s registered bye-laws governing loans, committee members, share limits, reserves, and investments.',
    sections: [
      {
        heading: 'Core Statutory & Bye-Law Limits',
        paragraphs: [
          '• Bye-Law 14 (Loan Limit): Maximum loan to ANY single member (including committee members) is ₹10.00 Lakhs. Loans to a committee member or relative require full disclosure, disinterested quorum, and Registrar intimation.',
          '• Bye-Law 9 (Shareholding Ceiling): No individual member may hold more than 20% of paid-up share capital (subject to State Act rupee limits).',
          '• Bye-Law 22 (Statutory Reserve & Dividend): At least 25% of Net Profit MUST be transferred to the Statutory Reserve Fund BEFORE declaring any dividend.',
          '• Bye-Law 26 (Investments): Surplus funds may be invested ONLY in State Co-op Bank / DCCB deposits, Government Securities, or Trustee Securities — corporate debentures of private companies are PROHIBITED without Registrar sanction.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Consolidated Trial Balance as on 31 March 2026 (₹500.00 L)',
    category: 'Financial Statement Base',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the exact balanced ₹500.00 L Trial Balance establishing Draft Net Profit (₹30.00 L = ₹92.00 L Income − ₹62.00 L Expenses), ₹100.00 L Paid-Up Share Capital (basis for ₹20.00 L 20% ceiling), ₹260.00 L Gross Loans, ₹15.00 L Corporate Debentures red flag, and ₹18.00 L Interest Receivable (incl. ₹6.00 L overdue interest!).',
    summary:
      'Balanced ₹500.00 L Draft Trial Balance for FY 2025–26 prepared by the Society Secretary.',
    unitNote: 'Amounts in ₹ Lakhs. Dr. Total = Cr. Total = ₹500.00 Lakhs.',
    columns: [
      { key: 'drHead', label: 'Debit Head', type: 'text', align: 'left' },
      { key: 'drAmt', label: 'Dr (₹ L)', type: 'currency', align: 'right' },
      { key: 'crHead', label: 'Credit Head', type: 'text', align: 'left' },
      { key: 'crAmt', label: 'Cr (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { drHead: 'Loans & Advances to Members (Gross)', drAmt: 260.0, crHead: 'Paid-Up Share Capital', crAmt: 100.0 },
      { drHead: 'Investments — DCCB FDs & G-Secs', drAmt: 65.0, crHead: 'Statutory Reserve Fund (Open)', crAmt: 40.0 },
      { drHead: 'Investments — Deccan Agro Debentures', drAmt: 15.0, crHead: 'Member Deposits (Saving/Term)', crAmt: 240.0 },
      { drHead: 'Cash & DCCB Current Bank', drAmt: 42.0, crHead: 'Overdue / Bad Debt Prov. (Open)', crAmt: 10.0 },
      { drHead: 'Office Building & Equipment (Net)', drAmt: 38.0, crHead: 'Sundry Creditors & Dividend Pay.', crAmt: 18.0 },
      { drHead: 'Interest Receivable (incl. ₹6 L overdue)', drAmt: 18.0, crHead: 'Interest Earned on Loans (Draft)', crAmt: 74.0 },
      { drHead: 'Interest Paid on Member Deposits', drAmt: 34.0, crHead: 'Interest & Dividend on Investments', crAmt: 12.0 },
      { drHead: 'Staff Salaries & Overheads (₹22) + Fees (₹6)', drAmt: 28.0, crHead: 'Entrance Fees & Misc. Income', crAmt: 6.0 },
      { drHead: 'TOTAL DEBIT', drAmt: 500.0, crHead: 'TOTAL CREDIT', crAmt: 500.0 },
    ],
    footnote:
      'Draft Income = ₹74.00 + ₹12.00 + ₹6.00 = ₹92.00 L | Draft Expenses = ₹34.00 + ₹22.00 + ₹6.00 = ₹62.00 L | Draft Net Profit = ₹30.00 L | Draft BS = ₹438.00 L. Immediate red flags visible in TB: ₹15.00 L Corporate Debentures & ₹6.00 L overdue Interest Receivable!',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'Managing Committee Minutes Extract — Three Governance Red Flags',
    category: 'Governance Minutes',
    date: '2026-01-18',
    kind: 'document',
    issuer: 'Secretary — Managing Committee Minute Book',
    referenceNo: 'KKCS-MIN-2526',
    isKeyEvidence: true,
    evidenceRationale:
      'Progressive Stage 1 → Stages 2–3 trigger! Reveals three unverified governance red flags: (1) an unindexed "Committee Members’ Loan Register" omitted from the main loan file; (2) ₹15.00 L invested in Deccan Agro Pvt. Ltd. debentures "on Chairman’s recommendation"; and (3) a concentration alert on the Vice-Chairman’s share certificate holding (₹24.00 L!).',
    summary:
      'Board minute excerpts disclosing unindexed committee loans, private corporate debentures, and concentrated shareholding.',
    sections: [
      {
        heading: 'FY 2025–26 Minute Highlights (Audit Risk Triggers)',
        paragraphs: [
          '• 14 Jul 2025: "Chairman’s loan renewals and two family agricultural loans kept in separate confidential folder pending ratification." (→ Triggers Stage 2 Loan Limit Trace!)',
          '• 29 Sep 2025: "Ratified ₹15.00 L subscription to 11% unlisted debentures of Deccan Agro Pvt. Ltd. for higher yield." (→ Triggers Stage 3 Investment Audit!)',
          '• 18 Jan 2026: "Noted Vice-Chairman Smt. Meera Kulkarni’s cumulative shares reached ₹24.00 L; Secretary proposes maintaining Grade A and paying 18% dividend." (→ Triggers Stage 3 Share Cap & Reserve Audit!)',
        ],
      },
    ],
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'State Registrar Audit Classification Criteria (Grades A–D)',
    category: 'Regulatory Reference',
    date: '2025-04-01',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the objective benchmark showing why management’s claimed "Grade A" requires overdue loans ≤ 10%, ZERO Act/Bye-Law breaches, and compliant Statutory Reserve/Investment norms.',
    summary:
      'Reference table summarizing typical State Co-operative Registrar audit classification grades A through D.',
    unitNote: 'Typical CA Inter / State Registrar thresholds.',
    columns: [
      { key: 'grade', label: 'Audit Class', type: 'text', align: 'left' },
      { key: 'overdue', label: 'Overdue % of Loans', type: 'text', align: 'left' },
      { key: 'compliance', label: 'Statutory & Bye-Law Compliance', type: 'text', align: 'left' },
      { key: 'verdict', label: 'Special Report?', type: 'text', align: 'left' },
    ],
    rows: [
      { grade: 'Grade A (Exemplary)', overdue: '≤ 10.0%', compliance: 'Zero breaches; full 25% reserve & permitted inv.', verdict: 'No' },
      { grade: 'Grade B (Good)', overdue: '10.1% – 20.0%', compliance: 'Minor rectifiable defects only; no self-dealing', verdict: 'Usually No' },
      { grade: 'Grade C (Average / Risk)', overdue: '20.1% – 35.0% OR major breach', compliance: 'Loan/investment/share breaches; overdue stress', verdict: 'YES — Mandatory!' },
      { grade: 'Grade D (Weak / Sick)', overdue: '> 35.0% OR net worth eroded', compliance: 'Severe mismanagement / fraud / insolvency', verdict: 'YES — Urgent!' },
    ],
    footnote:
      'Notice the automatic downgrade trigger: Even ONE serious Act/Bye-Law breach (committee loan limit breach, unauthorized corporate investment, or overdue interest misreporting) disqualifies Grade A regardless of draft profits!',
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Prior-Year Audit Follow-Up Memo (FY 2024–25) — Unresolved Observations',
    category: 'Prior Audit History',
    date: '2025-05-20',
    kind: 'document',
    issuer: 'Previous Statutory Auditor — Handover Note',
    referenceNo: 'KKCS-PA-2425',
    isKeyEvidence: true,
    evidenceRationale:
      'Shows that overdue loan ageing and committee loan disclosures were already flagged as "watch items" in FY 2024–25, confirming persistent control weakness under SA 315 and raising inherent risk for Stages 2–4.',
    summary:
      'Prior-year auditor handover highlighting unresolved overdue monitoring and related-party loan disclosure gaps.',
    sections: [
      {
        heading: 'Carry-Over Risk Points from FY 2024–25',
        paragraphs: [
          'Society earned Grade B in FY 2024–25 (Overdue Loans = 11.4%). Auditor warned management to: (1) digitize overdue loan ageing; (2) obtain written non-member/relative declarations for all committee-linked loans; and (3) stop accruing interest on overdue accounts.',
          'Management claims "everything improved to Grade A" — verify independently in Stage 2!',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'AGM Hall Rental & Refreshment Notice (₹0.35 Lakhs — Paid)',
    category: 'Routine AGM Sample',
    date: '2025-09-12',
    kind: 'document',
    issuer: 'Town Community Hall — Receipt',
    referenceNo: 'KKCS-AGM-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.35 L routine AGM hall booking fee with valid receipt — immaterial and unrelated to bye-law limits, committee loans, or audit classification.',
    summary: 'Routine receipt for annual general meeting hall rental and drinking water.',
    sections: [
      {
        heading: 'Routine AGM Expense',
        paragraphs: [
          'Paid ₹0.35 Lakhs by DCCB cheque (inside ₹6.00 L Audit/AGM/Sitting Fees head); properly approved and receipted.',
        ],
      },
    ],
  },
];
