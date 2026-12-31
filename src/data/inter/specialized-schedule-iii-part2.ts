import type { InterCaseDefinition } from './types';

export const SPECIALIZED_SCHEDULE_III_PART2_EXTENSION: InterCaseDefinition = {
  id: 'specialized-schedule-iii-part2',
  clientId: 'schedule-iii-part2',
  caseCode: 'INT-S3P2-EXT',
  mode: 'inter',
  title: 'Konkan Precision Forgings Ltd. — Schedule III Part 2 (Current Assets, Liabilities & P&L)',
  subtitle:
    'CA Inter Paper 5 · Ch. 5 Audit of Financial Statements · Ageing Schedules, Loan Clauses, Tax Demands, FD Advices, Adjusting Entries & Notes',
  auditType: 'Ch. 5 · Trial Balance & Schedule III Part 2 Review (FY 2025–26)',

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
      title: 'Schedule III Part 2 Recap — Borrowings, MSME, AS 29, CWIP, AS 11 & AS 22',
      penaltyPoints: 3,
      summary:
        'Core CA Inter Paper 5 Ch. 5 rules across Current vs. Non-Current Liabilities, MSME delayed interest, Contingent Liabilities, CWIP Ageing, Cash & Bank Balances, Borrowing Costs, Foreign Exchange, and Deferred Tax Assets.',
      keyPoints: [
        'Borrowings & Covenant Breaches (Schedule III / Ind AS 1 / AS Rules): Current maturities due within 12 months move to Short-Term Borrowings. If a year-end loan covenant breach makes long-term debt payable on demand without an unconditional waiver on or before 31 March, the entire balance becomes Current.',
        'MSME Payables, Tax Demands & CWIP Ageing: MSMED Act, 2006 Sec. 22 & Schedule III require compound interest on delayed MSME dues (> 45 days statutory ceiling) and principal/interest disclosures. AS 29 / Ind AS 37 discloses "possible" tax demands as Contingent Liabilities. Amended Schedule III mandates CWIP ageing (<1y, 1–2y, 2–3y, >3y) separating suspended projects.',
        'Cash vs. FDs, Liquidation Debtors & Customer Advances: Original maturity > 3 months FDs move out of Cash & Cash Equivalents to Other Bank Balances (AS 3 / Ind AS 7). NCLT liquidation debtors with zero recovery require 100% impairment provision (Ind AS 109 / AS 4). Unshipped customer advances are Contract Liabilities, not Revenue (Ind AS 115 / AS 9).',
        'Borrowing Costs, Forex on PPE & DTA: Interest on working capital loans is expensed (AS 16 / Ind AS 23). Forex loss on qualifying imported machinery not ready for use may adjust asset cost under AS 11 ¶46A / AS 16 ¶4(e). DTA on brought-forward losses requires virtual certainty (AS 22) or probable taxable profits (Ind AS 12).',
      ],
      references: [
        'Companies Act, 2013 — Amended Schedule III (CWIP & MSME Ageing, Borrowings, Cash & Bank)',
        'MSMED Act, 2006 Sec. 15, Sec. 16 & Sec. 22',
        'AS 3 / Ind AS 7, AS 9 / Ind AS 115, AS 11 (¶46A), AS 16 / Ind AS 23, AS 22 / Ind AS 12, AS 29 / Ind AS 37',
        'SA 315, SA 320, SA 500, SA 540 & SA 705',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate routine vehicle insurance/fire NOC and apprentice/ISO logs from the Draft Trial Balance (EX-01), Ageing Schedules (EX-02), Loan Agreements & WC Ledger (EX-03), FD Advices/Customer Advances/Import BOE (EX-04), and Demand Notices/NCLT/ITR-6/Covenant Notice (EX-05).',
        level2:
          'Inspect EX-03 Term Loan Clause 14.3 together with EX-05 DIFL Covenant Certificate dated 30 March 2026.',
        level3:
          'Flag EX-01 through EX-05. Leave EX-06 (Fleet Insurance & Fire NOC) and EX-07 (Apprentice & ISO 14001) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Apply the 5% SA 320 benchmark in EX-01 to Draft Profit Before Tax (₹800.00 Lakhs).',
        level2: 'Overall Materiality = 5% × ₹800.00 Lakhs.',
        level3: '5% × ₹800.00 Lakhs = ₹40.00 Lakhs.',
      },
      testing: {
        level1:
          'Compute (1) Net PBT adjustment combining NCLT debtor write-off (−₹500 L), customer advance reversal (−₹100 L), WC interest (−₹48 L), MSME interest (−₹6 L), and AS 11 ¶46A forex reclass (+₹50 L); (2) Adjusted PBT; (3) Adjusted PAT after reversing ₹135 L DTA; and (4) total DIFL Term Loan amount classified under Current Borrowings.',
        level2:
          'PBT net adjustment = −500 − 100 − 48 − 6 + 50 = −₹604.00 L; Adjusted PBT = 800 − 604; Adjusted PAT = Adjusted PBT − Current Tax (₹65 L); check Clause 14.3 + EX-05 30 March notice on ₹1,000 L DIFL loan.',
        level3:
          'Adjusted PBT = ₹196.00 L; Adjusted PAT = ₹131.00 L; Net CWIP = 1,500 − 48 + 50 = ₹1,502.00 L; Current DIFL Borrowings = ₹1,000.00 L.',
      },
      confrontation: {
        level1:
          'Challenge CFO Suresh Kulkarni on keeping ₹800 L DIFL debt non-current without a 31 March waiver, omitting ₹500 L NCLT provision, omitting ₹200 L GST contingent liability, and retaining ₹135 L DTA despite 4 loss years.',
        level2:
          'Clause 14.3 + zero March 31 waiver requires 100% Current classification (₹1,000 L); NCLT liquidation requires ₹500 L provision; GST 40% demand requires ₹200 L note; loss history mandates reversing ₹135 L DTA.',
        level3:
          'Enforce all P&L/PAT entries (PBT ₹196 L, PAT ₹131 L), reclassify ₹1,000 L debt to Current & ₹200 L FD to Other Bank Balances, add CWIP/MSME/GST notes, and modify u/s SA 705 if unadjusted.',
      },
      'written-report': {
        level1:
          'Include (1) balanced Adjusting Entries bridging Draft PBT ₹800 L -> ₹196 L and Draft PAT ₹870 L -> ₹131 L, (2) Balance Sheet reclassifications (₹1,000 L Borrowings, ₹200 L FDs, ₹1,502 L CWIP), and (3) Schedule III Notes.',
        level2:
          'Quote exact figures: −₹500 L debtors, −₹100 L advance, −₹48 L WC interest, −₹6 L MSME interest, +₹50 L AS 11 ¶46A forex (`−₹604 L` PBT net), `−₹135 L` DTA, `₹1,000 L` Current Debt, `₹200 L` FD, `₹200 L` GST contingent note, and `₹350 L` suspended CWIP ageing.',
        level3:
          'Present Dr/Cr entries for all 10 items, reconcile PBT (`₹800 -> ₹196 L`) & PAT (`₹870 -> ₹131 L`), explain the Clause 14.3 + 30 Mar covenant breach reclassification, and note SA 705 consequences.',
      },
    },
  },

  briefing: {
    clientName: 'Konkan Precision Forgings Ltd.',
    entityProfile:
      'Industrial Die-Forging Manufacturer · Pune & Nashik · FY 2025–26 Statutory Audit (Amounts in ₹ Lakhs)',
    roleTitle: 'Audit Senior — Deshmukh & Associates',
    reportingPeriod: 'Year Ended 31 March 2026 (Schedule III Part 2 Audit File)',
    applicableStandards: [
      'Companies Act, 2013 — Amended Schedule III (CWIP, MSME, Borrowings, Cash & Bank) & MSMED Act, 2006 Sec. 22',
      'AS 3 / Ind AS 7, AS 9 / Ind AS 115, AS 11 (¶46A), AS 16 / Ind AS 23, AS 22 / Ind AS 12, AS 29 / Ind AS 37',
      'SA 315, SA 320, SA 500, SA 540 & SA 705',
    ],
    background: [
      'Deshmukh & Associates is conducting the statutory audit of Konkan Precision Forgings Ltd. for FY 2025–26. Management’s Draft Trial Balance (`EX-01`, Total Debits = Total Credits = ₹8,865.00 Lakhs) shows Revenue from Operations of ₹4,800.00 Lakhs, Draft Profit Before Tax (PBT) of ₹800.00 Lakhs, and Draft Profit After Tax (PAT) of ₹870.00 Lakhs (boosted by a ₹135.00 Lakhs Deferred Tax Credit).',
      'Your Verification Board covers 10 high-risk Schedule III Part 2 areas across Current Liabilities, Long-Term Borrowings, Provisions & Contingent Liabilities, CWIP, Trade Receivables, Cash & Bank Balances, Advances, Borrowing Costs, Foreign Exchange on Imported Machinery, and Deferred Tax Assets.',
      'Examine the supporting vendor/CWIP/debtor ageing schedules (`EX-02`), term-loan & cash-credit agreements (`EX-03`), FD advices, advance receipts & import BOE (`EX-04`), and tax demands, NCLT liquidation orders, ITR-6 projections & covenant letters (`EX-05`). Reconcile every adjustment back to PBT, PAT, CWIP, and Current Liabilities.',
    ],
    objectives: [
      'Reconcile the ₹8,865.00 Lakhs Draft Trial Balance and calculate Overall Materiality (`5%` of Draft PBT).',
      'Verify every ageing schedule, loan covenant clause, tax demand order, FD maturity advice, import BOE, and tax return across EX-01..EX-05.',
      'Compute Adjusted PBT, Adjusted PAT (separating DTA tax reversals from pre-tax adjustments), Adjusted CWIP, and exact Current Liability reclassifications.',
      'Draft formal Journal Adjusting Entries and Schedule III / statutory Disclosure Notes.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Trial Balance',
        value: '₹8,865.00 L',
        sublabel: 'Balanced Dr & Cr · FY 2025–26 Draft File',
      },
      {
        label: 'Draft PBT / Draft PAT',
        value: '₹800.00 L / ₹870.00 L',
        sublabel: '5% SA 320 Materiality = ₹40.00 L',
      },
      {
        label: 'CWIP & Long-Term Loan',
        value: '₹1,500.00 L / ₹1,000.00 L',
        sublabel: 'New Forging Bay & DIFL Term Loan',
      },
      {
        label: 'Debtors & Cash Reported',
        value: '₹820.00 L / ₹280.00 L',
        sublabel: 'Includes NCLT debtor & Fixed Deposits',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Deshmukh: "Never stop at amortization schedules or management tax optimism. Read every financing clause alongside year-end bank letters, verify DTA projections against actual loss history, and keep pre-tax adjustments strictly separate from Deferred Tax reversals."',
  },

  exhibits: [
    {
      id: 's3p2-ex-01',
      code: 'EX-01',
      title: 'Balanced Draft Trial Balance — Konkan Precision Forgings Ltd. (As at 31 March 2026)',
      category: 'Trial Balance',
      date: '05 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Balanced ₹8,865.00 L Trial Balance establishing Draft PBT = ₹800.00 L (`5%` OM = ₹40.00 L), Draft PAT = ₹870.00 L (`₹65 L` Current Tax − `₹135 L` DTA benefit), CWIP `₹1,500.00 L`, DIFL Loan `₹1,000.00 L`, Debtors `₹820.00 L`, Cash & Bank `₹280.00 L`, and Revenue `₹4,800.00 L`.',
      summary:
        'Complete 20-line balanced Trial Balance (`Total Debits = Total Credits = ₹8,865.00 Lakhs`).',
      unitNote:
        'Amounts in ₹ Lakhs (`₹1 Crore = ₹100.00 Lakhs`). Overall Materiality benchmark = 5% of Draft PBT (₹800.00 L).',
      columns: [
        { key: 'code', label: 'GL Code', type: 'text', filterable: true },
        { key: 'head', label: 'Account Head (Draft Schedule III Map)', type: 'text', filterable: true },
        { key: 'side', label: 'Dr / Cr', type: 'text', filterable: true },
        { key: 'amount', label: 'Balance (₹ L)', type: 'currency', align: 'right' },
        { key: 'note', label: 'Working Paper Reference', type: 'text' },
      ],
      rows: [
        { code: '1010', head: 'PPE — Plant, Forging Hammers & Buildings (Net)', side: 'Dr', amount: 1450.0, note: 'Verified fixed asset block' },
        { code: '1020', head: 'Capital Work-in-Progress (New CNC Forging Bay)', side: 'Dr', amount: 1500.0, note: '₹15.00 Cr · Incl. ₹48 L WC interest (EX-02/03)' },
        { code: '1080', head: 'Deferred Tax Asset (Carried-Forward Losses)', side: 'Dr', amount: 135.0, note: '₹1.35 Cr created FY26 (EX-05 ITR-6)' },
        { code: '1210', head: 'Closing Inventories (Alloy Steel & Work-in-Prog)', side: 'Dr', amount: 490.0, note: 'Physically verified at cost' },
        { code: '1310', head: 'Trade Receivables (Gross Debtors)', side: 'Dr', amount: 820.0, note: 'Incl. ₹500 L Vindhya Auto (EX-02/05)' },
        { code: '1410', head: 'Cash & Cash Equivalents (Cash, CA & FDs)', side: 'Dr', amount: 280.0, note: 'Incl. ₹200 L WIB FD (EX-04)' },
        { code: '1450', head: 'Other Current Assets (GST Input & Prepaid)', side: 'Dr', amount: 125.0, note: 'Matched to returns & fleet policy' },
        { code: '5110', head: 'Cost of Materials Consumed', side: 'Dr', amount: 2950.0, note: 'Steel billets & forging dies' },
        { code: '5210', head: 'Employee Benefits Expense', side: 'Dr', amount: 440.0, note: 'Factory & staff payroll reconciled' },
        { code: '5310', head: 'Finance Costs (Term Loan Interest Charged)', side: 'Dr', amount: 110.0, note: 'Excl. ₹48 L WC int. & ₹6 L MSME int.' },
        { code: '5350', head: 'Depreciation Expense', side: 'Dr', amount: 140.0, note: 'Schedule II SLM verified' },
        { code: '5410', head: 'Other Expenses (Incl. ₹50 L Import Forex Loss)', side: 'Dr', amount: 360.0, note: 'Incl. ₹50 L German Press forex loss (EX-04)' },
        { code: '5910', head: 'Current Tax Expense (MAT / Normal Provision)', side: 'Dr', amount: 65.0, note: 'Confirmed tax computation' },
        { code: '2010', head: 'Equity Share Capital (1,20,00,000 shares @ ₹10)', side: 'Cr', amount: 1200.0, note: 'Authorized & issued tally to MCA' },
        { code: '2110', head: 'Reserves & Surplus (Gen. Reserve & Retained Earn.)', side: 'Cr', amount: 1290.0, note: 'Opening free reserves balance' },
        { code: '2210', head: 'Long-Term Borrowings — DIFL Term Loan', side: 'Cr', amount: 1000.0, note: '₹10.00 Cr shown 100% Non-Current (Ref: DIFL-TL-2024)' },
        { code: '2310', head: 'Trade Payables (MSME ₹50 L + Others ₹290 L)', side: 'Cr', amount: 340.0, note: 'Check EX-02 MSME overdue interest' },
        { code: '2410', head: 'Other Current Liabilities (Statutory & Accruals)', side: 'Cr', amount: 100.0, note: 'Excl. ₹100 L customer advance' },
        { code: '4110', head: 'Revenue from Operations (Forgings & Gear Sales)', side: 'Cr', amount: 4800.0, note: 'Check Bharat Heavy Drives advance (EX-04)' },
        { code: '4210', head: 'Deferred Tax Benefit / Credit (DTA Recognition)', side: 'Cr', amount: 135.0, note: 'Recognized below PBT on B/F losses' },
      ],
      footnote:
        'Total Debits = ₹8,865.00 L (Assets ₹4,800.00 L + Pre-Tax Expenses ₹4,000.00 L + Current Tax ₹65.00 L). Total Credits = ₹8,865.00 L (Equity & Liabilities ₹3,930.00 L + Revenue ₹4,800.00 L + Deferred Tax Credit ₹135.00 L). Draft PBT = ₹800.00 L; Draft PAT = ₹870.00 L.',
    },
    {
      id: 's3p2-ex-02',
      code: 'EX-02',
      title: 'Ageing Schedules — MSME Vendors (Udyam), CWIP Projects & NCLT Receivables',
      category: 'Ageing Schedules',
      date: '05 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents ₹50.00 L overdue MSME dues incurring ₹6.00 L compound interest (Sec. 22 MSMED Act), ₹1,500.00 L CWIP ageing (`₹350 L` temporarily suspended > 2 yrs omitted from Notes), and ₹500.00 L Vindhya Auto > 3-year NCLT liquidation debtor.',
      summary:
        'Unified statutory ageing extract covering MSME Trade Payables, Capital Work-in-Progress, and Trade Receivables.',
      unitNote: 'Amounts in ₹ Lakhs. Verify statutory MSMED Sec. 22 interest and Amended Schedule III CWIP buckets.',
      columns: [
        { key: 'schedule', label: 'Ageing Schedule', type: 'text', filterable: true },
        { key: 'partyOrProject', label: 'Party / Project Item', type: 'text', filterable: true },
        { key: 'bucket', label: 'Ageing Bucket', type: 'text' },
        { key: 'amt', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
        { key: 'finding', label: 'Statutory / Physical Status', type: 'text' },
      ],
      rows: [
        { schedule: 'Trade Payables (MSME)', partyOrProject: 'Khed Precision Fasteners (Udyam Micro)', bucket: '160 days overdue', amt: 30.0, finding: 'Crossed 45-day cap; accrued interest @ 3× bank rate = ₹3.80 L omitted' },
        { schedule: 'Trade Payables (MSME)', partyOrProject: 'Satara Alloy Springs (Udyam Small)', bucket: '120 days overdue', amt: 20.0, finding: 'Crossed 45-day cap; accrued interest @ 3× bank rate = ₹2.20 L omitted' },
        { schedule: 'CWIP Ageing (GL 1020)', partyOrProject: 'CNC Forging Bay — Phase A (In Progress)', bucket: '< 1 yr (₹420 L) & 1–2 yrs (₹730 L)', amt: 1150.0, finding: 'Active construction; includes ₹48.00 L wrongly capitalized WC interest' },
        { schedule: 'CWIP Ageing (GL 1020)', partyOrProject: 'Pickling Line Extension (Temp. Suspended)', bucket: '2–3 years', amt: 350.0, finding: 'Suspended pending MPCB consent renewal; omitted from Schedule III CWIP table' },
        { schedule: 'Trade Receivables (GL 1310)', partyOrProject: 'Vindhya Auto Components Ltd.', bucket: '> 3 years (NCLT Liquidation)', amt: 500.0, finding: 'In formal liquidation (EX-05); ₹0.00 provision created by client' },
      ],
      footnote:
        'Total MSME overdue principal = ₹50.00 L (unrecorded Sec. 22 compound interest = ₹6.00 L). Total Draft CWIP = ₹1,500.00 L. NCLT Liquidation debtor = ₹500.00 L.',
    },
    {
      id: 's3p2-ex-03',
      code: 'EX-03',
      title: 'Term Loan Agreement (DIFL-TL-2024) & Working Capital CC Interest Ledger',
      category: 'Loan Agreements & Ledgers',
      date: '06 April 2026',
      kind: 'document',
      issuer: 'Corporate Treasury & Lender Documentation File',
      referenceNo: 'KPF/FIN-LOAN/2025-26/03',
      isKeyEvidence: true,
      evidenceRationale:
        'Contains DIFL Term Loan repayment schedule (`₹200 L` due FY27) PLUS Clause 14.3 accelerating the entire `₹1,000.00 L` loan on demand upon year-end DSCR breach `< 1.25x` without a 31 March waiver, AND confirms `₹48.00 L` capitalized borrowing cost is day-to-day Cash Credit interest.',
      summary:
        'Executed DIFL ₹10.00 Cr Term Loan facility clauses & amortization schedule alongside Deccan Commercial Bank Cash Credit working capital ledger.',
      sections: [
        {
          heading: '1. Deccan Infrastructure Finance Ltd. (DIFL) — Term Loan Agreement (Ref: DIFL-TL-2024)',
          paragraphs: [
            '• Facility & Scheduled Maturities: Term Loan principal outstanding at 31 March 2026 = ₹1,000.00 Lakhs (₹10.00 Crore). Standard repayment schedule stipulates ₹200.00 Lakhs due within 12 months (4 quarterly instalments of ₹50.00 L in FY 2026–27) and ₹800.00 Lakhs due across FY 2027–28 to FY 2029–30.',
            '• Clause 14.3 (Financial Covenant & Acceleration on Default): "The Borrower shall maintain a minimum Debt-Service Coverage Ratio (DSCR) of 1.25x tested annually at 31 March. In the event audited or provisional DSCR falls below 1.25x, an Event of Default occurs automatically and the entire outstanding principal (₹1,000.00 Lakhs) becomes immediately due and payable on demand on 31 March unless DIFL executes an unconditional written waiver deferring repayment for at least 12 months on or before 31 March."',
          ],
        },
        {
          heading: '2. Working Capital Facility (CC-DCB-109) & Borrowing Costs Capitalized (₹48.00 L)',
          paragraphs: [
            '• Deccan Commercial Bank Cash Credit Sanction Letter (`Limit ₹400.00 L`): Facility strictly funds day-to-day alloy steel inventory purchases and trade receivables financing — explicitly barred from capital expenditure.',
            '• Interest Capitalization Journal Voucher JV-2026-818: Finance Controller transferred ₹48.00 Lakhs of Cash Credit interest paid during FY 2025–26 out of Finance Costs into Capital Work-in-Progress (GL 1020). Under AS 16 / Ind AS 23, working capital interest does not relate to a Qualifying Asset and must be expensed.',
          ],
        },
      ],
    },
    {
      id: 's3p2-ex-04',
      code: 'EX-04',
      title: 'Fixed Deposit Advices, Customer Advance Receipts & Import Bill of Entry File',
      category: 'Bank Advices, Advances & BOE',
      date: '06 April 2026',
      kind: 'document',
      issuer: 'Banking Desk, Sales Dispatch & Import Cell',
      referenceNo: 'KPF/TRES-IMP/2025-26/04',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves ₹200.00 L FD (`FDR-WIB-7741`) has 9-month original maturity (>3m -> exclude from Cash & Equivalents), ₹100.00 L *Bharat Heavy Drives* advance has zero FY26 dispatch (-> reverse Revenue), and ₹50.00 L German Press forex loss qualifies under AS 11 ¶46A / AS 16 ¶4(e) (`asset not ready`).',
      summary:
        'Verified Bank FD Advice (`FDR-WIB-7741`), Customer Advance Ledger (`PO #BHD-902`), and Customs Import Bill of Entry (`BOE-2026-312`).',
      sections: [
        {
          heading: '1. Fixed Deposit Advice (FDR-WIB-7741) & Customer Advance (PO #BHD-902)',
          paragraphs: [
            '• Western Industrial Bank FD Advice FDR-WIB-7741: Unencumbered Term Deposit of ₹200.00 Lakhs (₹2.00 Crore) opened on 15 December 2025 for an original maturity tenor of 9 months (maturing 15 September 2026) at 7.10% p.a. Management clubbed this ₹200.00 L FD inside Cash & Cash Equivalents (GL 1410 = ₹280.00 L, leaving only ₹80.00 L in actual cash & current accounts).',
            '• Advance from Bharat Heavy Drives Ltd. (Receipt DCB-IN-4410, 27 Mar 2026): Customer wired ₹100.00 Lakhs (₹1.00 Crore) 100% advance against Purchase Order PO #BHD-902 for precision shafts scheduled for manufacturing and dispatch in May 2026. Zero goods were dispatched by 31 March, yet the ₹100.00 L receipt was credited to Revenue from Operations (GL 4110).',
          ],
        },
        {
          heading: '2. Import Bill of Entry (BOE-2026-312) & Asset Commissioning Log',
          paragraphs: [
            '• German 5-Axis Hydraulic Press Import (`BOE-2026-312`, Buyer’s Credit Loan): Rupee depreciation during FY 2025–26 created ₹50.00 Lakhs of foreign exchange loss on the long-term capital buyer’s credit funding the imported press, which was expensed in Other Expenses (GL 5410).',
            '• Chief Engineer Commissioning Certificate (dated 31 Mar 2026): Foundation alignment and hydraulic calibration remain in progress; the German Press is NOT ready for intended use as of 31 March 2026. Under entity accounting policy adopting AS 11 ¶46A / AS 16 ¶4(e), the ₹50.00 L eligible exchange loss is adjusted into CWIP carrying cost (GL 1020) rather than expensed.',
          ],
        },
      ],
    },
    {
      id: 's3p2-ex-05',
      code: 'EX-05',
      title: 'Tax Demand Notices, NCLT Liquidation Order, ITR-6 Projections & Covenant Certificate',
      category: 'Demands, Legal & Covenants',
      date: '07 April 2026',
      kind: 'document',
      issuer: 'Tax Counsel, NCLT Resolution Professional & Lender Monitoring Cell',
      referenceNo: 'KPF/LEG-TAX/2025-26/05',
      isKeyEvidence: true,
      evidenceRationale:
        'Evidences ₹200.00 L GST contingent liability note (40% possible risk), ₹500.00 L NCLT zero-recovery write-off, ₹135.00 L DTA reversal on 4-year loss history (`ITR-6`), AND signed 30 March DSCR breach (`0.94x < 1.25x`) with DIFL formal notice declining waiver—triggering Clause 14.3 current classification of all `₹1,000.00 L` debt.',
      summary:
        'GST assessment demand order, NCLT liquidator distribution note, ITR-6 loss carry-forward extract, and 30 March 2026 DSCR lender notice.',
      sections: [
        {
          heading: '1. GST Demand Order (DIN-GST-2026-419) & NCLT Liquidation Confirmation',
          paragraphs: [
            '• State GST Demand Order DIN-GST-2026-419 (`₹200.00 Lakhs` = ₹2.00 Cr): Demand raised on disputed input tax credit classification for FY 2021–22, currently pending before CESTAT. Senior Tax Counsel opinion (Ref: ADV/KPF/91) rates probability of outflow as "Possible (~40% risk — not remote, not probable)". Draft Notes omit any Contingent Liability disclosure.',
            '• NCLT Mumbai Order CP-IB-442 (Vindhya Auto Components Ltd. — ₹500.00 Lakhs): Liquidator’s asset-waterfall circular confirms secured bank claims absorb 100% of auction proceeds; expected recovery for unsecured trade creditors (including Konkan’s ₹500.00 L) is 0% (NIL). Client made ₹0 provision.',
          ],
        },
        {
          heading: '2. Income Tax Return (ITR-6), Projections & DIFL Covenant Notice (30 March 2026)',
          paragraphs: [
            '• ITR-6 Carry-Forward Losses & 3-Year Projections: Konkan reported unabsorbed business losses in 4 consecutive tax returns (AY 2022–23 through AY 2025–26, with unadjusted taxable loss even in FY 2025–26 after audit adjustments). Management’s 3-year profit forecast assumes 85% export growth without a single signed customer contract—failing virtual certainty (AS 22) / probable taxable profit (Ind AS 12) for the ₹135.00 L DTA.',
            '• Audited Covenant Certificate & Lender Letter DIFL/REC/2026-88 (dated 30 March 2026): Konkan’s year-end DSCR dropped to 0.94x (below the 1.25x floor stipulated in EX-03 Clause 14.3). DIFL’s formal letter dated 30 March 2026 expressly states: "Lender does NOT waive the 31 March 2026 DSCR Event of Default and reserves full rights under Clause 14.3; any restructuring request will only be evaluated post-audit in May 2026."',
          ],
        },
      ],
    },
    {
      id: 's3p2-ex-06',
      code: 'EX-06',
      title: 'Motor Fleet Insurance & Annual Factory Fire Safety NOC Register',
      category: 'Routine Facility Compliance',
      date: '26 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine prepaid motor insurance schedule (`₹3.60 L` tallied to GL 1450) and valid Fire Brigade NOC; unrelated to Schedule III misstatements.',
      summary:
        'Company delivery-van comprehensive insurance renewals and Pune/Nashik Fire Safety NOC validity log.',
      unitNote: 'Amounts in ₹ Lakhs. 100% tallied to Prepaid Expenses schedule.',
      columns: [
        { key: 'policy', label: 'Compliance / Insurance Head', type: 'text' },
        { key: 'amt', label: 'Prepaid / Fee (₹ L)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Verification Note', type: 'text' },
      ],
      rows: [
        { policy: '12 Delivery & Staff Vehicles Comprehensive Cover', amt: 3.6, status: 'Valid until 31 Dec 2026; unexpired portion tallied to GL 1450' },
        { policy: 'MIDC Fire Brigade Annual Compliance NOC', amt: 0.45, status: 'Renewed 18 March 2026; hydrants inspected' },
      ],
      footnote: 'Routine non-exception schedule; zero audit adjustments required.',
    },
    {
      id: 's3p2-ex-07',
      code: 'EX-07',
      title: 'NAPS Apprentice Stipend Portal & ISO 14001 Environmental Surveillance Log',
      category: 'Routine HR & ESG Records',
      date: '24 March 2026',
      kind: 'document',
      issuer: 'Plant HR & Quality Cell, Konkan Precision Forgings Ltd.',
      referenceNo: 'KPF/HR-ISO/2026/07',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine apprentice stipend DBT reconciliation (`₹2.80 L`) and ISO 14001 surveillance report; zero impact on Schedule III Part 2 assertions.',
      summary:
        'National Apprenticeship Promotion Scheme stipend reconciliation and annual ISO 14001 air/noise audit.',
      sections: [
        {
          heading: 'Operational Compliance Summary',
          paragraphs: [
            '18 mechanical diploma apprentices received ₹2.80 L verified stipends reconciled to GL 5210; ISO 14001 decibel & ambient stack readings passed inspection.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 's3p2-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Engagement Materiality (5% of Draft PBT, ₹ Lakhs)',
      prompt:
        'Using Draft Profit Before Tax (₹800.00 Lakhs) and the 5% materiality benchmark in EX-01, calculate Overall Materiality.',
      formatHint: 'Enter figure in ₹ Lakhs up to 2 decimal places (e.g., 40.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 40,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['s3p2-ex-01'],
      solutionSteps: 'Overall Materiality = 5% × ₹800.00 Lakhs = ₹40.00 Lakhs.',
      hints: {
        level1: 'Multiply Draft PBT (`₹800.00 L`) by 5%.',
        level2: 'OM = 0.05 × 800.00.',
        level3: '5% × ₹800.00 L = ₹40.00 Lakhs.',
      },
    },
    {
      id: 's3p2-calc-02',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax (PBT) After Pre-Tax Adjustments (₹ Lakhs)',
      prompt:
        'Starting from Draft PBT (`₹800.00 Lakhs`), deduct NCLT liquidation bad debt (`₹500.00 L`), customer advance revenue reversal (`₹100.00 L`), capitalized WC interest (`₹48.00 L`), and omitted MSME compound interest (`₹6.00 L`), AND add back the eligible AS 11 ¶46A / AS 16 ¶4(e) forex loss (`₹50.00 L`) reclassified from Other Expenses to CWIP.',
      formatHint: 'Enter Adjusted PBT in ₹ Lakhs (e.g., 196.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 196,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['s3p2-ex-01', 's3p2-ex-02', 's3p2-ex-03', 's3p2-ex-04', 's3p2-ex-05'],
      solutionSteps:
        'Net PBT Impact = −₹500.00 L (NCLT debtor) − ₹100.00 L (Advance) − ₹48.00 L (WC interest) − ₹6.00 L (MSME interest) + ₹50.00 L (AS 11 ¶46A forex reclass) = −₹604.00 Lakhs. Adjusted PBT = ₹800.00 − ₹604.00 = ₹196.00 Lakhs.',
      hints: {
        level1: 'Remember DTA (`₹135.00 L`) sits below PBT in Tax Expense. Pre-tax net hit = `−500 − 100 − 48 − 6 + 50`.',
        level2: 'Net PBT Reduction = ₹604.00 L; subtract from ₹800.00 L.',
        level3: '800.00 − 604.00 = ₹196.00 Lakhs.',
      },
    },
    {
      id: 's3p2-calc-03',
      stage: 'testing',
      title: 'Adjusted Profit After Tax (PAT) After Reversing Unsubstantiated DTA (₹ Lakhs)',
      prompt:
        'Starting from Adjusted PBT (`₹196.00 Lakhs`), subtract Current Tax (`₹65.00 L` in EX-01) and reflect complete reversal of the ₹135.00 L Deferred Tax Asset (`₹0` Deferred Tax benefit). Enter Adjusted PAT.',
      formatHint: 'Enter Adjusted PAT in ₹ Lakhs (e.g., 131.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 131,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['s3p2-ex-01', 's3p2-ex-05'],
      solutionSteps:
        'Draft PAT was ₹870.00 L (₹800 L PBT − ₹65 L Current Tax + ₹135 L DTA). After −₹604.00 L net PBT adjustments (Adjusted PBT = ₹196.00 L) and reversing ₹135.00 L DTA, Adjusted PAT = ₹196.00 − ₹65.00 = ₹131.00 Lakhs.',
      hints: {
        level1: 'Deduct Current Tax (`₹65.00 L`) from Adjusted PBT (`₹196.00 L`) with zero DTA benefit (`135 L` reversed).',
        level2: '196.00 − 65.00 (or Draft PAT 870 − 604 − 135).',
        level3: 'Adjusted PAT = ₹131.00 Lakhs.',
      },
    },
    {
      id: 's3p2-calc-04',
      stage: 'testing',
      title: 'DIFL Term Loan Principal Classified Under Current Liabilities (Short-Term Borrowings, ₹ Lakhs)',
      prompt:
        'Examine the DIFL Term Loan agreement and repayment schedule (EX-03) alongside all year-end lender correspondence and covenant certificates in EX-05. Determine the total amount of the ₹1,000.00 L DIFL Term Loan that must be classified under Current Liabilities (Short-Term Borrowings) at 31 March 2026.',
      formatHint: 'Enter figure in ₹ Lakhs (e.g., 1000.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 1000,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['s3p2-ex-01', 's3p2-ex-03', 's3p2-ex-05'],
      solutionSteps:
        'While original amortization showed ₹200.00 L due in FY27 and ₹800.00 L in FY28–30, DSCR fell to 0.94x (< 1.25x in Clause 14.3) and DIFL formally declined a waiver on 30 March 2026 (`EX-05`). Without an unconditional 12-month deferral right at 31 March, the entire ₹1,000.00 Lakhs (`₹10.00 Cr`) shifts to Current Liabilities.',
      hints: {
        level1: 'Don’t stop at the ₹200.00 L amortization table—read Clause 14.3 in EX-03 alongside the 30 March lender letter in EX-05.',
        level2: 'DSCR `0.94x < 1.25x` with zero March 31 waiver makes the entire unpaid principal payable on demand.',
        level3: 'All ₹1,000.00 Lakhs (`₹200 L` scheduled + `₹800 L` accelerated) must move to Current Liabilities.',
      },
    },
  ],

  decisions: [
    {
      id: 's3p2-dec-01',
      stage: 'risk-materiality',
      title: 'Evaluating MSME Interest, CWIP Ageing, GST Contingent Liability & FD Maturity',
      context:
        'EX-02 shows `₹50 L` overdue MSME dues (`₹6 L` omitted interest) & `₹350 L` suspended CWIP (`2–3 yrs`); EX-04 shows `₹200 L` 9-month FD inside Cash; EX-05 shows `₹200 L` disputed GST demand (`40%` possible risk).',
      prompt:
        'Which Schedule III & Accounting Standard assessment is accurate across EX-02, EX-04, and EX-05?',
      options: [
        {
          id: 'opt-a',
          text: 'Accrue ₹6L MSME int. (Sec. 22); CWIP ageing ₹350L suspended (2–3 yrs); move ₹200L 9-mo FD (AS 3/Ind AS 7); disclose ₹200L GST (AS 29/Ind AS 37).',
        },
        {
          id: 'opt-b',
          text: 'Recognize a ₹200.00 L Provision for the GST appeal despite 40% "possible" risk, and retain 9-month unencumbered FDs inside Cash & Cash Equivalents since they can be prematurely broken.',
        },
        {
          id: 'opt-c',
          text: 'Omit the ₹6.00 L MSME compound interest because it sits below ₹40.00 L Overall Materiality and skip CWIP ageing since Phase A is ongoing.',
        },
        {
          id: 'opt-d',
          text: 'Write off ₹350L Pickling Line CWIP outright without impairment testing.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3p2-ex-02', 's3p2-ex-04', 's3p2-ex-05'],
      weight: 1,
      standardReference: 'MSMED Sec. 22, Amended Schedule III CWIP, AS 3 / Ind AS 7 & AS 29 / Ind AS 37',
      debriefExplanation:
        'Statutory MSME interest/disclosures are mandatory regardless of materiality; CWIP requires `<1y` to `>3y` ageing distinguishing temporarily suspended projects (`₹350 L`); original-maturity `> 3` month FDs belong under Other Bank Balances; and a "possible" tax demand (`40%`) triggers Contingent Liability note disclosure (`₹200 L`).',
      hints: {
        level1: 'Verify original maturity threshold for Cash Equivalents (`3 months`), AS 29 rules for "possible" (`40%`) vs "probable", and MSMED Sec. 22.',
        level2: 'All four items require specific accounting or Schedule III note treatments.',
        level3: 'Select the option accruing `₹6 L` MSME interest, disclosing `₹350 L` suspended CWIP & `₹200 L` GST contingent liability, and moving `₹200 L` FD to Other Bank Balances.',
      },
    },
    {
      id: 's3p2-dec-02',
      stage: 'testing',
      title: 'DIFL Term Loan Balance Sheet Classification Across EX-03 & EX-05 (`₹1,000.00 L`)',
      context:
        'GL 2210 reports the `₹1,000.00 L` DIFL Term Loan 100% under Non-Current Borrowings. Original amortization (`EX-03`) shows `₹200.00 L` due within 12 months (`FY 2026–27`).',
      prompt:
        'After reading EX-03 together with EX-05, what Current vs. Non-Current classification is required for the ₹1,000.00 L DIFL Term Loan at 31 March 2026?',
      options: [
        {
          id: 'opt-a',
          text: 'All ₹1,000L → Current Borrowings: DSCR 0.94x < 1.25x hit Cl. 14.3, waiver refused 30 Mar.',
        },
        {
          id: 'opt-b',
          text: 'Reclassify only the ₹200.00 L scheduled FY 2026–27 instalments as Current Maturities and retain ₹800.00 L as Non-Current since DIFL agreed to meet in May 2026.',
        },
        {
          id: 'opt-c',
          text: 'Leave all ₹1,000.00 L inside Non-Current Borrowings and add only a 1-sentence footnote mentioning the 0.94x DSCR covenant ratio.',
        },
        {
          id: 'opt-d',
          text: 'Move ₹1,000L to Contingent Liabilities until an NCLT filing arrives.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3p2-ex-01', 's3p2-ex-03', 's3p2-ex-05'],
      weight: 1.5,
      standardReference: 'Schedule III & Ind AS 1 / Covenant Breach Classification Rules',
      debriefExplanation:
        'Reading the amortization schedule alone would only shift `₹200 L` (`Current Maturities`); pairing `EX-03` Clause 14.3 with `EX-05` 30 March DSCR breach (`0.94x < 1.25x`, waiver refused) removes the company’s unconditional right to defer settlement beyond 12 months—shifting **all `₹1,000.00 L`** into Current Liabilities!',
      hints: {
        level1: 'Read Clause 14.3 in EX-03 and check whether DIFL granted a waiver before 31 March in EX-05.',
        level2: 'May 2026 review is NOT an unconditional waiver on or before 31 March 2026.',
        level3: 'Reclassify the entire ₹1,000.00 L DIFL loan (`₹200 L` + `₹800 L`) to Current Liabilities (`Short-Term Borrowings`).',
      },
    },
    {
      id: 's3p2-dec-03',
      stage: 'confrontation',
      title: 'Closing Conference with CFO Suresh Kulkarni on Balance Sheet & Earnings Overstatement',
      context:
        'CFO Suresh Kulkarni insists on retaining ₹800 L of DIFL debt as Non-Current, delaying the ₹500 L NCLT debtor write-off, and keeping ₹135 L DTA on 4-year tax losses.',
      dialogue: [
        {
          speaker: 'Suresh Kulkarni',
          role: 'Chief Financial Officer, Konkan Precision Forgings Ltd.',
          statement:
            'Reclassifying all ₹1,000 L DIFL debt into Current Liabilities will wreck our Current Ratio, and booking ₹500 L NCLT bad debt plus reversing ₹135 L DTA cuts PAT from ₹870 L to ₹131 L! DIFL promised to meet in May—surely we can just move ₹200 L current maturities and keep DTA?',
        },
      ],
      prompt: 'What statutory audit determination must Deshmukh & Associates enforce?',
      options: [
        {
          id: 'opt-a',
          text: 'Enforce −₹604L PBT (→₹196L, CWIP ₹1,502L), −₹135L DTA (PAT ₹131L), ₹1,000L Current DIFL, ₹200L FD reclass, notes, & SA 705 if refused.',
        },
        {
          id: 'opt-b',
          text: 'Reclassify only ₹200.00 L current debt maturities and write off ₹100.00 L (20%) of the NCLT debtor pending May 2026 lender restructuring talks.',
        },
        {
          id: 'opt-c',
          text: 'Retain the ₹135.00 L DTA under AS 22 / Ind AS 12 based on management’s 85% uncontracted export projection, and omit the ₹200.00 L GST contingent note.',
        },
        {
          id: 'opt-d',
          text: 'Capitalize ₹48L CC interest permanently into CWIP to offset bad debts.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3p2-ex-02', 's3p2-ex-03', 's3p2-ex-04', 's3p2-ex-05'],
      weight: 1.5,
      standardReference: 'Schedule III, AS 22 / Ind AS 12, Ind AS 1, SA 540 & SA 705',
      debriefExplanation:
        'A post-31-March lender meeting never restores Non-Current classification when Clause 14.3 was breached on 31 March; 0% NCLT liquidator notice requires full ₹500 L write-off (`SA 540`); 4-year tax losses require full `₹135 L` DTA reversal; and all remaining items far exceed `₹40.00 L` OM (`SA 705` if unadjusted).',
      hints: {
        level1: 'Verify whether May 2026 talks cure a 31 March covenant default, and check whether ₹604 L PBT + ₹135 L DTA impact is material against ₹40 L OM.',
        level2: 'Every one of the 10 adjustments/disclosures must be enforced (`Adjusted PBT ₹196 L`, `Adjusted PAT ₹131 L`, `Current DIFL ₹1,000 L`).',
        level3: 'Mandate full entries & Schedule III reclassifications + notes, and modify u/s SA 705 if management declines.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Audit all 5 substantive work-paper packs across EX-01..EX-05 and document Condition/Criteria/Effect working papers.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 's3p2-smp-01',
        referenceCode: 'GL 1010 / 5350',
        area: 'Depreciation & Fixed Asset Block',
        description: 'Plant, Forging Hammers & SLM Depreciation (`₹1,450 L` / `₹140 L`)',
        recordedAmountLabel: '₹1,450.00 L Verified',
        vouchingResult:
          'VERIFIED COMPLIANT: Schedule II SLM rates and gross block additions tallied to invoices with zero exceptions.',
        linkedExhibitId: 's3p2-ex-01',
        hasException: false,
      },
      {
        id: 's3p2-smp-02',
        referenceCode: 'MSME + CWIP + NCLT',
        area: 'Ageing Schedules Vouching (`EX-02`)',
        description: 'Overdue MSME (`₹50 L`), CWIP Ageing (`₹1,500 L`) & NCLT Debtor (`₹500 L`)',
        recordedAmountLabel: '₹506.00 L P&L + CWIP Note',
        vouchingResult:
          'EXCEPTION: Accrue `₹6.00 L` MSME Sec. 22 compound interest, provide `₹500.00 L` (`100%`) for NCLT liquidated Vindhya Auto (`EX-05`), and publish Amended Schedule III CWIP table showing `₹350.00 L` (`2–3 yrs`) suspended.',
        linkedExhibitId: 's3p2-ex-02',
        hasException: true,
      },
      {
        id: 's3p2-smp-03',
        referenceCode: 'FDR-7741 + PO-BHD + BOE-312',
        area: 'FDs, Revenue Advance & Forex (`EX-04`)',
        description: '9-mo FD (`₹200 L`), Advance (`₹100 L`) & German Press Forex (`₹50 L`)',
        recordedAmountLabel: '−₹50 L Net PBT + ₹200 L Reclass',
        vouchingResult:
          'EXCEPTION: Shift `₹200.00 L` 9-mo FD out of Cash & Equivalents; reverse `₹100.00 L` premature sales to Advance from Customers; reclassify `₹50.00 L` AS 11 ¶46A forex loss from Other Expenses to CWIP (`asset not ready`).',
        linkedExhibitId: 's3p2-ex-04',
        hasException: true,
      },
      {
        id: 's3p2-smp-04',
        referenceCode: 'CC-109 + GST-419 + ITR-6',
        area: 'WC Interest, GST Note & DTA (`EX-03/05`)',
        description: 'WC Interest (`₹48 L`), GST Demand (`₹200 L`) & DTA (`₹135 L`)',
        recordedAmountLabel: '−₹48 L PBT / −₹135 L PAT',
        vouchingResult:
          'EXCEPTION: Expense `₹48.00 L` Cash Credit interest (`CWIP -> Finance Costs`, net CWIP = `1,500 − 48 + 50 = ₹1,502 L`); disclose `₹200.00 L` GST contingent liability; reverse `₹135.00 L` unsubstantiated DTA (`4` loss years).',
        linkedExhibitId: 's3p2-ex-05',
        hasException: true,
      },
      {
        id: 's3p2-smp-05',
        referenceCode: 'DIFL-TL-2024 + Cl. 14.3',
        area: 'Term Loan Covenant & Debt Classification',
        description: 'DIFL Term Loan (`₹1,000.00 L` Non-Current) vs. `EX-03` & `EX-05`',
        recordedAmountLabel: '₹1,000.00 L LT Recorded',
        vouchingResult:
          'EXCEPTION (COVENANT ACCELERATION): DSCR `0.94x < 1.25x` (`EX-05`) triggered Clause 14.3 (`EX-03`) with zero waiver by 31 Mar — entire `₹1,000.00 L` shifts from Long-Term to Short-Term Borrowings (Current Liabilities).',
        linkedExhibitId: 's3p2-ex-03',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 's3p2-fnd-01',
        title: 'Finding 1 — Pre-Tax Adjustments (`−₹604 L`), DTA Reversal (`−₹135 L`), FDs & Notes',
        prompt:
          'Document Condition, Criteria, and Financial Effect across Debtors, Revenue Advance, WC Interest, MSME Interest, Forex on CWIP, FDs, GST Contingent Note, CWIP Ageing, and DTA.',
        conditionPlaceholder: 'Summarize exceptions from EX-02, EX-04 & EX-05 (`₹500 L`, `₹100 L`, `₹48 L`, `₹6 L`, `₹50 L`, `₹135 L`, `₹200 L` FD/GST)...',
        criteriaPlaceholder: 'Cite SA 540, Ind AS 115/AS 9, AS 16, MSMED Sec. 22, AS 11 ¶46A, AS 3, AS 29 & AS 22 / Ind AS 12...',
        effectPlaceholder: 'Quantify PBT (`₹800 -> ₹196 L`), PAT (`₹870 -> ₹131 L`), Net CWIP (`₹1,502 L`) & Cash (`₹80 L`)...',
        modelCondition:
          'Omitted ₹500 L NCLT debtor provision & ₹6 L MSME interest; booked ₹100 L unshipped advance as revenue; capitalized ₹48 L CC interest; expensed ₹50 L eligible AS 11 ¶46A forex; recognized ₹135 L DTA on 4 loss years; left 9-mo FD (₹200 L) in Cash & omitted ₹200 L GST contingent liability & ₹350 L suspended CWIP ageing.',
        modelCriteria:
          'Violates SA 540, MSMED Sec. 22, Ind AS 115/AS 9, AS 16/Ind AS 23, AS 11 ¶46A/AS 16 ¶4(e), AS 22/Ind AS 12, AS 3/Ind AS 7, AS 29/Ind AS 37, and Amended Schedule III.',
        modelEffect:
          'Lowers PBT by ₹604.00 L (`₹800 L -> ₹196 L`), reverses ₹135.00 L DTA (`PAT ₹870 L -> ₹131 L`), adjusts Net CWIP to ₹1,502.00 L & Cash to ₹80.00 L, and mandates MSME/CWIP/GST notes.',
      },
      {
        id: 's3p2-fnd-02',
        title: 'Finding 2 — DIFL Term Loan (`₹1,000 L`) Covenant Cross-Check (`EX-03` & `EX-05`)',
        prompt:
          'Link EX-03 (`DIFL-TL-2024` Clause 14.3) and EX-05 (`DIFL/REC/2026-88` dated 30 Mar 2026) to document the Borrowings Condition, Criteria, and Balance Sheet Effect.',
        conditionPlaceholder: 'Contrast ₹200 L original maturity against DSCR 0.94x (< 1.25x Clause 14.3) & 30 Mar waiver refusal...',
        criteriaPlaceholder: 'Cite Schedule III & Ind AS 1 Current/Non-Current classification rule on year-end covenant breaches...',
        effectPlaceholder: 'Quantify full `₹1,000.00 L` shift from Non-Current Long-Term Borrowings to Current Short-Term Borrowings...',
        modelCondition:
          'GL 2210 reports ₹1,000.00 L DIFL loan 100% under Non-Current Borrowings. Although original amortization puts ₹200 L due in FY27, EX-05 confirms audited DSCR = 0.94x (< 1.25x Clause 14.3 floor in EX-03) and DIFL formally refused a waiver on 30 March 2026.',
        modelCriteria:
          'Under Schedule III & Ind AS 1, where a year-end covenant default renders long-term debt payable on demand without an unconditional 12-month waiver obtained on or before 31 March, the entire liability is Current.',
        modelEffect:
          'Reclassifies the full ₹1,000.00 Lakhs (`₹200 L` current maturities + `₹800 L` accelerated non-current debt) out of Non-Current Borrowings into Short-Term Borrowings (`Current Liabilities`).',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 's3p2-wq-01',
      title: 'Adjusting Journal Entries & Schedule III Part 2 Notes (Konkan Precision Forgings Ltd.)',
      prompt:
        'Prepare the Working Paper Adjusting Journal Entries and Schedule III Disclosure Notes for Konkan Precision Forgings Ltd. as at 31 March 2026: (1) Draft balanced P&L and Tax Journal Entries for NCLT Debtors (`₹500 L`), Customer Advance (`₹100 L`), WC Interest (`₹48 L`), MSME Interest (`₹6 L`), Imported Press Forex (`₹50 L`), and DTA Reversal (`₹135 L`) — showing the bridge from Draft PBT (`₹800.00 L`) to Adjusted PBT (`₹196.00 L`), Draft PAT (`₹870.00 L`) to Adjusted PAT (`₹131.00 L`), and Net CWIP (`₹1,502.00 L`); (2) Draft the Balance Sheet Reclassifications for DIFL Debt (`₹1,000.00 L` -> Current Liabilities citing Clause 14.3 & 30 Mar notice) and 9-month FD (`₹200.00 L`); and (3) Draft mandatory Notes for MSME Sec. 22, CWIP Ageing (`₹350 L` suspended), and ₹200 L GST Contingent Liability.',
      guidanceNote:
        'Keep pre-tax PBT adjustments (`−₹604.00 L`) separate from below-PBT DTA reversal (`−₹135.00 L`), include exact Dr/Cr entries, and mark statutory limits/clauses ``.',
      recommendedWords: '320–450 words',
      modelAnswer: [
        'AUDIT ADJUSTING JOURNAL ENTRIES & SCHEDULE III PART 2 NOTES — KONKAN PRECISION FORGINGS LTD. (FY 2025–26)',
        '1. Pre-Tax P&L Adjusting Entries (Net PBT Impact = −₹604.00 L; Draft PBT ₹800.00 L -> Adjusted PBT ₹196.00 L):',
        '• AJE-1 (NCLT Liquidation Debtor — SA 540 / Ind AS 109 / AS 4): Dr. Impairment / Provision for Doubtful Debts ₹500.00 L / Cr. Allowance for Trade Receivables ₹500.00 L (Vindhya Auto liquidator confirms 0% recovery).',
        '• AJE-2 (Customer Advance — Ind AS 115 / AS 9): Dr. Revenue from Operations ₹100.00 L / Cr. Advance from Customers (Other Current Liabilities) ₹100.00 L (Bharat Heavy Drives PO #BHD-902 due May 2026).',
        '• AJE-3 (Working Capital Interest — AS 16 / Ind AS 23): Dr. Finance Costs ₹48.00 L / Cr. Capital Work-in-Progress ₹48.00 L (CC interest cannot be capitalized).',
        '• AJE-4 (MSME Delayed Interest — MSMED Act Sec. 22): Dr. Finance Costs ₹6.00 L / Cr. Trade Payables — MSME Interest Accrued ₹6.00 L (>45-day cap breached; ₹3.80 L + ₹2.20 L).',
        '• AJE-5 (Forex on Imported Press — AS 11 ¶46A / AS 16 ¶4(e)): Dr. CWIP (German Press Under Installation) ₹50.00 L / Cr. Foreign Exchange Loss (Other Expenses) ₹50.00 L (+₹50.00 L PBT impact; Adjusted CWIP = 1,500 − 48 + 50 = ₹1,502.00 L).',
        '2. Deferred Tax Reversal Below PBT (Draft PAT ₹870.00 L -> Adjusted PAT ₹131.00 L):',
        '• AJE-6 (AS 22 Virtual Certainty / Ind AS 12): Dr. Deferred Tax Expense ₹135.00 L / Cr. Deferred Tax Asset ₹135.00 L (4 consecutive loss years & zero firm orders fail certainty test). Adjusted PAT = ₹196.00 L − ₹65.00 L Current Tax = ₹131.00 L.',
        '3. Balance Sheet Reclassification Entries:',
        '• RJE-1 (DIFL Loan Covenant Breach — Schedule III & Ind AS 1): Dr. Long-Term Borrowings ₹1,000.00 L / Cr. Short-Term Borrowings (Current) ₹1,000.00 L (₹200 L FY27 schedule + ₹800 L accelerated as DSCR 0.94x < 1.25x Clause 14.3 with waiver refused on 30 March).',
        '• RJE-2 (AS 3 / Ind AS 7): Dr. Bank Balances Other than Cash & Cash Equivalents ₹200.00 L / Cr. Cash & Cash Equivalents ₹200.00 L (9-month FD > 3m original maturity; Cash = ₹80.00 L).',
        '4. Mandatory Schedule III Disclosure Notes:',
        '(a) MSME Sec. 22 schedule (`₹50 L` overdue principal + `₹6 L` interest); (b) Amended Schedule III CWIP Ageing (`₹1,152 L` Phase A in progress net + `₹350 L` Pickling Line Temporarily Suspended `2–3 yrs` with overrun plan); (c) Contingent Liability Note u/s AS 29 / Ind AS 37 for `₹200.00 L` CESTAT GST appeal (`40%` possible). Issue SA 705 qualification if unadjusted.',
      ],
      keyTerms: [
        { term: '196.00', aliases: ['604.00', '196', '604'] },
        { term: '131.00', aliases: ['135.00', '131', 'DTA'] },
        { term: '1,000.00', aliases: ['1000', '14.3', 'DSCR', '0.94'] },
        { term: '1,502.00', aliases: ['1502', '48.00', '50.00'] },
        { term: '200.00', aliases: ['500.00', '350.00', 'MSMED', 'SA 705'] },
      ],
      rubric: [
        {
          id: 's3p2-r1',
          criterion: 'Balanced Pre-Tax Adjusting Entries & PBT / CWIP Bridges (`−₹604 L` -> PBT `₹196 L`; CWIP `₹1,502 L`)',
          detail:
            'Presents Dr/Cr entries for ₹500 L NCLT debtor, ₹100 L advance, ₹48 L WC interest, ₹6 L MSME interest, and +₹50 L AS 11 ¶46A forex.',
          maxPoints: 8,
        },
        {
          id: 's3p2-r2',
          criterion: 'Full Current Reclassification of `₹1,000.00 L` DIFL Debt (Clause 14.3 & 30 March Notice)',
          detail:
            'Explains why DSCR `0.94x < 1.25x` + zero 31 March waiver moves both `₹200 L` scheduled and `₹800 L` long-term debt to Short-Term Borrowings.',
          maxPoints: 6,
        },
        {
          id: 's3p2-r3',
          criterion: 'Below-PBT DTA Reversal (`−₹135 L` -> PAT `₹131 L`) & `₹200 L` FD Reclassification',
          detail:
            'Reverses ₹135 L DTA without mixing it into PBT (`PAT ₹131 L`) and moves 9-month FD out of Cash & Equivalents (`₹80 L` net cash).',
          maxPoints: 6,
        },
        {
          id: 's3p2-r4',
          criterion: 'Mandatory Schedule III Notes (`MSME Sec. 22`, `CWIP ₹350 L`, `GST ₹200 L`) & `SA 705`',
          detail:
            'Covers MSME principal/interest disclosure, CWIP suspended ageing, `₹200 L` GST contingent note, and SA 705 modification if refused.',
          maxPoints: 5,
        },
      ],
      hints: {
        level1:
          'Split your memo into: (1) Pre-tax entries (`PBT ₹800 -> ₹196 L`; `CWIP ₹1,502 L`), (2) Below-PBT DTA (`PAT ₹870 -> ₹131 L`), (3) Balance Sheet reclassifications (`₹1,000 L` Debt, `₹200 L` FD), and (4) MSME/CWIP/GST Notes.',
        level2:
          'Verify math: `−500 − 100 − 48 − 6 + 50 = −₹604.00 L` PBT; `196 − 65 = ₹131.00 L` PAT; `1,500 − 48 + 50 = ₹1,502.00 L` CWIP.',
        level3:
          'Cite all exact amounts (`₹500 L`, `₹100 L`, `₹48 L`, `₹6 L`, `₹50 L`, `₹135 L`, `₹1,000 L` Current Debt via Clause 14.3, `₹200 L` FD, `₹200 L` GST, `₹350 L` suspended CWIP) and SA 705.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 's3p2-iss-01',
      title: 'Pre-Tax Adjustments (`−₹604.00 L` -> PBT `₹196.00 L`) & DTA Reversal (`PAT ₹131.00 L`)',
      summary:
        'Provided `₹500.00 L` on NCLT liquidated Vindhya Auto (`EX-05`), reversed `₹100.00 L` unshipped customer advance (`EX-04`), expensed `₹48.00 L` WC interest (`EX-03`), accrued `₹6.00 L` MSME interest (`EX-02`), shifted `₹50.00 L` AS 11 ¶46A forex to CWIP (`₹1,502.00 L`), and reversed `₹135.00 L` DTA (`PAT ₹131.00 L`).',
      provingExhibitIds: ['s3p2-ex-01', 's3p2-ex-02', 's3p2-ex-03', 's3p2-ex-04', 's3p2-ex-05'],
      standardReference: 'SA 540, Ind AS 115/AS 9, AS 16, MSMED Sec. 22, AS 11 ¶46A & AS 22 / Ind AS 12',
      detectionCalculationIds: ['s3p2-calc-01', 's3p2-calc-02', 's3p2-calc-03'],
      detectionSampleIds: ['s3p2-smp-02', 's3p2-smp-03', 's3p2-smp-04'],
    },
    {
      id: 's3p2-iss-02',
      title: '9-Month FD (`₹200 L`), CWIP Ageing (`₹350 L` Suspended) & GST Contingent Note (`₹200 L`)',
      summary:
        'Reclassified `₹200.00 L` 9-month FD (`FDR-WIB-7741`) from Cash & Equivalents to Other Bank Balances (`Cash = ₹80.00 L`), added Amended Schedule III CWIP ageing showing `₹350.00 L` Pickling Line suspended (`2–3 yrs`), and disclosed `₹200.00 L` CESTAT GST demand (`40%` possible).',
      provingExhibitIds: ['s3p2-ex-02', 's3p2-ex-04', 's3p2-ex-05'],
      standardReference: 'Amended Schedule III, AS 3 / Ind AS 7 & AS 29 / Ind AS 37',
      detectionDecisionIds: ['s3p2-dec-01', 's3p2-dec-03'],
    },
    {
      id: 's3p2-iss-03',
      title: 'Loan Covenant Acceleration Moving Entire `₹1,000.00 L` DIFL Debt to Current Liabilities',
      summary:
        'Paired `EX-03` (`DIFL-TL-2024` Clause 14.3 requiring `1.25x` DSCR or demand acceleration) with `EX-05` (`0.94x` audited DSCR and 30 March waiver refusal `DIFL/REC/2026-88`), reclassifying ALL `₹1,000.00 L` (`₹200 L` FY27 + `₹800 L` long-term) to Short-Term Borrowings.',
      provingExhibitIds: ['s3p2-ex-01', 's3p2-ex-03', 's3p2-ex-05'],
      standardReference: 'Schedule III & Ind AS 1 (Covenant Breach Classification)',
      detectionCalculationIds: ['s3p2-calc-04'],
      detectionDecisionIds: ['s3p2-dec-02'],
      detectionRequiredExhibitIds: ['s3p2-ex-03', 's3p2-ex-05'],
      detectionSampleIds: ['s3p2-smp-05'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3p2-fu-01',
      question:
        'Why did the DIFL Term Loan Current Liability adjustment increase from ₹200.00 L (per the amortization table) to ₹1,000.00 L after examining EX-03 and EX-05 together?',
      standardReference: 'Schedule III & Ind AS 1 (Current vs. Non-Current Covenant Breaches)',
      suggestedAnswer:
        'Amortization schedules assume covenant compliance. Reading `EX-03` Clause 14.3 revealed a `1.25x` year-end DSCR covenant causing immediate acceleration unless waived on or before 31 March; `EX-05` proved audited DSCR dropped to `0.94x` and DIFL formally declined a waiver on 30 March 2026. Because Konkan lacked an unconditional right to defer repayment beyond 12 months at 31 March, all `₹1,000.00 L` became Current Liabilities.',
    },
    {
      id: 's3p2-fu-02',
      question:
        'Why does reversing the ₹135.00 L Deferred Tax Asset change PAT (`₹870.00 L -> ₹131.00 L`) rather than Profit Before Tax (`₹800.00 L -> ₹196.00 L`)?',
      standardReference: 'Schedule III Part II (Statement of P&L) & AS 22 / Ind AS 12',
      suggestedAnswer:
        'Deferred Tax Expense / Credit is a component of Tax Expense presented below Profit Before Tax on the Statement of Profit & Loss. Thus, the pre-tax errors (`−₹500 L` NCLT debtor, `−₹100 L` advance, `−₹48 L` WC interest, `−₹6 L` MSME interest, `+₹50 L` AS 11 ¶46A forex = `−₹604.00 L`) reduce PBT from `₹800.00 L` to `₹196.00 L`, while reversing the `₹135.00 L` DTA removes the tax credit below PBT, reducing PAT (`196 − 65 Current Tax = ₹131.00 L`).',
    },
    {
      id: 's3p2-fu-03',
      question:
        'Compare the accounting treatment of the `₹48.00 L` Working Capital Cash Credit interest (`EX-03`) against the `₹50.00 L` forex loss on the uncommissioned German Hydraulic Press (`EX-04`).',
      standardReference: 'AS 16 / Ind AS 23 (Borrowing Costs) & AS 11 ¶46A / AS 16 ¶4(e)',
      suggestedAnswer:
        'Under AS 16 / Ind AS 23, only borrowing costs directly attributable to a Qualifying Asset may be capitalized—working capital Cash Credit (`₹48.00 L`) funds routine inventory/debtors and must be expensed to Finance Costs (`CWIP −₹48 L`). Conversely, because the German Press was not ready for intended use on 31 March and Konkan applies AS 11 ¶46A / AS 16 ¶4(e) (``), the `₹50.00 L` eligible capital forex loss shifts out of Other Expenses into CWIP (`Net CWIP = 1,500 − 48 + 50 = ₹1,502.00 L`).',
    },
  ],
};
