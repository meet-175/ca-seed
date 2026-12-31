import type { CaseExhibit } from '../types';

export const ENT_CLUB_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Final Consolidated Adjusted Balance Sheet & Surplus Bridge (₹167.50 L)',
    category: 'Carried-Over Evidence',
    date: '2026-04-08',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates all verified adjustments from Stages 1–3 into the exact ₹167.50 Lakhs Adjusted Balance Sheet: Assets ₹167.50 L (PPE ₹94 + Stock ₹13 + Arrears ₹14 + Bank/Cash ₹16.50 + FDs ₹30) = Total Members’ Funds ₹153.50 L (Capital Fund ₹130.00 + Adjusted Surplus ₹23.50) + Creditors ₹14.00 L.',
    summary:
      'Final reconciled Balance Sheet contrasting Draft books (₹169.00 L) against fully verified Adjusted figures (₹167.50 L).',
    unitNote: 'Amounts in ₹ Lakhs as at 31 March 2026. All adjustments trace directly to Stages 1–3.',
    columns: [
      { key: 'line', label: 'Balance Sheet / Fund Line Item', type: 'text', align: 'left' },
      { key: 'draftLakhs', label: 'Draft (₹ L)', type: 'currency', align: 'right' },
      { key: 'adjLakhs', label: 'Adjusted (₹ L)', type: 'currency', align: 'right' },
      { key: 'basis', label: 'Source Stage & Adjustment', type: 'text', align: 'left' },
    ],
    rows: [
      { line: 'Clubhouse, Courts & Gym PPE (Net)', draftLakhs: 98.0, adjLakhs: 94.0, basis: 'S3: −₹4.00 L scrapped treadmills' },
      { line: 'Canteen & Bar Stock', draftLakhs: 16.5, adjLakhs: 13.0, basis: 'S3: −₹3.50 L physical bar shortage' },
      { line: 'Subscription Arrears Receivable', draftLakhs: 8.0, adjLakhs: 14.0, basis: 'S2: +₹6.00 L void write-off reversed' },
      { line: 'Bank & Cash Balances', draftLakhs: 16.5, adjLakhs: 16.5, basis: 'Bank reconciled (lapping noted)' },
      { line: 'Reserve Fixed Deposits', draftLakhs: 30.0, adjLakhs: 30.0, basis: 'Scheduled bank FDs (₹6 L int. taxable)' },
      { line: 'TOTAL ASSETS', draftLakhs: 169.0, adjLakhs: 167.5, basis: 'Final Adjusted BS = ₹167.50 L' },
      { line: 'Capital / General Fund', draftLakhs: 118.0, adjLakhs: 130.0, basis: 'S3: +₹12.00 L Entrance Fees (Cl. 19)' },
      { line: 'Net Surplus (FY 2025–26)', draftLakhs: 37.0, adjLakhs: 23.5, basis: 'S2 +6; S3 −3.5 −12 −4 = ₹23.50 L' },
      { line: 'Creditors & Statutory Dues', draftLakhs: 14.0, adjLakhs: 14.0, basis: 'Verified payables & GST/TDS' },
      { line: 'TOTAL FUNDS & LIABILITIES', draftLakhs: 169.0, adjLakhs: 167.5, basis: 'Exact: ₹153.50 + ₹14.00 = ₹167.50 L' },
    ],
    footnote:
      'Memo: Total Members’ Funds = Capital Fund ₹130.00 L + Adjusted Surplus ₹23.50 L = ₹153.50 Lakhs. Adjusted Income = ₹156.00 L | Non-Mutuality Taxable = ₹18.00 L.',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Purported "Retrospective Committee Resolution" (07 April 2026)',
    category: 'Ultra Vires Governance Attempt',
    date: '2026-04-07',
    kind: 'document',
    issuer: 'Managing Committee — Emergency Special Meeting',
    referenceNo: 'MGC-MIN-RES-02',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4 (Committee Trying to Override Bye-Law Clause 14!): Unable to reverse the ₹6.00 L write-off without exposing the 3 sitting Committee members who waived their own ₹2.40 L dues, the Committee passed a retrospective resolution on 7 April 2026 purporting to "ratify" the ₹6.00 L write-off — STILL completely ultra vires & void because ONLY the General Body AGM has authority above ₹0.50 L under Bye-Law Clause 14!',
    summary:
      'Post-year-end Managing Committee resolution attempting to retroactively approve its own ₹6.00 L subscription arrears write-off.',
    sections: [
      {
        heading: 'Emergency Committee Resolution (07 April 2026 — NOT an AGM!)',
        paragraphs: [
          '"RESOLVED that the ₹6.00 Lakhs subscription arrears write-off covering 12 members (including 3 sitting Committee members: ₹2.40 L) is hereby retroactively ratified by the Managing Committee with effect from 15 March 2026, and no reference shall be placed before the AGM."',
          'Audit Legal Assessment: COMPLETELY ULTRA VIRES & VOID! Under Bye-Law Clause 14, the Managing Committee CANNOT expand its own ₹0.50 L ceiling by passing a committee resolution — ONLY a duly convened General Body AGM may approve waivers above ₹0.50 L (and conflicted members must recuse themselves!).',
        ],
      },
    ],
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Closing Email — Committee Demands Keeping Write-Off & Clean Report',
    category: 'Management Confrontation',
    date: '2026-04-09',
    kind: 'email',
    subject: 'URGENT AGM Printout: Accept ₹6 L Write-Off & Omit FL-III / Bar Shortage',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents the final standoff: the Managing Committee refuses to reverse the ₹6.00 L write-off, refuses to record ₹3.50 L bar shortage / ₹4.00 L scrapped PPE / ₹12.00 L Entrance Fees capitalisation, and demands a Clean Unmodified Report to Members suppressing the expired FL-III liquor licence & non-member alcohol sales!',
    summary:
      'Final email from the Hon. Secretary and Treasurer pressing for a clean AGM report concealing all Bye-Law and licence breaches.',
    thread: [
      {
        id: 'em-01',
        from: 'Hon. Secretary & Hon. Treasurer <committee@malabargymkhana.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '09 Apr 2026 · 11:15 AM',
        body: [
          'The AGM booklet goes to print tomorrow! We passed the 7 April resolution approving the ₹6.00 L write-off — accept it and keep Arrears at ₹8.00 L.',
          'Also keep Entrance Fees (₹12.00 L) in Income, ignore the ₹3.50 L bar shortage and ₹4.00 L treadmills, drop FL-III expiry from the report, and give us a CLEAN Unmodified Report to Members!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'SA 705 Modified Reporting & Duty to Club Members Guide',
    category: 'Legal & Auditing Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Standards & Societies Governance Desk',
    referenceNo: 'CLB-LAW-S4-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms final reporting obligations: (1) Under SA 705, refusing adjustments for ₹6 L void write-off, ₹3.50 L bar shortage, ₹12 L Entrance Fees & ₹4 L scrapped PPE (overstating Surplus by ₹13.50 L — ₹37 vs ₹23.50 L, +57% — plus misstating Capital Fund by ₹12 L & Arrears by ₹6 L!) requires an Adverse / Modified Opinion addressed TO THE MEMBERS (NOT Clean and NOT Disclaimer because full evidence exists!); (2) Bye-Law Compliance Note MUST separately expose Clause 14 self-waivers, Clause 19, FL-III expired bar licence, cash lapping & ₹18 L taxable non-mutuality income.',
    summary:
      'Authoritative guidance on SA 705 opinion selection and mandatory reporting directly to Club members at the AGM.',
    sections: [
      {
        heading: '1. Audit Opinion Under SA 705 (Addressed to the Members)',
        paragraphs: [
          'Adverse Opinion (SA 705 ¶8) is strongly indicated where management refuses pervasive adjustments distorting Surplus (+₹13.50 L / +57%!), Arrears (−₹6.00 L), Capital Fund (−₹12.00 L), Bar Stock (+₹3.50 L), and PPE (+₹4.00 L) — justify pervasiveness explicitly (NOT Clean and NOT Disclaimer since complete evidence exists!).',
        ],
      },
      {
        heading: '2. Ultra Vires Ratification & AGM Transparency',
        paragraphs: [
          'A Managing Committee CANNOT ratify its own breach of Bye-Law Clause 14 (and conflicted members benefiting by ₹2.40 L cannot vote!). All breaches — Clauses 14 & 19, FL-III expiry, bar cash lapping, Excise stock mismatch & ₹18.00 L non-mutuality tax — belong transparently before the General Body of Members.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Deliverable Template — Report to Members & Bye-Law Compliance Note',
    category: 'Working Paper Template',
    date: '2026-04-08',
    kind: 'document',
    issuer: 'Deshmukh & Associates, Chartered Accountants',
    referenceNo: 'MGC-TMPL-S4-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Defines the required two-part final output: Part A — Independent Auditor’s Report to the Members (SA 705 Adverse/Modified Opinion, Basis quantifying ₹6 L write-off, ₹3.50 L bar shortage, ₹12 L Entrance Fees, ₹4 L scrapped PPE, Adjusted Surplus ₹23.50 L, Members’ Funds ₹153.50 L & BS ₹167.50 L); Part B — Bye-Law & Statutory Compliance Note (Clauses 14/19/24, FL-III expiry, cash lapping & ₹18 L mutuality tax).',
    summary:
      'Structured template guiding the final Report to Members and Bye-Law Compliance Note for the AGM.',
    sections: [
      {
        heading: 'Part A — Report to the Members (SA 705 Modified Opinion)',
        paragraphs: [
          'Addressed to Members of The Malabar Gymkhana & Recreation Club: Adverse/Qualified Opinion + Basis quantifying ₹6.00 L void write-off (Arrears ₹14 L), ₹3.50 L bar shortage (Stock ₹13 L), ₹12.00 L Entrance Fees (Capital Fund ₹130 L), ₹4.00 L scrapped PPE (Net PPE ₹94 L) → Adjusted Surplus ₹23.50 L, Members’ Funds ₹153.50 L, Adjusted BS ₹167.50 L.',
        ],
      },
      {
        heading: 'Part B — Bye-Law & Statutory Compliance Note',
        paragraphs: [
          '1. Clause 14: ₹6.00 L ultra vires write-off (incl. 3 Committee members ₹2.40 L conflict) — refer to AGM; 7 April committee resolution is VOID. 2. Clause 19: ₹12.00 L Entrance Fees capitalisation. 3. Clause 24 & Cash Controls: 14–18 day banking lag, single custody & ₹3.50 L shortage. 4. FL-III Licence: Expired 31 Jan 2026 + non-member drinks. 5. Tax / Mutuality: ₹18.00 L non-member banquet/FD taxable.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Annual Clubhouse Lawn & Garden Maintenance Invoice (₹0.55 Lakhs)',
    category: 'Routine Grounds Expense',
    date: '2026-03-26',
    kind: 'document',
    issuer: 'Marine Drive Horticulture — Mumbai',
    referenceNo: 'MGC-ADM-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹0.55 L routine lawn & garden upkeep approved properly and paid via bank transfer (inside ₹29.00 L clean OpEx). Zero write-off, stock, licence, or reporting issue.',
    summary: 'Clean invoice for clubhouse lawn maintenance.',
    sections: [
      {
        heading: 'Clean Grounds Expense',
        paragraphs: [
          'Annual lawn upkeep bill of ₹0.55 Lakhs paid digitally via Club Current Account. Clean routine expense.',
        ],
      },
    ],
  },
];
