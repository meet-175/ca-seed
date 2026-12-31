import type { FinalCaseDefinition } from './types';

export const SA240_WHISTLEBLOWER_CASE: FinalCaseDefinition = {
  id: 'sa240-whistleblower',
  clientId: 'ca-final-sa240',
  caseCode: 'CAF-SA240-13',
  title: 'SA 240 — The Whistleblower',
  subtitle:
    'Presumed Fraud Risks (¶26 & ¶31), Covert Investigation Discipline, Hidden Second Scheme, TCWG Escalation & Section 143(12) Timeline',
  auditType:
    'Statutory Audit — Forensic Fraud Investigation & Statutory Reporting (SA 240 & Companies Act Sec. 143(12))',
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
    clientName: 'Chambal Hydraulics & Valves Ltd.',
    entityProfile:
      'MSE/LSE-listed manufacturer of high-pressure industrial hydraulic valves and export assemblies headquartered in Vadodara, Gujarat (FY 2025–26 Standalone Revenue: ₹480.00 Crore; Draft Profit Before Tax: ₹40.00 Crore). Audited by Bhattacharya, Kulkarni & Co., Chartered Accountants.',
    roleTitle: 'Forensic Audit & Fraud Investigation Senior Manager',
    reportingPeriod: 'Financial Year Ended 31 March 2026',
    applicableStandards: [
      'SA 240 — The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements (¶26, ¶31–32, ¶40–43)',
      'SA 260 (Revised) — Communication with Those Charged with Governance (TCWG)',
      'SA 500 — Audit Evidence & SA 501 — Physical Inventory Verification',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
      'Ind AS 115 (Revenue — Bill-and-Hold Criteria) & Ind AS 37 (Provisions)',
      'Companies Act, 2013 — Section 143(12) & Rule 13 (Companies (Audit and Auditors) Rules, 2014 — Form ADT-4), Section 143(3)(i), CARO 2020 Clause (xi)',
      'ICAI Code of Ethics (Client Confidentiality vs. Statutory Duty to Report)',
    ],
    background: [
      'On 12 April 2026, during final statutory audit fieldwork for FY 2025–26, your Engagement Partner received an anonymous whistleblower letter dropped at the Vadodara audit room door (EX-01). The letter accuses CFO Devendra Malhotra of siphoning roughly ₹5 Crore through a ghost vendor and also accuses Plant Head Suresh Kulkarni of stealing ₹4 Crore of finished hydraulic valves from the warehouse.',
      'Rather than jumping to conclusions or tipping off potential suspects, your Engagement Partner authorised a covert evidence-gathering package: an unannounced extraction of year-end manual journal entries (EX-02), the ERP Vendor Master & payment summary (EX-03), the Senior Management Employee Master (EX-04), and a surprise physical count of the Vadodara Warehouse conducted on 16 April 2026 (EX-05). By 18 April 2026, all forensic corroboration reached your desk.',
      'Do not assume every claim in an anonymous tip is true—nor assume it tells the whole story. Cross-check every exhibit objectively to separate confirmed fraud from false accusations, uncover any undisclosed manipulation, quantify all financial impacts, and enforce SA 240 and Section 143(12) statutory reporting rules.',
    ],
    objectives: [
      'Identify the two presumed fraud risks under SA 240 (Revenue Recognition ¶26 and Management Override of Controls ¶31) and select strictly covert forensic procedures that avoid tipping off suspects.',
      'Cross-check EX-01 against EX-03 (Vendor Master), EX-04 (Employee Master), EX-05 (Surprise Physical Count), and EX-02 (Manual Journal Entry Dump) to test every allegation and uncover any hidden scheme.',
      'Quantify both confirmed asset misappropriation and fraudulent financial reporting PBT overstatements against Overall Materiality (5% of PBT = ₹2.00 Crore).',
      'Determine the exact statutory escalation path (Audit Committee / TCWG vs. suspect CFO vs. local police) and compute the mandatory Section 143(12) & Rule 13 Central Government reporting timeline.',
      'Withstand two rounds of management/legal pushback and draft a Fraud Risk Memo, a formal TCWG Communication Letter, and a precise Section 143(12) statutory calendar.',
    ],
    financialSnapshot: [
      {
        label: 'Draft PBT / Revenue',
        value: '₹40.00 Cr',
        sublabel: 'Standalone Revenue: ₹480.00 Cr',
      },
      {
        label: 'Overall Materiality',
        value: '₹2.00 Cr',
        sublabel: '5% of PBT | Perf. Mat. (75%): ₹1.50 Cr',
      },
      {
        label: 'CFO Bonus Trigger',
        value: '≥ ₹40.00 Cr',
        sublabel: '₹1.20 Cr cash bonus (EX-04)',
      },
      {
        label: 'Fraud Knowledge Date',
        value: '18 Apr 2026',
        sublabel: 'Sec. 143(12) trigger date',
      },
    ],
    partnerMemo:
      'From: CA Subhash Bhattacharya, Engagement Partner\nTo: Forensic Audit & Fraud Investigation Senior Manager\nDate: 18 April 2026, 10:00 IST\n\nKeep this entire review strictly confidential—do NOT speak to Devendra Malhotra or Suresh Kulkarni until we have reconciled EX-01 through EX-05. Anonymous letters often mix genuine insider knowledge with personal grudges—and sometimes miss what is sitting right inside the year-end journal entry dump. Verify every allegation independently, calculate exact rupee impacts, and prepare our Fraud Risk Memo, Audit Committee letter, and exact Section 143(12) reporting dates.',
  },
  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      title: 'Anonymous Whistleblower Letter (Received 12 April 2026)',
      category: 'Whistleblower Tip',
      date: '12 April 2026',
      summary:
        'Unsigned letter slipped under the statutory audit team’s conference room door accusing CFO Devendra Malhotra of ghost-vendor siphoning and Plant Head Suresh Kulkarni of warehouse valve theft.',
      isKeyEvidence: true,
      evidenceRationale:
        'Triggers covert SA 240 procedures; proves only half-accurate upon cross-checking—Allegation 1 (CFO ghost vendor Apex Industrial Supplies LLP) is confirmed at ₹5.20 Cr (EX-03 × EX-04), whereas Allegation 2 (Plant Head valve theft) is refuted by EX-05, which instead exposes an undisclosed second scheme.',
      kind: 'document',
      issuer: 'Anonymous ("Concerned Vadodara Accounts Employee")',
      referenceNo: 'WB-TIP-2026-01',
      sections: [
        {
          heading: 'Verbatim Text of Anonymous Letter (Typed, Unstamped)',
          paragraphs: [
            'To the Statutory Auditors of Chambal Hydraulics & Valves Ltd.,',
            'Please investigate two massive thefts happening right under the Board’s nose before you sign the March 2026 balance sheet:',
            '1. CFO Devendra Malhotra created a fake vendor called "Apex Industrial Supplies LLP" (Vendor VND-409) for bogus heat-treatment consulting. He has quietly siphoned roughly ₹5 Crore out of company funds into his own personal bank account this year.',
            '2. Plant Head Suresh Kulkarni is stealing finished hydraulic valves worth around ₹4 Crore from the Vadodara Warehouse and falsifying stock sheets to cover the missing inventory. Nobody in the plant dares question him because he runs the shop floor.',
            'Do NOT ask Malhotra about this—he has admin access to the accounting ERP and will wipe the logs immediately.',
          ],
        },
      ],
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      title: 'Year-End Manual Journal Entry Dump (28–31 March 2026 — ERP GL Extract)',
      category: 'Journal Entry Dump',
      date: '15 April 2026',
      summary:
        'Complete extract of all 10 manual journal entries exceeding ₹0.25 Crore posted in the final four days of FY 2025–26, showing posting timestamps, preparers, approvers, and narrations.',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checked with EX-05 (Bay 9 Count Sheet) and EX-04 (CFO ₹40 Cr PBT bonus threshold), uncovers the hidden second fraud scheme: CFO Devendra Malhotra posted late-night unapproved manual JEs booking ₹9.80 Cr fictitious bill-and-hold revenue (JE-9941/9942, +₹2.80 Cr PBT) and reversing ₹1.60 Cr warranty provision (JE-9948, +₹1.60 Cr PBT)—inflating PBT by ₹4.40 Cr from ₹35.60 Cr to ₹40.00 Cr.',
      kind: 'table',
      unitNote: 'Amounts in ₹ Crore | Direct Read-Only ERP Extract | Period: 28–31 March 2026',
      columns: [
        { key: 'jeNo', label: 'JE No.', type: 'text' },
        { key: 'postedAt', label: 'Posted Date & Time (IST)', type: 'text' },
        { key: 'userId', label: 'Posted / Approved By', type: 'text', filterable: true },
        { key: 'entry', label: 'Debit / Credit Accounts', type: 'text' },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'number', align: 'right' },
        { key: 'narration', label: 'ERP Narration & Approval Status', type: 'text' },
      ],
      rows: [
        {
          jeNo: 'JE-9931',
          postedAt: '2026-03-28 11:10',
          userId: 'ACC_MGR_01 / FIN_CTRL_02',
          entry: 'Dr. Depreciation Exp. / Cr. Accum. Depr.',
          amountCr: 3.4,
          narration: 'Q4 scheduled depreciation per Fixed Asset Register (Approved)',
        },
        {
          jeNo: 'JE-9932',
          postedAt: '2026-03-28 15:25',
          userId: 'ACC_MGR_02 / FIN_CTRL_02',
          entry: 'Dr. Power & Fuel Exp. / Cr. Accrued Expenses',
          amountCr: 1.15,
          narration: 'March GUVNL electricity & gas accrual per utility meters (Approved)',
        },
        {
          jeNo: 'JE-9935',
          postedAt: '2026-03-29 14:40',
          userId: 'ACC_MGR_01 / FIN_CTRL_02',
          entry: 'Dr. Salaries & PF Exp. / Cr. Payroll Payable',
          amountCr: 4.85,
          narration: 'March payroll & statutory PF/ESIC accrual tied to HR register (Approved)',
        },
        {
          jeNo: 'JE-9937',
          postedAt: '2026-03-30 10:50',
          userId: 'ACC_MGR_02 / FIN_CTRL_02',
          entry: 'Dr. Finance Costs / Cr. Interest Accrued',
          amountCr: 1.9,
          narration: 'Q4 term-loan interest accrual per bank loan schedules (Approved)',
        },
        {
          jeNo: 'JE-9939',
          postedAt: '2026-03-30 16:05',
          userId: 'ACC_MGR_01 / FIN_CTRL_02',
          entry: 'Dr. Freight Outward / Cr. Logistics Payable',
          amountCr: 0.72,
          narration: 'March dispatched export freight bills verified to B/Ls (Approved)',
        },
        {
          jeNo: 'JE-9941',
          postedAt: '2026-03-30 23:18',
          userId: 'CFO_DMALHOTRA (Self-Posted)',
          entry: 'Dr. Trade Receivables (Zenith Global) / Cr. Export Revenue',
          amountCr: 9.8,
          narration: 'Top-side bill-and-hold Q4 export revenue — Bay 9 Spool Kits (NO Checker Sign-off)',
        },
        {
          jeNo: 'JE-9942',
          postedAt: '2026-03-30 23:21',
          userId: 'CFO_DMALHOTRA (Self-Posted)',
          entry: 'Dr. Cost of Goods Sold / Cr. Finished Goods Inventory',
          amountCr: 7.0,
          narration: 'Corresponding COGS derecognition for Bay 9 Spool Kits (NO Checker Sign-off)',
        },
        {
          jeNo: 'JE-9944',
          postedAt: '2026-03-31 12:15',
          userId: 'TAX_MGR_01 / FIN_CTRL_02',
          entry: 'Dr. Current Tax Expense / Cr. Provision for Tax',
          amountCr: 10.1,
          narration: 'FY 2025–26 income-tax provision per draft computation (Approved)',
        },
        {
          jeNo: 'JE-9946',
          postedAt: '2026-03-31 16:30',
          userId: 'ACC_MGR_01 / FIN_CTRL_02',
          entry: 'Dr. CSR Expense / Cr. CSR Unspent / Payable',
          amountCr: 0.84,
          narration: 'Statutory 2% CSR obligation under Sec. 135 (Approved)',
        },
        {
          jeNo: 'JE-9948',
          postedAt: '2026-03-31 23:44',
          userId: 'CFO_DMALHOTRA (Self-Posted)',
          entry: 'Dr. Provision for Warranty Claims / Cr. Other Operating Income',
          amountCr: 1.6,
          narration: 'Year-end management reserve release — zero actuarial memo attached (NO Checker Sign-off)',
        },
      ],
      footnote:
        'Trial Balance Check: Including JE-9941, JE-9942, and JE-9948, Draft FY 2025–26 Profit Before Tax stands at exactly ₹40.00 Crore. Standard ERP policy requires dual maker-checker approval for all manual JEs > ₹0.25 Crore.',
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      title: 'ERP Vendor Master & FY 2025–26 High-Value Disbursement Register',
      category: 'Vendor Master',
      date: '15 April 2026',
      summary:
        'Master bank accounts, registered addresses, service scopes, and FY 2025–26 total payouts across Chambal Hydraulics’ eight largest vendors.',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking VND-409 (Apex Industrial Supplies LLP: Bank SEED023456 / A/c 0481-0150-992, Plot 14B Alkapuri, ₹5.20 Cr paid across 4 tranches) against EX-04 proves an exact bank-account and address match with CFO Devendra Malhotra.',
      kind: 'table',
      unitNote: 'Amounts in ₹ Crore | Direct ERP Vendor Master Extract (FY 2025–26 Payouts)',
      columns: [
        { key: 'vendorId', label: 'Vendor ID', type: 'text', filterable: true },
        { key: 'vendorName', label: 'Vendor Name', type: 'text' },
        { key: 'category', label: 'Category', type: 'text', filterable: true },
        { key: 'bankAccount', label: 'IFSC / Bank Account No.', type: 'text' },
        { key: 'address', label: 'Registered Address', type: 'text' },
        { key: 'paidCr', label: 'FY26 Paid (₹ Cr)', type: 'number', align: 'right' },
      ],
      rows: [
        {
          vendorId: 'VND-401',
          vendorName: 'Baroda Alloy Castings Ltd.',
          category: 'Raw Material',
          bankAccount: 'GAME034567 / 3091-4420-881',
          address: 'GIDC Makarpura, Plot 88, Vadodara',
          paidCr: 46.5,
        },
        {
          vendorId: 'VND-402',
          vendorName: 'Gujarat Forging Works Ltd.',
          category: 'Raw Material',
          bankAccount: 'PLAY045678 / 0147-2000-774',
          address: 'GIDC Waghodia, Sector C, Vadodara',
          paidCr: 38.2,
        },
        {
          vendorId: 'VND-404',
          vendorName: 'Narmada Seals & Hydraulics Pvt. Ltd.',
          category: 'Components',
          bankAccount: 'STAR056789 / 9120-2004-661',
          address: 'Savli Industrial Estate, Vadodara',
          paidCr: 22.8,
        },
        {
          vendorId: 'VND-406',
          vendorName: 'WestCoast Container Lines Pvt. Ltd.',
          category: 'Export Freight',
          bankAccount: 'HERO067891 / 7711-0029-410',
          address: 'Mundra Port Trade Tower, Kutch',
          paidCr: 11.4,
        },
        {
          vendorId: 'VND-409',
          vendorName: 'Apex Industrial Supplies LLP',
          category: 'Consulting (No GRN)',
          bankAccount: 'SEED023456 / 0481-0150-992',
          address: 'Plot 14B, Alkapuri, Vadodara',
          paidCr: 5.2,
        },
        {
          vendorId: 'VND-411',
          vendorName: 'Saurashtra Precision Springs LLP',
          category: 'Components',
          bankAccount: 'EPIC078912 / 0219-0200-551',
          address: 'Metoda GIDC, Rajkot',
          paidCr: 14.6,
        },
        {
          vendorId: 'VND-414',
          vendorName: 'Western Industrial Packaging Co.',
          category: 'Packaging',
          bankAccount: 'DEMO011223 / 5020-0031-904',
          address: 'Nandesari GIDC, Vadodara',
          paidCr: 6.9,
        },
        {
          vendorId: 'VND-418',
          vendorName: 'Deccan CNC Tooling Systems',
          category: 'Spares & Maintenance',
          bankAccount: 'COOL022334 / 0039-0501-330',
          address: 'Bhosari MIDC, Pune',
          paidCr: 8.1,
        },
      ],
      footnote:
        'VND-409 Disbursement Breakdown (expensed under Technical Consulting Fees): Q1 ₹1.30 Cr (18 Jun 2025) + Q2 ₹1.25 Cr (22 Sep 2025) + Q3 ₹1.40 Cr (19 Dec 2025) + Q4 ₹1.25 Cr (14 Mar 2026) = ₹5.20 Crore. Zero consulting deliverables, timesheets, or vendor GST return filings found on record.',
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      title: 'Senior Management & Plant Leadership Employee Master (HR Payroll Extract)',
      category: 'Employee Master',
      date: '15 April 2026',
      summary:
        'Confidential HR payroll master showing salary bank accounts, residential addresses, and FY 2025–26 executive incentive triggers for senior personnel.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes two smoking guns: (1) EMP-002 (CFO Devendra Malhotra) shares exact bank account SEED023456 / 0481-0150-992 and address 14B Alkapuri with ghost vendor VND-409; (2) CFO’s ₹1.20 Cr performance bonus triggers ONLY if audited PBT ≥ ₹40.00 Cr (explaining his motive for Scheme 2’s ₹4.40 Cr top-side JEs!). Meanwhile, EMP-003 (Plant Head Suresh Kulkarni) has zero vendor overlap.',
      kind: 'table',
      unitNote: 'Confidential HR Payroll Database Extract — Provided Direct to Audit Partner by VP HR',
      columns: [
        { key: 'empId', label: 'Emp ID', type: 'text' },
        { key: 'name', label: 'Officer Name & Role', type: 'text' },
        { key: 'bankAccount', label: 'Salary IFSC / Bank Account', type: 'text' },
        { key: 'residence', label: 'Residential Address', type: 'text' },
        { key: 'bonusTrigger', label: 'FY 2025–26 Performance Bonus Rule', type: 'text' },
      ],
      rows: [
        {
          empId: 'EMP-001',
          name: 'Vikramaditya Rao (Managing Director)',
          bankAccount: 'PLAY045678 / 5010-0011-440',
          residence: '22, Race Course Road, Vadodara',
          bonusTrigger: 'Long-term 3-year ROCE equity grant',
        },
        {
          empId: 'EMP-002',
          name: 'Devendra Malhotra (Chief Financial Officer)',
          bankAccount: 'SEED023456 / 0481-0150-992',
          residence: '14B, Alkapuri, Vadodara',
          bonusTrigger: '₹1.20 Cr cash bonus if Audited Standalone PBT ≥ ₹40.00 Crore',
        },
        {
          empId: 'EMP-003',
          name: 'Suresh Kulkarni (Plant Head — Vadodara)',
          bankAccount: 'POWR033445 / 5010-0084-221',
          residence: '404, Karelibaug Residency, Vadodara',
          bonusTrigger: 'Plant OEE uptime & zero-accident safety bonus (₹0.15 Cr)',
        },
        {
          empId: 'EMP-004',
          name: 'Meenakshi Iyer (VP — Export Sales)',
          bankAccount: 'GAME034567 / 2018-9940-112',
          residence: '9, Gotri Road Villas, Vadodara',
          bonusTrigger: 'Export cash-collection linked commission',
        },
        {
          empId: 'EMP-005',
          name: 'Rajeshwari Patel (Head of Procurement)',
          bankAccount: 'STAR056789 / 9140-1002-883',
          residence: '18, Manjalpur Heights, Vadodara',
          bonusTrigger: 'Raw-material yield & supplier quality SLA bonus',
        },
        {
          empId: 'EMP-006',
          name: 'Karthik Nair (Head of IT & ERP)',
          bankAccount: 'COOL022334 / 0039-0144-779',
          residence: '7B, Akota Gardens, Vadodara',
          bonusTrigger: 'ERP uptime & cybersecurity SLA bonus',
        },
      ],
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      title: 'Covert Surprise Physical Inventory Count Sheets — Vadodara Warehouse (16 April 2026)',
      category: 'Inventory Count Sheets',
      date: '16 April 2026',
      summary:
        'Unannounced physical inventory count conducted by statutory audit staff across all five Vadodara Warehouse storage zones, reconciled to 31 March 2026 book inventory.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves the hidden twist: (1) Standard valve bins (Bins 1–4, ₹55.00 Cr) show ZERO physical shortage—refuting the whistleblower’s ₹4 Cr valve theft claim against Plant Head Suresh Kulkarni; (2) Locked Bay 9 physically holds ₹7.00 Cr of unshipped Export Spool Kits improperly derecognised on 30 March (JE-9941/9942) with zero e-way bills or customer bill-and-hold request.',
      kind: 'table',
      unitNote: 'Amounts in ₹ Crore (at Standard Cost) | Roll-back Verified to 31 March 2026',
      columns: [
        { key: 'zone', label: 'Warehouse Zone', type: 'text', filterable: true },
        { key: 'skuGroup', label: 'Inventory Category', type: 'text' },
        { key: 'bookCr', label: '31 Mar Book Stock (₹ Cr)', type: 'number', align: 'right' },
        { key: 'physicalCr', label: 'Physical Count (₹ Cr)', type: 'number', align: 'right' },
        { key: 'fieldNote', label: 'Auditor Physical Inspection Note', type: 'text' },
      ],
      rows: [
        {
          zone: 'Bin 1 — Main Floor',
          skuGroup: 'High-Pressure Axial Valves',
          bookCr: 18.5,
          physicalCr: 18.5,
          fieldNote: '100% physical tally matched perpetual stock ledger; zero missing units.',
        },
        {
          zone: 'Bin 2 — Main Floor',
          skuGroup: 'Servo Hydraulic Cylinders',
          bookCr: 14.2,
          physicalCr: 14.2,
          fieldNote: 'All serialised pallets verified intact; zero variance.',
        },
        {
          zone: 'Bin 3 — Rack West',
          skuGroup: 'Precision Valve Manifolds',
          bookCr: 12.8,
          physicalCr: 12.8,
          fieldNote: 'Weigh-counted & bar-code scanned; zero variance.',
        },
        {
          zone: 'Bin 4 — Rack East',
          skuGroup: 'Industrial Relief Assemblies',
          bookCr: 9.5,
          physicalCr: 9.5,
          fieldNote: 'Clean match to store register; Plant Head controls operating cleanly.',
        },
        {
          zone: 'Bay 9 — Locked Quarantine',
          skuGroup: 'Export Spool Kits (Zenith Global)',
          bookCr: 0.0,
          physicalCr: 7.0,
          fieldNote:
            '280 sealed pallets physically present & unshipped on 16 Apr! Zero e-way bills, zero shipping bills, zero signed customer bill-and-hold agreement. Handwritten tag: "Hold per CFO Devendra Malhotra oral instruction — billed 30 Mar."',
        },
      ],
      footnote:
        'Summary Check: Standard operating inventory (Bins 1–4) = ₹55.00 Cr book vs. ₹55.00 Cr physical (₹0.00 Cr theft/shortage). Bay 9 physical excess = ₹7.00 Cr (matching JE-9942 COGS derecognition of ₹7.00 Cr posted on 30 March at 23:21 IST). Direct inquiry of Zenith Global Exports on 17 April confirmed they never signed a bill-and-hold contract and have no obligation to pay until port delivery.',
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      title: 'Vadodara Factory Electricity Tariff & Rooftop Solar Net-Metering Log (Q4 FY 2025–26)',
      category: 'Utilities (Routine)',
      date: '10 April 2026',
      summary:
        'Routine quarterly GUVNL electricity bill reconciliation and solar net-metering credits for the Vadodara manufacturing unit.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant operational distractor. Routine electricity tariff schedules and solar net-metering credits have zero connection to the ghost-vendor misappropriation, inventory count, or CFO manual journal entries.',
      kind: 'table',
      unitNote: 'Vadodara Plant Utilities Summary — Q4 FY 2025–26',
      columns: [
        { key: 'month', label: 'Billing Month', type: 'text' },
        { key: 'gridUnits', label: 'Grid Units (kWh)', type: 'number', align: 'right' },
        { key: 'solarCredit', label: 'Solar Credit (kWh)', type: 'number', align: 'right' },
        { key: 'billLakhs', label: 'Net Bill (₹ Lakhs)', type: 'number', align: 'right' },
      ],
      rows: [
        { month: 'Jan 2026', gridUnits: 412000, solarCredit: 48000, billLakhs: 32.1 },
        { month: 'Feb 2026', gridUnits: 398000, solarCredit: 51000, billLakhs: 30.6 },
        { month: 'Mar 2026', gridUnits: 425000, solarCredit: 55000, billLakhs: 32.8 },
      ],
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      title: 'HR Welfare Circular — Annual Safety Helmet Replacement & Festival Gift Policy',
      category: 'HR Admin (Routine)',
      date: '08 April 2026',
      summary:
        'Routine internal HR policy memo detailing annual safety-gear replacement for shop-floor technicians and Diwali gift voucher budgets.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Minor staff welfare and safety-gear budgets (₹6.50 Lakhs) bear no relationship to the SA 240 fraud schemes or statutory reporting obligations.',
      kind: 'document',
      issuer: 'Chambal Hydraulics & Valves Ltd. — Human Resources',
      referenceNo: 'CHVL/HR/2025-26/19',
      sections: [
        {
          heading: 'Shop-Floor Safety & Welfare Budget',
          paragraphs: [
            'During FY 2025–26, HR procured 420 ISI-certified industrial safety helmets and distributed festive gift vouchers to permanent shop-floor workers at a combined approved spend of ₹6.50 Lakhs, fully supported by vendor tax invoices and employee acknowledgement registers.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Exact Ghost-Vendor Cash Misappropriation Confirmed via Bank Match (₹ Crore)',
      prompt:
        'Cross-check the Vendor Master (EX-03) against the Employee Master (EX-04) to identify the vendor sharing a bank account with a company officer. Enter the exact FY 2025–26 total payments diverted via that ghost vendor in ₹ Crore.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 3.45)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: ' Cr',
      expectedValue: 5.2,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      solutionSteps:
        'Cross-checking EX-03 (Vendor Master) against EX-04 (Employee Master) proves VND-409 (Apex Industrial Supplies LLP) shares identical bank account SEED023456 / 0481-0150-992 and address (14B, Alkapuri, Vadodara) with EMP-002 (CFO Devendra Malhotra). Exact FY 2025–26 disbursements = ₹1.30 (Q1) + ₹1.25 (Q2) + ₹1.40 (Q3) + ₹1.25 (Q4) = ₹5.20 Crore (exceeding the ₹1.00 Crore Sec. 143(12) threshold).',
    },
    {
      id: 'calc-2',
      stage: 'testing',
      title: 'Total Fraudulent Financial Reporting PBT Overstatement — Hidden Scheme 2 (₹ Crore)',
      prompt:
        'Cross-check the Year-End Manual Journal Entry Dump (EX-02) against the Surprise Physical Count Sheets (EX-05). Calculate the total FY 2025–26 Profit Before Tax (PBT) overstatement caused by CFO Devendra Malhotra’s unapproved manual year-end journal entries (in ₹ Crore).',
      formatHint: 'Enter PBT overstatement in ₹ Crore up to 2 decimal places (e.g., 2.85)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: ' Cr',
      expectedValue: 4.4,
      tolerance: 0.02,
      weight: 1.5,
      referenceExhibitIds: ['EX-02', 'EX-05'],
      solutionSteps:
        '1) Fictitious Bill-and-Hold Export Sale (JE-9941 & JE-9942, 30 March 23:18–23:21 IST; refuted by ₹7.00 Cr unshipped stock in Bay 9 EX-05 & Zenith Global confirmation): Revenue overstated by ₹9.80 Cr minus COGS overstated by ₹7.00 Cr = +₹2.80 Crore net PBT overstatement.\n2) Unsupported Management Warranty Provision Reversal (JE-9948, 31 March 23:44 IST): +₹1.60 Crore PBT overstatement.\nTotal Scheme 2 PBT Overstatement = ₹2.80 + ₹1.60 = ₹4.40 Crore (220.00% of ₹2.00 Cr Overall Materiality).',
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'True Adjusted Profit Before Tax (PBT) After Reversing Scheme 2 Entries (₹ Crore)',
      prompt:
        'Deduct your quantified Scheme 2 fraudulent PBT overstatement from Chambal Hydraulics’ Draft Reported PBT (₹40.00 Crore) to compute the true adjusted FY 2025–26 PBT in ₹ Crore.',
      formatHint: 'Enter adjusted PBT in ₹ Crore up to 2 decimal places (e.g., 31.20)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: ' Cr',
      expectedValue: 35.6,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['EX-02', 'EX-04', 'EX-05'],
      solutionSteps:
        'Draft Reported PBT = ₹40.00 Crore (artificially hitting CFO Devendra Malhotra’s ₹40.00 Cr threshold for his ₹1.20 Cr cash bonus in EX-04). Deducting Scheme 2 fraudulent PBT overstatement of ₹4.40 Crore yields True Adjusted PBT = ₹40.00 − ₹4.40 = ₹35.60 Crore (falling ₹4.40 Cr short of the bonus threshold!). Note: The ₹5.20 Cr ghost-vendor payments were already expensed under Consulting Fees in FY 2025–26, so they represent misappropriated cash/misclassified expense rather than PBT overstatement.',
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Maximum Statutory Days Under Sec. 143(12) & Rule 13 to File Form ADT-4 (No Board Reply)',
      prompt:
        'Under Companies Act, 2013 Section 143(12) read with Rule 13 (for fraud ≥ ₹1 Crore), calculate the maximum total calendar days from the date of knowledge of fraud to the deadline for forwarding Form ADT-4 to the Central Government if the Board fails to submit its reply within the statutory reply window.',
      formatHint: 'Enter whole number of calendar days (e.g., 45)',
      unitLabel: 'days',
      suffix: ' days',
      expectedValue: 62,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      solutionSteps:
        'Under Companies Act, 2013 Sec. 143(12) & Rule 13 of Companies (Audit and Auditors) Rules, 2014 (fraud ≥ ₹1 Crore): Step 1 = Report to Board/Audit Committee within 2 days of knowledge (18 Apr → 20 Apr 2026); Step 2 = Wait up to 45 days for Board/AC reply (20 Apr → 04 Jun 2026); Step 3 = Forward Form ADT-4 to Central Government (MCA) within 15 days after expiry of the 45-day period if no reply received (04 Jun → 19 Jun 2026). Maximum total calendar days = 2 + 45 + 15 = 62 days.',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Execute covert forensic testing across the six audit items below by vouching EX-01’s allegations and testing year-end JEs, master files, and physical count sheets (select at least 4 samples or all 6), then record structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'SMP-01',
        referenceCode: 'VND-409 × EMP-002 (Bank Match)',
        area: 'Ghost-Vendor Misappropriation',
        description: 'Cross-match Apex Industrial Supplies LLP (EX-03) against CFO payroll master (EX-04).',
        recordedAmountLabel: '₹5.20 Cr (4 Tranches)',
        vouchingResult:
          'Vouched against EX-03 & EX-04: VND-409 (Apex Industrial Supplies LLP) shares identical bank account SEED023456 / 0481-0150-992 and address (14B Alkapuri, Vadodara) with EMP-002 (CFO Devendra Malhotra). Four FY26 disbursements totalling ₹5.20 Cr lack any consulting deliverables, GRNs, or GST filings.',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'SMP-02',
        referenceCode: 'COUNT-BINS1-4 (Plant Head Check)',
        area: 'Surprise Physical Inventory Count',
        description: 'Vouch whistleblower’s ₹4 Cr valve-theft accusation against Plant Head Suresh Kulkarni.',
        recordedAmountLabel: 'Book ₹55.00 Cr | Phys ₹55.00 Cr',
        vouchingResult:
          'Vouched against EX-04 & EX-05: Surprise count of Bins 1–4 tallied 100% (₹55.00 Cr physical vs. ₹55.00 Cr book — ₹0.00 Cr shortage). EMP-003 (Suresh Kulkarni) also has zero vendor bank/address overlap. Whistleblower’s theft allegation against the Plant Head is UNSUBSTANTIATED.',
        linkedExhibitId: 'EX-05',
        hasException: false,
      },
      {
        id: 'SMP-03',
        referenceCode: 'BAY-9 × JE-9941/9942 (Bill & Hold)',
        area: 'SA 240 ¶26 Revenue Recognition',
        description: 'Cross-check locked Bay 9 physical spool kits against CFO’s 30 Mar 23:18 IST export JEs.',
        recordedAmountLabel: 'Rev ₹9.80 Cr | COGS ₹7.00 Cr',
        vouchingResult:
          'Vouched against EX-02 & EX-05: 280 sealed pallets (₹7.00 Cr cost) remain unshipped in Bay 9 on 16 April with zero e-way bills, zero shipping bills, and zero signed bill-and-hold request. Zenith Global confirmed on 17 April no transfer of control occurred. CFO_DMALHOTRA self-posted JE-9941/9942 at 23:18 IST without checker approval.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'SMP-04',
        referenceCode: 'JE-9948 (Warranty Reversal)',
        area: 'SA 240 ¶31–32 Management Override',
        description: 'Test CFO’s 31 Mar 23:44 IST manual reversal of Warranty Provision (₹1.60 Cr).',
        recordedAmountLabel: '₹1.60 Cr Reserve Release',
        vouchingResult:
          'Vouched against EX-02 & EX-04: CFO_DMALHOTRA self-posted JE-9948 at 23:44 IST on 31 March reversing ₹1.60 Cr warranty provision into Other Operating Income with zero actuarial basis or checker approval—pushing Draft PBT right up to the ₹40.00 Cr threshold for his ₹1.20 Cr cash bonus.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'SMP-05',
        referenceCode: 'JE-9935 (March Payroll Accrual)',
        area: 'Routine Manual JE Control Sample',
        description: 'Vouch routine year-end payroll accrual JE-9935 (₹4.85 Cr) as a clean control item.',
        recordedAmountLabel: '₹4.85 Cr | Dual Approved',
        vouchingResult:
          'Vouched against EX-02: Posted during normal business hours (29 Mar 14:40 IST) by ACC_MGR_01, approved by FIN_CTRL_02, and reconciled cleanly to HR payroll & statutory PF registers. Zero exception.',
        linkedExhibitId: 'EX-02',
        hasException: false,
      },
      {
        id: 'SMP-06',
        referenceCode: 'VND-402 (Gujarat Forging Works)',
        area: 'Legitimate Vendor Control Sample',
        description: 'Vouch major raw-material supplier VND-402 (₹38.20 Cr) against Employee Master.',
        recordedAmountLabel: '₹38.20 Cr | Clean Vendor',
        vouchingResult:
          'Vouched against EX-03 & EX-04: Independent Deccan Commercial Bank corporate bank account, verified GIDC Waghodia factory address, zero overlap with any employee, and full 3-way PO/GRN support. Zero exception.',
        linkedExhibitId: 'EX-03',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'find-1',
        title: 'Finding 1 — Scheme 1 Confirmed: CFO Ghost-Vendor Misappropriation (VND-409 × EMP-002)',
        prompt:
          'Document Condition, Criteria, and Effect proving CFO Devendra Malhotra’s ghost-vendor siphoning.',
        conditionPlaceholder:
          'State what EX-03 × EX-04 proved about Apex Industrial Supplies LLP and the exact FY26 disbursements...',
        criteriaPlaceholder:
          'Cite SA 240, Companies Act Sec. 143(12) & Rule 13, and CARO 2020 Clause (xi)...',
        effectPlaceholder:
          'State the exact cash misappropriation, statutory reporting trigger, and internal control impact...',
        modelCondition:
          'Covert cross-matching of Vendor Master (EX-03) and Employee Master (EX-04) confirmed that ghost vendor Apex Industrial Supplies LLP (VND-409) shares exact bank account SEED023456 / 0481-0150-992 and residential address 14B Alkapuri with CFO Devendra Malhotra (EMP-002), diverting ₹5.20 Cr across 4 FY26 payments with zero consulting deliverables or GRNs.',
        modelCriteria:
          'Under SA 240, misappropriation of assets involving senior management requires covert verification and escalation to TCWG; under Companies Act, 2013 Section 143(12) & Rule 13, fraud ≥ ₹1.00 Crore by an officer requires mandatory reporting to the Board/Audit Committee and Central Government (Form ADT-4).',
        modelEffect:
          'Company funds of ₹5.20 Cr (260% of ₹2.00 Cr materiality) were misappropriated by the CFO and misclassified inside Technical Consulting Fees, triggering mandatory Section 143(12) ADT-4 filing, CARO 2020 Clause (xi) disclosure, and an Adverse IFC opinion under Sec. 143(3)(i).',
      },
      {
        id: 'find-2',
        title: 'Finding 2 — Refuted Plant Head Accusation vs. Hidden Scheme 2 (Revenue & Warranty Override)',
        prompt:
          'Document Condition, Criteria, and Effect contrasting the false theft allegation against the hidden second fraud scheme.',
        conditionPlaceholder:
          'Detail the Bins 1–4 physical count result, Bay 9 unshipped spool kits, and CFO’s late-night manual JEs (JE-9941/9942 & JE-9948)...',
        criteriaPlaceholder:
          'Cite SA 240 ¶26 (Revenue Recognition), SA 240 ¶31–32 (Management Override), Ind AS 115 bill-and-hold rules, and Ind AS 37...',
        effectPlaceholder:
          'Quantify revenue overstatement, net PBT overstatement, true adjusted PBT, and CFO bonus motive...',
        modelCondition:
          'Surprise count of Bins 1–4 (EX-05) tallied ₹55.00 Cr with zero shortage—exonerating Plant Head Suresh Kulkarni. However, Bay 9 held ₹7.00 Cr of unshipped Export Spool Kits with zero e-way bills or bill-and-hold contract, directly refuting CFO_DMALHOTRA’s self-posted 30 March 23:18 IST bill-and-hold revenue JE-9941 (₹9.80 Cr) & COGS JE-9942 (₹7.00 Cr), alongside his 31 March 23:44 IST unsupported ₹1.60 Cr warranty reversal (JE-9948).',
        modelCriteria:
          'SA 240 ¶26 presumes fraud risk in revenue recognition and SA 240 ¶31–32 mandates testing year-end manual journal entries for management override; Ind AS 115 prohibits bill-and-hold revenue without substantive customer request and transfer of control, and Ind AS 37 prohibits arbitrary provision releases.',
        modelEffect:
          'Revenue is overstated by ₹9.80 Cr, Inventories are understated by ₹7.00 Cr, Warranty Provisions are understated by ₹1.60 Cr, and Draft PBT is overstated by ₹4.40 Cr (220% of materiality; true adjusted PBT ₹35.60 Cr vs. ₹40.00 Cr reported solely to trigger CFO’s ₹1.20 Cr bonus).',
      },
      {
        id: 'find-3',
        title: 'Finding 3 — Covert Discipline, TCWG Governance Escalation & Statutory Timeline',
        prompt:
          'Document Condition, Criteria, and Effect governing confidentiality, TCWG reporting, and Section 143(12) deadlines.',
        conditionPlaceholder:
          'Explain why the suspect CFO and local police are excluded from direct auditor reporting, and specify the exact knowledge date and statutory milestones...',
        criteriaPlaceholder:
          'Cite SA 240 ¶40–43, SA 260, ICAI Code of Ethics confidentiality, and Companies Act Sec. 143(12) & Rule 13...',
        effectPlaceholder:
          'List exact calendar deadlines from 18 April 2026 and audit opinion / withdrawal consequences if TCWG fails to act...',
        modelCondition:
          'Both confirmed schemes involve senior management (CFO Devendra Malhotra) with knowledge crystallised on 18 April 2026 (totalling ₹5.20 Cr asset theft + ₹4.40 Cr PBT manipulation).',
        modelCriteria:
          'SA 240 ¶40–42 requires reporting management fraud immediately to TCWG (Audit Committee / Independent Directors—never the suspect CFO). SA 240 ¶43 and ICAI Code of Ethics prohibit unilateral police FIRs, limiting external reporting strictly to legal duties: Sec. 143(12) & Rule 13 (2 days to Board/AC → 45 days for reply → 15 days to Central Govt via Form ADT-4; max 62 days).',
        modelEffect:
          'Audit Committee must be notified by 20 April 2026, Board reply due by 04 June 2026, and Form ADT-4 forwarded to MCA within 15 days of reply (latest 19 June 2026). Absent full restatement and appropriate governance remediation, a Modified Opinion (SA 705) or withdrawal assessment (SA 240 ¶38) is required.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'Identifying SA 240 Presumed Risks of Material Misstatement Due to Fraud',
      context:
        'Before planning forensic procedures on Chambal Hydraulics & Valves Ltd., your engagement team debates which financial statement areas carry a mandatory presumed fraud risk under SA 240.',
      prompt:
        'Which two areas carry presumed risks of material misstatement due to fraud under SA 240?',
      options: [
        {
          id: 'opt-a',
          text: 'Revenue Recognition (SA 240 ¶26, rebuttable) and Management Override of Controls (SA 240 ¶31, non-rebuttable; ¶32 JE testing).',
        },
        {
          id: 'opt-b',
          text: 'Payroll Processing (SA 240 ¶26) and Fixed Asset Depreciation (SA 240 ¶31) as recurring operating expenses.',
        },
        {
          id: 'opt-c',
          text: 'Vendor Master Maintenance (SA 240 ¶26) and Warehouse Security (SA 240 ¶31), triggered only after a whistleblower letter arrives.',
        },
        {
          id: 'opt-d',
          text: 'Revenue Recognition (SA 240 ¶26, non-rebuttable) and Statutory Tax Provisioning (SA 240 ¶31, rebuttable), testing Management Override only after controls fail.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02'],
      weight: 1,
      standardReference: 'SA 240 ¶26, ¶31, ¶32',
      debriefExplanation:
        'SA 240 establishes exactly two presumed fraud risks: (1) Fraud in Revenue Recognition (SA 240 ¶26 — rebuttable only with documented justification, clearly applicable here given Bay 9 bill-and-hold manipulation), and (2) Management Override of Controls (SA 240 ¶31 — non-rebuttable in EVERY audit, requiring mandatory SA 240 ¶32 procedures on manual journal entries, accounting estimates like warranty provisions, and unusual significant transactions).',
    },
    {
      id: 'dec-2',
      stage: 'risk-materiality',
      title: 'Covert Investigation Discipline After Receiving the Anonymous Letter (EX-01)',
      context:
        'On 12 April 2026, your team has just read EX-01 accusing CFO Devendra Malhotra and Plant Head Suresh Kulkarni. Your audit senior proposes six possible next steps.',
      prompt:
        'Which combination of three procedures preserves covert investigative discipline without tipping off suspects or destroying digital evidence?',
      options: [
        {
          id: 'opt-a',
          text: '(1) Silent CAAT match of Vendor vs. Employee bank accounts (EX-03×04); (2) Unannounced Vadodara count (EX-05); (3) Covert JE testing (EX-02, SA 240 ¶32).',
        },
        {
          id: 'opt-b',
          text: '(1) Confront CFO Malhotra directly; (2) Ask Plant Head Kulkarni for a stock affidavit; (3) Email the CFO for personal vendor accounts.',
        },
        {
          id: 'opt-c',
          text: '(1) Give Kulkarni 48 hours’ notice for a warehouse count; (2) Ask CFO Malhotra to extract March manual JEs; (3) Forward EX-01 to Internal Audit.',
        },
        {
          id: 'opt-d',
          text: '(1) File an FIR at Vadodara Police Station attaching EX-01 immediately; (2) Freeze all company bank accounts; (3) Issue a Disclaimer without checking ERP logs or stock.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1,
      standardReference: 'SA 240 ¶29, ¶32 (Unpredictability & Covert Evidence Preservation)',
      debriefExplanation:
        'Confronting or emailing a suspect CFO (who holds ERP admin privileges) or giving advance warning before an inventory count risks immediate destruction of logs and tampering with physical stock. SA 240 demands unpredictability and covert evidence preservation: independent read-only master-file bank matching, unannounced physical counts, and silent year-end manual JE testing.',
    },
    {
      id: 'dec-3',
      stage: 'testing',
      title: 'Forensic Verdict & Proper Governance Reporting Line (TCWG vs. CFO vs. Police)',
      context:
        'You have completed cross-exhibit testing across EX-01 through EX-05, resolving both allegations in the anonymous letter and uncovering what was hidden in EX-02 and EX-05.',
      prompt:
        'Which forensic summary and escalation channel complies strictly with SA 240 and the ICAI Code of Ethics?',
      options: [
        {
          id: 'opt-a',
          text: 'Report solely to Audit Committee (TCWG, SA 240 ¶40–42): confirm VND-409 theft, exonerate Kulkarni, expose Scheme 2 JEs, and initiate Sec. 143(12).',
        },
        {
          id: 'opt-b',
          text: 'Present draft findings to CFO Malhotra for SA 580 explanation before telling the Audit Committee; drop Kulkarni quietly.',
        },
        {
          id: 'opt-c',
          text: 'Bypass the Audit Committee and hand EX-01 through EX-05 directly to Vadodara Police under SA 240 ¶43 to arrest both suspects immediately.',
        },
        {
          id: 'opt-d',
          text: 'Report only confirmed VND-409 ghost-vendor payouts to the Audit Committee because EX-01 omitted revenue, treating JE-9941/9948 as routine year-end adjustments.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 240 ¶40–43; SA 260 (Revised); Companies Act, 2013 Sec. 143(12); ICAI Code of Ethics',
      debriefExplanation:
        'Forensic integrity requires both complete fact-finding (exonerating Suresh Kulkarni on Bins 1–4 while exposing CFO Malhotra’s VND-409 ghost-vendor theft AND his hidden Scheme 2 revenue/warranty override) and strict governance escalation: report to TCWG (Audit Committee/Independent Directors) under SA 240 ¶40–42—NEVER to the suspect CFO (who is implicated) and NEVER unilaterally to local police (breaching client confidentiality under SA 240 ¶43 / ICAI Code of Ethics, where external reporting is restricted strictly to statutory duties like Sec. 143(12) Central Govt ADT-4 filing).',
    },
    {
      id: 'dec-4',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Managing Director Requests Private Settlement Without Sec. 143(12) Filing',
      context:
        'At an emergency executive session with Audit Committee Chair Mrs. Nandini Deshmukh, Managing Director Vikramaditya Rao pushes back on statutory Central Government reporting.',
      dialogue: [
        {
          speaker: 'Vikramaditya Rao',
          role: 'Managing Director, Chambal Hydraulics & Valves Ltd.',
          statement:
            'I appreciate you bringing this straight to us instead of tipping off Devendra. Look—once confronted by our Board, Devendra has offered to resign immediately and wire back the entire ₹5.20 Crore within 72 hours! If the company recovers 100% of its cash with zero net loss, and given that the whistleblower was completely wrong about Suresh Kulkarni, surely we can settle this internally and skip filing Form ADT-4 with the Central Government so our listed share price doesn’t crash 30%?',
        },
        {
          speaker: 'Forensic Audit & Fraud Investigation Senior Manager',
          role: 'Your Desk',
          statement:
            'Recovering stolen funds is excellent governance for shareholders, Vikramaditya, but it does not extinguish our statutory obligation under the Companies Act, 2013.',
        },
      ],
      prompt: 'How must you respond to Managing Director Vikramaditya Rao’s proposal?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse waiver: Sec. 143(12)/Rule 13 apply despite repayment; report in 2d, await 45d reply, file ADT-4 in 15d, plus CARO 2020 (xi).',
        },
        {
          id: 'opt-b',
          text: 'Waive Form ADT-4 if Malhotra repays ₹5.20 Cr within 72 hours, cutting net loss below the ₹1.00 Cr Sec. 143(12) limit.',
        },
        {
          id: 'opt-c',
          text: 'Waive Form ADT-4 because the Board is taking swift disciplinary action, and limit reporting to a brief CARO 2020 Clause (xi) note.',
        },
        {
          id: 'opt-d',
          text: 'Delay starting the 2-day Section 143(12) clock by 30 days so the company can finish an internal review and issue a quiet press release first.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      weight: 1.5,
      standardReference: 'Companies Act, 2013 Sec. 143(12) & Rule 13; CARO 2020 Clause (xi); SA 240',
      debriefExplanation:
        'Rao’s argument is commercially understandable (full cash recovery protects shareholders from panic), yet legally impossible: Section 143(12) & Rule 13 attach to the *occurrence* of a fraud involving ₹1.00 Crore or more committed against the company by its officers/employees—repayment or resignation may be noted in the Board’s reply, but NEVER waives the 2-day / 45-day / 15-day Form ADT-4 reporting mandate or CARO 2020 Clause (xi) disclosure.',
    },
    {
      id: 'dec-5',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Client Legal Counsel Downplays Scheme 2 & Suggests Auditor Police FIR',
      context:
        'Company Legal Counsel raises two challenges right before the Audit Committee finalises the minutes.',
      dialogue: [
        {
          speaker: 'Advocate R. Deshpande',
          role: 'External Legal Counsel, Chambal Hydraulics & Valves Ltd.',
          statement:
            'Two quick points. First, on JE-9941 (₹9.80 Crore to Zenith Global Exports), Zenith is a genuine repeat customer who informally asked us to hold Bay 9 kits until mid-April—so let’s treat that as an honest Ind AS 115 cut-off error, not fraud! Second, since you confirmed Devendra’s ₹5.20 Crore theft is criminal misappropriation, shouldn’t your audit firm walk over to Vadodara Police Station right now and lodge an FIR directly to demonstrate good faith?',
        },
        {
          speaker: 'Forensic Audit & Fraud Investigation Senior Manager',
          role: 'Your Desk',
          statement:
            'Both points confuse accounting error with intentional management override and confuse the Board’s police-reporting role with the statutory auditor’s confidentiality mandate.',
        },
      ],
      prompt: 'How do you address Legal Counsel’s two assertions under SA 240 and the ICAI Code of Ethics?',
      options: [
        {
          id: 'opt-a',
          text: 'Classify JE-9941/9948 as Management Override fraud (SA 240 ¶26, ¶31–32); refuse police FIR per SA 240 ¶43/ICAI ethics—report via Sec. 143(12) only.',
        },
        {
          id: 'opt-b',
          text: 'Reclassify JE-9941/9942 as an Ind AS 115 cut-off error once reversed, and file a joint FIR with Vadodara Police alongside the Chair.',
        },
        {
          id: 'opt-c',
          text: 'Classify JE-9941/9942 as fraudulent revenue recognition, and file a criminal FIR directly with Vadodara Police under SA 240 ¶43 to protect the firm.',
        },
        {
          id: 'opt-d',
          text: 'Accept management’s explanation on JE-9941 and JE-9948 if the CFO forfeits his ₹1.20 Cr bonus, restricting ADT-4 and TCWG reporting solely to VND-409.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-02', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 240 ¶26, ¶31–32, ¶43; Ind AS 115; Ind AS 37; ICAI Code of Ethics; Sec. 143(12)',
      debriefExplanation:
        'Counsel’s arguments are partly plausible on the surface (Zenith IS a real customer; criminal theft DOES warrant police action by the victim company). Yet: (1) Late-night unapproved self-posting by the CFO at 23:18/23:44 IST on 30–31 March with no bill-and-hold contract (denied by Zenith) plus an arbitrary ₹1.60 Cr warranty release engineered to hit the exact ₹40.00 Cr bonus threshold is textbook intentional fraudulent financial reporting (SA 240 ¶26 & ¶31–32); (2) Under SA 240 ¶43 and ICAI Code of Ethics, the *auditor* must NOT unilaterally report to local police (breach of confidentiality)—the auditor files Form ADT-4 with the Central Government under Sec. 143(12), while the *Company / Board* decides on lodging a police FIR.',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Part A — Forensic Fraud Risk Memorandum (SA 240 ¶26, ¶31–32)',
      prompt:
        'Draft the internal Forensic Fraud Risk Memorandum for Engagement Partner CA Subhash Bhattacharya (Chambal Hydraulics & Valves Ltd., FY 2025–26). Include: (1) SA 240 presumed fraud risks (Revenue Recognition ¶26 & Management Override ¶31–32) and covert investigation discipline applied; (2) Objective evaluation of EX-01’s two whistleblower claims—confirming Scheme 1 (VND-409 Apex Industrial Supplies LLP = ₹5.20 Cr exact match to CFO EMP-002 bank/address) while exonerating Plant Head Suresh Kulkarni (EX-05 Bins 1–4 ₹55.00 Cr = ₹0 shortage); and (3) Forensic analysis of Hidden Scheme 2 (JE-9941/9942 ₹9.80 Cr fictitious revenue / ₹7.00 Cr Bay 9 unshipped COGS = +₹2.80 Cr PBT + JE-9948 ₹1.60 Cr warranty reversal = ₹4.40 Cr PBT overstatement; adjusted PBT ₹35.60 Cr vs. ₹40.00 Cr bonus threshold; 220% of ₹2.00 Cr materiality).',
      guidanceNote:
        'Keep the memo crisp, evidence-backed (citing EX-01 to EX-05), and clearly distinguish Asset Misappropriation (₹5.20 Cr) from Fraudulent Financial Reporting PBT overstatement (₹4.40 Cr).',
      recommendedWords: '220–320 words',
      minWordCount: 154,
      modelAnswer: [
        'INTERNAL FORENSIC FRAUD RISK MEMORANDUM — CHAMBAL HYDRAULICS & VALVES LTD. (FY 2025–26)',
        'To: CA Subhash Bhattacharya, Engagement Partner | Date: 18 April 2026 | Materiality: ₹2.00 Cr (5% of ₹40.00 Cr Draft PBT).',
        '1. Presumed Fraud Risks & Covert Discipline (SA 240 ¶26, ¶31–32): In planning our response to the 12 April 2026 anonymous letter (EX-01), we evaluated both SA 240 presumed fraud risks—Revenue Recognition (¶26) and non-rebuttable Management Override of Controls (¶31). To preserve evidence and prevent log deletion by ERP-privileged suspects, we executed strictly covert procedures: independent Vendor–Employee bank matching (EX-03 × EX-04), an unannounced Vadodara Warehouse count (EX-05), and read-only extraction of year-end manual JEs (EX-02), avoiding any direct tip-off to CFO Devendra Malhotra or Plant Head Suresh Kulkarni.',
        '2. Objective Evaluation of Whistleblower Claims (Scheme 1 Confirmed; Plant Head Exonerated): (a) Scheme 1 — Asset Misappropriation CONFIRMED: EX-03 × EX-04 proves ghost vendor Apex Industrial Supplies LLP (VND-409) shares identical bank account SEED023456 / 0481-0150-992 and address (14B Alkapuri) with CFO Devendra Malhotra (EMP-002), siphoning exactly ₹5.20 Cr across 4 FY26 payments expensed under Technical Consulting with zero deliverables or GRNs. (b) Plant Head Allegation REFUTED: Surprise count of standard Bins 1–4 (EX-05) tallied ₹55.00 Cr physical vs. ₹55.00 Cr book (₹0.00 Cr shortage), and EMP-003 has zero vendor overlap—exonerating Suresh Kulkarni.',
        '3. Discovery of Hidden Scheme 2 — Fraudulent Financial Reporting via Management Override: Cross-checking locked Bay 9 (EX-05) against EX-02 exposed an undisclosed second fraud by CFO_DMALHOTRA motivated by his ₹1.20 Cr cash bonus requiring audited PBT ≥ ₹40.00 Cr (EX-04): (a) JE-9941/9942 (30 Mar 23:18–23:21 IST, unapproved) booked ₹9.80 Cr bill-and-hold export revenue and derecognised ₹7.00 Cr COGS (+₹2.80 Cr PBT), refuted by ₹7.00 Cr of unshipped spool kits physically sitting in Bay 9 with zero e-way bills and Zenith Global’s denial of any bill-and-hold deal (violating Ind AS 115); (b) JE-9948 (31 Mar 23:44 IST, unapproved) reversed ₹1.60 Cr warranty provision without actuarial support (violating Ind AS 37). Total Scheme 2 PBT overstatement = ₹4.40 Cr (220% of materiality), reducing true adjusted PBT from ₹40.00 Cr to ₹35.60 Cr.',
      ],
      keyTerms: [
        { term: 'SA 240 ¶26', aliases: ['Revenue Recognition', 'presumed fraud risk'], rubricPointId: 'rub-1a', minOccurrences: 1 },
        { term: 'SA 240 ¶31', aliases: ['Management Override', 'SA 240 ¶32', 'manual journal entries'], rubricPointId: 'rub-1a', minOccurrences: 1 },
        { term: '5.20', aliases: ['₹5.20 Cr', 'VND-409', 'Apex Industrial', '0481-0150-992'], rubricPointId: 'rub-1b', minOccurrences: 1 },
        { term: 'Suresh Kulkarni', aliases: ['exonerated', 'Bins 1–4', 'zero shortage', 'partly wrong'], rubricPointId: 'rub-1b', minOccurrences: 1 },
        { term: '4.40', aliases: ['₹4.40 Cr', '9.80', '7.00', '2.80', '1.60', '35.60'], rubricPointId: 'rub-1c', minOccurrences: 1 },
        { term: 'Bay 9', aliases: ['bill-and-hold', 'Ind AS 115', 'JE-9941', 'JE-9948'], rubricPointId: 'rub-1c', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-1a',
          criterion: 'SA 240 Presumed Risks & Covert Forensic Discipline',
          detail:
            'Cites SA 240 ¶26 (Revenue Recognition) & ¶31–32 (Management Override) and documents the three covert procedures avoiding tip-offs.',
          maxPoints: 5,
        },
        {
          id: 'rub-1b',
          criterion: 'Objective Verification of Whistleblower Claims (Scheme 1 vs. Plant Head)',
          detail:
            'Confirms exact ₹5.20 Cr VND-409 × EMP-002 bank/address match while explicitly exonerating Plant Head Suresh Kulkarni via EX-05 Bins 1–4 (₹55.00 Cr = ₹0 shortage).',
          maxPoints: 5,
        },
        {
          id: 'rub-1c',
          criterion: 'Quantification of Hidden Scheme 2 (Revenue + Warranty Override & Adjusted PBT)',
          detail:
            'Links Bay 9 (EX-05) to JE-9941/9942 (+₹2.80 Cr PBT; ₹9.80 Cr Rev / ₹7.00 Cr COGS) and JE-9948 (+₹1.60 Cr) = ₹4.40 Cr PBT overstatement (adjusted PBT ₹35.60 Cr; bonus motive ₹40.00 Cr).',
          maxPoints: 5,
        },
      ],
    },
    {
      id: 'wq-2',
      title: 'Part B — Audit Committee (TCWG) Communication Letter & Section 143(12) Statutory Timeline',
      prompt:
        'Draft the formal confidential letter to Audit Committee Chairperson Mrs. Nandini Deshmukh (TCWG) under SA 240 ¶40–42 & SA 260, accompanied by the exact Section 143(12) & Rule 13 Central Government reporting timeline starting from fraud knowledge date 18 April 2026. Include: (1) Strict recipient governance (excluding suspect CFO Devendra Malhotra and refusing unilateral local police FIR under SA 240 ¶43 / ICAI confidentiality); (2) Exact statutory milestones and calendar dates (2 days to Board/AC = 20 April 2026; 45 days for Board reply = 04 June 2026; 15 days for Form ADT-4 to MCA = 19 June 2026; max 62 days); (3) Explicit rejection of waiving Form ADT-4 upon CFO repayment/resignation; and (4) Required financial restatements, CARO 2020 Clause (xi), Adverse IFC (Sec. 143(3)(i)), and SA 705 / SA 240 withdrawal warning.',
      guidanceNote:
        'Ensure every statutory calendar date from 18 April 2026 is exact and clearly state why external reporting goes to MCA (Central Govt), not local police.',
      recommendedWords: '220–320 words',
      minWordCount: 154,
      modelAnswer: [
        'STRICTLY CONFIDENTIAL — FORMAL FRAUD COMMUNICATION TO AUDIT COMMITTEE (TCWG) & STATUTORY NOTICE UNDER SECTION 143(12)',
        'To: Mrs. Nandini Deshmukh, Chairperson — Audit Committee (Independent Director), Chambal Hydraulics & Valves Ltd. | Date: 19 April 2026 (within 2 days of 18 April 2026 knowledge date) | Distribution: Independent Directors & Audit Committee ONLY (Suspect CFO Devendra Malhotra STRICTLY EXCLUDED).',
        '1. Governance Escalation & Confidentiality Mandate (SA 240 ¶40–43): Pursuant to SA 240 ¶40–42 and SA 260, we formally report two substantiated frauds involving CFO Devendra Malhotra: (i) ₹5.20 Crore cash misappropriation via ghost vendor Apex Industrial Supplies LLP (VND-409, matching CFO’s bank account 0481-0150-992), and (ii) ₹4.40 Crore fraudulent PBT overstatement (₹9.80 Cr fictitious Bay 9 bill-and-hold revenue / ₹7.00 Cr COGS + ₹1.60 Cr unsupported warranty reversal), reducing true PBT to ₹35.60 Crore. Note that Plant Head Suresh Kulkarni has been cleared of inventory theft. In strict adherence to SA 240 ¶43 and the ICAI Code of Ethics, our firm will NOT lodge an independent police FIR (client confidentiality); the Board/Audit Committee must determine appropriate criminal/civil action, while our firm fulfils its mandatory statutory reporting duty to the Central Government.',
        '2. Mandatory Section 143(12) & Rule 13 Statutory Timeline (Fraud ≥ ₹1.00 Crore): Because officer fraud (₹5.20 Cr misappropriation alone) exceeds ₹1.00 Crore, subsequent repayment or CFO resignation CANNOT waive statutory filing:',
        '  • Day 0 (18 April 2026): Fraud substantiated via forensic cross-checks (knowledge crystallised).',
        '  • Step 1 — Within 2 Days (by 20 April 2026): Written report submitted to Board / Audit Committee requesting reply/observations within 45 days.',
        '  • Step 2 — Within 45 Days (by 04 June 2026): Deadline for Board / Audit Committee to furnish written reply and remedial actions (including any cash recovery).',
        '  • Step 3 — Within 15 Days of Reply / Expiry (latest 19 June 2026; Max 62 Days): Statutory auditor forwards Report + Board’s reply + Auditor’s comments to Central Government (MCA) in Form ADT-4.',
        '3. Financial Restatement & Audit Reporting Impact: We require immediate reversal of JE-9941, JE-9942, and JE-9948 (restating PBT to ₹35.60 Cr and Revenue to ₹470.20 Cr), transparent accounting/disclosure of the ₹5.20 Cr misappropriation, and revocation of CFO ERP access. We will disclose the fraud under CARO 2020 Clause (xi) and report an Adverse IFC Opinion under Section 143(3)(i). Failure by management/TCWG to restate the financial statements or remediate governance will mandate a Modified (Adverse/Qualified) Opinion under SA 705 and evaluation of engagement withdrawal under SA 240 ¶38.',
      ],
      keyTerms: [
        { term: 'Audit Committee', aliases: ['TCWG', 'Nandini Deshmukh', 'exclude CFO', 'not the CFO'], rubricPointId: 'rub-2a', minOccurrences: 1 },
        { term: 'SA 240 ¶43', aliases: ['confidentiality', 'police', 'not file FIR', 'Central Government'], rubricPointId: 'rub-2a', minOccurrences: 1 },
        { term: '20 April 2026', aliases: ['2 days', 'within two days'], rubricPointId: 'rub-2b', minOccurrences: 1 },
        { term: '04 June 2026', aliases: ['4 June 2026', '45 days'], rubricPointId: 'rub-2b', minOccurrences: 1 },
        { term: '19 June 2026', aliases: ['15 days', '62 days', 'ADT-4', 'Form ADT-4'], rubricPointId: 'rub-2b', minOccurrences: 1 },
        { term: 'Section 143(12)', aliases: ['143(12)', 'Rule 13', '₹1 Crore', 'repayment does not waive'], rubricPointId: 'rub-2b', minOccurrences: 1 },
        { term: 'CARO 2020', aliases: ['Clause (xi)', 'Adverse IFC', 'SA 705', 'Section 143(3)(i)'], rubricPointId: 'rub-2c', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-2a',
          criterion: 'Proper TCWG Governance & Confidentiality (No CFO Tip-Off / No Auditor Police FIR)',
          detail:
            'Addresses Audit Committee Chair (TCWG) under SA 240 ¶40–42 excluding suspect CFO, and correctly rejects unilateral auditor police FIR under SA 240 ¶43 / ICAI confidentiality.',
          maxPoints: 5,
        },
        {
          id: 'rub-2b',
          criterion: 'Exact Section 143(12) & Rule 13 Statutory Calendar',
          detail:
            'States exact 2-day (20 Apr 2026), 45-day Board reply (04 Jun 2026), and 15-day Form ADT-4 to MCA (latest 19 Jun 2026; max 62 days) deadlines and confirms repayment/resignation cannot waive filing.',
          maxPoints: 5,
        },
        {
          id: 'rub-2c',
          criterion: 'Restatement Demands, CARO 2020, IFC & SA 705 Reporting Consequences',
          detail:
            'Demands reversing ₹4.40 Cr PBT / ₹9.80 Cr revenue fraud & disclosing ₹5.20 Cr theft; notes CARO 2020 Clause (xi), Adverse IFC (Sec. 143(3)(i)), and SA 705 / withdrawal consequences.',
          maxPoints: 5,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-1',
      title: 'SA 240 Presumed Fraud Risks (¶26 & ¶31) & Covert Investigation Discipline',
      summary:
        'Correctly identified Revenue Recognition (SA 240 ¶26) and Management Override of Controls (SA 240 ¶31–32) as presumed fraud risks, and executed strictly covert procedures (bank-account cross-match, surprise warehouse count, silent manual JE extraction) without tipping off ERP-privileged suspects.',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      standardReference: 'SA 240 ¶26, ¶29, ¶31, ¶32',
      detectionDecisionIds: ['dec-1', 'dec-2'],
    },
    {
      id: 'iss-2',
      title: 'Scheme 1 Confirmed — CFO Ghost-Vendor Misappropriation (₹5.20 Crore via VND-409)',
      summary:
        'Cross-checking EX-03 (Vendor Master) against EX-04 (Employee Master) confirmed that Apex Industrial Supplies LLP (VND-409) shares identical bank account SEED023456 / 0481-0150-992 and address (14B Alkapuri) with CFO Devendra Malhotra (EMP-002), diverting ₹5.20 Crore across 4 payments.',
      provingExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      standardReference: 'SA 240; Companies Act, 2013 Sec. 143(12) & Rule 13',
      detectionRequiredExhibitIds: ['EX-03', 'EX-04'],
      detectionCalculationIds: ['calc-1'],
      detectionSampleIds: ['SMP-01'],
    },
    {
      id: 'iss-3',
      title: 'Hidden Twist Part 1 — Whistleblower Partly Wrong (Plant Head Exonerated on Bins 1–4)',
      summary:
        'Covert surprise physical inventory count (EX-05) across standard valve Bins 1–4 tallied ₹55.00 Cr physical against ₹55.00 Cr book (₹0.00 Cr shortage), and EX-04 confirmed zero vendor overlap—proving the whistleblower’s ₹4 Cr valve-theft claim against Plant Head Suresh Kulkarni was false.',
      provingExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      standardReference: 'SA 500; SA 501; SA 240 (Professional Skepticism)',
      detectionDecisionIds: ['dec-3'],
      detectionSampleIds: ['SMP-02'],
    },
    {
      id: 'iss-4',
      title: 'Hidden Twist Part 2 — Undisclosed Scheme 2: Revenue & Warranty Override (₹4.40 Cr PBT Overstatement)',
      summary:
        'Cross-checking EX-05 (Bay 9 ₹7.00 Cr unshipped Export Spool Kits with zero bill-and-hold contract) against EX-02 (late-night unapproved CFO JEs) and EX-04 (₹40.00 Cr PBT bonus trigger) uncovered ₹9.80 Cr fictitious revenue (+₹2.80 Cr PBT) plus ₹1.60 Cr unsupported warranty reversal = ₹4.40 Cr PBT overstatement (true adjusted PBT ₹35.60 Cr).',
      provingExhibitIds: ['EX-02', 'EX-04', 'EX-05'],
      standardReference: 'SA 240 ¶26, ¶31–32; Ind AS 115; Ind AS 37',
      detectionRequiredExhibitIds: ['EX-02', 'EX-05'],
      detectionCalculationIds: ['calc-2', 'calc-3'],
      detectionDecisionIds: ['dec-3', 'dec-5'],
      detectionSampleIds: ['SMP-03', 'SMP-04'],
    },
    {
      id: 'iss-5',
      title: 'TCWG Escalation, Police Confidentiality Boundary & Section 143(12) 62-Day Statutory Calendar',
      summary:
        'Escalated strictly to Audit Committee (TCWG) under SA 240 ¶40–42 (never suspect CFO; no unilateral police FIR under SA 240 ¶43), refused MD’s private-settlement waiver despite offered repayment, and enforced Section 143(12) & Rule 13 deadlines (2 + 45 + 15 = 62 days max: 20 Apr → 04 Jun → 19 Jun 2026).',
      provingExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      standardReference:
        'SA 240 ¶40–43; SA 260; Companies Act, 2013 Sec. 143(12) & Rule 13; CARO 2020 Clause (xi); ICAI Code of Ethics',
      detectionCalculationIds: ['calc-4'],
      detectionDecisionIds: ['dec-3', 'dec-4', 'dec-5'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-1',
      question:
        'Why is the presumed fraud risk in Management Override of Controls (SA 240 ¶31) non-rebuttable whereas the presumed fraud risk in Revenue Recognition (SA 240 ¶26) is rebuttable? Which three specific procedures are mandatory under SA 240 ¶32 in every audit?',
      standardReference: 'SA 240 ¶26, ¶31, ¶32, ¶47',
      suggestedAnswer:
        'Revenue recognition fraud risk (¶26) may be rebutted in rare circumstances (e.g., a simple single-stream fixed-lease revenue entity) provided the auditor documents the reasons under SA 240 ¶47. Management Override of Controls (¶31) is NEVER rebuttable because management sits in a unique position to bypass controls that otherwise appear effective. Consequently, SA 240 ¶32 mandates three procedures in EVERY audit: (1) testing appropriateness of journal entries and other adjustments (especially late-night/year-end manual JEs); (2) reviewing accounting estimates for management bias (such as warranty provision reversals); and (3) evaluating the business rationale for significant transactions outside the normal course of business.',
    },
    {
      id: 'fq-2',
      question:
        'How does the statutory reporting procedure under Companies Act, 2013 Section 143(12) & Rule 13 differ when the fraud amount is ₹0.80 Crore (below ₹1 Crore) versus ₹5.20 Crore (₹1 Crore or more)?',
      standardReference: 'Companies Act, 2013 Sec. 143(12); Rule 13 (Companies (Audit and Auditors) Rules, 2014)',
      suggestedAnswer:
        'Where suspected fraud by an officer/employee involves ₹1.00 Crore or more (like Chambal’s ₹5.20 Cr theft), the auditor must report to the Board/Audit Committee within 2 days, wait up to 45 days for their reply, and forward Form ADT-4 to the Central Government (MCA) within 15 days thereafter (max 62 days). Where the fraud involves LESS than ₹1.00 Crore (e.g., ₹0.80 Cr), Central Government ADT-4 filing is NOT required—instead, the auditor reports to the Audit Committee/Board within 2 days specifying the nature, approximate amount, and parties involved, and the company must disclose these details in the Board’s Report.',
    },
    {
      id: 'fq-3',
      question:
        'Under SA 240 ¶38, if the Audit Committee refused to remove CFO Devendra Malhotra and refused to reverse the ₹4.40 Crore fraudulent entries, what factors must the auditor consider regarding withdrawal from the engagement and communication with a successor auditor?',
      standardReference: 'SA 240 ¶38; SA 705; ICAI Code of Ethics',
      suggestedAnswer:
        'Where management fraud casts severe doubt on management’s integrity and TCWG fails to take appropriate remedial action, SA 240 ¶38 requires the auditor to determine professional and legal responsibilities (including statutory duties under Sec. 143(12)), consider whether withdrawal is legally permitted and appropriate, and—if withdrawing—discuss reasons with the appropriate level of management and TCWG and determine whether there is a legal/regulatory duty to report withdrawal to appointing authorities/regulators (e.g., filing Form ADT-3 under Companies Act Sec. 140(2) and communicating honestly with the incoming auditor under ICAI Code of Ethics).',
    },
  ],
};
