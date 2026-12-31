import type { InterCaseDefinition } from './types';

export const SPECIALIZED_VOUCHING_EXTENSION: InterCaseDefinition = {
  id: 'fieldwork-vouching',
  clientId: 'fw-vouching',
  caseCode: 'INT-VCH-25',
  mode: 'inter',
  title: 'Sahyadri Auto Components Pvt. Ltd. — Substantive Vouching & Verification Desk',
  subtitle:
    'CA Inter Paper 5 · Audit Evidence & Vouching · 25-Voucher Stratified Sample, Trial Balance Reconciliation & Audit Findings Memorandum',
  auditType: 'Pune Plant Purchase, Expense & Capex Vouching (FY 2025–26)',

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
      title: 'Substantive Vouching Refresher — SA 500, SA 330 Cut-Off, SA 550 & SA 240',
      penaltyPoints: 3,
      summary:
        'Core CA Intermediate Paper 5 vouching rules covering audit evidence reliability, capital vs. revenue classification, year-end cut-off, related parties, and fraud indicators.',
      keyPoints: [
        'SA 500 Sufficiency & Reliability of Audit Evidence: Corroborate internal ledgers against external invoices, GSTR-2B, gate weighbridge logs, bank advices, and statutory registries. Self-prepared petty cash vouchers without external supplier identity lack reliability.',
        'Capital vs. Revenue Expenditure (AS 10 / Ind AS 16): Major machine overhauls extending useful life or capacity, plus directly attributable freight, transit insurance, and pre-commissioning calibration, must be capitalised; routine AMC consumables stay revenue expense. Assets built on a third party’s personal land fail Rights & Obligations.',
        'Year-End Cut-Off & Accruals (SA 330 / Accrual Basis): Purchase cut-off follows contractual transfer of title/control (FOB Destination vs. Ex-Works / FOB Port with matching Goods-in-Transit inventory), while services completed before 31 March must be accrued even if billed in April.',
        'Qualitative Fraud & Related Parties (SA 240, SA 450 & SA 550): Exceptions below quantitative materiality still demand investigation and TCWG escalation if they involve document manipulation, undisclosed related parties (Sec. 188), or personal diversion.',
      ],
      references: [
        'SA 240 — The Auditor’s Responsibilities Relating to Fraud',
        'SA 330 — Auditor’s Responses to Assessed Risks (Cut-off & Substantive Testing)',
        'SA 450 — Evaluation of Misstatements (Qualitative vs. Quantitative Materiality)',
        'SA 500 — Audit Evidence & SA 530 — Audit Sampling',
        'SA 550 — Related Parties & SA 580 — Written Representations',
        'AS 10 / Ind AS 16 — Property, Plant & Equipment & AS 9 / Ind AS 115 Cut-Off',
        'Companies Act, 2013 Sec. 188 & 197; Schedule III; MSMED Act, 2006 Sec. 15–16',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Review EX-01 through EX-05 alongside the 25-voucher working papers, comparing external bank, gate, MCA, and policy records against ledger postings.',
        level2:
          'Separately evaluate the financial schedules (EX-01..EX-05) from the statutory factory quality and safety compliance records (EX-06 and EX-07).',
        level3:
          'Flag EX-01 through EX-05 as substantive evidence packs. Leave EX-06 and EX-07 unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Planning Materiality as 5% of Draft PBT in EX-01, and identify which purchase cut-off vouchers actually breach transfer-of-title rules.',
        level2:
          'Draft PBT is ₹240.00 Lakhs. Check the difference between FOB Destination (VCH-02) and FOB Chennai Port Goods-in-Transit (VCH-12), and remember SA 450 qualitative rules on statutory/fraud exceptions.',
        level3:
          '5% OM = ₹12.00 Lakhs (PM ₹9.00 Lakhs). Reverse VCH-02 (FOB Destination arrived 03-Apr) but uphold VCH-12 (FOB Port LR 28-Mar included in Goods-in-Transit).',
      },
      testing: {
        level1:
          'Quantify three groups cleanly from EX-01, EX-04, and EX-05: (1) Capex expensed + unamortised prepaids, (2) Purchase cut-off + unposted rejection debit note, and (3) Unrecorded liabilities + statutory overdue interest.',
        level2:
          'Group 1 sums VCH-01 (₹18.40L), VCH-13 (₹6.40L), VCH-05 (9/12 × ₹9.60L = ₹7.20L), and VCH-20 (6/12 × ₹7.50L = ₹3.75L). Group 2 sums VCH-02 (₹24.60L) + VCH-10 (₹2.05L). Group 3 sums VCH-17 (₹10.50L) + VCH-23 (₹0.48L).',
        level3:
          'Enter ₹35.75 Lakhs (Group 1), ₹26.65 Lakhs (Group 2), and ₹10.98 Lakhs (Group 3). Cross-check every line in EX-03 against EX-04 for the freight anomaly.',
      },
      confrontation: {
        level1:
          'Hold firm on SA 550, SA 580, and SA 240 protocols when management offers informal assurances or replacement vendor paperwork.',
        level2:
          'Written representations (SA 580) never cure missing deliverables or undisclosed Sec. 188 related-party approvals; replacing a suspect bill destroys forensic audit trail.',
        level3:
          'Demand Audit Committee / Board disclosure and full investigation on VCH-04 & VCH-15, and preserve suspect records for TCWG reporting on VCH-07.',
      },
      'written-report': {
        level1:
          'Structure your Audit Findings Memorandum into: (1) Materiality & Financial Adjustment Summary, (2) Fraud, Governance & Control Findings, (3) Clean Control Confirmations, and (4) SA 450 / SA 240 / SA 550 Reporting Actions.',
        level2:
          'Cite exact figures: Capex ₹24.80L (VCH-01 + VCH-13), Prepaids ₹10.95L (VCH-05 + VCH-20), Cut-off & Rejection ₹26.65L (VCH-02 + VCH-10), Unrecorded ERP & MSME interest ₹10.98L (VCH-17 + VCH-23), and governance/fraud items ₹34.45L (VCH-04, VCH-07, VCH-15, VCH-18, VCH-25).',
        level3:
          'Explain why VCH-12 (₹16.80L Goods-in-Transit) is clean, detail the cross-document comparison between EX-03 and EX-04 (VCH-09 vs. VCH-07), and state SA 705 modification consequences if management declines adjustments.',
      },
    },
  },

  briefing: {
    clientName: 'Sahyadri Auto Components Pvt. Ltd. (Chakan Plant, Pune)',
    entityProfile:
      'Tier-2 automotive forging & CNC precision machining supplier · FY 2025–26 Revenue ₹4,800.00 Lakhs · Draft PBT ₹240.00 Lakhs',
    roleTitle: 'Audit Article — Substantive Vouching & Verification Desk',
    reportingPeriod: 'Year Ended 31 March 2026 (25-Voucher Stratified Sample)',
    applicableStandards: [
      'SA 500 — Audit Evidence & SA 530 — Audit Sampling',
      'SA 330 — Substantive Procedures & Cut-off Testing',
      'SA 240 — Fraud Responsibilities & SA 450 — Evaluation of Misstatements',
      'SA 550 — Related Parties & SA 580 — Written Representations',
      'AS 10 / Ind AS 16, Schedule III & Companies Act / MSMED Act',
    ],
    background: [
      'Sahyadri Auto Components Pvt. Ltd. manufactures precision CNC shafts and forged gear assemblies at Chakan MIDC Plot E-42, Pune. Engagement Partner Engagement Partner Meera Kulkarni assigned you a 25-voucher stratified sample (VCH-01 through VCH-25) spanning raw materials, freight, repairs, consultancy, utilities, insurance, tooling, and capital additions.',
      'Alongside the voucher working papers, you have received the Draft Trial Balance & Sample Reconciliation (EX-01) and supporting vendor, bank, gate, and fixed-asset schedules (EX-02 through EX-05), plus routine plant compliance packs (EX-06 and EX-07).',
      'Every figure in EX-01 ties exactly to the 25 vouchers. Inspect the schedules critically, corroborate transactions across multiple independent documents, compute exact adjustments, and issue a formal Audit Findings Memorandum.',
    ],
    objectives: [
      'Separate substantive audit evidence packs (EX-01..EX-05) from routine factory compliance files (EX-06..EX-07).',
      'Compute Planning Materiality (5% of Draft PBT) and verify all 25 vouchers on the Tick-and-Tie Vouching Desk within the 11.5-hour document budget.',
      'Cross-verify external registries, bank advices, gate dispatch logs, and policy periods across documents without accepting single-source explanations.',
      'Draft a structured Audit Findings Memorandum quantifying every financial misstatement, governance breach, and SA 240 / SA 550 / SA 450 reporting step.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Revenue & PBT',
        value: '₹4,800.00 L · ₹240.00 L',
        sublabel: '5% OM = ₹12.00 L · PM = ₹9.00 L',
      },
      {
        label: 'Stratified Sample Booked',
        value: '₹214.354 Lakhs (25 Vouchers)',
        sublabel: 'Includes ₹7.80 L Capex Addition + ₹0 unaccrued VCH-17',
      },
      {
        label: 'Cut-Off & Accrual Risk',
        value: 'Mar–Apr Transition Window',
        sublabel: 'FOB Destination vs. Ex-Works & Unbilled Go-Live',
      },
      {
        label: 'Vouching Time Budget',
        value: '11.5 Hours (0.5h / Paid Doc)',
        sublabel: '59-Min Guided Case Walkthrough',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Kulkarni: "Never treat a transaction in isolation. Always compare dates, truck/LR logs, bank beneficiary names, MCA partner records, and policy schedules across at least two independent sources before concluding."',
  },

  exhibits: [
    {
      id: 'vch-ex-01',
      code: 'EX-01',
      title: 'Draft Trial Balance & 25-Voucher Sample Reconciliation (FY 2025–26)',
      category: 'Financial Statements & Sampling',
      date: '05 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles Sahyadri Auto Components’ Draft P&L (Revenue ₹4,800.00 L, Expenses ₹4,560.00 L, Draft PBT ₹240.00 L -> 5% OM = ₹12.00 L) and Building/PPE Additions (₹198.00 L) exactly against all 25 sampled vouchers totaling ₹214.354 Lakhs booked.',
      summary:
        'Trial Balance expense/capex control heads bridged rupee-for-rupee to sampled vouchers VCH-01..VCH-25 and remaining unsampled population.',
      unitNote: 'Amounts in ₹ Lakhs (unless noted). All figures reconcile to Tally ERP Draft TB dated 05-Apr-2026.',
      columns: [
        { key: 'head', label: 'Trial Balance Ledger Head', type: 'text', filterable: true },
        { key: 'tbTotal', label: 'Draft TB (₹ L)', type: 'currency', align: 'right' },
        { key: 'sampled', label: 'Sampled Booked (₹ L)', type: 'currency', align: 'right' },
        { key: 'vouchers', label: 'Sampled Vouchers Included', type: 'text' },
      ],
      rows: [
        {
          head: 'Revenue from Operations (Cr.)',
          tbTotal: 4800.0,
          sampled: 0,
          vouchers: 'Reference baseline (Revenue testing handled separately)',
        },
        {
          head: 'Raw Material & Job-Work Purchases (TB #5100)',
          tbTotal: 2640.0,
          sampled: 93.0,
          vouchers: 'VCH-02 (24.60) + VCH-06 (14.10) + VCH-10 (8.20) + VCH-11 (19.50) + VCH-12 (16.80) + VCH-19 (9.80); Unsampled ₹2,547.00 L',
        },
        {
          head: 'Power & Fuel (TB #5210)',
          tbTotal: 128.0,
          sampled: 11.254,
          vouchers: 'VCH-03 MSEDCL March bill (₹11,25,400); Unsampled ₹116.746 L',
        },
        {
          head: 'Plant Repairs, Tooling & Misc. Factory Exp (TB #5300)',
          tbTotal: 96.0,
          sampled: 37.5,
          vouchers: 'VCH-01 (18.40) + VCH-13 (6.40) + VCH-14 (3.20) + VCH-23 principal (6.90) + VCH-25 (2.60); Unsampled ₹58.50 L',
        },
        {
          head: 'Freight, Clearing & Packaging (TB #5400)',
          tbTotal: 84.0,
          sampled: 21.4,
          vouchers: 'VCH-07 (4.85) + VCH-08 (6.30) + VCH-09 (4.85) + VCH-16 (5.40); Unsampled ₹62.60 L',
        },
        {
          head: 'Consultancy, IT, Insurance & Welfare Admin (TB #5500)',
          tbTotal: 142.0,
          sampled: 43.4,
          vouchers: 'VCH-04 (15.00) + VCH-05 (9.60) + VCH-18 (4.20) + VCH-20 (7.50) + VCH-21 (1.15) + VCH-22 (5.10) + VCH-24 (0.85) + VCH-17 (Booked ₹0); Unsampled ₹98.60 L',
        },
        {
          head: 'Other Overheads, Staff Cost & Depreciation (TB #5600–5900)',
          tbTotal: 1470.0,
          sampled: 0,
          vouchers: 'Payroll, routine depreciation & finance cost (Total Expenses = ₹4,560.00 L; Draft PBT = ₹240.00 L)',
        },
        {
          head: 'PPE & Building Additions — Balance Sheet (TB #1100)',
          tbTotal: 198.0,
          sampled: 7.8,
          vouchers: 'Includes Press #FA-209 base ₹112.00 L, VCH-15 Building Addition ₹7.80 L & other verified capex ₹78.20 L (Grand Sample = ₹214.354 L)',
        },
      ],
      footnote:
        'Unrecorded subsequent invoice flagged during April search: VCH-17 (TechEdge ERP Phase 2 Go-Live ₹10.50 L, booked ₹0 in FY 2025–26 TB).',
    },
    {
      id: 'vch-ex-02',
      code: 'EX-02',
      title: 'Vendor KYC, MCA LLP Master, Sec. 188 RPT Register & Udyam Micro File',
      category: 'Statutory Registries & KYC',
      date: '09 April 2026',
      kind: 'document',
      isKeyEvidence: true,
      issuer: 'Company Secretarial & Audit Verification Team',
      referenceNo: 'SAC/KYC-RPT/2026/02',
      evidenceRationale:
        'Proves VCH-04 (Apex Logistics Advisors LLP ₹15.00L) is 90% owned by MD Vikram Gokhale’s brother-in-law without RPT disclosure or Sec 188 approval; proves VCH-15 (₹7.80L) civil work sits on MD’s personal land at Survey 114/2B Mulshi; and establishes VCH-23 (MicroCraft) Udyam Micro status with ₹0.48L overdue Sec 16 interest.',
      summary:
        'MCA LLP search extracts, Related Party Register disclosures, 7/12 property record, and Udyam MSME vendor credentials.',
      sections: [
        {
          heading: '1. Apex Logistics Advisors LLP (VCH-04 · ₹15.00 Lakhs)',
          paragraphs: [
            'MCA LLP Master Data (LLPIN PLY-987): Designated Partner Mr. Rajeshwar Patwardhan holds 90% profit/capital share. HR & Director KMP declaration confirms Mr. Patwardhan is brother-in-law of MD Vikram Gokhale. Company’s FY 2025–26 Related Party Register lists Nil transactions with Apex Logistics. No Audit Committee or Board resolution exists u/s 188, and no consulting deliverable report is on file.',
          ],
        },
        {
          heading: '2. Sahyadri Infra Contractors — Property Site Verification (VCH-15 · ₹7.80 Lakhs)',
          paragraphs: [
            'Company’s registered factory plant is MIDC Plot E-42, Chakan, Pune. Contractor work order WO/25-26/812 and Municipal/7-12 land record extract show the ₹7.80 Lakhs borewell & stone compound wall were built at Survey No. 114/2B, Mulshi Valley, personally registered to Mr. Vikram Gokhale.',
          ],
        },
        {
          heading: '3. MicroCraft Precision Tools — MSME Ageing & Interest (VCH-23 · ₹6.90 Lakhs)',
          paragraphs: [
            'Vendor Master holds DEMOUDYAM123456 (Micro Enterprise, Manufacturing). Goods delivered & accepted per GRN on 15-Nov-2025 under 30-day written PO credit terms (due 15-Dec-2025). Still unpaid on 31-Mar-2026 (106 days overdue). Statutory compound interest u/s 16 of MSMED Act, 2006 up to 31-Mar-2026 works out to ₹48,000 (₹0.48 Lakhs); Ledger provision = ₹0.',
          ],
        },
        {
          heading: '4. Verified Clean Suppliers (VCH-06, VCH-11, VCH-19)',
          paragraphs: [
            'Deccan Foundry Works (₹14.10L), Bajaj Forge & Stamping Ltd. (₹19.50L), and Shree Ganesh Machining Works (₹9.80L) carry verified independent PAN/GSTINs, no KMP links, valid TDS deductions u/s 194C where applicable, and clean GSTR-2B matches.',
          ],
        },
      ],
    },
    {
      id: 'vch-ex-03',
      code: 'EX-03',
      title: 'Outward Freight, CHA & Packaging Ledger, Bank Advices & March GSTR-2B Extract',
      category: 'Bank & GST Reconciliation',
      date: '08 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Lists both Konkan Roadlines freight postings neutrally alongside actual bank beneficiary accounts and GSTR-2B status so students cross-check against EX-04 Dispatch Gate Log to discover the altered duplicate invoice KRL/26/884-A (VCH-07) vs KRL/26/884 (VCH-09).',
      summary:
        'Summary of all sampled freight, CHA, and packaging ledger bookings, bank UTR/IMPS beneficiaries, and GST portal GSTR-2B match status.',
      unitNote: 'Factual extract from Tally TB #5400, Deccan Commercial Bank Statements, and GST Portal GSTR-2B.',
      columns: [
        { key: 'voucher', label: 'Voucher & Invoice Ref', type: 'text', filterable: true },
        { key: 'date', label: 'Posting / Inv Date', type: 'text' },
        { key: 'amount', label: 'Basic Amt (₹ L)', type: 'currency', align: 'right' },
        { key: 'bank', label: 'Bank Mode & Beneficiary Account', type: 'text' },
        { key: 'gst', label: 'LRs / GSTR-2B Status', type: 'text' },
      ],
      rows: [
        {
          voucher: 'VCH-09 · Konkan Roadlines (KRL/26/884)',
          date: '12-Feb-2026',
          amount: 4.85,
          bank: 'NEFT 14-Feb-2026 to Konkan Roadlines Deccan Commercial Bank Current A/c #50200077190 (2% TDS u/s 194C deducted)',
          gst: 'LRs #4401–4408 · Truck MH-12-PQ-4819 · Matched in Feb 2026 GSTR-2B',
        },
        {
          voucher: 'VCH-08 · Western Corrugators (WC/26/712)',
          date: '11-Mar-2026',
          amount: 6.3,
          bank: 'NEFT 20-Mar-2026 to Western Corrugators Current A/c',
          gst: 'e-Way Bill #28194401882 · Matched in Mar 2026 GSTR-2B',
        },
        {
          voucher: 'VCH-16 · Sahyadri CHA Services (SCHA/26/319)',
          date: '22-Mar-2026',
          amount: 5.4,
          bank: 'NEFT 29-Mar-2026 to Sahyadri CHA Services Current A/c',
          gst: 'Shipping Bills #88412–88415 · Matched in Mar 2026 GSTR-2B',
        },
        {
          voucher: 'VCH-07 · Konkan Roadlines (KRL/26/884-A)',
          date: '27-Mar-2026',
          amount: 4.85,
          bank: 'IMPS #60874421 on 28-Mar-2026 to R. V. Pawar (Deccan Commercial Bank Savings #50100882314)',
          gst: 'LRs #4401–4408 · Truck MH-12-PQ-4819 · Absent from Mar 2026 GSTR-2B',
        },
      ],
      footnote:
        'Total TB #5400 sample = ₹21.40 Lakhs. Compare lorry receipt numbers and vehicle movements against Chakan Gate Dispatch Register in EX-04.',
    },
    {
      id: 'vch-ex-04',
      code: 'EX-04',
      title: 'Chakan Gate Weighbridge Log, GRN Cut-Off Register & Subsequent Bills Log',
      category: 'Physical Movement & Cut-Off',
      date: '06 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Independent physical gate, QC, and SOW acceptance evidence proving: (1) VCH-02 FOB Destination arrived 03-Apr-2026 (₹24.60L cut-off error) whereas VCH-12 FOB Port is validly in closing inventory; (2) VCH-10 had ₹2.05L QC return unposted; (3) Truck MH-12-PQ-4819 / LRs #4401–4408 moved only on 12-Feb-2026 (zero March movement); and (4) VCH-17 ERP Go-Live signed 25-Mar-2026 (₹10.50L unaccrued).',
      summary:
        'Physical gate inward/outward weighbridge records, QC return gate passes, Goods-in-Transit schedule, and March IT SOW acceptance certificates.',
      unitNote: 'Compiled directly from Chakan Plant Security Gate Register, Stores QC Log, and CIO Sign-off Binder.',
      columns: [
        { key: 'docRef', label: 'Gate / Movement Ref', type: 'text', filterable: true },
        { key: 'voucher', label: 'Linked Voucher', type: 'text' },
        { key: 'eventDate', label: 'Physical Event Date', type: 'text' },
        { key: 'detail', label: 'Observed Physical & Terms Record', type: 'text' },
      ],
      rows: [
        {
          docRef: 'Outward Gate #OG-26-0419',
          voucher: 'VCH-09 (LRs #4401–4408)',
          eventDate: '12-Feb-2026 (16:20 IST)',
          detail: 'Truck MH-12-PQ-4819 weighed 22.40 MT outward for JNPT Port; no subsequent gate movement recorded for MH-12-PQ-4819 or LRs #4401–4408 during March 2026.',
        },
        {
          docRef: 'Inward GRN/26-27/0012',
          voucher: 'VCH-02 (Bhushan Steels)',
          eventDate: '03-Apr-2026 (10:45 IST)',
          detail: '40 MT CR Coils arrived at Pune gate via Truck MH-04-DK-7741. PO terms: FOB Destination (title passes on delivery at factory gate). Excluded from 31-Mar-2026 stock count.',
        },
        {
          docRef: 'LR #CHN-9921 & GRN 02-Apr',
          voucher: 'VCH-12 (Nippon Steel)',
          eventDate: '28-Mar-2026 (Chennai Dispatch)',
          detail: '24 MT Alloy Bars handed to carrier on 28-Mar-2026 under FOB Chennai Port / Ex-Depot terms; insured under Sahyadri policy and included in 31-Mar-2026 Goods-in-Transit stock (₹16.80L).',
        },
        {
          docRef: 'Return Gate Pass #RGP-119',
          voucher: 'VCH-10 (Kothari Brass)',
          eventDate: '07-Mar-2026',
          detail: '1,000 defective brass inserts (25% of ₹8.20L lot = ₹2.05L) returned out of Chakan gate. Debit Note #DN/25-26/088 generated in QC email; unposted in Tally ledger.',
        },
        {
          docRef: 'Go-Live Cert #UAT-TE-02',
          voucher: 'VCH-17 (TechEdge ERP)',
          eventDate: '25-Mar-2026',
          detail: 'Phase 2 ERP Inventory Module signed off in production on 25-Mar-2026. Vendor billed ₹10.50L on 04-Apr-2026; FY 2025–26 accrual = ₹0.',
        },
      ],
    },
    {
      id: 'vch-ex-05',
      code: 'EX-05',
      title: 'Capex Overhaul, Insurance/Software Periods, Travel Folio & Petty Cash Summary',
      category: 'Expenditure & Accrual Schedules',
      date: '07 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Supports exact quantification of Capex expensed (VCH-01 ₹18.40L + VCH-13 ₹6.40L = ₹24.80L), Unamortised Prepaid expenses (VCH-05 ₹7.20L + VCH-20 ₹3.75L = ₹10.95L), Personal Club/Holiday (VCH-18 ₹4.20L), and Unsupported Split Cash Vouchers (VCH-25 ₹2.60L), while confirming VCH-14 (₹3.20L), VCH-21 (₹1.15L), VCH-22 (₹5.10L), and VCH-24 (₹0.85L) clean.',
      summary:
        'Fixed asset engineering memos, policy coverage dates, personal travel invoice breakdown, and March petty cash voucher verification.',
      unitNote: 'All figures in ₹ Lakhs.',
      columns: [
        { key: 'voucher', label: 'Voucher & Party', type: 'text', filterable: true },
        { key: 'bookedAmt', label: 'Booked P&L (₹ L)', type: 'currency', align: 'right' },
        { key: 'period', label: 'Period / Technical Scope', type: 'text' },
        { key: 'docStatus', label: 'Verification Observation', type: 'text' },
      ],
      rows: [
        {
          voucher: 'VCH-01 · Precision Machine Tools',
          bookedAmt: 18.4,
          period: 'Installed 14-Feb-2026 (Useful life +6 yrs)',
          docStatus: 'Spindle assembly & Siemens 828D controller replacement (+25% capacity); expensed to Repairs.',
        },
        {
          voucher: 'VCH-13 · Bharat Heavy Tools',
          bookedAmt: 6.4,
          period: 'Press #FA-209 commissioned 01-Feb-2026',
          docStatus: 'Low-bed freight (₹2.80L), transit insurance (₹1.10L) & pre-trial laser calibration (₹2.50L) expensed to Misc. Factory Exp.',
        },
        {
          voucher: 'VCH-14 · Atlas Air Systems',
          bookedAmt: 3.2,
          period: 'Q4 AMC (Jan–Mar 2026)',
          docStatus: 'Routine preventive compressor filter service; clean revenue repair.',
        },
        {
          voucher: 'VCH-05 · New India Assurance',
          bookedAmt: 9.6,
          period: 'Policy 01-Jan-2026 to 31-Dec-2026 (12m)',
          docStatus: '3 months (₹2.40L) relate to FY 2025–26; 9 months Apr–Dec 2026 (₹7.20L) belong to FY 2026–27.',
        },
        {
          voucher: 'VCH-20 · TechSoft India (CAD)',
          bookedAmt: 7.5,
          period: 'License 01-Oct-2025 to 30-Sep-2026 (12m)',
          docStatus: '6 months (₹3.75L) belong to FY 2025–26; 6 months Apr–Sep 2026 (₹3.75L) belong to FY 2026–27.',
        },
        {
          voucher: 'VCH-18 · Royal Golf & Orbit Travels',
          bookedAmt: 4.2,
          period: '16-Mar-2026 Family Leisure Trip',
          docStatus: 'Spouse club initiation (₹2.40L) + Holi Udaipur family resort package (₹1.80L); no Board/NRC approval.',
        },
        {
          voucher: 'VCH-25 · Petty Cash Die Polishing',
          bookedAmt: 2.6,
          period: '22-Mar to 30-Mar-2026 (14 cash slips)',
          docStatus: '10 × ₹18,500 + 4 × ₹18,750 internal foreman slips; zero external tax invoice, PAN/GSTIN, or stores gate entry.',
        },
      ],
    },
    {
      id: 'vch-ex-06',
      code: 'EX-06',
      title: 'Operational Compliance Pack — ISO 9001:2015 QMS & MPCB Air/Water Consent',
      category: 'Quality & Environmental Compliance',
      date: '14 February 2026',
      kind: 'document',
      isKeyEvidence: false,
      issuer: 'TUV India & MPCB Regional Office, Pune',
      referenceNo: 'SAC/OPS/QMS-2026',
      evidenceRationale:
        'Routine ISO quality management surveillance certificate and Maharashtra Pollution Control Board (MPCB) statutory operating consent renewal. Clean operational records irrelevant to the sampled expense/capex misstatements.',
      summary:
        'Annual QMS ISO 9001:2015 audit clearance (Zero major non-conformities) and MPCB Chakan Plant consent validity up to March 2029.',
      sections: [
        {
          heading: 'ISO 9001:2015 Annual Surveillance',
          paragraphs: [
            'TUV India Surveillance Audit Report dated 14-Feb-2026 confirms continuous IATF/ISO quality compliance on Chakan machining lines 1–4 with zero major non-conformities.',
          ],
        },
        {
          heading: 'MPCB Consent to Operate',
          paragraphs: [
            'Consent No. Format1.0/RO-PUNE/24-29 valid until 31-Mar-2029 for effluent treatment and CNC coolant mist extraction. All renewal fees were paid in FY 2024–25 and amortised correctly.',
          ],
        },
      ],
    },
    {
      id: 'vch-ex-07',
      code: 'EX-07',
      title: 'Plant EHS Drill Roster & CMM Metrology Calibration Certificates',
      category: 'EHS & Plant Operations',
      date: '21 March 2026',
      kind: 'document',
      isKeyEvidence: false,
      issuer: 'Chakan Safety & Metrology QA Desk',
      referenceNo: 'SAC/EHS/2026-Q4',
      evidenceRationale:
        'Routine environmental, health & safety fire-drill log and coordinate measuring machine calibration certificates. Carries no financial statement misstatement or impact on the 25-voucher sample.',
      summary:
        'Factory fire evacuation drill attendance register (184 workers) and NABL calibration certificates for shop-floor gauges.',
      sections: [
        {
          heading: 'Q4 Fire & Safety Evacuation Drill',
          paragraphs: [
            'Conducted on 21-Mar-2026 at Chakan MIDC Plot E-42 across all three shifts; 184 employees evacuated in 3 minutes 10 seconds under Safety Officer supervision.',
          ],
        },
        {
          heading: 'NABL CMM Gauge Calibration',
          paragraphs: [
            'Internal QA calibration certificates #NABL-PNQ-4410..4418 verified valid until February 2027; covered under standard internal QA budget.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'vch-calc-1',
      stage: 'risk-materiality',
      title: 'Calculation 1 — Overall Planning Materiality (5% of Draft PBT)',
      prompt:
        'Using EX-01 (Draft Profit Before Tax = ₹240.00 Lakhs), compute Overall Planning Materiality at the firm’s 5% profitability benchmark (in ₹ Lakhs).',
      expectedValue: 12.0,
      unitLabel: '₹ Lakhs',
      tolerance: 0.01,
      formatHint: 'Draft PBT × 5%',
      solutionSteps:
        'Draft PBT (EX-01) = ₹4,800.00 L Revenue − ₹4,560.00 L Expenses = ₹240.00 Lakhs. Overall Materiality @ 5% = 0.05 × 240.00 = ₹12.00 Lakhs (Performance Materiality at 75% = ₹9.00 Lakhs).',
      hints: {
        level1: 'Locate Draft Profit Before Tax in EX-01.',
        level2: 'Multiply ₹240.00 Lakhs by 5%.',
        level3: '240.00 × 0.05 = 12.00 Lakhs.',
      },
    },
    {
      id: 'vch-calc-2',
      stage: 'testing',
      title: 'Calculation 2 — Capex Expensed & Unamortised Prepaids Overstatement',
      prompt:
        'Compute the total FY 2025–26 expense overstatement arising from revenue-expensed capital items (VCH-01 and VCH-13) plus omitted unamortised prepaid portions (VCH-05 and VCH-20), before pro-rata depreciation (in ₹ Lakhs).',
      expectedValue: 35.75,
      unitLabel: '₹ Lakhs',
      tolerance: 0.05,
      formatHint: 'VCH-01 + VCH-13 + (9/12 × VCH-05) + (6/12 × VCH-20)',
      solutionSteps:
        'Capex expensed: VCH-01 CNC overhaul ₹18.40 L + VCH-13 Hydraulic Press freight/insurance/calibration ₹6.40 L = ₹24.80 L. Prepaids omitted: VCH-05 New India Insurance (9 months Apr–Dec 2026: 9/12 × ₹9.60 L = ₹7.20 L) + VCH-20 AutoCAD license (6 months Apr–Sep 2026: 6/12 × ₹7.50 L = ₹3.75 L) = ₹10.95 L. Total = 24.80 + 10.95 = ₹35.75 Lakhs.',
      hints: {
        level1: 'Combine both capital-vs-revenue misclassifications in EX-05 with both partial-year prepaid omissions.',
        level2: 'Capex = 18.40 + 6.40 = 24.80 L. Prepaids = (9/12 × 9.60 = 7.20 L) + (6/12 × 7.50 = 3.75 L) = 10.95 L.',
        level3: '24.80 + 10.95 = 35.75 Lakhs.',
      },
    },
    {
      id: 'vch-calc-3',
      stage: 'testing',
      title: 'Calculation 3 — Raw Material Cut-Off & Unposted Rejection Debit Note',
      prompt:
        'Compute the total overstatement of FY 2025–26 Raw Material Purchases & Trade Payables from year-end cut-off errors and omitted purchase return debit notes (excluding clean Goods-in-Transit) (in ₹ Lakhs).',
      expectedValue: 26.65,
      unitLabel: '₹ Lakhs',
      tolerance: 0.05,
      formatHint: 'Cut-off purchase reversal + unposted QC rejection debit note',
      solutionSteps:
        'VCH-02 (Bhushan Steels FOB Destination received 03-Apr-2026, not in closing stock) = ₹24.60 L. VCH-12 (Nippon Steel FOB Chennai Port, LR 28-Mar-2026, in Goods-in-Transit) = ₹0 error (clean). VCH-10 (Kothari Brass 25% QC rejection returned via Gate Pass #RGP-119, unposted Debit Note #DN/25-26/088) = ₹2.05 L. Total overstatement = 24.60 + 2.05 = ₹26.65 Lakhs.',
      hints: {
        level1: 'Compare VCH-02, VCH-12, and VCH-10 in EX-04.',
        level2: 'Include VCH-02 (₹24.60 L) and VCH-10 (25% of ₹8.20 L = ₹2.05 L), while keeping VCH-12 untouched.',
        level3: '24.60 + 2.05 = 26.65 Lakhs.',
      },
    },
    {
      id: 'vch-calc-4',
      stage: 'testing',
      title: 'Calculation 4 — Unrecorded Year-End Accruals & MSME Overdue Interest',
      prompt:
        'Compute the total unrecorded FY 2025–26 liability and expense understatement across completed year-end IT milestones and overdue statutory Micro-Enterprise interest (in ₹ Lakhs).',
      expectedValue: 10.98,
      unitLabel: '₹ Lakhs',
      tolerance: 0.02,
      formatHint: 'Unbilled ERP milestone (EX-04) + Sec 16 MSME interest (EX-02)',
      solutionSteps:
        'VCH-17 (TechEdge ERP Phase 2 Go-Live accepted 25-Mar-2026, billed 04-Apr-2026, ₹0 accrued in FY26) = ₹10.50 L. VCH-23 (MicroCraft Precision Tools ₹6.90 L overdue 106 days beyond 30-day terms; Sec. 16 MSMED Act compound interest up to 31-Mar-2026) = ₹0.48 L. Total unrecorded liability/expense = 10.50 + 0.48 = ₹10.98 Lakhs.',
      hints: {
        level1: 'Check VCH-17 in EX-04 and VCH-23 in EX-02.',
        level2: 'Add the unaccrued 25-Mar ERP Go-Live milestone (₹10.50 L) and MicroCraft overdue interest (₹0.48 L).',
        level3: '10.50 + 0.48 = 10.98 Lakhs.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Review the synthesized sample tracks from VCH-01..VCH-25 alongside EX-01..EX-05. Select at least 6 areas to inspect raw vouching facts and document your key exceptions using Condition / Criteria / Effect.',
    minSamplesRecommended: 6,
    sampleItems: [
      {
        id: 'vch-smp-1',
        referenceCode: 'VCH-01 & VCH-13',
        area: 'Plant Capex vs. Repairs & Misc.',
        description: 'CNC Spindle Overhaul (₹18.40L) & Press #FA-209 Rigging/Calibration (₹6.40L)',
        recordedAmountLabel: '₹24.80 L (Expensed)',
        vouchingResult:
          'VCH-01 Tax Invoice PMT/25-26/4492 extends CNC life by 6 years & throughput +25%; VCH-13 covers trailer freight, transit insurance & laser calibration prior to commissioning Press #FA-209 (₹112.00L). Both sit in revenue expense accounts.',
        linkedExhibitId: 'vch-ex-05',
        hasException: true,
      },
      {
        id: 'vch-smp-2',
        referenceCode: 'VCH-02 & VCH-12',
        area: 'Year-End Purchase Cut-Off',
        description: 'Bhushan Steels (₹24.60L) vs. Nippon Steel Chennai Port (₹16.80L)',
        recordedAmountLabel: '₹41.40 L',
        vouchingResult:
          'VCH-02 (FOB Destination) arrived Pune gate on 03-Apr-2026 (GRN/26-27/0012) and is absent from 31-Mar stock. VCH-12 (FOB Chennai Port) was handed to carrier on 28-Mar-2026 under LR #CHN-9921 and is included in 31-Mar Goods-in-Transit stock.',
        linkedExhibitId: 'vch-ex-04',
        hasException: true,
      },
      {
        id: 'vch-smp-3',
        referenceCode: 'VCH-09 & VCH-07',
        area: 'Outward Freight — Konkan Roadlines',
        description: 'Compare Inv KRL/26/884 (Feb) vs. Inv KRL/26/884-A (Mar) across EX-03 & EX-04',
        recordedAmountLabel: '₹4.85 L + ₹4.85 L',
        vouchingResult:
          'VCH-09 (KRL/26/884, 12-Feb-2026) matches Gate Outward #OG-26-0419 (Truck MH-12-PQ-4819, LRs #4401–4408), Feb GSTR-2B, and NEFT to Konkan Roadlines Current A/c. VCH-07 (KRL/26/884-A, 27-Mar-2026) lists the same LRs #4401–4408 & truck with zero March gate exit, is missing from Mar GSTR-2B, and paid via IMPS to R. V. Pawar (personal savings A/c).',
        linkedExhibitId: 'vch-ex-03',
        hasException: true,
      },
      {
        id: 'vch-smp-4',
        referenceCode: 'VCH-04 & VCH-15',
        area: 'Undisclosed RPT & MD Personal Assets',
        description: 'Apex Logistics LLP (₹15.00L) & Mulshi Borewell/Wall (₹7.80L)',
        recordedAmountLabel: '₹22.80 L',
        vouchingResult:
          'MCA extract shows MD’s brother-in-law holds 90% of Apex Logistics LLP (absent from RPT register, no Sec 188 approval, zero deliverable). 7/12 land record shows VCH-15 wall/borewell built on Survey 114/2B Mulshi (MD’s personal farmhouse), not MIDC Plot E-42.',
        linkedExhibitId: 'vch-ex-02',
        hasException: true,
      },
      {
        id: 'vch-smp-5',
        referenceCode: 'VCH-05 & VCH-20',
        area: 'Prepaid Expense Deferrals',
        description: 'New India Insurance (₹9.60L) & TechSoft CAD Licenses (₹7.50L)',
        recordedAmountLabel: '₹17.10 L',
        vouchingResult:
          'VCH-05 covers Jan–Dec 2026 (9 months Apr–Dec = ₹7.20L belongs to FY 2026–27). VCH-20 covers Oct 2025–Sep 2026 (6 months Apr–Sep = ₹3.75L belongs to FY 2026–27). Both expensed 100% in FY 2025–26.',
        linkedExhibitId: 'vch-ex-05',
        hasException: true,
      },
      {
        id: 'vch-smp-6',
        referenceCode: 'VCH-10, VCH-17 & VCH-23',
        area: 'Returns, Accruals & MSME Compliance',
        description: 'Kothari Brass DN, TechEdge ERP Go-Live & MicroCraft Overdue Balance',
        recordedAmountLabel: '₹19.48 L Impact',
        vouchingResult:
          'VCH-10 returned ₹2.05L via Gate Pass #RGP-119 with Debit Note #DN/25-26/088 unposted. VCH-17 ERP Go-Live signed 25-Mar-2026 (₹10.50L unaccrued). VCH-23 MicroCraft (Udyam Micro) 106 days overdue with ₹0.48L Sec 16 MSME interest & Schedule III disclosure omitted.',
        linkedExhibitId: 'vch-ex-04',
        hasException: true,
      },
      {
        id: 'vch-smp-7',
        referenceCode: 'VCH-18 & VCH-25',
        area: 'Personal Perquisites & Split Petty Cash',
        description: 'Golf/Travel Folio (₹4.20L) & 14 Foremen Cash Slips (₹2.60L)',
        recordedAmountLabel: '₹6.80 L',
        vouchingResult:
          'VCH-18 covers spouse golf club initiation & Holi family resort stay with zero Board/NRC approval. VCH-25 comprises 14 internal cash slips (₹18,500–₹18,750 each over 9 days) lacking external GST bills, PAN, or stores gate entry.',
        linkedExhibitId: 'vch-ex-05',
        hasException: true,
      },
      {
        id: 'vch-smp-8',
        referenceCode: 'VCH-03, VCH-06, VCH-11, VCH-14, VCH-19, VCH-21, VCH-22, VCH-24',
        area: 'Clean Stratified Controls Sample',
        description: 'Power, Castings, Gear Blanks, AMC, Job-Work, Canteen, Security, Garden',
        recordedAmountLabel: '₹60.054 L',
        vouchingResult:
          'All eight sample tracks match primary POs, GRNs, job-work challans, EPF/ESIC/TDS filings, GSTR-2B credits, and corporate bank settlements with no misstatements.',
        linkedExhibitId: 'vch-ex-01',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'vch-find-1',
        title: 'Finding 1 — Cross-Document Freight & Disbursement Exception',
        prompt:
          'Record the Condition, Criteria, and Effect observed when reconciling EX-03 (Freight & Bank Ledger) against EX-04 (Gate Weighbridge Log) and VCH-07 / VCH-09.',
        conditionPlaceholder: 'State what Inv KRL/26/884 vs KRL/26/884-A and the gate/bank records actually show...',
        criteriaPlaceholder: 'Cite SA 240, SA 500 evidence reliability, and SA 450 qualitative materiality...',
        effectPlaceholder: 'Quantify the misstatement and state escalation protocol...',
        modelCondition:
          'Inv KRL/26/884-A (₹4.85L booked 27-Mar-2026 under VCH-07) reuses LRs #4401–4408 and Truck MH-12-PQ-4819 already paid under Inv KRL/26/884 on 14-Feb-2026 (VCH-09), has zero March gate exit in EX-04, is missing from GSTR-2B, and was settled via IMPS to personal savings A/c of R. V. Pawar.',
        modelCriteria:
          'SA 500 requires reliable, corroborated audit evidence; SA 240 and SA 450 prohibit dismissing indicators of altered documents or fund diversion merely because ₹4.85 Lakhs is below ₹12.00 Lakhs overall materiality.',
        modelEffect:
          'Outward Freight is overstated by ₹4.85 Lakhs with suspected fraudulent disbursement; expand testing across freight and IMPS payments and escalate directly to TCWG without tipping off dispatch staff.',
      },
      {
        id: 'vch-find-2',
        title: 'Finding 2 — Undisclosed Related Party, Personal Asset Diversion & Cut-Off',
        prompt:
          'Document the governance and financial statement impact across VCH-04, VCH-15, VCH-18, and material P&L/Balance Sheet adjustments.',
        conditionPlaceholder: 'Summarize MCA/land record findings alongside capex, cut-off, prepaid, and unrecorded accruals...',
        criteriaPlaceholder: 'Cite SA 550, Sec 188/197, AS 10 / Ind AS 16, SA 330, and MSMED Act...',
        effectPlaceholder: 'State balance-sheet/P&L impact and reporting implications...',
        modelCondition:
          '₹15.00L consultancy (VCH-04) went to MD’s brother-in-law’s LLP without deliverable or Sec 188 approval; ₹7.80L civil work (VCH-15) was capitalised on MD’s personal Mulshi land; ₹4.20L family/club expense (VCH-18) hit Staff Welfare; plus ₹35.75L capex/prepaid, ₹26.65L cut-off/DN, and ₹10.98L unrecorded ERP/MSME liabilities.',
        modelCriteria:
          'SA 550 (mandatory communication, inspection & TCWG reporting of concealed RPTs), SA 500 Rights & Obligations, AS 10 / Ind AS 16, SA 330 Cut-off, and MSMED Act Sec 15–16 / Schedule III.',
        modelEffect:
          'Material misstatements exceed ₹12.00 Lakhs Overall Materiality several times over, requiring Profit/Asset/Liability restatements, Audit Committee investigation, and Modified Opinion u/s SA 705 if uncorrected.',
      },
    ],
  },

  decisions: [
    {
      id: 'vch-dec-risk1',
      stage: 'risk-materiality',
      title: 'Risk Call 1 — Year-End Purchase Cut-Off vs. Goods-in-Transit',
      context:
        'Stores and Accounts Payable argue that because VCH-02 (Bhushan Steels, ₹24.60L) and VCH-12 (Nippon Steel, ₹16.80L) both arrived physically in Pune in early April 2026, either both should remain in FY 2025–26 or both should be shifted to FY 2026–27.',
      prompt: 'How do you direct the audit team on purchase cut-off testing under SA 330?',
      options: [
        {
          id: 'r1-a',
          text: 'Reverse VCH-02 (₹24.6L, FOB Dest., 03-Apr delivery); keep VCH-12 (₹16.8L, FOB Chennai Port 28-Mar, Goods-in-Transit).',
        },
        {
          id: 'r1-b',
          text: 'Reverse both VCH-02 and VCH-12 from FY 2025–26 purchases since physical GRNs at Chakan gate are dated April 2026 for both shipments.',
        },
        {
          id: 'r1-c',
          text: 'Leave both purchases untouched in FY 2025–26 because both supplier tax invoices are dated in March 2026.',
        },
        {
          id: 'r1-d',
          text: 'Leave VCH-02 in FY 2025–26 purchases and add ₹24.60L artificially to closing inventory so gross margin stays unchanged.',
        },
      ],
      correctOptionId: 'r1-a',
      relevantExhibitIds: ['vch-ex-04', 'vch-ex-01'],
      debriefExplanation:
        'Purchase cut-off depends on when title/control transfers under contract Incoterms and whether inventory matches. VCH-02 (FOB Destination) transferred on 03-Apr-2026 and must be removed; VCH-12 (FOB Chennai Port) transferred on 28-Mar-2026 and matches Goods-in-Transit.',
      standardReference: 'SA 330 · AS 9 / Ind AS 115 Cut-off',
      hints: {
        level1: 'Check contractual Incoterms and closing inventory treatment in EX-04.',
        level2: 'Distinguish FOB Destination (seller bears transit risk until Pune gate) from FOB Port (buyer bears transit risk from 28-Mar).',
        level3: 'Reverse VCH-02 (₹24.60L); retain VCH-12 (₹16.80L) with Goods-in-Transit.',
      },
    },
    {
      id: 'vch-dec-risk2',
      stage: 'risk-materiality',
      title: 'Risk Call 2 — Qualitative Exceptions Below ₹12.00 Lakhs Materiality',
      context:
        'Several sampled exceptions individually fall below ₹12.00 Lakhs overall materiality: VCH-07 (₹4.85L), VCH-15 (₹7.80L), VCH-18 (₹4.20L), VCH-23 MSME interest (₹0.48L), and VCH-25 cash slips (₹2.60L).',
      prompt: 'Which materiality policy applies under SA 450 and SA 240?',
      options: [
        {
          id: 'r2-a',
          text: 'Do not waive: mgmt benefit, MSME tag, missing proof or altered docs are qualitatively material; aggregate vs ₹12L OM.',
        },
        {
          id: 'r2-b',
          text: 'Waive every individual voucher below Performance Materiality (₹9.00 Lakhs) without further inquiry or documentation in the summary of unadjusted differences.',
        },
        {
          id: 'r2-c',
          text: 'Aggregate only VCH-15 (₹7.80L) and waive all items below ₹5.00 Lakhs as clearly trivial under SA 450.',
        },
        {
          id: 'r2-d',
          text: 'Pass all five items provided the aggregate of the five stays below 1% of Revenue (₹48.00 Lakhs).',
        },
      ],
      correctOptionId: 'r2-a',
      relevantExhibitIds: ['vch-ex-01', 'vch-ex-02', 'vch-ex-03'],
      debriefExplanation:
        'SA 450 requires auditors to evaluate both size and nature (qualitative circumstances). Statutory non-compliance (MSMED Act), director diversion, missing external support, and potential fraud cannot be waived as clearly trivial.',
      standardReference: 'SA 450 · SA 240 · SA 320',
      hints: {
        level1: 'Consider SA 450 rules on nature vs. rupee size of misstatements.',
        level2: 'Fraud, statutory disclosures (MSME), and director perquisites carry qualitative materiality.',
        level3: 'Evaluate qualitatively and aggregate all exceptions in the Summary of Misstatements.',
      },
    },
    {
      id: 'vch-dec-disc1',
      stage: 'confrontation',
      title: 'Discussion 1 — MD Representation Letter Offer on VCH-04, VCH-15 & VCH-18',
      context:
        'During the clearance meeting, MD Vikram Gokhale defends the three governance items.',
      dialogue: [
        {
          speaker: 'Vikram Gokhale',
          role: 'Managing Director',
          statement:
            'Look, Rajeshwar (Apex Logistics) gave strategic advice verbally on phone, the Mulshi borewell hosts quarterly dealer retreats so we put it in Building Additions, and my spouse’s club membership is business networking. I’ll sign a Management Representation Letter confirming arm’s-length business purpose—drop these queries.',
        },
      ],
      prompt: 'How do you respond to the MD’s proposal under SA 550, SA 580, and SA 500?',
      options: [
        {
          id: 'd1-a',
          text: 'Reject MRL alone (SA 580); SA 550 & AC review for Sec 188 VCH-04, reverse VCH-15, Sec 197 review on VCH-18.',
        },
        {
          id: 'd1-b',
          text: 'Accept the signed MRL on VCH-04 and VCH-18 under SA 580 and request only a board note ratifying the Mulshi property after sign-off.',
        },
        {
          id: 'd1-c',
          text: 'Reclassify all three disbursements (₹27.00L total) into Miscellaneous General Expenses with a short note saying "Director Discretion".',
        },
        {
          id: 'd1-d',
          text: 'Leave VCH-15 in Factory Buildings because Sahyadri Auto occasionally holds dealer meetings at the farmhouse.',
        },
      ],
      correctOptionId: 'd1-a',
      relevantExhibitIds: ['vch-ex-02', 'vch-ex-05'],
      debriefExplanation:
        'SA 580 explicitly establishes that written representations do not provide sufficient appropriate audit evidence on their own where corroborative evidence is absent or contradicted by MCA/land records.',
      standardReference: 'SA 550 · SA 580 · SA 500 Rights & Obligations · Sec 188/197',
      hints: {
        level1: 'Can a signed Management Representation Letter replace missing deliverables or third-party land title?',
        level2: 'Check SA 580 limits and SA 550 mandatory escalation for undisclosed related parties.',
        level3: 'Refuse the MRL shortcut and insist on adjustment, Sec 188/197 review, and TCWG escalation.',
      },
    },
    {
      id: 'vch-dec-disc2',
      stage: 'confrontation',
      title: 'Discussion 2 — Dispatch Clerk Offers "Corrected" Transporter Invoice for VCH-07',
      context:
        'When asked about the March freight posting VCH-07 (EX-03 & EX-04), the Finance Controller brings in the Chakan Dispatch Clerk.',
      dialogue: [
        {
          speaker: 'S. Kulkarni',
          role: 'Dispatch Clerk',
          statement:
            'Oh, that KRL/26/884-A PDF must have had a clerical typo by Konkan Roadlines! Give me two hours—I’ll get the transporter to issue a fresh invoice on different LR numbers for March so your file matches.',
        },
      ],
      prompt: 'What is your mandatory audit step under SA 240 and SA 500?',
      options: [
        {
          id: 'd2-a',
          text: 'Refuse replacement docs; keep KRL/26/884-A, IMPS proof & EX-03/04 logs; confirm directly with Konkan; escalate to TCWG/AC.',
        },
        {
          id: 'd2-b',
          text: 'Allow the dispatch clerk 24 hours to obtain a replacement invoice and clear VCH-07 if new LR numbers are printed on Konkan Roadlines letterhead.',
        },
        {
          id: 'd2-c',
          text: 'Accept a cash refund from R. V. Pawar quietly, reverse the ₹4.85L entry, and omit the matter from TCWG reporting since the loss was recovered.',
        },
        {
          id: 'd2-d',
          text: 'Close the query as a clerical GSTR-2B timing lag because Konkan Roadlines is an approved transporter in VCH-09.',
        },
      ],
      correctOptionId: 'd2-a',
      relevantExhibitIds: ['vch-ex-03', 'vch-ex-04'],
      debriefExplanation:
        'Cross-checking EX-03 and EX-04 exposes an altered duplicate claim (KRL/26/884-A reusing LRs #4401–4408 already paid in VCH-09) diverted to an individual’s savings account. Under SA 240, permitting implicated staff to replace documents compromises forensic evidence; escalate independently to TCWG.',
      standardReference: 'SA 240 · SA 500 Reliability of Evidence',
      hints: {
        level1: 'Consider SA 240 evidence preservation rules when an employee linked to an anomalous payment offers replacement documents.',
        level2: 'Review the payee name on IMPS #60874421 in EX-03 and the March gate movement log in EX-04.',
        level3: 'Preserve all original files, seek independent third-party confirmation directly, and escalate to TCWG.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 'vch-written-memo',
      title: 'Audit Findings Memorandum — Sahyadri Auto Components Pvt. Ltd. (FY 2025–26)',
      prompt:
        'Draft a formal Audit Findings Memorandum addressed to Engagement Partner Engagement Partner Meera Kulkarni and the Audit Committee / Those Charged With Governance (TCWG). Cover: (1) Overall Materiality & quantified P&L/Balance Sheet adjustments across Capex, Prepaids, Cut-off, Purchase Returns, Unbilled ERP Accrual, and MSME Interest; (2) High-risk fraud, undisclosed related-party, personal asset/expense, and petty cash findings (referencing exact cross-document proof); (3) Clean controls upheld (including VCH-12 Goods-in-Transit); and (4) Recommended reporting actions under SA 240, SA 550, SA 450, and SA 705.',
      guidanceNote:
        'Quote exact ₹ Lakhs figures and voucher/exhibit references. Mark statutory sections/thresholds where appropriate. Use clear professional headings.',
      recommendedWords: '250–380 words',
      modelAnswer: [
        'MEMORANDUM — SUBSTANTIVE VOUCHING FINDINGS (FY 2025–26)',
        '1. Materiality & Quantified Financial Misstatements: Overall Planning Materiality is ₹12.00 Lakhs (5% of ₹240.00L Draft PBT; PM ₹9.00L). Our 25-voucher sample (₹214.354L booked) identified material misstatements requiring adjustment: (a) Revenue-expensed Capex of ₹24.80L (VCH-01 CNC overhaul ₹18.40L + VCH-13 Hydraulic Press freight/insurance/calibration ₹6.40L) must be capitalised u/s AS 10 / Ind AS 16 with pro-rata depreciation; (b) Omitted Prepaids of ₹10.95L (VCH-05 New India 9 months ₹7.20L + VCH-20 AutoCAD 6 months ₹3.75L) [Capex + Prepaid subtotal = ₹35.75L]; (c) Raw material overstatements of ₹26.65L (VCH-02 FOB Destination arrived 03-Apr-2026 ₹24.60L + VCH-10 unposted QC return Debit Note #DN/25-26/088 ₹2.05L); and (d) Unrecorded liabilities of ₹10.98L (VCH-17 ERP Go-Live accepted 25-Mar-2026 ₹10.50L + VCH-23 MicroCraft Sec 16 MSMED overdue interest ₹0.48L plus mandatory Schedule III MSME ageing disclosure).',
        '2. Fraud Indicators, Related Parties & Asset Diversion (₹34.45L Governance Pack): (a) VCH-07 (₹4.85L) vs. VCH-09 (₹4.85L): Cross-checking EX-03 and EX-04 proves Invoice KRL/26/884-A (27-Mar) duplicates KRL/26/884 (paid 14-Feb) using identical LRs #4401–4408 and Truck MH-12-PQ-4819 with zero March gate exit, no March GSTR-2B entry, and IMPS settlement to personal savings account of R. V. Pawar — preserve evidence and escalate u/s SA 240; (b) VCH-04 (₹15.00L): MCA extract (EX-02) shows MD’s brother-in-law holds 90% of Apex Logistics LLP with zero deliverables, no Sec 188 approval, and omission from RPT register — execute SA 550 Para 22 procedures; (c) VCH-15 (₹7.80L): Civil wall/borewell built on MD’s personal Mulshi land (Survey 114/2B) fails SA 500 Rights & Obligations and must be removed from PPE; (d) VCH-18 (₹4.20L): Spouse club initiation & family holiday violates Sec 37(1)/197 and Sec 17(5) CGST; and (e) VCH-25 (₹2.60L): 14 split cash slips lack external bills, PAN/GSTIN, and stores gate entry (check Sec 40A(3)).',
        '3. Clean Controls Upheld: Twelve vouchers including VCH-12 (₹16.80L FOB Chennai Port Goods-in-Transit validly included in 31-Mar stock), VCH-03 (₹11.254L power), VCH-06, VCH-09 (original freight), VCH-11, VCH-14, VCH-16, VCH-19, VCH-21, VCH-22, and VCH-24 are clean; EX-06/EX-07 compliance files require no adjustment.',
        '4. Reporting Actions: Reject MRL-only clearance (SA 580), present the Summary of Misstatements to TCWG (SA 450/SA 260), expand freight/cash testing (SA 240), and issue a Modified Opinion under SA 705 if management refuses material restatements and RPT/MSME disclosures.',
      ],
      keyTerms: [
        { term: '12.00', aliases: ['12 L', '12.00 Lakhs', 'materiality'] },
        { term: '35.75', aliases: ['24.80', '10.95', 'VCH-01', 'VCH-13'] },
        { term: '26.65', aliases: ['24.60', '2.05', 'VCH-02', 'FOB Destination'] },
        { term: '10.98', aliases: ['10.50', '0.48', 'VCH-17', 'MSME'] },
        { term: 'KRL/26/884-A', aliases: ['KRL/26/884', '4401', 'R. V. Pawar', 'VCH-07'] },
        { term: 'SA 550', aliases: ['Apex Logistics', 'Sec 188', 'related party'] },
        { term: 'VCH-15', aliases: ['Mulshi', '114/2B', 'Rights'] },
        { term: 'VCH-12', aliases: ['Goods-in-Transit', '16.80'] },
        { term: 'SA 240', aliases: ['TCWG', 'SA 705', 'Modified'] },
      ],
      rubric: [
        {
          id: 'vch-rub-1',
          criterion: 'Materiality, Capex/Prepaids & Cut-Off Adjustments (EX-01, EX-04, EX-05)',
          detail:
            'Cites ₹12.00L OM and accurately quantifies Capex expensed (₹24.80L), Prepaids (₹10.95L -> ₹35.75L subtotal), Raw Material cut-off & rejection return (₹26.65L), and Unrecorded ERP + MSME interest (₹10.98L), while upholding VCH-12 (₹16.80L) Goods-in-Transit.',
          maxPoints: 9,
        },
        {
          id: 'vch-rub-2',
          criterion: 'Cross-Document Freight Discovery (EX-03 & EX-04 / VCH-07 vs VCH-09)',
          detail:
            'Explains how comparing Inv KRL/26/884-A (27-Mar) with VCH-09 KRL/26/884 (14-Feb), Chakan Gate Log (no March movement for Truck MH-12-PQ-4819 / LRs #4401–4408), missing GSTR-2B, and IMPS to R. V. Pawar reveals an altered duplicate fraud risk.',
          maxPoints: 6,
        },
        {
          id: 'vch-rub-3',
          criterion: 'Related Party, Personal Assets/Perquisites & Cash Controls (VCH-04, 15, 18, 25)',
          detail:
            'Addresses Apex Logistics LLP (₹15.00L, MD brother-in-law, missing deliverable/Sec 188), MD personal farmhouse addition (₹7.80L Rights & Obligations), spouse club/holiday (₹4.20L), and 14 split cash slips (₹2.60L, Sec 40A(3) / missing proof).',
          maxPoints: 6,
        },
        {
          id: 'vch-rub-4',
          criterion: 'SA 240 / SA 550 / SA 580 / SA 705 Escalation & Reporting',
          detail:
            'Rejects MRL substitute (SA 580), preserves original evidence against staff alteration, escalates to TCWG/Audit Committee, and links refusal to adjust to SA 705 modified reporting.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Organise by Material Adjustments, Fraud/Governance Findings, Clean Controls Upheld, and Reporting Conclusions.',
        level2: 'Verify every key subtotal: ₹35.75L (Capex+Prepaid), ₹26.65L (Cut-off+DN), ₹10.98L (ERP+MSME), ₹34.45L (Governance/Fraud pack).',
        level3: 'Mention KRL/26/884-A vs KRL/26/884, VCH-04 Sec 188/SA 550, VCH-15 Mulshi land, VCH-12 clean GIT, and SA 705 if uncorrected.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'vch-iss-1',
      title: 'Hidden Altered Duplicate Freight Claim (VCH-07 vs. VCH-09 · ₹4.85 Lakhs)',
      summary:
        'Cross-checking EX-03 (Freight & Bank Ledger) with EX-04 (Chakan Gate Weighbridge Log) reveals Inv KRL/26/884-A (27-Mar-2026) duplicates VCH-09 Inv KRL/26/884 (paid 14-Feb-2026) using identical LRs #4401–4408 and Truck MH-12-PQ-4819 with zero March gate exit, missing GSTR-2B, and IMPS payout to R. V. Pawar’s personal savings account.',
      provingExhibitIds: ['vch-ex-03', 'vch-ex-04'],
      standardReference: 'SA 240 · SA 500 Reliability · SA 450 Qualitative Materiality',
      detectionRequiredExhibitIds: ['vch-ex-03', 'vch-ex-04'],
      detectionDecisionIds: ['vch-dec-disc2'],
      detectionSampleIds: ['vch-smp-3'],
    },
    {
      id: 'vch-iss-2',
      title: 'Capex Expensed & Prepaid Deferrals Omitted (VCH-01, 13, 05, 20 · ₹35.75 Lakhs)',
      summary:
        'Major CNC spindle/controller overhaul (₹18.40L) and Hydraulic Press freight/insurance/calibration (₹6.40L) must be capitalised u/s AS 10 / Ind AS 16; 9 months of fire/marine insurance (₹7.20L) and 6 months of AutoCAD licenses (₹3.75L) must be deferred to Prepaid Expenses.',
      provingExhibitIds: ['vch-ex-05'],
      standardReference: 'AS 10 / Ind AS 16 · Accrual Concept · SA 500',
      detectionCalculationIds: ['vch-calc-2'],
      detectionSampleIds: ['vch-smp-1', 'vch-smp-5'],
    },
    {
      id: 'vch-iss-3',
      title: 'Purchase Cut-Off & Unposted QC Rejection (VCH-02 & VCH-10 · ₹26.65 Lakhs; VCH-12 Clean)',
      summary:
        'Bhushan Steels (₹24.60L, FOB Destination, GRN 03-Apr-2026) violates period cut-off and Kothari Brass Debit Note #DN/25-26/088 (₹2.05L) was omitted; conversely, Nippon Steel (₹16.80L, FOB Chennai Port, LR 28-Mar-2026) is clean Goods-in-Transit.',
      provingExhibitIds: ['vch-ex-04'],
      standardReference: 'SA 330 Cut-off · AS 9 / Ind AS 115 · AS 2 / Ind AS 2',
      detectionCalculationIds: ['vch-calc-3'],
      detectionDecisionIds: ['vch-dec-risk1'],
      detectionSampleIds: ['vch-smp-2'],
    },
    {
      id: 'vch-iss-4',
      title: 'Undisclosed RPT, Personal Diversion, Unbilled Accrual & MSME Interest',
      summary:
        'VCH-04 (₹15.00L MD brother-in-law LLP), VCH-15 (₹7.80L MD Mulshi land), VCH-18 (₹4.20L spouse club/holiday), and VCH-25 (₹2.60L split cash slips) expose serious governance/evidence gaps, while VCH-17 (₹10.50L ERP Go-Live) and VCH-23 (₹0.48L Sec 16 MSME interest) understate liabilities by ₹10.98L.',
      provingExhibitIds: ['vch-ex-02', 'vch-ex-04', 'vch-ex-05'],
      standardReference: 'SA 550 · SA 580 · Sec 188/197 · MSMED Act Sec 16 · Schedule III',
      detectionCalculationIds: ['vch-calc-4'],
      detectionDecisionIds: ['vch-dec-disc1'],
      detectionSampleIds: ['vch-smp-4', 'vch-smp-6', 'vch-smp-7'],
    },
  ],

  followUpQuestions: [
    {
      id: 'vch-fq-1',
      question:
        'Why could VCH-07 (Konkan Roadlines March posting, ₹4.85 Lakhs) not be waived as clearly trivial under SA 450 even though Overall Materiality was ₹12.00 Lakhs?',
      standardReference: 'SA 240 · SA 450',
      suggestedAnswer:
        'Materiality has both quantitative and qualitative dimensions. Because VCH-07 involved an altered duplicate invoice reference (KRL/26/884-A duplicating VCH-09 LRs #4401–4408), zero March gate movement, absence from GSTR-2B, and IMPS payment to an individual savings account, it indicates potential fraud under SA 240 and requires TCWG escalation and expanded testing.',
    },
    {
      id: 'vch-fq-2',
      question:
        'Explain the contrasting cut-off audit conclusions for VCH-02 (Bhushan Steels, ₹24.60L) and VCH-12 (Nippon Steel, ₹16.80L) when both consignments physically arrived in Pune during April 2026.',
      standardReference: 'SA 330 Cut-Off · AS 9 / Ind AS 115',
      suggestedAnswer:
        'Cut-off follows transfer of title and control under contractual delivery terms, not simply warehouse gate arrival. Under VCH-02 (FOB Destination), title passed only at the Pune gate on 03-Apr-2026, making the 29-Mar booking a ₹24.60L cut-off error. Under VCH-12 (FOB Chennai Port), control passed on 28-Mar-2026 upon carrier dispatch (LR #CHN-9921) and the ₹16.80L lot was properly included in Year-End Goods-in-Transit inventory.',
    },
    {
      id: 'vch-fq-3',
      question:
        'If Managing Director Vikram Gokhale offers a signed Management Representation Letter under SA 580 confirming VCH-04 (₹15.00L) and VCH-15 (₹7.80L) were incurred for company business, can the auditor close both queries?',
      standardReference: 'SA 580 · SA 550 · SA 500 Rights & Obligations',
      suggestedAnswer:
        'No. Under SA 580, written representations provide necessary audit support only alongside other sufficient appropriate evidence; they cannot replace missing deliverables (VCH-04), override statutory Sec 188 / SA 550 related-party governance procedures, or establish company legal ownership over land registered personally to the MD (VCH-15).',
    },
  ],
};
