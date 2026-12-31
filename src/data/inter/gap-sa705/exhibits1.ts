import type { CaseExhibit } from '../types';

export const GAP_SA705_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Summary Schedule of Unadjusted Audit Matters (M-01 to M-05)',
    category: 'Unadjusted Misstatements',
    date: '2026-05-08',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 1 of the hidden twist: lists five unadjusted misstatements (M-01 ₹24.00 L, M-02 ₹28.00 L, M-03 ₹18.00 L, M-04 ₹22.00 L, M-05 ₹16.00 L) across five distinct FS captions. Individually each looks modest (10.00%–17.50% of PBT), yet in aggregate they overstate PBT by ₹108.00 Lakhs (13.50× OM) with full evidence obtained.',
    summary:
      'Audit Manager’s Summary of Audit Differences (SAD) listing all five unadjusted year-end exceptions plus one trivial resolved item.',
    unitNote:
      'Amounts in ₹ Lakhs. Overall Materiality = ₹8.00 L | Clearly Trivial Threshold (CTT) = ₹0.40 L. All 5 matters M-01 to M-05 remain UNADJUSTED by management.',
    columns: [
      { key: 'matterId', label: 'Ref', type: 'text', align: 'left' },
      { key: 'fsCaption', label: 'FS Caption & Note', type: 'text', align: 'left', filterable: true },
      { key: 'natureOfIssue', label: 'Nature of Matter', type: 'text', align: 'left' },
      { key: 'pbtImpactLakhs', label: 'PBT Overstatement (₹ L)', type: 'currency', align: 'right' },
      { key: 'evidenceStatus', label: 'Evidence Status', type: 'text', align: 'left' },
    ],
    rows: [
      {
        matterId: 'M-01',
        fsCaption: 'Inventories (Note 11)',
        natureOfIssue: 'Expired hybrid seed carried at cost (₹40.00 L) instead of NRV (₹16.00 L)',
        pbtImpactLakhs: 24.0,
        evidenceStatus: 'Full Evidence Obtained (EX-03); Unadjusted',
      },
      {
        matterId: 'M-02',
        fsCaption: 'Trade Receivables (Note 12)',
        natureOfIssue: 'Three insolvent dealer balances (>360 days) left unprovided',
        pbtImpactLakhs: 28.0,
        evidenceStatus: 'Full Evidence Obtained (EX-03); Unadjusted',
      },
      {
        matterId: 'M-03',
        fsCaption: 'Property, Plant & Equipment (Note 8)',
        natureOfIssue: 'Routine annual boiler maintenance capitalised (net of ₹2.00 L dep)',
        pbtImpactLakhs: 18.0,
        evidenceStatus: 'Full Evidence Obtained (EX-03); Unadjusted',
      },
      {
        matterId: 'M-04',
        fsCaption: 'Finance Accruals & Borrowings (Note 16)',
        natureOfIssue: 'Q4 working-capital bank interest & penal charge omitted at close',
        pbtImpactLakhs: 22.0,
        evidenceStatus: 'Full Evidence Obtained (EX-04); Unadjusted',
      },
      {
        matterId: 'M-05',
        fsCaption: 'Provisions & Statutory Dues (Note 18)',
        natureOfIssue: 'Accepted GST ITC reversal order (DRC-07) omitted from provisions',
        pbtImpactLakhs: 16.0,
        evidenceStatus: 'Full Evidence Obtained (EX-04); Unadjusted',
      },
      {
        matterId: 'M-06',
        fsCaption: 'Office Stationery Expense (Routine)',
        natureOfIssue: 'Minor March printer cartridge accrual timing variance (< CTT ₹0.40 L)',
        pbtImpactLakhs: 0.25,
        evidenceStatus: 'Clearly Trivial (< CTT ₹0.40 L); Ignored per SA 450',
      },
    ],
    footnote:
      'Aggregate Unadjusted Misstatements (M-01 to M-05) = ₹24.00 + ₹28.00 + ₹18.00 + ₹22.00 + ₹16.00 = ₹108.00 Lakhs (excluding trivial M-06 ₹0.25 L < CTT). Note: Every matter M-01..M-05 is fully evidenced—zero scope limitations exist.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Draft Financial Statements Extract (31 March 2026) & Materiality Benchmarks',
    category: 'Financial Statements Extract',
    date: '2026-05-06',
    kind: 'document',
    issuer: 'Accounts Department — Godavari Agro-Inputs & Milling Ltd.',
    referenceNo: 'GAIM-FS-FY26-EX02',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 2 of the hidden twist alongside EX-01: shows Draft PBT of ₹160.00 Lakhs and Overall Materiality of ₹8.00 Lakhs, establishing that the combined ₹108.00 L distortion across five Balance Sheet & P&L captions equals 67.50% of Draft PBT (13.50× OM), dropping Adjusted PBT to ₹52.00 Lakhs.',
    summary:
      'Summarised Statement of Profit & Loss, Balance Sheet extracts across all five misstated captions, and SA 320 materiality thresholds.',
    sections: [
      {
        heading: '1. Draft Statement of Profit & Loss (FY 2025–26, in ₹ Lakhs)',
        paragraphs: [
          'Revenue from Operations: ₹9,800.00 L | Cost of Materials, Milling & Changes in Inventory: ₹8,140.00 L | Employee Benefits (EX-07 payroll ₹310.00 L incl.): ₹680.00 L | Finance Costs, Depreciation & Admin Expenses: ₹820.00 L → Total Expenses: ₹9,640.00 L.',
          'Draft Profit Before Tax (PBT): ₹160.00 Lakhs (Reported Tax Expense ₹40.00 L | Draft Net Profit After Tax ₹120.00 Lakhs).',
        ],
      },
      {
        heading: '2. Draft Balance Sheet Captions Affected & Engagement Materiality (in ₹ Lakhs)',
        paragraphs: [
          'Total Assets: ₹5,600.00 L (incl. Note 8 PPE ₹1,940.00 L; Note 11 Inventories ₹920.00 L; Note 12 Trade Receivables ₹1,180.00 L) | Net Worth / Total Equity: ₹1,400.00 L | Borrowings & Interest Accruals (Note 16): ₹1,820.00 L | Note 18 Provisions: ₹45.00 L.',
          'Engagement Materiality (Firm Methodology): Overall Materiality (5% of Draft PBT ₹160.00 L) = ₹8.00 Lakhs | Performance Materiality (75%) = ₹6.00 Lakhs | Clearly Trivial Threshold (5% OM) = ₹0.40 Lakhs.',
        ],
      },
    ],
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Fieldwork Evidence File A: Inventory NRV, Insolvent Debtors & PPE Repairs (M-01 to M-03)',
    category: 'Substantive Audit Evidence',
    date: '2026-04-26',
    kind: 'document',
    issuer: 'Statutory Audit Team — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-GAIM-WP-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies conclusive audit evidence proving M-01 (₹24.00 L), M-02 (₹28.00 L), and M-03 (₹18.00 L) are verified factual/judgemental misstatements—NOT unverified scope limitations.',
    summary:
      'Working papers documenting physical stock-count NRV testing, court insolvency notices on dealers, and repair invoices capitalised to PPE.',
    sections: [
      {
        heading: '1. M-01 — Expired Hybrid Seed Inventory (Note 11: ₹24.00 L Overstatement)',
        paragraphs: [
          'Physical inventory inspection at Nashik Warehouse B identified 40 tonnes of Kharif-2024 hybrid seed lots whose state germination certification expired in January 2026. Carrying cost in Note 11 is ₹40.00 L; signed animal-feed bulk disposal contract sets net realisable value at ₹16.00 L, creating an unrecorded ₹24.00 L NRV write-down under AS 2 / Ind AS 2.',
        ],
      },
      {
        heading: '2. M-02 — Insolvent Trade Receivables (Note 12: ₹28.00 L Overstatement)',
        paragraphs: [
          'Direct confirmations and District Court / NCLT liquidation notices confirm three agro-dealers owing ₹28.00 L (all >360 days overdue) entered dissolution prior to 31 March 2026 with zero asset recovery expected. Management recorded nil bad-debt allowance.',
        ],
      },
      {
        heading: '3. M-03 — Routine Boiler Maintenance Capitalised (Note 8 PPE: ₹18.00 L Net Overstatement)',
        paragraphs: [
          'Vouched Voucher #CAP-814 (₹20.00 L) to vendor tax invoices for routine annual boiler tube descaling and gasket replacement—incurred purely to maintain existing operating capacity. Net of ₹2.00 L depreciation charged in FY 2025–26, PPE and Draft PBT are overstated by ₹18.00 L under AS 10 / Ind AS 16.',
        ],
      },
    ],
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Fieldwork Evidence File B: Bank Interest Confirmation & Accepted GST Order (M-04 & M-05)',
    category: 'Substantive Audit Evidence',
    date: '2026-04-29',
    kind: 'document',
    issuer: 'Statutory Audit Team — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-GAIM-WP-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies direct external bank confirmation (M-04 ₹22.00 L) and GST DRC-07 order/challan proof (M-05 ₹16.00 L), proving all five matters rest on complete audit evidence rather than scope limitations.',
    summary:
      'External bank balance/interest confirmation and GST statutory demand order verification for M-04 and M-05.',
    sections: [
      {
        heading: '1. M-04 — Unbooked Q4 Working-Capital Interest (Note 16: ₹22.00 L Understatement)',
        paragraphs: [
          'Direct SA 505 confirmation from Sahyadri Co-op Bank certifies unbilled Q4 CC/WCDL interest and penal charges of ₹22.00 Lakhs accrued up to 31 March 2026 (debited directly on 02 April 2026). Note 16 omits the entire ₹22.00 L accrual.',
        ],
      },
      {
        heading: '2. M-05 — Accepted GST ITC Reversal Order DRC-07 (Note 18: ₹16.00 L Understatement)',
        paragraphs: [
          'State GST Form DRC-07 dated 19 March 2026 confirmed ₹16.00 L ineligible Input Tax Credit reversal plus interest. Management did not appeal within the statutory window and paid ₹16.00 L via electronic cash ledger on 18 April 2026, yet left Note 18 Provisions at zero for this order.',
        ],
      },
    ],
  },
];
