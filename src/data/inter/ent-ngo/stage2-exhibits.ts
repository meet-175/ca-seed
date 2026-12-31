import type { CaseExhibit } from '../types';

export const ENT_NGO_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1 Audit Bridge — Sub-Grant & 20% Admin Cap Scope',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1 → S2)',
    referenceNo: 'ARHF-WP-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct progressive link from Stage 1: Draft FC Admin (₹30.00 L) sat at EXACTLY 20.00% of ₹150.00 L FC received, alongside a ₹12.00 L Sub-Grant — demanding full vouching of sub-grant transfers and Direct Field expenses.',
    summary:
      'Stage 1 carry-over setting scope for foreign receipts, sub-grant ban, and disguised admin costs.',
    sections: [
      {
        heading: 'Progressive Scope from Stage 1',
        paragraphs: [
          'Foreign Contributions Received = ₹150.00 L (+ ₹5.00 L FC Interest). 20% Admin Cap = ₹30.00 L (Draft = ₹30.00 L).',
          'Stage 2 checks: (1) Foreign receipts schedule (confirming ₹8 L Deccan Commercial Bank receipt inside ₹150 L); (2) ₹12.00 L Sub-Grant to Kiran Seva NGO (Sec. 7 ban); (3) ₹90.00 L Direct Field costs for disguised administrative overheads!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Sub-Grant Payment Voucher — ₹12.00 L to Kiran Seva NGO (FCRA Funds)',
    category: 'Prohibited Sub-Grant (Sec. 7)',
    date: '2026-01-22',
    kind: 'document',
    issuer: 'Aasha Foundation — FCRA Utilisation Account Voucher',
    referenceNo: 'ARHF-FC-SUB-12',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2A (Sec. 7 Prohibited Sub-Grant!): ₹12.00 Lakhs wired from the Bhopal FCRA Utilisation Account to Kiran Seva NGO ("project partner sub-grant") even though Kiran Seva holds its own FCRA certificate. Post-2020 FCRA Amendment, Sec. 7 STRICTLY PROHIBITS transferring foreign contribution to ANY other NGO or person — even another FCRA-registered NGO!',
    summary:
      'Payment voucher & MoU evidencing ₹12.00 L foreign contribution transferred to another FCRA-registered partner NGO.',
    sections: [
      {
        heading: 'Sub-Grant Details (Sec. 7 Violation)',
        paragraphs: [
          'Payee: Kiran Seva NGO (holds FCRA Reg. #063160711). Amount: ₹12.00 Lakhs wired on 22 Jan 2026 from Aasha’s FCRA Utilisation Account for "partner implementation of village workshops."',
          'Statutory Verdict: Under amended Sec. 7 (FCRA Amendment Act, 2020), ANY onward transfer/sub-grant of foreign funds to another association is PROHIBITED — Kiran Seva’s FCRA registration does NOT exempt the transfer!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Direct Field Expense Audit — Disguised Head-Office Admin (₹6.00 L!)',
    category: 'Admin Expenses Cap (Sec. 8)',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2B (Breach of 20% Admin Ceiling!): Inside ₹90.00 L coded as "FC Direct Rural Health & Water Expenses," ₹6.00 L represents pure head-office administrative overheads (HO Bhopal rent ₹2.40 L + Executive Director honorarium ₹2.20 L + PR consultancy ₹1.40 L). Reclassifying ₹6.00 L moves FC Direct ₹90 → ₹84.00 L AND pushes True FC Admin ₹30 → ₹36.00 Lakhs = 24.00% (₹6.00 L OVER the 20% statutory cap u/s 8!)!',
    summary:
      'Voucher audit uncovering ₹6.00 L of head-office administrative costs misclassified inside Direct Field Expenses.',
    unitNote: 'Amounts in ₹ Lakhs. Total FC Exp stays ₹132 L (Direct ₹84 + Admin ₹36 + Sub-Grant ₹12).',
    columns: [
      { key: 'voucher', label: 'Misclassified Item Inside Direct Field', type: 'text', align: 'left' },
      { key: 'coded', label: 'Draft Code', type: 'text', align: 'left' },
      { key: 'trueHead', label: 'True FCRA Head (Rule 5)', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { voucher: 'Bhopal Head-Office Building Rent', coded: 'Direct Field', trueHead: 'FC Admin Expense', amount: 2.4 },
      { voucher: 'Executive Director Governance Honorarium', coded: 'Direct Field', trueHead: 'FC Admin Expense', amount: 2.2 },
      { voucher: 'External PR & Fundraising Consultancy', coded: 'Direct Field', trueHead: 'FC Admin Expense', amount: 1.4 },
      { voucher: 'TOTAL RECLASSIFIED TO FC ADMIN', coded: '₹90 → ₹84 L', trueHead: '₹30 → ₹36 L (24.00%!)', amount: 6.0 },
    ],
    footnote:
      'True FC Admin = ₹30.00 L (Draft) + ₹6.00 L (reclassified) = ₹36.00 Lakhs! On ₹150.00 L FC received → 36.00 / 150.00 = 24.00% (EXCEEDS 20% cap by ₹6.00 L).',
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Foreign Contributions Received Schedule (FY 2025–26 — ₹150.00 L)',
    category: 'Foreign Receipts Verification',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Reconciles exact ₹150.00 L Foreign Contributions Received across 3 donors — explicitly confirming July 2025’s ₹8.00 L grant from EuroHealth Aid bypassed National Industrial Bank New Delhi into legacy Regional Deccan Commercial Bank (Sec. 17 breach!).',
    summary:
      'Donor-wise reconciliation of ₹150.00 L foreign contributions received plus bank channel used.',
    unitNote: 'Amounts in ₹ Lakhs (excludes ₹5.00 L FC Bank Interest).',
    columns: [
      { key: 'donor', label: 'Foreign Donor Agency', type: 'text', align: 'left' },
      { key: 'date', label: 'Date', type: 'date', align: 'left' },
      { key: 'bank', label: 'Receiving Bank', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { donor: 'Global Maternal Care Foundation (UK)', date: '2025-05-14', bank: 'National Industrial Bank New Delhi (OK)', amount: 92.0 },
      { donor: 'CleanWater Initiative (Germany)', date: '2025-10-08', bank: 'National Industrial Bank New Delhi (OK)', amount: 50.0 },
      { donor: 'EuroHealth Aid (Netherlands)', date: '2025-07-19', bank: 'Regional Deccan Commercial Bank (BREACH!)', amount: 8.0 },
      { donor: 'TOTAL FC RECEIVED (FY 2025–26)', date: '—', bank: '—', amount: 150.0 },
    ],
    footnote:
      'Confirms ₹150.00 L gross principal FC received (basis for 20% admin cap = ₹30.00 L) and substantiates Stage 1’s ₹8.00 L Sec. 17 violation.',
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'FCRA Sec. 7 Sub-Grant Ban & Sec. 8 / Rule 5 Admin Definition',
    category: 'Legal Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI FCRA Technical Desk',
    referenceNo: 'FCRA-S78-S2-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides statutory authority for both Stage 2 breaches: Sec. 7 bans onward FC transfers to ANY other NGO regardless of recipient FCRA status; Rule 5 expressly classifies HO rent, governance honoraria, and PR/fundraising fees inside Administrative Expenses capped at 20% under Sec. 8.',
    summary:
      'Reference detailing Sec. 7 transfer ban and Rule 5 definitions of administrative expenses under the 20% cap.',
    sections: [
      {
        heading: 'Sec. 7 & Sec. 8 / Rule 5',
        paragraphs: [
          '• Sec. 7: Zero transfer of foreign contribution to another person/NGO — no exception for FCRA-registered sub-recipients post-2020 Amendment.',
          '• Rule 5 (Admin Expenses): Salaries/honoraria of governing executives, head-office rent, utilities, and fundraising/PR consultancy count as Administrative Expenses — capped at 20% of FC received unless prior Central Govt. approval is obtained.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Field Vaccine Insulated Cool-Boxes Invoice (₹2.10 Lakhs — FC Direct)',
    category: 'Valid Direct Programme Sample',
    date: '2026-01-11',
    kind: 'document',
    issuer: 'MedCold Equipments — GST Invoice',
    referenceNo: 'ARHF-FC-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean comparator: ₹2.10 L insulated vaccine carriers purchased directly from Bhopal FCRA Utilisation Account with village-clinic delivery challans — 100% legitimate direct field programme spend.',
    summary: 'Clean direct-programme invoice for rural maternal clinic vaccine cool-boxes.',
    sections: [
      {
        heading: 'Clean Direct Field Expense',
        paragraphs: [
          'Tax invoice for ₹2.10 Lakhs paid from FCRA Utilisation Account; deployed at 12 rural clinics.',
        ],
      },
    ],
  },
];
