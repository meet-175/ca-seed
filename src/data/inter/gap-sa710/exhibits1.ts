import type { CaseExhibit } from '../types';

export const GAP_SA710_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Two-Year Financial Statements Summary (FY 2024–25 & FY 2025–26)',
    category: 'Financial Statements',
    date: '2026-05-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the two-year reported figures for Nila Textiles & Dye-Chem Ltd.: FY 2024–25 Closing Inventory ₹640.00 L & Draft PBT ₹320.00 L carried forward unrestated into FY 2025–26 Opening Inventory ₹640.00 L, depressing FY 2025–26 Draft PBT to ₹340.00 L (Overall Materiality ₹17.00 L).',
    summary:
      'Side-by-side Draft Statement of Profit & Loss and Inventory balances presented in the FY 2025–26 financial statements.',
    unitNote:
      'Amounts in ₹ Lakhs. FY 2025–26 Overall Materiality (5% of ₹340.00 L Draft PBT) = ₹17.00 L | PM = ₹12.75 L | CTT = ₹0.85 L.',
    columns: [
      { key: 'lineItem', label: 'Financial Statement Line', type: 'text', align: 'left' },
      { key: 'fy25Lakhs', label: 'FY 2024–25 Comparative (₹ L)', type: 'currency', align: 'right' },
      { key: 'fy26Lakhs', label: 'FY 2025–26 Current (₹ L)', type: 'currency', align: 'right' },
      { key: 'auditReference', label: 'Audit Cross-Reference', type: 'text', align: 'left' },
    ],
    rows: [
      {
        lineItem: 'Revenue from Operations',
        fy25Lakhs: 11400.0,
        fy26Lakhs: 12800.0,
        auditReference: 'Verified to GST GSTR-1/3B across both years',
      },
      {
        lineItem: 'Opening Inventory (01 April)',
        fy25Lakhs: 590.0,
        fy26Lakhs: 640.0,
        auditReference: 'FY26 opening carried forward unrestated from FY25 closing (incl. Lot #DS-24)',
      },
      {
        lineItem: 'Closing Inventory (31 March)',
        fy25Lakhs: 640.0,
        fy26Lakhs: 690.0,
        auditReference: 'FY25 includes Lot #DS-24 @ ₹46.00 L cost; FY26 closing count verified clean',
      },
      {
        lineItem: 'Cost of Goods Sold & Operating Expenses',
        fy25Lakhs: 11080.0,
        fy26Lakhs: 12460.0,
        auditReference: 'FY26 COGS absorbs ₹32.00 L June 2025 salvage loss on Lot #DS-24 (EX-03)',
      },
      {
        lineItem: 'Reported Profit Before Tax (PBT)',
        fy25Lakhs: 320.0,
        fy26Lakhs: 340.0,
        auditReference: 'Apparent +6.25% growth masks ₹32.00 L comparability shift',
      },
    ],
    footnote:
      'Fixed Assets Closing WDV (EX-07): FY 2024–25 ₹4,120.00 L → FY 2025–26 ₹3,890.00 L (clean). Note 2.8 (EX-03) states FY 2024–25 figures were NOT restated.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Predecessor Auditor’s Independent Report on FY 2024–25 FS (B.K. Iyer & Co.)',
    category: 'Predecessor Audit Report',
    date: '2025-05-19',
    kind: 'document',
    issuer: 'M/s B.K. Iyer & Co., Chartered Accountants (Predecessor Statutory Auditor)',
    referenceNo: 'BKI-NTDC-FY25-RPT',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 1 of the hidden twist: predecessor auditor B.K. Iyer & Co. issued a Qualified Opinion dated 19 May 2025 on FY 2024–25 because obsolete dye Lot #DS-24 (₹46.00 L cost vs ₹14.00 L NRV) overstated FY 2024–25 Inventory and PBT by ₹32.00 Lakhs.',
    summary:
      'Signed FY 2024–25 Independent Auditor’s Report containing a Qualified Opinion and Basis for Qualified Opinion on Inventory Valuation.',
    sections: [
      {
        heading: 'Qualified Opinion (FY 2024–25 — Signed 19 May 2025)',
        paragraphs: [
          'In our opinion, except for the effects of the matter described in the Basis for Qualified Opinion section of our report, the financial statements of Nila Textiles & Dye-Chem Ltd. give a true and fair view of its state of affairs as at 31 March 2025 and its profit for the year ended on that date.',
        ],
      },
      {
        heading: 'Basis for Qualified Opinion (Lot #DS-24 NRV Overstatement)',
        paragraphs: [
          'As at 31 March 2025, Note 9 Inventories (₹640.00 Lakhs) included Batch Lot #DS-24 (Disperse Navy Dye-Stuff) banned under updated EU REACH buyer specifications, carried at historical cost of ₹46.00 Lakhs whereas recoverable salvage Net Realisable Value (NRV) was ₹14.00 Lakhs under AS 2 / Ind AS 2. Had management written Lot #DS-24 down to NRV, FY 2024–25 Closing Inventory and Reported Profit Before Tax (₹320.00 Lakhs) would each have been lower by ₹32.00 Lakhs.',
        ],
      },
    ],
    footerNote:
      'Signed: CA B.K. Iyer, Partner, M/s B.K. Iyer & Co., Chartered Accountants, Surat — Dated 19 May 2025.',
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Note 2.8 Restatement Note & June 2025 Warehouse Salvage Liquidation Log',
    category: 'Restatement & Inventory File',
    date: '2026-05-04',
    kind: 'document',
    issuer: 'Accounts & Warehouse Dispatch Desk — Nila Textiles & Dye-Chem Ltd.',
    referenceNo: 'NTDC-NOTE28-FY26',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 2 of the hidden twist alongside EX-02: management made ZERO restatement to FY 2024–25 comparatives, carried Lot #DS-24 into FY 2025–26 Opening Inventory at ₹46.00 L, liquidated it for ₹14.00 L salvage in June 2025, and absorbed the ₹32.00 L loss in FY 2025–26 COGS.',
    summary:
      'Note 2.8 management disclosure on comparatives paired with June 2025 dispatch vouchers for Lot #DS-24.',
    sections: [
      {
        heading: '1. Note 2.8 — Comparative Information Policy (Draft FY 2025–26 FS)',
        paragraphs: [
          'Management Note 2.8: "Comparative figures for FY 2024–25 have been retained without restatement as previously published (Closing Inventory ₹640.00 L; PBT ₹320.00 L). Batch Lot #DS-24 was disposed of in June 2025 and the net difference charged to current-year Cost of Goods Sold. As at 31 March 2026, zero lots of #DS-24 remain in Closing Inventory (₹690.00 L)."',
        ],
      },
      {
        heading: '2. Warehouse Dispatch & General Ledger Audit Trace (June 2025)',
        paragraphs: [
          'Sale Invoice #SAL-098 dated 16 June 2025 confirms Batch Lot #DS-24 was sold to Western Industrial Solvents for ₹14.00 Lakhs cash salvage against its ₹46.00 Lakhs carried-forward opening book value—automatically charging ₹32.00 Lakhs of prior-year impairment loss inside FY 2025–26 Cost of Goods Sold (₹12,460.00 L total expenses) instead of restating FY 2024–25.',
        ],
      },
    ],
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'SA 710 Comparative Information Framework Note',
    category: 'Auditing Standards Reference',
    date: '2026-04-28',
    kind: 'document',
    issuer: 'Technical Standards Desk — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-SA710-FRM-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Defines the core SA 710 distinction between Corresponding Figures (Indian Schedule III default where opinion covers current period only, EXCEPT when unresolved prior-year issues affect current figures/comparability) and Comparative Financial Statements (opinion expressed separately on EACH period).',
    summary:
      'Engagement guidance distinguishing Corresponding Figures vs Comparative Financial Statements frameworks under SA 710.',
    sections: [
      {
        heading: '1. Corresponding Figures vs Comparative Financial Statements',
        paragraphs: [
          'Corresponding Figures (Standard Indian Schedule III Format): Prior-period figures are an integral part of current-period FS, intended to be read solely in relation to current figures. The auditor’s opinion refers ONLY to the current period—UNLESS a prior-period modification remains unresolved and affects current-period figures or comparability (then modify the current opinion!).',
          'Comparative Financial Statements (Optional / Cross-Border Two-Year Presentation): Prior-period figures are presented for comparison; the auditor’s opinion explicitly refers to EACH period for which financial statements are presented (e.g., BOTH FY 2025–26 and FY 2024–25).',
        ],
      },
      {
        heading: '2. Predecessor Auditor Other Matter Rules Under Both Frameworks',
        paragraphs: [
          'Where prior-period FS were audited by a predecessor auditor (and are not re-audited), add an Other Matter paragraph stating: (a) prior FS were audited by a predecessor auditor (identifying B.K. Iyer & Co.), (b) type of opinion expressed (Qualified Opinion) and reasons, and (c) report date (19 May 2025).',
        ],
      },
    ],
  },
];
