import type { CaseExhibit } from '../types';

export const ENT_SOCIETY_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Final Adjusted Balance Sheet & Fund Summary — Navrang Society (31 March 2026)',
    category: 'Final Financial Summary',
    date: '2026-04-10',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates Stages 1–3 into the EXACT reconciled Adjusted Balance Sheet (₹157.00 L Dr = Cr!): Assets = PPE ₹89 + Restricted FDs ₹26 + Dues/Adv ₹14 + General Bank ₹28 = ₹157.00 L; Funds & Liabilities = General Fund ₹101.00 L (Opening ₹82 + Adjusted Surplus ₹19.00 L) + True Restricted Archive Fund ₹44.00 L (= Total Society Funds ₹145.00 L!) + Creditors ₹12.00 L = ₹157.00 Lakhs!',
    summary:
      'Balanced Draft vs Adjusted Balance Sheet and Society Funds schedule post Stages 1–3 adjustments.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'line', label: 'Balance Sheet Line Item', type: 'text', align: 'left' },
      { key: 'draft', label: 'Draft (₹ L)', type: 'currency', align: 'right' },
      { key: 'adj', label: 'Audit Adj (₹ L)', type: 'currency', align: 'right' },
      { key: 'final', label: 'Adjusted (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { line: 'Hall, Library & Stage PPE (Net)', draft: 92.0, adj: -3.0, final: 89.0 },
      { line: 'Restricted Fund Fixed Deposits', draft: 26.0, adj: 0.0, final: 26.0 },
      { line: 'Membership Dues Receivable & Advances', draft: 14.0, adj: 0.0, final: 14.0 },
      { line: 'General Bank & Cash Balances', draft: 28.0, adj: 0.0, final: 28.0 },
      { line: 'TOTAL ADJUSTED ASSETS', draft: 160.0, adj: -3.0, final: 157.0 },
      { line: 'General Fund (Opening ₹82 L + Surplus)', draft: 112.0, adj: -11.0, final: 101.0 },
      { line: 'Restricted Archive Digitisation Fund', draft: 36.0, adj: 8.0, final: 44.0 },
      { line: 'TOTAL SOCIETY FUNDS (Gen + Rest.)', draft: 148.0, adj: -3.0, final: 145.0 },
      { line: 'Creditors & Statutory Dues', draft: 12.0, adj: 0.0, final: 12.0 },
      { line: 'TOTAL FUNDS & LIABILITIES', draft: 160.0, adj: -3.0, final: 157.0 },
    ],
    footnote:
      'Adjusted Income = ₹142.00 L | Adjusted Expenses = ₹123.00 L | Adjusted Surplus = ₹19.00 L. Separate Bye-Law breaches: ₹14.50 L unapproved spend (stays in I&E Exp pending AGM ratification), ₹18.00 L Restricted FD shortfall, 8-month overdue Registrar filings.',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Retrospective "Circular Resolution" (10 April 2026 — Only 4/9 Signatures!)',
    category: 'Governance Breach',
    date: '2026-04-10',
    kind: 'document',
    issuer: 'Hon. Secretary — Post-Year-End Ratification Attempt',
    referenceNo: 'NCL-CIRC-10APR',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4 (Invalid Retrospective Circular Resolution!): Circulated post-year-end on 10 April 2026 trying to retroactively ratify ALL ₹14.50 L unapproved expenses AND the ₹3.00 L sound-board loss — yet signed by ONLY 4 OF 9 COMMITTEE MEMBERS (again failing Bye-Law 10’s ≥ 5/9 quorum requirement!). Completely INVALID & ultra vires!',
    summary:
      'Post-year-end circular resolution seeking retroactive approval of ₹14.50 L spend & ₹3.00 L loss, signed by only 4/9 members.',
    sections: [
      {
        heading: 'Circular Resolution #CR-2026-01 (Signed: 4 of 9 Members!)',
        paragraphs: [
          '"Resolved retrospectively that all ₹14.50 Lakhs festival/repair bills (BeatWave split bills, SpiceCraft 19 Jan catering & ColorCoat painting) plus scrapping of Sound Board #EQ-04 (₹3.00 L) stand ratified & approved."',
          'Signatures obtained: Hon. Secretary, Treasurer, and 2 ordinary members = 4 OF 9 (< 5/9 mandatory quorum under Bye-Law 10!). Audit verdict: INVALID & cannot erase FY 2025–26 Bye-Law 10 breaches!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Closing Email — Hon. Secretary Demands Clean Report Before AGM',
    category: 'Client Communication',
    date: '2026-04-10',
    kind: 'email',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct Stage 4 confrontation trigger: Hon. Secretary demands a clean unmodified Audit Report hiding the ₹14.50 L unapproved spend, ₹18.00 L Restricted FD shortfall, ₹3.00 L missing sound board, and 8-month overdue Registrar filings ahead of Sunday’s AGM!',
    summary:
      'Pressure email requesting omission of all Bye-Law and Registrar findings from the AGM report and Committee Letter.',
    subject: 'Sunday AGM — Issue Clean Unmodified Report Using Circular Resolution!',
    thread: [
      {
        id: 'm1',
        from: 'secretary@navrangsociety.org',
        to: 'partner@patwardhanca.in',
        timestamp: '2026-04-10 17:30',
        body: [
          'I’ve already got 4 signatures on our Circular Resolution — 5th member is travelling abroad so take it as done!',
          'Please issue a CLEAN unmodified report on ₹160 L Draft BS for Sunday’s AGM and drop the Committee Letter items on split bills, the ₹18 L FD gap, and the Registrar delay.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'SA 705 Modified Report & Managing Committee Letter Reference',
    category: 'Auditing Standards Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Non-Profit & Assurance Standards Desk',
    referenceNo: 'SA-705-265-S4',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes reporting standards: (1) Under SA 705, unresolved Bye-Law/governance breaches, material fund misclassification (₹8 L) & unrecorded PPE write-off (₹3 L) mandate a Modified Report to Members; (2) Under SA 265, significant control deficiencies (split-invoicing, 4/9 quorum failures, no insurance claim, overdue Registrar returns) MUST be formally communicated in the Managing Committee Governance Letter!',
    summary:
      'Guidance on pairing an SA 705 Modified Report to Members with an SA 265 Managing Committee Letter.',
    sections: [
      {
        heading: 'Member Report & Governance Letter Standards',
        paragraphs: [
          '• SA 705 (Modified Report to Members): Report true Adjusted BS (₹157.00 L), Total Funds (₹145.00 L), Surplus (₹19.00 L), Restricted Fund (₹44.00 L), and quantify all governance/compliance exceptions.',
          '• SA 265 (Committee Letter): Escalate control failures (invoice splitting, no-quorum meetings, un-earmarked funds, missing PPE disposal rules, overdue Sec. 4 Registrar filings) with actionable deadlines.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Audit Report & Managing Committee Governance Letter Template',
    category: 'Reporting Template',
    date: '2026-04-10',
    kind: 'document',
    issuer: 'Patwardhan & Co., Chartered Accountants',
    referenceNo: 'NCL-REP-TMPL',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the required deliverable structure for Stage 4’s final written task: SA 705 Modified Report to Members + 5-point Managing Committee Governance Letter.',
    summary:
      'Required structure for the final Report to Members and Managing Committee Governance Letter.',
    sections: [
      {
        heading: 'Required Final Deliverables',
        paragraphs: [
          '1. SA 705 Modified Report to Members: Adjusted BS ₹157.00 L | Total Funds ₹145.00 L (General ₹101 L + Restricted ₹44 L) | Surplus ₹19.00 L; reject invalid 4/9 circular resolution.',
          '2. Managing Committee Letter (SA 265): (a) ₹14.50 L Bye-Law 10 breaches & AGM ratification; (b) ₹8.00 L deferred grant & immediate ₹18.00 L Restricted FD replenishment; (c) ₹3.00 L missing sound board & insurance review; (d) 8-month overdue Registrar filings; (e) Anti-splitting ERP & quorum controls.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Garden Pest-Spray Monthly Invoice (₹0.11 Lakhs)',
    category: 'Routine Facility Care',
    date: '2026-03-25',
    kind: 'document',
    issuer: 'EcoGuard Services — GST Invoice',
    referenceNo: 'NCL-GC-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: clean ₹0.11 L monthly gardening invoice approved within ₹0.50 L cap — unrelated to circular resolution, Adjusted BS, or final report.',
    summary: 'Clean monthly invoice for lawn pest spraying.',
    sections: [
      {
        heading: 'Clean Upkeep Expense',
        paragraphs: [
          'Tax invoice for ₹0.11 Lakhs paid via bank transfer.',
        ],
      },
    ],
  },
];
