import type { InterCaseDefinition } from './types';

export const SPECIALIZED_STOCK_EXTENSION: InterCaseDefinition = {
  id: 'fieldwork-stock',
  clientId: 'fw-stock',
  caseCode: 'INT-STK-10',
  mode: 'inter',
  title: 'Ganga Agro-Foods Ltd. — Stock Count, Cut-Off & Valuation Desk',
  subtitle:
    'CA Inter Paper 5 · SA 501 Physical Inventory · Count Sheets, Despatch/Receipt Notes, NRV Data & Stock Qualification Memorandum',
  auditType: 'Karnal Grain Mill & Cold Storage Year-End Inventory Audit (FY 2025–26)',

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
    conceptRefresher: {
      title: 'Inventory Audit Refresher — SA 501 Existence/Ownership, Cut-Off & AS 2 / Ind AS 2',
      penaltyPoints: 3,
      summary:
        'Core CA Intermediate Paper 5 rules for physical count observation, two-directional testing, third-party custody, cut-off boundaries, and lower-of-cost-or-NRV valuation.',
      keyPoints: [
        'Directional Testing (SA 501): Sheet-to-floor tests Existence (catching phantom/shrunk book balances); floor-to-sheet tests Completeness (ensuring physical stock is not omitted from count sheets).',
        'Ownership & Third-Party Stock (SA 501 / AS 2 / Ind AS 2): Physical custody does not confer ownership — goods held on consignment belong to the consignor. Conversely, material inventory held at external warehouses requires direct third-party confirmation or alternative physical/port verification (never an internal email).',
        'Cut-Off Boundaries (SA 330 / AS 9 / Ind AS 115): Match 31 March inward receipts (GRNs) and outward dispatches (Gate Passes / Bills of Lading) against March vs. April day books so neither purchases nor sales fall into the wrong period.',
        'Cost & NRV Valuation (AS 2 / Ind AS 2): Damaged/obsolete stock must be written down to Net Realisable Value, and fixed factory overheads must be allocated on normal capacity — abnormal idle-plant depreciation cannot be capitalised into inventory.',
      ],
      references: [
        'SA 501 — Audit Evidence: Specific Considerations for Selected Items (Inventory)',
        'SA 500 — Audit Evidence & SA 505 — External Confirmations',
        'SA 330 — Auditor’s Responses to Assessed Risks (Cut-off Procedures)',
        'SA 450 — Evaluation of Misstatements & SA 705 — Modifications to the Opinion',
        'SA 706 — Emphasis of Matter Paragraphs (cannot substitute for a modified opinion)',
        'AS 2 / Ind AS 2 — Valuation of Inventories & AS 9 / Ind AS 115 — Revenue Recognition',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Review EX-01 through EX-05 alongside the 10-lot working papers, comparing physical count sheets (EX-02) with gate receipts/despatches (EX-03) and NRV lab quotes (EX-04).',
        level2:
          'Separate the five inventory audit exhibits (EX-01..EX-05) from routine boiler inspection and fumigation records (EX-06 and EX-07).',
        level3:
          'Flag EX-01 through EX-05 as key audit evidence. Leave EX-06 and EX-07 unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Planning Materiality as 5% of Draft PBT in EX-01, and assess the reporting effect of the Mundra Port warehouse deadlock.',
        level2:
          'Draft PBT is ₹300.00 Lakhs; Mundra Port stock (₹31.00 L) exceeds materiality and lacks third-party confirmation.',
        level3:
          '5% OM = ₹15.00 Lakhs. An unresolved material scope limitation requires a Qualified Opinion under SA 705 (never an Emphasis of Matter under SA 706).',
      },
      testing: {
        level1:
          'Quantify three areas cleanly: (1) confirmed closing stock overstatements (shrinkage, consignment, NRV, idle overhead), (2) Godown G-02 count vs. inward receipt log reconciliation, and (3) total PBT impact.',
        level2:
          'Confirmed stock write-downs = ₹8.40L + ₹28.50L + ₹12.40L + ₹9.80L. On Godown G-02, compare physical Lot SM-26-B (200 qtls) in EX-02 against GRN/26/0881 booking date in EX-03.',
        level3:
          'Enter ₹59.10 Lakhs (Stock Overstatements), ₹10.00 Lakhs (Godown G-02 hidden shortage exposed by ₹10.00L omitted purchase), and ₹103.90 Lakhs (Total PBT reduction including ₹34.80L export cut-off).',
      },
      confrontation: {
        level1:
          'Hold firm against management requests to treat consignment goods with a footnote or resolve the Mundra warehouse gap using internal emails.',
        level2:
          'Footnote disclosures cannot cure balance-sheet recognition errors, and SA 706 forbids replacing a qualified scope limitation with an Emphasis of Matter paragraph.',
        level3:
          'Require formal reversal of consignment stock (₹28.50L), adjustment of all cut-off/NRV/shrinkage misstatements, and direct confirmation or SA 705 qualification for Mundra Port (₹31.00L).',
      },
      'written-report': {
        level1:
          'Structure your Stock Reconciliation & Qualification Note into: (1) Book-to-Adjusted Stock Bridge, (2) Cut-Off & Ownership Findings, (3) PBT Impact Summary, and (4) SA 705 Qualification Drafting Note.',
        level2:
          'Reconcile Draft Stock ₹300.00L less ₹59.10L confirmed reductions = ₹240.90L (noting INV-04 ₹27.10L stays in stock while ₹34.80L sale reverses, and INV-09 +₹10.00L purchase accrual offsets −₹10.00L physical shortage).',
        level3:
          'Quantify ₹103.90L PBT reduction (Adjusted PBT ₹196.10L) and draft the Qualified Opinion ("Except for...") basis for the unconfirmed ₹31.00L Mundra warehouse stock and any unadjusted factual misstatements.',
      },
    },
  },

  briefing: {
    clientName: 'Ganga Agro-Foods Ltd. (Karnal Grain Mill & Cold Storage)',
    entityProfile:
      'Basmati paddy milling, edible oil bottling & agri-commodity trading · FY 2025–26 Revenue ₹4,200.00 Lakhs · Draft PBT ₹300.00 Lakhs',
    roleTitle: 'Audit Senior — Physical Inventory Observation & Valuation Lead',
    reportingPeriod: 'Year Ended 31 March 2026 (Stock Count & Cut-Off Working File)',
    applicableStandards: [
      'SA 501 — Audit Evidence (Inventory Observation & Third-Party Custody)',
      'SA 500 — Audit Evidence & SA 505 — External Confirmations',
      'SA 330 — Substantive & Cut-Off Procedures',
      'SA 450 — Misstatements & SA 705 / SA 706 — Reporting & Modifications',
      'AS 2 / Ind AS 2 — Inventories & AS 9 / Ind AS 115 — Revenue Cut-Off',
    ],
    background: [
      'You led the 31 March 2026 physical inventory count at Ganga Agro-Foods Ltd.’s Karnal mill, silos, cold rooms, and packing stores. Management’s Draft Closing Stock Schedule totals ₹300.00 Lakhs across 10 sampled inventory lots (INV-01 through INV-10) plus clean mill stocks.',
      'Your binder contains physical count sheets (EX-02), factory gate despatch and inward GRN cut-off registers (EX-03), QA moisture/NRV testing invoices (EX-04), and custody/overhead schedules (EX-05), alongside routine factory boiler and pest-control compliance records (EX-06 and EX-07).',
      'Reconcile every figure across the perpetual ledger, physical count sheets, and April/March cut-off logs before drafting your Stock Reconciliation & Qualification Note for Engagement Partner Engagement Partner Meera Kulkarni.',
    ],
    objectives: [
      'Separate material inventory audit evidence (EX-01..EX-05) from routine factory operational compliance logs (EX-06..EX-07).',
      'Compute Planning Materiality (5% of Draft PBT = ₹15.00 Lakhs) and test all 10 sampled lots on the Verification Desk within the 8.0-hour budget.',
      'Cross-verify physical count tags, inward/outward gate passes, and April purchase/sales day books across independent documents.',
      'Prepare a complete Stock Reconciliation & Qualification Note quantifying closing stock adjustments, PBT impact, and SA 705 opinion wording.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Revenue & PBT',
        value: '₹4,200.00 L · ₹300.00 L',
        sublabel: '5% OM = ₹15.00 L · PM = ₹11.00 L',
      },
      {
        label: 'Draft Closing Inventory',
        value: '₹300.00 Lakhs (31 Mar 2026)',
        sublabel: '10 Sampled Lots (₹230.90 L) + Clean Balance ₹69.10 L',
      },
      {
        label: 'Cut-Off Window',
        value: '28 Mar – 06 Apr 2026',
        sublabel: 'Inward GRNs, Export Gate Passes & April Sales',
      },
      {
        label: 'Off-Site Custody Exposure',
        value: '₹31.00 Lakhs (Mundra SEZ)',
        sublabel: '207% of Overall Materiality',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Kulkarni: "Physical stock observation is never just counting bags — reconcile ownership, moisture damage, idle overhead, and March/April gate cut-off logs before clearing any godown."',
  },

  exhibits: [
    {
      id: 'stk-ex-01',
      code: 'EX-01',
      title: 'Closing Inventory Valuation Summary & Draft Financial Baseline (31 Mar 2026)',
      category: 'Financial Statements & Stock Ledger',
      date: '05 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles Ganga Agro-Foods’ ₹300.00 Lakhs Closing Inventory across all 10 sampled lots (INV-01..INV-10 = ₹230.90 L) and clean routine mill stocks (₹69.10 L), and establishes Draft PBT = ₹300.00 Lakhs (5% OM = ₹15.00 L).',
      summary:
        'Complete SKU/Lot carrying-value schedule from the Warehouse Management System (WMS) reconciled to Trial Balance Closing Stock (₹300.00 Lakhs).',
      unitNote: 'Amounts in ₹ Lakhs. Draft FY 2025–26 Revenue = ₹4,200.00 L; Draft PBT = ₹300.00 L.',
      columns: [
        { key: 'lot', label: 'SKU / Sample Lot', type: 'text', filterable: true },
        { key: 'location', label: 'Location / Custody', type: 'text' },
        { key: 'bookQty', label: 'Perpetual Book Qty', type: 'text' },
        { key: 'bookVal', label: 'Book Value (₹ L)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          lot: 'INV-01 · 1121 Basmati Paddy',
          location: 'Silo B-04 (Karnal)',
          bookQty: '1,050 qtls @ ₹4,000',
          bookVal: 42.0,
        },
        {
          lot: 'INV-02 · Organic Lentils (KCF-LOT-26)',
          location: 'Bay C-11 (Karnal)',
          bookQty: '380 qtls @ ₹7,500',
          bookVal: 28.5,
        },
        {
          lot: 'INV-03 · Refined Mustard Oil',
          location: 'Bay A-02 (Karnal)',
          bookQty: '480 drums @ ₹4,000',
          bookVal: 19.2,
        },
        {
          lot: 'INV-04 · Export Rice (MSCU-884120)',
          location: 'Karnal Loading Yard',
          bookQty: '542 qtls @ ₹5,000 (Sale billed ₹34.80L)',
          bookVal: 27.1,
        },
        {
          lot: 'INV-05 · Wheat Flour Batch WF-NOV-19',
          location: 'Cold Room 3',
          bookQty: '550 qtls @ ₹3,000',
          bookVal: 16.5,
        },
        {
          lot: 'INV-06 · Parboiled Rice (Off-Site)',
          location: 'Apex Port Logistics, Mundra',
          bookQty: '620 MT @ ₹5,000/MT',
          bookVal: 31.0,
        },
        {
          lot: 'INV-07 · Empty PP Packaging Bags',
          location: 'Packing Store',
          bookQty: '45,000 bags @ ₹12',
          bookVal: 5.4,
        },
        {
          lot: 'INV-08 · Mill Unit 2 Finished Goods Pool',
          location: 'Bay B-08 (Includes ₹9.80L Unit 2 dep.)',
          bookQty: '448 qtls absorbed cost',
          bookVal: 22.4,
        },
        {
          lot: 'INV-09 · Sona Masoori Aged Rice',
          location: 'Godown G-02 (Karnal)',
          bookQty: '600 qtls @ ₹5,000',
          bookVal: 30.0,
        },
        {
          lot: 'INV-10 · Rice Bran & Clean Husk',
          location: 'By-Product Shed 2',
          bookQty: '1,100 qtls @ ₹800 NRV',
          bookVal: 8.8,
        },
        {
          lot: 'Routine Verified Mill & Bagged Lots',
          location: 'Bays D-01 to D-09 (Clean)',
          bookQty: 'Verified against test counts',
          bookVal: 69.1,
        },
      ],
      footnote:
        'Total Draft Closing Inventory = ₹300.00 Lakhs (Sampled ₹230.90 L + Clean Balance ₹69.10 L). Inspect EX-02..EX-05 to verify quantities, ownership, cut-off, and NRV.',
    },
    {
      id: 'stk-ex-02',
      code: 'EX-02',
      title: 'Auditor Physical Count Sheets, Silo Survey & Floor Bin Tags (31 Mar 2026)',
      category: 'SA 501 Count Observation',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Records verified physical quantities: Silo B-04 holds 840 qtls (-210 qtls vs 1,050 book = ₹8.40L loss), Container MSCU-884120 sits in yard, Cold Room 3 flour is damp/caked, and Godown G-02 physical count of 600 qtls comprises 400 qtls old Lot SM-26-A + 200 qtls fresh Lot SM-26-B (GRN/26/0881).',
      summary:
        'Floor-to-sheet and sheet-to-floor physical count observations recorded jointly with warehouse storekeepers on 31 March 2026.',
      unitNote: 'Physical quantities measured by volumetric silo survey, truck weighbridge, and stack tag checks.',
      columns: [
        { key: 'sheetRef', label: 'Count Sheet Ref', type: 'text', filterable: true },
        { key: 'item', label: 'Inventory Lot', type: 'text' },
        { key: 'physicalQty', label: 'Counted Physical Qty', type: 'text' },
        { key: 'observation', label: 'Audit Observation & Tag Details', type: 'text' },
      ],
      rows: [
        {
          sheetRef: 'CS-26-B04',
          item: 'INV-01 · 1121 Basmati Paddy',
          physicalQty: '840 Quintals',
          observation: 'Dip-stick & calibration chart confirms 840 qtls (Book: 1,050 qtls). Storekeeper notes quarterly moisture shrinkage adjustments skipped since Oct 2025.',
        },
        {
          sheetRef: 'CS-26-C11',
          item: 'INV-02 · Organic Lentils',
          physicalQty: '380 Quintals',
          observation: '380 qtls physically stacked in Bay C-11 bearing green tags marked "KCF-LOT-26 / Consignor: Kisan Co-op Federation".',
        },
        {
          sheetRef: 'CS-26-A02',
          item: 'INV-03 · Mustard Oil & INV-07 Bags',
          physicalQty: '480 Drums / 45,000 Bags',
          observation: 'Exact 100% count match. Seals intact; expiry Sep 2027; dry packaging store.',
        },
        {
          sheetRef: 'CS-26-YD1',
          item: 'INV-04 · Export Rice MSCU-884120',
          physicalQty: '542 Quintals (Container Sealed)',
          observation: 'Container MSCU-884120 physically parked inside Karnal West Loading Bay at 18:00 IST on 31-Mar-2026.',
        },
        {
          sheetRef: 'CS-26-CR3',
          item: 'INV-05 · Wheat Flour WF-NOV-19',
          physicalQty: '550 Quintals',
          observation: 'Physical sacks visibly water-stained and hard-caked near roof leak; sample sent to QA Lab.',
        },
        {
          sheetRef: 'CS-26-G02',
          item: 'INV-09 · Sona Masoori Godown G-02',
          physicalQty: '600 Quintals',
          observation: 'Stack breakdown on floor: Pallets 1–8 hold 400 qtls (Lot SM-26-A, milled Feb 2026) and Pallets 9–12 hold 200 qtls (Lot SM-26-B, stitched bags bearing inward tag GRN/26/0881 stacked morning of 31-Mar-2026).',
        },
        {
          sheetRef: 'CS-26-BY2',
          item: 'INV-10 · Rice Bran & Husk',
          physicalQty: '1,100 Quintals',
          observation: 'Volumetric heap survey agrees to 1,100 quintals book stock.',
        },
      ],
    },
    {
      id: 'stk-ex-03',
      code: 'EX-03',
      title: 'Factory Gate Despatch, Inward GRN & Purchase/Sales Cut-Off Register',
      category: 'SA 330 Cut-Off Logs',
      date: '06 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents (1) INV-04 Export Container MSCU-884120 exited Karnal Gate on 02-Apr-2026 (Bill of Lading 06-Apr-2026) despite Invoice EXP/25-26/0991 being booked on 30-Mar-2026 (₹34.80L), and (2) INV-09 GRN/26/0881 (200 qtls, ₹10.00L FOB Destination) entered Karnal gate on 31-Mar-2026 09:30 AM but was recorded in April Purchase Day Book on 02-Apr-2026.',
      summary:
        'Last 4 movements before 31 March 2026 and first 4 movements in April 2026 extracted from Gate Security Log, GRNs, Bills of Lading, and Tally Day Books.',
      unitNote: 'All physical timestamps verified against automated weighbridge slips.',
      columns: [
        { key: 'gateRef', label: 'GRN / Gate Pass Ref', type: 'text', filterable: true },
        { key: 'movement', label: 'Direction & Physical Gate Time', type: 'text' },
        { key: 'terms', label: 'Party, Qty & Delivery Terms', type: 'text' },
        { key: 'ledgerPost', label: 'Ledger Day-Book Posting', type: 'text' },
      ],
      rows: [
        {
          gateRef: 'GRN/26/0879',
          movement: 'INWARD · 30-Mar-2026 (14:15 IST)',
          terms: 'Haryana Grain Co. · 300 qtls Basmati (Clean Lot D-04) · ₹12.00L · FOB Destination',
          ledgerPost: 'Purchase Day Book 30-Mar-2026 (PUR-26-3910) & included in physical count',
        },
        {
          gateRef: 'OUT/26/1140',
          movement: 'OUTWARD · 30-Mar-2026 (17:40 IST)',
          terms: 'Delhi Wholesale Traders · 180 qtls Mustard Oil · ₹8.37L · Ex-Mill',
          ledgerPost: 'Sales Register 30-Mar-2026 (INV-26-1884); excluded from 31-Mar stock',
        },
        {
          gateRef: 'GRN/26/0881',
          movement: 'INWARD · 31-Mar-2026 (09:30 IST)',
          terms: 'Karnal Mandi Traders · 200 qtls Sona Masoori (Lot SM-26-B) · ₹10.00L (@ ₹5,000/qtl) · FOB Destination',
          ledgerPost: 'Supplier Inv #KMT/26/412 booked in April Purchase Day Book on 02-Apr-2026 (PUR-26-0008)',
        },
        {
          gateRef: 'OUT/26/1202 (EXP/25-26/0991)',
          movement: 'OUTWARD · 02-Apr-2026 (06:20 IST)',
          terms: 'Gulf Foods LLC · 542 qtls Export Rice (Container MSCU-884120) · ₹34.80L sale (Cost ₹27.10L) · CIF Dubai (BL 06-Apr-2026)',
          ledgerPost: 'Sales Invoice EXP/25-26/0991 booked in FY 2025–26 Revenue on 30-Mar-2026 AND lot kept in closing stock',
        },
        {
          gateRef: 'GRN/26-27/0004',
          movement: 'INWARD · 03-Apr-2026 (11:10 IST)',
          terms: 'Ambala Agro · 250 qtls Wheat · ₹7.50L · FOB Destination',
          ledgerPost: 'Properly booked in April Purchase Day Book (03-Apr-2026) and excluded from 31-Mar count',
        },
      ],
    },
    {
      id: 'stk-ex-04',
      code: 'EX-04',
      title: 'NRV Testing Packet — Post-Year-End Sales Invoices, QA Lab & Salvage Quotes',
      category: 'AS 2 / Ind AS 2 Valuation',
      date: '05 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves INV-05 water-damaged wheat flour carrying value (₹16.50 L) exceeds cattle-feed salvage NRV (₹4.10 L) by ₹12.40 Lakhs, while confirming INV-03 Mustard Oil (NRV ₹4,530 > cost ₹4,000) and INV-10 Rice Bran (NRV ₹815 > cost ₹800) require no write-down.',
      summary:
        'Quality Assurance test results, cattle-feed buyer salvage offer, and April 2026 realised selling prices net of freight.',
      unitNote: 'NRV = Estimated Selling Price less estimated costs necessary to make the sale.',
      columns: [
        { key: 'lot', label: 'Lot / SKU', type: 'text', filterable: true },
        { key: 'cost', label: 'Carrying Cost (₹)', type: 'text' },
        { key: 'nrvData', label: 'Subsequent Invoice / Salvage Quote', type: 'text' },
        { key: 'nrvNet', label: 'Net Realisable Value (NRV)', type: 'text' },
      ],
      rows: [
        {
          lot: 'INV-03 · Refined Mustard Oil',
          cost: '₹4,000 / drum (₹19.20 L total)',
          nrvData: 'Apr 05 Invoice #INV-26-0042 sold 120 drums @ ₹4,650/drum less ₹120/drum freight',
          nrvNet: '₹4,530 / drum (> Cost ₹4,000 — No write-down)',
        },
        {
          lot: 'INV-05 · Wheat Flour WF-NOV-19',
          cost: '₹3,000 / qtl (₹16.50 L for 550 qtls)',
          nrvData: 'QA Report 28-Mar: Moisture 19.4% fungal clumping, unfit for human consumption. Haryana Cattle Feed Co. lump-sum offer dated 29-Mar-2026',
          nrvNet: '₹4.10 Lakhs total salvage NRV (Write-down required: ₹12.40 Lakhs)',
        },
        {
          lot: 'INV-10 · Rice Bran & Clean Husk',
          cost: '₹800 / qtl (₹8.80 L for 1,100 qtls)',
          nrvData: 'Apr 04 Dispatch to Solvent Extraction plant @ ₹850/qtl gross less ₹35/qtl loading & transport',
          nrvNet: '₹815 / qtl (> Carrying rate ₹800 — Clean)',
        },
      ],
    },
    {
      id: 'stk-ex-05',
      code: 'EX-05',
      title: 'Consignment Storage Contract, Unit 2 Costing Pool & Mundra Custody File',
      category: 'Ownership, Costing & Off-Site Custody',
      date: '03 April 2026',
      kind: 'document',
      isKeyEvidence: true,
      issuer: 'Legal, Costing & Export Logistics Files',
      referenceNo: 'GAFL/INV-CUST/2026',
      evidenceRationale:
        'Substantiates INV-02 third-party consignment exclusion (₹28.50 L), INV-08 abnormal idle depreciation write-down (₹9.80 L), and INV-06 Mundra Port unconfirmed custody risk (₹31.00 L).',
      summary:
        'Kisan Co-op Federation consignment contract, Mill Unit 2 boiler shutdown costing sheet, and Apex Port Logistics correspondence.',
      sections: [
        {
          heading: '1. Kisan Co-op Federation Consignment Agreement (INV-02 · ₹28.50 Lakhs)',
          paragraphs: [
            'Agreement dated 15-Nov-2025 (Clause 4): Legal title and risk of loss over Bay C-11 Organic Lentils (Lot KCF-LOT-26, ₹28.50 Lakhs) remain exclusively with Kisan Co-op Federation until sold to retail buyers. Ganga Agro-Foods Ltd. earns a fixed 3% agency commission only.',
          ],
        },
        {
          heading: '2. Mill Unit 2 Fixed Overhead Absorption Sheet (INV-08 · ₹22.40 Lakhs FG Pool)',
          paragraphs: [
            'Operations Log confirms Mill Unit 2 suffered a major boiler failure and remained completely shut down for 5 months during FY 2025–26 (actual production fell to 6,800 MT against normal capacity of 12,000 MT/yr). Costing Dept. nonetheless absorbed 100% of Unit 2 fixed depreciation (₹9.80 Lakhs) into Bay B-08 closing finished goods.',
          ],
        },
        {
          heading: '3. Apex Port Logistics — Mundra SEZ Stock (INV-06 · ₹31.00 Lakhs)',
          paragraphs: [
            'No audit representative visited Mundra Port on 31-Mar-2026. On 03-Apr-2026, Apex Port Logistics declined to respond to our direct SA 501 / SA 505 balance confirmation request citing unpaid storage arrears. Client Logistics Manager emailed: "I spoke to Mundra supervisor on phone, all 620 MT are fine." No signed warehouse receipt or port-trust customs stock log has been furnished.',
          ],
        },
      ],
    },
    {
      id: 'stk-ex-06',
      code: 'EX-06',
      title: 'Operational Compliance Pack — Boiler Fitness Certificate & Weighbridge Stamps',
      category: 'Mechanical & Calibration Compliance',
      date: '19 February 2026',
      kind: 'document',
      isKeyEvidence: false,
      issuer: 'Chief Inspector of Boilers & Legal Metrology, Haryana',
      referenceNo: 'HR/KNL/MECH-2026',
      evidenceRationale:
        'Routine statutory inspection certificates for the active Mill Unit 1 boiler and plant weighbridge calibration valid through FY 2026–27. Clean operational records irrelevant to year-end stock valuation.',
      summary:
        'Valid statutory fitness certificates for Unit 1 boiler and Legal Metrology stamping of 60-MT electronic weighbridge.',
      sections: [
        {
          heading: 'Mill Unit 1 Boiler Renewal Certificate',
          paragraphs: [
            'Form V Certificate renewed on 19-Feb-2026 following annual hydrostatic test; valid for 12 months.',
          ],
        },
        {
          heading: 'Weighbridge Legal Metrology Verification',
          paragraphs: [
            '60-MT Karnal main-gate electronic weighbridge verified and sealed by Dept. of Legal Metrology, Karnal on 11-Jan-2026 (tolerance ±10 kg); routine calibration fee already settled in Q4.',
          ],
        },
      ],
    },
    {
      id: 'stk-ex-07',
      code: 'EX-07',
      title: 'FSSAI Fumigation Register & Haryana Mandi Fee Payment Receipts',
      category: 'Warehouse Hygiene & Mandi Receipts',
      date: '24 March 2026',
      kind: 'document',
      isKeyEvidence: false,
      issuer: 'Karnal Krishi Upaj Mandi Samiti & Pest Control Agency',
      referenceNo: 'KNL/MND/2025-26',
      evidenceRationale:
        'Routine quarterly warehouse phosphine fumigation log and paid statutory mandi market fee challans properly accounted for in FY 2025–26. Carries no closing inventory error.',
      summary:
        'Scheduled godown fumigation clearance certificates and reconciled Q4 mandi market fee receipts.',
      sections: [
        {
          heading: 'Q4 Godown Fumigation Schedule',
          paragraphs: [
            'All active paddy silos and dry bays underwent scheduled preventive fumigation on 10–12 Mar 2026 under licensed supervision.',
          ],
        },
        {
          heading: 'Haryana Mandi Market Fee Receipts',
          paragraphs: [
            'Mandi fee & HRDF receipts up to 31-Mar-2026 reconcile exactly to paddy arrivals logged in FY 2025–26; zero outstanding statutory arrears.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'stk-calc-1',
      stage: 'risk-materiality',
      title: 'Calculation 1 — Overall Planning Materiality (5% of Draft PBT)',
      prompt:
        'Using EX-01 (Draft Profit Before Tax = ₹300.00 Lakhs), compute Overall Planning Materiality at the 5% benchmark (in ₹ Lakhs).',
      expectedValue: 15.0,
      unitLabel: '₹ Lakhs',
      tolerance: 0.01,
      formatHint: 'Draft PBT × 5%',
      solutionSteps:
        'Draft PBT (EX-01) = ₹300.00 Lakhs. 5% Overall Planning Materiality = 300.00 × 0.05 = ₹15.00 Lakhs (Performance Materiality = ₹11.00 Lakhs).',
      hints: {
        level1: 'Locate Draft PBT in the header/unit note of EX-01.',
        level2: 'Compute 5% of ₹300.00 Lakhs.',
        level3: '300.00 × 0.05 = 15.00 Lakhs.',
      },
    },
    {
      id: 'stk-calc-2',
      stage: 'testing',
      title: 'Calculation 2 — Confirmed Closing Inventory Overstatements (Write-Downs & Exclusions)',
      prompt:
        'Compute the total confirmed reduction required to Draft Closing Inventory (₹300.00 Lakhs) across physical shrinkage (INV-01), third-party consignment exclusion (INV-02), damaged wheat flour NRV write-down (INV-05), and abnormal idle-plant depreciation (INV-08), excluding Mundra scope uncertainty and INV-04 yard inventory (in ₹ Lakhs).',
      expectedValue: 59.1,
      unitLabel: '₹ Lakhs',
      tolerance: 0.05,
      formatHint: 'Shrinkage + Consignment + NRV loss + Idle overhead',
      solutionSteps:
        'INV-01 Silo B-04 shrinkage (210 qtls × ₹4,000 = ₹8.40 L) + INV-02 Kisan Co-op consignment (₹28.50 L) + INV-05 Damaged flour NRV write-down (₹16.50 L − ₹4.10 L = ₹12.40 L) + INV-08 Abnormal idle Unit 2 depreciation (₹9.80 L) = 8.40 + 28.50 + 12.40 + 9.80 = ₹59.10 Lakhs (leaving ₹240.90 Lakhs Adjusted Inventory subject to INV-06 verification).',
      hints: {
        level1: 'Sum the four factual inventory valuation/existence/ownership write-downs across EX-01, EX-02, EX-04, and EX-05.',
        level2: 'INV-01 (₹8.40L) + INV-02 (₹28.50L) + INV-05 (₹16.50L − ₹4.10L = ₹12.40L) + INV-08 (₹9.80L).',
        level3: '8.40 + 28.50 + 12.40 + 9.80 = 59.10 Lakhs.',
      },
    },
    {
      id: 'stk-calc-3',
      stage: 'testing',
      title: 'Calculation 3 — Godown G-02 (INV-09) Count vs. Cut-Off Verification',
      prompt:
        'Cross-check Godown G-02 count sheet CS-26-G02 (EX-02) against GRN/26/0881 in EX-03. Recompute Adjusted Perpetual Book Inventory as at 31 March 2026 (from 600 qtls @ ₹5,000/qtl) and state the absolute rupee book-to-physical discrepancy revealed (in ₹ Lakhs).',
      expectedValue: 10.0,
      unitLabel: '₹ Lakhs',
      tolerance: 0.05,
      formatHint: '|Adjusted Book Stock Value − Physical Count Value|',
      solutionSteps:
        'Perpetual book balance = 600 qtls (₹30.00 L). Unrecorded 31-Mar FOB Destination receipt GRN/26/0881 (physically stacked as Lot SM-26-B) = +200 qtls (₹10.00 L). True adjusted book stock = 600 + 200 = 800 qtls (₹40.00 L) vs. physical count of 600 qtls (₹30.00 L) = 200 qtls (₹10.00 Lakhs) hidden physical shortage offset by the ₹10.00 Lakhs purchase cut-off error.',
      hints: {
        level1: 'Check Lot SM-26-B (GRN/26/0881) in EX-02 and compare its gate receipt date against purchase booking date in EX-03.',
        level2: '200 qtls (₹10.00L) arrived 31-Mar-2026 and sat on the floor inside the 600-qtl physical count, yet wasn’t posted to FY26 Purchases/Book Stock until 02-Apr-2026.',
        level3: 'Adjusted Book (600 + 200 = 800 qtls) minus Physical (600 qtls) = 200 qtls × ₹5,000 = 10.00 Lakhs.',
      },
    },
    {
      id: 'stk-calc-4',
      stage: 'testing',
      title: 'Calculation 4 — Combined FY 2025–26 Profit Before Tax (PBT) Reduction',
      prompt:
        'Compute the total reduction in FY 2025–26 Profit Before Tax if management records: (a) the ₹59.10L confirmed inventory write-downs, (b) the cut-off reversal in INV-04 (retaining ₹27.10L inventory in closing stock), and (c) the complete Godown G-02 cut-off & count reconciliation adjustment in INV-09 (in ₹ Lakhs).',
      expectedValue: 103.9,
      unitLabel: '₹ Lakhs',
      tolerance: 0.05,
      formatHint: 'Confirmed Inventory Write-Downs + Export Revenue Reversal + Unrecorded Purchase/Shortage',
      solutionSteps:
        'Confirmed Inventory write-downs = ₹59.10 L. Reversal of premature Export Sale EXP/25-26/0991 (booked 30-Mar while CIF Dubai gate exit was 02-Apr; goods already sit in closing stock at ₹27.10 L) = ₹34.80 L. INV-09 (Purchases & Trade Payables increase by +₹10.00 L for GRN/26/0881 while closing stock stays at physical ₹30.00 L, raising COGS/shortage loss by ₹10.00 L) = ₹10.00 L. Total PBT reduction = 59.10 + 34.80 + 10.00 = ₹103.90 Lakhs (Adjusted PBT = ₹196.10 Lakhs).',
      hints: {
        level1: 'Combine the inventory write-downs (Calc 2), premature export revenue (EX-03), and Godown G-02 purchase accrual/shortage (Calc 3).',
        level2: '₹59.10 L (stock reductions) + ₹34.80 L (INV-04 export revenue reversal) + ₹10.00 L (INV-09 omitted purchase with physical stock unchanged).',
        level3: '59.10 + 34.80 + 10.00 = 103.90 Lakhs.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Inspect the six inventory test tracks drawn from EX-01..EX-05 and INV-01..INV-10. Select at least 5 tracks to review test outputs and record Condition / Criteria / Effect findings.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'stk-smp-1',
        referenceCode: 'INV-01 & INV-05',
        area: 'Existence Shrinkage & NRV Write-Down',
        description: 'Silo B-04 Paddy Dip-Stick (42.00L) & Cold Room 3 Wheat Flour (16.50L)',
        recordedAmountLabel: '₹58.50 L',
        vouchingResult:
          'Silo B-04 measured 840 qtls vs. 1,050 qtls book (-210 qtls = -₹8.40L). Cold Room 3 flour is damp/caked with QA Lab rejection and cattle-feed salvage offer of ₹4.10L (-₹12.40L NRV write-down).',
        linkedExhibitId: 'stk-ex-04',
        hasException: true,
      },
      {
        id: 'stk-smp-2',
        referenceCode: 'INV-02 & INV-08',
        area: 'Third-Party Consignment & Idle Depreciation',
        description: 'Bay C-11 Kisan Co-op Lentils (28.50L) & Unit 2 Overhead Pool (22.40L)',
        recordedAmountLabel: '₹50.90 L',
        vouchingResult:
          'EX-05 Clause 4 confirms Kisan Co-op retains legal title over Bay C-11 lentils (-₹28.50L). Mill Unit 2 suffered a 5-month boiler breakdown, yet ₹9.80L abnormal fixed depreciation was capitalised into closing FG.',
        linkedExhibitId: 'stk-ex-05',
        hasException: true,
      },
      {
        id: 'stk-smp-3',
        referenceCode: 'INV-04',
        area: 'Export Dispatch Cut-Off & Revenue Timing',
        description: 'Container MSCU-884120 — Invoice EXP/25-26/0991 vs. Gate Pass & Yard Count',
        recordedAmountLabel: '₹34.80 L Sale / ₹27.10 L Stock',
        vouchingResult:
          'Container MSCU-884120 sat inside Karnal yard during 31-Mar physical count (₹27.10L cost) and exited Karnal Gate on 02-Apr-2026 (BL 06-Apr-2026), yet ₹34.80L export revenue was recorded on 30-Mar-2026.',
        linkedExhibitId: 'stk-ex-03',
        hasException: true,
      },
      {
        id: 'stk-smp-4',
        referenceCode: 'INV-09',
        area: 'Godown G-02 Count vs. Inward GRN Reconciliation',
        description: 'Compare EX-02 Count Sheet CS-26-G02 against EX-03 GRN/26/0881 & Purchase Day Book',
        recordedAmountLabel: '₹30.00 L Book (600 qtls)',
        vouchingResult:
          'CS-26-G02 lists 600 qtls physically counted on 31-Mar (400 qtls Lot SM-26-A + 200 qtls Lot SM-26-B tagged GRN/26/0881). EX-03 shows GRN/26/0881 (200 qtls, ₹10.00L FOB Destination) entered gate on 31-Mar-2026 09:30 AM but was booked to April Purchases on 02-Apr-2026.',
        linkedExhibitId: 'stk-ex-02',
        hasException: true,
      },
      {
        id: 'stk-smp-5',
        referenceCode: 'INV-06',
        area: 'Mundra SEZ Off-Site Custody',
        description: '620 MT Parboiled Rice at Apex Port Logistics Pvt. Ltd.',
        recordedAmountLabel: '₹31.00 L (207% OM)',
        vouchingResult:
          'No physical attendance; Apex Port Logistics withheld third-party confirmation due to storage arrears; client submitted only an internal logistics employee email.',
        linkedExhibitId: 'stk-ex-05',
        hasException: true,
      },
      {
        id: 'stk-smp-6',
        referenceCode: 'INV-03, INV-07 & INV-10',
        area: 'Clean Physical & NRV Controls',
        description: 'Mustard Oil (19.20L), Packaging Bags (5.40L) & Rice Bran By-Product (8.80L)',
        recordedAmountLabel: '₹33.40 L',
        vouchingResult:
          '100% count match across Bay A-02, Packing Store, and Shed 2. Subsequent April invoices yield ₹4,530/drum (> ₹4,000 cost) and ₹815/qtl bran NRV (> ₹800 carrying rate).',
        linkedExhibitId: 'stk-ex-04',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'stk-find-1',
        title: 'Finding 1 — Cross-Document Count vs. Cut-Off Reconciliation (Godown G-02)',
        prompt:
          'Document the Condition, Criteria, and Effect discovered by comparing EX-02 (Count Sheet CS-26-G02) with EX-03 (Inward GRN/26/0881 & April Purchase Log).',
        conditionPlaceholder: 'Record the count-tag and cut-off date observations comparing EX-02 (CS-26-G02) with EX-03...',
        criteriaPlaceholder: 'Cite SA 501, SA 330 Purchase Cut-off, and AS 2 / Ind AS 2...',
        effectPlaceholder: 'Quantify the Purchases/Payables, Book Stock, Physical Variance, and PBT effects...',
        modelCondition:
          'EX-02 shows 200 qtls from GRN/26/0881 (arrived 31-Mar-2026 under FOB Destination) were physically sitting inside Godown G-02’s 600-qtl count, while EX-03 shows GRN/26/0881 (₹10.00L) was recorded in April Purchases on 02-Apr-2026. True book stock was 800 qtls vs. 600 qtls counted.',
        modelCriteria:
          'SA 330 requires FOB Destination receipts on 31 March to be accrued in FY 2025–26; SA 501 requires reconciling count-floor receipts to perpetual records.',
        modelEffect:
          'Unrecorded purchase/payable of ₹10.00 Lakhs offset an equal 200-quintal (₹10.00 Lakhs) physical shortage. Recording the accrual and shortage reduces FY 2025–26 PBT by ₹10.00 Lakhs and increases Trade Payables by ₹10.00 Lakhs (leaving net physical closing stock at ₹30.00 Lakhs).',
      },
      {
        id: 'stk-find-2',
        title: 'Finding 2 — Material Valuation Misstatements & Mundra Port Scope Limitation',
        prompt:
          'Record the combined confirmed stock adjustments (INV-01, 02, 04, 05, 08) and the audit opinion impact of INV-06.',
        conditionPlaceholder: 'Summarize confirmed overstatements vs. unconfirmed ₹31.00L Mundra warehouse...',
        criteriaPlaceholder: 'Cite SA 501, AS 2 / Ind AS 2, AS 9 / Ind AS 115, SA 705, and SA 706...',
        effectPlaceholder: 'Quantify closing stock & PBT changes and specify opinion type...',
        modelCondition:
          'Closing inventory is overstated by ₹59.10L (Shrinkage ₹8.40L, Consignment ₹28.50L, Wheat Flour NRV ₹12.40L, Idle Unit 2 Dep ₹9.80L), FY26 revenue is overstated by ₹34.80L (INV-04 double-counted export sale), and ₹31.00L Mundra rice lacks external confirmation or alternative evidence.',
        modelCriteria:
          'AS 2 / Ind AS 2 (ownership, NRV, normal capacity), AS 9 / Ind AS 115 (CIF dispatch timing), SA 501 (third-party stock), SA 705 (Qualified Opinion for material scope limitation / misstatement), and SA 706 (EoM cannot substitute for modification).',
        modelEffect:
          'Adjusted stock falls from ₹300.00L to ₹240.90L and PBT drops by ₹103.90L (including INV-09); unverified ₹31.00L (> ₹15.00L OM) independently requires a Qualified Opinion under SA 705.',
      },
    ],
  },

  decisions: [
    {
      id: 'stk-dec-risk1',
      stage: 'risk-materiality',
      title: 'Risk Call 1 — Mundra Port Scope Limitation & Opinion Selection (INV-06)',
      context:
        'Ganga Agro-Foods Ltd.’s ₹31.00 Lakhs parboiled rice at Apex Port Logistics, Mundra SEZ exceeds ₹15.00 Lakhs Overall Materiality. Apex refused external confirmation due to storage arrears and no port-trust records or physical visit occurred.',
      prompt: 'Which reporting treatment complies with SA 501, SA 705, and SA 706?',
      options: [
        {
          id: 'sr1-a',
          text: 'Run alternative checks (customs/port records, post-year-end dispatch); if ₹31L stays unverified, qualify (scope) u/s SA 705.',
        },
        {
          id: 'sr1-b',
          text: 'Accept an internal email from Ganga’s Logistics Manager backed by a signed Management Representation Letter and issue an Unmodified Opinion.',
        },
        {
          id: 'sr1-c',
          text: 'Issue an Unmodified Opinion with an Emphasis of Matter paragraph (SA 706) noting Apex Port Logistics withheld confirmation.',
        },
        {
          id: 'sr1-d',
          text: 'Disclaim the entire audit solely for one unconfirmed 10.3% stock warehouse.',
        },
      ],
      correctOptionId: 'sr1-a',
      relevantExhibitIds: ['stk-ex-05', 'stk-ex-01'],
      debriefExplanation:
        'Under SA 501 and SA 705, material inability to obtain evidence over an isolated yet material balance (₹31.00L vs ₹15.00L OM, not pervasive to the statements as a whole) requires a Qualified Opinion if alternative procedures fail. SA 706 forbids substituting an Emphasis of Matter for a modified opinion.',
      standardReference: 'SA 501 · SA 705 · SA 706',
      hints: {
        level1: 'Compare ₹31.00L against ₹15.00L Overall Materiality and check whether the limitation is isolated or pervasive.',
        level2: 'SA 706 Emphasis of Matter cannot substitute for a qualification when evidence is missing.',
        level3: 'Try alternative procedures first; failing that, issue a Qualified Opinion (scope limitation) under SA 705.',
      },
    },
    {
      id: 'stk-dec-disc1',
      stage: 'confrontation',
      title: 'Discussion 1 — CFO Offers Note Disclosure on Consignment Lentils & Idle Overhead',
      context:
        'In the Karnal closing conference, CFO Rakesh Bansal defends keeping the Bay C-11 consignment lentils and Unit 2 idle depreciation in Closing Stock.',
      dialogue: [
        {
          speaker: 'Rakesh Bansal',
          role: 'Chief Financial Officer',
          statement:
            'Kisan Co-op’s lentils are locked inside our warehouse under our fire policy, and Unit 2’s depreciation is a real factory cost. We’ll add Note 14(b) explaining both items clearly in the Notes to Accounts so readers aren’t misled—please leave Closing Inventory at ₹300.00 Lakhs.',
        },
      ],
      prompt: 'How do you respond to the CFO under AS 2 / Ind AS 2 and SA 450?',
      options: [
        {
          id: 'sd1-a',
          text: 'Reject Note 14(b): notes cannot cure ₹28.5L consignment + ₹9.8L idle overhead (₹38.3L > ₹15L OM); adjust or qualify u/s SA 705.',
        },
        {
          id: 'sd1-b',
          text: 'Accept Note 14(b) for Mill Unit 2 idle depreciation (₹9.80L < ₹15.00L OM) and require adjustment only for Kisan Co-op lentils (₹28.50L).',
        },
        {
          id: 'sd1-c',
          text: 'Accept Note 14(b) for both items because disclosing the accounting treatment in Notes makes the financial statements give a true and fair view.',
        },
        {
          id: 'sd1-d',
          text: 'Capitalise ₹28.5L lentils as Stock Held in Trust with an equal liability.',
        },
      ],
      correctOptionId: 'sd1-a',
      relevantExhibitIds: ['stk-ex-05', 'stk-ex-01'],
      debriefExplanation:
        'Disclosing a GAAP violation in the notes does not rectify misstated asset and profit figures (Ind AS 1 / SA 450). Even though ₹9.80L idle overhead is individually below ₹15.00L OM, aggregate uncorrected factual misstatements vastly exceed Overall Materiality.',
      standardReference: 'AS 2 / Ind AS 2 · SA 450 · SA 705',
      hints: {
        level1: 'Can a footnote cure an overstatement of Closing Inventory and Profit?',
        level2: 'Aggregate ₹9.80L idle depreciation with the other confirmed inventory misstatements against ₹15.00L OM.',
        level3: 'Refuse footnote substitution; insist on Balance Sheet & P&L adjustment or SA 705 qualification.',
      },
    },
    {
      id: 'stk-dec-disc2',
      stage: 'confrontation',
      title: 'Discussion 2 — Warehouse Manager Dismisses Godown G-02 (INV-09) Check',
      context:
        'When shown EX-02 and EX-03 for Godown G-02, the Karnal Warehouse Manager interrupts the meeting.',
      dialogue: [
        {
          speaker: 'M. Singhania',
          role: 'Warehouse Controller',
          statement:
            'Look at EX-01 and EX-02: perpetual book says 600 quintals, your own count team counted 600 quintals! Zero variance! Why make an issue out of GRN/26/0881 being punched on 2 April? Net Closing Stock is still ₹30.00 Lakhs!',
        },
      ],
      prompt: 'Why must you still require formal adjustment of Godown G-02?',
      options: [
        {
          id: 'sd2-a',
          text: 'Omitting 31-Mar FOB receipt (200 qtls, ₹10L) understates Purchases/Payables ₹10L AND hides a ₹10L physical shortage (PBT +₹10L).',
        },
        {
          id: 'sd2-b',
          text: 'Because the 200 qtls from GRN/26/0881 must be physically subtracted from Closing Inventory so Closing Stock drops to ₹20.00 Lakhs instead of ₹30.00 Lakhs.',
        },
        {
          id: 'sd2-c',
          text: 'Agree with the Warehouse Controller: zero variance on Closing Stock means Purchases, Trade Payables, and COGS are also automatically accurate.',
        },
        {
          id: 'sd2-d',
          text: 'Only mention the delay verbally since ₹10L is below ₹11L PM.',
        },
      ],
      correctOptionId: 'sd2-a',
      relevantExhibitIds: ['stk-ex-02', 'stk-ex-03'],
      debriefExplanation:
        'Comparing EX-02 (floor count including Lot SM-26-B) and EX-03 (GRN/26/0881 arrived 31-Mar but booked 02-Apr) reveals two offsetting errors: ₹10.00L omitted purchase/payable and ₹10.00L unexplained physical shortage. Both must be accounted for, reducing PBT by ₹10.00L and lifting Trade Payables by ₹10.00L.',
      standardReference: 'SA 501 · SA 330 Cut-off · AS 2 / Ind AS 2 · SA 450',
      hints: {
        level1: 'If 200 qtls arrived 31-Mar and sit inside the 600-qtl physical count, how much old stock was actually left?',
        level2: '600 book + 200 unrecorded 31-Mar purchase = 800 true book vs. 600 counted.',
        level3: 'Purchases & Payables are understated by ₹10.00L and an equal ₹10.00L physical shortage is hidden (PBT overstated ₹10.00L).',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 'stk-written-note',
      title: 'Stock Reconciliation & Qualification Note — Ganga Agro-Foods Ltd. (FY 2025–26)',
      prompt:
        'Draft a formal Stock Reconciliation & Qualification Note addressed to Engagement Partner Engagement Partner Meera Kulkarni. Include: (1) A clear Stock Reconciliation Bridge from Draft Inventory (₹300.00L) to Adjusted Inventory across INV-01..INV-10 (showing clean items upheld); (2) Separate treatment of Cut-Off & Offsetting Errors (INV-04 Export Sale vs. Yard Stock; INV-09 Godown G-02 cross-document reconciliation) and Combined PBT Impact; (3) Off-site Scope Limitation Analysis (INV-06 Mundra SEZ ₹31.00L); and (4) Draft SA 705 Qualified Opinion Basis wording if management declines adjustments/alternative confirmation.',
      guidanceNote:
        'Support every line with exact ₹ Lakhs, quintals, and exhibit references (EX-01..EX-05). Keep SA 705 vs SA 706 strictly accurate.',
      recommendedWords: '250–380 words',
      modelAnswer: [
        'STOCK RECONCILIATION & AUDIT QUALIFICATION NOTE — GANGA AGRO-FOODS LTD. (31 MAR 2026)',
        '1. Closing Inventory Reconciliation (Draft ₹300.00L -> Adjusted ₹240.90L before Mundra verification): Overall Materiality = ₹15.00L (5% of ₹300.00L Draft PBT). Confirmed Closing Stock reductions total ₹59.10L: (a) INV-01 Silo B-04 paddy shrinkage: −210 qtls = −₹8.40L (EX-02); (b) INV-02 Bay C-11 Kisan Co-op consignment lentils: −₹28.50L (EX-05 Clause 4 — fails Rights & Obligations); (c) INV-05 Cold Room 3 damp wheat flour NRV write-down: ₹16.50L cost less ₹4.10L cattle-feed salvage = −₹12.40L (EX-04); (d) INV-08 Mill Unit 2 abnormal 5-month shutdown depreciation: −₹9.80L (AS 2 / Ind AS 2). Clean lots upheld: INV-03 Mustard Oil (₹19.20L, NRV ₹4,530 > ₹4,000), INV-07 PP Bags (₹5.40L), INV-10 Rice Bran (₹8.80L, NRV ₹815 > ₹800), and routine lots (₹69.10L).',
        '2. Cut-Off & Hidden Shortage Reconciliation (PBT Impact = −₹103.90L): (a) INV-04 Export Sale Cut-Off (EX-03): Container MSCU-884120 stayed in Karnal yard on 31-Mar (correctly held in closing stock at ₹27.10L) and exited 02-Apr (BL 06-Apr); reverse premature 30-Mar Revenue & Debtor by ₹34.80L; (b) INV-09 Godown G-02 (EX-02 vs. EX-03): Floor count CS-26-G02 (600 qtls) included 200 qtls from GRN/26/0881 (arrived 31-Mar FOB Destination, ₹10.00L) omitted from March purchases until 02-Apr. Adjusting true book stock to 800 qtls exposes a hidden 200-qtl (₹10.00L) physical shortage. Net closing stock stays ₹30.00L, while FY26 Purchases & Trade Payables increase by +₹10.00L and COGS/Shortage rises by ₹10.00L. Combined PBT drops by ₹103.90L (59.10 + 34.80 + 10.00) to ₹196.10L.',
        '3. Mundra Port Scope Limitation (INV-06 · ₹31.00L): No auditor observation, refused third-party confirmation due to storage arrears, and internal logistics email lacks reliability (SA 501 / SA 500). Amount (₹31.00L) exceeds ₹15.00L OM (207% OM). Reject management’s Note 14(b) disclosure or SA 706 Emphasis of Matter substitute.',
        '4. Draft SA 705 Qualification Basis: Issue a Qualified Opinion ("Except for the possible effects of the inability to obtain sufficient appropriate audit evidence regarding ₹31.00 Lakhs of parboiled rice held at Apex Port Logistics, Mundra, and the effects of any unadjusted factual misstatements totaling ₹59.10 Lakhs in closing inventory and ₹44.80 Lakhs in cut-off/shortage adjustments...").',
      ],
      keyTerms: [
        { term: '59.10', aliases: ['240.90', '8.40', '28.50', '12.40', '9.80'] },
        { term: '34.80', aliases: ['INV-04', 'MSCU-884120', '27.10'] },
        { term: '10.00', aliases: ['GRN/26/0881', '800', 'INV-09', 'shortage'] },
        { term: '103.90', aliases: ['196.10'] },
        { term: '31.00', aliases: ['Mundra', 'INV-06', 'Apex Port'] },
        { term: 'SA 705', aliases: ['Qualified', 'Basis for Qualified Opinion'] },
        { term: 'SA 501', aliases: ['AS 2', 'Ind AS 2'] },
        { term: 'SA 706', aliases: ['Emphasis of Matter', 'Note 14'] },
      ],
      rubric: [
        {
          id: 'stk-rub-1',
          criterion: 'Stock Reconciliation Bridge & Valuation Write-Downs (EX-01, 02, 04, 05)',
          detail:
            'Reconciles ₹300.00L Draft Inventory to ₹240.90L (deducting Shrinkage ₹8.40L, Consignment ₹28.50L, NRV ₹12.40L, Idle Dep ₹9.80L = ₹59.10L) and confirms clean lots (INV-03, 07, 10).',
          maxPoints: 8,
        },
        {
          id: 'stk-rub-2',
          criterion: 'Two-Document Godown G-02 & Export Cut-Off Analysis (EX-02 & EX-03)',
          detail:
            'Demonstrates how CS-26-G02 (200 qtls Lot SM-26-B) + GRN/26/0881 (booked 02-Apr) prove a ₹10.00L purchase omission offsetting a ₹10.00L physical shortage, reverses ₹34.80L premature export sale (keeping ₹27.10L stock), and computes ₹103.90L total PBT impact.',
          maxPoints: 8,
        },
        {
          id: 'stk-rub-3',
          criterion: 'Mundra SEZ Scope Limitation & Note-Substitution Rejection (INV-06, INV-02)',
          detail:
            'Evaluates ₹31.00L Mundra custody gap against ₹15.00L OM under SA 501/500 and rejects CFO’s footnote cure and SA 706 Emphasis of Matter substitute.',
          maxPoints: 5,
        },
        {
          id: 'stk-rub-4',
          criterion: 'SA 705 Qualified Opinion Drafting',
          detail:
            'Drafts clear Basis for Qualified Opinion language distinguishing isolated material scope limitation / unadjusted misstatements from pervasive Adverse/Disclaimer outcomes.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Include a clear stock bridge, the INV-04 & INV-09 cut-off analyses, combined PBT impact, and SA 705 qualification basis.',
        level2: 'Verify key numbers: −₹59.10L stock reduction (-> ₹240.90L), −₹34.80L export sale reversal, ₹10.00L G-02 purchase/shortage, −₹103.90L total PBT impact, ₹31.00L scope limitation.',
        level3: 'Explain both INV-09 offset (GRN/26/0881 inside CS-26-G02) and why SA 706 EoM cannot replace an SA 705 Qualified Opinion.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'stk-iss-1',
      title: 'Hidden Offset: Godown G-02 Purchase Cut-Off Masked Physical Shortage (INV-09 · ₹10.00L)',
      summary:
        'Cross-referencing Count Sheet CS-26-G02 (EX-02: 600 qtls including 200 qtls Lot SM-26-B) against Inward GRN Register (EX-03: GRN/26/0881 arrived 31-Mar FOB Destination, booked 02-Apr) lifts true book stock to 800 qtls vs. 600 qtls physical — uncovering a hidden 200-qtl (₹10.00L) shortage offset by ₹10.00L unrecorded purchases/payables.',
      provingExhibitIds: ['stk-ex-02', 'stk-ex-03'],
      standardReference: 'SA 501 · SA 330 Cut-off · AS 2 / Ind AS 2',
      detectionRequiredExhibitIds: ['stk-ex-02', 'stk-ex-03'],
      detectionCalculationIds: ['stk-calc-3'],
      detectionDecisionIds: ['stk-dec-disc2'],
      detectionSampleIds: ['stk-smp-4'],
    },
    {
      id: 'stk-iss-2',
      title: 'Silo Shrinkage, Consignment Stock, Wheat Flour NRV & Idle Overhead (₹59.10L)',
      summary:
        'Closing inventory is factually overstated by ₹59.10L across Silo B-04 shrinkage (₹8.40L), Kisan Co-op consignment lentils (₹28.50L), water-damaged flour NRV write-down (₹12.40L), and Mill Unit 2 abnormal 5-month shutdown depreciation (₹9.80L).',
      provingExhibitIds: ['stk-ex-02', 'stk-ex-04', 'stk-ex-05'],
      standardReference: 'SA 501 · AS 2 / Ind AS 2 · SA 500 Rights & Obligations',
      detectionCalculationIds: ['stk-calc-2'],
      detectionDecisionIds: ['stk-dec-disc1'],
      detectionSampleIds: ['stk-smp-1', 'stk-smp-2'],
    },
    {
      id: 'stk-iss-3',
      title: 'Export Dispatch Cut-Off Double-Counting (INV-04 · ₹34.80L Sale / −₹103.90L Total PBT)',
      summary:
        'Container MSCU-884120 stayed in Karnal yard on 31-Mar (correctly valued in closing stock at ₹27.10L) and exited gate on 02-Apr-2026 (BL 06-Apr-2026), yet Invoice EXP/25-26/0991 (₹34.80L) was recorded in FY26 revenue. Combined PBT reduction across all confirmed adjustments = ₹103.90L.',
      provingExhibitIds: ['stk-ex-02', 'stk-ex-03'],
      standardReference: 'SA 330 Cut-off · AS 9 / Ind AS 115 · SA 450',
      detectionCalculationIds: ['stk-calc-4'],
      detectionSampleIds: ['stk-smp-3'],
    },
    {
      id: 'stk-iss-4',
      title: 'Mundra SEZ Unconfirmed Off-Site Inventory Scope Limitation (INV-06 · ₹31.00L)',
      summary:
        'Apex Port Logistics refused third-party confirmation for 620 MT parboiled rice (₹31.00L, 207% of ₹15.00L OM) and an internal logistics email lacks audit reliability; absent alternative port/customs evidence, SA 705 requires a Qualified Opinion.',
      provingExhibitIds: ['stk-ex-05'],
      standardReference: 'SA 501 · SA 505 · SA 705 · SA 706',
      detectionDecisionIds: ['stk-dec-risk1'],
      detectionSampleIds: ['stk-smp-5'],
    },
  ],

  followUpQuestions: [
    {
      id: 'stk-fq-1',
      question:
        'Why did Godown G-02 (INV-09) initially show zero book-to-physical variance despite a ₹10.00 Lakhs stock shortage, and what is its accounting impact?',
      standardReference: 'SA 501 · SA 330 Cut-off · AS 2 / Ind AS 2',
      suggestedAnswer:
        'An inward FOB Destination delivery received on 31-Mar-2026 (GRN/26/0881: 200 qtls, ₹10.00L) was physically stacked on the floor and included in the 600-qtl physical count, but omitted from FY 2025–26 Purchases and perpetual stock until 02-Apr-2026. Accruing the ₹10.00L purchase lifts true book stock to 800 qtls, exposing a matching 200-qtl (₹10.00L) physical shortage. Net closing stock stays ₹30.00L, Trade Payables rise +₹10.00L, and FY 2025–26 PBT decreases by ₹10.00L.',
    },
    {
      id: 'stk-fq-2',
      question:
        'Why can the auditor NOT issue an Unmodified Opinion with an Emphasis of Matter paragraph (SA 706) for either the unconfirmed ₹31.00 Lakhs Mundra stock (INV-06) or Note 14(b) disclosure on Bay C-11 consignment lentils (INV-02)?',
      standardReference: 'SA 705 · SA 706 · SA 450',
      suggestedAnswer:
        'SA 706 strictly prohibits using an Emphasis of Matter paragraph as a substitute for modifying the opinion when sufficient appropriate audit evidence cannot be obtained (INV-06 scope limitation) or when financial statements contain material misstatements (INV-02 non-owned stock). Footnote disclosures likewise cannot cure balance-sheet overstatements.',
    },
    {
      id: 'stk-fq-3',
      question:
        'Explain the contrasting inventory & revenue cut-off treatment for Export Container MSCU-884120 (INV-04, ₹34.80L sale / ₹27.10L cost) when it sat in the Karnal loading yard on 31 March 2026 under CIF Dubai terms.',
      standardReference: 'SA 330 · AS 9 / Ind AS 115 · AS 2 / Ind AS 2',
      suggestedAnswer:
        'Because the container did not exit the Karnal gate until 02-Apr-2026 (Shipped-on-Board BL 06-Apr-2026), risks, rewards, and control had not transferred to Gulf Foods LLC at 31 March. Therefore, the ₹27.10L goods properly remain in Ganga’s 31-Mar Closing Inventory while the premature ₹34.80L Export Sale (and corresponding debtor) must be reversed out of FY 2025–26.',
    },
  ],
};
