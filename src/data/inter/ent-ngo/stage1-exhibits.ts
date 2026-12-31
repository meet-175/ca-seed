import type { CaseExhibit } from '../types';

export const ENT_NGO_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Society Registration, FCRA Certificate & Form 10B Applicability File',
    category: 'Registrations & Deeds',
    date: '2026-04-02',
    kind: 'document',
    issuer: 'Aasha Rural Health Foundation (Reg. SOC/BPL/14820 · FCRA 063160942)',
    referenceNo: 'ARHF-REG-S1-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the three statutory pillars governing the audit: (1) Registered Society Deed restricted to rural maternal health & clean water; (2) FCRA Registration 063160942 (valid through 30 Sept 2026 — renewal reminder window); (3) Because the NGO receives FOREIGN CONTRIBUTIONS, Income-tax audit Form 10B (NOT Form 10BB!) applies under Rule 16CC/17B!',
    summary:
      'Society Deed, active FCRA certificate with upcoming renewal date, and Income-tax Form 10B trigger.',
    sections: [
      {
        heading: '1. Registration & Validity',
        paragraphs: [
          'Entity: Aasha Rural Health Foundation (Society Reg. SOC/BPL/14820 under State Societies Act; Fictional). Objects: rural maternal health clinics & village clean-water projects.',
          'FCRA Reg. No. 063160942 — valid through 30 September 2026 (renewal filing under Form FC-3C due prior to expiry).',
        ],
      },
      {
        heading: '2. Income-Tax Status & Audit Form',
        paragraphs: [
          'Holds active Sec. 12AB registration. Because foreign contributions were received in FY 2025–26, Form 10B (NOT Form 10BB) is generally mandatory under Rule 16CC / 17B!',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Consolidated Trial Balance — Aasha Foundation (31 March 2026)',
    category: 'Financial Statements',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Balanced ₹360.00 Lakhs Draft Consolidated TB (Dr = Cr). Draft Income = ₹150 + ₹5 + ₹65 = ₹220.00 L; Draft Exp = ₹90 + ₹30 + ₹12 + ₹48 = ₹180.00 L → Draft Surplus = ₹40.00 L (Draft BS = ₹180.00 L). Notice TWO immediate red flags in the TB itself: (a) FC Sub-Grant ₹12.00 L (check Sec. 7 ban in Stage 2!); (b) FC Admin ₹30.00 L = EXACTLY 20.00% of ₹150.00 L FC received (zero headroom — check disguised admin in Stage 2!).',
    summary:
      'Unadjusted balanced consolidated Trial Balance combining Foreign Contribution (FC) and Domestic ledgers.',
    unitNote: 'Amounts in ₹ Lakhs. Pending Stages 2–3 sub-grant, admin-cap, commingling & FC-asset testing.',
    columns: [
      { key: 'account', label: 'Ledger Account', type: 'text', align: 'left' },
      { key: 'debit', label: 'Debit (₹ L)', type: 'currency', align: 'right' },
      { key: 'credit', label: 'Credit (₹ L)', type: 'currency', align: 'right' },
      { key: 'note', label: 'Audit Observation / Flag', type: 'text', align: 'left' },
    ],
    rows: [
      { account: 'Clinics, Ambulances & Pumps PPE (Net)', debit: 90.0, credit: 0.0, note: 'Segregate FC vs Domestic in S3!' },
      { account: 'FCRA National Industrial Bank New Delhi & Util. Bank', debit: 38.0, credit: 0.0, note: 'Designated FCRA banking' },
      { account: 'Domestic (Local) Bank & Cash', debit: 28.0, credit: 0.0, note: 'CHECK for FC sweeps in S3!' },
      { account: 'Supplier Advances & Receivables', debit: 24.0, credit: 0.0, note: 'Vendor advances & TDS rec.' },
      { account: 'FC Rural Health & Water Direct Exp', debit: 90.0, credit: 0.0, note: 'Check disguised Admin in S2!' },
      { account: 'FC Administrative Expenses (Draft)', debit: 30.0, credit: 0.0, note: 'EXACTLY 20% of ₹150 L!' },
      { account: 'FC Sub-Grant (Kiran Seva NGO)', debit: 12.0, credit: 0.0, note: 'Check Sec. 7 ban in S2!' },
      { account: 'Domestic Project & Admin Expenses', debit: 48.0, credit: 0.0, note: 'Local-funded activities' },
      { account: 'FCRA Opening Unspent Fund', debit: 0.0, credit: 42.0, note: '01 Apr 2025 FC opening' },
      { account: 'Domestic General Fund (Opening)', debit: 0.0, credit: 80.0, note: '01 Apr 2025 local opening' },
      { account: 'Creditors & Statutory Dues', debit: 0.0, credit: 18.0, note: 'Vendors & TDS payable' },
      { account: 'Foreign Contributions Received (Gross)', debit: 0.0, credit: 150.0, note: '20% admin cap = ₹30.00 L!' },
      { account: 'FC Bank Interest Income', debit: 0.0, credit: 5.0, note: 'Interest on FC account' },
      { account: 'Domestic Grants & Local Donations', debit: 0.0, credit: 65.0, note: 'Indian-source funding' },
    ],
    footnote:
      'Total Debits = ₹360.00 Lakhs | Total Credits = ₹360.00 Lakhs. Draft Income = ₹220.00 L | Draft Exp = ₹180.00 L | Draft Surplus = ₹40.00 L (Draft BS = ₹180.00 L).',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'Bank Account Mandate & Internal Sweep Memo ("Fast Petty Cash")',
    category: 'Banking & FCRA Sec. 17',
    date: '2026-04-02',
    kind: 'email',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1 (Sec. 17 Banking Setup Violation!) AND plants the CORE TWIST: (1) ₹8.00 L foreign donor grant was initially wired into a legacy Regional Deccan Commercial Bank Account instead of the mandatory National Industrial Bank New Delhi Main Branch FCRA Account (Sec. 17 violation!); (2) Accounts Manager notes an informal sweep transferring FC money into the Domestic (Local) Bank Account "for faster petty cash" — directly triggering Stage 3’s forensic trace exposing ₹14.00 L commingling!',
    summary:
      'Internal banking email flagging ₹8.00 L foreign grant in a legacy Deccan Commercial Bank account and FC→Local bank sweeps.',
    subject: 'Bank Setup Summary — National Industrial Bank New Delhi FCRA, Deccan Commercial Bank Legacy & Local Sweep',
    thread: [
      {
        id: 'm1',
        from: 'accounts@aashafoundation.org',
        to: 'director@aashafoundation.org',
        timestamp: '2026-04-02 11:20',
        body: [
          'Our designated FCRA Account is active at National Industrial Bank New Delhi Main Branch, linked to one Utilisation Account in Bhopal.',
          'Two exceptions for audit awareness: (1) An ₹8.00 Lakhs European donor grant arrived in July 2025 inside our old Regional Deccan Commercial Bank Account (before forwarding to Bhopal) instead of National Industrial Bank New Delhi; (2) Whenever field cash runs low, we sweep funds from our FCRA Utilisation Account into our Domestic (Local) Bank Account so local staff can pay bills quickly.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'FCRA 2020 Amendment & Form FC-4 / Form 10B Legal Reference',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI FCRA & NPO Assurance Technical Desk',
    referenceNo: 'FCRA-LAW-S1-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies the exact statutory framework across Stages 1–4: (1) Sec. 17 — designated National Industrial Bank New Delhi FCRA account mandatory & ZERO commingling with local accounts; (2) Sec. 7 — sub-granting foreign funds to ANY other NGO/person banned (2020 Amendment); (3) Sec. 8 — administrative expenses capped at 20% of FC received; (4) Form FC-4 due 31 Dec.',
    summary:
      'Summary of FCRA Sec. 17 banking, Sec. 7 sub-grant ban, Sec. 8 20% admin cap, Form FC-4 & Income-tax Form 10B.',
    sections: [
      {
        heading: 'Core FCRA 2010 / Amendment Act 2020 Rules',
        paragraphs: [
          '• Sec. 17 (Designated Banking & No Mixing): Foreign contribution MUST enter strictly through the designated National Industrial Bank New Delhi Main Branch account. Mixing/depositing foreign funds inside a domestic/local account is strictly prohibited.',
          '• Sec. 7 (Sub-Grant Prohibition): Transferring foreign contribution to ANY other association/NGO (even FCRA-registered!) is banned post-2020 Amendment.',
          '• Sec. 8 (20% Admin Cap): Administrative expenses cannot exceed 20% of foreign contribution received during the year (reduced from 50% in 2020).',
          '• Reporting: Form FC-4 (separate FC BS/I&E/R&P + CA certificate) due 31 Dec following FY; Income-tax Form 10B mandatory whenever FC > ₹0.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Prior-Year Form FC-4 Acknowledgement (FY 2024–25 — Clean)',
    category: 'Regulatory History',
    date: '2025-12-18',
    kind: 'document',
    issuer: 'MHA FCRA Online Portal',
    referenceNo: 'FC4-ACK-202425',
    isKeyEvidence: false,
    evidenceRationale:
      'Useful clean baseline confirming FY 2024–25 Form FC-4 was filed before 31 Dec 2025 with zero notices — unrelated to FY 2025–26 Deccan Commercial Bank receipt, sweeps, sub-grants, or admin cap.',
    summary: 'Timely MHA filing receipt for FY 2024–25 Form FC-4.',
    sections: [
      {
        heading: 'Prior-Year Filing Receipt',
        paragraphs: [
          'FY 2024–25 Form FC-4 filed online on 18 December 2025 (before 31 Dec deadline). No pending MHA notices.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Office Drinking-Water Jar Supply Bill (₹0.08 Lakhs)',
    category: 'Routine Domestic Expense',
    date: '2026-03-04',
    kind: 'document',
    issuer: 'Narmada Springs — Local Invoice',
    referenceNo: 'ARHF-DOM-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: clean ₹0.08 L local-funded drinking-water bill paid from Domestic Account — zero FCRA or Form 10B impact.',
    summary: 'Clean domestic bill for office drinking-water jars.',
    sections: [
      {
        heading: 'Clean Minor Expense',
        paragraphs: [
          'Invoice for ₹0.08 Lakhs paid digitally from Domestic Funds.',
        ],
      },
    ],
  },
];
