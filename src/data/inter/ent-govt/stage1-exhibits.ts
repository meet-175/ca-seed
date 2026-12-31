import type { CaseExhibit } from '../types';

export const ENT_GOVT_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'State Appropriation Act Extract — Demand No. 42 (₹1,200.00 L Voted Grant)',
    category: 'Legislative Authority (Art. 204)',
    date: '2025-04-01',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the binding Legislative ceiling under Constitution Art. 204: Revenue Section ₹700.00 L + Capital Section ₹500.00 L = ₹1,200.00 L Total Voted Grant — ZERO unauthorized spending or Capital↔Revenue shifting permitted!',
    summary:
      'Statutory grant schedule authorizing ₹1,200.00 L under Demand No. 42 for Rural Irrigation & Minor Works.',
    unitNote: 'Amounts in ₹ Lakhs for FY 2025–26.',
    columns: [
      { key: 'section', label: 'Grant Section (Demand 42)', type: 'text', align: 'left' },
      { key: 'nature', label: 'Classification', type: 'text', align: 'left' },
      { key: 'rule', label: 'Re-Appropriation Rule', type: 'text', align: 'left' },
      { key: 'grant', label: 'Voted Grant (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { section: 'Revenue Section (Salaries, Maint., Admin)', nature: 'Voted Revenue', rule: 'Cannot draw from Capital!', grant: 700.0 },
      { section: 'Capital Section (Canals & Minor Works)', nature: 'Voted Capital', rule: 'Cannot fund Revenue bills!', grant: 500.0 },
      { section: 'TOTAL VOTED APPROPRIATION (FY 2025–26)', nature: 'Demand No. 42', rule: 'Excess needs Art. 205 Act!', grant: 1200.0 },
    ],
    footnote:
      'Under Constitution Arts. 114/204 & 115/205, ANY excess over either Section requires Public Accounts Committee (PAC) examination & Legislative Regularisation.',
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Departmental Trial Balance as on 31 March 2026 (₹1,400.00 L)',
    category: 'Financial Statement Base',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the exact balanced ₹1,400.00 L Draft TB showing Draft Revenue Exp = ₹685.00 L (₹485+₹190+₹10) and Draft Capital Exp = ₹505.00 L → Total Draft Exp = ₹1,190.00 L (hiding an apparent ₹10.00 L overall saving while Capital is already ₹5.00 L over ₹500 L!).',
    summary:
      'Balanced ₹1,400.00 L Draft Trial Balance linking Demand No. 42 grants, outlays, stores, and Treasury balances.',
    unitNote: 'Amounts in ₹ Lakhs. Dr. Total = Cr. Total = ₹1,400.00 Lakhs.',
    columns: [
      { key: 'drHead', label: 'Debit Head', type: 'text', align: 'left' },
      { key: 'drAmt', label: 'Dr (₹ L)', type: 'currency', align: 'right' },
      { key: 'crHead', label: 'Credit Head', type: 'text', align: 'left' },
      { key: 'crAmt', label: 'Cr (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { drHead: 'Capital Works-in-Progress & Canals', drAmt: 505.0, crHead: 'Voted Grant — Revenue Section', crAmt: 700.0 },
      { drHead: 'Revenue — Salaries, Office & Travel', drAmt: 485.0, crHead: 'Voted Grant — Capital Section', crAmt: 500.0 },
      { drHead: 'Revenue — Canal Maintenance & Schemes', drAmt: 190.0, crHead: 'Govt. Opening Capital / Equity', crAmt: 145.0 },
      { drHead: 'Revenue — PSU Advance (28 Mar cheque)', drAmt: 10.0, crHead: 'Retention & Earnest Money Dep.', crAmt: 55.0 },
      { drHead: 'Departmental Stores & Stock', drAmt: 90.0, crHead: '—', crAmt: 0.0 },
      { drHead: 'Cash/Imprest (₹20) + Treasury Bal (₹100)', drAmt: 120.0, crHead: '—', crAmt: 0.0 },
      { drHead: 'TOTAL DEBIT', drAmt: 1400.0, crHead: 'TOTAL CREDIT', crAmt: 1400.0 },
    ],
    footnote:
      'Draft Expenditure Summary: Revenue = ₹485 + ₹190 + ₹10 = ₹685.00 L | Capital = ₹505.00 L | Total Draft Exp = ₹1,190.00 L vs ₹1,200.00 L Grant!',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'Director’s Internal File Note — Capital→Revenue Shift & ₹32 L IT Order',
    category: 'Internal Control Clue',
    date: '2026-03-19',
    kind: 'document',
    issuer: 'Director, Rural Irrigation & Minor Works',
    referenceNo: 'DRI-FN-2526',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct Stage 1 → Stage 2 trigger! Reveals two illegal internal actions: (1) Director ordered ₹25.00 L of Revenue establishment bills shifted into Capital Works head (ZERO Finance Dept. approval!); and (2) Director alone approved a ₹32.00 L IT telemetry contract exceeding his ₹20.00 L DFPR sanction limit!',
    summary:
      'Internal file note revealing an unapproved ₹25.00 L head-of-account shift and a solo ₹32.00 L IT sanction.',
    sections: [
      {
        heading: 'Two High-Risk Directives in File Note',
        paragraphs: [
          '• 12 Feb 2026: "Approved ₹32.00 L Rural Canal Telemetry IT Upgrade directly at Directorate level to expedite vendor onboarding before fiscal closing." (→ Exceeds Director’s ₹20.00 L DFPR cap — Stage 2!)',
          '• 19 Mar 2026: "Accounts directed to absorb ₹25.00 L of Revenue travel & establishment bills inside Capital Works head so Revenue shows ₹15 L savings!" (→ Illegal Re-appropriation — Stage 2!)',
        ],
      },
    ],
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'C&AG (DPC) Act, 1971 & DFPR / GFR Sanction Reference',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'C&AG Audit Manual & State Budget Desk',
    referenceNo: 'CAG-GFR-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes statutory authority across all 4 stages: C&AG Sec. 13 (expenditure against rules, competent sanction, provision of funds, propriety), Sec. 17 (stores & stock), DFPR ₹20.00 L Director sanction ceiling, and prohibition of March-Rush parking.',
    summary:
      'Statutory reference on C&AG Sec. 13/17 audit duties, DFPR ₹20 L sanction cap, and GFR re-appropriation rules.',
    sections: [
      {
        heading: 'Core Government Audit Pillars',
        paragraphs: [
          '• Competent Sanction (DFPR): Director cap = ₹20.00 L per scheme/item; amounts > ₹20.00 L require Finance Dept. / Secretary sanction.',
          '• Re-Appropriation & Excess: Zero shifting between Capital and Revenue Sections without Legislative/Finance approval; excess over grant requires Art. 205 regularisation.',
          '• Propriety & March Rush (C&AG Sec. 13): Every payment must reflect prudent-person economy; drawing cheques on 28–31 March purely to park funds with PSUs violates GFR.',
          '• Stores (C&AG Sec. 17): Annual physical verification of stock is mandatory.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Prior Inspection Report (FY 2024–25) — Unverified Stores Warning',
    category: 'Prior Audit History',
    date: '2025-08-12',
    kind: 'document',
    issuer: 'Office of Accountant General (Audit)',
    referenceNo: 'AG-IR-2425',
    isKeyEvidence: true,
    evidenceRationale:
      'Shows physical verification of Departmental Stores has not occurred for 2 consecutive years, elevating inherent risk for Stage 3’s Sec. 17 obsolete-stock audit.',
    summary:
      'Prior Accountant General Inspection Report flagging unverified departmental stores and delayed works billing.',
    sections: [
      {
        heading: 'Unresolved Prior Observations',
        paragraphs: [
          'FY 2024–25 IR noted: (1) No physical verification of iron sluice gates & cement stores for 2 years; (2) Risk of holding back certified March contractor bills into April to avoid showing excess expenditure.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'HQ Office Stationery & Register Binding Bill (₹0.19 Lakhs — Paid)',
    category: 'Routine Admin Sample',
    date: '2026-01-20',
    kind: 'document',
    issuer: 'State Printing & Stationery Vendor — Bill',
    referenceNo: 'DRI-STN-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.19 L routine stationery bill within Director’s petty powers via GeM invoice — clean and immaterial.',
    summary: 'Routine ₹0.19 L GeM invoice for office stationery and ledger binding.',
    sections: [
      {
        heading: 'Clean Immaterial Bill',
        paragraphs: ['Paid ₹0.19 Lakhs via Treasury bill; duly sanctioned and supported by GeM delivery note.'],
      },
    ],
  },
];
