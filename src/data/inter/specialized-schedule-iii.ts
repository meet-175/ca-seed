import type { InterCaseDefinition } from './types';

export const SPECIALIZED_SCHEDULE_III_EXTENSION: InterCaseDefinition = {
  id: 'specialized-schedule-iii',
  clientId: 'schedule-iii',
  caseCode: 'INT-S3-EXT',
  mode: 'inter',
  title: 'Sahyadri Looms & Textiles Ltd. — Schedule III Financial Statements & Working Paper File',
  subtitle:
    'CA Inter Paper 5 · Ch. 5 Audit of Items of Financial Statements · Trial Balance, Statutory Registers, Contracts, Adjusting Entries & Schedule III Disclosures',
  auditType: 'Ch. 5 · Statutory Audit of Financial Statements (FY 2025–26)',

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
      title: 'Schedule III & Companies Act (Sec. 52–54) Audit Recap',
      penaltyPoints: 3,
      summary:
        'Core CA Intermediate Paper 5 Ch. 5 rules across Share Capital, Securities Premium, PPE, Inventory, Trade Receivables Aging, Borrowings, Revenue Cut-off, Accruals, and Offsetting Prohibitions.',
      keyPoints: [
        'Share Capital & Securities Premium (Companies Act, 2013): Sec. 54 Sweat Equity requires a Special Resolution + Registered Valuer report; Sec. 53 strictly prohibits issuing shares at a discount (except u/s 54 or statutory debt restructuring); Sec. 52(2) limits Securities Premium to 5 statutory uses and prohibits using it for equity dividends.',
        'Inventories & PPE (AS 2 / Ind AS 2 & AS 10 / Ind AS 16): Exclude consignment stock (no ownership); write down damaged goods to lower of Cost or NRV; expense routine loom repainting and servicing rather than capitalizing to PPE; disclose immovable property title deeds not held in the company’s name under Schedule III & CARO.',
        'Schedule III Presentation & Non-Offsetting: Current maturities of long-term debt (due within 12 months) move from Long-Term Borrowings to Short-Term Borrowings; litigated debtors move to Disputed buckets in the Trade Receivables Aging Schedule; and Income/Expenses or Assets/Liabilities cannot be netted off unless permitted by an Accounting Standard.',
        'Cut-Off, Accruals & SA 240: Recognize revenue only when control/risks & rewards transfer (dispatch/GRN after 31 March belongs to next year); accrue March expenses even if bills arrive in April; report ghost-worker payroll fraud (< ₹1 Crore Sec. 143(12) Rule 13 threshold) to the Audit Committee/Board.',
      ],
      references: [
        'Companies Act, 2013 — Schedule III (Division I / II) & Sec. 52, 53, 54, 143(12)',
        'AS 1 / Ind AS 1 (Accrual & Offsetting), AS 2 / Ind AS 2 (Inventories), AS 9 / Ind AS 115 (Revenue), AS 10 / Ind AS 16 (PPE)',
        'CARO 2020 Clause 3(i)(c) & SA 240, SA 315, SA 320, SA 500, SA 705',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate routine CSR/canteen logs and boiler/ISO factory certificates from the Draft Trial Balance (EX-01), Share & Title Registers (EX-02), Inventory/Maintenance/Scrap Contracts (EX-03), Year-End Dispatch Cut-Off Log (EX-04), and Debt/NCLT/Payroll/Claims File (EX-05).',
        level2:
          'Check Ledger 4210 (Misc. Recoveries Net: ₹2.00 L) in EX-01 against EX-03 (scrap weighbridge receipts) and EX-05 (defective-lot settlement payment).',
        level3:
          'Flag EX-01 through EX-05. Leave EX-06 (CSR & Canteen Subsidy) and EX-07 (ISO & Boiler Inspection) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Apply the 5% SA 320 benchmark in EX-01 to Draft Profit Before Tax (₹200.00 Lakhs).',
        level2:
          'Overall Materiality = 5% × ₹200.00 Lakhs.',
        level3:
          '5% × ₹200.00 Lakhs = ₹10.00 Lakhs.',
      },
      testing: {
        level1:
          'Compute (1) total P&L overstatement across Revenue Cut-off (₹64 L), Capitalized Repairs (₹42 L), Damaged Inventory NRV (₹24 L), Consignment Stock (₹5 L), and Unrecorded March Bills (₹22 L); (2) Adjusted PBT; (3) Adjusted Closing Inventory; and (4) total gross amounts combined into Ledger 4210.',
        level2:
          'PBT Reduction = 64 + 42 + 24 + 5 + 22 = ₹157.00 L; Adjusted PBT = 200.00 − 157.00; Adjusted Stock = 425.00 − 5.00 − 24.00; Gross Ledger 4210 items = ₹46.00 L + ₹44.00 L.',
        level3:
          'PBT Overstatement = ₹157.00 L; Adjusted PBT = ₹43.00 L; Adjusted Inventory = ₹396.00 L; Combined Gross Misstatement in Ledger 4210 = ₹90.00 L.',
      },
      confrontation: {
        level1:
          'Evaluate CFO Vikramaditya Mehta’s arguments regarding April 1–2 dispatches, Sec. 52 dividend from Securities Premium, Sec. 54 Sweat Equity, and keeping Ledger 4210 netted.',
        level2:
          'Ind AS 115 / AS 9 reverses pre-dispatch revenue; Sec. 52(2) bars dividend from Securities Premium; Sec. 54 requires Special Resolution + Valuer; AS 1 & Schedule III prohibit netting ₹46 L scrap against ₹44 L claim.',
        level3:
          'Mandate all adjusting entries (₹157.00 L PBT reduction -> Adjusted PBT ₹43.00 L), Balance Sheet & Sec. 52–54 corrections, grossing up of Ledger 4210, and SA 240 / Sec. 143(12) Audit Committee escalation on ghost payroll.',
      },
      'written-report': {
        level1:
          'Include (1) exact Journal Adjusting Entries with ₹ Lakhs amounts, (2) PBT & Inventory reconciliation (₹200 L -> ₹43 L; ₹425 L -> ₹396 L), and (3) mandatory Schedule III & Companies Act Sec. 52/53/54 disclosure notes.',
        level2:
          'Cover all P&L entries (₹64 L cut-off, ₹42 L repairs, ₹24 L NRV, ₹5 L consignment, ₹22 L accrual), ₹18.50 L payroll reclassification, ₹46 L / ₹44 L Ledger 4210 gross-up, ₹450 L debt move, ₹180 L Sec. 52 reversal, ₹650 L title deeds & ₹115 L disputed debtors.',
        level3:
          'Check exact figures: ₹157.00 L net PBT reduction, ₹43.00 L Adjusted PBT, ₹396.00 L Adjusted Inventory, ₹46.00 L & ₹44.00 L unnetted gross figures, ₹450.00 L Short-Term Borrowings, ₹180.00 L Securities Premium, and Sec. 53/54/143(12) notes.',
      },
    },
  },

  briefing: {
    clientName: 'Sahyadri Looms & Textiles Ltd.',
    entityProfile:
      'Listed-Scale Spinning & Weaving Manufacturer · Bhiwandi & Pune · FY 2025–26 Statutory Audit (Amounts in ₹ Lakhs)',
    roleTitle: 'Audit Senior — Deshmukh & Associates',
    reportingPeriod: 'Year Ended 31 March 2026 (Schedule III Audit File)',
    applicableStandards: [
      'Companies Act, 2013 — Schedule III, Sec. 52, Sec. 53, Sec. 54 & Sec. 143(12)',
      'AS 1 / Ind AS 1 (Accrual & Non-Offsetting), AS 2 / Ind AS 2 (Inventories), AS 9 / Ind AS 115 (Revenue), AS 10 / Ind AS 16 (PPE)',
      'CARO 2020 Clause 3(i)(c) · SA 240, SA 315, SA 320, SA 500 & SA 705',
    ],
    background: [
      'Deshmukh & Associates is completing the statutory audit of Sahyadri Looms & Textiles Ltd. for FY 2025–26. Management has presented a balanced Draft Trial Balance (`EX-01`, Total Debits = Total Credits = ₹6,242.00 Lakhs) showing Revenue from Operations of ₹3,240.00 Lakhs and Draft Profit Before Tax (PBT) of ₹200.00 Lakhs.',
      'Your interactive Verification Board covers 12 Schedule III items across Share Capital, Reserves, PPE, Inventory, Trade Receivables, Borrowings, Revenue, and Expenses. Behind those 12 items lies the complete company audit binder: statutory share registers, 7/12 land extracts, consignment and loom-maintenance contracts, year-end lorry dispatch logs, lender repayment schedules, NCLT legal confirmations, and biometric factory payroll records.',
      'Inspect every exhibit carefully—some balances appear deceptively small on the Trial Balance—compute exact adjustments, draft the journal entries and Schedule III disclosures, and advise CFO Vikramaditya Mehta.',
    ],
    objectives: [
      'Reconcile the ₹6,242.00 Lakhs Draft Trial Balance and calculate Overall Materiality (`5%` of Draft PBT).',
      'Audit all 12 Schedule III cases alongside full statutory registers, contracts, dispatch cut-off logs, and bank/payroll records.',
      'Compute exact P&L, Inventory, Equity, and Balance Sheet grouping adjustments—separating routine operational records from audit exceptions.',
      'Draft formal Journal Adjusting Entries and Schedule III / Companies Act disclosure notes for the Audit File.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Trial Balance',
        value: '₹6,242.00 L',
        sublabel: 'Balanced Dr & Cr · 18 general ledger heads',
      },
      {
        label: 'Draft Branch / Co. PBT',
        value: '₹200.00 L',
        sublabel: '5% SA 320 Materiality = ₹10.00 L',
      },
      {
        label: 'Recorded Revenue & Stock',
        value: '₹3,240.00 L / ₹425.00 L',
        sublabel: 'Draft Credit & Closing Inventory',
      },
      {
        label: 'Draft Equity & Borrowings',
        value: '₹1,000.00 L / ₹950.00 L',
        sublabel: 'Includes Sec. 53/54 issues & LT debt',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Deshmukh: "Schedule III compliance is never just ticking an assertion box. Trace every number back to the Trial Balance, check whether contracts or resolutions actually exist, watch for immaterial-looking Trial Balance lines, and verify every adjusting journal entry before closing the file."',
  },

  exhibits: [
    {
      id: 's3-ex-01',
      code: 'EX-01',
      title: 'Balanced Draft Trial Balance — Sahyadri Looms & Textiles Ltd. (As at 31 March 2026)',
      category: 'Trial Balance',
      date: '04 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Balanced ₹6,242.00 Lakhs Trial Balance establishing Draft PBT = ₹200.00 Lakhs (`5%` OM = ₹10.00 L), closing stock ₹425.00 L, Trade Receivables ₹515.00 L, Securities Premium ₹120.00 L, Long-Term Borrowings ₹950.00 L, and Ledger 4210 Misc. Recoveries (Net) = ₹2.00 L.',
      summary:
        'Complete 18-line Draft Trial Balance (Debits = Credits = ₹6,242.00 Lakhs) mapped to Schedule III groups.',
      unitNote:
        'Amounts in ₹ Lakhs (`₹1 Crore = ₹100.00 Lakhs`). Engagement Overall Materiality benchmark = 5% of Draft PBT (₹200.00 L).',
      columns: [
        { key: 'code', label: 'GL Code', type: 'text', filterable: true },
        { key: 'head', label: 'Account Head (Draft Schedule III Map)', type: 'text', filterable: true },
        { key: 'side', label: 'Dr / Cr', type: 'text', filterable: true },
        { key: 'amount', label: 'Balance (₹ L)', type: 'currency', align: 'right' },
        { key: 'note', label: 'Audit File Cross-Reference', type: 'text' },
      ],
      rows: [
        { code: '1010', head: 'PPE — Freehold Warehouse Land (Bhiwandi)', side: 'Dr', amount: 650.0, note: '₹6.50 Cr · See EX-02 title deeds' },
        { code: '1020', head: 'PPE — Plant, Looms & Sheds (Net Block)', side: 'Dr', amount: 1292.0, note: 'Includes ₹42.00 L cap. on 31 Mar (EX-03)' },
        { code: '1050', head: 'Technical Know-How (Sweat Equity Asset)', side: 'Dr', amount: 50.0, note: '50,000 MD sweat shares (EX-02)' },
        { code: '1210', head: 'Closing Inventories (Yarn & Fabric)', side: 'Dr', amount: 425.0, note: 'Physical + consignment & damaged stock (EX-03)' },
        { code: '1310', head: 'Trade Receivables (Control Account)', side: 'Dr', amount: 515.0, note: 'Includes ₹115 L NCLT & ₹64 L Mar 31 bill' },
        { code: '1410', head: 'Cash & Bank Balances (Deccan Commercial Bank & Cash)', side: 'Dr', amount: 183.0, note: 'Reconciled bank balance' },
        { code: '1450', head: 'Other Current Assets (GST Input & Prepaid)', side: 'Dr', amount: 85.0, note: 'Verified returns & policies' },
        { code: '5110', head: 'Cost of Materials Consumed & Mfg Changes', side: 'Dr', amount: 2180.0, note: 'Raw cotton & yarn consumed' },
        { code: '5210', head: 'Employee Benefits Expense', side: 'Dr', amount: 365.0, note: 'Includes ₹18.50 L contract payroll (EX-05)' },
        { code: '5310', head: 'Finance Costs & Depreciation', side: 'Dr', amount: 210.0, note: '₹95.00 L interest + ₹115.00 L dep.' },
        { code: '5410', head: 'Other Expenses (Power, Freight & Admin)', side: 'Dr', amount: 287.0, note: 'Check April utility bills (EX-05)' },
        { code: '2010', head: 'Equity Share Capital (FV ₹100; Sec 53/54 incl.)', side: 'Cr', amount: 1000.0, note: '₹860 L reg. + ₹50 L sweat + ₹90 L disc. proceeds' },
        { code: '2110', head: 'Reserves — Securities Premium A/c', side: 'Cr', amount: 120.0, note: 'Opening ₹300 L minus ₹180 L dividend (EX-02)' },
        { code: '2120', head: 'Reserves — General Reserve & Ret. Earnings', side: 'Cr', amount: 480.0, note: 'Opening undistributed free reserves' },
        { code: '2210', head: 'Long-Term Borrowings — Western Ind. Bank', side: 'Cr', amount: 950.0, note: 'Check FY27 repayment maturities (EX-05)' },
        { code: '2310', head: 'Trade Payables (MSME & Creditors)', side: 'Cr', amount: 410.0, note: 'Check unrecorded March bills (EX-05)' },
        { code: '2410', head: 'Other Current Liabilities (Statutory Dues)', side: 'Cr', amount: 40.0, note: 'TDS & PF March dues remitted Apr 07' },
        { code: '4110', head: 'Revenue from Operations (Yarn & Fabric Sales)', side: 'Cr', amount: 3240.0, note: 'Includes INV-9914 ₹64.00 L (EX-04)' },
        { code: '4210', head: 'Other Income — Misc. Scrap & Recoveries (Net)', side: 'Cr', amount: 2.0, note: 'Annual sundry & scrap ledger summary' },
      ],
      footnote:
        'Total Debits = ₹6,242.00 L (Assets ₹3,200.00 L + Expenses ₹3,042.00 L). Total Credits = ₹6,242.00 L (Equity & Liabilities ₹3,000.00 L + Income ₹3,242.00 L). Draft PBT = ₹3,242.00 − ₹3,042.00 = ₹200.00 L.',
    },
    {
      id: 's3-ex-02',
      code: 'EX-02',
      title: 'Statutory Registers, Share Allotment Minutes & Property Title Deeds Pack',
      category: 'Statutory Registers & Deeds',
      date: '04 April 2026',
      kind: 'document',
      issuer: 'Company Secretary & Legal Custody Vault, Sahyadri Looms & Textiles Ltd.',
      referenceNo: 'SLT/SEC-REG/2025-26/02',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves Companies Act non-compliance on Sweat Equity (`Sec. 54`, Board Resolution only, no Valuer/Special Resolution), Shares at Discount (`Sec. 53`, `₹10/share` discount), Securities Premium Equity Dividend (`Sec. 52(2)`, `₹180.00 L`), and `₹650.00 L` Warehouse Title Deed in former promoter Suresh Kulkarni’s name.',
      summary:
        'Verified extracts from Register of Sweat Equity (`SH-3`), Form `PAS-3`, Dividend Bank Voucher, and Bhiwandi 7/12 Property Extract.',
      sections: [
        {
          heading: '1. Sweat Equity Register (Sec. 54) & Creditor Allotment at Discount (Sec. 53)',
          paragraphs: [
            '• Sweat Equity Allotment (15 Jan 2026): 50,000 equity shares of ₹100 FV (₹50.00 L credited to Share Capital; ₹50.00 L debited to Technical Know-How GL 1050) issued to MD Rajeshwar Deshpande for weaving process know-how. Supported ONLY by Board Resolution BR-2026-04 — NO Shareholders’ Special Resolution passed and NO IBBI Registered Valuer valuation report obtained.',
            '• Allotment to Trade Creditors at Discount (10 Feb 2026): 1,00,000 equity shares of face value ₹100 each issued to Indrayani Yarn Suppliers at ₹90 per share (₹90.00 L credited to Share Capital; ₹10.00 L discount). Company confirms this is a bilateral creditor settlement — NOT any statutory debt-restructuring conversion approved by RBI.',
          ],
        },
        {
          heading: '2. Securities Premium Utilization (Sec. 52(2)) & Immovable Property Title Deeds',
          paragraphs: [
            '• Equity Dividend Payment (18 Mar 2026): Board Resolution BR-2026-11 and Deccan Commercial Bank Debit Advice DCB-DIV-991 confirm ₹180.00 L (₹1.80 Cr) final equity dividend was charged directly to Securities Premium Account (reducing GL 2110 from ₹300.00 L to ₹120.00 L) instead of Free Reserves.',
            '• Immovable Property Title Deed (GL 1010 — ₹650.00 L): Registered Sale Deed DOC-1142 & Maharashtra 7/12 Revenue Extract confirm the Bhiwandi freehold warehouse land (purchased in 2019 for ₹650.00 L) still stands in the personal name of former promoter Suresh Kulkarni. Draft Schedule III Notes omit the mandatory Additional Regulatory Information disclosure.',
          ],
        },
      ],
    },
    {
      id: 's3-ex-03',
      code: 'EX-03',
      title: 'Inventory Valuation, Consignment, Maintenance Contracts & Scrap Weighbridge Log',
      category: 'Contracts & Inventory Records',
      date: '05 April 2026',
      kind: 'document',
      issuer: 'Materials Management, Engineering & Dispatch Weighbridge Desk',
      referenceNo: 'SLT/INV-ENG/2025-26/03',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents ₹5.00 L consignment stock (`CON-MAL-07`), ₹24.00 L damaged fabric NRV write-down (`₹38 L -> ₹14 L`), ₹42.00 L routine loom maintenance capitalized on 31 Mar (`MAINT-2026-19`), AND ₹46.00 L gross cotton-waste/scrap GST sales credited to GL 4210.',
      summary:
        'Physical stock agreements, salvage buyer quotes, spinning loom repair invoices, and FY 2025–26 scrap weighbridge dispatch summary.',
      sections: [
        {
          heading: '1. Consignment Stock (CON-MAL-07) & Damaged Fabric NRV Report',
          paragraphs: [
            '• Consignment Agreement CON-MAL-07 (Malabar Spinners Ltd.): Clause 4 explicitly states title to finished yarn dispatched to Sahyadri’s Godown #C-09 remains with Malabar Spinners Ltd. until sold to third-party buyers. Physical stock count included ₹5.00 L of Malabar consignment yarn inside GL 1210 (₹425.00 L).',
            '• Water-Damaged Fabric Lot #WD-18 (Cost ₹38.00 L): Rainwater seepage damaged 18,000 meters of grey cotton fabric in February 2026. Quality Control Report QC-2026-41 and written binding salvage offers from two Bhiwandi jobbers place Net Realisable Value (NRV) at ₹14.00 L maximum (₹24.00 L below cost). Management retained full ₹38.00 L cost in GL 1210.',
          ],
        },
        {
          heading: '2. Maintenance Contract (MAINT-2026-19) & Scrap Weighbridge Receipts (GL 4210)',
          paragraphs: [
            '• Spinning Loom Servicing Contract MAINT-2026-19 (Deccan Loom Service Co.): Invoices totaling ₹42.00 L cover routine annual loom repainting, bearing lubrication, belt replacement, and alignment servicing completed in March 2026—with zero capacity expansion or useful-life extension. Management capitalized ₹42.00 L into GL 1020 on 31 March 2026 (₹0 FY26 depreciation charged).',
            '• Cotton Waste & Empty Cone Weighbridge Log (Ref: SCRAP-2026): Verified weighbridge slips and 14 GST e-invoices issued to licensed cotton-waste recyclers total ₹46.00 L for FY 2025–26. Deccan Commercial Bank statements confirm full ₹46.00 L realization credited to GL Account 4210 (Misc. Recoveries Net).',
          ],
        },
      ],
    },
    {
      id: 's3-ex-04',
      code: 'EX-04',
      title: 'Year-End Dispatch Gate Pass, Invoices & Buyer GRN Cut-Off Register (28 Mar – 04 Apr 2026)',
      category: 'Revenue Cut-Off Register',
      date: '05 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes `INV-9914` (`₹64.00 L` to Konkan Mills Ltd.) booked as 31 March revenue when factory gate pass is `01 April 2026` and buyer GRN is `02 April 2026` (stock still on hand at 31 March count).',
      summary:
        'Chronological register comparing Sales Invoice dates against Factory Lorry Gate Passes, E-Way Bills, and Customer Goods Receipt Notes.',
      unitNote: 'Amounts in ₹ Lakhs. Standard Ex-Works / Delivered terms require transfer of control on dispatch & buyer acknowledgement.',
      columns: [
        { key: 'invNo', label: 'Invoice #', type: 'text', filterable: true },
        { key: 'customer', label: 'Customer', type: 'text', filterable: true },
        { key: 'amt', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
        { key: 'invDate', label: 'Invoice Date', type: 'text' },
        { key: 'gateDate', label: 'Lorry Gate Pass', type: 'text' },
        { key: 'grnDate', label: 'Buyer GRN Date', type: 'text' },
      ],
      rows: [
        { invNo: 'INV-9911', customer: 'Solapur Apparels Ltd.', amt: 31.5, invDate: '28 Mar 2026', gateDate: '28 Mar 2026', grnDate: '29 Mar 2026 (Clean)' },
        { invNo: 'INV-9912', customer: 'Panchganga Knitwear', amt: 24.0, invDate: '30 Mar 2026', gateDate: '30 Mar 2026', grnDate: '31 Mar 2026 (Clean)' },
        { invNo: 'INV-9913', customer: 'Vidarbha Uniforms Co.', amt: 19.5, invDate: '31 Mar 2026', gateDate: '31 Mar 2026 (11:10 IST)', grnDate: '31 Mar 2026 (Clean)' },
        { invNo: 'INV-9914', customer: 'Konkan Mills Ltd.', amt: 64.0, invDate: '31 Mar 2026', gateDate: '01 Apr 2026 (09:40 IST)', grnDate: '02 Apr 2026 (Stock in Mar 31 count)' },
      ],
      footnote:
        'Physical stock count reconciliation confirms the 32,000 meters packed under INV-9914 remained inside Bay 4 at 18:00 IST on 31 March 2026 and were already included in Closing Inventory (GL 1210).',
    },
    {
      id: 's3-ex-05',
      code: 'EX-05',
      title: 'Term Loan Schedule, NCLT Aging Confirmation, Payroll Biometrics, April Bills & Claims File',
      category: 'Contracts, Debt & Claims',
      date: '06 April 2026',
      kind: 'document',
      issuer: 'Treasury, Legal Counsel, HR Payroll & Factory Accounts',
      referenceNo: 'SLT/FIN-LEG/2025-26/05',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves ₹450.00 L current debt maturity reclassification, ₹115.00 L NCLT disputed debtor grouping (`>3.5 yrs`), ₹22.00 L unrecorded March utility/freight bills, ₹18.50 L ghost-worker payroll fraud (`< ₹1 Cr Sec. 143(12)` threshold), AND ₹44.00 L defective-lot settlement paid (`SETTLE-2026-03`) debited to GL 4210.',
      summary:
        'Amortization schedule, NCLT counsel confirmation, post-year-end utility bills, biometric payroll audit sheet, and legal settlement contract.',
      sections: [
        {
          heading: '1. Borrowings Amortization (TL-WIB-882) & NCLT Litigated Receivables',
          paragraphs: [
            '• Western Industrial Bank Sanction TL-WIB-882: Total principal outstanding is ₹950.00 L (GL 2210 Non-Current). Repayment Schedule mandates 4 quarterly principal instalments of ₹112.50 L each between June 2026 and March 2027 (= ₹450.00 L / ₹4.50 Cr due within 12 months).',
            '• Debtor Aging & NCLT Confirmation (Narmada Garments Pvt. Ltd. — ₹115.00 L / ₹1.15 Cr): Legal counsel confirms ₹115.00 L receivable is >3.5 years overdue under active NCLT litigation, backed by a solvent third-party bank-endorsed guarantor confirmation (nil write-off needed, but Draft Schedule III grouped it under "Undisputed — Considered Good").',
          ],
        },
        {
          heading: '2. Subsequent April Utility Bills, Biometric Payroll Log & Settlement Contract (GL 4210)',
          paragraphs: [
            '• Unrecorded March Power & Freight (Received 14 April 2026): MSEDCL March factory electricity meter bill (₹14.50 L) and Sahyadri Cargo March inward freight LRs (₹7.50 L) totaling ₹22.00 L pertain strictly to March 2026 production and were excluded from GL 5410 / GL 2310.',
            '• Biometric Attendance & Contract Payroll Sheet (GL 5210): Out of 140 factory workers, 9 contract worker IDs (CW-401 to CW-409) paid ₹18.50 L during FY 2025–26 show ZERO biometric turnstile punches across all 12 months, and all 9 NEFT transfers landed in Supervisor Dinesh Pawar’s single Deccan Commercial Bank account.',
            '• Out-of-Court Defective-Lot Settlement (Ref: SETTLE-2026-03, dated 19 Mar 2026): Agreement signed with Surat Weavers Co-op to compensate shrinkage defects on Lot #DY-44 for ₹44.00 L, remitted via DCB-RTGS-5520 on 19 March 2026. Chief Accountant debited the ₹44.00 L settlement directly to GL Account 4210 (Misc. Recoveries Net).',
          ],
        },
      ],
    },
    {
      id: 's3-ex-06',
      code: 'EX-06',
      title: 'CSR Committee Tree-Plantation & Subsidized Canteen Voucher Summary',
      category: 'Routine Admin Compliance',
      date: '29 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine ₹4.20 L staff canteen subsidy and local school tree-plantation log (600 saplings); fully accounted for in Other Expenses with zero Schedule III misstatement.',
      summary:
        'Annual employee welfare canteen voucher tally and Bhiwandi green-belt CSR tree plantation count.',
      unitNote: 'Amounts in ₹ Lakhs. 100% vouched to approved employee welfare budget.',
      columns: [
        { key: 'activity', label: 'Welfare / CSR Activity', type: 'text' },
        { key: 'cost', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Verification Note', type: 'text' },
      ],
      rows: [
        { activity: 'Subsidized Worker Canteen Meals (FY 2025–26)', cost: 4.2, status: 'Vouched to contractor invoices & headcount' },
        { activity: 'Bhiwandi School Tree Plantation (600 Saplings)', cost: 0.9, status: 'Receipts tallied; below Sec. 135 mandatory net-profit threshold' },
      ],
      footnote: 'Routine compliance schedule; zero financial statement adjustments required.',
    },
    {
      id: 's3-ex-07',
      code: 'EX-07',
      title: 'ISO 9001 Textile Energy Audit & Annual Factory Boiler Safety Certificate',
      category: 'Technical Factory Compliance',
      date: '22 March 2026',
      kind: 'document',
      issuer: 'Maharashtra Directorate of Steam Boilers & Bureau of Industrial Quality',
      referenceNo: 'MH-BOIL/ISO/2026/881',
      isKeyEvidence: false,
      evidenceRationale:
        'Non-financial statutory factory safety and ISO 9001 quality certificate; irrelevant to Schedule III assertions and trial balance adjustments.',
      summary:
        'Annual steam boiler pressure fitness certificate and ISO 9001:2015 weaving unit surveillance pass.',
      sections: [
        {
          heading: 'Inspection Summary',
          paragraphs: [
            'Two 4-tonne coal-fired steam boilers passed hydrostatic pressure inspection (valid until March 2027); ISO 9001 loom quality surveillance closed with zero non-conformities.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Engagement Materiality (5% of Draft PBT, ₹ Lakhs)',
      prompt:
        'Using Sahyadri Looms & Textiles Ltd.’s Draft Profit Before Tax (₹200.00 Lakhs) and the 5% materiality benchmark in EX-01, calculate Overall Materiality.',
      formatHint: 'Enter figure in ₹ Lakhs up to 2 decimal places (e.g., 10.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 10,
      tolerance: 0.2,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01'],
      solutionSteps: 'Overall Materiality = 5% × ₹200.00 Lakhs = ₹10.00 Lakhs.',
      hints: {
        level1: 'Multiply Draft PBT (₹200.00 L) by 5%.',
        level2: 'OM = 0.05 × 200.00.',
        level3: '5% × ₹200.00 L = ₹10.00 Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Total P&L Overstatement Requiring Downward PBT Adjustment (₹ Lakhs)',
      prompt:
        'Sum the five P&L overstatements across EX-01, EX-03, EX-04, and EX-05: Year-End Revenue Cut-off (`INV-9914`), Routine Loom Repairs capitalized (`MAINT-2026-19`), Damaged Inventory NRV write-down, Consignment Inventory removal (`CON-MAL-07`), and Unrecorded March Power & Freight bills.',
      formatHint: 'Enter total downward PBT adjustment in ₹ Lakhs (e.g., 157.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 157,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['s3-ex-03', 's3-ex-04', 's3-ex-05'],
      solutionSteps:
        'Revenue Cut-off (`₹64.00 L`) + Capitalized Repairs (`₹42.00 L`) + Inventory NRV write-down (`₹38.00 − ₹14.00 = ₹24.00 L`) + Consignment Stock (`₹5.00 L`) + Unrecorded March Power/Freight (`₹22.00 L`) = ₹157.00 Lakhs.',
      hints: {
        level1: 'Add `64.00 + 42.00 + 24.00 + 5.00 + 22.00`. (Note: NRV write-down is Cost ₹38 L minus NRV ₹14 L = ₹24 L.)',
        level2: '64 + 42 = 106; 106 + 24 + 5 = 135; 135 + 22.',
        level3: 'Total Downward PBT Adjustment = ₹157.00 Lakhs.',
      },
    },
    {
      id: 's3-calc-03',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax (PBT) & Adjusted Closing Inventory — Enter Adjusted PBT (₹ Lakhs)',
      prompt:
        'Starting from Draft PBT (`₹200.00 Lakhs`), deduct the `₹157.00 Lakhs` P&L overstatement computed above (note: grossing up GL 4210 `₹46 L` revenue / `₹44 L` expense has ₹0 net PBT effect, and ₹18.50 L ghost wages move from Employee Benefits to Fraud/Misappropriation Loss pending recovery). Calculate Adjusted PBT.',
      formatHint: 'Enter Adjusted PBT in ₹ Lakhs (e.g., 43.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 43,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-03', 's3-ex-04', 's3-ex-05'],
      solutionSteps:
        'Adjusted PBT = ₹200.00 L − ₹157.00 L = ₹43.00 Lakhs (78.5% of Draft PBT was overstated!). Meanwhile Adjusted Closing Inventory = ₹425.00 − ₹5.00 (consignment) − ₹24.00 (NRV) = ₹396.00 Lakhs.',
      hints: {
        level1: 'Subtract total P&L overstatement (₹157.00 L) from Draft PBT (₹200.00 L).',
        level2: '200.00 − 157.00.',
        level3: 'Adjusted PBT = ₹43.00 Lakhs (and Adjusted Inventory = ₹396.00 Lakhs).',
      },
    },
    {
      id: 's3-calc-04',
      stage: 'testing',
      title: 'Gross Receipt & Gross Outflow Totals Reconciled in GL 4210 (₹ Lakhs)',
      prompt:
        'Verify GL Account 4210 (`Misc. Scrap & Recoveries Net = ₹2.00 L`) in EX-01 against EX-03 (`SCRAP-2026`) and EX-05 (`SETTLE-2026-03`). Sum the gross Income and gross Payment posted inside Ledger 4210.',
      formatHint: 'Enter total gross amount (`Income + Expense` in ₹ Lakhs, e.g., 90.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 90,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-03', 's3-ex-05'],
      solutionSteps:
        'EX-03 shows ₹46.00 L gross GST scrap receipts credited to GL 4210, while EX-05 shows ₹44.00 L defective-lot settlement paid to Surat Weavers Co-op debited to GL 4210 (`46.00 − 44.00 = ₹2.00 L` net). Combined gross misstatement = ₹46.00 + ₹44.00 = ₹90.00 Lakhs (9× Overall Materiality!).',
      hints: {
        level1: 'Find the two postings to GL Account 4210 across EX-03 (scrap receipts) and EX-05 (settlement RTGS).',
        level2: 'Add the gross receipt (`₹46.00 L`) and the gross claim payment (`₹44.00 L`).',
        level3: '₹46.00 + ₹44.00 = ₹90.00 Lakhs gross misstatement.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: 'Companies Act, 2013 Sec. 52–54 Compliance & Immovable Property Risk Assessment',
      context:
        'EX-02 shows Sweat Equity (`₹50 L`) supported only by a Board Resolution, Creditor Shares issued at `₹90` on `₹100` FV (`₹10 L` discount), `₹180 L` Equity Dividend paid from Securities Premium, and `₹650 L` Warehouse Land in a former promoter’s personal name.',
      prompt:
        'Which statutory assessment accurately identifies the mandatory Companies Act & Schedule III consequences across EX-02?',
      options: [
        {
          id: 'opt-a',
          text: 'Sec. 54 needs SR+Valuer; Sec. 53 voids discounted issue; Sec. 52(2) bars dividend (₹180L → Free Reserves); ₹650L land Schedule III/CARO 3(i)(c).',
        },
        {
          id: 'opt-b',
          text: 'A Board Resolution suffices for Sec. 54 Sweat Equity if Technical Know-How is recorded at ₹50 L, and Securities Premium may fund equity dividends whenever General Reserve exceeds ₹400 L.',
        },
        {
          id: 'opt-c',
          text: 'Issuing ₹100 FV shares at ₹90 to trade creditors is permitted u/s 53 as a commercial trade discount, and title deeds held in a promoter’s name require disclosure only if mortgaged.',
        },
        {
          id: 'opt-d',
          text: 'Only the ₹650L warehouse needs a note; Sec. 52–54 lapses are ratified by CFO.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-01', 's3-ex-02'],
      weight: 1,
      standardReference: 'Companies Act, 2013 Sec. 52, 53, 54 & Schedule III',
      debriefExplanation:
        'Each Share Capital / Reserve / PPE issue triggers strict statutory rules: Sec. 54 requires Special Resolution + Registered Valuer; Sec. 53 voids non-exempt discounted share issues; Sec. 52(2) restricts Securities Premium to 5 statutory purposes (no dividends); and Schedule III + CARO Clause 3(i)(c) mandate disclosure of immovable properties not held in the company’s name.',
      hints: {
        level1: 'Verify Sec. 54 approval requirements, Sec. 53 discount prohibition, Sec. 52(2) allowed uses, and Schedule III title-deed rules in EX-02.',
        level2: 'All four items in EX-02 violate explicit statutory provisions.',
        level3: 'Select the option enforcing Sec. 54 (SR + Valuer), Sec. 53 (void), Sec. 52(2) (`₹180 L` to Free Reserves), and Schedule III/CARO title-deed disclosure.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: 'Cross-Exhibit Ledger 4210 Investigation (`EX-01`, `EX-03` & `EX-05`)',
      context:
        'On Draft Trial Balance (`EX-01`), GL 4210 (`Misc. Scrap & Recoveries Net`) shows only `₹2.00 L (Cr)`, far below the `₹10.00 L` Materiality threshold.',
      prompt:
        'What do EX-03 (`SCRAP-2026`) and EX-05 (`SETTLE-2026-03`) establish when cross-checked against EX-01 GL 4210?',
      options: [
        {
          id: 'opt-a',
          text: 'Gross up GL 4210: ₹46L scrap sales + ₹44L Surat claim offset to ₹2L breaches Schedule III & AS 1 (₹90L gross vs ₹10L OM; ₹0 PBT hit).',
        },
        {
          id: 'opt-b',
          text: 'Since the ₹2.00 L net balance sits well below ₹10.00 L Overall Materiality and relates to scrap, Schedule III permits netting defective-lot claims directly against waste sales.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify the ₹44.00 L quality-claim settlement into Closing Inventory Cost so Gross Margin improves by ₹44.00 L.',
        },
        {
          id: 'opt-d',
          text: 'Reverse both ₹46L scrap and ₹44L claims off-book as prior-period items.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-01', 's3-ex-03', 's3-ex-05'],
      weight: 1.5,
      standardReference: 'Schedule III & AS 1 / Ind AS 1 (Prohibition of Offsetting)',
      debriefExplanation:
        'Cross-reading EX-03 (₹46.00 L scrap sales) and EX-05 (₹44.00 L settlement paid) exposes two material P&L items that netted down to an immaterial ₹2.00 L sliver on the Trial Balance—violating Schedule III and AS 1 / Ind AS 1 non-offsetting mandates.',
      hints: {
        level1: 'Look at every reference to `GL 4210` across EX-01, EX-03, and EX-05.',
        level2: 'EX-03 credited `₹46.00 L` scrap revenue to GL 4210; EX-05 debited `₹44.00 L` defective-lot settlement to GL 4210.',
        level3: 'Gross up both items (`₹46.00 L` Scrap Income & `₹44.00 L` Claim Expense) because Schedule III & AS 1 prohibit offsetting.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Audit Closing Conference with CFO Vikramaditya Mehta',
      context:
        'CFO Vikramaditya Mehta resists passing ₹157.00 L downward PBT adjustments, argues Ledger 4210 has ₹0 PBT impact, and proposes settling the ₹18.50 L ghost-worker payroll privately with Supervisor Pawar.',
      dialogue: [
        {
          speaker: 'Vikramaditya Mehta',
          role: 'Chief Financial Officer, Sahyadri Looms & Textiles Ltd.',
          statement:
            'Look, cutting our PBT from ₹200 L to ₹43 L because of April 1 dispatches, loom servicing, and inventory NRV will shock the Board! And why touch GL 4210 when ₹46 L scrap and ₹44 L Surat claim net out to ₹2 L? For the 9 workers, Dinesh Pawar promised to repay ₹18.50 L silently.',
        },
      ],
      prompt:
        'What statutory audit stance and reporting actions must Deshmukh & Associates enforce?',
      options: [
        {
          id: 'opt-a',
          text: 'Cut PBT ₹157L (→₹43L, stock ₹396L); fix ₹450L debt/₹115L DR/₹180L Sec. 52/₹46L-₹44L/₹650L note; ₹18.5L fraud u/s 143(12) AC (<₹1 Cr); SA 705 if refused.',
        },
        {
          id: 'opt-b',
          text: 'Pass only the ₹22.00 L March utility accrual and leave ₹64.00 L revenue cut-off plus Ledger 4210 offsetting unadjusted so reported PBT stays comfortably above ₹150.00 L.',
        },
        {
          id: 'opt-c',
          text: 'File Central Government Form ADT-4 u/s 143(12) immediately on the ₹18.50 L fraud without notifying the Audit Committee first, and accept the ₹180.00 L Securities Premium dividend.',
        },
        {
          id: 'opt-d',
          text: 'Issue a clean report with zero Schedule III fixes on Chief Accountant’s assurance.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-03', 's3-ex-04', 's3-ex-05'],
      weight: 1.5,
      standardReference: 'Schedule III, Sec. 52–54, Sec. 143(12), SA 240 & SA 705',
      debriefExplanation:
        'All quantitative misstatements (`₹157.00 L` PBT reduction) and gross/presentation distortions (`₹90.00 L` GL 4210 netting, `₹450 L` current debt, `₹180 L` Sec. 52 breach, `₹650 L` title deeds, `₹115 L` disputed aging) far exceed `₹10.00 L` OM; `₹18.50 L` ghost-worker fraud (`< ₹1 Cr` Rule 13 threshold ``) must go to the Audit Committee/Board (`Sec. 143(12)`), and refusal mandates an SA 705 modification.',
      hints: {
        level1: 'Check whether `₹157.00 L` and `₹90.00 L` can be waived against `₹10.00 L` OM, and verify the `₹1 Crore` Sec. 143(12) threshold.',
        level2: 'Fraud `< ₹1 Cr` (`₹18.50 L`) goes to Audit Committee/Board (not Central Govt ADT-4); unadjusted material misstatements trigger SA 705.',
        level3: 'Mandate full entries (`PBT ₹43.00 L`), Schedule III gross-up & disclosures, Sec. 143(12) Audit Committee reporting, and SA 705 if refused.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Audit all 5 substantive test packs across EX-01..EX-05, verify clean balances vs. exceptions, and record Condition/Criteria/Effect working papers.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'INV-9911..9913',
        area: 'March Dispatch Sample',
        description: 'Solapur, Panchganga & Vidarbha invoices (`₹75.00 L` combined)',
        recordedAmountLabel: '₹75.00 L Clean',
        vouchingResult:
          'VERIFIED COMPLIANT: Lorry gate passes and customer GRNs all dated 29–31 March 2026 before midnight cut-off (EX-04).',
        linkedExhibitId: 's3-ex-04',
        hasException: false,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'INV-9914 + MAINT-19',
        area: 'Cut-Off & Capitalized Repairs',
        description: 'Konkan Mills bill (`₹64.00 L`) & Deccan Loom servicing (`₹42.00 L`)',
        recordedAmountLabel: '₹106.00 L Misstated',
        vouchingResult:
          'EXCEPTION: INV-9914 left bay 01 Apr (GRN 02 Apr -> reverse `₹64.00 L` sale) and MAINT-2026-19 was routine loom oiling/repainting capitalized 31 Mar (expense `₹42.00 L`).',
        linkedExhibitId: 's3-ex-04',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'CON-MAL-07 + WD-18',
        area: 'Inventory Rights & NRV',
        description: 'Consignment yarn (`₹5.00 L`) & Water-damaged fabric (`₹38.00 L` cost)',
        recordedAmountLabel: '₹29.00 L Write-Off',
        vouchingResult:
          'EXCEPTION: Consignment agreement leaves ownership with Malabar Spinners (`-₹5.00 L`) and damaged lot NRV is `₹14.00 L` (`-₹24.00 L`), reducing GL 1210 from `₹425.00 L` to `₹396.00 L`.',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-04',
        referenceCode: 'TL-WIB-882 + CW-401..409',
        area: 'Debt Grouping, Bills & Payroll',
        description: 'Term loan (`₹450 L` cur.), NCLT (`₹115 L`), March bills (`₹22 L`) & Payroll (`₹18.50 L`)',
        recordedAmountLabel: 'Multi-Head Exceptions',
        vouchingResult:
          'EXCEPTION: Reclassify `₹450.00 L` to Short-Term Borrowings & `₹115.00 L` to Disputed Debtors (`>3y`); accrue `₹22.00 L` power/freight; escalate `₹18.50 L` zero-punch payroll to Supervisor’s account u/s 143(12) / SA 240.',
        linkedExhibitId: 's3-ex-05',
        hasException: true,
      },
      {
        id: 's3-smp-05',
        referenceCode: 'GL 4210 Cross-Check',
        area: 'Misc. Recoveries Ledger Audit',
        description: 'GL 4210 (`₹2.00 L Net`) across `EX-03` & `EX-05`',
        recordedAmountLabel: '₹2.00 L Net Recorded',
        vouchingResult:
          'EXCEPTION (OFFSETTING VIOLATION): `EX-03` credited `₹46.00 L` GST scrap sales and `EX-05` debited `₹44.00 L` defective-lot settlement (`DCB-RTGS-5520`) into GL 4210 (`₹90.00 L` gross misstatement).',
        linkedExhibitId: 's3-ex-05',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Finding 1 — P&L, Inventory, Sec. 52–54 & Schedule III Adjustments Summary',
        prompt:
          'Document the factual Condition, Criteria, and Financial Effect across Revenue Cut-off, Repairs, Inventory, Accruals, Payroll, Debt, and Sec. 52–54.',
        conditionPlaceholder: 'List key misstatements found in EX-02..EX-05 (`₹64 L`, `₹42 L`, `₹24 L`, `₹5 L`, `₹22 L`, Sec. 52/53/54)...',
        criteriaPlaceholder: 'Cite Schedule III, Sec. 52–54, AS 2 / 9 / 10 / 1, and SA 240 / Sec. 143(12)...',
        effectPlaceholder: 'Quantify `₹157.00 L` PBT overstatement (`₹200 L -> ₹43 L`), `₹396 L` Inventory, `₹180 L` Reserve shift, `₹450 L` Debt move...',
        modelCondition:
          'Draft financials overstate revenue (`₹64 L`), PPE (`₹42 L`), and inventory (`₹29 L`), omit March bills (`₹22 L`), fail Sec. 52/53/54 statutory tests, misgroup `₹450 L` current debt & `₹115 L` NCLT debtors, omit `₹650 L` land title disclosure, and mask `₹18.50 L` ghost wages.',
        modelCriteria:
          'Violates AS 9 / Ind AS 115, AS 10 / Ind AS 16, AS 2 / Ind AS 2, AS 1 Accrual, Companies Act Sec. 52–54, Schedule III, CARO 3(i)(c), and SA 240 / Sec. 143(12).',
        modelEffect:
          'Reduces PBT by `₹157.00 L` (`₹200.00 L -> ₹43.00 L`), reduces Closing Stock to `₹396.00 L`, restores `₹180.00 L` Securities Premium, reclassifies `₹450.00 L` Short-Term Debt, and mandates Schedule III/CARO & Audit Committee disclosures.',
      },
      {
        id: 's3-fnd-02',
        title: 'Finding 2 — General Ledger 4210 Cross-Exhibit Verification (`EX-03` & `EX-05`)',
        prompt:
          'Document the Condition, Criteria, and Financial Effect of comparing `EX-01` GL 4210 (`₹2.00 L`) against `EX-03` and `EX-05`.',
        conditionPlaceholder: 'Link EX-03 (`₹46.00 L` scrap) vs EX-05 (`₹44.00 L` Surat settlement) in GL 4210...',
        criteriaPlaceholder: 'Cite Schedule III & AS 1 / Ind AS 1 prohibition on offsetting income & expenses...',
        effectPlaceholder: 'Quantify `₹90.00 L` gross misstatement (`> ₹10.00 L` OM) vs `₹0` net PBT impact...',
        modelCondition:
          '`₹46.00 L` GST cotton-waste scrap sales (`EX-03`) and `₹44.00 L` defective-lot RTGS settlement paid (`EX-05`) were both posted into GL 4210, leaving only `₹2.00 L (Cr)` on `EX-01` Draft Trial Balance.',
        modelCriteria:
          'Schedule III and AS 1 / Ind AS 1 prohibit offsetting Income and Expenses unless expressly permitted by an Accounting Standard.',
        modelEffect:
          'Requires un-netting entry (`Dr. Misc. Recoveries ₹44.00 L` / reclassify `₹46.00 L` Other Operating Revenue; `Dr. Quality Claims Expense ₹44.00 L`), correcting `₹90.00 L` gross misstatement (`9×` Materiality) with `₹0` net PBT impact.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Journal Adjusting Entries & Schedule III Disclosure Notes (Sahyadri Looms & Textiles Ltd.)',
      prompt:
        'Draft the Audit Working Paper Adjusting Entries and Mandatory Schedule III / Companies Act Notes as at 31 March 2026: (1) Present Journal Entries for Revenue Cut-off (`₹64 L`), Repairs Capitalized (`₹42 L`), Inventory NRV (`₹24 L`) & Consignment (`₹5 L`), March Accrual (`₹22 L`), Ghost Payroll Reclassification (`₹18.50 L`), and Ledger 4210 Gross-Up (`₹46 L` Scrap / `₹44 L` Claim) — reconciling Draft PBT `₹200.00 L` to Adjusted PBT `₹43.00 L` and Stock `₹425.00 L` to `₹396.00 L`; (2) Draft Reclassification Entries for `₹180.00 L` Securities Premium dividend (Sec. 52) and `₹450.00 L` Short-Term Debt; and (3) Draft Schedule III & Statutory Notes covering Sec. 53 Share Discount, Sec. 54 Sweat Equity, `₹650 L` Title Deeds (`CARO 3(i)(c)`), `₹115 L` Disputed Debtors Aging, and `Sec. 143(12)` escalation.',
      guidanceNote:
        'Provide balanced Dr/Cr Journal Entries with exact ₹ Lakhs, show the full `₹200.00 L -> ₹43.00 L` PBT reconciliation, and use `` on threshold/clause references.',
      recommendedWords: '320–450 words',
      modelAnswer: [
        'AUDIT ADJUSTING JOURNAL ENTRIES & SCHEDULE III DISCLOSURES — SAHYADRI LOOMS & TEXTILES LTD. (FY 2025–26)',
        '1. Profit & Loss Adjusting Journal Entries (Net PBT Impact = −₹157.00 Lakhs; ₹200.00 L -> ₹43.00 L):',
        '• AJE-1 (Revenue Cut-Off, INV-9914 — Ind AS 115 / AS 9): Dr. Revenue from Operations ₹64.00 L / Cr. Trade Receivables ₹64.00 L. (Goods dispatched 01 Apr, GRN 02 Apr; already in 31 Mar stock count).',
        '• AJE-2 (Routine Repairs — AS 10 / Ind AS 16): Dr. Repairs & Maintenance ₹42.00 L / Cr. Plant & Machinery ₹42.00 L (₹0 dep. as capitalized 31 Mar).',
        '• AJE-3 (Inventory Consignment & NRV — AS 2 / Ind AS 2): Dr. Changes in Inventories / Write-down ₹29.00 L (₹5.00 L consignment + ₹24.00 L NRV on ₹38 L damaged rolls) / Cr. Closing Inventories ₹29.00 L (Adjusted Stock = ₹425 − ₹29 = ₹396.00 L).',
        '• AJE-4 (Accrued Power & Freight — AS 1): Dr. Power & Freight Expense ₹22.00 L (₹14.50 L MSEDCL + ₹7.50 L cargo) / Cr. Accrued Expenses / Payables ₹22.00 L.',
        '• AJE-5 (Ledger 4210 Non-Offsetting — Schedule III & AS 1): Dr. Misc. Recoveries Net ₹2.00 L; Dr. Quality Claim Settlement Expense ₹44.00 L / Cr. Other Operating Revenue (Scrap Sales) ₹46.00 L (₹90.00 L gross misstatement resolved; ₹0 net PBT effect).',
        '• AJE-6 (SA 240 Payroll Fraud Reclassification): Dr. Fraud / Misappropriation Loss (or Claim Recoverable if assured) ₹18.50 L / Cr. Employee Benefits Expense ₹18.50 L; report to Audit Committee/Board u/s 143(12) (`< ₹1 Cr` Rule 13 threshold).',
        '2. Equity & Balance Sheet Reclassification Entries:',
        '• RJE-1 (Sec. 52(2) Breach): Dr. General Reserve / Retained Earnings ₹180.00 L / Cr. Securities Premium A/c ₹180.00 L (restores Securities Premium to ₹300.00 L; dividend cannot come from Sec. 52).',
        '• RJE-2 (Amended Schedule III): Dr. Long-Term Borrowings ₹450.00 L / Cr. Short-Term Borrowings (Current Maturities of LT Debt) ₹450.00 L.',
        '3. Mandatory Schedule III & Statutory Disclosure Notes:',
        '(a) Share Capital Irregularities: Reverse/qualify Sec. 54 Sweat Equity (`₹50.00 L` lacking Special Resolution & Registered Valuer Report) and Sec. 53 discounted allotment (`1,00,000` shares at `₹90` on `₹100` FV — void u/s 53); (b) Title Deeds: Disclose `₹650.00 L` Bhiwandi warehouse standing in former promoter Suresh Kulkarni’s name (`CARO 2020 Clause 3(i)(c)`); (c) Trade Receivables Aging: Reclassify `₹115.00 L` Narmada Garments from Undisputed-Good to `Disputed Trade Receivables (> 3 years)`. Issue SA 705 qualification if unadjusted.',
      ],
      keyTerms: [
        { term: '157.00', aliases: ['157', '43.00', '43'] },
        { term: '396.00', aliases: ['396', '29.00'] },
        { term: '46.00', aliases: ['44.00', '4210', '90.00'] },
        { term: '450.00', aliases: ['180.00', '650.00', '115.00'] },
        { term: '143(12)', aliases: ['SA 705', 'Special Resolution', 'Sec. 53', 'Sec. 52'] },
      ],
      rubric: [
        {
          id: 's3-r1',
          criterion: 'Balanced P&L & Inventory Adjusting Entries (`₹157.00 L` -> PBT `₹43.00 L`; Stock `₹396.00 L`)',
          detail:
            'Entries for `₹64 L` revenue cut-off, `₹42 L` repairs, `₹24 L` NRV, `₹5 L` consignment, and `₹22 L` March bills with clean PBT & Stock bridges.',
          maxPoints: 8,
        },
        {
          id: 's3-r2',
          criterion: 'Gross-Up Entry for Netted Ledger 4210 (`₹46.00 L` Scrap & `₹44.00 L` Claim)',
          detail:
            'Cites Schedule III / AS 1 prohibition on offsetting and records gross `₹46.00 L` revenue & `₹44.00 L` expense (`₹90.00 L` gross fix, `₹0` PBT impact).',
          maxPoints: 6,
        },
        {
          id: 's3-r3',
          criterion: 'Equity & Liability Reclassifications (`Sec. 52` ₹180 L & Short-Term Debt `₹450 L`)',
          detail:
            'Restores Securities Premium from Free Reserves and shifts 12-month debt maturities to Short-Term Borrowings.',
          maxPoints: 6,
        },
        {
          id: 's3-r4',
          criterion: 'Schedule III, Sec. 53/54, Title Deed (`CARO 3(i)(c)`), Aging & `Sec. 143(12)` Notes',
          detail:
            'Addresses Sec. 54 SR+Valuer, Sec. 53 void issue, `₹650 L` title deed note, `₹115 L` Disputed >3y aging, `₹18.50 L` Audit Committee fraud reporting, and SA 705.',
          maxPoints: 5,
        },
      ],
      hints: {
        level1:
          'Organize your answer into 3 parts: (1) P&L Adjusting Entries bridging PBT ₹200 L -> ₹43 L & Stock ₹425 L -> ₹396 L, (2) Gross-up of GL 4210 (`₹46 L` / `₹44 L`) + Balance Sheet reclassifications (`₹180 L`, `₹450 L`), and (3) Schedule III & Sec. 53/54/143(12) notes.',
        level2:
          'Verify math: `64 + 42 + 24 + 5 + 22 = ₹157.00 L` PBT hit; `425 − 29 = ₹396.00 L` inventory; `46 + 44 = ₹90.00 L` un-netted.',
        level3:
          'Ensure you state Dr/Cr entries for `₹64 L`, `₹42 L`, `₹29 L`, `₹22 L`, `₹46 L/₹44 L`, `₹18.50 L`, `₹180 L`, and `₹450 L`, plus Sec. 53/54, `₹650 L` title deeds, `₹115 L` aging, and SA 705.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: 'P&L Cut-Off, Repairs, Inventory Ownership/NRV & Unrecorded Accruals (`₹157.00 L` PBT Hit)',
      summary:
        'Identified `₹64.00 L` premature April 1/2 cut-off sale (`INV-9914`), `₹42.00 L` routine loom servicing capitalized, `₹5.00 L` consignment yarn + `₹24.00 L` NRV write-down (`₹396.00 L` adjusted stock), and `₹22.00 L` unrecorded March power/freight—lowering PBT from `₹200.00 L` to `₹43.00 L`.',
      provingExhibitIds: ['s3-ex-01', 's3-ex-03', 's3-ex-04', 's3-ex-05'],
      standardReference: 'AS 9 / Ind AS 115, AS 10 / Ind AS 16, AS 2 / Ind AS 2 & AS 1 Accrual',
      detectionCalculationIds: ['s3-calc-01', 's3-calc-02', 's3-calc-03'],
      detectionSampleIds: ['s3-smp-02', 's3-smp-03'],
    },
    {
      id: 's3-iss-02',
      title: 'Companies Act Sec. 52–54, Schedule III Grouping (`₹450 L` / `₹115 L` / `₹650 L`) & `₹18.50 L` Payroll Fraud',
      summary:
        'Caught unauthorized Sec. 54 Sweat Equity (`₹50 L`), void Sec. 53 share discount (`₹10 L`), Sec. 52(2) `₹180 L` dividend from Securities Premium, `₹450 L` current debt maturities, `₹115 L` NCLT disputed debtor grouping, omitted `₹650 L` title deed disclosure, and `₹18.50 L` ghost-worker payroll (`Sec. 143(12)` Audit Committee escalation).',
      provingExhibitIds: ['s3-ex-01', 's3-ex-02', 's3-ex-05'],
      standardReference: 'Companies Act Sec. 52–54, 143(12), Schedule III, CARO 3(i)(c) & SA 240',
      detectionDecisionIds: ['s3-dec-01', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-04'],
    },
    {
      id: 's3-iss-03',
      title: 'Offsetting Concealment in GL 4210 (`₹46.00 L` Scrap Sales Netted Against `₹44.00 L` Claim Paid)',
      summary:
        'Cross-referenced `EX-01` GL 4210 (`₹2.00 L Net`) with `EX-03` (`₹46.00 L` GST scrap receipts) and `EX-05` (`₹44.00 L` Surat Weavers settlement paid), uncovering a `₹90.00 L` gross misstatement (`9×` Overall Materiality) hidden by prohibited offsetting.',
      provingExhibitIds: ['s3-ex-01', 's3-ex-03', 's3-ex-05'],
      standardReference: 'Schedule III & AS 1 / Ind AS 1 (Prohibition on Offsetting)',
      detectionCalculationIds: ['s3-calc-04'],
      detectionDecisionIds: ['s3-dec-02'],
      detectionRequiredExhibitIds: ['s3-ex-01', 's3-ex-03', 's3-ex-05'],
      detectionSampleIds: ['s3-smp-05'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question:
        'Why was checking GL 4210 (`Misc. Scrap & Recoveries Net = ₹2.00 L`) necessary even though ₹2.00 L was only one-fifth of the ₹10.00 L Overall Materiality?',
      standardReference: 'Schedule III & AS 1 / Ind AS 1 (Non-Offsetting); SA 320',
      suggestedAnswer:
        'Materiality applies to underlying gross transactions and statutory presentation, not artificially netted ledger balances. Cross-checking `EX-03` and `EX-05` proved GL 4210 netted `₹46.00 L` of GST scrap sales against `₹44.00 L` of defective-lot legal settlements (`₹90.00 L` gross misstatement = `9×` OM), violating Schedule III & AS 1 offsetting prohibitions.',
    },
    {
      id: 's3-fu-02',
      question:
        'How should the ₹18.50 L ghost-worker payroll fraud (`EX-05`) be handled under Companies Act Sec. 143(12), and why is Central Government Form ADT-4 NOT triggered here?',
      standardReference: 'Companies Act, 2013 Sec. 143(12) & Companies (Audit & Auditors) Rules · SA 240',
      suggestedAnswer:
        'Under Sec. 143(12) read with Rule 13 (``), frauds involving an individual amount of ₹1 Crore or above are reported to the Central Government (Form ADT-4). Because this payroll fraud totals ₹18.50 Lakhs (`₹0.185 Crore`, below ₹1 Crore), the auditor reports it to the Audit Committee / Board of Directors within 2 days (``), reclassifies the amount out of routine wages, and evaluates SA 240 integrity implications.',
    },
    {
      id: 's3-fu-03',
      question:
        'Explain the combined statutory & Schedule III impact of (a) `₹180.00 L` equity dividend paid out of Securities Premium and (b) `₹450.00 L` term-loan principal due within 12 months.',
      standardReference: 'Companies Act Sec. 52(2) & Amended Schedule III',
      suggestedAnswer:
        'Sec. 52(2) restricts Securities Premium to 5 specified purposes (bonus shares, preliminary expenses, issue expenses/commission, redemption premium, or buy-back u/s 68)—never equity dividends—so ₹180.00 L must be reversed back to Securities Premium (`₹120 L -> ₹300 L`) out of Free Reserves (`₹480 L -> ₹300 L`). Meanwhile, Amended Schedule III requires Current Maturities of Long-Term Debt (`₹450.00 L`) to move from Non-Current Long-Term Borrowings (`₹950 L -> ₹500 L`) into Short-Term Borrowings (`₹450.00 L`), correcting liquidity ratios.',
    },
  ],
};
