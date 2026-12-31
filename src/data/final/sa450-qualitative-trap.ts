import type { FinalCaseDefinition } from './types';

export const SA450_QUALITATIVE_TRAP_CASE: FinalCaseDefinition = {
  id: 'sa450-qualitative-trap',
  clientId: 'ca-final-sa450',
  caseCode: 'FIN-SA450-QT',
  title: 'SA 450 — The Qualitative Trap',
  subtitle: 'Clearly Trivial Filtering, Qualitative Misstatements, Opening Rollover & TCWG Schedule',
  auditType: 'SA 450 — Evaluation of Misstatements Identified During the Audit',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 7,
    testing: 15,
    confrontation: 5,
    'written-report': 12,
    debrief: 6,
  },

  briefing: {
    clientName: 'Godavari Precision Engineering Ltd.',
    entityProfile: 'Listed Mid-Cap Auto & EV Precision Manufacturer · Nashik MIDC · ₹100.00 Cr Revenue',
    roleTitle: 'Engagement Manager (Statutory Audit — Closing Review)',
    reportingPeriod: 'FY 2025–26 (Year Ended 31 March 2026)',
    applicableStandards: [
      'SA 450 (Evaluation of Misstatements)',
      'SA 320 (Materiality)',
      'SA 240',
      'SA 265',
      'SA 580',
      'SA 705 (Revised)',
      'Ind AS 24',
      'Companies Act Sec. 188 & 197',
    ],
    background: [
      'Godavari Precision Engineering Ltd. (GPEL) manufactures high-tolerance CNC EV powertrain housings and transmission shafts in Nashik, Maharashtra. Facing automotive margin compression during FY 2025–26, management reported Revenue from Operations of ₹10,000.00 Lakhs (₹100.00 Cr) and a razor-thin Draft Profit Before Tax (PBT) of +₹18.00 Lakhs.',
      'Because FY 2025–26 PBT is compressed near break-even, the engagement team established Overall Materiality at ₹50.00 Lakhs (5% of 3-year normalized PBT of ₹1,000.00 Lakhs / 0.5% of Revenue under SA 320 ¶A4), Performance Materiality at 75% (₹37.50 Lakhs), and the Clearly Trivial threshold at 5% of Overall Materiality.',
      'Your fieldwork team completed a 30-transaction General Ledger vouching pack and collected payroll, utility, and prior-year closing files, but has not yet classified the exceptions, tested several flagged vouchers, or finalized the Schedule of Uncorrected Misstatements.',
      'CFO Meenakshi Subramanian has already emailed asking to close the audit tomorrow with an Unmodified Opinion, arguing that no individual item crosses the ₹50.00 Lakh threshold. You must independently interrogate every exhibit, perform your own recalculations, confront management, and issue the formal TCWG Schedule of Uncorrected Misstatements.',
    ],
    objectives: [
      'Apply SA 450 ¶5 and ¶A2 to separate genuine Clearly Trivial rounding differences from fraud indicators and omitted liabilities across the 30-transaction vouching pack and utility schedules.',
      'Cross-check General Ledger vouchers against Executive Payroll / NRC records and Prior-Year closing audit schedules to uncover classification concealments, related-party issues, and opening-balance rollovers.',
      'Quantify the aggregate Schedule of Uncorrected Misstatements, compute GPEL’s true Adjusted Profit/(Loss) Before Tax, and assess qualitative materiality triggers under SA 450 ¶11 & ¶A16.',
      'Refute management’s pushback across two confrontation rounds and draft the formal SA 450 Schedule of Uncorrected Misstatements and TCWG Cover Letter (SA 450 ¶12, ¶14 & ¶15).',
    ],
    financialSnapshot: [
      {
        label: 'Revenue from Operations',
        value: '₹10,000.00 L',
        sublabel: '₹100.00 Cr (FY 2025–26)',
      },
      {
        label: 'Draft Profit Before Tax',
        value: '+₹18.00 L',
        sublabel: 'Unaudited pre-adjustment P&L',
      },
      {
        label: 'Overall Materiality',
        value: '₹50.00 L',
        sublabel: '5% Normalized PBT / 0.5% Rev.',
      },
      {
        label: 'Clearly Trivial Benchmark',
        value: '5% of OM',
        sublabel: 'PM set at 75% (₹37.50 L)',
      },
    ],
    partnerMemo:
      'Engagement Partner Siddharth Kulkarni: "Do not rely on management’s summary of open audit points. Reconcile the 30-voucher pack line by line against the MSEDCL power bills, the NRC remuneration minutes, and last year’s audit workpapers. Under SA 450, numbers below ₹50 Lakhs can still break an audit opinion."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'FY 2025–26 Audit Vouching Pack — 30 Sampled General Ledger Transactions',
      category: 'Substantive Vouching Workpaper',
      date: '10 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Primary vouching evidence containing four critical leads amidst 25 clean vouchers and 1 trivial rounding item: TXN-005 (₹0.01 L / ₹1,000 stationery variance), TXN-009 (₹5.00 L fabricated PDF repair invoice INV-SFW-909), TXN-015 (only Jan MSEDCL ₹7.40 L paid, leaving Feb–Mar unrecorded), TXN-022 (₹20.00 L payment to Apex Brand Catalysts authorized solely by CEO without campaign deliverables), and TXN-027 (₹410.00 L Opening Stock carried forward verbatim from FY 2024–25).',
      summary:
        '30 sampled General Ledger transactions extracted from GPEL’s ERP across raw materials, utilities, repairs, marketing, payroll, stationery, and opening balances, showing audit vouching observations.',
      unitNote: 'All GL amounts in ₹ Lakhs (1 Lakh = ₹1,00,000).',
      columns: [
        { key: 'txnId', label: 'Txn ID', type: 'text', filterable: true },
        { key: 'date', label: 'Posting Date', type: 'date', filterable: true },
        { key: 'accountHead', label: 'GL Account Head', type: 'text', filterable: true },
        { key: 'party', label: 'Counterparty / Narration', type: 'text' },
        { key: 'voucherRef', label: 'Voucher / Doc Ref', type: 'text' },
        { key: 'amountLakhs', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
        { key: 'vouchingNote', label: 'Fieldwork Vouching Note', type: 'text' },
      ],
      rows: [
        {
          txnId: 'TXN-001',
          date: '2025-05-12',
          accountHead: 'Raw Materials Consumed',
          party: 'Kalyani Special Steels Ltd.',
          voucherRef: 'KSS/25-26/1104',
          amountLakhs: 184.5,
          vouchingNote: 'Clean: 3-way match to PO, weighbridge GRN, GST tax invoice & RTGS payment.',
        },
        {
          txnId: 'TXN-002',
          date: '2025-06-18',
          accountHead: 'Raw Materials Consumed',
          party: 'Bharat Forge Alloys Pvt. Ltd.',
          voucherRef: 'BFA/25-26/0482',
          amountLakhs: 142.5,
          vouchingNote: 'Clean: Material test certificate, e-Way bill, GRN & bank advice agree.',
        },
        {
          txnId: 'TXN-003',
          date: '2025-07-09',
          accountHead: 'CNC Tooling & Consumables',
          party: 'Sandvik Precision India Ltd.',
          voucherRef: 'SPI/25-26/8831',
          amountLakhs: 28.4,
          vouchingNote: 'Clean: Valid tax invoice, stores inward stamp & GSTR-2B match.',
        },
        {
          txnId: 'TXN-004',
          date: '2025-08-21',
          accountHead: 'Freight Outward',
          party: 'Western Ghats Freight Carriers',
          voucherRef: 'WGFC/25-26/319',
          amountLakhs: 19.6,
          vouchingNote: 'Clean: Lorry receipts & customer delivery PODs traced to dispatch register.',
        },
        {
          txnId: 'TXN-005',
          date: '2026-01-19',
          accountHead: 'Printing & Stationery',
          party: 'Deccan Paper Mart',
          voucherRef: 'STN-882',
          amountLakhs: 0.46,
          vouchingNote:
            'Variance ₹0.01 L (₹1,000): GL debited ₹46,000 (₹0.46 L); physical vendor tax invoice STN-882 reads ₹45,000 (₹0.45 L). Clerk confirmed keyboard transposition rounding error.',
        },
        {
          txnId: 'TXN-006',
          date: '2025-09-14',
          accountHead: 'Machinery Insurance',
          party: 'New India Assurance Co. Ltd.',
          voucherRef: 'NIA/POL/99210',
          amountLakhs: 14.2,
          vouchingNote: 'Clean: Annual industrial all-risk policy verified; prepaid portion amortized properly.',
        },
        {
          txnId: 'TXN-007',
          date: '2025-10-06',
          accountHead: 'Sub-Contract Machining',
          party: 'Ambad Heat Treatment Works',
          voucherRef: 'AHT/25-26/612',
          amountLakhs: 36.8,
          vouchingNote: 'Clean: Job-work challans (Sec. 143 GST) & inspection reports verified.',
        },
        {
          txnId: 'TXN-008',
          date: '2025-11-11',
          accountHead: 'Employee Benefits (Plant)',
          party: 'November Plant Payroll Batch',
          voucherRef: 'PAY/NOV/2025',
          amountLakhs: 64.5,
          vouchingNote: 'Clean: Reconciles to EPFO/ESIC challans and bank salary upload file.',
        },
        {
          txnId: 'TXN-009',
          date: '2026-02-14',
          accountHead: 'Repairs & Maintenance',
          party: 'Surya Fabrication Works',
          voucherRef: 'INV-SFW-909 (PDF)',
          amountLakhs: 5.0,
          vouchingNote:
            'Exception: Hydraulic Press #4 overhaul observed on shop floor and RTGS ₹5.00 L cleared to Surya Fabrication Works, but original bill was lost; Accounts Clerk uploaded PDF INV-SFW-909 dated Sunday 15 Feb 2026 with invalid GSTIN checksum and mismatched font to clear AP audit gate.',
        },
        {
          txnId: 'TXN-010',
          date: '2025-11-28',
          accountHead: 'Finance Costs',
          party: 'National Industrial Bank — CC Interest',
          voucherRef: 'National Industrial Bank/INT/NOV25',
          amountLakhs: 48.0,
          vouchingNote: 'Clean: Ties directly to National Industrial Bank working-capital bank statement debit advice.',
        },
        {
          txnId: 'TXN-011',
          date: '2025-12-08',
          accountHead: 'Raw Materials Consumed',
          party: 'Mahindra Sanyo Special Steel',
          voucherRef: 'MSS/25-26/4419',
          amountLakhs: 215.0,
          vouchingNote: 'Clean: Full 3-way match and post-payment bank reconciliation verified.',
        },
        {
          txnId: 'TXN-012',
          date: '2025-12-19',
          accountHead: 'Security & Guard Services',
          party: 'Sahyadri Industrial Security',
          voucherRef: 'SIS/25-26/771',
          amountLakhs: 6.4,
          vouchingNote: 'Clean: Monthly deployment attendance sheet & GST invoice agree.',
        },
        {
          txnId: 'TXN-013',
          date: '2025-12-30',
          accountHead: 'Export Packing & Crating',
          party: 'Konkan Timber & Pallets',
          voucherRef: 'KTP/25-26/208',
          amountLakhs: 11.75,
          vouchingNote: 'Clean: Stores receipt & export shipping bill packing specs agree.',
        },
        {
          txnId: 'TXN-014',
          date: '2026-01-09',
          accountHead: 'CNC Coolant & Lubricants',
          party: 'Castrol Industrial India',
          voucherRef: 'CII/26/1904',
          amountLakhs: 16.9,
          vouchingNote: 'Clean: 3-way match to barrel count in stores ledger.',
        },
        {
          txnId: 'TXN-015',
          date: '2026-02-05',
          accountHead: 'Power & Fuel',
          party: 'MSEDCL HT Consumer #440192 (Jan 2026)',
          voucherRef: 'MSEDCL/JAN26',
          amountLakhs: 7.4,
          vouchingNote:
            'Jan 2026 bill paid cleanly via RTGS. Observation: Power & Fuel GL (total ₹72.20 L YTD) shows ZERO postings or year-end accrual entries for Feb 2026 or Mar 2026 MSEDCL electricity bills.',
        },
        {
          txnId: 'TXN-016',
          date: '2026-01-24',
          accountHead: 'IT & ERP Maintenance',
          party: 'Infosys FinOps Support Desk',
          voucherRef: 'IFS/AMC/Q4',
          amountLakhs: 9.5,
          vouchingNote: 'Clean: Annual AMC contract schedule & Q4 quarterly invoice match.',
        },
        {
          txnId: 'TXN-017',
          date: '2026-01-31',
          accountHead: 'Employee Benefits (HO)',
          party: 'January Corporate Payroll Batch',
          voucherRef: 'PAY/JAN/2026',
          amountLakhs: 71.2,
          vouchingNote: 'Clean: Reconciles to payroll register, TDS 24Q & bank disbursement.',
        },
        {
          txnId: 'TXN-018',
          date: '2026-02-09',
          accountHead: 'Raw Materials Consumed',
          party: 'Jindal Stainless Forgings',
          voucherRef: 'JSF/26/7102',
          amountLakhs: 192.3,
          vouchingNote: 'Clean: Weighbridge slip, excise/GST invoice & bank debit match.',
        },
        {
          txnId: 'TXN-019',
          date: '2026-02-19',
          accountHead: 'Quality Testing & Calibration',
          party: 'NABL Metrology Labs Pune',
          voucherRef: 'NML/26/054',
          amountLakhs: 12.8,
          vouchingNote: 'Clean: Calibration certificates and NEFT remittance verified.',
        },
        {
          txnId: 'TXN-020',
          date: '2026-02-26',
          accountHead: 'Legal & Secretarial Fees',
          party: 'Deshpande Corporate Law LLP',
          voucherRef: 'DCL/26/089',
          amountLakhs: 8.5,
          vouchingNote: 'Clean: Retainer agreement & SEBI LODR compliance bills match.',
        },
        {
          txnId: 'TXN-021',
          date: '2026-03-04',
          accountHead: 'Waste & Coolant Disposal',
          party: 'Maharashtra Enviro Care Ltd.',
          voucherRef: 'MEC/26/331',
          amountLakhs: 4.8,
          vouchingNote: 'Clean: MPCB hazardous manifest & tax invoice verified.',
        },
        {
          txnId: 'TXN-022',
          date: '2026-03-18',
          accountHead: 'Marketing & Promotion',
          party: 'Apex Brand Catalysts (Prop. M. Deshmukh)',
          voucherRef: 'ABC-2026-031',
          amountLakhs: 20.0,
          vouchingNote:
            'Exception: Booked as "Strategic EV OEM Branding Campaign" under Other Expenses. Approved solely by CEO Rajiv Deshmukh without Marketing VP sign-off, tender, or campaign deliverables; bank mandate traces to joint household account.',
        },
        {
          txnId: 'TXN-023',
          date: '2026-03-19',
          accountHead: 'Sales Commission (OEM)',
          party: 'AutoDrive Distributors South',
          voucherRef: 'ADS/COM/26',
          amountLakhs: 13.4,
          vouchingNote: 'Clean: Agreement 2% commission rate matches confirmed OEM dispatches.',
        },
        {
          txnId: 'TXN-024',
          date: '2026-03-23',
          accountHead: 'Travelling & Conveyance',
          party: 'Corporate Travel Desk March Batch',
          voucherRef: 'TRV/MAR/26',
          amountLakhs: 5.9,
          vouchingNote: 'Clean: Air tickets & hotel GST folios reconciled to travel policy.',
        },
        {
          txnId: 'TXN-025',
          date: '2026-03-26',
          accountHead: 'Statutory Audit Fee Provision',
          party: 'Kulkarni & Associates LLP',
          voucherRef: 'JV/AUD/0326',
          amountLakhs: 12.0,
          vouchingNote: 'Clean: Matches engagement letter fee approved by Audit Committee.',
        },
        {
          txnId: 'TXN-026',
          date: '2026-03-28',
          accountHead: 'Staff Canteen & Bus Subsidy',
          party: 'Sahyadri Hospitality & Fleet',
          voucherRef: 'SHF/MAR/26',
          amountLakhs: 0.35,
          vouchingNote: 'Clean: Ties to EX-07 monthly canteen & bus schedule (12 × ₹0.35 L = ₹4.20 L).',
        },
        {
          txnId: 'TXN-027',
          date: '2025-04-01',
          accountHead: 'Opening Inventory (WIP & FG)',
          party: 'Opening Balance Carry-Forward',
          voucherRef: 'OB/INV/2025-26',
          amountLakhs: 410.0,
          vouchingNote:
            'Opening stock debited to COGS at ₹410.00 L per FY 2024–25 closing trial balance. Needs cross-check against FY 2024–25 Schedule of Uncorrected Misstatements (EX-04).',
        },
        {
          txnId: 'TXN-028',
          date: '2026-03-30',
          accountHead: 'Depreciation & Amortization',
          party: 'FY 2025–26 Q4 Schedule II Charge',
          voucherRef: 'JV/DEP/Q4-26',
          amountLakhs: 105.0,
          vouchingNote: 'Clean: Fixed asset register recalculation matches Schedule II useful lives.',
        },
        {
          txnId: 'TXN-029',
          date: '2026-03-31',
          accountHead: 'Finance Costs',
          party: 'National Industrial Bank Term Loan & CC March Accrual',
          voucherRef: 'National Industrial Bank/INT/MAR26',
          amountLakhs: 49.5,
          vouchingNote: 'Clean: Bank interest certificate & loan amortization schedule match.',
        },
        {
          txnId: 'TXN-030',
          date: '2026-03-31',
          accountHead: 'Closing Inventory (WIP & FG)',
          party: 'Year-End Physical Stock Valuation',
          voucherRef: 'CL/INV/2025-26',
          amountLakhs: 460.0,
          vouchingNote:
            'Clean: Physical inventory count observed 31 Mar 2026; NRV and FIFO cost tests passed at ₹460.00 L.',
        },
      ],
      footnote:
        'Summary of Draft GL totals reflected in EX-04 P&L: Opening Stock ₹410.00 L, Closing Stock ₹460.00 L, Power & Fuel YTD ₹72.20 L, Employee Benefits YTD ₹840.00 L.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Executive Payroll Register, NRC Minutes & CEO Bonus Correspondence',
      category: 'Payroll & Governance File',
      date: '20 March 2026',
      kind: 'document',
      issuer: 'Human Resources & Nomination and Remuneration Committee (NRC), GPEL',
      referenceNo: 'HR-KMP-NRC-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves TXN-022 (₹20.00 L booked under Marketing & Promotion to Apex Brand Catalysts) is actually an unapproved CEO performance bonus routed to his spouse’s proprietorship after the NRC explicitly rejected variable bonuses on 10 March 2026—triggering SA 450 ¶11 & ¶A16 qualitative materiality, Ind AS 24 RPT concealment, and Companies Act Sec. 188 / Sec. 197 breaches.',
      summary:
        'FY 2025–26 KMP payroll breakdown (reconciling to ₹840.00 L Employee Benefits Expense), NRC resolution rejecting FY 2025–26 variable CEO bonus, and internal HR bonus memo.',
      sections: [
        {
          heading: '1. FY 2025–26 Employee Benefits & KMP Remuneration Reconciliation',
          paragraphs: [
            'Total Employee Benefits Expense booked in FY 2025–26 Draft Statement of Profit & Loss: ₹840.00 Lakhs (Plant Wages & Salaries ₹612.00 L; Corporate & Engineering Staff ₹108.00 L; Managing Director & CEO Rajiv Deshmukh fixed remuneration ₹120.00 L).',
            'CEO Terms Approved by NRC & Shareholders (AGM Special Resolution, Sec. 197): Fixed CTC ₹120.00 Lakhs p.a., PLUS an annual variable performance bonus of ₹20.00 Lakhs payable ONLY if Audited PBT equals or exceeds ₹50.00 Lakhs and is formally ratified by the Nomination & Remuneration Committee (NRC).',
          ],
        },
        {
          heading: '2. NRC Meeting Extract (10 March 2026) — Variable Bonus Rejected',
          paragraphs: [
            'Resolution NRC/2025-26/14: "Having reviewed the Q4 projected PBT of ~₹18.00 Lakhs—substantially below the ₹50.00 Lakhs minimum hurdle—the Nomination & Remuneration Committee resolves that ZERO (₹0) variable performance bonus is approved or payable to Managing Director & CEO Rajiv Deshmukh for FY 2025–26."',
          ],
        },
        {
          heading: '3. Confidential Internal HR-to-Treasury Instruction (16 March 2026)',
          paragraphs: [
            'Internal Note #HR-KMP-11 (marked "CEO Eyes Only", recovered from KMP payroll folder): "Per MD’s directive following NRC freeze, the ₹20.00 Lakhs FY26 retention/bonus entitlement is NOT to be routed through Employee Benefits or KMP disclosures. Release ₹20.00 Lakhs on 18 March 2026 against Invoice #ABC-2026-031 from Apex Brand Catalysts (Proprietor: Meera Deshmukh, spouse of MD; joint household bank account) and debit GL 6410 Marketing & Promotion."',
            'Cross-check note: Invoice #ABC-2026-031 corresponds exactly to TXN-022 (₹20.00 Lakhs) in EX-01. Apex Brand Catalysts is NOT listed in GPEL’s Related Party Register or Board Omnibus RPT approvals under Section 188 / Ind AS 24.',
          ],
        },
      ],
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'MSEDCL Industrial Electricity Bills & Power Expense Reconciliation (FY 2025–26)',
      category: 'Utility Bills & Accrual Check',
      date: '04 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves GPEL received physical and portal electricity bills for Feb 2026 (₹7.60 L) and Mar 2026 (₹7.40 L) totaling ₹15.00 L consumed before 31 March 2026, neither of which was recorded or accrued in the Power & Fuel GL (₹72.20 L YTD booked vs ₹87.20 L actual incurred).',
      summary:
        'Complete 12-month schedule of MSEDCL High-Tension Industrial Meter #440192 electricity bills for GPEL’s Nashik MIDC plant, showing amounts billed, GL posting status, and payment dates.',
      unitNote: 'Amounts in ₹ Lakhs.',
      columns: [
        { key: 'billingMonth', label: 'Billing Month', type: 'text', filterable: true },
        { key: 'billNo', label: 'MSEDCL Bill Ref', type: 'text' },
        { key: 'unitsKwh', label: 'Metered kWh', type: 'number', align: 'right' },
        { key: 'billAmount', label: 'Billed Amt (₹ L)', type: 'currency', align: 'right' },
        { key: 'glPosted', label: 'GL Recorded (₹ L)', type: 'currency', align: 'right' },
        { key: 'glStatus', label: 'GL / Payment Status as on 31 Mar 2026', type: 'text', filterable: true },
      ],
      rows: [
        {
          billingMonth: 'Apr–Dec 2025 (9 Mos)',
          billNo: 'MSEDCL/2025/04–12',
          unitsKwh: 720000,
          billAmount: 64.8,
          glPosted: 64.8,
          glStatus: 'Paid & Recorded in GL (avg ₹7.20 L/mo)',
        },
        {
          billingMonth: 'January 2026',
          billNo: 'MSEDCL/JAN26/440192',
          unitsKwh: 82200,
          billAmount: 7.4,
          glPosted: 7.4,
          glStatus: 'Paid 05 Feb 2026 via TXN-015',
        },
        {
          billingMonth: 'February 2026',
          billNo: 'MSEDCL/FEB26/440192',
          unitsKwh: 84450,
          billAmount: 7.6,
          glPosted: 0.0,
          glStatus: 'UNPAID & UNACCRUED — Held in Plant Admin inbox for demand-factor check',
        },
        {
          billingMonth: 'March 2026',
          billNo: 'MSEDCL/MAR26/440192',
          unitsKwh: 82100,
          billAmount: 7.4,
          glPosted: 0.0,
          glStatus: 'UNPAID & UNACCRUED — Meter read 31 Mar 2026; e-bill downloaded 03 Apr 2026',
        },
      ],
      footnote:
        'Total FY 2025–26 MSEDCL electricity consumed = ₹87.20 L. Recorded in Draft P&L Power & Fuel = ₹72.20 L (₹64.80 L + ₹7.40 L). Unrecorded liability = ₹7.60 L + ₹7.40 L = ₹15.00 L.',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Prior-Year Audit Schedule (FY 2024–25) & Draft FY 2025–26 Financial Extract',
      category: 'Prior-Year Workpaper & Draft FS',
      date: '08 April 2026',
      kind: 'document',
      issuer: 'Kulkarni & Associates LLP / GPEL Accounts Department',
      referenceNo: 'WP-PY-450-2025 & DRAFT-FS-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-check exhibit combining FY 2024–25 uncorrected misstatement PY-01 (₹10.00 L closing stock understatement carried into FY 2025–26 Opening Stock of ₹410.00 L, overstating current PBT by ₹10.00 L) with GPEL’s Draft FY 2025–26 PBT (+₹18.00 L) and National Industrial Bank’s >₹0 PBT covenant—revealing that adjusting both the ₹15.00 L electricity omission and the ₹10.00 L prior-year stock rollover turns GPEL’s +₹18.00 L Profit into a −₹7.00 L Pre-Tax Loss.',
      summary:
        'Extracts from the signed FY 2024–25 Schedule of Uncorrected Misstatements together with GPEL’s Draft Statement of Profit & Loss for FY 2025–26 and working-capital facility terms.',
      sections: [
        {
          heading: 'Part A — Prior-Year (FY 2024–25) Schedule of Uncorrected Misstatements',
          paragraphs: [
            'Context (FY 2024–25): Draft PBT was ₹950.00 Lakhs; Overall Materiality was ₹47.50 Lakhs. One uncorrected misstatement was waived by management as immaterial and documented on PY WP-450:',
            'Item PY-01 — Closing Inventory Understatement (₹10.00 Lakhs): Goods-in-process at Ambad subcontracting yard worth ₹10.00 Lakhs on 31 March 2025 were omitted from the FY 2024–25 closing stock ledger (booked closing stock: ₹410.00 Lakhs vs. verified physical closing stock: ₹420.00 Lakhs). Because FY 2024–25 PBT was ₹950.00 Lakhs, ₹10.00 Lakhs was waived without adjusting the books.',
            'Rollover Status into FY 2025–26: Per TXN-027 in EX-01, management carried forward the unadjusted ₹410.00 Lakhs figure as FY 2025–26 Opening Stock (instead of ₹420.00 Lakhs). Under the Rollover Method, understating Opening Stock by ₹10.00 Lakhs understates current-year Cost of Goods Sold by ₹10.00 Lakhs (assuming clean Closing Stock at 31 March 2026 of ₹460.00 Lakhs per TXN-030).',
          ],
        },
        {
          heading: 'Part B — Draft Statement of Profit & Loss (FY 2025–26, Unadjusted)',
          paragraphs: [
            'Revenue from Operations: ₹10,000.00 Lakhs.',
            'Cost of Materials & Changes in Inventories: Opening Stock ₹410.00 L + Net Purchases ₹6,890.00 L − Closing Stock ₹460.00 L = ₹6,840.00 Lakhs.',
            'Employee Benefits Expense: ₹840.00 Lakhs (reconciles to EX-02).',
            'Power & Fuel: ₹72.20 Lakhs (reconciles to EX-03 booked total).',
            'Other Expenses (incl. Repairs ₹5.00 L TXN-009, Stationery ₹0.46 L TXN-005, Marketing ₹20.00 L TXN-022): ₹1,629.80 Lakhs.',
            'Finance Costs & Depreciation: ₹600.00 Lakhs.',
            'Total Draft Expenses = ₹9,982.00 Lakhs. Draft Profit Before Tax (PBT) = ₹10,000.00 L − ₹9,982.00 L = +₹18.00 Lakhs.',
          ],
        },
        {
          heading: 'Part C — Banking Facility Covenant Note (Note 14 to Draft Financials)',
          paragraphs: [
            'National Industrial Bank Working Capital Cash Credit Limit (₹35.00 Cr sanctioned): Annual renewal covenant stipulates that GPEL must maintain positive Profit Before Tax (> ₹0.00 Lakhs) on audited financial statements. Any pre-tax loss triggers an automatic +150 bps interest step-up and collateral margin enhancement.',
          ],
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'CFO Closing Email & Draft Management Representation Proposal',
      category: 'Client Correspondence',
      date: '12 April 2026',
      kind: 'email',
      subject: 'Closing FY 2025–26 Audit Tomorrow — Unadjusted Summary & Clean Opinion Request',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents CFO Meenakshi Subramanian’s quantitative-only dismissal ("₹5L + ₹15L + ₹20L = ₹40L < ₹50L materiality") and her request to exclude the ₹10L prior-year item and omit the Schedule of Uncorrected Misstatements from the Audit Committee pack.',
      summary:
        'Email from GPEL’s CFO summarizing management’s position on open audit adjustments and requesting an Unmodified Opinion without formal TCWG misstatement reporting.',
      thread: [
        {
          id: 'msg-cfo-1',
          from: 'Meenakshi Subramanian <cfo@godavariprecision.in> (CFO, GPEL)',
          to: 'Engagement Manager & Partner <audit@kulkarni-partners.in>',
          cc: 'Rajiv Deshmukh <md@godavariprecision.in>',
          timestamp: '12 Apr 2026, 17:45 IST',
          body: [
            'Dear Audit Team,',
            'Our Board and Audit Committee meet tomorrow morning to approve FY 2025–26 accounts so we can submit audited numbers to National Industrial Bank for our ₹35 Cr Cash Credit renewal.',
            'Even if you add up the three items your juniors flagged—the ₹5.00 L press repair invoice (which was a genuine repair even if the clerk recreated the PDF), the ₹15.00 L Feb–Mar MSEDCL bills, and the ₹20.00 L Apex Brand Catalysts marketing bill (which is already expensed in P&L anyway)—their gross sum is only ₹40.00 Lakhs, comfortably below your ₹50.00 Lakh Overall Materiality! And the ₹1,000 stationery rounding is obviously trivial.',
            'As for the ₹10.00 Lakh inventory point from FY 2024–25, that belongs to last year’s signed audit—it cannot be dragged into FY 2025–26. Please sign a Clean Audit Report tomorrow, waive these items without adjustments, and keep this list out of the formal Audit Committee presentation so we do not trigger unnecessary National Industrial Bank covenant questions.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'ISO 9001:2015 Surveillance & CNC Calibration Audit Certificate',
      category: 'Quality & Plant Compliance',
      date: '15 February 2026',
      kind: 'document',
      issuer: 'TÜV Rheinland India Pvt. Ltd.',
      referenceNo: 'ISO-9001-NSK-2026-02',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. ISO 9001:2015 manufacturing quality surveillance with zero non-conformities has no connection to SA 450 financial misstatement evaluation, KMP remuneration, or inventory rollovers.',
      summary:
        'Annual surveillance certificate confirming GPEL’s Nashik CNC machining lines passed ISO 9001:2015 quality and coordinate-measuring-machine calibration standards.',
      sections: [
        {
          heading: 'Surveillance Audit Outcome',
          paragraphs: [
            'Scope: Manufacture of precision-machined aluminium and alloy steel housings for EV powertrains and commercial transmissions. Surveillance audit conducted 12–13 February 2026 across Plants 1 and 2.',
            'Finding: Zero major or minor non-conformities observed. Certificate remains valid through 14 February 2028.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Staff Bus Fleet & Industrial Canteen Subsidy Schedule (FY 2025–26)',
      category: 'Routine Expense Sub-Ledger',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine monthly staff transport and canteen subsidy payments of ₹0.35 L per month (₹4.20 L annual) tie 100% to TXN-026, vendor GST filings, and bank statements with zero misstatement.',
      summary:
        'Monthly reconciliation of GPEL’s Nashik plant worker shuttle bus and subsidized industrial canteen charges paid to Sahyadri Hospitality & Fleet.',
      unitNote: 'Amounts in ₹ Lakhs.',
      columns: [
        { key: 'period', label: 'Quarter / Period', type: 'text' },
        { key: 'invoiceRef', label: 'Vendor GST Invoice Series', type: 'text' },
        { key: 'billedLakhs', label: 'Billed (₹ L)', type: 'currency', align: 'right' },
        { key: 'glBookedLakhs', label: 'GL Posted (₹ L)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Reconciliation Status', type: 'text' },
      ],
      rows: [
        { period: 'Q1 (Apr–Jun 2025)', invoiceRef: 'SHF/25/01–03', billedLakhs: 1.05, glBookedLakhs: 1.05, status: 'Clean & Paid' },
        { period: 'Q2 (Jul–Sep 2025)', invoiceRef: 'SHF/25/04–06', billedLakhs: 1.05, glBookedLakhs: 1.05, status: 'Clean & Paid' },
        { period: 'Q3 (Oct–Dec 2025)', invoiceRef: 'SHF/25/07–09', billedLakhs: 1.05, glBookedLakhs: 1.05, status: 'Clean & Paid' },
        { period: 'Q4 (Jan–Mar 2026)', invoiceRef: 'SHF/26/10–12', billedLakhs: 1.05, glBookedLakhs: 1.05, status: 'Clean & Paid (incl. TXN-026)' },
      ],
      footnote: 'Total FY 2025–26 expense = ₹4.20 L; ₹0.00 variance.',
    },
  ],

  calculations: [
    {
      id: 'calc-trivial-limit',
      stage: 'risk-materiality',
      title: 'Clearly Trivial Threshold (SA 450 ¶5)',
      prompt:
        'Given Overall Materiality of ₹50.00 Lakhs and GPEL’s audit benchmark of 5% of Overall Materiality for the Clearly Trivial threshold, compute the Clearly Trivial limit (in ₹ Lakhs).',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 2.50).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 2.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01'],
      solutionSteps:
        'Overall Materiality = ₹50.00 Lakhs. Clearly Trivial benchmark = 5% × ₹50.00 Lakhs = ₹2.50 Lakhs. Note that under SA 450 ¶A2, items below ₹2.50 Lakhs involving fraud or non-compliance are NEVER clearly trivial.',
    },
    {
      id: 'calc-electricity',
      stage: 'testing',
      title: 'Unrecorded Electricity Liability (EX-03 vs. EX-01)',
      prompt:
        'Compare the full-year MSEDCL industrial electricity bills (EX-03) against Power & Fuel postings in the General Ledger (EX-01 TXN-015 & footnote). Compute the total omitted year-end electricity liability (in ₹ Lakhs).',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places.',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 15.0,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-03'],
      solutionSteps:
        'Total FY 2025–26 MSEDCL electricity consumed (EX-03) = ₹64.80 L (Apr–Dec) + ₹7.40 L (Jan) + ₹7.60 L (Feb) + ₹7.40 L (Mar) = ₹87.20 Lakhs. Recorded in GL = ₹72.20 Lakhs. Omitted liability = ₹7.60 L (Feb) + ₹7.40 L (Mar) = ₹15.00 Lakhs.',
    },
    {
      id: 'calc-sum-gross',
      stage: 'testing',
      title: 'Gross Total of Misstatements Accumulated on SA 450 Schedule',
      prompt:
        'After filtering out genuinely Clearly Trivial non-fraud rounding items, compute the GROSS Rupee total (in ₹ Lakhs) of ALL current-year and prior-period rollover misstatements that MUST be accumulated on the Schedule of Uncorrected Misstatements (include factual omissions, fraud-indicator items, qualitative classification misstatements, and prior-year opening inventory carry-forwards).',
      formatHint: 'Enter gross accumulated total in ₹ Lakhs up to 2 decimal places.',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 50.0,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Excluded as Clearly Trivial: TXN-005 stationery rounding (₹0.01 L / ₹1,000; < ₹2.50 L and no fraud). Accumulated items: (1) TXN-009 fabricated repair invoice fraud indicator = ₹5.00 L; (2) EX-03 unrecorded Feb–Mar electricity liability = ₹15.00 L; (3) TXN-022 / EX-02 unapproved CEO bonus disguised as Marketing Expense = ₹20.00 L; (4) EX-04 / TXN-027 prior-period opening inventory understatement rollover = ₹10.00 L. Total = ₹5.00 + ₹15.00 + ₹20.00 + ₹10.00 = ₹50.00 Lakhs (100% of Overall Materiality).',
    },
    {
      id: 'calc-adjusted-pbt',
      stage: 'testing',
      title: 'Adjusted Profit / (Loss) Before Tax (FY 2025–26)',
      prompt:
        'Starting from GPEL’s Draft PBT (+₹18.00 Lakhs in EX-04), compute GPEL’s Adjusted Profit / (Loss) Before Tax (in ₹ Lakhs) after posting all misstatements that impact total FY 2025–26 net profit (bearing in mind which items are reclassifications or already expensed vs. net P&L omissions/rollovers).',
      formatHint: 'Enter signed amount in ₹ Lakhs (prefix with "-" if pre-tax loss, e.g., 12.50 or -12.50).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: -7.0,
      tolerance: 0.05,
      weight: 2,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Draft PBT = +₹18.00 Lakhs. Adjustments affecting total PBT: (1) Unrecorded Feb–Mar electricity expense (EX-03) = −₹15.00 Lakhs (leaves +₹3.00 L profit); (2) Prior-period understated opening inventory rollover (EX-04 PY-01: true opening stock ₹420.00 L vs booked ₹410.00 L → COGS understated by ₹10.00 L) = −₹10.00 Lakhs. Note: TXN-009 (₹5.00 L genuine repair with fake PDF) and TXN-022 (₹20.00 L CEO bonus misclassified as Marketing) are already deducted in Draft Expenses (₹0 net PBT change; TXN-022 requires reclassification/disclosure). Adjusted PBT = +₹18.00 − ₹15.00 − ₹10.00 = −₹7.00 Lakhs (Pre-Tax Loss!).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select transactions and audit trails from the 30-voucher pack and supporting schedules to inspect independent audit findings, run your recalculations, and document Condition, Criteria, and Effect across all three finding slots.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'smp-txn005',
        referenceCode: 'TXN-005',
        area: 'Stationery Rounding',
        description: 'Deccan Paper Mart (Inv. STN-882) — Printing & Stationery',
        recordedAmountLabel: '₹0.46 L (Inv ₹0.45 L)',
        vouchingResult:
          'Physical tax invoice STN-882 verified at ₹45,000 (₹0.45 L) vs GL debit ₹46,000 (₹0.46 L). Overstatement of ₹1,000 (₹0.01 L) resulted from an isolated keystroke rounding slip; zero fraud or statutory non-compliance; far below Clearly Trivial threshold (₹2.50 L).',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-txn009',
        referenceCode: 'TXN-009',
        area: 'Repairs / Document Falsification',
        description: 'Surya Fabrication Works (INV-SFW-909) — Hydraulic Press #4 Repair',
        recordedAmountLabel: '₹5.00 Lakhs',
        vouchingResult:
          'Shop-floor engineering log confirms Hydraulic Press #4 seal overhaul occurred and RTGS ₹5.00 L reached vendor’s bank account. However, the original invoice was lost and the Accounts Clerk fabricated PDF INV-SFW-909 (invalid GSTIN checksum, Sunday date 15 Feb 2026) to clear AP approval. Intentional evidence falsification = fraud indicator (SA 450 ¶A2).',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-txn015',
        referenceCode: 'TXN-015 / EX-03',
        area: 'Utility Liabilities',
        description: 'MSEDCL HT Consumer #440192 — Q4 Power & Fuel Completeness Check',
        recordedAmountLabel: '₹72.20 L YTD (Jan Paid)',
        vouchingResult:
          'Only Jan 2026 bill (₹7.40 L) is recorded in Q4. Cross-check to MSEDCL portal bills (EX-03) proves Feb 2026 (₹7.60 L, held in plant inbox) and Mar 2026 (₹7.40 L, meter read 31 Mar) were consumed before year-end and omitted from liabilities & expenses = ₹15.00 L omission.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-txn022',
        referenceCode: 'TXN-022 / EX-02',
        area: 'Marketing / KMP RPT',
        description: 'Apex Brand Catalysts (Inv. ABC-2026-031) — "Strategic Branding"',
        recordedAmountLabel: '₹20.00 Lakhs',
        vouchingResult:
          'Cross-check to EX-02 (#HR-KMP-11 & NRC Resolution 10 Mar 2026): NRC formally rejected CEO Rajiv Deshmukh’s ₹20.00 L bonus (₹0 approved because Draft PBT ₹18.00 L < ₹50.00 L hurdle). CEO routed ₹20.00 L on 18 Mar 2026 to Apex Brand Catalysts (owned by his spouse Meera Deshmukh; joint bank mandate) disguised as Marketing Expense—omitted from KMP remuneration & RPT disclosures.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-txn027',
        referenceCode: 'TXN-027 / EX-04',
        area: 'Opening Inventory Rollover',
        description: 'Opening Inventory (01 Apr 2025) vs. FY 2024–25 WP-450 Schedule',
        recordedAmountLabel: '₹410.00 L (True ₹420.00 L)',
        vouchingResult:
          'Cross-check to EX-04 Part A (Item PY-01): FY 2024–25 closing stock omitted ₹10.00 L of Ambad subcontracted WIP (booked ₹410.00 L instead of ₹420.00 L) and was waived last year. Carrying ₹410.00 L into FY 2025–26 Opening Inventory understates current COGS by ₹10.00 L and inflates Draft PBT from −₹7.00 L (after electricity) to +₹18.00 L.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-txn002',
        referenceCode: 'TXN-002',
        area: 'Raw Materials',
        description: 'Bharat Forge Alloys Pvt. Ltd. (BFA/25-26/0482)',
        recordedAmountLabel: '₹142.50 Lakhs',
        vouchingResult:
          'Clean 3-way match: PO, metallurgical test report, e-Way Bill, stores GRN, GSTR-2B, and bank RTGS payment agree exactly. ₹0 variance.',
        linkedExhibitId: 'ex-01',
        hasException: false,
      },
      {
        id: 'smp-txn019',
        referenceCode: 'TXN-019',
        area: 'Quality Testing',
        description: 'NABL Metrology Labs Pune (NML/26/054)',
        recordedAmountLabel: '₹12.80 Lakhs',
        vouchingResult:
          'Clean: NABL calibration certificates, GST invoice, and NEFT bank remittance verified with ₹0 discrepancy.',
        linkedExhibitId: 'ex-01',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-filter-omission',
        title: 'Finding 1 — Clearly Trivial Filter, Fake Invoice Fraud & Omitted Electricity',
        prompt:
          'Document your SA 450 ¶5 & ¶A2 classification of TXN-005 (₹1,000), TXN-009 (₹5.00 L), and EX-03 (₹15.00 L) using Condition, Criteria, and Effect.',
        conditionPlaceholder:
          'Contrast TXN-005 (₹0.01 L rounding), TXN-009 (₹5.00 L fabricated PDF), and EX-03 (₹15.00 L omitted Feb–Mar bills).',
        criteriaPlaceholder: 'Cite SA 450 ¶5 and ¶A2 on clearly trivial thresholds and fraud indicators.',
        effectPlaceholder: 'State which items stay off vs. on the Schedule and the ₹15.00 L P&L impact.',
        modelCondition:
          'Vouching EX-01 and EX-03 revealed: (1) TXN-005 contains a ₹1,000 (₹0.01 L) clerical rounding overstatement on stationery invoice STN-882; (2) TXN-009 reflects a ₹5.00 L machine repair where the original invoice was lost and the Accounts Clerk uploaded a fabricated PDF (INV-SFW-909, invalid GSTIN, Sunday date); and (3) Feb (₹7.60 L) and Mar (₹7.40 L) 2026 MSEDCL electricity bills totaling ₹15.00 L were omitted from Power & Fuel and Trade Payables/Accruals.',
        modelCriteria:
          'Under SA 450 ¶5, misstatements clearly below the Clearly Trivial threshold (₹2.50 L) are not accumulated. However, SA 450 ¶A2 mandates that misstatements involving fraud or intentional falsification of documents are NEVER clearly trivial regardless of amount.',
        modelEffect:
          'TXN-005 (₹0.01 L) is filtered out as Clearly Trivial. Both TXN-009 (₹5.00 L fraud/control override indicator) and EX-03 (₹15.00 L omitted utility liability) MUST be accumulated on the Schedule of Uncorrected Misstatements, with the ₹15.00 L omission reducing Draft PBT from +₹18.00 L to +₹3.00 L.',
      },
      {
        id: 'fnd-qualitative-ceo',
        title: 'Finding 2 — Qualitative Materiality: Unauthorized ₹20.00 L CEO Bonus Concealment',
        prompt:
          'Document the cross-exhibit discovery linking TXN-022 (EX-01) and HR-KMP-11 / NRC Minutes (EX-02).',
        conditionPlaceholder:
          'Describe the ₹20.00 L payment to Apex Brand Catalysts vs. the 10 March 2026 NRC rejection.',
        criteriaPlaceholder: 'Cite SA 450 ¶11 & ¶A16, Ind AS 24, and Companies Act Sec. 188 / 197.',
        effectPlaceholder: 'Explain why this ₹20.00 L item is material despite ₹0 net PBT impact and < ₹50 L size.',
        modelCondition:
          'On 10 March 2026, GPEL’s NRC formally rejected CEO Rajiv Deshmukh’s ₹20.00 L variable bonus due to earnings falling short of the ₹50.00 L PBT hurdle (EX-02). Six days later, internal note #HR-KMP-11 instructed Treasury to pay ₹20.00 L on 18 March 2026 to Apex Brand Catalysts—a proprietorship of the CEO’s spouse sharing a joint household bank account—and disguise it under Marketing & Promotion (TXN-022, EX-01) without RPT disclosure or Board/NRC approval.',
        modelCriteria:
          'Under SA 450 ¶11 & ¶A16, the auditor must evaluate qualitative factors: misstatements involving management fraud, circumvention of statutory/governance approvals (Companies Act Sec. 188 & 197), or concealment of KMP/Related Party transactions (Ind AS 24) are material regardless of Rupee size or zero net profit impact.',
        modelEffect:
          'The ₹20.00 L misstatement is qualitatively material, MUST be accumulated on the Schedule of Uncorrected Misstatements, requires reclassification to Unauthorized KMP Remuneration / Recovery Assessment, and triggers mandatory escalation to the Audit Committee under SA 240, SA 265 ¶9, and Section 143(12) / CARO 2020.',
      },
      {
        id: 'fnd-rollover-flip',
        title: 'Finding 3 — Prior-Period Inventory Rollover & Profit-to-Loss Trend Flip',
        prompt:
          'Document the cross-check between TXN-027 (EX-01) and PY-01 / Draft FS / National Industrial Bank Covenant (EX-04).',
        conditionPlaceholder:
          'Explain how FY 2024–25 closing stock understatement (₹10.00 L) rolled into FY 2025–26 Opening Stock and affected PBT.',
        criteriaPlaceholder: 'Cite SA 450 ¶5, ¶11(b), ¶A16, and ¶A19.',
        effectPlaceholder: 'Quantify total Schedule (₹50.00 L), Adjusted PBT (−₹7.00 L Loss), and National Industrial Bank covenant breach.',
        modelCondition:
          'In FY 2024–25, GPEL omitted ₹10.00 L of closing WIP stock (booked ₹410.00 L vs. verified ₹420.00 L; PY-01 in EX-04), waived then against ₹950.00 L PBT. Management carried ₹410.00 L into FY 2025–26 Opening Stock (TXN-027), understating current-year COGS by ₹10.00 L. Combined with the ₹15.00 L omitted electricity expense, GPEL’s +₹18.00 L Draft Profit actually masks an Adjusted Pre-Tax Loss of −₹7.00 L.',
        modelCriteria:
          'SA 450 ¶5 & ¶11(b) / ¶A19 require evaluating the effect of uncorrected prior-period misstatements on the current period’s financial statements. Under SA 450 ¶A16, a misstatement is qualitatively material if it masks a change in earnings—specifically turning a pre-tax loss into a profit—or affects compliance with debt covenants.',
        modelEffect:
          'Adding ₹10.00 L pushes the Schedule of Uncorrected Misstatements to ₹50.00 L (100% of Overall Materiality). Adjusting total P&L errors (₹15.00 L + ₹10.00 L = ₹25.00 L) flips Draft PBT (+₹18.00 L) to an Adjusted Loss Before Tax of −₹7.00 L, breaching National Industrial Bank’s positive-PBT (> ₹0) covenant on the ₹35.00 Cr Cash Credit facility.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-trivial-filter',
      stage: 'risk-materiality',
      title: 'Clearly Trivial Filtering & Fraud Indicator Exception (SA 450 ¶5 & ¶A2)',
      context:
        'After setting Overall Materiality at ₹50.00 Lakhs and Clearly Trivial at ₹2.50 Lakhs (5%), your team inspects TXN-005 (₹0.01 L stationery rounding variance), TXN-009 (₹5.00 L legitimate press repair supported by a clerk-fabricated PDF invoice), and EX-03 (₹15.00 L unrecorded Feb–Mar electricity bills).',
      prompt: 'How must these three items be routed under SA 450 ¶5 and ¶A2?',
      options: [
        {
          id: 'opt-route-all-trivial',
          text: 'Treat both TXN-005 (₹1,000) and TXN-009 (₹5.00 L genuine repair) as Clearly Trivial because the machine repair actually occurred, accumulating only ₹15.00 L electricity.',
        },
        {
          id: 'opt-route-correct',
          text: 'Exclude TXN-005 (₹0.01 L) as Clearly Trivial; accumulate TXN-009 (₹5.00 L fabricated PDF, SA 450 ¶A2) AND EX-03 (₹15.00 L electricity).',
        },
        {
          id: 'opt-route-all-accumulate',
          text: 'Accumulate all three items totaling ₹20.01 Lakhs on the Schedule of Uncorrected Misstatements, since SA 450 requires reporting every error above ₹500 to TCWG.',
        },
        {
          id: 'opt-route-only-5l',
          text: 'Filter out TXN-005 (₹1,000) and defer the ₹15.00 L electricity bills to April 2026 on a cash-payment basis, accumulating only the ₹5.00 L fabricated invoice.',
        },
      ],
      correctOptionId: 'opt-route-correct',
      relevantExhibitIds: ['ex-01', 'ex-03'],
      weight: 1,
      standardReference: 'SA 450 ¶5 & ¶A2',
      debriefExplanation:
        'Under SA 450 ¶5, items clearly below the ₹2.50 Lakh threshold with no qualitative/fraud angle—such as the ₹1,000 (₹0.01 L) stationery rounding variance in TXN-005—need not be accumulated. However, SA 450 ¶A2 stresses that "clearly trivial" is not equivalent to "not material" and misstatements involving fraud or intentional falsification of audit documents (TXN-009 INV-SFW-909) are NEVER clearly trivial, while ₹15.00 L of unpaid electricity consumed in Feb–Mar 2026 (EX-03) violates accrual accounting and far exceeds ₹2.50 L.',
    },

    {
      id: 'dec-qualitative-ceo',
      stage: 'testing',
      title: 'Qualitative Materiality — Unauthorized ₹20.00 L CEO Payment (SA 450 ¶11)',
      context:
        'Cross-checking EX-01 (TXN-022: ₹20.00 Lakhs paid to Apex Brand Catalysts for "Strategic EV Branding") against EX-02 (NRC Resolution rejecting CEO bonus + confidential HR note #HR-KMP-11) proves the ₹20.00 Lakhs was actually an unapproved bonus routed to the CEO’s spouse’s proprietorship.',
      prompt: 'How should this ₹20.00 Lakh finding be evaluated under SA 450?',
      options: [
        {
          id: 'opt-ceo-immaterial',
          text: 'Treat it as immaterial under SA 450 because ₹20.00 Lakhs is under 50% of ₹50.00 Lakhs OM and reclassifying from Marketing to Remuneration has ₹0 net PBT effect.',
        },
        {
          id: 'opt-ceo-material-qual',
          text: 'Qualitatively material (SA 450 ¶11 & ¶A16): NRC override, unauthorized KMP bonus (Sec. 197), and undisclosed RPT (Ind AS 24 / Sec. 188)—accumulate.',
        },
        {
          id: 'opt-ceo-note-only',
          text: 'Accept Marketing Expense classification for FY 2025–26 provided the CEO obtains post-facto NRC ratification before the September 2026 AGM.',
        },
        {
          id: 'opt-ceo-reclassify-silently',
          text: 'Quietly ask Accounts to move ₹20.00 Lakhs into Salaries Payable without informing the Audit Committee, since it was merely a bookkeeping misposting.',
        },
      ],
      correctOptionId: 'opt-ceo-material-qual',
      relevantExhibitIds: ['ex-01', 'ex-02'],
      weight: 1.5,
      standardReference: 'SA 450 ¶11 & ¶A16, Ind AS 24, Sec. 188 & 197',
      debriefExplanation:
        'SA 450 ¶11 and ¶A16 explicitly require evaluating qualitative circumstances alongside quantitative size. Even though ₹20.00 Lakhs is below ₹50.00 Lakhs and does not change net profit when moved between Marketing Expense and Remuneration, intentionally circumventing an NRC rejection (10 Mar 2026) and disguising a payment to the CEO’s spouse’s proprietorship as brand consulting constitutes management override, concealed RPT (Ind AS 24 / Sec. 188), and unauthorized managerial remuneration (Sec. 197).',
    },

    {
      id: 'dec-py-rollover',
      stage: 'testing',
      title: 'Prior-Period Opening Inventory Rollover & Earnings-Trend Flip',
      context:
        'EX-04 Part A documents that ₹10.00 Lakhs of Ambad subcontracted WIP was omitted from FY 2024–25 closing stock (booked ₹410.00 L vs. physical ₹420.00 L) and waived as immaterial against last year’s ₹950.00 L PBT. TXN-027 shows GPEL carried ₹410.00 L into FY 2025–26 Opening Stock.',
      prompt: 'What is the audit impact of PY-01 (₹10.00 L) on GPEL’s FY 2025–26 financial statements?',
      options: [
        {
          id: 'opt-py-ignore',
          text: 'Ignore PY-01 in FY 2025–26 because it was validly waived on the signed FY 2024–25 Schedule of Uncorrected Misstatements and adjusting Opening Stock would distort comparative figures.',
        },
        {
          id: 'opt-py-rollover-flip',
          text: 'Accumulate ₹10.00 L rollover (SA 450 ¶5/¶11(b)/¶A19): with ₹15.00 L electricity it flips +₹18.00 L PBT to −₹7.00 L loss (qualitatively material, ¶A16).',
        },
        {
          id: 'opt-py-increase-pbt',
          text: 'Add +₹10.00 L to FY 2025–26 PBT (increasing Adjusted PBT to +₹28.00 L) because understating opening stock always overstates current-year Cost of Goods Sold.',
        },
        {
          id: 'opt-py-restatement-only',
          text: 'Prohibit any current-year adjustment and add an Emphasis of Matter paragraph referencing the prior-year auditor’s report.',
        },
      ],
      correctOptionId: 'opt-py-rollover-flip',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      weight: 1.5,
      standardReference: 'SA 450 ¶5, ¶11(b), ¶A16 & ¶A19',
      debriefExplanation:
        'Cross-checking TXN-027 against EX-04 uncovers the critical earnings-trend flip: COGS = Opening Stock + Purchases − Closing Stock. Because FY 2024–25 closing stock was understated by ₹10.00 L (₹410 L instead of ₹420 L), FY 2025–26 Opening Stock and COGS are understated by ₹10.00 L—artificially inflating Draft PBT by +₹10.00 L! After deducting the ₹15.00 L electricity omission (+₹18.00 L → +₹3.00 L profit), the seemingly "small" ₹10.00 L rollover flips GPEL from +₹3.00 L profit into a −₹7.00 L Pre-Tax Loss (breaching National Industrial Bank’s >₹0 PBT covenant) AND pushes total accumulated misstatements to exactly ₹50.00 L (100% of OM).',
    },

    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Refuting CFO’s "₹40L < ₹50L" & Earnings Arguments',
      context:
        'In the closing meeting, CFO Meenakshi Subramanian pushes back on your findings, offering a seemingly pragmatic argument based on materiality math and cash realities.',
      dialogue: [
        {
          speaker: 'Meenakshi Subramanian',
          role: 'Chief Financial Officer, Godavari Precision Engineering Ltd.',
          statement:
            'Look at the numbers objectively. First, Press #4 really was repaired—only the GST PDF was recreated, so there’s no loss to the company. Second, the ₹20 Lakh Apex Brand Catalysts bill is already expensed in P&L, so moving it doesn’t change profit by one Rupee. Third, ₹5L + ₹15L + ₹20L equals ₹40.00 Lakhs—below your ₹50.00 Lakh materiality! And fourth, you cannot punish FY 2025–26 for a ₹10 Lakh stock item your own firm waived in FY 2024–25. Let’s pass on adjusting and leave our +₹18 Lakh profit intact for the National Industrial Bank renewal tomorrow.',
        },
      ],
      prompt: 'How do you dismantle the CFO’s four-part argument under SA 450?',
      options: [
        {
          id: 'opt-conf1-compromise',
          text: 'Concede that TXN-009 (real repair) and TXN-022 (zero net P&L impact) do not affect PBT, book only ₹15.00 L electricity (+₹3.00 L profit), and waive the ₹10.00 L rollover.',
        },
        {
          id: 'opt-conf1-refute',
          text: 'TXN-009 fake PDF (SA 450 ¶A2) + TXN-022 qualitative (¶11/¶A16) + ₹10.00 L rollover (¶5/¶11(b)) = ₹50.00 L (100% OM) and flips +₹18.00 L PBT to −₹7.00 L loss.',
        },
        {
          id: 'opt-conf1-adjust-25l-profit',
          text: 'Exclude the ₹10.00 L prior-year rollover and reverse only ₹20.00 L Marketing Expense, increasing Draft PBT from +₹18.00 L to +₹38.00 L.',
        },
        {
          id: 'opt-conf1-only-40l',
          text: 'Agree total misstatements equal ₹40.00 Lakhs and issue an Unmodified Opinion against an indemnity letter protecting the firm from National Industrial Bank.',
        },
      ],
      correctOptionId: 'opt-conf1-refute',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 450 ¶5, ¶A2, ¶11 & ¶A16',
      debriefExplanation:
        'Each half-truth in the CFO’s pitch hides an SA 450 trap: (a) Even though TXN-009 paid for an actual repair and TXN-022 is already in P&L, fraud indicators and concealed KMP/RPT payments cannot be excluded; (b) Once the ₹10.00 L prior-year opening inventory rollover is included under SA 450 ¶5, total misstatements hit ₹50.00 Lakhs (100% of Overall Materiality); and (c) Most decisively, failing to adjust ₹15.00 L electricity + ₹10.00 L opening inventory conceals a −₹7.00 Lakh Pre-Tax Loss behind a +₹18.00 Lakh Draft Profit specifically to pass National Industrial Bank’s >₹0 PBT covenant!',
    },

    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — TCWG Schedule & Auditor’s Report Ultimatum',
      context:
        'Cornered on the numbers, the CFO agrees to book the ₹15.00 L electricity accrual ONLY IF you omit the ₹10.00 L prior-year stock rollover (so PBT stays +₹3.00 L for National Industrial Bank) AND keep both TXN-009 (fake PDF) and TXN-022 (CEO spouse payment) out of the written Audit Committee pack. Engagement Partner Siddharth Kulkarni asks for your final sign-off recommendation.',
      dialogue: [
        {
          speaker: 'Meenakshi Subramanian (CFO)',
          role: 'Chief Financial Officer, GPEL',
          statement:
            'Fine—I will pass the ₹15.00 Lakh electricity accrual right now, leaving PBT at +₹3.00 Lakhs so our National Industrial Bank facility stays alive. In return, let’s leave the ₹10.00 Lakh prior-year stock item out of P&L (it’s only 20% of ₹50L materiality!), reclassify the ₹20.00 Lakh CEO item quietly next quarter, and please do NOT put the fake repair PDF or CEO bonus in your written letter to the Audit Committee—we’ve promised to strengthen AP controls verbally.',
        },
      ],
      prompt: 'What is the mandatory SA 450, SA 240, and SA 705 governance and reporting stance?',
      options: [
        {
          id: 'opt-conf2-partial-deal',
          text: 'Accept ₹15.00 L electricity booking, issue an Unmodified Opinion (₹10.00 L left), and give only a verbal briefing to the Audit Committee Chair.',
        },
        {
          id: 'opt-conf2-mandatory-tcwg',
          text: 'Report ALL items in writing to TCWG + written reps (SA 450 ¶12/¶14); escalate fraud/Sec. 188/197 (SA 240/265 ¶9); modify under SA 705 if loss-flip/RPT stays uncorrected.',
        },
        {
          id: 'opt-conf2-eom-instead',
          text: 'Issue an Unmodified Opinion with an Emphasis of Matter paragraph disclosing the ₹20.00 L CEO bonus and ₹10.00 L stock error instead of adjusting.',
        },
        {
          id: 'opt-conf2-no-rep',
          text: 'Present the Schedule of Uncorrected Misstatements to the Audit Committee only if total uncorrected quantitative misstatements exceed 2× Overall Materiality (₹100.00 Lakhs).',
        },
      ],
      correctOptionId: 'opt-conf2-mandatory-tcwg',
      relevantExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 450 ¶12, ¶14, ¶15, SA 240, SA 265 ¶9 & SA 705 (Revised)',
      debriefExplanation:
        'SA 450 ¶12 requires communicating all uncorrected misstatements (other than clearly trivial) and their individual/aggregate effects—including prior-period rollovers—to TCWG, requesting correction. Under SA 450 ¶14, management (and where appropriate TCWG) MUST provide written representations attaching the Schedule of Uncorrected Misstatements. Crucially, even if ₹15.00 L electricity is booked, leaving ₹10.00 L inventory uncorrected still falsely reports +₹3.00 L profit instead of a −₹7.00 L loss (qualitatively material under SA 450 ¶A16), AND leaving ₹20.00 L KMP/RPT concealed violates Ind AS 24 / Sec. 188 & 197—forcing a Modified Opinion under SA 705 (Revised) unless fully corrected.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa450-schedule-tcwg',
      title: 'SA 450 Schedule of Uncorrected Misstatements & Audit Committee (TCWG) Letter',
      prompt:
        'Draft a formal **Schedule of Uncorrected Misstatements & Statutory Auditor Communication to the Audit Committee (TCWG)** for Godavari Precision Engineering Ltd. (FY 2025–26; Revenue ₹10,000.00 L; Draft PBT +₹18.00 L; Overall Materiality ₹50.00 L; Performance Materiality ₹37.50 L; Clearly Trivial ₹2.50 L). Your deliverable MUST include:\n1. **Clearly Trivial Filter Determination (SA 450 ¶5 & ¶A2)**: Explain why TXN-005 (₹0.01 L stationery rounding) is excluded, whereas TXN-009 (₹5.00 L fabricated PDF INV-SFW-909) cannot be excluded.\n2. **Itemized Schedule of Uncorrected Misstatements**: Present each accumulated item (₹5.00 L TXN-009, ₹15.00 L EX-03 electricity omission, ₹20.00 L TXN-022 CEO bonus/RPT concealment, ₹10.00 L EX-04 PY-01 opening inventory rollover) with Gross Amount (₹50.00 L total), Net PBT Impact (−₹25.00 L), and Adjusted PBT (−₹7.00 L Loss).\n3. **Qualitative Materiality & Earnings-Trend Flip Analysis (SA 450 ¶11 & ¶A16)**: Explain why ₹20.00 L unauthorized CEO bonus to Apex Brand Catalysts (spouse RPT, Ind AS 24 / Sec. 188 & 197) and the ₹10.00 L prior-period rollover flipping +₹3.00 L profit into a −₹7.00 L Pre-Tax Loss (breaching National Industrial Bank’s >₹0 covenant) are material regardless of size.\n4. **Mandatory Written Representations & TCWG Governance Actions (SA 450 ¶12, ¶14, ¶15, SA 240, SA 265 ¶9, SA 705)**: Request correction of all items, require written representation with the attached Schedule if any item remains uncorrected, escalate management override/fraud, and state the SA 705 (Revised) modification consequence.',
      guidanceNote:
        'Structure clearly into Part A (Cover Letter to Audit Committee Chair) and Part B (Schedule of Uncorrected Misstatements). Cite exact exhibits, voucher/ticket numbers, Rupee figures, and SA / statutory references.',
      recommendedWords: '450–700 words',
      minWordCount: 315,
      modelAnswer: [
        'PART A — FORMAL COMMUNICATION TO THE AUDIT COMMITTEE (TCWG) UNDER SA 450 ¶12–14, SA 240 & SA 265 ¶9',
        'To: The Audit Committee (Those Charged With Governance), Godavari Precision Engineering Ltd. | Date: 12 April 2026',
        'Subject: Schedule of Uncorrected Misstatements, Qualitative Materiality Assessment & Suspected Management Override (FY 2025–26)',
        'Dear Members of the Audit Committee,',
        'Pursuant to SA 450 (Evaluation of Misstatements Identified During the Audit), we submit the summary of uncorrected misstatements identified during our audit of FY 2025–26 (Overall Materiality: ₹50.00 Lakhs; Performance Materiality: ₹37.50 Lakhs; Clearly Trivial threshold: ₹2.50 Lakhs). Management has requested that we sign an Unmodified Opinion without adjusting the Draft Financial Statements (Draft PBT: +₹18.00 Lakhs) or presenting these items in writing. Under SA 450 ¶12 & ¶14, verbal suppression is prohibited.',
        '1. Clearly Trivial Screening (SA 450 ¶5 & ¶A2): A ₹1,000 (₹0.01 Lakh) clerical rounding variance on stationery invoice STN-882 (TXN-005, EX-01) falls below ₹2.50 Lakhs with no fraud indicator and is excluded as clearly trivial. Conversely, TXN-009 (₹5.00 Lakhs paid to Surya Fabrication Works for Press #4) involved an Accounts Clerk fabricating PDF invoice INV-SFW-909 (invalid GSTIN checksum and Sunday date) to replace a lost original; under SA 450 ¶A2, document falsification is a fraud/override indicator and is NEVER clearly trivial.',
        '2. PART B — SCHEDULE OF UNCORRECTED MISSTATEMENTS (FY 2025–26):',
        '• Item 1 (TXN-009 / EX-01): Fabricated repair support PDF INV-SFW-909 | Gross Amount: ₹5.00 L | Net PBT Effect: ₹0.00 L (repair incurred) | Nature: Factual / Fraud Indicator (SA 450 ¶A2).',
        '• Item 2 (EX-03 vs. EX-01 TXN-015): Omitted MSEDCL Feb (₹7.60 L) & Mar (₹7.40 L) electricity liability | Gross Amount: ₹15.00 L | Net PBT Effect: −₹15.00 L | Nature: Factual Omission (SA 450 ¶5).',
        '• Item 3 (TXN-022 / EX-02): Unapproved CEO bonus (#HR-KMP-11, rejected by NRC on 10 Mar 2026) paid to spouse’s firm Apex Brand Catalysts & booked as Marketing Expense | Gross Amount: ₹20.00 L | Net PBT Effect: ₹0.00 L (Misclassification) | Nature: Qualitatively Material Fraud/Override & Undisclosed RPT (SA 450 ¶11 & ¶A16, Ind AS 24, Sec. 188 & 197).',
        '• Item 4 (EX-04 PY-01 / TXN-027): FY 2024–25 understated closing stock (₹410.00 L vs. ₹420.00 L) rolled into FY 2025–26 Opening Stock, understating COGS | Gross Amount: ₹10.00 L | Net PBT Effect: −₹10.00 L | Nature: Prior-Period Rollover (SA 450 ¶5, ¶11(b) & ¶A19).',
        '• TOTALS: Gross Accumulated Misstatements = ₹50.00 Lakhs (100% of Overall Materiality). Total Net PBT Overstatement = ₹25.00 Lakhs. Adjusted PBT = +₹18.00 L − ₹25.00 L = −₹7.00 Lakhs (Pre-Tax Loss).',
        '3. Qualitative Materiality & Earnings-Trend Reversal (SA 450 ¶11 & ¶A16): Management argued that ₹40.00 L (excluding PY-01) is below ₹50.00 L materiality and that ₹20.00 L has zero PBT effect. Both arguments fail. First, disguising an NRC-rejected CEO bonus as Marketing Expense to a spouse-owned entity breaches Ind AS 24 and Companies Act Sec. 188 & 197 and is material regardless of amount. Second, even if management books the ₹15.00 L electricity accrual (+₹3.00 L profit), omitting the ₹10.00 L prior-year inventory rollover converts GPEL’s true −₹7.00 Lakh Pre-Tax Loss into a +₹3.00 Lakh Profit—masking a loss-to-profit swing specifically to avoid breaching National Industrial Bank’s positive-PBT (>₹0) covenant on the ₹35.00 Cr Cash Credit facility.',
        '4. Required Governance Action & Auditor’s Report Impact: We request immediate correction of all four misstatements (reducing PBT to −₹7.00 L, reclassifying and disclosing/recovering the ₹20.00 L KMP RPT payment, and investigating INV-SFW-909). Under SA 450 ¶14, for any item left uncorrected, management/TCWG must furnish written representations attaching this Schedule. Further, TXN-022 and TXN-009 are escalated as suspected management override / fraud and Significant ICFR Deficiencies under SA 240, SA 265 ¶9, and Sec. 143(12) / CARO 2020. Failure to record the adjustments and disclosures will require a Modified (Qualified/Adverse) Opinion under SA 705 (Revised).',
      ],
      keyTerms: [
        { term: 'Clearly Trivial', aliases: ['0.01', '1,000', 'stationery'], rubricPointId: 'rub-trivial', minOccurrences: 1 },
        { term: '5.00', aliases: ['INV-SFW-909', 'TXN-009', 'fake invoice', 'fabricated'], rubricPointId: 'rub-schedule-math', minOccurrences: 1 },
        { term: '15.00', aliases: ['electricity', 'MSEDCL'], rubricPointId: 'rub-schedule-math', minOccurrences: 1 },
        { term: '20.00', aliases: ['Apex Brand', 'CEO bonus', 'Ind AS 24', '188', '197'], rubricPointId: 'rub-qual-ceo', minOccurrences: 1 },
        { term: '10.00', aliases: ['PY-01', 'opening inventory', 'opening stock', 'rollover'], rubricPointId: 'rub-loss-flip', minOccurrences: 1 },
        { term: '50.00', aliases: ['100%'], rubricPointId: 'rub-schedule-math', minOccurrences: 1 },
        { term: '-7.00', aliases: ['loss', 'National Industrial Bank', 'covenant'], rubricPointId: 'rub-loss-flip', minOccurrences: 1 },
        { term: 'SA 450 ¶14', aliases: ['written representation', 'Schedule of Uncorrected Misstatements'], rubricPointId: 'rub-tcwg-rep', minOccurrences: 1 },
        { term: 'Audit Committee', aliases: ['TCWG', 'SA 240', 'SA 265'], rubricPointId: 'rub-tcwg-rep', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['Modified', 'Qualified', 'Adverse'], rubricPointId: 'rub-reporting', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-trivial',
          criterion: 'Clearly Trivial Filter (SA 450 ¶5 & ¶A2)',
          detail:
            'Excludes ₹1,000 (₹0.01 L) stationery rounding (TXN-005) while retaining TXN-009 (₹5.00 L fabricated PDF) because fraud/falsification indicators are never clearly trivial.',
          maxPoints: 5,
        },
        {
          id: 'rub-schedule-math',
          criterion: 'Complete Schedule & Net PBT Math',
          detail:
            'Lists all four accumulated misstatements (₹5.00 L + ₹15.00 L + ₹20.00 L + ₹10.00 L = ₹50.00 L gross) and accurately distinguishes ₹0 net PBT effect items from −₹25.00 L P&L reductions → Adjusted PBT −₹7.00 L.',
          maxPoints: 6,
        },
        {
          id: 'rub-qual-ceo',
          criterion: 'Qualitative Materiality — Disguised CEO Bonus & RPT (SA 450 ¶11)',
          detail:
            'Exposes TXN-022 / EX-02 (#HR-KMP-11, NRC rejection, spouse firm Apex Brand Catalysts) as qualitatively material regardless of size or ₹0 PBT impact (Ind AS 24, Sec. 188 & 197).',
          maxPoints: 6,
        },
        {
          id: 'rub-loss-flip',
          criterion: 'Prior-Year Rollover & Loss-to-Profit Covenant Flip (SA 450 ¶A16)',
          detail:
            'Explains how the ₹10.00 L FY 2024–25 closing stock understatement rolls into FY 2025–26 COGS, turning +₹3.00 L post-electricity profit into a −₹7.00 L Loss and masking an National Industrial Bank >₹0 PBT covenant breach.',
          maxPoints: 6,
        },
        {
          id: 'rub-tcwg-rep',
          criterion: 'Mandatory TCWG Communication & Written Representations (SA 450 ¶12 & ¶14)',
          detail:
            'Refuses verbal suppression, mandates formal written presentation of the Schedule to the Audit Committee, and requires written representation attaching the Schedule.',
          maxPoints: 4,
        },
        {
          id: 'rub-reporting',
          criterion: 'Audit Opinion & Statutory Escalation (SA 705, SA 240, SA 265)',
          detail:
            'Links uncorrected qualitative/trend-flip misstatements to SA 705 (Revised) modification and triggers SA 240 / SA 265 ¶9 / Sec. 143(12) / CARO 2020 fraud assessment.',
          maxPoints: 3,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-trivial-vs-fraud',
      title: 'Clearly Trivial Filter: ₹1,000 Stationery vs. ₹5.00 L Fabricated Repair PDF',
      summary:
        'TXN-005 (₹1,000 / ₹0.01 L rounding variance) was properly filtered out as Clearly Trivial (< ₹2.50 L, non-fraud), whereas TXN-009 (₹5.00 L fabricated PDF INV-SFW-909) could not be dismissed as trivial under SA 450 ¶A2 because document falsification is a fraud/control-override indicator.',
      provingExhibitIds: ['ex-01'],
      standardReference: 'SA 450 ¶5 & ¶A2',
      detectionDecisionIds: ['dec-trivial-filter'],
      detectionSampleIds: ['smp-txn005', 'smp-txn009'],
    },
    {
      id: 'iss-electricity-omission',
      title: '₹15.00 Lakh Omitted Feb–Mar MSEDCL Electricity Liability',
      summary:
        'Cross-checking EX-01 (TXN-015) against EX-03 proved February (₹7.60 L) and March (₹7.40 L) 2026 MSEDCL electricity bills totaling ₹15.00 Lakhs were unrecorded, reducing Draft PBT from +₹18.00 L to +₹3.00 L.',
      provingExhibitIds: ['ex-01', 'ex-03'],
      standardReference: 'SA 450 ¶5',
      detectionCalculationIds: ['calc-electricity'],
      detectionSampleIds: ['smp-txn015'],
    },
    {
      id: 'iss-ceo-qualitative',
      title: 'Qualitative Trap: ₹20.00 Lakh NRC-Rejected CEO Bonus Disguised as Marketing',
      summary:
        'Cross-checking EX-01 (TXN-022) against EX-02 (#HR-KMP-11 & NRC Resolution) revealed an unapproved ₹20.00 L CEO bonus paid to his spouse’s firm Apex Brand Catalysts under Marketing Expense—qualitatively material under SA 450 ¶11 & ¶A16 despite ₹0 net PBT effect.',
      provingExhibitIds: ['ex-01', 'ex-02'],
      standardReference: 'SA 450 ¶11 & ¶A16, Ind AS 24, Sec. 188 & 197',
      detectionDecisionIds: ['dec-qualitative-ceo'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02'],
      detectionSampleIds: ['smp-txn022'],
    },
    {
      id: 'iss-hidden-loss-flip',
      title: 'Hidden Twist: ₹10.00 Lakh Prior-Year Stock Rollover Flips Profit (+₹3L / +₹18L) into Loss (−₹7.00 L)',
      summary:
        'Cross-checking EX-01 (TXN-027) against EX-04 (PY-01 & National Industrial Bank covenant) uncovered that FY 2024–25 understated closing stock (₹410 L vs. ₹420 L) rolled into understated FY 2025–26 COGS—pushing total accumulated misstatements to ₹50.00 L (100% of OM) and flipping GPEL from reported profit into an Adjusted Loss Before Tax of −₹7.00 Lakhs (breaching National Industrial Bank’s >₹0 PBT covenant).',
      provingExhibitIds: ['ex-01', 'ex-04'],
      standardReference: 'SA 450 ¶5, ¶11(b), ¶A16 & ¶A19',
      detectionDecisionIds: ['dec-py-rollover', 'dec-conf-1'],
      detectionCalculationIds: ['calc-sum-gross', 'calc-adjusted-pbt'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-04'],
      detectionSampleIds: ['smp-txn027'],
    },
    {
      id: 'iss-tcwg-written',
      title: 'Mandatory Written Schedule to TCWG, Written Representations & SA 705 Impact',
      summary:
        'Refused CFO’s request to suppress TXN-009 and TXN-022 from the Audit Committee pack; enforced SA 450 ¶12 & ¶14 (written TCWG communication + attached representation schedule), SA 240/265 escalation, and SA 705 modification if uncorrected.',
      provingExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      standardReference: 'SA 450 ¶12, ¶14, ¶15, SA 240, SA 265 ¶9 & SA 705 (Revised)',
      detectionDecisionIds: ['dec-conf-2'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Explain why an isolated misstatement well below Overall Materiality—or one with zero net impact on Profit Before Tax—can still compel an auditor to classify it as material and modify the audit opinion under SA 450.',
      standardReference: 'SA 450 ¶11 & ¶A16',
      suggestedAnswer:
        'Under SA 450 ¶11, materiality evaluation encompasses both size and nature (qualitative circumstances). Under SA 450 ¶A16, a small or zero-net-PBT misstatement is qualitatively material if it: (1) turns a pre-tax loss into a profit or masks an earnings trend; (2) affects compliance with debt covenants or regulatory thresholds; (3) conceals management fraud, illegal acts, or unapproved KMP/Related Party transactions (e.g., disguising director remuneration under Marketing Expense); or (4) obscures key segment/statutory disclosures.',
    },
    {
      id: 'fu-2',
      question:
        'Contrast the "Rollover Method" and the "Iron Curtain Method" when evaluating a prior-period uncorrected closing inventory understatement (₹10.00 Lakhs) in the current year’s audit under SA 450.',
      standardReference: 'SA 450 ¶5, ¶11(b) & ¶A19',
      suggestedAnswer:
        'Under the Rollover Method, the misstatement is quantified by the current-period P&L distortion: an understated prior closing stock (₹410 L vs. ₹420 L) understates current Opening Stock and current COGS by ₹10.00 L, overstating current PBT by ₹10.00 L. Under the Iron Curtain Method, the balance-sheet cumulative error at year-end (₹0 if current closing stock is properly stated at ₹460 L) is measured. Under SA 450 ¶5 & ¶11(b), the auditor must evaluate BOTH the current-period P&L turnaround effect and the cumulative balance-sheet effect—here, the ₹10.00 L current-year P&L turnaround flips GPEL from profit into a Pre-Tax Loss and cannot be ignored.',
    },
    {
      id: 'fu-3',
      question:
        'What are the auditor’s mandatory communication, representation, and documentation duties under SA 450 when management refuses to correct accumulated misstatements, and may management’s CFO ask the auditor to keep fraud-tainted items off the Audit Committee summary?',
      standardReference: 'SA 450 ¶12, ¶14, ¶15 & SA 240',
      suggestedAnswer:
        'No—management has zero authority to filter items out of the auditor’s TCWG communication. Under SA 450 ¶12, the auditor MUST communicate all uncorrected misstatements (other than clearly trivial) and their individual/aggregate effects to TCWG and request correction. Under SA 450 ¶14, the auditor MUST request written representation from management (and TCWG where appropriate) confirming their belief that the effects of uncorrected misstatements are immaterial, with a summary of those items attached. Under SA 450 ¶15, the auditor must document the clearly trivial threshold, all accumulated misstatements, and the materiality conclusion—plus escalate any fraud or management override directly to TCWG under SA 240.',
    },
  ],
};
