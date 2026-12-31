import type {
  CaseExhibit,
  ConceptRefresherConfig,
  DebriefFollowUpQuestion,
  InterCaseDefinition,
} from './types';

export const AUDIT_DESK_PLAY_COUNT_KEY = 'ca_inter_audit_desk_play_count_v1';
export const AUDIT_DESK_SLOT_VARIANTS_KEY = 'ca_inter_audit_desk_slot_variants_v1';

export type AuditDeskVariantIndex = 0 | 1;

const SHARED_CONCEPT_REFRESHER: ConceptRefresherConfig = {
  title:
    'Statutory Engagement Synthesis Refresher — SA 315, SA 320, SA 501/505, SA 550, SA 560, SA 570 & SA 705/706',
  penaltyPoints: 3,
  summary:
    'End-to-end CA Intermediate Paper 5 framework for planning materiality, cross-document corroboration, going concern evaluation, related-party scrutiny, and audit opinion formulation.',
  keyPoints: [
    'Cross-Document Corroboration (SA 500 / SA 505 / SA 501): Never rely on a single schedule or management representation alone. Compare confirmations and book balances against dispatch gate logs, bank receipts, third-party warehouse replies, and subsequent correspondence.',
    'Planning Materiality & Aggregation (SA 320 / SA 450): Benchmark a profit-oriented company on Draft Profit Before Tax (5% OM; 75% PM). Aggregate all uncorrected factual, judgmental, and projected misstatements across Balance Sheet and Statement of Profit & Loss before deciding between Unmodified, Qualified, or Adverse opinions under SA 705.',
    'Subsequent Events (SA 560 / Ind AS 10): Events providing further evidence of conditions existing at 31 March are Adjusting Events; events arising solely after year-end are Non-Adjusting Events requiring note disclosure when material.',
    'Going Concern vs. Emphasis of Matter (SA 570 / SA 706): Where a material uncertainty related to going concern is adequately disclosed in the notes, report it under its own separate section titled "Material Uncertainty Related to Going Concern" (MURGC) — never call or place MURGC inside an "Emphasis of Matter" paragraph.',
  ],
  references: [
    'SA 210 — Agreeing the Terms of Audit Engagements & SA 315 — Identifying Risks of Material Misstatement',
    'SA 320 — Materiality in Planning and Performing an Audit & SA 450 — Evaluation of Misstatements',
    'SA 501 — Audit Evidence (Inventory) & SA 505 — External Confirmations',
    'SA 550 — Related Parties & Ind AS 24 / Companies Act, 2013 Sec 188',
    'SA 560 — Subsequent Events & Ind AS 10',
    'SA 570 — Going Concern & SA 705 / SA 706 — Modifications & Additional Communications',
  ],
};

const IRRELEVANT_EXHIBITS: [CaseExhibit, CaseExhibit] = [
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Mill Canteen Hygiene Inspection & Boiler Safety Certificate',
    category: 'Routine Factory Compliance',
    date: '2026-03-19',
    isKeyEvidence: false,
    summary:
      'Annual Tamil Nadu Factories Inspectorate boiler fitness renewal and worker canteen cleanliness audit report for Unit I & Unit II.',
    evidenceRationale:
      'Distractor / Irrelevant compliance record. Statutory boiler and canteen hygiene renewals are clean operational clearances with no unrecorded liability or financial statement misstatement.',
    kind: 'document',
    issuer: 'Inspectorate of Boilers & Industrial Safety, Coimbatore',
    referenceNo: 'TN/CBE/BLR/2026/1184',
    sections: [
      {
        heading: 'Annual Boiler Pressure & Valve Certification',
        paragraphs: [
          'Two Lancashire process steam boilers (Serial BL-09 and BL-14) at the Coimbatore spinning mill underwent statutory hydrostatic testing on 17 March 2026. Relief valves, fusible plugs, and pressure gauges cleared rated working tolerances.',
          'Annual renewal fee of ₹0.18 Lakhs was paid via NEFT on 19 March 2026 and properly expensed under Factory Repairs & Maintenance.',
        ],
      },
      {
        heading: 'Subsidised Staff Canteen Food Safety Audit',
        paragraphs: [
          'The FSSAI third-party hygiene inspector awarded a Grade A rating (94/100) for the 140-seat worker canteen. Monthly contractor billing of ₹1.85 Lakhs is fully reconciled to payroll recoveries and March accrual.',
        ],
      },
    ],
    footerNote:
      'Filed for factory compliance records; no pending penalty, show-cause notice, or unrecorded obligation.',
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Employee Conveyance & Head Office Stationery Petty Cash Register',
    category: 'Routine Imprest Register',
    date: '2026-03-31',
    isKeyEvidence: false,
    summary:
      'Quarter-4 petty cash imprest voucher log covering courier stamps, local conveyance, and printer cartridges at the Coimbatore Head Office.',
    evidenceRationale:
      'Distractor / Irrelevant routine schedule. Total Q4 imprest spend is ₹0.42 Lakhs, completely vouched with signed receipts and reconciled to the ₹0.50 Lakh closing imprest float.',
    kind: 'table',
    unitNote: 'Amounts in ₹ Lakhs · Reconciled Petty Cash Imprest Float',
    columns: [
      { key: 'voucherNo', label: 'Voucher No.', type: 'text' },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'particulars', label: 'Particulars', type: 'text' },
      { key: 'amountL', label: 'Amount (₹ L)', type: 'number', align: 'right' },
      { key: 'status', label: 'Vouching Status', type: 'text' },
    ],
    rows: [
      {
        voucherNo: 'PC-401',
        date: '2026-01-14',
        particulars: 'CO1 Speed Post & Registered Post Despatch',
        amountL: 0.09,
        status: 'Signed receipt matched',
      },
      {
        voucherNo: 'PC-409',
        date: '2026-02-08',
        particulars: 'Toner Cartridges & A4 Reams — Accounts Wing',
        amountL: 0.14,
        status: 'Tax invoice verified',
      },
      {
        voucherNo: 'PC-418',
        date: '2026-03-06',
        particulars: 'Local Bank & ROC Messenger Conveyance',
        amountL: 0.08,
        status: 'Travel slips signed',
      },
      {
        voucherNo: 'PC-425',
        date: '2026-03-27',
        particulars: 'Binding & Dispatch Folder Stationery',
        amountL: 0.11,
        status: 'Tax invoice verified',
      },
      {
        voucherNo: 'TOTAL',
        date: '2026-03-31',
        particulars: 'Total Q4 Petty Cash Spend (Replenished ₹0.50L Imprest)',
        amountL: 0.42,
        status: 'Reconciles 100% to Cash Count',
      },
    ],
    footnote: 'Imprest float verified at ₹0.50 Lakhs on 31 March 2026.',
  },
];

const SHARED_FOLLOW_UPS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-1',
    question:
      'Explain why an audit team must never accept a single client confirmation summary or warehouse sheet without cross-corroborating against underlying movement, banking, or third-party records.',
    standardReference: 'SA 500 (Audit Evidence) · SA 501 · SA 505',
    suggestedAnswer:
      'Under SA 500, reliability of audit evidence depends on its source and nature: externally obtained evidence (direct third-party warehouse confirmations, bank advices, legal counsel updates) and physical observation are more reliable than internally generated summaries. A balance that appears clean on an ageing schedule or internal stock sheet can fail when matched against factory gate logs, April bank clearing entries, or external custody confirmations.',
  },
  {
    id: 'fu-2',
    question:
      'Distinguish clearly between Reporting a "Material Uncertainty Related to Going Concern" (MURGC) and an "Emphasis of Matter" (EoM) paragraph.',
    standardReference: 'SA 570 (Going Concern) · SA 706',
    suggestedAnswer:
      'When a material uncertainty exists regarding going concern and is adequately disclosed in the financial statements, the auditor MUST report it in a separate dedicated section titled "Material Uncertainty Related to Going Concern" under SA 570 — it is NEVER reported as or called an "Emphasis of Matter" paragraph under SA 706. An EoM is reserved for other fundamental matters properly disclosed in the financial statements that are not separately covered by SA 570.',
  },
  {
    id: 'fu-3',
    question:
      'Under Companies Act, 2013 Section 188, Ind AS 24, and SA 550, what audit steps should be performed when management omits an entity controlled by a director’s relative from the Related Party Register?',
    standardReference: 'SA 550 · Ind AS 24 · Companies Act, 2013 Sec 177 & Sec 188',
    suggestedAnswer:
      'Inspect Board minutes, MBP-1 disclosures, shareholder registers, and MCA records independently rather than relying on management’s RPT list. Verify whether the Audit Committee (Sec 177) and Board/Shareholders (Sec 188) approved the transaction, test arm’s-length pricing and recoverability of advances/loans, quantify any undisclosed impairment or interest foregone under SA 450, and evaluate impact on CARO / Note 31 disclosures and the SA 705 opinion.',
  },
];

// ============================================================================
// EDITION I (First Play-Through Dataset — KSW-26-I)
// ============================================================================
const VARIANT_A: InterCaseDefinition = {
  id: 'audit-desk-full-set-a',
  clientId: 'audit-desk',
  caseCode: 'INT-DESK-I',
  mode: 'inter',
  title: 'Kaveri Spinning & Weaves Ltd. — Engagement File (Batch KSW-26-I)',
  subtitle:
    'CA Inter Paper 5 · Statutory Engagement Synthesis: Cross-Document Evidence, Risk, Substantive Testing & Partner Close-Out Memo',
  auditType: 'Full Statutory Audit — Coimbatore Textile Mill (FY 2025–26)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 6,
    testing: 18,
    confrontation: 4,
    'written-report': 11,
    debrief: 5,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: SHARED_CONCEPT_REFRESHER,
    stageHints: {
      'exhibit-room': {
        level1:
          'Compare Trial Balance totals (EX-01) with debtor confirmations & April bank clearing (EX-02), warehouse counts & gate logs (EX-03), related-party & Deccan Commercial Bank loan terms (EX-04), and post-year-end legal/valuation records (EX-05).',
        level2:
          'Every misstatement requires verifying at least two exhibits (for example, matching EX-02 confirmations against EX-03 gate dispatch logs). EX-06 and EX-07 are routine factory/petty cash files.',
        level3:
          'Flag EX-01 through EX-05 as key audit evidence. Leave EX-06 (Boiler/Canteen) and EX-07 (Petty Cash Imprest) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Calculate Overall Materiality at 5% of Draft PBT in EX-01, and compute the Debt-to-Equity ratio against the Deccan Commercial Bank covenant cap in EX-04.',
        level2:
          'Draft PBT = ₹1,200.00 Lakhs; Total Borrowings = ₹3,800.00 L + ₹2,360.00 L vs Equity ₹2,200.00 L.',
        level3:
          '5% OM = ₹60.00 Lakhs; Debt-Equity = 6,160 / 2,200 = 2.80x (exceeds the 2.50x Deccan Commercial Bank limit). Remember SA 570 uses a separate MURGC section, never EoM.',
      },
      testing: {
        level1:
          'Quantify (1) net overstated physical/NRV inventory across Bin 14 and Bin 22 (comparing EX-01 & EX-03), and (2) aggregate PBT/Asset overstatement across Revenue, Inventory, Receivables Insolvency, and Related-Party Property.',
        level2:
          'Bin 14 shortage (180 units × ₹0.045L = ₹8.10L) + Bin 22 NRV loss (₹35.00L); also include Gupta Textiles INV-2847 (₹24.00L), Deccan insolvency (₹38.00L), and Sundar Yarns excess land price (₹60.00L).',
        level3:
          'Inventory overstatement = ₹43.10 Lakhs; Aggregate PBT/Asset overstatement = 24.00 + 43.10 + 38.00 + 60.00 = ₹165.10 Lakhs.',
      },
      confrontation: {
        level1:
          'Evaluate Engagement Partner Ravi Sharma’s fee pressure and CFO Ananya Rao’s request to disclose misstatements or going concern inside an Emphasis of Matter paragraph.',
        level2:
          'Under SA 450 & SA 705, ₹165.10L (275% of materiality across four areas) requires an Adverse Opinion, and SA 570 puts Going Concern in its own MURGC section.',
        level3:
          'Issue an Adverse Opinion for the uncorrected pervasive misstatements, plus a separate "Material Uncertainty Related to Going Concern" section referencing Deccan Commercial Bank covenant breaches and the Deccan insolvency.',
      },
      'written-report': {
        level1:
          'Draft the End-of-Engagement Partner Memo covering (1) Materiality & Scope, (2) Quantified Findings Bridge (₹165.10L), (3) Going Concern & Covenant Analysis (2.80x D/E, 0.80x CR), and (4) Opinion Structure.',
        level2:
          'Distinguish clearly between misstated items (Gupta INV-2847 ₹24.00L, Bin 14/22 ₹43.10L, Deccan ₹38.00L, Sundar property ₹60.00L) and items cleared by corroborating evidence (Madurai INV-2904, ColdChain warehouse, Fire claim ₹14.00L).',
        level3:
          'Recommend Adverse Opinion (SA 705) with separate MURGC section (SA 570) and formal escalation of refused adjustments / written representations under SA 580.',
      },
    },
  },

  briefing: {
    clientName: 'Kaveri Spinning & Weaves Ltd. (Batch KSW-26-I)',
    entityProfile:
      'Listed cotton yarn & woven fabric manufacturer, Coimbatore · FY 2025–26 Revenue ₹6,400.00 Lakhs · Draft PBT ₹1,200.00 Lakhs',
    roleTitle: 'Audit Senior — Statutory Audit Execution & Partner Close-Out Lead',
    reportingPeriod: 'Financial Year Ended 31 March 2026 (Statutory Audit Desk)',
    applicableStandards: [
      'SA 315 & SA 320 — Risk Assessment & Materiality Benchmarking',
      'SA 501 (Inventory) & SA 505 (External Confirmations)',
      'SA 550 (Related Parties) & Companies Act, 2013 Section 188',
      'SA 560 (Subsequent Events) & SA 570 (Going Concern)',
      'SA 450, SA 580, SA 700, SA 705 & SA 706 — Misstatements, Reps & Reporting',
    ],
    background: [
      'This statutory file accompanies your interactive working papers (WP-00A through WP-R3) for Kaveri Spinning & Weaves Ltd. for FY 2025–26. Management submitted Draft Financial Statements reporting ₹6,400.00 Lakhs Revenue and ₹1,200.00 Lakhs Profit Before Tax.',
      'Multiple working schedules reconcile cleanly on their face, while specific balances conceal cut-off gaps, physical stock discrepancies, undisclosed related-party terms, and post-year-end credit losses that only emerge when you cross-check at least two independent exhibits.',
      'Verify every sample against EX-01 through EX-05, isolate irrelevant operational files (EX-06 and EX-07), document Condition / Criteria / Effect findings, and prepare your End-of-Engagement Partner Memorandum for Engagement Partner Meera Deshmukh and Partner Engagement Partner Ravi Sharma.',
    ],
    objectives: [
      'Separate material statutory evidence (EX-01..EX-05) from routine factory hygiene and petty cash logs (EX-06..EX-07).',
      'Benchmark Overall Materiality (5% of Draft PBT) and verify Deccan Commercial Bank loan covenant ratios directly from EX-01 and EX-04.',
      'Cross-verify Trade Receivables, Warehouse Bins & External Custody, Related-Party Transactions, and Subsequent Events across independent documents.',
      'Deliver a Partner Close-Out Memorandum specifying exact adjustment bridges, SA 570 going concern treatment, and SA 705 opinion impact.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue & Draft PBT',
        value: '₹6,400.00 L · ₹1,200.00 L',
        sublabel: 'Benchmark: Profit-oriented entity',
      },
      {
        label: 'Total Assets',
        value: '₹9,800.00 Lakhs',
        sublabel: 'NCA ₹6,760.00 L · CA ₹3,040.00 L',
      },
      {
        label: 'Equity & Total Debt',
        value: '₹2,200.00 L · ₹6,160.00 L',
        sublabel: 'CL ₹3,800.00 L (incl. ST Debt ₹2,360.00 L)',
      },
      {
        label: 'Engagement Batch',
        value: 'KSW-26-I · 7 Exhibits',
        sublabel: 'All schedules tie to EX-01 TB',
      },
    ],
    partnerMemo:
      'Memo from Engagement Partner Meera Deshmukh (EQCR): Before we sign off the Independent Auditor’s Report, reconcile every schedule in the Evidence Room across confirmations, gate logs, warehouse reports, related-party registers, and subsequent events. Distinguish verified clean items from genuine misstatements and document your Partner Close-Out Memo clearly.',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Draft Financial Statements & Statutory Trial Balance Summary (31 Mar 2026)',
      category: 'Financial Baseline & TB',
      date: '2026-04-06',
      isKeyEvidence: true,
      summary:
        'Reconciled Balance Sheet and Profit & Loss summary showing Assets ₹9,800.00 L, Equity ₹2,200.00 L, Borrowings ₹6,160.00 L, Revenue ₹6,400.00 L, and Draft PBT ₹1,200.00 L.',
      evidenceRationale:
        'Key Evidence — Core baseline figures required to compute SA 320 materiality (5% of ₹1,200.00 L = ₹60.00 L), Deccan Commercial Bank covenant ratios (D/E 2.80x; CR 0.80x), and verify ledger tie-outs.',
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Reconciled to Draft General Ledger (31 March 2026)',
      columns: [
        { key: 'code', label: 'TB Code', type: 'text' },
        { key: 'lineItem', label: 'Financial Statement Head', type: 'text' },
        { key: 'group', label: 'Schedule Group', type: 'text' },
        { key: 'amountL', label: '31-Mar-26 (₹ L)', type: 'number', align: 'right' },
      ],
      rows: [
        { code: 'PL-01', lineItem: 'Revenue from Operations (Gross Net of GST)', group: 'Statement of P&L', amountL: 6400.0 },
        { code: 'PL-99', lineItem: 'Draft Profit Before Tax (PBT)', group: 'Statement of P&L', amountL: 1200.0 },
        { code: 'BS-NA', lineItem: 'Property, Plant & Equipment + Non-Current Assets (incl. Sundar Land ₹420.00 L)', group: 'Non-Current Assets', amountL: 6760.0 },
        { code: 'BS-TR', lineItem: 'Trade Receivables (Gross Carrying Book Value)', group: 'Current Assets', amountL: 1140.0 },
        { code: 'BS-IV', lineItem: 'Inventories (Total Mill + Godowns incl. Bin 14 ₹63.90L, Bin 22 ₹210.00L, ColdChain ₹28.00L)', group: 'Current Assets', amountL: 920.0 },
        { code: 'BS-BK', lineItem: 'Cash & Bank Balances (Deccan Commercial Bank & Axis)', group: 'Current Assets', amountL: 380.0 },
        { code: 'BS-OC', lineItem: 'Other Current Assets (incl. Fire Claim Receivable ₹14.00 L)', group: 'Current Assets', amountL: 600.0 },
        { code: 'TOT-CA', lineItem: 'TOTAL CURRENT ASSETS (BS-TR + BS-IV + BS-BK + BS-OC)', group: 'Subtotal Check', amountL: 3040.0 },
        { code: 'TOT-A', lineItem: 'TOTAL ASSETS (Non-Current ₹6,760.00 L + Current ₹3,040.00 L)', group: 'Balance Sheet Total', amountL: 9800.0 },
        { code: 'BS-EQ', lineItem: 'Shareholders’ Equity (Share Capital + Reserves)', group: 'Equity', amountL: 2200.0 },
        { code: 'BS-ND', lineItem: 'Long-Term Borrowings (Deccan Commercial Bank Term Loan Principal)', group: 'Non-Current Liabilities', amountL: 3800.0 },
        { code: 'BS-CB', lineItem: 'Short-Term Borrowings & Current Maturities', group: 'Current Liabilities', amountL: 2360.0 },
        { code: 'BS-CL', lineItem: 'Trade Payables & Other Current Liabilities', group: 'Current Liabilities', amountL: 1440.0 },
        { code: 'TOT-CL', lineItem: 'TOTAL CURRENT LIABILITIES (BS-CB + BS-CL)', group: 'Subtotal Check', amountL: 3800.0 },
        { code: 'TOT-EL', lineItem: 'TOTAL EQUITY & LIABILITIES (2,200 + 3,800 + 3,800)', group: 'Balance Sheet Total', amountL: 9800.0 },
      ],
      footnote:
        'Total Debt = Non-Current Borrowings (₹3,800.00 L) + Current Borrowings (₹2,360.00 L) = ₹6,160.00 Lakhs.',
    },
    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Trade Receivables Confirmations (SA 505), Ageing & April 2026 Bank Clearing Log',
      category: 'SA 505 & Cash Clearing',
      date: '2026-04-12',
      isKeyEvidence: true,
      summary:
        'Key debtor balances reconciled to BS-TR (₹1,140.00 L), external SA 505 responses, and April 2026 post-year-end bank clearing entries.',
      evidenceRationale:
        'Key Evidence — Exposes Gupta Textiles’ disputed INV-2847 (₹24.00 L) and Deccan Looms’ ₹38.00 L unprovided >180-day balance, while proving Madurai Spinning (₹31.50 L) and Fire Claim (₹14.00 L) settled cleanly in April.',
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Trade Receivables & Post-Year-End Bank Settlement',
      columns: [
        { key: 'ref', label: 'Party / Ref', type: 'text' },
        { key: 'ageing', label: 'Ageing Bucket', type: 'text' },
        { key: 'bookL', label: '31-Mar Book (₹ L)', type: 'number', align: 'right' },
        { key: 'sa505', label: 'SA 505 Direct Reply', type: 'text' },
        { key: 'aprBank', label: 'April Bank Clearing (01–12 Apr)', type: 'text' },
      ],
      rows: [
        {
          ref: 'Gupta Textiles (INV-2847)',
          ageing: '0–30 days (29 Mar)',
          bookL: 24.0,
          sa505: 'Disputed — Reply: "No consignment or lorry ever received; cancel INV-2847"',
          aprBank: 'Nil received',
        },
        {
          ref: 'Madurai Spinning (INV-2904)',
          ageing: '0–30 days (28 Mar)',
          bookL: 31.5,
          sa505: 'Confirmed ₹31.50 L (Unsigned email initially; follow-up signed reply received 06 Apr)',
          aprBank: 'NEFT ₹31.50 L cleared 04 Apr 2026 (Deccan Commercial Bank Ref 8841)',
        },
        {
          ref: 'Deccan Looms Pvt. Ltd.',
          ageing: '>180 days (Provision ₹0.00)',
          bookL: 38.0,
          sa505: 'Non-response to positive confirmation #1 and #2',
          aprBank: 'Nil received — see Legal Counsel Update EX-05',
        },
        {
          ref: 'Cauvery Looms & Routine Debtors (Clean Pool)',
          ageing: '0–90 days',
          bookL: 1046.5,
          sa505: 'Positive confirmations agreed 100% / cleared',
          aprBank: '₹612.00 L already collected cleanly 01–12 Apr',
        },
        {
          ref: 'RECON-TR',
          ageing: 'Reconciles to EX-01 BS-TR',
          bookL: 1140.0,
          sa505: '24.00 + 31.50 + 38.00 + 1,046.50 = ₹1,140.00 L',
          aprBank: 'Note: Other Current Assets Fire Claim ₹14.00 L credited by Insurer on 03 Apr 2026',
        },
      ],
      footnote:
        'Insurer NEFT credit of ₹14.00 Lakhs dated 03 Apr 2026 (UTR INS-99214) agrees to Other Current Assets insurance claim receivable.',
    },
    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Warehouse Physical Count Sheet (SA 501), Gate Dispatch Log & QA Lab Report',
      category: 'SA 501 & Cut-Off Logs',
      date: '2026-04-04',
      isKeyEvidence: true,
      summary:
        '31 March physical stock count sheet, external warehouse confirmation, QA moisture NRV test, and Security Gate vehicle exit register.',
      evidenceRationale:
        'Key Evidence — Cross-checked with EX-01/EX-02: proves Bin 14 physical shortage (₹8.10 L), Bin 22 NRV water damage (₹35.00 L), and INV-2847 lorry non-exit, while clearing ColdChain (₹28.00 L) and INV-2904.',
      kind: 'table',
      unitNote: 'Physical Count & Gate Movement Log reconciled to EX-01 Inventory ₹920.00 Lakhs',
      columns: [
        { key: 'lot', label: 'Location / Log Ref', type: 'text' },
        { key: 'bookQty', label: 'Book Record', type: 'text' },
        { key: 'bookValL', label: 'Book Value (₹ L)', type: 'number', align: 'right' },
        { key: 'physicalFinding', label: 'Observed Physical / External Verification', type: 'text' },
        { key: 'gateQa', label: 'QA / Security Gate Record', type: 'text' },
      ],
      rows: [
        {
          lot: 'Bin 14 — Combed Egyptian Yarn',
          bookQty: '1,420 units @ ₹0.045 L',
          bookValL: 63.9,
          physicalFinding: 'Audited physical count = 1,240 units (Shortage = 180 units; whiteout alteration on count sheet)',
          gateQa: 'Quality grade intact; physical value = 1,240 × ₹0.045 L = ₹55.80 L',
        },
        {
          lot: 'Bin 22 — Finished Fabric Bales',
          bookQty: '860 bales @ cost',
          bookValL: 210.0,
          physicalFinding: '860 bales physically verified behind locked shutter',
          gateQa: 'QA Moisture Report 31 Mar: Roof-leak damage; net auction NRV = ₹175.00 L',
        },
        {
          lot: 'ColdChain External Godown',
          bookQty: '400 cartons @ ₹0.070 L',
          bookValL: 28.0,
          physicalFinding: 'Direct third-party signed confirmation received 04 Apr: 400 cartons sound & unencumbered',
          gateQa: 'Verified Kaveri ownership; no impairment',
        },
        {
          lot: 'Routine Mill Stock (Clean Bins)',
          bookQty: 'Verified lots',
          bookValL: 618.1,
          physicalFinding: 'Test counts matched sheet-to-floor & floor-to-sheet 100%',
          gateQa: 'Clean condition (63.90 + 210.00 + 28.00 + 618.10 = ₹920.00 L)',
        },
        {
          lot: 'Security Gate Outward Check',
          bookQty: 'March Cut-Off Dispatch Log',
          bookValL: 0,
          physicalFinding: 'INV-2904 (Madurai): Lorry TN-59-B-1120 exited 28 Mar with signed POD',
          gateQa: 'INV-2847 (Gupta): Lorry TN-38-K-4412 NEVER entered/exited gate; zero GRN/LR',
        },
      ],
      footnote:
        'Consignment Bin 07 (Surya Mills) is maintained off-balance-sheet under physical memorandum control and excluded from EX-01 closing stock ₹920.00 Lakhs.',
    },
    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Related-Party Register (SA 550 / Ind AS 24) & Deccan Commercial Bank Term Loan Facility Agreement',
      category: 'RPT & Debt Covenants',
      date: '2026-04-05',
      isKeyEvidence: true,
      summary:
        'Audit extraction of related-party advances and asset acquisitions alongside Deccan Commercial Bank sanction letter financial covenants.',
      evidenceRationale:
        'Key Evidence — Exposes undisclosed 0% interest on ₹150.00 L loan and ₹420.00 L land purchase from Sundar Yarns, and sets the 2.50x D/E ceiling and 1.10x CR floor for covenant testing against EX-01.',
      kind: 'table',
      unitNote: 'Related-Party Ledger & Deccan Commercial Bank Term Loan Covenants',
      columns: [
        { key: 'ref', label: 'Clause / Transaction Ref', type: 'text' },
        { key: 'counterparty', label: 'Counterparty', type: 'text' },
        { key: 'recorded', label: 'Recorded Terms / Limit', type: 'text' },
        { key: 'benchmark', label: 'Audit Verification Benchmark', type: 'text' },
      ],
      rows: [
        {
          ref: 'RPT-01 · Industrial Plot Acquisition',
          counterparty: 'Sundar Yarns Pvt. Ltd. (MD holds 32% equity)',
          recorded: 'Purchased 15 Feb 2026 at ₹420.00 L; capitalised under PPE (EX-01 BS-NA)',
          benchmark: 'Omitted from draft Note 31; independent valuation in EX-05 = ₹360.00 L',
        },
        {
          ref: 'RPT-02 · Unsecured Inter-Corporate Loan',
          counterparty: 'Sundar Yarns Pvt. Ltd.',
          recorded: '₹150.00 L advance carried at 0% interest; zero Board / Audit Committee prior ratification',
          benchmark: 'Market borrowing rate on comparable credit = 9.00% p.a. (₹13.50 L p.a. notional interest)',
        },
        {
          ref: 'RPT-03 · Routine Arm’s-Length Trade Sales',
          counterparty: 'Cauvery Looms (Minority common director)',
          recorded: '₹190.00 L regular yarn sales at standard published list price, settled in 30 days',
          benchmark: 'Audit Committee approved; disclosed in Note 31 — Clean',
        },
        {
          ref: 'COV-01 · Deccan Commercial Bank Debt-to-Equity Ceiling',
          counterparty: 'Deccan Commercial Bank Term Facility',
          recorded: 'Maximum Total Debt / Equity ratio ≤ 2.50x; breach triggers recall notice',
          benchmark: 'Reconcile against EX-01: Total Debt ₹6,160.00 L / Equity ₹2,200.00 L',
        },
        {
          ref: 'COV-02 · Deccan Commercial Bank Minimum Current Ratio',
          counterparty: 'Deccan Commercial Bank Working Capital Line',
          recorded: 'Minimum Current Ratio ≥ 1.10x at 31 March',
          benchmark: 'Reconcile against EX-01: CA ₹3,040.00 L / CL ₹3,800.00 L',
        },
      ],
      footnote:
        'Deccan Commercial Bank confirmation dated 08 Apr 2026 further states no fresh ₹800.00 L refinancing application has been sanctioned.',
    },
    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Subsequent Events Memo (SA 560), Legal Counsel Letter & Independent Land Valuation',
      category: 'SA 560, Ind AS 37 & Valuation',
      date: '2026-04-14',
      isKeyEvidence: true,
      summary:
        'External legal update on Deccan Looms insolvency, IBBI registered valuer report on the Sundar Yarns plot, and CFO draft Note 35 request.',
      evidenceRationale:
        'Key Evidence — Proves ₹38.00 L Deccan Looms adjusting write-off (29 Mar petition), ₹60.00 L Sundar Yarns plot overvaluation (₹420L vs ₹360L), and Note 35 Going Concern facts requiring a separate MURGC section.',
      kind: 'document',
      issuer: 'V. Narayanan & Co. (Advocates) & K. Subramanian (IBBI Valuer)',
      referenceNo: 'LEGAL-VAL-2026-04',
      sections: [
        {
          heading: '1. External Legal Counsel Update — Major Trade Debtor (Deccan Looms Pvt. Ltd.)',
          paragraphs: [
            'Deccan Looms Pvt. Ltd. (balance ₹38.00 Lakhs in EX-02, overdue >180 days) had an involuntary corporate insolvency petition admitted by NCLT Chennai on 29 March 2026 after plant seizure by secured lenders. Zero unsecured recovery is expected.',
            'Because the insolvency condition existed at 31 March 2026, this confirms an Adjusting Event under Ind AS 10 requiring a ₹38.00 Lakhs expected credit loss provision.',
          ],
        },
        {
          heading: '2. Independent Registered Valuer Report — Coimbatore Annex Plot (RPT-01)',
          paragraphs: [
            'Independent circle-rate and comparable market valuation of the industrial plot purchased from Sundar Yarns Pvt. Ltd. establishes fair market value at ₹360.00 Lakhs as on 15 February 2026 — ₹60.00 Lakhs below the ₹420.00 Lakhs recorded under PPE.',
          ],
        },
        {
          heading: '3. CFO Draft Note 35 & Management Representation Note',
          paragraphs: [
            'CFO Ananya Rao has agreed to add Note 35 disclosing Deccan Commercial Bank covenant breaches and liquidity pressure, but asked whether Going Concern disclosure can be tucked into an "Emphasis of Matter" paragraph while leaving the ₹165.10 Lakhs misstatements unadjusted.',
          ],
        },
      ],
      footerNote:
        'Audit report date scheduled for 15 May 2026; SA 580 Written Representations must be dated on or as near as practicable to the report date.',
    },
    ...IRRELEVANT_EXHIBITS,
  ],

  calculations: [
    {
      id: 'calc-desk-a-om',
      stage: 'risk-materiality',
      title: 'Overall Planning Materiality (5% of Draft PBT)',
      prompt:
        'Using Draft Financial Statements (EX-01), compute Overall Planning Materiality at 5% of Draft Profit Before Tax (in ₹ Lakhs).',
      formatHint: 'Enter amount in ₹ Lakhs (e.g. 60.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 60.0,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-01'],
      solutionSteps:
        'Draft PBT from EX-01 = ₹1,200.00 Lakhs. Overall Materiality = 5% × ₹1,200.00 L = ₹60.00 Lakhs (Performance Materiality at 75% = ₹45.00 L).',
      hints: {
        level1: 'Locate Draft Profit Before Tax (PL-99) in EX-01.',
        level2: 'Multiply Draft PBT (₹1,200.00 L) by 5%.',
        level3: '0.05 × 1,200.00 = ₹60.00 Lakhs.',
      },
    },
    {
      id: 'calc-desk-a-de',
      stage: 'risk-materiality',
      title: 'Deccan Commercial Bank Covenant Test: Total Debt-to-Equity Ratio',
      prompt:
        'Compute Kaveri’s Total Debt-to-Equity Ratio at 31 March 2026 from EX-01 (Total Borrowings ÷ Shareholders’ Equity).',
      formatHint: 'Enter ratio up to 2 decimal places (e.g. 2.80)',
      unitLabel: 'times (x)',
      suffix: 'x',
      expectedValue: 2.8,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-04'],
      solutionSteps:
        'Total Debt = Non-Current Borrowings ₹3,800.00 L + Current Borrowings ₹2,360.00 L = ₹6,160.00 L. Shareholders’ Equity = ₹2,200.00 L. Ratio = 6,160.00 / 2,200.00 = 2.80x (breaches EX-04 covenant ceiling of 2.50x). Current Ratio = 3,040 / 3,800 = 0.80x (breaches 1.10x floor).',
      hints: {
        level1: 'Add both Long-Term and Short-Term Borrowings in EX-01.',
        level2: 'Divide ₹6,160.00 L total debt by ₹2,200.00 L equity.',
        level3: '6,160 / 2,200 = 2.80x.',
      },
    },
    {
      id: 'calc-desk-a-inv',
      stage: 'testing',
      title: 'Total Inventory Overstatement (Physical Shortage + NRV Write-Down)',
      prompt:
        'Cross-check EX-01 and EX-03 to quantify the total Inventory overstatement requiring adjustment across Bin 14 and Bin 22 (in ₹ Lakhs).',
      formatHint: 'Enter total ₹ Lakhs reduction required (e.g. 43.10)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 43.1,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-03'],
      solutionSteps:
        'Bin 14 physical shortage = (1,420 − 1,240) units × ₹0.045 L = 180 × 0.045 = ₹8.10 L. Bin 22 NRV write-down = Cost ₹210.00 L − NRV ₹175.00 L = ₹35.00 L. ColdChain ₹28.00 L is verified clean. Total inventory reduction = 8.10 + 35.00 = ₹43.10 Lakhs.',
      hints: {
        level1: 'Compare physical count and QA NRV in EX-03 against book values in EX-01.',
        level2: 'Sum Bin 14 unit shortage value and Bin 22 water-damage write-down.',
        level3: '₹8.10 L + ₹35.00 L = ₹43.10 Lakhs.',
      },
    },
    {
      id: 'calc-desk-a-agg',
      stage: 'testing',
      title: 'Aggregate Uncorrected Profit / Asset Overstatement (SA 450)',
      prompt:
        'Sum all four confirmed misstatements across Revenue Cut-off, Inventory Valuation, Debtor Insolvency Provision, and Related-Party Land Overvaluation (in ₹ Lakhs).',
      formatHint: 'Enter aggregate overstatement in ₹ Lakhs (e.g. 165.10)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 165.1,
      tolerance: 1.0,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-03', 'ex-04', 'ex-05'],
      solutionSteps:
        'Gupta Textiles fictitious INV-2847 reversal = ₹24.00 L (EX-02 + EX-03) + Inventory Bin 14 & 22 = ₹43.10 L (EX-01 + EX-03) + Deccan Looms insolvency write-off = ₹38.00 L (EX-02 + EX-05) + Sundar Yarns land excess = ₹60.00 L (EX-04 + EX-05) = ₹165.10 Lakhs (275.2% of ₹60.00 L materiality).',
      hints: {
        level1: 'Include Revenue (EX-02/03), Inventory (EX-03), Insolvent Debtor (EX-02/05), and RPT Land (EX-04/05).',
        level2: 'Add 24.00 + 43.10 + 38.00 + 60.00 (exclude clean items: Madurai, ColdChain, Fire Claim).',
        level3: 'Total uncorrected overstatement = ₹165.10 Lakhs.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select the sampled balances and transaction tracks you tested across EX-01..EX-05 to corroborate balances and document formal Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-a-gupta',
        referenceCode: 'TR-01 · INV-2847',
        area: 'Revenue & Trade Receivables',
        description: 'Gupta Textiles — Year-end invoice INV-2847 dated 29 Mar 2026',
        recordedAmountLabel: '₹24.00 L',
        vouchingResult:
          'EX-02 confirmation returned "Disputed — no consignment received"; EX-03 Gate Register confirms lorry TN-38-K-4412 never exited and no GRN/LR exists.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-a-madurai',
        referenceCode: 'TR-02 · INV-2904',
        area: 'Revenue & Cash Clearing',
        description: 'Madurai Spinning — Year-end dispatch INV-2904 (28 Mar 2026)',
        recordedAmountLabel: '₹31.50 L',
        vouchingResult:
          'EX-03 Gate Log shows lorry TN-59-B-1120 exited 28 Mar with signed POD; EX-02 confirms ₹31.50 L NEFT cleared on 04 Apr 2026. Verified Clean.',
        linkedExhibitId: 'ex-03',
        hasException: false,
      },
      {
        id: 'smp-a-bins',
        referenceCode: 'INV-14 / INV-22',
        area: 'Physical Inventory & NRV',
        description: 'Coimbatore Warehouse Bin 14 (Yarn) & Bin 22 (Fabric Bales)',
        recordedAmountLabel: '₹273.90 L',
        vouchingResult:
          'EX-03 reveals Bin 14 physical shortage of 180 units (₹8.10 L) behind whiteout alteration and Bin 22 roof-leak NRV write-down of ₹35.00 L.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-a-coldchain',
        referenceCode: 'INV-CC',
        area: 'Third-Party Inventory',
        description: 'ColdChain External Godown — 400 cartons',
        recordedAmountLabel: '₹28.00 L',
        vouchingResult:
          'EX-03 third-party confirmation directly verifies all 400 cartons sound and unencumbered at 31 March. Verified Clean.',
        linkedExhibitId: 'ex-03',
        hasException: false,
      },
      {
        id: 'smp-a-rpt',
        referenceCode: 'RPT-01 / RPT-02',
        area: 'Related Parties & PPE',
        description: 'Sundar Yarns Plot Acquisition & 0% Inter-Corporate Loan',
        recordedAmountLabel: '₹570.00 L',
        vouchingResult:
          'EX-04 + EX-05 show plot booked at ₹420.00 L vs ₹360.00 L independent value (₹60.00 L excess), ₹150.00 L 0% loan, and omitted Note 31 / Audit Committee approval.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-a-subseq',
        referenceCode: 'SUB-01 · NCLT / Claim',
        area: 'Subsequent Events & Covenants',
        description: 'Deccan Looms Debtor Balance (₹38.00 L) vs Fire Claim (₹14.00 L)',
        recordedAmountLabel: '₹52.00 L',
        vouchingResult:
          'EX-05 + EX-02 confirm Deccan NCLT insolvency on 29 Mar (₹38.00 L adjusting write-off), whereas ₹14.00 L Fire Claim received cleanly on 03 Apr 2026.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-a-rev-inv',
        title: 'Finding 1 — Revenue Cut-Off & Physical Inventory Overstatement',
        prompt:
          'Record Condition, Criteria, and Effect for the fictitious revenue entry and physical/NRV stock discrepancies.',
        modelCondition:
          'INV-2847 (Gupta Textiles ₹24.00 L) lacks gate dispatch or delivery (EX-02/EX-03); Bin 14 has an unrecorded 180-unit shortage (₹8.10 L) and Bin 22 water-damaged bales are carried ₹35.00 L above NRV.',
        modelCriteria:
          'Ind AS 115 requires control transfer prior to revenue recognition; SA 501 and Ind AS 2 require physical count reconciliation and carrying inventory at lower of cost or NRV.',
        modelEffect:
          'Revenue, Trade Receivables (₹24.00 L), and Inventories (₹43.10 L) are overstated by ₹67.10 Lakhs combined.',
      },
      {
        id: 'find-a-rpt-subseq',
        title: 'Finding 2 — Related-Party Excess Valuation, Adjusting Insolvency & Going Concern',
        prompt:
          'Record Condition, Criteria, and Effect for the RPT asset overvaluation, Deccan insolvency, and covenant breaches.',
        modelCondition:
          'Plot bought from related party Sundar Yarns is booked at ₹420.00 L vs ₹360.00 L fair value (₹60.00 L excess) alongside an undisclosed 0% ₹150.00 L loan; Deccan Looms (₹38.00 L) entered insolvency on 29 Mar unprovided; Deccan Commercial Bank D/E (2.80x) and CR (0.80x) covenants are breached.',
        modelCriteria:
          'Ind AS 24 / Sec 188 / SA 550 require related-party governance & disclosure; Ind AS 10 / SA 560 require adjusting for year-end insolvency; SA 570 requires a dedicated MURGC section when material uncertainty is disclosed.',
        modelEffect:
          'Total uncorrected misstatements reach ₹165.10 Lakhs across four financial statement areas (>2.7x materiality), requiring an Adverse Opinion under SA 705 plus a separate MURGC section under SA 570.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-a-risk',
      stage: 'risk-materiality',
      title: 'Debtor Confirmation Discrepancy vs. Post-Year-End Clearing',
      context:
        'Two March-end invoices show initial uncertainty: Gupta Textiles INV-2847 (₹24.00 L) and Madurai Spinning INV-2904 (₹31.50 L). You inspect EX-02 and EX-03 together.',
      prompt: 'Which conclusion is substantiated by cross-checking EX-02 and EX-03?',
      options: [
        {
          id: 'opt-gupta-only',
          text: 'Gupta Textiles INV-2847 (₹24.00 L) must be reversed as fictitious/unshipped revenue because no lorry exited and the buyer disputes it; Madurai Spinning (₹31.50 L) is valid, supported by signed POD and 04 Apr NEFT clearing.',
        },
        {
          id: 'opt-both-bad',
          text: 'Both Gupta Textiles (₹24.00 L) and Madurai Spinning (₹31.50 L) must be reversed because year-end dispatches after 25 March cannot be recognised until April cash receipt.',
        },
        {
          id: 'opt-both-good',
          text: 'Retain both balances in Trade Receivables since management has raised valid GST tax invoices and Gupta Textiles is only a temporary timing dispute.',
        },
        {
          id: 'opt-mgmt-rep',
          text: 'Accept a written representation from CFO Ananya Rao confirming Gupta Textiles will pay in May, and waive gate-register verification under SA 530.',
        },
      ],
      correctOptionId: 'opt-gupta-only',
      relevantExhibitIds: ['ex-02', 'ex-03'],
      weight: 1,
      standardReference: 'SA 505 · SA 500 · Ind AS 115',
      debriefExplanation:
        'EX-02 + EX-03 together separate genuine sales from fictitious billing: Madurai Spinning has both a 28 Mar lorry gate POD and a 04 Apr bank NEFT receipt (₹31.50 L), whereas Gupta Textiles has a disputed reply and zero gate dispatch (₹24.00 L fictitious).',
    },
    {
      id: 'dec-a-murgc',
      stage: 'confrontation',
      title: 'Opinion Selection & Going Concern Reporting Structure',
      context:
        'During clearance, CFO Ananya Rao adds Note 35 on the Deccan Commercial Bank covenant breach (D/E 2.80x; CR 0.80x) and asks to report Going Concern inside an Emphasis of Matter paragraph while leaving the ₹165.10 L misstatements unadjusted.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer',
          statement:
            'We disclosed the covenant pressure in Note 35. Can the report include an Emphasis of Matter paragraph on Going Concern and avoid an Adverse Opinion on the ₹165.10 Lakhs items?',
        },
        {
          speaker: 'Engagement Partner Ravi Sharma',
          role: 'Engagement Partner',
          statement:
            'We need a defensible statutory position under ICAI SAs before final sign-off on 15 May.',
        },
      ],
      prompt: 'How must the audit report address the ₹165.10 L uncorrected misstatements and Note 35?',
      options: [
        {
          id: 'opt-adverse-murgc',
          text: 'Issue an Adverse Opinion under SA 705 (₹165.10 L is material and pervasive across Revenue, Inventory, Debtors & PPE), AND include a separate dedicated "Material Uncertainty Related to Going Concern" section under SA 570 (never labelled an Emphasis of Matter).',
        },
        {
          id: 'opt-adverse-eom',
          text: 'Issue an Adverse Opinion under SA 705 and place Note 35 inside an "Emphasis of Matter" paragraph under SA 706 titled "Emphasis of Matter — Going Concern".',
        },
        {
          id: 'opt-unmod-murgc',
          text: 'Issue an Unmodified Opinion with a "Material Uncertainty Related to Going Concern" section because Note 35 adequately warns users about liquidity.',
        },
        {
          id: 'opt-qual-only',
          text: 'Issue an "Except For" Qualified Opinion covering only inventory shortages and omit Going Concern since Deccan Commercial Bank has not yet issued a recall notice.',
        },
      ],
      correctOptionId: 'opt-adverse-murgc',
      relevantExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 705 · SA 570 · SA 706 · SA 450',
      debriefExplanation:
        'Uncorrected misstatements total ₹165.10 Lakhs (275% of ₹60.00 L materiality) across four core financial statement lines, making the impact both material and pervasive -> Adverse Opinion (SA 705). Simultaneously, under SA 570 & SA 706, adequately disclosed Going Concern uncertainty MUST be placed in its own separate "Material Uncertainty Related to Going Concern" section — never called an Emphasis of Matter.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-desk-a-memo',
      title: 'End-of-Engagement Partner Memorandum (Kaveri Spinning — Batch KSW-26-I)',
      prompt:
        'Draft the final End-of-Engagement Partner Memorandum for Engagement Partner Meera Deshmukh (EQCR) and Partner Engagement Partner Ravi Sharma summarising: (1) SA 320 materiality & verified clean items, (2) Quantified adjustment bridge across the four misstated areas (₹165.10 L), (3) Deccan Commercial Bank covenant & SA 570 Going Concern structure (distinguishing MURGC from EoM), and (4) Recommended SA 705 Opinion & SA 580 sign-off conditions.',
      guidanceNote:
        'Cite specific EX-01..EX-05 figures, distinguish verified clean balances from exceptions, and specify exact reporting sections.',
      recommendedWords: '220–320 words',
      modelAnswer: [
        'TO: Engagement Partner Ravi Sharma (Engagement Partner) & Engagement Partner Meera Deshmukh (EQCR) | DATE: 15 May 2026 | RE: Kaveri Spinning & Weaves Ltd. — Close-Out Memo (FY 2025–26)',
        '1. Materiality & Scope: Using Draft PBT of ₹1,200.00 Lakhs (EX-01), Overall Materiality is ₹60.00 Lakhs (5%) and Performance Materiality is ₹45.00 Lakhs (SA 320). Items cleared cleanly across two exhibits include Madurai Spinning (₹31.50 L; gate POD in EX-03 and 04 Apr NEFT in EX-02), ColdChain external warehouse (₹28.00 L; direct signed reply in EX-03), and the ₹14.00 L Fire Claim received 03 Apr 2026 (EX-02).',
        '2. Uncorrected Misstatement Bridge (₹165.10 Lakhs): Management declined to adjust four corroborated misstatements: (a) ₹24.00 L fictitious revenue INV-2847 to Gupta Textiles (disputed in EX-02; zero lorry dispatch in EX-03; Ind AS 115), (b) ₹43.10 L inventory overstatement comprising Bin 14 180-unit physical shortage (₹8.10 L) and Bin 22 NRV write-down (₹35.00 L) (EX-01 & EX-03; SA 501 / Ind AS 2), (c) ₹38.00 L unprovided receivable from Deccan Looms following its 29 Mar 2026 NCLT insolvency admission (EX-02 & EX-05; Ind AS 10 / SA 560), and (d) ₹60.00 L excess capitalisation on the Sundar Yarns land purchase (₹420.00 L booked vs ₹360.00 L valuation) plus omitted 0% ₹150.00 L RPT loan disclosures (EX-04 & EX-05; SA 550 / Ind AS 24 / Sec 188).',
        '3. Going Concern & Opinion Recommendation: Total Debt/Equity is 2.80x (₹6,160 L / ₹2,200 L vs 2.50x cap) and Current Ratio is 0.80x (₹3,040 L / ₹3,800 L vs 1.10x floor), breaching Deccan Commercial Bank covenants with no committed refinancing (EX-01 & EX-04). Because Note 35 discloses this uncertainty, we MUST include a separate dedicated "Material Uncertainty Related to Going Concern" section under SA 570 (never an "Emphasis of Matter" under SA 706). Given ₹165.10 Lakhs (275% of materiality) pervasive misstatements across four cycles, we recommend an Adverse Opinion under SA 705, placed first, supported by signed SA 580 representations dated 15 May 2026.',
      ],
      keyTerms: [
        { term: '60.00', aliases: ['60 lakh', '60l', '₹60'] },
        { term: '165.10', aliases: ['165.1', '₹165.10'] },
        { term: '24.00', aliases: ['24 lakh', 'gupta', 'inv-2847'] },
        { term: '43.10', aliases: ['8.10', '35.00', 'bin 14', 'bin 22'] },
        { term: '38.00', aliases: ['deccan'] },
        { term: '60.00', aliases: ['sundar', '420', '360'] },
        { term: '2.80', aliases: ['0.80', 'covenant', 'hdfc'] },
        { term: 'material uncertainty related to going concern', aliases: ['murgc', 'sa 570'] },
        { term: 'adverse opinion', aliases: ['sa 705', 'adverse'] },
      ],
      rubric: [
        {
          id: 'rub-a-1',
          criterion: 'SA 320 Materiality & Verified Clean Exceptions Separated',
          detail: 'States 5% PBT Materiality = ₹60.00 L and confirms Madurai (₹31.50 L), ColdChain (₹28.00 L) & Fire Claim (₹14.00 L) cleared.',
          maxPoints: 5,
        },
        {
          id: 'rub-a-2',
          criterion: 'Exact ₹165.10 Lakhs Misstatement Bridge Across 4 Cycles',
          detail: 'Quantifies Gupta ₹24.00 L + Inventory ₹43.10 L (8.10 + 35.00) + Deccan ₹38.00 L + Sundar RPT Land ₹60.00 L.',
          maxPoints: 8,
        },
        {
          id: 'rub-a-3',
          criterion: 'Going Concern Covenant Analysis & MURGC vs EoM Rule',
          detail: 'Computes 2.80x D/E & 0.80x CR breach and specifies a separate SA 570 "Material Uncertainty Related to Going Concern" section (never EoM).',
          maxPoints: 6,
        },
        {
          id: 'rub-a-4',
          criterion: 'SA 705 Adverse Opinion & SA 580 Governance Close-Out',
          detail: 'Recommends Adverse Opinion placed first, citing pervasive impact (>275% OM), RPT Sec 188/Ind AS 24 breach, and May 15 written representations.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1: 'Organise the memo into four crisp headings: Materiality & Cleared Items, Adjustment Bridge, Covenants & Going Concern, and Reporting Recommendation.',
        level2: 'Verify your arithmetic: 24.00 + 43.10 + 38.00 + 60.00 = ₹165.10 Lakhs against ₹60.00 Lakhs materiality.',
        level3: 'Include explicit wording separating the SA 570 MURGC section from SA 706 Emphasis of Matter and recommend Adverse Opinion.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'iss-a-1',
      title: 'Fictitious Year-End Revenue — Gupta Textiles INV-2847 (₹24.00 L)',
      summary:
        'Booked on 29 March 2026 in EX-02, disputed directly by customer confirmation, and disproved by EX-03 Security Gate Register showing lorry TN-38-K-4412 never exited (no GRN/LR). Contrasts with Madurai Spinning INV-2904 (₹31.50 L), which was verified clean via EX-03 POD and EX-02 April NEFT receipt.',
      provingExhibitIds: ['ex-02', 'ex-03'],
      standardReference: 'SA 505 · SA 500 · Ind AS 115',
      detectionDecisionIds: ['dec-a-risk'],
      detectionSampleIds: ['smp-a-gupta'],
    },
    {
      id: 'iss-a-2',
      title: 'Physical Shortage & Water-Damage NRV Write-Down — Bin 14 & Bin 22 (₹43.10 L)',
      summary:
        'EX-03 physical count uncovers a 180-unit whiteout-masked shortage in Bin 14 (₹8.10 L) and roof-leak moisture NRV impairment of ₹35.00 L on Bin 22 compared against EX-01 carrying values, while ColdChain third-party confirmation (₹28.00 L) reconciled 100% clean.',
      provingExhibitIds: ['ex-01', 'ex-03'],
      standardReference: 'SA 501 · Ind AS 2 · SA 450',
      detectionCalculationIds: ['calc-desk-a-inv'],
      detectionSampleIds: ['smp-a-bins'],
    },
    {
      id: 'iss-a-3',
      title: 'Undisclosed Related-Party Property Overvaluation & 0% Loan — Sundar Yarns (₹60.00 L + RPT Terms)',
      summary:
        'Comparing EX-04 RPT ledger with EX-05 independent valuation proves the Coimbatore plot from Sundar Yarns (MD 32% equity) was capitalised ₹60.00 L above market value (₹420.00 L vs ₹360.00 L) alongside an omitted ₹150.00 L 0% loan without Audit Committee approval.',
      provingExhibitIds: ['ex-04', 'ex-05'],
      standardReference: 'SA 550 · Ind AS 24 · Companies Act, 2013 Sec 177 & Sec 188',
      detectionCalculationIds: ['calc-desk-a-agg'],
      detectionSampleIds: ['smp-a-rpt'],
    },
    {
      id: 'iss-a-4',
      title: 'Post-Balance-Sheet Insolvency Adjusting Event (₹38.00 L) & Deccan Commercial Bank Covenant Breach (MURGC)',
      summary:
        'Matching EX-05 NCLT insolvency admission (29 Mar) to EX-02 >180-day debtor balance proves a ₹38.00 L adjusting write-off (while ₹14.00 L Fire Claim cleared 03 Apr). Computing EX-01 ratios against EX-04 Deccan Commercial Bank covenants exposes D/E 2.80x (>2.50x) and CR 0.80x (<1.10x), triggering a separate SA 570 "Material Uncertainty Related to Going Concern" section alongside an Adverse Opinion under SA 705.',
      provingExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
      standardReference: 'SA 560 · SA 570 · SA 705 · Ind AS 10',
      detectionCalculationIds: ['calc-desk-a-de'],
      detectionDecisionIds: ['dec-a-murgc'],
      detectionSampleIds: ['smp-a-subseq'],
    },
  ],

  followUpQuestions: SHARED_FOLLOW_UPS,
};

// ============================================================================
// EDITION II (Second Play-Through Dataset — KSW-26-II)
// Alternate baseline figures & flipped culprit set across EX-01..EX-05
// ============================================================================
const VARIANT_B: InterCaseDefinition = {
  id: 'audit-desk-full-set-b',
  clientId: 'audit-desk',
  caseCode: 'INT-DESK-II',
  mode: 'inter',
  title: 'Kaveri Spinning & Weaves Ltd. — Engagement File (Batch KSW-26-II)',
  subtitle:
    'CA Inter Paper 5 · Statutory Engagement Synthesis: Cross-Document Evidence, Risk, Substantive Testing & Partner Close-Out Memo',
  auditType: 'Full Statutory Audit — Coimbatore Textile Mill (FY 2025–26)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 6,
    testing: 18,
    confrontation: 4,
    'written-report': 11,
    debrief: 5,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: SHARED_CONCEPT_REFRESHER,
    stageHints: {
      'exhibit-room': {
        level1:
          'Compare Trial Balance totals (EX-01) with debtor confirmations & April clearing (EX-02), warehouse counts, ColdChain confirmation & gate logs (EX-03), consignment & loan schedules (EX-04), and Board minutes / insurer letters (EX-05).',
        level2:
          'Verify every item independently across at least two exhibits rather than assuming which account is clean or impaired. EX-06 and EX-07 remain routine compliance logs.',
        level3:
          'Flag EX-01 through EX-05 as key audit evidence. Leave EX-06 (Boiler/Canteen) and EX-07 (Petty Cash Imprest) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Calculate Overall Materiality at 5% of Draft PBT in EX-01, and compute the Debt-to-Equity ratio against the Deccan Commercial Bank covenant limit in EX-04.',
        level2:
          'Draft PBT = ₹1,600.00 Lakhs; Total Borrowings = ₹4,600.00 L + ₹2,540.00 L vs Equity ₹3,400.00 L.',
        level3:
          '5% OM = ₹80.00 Lakhs; Debt-Equity = 7,140 / 3,400 = 2.10x (complies with the 2.50x Deccan Commercial Bank cap). Current Ratio = 4,590 / 3,400 = 1.35x (complies with 1.10x floor).',
      },
      testing: {
        level1:
          'Quantify (1) net inventory overstatement across ColdChain third-party loss and Bin 07 consignment inclusion (EX-01, EX-03, EX-04), and (2) aggregate PBT/Asset overstatement across all four verified errors.',
        level2:
          'ColdChain spoilage write-down = ₹34.00 L (₹52.00 L − ₹18.00 L sound stock) + Bin 07 third-party consignment = ₹29.50 L; also include Madurai bill-and-hold (₹46.00 L), Sri Balaji advance shortfall (₹48.00 L), and repudiated fire claim (₹26.00 L).',
        level3:
          'Inventory overstatement = ₹63.50 Lakhs; Aggregate PBT/Asset overstatement = 46.00 + 63.50 + 48.00 + 26.00 = ₹183.50 Lakhs.',
      },
      confrontation: {
        level1:
          'Evaluate CFO Ananya Rao’s claim that Madurai bill-and-hold revenue is valid, Bin 07 needs only a footnote, and Going Concern or Audit Adjustments can be softened.',
        level2:
          'Check Debt-Equity (2.10x) & Current Ratio (1.35x): covenants are NOT breached, so no Going Concern MURGC applies — however, ₹183.50 L (>2.2x materiality) across four cycles requires an Adverse Opinion under SA 705.',
        level3:
          'Reject the bill-and-hold and footnote compromise; issue an Adverse Opinion under SA 705 without adding a Going Concern Material Uncertainty section.',
      },
      'written-report': {
        level1:
          'Draft the End-of-Engagement Partner Memo covering (1) Materiality (₹80.00 L) & Cleared Balances, (2) Quantified Bridge (₹183.50 L), (3) Deccan Commercial Bank Covenant Compliance Check (No MURGC), and (4) SA 705 Adverse Opinion Structure.',
        level2:
          'Include exact breakdowns for Madurai bill-and-hold (₹46.00 L), ColdChain + Bin 07 Inventory (₹63.50 L), Sri Balaji undisclosed RPT impairment (₹48.00 L), and Insurer Claim write-off (₹26.00 L), noting Gupta, Bin 14/22, Deccan, and Sundar Yarns cleared cleanly.',
        level3:
          'Recommend Adverse Opinion under SA 705 (placed first), explicitly confirming no Going Concern Material Uncertainty section applies, and require Board/Audit Committee escalation under Sec 177/188 and signed SA 580 representations.',
      },
    },
  },

  briefing: {
    clientName: 'Kaveri Spinning & Weaves Ltd. (Batch KSW-26-II)',
    entityProfile:
      'Listed cotton yarn & woven fabric manufacturer, Coimbatore · FY 2025–26 Revenue ₹7,800.00 Lakhs · Draft PBT ₹1,600.00 Lakhs',
    roleTitle: 'Audit Senior — Statutory Audit Execution & Partner Close-Out Lead',
    reportingPeriod: 'Financial Year Ended 31 March 2026 (Statutory Audit Desk)',
    applicableStandards: [
      'SA 315 & SA 320 — Risk Assessment & Materiality Benchmarking',
      'SA 501 (Inventory) & SA 505 (External Confirmations)',
      'SA 550 (Related Parties) & Companies Act, 2013 Section 188',
      'SA 560 (Subsequent Events) & SA 570 (Going Concern)',
      'SA 450, SA 580, SA 700, SA 705 & SA 706 — Misstatements, Reps & Reporting',
    ],
    background: [
      'This statutory file accompanies your interactive working papers (WP-00A through WP-R3) for Kaveri Spinning & Weaves Ltd. for FY 2025–26. Management submitted Draft Financial Statements reporting ₹7,800.00 Lakhs Revenue and ₹1,600.00 Lakhs Profit Before Tax.',
      'Multiple working schedules reconcile cleanly on their face, while specific balances conceal bill-and-hold cut-off errors, external godown & consignment stock anomalies, undisclosed related-party credit exposure, and post-year-end claim repudiations that only emerge when you cross-check at least two independent exhibits.',
      'Verify every sample against EX-01 through EX-05, isolate irrelevant operational files (EX-06 and EX-07), document Condition / Criteria / Effect findings, and prepare your End-of-Engagement Partner Memorandum for Engagement Partner Meera Deshmukh and Partner Engagement Partner Ravi Sharma.',
    ],
    objectives: [
      'Separate material statutory evidence (EX-01..EX-05) from routine factory hygiene and petty cash logs (EX-06..EX-07).',
      'Benchmark Overall Materiality (5% of Draft PBT) and verify Deccan Commercial Bank loan covenant ratios directly from EX-01 and EX-04.',
      'Cross-verify Trade Receivables, Warehouse Bins & External Custody, Related-Party Transactions, and Subsequent Events across independent documents.',
      'Deliver a Partner Close-Out Memorandum specifying exact adjustment bridges, going concern conclusion, and SA 705 opinion impact.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue & Draft PBT',
        value: '₹7,800.00 L · ₹1,600.00 L',
        sublabel: 'Benchmark: Profit-oriented entity',
      },
      {
        label: 'Total Assets',
        value: '₹11,400.00 Lakhs',
        sublabel: 'NCA ₹6,810.00 L · CA ₹4,590.00 L',
      },
      {
        label: 'Equity & Total Debt',
        value: '₹3,400.00 L · ₹7,140.00 L',
        sublabel: 'CL ₹3,400.00 L (incl. ST Debt ₹2,540.00 L)',
      },
      {
        label: 'Engagement Batch',
        value: 'KSW-26-II · 7 Exhibits',
        sublabel: 'All schedules tie to EX-01 TB',
      },
    ],
    partnerMemo:
      'Memo from Engagement Partner Meera Deshmukh (EQCR): Before we sign off the Independent Auditor’s Report, verify every single balance independently across EX-01 through EX-05. Reconcile confirmations against gate registers, warehouse custodian replies against consignment contracts, and financial covenants against the Trial Balance before drafting your Partner Close-Out Memo.',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Draft Financial Statements & Statutory Trial Balance Summary (31 Mar 2026)',
      category: 'Financial Baseline & TB',
      date: '2026-04-06',
      isKeyEvidence: true,
      summary:
        'Reconciled Balance Sheet and Profit & Loss summary showing Assets ₹11,400.00 L, Equity ₹3,400.00 L, Borrowings ₹7,140.00 L, Revenue ₹7,800.00 L, and Draft PBT ₹1,600.00 L.',
      evidenceRationale:
        'Key Evidence — Establishes 5% Draft PBT materiality (₹80.00 L), Deccan Commercial Bank covenant ratios (D/E 2.10x; CR 1.35x — compliant), and baseline carrying amounts for Inventories, Receivables, and Claims.',
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Reconciled to Draft General Ledger (31 March 2026)',
      columns: [
        { key: 'code', label: 'TB Code', type: 'text' },
        { key: 'lineItem', label: 'Financial Statement Head', type: 'text' },
        { key: 'group', label: 'Schedule Group', type: 'text' },
        { key: 'amountL', label: '31-Mar-26 (₹ L)', type: 'number', align: 'right' },
      ],
      rows: [
        { code: 'PL-01', lineItem: 'Revenue from Operations (Gross Net of GST)', group: 'Statement of P&L', amountL: 7800.0 },
        { code: 'PL-99', lineItem: 'Draft Profit Before Tax (PBT)', group: 'Statement of P&L', amountL: 1600.0 },
        { code: 'BS-NA', lineItem: 'Property, Plant & Equipment + Non-Current Assets (Sundar Land booked at ₹360.00 L fair value)', group: 'Non-Current Assets', amountL: 6810.0 },
        { code: 'BS-TR', lineItem: 'Trade Receivables & Advances (incl. Sri Balaji ₹84.00 L)', group: 'Current Assets', amountL: 1620.0 },
        { code: 'BS-IV', lineItem: 'Inventories (incl. Bin 14 ₹63.90L, Bin 22 ₹210.00L, ColdChain ₹52.00L, Bin 07 ₹29.50L)', group: 'Current Assets', amountL: 1390.0 },
        { code: 'BS-BK', lineItem: 'Cash & Bank Balances (Deccan Commercial Bank & Axis)', group: 'Current Assets', amountL: 940.0 },
        { code: 'BS-OC', lineItem: 'Other Current Assets (incl. Fire Claim Receivable ₹26.00 L)', group: 'Current Assets', amountL: 640.0 },
        { code: 'TOT-CA', lineItem: 'TOTAL CURRENT ASSETS (BS-TR + BS-IV + BS-BK + BS-OC)', group: 'Subtotal Check', amountL: 4590.0 },
        { code: 'TOT-A', lineItem: 'TOTAL ASSETS (Non-Current ₹6,810.00 L + Current ₹4,590.00 L)', group: 'Balance Sheet Total', amountL: 11400.0 },
        { code: 'BS-EQ', lineItem: 'Shareholders’ Equity (Share Capital + Reserves)', group: 'Equity', amountL: 3400.0 },
        { code: 'BS-ND', lineItem: 'Long-Term Borrowings (Deccan Commercial Bank Term Loan Principal)', group: 'Non-Current Liabilities', amountL: 4600.0 },
        { code: 'BS-CB', lineItem: 'Short-Term Borrowings & Current Maturities', group: 'Current Liabilities', amountL: 2540.0 },
        { code: 'BS-CL', lineItem: 'Trade Payables & Other Current Liabilities', group: 'Current Liabilities', amountL: 860.0 },
        { code: 'TOT-CL', lineItem: 'TOTAL CURRENT LIABILITIES (BS-CB + BS-CL)', group: 'Subtotal Check', amountL: 3400.0 },
        { code: 'TOT-EL', lineItem: 'TOTAL EQUITY & LIABILITIES (3,400 + 4,600 + 3,400)', group: 'Balance Sheet Total', amountL: 11400.0 },
      ],
      footnote:
        'Total Debt = Non-Current Borrowings (₹4,600.00 L) + Current Borrowings (₹2,540.00 L) = ₹7,140.00 Lakhs.',
    },
    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Trade Receivables Confirmations (SA 505), Ageing & April 2026 Bank Clearing Log',
      category: 'SA 505 & Cash Clearing',
      date: '2026-04-12',
      isKeyEvidence: true,
      summary:
        'External debtor confirmations and April clearing log reconciled to BS-TR (₹1,620.00 L), revealing Madurai Spinning non-settlement and Sri Balaji >210-day collateral shortfall.',
      evidenceRationale:
        'Key Evidence — Cleans Gupta Textiles (₹24.00 L) and Deccan Looms (₹38.00 L), while exposing Madurai Spinning INV-3119 (₹46.00 L) non-response/non-payment and Sri Balaji’s ₹48.00 L unprovided shortfall.',
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Trade Receivables & Post-Year-End Bank Settlement',
      columns: [
        { key: 'ref', label: 'Party / Ref', type: 'text' },
        { key: 'ageing', label: 'Ageing Bucket', type: 'text' },
        { key: 'bookL', label: '31-Mar Book (₹ L)', type: 'number', align: 'right' },
        { key: 'sa505', label: 'SA 505 Direct Reply & Security', type: 'text' },
        { key: 'aprBank', label: 'April Bank Clearing (01–12 Apr)', type: 'text' },
      ],
      rows: [
        {
          ref: 'Gupta Textiles (INV-2847)',
          ageing: '0–30 days (29 Mar)',
          bookL: 24.0,
          sa505: 'Confirmed ₹24.00 L signed positive confirmation returned 03 Apr',
          aprBank: 'NEFT ₹24.00 L cleared 02 Apr 2026 (Deccan Commercial Bank Ref 7102)',
        },
        {
          ref: 'Madurai Spinning (INV-3119)',
          ageing: '0–30 days (30 Mar)',
          bookL: 46.0,
          sa505: 'Non-response to positive confirmation — see Gate Log & Email EX-03',
          aprBank: 'Nil received',
        },
        {
          ref: 'Sri Balaji Distributors (Trade Advance)',
          ageing: '>210 days (Provision ₹0.00)',
          bookL: 84.0,
          sa505: 'Net enforceable pledge/collateral valued at ₹36.00 L only (₹48.00 L uncovered shortfall)',
          aprBank: 'Nil received; overdue since Aug 2025 (see EX-05 MCA note)',
        },
        {
          ref: 'Deccan Looms Pvt. Ltd.',
          ageing: '31–60 days',
          bookL: 38.0,
          sa505: 'Positive confirmation agreed ₹38.00 L cleanly',
          aprBank: 'RTGS ₹38.00 L received 05 Apr 2026 in full',
        },
        {
          ref: 'Cauvery Looms & Routine Debtors (Clean Pool)',
          ageing: '0–90 days',
          bookL: 1428.0,
          sa505: 'Confirmed & cleared cleanly (24 + 46 + 84 + 38 + 1,428 = ₹1,620.00 L)',
          aprBank: 'Zero cash receipts recorded against ₹26.00 L Other Current Assets Fire Claim',
        },
      ],
      footnote:
        'Trade Receivables & Advances sum cleanly to ₹1,620.00 Lakhs (EX-01 BS-TR).',
    },
    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Warehouse Physical Count Sheet (SA 501), Gate Dispatch Log & QA Lab Report',
      category: 'SA 501 & Cut-Off Logs',
      date: '2026-04-04',
      isKeyEvidence: true,
      summary:
        'Physical bin count logs, ColdChain external warehouse confirmation reply, QA certificates, and Factory Gate dispatch register.',
      evidenceRationale:
        'Key Evidence — Verifies Bin 14 and Bin 22 as 100% clean, while proving ColdChain external spoilage (₹34.00 L loss), Bin 07 inclusion risk (verified against EX-04), and Madurai INV-3119 unshipped bill-and-hold status.',
      kind: 'table',
      unitNote: 'Physical Count & Gate Movement Log reconciled to EX-01 Inventory ₹1,390.00 Lakhs',
      columns: [
        { key: 'lot', label: 'Location / Log Ref', type: 'text' },
        { key: 'bookQty', label: 'Book Record', type: 'text' },
        { key: 'bookValL', label: 'Book Value (₹ L)', type: 'number', align: 'right' },
        { key: 'physicalFinding', label: 'Observed Physical / External Verification', type: 'text' },
        { key: 'gateQa', label: 'QA / Security Gate Record', type: 'text' },
      ],
      rows: [
        {
          lot: 'Bin 14 — Combed Egyptian Yarn',
          bookQty: '1,420 units @ ₹0.045 L',
          bookValL: 63.9,
          physicalFinding: 'Audited physical count = 1,420 units (100% match to book; zero whiteout)',
          gateQa: 'QA clean — verified ₹63.90 L',
        },
        {
          lot: 'Bin 22 — Finished Fabric Bales',
          bookQty: '860 bales @ cost',
          bookValL: 210.0,
          physicalFinding: '860 bales verified in dry racks; zero moisture damage',
          gateQa: 'QA Certificate 31 Mar: Sound condition, market price > cost',
        },
        {
          lot: 'ColdChain External Godown',
          bookQty: 'Internal sheet: ₹52.00 L',
          bookValL: 52.0,
          physicalFinding: 'Direct third-party confirmation reply (04 Apr): Smoke/water lot ruined in Feb 2026 & auctioned; remaining sound stock NRV = ₹18.00 L only',
          gateQa: 'Unrecorded loss = ₹52.00 L − ₹18.00 L = ₹34.00 L',
        },
        {
          lot: 'Bin 07 — Consignment Stock Tag',
          bookQty: 'Surya Mills Yarn (Included in BS-IV)',
          bookValL: 29.5,
          physicalFinding: '920 kg physically counted in Bin 07 and included inside EX-01 BS-IV ₹1,390.00 L',
          gateQa: 'Tagged "Surya Mills Principal Property" — cross-check agreement in EX-04',
        },
        {
          lot: 'Routine Mill Stock (Clean Bins)',
          bookQty: 'Verified lots',
          bookValL: 1034.6,
          physicalFinding: 'Sheet-to-floor & floor-to-sheet counts agreed 100% (63.90+210+52+29.50+1,034.60 = ₹1,390.00 L)',
          gateQa: 'Gate Log: Gupta INV-2847 exited 29 Mar; Madurai INV-3119 STILL sitting in Mill Shed pending April customer QC acceptance (risk & reward not transferred)',
        },
      ],
      footnote:
        'Customer email from Madurai Spinning dated 30 Mar confirms buyer will only accept title and payment obligation after April lab testing.',
    },
    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Related-Party Register (SA 550 / Ind AS 24), Consignment Deed & Deccan Commercial Bank Loan Agreement',
      category: 'RPT, Custody & Covenants',
      date: '2026-04-05',
      isKeyEvidence: true,
      summary:
        'Management RPT list (omitting Sri Balaji), executed Surya Mills Consignment Agreement, and Deccan Commercial Bank Term Facility financial covenants.',
      evidenceRationale:
        'Key Evidence — Proves Bin 07 (₹29.50 L) belongs to Surya Mills under consignment terms, clears Sundar Yarns’ loan & land valuation, and confirms Deccan Commercial Bank covenant compliance when compared against EX-01.',
      kind: 'table',
      unitNote: 'Consignment Deed, Related-Party Register & Deccan Commercial Bank Loan Covenants',
      columns: [
        { key: 'ref', label: 'Clause / Contract Ref', type: 'text' },
        { key: 'counterparty', label: 'Counterparty', type: 'text' },
        { key: 'recorded', label: 'Recorded Terms / Limit', type: 'text' },
        { key: 'benchmark', label: 'Audit Verification Benchmark', type: 'text' },
      ],
      rows: [
        {
          ref: 'RPT-01 · Industrial Plot Acquisition',
          counterparty: 'Sundar Yarns Pvt. Ltd.',
          recorded: 'Purchased at ₹360.00 L matching independent valuer report; properly disclosed in Note 31',
          benchmark: 'Verified arm’s length & fully disclosed — Clean',
        },
        {
          ref: 'RPT-02 · Inter-Corporate Loan',
          counterparty: 'Sundar Yarns Pvt. Ltd.',
          recorded: '₹150.00 L loan bearing 9.50% market interest (₹14.25 L interest accrued & collected)',
          benchmark: 'Board & Audit Committee approved; disclosed in Note 31 — Clean',
        },
        {
          ref: 'CON-07 · Agency & Consignment Deed',
          counterparty: 'Surya Mills Ltd. (Consignor)',
          recorded: 'Title, risk of obsolescence & insurance on Bin 07 yarn (₹29.50 L) remain solely with Surya Mills until Kaveri draws for weaving',
          benchmark: 'EX-01 Erroneously included ₹29.50 L inside BS-IV Closing Stock',
        },
        {
          ref: 'RPT-REG · Management Certified Party List',
          counterparty: 'Listed Entities: Sundar Yarns & Cauvery Looms ONLY',
          recorded: 'Sri Balaji Distributors omitted entirely from management’s SA 550 / Ind AS 24 schedule',
          benchmark: 'Cross-check MCA / Board Extract EX-05 for hidden shareholding',
        },
        {
          ref: 'COV-01 / 02 · Deccan Commercial Bank Facility Covenants',
          counterparty: 'Deccan Commercial Bank Ltd.',
          recorded: 'Maximum Total Debt / Equity ≤ 2.50x; Minimum Current Ratio ≥ 1.10x',
          benchmark: 'Test against EX-01: Debt ₹7,140 L / Equity ₹3,400 L; CA ₹4,590 L / CL ₹3,400 L',
        },
      ],
      footnote:
        'Deccan Commercial Bank confirmation dated 08 Apr 2026 verifies all instalments paid on time and full covenant compliance.',
    },
    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'MCA Shareholding Extract, Subsequent Insurer Repudiation & CFO Draft Note 31',
      category: 'SA 550, SA 560 & Legal',
      date: '2026-04-14',
      isKeyEvidence: true,
      summary:
        'MCA shareholder filing revealing MD spouse’s 28% stake in Sri Balaji Distributors plus insurer formal rejection of the ₹26.00 L claim.',
      evidenceRationale:
        'Key Evidence — Cross-linked with EX-02 (₹48.00 L shortfall on Sri Balaji) and EX-01 (₹26.00 L Insurance Claim receivable), proving undisclosed related-party credit loss and an Ind AS 10 adjusting claim write-off.',
      kind: 'document',
      issuer: 'MCA Registry Search & National Assurance Co. Ltd.',
      referenceNo: 'MCA-INS-2026-04',
      sections: [
        {
          heading: '1. MCA Filing & Board Declaration — Sri Balaji Distributors Pvt. Ltd.',
          paragraphs: [
            'Registry extract MGT-7 confirms Ms. Kavita Khanna (spouse of MD Anil Khanna) holds 28% equity voting power in Sri Balaji Distributors Pvt. Ltd., making Sri Balaji a related party under Ind AS 24 and Companies Act, 2013.',
            'Sri Balaji owes ₹84.00 Lakhs overdue >210 days (EX-02) with only ₹36.00 Lakhs realisable security — leaving ₹48.00 Lakhs unprovided credit loss and zero Note 31 RPT disclosure.',
          ],
        },
        {
          heading: '2. National Assurance Co. Ltd. — Claim Repudiation Notice (10 Apr 2026)',
          paragraphs: [
            'Following the January 2026 dye-house incident, management recognised a ₹26.00 Lakhs Insurance Claim Receivable under Other Current Assets (EX-01 BS-OC). On 10 April 2026, National Assurance formally repudiated the claim because the underlying policy had lapsed on 18 March 2026 prior to balance-sheet finalisation.',
            'Under Ind AS 10 and SA 560, this confirms no enforceable asset existed at 31 March 2026, requiring a ₹26.00 Lakhs write-off.',
          ],
        },
        {
          heading: '3. Clearance Conference Request from CFO Ananya Rao',
          paragraphs: [
            'Management argued that Madurai bill-and-hold INV-3119 (₹46.00 L) reflects customer-reserved goods, suggested leaving Bin 07 consignment (₹29.50 L) inside inventory with a footnote, and declined to pass the ₹183.50 Lakhs adjustments before sign-off.',
          ],
        },
      ],
      footerNote:
        'Audit report scheduled for 15 May 2026; check debt covenant ratios carefully before concluding on Going Concern.',
    },
    ...IRRELEVANT_EXHIBITS,
  ],

  calculations: [
    {
      id: 'calc-desk-b-om',
      stage: 'risk-materiality',
      title: 'Overall Planning Materiality (5% of Draft PBT)',
      prompt:
        'Using Draft Financial Statements (EX-01), compute Overall Planning Materiality at 5% of Draft Profit Before Tax (in ₹ Lakhs).',
      formatHint: 'Enter amount in ₹ Lakhs (e.g. 80.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 80.0,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-01'],
      solutionSteps:
        'Draft PBT from EX-01 = ₹1,600.00 Lakhs. Overall Materiality = 5% × ₹1,600.00 L = ₹80.00 Lakhs (Performance Materiality at 75% = ₹60.00 L).',
      hints: {
        level1: 'Locate Draft Profit Before Tax (PL-99) in EX-01.',
        level2: 'Multiply Draft PBT (₹1,600.00 L) by 5%.',
        level3: '0.05 × 1,600.00 = ₹80.00 Lakhs.',
      },
    },
    {
      id: 'calc-desk-b-de',
      stage: 'risk-materiality',
      title: 'Deccan Commercial Bank Covenant Test: Total Debt-to-Equity Ratio',
      prompt:
        'Compute Kaveri’s Total Debt-to-Equity Ratio at 31 March 2026 from EX-01 (Total Borrowings ÷ Shareholders’ Equity).',
      formatHint: 'Enter ratio up to 2 decimal places (e.g. 2.10)',
      unitLabel: 'times (x)',
      suffix: 'x',
      expectedValue: 2.1,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-04'],
      solutionSteps:
        'Total Debt = Non-Current Borrowings ₹4,600.00 L + Current Borrowings ₹2,540.00 L = ₹7,140.00 L. Shareholders’ Equity = ₹3,400.00 L. Ratio = 7,140.00 / 3,400.00 = 2.10x (complies with EX-04 covenant ceiling of 2.50x). Current Ratio = 4,590 / 3,400 = 1.35x (complies with 1.10x floor).',
      hints: {
        level1: 'Add both Long-Term and Short-Term Borrowings in EX-01.',
        level2: 'Divide ₹7,140.00 L total debt by ₹3,400.00 L equity.',
        level3: '7,140 / 3,400 = 2.10x (compliant).',
      },
    },
    {
      id: 'calc-desk-b-inv',
      stage: 'testing',
      title: 'Total Inventory Overstatement (ColdChain Loss + Bin 07 Consignment)',
      prompt:
        'Cross-check EX-01, EX-03, and EX-04 to quantify the total Inventory overstatement requiring adjustment (in ₹ Lakhs).',
      formatHint: 'Enter total ₹ Lakhs reduction required (e.g. 63.50)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 63.5,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      solutionSteps:
        'ColdChain external warehouse loss = Book ₹52.00 L − Sound NRV ₹18.00 L = ₹34.00 L (EX-03 direct third-party reply). Bin 07 Consignment stock wrongly capitalised = ₹29.50 L (EX-03 tag + EX-04 Surya Mills Consignment Agreement). Bin 14 & Bin 22 count 100% clean. Total inventory overstatement = 34.00 + 29.50 = ₹63.50 Lakhs.',
      hints: {
        level1: 'Inspect ColdChain confirmation (EX-03) and Bin 07 consignment contract (EX-04).',
        level2: 'Sum ColdChain NRV write-down (52 − 18) and Bin 07 third-party consignment exclusion.',
        level3: '₹34.00 L + ₹29.50 L = ₹63.50 Lakhs.',
      },
    },
    {
      id: 'calc-desk-b-agg',
      stage: 'testing',
      title: 'Aggregate Uncorrected Profit / Asset Overstatement (SA 450)',
      prompt:
        'Sum all four verified misstatements across Bill-and-Hold Revenue, Inventory (ColdChain + Consignment), RPT Doubtful Advance, and Repudiated Insurance Claim (in ₹ Lakhs).',
      formatHint: 'Enter aggregate overstatement in ₹ Lakhs (e.g. 183.50)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 183.5,
      tolerance: 1.0,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-03', 'ex-04', 'ex-05'],
      solutionSteps:
        'Madurai Spinning bill-and-hold INV-3119 reversal = ₹46.00 L (EX-02 + EX-03) + Inventory (ColdChain ₹34.00 L + Bin 07 ₹29.50 L = ₹63.50 L) + Sri Balaji RPT unprovided shortfall = ₹48.00 L (EX-02 + EX-05) + Insurance Claim repudiation write-off = ₹26.00 L (EX-01 + EX-05) = ₹183.50 Lakhs (229.4% of ₹80.00 L materiality).',
      hints: {
        level1: 'Include Bill-and-Hold (EX-02/03), Inventory (EX-03/04), Sri Balaji RPT shortfall (EX-02/05), and Repudiated Claim (EX-01/05).',
        level2: 'Add 46.00 + 63.50 + 48.00 + 26.00 (exclude verified clean items: Gupta, Bin 14/22, Deccan, Sundar Yarns).',
        level3: 'Total uncorrected overstatement = ₹183.50 Lakhs.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select the sampled balances and transaction tracks you tested across EX-01..EX-05 to separate verified clean items from true exceptions and document Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-b-gupta',
        referenceCode: 'TR-01 · INV-2847',
        area: 'Revenue & Trade Receivables',
        description: 'Gupta Textiles — Year-end invoice INV-2847 dated 29 Mar 2026',
        recordedAmountLabel: '₹24.00 L',
        vouchingResult:
          'EX-02 shows signed positive confirmation and 02 Apr NEFT settlement; EX-03 Gate Log verifies 29 Mar lorry exit. Verified Clean.',
        linkedExhibitId: 'ex-02',
        hasException: false,
      },
      {
        id: 'smp-b-madurai',
        referenceCode: 'TR-02 · INV-3119',
        area: 'Revenue Cut-Off (Bill-and-Hold)',
        description: 'Madurai Spinning — Invoice INV-3119 (30 Mar 2026)',
        recordedAmountLabel: '₹46.00 L',
        vouchingResult:
          'EX-02 non-response & zero April collection; EX-03 Gate Log + customer email prove goods never exited mill shed and buyer assumes risk only after April QC.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-b-inv-clean',
        referenceCode: 'INV-14 / INV-22',
        area: 'Mill Physical Inventory',
        description: 'Coimbatore Warehouse Bin 14 & Bin 22 Fabric Bales',
        recordedAmountLabel: '₹273.90 L',
        vouchingResult:
          'EX-03 physical test counts match book 100% with dry QA moisture certificate and no whiteout alterations. Verified Clean.',
        linkedExhibitId: 'ex-03',
        hasException: false,
      },
      {
        id: 'smp-b-cold-consign',
        referenceCode: 'INV-CC / BIN-07',
        area: 'External Stock & Consignment',
        description: 'ColdChain External Godown (₹52.00 L) & Bin 07 (₹29.50 L)',
        recordedAmountLabel: '₹81.50 L',
        vouchingResult:
          'EX-03 ColdChain direct reply confirms ₹34.00 L spoiled/auctioned loss; EX-03 + EX-04 Surya Mills Consignment Deed prove ₹29.50 L in Bin 07 is consignor-owned.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-b-balaji',
        referenceCode: 'RPT-BALAJI',
        area: 'Undisclosed RPT & Credit Loss',
        description: 'Sri Balaji Distributors Advance (>210 days overdue)',
        recordedAmountLabel: '₹84.00 L',
        vouchingResult:
          'EX-05 MCA filing exposes MD spouse’s 28% equity omitted from EX-04 RPT list; EX-02 shows only ₹36.00 L collateral leaving ₹48.00 L unprovided shortfall.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
      {
        id: 'smp-b-claim',
        referenceCode: 'SUB-CLAIM',
        area: 'Subsequent Events & Claims',
        description: 'Fire Insurance Claim Receivable (EX-01 BS-OC)',
        recordedAmountLabel: '₹26.00 L',
        vouchingResult:
          'EX-05 Insurer notice dated 10 Apr 2026 formally repudiates ₹26.00 L claim due to 18 Mar policy lapse (Ind AS 10 adjusting write-off); Deccan ₹38.00 L collected 05 Apr.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-b-rev-inv',
        title: 'Finding 1 — Bill-and-Hold Cut-Off & External / Consignment Inventory',
        prompt:
          'Record Condition, Criteria, and Effect for INV-3119, ColdChain impairment, and Bin 07 consignment stock.',
        modelCondition:
          'INV-3119 (Madurai Spinning ₹46.00 L) remains in mill shed awaiting April customer acceptance (EX-02/EX-03); ColdChain stock is overstated by ₹34.00 L after Feb spoilage (EX-03); Surya Mills consignment yarn (₹29.50 L) in Bin 07 is wrongly included in closing inventory (EX-03/EX-04).',
        modelCriteria:
          'Ind AS 115 requires control transfer before recognising revenue; Ind AS 2 and SA 501 exclude consignor-owned goods and require write-down of damaged external stock to NRV.',
        modelEffect:
          'Revenue & Receivables (₹46.00 L) and Inventories (₹63.50 L) are overstated by ₹109.50 Lakhs combined.',
      },
      {
        id: 'find-b-rpt-claim',
        title: 'Finding 2 — Undisclosed RPT Credit Loss & Repudiated Insurance Claim',
        prompt:
          'Record Condition, Criteria, and Effect for Sri Balaji advance impairment, omitted Note 31 disclosure, and Fire Claim repudiation.',
        modelCondition:
          'Sri Balaji (28% held by MD’s spouse per EX-05 MCA filing) is missing from management’s EX-04 RPT list with ₹48.00 L unprovided shortfall on an ₹84.00 L >210-day advance (EX-02); ₹26.00 L Fire Claim (EX-01) was formally repudiated on 10 Apr 2026 due to pre-existing policy lapse (EX-05).',
        modelCriteria:
          'SA 550 / Ind AS 24 / Sec 188 require full related-party identification & disclosure; Ind AS 109 requires expected credit loss provisioning; Ind AS 10 / SA 560 require adjusting for claim repudiation confirming non-existence at 31 March.',
        modelEffect:
          'Combined uncorrected misstatements total ₹183.50 Lakhs across four financial statement heads (>2.2x materiality), requiring an Adverse Opinion under SA 705 (with Deccan Commercial Bank covenants 2.10x/1.35x compliant so no MURGC section).',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-b-inv',
      stage: 'risk-materiality',
      title: 'Inventory Ownership & Third-Party Storage Verification',
      context:
        'Physical stock sheets inside Coimbatore Mill (Bin 14 & Bin 22) match book quantities cleanly, while ColdChain external warehouse and Bin 07 raise cross-document anomalies across EX-03 and EX-04.',
      prompt: 'Which inventory adjustment conclusion is substantiated by EX-01, EX-03, and EX-04?',
      options: [
        {
          id: 'opt-cold-bin07',
          text: 'Reduce Inventory by ₹63.50 L (₹34.00 L ColdChain NRV write-down per direct custodian confirmation + ₹29.50 L Surya Mills Bin 07 consignment exclusion per contract); leave Bin 14 and Bin 22 unadjusted as counts and QA certificates are clean.',
        },
        {
          id: 'opt-bin07-footnote',
          text: 'Keep Surya Mills Bin 07 (₹29.50 L) inside closing stock with a footnote explaining custody, and rely on management’s ₹52.00 L internal ColdChain valuation.',
        },
        {
          id: 'opt-bin14-cutoff',
          text: 'Write down Bin 14 and Bin 22 by ₹43.10 L while retaining ColdChain ₹52.00 L because third-party godown confirmations take effect only in FY 2026–27.',
        },
        {
          id: 'opt-all-clean',
          text: 'Accept total Closing Stock of ₹1,390.00 L without adjustment since total physical quantities across all bins were counted on 31 March.',
        },
      ],
      correctOptionId: 'opt-cold-bin07',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      weight: 1,
      standardReference: 'SA 501 · Ind AS 2 · SA 505',
      debriefExplanation:
        'Physical counts on Bin 14 & Bin 22 were 100% clean here, whereas EX-03 external custodian confirmation revealed a ₹34.00 L spoilage loss at ColdChain and EX-04 proved Bin 07 (₹29.50 L) belongs to Surya Mills under consignment terms.',
    },
    {
      id: 'dec-b-opinion',
      stage: 'confrontation',
      title: 'Opinion Selection & Going Concern Verification',
      context:
        'Management declines to adjust the ₹183.50 Lakhs misstatements (Madurai ₹46.00 L, Inventory ₹63.50 L, Sri Balaji ₹48.00 L, Fire Claim ₹26.00 L) and asks whether Deccan Commercial Bank ratios require a Going Concern modification or Emphasis of Matter.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer',
          statement:
            'Look at our debt ratios in EX-01: we passed every Deccan Commercial Bank covenant comfortably. Since cash flow is healthy, can you give an Unmodified Opinion or at most a Qualified Opinion with an Emphasis of Matter?',
        },
        {
          speaker: 'Engagement Partner Meera Deshmukh',
          role: 'EQCR Reviewer',
          statement:
            'Verify whether SA 570 Going Concern is triggered by EX-01/EX-04, and decide the exact SA 705 opinion required for ₹183.50 Lakhs uncorrected misstatements.',
        },
      ],
      prompt: 'What is the correct audit reporting structure under SA 705, SA 570, and SA 706?',
      options: [
        {
          id: 'opt-adverse-no-gc',
          text: 'Issue an Adverse Opinion under SA 705 (₹183.50 L / 229% of materiality across four areas is material and pervasive); DO NOT add a Going Concern MURGC section or EoM because D/E (2.10x) and CR (1.35x) satisfy Deccan Commercial Bank covenants cleanly.',
        },
        {
          id: 'opt-adverse-murgc',
          text: 'Issue an Adverse Opinion under SA 705 AND add a separate "Material Uncertainty Related to Going Concern" section plus an Emphasis of Matter citing the 2.10x Debt-Equity ratio.',
        },
        {
          id: 'opt-unmod-eom',
          text: 'Issue an Unmodified Opinion with an Emphasis of Matter highlighting the Madurai bill-and-hold and Surya Mills consignment arrangements.',
        },
        {
          id: 'opt-disclaimer',
          text: 'Issue a Disclaimer of Opinion under SA 705 because management refused to adjust Sri Balaji’s overdue balance.',
        },
      ],
      correctOptionId: 'opt-adverse-no-gc',
      relevantExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 705 · SA 570 · SA 706 · SA 450',
      debriefExplanation:
        'Recomputing covenants from EX-01 shows D/E = 2.10x (≤ 2.50x) and CR = 1.35x (≥ 1.10x) — Deccan Commercial Bank covenants are fully satisfied, so no Going Concern Material Uncertainty section (which is never an EoM anyway) is needed. However, ₹183.50 Lakhs uncorrected misstatements (229% of ₹80.00 L materiality) across Revenue, Inventory, RPT Advances, and Claims are pervasive -> Adverse Opinion under SA 705.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-desk-b-memo',
      title: 'End-of-Engagement Partner Memorandum (Kaveri Spinning — Batch KSW-26-II)',
      prompt:
        'Draft the final End-of-Engagement Partner Memorandum for Engagement Partner Meera Deshmukh (EQCR) and Partner Engagement Partner Ravi Sharma summarising: (1) SA 320 materiality & verified clean items, (2) Quantified adjustment bridge across the four misstated areas (₹183.50 L), (3) Deccan Commercial Bank covenant compliance analysis confirming Going Concern status, and (4) Recommended SA 705 Opinion & SA 580 governance steps.',
      guidanceNote:
        'Cite exact EX-01..EX-05 figures, explicitly note verified clean balances, and substantiate why SA 705 Adverse applies without a Going Concern MURGC section.',
      recommendedWords: '220–320 words',
      modelAnswer: [
        'TO: Engagement Partner Ravi Sharma (Engagement Partner) & Engagement Partner Meera Deshmukh (EQCR) | DATE: 15 May 2026 | RE: Kaveri Spinning & Weaves Ltd. — Close-Out Memo (FY 2025–26)',
        '1. Materiality & Verified Clean Cycles: Based on Draft PBT of ₹1,600.00 Lakhs (EX-01), Overall Materiality is ₹80.00 Lakhs (5%) and Performance Materiality is ₹60.00 Lakhs (SA 320). Cross-document checks cleared Gupta Textiles (₹24.00 L; positive reply + 02 Apr NEFT + gate exit), Deccan Looms (₹38.00 L; 05 Apr RTGS), Bin 14 & Bin 22 physical counts/QA, and Sundar Yarns (₹360.00 L land & 9.5% arm’s-length loan).',
        '2. Uncorrected Misstatement Bridge (₹183.50 Lakhs): Management declined to adjust four verified exceptions: (a) ₹46.00 L bill-and-hold cut-off error on Madurai Spinning INV-3119 remaining in mill sheds pending April QC approval (EX-02 & EX-03; Ind AS 115), (b) ₹63.50 L inventory overstatement comprising ₹34.00 L ColdChain spoilage loss per external confirmation (₹52.00 L vs ₹18.00 L sound stock) and ₹29.50 L Surya Mills Bin 07 consignment stock erroneously capitalised (EX-03 & EX-04; SA 501 / Ind AS 2), (c) ₹48.00 L unprovided impairment on ₹84.00 L overdue advance to undisclosed related party Sri Balaji Distributors (28% held by MD’s spouse per EX-05 MCA filing vs ₹36.00 L collateral; SA 550 / Ind AS 24 / Sec 188 / Ind AS 109), and (d) ₹26.00 L Fire Claim receivable repudiated on 10 Apr 2026 due to pre-existing policy lapse (EX-01 & EX-05; Ind AS 10 / SA 560).',
        '3. Going Concern & Opinion Recommendation: Total Debt/Equity is 2.10x (₹7,140 L / ₹3,400 L ≤ 2.50x) and Current Ratio is 1.35x (₹4,590 L / ₹3,400 L ≥ 1.10x), satisfying all Deccan Commercial Bank covenants cleanly — therefore no SA 570 Material Uncertainty Related to Going Concern section (which would never be an Emphasis of Matter) is required. Given ₹183.50 Lakhs (229.4% of materiality) pervasive uncorrected misstatements across four core cycles, we recommend an Adverse Opinion under SA 705 placed first, escalation of the omitted RPT to the Audit Committee (Sec 177), and signed SA 580 written representations dated 15 May 2026.',
      ],
      keyTerms: [
        { term: '80.00', aliases: ['80 lakh', '80l', '₹80'] },
        { term: '183.50', aliases: ['183.5', '₹183.50'] },
        { term: '46.00', aliases: ['madurai', 'inv-3119', 'bill-and-hold'] },
        { term: '63.50', aliases: ['34.00', '29.50', 'coldchain', 'bin 07'] },
        { term: '48.00', aliases: ['sri balaji', '84.00', '36.00'] },
        { term: '26.00', aliases: ['insurance', 'repudiated'] },
        { term: '2.10', aliases: ['1.35', 'compliant', 'no going concern'] },
        { term: 'adverse opinion', aliases: ['sa 705', 'adverse'] },
      ],
      rubric: [
        {
          id: 'rub-b-1',
          criterion: 'SA 320 Materiality & Verified Clean Cycles Distinguished',
          detail: 'States 5% PBT Materiality = ₹80.00 L and notes Gupta (₹24.00 L), Deccan (₹38.00 L), Bin 14/22 & Sundar Yarns cleared.',
          maxPoints: 5,
        },
        {
          id: 'rub-b-2',
          criterion: 'Exact ₹183.50 Lakhs Misstatement Bridge Across 4 Cycles',
          detail: 'Quantifies Madurai ₹46.00 L + Inventory ₹63.50 L (34.00 + 29.50) + Sri Balaji RPT ₹48.00 L + Fire Claim ₹26.00 L.',
          maxPoints: 8,
        },
        {
          id: 'rub-b-3',
          criterion: 'Deccan Commercial Bank Covenant Compliance Check & Going Concern Conclusion',
          detail: 'Computes D/E 2.10x & CR 1.35x showing full compliance so no SA 570 MURGC section applies (and distinguishes MURGC from EoM).',
          maxPoints: 6,
        },
        {
          id: 'rub-b-4',
          criterion: 'SA 705 Adverse Opinion & RPT / SA 580 Governance Steps',
          detail: 'Recommends Adverse Opinion placed first (>229% OM), Audit Committee reporting on Sri Balaji RPT, and May 15 written representations.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1: 'Organise the memo into Materiality & Cleared Cycles, ₹183.50 L Adjustment Bridge, Covenant Compliance Check, and Adverse Opinion Recommendation.',
        level2: 'Verify your arithmetic: 46.00 + 63.50 + 48.00 + 26.00 = ₹183.50 Lakhs against ₹80.00 Lakhs materiality.',
        level3: 'Confirm Deccan Commercial Bank covenants pass cleanly (no SA 570 MURGC) while pervasive ₹183.50 L misstatements still require an Adverse Opinion under SA 705.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'iss-b-1',
      title: 'Bill-and-Hold Revenue Cut-Off — Madurai Spinning INV-3119 (₹46.00 L)',
      summary:
        'EX-02 shows confirmation non-response and zero April payment, while EX-03 Gate Log and buyer email prove INV-3119 remained in Kaveri’s mill shed awaiting April lab acceptance under Ind AS 115. Contrasts with Gupta Textiles INV-2847 (₹24.00 L), which cleared via signed reply, gate exit, and 02 Apr NEFT.',
      provingExhibitIds: ['ex-02', 'ex-03'],
      standardReference: 'Ind AS 115 · SA 505 · SA 500',
      detectionSampleIds: ['smp-b-madurai'],
    },
    {
      id: 'iss-b-2',
      title: 'External Warehouse Spoilage & Third-Party Consignment Inclusion (₹63.50 L)',
      summary:
        'While Bin 14 and Bin 22 matched book cleanly, EX-03 ColdChain third-party confirmation exposed ₹34.00 L of ruined/auctioned yarn (₹52.00 L vs ₹18.00 L sound stock) and EX-03 + EX-04 Surya Mills Consignment Deed proved ₹29.50 L in Bin 07 is consignor-owned.',
      provingExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      standardReference: 'SA 501 · Ind AS 2 · SA 505',
      detectionCalculationIds: ['calc-desk-b-inv'],
      detectionDecisionIds: ['dec-b-inv'],
      detectionSampleIds: ['smp-b-cold-consign'],
    },
    {
      id: 'iss-b-3',
      title: 'Undisclosed Related Party & Doubtful Advance — Sri Balaji Distributors (₹48.00 L)',
      summary:
        'Comparing management’s EX-04 RPT list with EX-05 MCA registry reveals MD’s spouse owns 28% of Sri Balaji, and matching against EX-02 >210-day ageing shows ₹48.00 L unprovided shortfall above ₹36.00 L salvage security (while Sundar Yarns cleared cleanly).',
      provingExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      standardReference: 'SA 550 · Ind AS 24 · Ind AS 109 · Companies Act, 2013 Sec 188',
      detectionCalculationIds: ['calc-desk-b-agg'],
      detectionSampleIds: ['smp-b-balaji'],
    },
    {
      id: 'iss-b-4',
      title: 'Repudiated Fire Insurance Claim (₹26.00 L Adjusting Event) & Compliant Going Concern',
      summary:
        'EX-05 insurer notice (10 Apr 2026) repudiating the ₹26.00 L claim in EX-01 due to 18 Mar policy lapse is an Ind AS 10 adjusting write-off (while Deccan ₹38.00 L cleared cleanly). Simultaneously, EX-01 + EX-04 ratios show D/E 2.10x and CR 1.35x complying with Deccan Commercial Bank covenants — so Adverse Opinion (SA 705) applies with NO Going Concern MURGC section.',
      provingExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
      standardReference: 'Ind AS 10 · SA 560 · SA 570 · SA 705',
      detectionCalculationIds: ['calc-desk-b-de'],
      detectionDecisionIds: ['dec-b-opinion'],
      detectionSampleIds: ['smp-b-claim'],
    },
  ],

  followUpQuestions: SHARED_FOLLOW_UPS,
};

export const AUDIT_DESK_VARIANTS: readonly [InterCaseDefinition, InterCaseDefinition] = [
  VARIANT_A,
  VARIANT_B,
];

export function getAuditDeskVariant(index: AuditDeskVariantIndex): InterCaseDefinition {
  return AUDIT_DESK_VARIANTS[index];
}

function readVariantMap(): Record<string, AuditDeskVariantIndex> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(AUDIT_DESK_SLOT_VARIANTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: Record<string, AuditDeskVariantIndex> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (v === 0 || v === 1) clean[k] = v;
    }
    return clean;
  } catch {
    return {};
  }
}

function writeVariantMap(map: Record<string, AuditDeskVariantIndex>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AUDIT_DESK_SLOT_VARIANTS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export function resolveAuditDeskVariantForSlot(slotKey: string): AuditDeskVariantIndex {
  const map = readVariantMap();
  const existing = map[slotKey];
  if (existing === 0 || existing === 1) {
    return existing;
  }
  map[slotKey] = 0;
  writeVariantMap(map);
  return 0;
}

export function advanceAuditDeskPlaythroughVariant(slotKey: string): AuditDeskVariantIndex {
  if (typeof window === 'undefined') return 0;
  let nextIdx: AuditDeskVariantIndex = 0;
  try {
    const rawCount = window.localStorage.getItem(AUDIT_DESK_PLAY_COUNT_KEY);
    if (rawCount === null) {
      // Very first start on a clean browser gets Edition I (0); second play-through gets Edition II (1)
      window.localStorage.setItem(AUDIT_DESK_PLAY_COUNT_KEY, '0');
      nextIdx = 0;
    } else {
      const parsed = Number.parseInt(rawCount, 10);
      const nextCount = Number.isFinite(parsed) ? parsed + 1 : 1;
      window.localStorage.setItem(AUDIT_DESK_PLAY_COUNT_KEY, String(nextCount));
      nextIdx = (nextCount % 2) as AuditDeskVariantIndex;
    }
  } catch {
    nextIdx = 0;
  }
  const map = readVariantMap();
  map[slotKey] = nextIdx;
  writeVariantMap(map);
  return nextIdx;
}
