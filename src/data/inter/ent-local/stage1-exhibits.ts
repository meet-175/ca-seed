import type { CaseExhibit } from '../types';

export const ENT_LOCAL_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Municipal Fund Charter, Cash Rule & e-Tender Policy',
    category: 'Legal & Accounting Framework',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Indrapura Municipal Council — Statutory Manual',
    referenceNo: 'IMC-MAN-2025',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes every bright-line rule audited across Stages 1–4: fund-based NMAM accrual accounting (General vs Tied Grant Funds), mandatory SAME-DAY Treasury banking of collections (zero direct spending), ₹5.00 L competitive e-tendering ceiling, and DLFA Audit Observations.',
    summary:
      'Summary of municipal fund segregation, same-day cash deposit mandate, e-tender threshold, and DLFA framework.',
    sections: [
      {
        heading: 'Core Municipal Governance Rules',
        paragraphs: [
          '• Fund Segregation (NMAM): General Untied Funds and Specific Tied Grants MUST be tracked separately — unspent tied grants belong in Earmarked Liabilities, NOT general revenue surplus.',
          '• Same-Day Banking Rule: 100% of counter tax/fee collections MUST be remitted intact to the Municipal Treasury Bank on the SAME or next working day — holding or spending counter cash violates Treasury Rules.',
          '• Procurement Threshold: Single civil works above ₹5.00 Lakhs require competitive e-tendering — splitting work orders to bypass ₹5.00 L is strictly prohibited.',
          '• Local Fund Audit: Director of Local Fund Audit (DLFA) issues Modified Reports & Part-II Audit Observations / Surcharge notices for financial losses.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Consolidated Trial Balance as on 31 March 2026 (₹1,000.00 L)',
    category: 'Financial Statement Base',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the exact balanced ₹1,000.00 L Trial Balance establishing Draft Surplus (₹35.00 L = ₹380.00 − ₹345.00 L), Draft BS (₹655.00 L), ₹180.00 L total grants, ₹58.00 L actual water-project spend vs ₹80.00 L tied grant credited, and ₹16.00 L Cash-in-Hand warning!',
    summary:
      'Balanced ₹1,000.00 L Draft Trial Balance prepared by the Municipal Accounts Officer.',
    unitNote: 'Amounts in ₹ Lakhs. Dr. Total = Cr. Total = ₹1,000.00 Lakhs.',
    columns: [
      { key: 'drHead', label: 'Debit Head', type: 'text', align: 'left' },
      { key: 'drAmt', label: 'Dr (₹ L)', type: 'currency', align: 'right' },
      { key: 'crHead', label: 'Credit Head', type: 'text', align: 'left' },
      { key: 'crAmt', label: 'Cr (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { drHead: 'Infrastructure, Roads & Buildings (Net)', drAmt: 340.0, crHead: 'General Fund (Opening)', crAmt: 410.0 },
      { drHead: 'Treasury Bank & Tied Grant FDs', drAmt: 199.0, crHead: 'Capital / Development Reserve', crAmt: 150.0 },
      { drHead: 'Cash-in-Hand (Counter + Imprest)', drAmt: 16.0, crHead: 'Retention & Earnest Money Dep.', crAmt: 60.0 },
      { drHead: 'Property Tax Arrears Receivable', drAmt: 50.0, crHead: 'Property Tax Demand (Current)', crAmt: 155.0 },
      { drHead: 'Contractor Advances & Stores', drAmt: 50.0, crHead: 'Untied General / FC Grants', crAmt: 100.0 },
      { drHead: 'Municipal Works & Roads Exp.', drAmt: 110.0, crHead: 'Tied Water-Supply Grant (Draft)', crAmt: 80.0 },
      { drHead: 'Water-Supply Tied Project Exp.', drAmt: 58.0, crHead: 'Licences, Water & Market Fees', crAmt: 45.0 },
      { drHead: 'Salaries/Admin (₹127) + Sanitation (₹50)', drAmt: 177.0, crHead: '—', crAmt: 0.0 },
      { drHead: 'TOTAL DEBIT', drAmt: 1000.0, crHead: 'TOTAL CREDIT', crAmt: 1000.0 },
    ],
    footnote:
      'Draft Income = ₹155 + ₹100 + ₹80 + ₹45 = ₹380.00 L | Draft Exp = ₹110 + ₹58 + ₹127 + ₹50 = ₹345.00 L | Draft Surplus = ₹35.00 L | Draft BS = ₹655.00 L. Immediate TB red flag: ₹80.00 L Tied Grant credited as income when only ₹58.00 L Water Project expenditure exists!',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'Grant Sanction Orders — Untied ₹100.00 L & Tied Water-Supply ₹80.00 L',
    category: 'Grant Sanctions',
    date: '2025-06-15',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms ₹180.00 L total grants received and proves the ₹80.00 L Water-Supply Grant is strictly TIED (requiring authentic Utilisation Certificate and separate parking of unspent balances — cannot subsidize General salaries!).',
    summary:
      'State Urban Development Dept. & Finance Commission grant sanction register totaling ₹180.00 L.',
    unitNote: 'Amounts in ₹ Lakhs sanctioned and released in FY 2025–26.',
    columns: [
      { key: 'grant', label: 'Grant Scheme', type: 'text', align: 'left' },
      { key: 'type', label: 'Condition', type: 'text', align: 'left' },
      { key: 'uc', label: 'UC Requirement', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { grant: 'State Finance Commission Grant', type: 'Untied General', uc: 'Annual Utilization Summary', amount: 100.0 },
      { grant: 'Urban Water-Supply Pipeline Grant', type: 'TIED — Specific Work', uc: 'Project UC (Unspent = Liability!)', amount: 80.0 },
      { grant: 'TOTAL GRANTS RELEASED (FY 2025–26)', type: '₹100 L Untied | ₹80 L Tied', uc: 'Verify against actual spend!', amount: 180.0 },
    ],
    footnote:
      'Unspent portion of the ₹80.00 L tied grant MUST be refunded or carried forward as Unspent Tied Grant Liability — never diverted to general salaries or surplus!',
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'Council Inspection Note — "Receipt-to-Bank Float" & Advance UC Claim',
    category: 'Internal Control Clue',
    date: '2026-02-18',
    kind: 'document',
    issuer: 'Revenue Superintendent — Internal Review Memo',
    referenceNo: 'IMC-REV-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Progressive Stage 1 → Stages 2–3 trigger! Discloses two bombshell clues: (1) tax collectors routinely hold counter cash for 10–24 days before Treasury deposit (→ Stage 2 Core Twist!); and (2) Accounts sent a "100% utilised ₹80 L Water-Supply UC" before March invoices arrived (→ Stage 3!).',
    summary:
      'Internal memo disclosing multi-week counter cash deposit delays and a premature 100% grant UC submission.',
    sections: [
      {
        heading: 'Two High-Risk Governance Signals',
        paragraphs: [
          '• Cash Collection Float: "To avoid daily bank trips, Ward tax counters retain cash receipts for 10–24 days before batching Treasury challans." (→ Triggers Stage 2 DCB & Cash-Shortage Trace!)',
          '• Premature UC Filing: "Full ₹80.00 L Utilisation Certificate for Urban Water-Supply Grant dispatched to the State Dept. on 20 Feb 2026 to unlock next year’s tranche." (→ Triggers Stage 3 UC & Grant Audit!)',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Prior DLFA Audit Memo (FY 2024–25) — Asset Register & Split-Tender Note',
    category: 'Prior Audit History',
    date: '2025-07-10',
    kind: 'document',
    issuer: 'Director of Local Fund Audit — Prior Review',
    referenceNo: 'DLFA-2425-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Flags prior control weaknesses in Fixed Asset Register completeness and Ward-level work-order splitting, elevating inherent risk for Stage 2 works vouching and Stage 3 PPE verification.',
    summary:
      'Prior-year DLFA inspection memo highlighting incomplete municipal asset records and work-order splitting risks.',
    sections: [
      {
        heading: 'Pending Compliance Items',
        paragraphs: [
          'FY 2024–25 DLFA para noted ₹9.00 L newly built community assets omitted from the Asset Register and warned Ward engineers against splitting contracts under the ₹5.00 L e-tender limit.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Public Park Bench Paint Touch-Up Bill (₹0.28 Lakhs — Paid)',
    category: 'Routine Civic Sample',
    date: '2026-01-16',
    kind: 'document',
    issuer: 'Indrapura Hardware — GST Bill',
    referenceNo: 'IMC-PK-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.28 L routine park-bench painting bill properly tendered under petty limit — clean and unrelated to grants, tax cash float, or UCs.',
    summary: 'Routine ₹0.28 L bill for repainting iron benches at Central Park.',
    sections: [
      {
        heading: 'Clean Immaterial Bill',
        paragraphs: ['Paid ₹0.28 Lakhs by Treasury cheque; work verified by Horticulture Supervisor.'],
      },
    ],
  },
];
