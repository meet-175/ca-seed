import type { CaseExhibit } from '../types';

export const GAP_SA710_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Email Thread: CFO Devendra Naik Pushback on Clean Current Opinion & Predecessor Omission',
    category: 'Client Correspondence',
    date: '2026-05-12',
    kind: 'email',
    subject: 'RE: FY 2025–26 Audit Opinion — Unmodified Report & Predecessor Reference',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents both CFO pushbacks: (1) demanding an Unmodified Opinion on FY 2025–26 because Closing Inventory ₹690.00 L is clean and Lot #DS-24 was sold in June 2025, and (2) demanding complete omission of B.K. Iyer & Co.’s 19 May 2025 Qualified Opinion from Other Matter.',
    summary:
      'Pre-sign-off email chain between CFO Devendra Naik and Engagement Partner Engagement Partner Arvind Nair resisting modification for unresolved prior-year inventory effects.',
    thread: [
      {
        id: 'em-01',
        from: 'Devendra Naik, CFO <d.naik@nilatextiles.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '12 May 2026 · 09:50 AM',
        body: [
          'Dear Arvind,',
          'Under India’s Corresponding Figures framework, your audit opinion covers ONLY FY 2025–26. We sold Lot #DS-24 for salvage in June 2025 and your own physical verification confirmed our 31 March 2026 Closing Inventory (₹690.00 L) has zero errors! Since closing FY 2025–26 inventory is spotless, we expect a clean Unmodified Opinion on FY 2025–26.',
          'Second, because your firm is NOT re-auditing FY 2024–25 and Lot #DS-24 is gone, please drop any Other Matter reference to B.K. Iyer & Co.’s 2025 Qualified Opinion—mentioning last year’s qualification alarms our textile consortium lenders unnecessarily.',
        ],
      },
      {
        id: 'em-02',
        from: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        to: 'Audit Senior <audit.desk@deshmukhca.example>',
        timestamp: '12 May 2026 · 10:30 AM',
        body: [
          'Check SA 710 and SA 510 carefully on unresolved prior-year qualifications affecting current-period COGS/comparability, verify the exact restated FY25 & FY26 PBT figures, and prepare draft report wording under BOTH Corresponding Figures and Comparative FS frameworks.',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'SA 710 Dual-Framework Report Template & Modification Rules',
    category: 'Auditing Standards Reference',
    date: '2026-05-08',
    kind: 'document',
    issuer: 'Technical Standards Desk — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-SA710-TPL-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies the exact reporting rules under both SA 710 frameworks when a prior-period Qualified Opinion persists unresolved and distorts current-period COGS/opening balances (₹32.00 L > OM ₹17.00 L).',
    summary:
      'Reference template detailing Qualified Opinion, Basis for Qualified Opinion, and Other Matter obligations under Corresponding Figures vs Comparative FS.',
    sections: [
      {
        heading: '1. Corresponding Figures When Prior Modification Persists Unresolved',
        paragraphs: [
          'Under SA 710, if the prior-period report contained a Qualified Opinion and the matter giving rise to the modification remains UNRESOLVED: (a) if it still affects the current period’s figures (here FY26 Opening Inventory & COGS distorted by ₹32.00 L > ₹17.00 L OM) OR distorts current comparability, the auditor SHALL modify the current period’s opinion.',
          'In Basis for Qualified Opinion, explain BOTH the current-period effects (FY 2025–26 COGS overstated / Draft PBT understated by ₹32.00 L) AND the unresolved prior-period misstatement affecting comparability (FY 2024–25 Closing Inventory & PBT overstated by ₹32.00 L), PLUS an Other Matter paragraph citing predecessor B.K. Iyer & Co.',
        ],
      },
      {
        heading: '2. Comparative Financial Statements Dual-Opinion Structure',
        paragraphs: [
          'Under Comparative Financial Statements, the Opinion explicitly covers BOTH FY 2025–26 and FY 2024–25 (Qualified Opinion on BOTH periods: FY25 inventory NRV overstated ₹32.00 L; FY26 opening inventory/COGS distorted ₹32.00 L). If an updated opinion on the prior period differs from the predecessor’s opinion, disclose substantive reasons in an Other Matter paragraph; here both periods carry a Qualified Opinion alongside the Other Matter naming B.K. Iyer & Co. (19 May 2025).',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Two-Year Fixed Asset & Schedule II Depreciation Roll-Forward',
    category: 'Routine Working Paper',
    date: '2026-04-22',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant / clean distractor: confirms Plant & Machinery WDV across FY 2024–25 (₹4,120.00 L) and FY 2025–26 (₹3,890.00 L) depreciated accurately under Schedule II with zero restatement issues.',
    summary:
      'Comparative two-year Property, Plant & Equipment movement schedule verified against asset register.',
    unitNote: 'Amounts in ₹ Lakhs. Matches Note 10 PPE balance in both periods cleanly.',
    columns: [
      { key: 'period', label: 'Financial Year', type: 'text', align: 'left' },
      { key: 'openingWdv', label: 'Opening WDV (₹ L)', type: 'currency', align: 'right' },
      { key: 'additions', label: 'Additions (₹ L)', type: 'currency', align: 'right' },
      { key: 'depreciation', label: 'Dep. Charge (₹ L)', type: 'currency', align: 'right' },
      { key: 'closingWdv', label: 'Closing WDV (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      {
        period: 'FY 2024–25 (Prior Year)',
        openingWdv: 4380.0,
        additions: 140.0,
        depreciation: 400.0,
        closingWdv: 4120.0,
      },
      {
        period: 'FY 2025–26 (Current Year)',
        openingWdv: 4120.0,
        additions: 185.0,
        depreciation: 415.0,
        closingWdv: 3890.0,
      },
    ],
    footnote: 'Verified 100% to invoice register & Schedule II useful lives; zero errors.',
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Surat ETP Effluent Treatment Consent Fee Renewal Memo',
    category: 'Routine Compliance Memo',
    date: '2026-04-09',
    kind: 'document',
    issuer: 'Environmental Compliance Desk — Nila Textiles & Dye-Chem Ltd.',
    referenceNo: 'NTDC-ENV-2026-08',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: documents a ₹0.65 L routine annual GPCB/SMC consent fee renewal (< CTT ₹0.85 L) paid on time with zero impact on SA 710 comparatives.',
    summary:
      'Routine annual effluent consent renewal fee voucher summary for Surat dye-house.',
    sections: [
      {
        heading: '1. Routine Consent Fee Payment',
        paragraphs: [
          'Paid ₹0.65 Lakhs (< Clearly Trivial Threshold ₹0.85 L) on 12 March 2026 for annual Effluent Treatment Plant consent renewal through 31 March 2027. Zero exceptions.',
        ],
      },
    ],
  },
];
