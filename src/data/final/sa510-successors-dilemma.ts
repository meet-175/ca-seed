import type { FinalCaseDefinition } from './types';

export const SA510_SUCCESSORS_DILEMMA_CASE: FinalCaseDefinition = {
  id: 'sa510-successors-dilemma',
  clientId: 'ca-final-sa510',
  caseCode: 'FIN-SA510-SD',
  title: 'SA 510 — The Successor’s Dilemma',
  subtitle: 'Predecessor Fee Lien, Opening Payables Cut-Off & Policy Consistency Audit',
  auditType: 'SA 510 — Initial Audit Engagements & Opening Balances',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 5,
    testing: 10,
    confrontation: 4,
    'written-report': 8,
    debrief: 4,
  },

  briefing: {
    clientName: 'Vindhya Steel Ltd.',
    entityProfile: 'Listed Integrated Sponge Iron, Billets & Rolled Steel Producer · Raipur · ₹620.00 Cr Revenue',
    roleTitle: 'Incoming Engagement Partner (Statutory Audit)',
    reportingPeriod: 'FY 2025–26 (Initial Audit Engagement; Opening Date 01 April 2025)',
    applicableStandards: [
      'SA 510 (Initial Audit Engagements — Opening Balances: ¶6, ¶8, ¶11, ¶12)',
      'ICAI Code of Ethics (Clause 8, Part I, First Schedule)',
      'SA 705 (Revised) (Modifications to the Opinion — Qualified Opinion)',
      'SA 710 (Comparative Information — Corresponding Figures)',
      'Ind AS 8 (Accounting Policies, Changes in Accounting Estimates and Errors)',
      'Ind AS 2 (Inventories — Cost Formulas)',
    ],
    background: [
      'Deshmukh & Associates has been appointed as the incoming statutory auditor of Vindhya Steel Ltd. for FY 2025–26, replacing outgoing auditor Engagement Partner Suresh Iyer (Iyer & Co.), who issued an Unmodified Audit Report on the FY 2024–25 financial statements.',
      'For FY 2025–26, Vindhya Steel reports Revenue of ₹620.00 Cr and Draft Profit Before Tax (PBT) of ₹80.00 Cr. Firm benchmark sets Overall Materiality at 5% of Draft PBT and Performance Materiality at 75% of Overall Materiality.',
      'During onboarding, CFO Rajesh Kulkarni urged your team not to contact Engagement Partner Suresh Iyer ("he was too slow") and to simply start auditing from 01 April 2025. When your team insisted on professional etiquette and working-paper access, CA Iyer cited an unpaid ₹12.00 Lakh statutory audit fee and blocked access to his FY 2024–25 working papers.',
      'You must resolve the ethical and predecessor-lien deadlock, design and execute independent alternative procedures across the prior financial statements, opening trial balance, creditor statements, bank settlements, and stores valuation schedules, quantify every opening-balance distortion, handle closing confrontations, and draft the opening-balance working paper and audit report paragraphs.',
    ],
    objectives: [
      'Enforce SA 510 ¶6 and ICAI Code of Ethics Clause 8 before accepting/starting fieldwork: mandate predecessor communication and client-authorized working-paper requests.',
      'Refuse to act as a debt collector for the outgoing auditor’s ₹12.00 Lakh unpaid fee lien; design and execute independent alternative opening-balance procedures.',
      'Cross-examine opening balances against vendor statements, March 2025 Goods Receipt Notes (GRNs), post-year-end bank settlements, and stores valuation schedules to quantify opening-period misstatements.',
      'Evaluate financial statement impact under SA 510, Ind AS 8, and SA 705 (Revised), refute management/partner pushback, and draft the Opening Balance Working & Modified Audit Report paragraphs.',
    ],
    financialSnapshot: [
      {
        label: 'FY 2025–26 Revenue',
        value: '₹620.00 Cr',
        sublabel: 'Prior FY25 Revenue: ₹540.00 Cr',
      },
      {
        label: 'Draft Profit Before Tax',
        value: '₹80.00 Cr',
        sublabel: 'FY 2025–26 Unaudited',
      },
      {
        label: 'Opening Trade Payables',
        value: '₹42.00 Cr',
        sublabel: 'Per 01 Apr 2025 Trial Balance',
      },
      {
        label: 'Opening Inventories',
        value: '₹85.00 Cr',
        sublabel: 'Draft FY26 Closing: ₹104.50 Cr',
      },
    ],
    partnerMemo:
      'Managing Partner Vikram Deshmukh: "In an initial audit engagement, never take opening balances on trust just because a prior audited report exists—and never bully a client into paying a predecessor’s disputed bill. Audit the 01 April 2025 balances and accounting policies end-to-end from primary evidence."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Audited Financial Statements (FY 2024–25) & Predecessor Audit Report Extract',
      category: 'Prior-Period Audited FS',
      date: '28 May 2025',
      kind: 'document',
      issuer: 'Vindhya Steel Ltd. / Audited by Engagement Partner Suresh Iyer (Iyer & Co.)',
      referenceNo: 'VSL-AFS-2024-25',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the audited 31 March 2025 Balance Sheet baselines (Inventories ₹85.00 Cr, Trade Payables ₹42.00 Cr, Retained Earnings ₹140.00 Cr, Total Assets = Liabilities ₹410.00 Cr) AND Note 2.4 binding Weighted Average Cost (WAC) inventory policy—essential for catching both the ₹20.00 Cr payable understatement and the silent FY26 switch to FIFO.',
      summary:
        'Prior-year Balance Sheet as at 31 March 2025, summarized P&L, Note 2.4 (Significant Accounting Policies), and extract of Engagement Partner Suresh Iyer’s Unmodified Independent Auditor’s Report.',
      sections: [
        {
          heading: '1. Audited Balance Sheet Summary as at 31 March 2025 (₹ Crore)',
          paragraphs: [
            'ASSETS: Property, Plant & Equipment ₹220.00 Cr | Capital Work-in-Progress ₹15.00 Cr | Other Non-Current Assets ₹10.00 Cr (Total Non-Current Assets = ₹245.00 Cr). Current Assets: Inventories ₹85.00 Cr | Trade Receivables ₹48.00 Cr | Cash & Bank Balances ₹32.00 Cr (Total Current Assets = ₹165.00 Cr). TOTAL ASSETS = ₹410.00 Cr.',
            'EQUITY & LIABILITIES: Equity Share Capital ₹50.00 Cr | Retained Earnings & Reserves ₹140.00 Cr (Total Equity = ₹190.00 Cr). Non-Current Liabilities: Secured Term Loans ₹135.00 Cr | Deferred Tax Liability ₹18.00 Cr (Total NCL = ₹153.00 Cr). Current Liabilities: Trade Payables ₹42.00 Cr | Short-Term Provisions & Other Current Liabilities ₹25.00 Cr (Total CL = ₹67.00 Cr). TOTAL EQUITY & LIABILITIES = ₹410.00 Cr.',
            'FY 2024–25 Statement of Profit & Loss Summary: Revenue from Operations ₹540.00 Cr | Profit Before Tax (PBT) ₹68.00 Cr.',
          ],
        },
        {
          heading: '2. Significant Accounting Policies — Note 2.4 (Inventories)',
          paragraphs: [
            'Note 2.4: "Inventories comprising raw materials (coking coal, iron ore, ferro-alloys), work-in-progress, and finished steel billets/coils are valued at the lower of cost and net realisable value. Cost is determined on the Weighted Average Cost (WAC) basis consistently across all manufacturing units. Cost includes purchase price, inward freight, and allocable conversion overheads."',
          ],
        },
        {
          heading: '3. Extract of Predecessor Independent Auditor’s Report (28 May 2025)',
          paragraphs: [
            'Opinion (Unmodified): "In our opinion and to the best of our information and according to the explanations given to us, the aforesaid standalone financial statements give the information required by the Companies Act, 2013 in the manner so required and give a true and fair view in conformity with Ind AS..." — Signed: Engagement Partner Suresh Iyer, Partner, Iyer & Co., Chartered Accountants, Raipur.',
          ],
        },
      ],
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'SAP Opening Trial Balance (01 Apr 2025) & Draft Closing Balances (31 Mar 2026)',
      category: 'Opening & Current Trial Balance',
      date: '10 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Confirms 01 April 2025 opening balances match EX-01 exactly (₹410.00 Cr), establishes Draft FY26 PBT (₹80.00 Cr), and carries the subtle ERP costing parameter change (INV-VAL-PARAM: FIFO_STD effective 01-Apr-2025 vs. WAC_2025 opening) linking EX-01 and EX-05.',
      summary:
        'Comparative SAP ERP General Ledger extract showing 01 April 2025 brought-forward opening balances alongside unaudited 31 March 2026 closing balances and system valuation parameters.',
      unitNote: 'Amounts in ₹ Crore. Asset/Expense balances shown positive; Liability/Equity/Income balances shown in brackets/credit notes.',
      columns: [
        { key: 'glCode', label: 'GL Code', type: 'text', filterable: true },
        { key: 'accountHead', label: 'Account Head', type: 'text', filterable: true },
        { key: 'openApr25Cr', label: '01-Apr-25 Open (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'closeMar26Cr', label: '31-Mar-26 Draft (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'erpParam', label: 'ERP Parameter / Roll-Forward Note', type: 'text' },
      ],
      rows: [
        { glCode: 'GL-1010', accountHead: 'Property, Plant & Equipment (Net)', openApr25Cr: 220.0, closeMar26Cr: 234.0, erpParam: 'SLM Depreciation Schedule verified.' },
        { glCode: 'GL-1050', accountHead: 'Capital Work-in-Progress', openApr25Cr: 15.0, closeMar26Cr: 11.0, erpParam: 'Rolling mill phase-II capitalization.' },
        { glCode: 'GL-1090', accountHead: 'Other Non-Current Assets', openApr25Cr: 10.0, closeMar26Cr: 12.0, erpParam: 'Electricity & railway security deposits.' },
        { glCode: 'GL-1210', accountHead: 'Inventories (RM, WIP & Finished)', openApr25Cr: 85.0, closeMar26Cr: 104.5, erpParam: 'Open: WAC_2025 | Close Batch: INV-VAL-PARAM=FIFO_STD (eff. 01-Apr-2025).' },
        { glCode: 'GL-1310', accountHead: 'Trade Receivables', openApr25Cr: 48.0, closeMar26Cr: 58.5, erpParam: 'Opening ₹48 Cr collected 100% by Jun 2025.' },
        { glCode: 'GL-1410', accountHead: 'Cash & Bank Balances', openApr25Cr: 32.0, closeMar26Cr: 29.0, erpParam: 'National Industrial Bank & Deccan Commercial Bank confirmations reconciled.' },
        { glCode: 'GL-2010', accountHead: 'Equity Share Capital (Cr)', openApr25Cr: 50.0, closeMar26Cr: 50.0, erpParam: 'No fresh share allotment in FY 2025–26.' },
        { glCode: 'GL-2110', accountHead: 'Retained Earnings & Reserves (Open Cr)', openApr25Cr: 140.0, closeMar26Cr: 140.0, erpParam: 'Pre-FY26 profit appropriation reserve.' },
        { glCode: 'GL-2210', accountHead: 'Secured Term Loans (Cr)', openApr25Cr: 135.0, closeMar26Cr: 123.0, erpParam: 'Bank lender confirmations reconciled.' },
        { glCode: 'GL-2290', accountHead: 'Deferred Tax Liability (Cr)', openApr25Cr: 18.0, closeMar26Cr: 19.5, erpParam: 'Timing difference on WDV depreciation.' },
        { glCode: 'GL-2310', accountHead: 'Trade Payables (Cr)', openApr25Cr: 42.0, closeMar26Cr: 51.0, erpParam: 'SAP Sub-Ledger carried forward as at 01-Apr-2025.' },
        { glCode: 'GL-2410', accountHead: 'Short-Term Provisions & Other CL (Cr)', openApr25Cr: 25.0, closeMar26Cr: 25.5, erpParam: 'Statutory dues & payroll accruals reconciled.' },
        { glCode: 'GL-4000', accountHead: 'FY 2025–26 Revenue from Operations (Cr)', openApr25Cr: 0.0, closeMar26Cr: 620.0, erpParam: 'Current-year turnover (Prior FY25: ₹540.00 Cr).' },
        { glCode: 'GL-9999', accountHead: 'FY 2025–26 Draft Profit Before Tax (Cr)', openApr25Cr: 0.0, closeMar26Cr: 80.0, erpParam: 'Draft P&L net surplus transferred to Reserves.' },
      ],
      footnote:
        'Opening Balance Sheet Check (01-Apr-2025): Assets (220+15+10+85+48+32 = ₹410.00 Cr) = Equity & Liabilities (50+140+135+18+42+25 = ₹410.00 Cr). Closing Draft Check (31-Mar-2026): Assets ₹449.00 Cr = Equity & Liabilities excl. P&L (₹409.00 Cr) + Draft PBT (₹80.00 Cr) less ₹40.00 Cr tax/dividend appropriation = ₹449.00 Cr.',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Predecessor Handover Correspondence & Working-Paper Fee Lien Thread',
      category: 'Predecessor & Client Correspondence',
      date: '20 May 2025',
      kind: 'email',
      subject: 'RE: Professional Communication Under Code of Ethics & Access to FY 2024–25 Working Papers',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents CFO Rajesh Kulkarni’s attempt to bypass SA 510 ¶6 / Code of Ethics Clause 8 communication and Engagement Partner Suresh Iyer’s formal refusal to share working papers due to an unpaid ₹12.00 Lakh audit fee lien—triggering mandatory independent alternative procedures.',
      summary:
        'Email chain among CFO Rajesh Kulkarni, Incoming Partner Vikram Deshmukh, and Predecessor Auditor Engagement Partner Suresh Iyer regarding professional clearance and working paper access.',
      thread: [
        {
          id: 'msg-vsl-1',
          from: 'Rajesh Kulkarni <cfo@vindhyasteel.in> (CFO, Vindhya Steel Ltd.)',
          to: 'Vikram Deshmukh <vikram@deshmukhca.in> (Deshmukh & Associates)',
          timestamp: '15 May 2025, 11:05 IST',
          body: [
            'Dear Vikram,',
            'Welcome aboard as our FY 2025–26 statutory auditors. One request before your team begins: please do NOT bother communicating with outgoing auditor Engagement Partner Suresh Iyer. He was unreasonably slow during last year’s closing and we parted on strained terms. Just accept our 1 April 2025 opening balances as audited and start fresh from FY 2025–26.',
          ],
        },
        {
          id: 'msg-vsl-2',
          from: 'Vikram Deshmukh <vikram@deshmukhca.in> (Deshmukh & Associates)',
          to: 'Rajesh Kulkarni <cfo@vindhyasteel.in>',
          timestamp: '17 May 2025, 09:40 IST',
          body: [
            'Dear Rajesh,',
            'Under Clause 8, Part I of the First Schedule to the Chartered Accountants Act / ICAI Code of Ethics and SA 510 ¶6, we cannot accept or commence the engagement without communicating in writing with Engagement Partner Suresh Iyer. Please issue written client authorization immediately so we may inquire with him and request access to his FY 2024–25 audit working papers.',
          ],
        },
        {
          id: 'msg-vsl-3',
          from: 'Engagement Partner Suresh Iyer <suresh@iyerco.in> (Predecessor Auditor, Iyer & Co.)',
          to: 'Vikram Deshmukh <vikram@deshmukhca.in>',
          cc: 'Rajesh Kulkarni <cfo@vindhyasteel.in>',
          timestamp: '20 May 2025, 16:20 IST',
          body: [
            'Dear Vikram,',
            'Thank you for your formal Clause 8 inquiry. I have no professional objection to Deshmukh & Associates accepting the statutory audit of Vindhya Steel Ltd.',
            'However, Vindhya Steel has still not paid my undisputed FY 2024–25 statutory audit fee balance of ₹12.00 Lakh. Pending full settlement of my outstanding fee invoice, I am exercising a lien and REFUSE to grant access to or hand over any of my FY 2024–25 working papers.',
          ],
          attachmentLabel: 'Fee_Reminder_IyerCo_FY25_12Lakh.pdf',
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Independent Opening Trade Payables Audit — Creditor Statements, March GRNs & May Bank Clearances',
      category: 'Alternative Procedures (Payables)',
      date: '14 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Alternative audit procedures performed after CA Iyer’s file refusal prove Opening Trade Payables (01 Apr 2025) were understated by exactly ₹20.00 Cr across Kalinga Coking Coal (+₹11.50 Cr, GRN-25-884) and Mahanadi Ferro Alloys (+₹8.50 Cr, GRN-25-901), with both sums paid in May 2025 and wrongly charged to FY 2025–26 purchases.',
      summary:
        'Vendor-by-vendor reconciliation of all ₹42.00 Cr opening Trade Payables against direct vendor balance confirmations (31 March 2025), Raipur gate GRNs, and post-year-end National Industrial Bank bank disbursements.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'vendorId', label: 'Ref', type: 'text', filterable: true },
        { key: 'vendorName', label: 'Supplier Name', type: 'text', filterable: true },
        { key: 'bookOpenCr', label: 'Book 01-Apr-25 (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'stmtBalCr', label: 'Vendor Stmt (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'gapCr', label: 'Unrecorded (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'evidenceTrail', label: 'GRN / Invoice / Bank Settlement Trace', type: 'text' },
      ],
      rows: [
        {
          vendorId: 'AP-01',
          vendorName: 'Kalinga Coking Coal Pvt. Ltd.',
          bookOpenCr: 4.5,
          stmtBalCr: 16.0,
          gapCr: 11.5,
          evidenceTrail:
            'Raipur Gate GRN-25-884 (24 Mar 2025) & Inv KCC/24-25/912 for ₹11.50 Cr coal delivered before 31 Mar 2025 omitted from FY25 AP. Full ₹16.00 Cr paid 12 May 2025 (SBI-RTGS-7712); ₹11.50 Cr booked as FY26 purchase.',
        },
        {
          vendorId: 'AP-02',
          vendorName: 'Mahanadi Ferro Alloys Ltd.',
          bookOpenCr: 3.0,
          stmtBalCr: 11.5,
          gapCr: 8.5,
          evidenceTrail:
            'Raipur Gate GRN-25-901 (29 Mar 2025) & Inv MFA/24-25/448 for ₹8.50 Cr ferro-silicon received pre-cut-off omitted from FY25 AP. Full ₹11.50 Cr paid 19 May 2025 (SBI-RTGS-8041); ₹8.50 Cr booked as FY26 purchase.',
        },
        {
          vendorId: 'AP-03',
          vendorName: 'Narmada Refractories Ltd.',
          bookOpenCr: 10.5,
          stmtBalCr: 10.5,
          gapCr: 0.0,
          evidenceTrail: 'Confirmed ₹10.50 Cr exact match; paid in full 18 Apr 2025 (SBI-NEFT-6102). Zero unrecorded GRNs.',
        },
        {
          vendorId: 'AP-04',
          vendorName: 'Korba Power & Flux Co.',
          bookOpenCr: 9.0,
          stmtBalCr: 9.0,
          gapCr: 0.0,
          evidenceTrail: 'Confirmed ₹9.00 Cr exact match; paid in full 22 Apr 2025 (SBI-NEFT-6390).',
        },
        {
          vendorId: 'AP-05',
          vendorName: 'Bastar Iron Ore Corporation',
          bookOpenCr: 8.0,
          stmtBalCr: 8.0,
          gapCr: 0.0,
          evidenceTrail: 'Confirmed ₹8.00 Cr exact match; paid in full 28 Apr 2025 (SBI-RTGS-6514).',
        },
        {
          vendorId: 'AP-06',
          vendorName: 'Verified MSME & Logistics Creditors (14 Parties)',
          bookOpenCr: 7.0,
          stmtBalCr: 7.0,
          gapCr: 0.0,
          evidenceTrail: 'All 14 confirmations reconciled 100% and settled between 04–30 Apr 2025.',
        },
      ],
      footnote:
        'Total Book Opening Payables (01-Apr-2025) = ₹42.00 Cr (matches EX-01 & EX-02). Total Verified Creditor Statements (31-Mar-2025) = ₹62.00 Cr. Total Unrecorded Opening Liability = ₹20.00 Cr.',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Stores & Cost Accounting Physical Verification & Valuation Schedule (FY 2025–26)',
      category: 'Inventory & Costing Schedule',
      date: '11 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves the Hidden Twist when cross-checked against EX-01 (Note 2.4 binding WAC policy) and EX-02: effective 01 April 2025, management silently switched costing from WAC to FIFO—leaving opening inventory at ₹85.00 Cr WAC (vs. ₹88.00 Cr FIFO) while booking closing inventory at ₹104.50 Cr FIFO instead of ₹98.00 Cr WAC (+₹6.50 Cr closing/PBT overstatement) without Ind AS 8 restatement or disclosure.',
      summary:
        'Physical stock count summary and cost-accounting valuation comparison across Raw Materials, WIP, and Finished Steel as at 01 April 2025 and 31 March 2026.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'stockClass', label: 'Inventory Class', type: 'text', filterable: true },
        { key: 'qtyMt', label: 'Closing Qty (MT)', type: 'number', align: 'right' },
        { key: 'openWacCr', label: 'Open 01-Apr-25 WAC (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'openFifoMemoCr', label: 'Open 01-Apr-25 FIFO Memo (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'closeBookedFifoCr', label: 'Close 31-Mar-26 Booked [FIFO] (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'closeWacMemoCr', label: 'Close 31-Mar-26 WAC Memo (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          stockClass: 'Raw Material (Coking Coal & Iron Ore)',
          qtyMt: 42000,
          openWacCr: 45.0,
          openFifoMemoCr: 46.8,
          closeBookedFifoCr: 56.0,
          closeWacMemoCr: 52.0,
        },
        {
          stockClass: 'Work-in-Progress (Hot Metal & Semis)',
          qtyMt: 8500,
          openWacCr: 12.0,
          openFifoMemoCr: 12.4,
          closeBookedFifoCr: 14.5,
          closeWacMemoCr: 13.8,
        },
        {
          stockClass: 'Finished Steel (Billets & Rolled Coils)',
          qtyMt: 16200,
          openWacCr: 28.0,
          openFifoMemoCr: 28.8,
          closeBookedFifoCr: 34.0,
          closeWacMemoCr: 32.2,
        },
      ],
      footnote:
        'Physical stock counts conducted 31 March 2026 reconciled 100% to bin cards. Totals: Open WAC = ₹85.00 Cr | Open FIFO Memo = ₹88.00 Cr | Close Booked [FIFO] = ₹104.50 Cr | Close WAC Memo = ₹98.00 Cr. ERP Costing Module switched to FIFO effective 01 April 2025 per internal Plant Controller instruction; Draft Note 2.4 carries no policy-change disclosure or retrospective opening restatement.',
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Raipur Captive Railway Siding Lease Renewal & Weighbridge Calibration Certificate',
      category: 'Plant Operations (Routine)',
      date: '22 March 2026',
      kind: 'document',
      issuer: 'South East Central Railway / Dept. of Legal Metrology, Raipur',
      referenceNo: 'SECR-SIDING-2026-19',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine annual railway siding access fee (₹1.20 Cr) and statutory weighbridge calibration are properly accrued in both FY 2024–25 and FY 2025–26 with zero SA 510 impact.',
      summary:
        'Annual renewal certificate for Raipur private rail siding access and Legal Metrology electronic weighbridge calibration verification.',
      sections: [
        {
          heading: 'Annual Siding Access & Calibration Status',
          paragraphs: [
            'Annual siding maintenance and haulage access fee of ₹1.20 Cr paid cleanly in Q1 each year and matched across FY 2024–25 and FY 2025–26. Both 120-MT electronic rail weighbridges calibrated accurately within statutory tolerances.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Corporate Social Responsibility (CSR) & Plant Canteen Welfare Compliance Schedule',
      category: 'Statutory Welfare (Routine)',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine ₹1.45 Cr CSR spend and ₹0.48 Cr canteen subsidy reconciled 100% to bank advices and Form CSR-2 with zero opening balance or policy error.',
      summary:
        'Annual schedule of Section 135 CSR disbursements and employee canteen welfare subsidies at Raipur works.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'program', label: 'Welfare / CSR Program', type: 'text' },
        { key: 'partner', label: 'Implementing Agency', type: 'text' },
        { key: 'amountCr', label: 'Disbursed (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Verification Status', type: 'text' },
      ],
      rows: [
        { program: 'Rural Mobile Health Clinics (Chhattisgarh)', partner: 'Dandakaranya Medical Trust', amountCr: 0.95, status: 'Vouched & Reconciled' },
        { program: 'Vocational Welding & ITI Skill Lab', partner: 'Raipur Industrial Skill Foundation', amountCr: 0.50, status: 'Vouched & Reconciled' },
        { program: 'Subsidized Worker Canteen Operations', partner: 'Vindhya Employee Welfare Co-op', amountCr: 0.48, status: 'Vouched & Reconciled' },
      ],
      footnote: 'All disbursements match opening/closing bank schedules cleanly. Zero unrecorded liabilities.',
    },
  ],

  calculations: [
    {
      id: 'calc-om',
      stage: 'risk-materiality',
      title: 'Overall Materiality Benchmark (SA 320)',
      prompt:
        'Vindhya Steel Ltd. reports FY 2025–26 Draft PBT of ₹80.00 Cr. Under your firm’s benchmark policy, Overall Materiality is 5% of Draft PBT. Compute Overall Materiality (in ₹ Crore).',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 4.00).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 4.0,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-02'],
      solutionSteps:
        'FY 2025–26 Draft PBT = ₹80.00 Cr.\nOverall Materiality (5% of Draft PBT) = 5% × ₹80.00 Cr = ₹4.00 Cr (Performance Materiality at 75% = ₹3.00 Cr).',
    },
    {
      id: 'calc-unrecorded-ap',
      stage: 'testing',
      title: 'Opening Trade Payables Variance (EX-02 vs. EX-04)',
      prompt:
        'Cross-check all six creditor lines in EX-04 against the 01 April 2025 Opening Trial Balance (EX-02), March 2025 GRNs, and May 2025 National Industrial Bank clearances. Compute the TOTAL unrecorded opening Trade Payables understatement (in ₹ Crore).',
      formatHint: 'Enter total understatement in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 20.0,
      tolerance: 0.1,
      weight: 2.0,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      solutionSteps:
        'Book Opening Trade Payables (EX-01 & EX-02) = ₹42.00 Cr.\nIndependent Vendor Statements & March 2025 GRNs (EX-04):\n• AP-01 Kalinga Coking Coal: ₹16.00 Cr actual − ₹4.50 Cr booked = ₹11.50 Cr (GRN-25-884 dated 24 Mar 2025)\n• AP-02 Mahanadi Ferro Alloys: ₹11.50 Cr actual − ₹3.00 Cr booked = ₹8.50 Cr (GRN-25-901 dated 29 Mar 2025)\n• AP-03 to AP-06: ₹0.00 Cr variance.\nTotal Unrecorded Opening Liability = ₹11.50 Cr + ₹8.50 Cr = ₹20.00 Cr (5.00× Overall Materiality!).',
    },
    {
      id: 'calc-policy-overstatement',
      stage: 'testing',
      title: 'Closing Inventory Valuation Variance Relative to Prior-Year Basis (EX-01, EX-02, EX-05)',
      prompt:
        'Cross-check EX-01 Note 2.4 against the ERP valuation parameters in EX-02 and the Stores Valuation Schedule in EX-05. Compute the FY 2025–26 Closing Inventory valuation difference (in ₹ Crore) between the Draft 31 March 2026 booked basis and the basis disclosed in FY 2024–25.',
      formatHint: 'Enter valuation difference in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 6.5,
      tolerance: 0.1,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      solutionSteps:
        'EX-01 Note 2.4 mandates Weighted Average Cost (WAC), yielding 01-Apr-2025 Opening Inventory = ₹85.00 Cr.\nEX-02 & EX-05 show management silently switched ERP costing to FIFO effective 01-Apr-2025:\n• Closing Inventory 31-Mar-2026 Booked (FIFO) = ₹104.50 Cr\n• Closing Inventory 31-Mar-2026 Consistent Policy (WAC) = ₹98.00 Cr\nOverstatement of Closing Inventory & Draft PBT = ₹104.50 Cr − ₹98.00 Cr = ₹6.50 Cr (plus ₹3.00 Cr un-restated opening FIFO gap of ₹88.00 − ₹85.00 Cr).',
    },
    {
      id: 'calc-adjusted-pbt',
      stage: 'testing',
      title: 'Restated FY 2025–26 Profit Before Tax (Combined Adjustments)',
      prompt:
        'Starting from Draft FY 2025–26 PBT (₹80.00 Cr), compute Vindhya Steel’s Restated FY 2025–26 PBT (in ₹ Crore) after adjusting for: (1) any prior-period March 2025 purchases in EX-04 erroneously charged to FY 2025–26 COGS, and (2) any closing inventory valuation overstatement relative to the prior-year basis across EX-01, EX-02, and EX-05.',
      formatHint: 'Enter Restated PBT in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 93.5,
      tolerance: 0.1,
      weight: 1.5,
      referenceExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      solutionSteps:
        'Draft FY 2025–26 PBT = ₹80.00 Cr.\n(+) Shift ₹20.00 Cr of March 2025 coal/ferro purchases out of FY26 COGS back to FY 2024–25 (Opening Retained Earnings reduced from ₹140.00 Cr to ₹120.00 Cr): +₹20.00 Cr.\n(−) Reverse unauthorized FIFO closing inventory inflation (₹104.50 Cr → ₹98.00 Cr WAC): −₹6.50 Cr.\nRestated FY 2025–26 PBT = ₹80.00 Cr + ₹20.00 Cr − ₹6.50 Cr = ₹93.50 Cr.',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Inspect creditor reconciliations, March 2025 GRNs, May 2025 bank clearances, and stores valuation schedules across EX-01 to EX-07, compute the quantified adjustments, and record Condition, Criteria, and Effect.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-kalinga',
        referenceCode: 'AP-01 (Kalinga Coking Coal)',
        area: 'Opening Payables Cut-Off (EX-04)',
        description: 'Kalinga Coking Coal Pvt. Ltd. — Book ₹4.50 Cr vs. Statement ₹16.00 Cr',
        recordedAmountLabel: '₹4.50 Cr (Open Book)',
        vouchingResult:
          'Raipur Gate GRN-25-884 dated 24 Mar 2025 and Invoice KCC/24-25/912 prove ₹11.50 Cr of coking coal arrived 7 days before year-end but was omitted from FY25 payables. SBI-RTGS-7712 paid all ₹16.00 Cr on 12 May 2025, charging ₹11.50 Cr wrongly to FY26 purchases.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-mahanadi',
        referenceCode: 'AP-02 (Mahanadi Ferro Alloys)',
        area: 'Opening Payables Cut-Off (EX-04)',
        description: 'Mahanadi Ferro Alloys Ltd. — Book ₹3.00 Cr vs. Statement ₹11.50 Cr',
        recordedAmountLabel: '₹3.00 Cr (Open Book)',
        vouchingResult:
          'Raipur Gate GRN-25-901 dated 29 Mar 2025 and Invoice MFA/24-25/448 confirm ₹8.50 Cr ferro-silicon received before cut-off was excluded from 31 Mar 2025 AP. Settled via SBI-RTGS-8041 on 19 May 2025 and booked as FY26 COGS.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-ap-clean',
        referenceCode: 'AP-03 to AP-06 (Verified Vendors)',
        area: 'Clean Opening Payables Pool (EX-04)',
        description: 'Narmada Refractories, Korba Power, Bastar Iron & 14 MSMEs',
        recordedAmountLabel: '₹34.50 Cr (100% Verified)',
        vouchingResult:
          'All four lines (₹10.50 + ₹9.00 + ₹8.00 + ₹7.00 = ₹34.50 Cr) matched vendor confirmations 100% and cleared National Industrial Bank bank accounts between 04 Apr and 30 Apr 2025 with zero unrecorded GRNs.',
        linkedExhibitId: 'ex-04',
        hasException: false,
      },
      {
        id: 'smp-inventory-policy',
        referenceCode: 'INV-VAL (EX-01 + EX-02 + EX-05)',
        area: 'Inventory Valuation & Note 2.4 Check',
        description: 'Raw Material, WIP & Finished Steel — ₹85.00 Cr Open / ₹104.50 Cr Draft Close',
        recordedAmountLabel: '₹104.50 Cr (Draft Close)',
        vouchingResult:
          'Cross-check findings: EX-01 Note 2.4 specifies Weighted Average Cost (WAC = ₹85.00 Cr opening). EX-02 ERP metadata reflects INV-VAL-PARAM switched to FIFO_STD effective 01 Apr 2025. EX-05 shows 31 Mar 2026 closing stock at ₹104.50 Cr (FIFO) vs. ₹98.00 Cr (WAC) and 01 Apr 2025 opening stock at ₹85.00 Cr (WAC) vs. ₹88.00 Cr (FIFO memo), with no restatement or policy-change note.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
      {
        id: 'smp-routine-distractors',
        referenceCode: 'EX-06 & EX-07 (Siding & CSR)',
        area: 'Routine Operating Expenses',
        description: 'Railway Siding Lease (₹1.20 Cr) & CSR/Canteen Welfare (₹1.93 Cr)',
        recordedAmountLabel: '₹3.13 Cr (Vouched)',
        vouchingResult:
          'Annual siding fee, weighbridge calibration, CSR disbursements, and canteen subsidies reconciled cleanly to bank statements and prior-year accruals. Zero exceptions.',
        linkedExhibitId: 'ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-predecessor-lien',
        title: 'Finding 1 — Mandatory Predecessor Communication & Unpaid Fee Lien Protocol',
        prompt:
          'Document Condition (EX-03 onboarding request & CA Iyer’s correspondence), Criteria (SA 510 ¶6 & Code of Ethics Clause 8), and Effect (independent alternative procedures).',
        conditionPlaceholder:
          'Describe CFO’s skip request, mandatory Clause 8 inquiry, and CA Iyer’s fee-lien refusal...',
        criteriaPlaceholder:
          'Cite SA 510 ¶6, ICAI Code of Ethics Clause 8, and ban on debt collection...',
        effectPlaceholder:
          'State how alternative procedures replaced predecessor working papers...',
        modelCondition:
          'CFO Rajesh Kulkarni asked the incoming firm to skip contacting predecessor Engagement Partner Suresh Iyer and accept 01 Apr 2025 opening balances without review (EX-03). After mandatory written clearance was sent, CA Iyer reported no professional objection but refused working-paper access citing ₹12.00 Lakh unpaid FY 2024–25 fees.',
        modelCriteria:
          'ICAI Code of Ethics Clause 8 (Part I, First Schedule) and SA 510 ¶6 forbid accepting/starting without predecessor communication. When working papers are blocked over unpaid fees, the incoming auditor must NOT act as a debt collector and must perform independent alternative procedures under SA 510 ¶6(c) / ¶A4–A7.',
        modelEffect:
          'Independent alternative procedures across EX-04 and EX-05 obtained sufficient appropriate evidence directly from GRNs, vendor statements, and bank advices—preventing blind reliance on prior-year work.',
      },
      {
        id: 'fnd-opening-liability',
        title: 'Finding 2 — Opening Trade Payables Cut-Off & Comparative Impact',
        prompt:
          'Document Condition (EX-04 March 2025 GRNs vs. 01 Apr 2025 Trial Balance), Criteria (SA 510 ¶11, Ind AS 8, SA 705), and Effect.',
        conditionPlaceholder:
          'Detail supplier GRNs omitted at 31 Mar 2025 and settled in May 2025...',
        criteriaPlaceholder:
          'Cite SA 510 ¶11 (opening misstatement affecting current FS) and Ind AS 8 retrospective restatement...',
        effectPlaceholder:
          'Quantify impact on Opening Payables, Opening Equity, FY26 COGS/PBT, and Opinion...',
        modelCondition:
          'Alternative procedures (EX-04) established that ₹11.50 Cr from Kalinga Coking Coal (GRN-25-884, 24 Mar 2025) and ₹8.50 Cr from Mahanadi Ferro Alloys (GRN-25-901, 29 Mar 2025)—totaling ₹20.00 Cr—were omitted from 31 Mar 2025 Trade Payables (₹42.00 Cr instead of ₹62.00 Cr), paid in May 2025, and wrongly expensed in FY 2025–26.',
        modelCriteria:
          'Under SA 510 ¶11 and Ind AS 8, a material prior-period misstatement affecting current-period financial statements (comparatives and FY26 COGS/PBT) requires retrospective restatement of opening balances/comparatives; otherwise, a Qualified or Adverse Opinion under SA 705 is mandatory.',
        modelEffect:
          'At ₹20.00 Cr (5.00× Overall Materiality of ₹4.00 Cr), Opening Payables are understated by ₹20.00 Cr, Opening Retained Earnings overstated by ₹20.00 Cr, and FY 2025–26 Draft PBT understated by ₹20.00 Cr.',
      },
      {
        id: 'fnd-policy-twist',
        title: 'Finding 3 — Cross-Exhibit Inventory & Policy Consistency Check',
        prompt:
          'Document any secondary opening-balance or policy-consistency issue uncovered by cross-checking EX-01, EX-02, and EX-05 (Condition, Criteria, and Quantified Effect).',
        conditionPlaceholder:
          'Compare prior-year Note 2.4 basis (EX-01) with EX-02 ERP parameters and EX-05 valuation schedules...',
        criteriaPlaceholder:
          'Cite relevant SA 510 and Ind AS 8 / Ind AS 2 rules...',
        effectPlaceholder:
          'Quantify closing inventory / PBT / opening balance effects...',
        modelCondition:
          'EX-01 Note 2.4 mandates Weighted Average Cost (WAC = ₹85.00 Cr opening), whereas EX-02 and EX-05 show Vindhya Steel silently changed ERP stock valuation to FIFO effective 01 Apr 2025—booking closing inventory at ₹104.50 Cr FIFO vs. ₹98.00 Cr WAC without restating opening inventory (₹85.00 Cr WAC vs. ₹88.00 Cr FIFO) or adding any Ind AS 8 disclosure.',
        modelCriteria:
          'Under SA 510 ¶8 & ¶12 and Ind AS 8, accounting policies reflected in opening balances must be consistently applied in the current period, or any justified change must be retrospectively restated and disclosed; failure mandates a Qualified or Adverse Opinion under SA 705.',
        modelEffect:
          'FY 2025–26 Closing Inventory and Draft PBT are overstated by ₹6.50 Cr (1.63× OM), making Net Restated PBT ₹93.50 Cr (80.00 + 20.00 − 6.50) and reinforcing a Qualified Opinion.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-predecessor',
      stage: 'risk-materiality',
      title: 'SA 510 ¶6 & Code of Ethics Clause 8 — Predecessor Communication',
      context:
        'CFO Rajesh Kulkarni (EX-03) tells you not to contact outgoing auditor Engagement Partner Suresh Iyer ("too slow") and simply start auditing from 01 April 2025.',
      prompt:
        'What is your mandatory ethical and auditing response before accepting / starting the engagement?',
      options: [
        {
          id: 'opt-pred-refuse-contact',
          text: 'Obtain client authorization to write to Engagement Partner Suresh Iyer (Code of Ethics Clause 8 & SA 510 ¶6), review FY 2024–25 FS/report, and request working-paper access.',
        },
        {
          id: 'opt-pred-accept-apr1',
          text: 'Accept the engagement immediately and start from 01 April 2025 without contacting CA Iyer, relying solely on his signed Unmodified Audit Report in EX-01.',
        },
        {
          id: 'opt-pred-oral-only',
          text: 'Accept the engagement now and place an informal phone call to CA Iyer after year-end fieldwork is complete, avoiding written client authorization so client relations stay smooth.',
        },
        {
          id: 'opt-pred-disclaimer-skip',
          text: 'Skip contacting CA Iyer and pre-commit to an Emphasis of Matter paragraph stating opening balances were audited by another firm.',
        },
      ],
      correctOptionId: 'opt-pred-refuse-contact',
      relevantExhibitIds: ['ex-01', 'ex-03'],
      weight: 1.0,
      standardReference: 'SA 510 ¶6 & ICAI Code of Ethics Clause 8',
      debriefExplanation:
        'Under **ICAI Code of Ethics (Clause 8, Part I, First Schedule)** and **SA 510 ¶6**, a successor auditor MUST communicate in writing with the outgoing auditor before accepting the appointment (professional misconduct if skipped!) and request client-authorized access to prior working papers alongside reading the most recent audited financial statements and report (`EX-01`).',
    },
    {
      id: 'dec-fee-lien',
      stage: 'risk-materiality',
      title: 'Unpaid Audit Fee Lien & Independent Alternative Procedures (SA 510 ¶6)',
      context:
        'Engagement Partner Suresh Iyer confirms no professional objection under Clause 8, but refuses access to his FY 2024–25 working papers until Vindhya Steel pays his overdue ₹12.00 Lakh statutory audit fee (EX-03).',
      prompt:
        'How must Deshmukh & Associates respond when the predecessor withholds working papers over unpaid fees?',
      options: [
        {
          id: 'opt-lien-alternative',
          text: 'Do not act as a fee collector; proceed with SA 510 ¶6 alternative procedures (prior FS, opening vendor statements, pre-year-end GRNs, subsequent payments, and policy consistency).',
        },
        {
          id: 'opt-lien-debt-collect',
          text: 'Suspend the FY 2025–26 audit and instruct Vindhya Steel’s Board that fieldwork cannot begin until CA Iyer’s overdue ₹12.00 Lakh statutory fee bill is settled in full.',
        },
        {
          id: 'opt-lien-skip-opening',
          text: 'Document an SA 580 management representation blaming CA Iyer’s lien, skip all opening-balance verification procedures completely, and issue an automatic Disclaimer of Opinion on closing balances.',
        },
        {
          id: 'opt-lien-accept-prior-report',
          text: 'Treat CA Iyer’s clean FY 2024–25 audit report (EX-01) as sufficient evidence for all opening balances without further testing.',
        },
      ],
      correctOptionId: 'opt-lien-alternative',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      weight: 1.0,
      standardReference: 'SA 510 ¶6 & ¶A4–A7; Code of Ethics Clause 8',
      debriefExplanation:
        'An incoming auditor cannot act as a fee-collection agent for a predecessor’s unpaid invoice (nor delay statutory duties indefinitely). Under **SA 510 ¶6** (`¶A4–A7`), when prior working papers are unavailable, you obtain sufficient appropriate evidence independently through **alternative procedures**: subsequent collections/payments (`EX-04`), prior-year cut-off GRNs, and policy/valuation schedules (`EX-05`).',
    },
    {
      id: 'dec-policy-twist',
      stage: 'testing',
      title: 'Cross-Exhibit Opening Audit Findings — Synthesis & Classification',
      context:
        'You have completed your alternative procedures across EX-01, EX-02, EX-04, EX-05, EX-06, and EX-07. Select the diagnosis that accurately captures ALL material SA 510 misstatements.',
      prompt:
        'Which conclusion accurately reflects your cross-exhibit audit across EX-01 through EX-07?',
      options: [
        {
          id: 'opt-twist-both',
          text: 'Flag BOTH: ₹20.00 Cr unrecorded opening Trade Payables (Kalinga ₹11.50 Cr + Mahanadi ₹8.50 Cr = 5.00× OM) AND silent WAC→FIFO switch (+₹6.50 Cr FY26 PBT = 1.63× OM, ₹3.00 Cr opening gap, no Ind AS 8 disclosure).',
        },
        {
          id: 'opt-twist-payables-only',
          text: 'Flag ONLY the ₹20.00 Cr unrecorded Trade Payables (EX-04), because opening Inventory (₹85.00 Cr) in EX-02 agrees identically to EX-01 (₹85.00 Cr) and physical counts reconciled 100%.',
        },
        {
          id: 'opt-twist-zero-error',
          text: 'Log zero current-year misstatements because all ₹20.00 Cr of Kalinga and Mahanadi payables were cleared in May 2025 and FIFO is permissible under Ind AS 2.',
        },
        {
          id: 'opt-twist-csr-siding',
          text: 'Flag only the ₹6.50 Cr inventory variance and the ₹1.20 Cr railway siding fee in EX-06 while ignoring Kalinga and Mahanadi payables since both invoices were settled in May 2025 without supplier disputes.',
        },
      ],
      correctOptionId: 'opt-twist-both',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 510 ¶6, ¶8, ¶11, ¶12; Ind AS 8',
      debriefExplanation:
        'Crucial cross-exhibit discovery! Simply checking that `01-Apr-2025` Opening Inventory (`₹85.00 Cr`) matches `EX-01` misses **SA 510 ¶8** (consistency of accounting policies). Cross-checking `EX-01` Note 2.4 (**WAC**) against `EX-02` ERP params (`FIFO_STD`) and `EX-05` (`₹104.50 Cr` FIFO vs `₹98.00 Cr` WAC) exposes a `₹6.50 Cr` PBT inflation (`1.63× OM`) on top of the `₹20.00 Cr` unrecorded opening liability (`5.00× OM`)!',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s "Paid in May & Allowed Under Ind AS 2" Pushback',
      context:
        'In the audit committee briefing, CFO Rajesh Kulkarni defends both items with technical-sounding partial truths.',
      dialogue: [
        {
          speaker: 'Rajesh Kulkarni',
          role: 'Chief Financial Officer, Vindhya Steel Ltd.',
          statement:
            'Be practical! First, those ₹20.00 Cr Kalinga and Mahanadi invoices were booked and paid in May 2025—so by 31 March 2026 our closing Balance Sheet payables and cash are 100% right! Just leave it in current-year results and issue a clean report without touching comparatives. Second, FIFO is an accepted formula under Ind AS 2, and ₹6.50 Cr is barely 1% of our ₹620 Cr revenue—clearly immaterial!',
        },
      ],
      prompt: 'Choose the sharpest SA 510 / Ind AS 8 rebuttal against both arguments.',
      options: [
        {
          id: 'opt-conf1-rebut',
          text: 'Omitting ₹20.00 Cr GRNs distorts comparatives and FY26 PBT by 5.00× OM (SA 510 ¶11, Ind AS 8); silent WAC→FIFO switch inflates FY26 PBT by ₹6.50 Cr (1.63× OM of ₹4.00 Cr, SA 510 ¶8/¶12).',
        },
        {
          id: 'opt-conf1-compromise-ap',
          text: 'Accept the CFO’s point on the ₹20.00 Cr payables since closing 2026 net assets are unaffected, and require adjustment solely for the ₹6.50 Cr FIFO inventory difference.',
        },
        {
          id: 'opt-conf1-compromise-fifo',
          text: 'Allow the silent WAC-to-FIFO switch because ₹6.50 Cr is ~1% of ₹620 Cr revenue and FIFO is allowed under Ind AS 2, while modifying only for the ₹20.00 Cr unrecorded payables.',
        },
        {
          id: 'opt-conf1-eom-clean',
          text: 'Issue an Unmodified Opinion with an Emphasis of Matter paragraph describing both the May 2025 vendor payments and the FIFO transition in Note 2.4 without requiring any comparative Equity restatement.',
        },
      ],
      correctOptionId: 'opt-conf1-rebut',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 510 ¶8, ¶11, ¶12; SA 320; Ind AS 8',
      debriefExplanation:
        'Why the CFO’s argument fails despite partial truth: yes, closing 2026 payables settled—but **SA 510 ¶11** focuses on whether opening misstatements **materially affect the current period’s financial statements** (which includes P&L/COGS distortion of `₹20.00 Cr` and comparative Equity/Payables under **SA 710**). Similarly, **Ind AS 2** permits FIFO only when applied consistently or changed validly under **Ind AS 8**, and `₹6.50 Cr` is `1.63×` Overall Materiality (`₹4.00 Cr`)!',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Partner Review: Disclaimer vs. Adverse vs. Qualified Opinion',
      context:
        'Management still refuses retrospective Ind AS 8 restatement and policy disclosure. Your Quality Review Partner challenges your choice of audit opinion.',
      dialogue: [
        {
          speaker: 'Engagement Partner Meera Nair, FCA',
          role: 'Engagement Quality Control Reviewer (EQCR)',
          statement:
            'Hold on—think carefully about SA 705 before signing. On one hand, Engagement Partner Suresh Iyer withheld his entire FY 2024–25 working-paper file—doesn’t that missing file create an inability to obtain evidence forcing a Disclaimer of Opinion under SA 510 ¶10? On the other hand, if we found two separate issues (₹20 Cr payables + ₹6.50 Cr inventory policy), shouldn’t we jump straight to an Adverse Opinion?',
        },
      ],
      prompt: 'Which SA 510 & SA 705 opinion conclusion is legally and technically exact?',
      options: [
        {
          id: 'opt-conf2-qualified',
          text: 'Qualified Opinion (SA 510 ¶11–12, SA 705 ¶7): NOT Disclaimer (alternative procedures quantified ₹20.00 Cr & ₹6.50 Cr) and NOT Adverse (isolated to Payables/COGS, Inventory & Equity).',
        },
        {
          id: 'opt-conf2-disclaimer',
          text: 'Issue a Disclaimer of Opinion under SA 510 ¶10 because any refusal by a predecessor auditor to share working papers automatically creates a pervasive scope limitation.',
        },
        {
          id: 'opt-conf2-adverse',
          text: 'Issue an Adverse Opinion because having both a ₹20.00 Cr payables error and a ₹6.50 Cr inventory policy error makes the entire ₹449.00 Cr Balance Sheet unreliable across PPE, Debt, Cash, and Revenue.',
        },
        {
          id: 'opt-conf2-other-matter',
          text: 'Issue an Unmodified Opinion with an Other Matter paragraph (SA 706) noting that CA Iyer audited FY 2024–25 and management absorbed both the payables and inventory adjustments silently.',
        },
      ],
      correctOptionId: 'opt-conf2-qualified',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 510 ¶11, ¶12; SA 705 ¶7',
      debriefExplanation:
        'Classic CA Final distinction! **Not a Disclaimer** (`SA 510 ¶10` applies only when alternative procedures FAIL to yield sufficient appropriate evidence; here `EX-04` and `EX-05` proved the exact figures). **Not Adverse** (`SA 705` reserves Adverse for misstatements that are *both* material and *pervasive*—here `₹20.00 Cr` and `₹6.50 Cr` are material, quantified, and isolated to Trade Payables/COGS, Inventories, and comparative Retained Earnings, leaving PPE, Debt, Cash, and Revenue reliable). Therefore, a **Qualified Opinion ("Except for...")** under **SA 510 ¶11–12** and **SA 705 ¶7** is strictly required!',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa510-working-and-report',
      title: 'SA 510 Opening Balance Working Paper & Draft Audit Report Paragraphs',
      prompt:
        'Prepare a formal **Opening Balance Verification Working Paper & Draft Statutory Audit Report Modification** for Vindhya Steel Ltd. (FY 2025–26; Draft PBT ₹80.00 Cr; Overall Materiality ₹4.00 Cr; Performance Materiality ₹3.00 Cr). Your submission MUST include:\n' +
        '1. **Predecessor & Alternative Procedures Protocol**: Document SA 510 ¶6 / Code of Ethics Clause 8 communication, refusal to act as a debt collector for CA Iyer’s ₹12.00 Lakh fee lien, and independent procedures performed (`EX-04`, `EX-05`).\n' +
        '2. **Opening Balance & Policy Consistency Schedule**: Reconcile `AP-01` (₹11.50 Cr) + `AP-02` (₹8.50 Cr) = **₹20.00 Cr** unrecorded opening payables (`₹42.00 Cr → ₹62.00 Cr`; Opening Equity `₹140.00 Cr → ₹120.00 Cr`) AND the silent **WAC → FIFO** inventory policy switch (`₹104.50 Cr → ₹98.00 Cr` = **₹6.50 Cr** overstatement; Opening `₹85.00 Cr` WAC vs `₹88.00 Cr` FIFO), deriving **Restated PBT of ₹93.50 Cr**.\n' +
        '3. **Draft "Qualified Opinion" & "Basis for Qualified Opinion" Paragraphs**: Draft the formal report wording under **SA 510 ¶11–12** and **SA 705 (Revised)** explaining why the misstatements are material (`5.00×` and `1.63× OM`) yet not pervasive, plus **Other Matter** reference to the predecessor auditor (`SA 710`).',
      guidanceNote:
        'Include exact vendor references (GRN-25-884, GRN-25-901), Rupee schedules, restated opening/closing figures, and formal statutory report prose.',
      recommendedWords: '450–700 words',
      minWordCount: 315,
      modelAnswer: [
        'WORKPAPER WP-SA510-OB — OPENING BALANCE & POLICY CONSISTENCY MEMORANDUM',
        'Client: Vindhya Steel Ltd. (FY 2025–26) | Draft PBT: ₹80.00 Cr | Overall Materiality (5%): ₹4.00 Cr | PM (75%): ₹3.00 Cr',
        '1. Predecessor Communication & Fee-Lien Protocol (SA 510 ¶6 & Code of Ethics Clause 8): Management’s request to skip communicating with Engagement Partner Suresh Iyer was rejected. Written Clause 8 inquiry was dispatched; CA Iyer expressed no professional objection but withheld FY 2024–25 working papers citing ₹12.00 Lakh unpaid audit fees. Deshmukh & Associates declined to act as a fee collector and executed independent alternative procedures under SA 510 ¶6(c) (EX-04 & EX-05).',
        '2. Quantified Opening Balance & Policy Findings:',
        '• (a) Unrecorded Opening Trade Payables (₹20.00 Cr — 5.00× OM): EX-04 vendor confirmations, Raipur gate GRN-25-884 (Kalinga Coking Coal, 24 Mar 2025, ₹11.50 Cr) and GRN-25-901 (Mahanadi Ferro Alloys, 29 Mar 2025, ₹8.50 Cr), and May 2025 National Industrial Bank clearances prove 01 Apr 2025 Trade Payables were understated by ₹20.00 Cr (₹42.00 Cr booked vs. ₹62.00 Cr actual). Opening Retained Earnings was overstated by ₹20.00 Cr (₹140.00 Cr → ₹120.00 Cr), and FY 2025–26 COGS was overstated (Draft PBT understated) by ₹20.00 Cr when paid/booked in May 2025.',
        '• (b) Accounting Policy Inconsistency — WAC to FIFO (₹6.50 Cr — 1.63× OM): Cross-checking EX-01 Note 2.4 (WAC), EX-02 ERP parameter (FIFO_STD effective 01 Apr 2025), and EX-05 shows an unapproved, undisclosed change in inventory costing from WAC to FIFO, inflating 31 Mar 2026 closing inventory from ₹98.00 Cr (WAC) to ₹104.50 Cr (FIFO) (+₹6.50 Cr PBT overstatement), while leaving 01 Apr 2025 opening inventory un-restated at ₹85.00 Cr WAC (vs. ₹88.00 Cr FIFO).',
        '• Net Impact Summary: Restated FY 2025–26 PBT = ₹80.00 Cr + ₹20.00 Cr (prior-period COGS shift) − ₹6.50 Cr (revert to WAC) = **₹93.50 Cr**. Because both misstatements are isolated to Payables/COGS, Inventories, and comparative Equity while PPE (₹234 Cr), Revenue (₹620 Cr), Cash (₹29 Cr), and Term Loans (₹123 Cr) remain verified, the effects are **material but NOT pervasive**.',
        '3. DRAFT INDEPENDENT AUDITOR’S REPORT EXTRACT (SA 510 ¶11–12 & SA 705)',
        'Qualified Opinion: "In our opinion and to the best of our information and according to the explanations given to us, EXCEPT FOR the effects of the matters described in the Basis for Qualified Opinion section of our report, the aforesaid standalone financial statements give the information required by the Companies Act, 2013 in the manner so required and give a true and fair view in conformity with Ind AS..."',
        'Basis for Qualified Opinion: "(1) Opening Trade Payables as at 01 April 2025 were understated by ₹20.00 Crore (Opening Retained Earnings overstated by ₹20.00 Crore) due to omission of March 2025 raw-material receipts (₹11.50 Crore and ₹8.50 Crore) subsequently expensed during FY 2025–26, distorting corresponding FY 2024–25 comparatives and understating current-year PBT by ₹20.00 Crore without Ind AS 8 restatement. (2) Contrary to Note 2.4 of FY 2024–25 (Weighted Average Cost), the Company switched inventory valuation to FIFO effective 01 April 2025 without Ind AS 8 disclosure or comparative restatement, overstating closing inventories and FY 2025–26 PBT by ₹6.50 Crore. Net of both matters, FY 2025–26 PBT is understated by ₹13.50 Crore (Restated PBT ₹93.50 Crore vs. reported ₹80.00 Crore)."',
        'Other Matter (SA 710): "The financial statements of Vindhya Steel Ltd. for the year ended 31 March 2025 were audited by the predecessor auditor who expressed an unmodified opinion on 28 May 2025."',
      ],
      keyTerms: [
        { term: 'Clause 8', aliases: ['SA 510 ¶6', 'Suresh Iyer', 'debt collector', 'alternative procedures'], rubricPointId: 'rub-ethics-lien', minOccurrences: 1 },
        { term: '20.00', aliases: ['11.50', '8.50', 'GRN-25-884', 'GRN-25-901', '62.00'], rubricPointId: 'rub-payables-math', minOccurrences: 1 },
        { term: 'WAC', aliases: ['FIFO', '6.50', '98.00', '104.50', 'Ind AS 8'], rubricPointId: 'rub-policy-twist', minOccurrences: 1 },
        { term: '93.50', aliases: ['13.50', '120.00'], rubricPointId: 'rub-policy-twist', minOccurrences: 1 },
        { term: 'Qualified Opinion', aliases: ['Except for', 'SA 510 ¶11', 'SA 705', 'not pervasive'], rubricPointId: 'rub-opinion-draft', minOccurrences: 1 },
        { term: 'Other Matter', aliases: ['SA 710', '28 May 2025'], rubricPointId: 'rub-other-matter', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-ethics-lien',
          criterion: 'Predecessor Communication & Fee-Lien Protocol',
          detail: 'Enforces Clause 8 & SA 510 ¶6 inquiry, refuses debt-collector role on ₹12.00 Lakh fee lien, and relies on alternative procedures.',
          maxPoints: 5,
        },
        {
          id: 'rub-payables-math',
          criterion: '₹20.00 Cr Opening Trade Payables & Equity/COGS Trace',
          detail: 'Quantifies Kalinga (₹11.50 Cr, GRN-25-884) + Mahanadi (₹8.50 Cr, GRN-25-901) = ₹20.00 Cr (5.00× OM) and traces impact to Opening Equity (₹120 Cr) and FY26 COGS.',
          maxPoints: 7,
        },
        {
          id: 'rub-policy-twist',
          criterion: 'Hidden Twist — WAC → FIFO Policy Inconsistency Math',
          detail: 'Identifies silent switch from WAC (EX-01) to FIFO (EX-02/EX-05), quantifies ₹6.50 Cr closing overstatement (₹104.50 − ₹98.00 Cr), and computes Restated PBT ₹93.50 Cr.',
          maxPoints: 7,
        },
        {
          id: 'rub-opinion-draft',
          criterion: 'Draft Qualified Opinion & Basis Paragraphs (SA 510 ¶11 & SA 705)',
          detail: 'Drafts formal "Except for..." Qualified Opinion & Basis paragraphs stating exact amounts and explaining material, not pervasive rationale.',
          maxPoints: 8,
        },
        {
          id: 'rub-other-matter',
          criterion: 'Predecessor Reference (Other Matter Paragraph — SA 710)',
          detail: 'Includes separate Other Matter paragraph identifying predecessor audit date/unmodified report without implying reliance.',
          maxPoints: 3,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-predecessor-lien',
      title: 'SA 510 ¶6 & Code of Ethics Clause 8 — Predecessor Inquiry & Fee-Lien Refusal',
      summary:
        'Rejected CFO’s request to skip Engagement Partner Suresh Iyer; issued mandatory Clause 8 inquiry, refused to act as debt collector over his ₹12.00 Lakh unpaid fee lien, and executed independent alternative procedures.',
      provingExhibitIds: ['ex-01', 'ex-03'],
      standardReference: 'SA 510 ¶6 & ¶A4–A7; ICAI Code of Ethics Clause 8',
      detectionDecisionIds: ['dec-predecessor', 'dec-fee-lien'],
    },
    {
      id: 'iss-opening-payables',
      title: '₹20.00 Cr Unrecorded Opening Trade Payables (Kalinga & Mahanadi)',
      summary:
        'Alternative procedures on EX-04 proved GRN-25-884 (₹11.50 Cr) and GRN-25-901 (₹8.50 Cr) arrived before 31 Mar 2025 but were excluded from ₹42.00 Cr opening payables and booked into FY26 P&L when paid in May 2025 (5.00× OM).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      standardReference: 'SA 510 ¶6(c), ¶11 & Ind AS 8',
      detectionDecisionIds: ['dec-policy-twist', 'dec-conf-1'],
      detectionCalculationIds: ['calc-unrecorded-ap'],
      detectionSampleIds: ['smp-kalinga', 'smp-mahanadi'],
    },
    {
      id: 'iss-hidden-policy-twist',
      title: 'Hidden Twist — Undisclosed WAC → FIFO Inventory Policy Switch (₹6.50 Cr)',
      summary:
        'Cross-checking EX-01 Note 2.4 (WAC) against EX-02 ERP params (FIFO_STD) and EX-05 uncovered an unapproved change to FIFO inflating closing inventory & PBT by ₹6.50 Cr (₹104.50 Cr vs. ₹98.00 Cr WAC) with zero opening restatement or disclosure (Restated PBT ₹93.50 Cr).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      standardReference: 'SA 510 ¶8 & ¶12; Ind AS 8; Ind AS 2',
      detectionDecisionIds: ['dec-policy-twist', 'dec-conf-1'],
      detectionCalculationIds: ['calc-policy-overstatement', 'calc-adjusted-pbt'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      detectionSampleIds: ['smp-inventory-policy'],
    },
    {
      id: 'iss-qualified-opinion',
      title: 'Qualified Opinion ("Except for...") Under SA 510 ¶11 & SA 705 (Material, Not Pervasive)',
      summary:
        'Rejected both Disclaimer (evidence was obtained via alternative procedures) and Adverse (effects isolated to Payables/COGS, Inventories, and comparative Equity), issuing a Qualified Opinion with an Other Matter reference.',
      provingExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
      standardReference: 'SA 510 ¶11, ¶12; SA 705 ¶7; SA 710',
      detectionDecisionIds: ['dec-conf-2'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Distinguish the auditor’s obligations under Clause 8 of Part I of the First Schedule to the CA Act (Code of Ethics) from SA 510 ¶6 when replacing an outgoing auditor who refuses access to working papers due to unpaid fees.',
      standardReference: 'Code of Ethics Clause 8 & SA 510 ¶6',
      suggestedAnswer:
        'Clause 8 requires written communication with the retiring auditor before accepting the appointment to ascertain whether any professional or ethical reasons preclude acceptance (and whether undisputed audit fees remain unpaid—though non-payment of undisputed audit fees generally restricts acceptance only under applicable ICAI Council guidelines, the incoming auditor must NEVER act as a debt collector for disputed/prior fees once appointed). Separately, SA 510 ¶6 governs audit evidence for opening balances: if CA Iyer blocks access to his working papers, the successor auditor performs independent alternative procedures—such as subsequent cash receipts/payments, cut-off GRNs, third-party vendor statements, and physical/valuation rollbacks—to obtain sufficient appropriate evidence.',
    },
    {
      id: 'fu-2',
      question:
        'Why was management’s proposal—"since the ₹20.00 Cr opening invoices were booked and paid in May 2025, 31 March 2026 closing net assets are unaffected so issue a clean report"—invalid under SA 510 ¶11 and Ind AS 8?',
      standardReference: 'SA 510 ¶11, SA 710 & Ind AS 8',
      suggestedAnswer:
        'Financial statements comprise both the Balance Sheet and the Statement of Profit & Loss plus comparative figures. Charging ₹20.00 Cr of FY 2024–25 purchases into FY 2025–26 overstates current-year COGS (understating current PBT by ₹20.00 Cr = 5× Overall Materiality) while leaving comparative FY 2024–25 Trade Payables understated and Opening Retained Earnings overstated by ₹20.00 Cr. Under SA 510 ¶11, when an opening balance misstatement materially affects the current financial statements and is not properly restated/disclosed under Ind AS 8, the auditor MUST express a Qualified or Adverse Opinion.',
    },
    {
      id: 'fu-3',
      question:
        'Explain when an initial audit engagement results in a Disclaimer of Opinion (SA 510 ¶10) versus a Qualified Opinion (SA 510 ¶11–12) versus an Adverse Opinion, referencing how you evaluated Vindhya Steel’s ₹20.00 Cr liability and ₹6.50 Cr policy switch.',
      standardReference: 'SA 510 ¶10, ¶11, ¶12 & SA 705',
      suggestedAnswer:
        'A Disclaimer of Opinion under SA 510 ¶10 applies ONLY when the auditor is UNABLE to obtain sufficient appropriate audit evidence regarding opening balances and the possible effects are both material and pervasive (for example, destroyed opening stock records where no rollback is possible). Here, alternative procedures (EX-04 & EX-05) obtained sufficient appropriate evidence quantifying exact misstatements: ₹20.00 Cr unrecorded opening payables and ₹6.50 Cr inventory inflation from an undisclosed WAC-to-FIFO change (SA 510 ¶8 & ¶12). Because both known misstatements are material (5.00× and 1.63× OM) yet confined to identifiable accounts without distorting the financial statements as a whole, a Qualified Opinion ("Except for...") under SA 510 ¶11 and SA 705 ¶7 is appropriate rather than a Disclaimer or Adverse Opinion.',
    },
  ],
};
