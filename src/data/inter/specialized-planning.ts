import type { InterCaseDefinition } from './types';

export const SPECIALIZED_PLANNING_EXTENSION: InterCaseDefinition = {
  id: 'audit-desk-planning-ext',
  clientId: 'planning-desk',
  mode: 'inter',
  caseCode: 'INT-PLAN-01',
  title: 'SA 315 + SA 320 — Audit Planning Desk: Kaveri Spinning & Weaves Ltd.',
  subtitle:
    'Adjusted Trial Balance, Analytical Ratio Pack, Process Walkthroughs, Materiality & Planning Memorandum',
  auditType: 'CA Intermediate · Audit Risk, Materiality & Strategy File (SA 300 / 315 / 320)',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 4,
    testing: 12,
    confrontation: 3,
    'written-report': 8,
    debrief: 4,
  },
  interSupport: {
    conceptRefresher: {
      title:
        'Audit Planning Refresher — SA 300 Strategy, SA 315 Risks/Controls, SA 320 Materiality & SA 520 Ratios',
      penaltyPoints: 3,
      summary:
        'CA Intermediate Paper 5 synthesis for connecting analytical ratio anomalies, internal control walkthroughs, benchmark selection under SA 320, and risk-responsive hour budgeting.',
      keyPoints: [
        'SA 320 Benchmark & Continuing Operations: For a profit-oriented entity, Profit Before Tax (PBT) from continuing operations is the primary materiality benchmark. Adjust out distorting non-recurring or non-operating transactions where appropriate before applying a judgement percentage, and set lower Performance Materiality to limit aggregation risk plus Specific Materiality for sensitive/user-focused balances.',
        'SA 315 Positive Controls vs. Control Deficiencies: Properly calibrated automated controls mitigate risk and are positive control indicators—never classify them as risks. Focus significant-risk responses on segregation-of-duties failures and management overrides exposed during walkthroughs.',
        'SA 520 Analytical Planning Ratios: Rising debtor days or inventory days growing faster than sales signal revenue cut-off, credit-override, or obsolescence risks requiring expanded substantive testing.',
        'SA 300 & SA 220 Resource Allocation: Audit hours must respond to assessed RMM and lower performance materiality thresholds—never cut budgeted testing hours solely for partner fee pressure.',
      ],
      references: [
        'SA 300 — Planning an Audit of Financial Statements',
        'SA 315 — Identifying and Assessing the Risks of Material Misstatement',
        'SA 320 — Materiality in Planning and Performing an Audit',
        'SA 520 — Analytical Procedures (Risk Assessment)',
        'SA 220 — Quality Control & Resource Allocation · SA 570 — Going Concern (Separate MURGC Section)',
      ],
    },
    hintLevelPenalties: [1, 1, 2],
    stageHints: {
      'exhibit-room': {
        level1:
          'Inspect EX-01 (Adjusted TB) together with EX-02 (Other Income GL-4900 & Board Minute) and EX-03 (Multi-Year Ratio Pack) before setting materiality.',
        level2:
          'Trace Order-to-Cash (EX-04) and Procure-to-Pay / Stock (EX-05) walkthroughs to separate true control gaps from properly working controls.',
        level3:
          'Flag EX-01 through EX-05 as relevant planning evidence; EX-06 (Fire Extinguisher log) and EX-07 (Guest House petty cash) are clean distractors.',
      },
      'risk-materiality': {
        level1:
          'Review Adjusted TB lines in EX-01 alongside EX-02 (GL-4900 details) and EX-03 (3-year margin trend) before locking your benchmark.',
        level2:
          'Adjusted Reported PBT (₹1,200.00 L) minus ₹360.00 L land sale gain and ₹40.00 L fire insurance claim = ₹800.00 L continuing PBT; 5% = ₹40.00 L.',
        level3:
          'Performance Materiality at 75% of ₹40.00 L = ₹30.00 L. In EX-04/EX-05, separate Karthik’s credit override SoD breach from the calibrated bale sensors.',
      },
      testing: {
        level1:
          'Compute FY 2025–26 Debtor Days from EX-01 (1,620 / 18,000 × 365) and the percentage hour trim between 400 hrs and 300 hrs.',
        level2:
          'Debtor Days = 32.85 days; Hour reduction = (400 − 300) / 400 = 25.00%. Vouch all 6 walkthrough and ratio sample items.',
        level3:
          'Record Condition, Criteria, and Effect across PBT benchmark adjustment, Order-to-Cash SoD override, and resource budget sufficiency.',
      },
      confrontation: {
        level1:
          'Address CFO Ananya Rao’s Board focus on Legal Provisions using SA 320 Specific Materiality, and defend the 400-hour strategy against arbitrary cuts.',
        level2:
          'Set Specific Materiality (e.g., ₹25.00 L) below overall/performance materiality for the ₹120.00 L legal provision, and explain why lower performance materiality demands full 400 hours.',
        level3:
          'Reject Partner Ravi’s 300-hour cap and cite SA 300 / SA 220 + specific debtor/inventory/SoD risk drivers.',
      },
      'written-report': {
        level1:
          'Draft a structured Audit Planning Memorandum addressed to Partner Engagement Partner Ravi Sharma and EQCR Engagement Partner Meera Deshmukh.',
        level2:
          'Cover (1) Adjusted TB & Ratio Anomalies (Debtor Days 32.85, Inventory Days 68.84); (2) Control Walkthroughs (Karthik SoD override, 3-way bypass, positive bale sensor); (3) SA 320 Materiality (₹800.00 L base → ₹40.00 L OM, ₹30.00 L PM, ₹25.00 L Legal Specific); and (4) 400-hr Strategy Rejecting 300-hr Cut.',
        level3:
          'Verify all numbers reconcile cleanly and note that any potential going concern uncertainty belongs in a separate MURGC section under SA 570.',
      },
    },
  },
  briefing: {
    clientName: 'Kaveri Spinning & Weaves Ltd.',
    entityProfile:
      'Listed cotton & dyed-yarn textile manufacturer · Audit Planning File (FY 2025–26)',
    roleTitle: 'Audit Senior — Risk Assessment, Materiality & Audit Strategy Lead',
    reportingPeriod: 'Financial Year 2025–26 (Planning Phase · Pre-Year-End Fieldwork)',
    applicableStandards: [
      'SA 300 — Planning an Audit of Financial Statements',
      'SA 315 — Identifying and Assessing the Risks of Material Misstatement',
      'SA 320 — Materiality in Planning and Performing an Audit',
      'SA 520 — Analytical Procedures',
      'SA 220 — Quality Control & Resource Allocation · SA 570 — Going Concern',
    ],
    background: [
      'While the introductory desk introduced preliminary summary totals (₹18,000.00 L Revenue, ₹1,200.00 L PBT, ₹9,500.00 L Assets, ₹2,800.00 L Equity) and a 400-hour plan, full Phase 2 planning requires inspecting the Adjusted Trial Balance, General Ledger detail notes, multi-year analytical ratio pack, and Order-to-Cash / Procure-to-Pay process walkthroughs.',
      'CFO Ananya Rao has highlighted the Board’s sensitivity around pending legal claims (₹120.00 L provision), while Engagement Partner Engagement Partner Ravi Sharma has asked whether audit hours can be trimmed from 400 hours to 300 hours to improve engagement recovery.',
      'Your planning pack includes 7 documents (EX-01 through EX-07) — verify every schedule, reconcile ratios, evaluate controls, establish SA 320 materiality thresholds, and issue the final Audit Planning Memorandum.',
    ],
    objectives: [
      'Inspect all 7 planning documents (Adjusted TB, GL Note, Multi-Year Ratio Pack, two Process Walkthroughs, and routine mill safety/admin logs).',
      'Reconcile Trial Balance adjustments, analytical ratios (Debtor Days, Inventory Days, Leverage), and the 400-hour resource allocation schedule.',
      'Distinguish genuine control deficiencies exposed by walkthroughs from positive automated controls.',
      'Finalise SA 320 Materiality thresholds, respond to CFO and Partner challenges, and draft a complete Audit Planning Memorandum.',
    ],
    financialSnapshot: [
      {
        label: 'Adjusted Revenue (FY 25–26)',
        value: '₹18,000.00 L',
        sublabel: 'Prior FY: ₹16,800.00 L',
      },
      {
        label: 'Adjusted TB Reported PBT',
        value: '₹1,200.00 L',
        sublabel: 'Prelim ₹1,240L − ₹40L cut-off',
      },
      {
        label: 'Total Assets / Equity',
        value: '₹9,500L / ₹2,800L',
        sublabel: 'Debt: ₹5,130.00 L',
      },
      {
        label: 'Strategy Hour Plan',
        value: '400 Hours',
        sublabel: 'Partner proposes 300 hrs',
      },
    ],
    partnerMemo:
      'From: Engagement Partner Ravi Sharma (Engagement Partner) — Review the complete Adjusted Trial Balance, GL breakdowns, analytical ratio pack, and walkthrough memos before locking our SA 320 materiality levels and final 400-hour audit plan. Tell me plainly if we can live with 300 hours or why the evidence forces the full 400-hour allocation.',
  },
  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Preliminary & Adjusted Trial Balance Summary (FY 2025–26)',
      category: 'Adjusted Trial Balance',
      date: '2026-03-31',
      isKeyEvidence: true,
      summary:
        'Full Profit & Loss and Balance Sheet Trial Balance showing preliminary figures, March cut-off adjustments (−₹40.00 L accrual), and Adjusted Reported PBT of ₹1,200.00 L.',
      evidenceRationale:
        'Primary quantitative exhibit: Establishes reconciled Revenues (₹18,000.00 L), Other Income GL-4900 (₹480.00 L), Adjusted Expenses (₹17,280.00 L), Adjusted PBT (₹1,200.00 L), Trade Receivables (₹1,620.00 L), Inventories (₹2,150.00 L), Total Assets (₹9,500.00 L), and Equity (₹2,800.00 L).',
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Reconciled Preliminary & Adjusted Trial Balance',
      columns: [
        { key: 'code', label: 'GL Code', type: 'text' },
        { key: 'head', label: 'Account Head / Statement Line', type: 'text' },
        { key: 'prelimL', label: 'Prelim (₹ L)', type: 'number', align: 'right' },
        { key: 'adjL', label: 'Cut-Off Adj (₹ L)', type: 'number', align: 'right' },
        { key: 'finalL', label: 'Adjusted TB (₹ L)', type: 'number', align: 'right' },
      ],
      rows: [
        {
          code: 'GL-4000',
          head: 'Revenue from Operations (Yarn & Fabric Sales)',
          prelimL: 18000.0,
          adjL: 0.0,
          finalL: 18000.0,
        },
        {
          code: 'GL-4900',
          head: 'Other Income (See GL Note EX-02)',
          prelimL: 480.0,
          adjL: 0.0,
          finalL: 480.0,
        },
        {
          code: 'GL-5100',
          head: 'Raw Cotton & Yarn Consumed',
          prelimL: 11400.0,
          adjL: 0.0,
          finalL: 11400.0,
        },
        {
          code: 'GL-5200',
          head: 'Employee Benefit Expenses',
          prelimL: 2160.0,
          adjL: 0.0,
          finalL: 2160.0,
        },
        {
          code: 'GL-5300',
          head: 'Power, Freight & Mill Overheads (Mar Accrual +₹40.00L)',
          prelimL: 2000.0,
          adjL: 40.0,
          finalL: 2040.0,
        },
        {
          code: 'GL-5400',
          head: 'Depreciation & Amortisation',
          prelimL: 620.0,
          adjL: 0.0,
          finalL: 620.0,
        },
        {
          code: 'GL-5500',
          head: 'Finance Costs',
          prelimL: 740.0,
          adjL: 0.0,
          finalL: 740.0,
        },
        {
          code: 'GL-5600',
          head: 'Other Selling & Administrative Expenses',
          prelimL: 320.0,
          adjL: 0.0,
          finalL: 320.0,
        },
        {
          code: 'PBT-NET',
          head: 'Profit Before Tax (Revenue + Other Inc − Total Expenses ₹17,280L)',
          prelimL: 1240.0,
          adjL: -40.0,
          finalL: 1200.0,
        },
        {
          code: 'BS-NCA',
          head: 'Non-Current Assets (PPE ₹4,850L + CWIP ₹350L + Other ₹200L)',
          prelimL: 5400.0,
          adjL: 0.0,
          finalL: 5400.0,
        },
        {
          code: 'BS-INV',
          head: 'Inventories (Cotton, WIP & Finished Yarn)',
          prelimL: 2150.0,
          adjL: 0.0,
          finalL: 2150.0,
        },
        {
          code: 'BS-AR',
          head: 'Trade Receivables (Debtors)',
          prelimL: 1620.0,
          adjL: 0.0,
          finalL: 1620.0,
        },
        {
          code: 'BS-CSH',
          head: 'Cash & Bank Balances',
          prelimL: 330.0,
          adjL: 0.0,
          finalL: 330.0,
        },
        {
          code: 'BS-TOT',
          head: 'TOTAL ASSETS (Non-Current ₹5,400L + Current ₹4,100L)',
          prelimL: 9500.0,
          adjL: 0.0,
          finalL: 9500.0,
        },
        {
          code: 'BS-EQ',
          head: 'Total Equity (Share Capital ₹1,000L + Reserves ₹1,800L)',
          prelimL: 2800.0,
          adjL: 0.0,
          finalL: 2800.0,
        },
        {
          code: 'BS-LTD',
          head: 'Non-Current Borrowings (Term Loans)',
          prelimL: 3450.0,
          adjL: 0.0,
          finalL: 3450.0,
        },
        {
          code: 'BS-CL',
          head: 'Current Liabilities (CC ₹1,680L + Payables ₹1,290L + Prov ₹280L incl ₹40L)',
          prelimL: 3210.0,
          adjL: 40.0,
          finalL: 3250.0,
        },
      ],
      footnote:
        'Adjusted Balance Sheet Assets (₹9,500.00L) = Equity (₹2,800.00L) + Term Loans (₹3,450.00L) + Current Liabilities (₹3,250.00L). Legal provision included inside ₹280.00L provisions = ₹120.00L.',
    },
    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'GL-4900 Other Income Sub-Ledger & Board Disposal Minute Extract',
      category: 'General Ledger Note & Board Minutes',
      date: '2026-03-22',
      isKeyEvidence: true,
      summary:
        'Itemised composition of the ₹480.00 Lakhs credit in GL-4900 Other Income supported by Coimbatore Board property disposal and insurance claim resolutions.',
      evidenceRationale:
        'Essential corroborating exhibit (paired with EX-01 & EX-03): Reveals that ₹400.00 Lakhs of Adjusted PBT (₹360.00 L surplus land sale + ₹40.00 L one-time boiler fire claim) is non-recurring/exceptional, reducing normalised continuing PBT from ₹1,200.00 L to ₹800.00 L.',
      kind: 'document',
      issuer: 'Corporate Secretarial & Chief Accountant Office, Coimbatore',
      referenceNo: 'KSW/GL4900/BM/2026-03',
      sections: [
        {
          heading: '1. Itemised Breakdown of GL-4900 Other Income (Total ₹480.00 Lakhs)',
          paragraphs: [
            '(i) Gain on Sale of Idle Land Parcel B (Sale Consideration ₹510.00 L less Book Cost ₹150.00 L; Registered Sale Deed dated 18 Feb 2026 to Metro Logistics): ₹360.00 Lakhs. Approved via Board Resolution #BM-114 as a one-time monetisation of unused non-factory land.',
            '(ii) Full & Final Boiler Flash-Fire Insurance Settlement Receipt (Relating to FY 2023–24 breakdown incident, credited 04 Jan 2026): ₹40.00 Lakhs. Classified by accounts clerk under recurring Other Income.',
            '(iii) Recurring Cotton Waste Scrap Sales & Duty Drawback Claims (Regular mill by-product income): ₹80.00 Lakhs.',
            'Reconciliation Total: ₹360.00 L + ₹40.00 L + ₹80.00 L = ₹480.00 Lakhs (agrees to EX-01 GL-4900).',
          ],
        },
        {
          heading: '2. Pending Commercial Litigation Note (CFO Brief)',
          paragraphs: [
            'Company faces a ₹120.00 Lakhs contractual dye-quality claim from Sundar Textiles. Current legal provision on the books stands at ₹120.00 Lakhs inside Current Provisions (₹280.00 L total). Board Audit Committee requested explicit audit assurance over valuation & completeness of legal disclosures.',
          ],
        },
      ],
      footerNote:
        'Verified against General Ledger extract GL-4900 and Minute Book Folios 88–91.',
    },
    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Analytical Procedures & Three-Year Ratio Pack (FY 2023–24 to FY 2025–26)',
      category: 'SA 520 Analytical Ratio Pack',
      date: '2026-04-03',
      isKeyEvidence: true,
      summary:
        'Comparative 3-year profitability, working-capital turnover, and leverage ratios computed from audited prior years and Adjusted FY 2025–26 TB (EX-01).',
      evidenceRationale:
        'Key analytical exhibit: Highlights Debtor Days jumping from 24.10 to 32.85 days, Inventory Days climbing from 52.30 to 68.84 days, Debt-to-Equity rising to 1.83×, and a sudden jump in reported PBT margin (6.67% vs 4.70%–4.82% historical norm) despite stable mill operations.',
      kind: 'table',
      unitNote: 'All FY 2025–26 ratios reconciled to EX-01 Adjusted TB (365-day year convention)',
      columns: [
        { key: 'metric', label: 'Analytical Metric / Ratio', type: 'text' },
        { key: 'fy24', label: 'FY 23–24 (Aud)', type: 'text', align: 'right' },
        { key: 'fy25', label: 'FY 24–25 (Aud)', type: 'text', align: 'right' },
        { key: 'fy26', label: 'FY 25–26 (Adj TB)', type: 'text', align: 'right' },
        { key: 'basis', label: 'FY 25–26 Formula Basis (EX-01)', type: 'text' },
      ],
      rows: [
        {
          metric: 'Revenue from Operations (₹ Lakhs)',
          fy24: '15,600.00',
          fy25: '16,800.00',
          fy26: '18,000.00',
          basis: 'YoY Growth = +7.14%',
        },
        {
          metric: 'Reported PBT (₹ Lakhs)',
          fy24: '733.20',
          fy25: '810.00',
          fy26: '1,200.00',
          basis: 'Incl. ₹480.00 L Other Income',
        },
        {
          metric: 'Reported PBT Margin (%)',
          fy24: '4.70%',
          fy25: '4.82%',
          fy26: '6.67%',
          basis: '1,200.00 / 18,000.00 × 100',
        },
        {
          metric: 'Trade Receivables / Debtor Days',
          fy24: '23.40 d',
          fy25: '24.10 d',
          fy26: '32.85 d',
          basis: '1,620.00 / 18,000.00 × 365',
        },
        {
          metric: 'Inventory Holding Days (on RM Consumed)',
          fy24: '50.80 d',
          fy25: '52.30 d',
          fy26: '68.84 d',
          basis: '2,150.00 / 11,400.00 × 365',
        },
        {
          metric: 'Total Debt-to-Equity Ratio',
          fy24: '1.48×',
          fy25: '1.54×',
          fy26: '1.83×',
          basis: '(3,450 + 1,680) / 2,800 = 5,130 / 2,800',
        },
        {
          metric: 'Current Ratio',
          fy24: '1.46×',
          fy25: '1.42×',
          fy26: '1.26×',
          basis: '4,100.00 / 3,250.00',
        },
      ],
      footnote:
        'Debtor balances expanded +46.0% YoY on +7.14% revenue growth; inventory expanded despite flat cotton prices.',
    },
    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Process Walkthrough Record #1 — Order-to-Cash & Credit Control',
      category: 'SA 315 Process Walkthrough',
      date: '2026-04-04',
      isKeyEvidence: true,
      summary:
        'End-to-end walkthrough of sales order approval, ERP invoicing, credit-limit checks, and accounts receivable reconciliation at Coimbatore HO.',
      evidenceRationale:
        'Critical SA 315 walkthrough: Exposes a severe Segregation of Duties (SoD) deficiency—Accounts Executive Karthik can both post manual credit notes up to ₹5.00 L and reconcile AR ledgers, while ERP credit blocks were manually bypassed on 14 March wholesale dispatches totaling ₹165.00 L.',
      kind: 'document',
      issuer: 'Audit Planning Team · Walkthrough with Order-to-Cash Desk',
      referenceNo: 'WP-WLK-O2C-2026',
      sections: [
        {
          heading: '1. Transaction Flow Traced (Sample Ref: INV-8841 & CN-409)',
          paragraphs: [
            'Step 1 (Sales Order & Credit Limit): Standard policy requires ERP auto-block whenever customer balance exceeds sanctioned credit limit or 45-day ageing. During walkthrough observation of March 2026 logs, 9 dispatches totaling ₹165.00 Lakhs between 26–31 March were released using CFO password override without recorded Credit Committee sign-off.',
            'Step 2 (Billing & AR Recording): Accounts Executive Karthik raises tax invoices, enters customer collection receipts into ERP, prepares monthly bank-debtor reconciliations, AND holds active ERP permission to post manual Credit Notes up to ₹5.00 Lakhs per voucher without Sales Head approval.',
          ],
        },
        {
          heading: '2. Walkthrough Conclusion on Design & Implementation',
          paragraphs: [
            'Controls over credit overrides and AR/Credit-Note segregation of duties are NOT effectively designed or implemented. Control risk over Revenue Cut-off and Debtors Existence/Valuation must be assessed at Maximum, corroborated by Debtor Days expanding from 24.10 to 32.85 days (EX-03).',
          ],
        },
      ],
      footerNote:
        'Walkthrough conducted on 04 April 2026 with Chief Accountant & Billing Lead.',
    },
    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Process Walkthrough Record #2 — Procure-to-Pay, Inventory Controls & 400-Hr Plan',
      category: 'SA 315 Walkthrough & SA 300 Budget',
      date: '2026-04-05',
      isKeyEvidence: true,
      summary:
        'Walkthrough of raw cotton receipts, Unit I automated bale sensors, Unit II dye subcontracting, and detailed 400-hour resource budget vs Partner’s 300-hour proposal.',
      evidenceRationale:
        'Key SA 315 & SA 300 exhibit: Confirms automated cotton-bale counting sensors work cleanly (positive control indicator), exposes 3-way match bypasses on Unit II subcontract bills, and reconciles the 400-hour audit strategy across risk areas (25% higher than the Partner’s 300-hour trim).',
      kind: 'table',
      unitNote: 'Part A: Walkthrough Control Observations · Part B: SA 300 Audit Hour Plan (400 Hrs vs 300 Hrs)',
      columns: [
        { key: 'area', label: 'Audit Area / Control Walkthrough', type: 'text' },
        { key: 'finding', label: 'Walkthrough Design & Control Status', type: 'text' },
        { key: 'plannedHrs', label: '400h Plan', type: 'number', align: 'right' },
        { key: 'trimHrs', label: '300h Trim', type: 'number', align: 'right' },
      ],
      rows: [
        {
          area: '1. Inventory Physical & Automated Bale Sensors (₹2,150.00L)',
          finding:
            'POSITIVE CONTROL: Unit I digital bale-counter calibrated monthly (Q4 cert clean); HOWEVER, Unit II dye-house WIP tracking & 68.84-day stock build-up require full count & NRV testing.',
          plannedHrs: 110,
          trimHrs: 70,
        },
        {
          area: '2. Revenue Cut-Off & Trade Receivables (₹18,000L / ₹1,620L)',
          finding:
            'SIGNIFICANT DEFICIENCY: Karthik SoD breach + ₹165.00L credit-limit overrides (EX-04) + 32.85 Debtor Days demand substantive confirmations & cut-off tests.',
          plannedHrs: 95,
          trimHrs: 65,
        },
        {
          area: '3. Procure-to-Pay & Dye Subcontracting (₹11,400L / ₹1,290L)',
          finding:
            'CONTROL DEFICIENCY: 3-way PO-GRN-Invoice match bypassed manually on Unit II dye-house job-work invoices >₹2.00 L.',
          plannedHrs: 65,
          trimHrs: 50,
        },
        {
          area: '4. Legal Provisions & Tax / Borrowings (₹120L / ₹5,130L Debt)',
          finding:
            'SPECIFIC MATERIALITY AREA: Sundar Textiles ₹120.00L dispute + 1.83× Debt-Equity covenant scrutiny & legal counsel confirmations.',
          plannedHrs: 50,
          trimHrs: 45,
        },
        {
          area: '5. Planning, Completion, SA 560/570 & EQCR Review',
          finding:
            'Mandatory partner/EQCR supervision and SA 230 documentation assembly.',
          plannedHrs: 80,
          trimHrs: 70,
        },
        {
          area: 'TOTAL STRATEGY HOURS',
          finding: 'Difference = 100 Hours (25.00% resource cut under Partner proposal)',
          plannedHrs: 400,
          trimHrs: 300,
        },
      ],
    },
    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Factory Fire Extinguisher Refill & Annual Mock Drill Compliance Log',
      category: 'Routine EHS Safety Record',
      date: '2026-03-16',
      isKeyEvidence: false,
      summary:
        'Annual industrial fire-safety pressure refilling certificate and Q4 worker evacuation drill attendance sheet for Spinning Units I & II.',
      evidenceRationale:
        'Irrelevant operational distractor: Clean industrial safety record with immaterial ₹0.22 Lakhs maintenance spend; does not affect planning materiality, RMM, or audit strategy hours.',
      kind: 'document',
      issuer: 'Plant Environment, Health & Safety (EHS) Officer',
      referenceNo: 'KSW/EHS/2026/19',
      sections: [
        {
          heading: 'Annual Fire Safety Refilling & Evacuation Drill',
          paragraphs: [
            'All 48 ABC dry-powder and CO2 extinguishers across Units I and II passed annual hydrostatic refilling on 15 March 2026.',
            'Vendor invoice of ₹0.22 Lakhs settled cleanly; zero safety penalty or contingent obligation pending.',
          ],
        },
      ],
      footerNote: 'Routine safety log; irrelevant to audit risk or materiality planning.',
    },
    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Coimbatore Head Office Guest House & Courier Imprest Sheet',
      category: 'Routine Administrative Imprest',
      date: '2026-03-31',
      isKeyEvidence: false,
      summary:
        'Q4 petty cash voucher log for visitor tea/refreshments and courier dispatches at the Coimbatore Head Office.',
      evidenceRationale:
        'Irrelevant administrative distractor: Total Q4 vouchers of ₹0.36 Lakhs plus ₹0.14 Lakhs cash balance reconcile cleanly to the ₹0.50 Lakh imprest float and have no planning significance.',
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Reconciled Q4 Imprest Register',
      columns: [
        { key: 'voucher', label: 'Voucher No.', type: 'text' },
        { key: 'date', label: 'Date', type: 'date' },
        { key: 'desc', label: 'Description', type: 'text' },
        { key: 'amountL', label: 'Amount (₹ L)', type: 'number', align: 'right' },
      ],
      rows: [
        {
          voucher: 'GH-301',
          date: '2026-01-12',
          desc: 'Guest House Linen Laundering & Supplies',
          amountL: 0.13,
        },
        {
          voucher: 'GH-311',
          date: '2026-02-24',
          desc: 'Courier Postage for Yarn Samples',
          amountL: 0.11,
        },
        {
          voucher: 'GH-324',
          date: '2026-03-29',
          desc: 'Boardroom Refreshments & Filter Water',
          amountL: 0.12,
        },
        {
          voucher: 'TOTAL',
          date: '2026-03-31',
          desc: 'Total Q4 Vouchers (₹0.36L + ₹0.14L Cash = ₹0.50L Float)',
          amountL: 0.36,
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-normalised-materiality',
      stage: 'risk-materiality',
      title: '1. Overall Planning Materiality at 5% of Appropriate PBT Benchmark (₹ Lakhs)',
      prompt:
        'Cross-checking EX-01, EX-02, and EX-03, adjust Reported PBT for any non-recurring/exceptional items and calculate 5% Overall Planning Materiality (in ₹ Lakhs).',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 40.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 40.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      solutionSteps:
        'Adjusted TB Reported PBT (EX-01) = ₹1,200.00 Lakhs. Strip out non-recurring one-off gains inside GL-4900 (EX-02): ₹360.00 L surplus land sale + ₹40.00 L one-time boiler fire insurance claim = ₹400.00 Lakhs. Continuing Normalised PBT = ₹1,200.00 L − ₹400.00 L = ₹800.00 Lakhs (4.44% margin, consistent with FY24 4.70% & FY25 4.82% in EX-03). Overall Planning Materiality = 5% × ₹800.00 L = ₹40.00 Lakhs.',
      hints: {
        level1: 'Inspect GL-4900 inside EX-02 to see whether all ₹1,200.00 L PBT represents recurring core operations.',
        level2: 'Subtract ₹360.00 L land sale gain and ₹40.00 L fire insurance claim from ₹1,200.00 L before multiplying by 5%.',
        level3: 'Normalised PBT = ₹800.00 Lakhs; 5% × 800 = ₹40.00 Lakhs.',
      },
    },
    {
      id: 'calc-perf-materiality',
      stage: 'risk-materiality',
      title: '2. Performance Materiality at 75% of Overall Materiality (₹ Lakhs)',
      prompt:
        'Using your Overall Planning Materiality from Question 1, compute 75% Performance Materiality (in ₹ Lakhs) under SA 320.',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 30.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 30.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02'],
      solutionSteps:
        'Performance Materiality = 75% × Overall Planning Materiality (₹40.00 Lakhs) = ₹30.00 Lakhs (providing a ₹10.00 L buffer against uncorrected and undetected misstatements).',
      hints: {
        level1: 'Multiply your Overall Planning Materiality by 0.75.',
        level2: '₹40.00 Lakhs × 75%.',
        level3: 'Performance Materiality = ₹30.00 Lakhs.',
      },
    },
    {
      id: 'calc-debtor-days',
      stage: 'testing',
      title: '3. Verify FY 2025–26 Trade Receivables Turnover / Debtor Days',
      prompt:
        'Using EX-01 Adjusted Trial Balance (Trade Receivables & Revenue) on a 365-day year basis, recompute FY 2025–26 Debtor Days.',
      formatHint: 'Enter days up to 2 decimal places (e.g., 32.85).',
      unitLabel: 'Days',
      suffix: 'days',
      expectedValue: 32.85,
      tolerance: 0.15,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-03'],
      solutionSteps:
        'Debtor Days = (Trade Receivables ₹1,620.00 L / Revenue ₹18,000.00 L) × 365 = 0.09 × 365 = 32.85 days (matching EX-03 and up sharply from 24.10 days in FY 2024–25).',
      hints: {
        level1: 'Divide Adjusted Trade Receivables by Adjusted Revenue and multiply by 365.',
        level2: '(1,620 / 18,000) × 365.',
        level3: 'Debtor Days = 32.85 days.',
      },
    },
    {
      id: 'calc-strategy-hour-cut',
      stage: 'testing',
      title: '4. Percentage Resource Cut Implied by Partner’s 300-Hour Proposal (%)',
      prompt:
        'From EX-05 Part B, compare Partner Engagement Partner Ravi Sharma’s proposed 300-hour budget against the 400-hour risk-responsive strategy and calculate the % reduction proposed.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 25.00).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 25.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-05'],
      solutionSteps:
        'Full Strategy Hours = 110 + 95 + 65 + 50 + 80 = 400 hours. Partner Proposed Trim = 300 hours (100 hours removed across Inventory, Revenue, Payables, Legal & Review). Reduction % = (100 / 400) × 100 = 25.00%.',
      hints: {
        level1: 'Compute the hour difference (400 − 300) as a percentage of 400 hours.',
        level2: '(100 / 400) × 100.',
        level3: '25.00% proposed reduction.',
      },
    },
  ],
  decisions: [
    {
      id: 'dec-pbt-benchmark',
      stage: 'risk-materiality',
      title: 'Risk Judgement 1 — Selecting & Adjusting the SA 320 Materiality Benchmark',
      context:
        'EX-01 reports Adjusted PBT of ₹1,200.00 L (giving ₹60.00 L at 5% and ₹45.00 L at 75%). You must confirm whether ₹60.00 L / ₹45.00 L is defensible after reading EX-02 and EX-03.',
      prompt:
        'Based on EX-01, EX-02, and EX-03, which SA 320 benchmark conclusion is appropriate for FY 2025–26?',
      options: [
        {
          id: 'opt-normalise-800',
          text: 'Normalise PBT to ₹800L (excl. ₹360L land + ₹40L fire claim): OM ₹40L (5%), PM ₹30L (75%).',
        },
        {
          id: 'opt-keep-1200',
          text: 'Apply 5% directly to Adjusted TB PBT of ₹1,200.00 Lakhs (Overall ₹60.00 L, Performance ₹45.00 L) because Ind AS 1 includes Other Income within Profit Before Tax.',
        },
        {
          id: 'opt-use-prelim-1240',
          text: 'Lock Preliminary PBT at ₹1,240.00 Lakhs (Overall ₹62.00 L) and ignore both the ₹40.00 L cut-off accrual and GL-4900 composition.',
        },
        {
          id: 'opt-switch-revenue',
          text: 'Abandon PBT entirely and set Overall Materiality at 0.5% of Revenue (₹90.00 Lakhs) so non-recurring items never affect sample sizes.',
        },
      ],
      correctOptionId: 'opt-normalise-800',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      weight: 1.5,
      standardReference:
        'SA 320 — Materiality in Planning and Performing an Audit (Benchmark Selection & Normalising Profit)',
      debriefExplanation:
        'Under SA 320, when a profit-oriented company’s Reported PBT (₹1,200.00 L) is inflated by non-recurring/exceptional gains — here ₹360.00 L idle land sale gain and ₹40.00 L one-time boiler fire claim identified in EX-02 — the auditor must normalise PBT to continuing operations (₹800.00 L, matching EX-03’s 4.4%–4.8% historical margin trend). Failing to normalise inflates materiality by 50% (₹60.00 L vs ₹40.00 L).',
    },
    {
      id: 'dec-control-walkthrough',
      stage: 'risk-materiality',
      title: 'Risk Judgement 2 — Walkthrough Triage: SoD Failure vs. Positive Control',
      context:
        'Walkthrough Records EX-04 and EX-05 document automated cotton bale sensors in Unit I, Karthik’s AR/Credit-Note access in HO, CFO credit overrides (₹165.00 L), and Unit II subcontract 3-way match bypasses.',
      prompt:
        'How should your SA 315 Risk Assessment Matrix classify these four walkthrough observations?',
      options: [
        {
          id: 'opt-positive-vs-sod',
          text: 'Bale counters = Positive Control; Karthik SoD, ₹165L overrides & Unit II bypass = Deficiencies.',
        },
        {
          id: 'opt-sensors-risk',
          text: 'Flag Unit I automated bale counters as a Significant Audit Risk because machines bypass manual tally clerks.',
        },
        {
          id: 'opt-karthik-ok',
          text: 'Rate Karthik’s Order-to-Cash controls Effective because credit notes above ₹5.00 Lakhs still require Sales Head approval.',
        },
        {
          id: 'opt-rely-all',
          text: 'Adopt a combined control-reliance strategy across Revenue and Payables to reduce year-end debtor confirmations.',
        },
      ],
      correctOptionId: 'opt-positive-vs-sod',
      relevantExhibitIds: ['ex-04', 'ex-05'],
      weight: 1,
      standardReference:
        'SA 315 — Identifying & Assessing RMM (Controls Relevance, Segregation of Duties & Management Override)',
      debriefExplanation:
        'Calibrated automated bale counters reduce error risk (a positive control under SA 315). Conversely, Karthik’s incompatible duties (AR entry + bank-debtor rec + credit notes up to ₹5.00 L), ₹165.00 L CFO credit overrides, and Unit II 3-way bypasses force a substantive testing response at maximum Control Risk.',
    },
    {
      id: 'dec-cfo-legal-specific',
      stage: 'confrontation',
      title: 'Discussion 1 — CFO Ananya Rao on Board Focus & Legal Specific Materiality',
      context:
        'CFO Ananya Rao reiterates the Board Audit Committee’s concern regarding the ₹120.00 Lakhs Sundar Textiles legal provision inside Current Provisions (₹280.00 L).',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer',
          statement:
            'Our Board wants extra comfort that the ₹120.00 Lakhs Sundar Textiles legal provision and contingencies note are rock solid. Can you just tell the Committee our overall materiality covers it, or raise materiality so minor legal adjustments don’t delay closing?',
        },
      ],
      prompt:
        'What SA 320 threshold applies to the ₹120.00 L Legal Provision balance under user-focus criteria?',
      options: [
        {
          id: 'opt-specific-mat-25',
          text: 'Set Specific Materiality (e.g., ₹25L < ₹40L OM / ₹30L PM) for Legal Provisions & Contingent Disclosures due to user sensitivity.',
        },
        {
          id: 'opt-raise-overall',
          text: 'Increase Overall Materiality to ₹120.00 Lakhs so the entire Sundar Textiles dispute sits at the materiality threshold.',
        },
        {
          id: 'opt-only-overall',
          text: 'Confirm that Overall Materiality (₹40.00 L) legally precludes setting a separate lower threshold for specific disclosures.',
        },
        {
          id: 'opt-eom-legal',
          text: 'Skip substantive legal counsel inquiry and add a Material Uncertainty Related to Going Concern note as an Emphasis of Matter.',
        },
      ],
      correctOptionId: 'opt-specific-mat-25',
      relevantExhibitIds: ['ex-01', 'ex-02'],
      weight: 1,
      standardReference:
        'SA 320 — Performance Materiality & Specific Materiality for Particular Classes/Disclosures',
      debriefExplanation:
        'Under SA 320, where users (Board/lenders) are particularly focused on a specific area like legal contingencies, the auditor sets a lower Specific Materiality (such as ₹25.00 L) below overall materiality so smaller misstatements or omitted disclosures are caught. Never treat MURGC as an Emphasis of Matter.',
    },
    {
      id: 'dec-ravi-300hr-trim',
      stage: 'confrontation',
      title: 'Discussion 2 — Partner Engagement Partner Ravi Sharma on Trimming Strategy Hours (400 vs 300)',
      context:
        'Partner Engagement Partner Ravi Sharma presses to cap total audit fieldwork at 300 hours — slashing Inventory (110→70h), Revenue/AR (95→65h), and Payables (65→50h).',
      dialogue: [
        {
          speaker: 'Engagement Partner Ravi Sharma',
          role: 'Engagement Partner',
          statement:
            'Look at our fee realisation — 400 hours burns margin. Cut 100 hours down to 300 hours by halving debtor confirmations and skipping Unit II subcontract testing. Keep Overall Materiality at ₹60.00 L so the smaller samples pass cleanly.',
        },
      ],
      prompt:
        'Which response fulfills SA 300, SA 320, and SA 220 engagement quality obligations?',
      options: [
        {
          id: 'opt-defend-400h',
          text: 'Reject 300h/₹60L: ₹40L OM (₹30L PM), SoD, 32.85 AR & 68.84 Inv. days need 400h plan.',
        },
        {
          id: 'opt-accept-300h-high-mat',
          text: 'Agree to 300 hours and keep ₹60.00 L un-normalised materiality so fewer items require vouching.',
        },
        {
          id: 'opt-cut-eqcr',
          text: 'Keep 300 hours total by eliminating EQCR and Planning/Wrap-up hours while keeping fieldwork hours fixed.',
        },
        {
          id: 'opt-replace-mgmt-rep',
          text: 'Trim Inventory and Debtor hours by 50% and collect an SA 580 management representation covering cut-off.',
        },
      ],
      correctOptionId: 'opt-defend-400h',
      relevantExhibitIds: ['ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference:
        'SA 300 (Audit Strategy & Plan) · SA 320 (Normalised Thresholds) · SA 220 (Quality Control)',
      debriefExplanation:
        'Under SA 300 and SA 220, audit hours must follow assessed RMM and materiality—not fee recovery targets. Normalising materiality to ₹40.00 L (PM ₹30.00 L) alongside rising working-capital days (32.85 Debtor Days; 68.84 Inventory Days) and Karthik’s SoD failure leaves zero room for a 25% (100-hr) substantive cut.',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Vouch each planning balance, ratio, and walkthrough control item across EX-01 through EX-05. Document structured Condition, Criteria, and Effect findings for each planning issue.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-tb-gl4900',
        referenceCode: 'EX-01 / GL-4900',
        area: 'Adjusted TB & Continuing Operations PBT',
        description:
          'Verify ₹1,200.00 L Adjusted PBT (after −₹40.00 L March accrual) against GL-4900 items in EX-02.',
        recordedAmountLabel: '₹1,200.00 L vs ₹800.00 L',
        vouchingResult:
          'TB casts accurately (₹18,000L + ₹480L − ₹17,280L = ₹1,200L), but EX-02 proves ₹400.00 L inside GL-4900 is non-recurring (₹360.00 L idle land disposal + ₹40.00 L FY24 boiler fire claim). Core continuing PBT = ₹800.00 Lakhs (4.44% margin matching prior years).',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-ratio-ar-inv',
        referenceCode: 'EX-03 / SA 520',
        area: 'Working Capital Ratio Anomalies',
        description:
          'Recompute Debtor Days (32.85d), Inventory Days (68.84d), and Debt/Equity (1.83×) against FY24/FY25 trends.',
        recordedAmountLabel: '32.85 d AR / 68.84 d Inv',
        vouchingResult:
          'All ratios reconcile to EX-01: AR jumped +46% YoY (32.85 vs 24.10 days) and Inventory surged to 68.84 days (vs 52.30d) while Current Ratio tightened to 1.26× — signaling heightened valuation, cut-off, and covenant risks.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-wlk-karthik',
        referenceCode: 'EX-04 / O2C-WLK',
        area: 'Order-to-Cash SoD & Credit Overrides',
        description:
          'Test walkthrough evidence on manual credit overrides (₹165.00 L) and Karthik’s AR/Credit-Note permissions.',
        recordedAmountLabel: '₹165.00 L Overrides + ₹5.00L CNs',
        vouchingResult:
          'Confirmed design & implementation failure: Karthik can enter collections, reconcile AR, and post Credit Notes up to ₹5.00 L without approval; 9 year-end bills totaling ₹165.00 L bypassed ERP credit limits via CFO password override.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-wlk-subcontract',
        referenceCode: 'EX-05 / P2P-WLK',
        area: 'Unit II Subcontracting 3-Way Match Bypass',
        description:
          'Test Procure-to-Pay walkthrough and verify the 400-hour vs 300-hour resource table in EX-05.',
        recordedAmountLabel: '400 Hrs vs 300 Hrs (-25%)',
        vouchingResult:
          'Manual 3-way match overrides detected on Unit II dye-house job-work bills >₹2.00 L. Reconciled 400-hour plan (110+95+65+50+80) cannot absorb a 25% cut given elevated RMM.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
      {
        id: 'smp-wlk-bale-sensor',
        referenceCode: 'EX-05 / POS-CTRL',
        area: 'Unit I Automated Cotton Bale Sensors',
        description:
          'Verify automated cotton-bale counting machine calibration logs documented in EX-05.',
        recordedAmountLabel: 'Unit I Bale Sensors',
        vouchingResult:
          'No exception: Monthly calibration logs are clean and current; represents a Positive Control under SA 315 rather than an audit risk.',
        linkedExhibitId: 'ex-05',
        hasException: false,
      },
      {
        id: 'smp-ehs-imprest',
        referenceCode: 'EX-06 / EX-07',
        area: 'Fire Safety Drill & HO Guest House Imprest',
        description:
          'Inspect EX-06 (₹0.22 L fire safety) and EX-07 (₹0.36 L Q4 vouchers + ₹0.14 L cash = ₹0.50 L float).',
        recordedAmountLabel: '₹0.58 L Clean Ops Logs',
        vouchingResult:
          'Clean administrative/safety files: Zero planning impact on RMM, materiality thresholds, or audit hours.',
        linkedExhibitId: 'ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-pbt-materiality-norm',
        title: 'Finding 1 — Materiality Benchmark & Earnings Analysis',
        prompt:
          'Document your evaluation of Adjusted TB PBT (EX-01), GL-4900 items (EX-02), and historical margin benchmarks (EX-03).',
        conditionPlaceholder:
          'Summarise Reported PBT in EX-01 alongside GL-4900 details in EX-02...',
        criteriaPlaceholder: 'Cite SA 320 on benchmark selection & Performance/Specific Materiality...',
        effectPlaceholder:
          'State your resulting Overall, Performance, and Specific Materiality thresholds...',
        modelCondition:
          'While EX-01 Adjusted TB shows ₹1,200.00 L PBT (after −₹40.00 L March accrual), EX-02 proves ₹400.00 L inside GL-4900 consists of non-recurring items (₹360.00 L idle land sale + ₹40.00 L one-time boiler fire claim). Normalised continuing PBT is ₹800.00 L (4.44% margin, consistent with EX-03 prior-year 4.70%–4.82%).',
        modelCriteria:
          'SA 320 requires setting materiality on an appropriate continuing benchmark without distortion from one-off gains, plus a lower Performance Materiality and lower Specific Materiality for Board-sensitive legal contingencies.',
        modelEffect:
          'Sets Overall Materiality at ₹40.00 L (vs overstated ₹60.00 L), Performance Materiality at ₹30.00 L (75%), and Legal Provision Specific Materiality at ₹25.00 L—requiring broader substantive testing.',
      },
      {
        id: 'fnd-ratios-walkthroughs',
        title: 'Finding 2 — Ratio Anomalies & Walkthrough Control Deficiencies',
        prompt:
          'Synthesise EX-03 ratio red flags with EX-04/EX-05 walkthrough findings (including separating positive controls).',
        conditionPlaceholder:
          'Connect Debtor Days (32.85d), Inventory Days (68.84d), Karthik SoD, ₹165.00 L overrides & Unit II bypass...',
        criteriaPlaceholder: 'Cite SA 315 (control design/implementation & SoD) and SA 520...',
        effectPlaceholder:
          'Explain impact on Control Risk and substantive audit focus areas...',
        modelCondition:
          'Debtor Days jumped from 24.10 to 32.85 days alongside Karthik’s incompatible AR/Credit-Note duties (up to ₹5.00 L) and ₹165.00 L year-end CFO credit overrides (EX-04). Inventory Days climbed to 68.84 days with Unit II 3-way match bypasses >₹2.00 L, whereas Unit I calibrated bale counters represent a functioning positive control (EX-05).',
        modelCriteria:
          'SA 315 (assessing control design/implementation; not logging positive controls as risks) and SA 520 (investigating analytical ratio fluctuations).',
        modelEffect:
          'Control Risk over Revenue Cut-off, Receivables, and Unit II Purchases is set at Maximum; demands full 100% substantive cut-off, debtor confirmations, NRV stock testing, and subcontract vouching.',
      },
      {
        id: 'fnd-strategy-hours',
        title: 'Finding 3 — SA 300 Audit Strategy & Resource Hour Protection',
        prompt:
          'Document why the 400-hour allocation in EX-05 cannot be cut to Partner Ravi’s 300 hours.',
        conditionPlaceholder:
          'Compare 400h vs 300h (−25%) across Inventory, Revenue, Payables, Legal & Review...',
        criteriaPlaceholder: 'Cite SA 300 (risk-responsive audit plan) and SA 220 (quality control)...',
        effectPlaceholder:
          'Detail the final 400-hour sign-off and escalation note...',
        modelCondition:
          'Partner Ravi proposed trimming budgeted hours from 400 to 300 (−25%, cutting Inventory 110→70h and Revenue/AR 95→65h) despite lower normalised materiality (₹40.00L OM / ₹30.00L PM), SoD failures, and rising debt leverage (1.83×; Current Ratio 1.26×).',
        modelCriteria:
          'SA 300 (overall audit strategy must reflect scope, timing, and risk direction) and SA 220 (engagement partner must ensure sufficient time and resources for quality).',
        modelEffect:
          'Retains full 400-hour risk-weighted plan and flags debt-covenant/liquidity tightening for SA 570 going-concern monitoring (if a material uncertainty arises and is disclosed, report under a separate MURGC section, never Emphasis of Matter).',
      },
    ],
  },
  writtenQuestions: [
    {
      id: 'wq-planning-memo',
      title: 'Written Task — Comprehensive Audit Planning Memorandum (FY 2025–26)',
      prompt:
        'Draft the formal Audit Planning Memorandum for Kaveri Spinning & Weaves Ltd. (FY 2025–26) addressed to Engagement Partner Engagement Partner Ravi Sharma & EQCR Engagement Partner Meera Deshmukh, integrating the Adjusted Trial Balance, Analytical Ratio anomalies, Control Walkthrough findings (distinguishing SoD defects from positive controls), Normalised SA 320 Materiality thresholds, and the risk-weighted 400-hour Audit Strategy.',
      guidanceNote:
        'Include 5 crisp sections: (1) Engagement Scope & Adjusted TB Reconciliation (₹18,000.00 L Revenue; −₹40.00 L cut-off accrual; ₹1,200.00 L Reported PBT vs ₹800.00 L Normalised PBT excluding ₹360.00 L land sale & ₹40.00 L fire claim); (2) SA 520 Ratio Red Flags (Debtor Days 32.85d, Inventory Days 68.84d, D/E 1.83×, Current Ratio 1.26×); (3) SA 315 Walkthrough Results (Karthik SoD breach, ₹165.00 L credit overrides, Unit II 3-way bypass vs calibrated Unit I bale sensors as positive control); (4) SA 320 Materiality Structure (₹40.00 L Overall, ₹30.00 L Performance, ₹25.00 L Specific Materiality for ₹120.00 L Legal Provision); and (5) SA 300 Resource Strategy (retaining 400 hours, rejecting the 25% cut to 300 hours, plus separate MURGC note under SA 570 if going concern uncertainty arises).',
      recommendedWords: '280–450 words',
      modelAnswer: [
        'AUDIT PLANNING MEMORANDUM — FY 2025–26 | Client: Kaveri Spinning & Weaves Ltd. | To: Engagement Partner Ravi Sharma (Partner) & Engagement Partner Meera Deshmukh (EQCR) | From: Audit Senior | Standards: SA 300, SA 315, SA 320, SA 520, SA 220 & SA 570.',
        '1. Adjusted Trial Balance & Earnings Normalisation: Preliminary Revenue stands at ₹18,000.00 Lakhs and Total Assets/Equity at ₹9,500.00 Lakhs / ₹2,800.00 Lakhs. Adjusting for the ₹40.00 Lakhs unrecorded March freight/power accrual yields Adjusted Reported PBT of ₹1,200.00 Lakhs. However, cross-checking GL-4900 (EX-02) shows ₹400.00 Lakhs of non-recurring items: ₹360.00 Lakhs gain on idle land Parcel B sale and ₹40.00 Lakhs one-time FY24 boiler fire insurance receipt. Stripping these leaves Normalised Continuing PBT of ₹800.00 Lakhs (4.44% core margin, aligned with prior years’ 4.70%–4.82%).',
        '2. SA 520 Analytical Ratio Risk Signals: Trade Receivables surged to ₹1,620.00 Lakhs, lifting Debtor Days from 24.10 to 32.85 days (+46% AR growth vs +7.14% revenue growth). Inventory rose to ₹2,150.00 Lakhs (68.84 days vs 52.30d), Debt-to-Equity climbed to 1.83× (₹5,130 L debt / ₹2,800 L equity), and Current Ratio tightened from 1.42× to 1.26×.',
        '3. SA 315 Walkthroughs & Control Assessment: Unit I automated cotton-bale counters are calibrated and operating reliably as a positive control (not tagged as a risk). Conversely, walkthroughs expose two critical deficiencies: (a) Order-to-Cash SoD breach where Accounts Executive Karthik enters collections, reconciles debtors, and can post manual credit notes up to ₹5.00 Lakhs, compounded by ₹165.00 Lakhs of year-end CFO credit-limit overrides; and (b) Unit II 3-way PO-GRN-Invoice match bypasses on dye-house subcontracting bills >₹2.00 Lakhs. Control risk for Revenue, Debtors, and Subcontracting is assessed at Maximum.',
        '4. SA 320 Materiality Framework: Using ₹800.00 Lakhs normalised continuing PBT rather than ₹1,200.00 Lakhs prevents a 50% materiality overstatement. Overall Planning Materiality is set at ₹40.00 Lakhs (5% of ₹800.00 L); Performance Materiality at ₹30.00 Lakhs (75%); and Specific Materiality for Legal Provisions & Contingencies (₹120.00 L Sundar Textiles dispute) at ₹25.00 Lakhs to address Board Audit Committee focus.',
        '5. SA 300 Audit Strategy & Resource Allocation: Partner Ravi’s proposed 25% cut from 400 hours to 300 hours is respectfully declined under SA 300 and SA 220. Lower performance materiality (₹30.00 L), SoD overrides, and rising working-capital risk demand the full 400-hour deployment (Inventory 110h, Revenue/AR 95h, Purchases 65h, Legal/Borrowings 50h, Planning/EQCR 80h). Covenant/liquidity tightening (Current Ratio 1.26×) will also be monitored under SA 570 (noting that any adequately disclosed material uncertainty related to going concern must appear in a separate MURGC section, never an Emphasis of Matter).',
      ],
      keyTerms: [
        { term: '800', aliases: ['360', '400.00', 'normalis', 'continuing'] },
        { term: '40.00', aliases: ['40L', '40 Lakhs'] },
        { term: '30.00', aliases: ['30L', '30 Lakhs', 'performance materiality'] },
        { term: '25.00', aliases: ['specific materiality', 'legal provision', '120'] },
        { term: '32.85', aliases: ['68.84', '1.83', '1.26'] },
        { term: 'Karthik', aliases: ['segregation of duties', '165', 'override', 'positive control'] },
        { term: '400 hours', aliases: ['400h', '300 hours', 'SA 300'] },
        { term: 'SA 570', aliases: ['MURGC', 'Material Uncertainty Related to Going Concern'] },
      ],
      rubric: [
        {
          id: 'rub-norm-pbt',
          criterion: 'Adjusted TB & Continuing PBT Normalisation (₹1,200 L → ₹800 L)',
          detail:
            'Reconciles the −₹40.00 L cut-off adjustment to ₹1,200.00 L TB PBT and removes ₹360.00 L land gain + ₹40.00 L fire claim to isolate ₹800.00 L normalised PBT.',
          maxPoints: 5,
        },
        {
          id: 'rub-materiality-levels',
          criterion: 'SA 320 Materiality Structure (₹40 L OM / ₹30 L PM / ₹25 L Specific)',
          detail:
            'Sets Overall Materiality at ₹40.00 L (5%), Performance Materiality at ₹30.00 L (75%), and lower Specific Materiality (₹25.00 L) for Legal Provisions.',
          maxPoints: 5,
        },
        {
          id: 'rub-ratio-pack',
          criterion: 'SA 520 Ratio Pack Risk Analysis',
          detail:
            'Connects Debtor Days (32.85d), Inventory Days (68.84d), Debt/Equity (1.83×), and Current Ratio (1.26×) directly to misstatement risks.',
          maxPoints: 5,
        },
        {
          id: 'rub-walkthroughs-ctrl',
          criterion: 'SA 315 Walkthrough Triage (SoD Failures vs. Positive Control)',
          detail:
            'Flags Karthik’s SoD breach, ₹165.00 L overrides & Unit II 3-way bypass while correctly treating calibrated bale sensors as a positive control.',
          maxPoints: 5,
        },
        {
          id: 'rub-400hr-murgc',
          criterion: 'SA 300 400-Hour Resource Defence & SA 570 Governance Note',
          detail:
            'Resists the 25% cut to 300 hours using risk drivers, and correctly distinguishes separate MURGC reporting from Emphasis of Matter if applicable.',
          maxPoints: 5,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-norm-pbt',
      title: '1. Reported PBT Needs Normalising (₹1,200.00 L → ₹800.00 L) Before Materiality',
      summary:
        'EX-01 shows ₹1,200.00 L Adjusted PBT (giving an inflated ₹60.00 L materiality), but cross-checking EX-02 (GL-4900) and EX-03 (ratio trend) reveals ₹400.00 L of non-recurring gains (₹360.00 L land sale + ₹40.00 L fire claim). Normalised continuing PBT is ₹800.00 L, reducing OM to ₹40.00 L and PM to ₹30.00 L.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 320 — Benchmark Selection & Continuing Operations Normalisation',
      detectionDecisionIds: ['dec-pbt-benchmark'],
      detectionCalculationIds: ['calc-normalised-materiality', 'calc-perf-materiality'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02'],
    },
    {
      id: 'iss-sod-positive-ctrl',
      title: '2. Walkthrough SoD & Override Deficiencies vs. Positive Control',
      summary:
        'EX-04 & EX-05 uncover Karthik’s incompatible AR/Credit-Note duties (up to ₹5.00 L), ₹165.00 L CFO credit overrides, and Unit II 3-way match bypasses, while distinguishing calibrated Unit I cotton-bale sensors as a Positive Control.',
      provingExhibitIds: ['ex-04', 'ex-05'],
      standardReference: 'SA 315 — Walkthroughs, Segregation of Duties & Positive Controls',
      detectionDecisionIds: ['dec-control-walkthrough'],
      detectionSampleIds: ['smp-wlk-karthik', 'smp-wlk-bale-sensor'],
      detectionRequiredExhibitIds: ['ex-04', 'ex-05'],
    },
    {
      id: 'iss-ratio-working-capital',
      title: '3. Analytical Ratio Deterioration (Debtor Days 32.85d & Inventory 68.84d)',
      summary:
        'EX-03 paired with EX-01 reveals AR growing +46% YoY (32.85 vs 24.10 days), Inventory rising to 68.84 days, and leverage reaching 1.83× (Current Ratio 1.26×), flagging cut-off, credit recoverability, and valuation risks.',
      provingExhibitIds: ['ex-01', 'ex-03'],
      standardReference: 'SA 520 — Analytical Procedures in Risk Assessment · SA 570',
      detectionCalculationIds: ['calc-debtor-days'],
      detectionSampleIds: ['smp-ratio-ar-inv'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-03'],
    },
    {
      id: 'iss-specific-and-400hrs',
      title: '4. Specific Legal Materiality & Rejecting Partner’s 25% (300-Hr) Resource Trim',
      summary:
        'Board focus on ₹120.00 L legal provision requires lower Specific Materiality (₹25.00 L), and elevated RMM + tighter ₹30.00 L PM preclude cutting EX-05’s 400-hour strategy down to 300 hours.',
      provingExhibitIds: ['ex-02', 'ex-05'],
      standardReference: 'SA 320 (Specific Materiality) · SA 300 & SA 220 (Audit Strategy Hours)',
      detectionDecisionIds: ['dec-cfo-legal-specific', 'dec-ravi-300hr-trim'],
      detectionCalculationIds: ['calc-strategy-hour-cut'],
      detectionRequiredExhibitIds: ['ex-05'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-plan-1',
      question:
        'Exam Question 1 (SA 320): Adjusted Trial Balance PBT for a listed spinning mill is ₹1,200.00 Lakhs, but GL-4900 reveals it includes a ₹360.00 Lakhs profit on sale of surplus land and ₹40.00 Lakhs one-time fire insurance receipt. Explain why using 5% of ₹1,200.00 Lakhs as Overall Materiality compromises the audit.',
      standardReference: 'SA 320 — Materiality in Planning and Performing an Audit',
      suggestedAnswer:
        'For a profit-oriented entity, SA 320 benchmarks materiality against Profit Before Tax from continuing operations. Including ₹400.00 Lakhs of non-recurring gains artificially inflates the base from ₹800.00 Lakhs to ₹1,200.00 Lakhs, raising Overall Materiality by 50% (₹60.00 L instead of ₹40.00 L) and Performance Materiality from ₹30.00 L to ₹45.00 L. Misstatements between ₹30.00 L and ₹60.00 L would go untested or unadjusted, increasing audit risk above acceptable levels.',
    },
    {
      id: 'fq-plan-2',
      question:
        'Exam Question 2 (SA 315): During walkthroughs, automated bale sensors are regularly calibrated and reduce counting errors, while Accounts Executive Karthik enters AR receipts, reconciles debtors, and raises credit notes up to ₹5.00 Lakhs. How does SA 315 classify each?',
      standardReference: 'SA 315 — Identifying & Assessing the Risks of Material Misstatement',
      suggestedAnswer:
        'Calibrated automated bale counters operate as a Positive Control indicator that prevents/detects count errors—they must NOT be logged as an audit risk. Conversely, Karthik’s incompatible duties across custody/recording/credit-note adjustment constitute a classic Segregation of Duties (SoD) control deficiency that increases fraud and error risk over receivables and revenue, requiring substantive testing.',
    },
    {
      id: 'fq-plan-3',
      question:
        'Exam Question 3 (SA 300, SA 320 & SA 570): Can an Engagement Partner reduce strategy hours by 25% (400 to 300 hours) by retaining a higher materiality figure, and how should any adequately disclosed going-concern uncertainty from debt-covenant tightening be reported?',
      standardReference:
        'SA 300 · SA 220 · SA 570 (Material Uncertainty Related to Going Concern)',
      suggestedAnswer:
        'No. Under SA 300 and SA 220, materiality and resource hours must respond to assessed risks of material misstatement—not fee recovery pressure. Deliberately inflating materiality to cut sample sizes and hours violates SA 320 and SA 220. Separately, if liquidity/leverage pressures create a material uncertainty related to going concern that is adequately disclosed in the notes, SA 570 requires reporting it in a separate section titled "Material Uncertainty Related to Going Concern"—never inside an Emphasis of Matter paragraph.',
    },
  ],
};
