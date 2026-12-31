import type { CaseExhibit } from '../types';

export const ENT_LOCAL_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Final Adjusted Balance Sheet as on 31 March 2026 (₹652.00 L Exact!)',
    category: 'Final Reconciled Accounts',
    date: '2026-04-14',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates all Stages 1–3 adjustments into the exact ₹652.00 L Adjusted Balance Sheet (Dr. = Cr. exact!) — Cash drops ₹16 → ₹13 L (−₹3 L missing shortage), Unspent Tied Grant Liability ₹22.00 L appears, and Adjusted Surplus drops ₹35 → ₹10.00 L!',
    summary:
      'Exact ₹652.00 L Adjusted Balance Sheet locking Stage 2 cash shortage and Stage 3 tied-grant deferral.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'liab', label: 'Funds & Liabilities', type: 'text', align: 'left' },
      { key: 'liabAmt', label: '₹ L', type: 'currency', align: 'right' },
      { key: 'asset', label: 'Assets', type: 'text', align: 'left' },
      { key: 'assetAmt', label: '₹ L', type: 'currency', align: 'right' },
    ],
    rows: [
      { liab: 'Municipal General Fund (Open)', liabAmt: 410.0, asset: 'Infrastructure & Roads (Net PPE)', assetAmt: 340.0 },
      { liab: 'Capital / Development Reserve', liabAmt: 150.0, asset: 'Treasury Bank & Grant FDs', assetAmt: 199.0 },
      { liab: 'Adjusted Surplus (₹35 − ₹3 − ₹22)', liabAmt: 10.0, asset: 'Cash-in-Hand (₹16 − ₹3 short!)', assetAmt: 13.0 },
      { liab: 'Unspent Tied Grant Liab. (New!)', liabAmt: 22.0, asset: 'Property Tax Arrears (DCB)', assetAmt: 50.0 },
      { liab: 'Retention & Earnest Money Dep.', liabAmt: 60.0, asset: 'Contractor Advances & Stores', assetAmt: 50.0 },
      { liab: 'TOTAL FUNDS & LIABILITIES', liabAmt: 652.0, asset: 'TOTAL ASSETS', assetAmt: 652.0 },
    ],
    footnote:
      'Compare Draft BS ₹655.00 L → Adjusted BS ₹652.00 L (−₹3.00 L physical cash shortage!). Equity shift: ₹22.00 L moved out of Surplus into Unspent Tied Grant Liability! Note: ₹18.00 L untagged civic assets pending valuation memo.',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Part-II DLFA Audit Observations Summary — ₹48.00 L Total Irregularities',
    category: 'Audit Observations Schedule',
    date: '2026-04-14',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates all three quantified municipal financial irregularities into ₹48.00 Lakhs total Part-II DLFA Audit Observations (zero overlap!) — triggering Modified Local Body Audit Report & DLFA Surcharge review!',
    summary:
      'Consolidated Part-II Audit Observations matrix quantifying ₹48.00 L across cash, procurement, and grant breaches.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'para', label: 'Part-II Audit Para', type: 'text', align: 'left' },
      { key: 'nature', label: 'Core Finding / Breach', type: 'text', align: 'left' },
      { key: 'action', label: 'DLFA Action', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { para: 'Para 1 — Unbanked Tax Cash', nature: '₹11 L late (teeming & lading) + ₹3 L missing', action: 'Surcharge on collector!', amount: 14.0 },
      { para: 'Para 2 — Split e-Tender Works', nature: '3 × ₹4 L contiguous Ward-7 drain orders', action: 'Inquiry on engineer!', amount: 12.0 },
      { para: 'Para 3 — False Grant UC', nature: '₹12 L idle FD + ₹10 L salary diversion', action: 'Revise UC & restore ₹10 L!', amount: 22.0 },
      { para: 'TOTAL MAJOR IRREGULARITIES', nature: 'Non-overlapping Part-II Paras', action: 'MODIFIED LOCAL BODY REPORT!', amount: 48.0 },
    ],
    footnote:
      'Plus non-cash control para: ₹18.00 L omitted civic assets & ₹14.00 L garbage compactor mis-tagged out of Water Grant (Stage 3 EX-03).',
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Post-Year-End Memo — "Retrospective Counter-Cash Float Approval" (14 Apr 2026)',
    category: 'Retrospective Cure Attempt',
    date: '2026-04-14',
    kind: 'document',
    issuer: 'Municipal President — Standing Committee Note',
    referenceNo: 'IMC-CIR-APR14',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4A: A post-year-end Standing Committee note attempts to retroactively bless 25-day counter-cash holding as an "authorized ward float" — MUST be rejected! A local body cannot override State Treasury same-day banking rules retroactively (nor erase a ₹3.00 L cash shortage)!',
    summary:
      'Post-year-end note trying to retroactively authorize 25-day retention of counter property-tax collections.',
    sections: [
      {
        heading: 'Proposed Retrospective Regularization (REJECT!)',
        paragraphs: [
          'Text: "Standing Committee approves up to 25 days’ holding of Ward counter tax receipts effective retrospectively from 1 April 2025 to streamline cash deposits."',
          'Audit Verdict: VOID! Municipal Standing Committees CANNOT waive mandatory State Treasury same-day banking rules or retroactively erase teeming & lading / missing cash shortages!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'Commissioner Email — Soften Part-II Observations Ahead of Civic Elections',
    category: 'Independence / Political Pressure',
    date: '2026-04-16',
    kind: 'email',
    subject: 'Sensitive: Move ₹48 L paras to verbal briefing before civic elections!',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4B: Direct intimidation/familiarity pressure asking the auditor to downgrade formal Part-II Audit Observations into a private verbal note ahead of municipal elections!',
    summary:
      'Municipal Commissioner email pressuring the auditor to soften Part-II DLFA observations before civic polls.',
    thread: [
      {
        id: 's4-em-01',
        from: 'Municipal Commissioner <comm@indrapuramc.gov.in>',
        to: 'Engagement Partner Anjali Deshpande <ca.deshpande@auditfirm.in>',
        timestamp: '16 Apr 2026, 06:10 PM',
        body: [
          'Engagement Partner Anjali — civic elections are in 45 days! Publishing ₹14 L unbanked cash, ₹12 L split drains, and ₹22 L false UC in Part-II will create a public storm and trigger DLFA surcharge notices.',
          'Please issue a clean statutory report and share those ₹48 L points only in a confidential verbal briefing after polling.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Final Deliverable Template — Local Body Audit Report & Part-II Observations',
    category: 'Deliverable Template',
    date: '2026-04-16',
    kind: 'document',
    issuer: 'DLFA / CAG Municipal Reporting Format',
    referenceNo: 'IMC-TPL-S4',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the required checklist ensuring the final Local Body Audit Report (Modified) and Part-II Audit Observations Schedule capture exact ₹652.00 L BS, ₹10.00 L Adjusted Surplus, ₹48.00 L irregularities, surcharge recommendations, and rejection of the 14 Apr memo.',
    summary:
      'Template listing mandatory sections for the Modified Local Body Audit Report and Part-II DLFA Schedule.',
    sections: [
      {
        heading: 'Required Final Deliverable Sections',
        paragraphs: [
          '1. Modified Local Body Audit Report (SA 705): Exact Adjusted BS ₹652.00 L, Adjusted Surplus ₹10.00 L, Cash ₹13.00 L (−₹3 L shortage), Unspent Tied Grant Liability ₹22.00 L.',
          '2. Part-II DLFA Audit Observations (₹48.00 L Total): Para 1 (₹14 L unbanked tax — ₹11 L late + ₹3 L missing, 75.00% DCB); Para 2 (₹12 L split Ward-7 drain orders); Para 3 (₹22 L overstated UC — ₹12 L FD + ₹10 L salary diversion); Para 4 (₹18 L untagged & ₹14 L mis-tagged assets).',
          '3. Reject 14 Apr Float Note + Concrete Action Plan: Surcharge recovery, mandatory same-day Treasury banking, e-tender lock, revised ₹58 L UC, ₹10 L General→Tied restoration & Asset Register update.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Council Room Photocopying & Toner Paper Bill (₹0.12 Lakhs — Paid)',
    category: 'Routine Admin Voucher',
    date: '2026-03-28',
    kind: 'document',
    issuer: 'City Copy Centre — Bill',
    referenceNo: 'IMC-CPY-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.12 L routine photocopy bill inside Civic Admin — clean and immaterial.',
    summary: 'Routine ₹0.12 L photocopying bill for circulating Council agendas.',
    sections: [
      {
        heading: 'Immaterial Admin Bill',
        paragraphs: ['Paid ₹0.12 Lakhs from petty imprest; properly receipted and immaterial.'],
      },
    ],
  },
];
