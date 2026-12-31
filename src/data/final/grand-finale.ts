import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: The Grand Finale — Revised SA 700, SA 701, SA 705, SA 706 & SA 570
 * Case ID: grand-finale | ClientId: modified-reporting
 * Route: /audit-lab/ca-final-modified-reporting
 *
 * Designed for 45-60 minutes of realistic CA Final signing-partner reporting work.
 * All entities, lenders, counsel, and personnel are strictly fictional.
 * Every number reconciles across EX-01 through EX-06 except deliberate, documented errors.
 * Mandatory rule enforced throughout: MURGC (SA 570) is NEVER labelled as an Emphasis of Matter (SA 706).
 * Uncertain paragraph numbers and statutory limits are marked "VERIFY".
 */
export const GRAND_FINALE_CASE: FinalCaseDefinition = {
  id: 'grand-finale',
  clientId: 'modified-reporting',
  caseCode: 'FINAL-B1 · SA 700/701/705/706',
  title: 'The Grand Finale — Independent Auditor’s Report & Adverse Opinion',
  subtitle:
    'Evidence-Backed SA 701 KAM Selection, Mandatory Revised SA 700 / SA 570 (MURGC) / SA 706 (EOM) Architecture & SA 705 Adverse Opinion',
  auditType: 'Listed Entity Statutory Audit — Final Reporting & Opinion Sign-Off',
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
    clientName: 'Kaveri Spinning & Weaves Ltd. (MSE / LSE Listed)',
    entityProfile: 'Listed Textile & Yarn Manufacturer · Ind AS Standalone Financial Statements',
    roleTitle: 'Signing Review Manager — Deshmukh & Associates, Chartered Accountants',
    reportingPeriod: 'Financial Year Ended 31 March 2026',
    applicableStandards: [
      'SA 700 (Revised) — Forming an Opinion and Reporting on Financial Statements (Mandatory Section Order)',
      'SA 701 — Communicating Key Audit Matters in the Independent Auditor’s Report (Listed Entities)',
      'SA 705 (Revised) — Modifications to the Opinion in the Independent Auditor’s Report (Material & Pervasive)',
      'SA 570 (Revised) — Going Concern (Separate Material Uncertainty Related to Going Concern Section)',
      'SA 706 (Revised) — Emphasis of Matter Paragraphs and Other Matter Paragraphs',
      'SA 320, SA 450, SA 260 (Revised), Ind AS 1, Ind AS 2, Ind AS 10 & Ind AS 37',
    ],
    background: [
      'Deshmukh & Associates, Chartered Accountants, are completing the statutory audit of Kaveri Spinning & Weaves Ltd., a listed textile manufacturer preparing Ind AS financial statements for the year ended 31 March 2026.',
      'The draft standalone financial statements report Revenue of ₹628.00 Crore, Draft Profit Before Tax (PBT) of ₹48.00 Crore, Draft Equity of ₹110.00 Crore, Total Assets of ₹580.00 Crore, and Positive Working Capital of ₹90.00 Crore. Fieldwork is substantially complete, and the Board intends to approve the accounts on 25 April 2026 ahead of a crucial lender restructuring meeting.',
      'You are responsible for reviewing the underlying audit evidence—draft financial extracts, the audit differences schedule, the consortium loan agreement, Board & Audit Committee minutes, and the 12-month cash flow forecast—determining the proper opinion under SA 705, triaging Key Audit Matters under SA 701, ordering the mandatory Revised SA 700 / SA 570 / SA 706 sections, handling executive pushback, and drafting the complete Independent Auditor’s Report.',
    ],
    objectives: [
      'Reconcile all financial figures across EX-01 through EX-06, separate relevant audit evidence from routine administrative correspondence, and evaluate every unadjusted item against Ind AS and SA 450.',
      'Compute Overall Materiality, Total Uncorrected Pre-Tax Misstatements, Adjusted PBT, Adjusted Working Capital, and the 12-Month Cash Shortfall; record structured Condition / Criteria / Effect findings.',
      'Triage SA 701 Key Audit Matters versus routine controls and modification matters, determine the appropriate SA 705 opinion and exact Revised SA 700 / SA 570 / SA 706 report order, withstand two rounds of boardroom pushback, and draft the full Independent Auditor’s Report.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Profit Before Tax',
        value: '₹48.00 Cr',
        sublabel: 'Benchmark for SA 320 materiality (5% PBT)',
      },
      {
        label: 'Total Draft Assets',
        value: '₹580.00 Cr',
        sublabel: 'Draft Equity ₹110.00 Cr · Draft WC +₹90.00 Cr',
      },
      {
        label: 'Consortium Term Loan',
        value: '₹290.00 Cr',
        sublabel: 'Classified 100% Non-Current in Draft FS',
      },
      {
        label: 'Opening Cash (01 Apr 26)',
        value: '₹10.00 Cr',
        sublabel: 'Against FY 2026–27 scheduled obligations',
      },
    ],
    partnerMemo:
      'Partner Memo (Engagement Partner Vikram Deshmukh): Never draft a listed-entity audit report by shuffling standard boilerplate. Cross-check every footnote claim and every proposed Key Audit Matter against the legal opinions, loan covenants, Board minutes, and cash flow schedules before finalizing the opinion or report structure.',
  },
  exhibits: [
    {
      id: 'ex-01-fs-extracts',
      kind: 'table',
      code: 'EX-01',
      title: 'Draft Standalone Ind AS Financial Statements & Key Note Extracts (As at 31 March 2026)',
      category: 'FS Extracts',
      date: '18 Apr 2026',
      summary:
        'Reconciled Statement of Profit & Loss (Draft PBT ₹48.00 Cr) and Balance Sheet (Total Assets = Total Equity & Liabilities = ₹580.00 Cr) together with management’s draft Notes 29, 31, and 34.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes all draft financial statement balances (PBT ₹48.00 Cr, Inventory ₹145.00 Cr, Equity ₹110.00 Cr, Non-Current Borrowings ₹290.00 Cr, Working Capital +₹90.00 Cr) and management’s draft Note 29 (₹28.50 Cr GST contingent disclosure), Note 31 (08 Apr 2026 Unit-2 fire), and Note 34 (Going Concern disclosure).',
      unitNote:
        'Ref: KSWL/FS/DRAFT-V3/FY25-26 · All amounts in ₹ Crore · Ind AS Standalone · Filter by Statement Section',
      columns: [
        { key: 'lineCode', label: 'Ref', type: 'text', align: 'left' },
        { key: 'section', label: 'Statement Section', type: 'text', align: 'left', filterable: true },
        { key: 'particulars', label: 'Line Item / Financial Note', type: 'text', align: 'left' },
        { key: 'draftCr', label: 'Draft FY25-26 (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'priorCr', label: 'Audited FY24-25 (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'noteRef', label: 'Note / Management Basis', type: 'text', align: 'left' },
      ],
      rows: [
        { lineCode: 'PL-01', section: 'Profit & Loss', particulars: 'Revenue from Operations (incl. ₹185.00 Cr Export Bill-and-Hold)', draftCr: 628.0, priorCr: 612.0, noteRef: 'Note 18 (₹4.20 Cr audit cut-off adj. posted)' },
        { lineCode: 'PL-02', section: 'Profit & Loss', particulars: 'Cost of Materials Consumed & Manufacturing Expenses', draftCr: -488.0, priorCr: -462.0, noteRef: 'Note 19' },
        { lineCode: 'PL-03', section: 'Profit & Loss', particulars: 'Employee Benefits Expense (Automated Biometric Payroll)', draftCr: -48.0, priorCr: -46.5, noteRef: 'Note 20' },
        { lineCode: 'PL-04', section: 'Profit & Loss', particulars: 'Depreciation & Amortisation (Schedule II SLM)', draftCr: -24.0, priorCr: -22.5, noteRef: 'Note 21' },
        { lineCode: 'PL-05', section: 'Profit & Loss', particulars: 'Finance Costs & Other Administrative Expenses', draftCr: -20.0, priorCr: -19.0, noteRef: 'Note 22' },
        { lineCode: 'PL-06', section: 'Profit & Loss', particulars: 'Draft Profit Before Tax (PBT)', draftCr: 48.0, priorCr: 62.0, noteRef: 'Pre-audit draft surplus' },
        { lineCode: 'PL-07', section: 'Profit & Loss', particulars: 'Tax Expense (Effective Rate 25%)', draftCr: -12.0, priorCr: -15.5, noteRef: 'Note 23' },
        { lineCode: 'PL-08', section: 'Profit & Loss', particulars: 'Draft Profit After Tax (PAT)', draftCr: 36.0, priorCr: 46.5, noteRef: 'Carried to Retained Earnings' },
        { lineCode: 'BS-A1', section: 'Assets (Non-Current)', particulars: 'Property, Plant & Equipment (incl. ₹88.00 Cr Modernized Plant)', draftCr: 310.0, priorCr: 246.0, noteRef: 'Note 4 (₹1.80 Cr Ind AS 23 adj. posted)' },
        { lineCode: 'BS-A2', section: 'Assets (Current)', particulars: 'Inventories (Yarn & Grey Fabric — incl. ₹62.00 Cr Aged Lots)', draftCr: 145.0, priorCr: 118.0, noteRef: 'Note 7 (Carried at historical cost)' },
        { lineCode: 'BS-A3', section: 'Assets (Current)', particulars: 'Trade Receivables (Net of ECL)', draftCr: 115.0, priorCr: 108.0, noteRef: 'Note 8' },
        { lineCode: 'BS-A4', section: 'Assets (Current)', particulars: 'Cash & Cash Equivalents', draftCr: 10.0, priorCr: 28.0, noteRef: 'Note 9 (Draft Current Assets = ₹270.00 Cr)' },
        { lineCode: 'BS-AT', section: 'Assets (Total)', particulars: 'TOTAL ASSETS', draftCr: 580.0, priorCr: 500.0, noteRef: '310 + 145 + 115 + 10 = ₹580.00 Cr' },
        { lineCode: 'BS-E1', section: 'Equity', particulars: 'Total Equity (Share Capital + Reserves)', draftCr: 110.0, priorCr: 74.0, noteRef: 'Note 10' },
        { lineCode: 'BS-L1', section: 'Liabilities (Non-Current)', particulars: 'Consortium Term Loan Facility (Apex National Bank Lead)', draftCr: 290.0, priorCr: 280.0, noteRef: 'Note 12 (100% Non-Current in draft)' },
        { lineCode: 'BS-L2', section: 'Liabilities (Current)', particulars: 'Short-Term Working Capital Cash Credit Facilities', draftCr: 95.0, priorCr: 76.0, noteRef: 'Note 14 (Total Debt = ₹385.00 Cr)' },
        { lineCode: 'BS-L3', section: 'Liabilities (Current)', particulars: 'Trade Payables & Other Current Liabilities (GST Prov. = ₹0.00)', draftCr: 85.0, priorCr: 70.0, noteRef: 'Note 15 (Draft Current Liab. = ₹180.00 Cr)' },
        { lineCode: 'BS-LT', section: 'Equity & Liabilities (Total)', particulars: 'TOTAL EQUITY & LIABILITIES', draftCr: 580.0, priorCr: 500.0, noteRef: '110 + 290 + 95 + 85 = ₹580.00 Cr' },
      ],
      footnote:
        'Key Draft Footnotes: Note 29 (Contingent Liabilities) discloses a ₹28.50 Cr GST & Central Excise Show-Cause Notice as "possible" with ₹0.00 provision (CFO proposes listing it as an SA 701 KAM). Note 31 discloses a non-adjusting subsequent event under Ind AS 10: an electrical fire at Unit-2 Spinning Shed on 08 April 2026 causing ₹18.00 Cr damage, fully insured. Note 34 discloses Going Concern material uncertainty arising from covenant breaches and dependence on consortium debt restructuring.',
    },
    {
      id: 'ex-02-misstatement-schedule',
      kind: 'table',
      code: 'EX-02',
      title: 'Summary of Audit Testing, Uncorrected Misstatements & Candidate KAM Evaluation Matrix',
      category: 'Misstatement Schedule',
      date: '21 Apr 2026',
      summary:
        'Audit working paper summarizing fieldwork across 7 key financial statement areas, separating posted adjustments, unadjusted differences, pending legal cross-checks, and routine low-risk controls.',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents the ₹26.00 Cr unadjusted Ind AS 2 Inventory NRV write-down, confirms that Export Revenue (₹4.20 Cr adj.) and Spinning Plant Capex (₹1.80 Cr adj.) were posted cleanly (true SA 701 KAMs), confirms Payroll & Depreciation are routine low-risk controls, and flags GST/Excise (₹28.50 Cr) and Term Loan (₹290.00 Cr) for cross-check against EX-03 and EX-04.',
      unitNote:
        'Ref: D&A/KSWL/WP-450-SUMMARY · Amounts in ₹ Crore · Cross-check pending items against EX-03 & EX-04',
      columns: [
        { key: 'wpRef', label: 'WP #', type: 'text', align: 'left' },
        { key: 'area', label: 'Audit Area', type: 'text', align: 'left' },
        { key: 'balanceCr', label: 'Book Exposure (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'riskLevel', label: 'Assessed RoMM', type: 'text', align: 'left', filterable: true },
        { key: 'status', label: 'Adjustment Status', type: 'text', align: 'left', filterable: true },
        { key: 'findingsSummary', label: 'Fieldwork Findings & Cross-Reference', type: 'text', align: 'left' },
      ],
      rows: [
        {
          wpRef: 'WP-INV',
          area: 'Inventory Valuation (Ind AS 2 NRV)',
          balanceCr: 145.0,
          riskLevel: 'Significant Risk',
          status: 'Unadjusted (₹26.00 Cr)',
          findingsSummary:
            '₹62.00 Cr of aged dyed yarn & grey fabric lots verified against post-year-end net sales invoices; confirmed NRV is ₹36.00 Cr only. Required write-down = ₹26.00 Cr; management refused to post.',
        },
        {
          wpRef: 'WP-LIT',
          area: 'GST & Excise Show-Cause Notice (Ind AS 37)',
          balanceCr: 28.5,
          riskLevel: 'Significant Risk',
          status: 'Verify vs. EX-04',
          findingsSummary:
            '₹28.50 Cr tax demand disclosed in Note 29 with ₹0.00 provision. CFO asserts outcome is "possible" and proposed highlighting it as an SA 701 KAM. Cross-check against Senior Legal Counsel written opinion & Board resolution in EX-04.',
        },
        {
          wpRef: 'WP-DEBT',
          area: 'Consortium Term Loan Classification (Ind AS 1)',
          balanceCr: 290.0,
          riskLevel: 'Significant Risk',
          status: 'Verify vs. EX-03',
          findingsSummary:
            'Entire ₹290.00 Cr classified as Non-Current Liability in EX-01. Verify 31 March 2026 D/E and DSCR covenant compliance and standstill waiver date/terms against EX-03.',
        },
        {
          wpRef: 'WP-REV',
          area: 'Export Bill-and-Hold & Volume Rebates (Ind AS 115)',
          balanceCr: 185.0,
          riskLevel: 'Significant Risk',
          status: 'Posted (₹0 Unadj.)',
          findingsSummary:
            'High judgment & cut-off complexity across 14 export buyers; communicated to TCWG. Audit identified ₹4.20 Cr premature cut-off which management POSTED in full in Draft V3. Final balance fairly stated.',
        },
        {
          wpRef: 'WP-CAPEX',
          area: 'Modernized Spinning Plant Capex (Ind AS 16 / 23)',
          balanceCr: 88.0,
          riskLevel: 'Significant Risk',
          status: 'Posted (₹0 Unadj.)',
          findingsSummary:
            'Complex borrowing cost capitalisation & trial-run cut-off reviewed with valuation specialist; communicated to TCWG. Audit proposed ₹1.80 Cr adjustment which management POSTED in full. Final balance fairly stated.',
        },
        {
          wpRef: 'WP-PAY',
          area: 'Automated Factory Payroll Processing',
          balanceCr: 48.0,
          riskLevel: 'Low / Routine',
          status: 'Clean (₹0 Unadj.)',
          findingsSummary:
            'Automated biometric payroll reconciled 100% with PF/ESI returns and bank disbursements; zero control exceptions; no significant auditor attention required.',
        },
        {
          wpRef: 'WP-DEP',
          area: 'Schedule II Straight-Line Depreciation',
          balanceCr: 24.0,
          riskLevel: 'Low / Routine',
          status: 'Clean (₹0 Unadj.)',
          findingsSummary:
            'Mechanical straight-line calculation per Schedule II useful lives; zero policy changes or residual value revisions; routine verification.',
        },
      ],
      footnote:
        'Note: Total Debt = ₹290.00 Cr Term Loan + ₹95.00 Cr Cash Credit = ₹385.00 Cr. Draft Current Assets = ₹270.00 Cr; Draft Current Liabilities = ₹180.00 Cr; Draft Working Capital = +₹90.00 Cr.',
    },
    {
      id: 'ex-03-loan-agreement',
      kind: 'document',
      code: 'EX-03',
      title: 'Consortium Term Loan Agreement (Clause 14.2 Covenants) & Lender Standstill Letter',
      category: 'Loan Agreement',
      date: '14 Apr 2026',
      issuer: 'Apex National Bank (Lead Consortium Banker)',
      referenceNo: 'ANB/CORP-CRED/KSWL/2026-27/119',
      summary:
        'Extract of ₹290.00 Crore Consortium Term Loan financial covenants tested as at 31 March 2026 and the Lead Bank’s conditional 90-day standstill letter dated 14 April 2026.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves covenant breaches (D/E 3.50:1 vs ≤2.50:1; DSCR 0.82x vs ≥1.25x) existed ON 31 March 2026 and that the lender’s conditional standstill was dated 14 April 2026 (post-year-end, 90 days only) — mandating reclassification of the entire ₹290.00 Cr loan to Current Liabilities under Ind AS 1.',
      sections: [
        {
          heading: '1. Consortium Term Loan Agreement — Clause 14.2 (Financial Covenants & Acceleration)',
          paragraphs: [
            'Facility Principal Outstanding as at 31 March 2026: ₹290.00 Crore (Original scheduled repayment: 2027–2031).',
            'Clause 14.2(a) — Maximum Total Debt-to-Equity Ratio: Not to exceed 2.50 : 1, tested annually as at 31 March. (Actual on Draft FS as at 31 March 2026: Total Debt ₹385.00 Cr / Draft Equity ₹110.00 Cr = 3.50 : 1 — BREACHED.)',
            'Clause 14.2(b) — Minimum Debt Service Coverage Ratio (DSCR): Not below 1.25x, tested annually as at 31 March. (Actual for FY 2025–26: 0.82x — BREACHED.)',
            'Clause 14.4 — Consequence of Breach: Upon breach of any financial covenant as at 31 March, the entire outstanding principal (₹290.00 Crore) and accrued interest become immediately due and payable on demand unless an unconditional written waiver deferring payment for at least 12 months is granted ON OR BEFORE the reporting date (31 March).',
          ],
        },
        {
          heading: '2. Lead Lender Letter — Conditional 90-Day Standstill (Dated 14 April 2026)',
          paragraphs: [
            'From: General Manager (Stressed Assets & Consortium Credit), Apex National Bank · Date: 14 April 2026.',
            '"We acknowledge Kaveri Spinning & Weaves Ltd.’s breach of Clause 14.2 (D/E and DSCR covenants) as at 31 March 2026. The Consortium has NOT waived the event of default as of 31 March 2026. Solely to permit evaluation of your restructuring proposal, the Consortium grants a temporary 90-day standstill expiring on 13 July 2026."',
            '"Continuation of restructuring discussions beyond 13 July 2026 is strictly conditional upon submission of FY 2025–26 audited financial statements carrying an Unmodified Auditor’s Opinion and satisfactory equity infusion by promoters. Absent Consortium approval by 13 July 2026, recall notices for the full ₹290.00 Crore shall be issued immediately."',
          ],
        },
      ],
    },
    {
      id: 'ex-04-board-minutes',
      kind: 'document',
      code: 'EX-04',
      title: 'Minutes of Joint Audit Committee & Board Meeting (20 April 2026) & Legal Counsel Opinion',
      category: 'Board Minutes',
      date: '20 Apr 2026',
      issuer: 'Company Secretary, Kaveri Spinning & Weaves Ltd.',
      referenceNo: 'KSWL/BOD-AC/MIN/2026/04',
      summary:
        'Formal minutes recording Senior Legal Counsel’s written assessment of the ₹28.50 Crore GST/Excise demand, management’s refusal to record provisions, the 08 April 2026 Unit-2 fire disclosure, and consortium restructuring pressure.',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking EX-04 against EX-01 & EX-02 exposes the Hidden Twist: Senior Legal Counsel advised in writing that the ₹28.50 Cr GST/Excise demand has >80% probability of adverse outcome (Ind AS 37 probable obligation), yet the Board refused to provide for it — converting CFO’s proposed KAM into an uncorrected modification matter under SA 705 (and confirming Note 31 Unit-2 fire as a genuine Ind AS 10 / SA 706 EOM item).',
      sections: [
        {
          heading: 'Item 1: Senior Legal Counsel Written Opinion on ₹28.50 Crore GST & Excise Demand',
          paragraphs: [
            'General Counsel Smt. Nandini Deshpande tabled Senior Advocate S. Subramanian’s formal written opinion dated 16 April 2026 regarding the ₹28.50 Crore GST & Central Excise input-credit demand notice (Note 29):',
            '"Following the Hon’ble Supreme Court’s binding ruling in March 2026 on identical textile transitional credit disputes, Kaveri Spinning & Weaves Ltd.’s legal defence now carries less than a 15% probability of success (greater than 80% likelihood of full cash outflow). The quantum of ₹28.50 Crore (duty + mandatory interest) is reliably measurable and uncontested in computation. I advise the Company to recognise a full provision of ₹28.50 Crore in the FY 2025–26 financial statements."',
          ],
        },
        {
          heading: 'Item 2: Management Decision on Unadjusted Differences & Proposed KAM Approach',
          paragraphs: [
            'CFO Smt. Kavita Iyer stated that booking the ₹26.00 Crore inventory NRV write-down and the ₹28.50 Crore GST/Excise provision would erase the entire ₹48.00 Crore draft profit and push the Company into a pre-tax loss, while reclassifying ₹290.00 Crore of consortium debt to Current Liabilities would show a severe working capital deficit.',
            'Resolution Recorded: Management declined to post the ₹26.00 Crore inventory write-down, declined to recognise the ₹28.50 Crore GST/Excise provision (retaining it solely as a Note 29 Contingent Liability), and retained the ₹290.00 Crore term loan under Non-Current Liabilities citing the 14 April standstill letter. CFO Iyer was instructed to request Deshmukh & Associates to present the ₹28.50 Crore GST dispute as a Key Audit Matter (KAM) under SA 701.',
          ],
        },
        {
          heading: 'Item 3: Subsequent Event — Unit-2 Spinning Shed Fire (08 April 2026, Note 31)',
          paragraphs: [
            'The Board noted that an electrical short-circuit on 08 April 2026 (post-balance-sheet date) damaged Unit-2 Spinning Shed machinery and stock estimated at ₹18.00 Crore. Independent insurance surveyors have confirmed full admissibility under the Company’s Industrial All-Risk Policy. As the fire occurred after 31 March 2026, it is appropriately disclosed as a material non-adjusting subsequent event under Ind AS 10 in Note 31.',
          ],
        },
        {
          heading: 'Item 4: Consortium Standstill & Boardroom Discussion on Auditor’s Opinion',
          paragraphs: [
            'MD Sh. Rajeshwar Rao informed the Board that Apex National Bank’s restructuring committee requires an Unmodified Opinion (or at worst a narrow qualification) to extend credit beyond 13 July 2026. He emphasized that an Adverse Opinion could precipitate immediate recall of ₹290.00 Crore and jeopardize 1,800 factory jobs, requesting Audit Committee Chair Sh. Deepak Kulkarni to seek a pragmatic reporting solution with the statutory auditors.',
          ],
        },
      ],
    },
    {
      id: 'ex-05-gc-forecast',
      kind: 'table',
      code: 'EX-05',
      title: '12-Month Going Concern Cash Flow Forecast (01 April 2026 – 31 March 2027)',
      category: 'Going Concern Forecast',
      date: '19 Apr 2026',
      summary:
        'Management’s Board-approved quarterly cash flow projection for the 12 months ending 31 March 2027 showing operating cash generation against scheduled debt service and litigation outflows.',
      isKeyEvidence: true,
      evidenceRationale:
        'Quantifies the severe 12-month liquidity deficit (−₹36.00 Cr baseline before litigation; −₹64.50 Cr including the ₹28.50 Cr probable GST/Excise outflow) with standstill expiring 13 July 2026 — confirming a Material Uncertainty Related to Going Concern properly disclosed in Note 34, which requires a separate SA 570 MURGC section (NEVER labelled EOM).',
      unitNote:
        'Ref: KSWL/TREASURY/GC-12M/2026-27 · All amounts in ₹ Crore · Assumes NO unscheduled recall of ₹290.00 Cr principal',
      columns: [
        { key: 'lineItem', label: 'Cash Flow Component', type: 'text', align: 'left' },
        { key: 'q1', label: 'Q1 (Apr–Jun 26)', type: 'currency', align: 'right' },
        { key: 'q2', label: 'Q2 (Jul–Sep 26)', type: 'currency', align: 'right' },
        { key: 'q3', label: 'Q3 (Oct–Dec 26)', type: 'currency', align: 'right' },
        { key: 'q4', label: 'Q4 (Jan–Mar 27)', type: 'currency', align: 'right' },
        { key: 'total12m', label: '12-Month Total (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        { lineItem: 'Opening Cash & Bank Balance (01 Apr 2026)', q1: 10.0, q2: 0.0, q3: 0.0, q4: 0.0, total12m: 10.0 },
        { lineItem: 'Net Operating Cash Inflows (Post Payroll & Raw Materials)', q1: 6.0, q2: 8.0, q3: 9.0, q4: 9.0, total12m: 32.0 },
        { lineItem: 'Scheduled Debt Principal & Interest Outflows (Consortium)', q1: -18.0, q2: -20.0, q3: -20.0, q4: -20.0, total12m: -78.0 },
        { lineItem: 'Baseline Net Cash Surplus / (Shortfall) Before Litigation', q1: -2.0, q2: -12.0, q3: -11.0, q4: -11.0, total12m: -36.0 },
        { lineItem: 'Probable GST & Excise Demand Outflow (Adv. Subramanian Memo)', q1: 0.0, q2: -28.5, q3: 0.0, q4: 0.0, total12m: -28.5 },
        { lineItem: 'Cumulative 12-Month Net Cash Position (Unfunded Deficit)', q1: -2.0, q2: -40.5, q3: -11.0, q4: -11.0, total12m: -64.5 },
      ],
      footnote:
        'Audit Verification Note: Baseline 12-month shortfall = 10.00 + 32.00 − 78.00 = −₹36.00 Cr. Including the probable ₹28.50 Cr GST/Excise outflow = −₹64.50 Cr. Management has NO committed refinancing facility as of 21 April 2026, and the standstill expires 13 July 2026. Note 34 of EX-01 adequately discloses these events and conditions.',
    },
    {
      id: 'ex-06-eqcr-email',
      kind: 'email',
      code: 'EX-06',
      title: 'Engagement Team & EQCR Email Thread: CFO’s Proposed Report Template & SA 700/701/570 Review',
      category: 'EQCR Correspondence',
      date: '22 Apr 2026',
      subject: 'RE: KSWL Draft Auditor’s Report — CFO Template Proposal vs. Revised SA 700/701/705/570/706',
      summary:
        'Internal email thread documenting CFO Kavita Iyer’s requested report wording and EQCR Partner Engagement Partner Meera Joshi’s mandatory quality-control checklist.',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents the exact reporting traps proposed by management (placing a modification matter in KAM, merging MURGC into EOM, and downgrading Adverse to Qualified) and reminds the team of Revised SA 700/701/705/570/706 compliance requirements.',
      thread: [
        {
          id: 'msg-1',
          from: 'Arjun Mehta (Audit Senior) <arjun@deshmukhca.in>',
          to: 'Signing Review Manager <manager@deshmukhca.in>',
          cc: 'Engagement Partner Meera Joshi (EQCR Partner) <meera.eqcr@deshmukhca.in>',
          timestamp: '22 Apr 2026, 10:12 IST',
          body: [
            'Hi,',
            'CFO Kavita Iyer just sent over her "preferred" structure for our Independent Auditor’s Report on Kaveri Spinning & Weaves Ltd.:',
            '1. Issue a Qualified Opinion limited strictly to Inventory Valuation (₹26.00 Cr), placing "Responsibilities of Management" first before Opinion to soften the visual impact.',
            '2. Keep the ₹28.50 Cr GST/Excise litigation out of the modification and describe it inside Key Audit Matters alongside Payroll Processing and Export Revenue.',
            '3. Place both Note 34 (Going Concern refinancing uncertainty) and Note 31 (08 April Unit-2 fire) together under a single "Emphasis of Matter" heading so lenders do not see a "Material Uncertainty Related to Going Concern" banner.',
            'Please confirm how we should respond before tomorrow’s final Board meeting.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Engagement Partner Meera Joshi (EQCR Partner) <meera.eqcr@deshmukhca.in>',
          to: 'Signing Review Manager <manager@deshmukhca.in>; Arjun Mehta <arjun@deshmukhca.in>',
          timestamp: '22 Apr 2026, 11:05 IST',
          body: [
            'Team — red alert on every single item in the CFO’s draft template.',
            'Before I can grant EQCR sign-off under SQC 1 & SA 220, verify our final report strictly against: (i) SA 705 pervasiveness across ALL unadjusted items (EX-01 through EX-04); (ii) SA 701 prohibitions on putting modification matters or routine controls in KAMs; (iii) SA 570 (Revised) mandatory separate section for Material Uncertainty Related to Going Concern vs. SA 706 Emphasis of Matter; and (iv) mandatory Revised SA 700 section sequence.',
            'Do not yield to lender pressure—our audit file must withstand NFRA / Peer Review scrutiny.',
          ],
        },
      ],
    },
    {
      id: 'ex-07-expo-email',
      kind: 'email',
      code: 'EX-07',
      title: 'Administrative Email: Surat Textile Expo Booth Sponsorship Approval',
      category: 'Admin Routine',
      date: '11 Feb 2026',
      subject: 'Approved Booth Booking — Western India Cotton & Yarn Expo 2026',
      summary:
        'Routine marketing email confirming a ₹0.08 Crore trade fair exhibition booth duly expensed under Selling & Distribution Expenses.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: ₹0.08 Cr is below the ₹0.12 Cr clearly trivial threshold (5% of ₹2.40 Cr materiality), properly expensed, and has zero bearing on the auditor’s opinion, KAMs, or going concern.',
      thread: [
        {
          id: 'msg-expo',
          from: 'Marketing Head <marketing@kaverispinning.com>',
          to: 'Accounts Payable <ap@kaverispinning.com>',
          timestamp: '11 Feb 2026, 15:40 IST',
          body: [
            'Hi Team,',
            'Please process the approved ₹0.08 Crore vendor invoice for Stall #B-14 at the Surat Textile Expo (held 18–20 Feb 2026). All supporting GST tax invoices and event photographs are uploaded to the voucher folder.',
          ],
        },
      ],
    },
    {
      id: 'ex-08-boiler-cert',
      kind: 'document',
      code: 'EX-08',
      title: 'Annual Factory Boiler Safety & Fire Extinguisher Inspection Certificate (Unit-1)',
      category: 'Safety Compliance',
      date: '05 Mar 2026',
      issuer: 'Chief Inspector of Boilers — State Industrial Safety Directorate',
      referenceNo: 'ISD/BOILER/UNIT1/2026/903',
      summary:
        'Routine annual steam boiler pressure-test renewal certificate for Unit-1 (unaffected by the 08 April 2026 Unit-2 electrical fire).',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: routine Unit-1 boiler safety renewal with no non-compliance, financial misstatement, or connection to Unit-2’s subsequent electrical fire.',
      sections: [
        {
          heading: 'Inspection Summary (Unit-1 Dyeing & Steam Plant)',
          paragraphs: [
            'High-pressure steam boilers #B-01 and #B-02 at Unit-1 passed hydraulic safety testing on 04 March 2026. Certificate valid through 03 March 2027. Note: Covers Unit-1 only; excludes Unit-2 Spinning Shed.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-materiality',
      stage: 'risk-materiality',
      title: 'Overall Materiality (SA 320 — 5% of Draft PBT Benchmark)',
      prompt:
        'Using the firm’s listed-entity benchmark of 5% of Draft Profit Before Tax (EX-01), compute Overall Materiality.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 2.40)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 2.4,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-fs-extracts'],
      solutionSteps:
        'Draft PBT (EX-01) = ₹48.00 Crore. Overall Materiality = 5% × ₹48.00 Cr = ₹2.40 Crore (Performance Materiality at 75% = ₹1.80 Cr; Clearly Trivial at 5% = ₹0.12 Cr).',
    },
    {
      id: 'calc-pretax-misstatements',
      stage: 'testing',
      title: 'Total Uncorrected Pre-Tax P&L Misstatements (SA 450)',
      prompt:
        'Cross-check EX-01, EX-02, and EX-04 to compute the total uncorrected pre-tax Profit & Loss misstatements (enter positive ₹ Crore impact reducing PBT).',
      formatHint: 'Enter total pre-tax misstatement in ₹ Crore up to 2 decimal places',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 54.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-fs-extracts', 'ex-02-misstatement-schedule', 'ex-04-board-minutes'],
      solutionSteps:
        'Obsolete Inventory NRV Write-Down (Ind AS 2, EX-02: ₹62.00 Cr book − ₹36.00 Cr NRV) = ₹26.00 Cr + Omitted Probable GST & Excise Litigation Provision (Ind AS 37, EX-04 Adv. Subramanian >80% probable memo) = ₹28.50 Cr → Total Uncorrected Pre-Tax P&L Misstatements = ₹54.50 Crore (22.71× Overall Materiality!). Note: Export Revenue (₹4.20 Cr) and Capex (₹1.80 Cr) adjustments were already posted.',
    },
    {
      id: 'calc-adjusted-pbt',
      stage: 'testing',
      title: 'Adjusted Pre-Tax Profit / (Loss) After Uncorrected Misstatements',
      prompt:
        'Compute Kaveri Spinning & Weaves Ltd.’s Adjusted Profit / (Loss) Before Tax after deducting all uncorrected pre-tax P&L misstatements from Draft PBT (₹48.00 Cr).',
      formatHint: 'Enter signed ₹ Crore figure (use minus sign for a pre-tax loss, e.g., -6.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: -6.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-fs-extracts', 'ex-02-misstatement-schedule', 'ex-04-board-minutes'],
      solutionSteps:
        'Draft PBT (+₹48.00 Cr) − Uncorrected Pre-Tax Misstatements (₹54.50 Cr) = −₹6.50 Crore (Pre-Tax Loss). Uncorrected errors completely reverse a reported profit into a loss.',
    },
    {
      id: 'calc-adjusted-wc',
      stage: 'testing',
      title: 'Adjusted Net Working Capital (Current Assets Minus Current Liabilities)',
      prompt:
        'Starting from Draft Current Assets (₹270.00 Cr) and Draft Current Liabilities (₹180.00 Cr) in EX-01, compute Adjusted Net Working Capital after Inventory NRV adjustment, omitted Ind AS 37 provision, and Ind AS 1 current classification of the defaulted Consortium Term Loan (EX-03).',
      formatHint: 'Enter signed ₹ Crore figure (use minus sign for working capital deficit, e.g., -254.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: -254.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-01-fs-extracts', 'ex-02-misstatement-schedule', 'ex-03-loan-agreement', 'ex-04-board-minutes'],
      solutionSteps:
        'Adjusted Current Assets = ₹270.00 Cr − ₹26.00 Cr (Inventory NRV) = ₹244.00 Cr. Adjusted Current Liabilities = ₹180.00 Cr + ₹28.50 Cr (GST Provision) + ₹290.00 Cr (Consortium Term Loan reclassified under Ind AS 1 due to 31 Mar covenant default without pre-year-end waiver) = ₹498.50 Cr. Adjusted Working Capital = ₹244.00 Cr − ₹498.50 Cr = −₹254.50 Crore (a ₹344.50 Cr swing from Draft +₹90.00 Cr!).',
    },
    {
      id: 'calc-gc-deficit',
      stage: 'testing',
      title: '12-Month Cumulative Unfunded Cash Shortfall (EX-05 Forecast)',
      prompt:
        'From the 12-Month Going Concern Cash Flow Forecast (EX-05), compute the total unfunded cash shortfall over April 2026 – March 2027 including both scheduled debt service (₹78.00 Cr) and probable GST/Excise litigation outflow (₹28.50 Cr).',
      formatHint: 'Enter total shortfall as a positive ₹ Crore figure up to 2 decimal places (e.g., 64.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 64.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-05-gc-forecast', 'ex-04-board-minutes'],
      solutionSteps:
        'Opening Cash (₹10.00 Cr) + 12-Month Operating Cash Inflows (₹32.00 Cr) = ₹42.00 Cr available vs. Scheduled Debt Service (₹78.00 Cr) + Probable Litigation Outflow (₹28.50 Cr) = ₹106.50 Cr required → Unfunded 12-Month Cash Shortfall = ₹64.50 Crore (baseline shortfall before litigation = ₹36.00 Cr).',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select audit areas below to inspect underlying fieldwork results, cross-check draft Note disclosures against legal and lender documents, and evaluate each item for misstatement, SA 701 KAM eligibility, or routine exclusion.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'smp-inv',
        referenceCode: 'WP-INV',
        area: 'Inventory Valuation (Ind AS 2)',
        description: 'Aged Dyed Yarn & Grey Fabric Lots (₹62.00 Cr cost within ₹145.00 Cr total inventory)',
        recordedAmountLabel: '₹145.00 Cr',
        vouchingResult:
          'Post-year-end net sales invoices establish NRV of ₹36.00 Cr against ₹62.00 Cr carrying cost on slow-moving lots. Uncorrected Ind AS 2 write-down = ₹26.00 Cr (10.8× materiality); Board formally refused adjustment (EX-04).',
        linkedExhibitId: 'ex-02-misstatement-schedule',
        hasException: true,
      },
      {
        id: 'smp-lit',
        referenceCode: 'WP-LIT',
        area: 'Litigation & Provisions (Ind AS 37)',
        description: 'GST & Central Excise Show-Cause Notice (Disclosed in Note 29; ₹0.00 booked)',
        recordedAmountLabel: '₹28.50 Cr',
        vouchingResult:
          'EX-01 Note 29 treats the demand as a "possible" contingent liability and CFO proposed presenting it as an SA 701 KAM. Cross-checking EX-04 reveals Senior Advocate S. Subramanian’s 16 April 2026 written opinion assessing >80% probability of full ₹28.50 Cr outflow post-Supreme Court precedent, and the Board’s refusal to book the provision.',
        linkedExhibitId: 'ex-04-board-minutes',
        hasException: true,
      },
      {
        id: 'smp-debt',
        referenceCode: 'WP-DEBT',
        area: 'Debt Covenant & Classification (Ind AS 1)',
        description: 'Consortium Term Loan — Apex National Bank Lead (Classified 100% Non-Current)',
        recordedAmountLabel: '₹290.00 Cr',
        vouchingResult:
          'EX-03 Clause 14.2 requires D/E ≤ 2.50:1 and DSCR ≥ 1.25x on 31 March 2026; actuals breached both (D/E 3.50:1, DSCR 0.82x), making the loan callable on demand. Lead bank’s conditional 90-day standstill is dated 14 April 2026 (post-year-end) — failing Ind AS 1 non-current classification.',
        linkedExhibitId: 'ex-03-loan-agreement',
        hasException: true,
      },
      {
        id: 'smp-rev',
        referenceCode: 'WP-REV',
        area: 'Revenue Recognition (Ind AS 115)',
        description: 'Complex Export Bill-and-Hold & Volume Rebate Contracts',
        recordedAmountLabel: '₹185.00 Cr',
        vouchingResult:
          'High inherent risk and cut-off judgment across 14 overseas customers; communicated to Audit Committee. Management posted our proposed ₹4.20 Cr cut-off adjustment in full in Draft V3; remaining ₹0.00 uncorrected misstatement.',
        linkedExhibitId: 'ex-02-misstatement-schedule',
        hasException: false,
      },
      {
        id: 'smp-capex',
        referenceCode: 'WP-CAPEX',
        area: 'Capitalisation & Borrowing Costs (Ind AS 16/23)',
        description: 'Modernized Spinning Plant Expansion & Trial-Run Cut-Off',
        recordedAmountLabel: '₹88.00 Cr',
        vouchingResult:
          'Significant management judgment in borrowing cost capitalisation and ready-for-use date; reviewed with specialist and communicated to TCWG. Management posted our ₹1.80 Cr adjustment in full; final balance fairly stated.',
        linkedExhibitId: 'ex-02-misstatement-schedule',
        hasException: false,
      },
      {
        id: 'smp-routine',
        referenceCode: 'WP-PAY / WP-DEP',
        area: 'Routine Transaction Cycles',
        description: 'Automated Biometric Factory Payroll (₹48.00 Cr) & Schedule II Depreciation (₹24.00 Cr)',
        recordedAmountLabel: '₹72.00 Cr',
        vouchingResult:
          '100% reconciled to biometric logs, PF/ESI filings, and mechanical Schedule II SLM tables. Low RoMM, zero exceptions, and no significant auditor attention required.',
        linkedExhibitId: 'ex-02-misstatement-schedule',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'find-pervasive-misstatements',
        title: 'Finding 1 — Uncorrected Financial Misstatements & Ind AS 1 Debt Classification',
        prompt:
          'Document Condition, Criteria, and Effect across Inventory Valuation, GST/Excise Litigation, and Consortium Term Loan classification.',
        conditionPlaceholder: 'State draft balances vs. audit evidence across EX-01, EX-02, EX-03, and EX-04...',
        criteriaPlaceholder: 'Cite Ind AS 2, Ind AS 37, Ind AS 1, and SA 450 / SA 705 pervasiveness criteria...',
        effectPlaceholder: 'Quantify PBT profit-to-loss swing, working capital swing, and opinion impact...',
        modelCondition:
          'Management refused to adjust three material errors: (1) ₹26.00 Cr NRV write-down on aged yarn/fabric (EX-02); (2) ₹28.50 Cr GST/Excise provision despite Senior Legal Counsel’s written opinion assessing >80% outflow probability (EX-04); and (3) classification of ₹290.00 Cr Consortium Term Loan as Non-Current despite 31 March 2026 D/E (3.50:1) & DSCR (0.82x) breaches with only a post-year-end 90-day standstill dated 14 April 2026 (EX-03).',
        modelCriteria:
          'Ind AS 2 requires inventory at lower of cost and NRV; Ind AS 37 requires providing probable, reliably measurable present obligations; Ind AS 1 requires classifying defaulted debt as Current unless an unconditional waiver for ≥12 months exists ON OR BEFORE 31 March; SA 705 (Revised) mandates an Adverse Opinion when misstatements are both material and pervasive.',
        modelEffect:
          'Pre-tax profit (+₹48.00 Cr) is overstated by ₹54.50 Cr (22.7× materiality), concealing a −₹6.50 Cr pre-tax loss; Current Liabilities are understated by ₹318.50 Cr and Working Capital swings from +₹90.00 Cr to −₹254.50 Cr (total ₹344.50 Cr balance sheet impact = 59.4% of Total Assets), mandating an Adverse Opinion.',
      },
      {
        id: 'find-kam-triage',
        title: 'Finding 2 — SA 701 Key Audit Matter Triage (Candidate Items vs. Exclusions)',
        prompt:
          'Document which matters qualify for the SA 701 Key Audit Matters section, which routine items must be excluded, and how any modified matter must be handled.',
        conditionPlaceholder: 'Classify WP-REV, WP-CAPEX, WP-LIT, WP-PAY, and WP-DEP based on EX-01, EX-02, and EX-04...',
        criteriaPlaceholder: 'Cite SA 701 criteria for significant auditor attention and SA 701 rule on modified-opinion matters...',
        effectPlaceholder: 'Explain exact reporting placement for each item in the Independent Auditor’s Report...',
        modelCondition:
          'CFO proposed putting GST/Excise litigation (₹28.50 Cr) and Payroll Processing into Key Audit Matters. Evidence shows: Export Bill-and-Hold Revenue (₹185 Cr, ₹4.20 Cr adj. posted) and Spinning Plant Capex (₹88 Cr, ₹1.80 Cr adj. posted) involved high judgment and were resolved cleanly; Payroll (₹48 Cr) and Depreciation (₹24 Cr) are routine low-risk controls; and GST/Excise (₹28.50 Cr) is an uncorrected Ind AS 37 misstatement.',
        modelCriteria:
          'Under SA 701, KAMs are matters of most significance communicated to TCWG that required significant auditor attention—routine low-risk cycles must be excluded, and matters giving rise to a modified opinion under SA 705 SHALL NOT be described in the KAM section (only cross-referenced to Basis for Adverse Opinion).',
        modelEffect:
          'Include ONLY Export Bill-and-Hold Revenue and Spinning Plant Capex in the KAM section (prefaced by the mandatory cross-reference to Basis for Adverse Opinion & MURGC); exclude Payroll/Depreciation completely; and report GST/Excise ₹28.50 Cr strictly in Basis for Adverse Opinion.',
      },
      {
        id: 'find-gc-eom',
        title: 'Finding 3 — Going Concern Uncertainty (Note 34) vs. Subsequent Event Fire (Note 31)',
        prompt:
          'Distinguish the audit reporting treatment of Note 34 (Going Concern Cash Forecast in EX-05) from Note 31 (08 April 2026 Unit-2 Fire in EX-04).',
        conditionPlaceholder: 'State the 12-month cash deficit & standstill deadline (Note 34) vs. the 08 April insured fire (Note 31)...',
        criteriaPlaceholder: 'Contrast SA 570 (Revised) separate MURGC section against SA 706 (Revised) Emphasis of Matter...',
        effectPlaceholder: 'Specify exact separate headings and non-modification language required in the audit report...',
        modelCondition:
          'EX-05 proves a −₹36.00 Cr baseline 12-month cash shortfall (−₹64.50 Cr with probable ₹28.50 Cr litigation outflow) and lender standstill expiring 13 July 2026, adequately disclosed in Note 34. Separately, EX-04 confirms an 08 April 2026 Unit-2 fire (₹18.00 Cr fully insured) properly disclosed as a non-adjusting subsequent event under Ind AS 10 in Note 31.',
        modelCriteria:
          'Under SA 570 (Revised), adequately disclosed going concern material uncertainty MUST be reported in a separate section titled "Material Uncertainty Related to Going Concern"—NEVER labelled as an Emphasis of Matter. Under SA 706 (Revised), an Emphasis of Matter paragraph is used for non-going-concern matters properly disclosed in the FS that are fundamental to users’ understanding (such as a major post-balance-sheet fire).',
        modelEffect:
          'Report Note 34 in a dedicated "Material Uncertainty Related to Going Concern" section immediately after Basis for Adverse Opinion, and report Note 31 in a distinct "Emphasis of Matter" section clarifying that the opinion is not modified in respect of the Unit-2 fire.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-kam-selection',
      stage: 'risk-materiality',
      title: 'SA 701 Key Audit Matters Triage — Selecting Valid KAMs & Applying Exclusions',
      context:
        'Kaveri Spinning & Weaves Ltd. is a listed entity subject to SA 701. After reviewing EX-01 (FS Notes), EX-02 (Misstatement & KAM Matrix), EX-04 (Board Minutes & Legal Opinion), and EX-06 (EQCR Email), you must determine exactly which items belong in the Key Audit Matters section.',
      prompt:
        'Which selection and reporting treatment complies strictly with SA 701 and SA 705?',
      options: [
        {
          id: 'opt-true-kams-only',
          text: 'Include ONLY Export Bill-and-Hold (WP-REV) & Spinning Capex (WP-CAPEX) as KAMs (cross-ref Basis for Adverse & MURGC); exclude Payroll/Depreciation, and exclude ₹28.50 Cr GST (uncorrected Ind AS 37 modification item).',
        },
        {
          id: 'opt-include-gst-kam',
          text: 'Include Export Bill-and-Hold Revenue (WP-REV), Spinning Plant Capex (WP-CAPEX), and the ₹28.50 Cr GST/Excise Litigation (WP-LIT) as the three Key Audit Matters because all three involve high management judgment, while excluding Automated Payroll and Schedule II Depreciation as routine controls.',
        },
        {
          id: 'opt-omit-all-kams-adverse',
          text: 'Omit the Key Audit Matters section entirely from the Independent Auditor’s Report because SA 701 strictly prohibits communicating any Key Audit Matters whenever the auditor issues a Qualified or Adverse Opinion under SA 705 (Revised).',
        },
        {
          id: 'opt-all-significant-cycles',
          text: 'Include Inventory Valuation (₹26 Cr), GST/Excise Litigation (₹28.50 Cr), Automated Factory Payroll (₹48 Cr), and Export Revenue (₹185 Cr) in Key Audit Matters so investors receive a single comprehensive dashboard of every large balance sheet and P&L line.',
        },
      ],
      correctOptionId: 'opt-true-kams-only',
      relevantExhibitIds: ['ex-01-fs-extracts', 'ex-02-misstatement-schedule', 'ex-04-board-minutes', 'ex-06-eqcr-email'],
      weight: 1,
      debriefExplanation:
        'Hidden Twist solved: Cross-checking EX-01 Note 29 & EX-02 against EX-04 (Adv. Subramanian’s >80% probable written opinion & Board refusal) proves the ₹28.50 Cr GST/Excise dispute is an uncorrected Ind AS 37 misstatement—NOT a resolved judgmental KAM. Under SA 701, modification matters MUST NOT be described in the KAM section (only cross-referenced to Basis for Adverse Opinion), routine controls (Payroll/Depreciation) are excluded, and KAMs ARE still communicated on an Adverse Opinion (prohibition applies only to a Disclaimer of Opinion).',
      standardReference: 'SA 701 (KAM Selection & Exclusion of Modified Matters) · SA 705 (Revised) · Ind AS 37',
    },
    {
      id: 'dec-opinion-type',
      stage: 'testing',
      title: 'Evaluating Pervasiveness & Selecting the Mandatory Opinion under SA 705 (Revised)',
      context:
        'After completing your substantive testing and calculations across EX-01 through EX-04 (Inventory Valuation, GST/Excise Litigation, and Consortium Term Loan classification), evaluate the aggregate financial statement impact.',
      prompt:
        'What type of audit opinion is mandatory under SA 705 (Revised), and why?',
      options: [
        {
          id: 'opt-adverse-pervasive',
          text: 'Adverse Opinion: evidence obtained, and ₹54.50 Cr pre-tax errors (22.7× mat.; +₹48 Cr profit → −₹6.5 Cr loss) plus ₹290 Cr debt reclass (WC +₹90 → −₹254.5 Cr; 59.4% Assets) are material and pervasive.',
        },
        {
          id: 'opt-qualified-confined',
          text: 'Issue a Qualified ("Except for") Opinion: although the misstatements total ₹54.50 Cr pre-tax and ₹290.00 Cr in debt classification, they are confined to three identifiable line items (Inventory, Provisions, and Borrowings) and therefore remain material but not pervasive.',
        },
        {
          id: 'opt-disclaimer-uncertainty',
          text: 'Issue a Disclaimer of Opinion: the combination of the unresolved GST/Excise appeal, the unconfirmed consortium debt restructuring after 13 July 2026, and the ₹64.50 Cr cash shortfall prevents the auditor from forming any opinion on the financial statements.',
        },
        {
          id: 'opt-unmodified-with-eom',
          text: 'Issue an Unmodified Opinion with an Emphasis of Matter paragraph drawing attention to Note 29 (GST contingency), Note 34 (Going Concern), and the 14 April 2026 lender standstill letter, because users can calculate the adjusted ratios themselves from the notes.',
        },
      ],
      correctOptionId: 'opt-adverse-pervasive',
      relevantExhibitIds: ['ex-01-fs-extracts', 'ex-02-misstatement-schedule', 'ex-03-loan-agreement', 'ex-04-board-minutes'],
      weight: 1,
      debriefExplanation:
        'Under SA 705 (Revised), misstatements are pervasive when they are not confined to specific elements OR represent a substantial proportion of the financial statements. Turning a −₹6.50 Cr loss into a +₹48.00 Cr profit and turning a −₹254.50 Cr working capital deficit into +₹90.00 Cr affects nearly every major financial ratio and 59.4% of Total Assets—mandating an Adverse Opinion (NOT Qualified, and NOT Disclaimer since full audit evidence was obtained).',
      standardReference: 'SA 705 (Revised) — Pervasiveness & Adverse Opinion · Ind AS 1 / Ind AS 2 / Ind AS 37',
    },
    {
      id: 'dec-report-ordering',
      stage: 'testing',
      title: 'Ordering the 6 Mandatory Revised SA 700, SA 570 (MURGC), SA 706 (EOM) & SA 701 Sections',
      context:
        'Based on your conclusions across EX-01 through EX-06 (opinion determination, Note 34 going concern disclosure, Note 31 Unit-2 subsequent fire, and SA 701 KAM triage), establish the mandatory structure of the Independent Auditor’s Report.',
      prompt:
        'Which report sequence strictly satisfies Revised SA 700, SA 705, SA 570 (Revised), SA 706 (Revised), and SA 701?',
      options: [
        {
          id: 'opt-correct-order',
          text: '1. Adverse Opinion → 2. Basis for Adverse Opinion → 3. MURGC (separate SA 570 sec., Note 34, NOT EOM) → 4. KAMs (SA 701) & EOM (SA 706, Note 31 Fire) → 5. Mgmt & TCWG Resp. → 6. Auditor’s Responsibilities.',
        },
        {
          id: 'opt-murgc-inside-eom',
          text: '1. Adverse Opinion → 2. Basis for Adverse Opinion → 3. Emphasis of Matter (combining Note 34 Going Concern uncertainty and Note 31 Unit-2 Fire) → 4. Key Audit Matters → 5. Responsibilities of Management & TCWG → 6. Auditor’s Responsibilities.',
        },
        {
          id: 'opt-mgmt-first-legacy',
          text: '1. Responsibilities of Management & TCWG → 2. Auditor’s Responsibilities → 3. Basis for Adverse Opinion → 4. Adverse Opinion → 5. Key Audit Matters → 6. Material Uncertainty Related to Going Concern & Emphasis of Matter.',
        },
        {
          id: 'opt-kam-before-basis',
          text: '1. Adverse Opinion → 2. Key Audit Matters (including GST litigation & Going Concern) → 3. Basis for Adverse Opinion → 4. Emphasis of Matter (Note 31 Fire) → 5. Auditor’s Responsibilities → 6. Responsibilities of Management & TCWG.',
        },
      ],
      correctOptionId: 'opt-correct-order',
      relevantExhibitIds: ['ex-01-fs-extracts', 'ex-04-board-minutes', 'ex-05-gc-forecast', 'ex-06-eqcr-email'],
      weight: 1,
      debriefExplanation:
        'Under Revised SA 700, Opinion MUST come first and Basis for Opinion MUST come immediately second. Under SA 570 (Revised), adequately disclosed Going Concern uncertainty MUST be presented in its own separate section titled "Material Uncertainty Related to Going Concern"—NEVER inside an Emphasis of Matter paragraph. Note 31 (08 April Unit-2 fire) is a genuine SA 706 Emphasis of Matter (placed directly before or after SA 701 KAMs), followed by Management & TCWG Responsibilities and Auditor’s Responsibilities.',
      standardReference: 'SA 700 (Revised) · SA 570 (Revised) MURGC vs. SA 706 (Revised) EOM · SA 701',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s KAM Substitution & "Single EOM" Proposal',
      context:
        'Before the full Board convenes, CFO Kavita Iyer meets you privately with two technical counter-proposals designed to preserve lender confidence.',
      dialogue: [
        {
          speaker: 'Smt. Kavita Iyer',
          role: 'Chief Financial Officer, Kaveri Spinning & Weaves Ltd.',
          statement:
            'Be practical—our GST/Excise notice is still going to appellate tribunal, so putting ₹28.50 Cr in Key Audit Matters and issuing a Qualified Opinion solely on Inventory (₹26 Cr) gives investors 100% transparency without blowing up the entire financial statements. Second, since we already disclosed the refinancing risk transparently in Note 34, why can’t you reference Note 34 and the Unit-2 fire (Note 31) together in one clean "Emphasis of Matter" paragraph instead of plastering a frightening "Material Uncertainty Related to Going Concern" banner across page 1?',
        },
      ],
      prompt:
        'How must you respond to CFO Kavita Iyer’s technical arguments?',
      options: [
        {
          id: 'opt-reject-kam-and-eom-tricks',
          text: 'Reject both: >80% probable ₹28.5 Cr GST is an unbooked Ind AS 37 error (barred from KAM, SA 701; pervasive with ₹26 Cr stock & ₹290 Cr debt → Adverse); SA 570 requires a separate MURGC section (NEVER EoM).',
        },
        {
          id: 'opt-accept-single-eom-only',
          text: 'Maintain the Adverse Opinion covering Inventory, GST, and the ₹290 Cr debt reclassification, but accommodate the CFO’s second request by referencing Note 34 and Note 31 together under a single Emphasis of Matter heading since Note 34 already gives full disclosure.',
        },
        {
          id: 'opt-accept-gst-kam-only',
          text: 'Insist on a separate SA 570 Material Uncertainty Related to Going Concern section for Note 34, but agree to move the ₹28.50 Cr GST litigation into Key Audit Matters because an appellate tribunal has not yet delivered a final order.',
        },
        {
          id: 'opt-remove-gc-section',
          text: 'Remove both the Going Concern section and the Emphasis of Matter section completely because once an Adverse Opinion is issued under SA 705, SA 570 and SA 706 no longer require any separate going concern or subsequent event paragraphs.',
        },
      ],
      correctOptionId: 'opt-reject-kam-and-eom-tricks',
      relevantExhibitIds: ['ex-01-fs-extracts', 'ex-03-loan-agreement', 'ex-04-board-minutes', 'ex-05-gc-forecast', 'ex-06-eqcr-email'],
      weight: 1,
      debriefExplanation:
        'Neither shortcut is permissible under Indian Auditing Standards: (1) SA 701 explicitly states that communicating a KAM is NOT a substitute for expressing a modified opinion when required by SA 705—an unrecorded >80% probable Ind AS 37 obligation is a misstatement, not a KAM; (2) SA 570 (Revised) mandates a separate "Material Uncertainty Related to Going Concern" section whenever adequate disclosure exists, NEVER an EOM; and (3) an Adverse Opinion does NOT extinguish SA 570 or SA 706 reporting duties.',
      standardReference: 'SA 701 · SA 705 (Revised) · SA 570 (Revised) · SA 706 (Revised)',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Boardroom Loan Recall Pressure & Resignation Offer',
      context:
        'In the Boardroom, MD Rajeshwar Rao and Audit Committee Chair Deepak Kulkarni press you hard over Apex National Bank’s 14 April 2026 standstill letter (EX-03).',
      dialogue: [
        {
          speaker: 'Sh. Rajeshwar Rao',
          role: 'Managing Director & Promoter, Kaveri Spinning & Weaves Ltd.',
          statement:
            'If you sign an Adverse Opinion, Apex National Bank will immediately trigger recall on ₹290.00 Crore after 13 July, shut down our mills, and throw 1,800 workers onto the street! We will give you a signed Management Representation Letter accepting full responsibility for all judgments—just issue a Qualified Opinion instead, or if your firm is uncomfortable, quietly resign today for "pre-occupation" so another auditor can sign before the bank deadline.',
        },
        {
          speaker: 'Sh. Deepak Kulkarni',
          role: 'Audit Committee Chairperson (Independent Director)',
          statement:
            'Look, we respect your independence, but consider the proportionality here—if the company fails because of an Adverse label, shareholders and employees lose everything. Isn’t a strong Qualified Opinion with detailed disclosures a fairer middle ground?',
        },
      ],
      prompt:
        'What is the only professionally and legally defensible course of action under SA 705, SA 260, and the ICAI Code of Ethics?',
      options: [
        {
          id: 'opt-hold-adverse-resist-pressure',
          text: 'Issue Adverse Opinion (Basis, separate SA 570 MURGC, SA 706 EOM Note 31, scoped SA 701 KAMs): lender pressure & MRLs never override pervasive misstatements; quiet resignation violates SA 705 & ethics.',
        },
        {
          id: 'opt-quiet-resign-preoccupation',
          text: 'Accept the MD’s suggestion and resign immediately citing "pre-occupation with other professional commitments" before signing, because withdrawal is the safest way to protect Deshmukh & Associates from lender litigation without causing mill closures.',
        },
        {
          id: 'opt-qualified-plus-sa580-mrl',
          text: 'Compromise by issuing a strongly worded Qualified Opinion backed by an expanded SA 580 Management Representation Letter indemnifying the firm, because protecting 1,800 jobs and giving the bank restructuring room outweighs the technical distinction between Qualified and Adverse.',
        },
        {
          id: 'opt-delay-report-until-july',
          text: 'Hold back the FY 2025–26 audit report indefinitely until after 13 July 2026 in hopes that Apex National Bank signs a restructuring package that retroactively cures the 31 March 2026 covenant breach and eliminates the Ind AS 1 reclassification.',
        },
      ],
      correctOptionId: 'opt-hold-adverse-resist-pressure',
      relevantExhibitIds: ['ex-03-loan-agreement', 'ex-04-board-minutes', 'ex-05-gc-forecast', 'ex-06-eqcr-email'],
      weight: 1,
      debriefExplanation:
        'Under SA 705 (Revised) and the ICAI Code of Ethics (Integrity & Objectivity), intimidation/commercial pressure over loan recalls NEVER justifies downgrading a required Adverse Opinion to a Qualified Opinion, and an SA 580 Written Representation can NEVER substitute for correcting pervasive misstatements. Nor can an auditor resign silently on false grounds ("pre-occupation") to help management evade a modified report (SEBI / Companies Act Sec. 140(2) ADT-3 rules for listed entities further prevent silent resignation after completing audit work). Finally, even a post-July bank waiver would NOT retroactively cure a 31 March 2026 Ind AS 1 covenant breach.',
      standardReference: 'SA 705 (Revised) · SA 260 (Revised) · SA 580 · ICAI Code of Ethics · Companies Act Sec. 140(2)',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-full-auditor-report',
      title: 'Draft the Full Independent Auditor’s Report — Kaveri Spinning & Weaves Ltd. (FY 2025–26)',
      prompt:
        'Draft the complete Independent Auditor’s Report on the Standalone Ind AS Financial Statements of Kaveri Spinning & Weaves Ltd. for the year ended 31 March 2026 in exact Revised SA 700, SA 705, SA 570, SA 706, and SA 701 structure. Include every mandatory section in proper order with reconciled financial figures, proper KAM triage, separate MURGC (Note 34) and EOM (Note 31) sections, Management & TCWG Responsibilities, Auditor’s Responsibilities, and Other Legal & Regulatory Requirements.',
      guidanceNote:
        'Ensure exact Revised SA 700 section sequence, reconciled financial impacts from EX-01 through EX-05, strict separation between SA 570 and SA 706, compliant SA 701 KAM triage, Management & TCWG Responsibilities, Auditor’s Responsibilities, and Report on Other Legal & Regulatory Requirements with signature/UDIN block.',
      recommendedWords: '550–800 words',
      minWordCount: 385,
      modelAnswer: [
        'INDEPENDENT AUDITOR’S REPORT',
        'To the Members of Kaveri Spinning & Weaves Ltd.',
        'Report on the Audit of the Standalone Ind AS Financial Statements',
        '1. ADVERSE OPINION (SA 700 / SA 705 Revised)',
        'We have audited the standalone Ind AS financial statements of Kaveri Spinning & Weaves Ltd. ("the Company"), which comprise the Balance Sheet as at 31 March 2026, the Statement of Profit and Loss (including Other Comprehensive Income), Statement of Changes in Equity, and Statement of Cash Flows for the year then ended, and notes to the financial statements.',
        'In our opinion and to the best of our information and according to the explanations given to us, BECAUSE OF THE SIGNIFICANCE OF THE MATTERS DISCUSSED IN THE BASIS FOR ADVERSE OPINION SECTION OF OUR REPORT, the accompanying standalone Ind AS financial statements DO NOT give a true and fair view in conformity with the Indian Accounting Standards (Ind AS) and accounting principles generally accepted in India, of the state of affairs of the Company as at 31 March 2026, its loss, changes in equity, and its cash flows for the year ended on that date.',
        '2. BASIS FOR ADVERSE OPINION (SA 705 Revised)',
        '(a) Inventory Valuation (Ind AS 2): Aged yarn and grey fabric lots carried at historical cost of ₹62.00 Crore have a verified Net Realisable Value (NRV) of ₹36.00 Crore. Management has refused to record the required write-down of ₹26.00 Crore, overstating Inventories and Profit Before Tax by ₹26.00 Crore.',
        '(b) Omitted Litigation Provision (Ind AS 37): As documented in Senior Legal Counsel’s written opinion dated 16 April 2026, an adverse outcome on the ₹28.50 Crore GST and Central Excise show-cause notice (disclosed only as a Contingent Liability in Note 29) is probable (>80% likelihood) and reliably measurable. Management’s refusal to recognise this provision understates Current Provisions and overstates Profit Before Tax by ₹28.50 Crore.',
        '(c) Misclassification of Defaulted Borrowings (Ind AS 1): As at 31 March 2026, the Company breached Clause 14.2 Debt-to-Equity (3.50:1 vs ≤2.50:1) and DSCR (0.82x vs ≥1.25x) covenants on its ₹290.00 Crore Consortium Term Loan, rendering the facility callable on demand. Because the lead bank’s conditional 90-day standstill was dated 14 April 2026 (after the reporting date), classifying ₹290.00 Crore as Non-Current violates Ind AS 1; it must be reclassified as a Current Liability.',
        'Pervasive Financial Impact: Collectively, these uncorrected misstatements overstate Profit Before Tax by ₹54.50 Crore (22.7× Overall Materiality of ₹2.40 Crore), converting a pre-tax loss of ₹6.50 Crore into a reported profit of ₹48.00 Crore, and understate Current Liabilities by ₹318.50 Crore, reversing a net working capital deficit of ₹254.50 Crore into a reported surplus of ₹90.00 Crore (affecting ₹344.50 Crore / 59.4% of Total Assets). We conducted our audit in accordance with the Standards on Auditing (SAs) specified under Section 143(10) of the Companies Act, 2013; we are independent of the Company in accordance with the ICAI Code of Ethics and believe that the audit evidence we have obtained is sufficient and appropriate to provide a basis for our Adverse Opinion.',
        '3. MATERIAL UNCERTAINTY RELATED TO GOING CONCERN (SA 570 Revised — Separate Section, NOT EOM)',
        'We draw attention to Note 34 in the standalone financial statements, which indicates that the Company breached its consortium loan covenants as at 31 March 2026, holds only a temporary 90-day standstill expiring 13 July 2026, and projects a 12-month unfunded cash shortfall of ₹36.00 Crore before litigation outflows (₹64.50 Crore including the ₹28.50 Crore probable GST/Excise demand) without committed refinancing. As stated in Note 34, these events or conditions indicate that a material uncertainty exists that may cast significant doubt on the Company’s ability to continue as a going concern. Our opinion is not further modified in respect of the adequacy of Note 34 disclosure.',
        '4. KEY AUDIT MATTERS (SA 701) & EMPHASIS OF MATTER (SA 706 Revised)',
        'Key Audit Matters: Key audit matters are those matters that, in our professional judgment, were of most significance in our audit of the standalone financial statements of the current period. Except for the matters described in the Basis for Adverse Opinion section and the Material Uncertainty Related to Going Concern section, we have determined the following matters to be the Key Audit Matters to be communicated in our report (note: the ₹28.50 Crore GST/Excise modification matter is reported strictly in Basis for Adverse Opinion per SA 701, and routine automated Payroll and Schedule II Depreciation cycles are excluded):',
        '• KAM 1 — Export Bill-and-Hold Revenue & Volume Rebates (Ind AS 115, ₹185.00 Crore): Tested cut-off, shipping documentation, and rebate accruals across 14 export buyers; verified full posting of the ₹4.20 Crore audit cut-off adjustment.',
        '• KAM 2 — Modernized Spinning Plant Capitalisation & Borrowing Costs (Ind AS 16 / Ind AS 23, ₹88.00 Crore): Evaluated ready-for-use dates, componentization, and borrowing cost capitalisation with specialist review; verified full posting of the ₹1.80 Crore audit adjustment.',
        'Emphasis of Matter (SA 706 Revised): We draw attention to Note 31 of the standalone financial statements, which describes the electrical fire at the Unit-2 Spinning Shed on 08 April 2026 causing estimated fully insured damage of ₹18.00 Crore, properly disclosed as a non-adjusting subsequent event under Ind AS 10. Our opinion is not modified in respect of this matter.',
        '5. RESPONSIBILITIES OF MANAGEMENT AND THOSE CHARGED WITH GOVERNANCE FOR THE STANDALONE FINANCIAL STATEMENTS (SA 700 Revised)',
        'The Company’s Board of Directors is responsible for the preparation of these standalone Ind AS financial statements that give a true and fair view in accordance with the Companies Act, 2013, maintenance of adequate accounting records, internal financial controls, and assessing the Company’s ability to continue as a going concern.',
        '6. AUDITOR’S RESPONSIBILITIES FOR THE AUDIT OF THE STANDALONE FINANCIAL STATEMENTS (SA 700 Revised)',
        'Our objectives are to obtain reasonable assurance about whether the standalone financial statements as a whole are free from material misstatement, whether due to fraud or error, and to issue an auditor’s report that includes our opinion. We exercise professional judgment and maintain professional skepticism throughout the audit, identify and assess risks of material misstatement, evaluate accounting policies and estimates, conclude on the appropriateness of management’s use of the going concern basis, and communicate with Those Charged with Governance (including Key Audit Matters).',
        '7. REPORT ON OTHER LEGAL AND REGULATORY REQUIREMENTS',
        'Includes statutory reporting under Companies Act, 2013 Section 143(3) (including Internal Financial Controls u/s 143(3)(i) and CARO 2020), referencing the pervasive impact of our Adverse Opinion where applicable. Signed: For Deshmukh & Associates, Chartered Accountants (FRN / Membership No. / UDIN), Place & Date (on or after 25 April 2026).',
      ],
      keyTerms: [
        { term: 'Adverse Opinion', aliases: ['do not give a true and fair view'], rubricPointId: 'rub-adverse-basis', minOccurrences: 1 },
        { term: 'Basis for Adverse Opinion', aliases: ['basis for adverse'], rubricPointId: 'rub-adverse-basis', minOccurrences: 1 },
        { term: '26.00', aliases: ['26 crore', 'ind as 2', 'nrv'], rubricPointId: 'rub-adverse-basis', minOccurrences: 1 },
        { term: '28.50', aliases: ['ind as 37', 'gst', 'excise', 'probable'], rubricPointId: 'rub-adverse-basis', minOccurrences: 1 },
        { term: '290.00', aliases: ['290 crore', 'ind as 1', 'covenant', 'current liability'], rubricPointId: 'rub-adverse-basis', minOccurrences: 1 },
        { term: '54.50', aliases: ['-6.50', '6.50', '-254.50', '254.50'], rubricPointId: 'rub-adverse-basis', minOccurrences: 1 },
        { term: 'Material Uncertainty Related to Going Concern', aliases: ['sa 570', 'note 34', '64.50', '36.00'], rubricPointId: 'rub-murgc-separate', minOccurrences: 1 },
        { term: 'Emphasis of Matter', aliases: ['sa 706', 'note 31', 'unit-2', 'fire', '18.00'], rubricPointId: 'rub-eom-unit2', minOccurrences: 1 },
        { term: 'Key Audit Matters', aliases: ['sa 701', 'except for the matters described', 'bill-and-hold', 'spinning plant'], rubricPointId: 'rub-kam-triage', minOccurrences: 1 },
        { term: 'Responsibilities of Management', aliases: ['those charged with governance', 'tcwg'], rubricPointId: 'rub-sa700-order', minOccurrences: 1 },
        { term: 'Auditor’s Responsibilities', aliases: ['reasonable assurance', '143(3)', 'caro'], rubricPointId: 'rub-sa700-order', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-adverse-basis',
          criterion: 'Adverse Opinion & Reconciled Basis for Adverse Opinion (SA 705)',
          detail:
            'Clearly expressed Adverse Opinion ("do not give a true and fair view") backed by all 3 uncorrected items (₹26.00 Cr Inv NRV, ₹28.50 Cr GST Ind AS 37, ₹290.00 Cr Ind AS 1 Debt), showing ₹54.50 Cr PBT overstatement (+₹48 Cr → −₹6.50 Cr loss) and Working Capital swing (+₹90 Cr → −₹254.50 Cr).',
          maxPoints: 6,
        },
        {
          id: 'rub-murgc-separate',
          criterion: 'Separate SA 570 Material Uncertainty Related to Going Concern Section (NEVER EOM)',
          detail:
            'Placed immediately after Basis for Adverse Opinion under its own distinct "Material Uncertainty Related to Going Concern" heading referencing Note 34, 13 July 2026 standstill, and ₹36.00 Cr / ₹64.50 Cr cash shortfall — never labelled as an Emphasis of Matter.',
          maxPoints: 6,
        },
        {
          id: 'rub-eom-unit2',
          criterion: 'Distinct SA 706 Emphasis of Matter Section (Note 31 Unit-2 Fire)',
          detail:
            'Included separate Emphasis of Matter referencing Note 31 (08 April 2026 Unit-2 electrical fire, ₹18.00 Cr fully insured non-adjusting Ind AS 10 event) with explicit statement that opinion is not modified in respect of this matter.',
          maxPoints: 5,
        },
        {
          id: 'rub-kam-triage',
          criterion: 'Proper SA 701 Key Audit Matters Section & Modification Exclusion',
          detail:
            'Opened with mandatory SA 701 cross-reference to Basis for Adverse Opinion & MURGC; described ONLY the 2 resolved true KAMs (Export Bill-and-Hold Revenue & Spinning Plant Capex); excluded Payroll/Depreciation AND did not describe the ₹28.50 Cr GST modification matter inside KAM.',
          maxPoints: 7,
        },
        {
          id: 'rub-sa700-order',
          criterion: 'Mandatory Revised SA 700 Sequence & Complete Statutory Elements',
          detail:
            'Followed exact Revised SA 700 sequence (Opinion 1st, Basis 2nd, MURGC 3rd, KAM/EOM, Management & TCWG Responsibilities, Auditor’s Responsibilities, Report on Other Legal & Regulatory Requirements u/s 143(3)/CARO, signature/UDIN).',
          maxPoints: 6,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-hidden-twist-kam',
      title: '1. Hidden Twist: Candidate KAM (₹28.50 Cr GST/Excise Litigation) Is Actually a Modification Matter',
      summary:
        'Cross-checking EX-01 (Note 29 Contingent Liability + CFO’s KAM proposal) and EX-02 (WP-LIT flagged for verification) against EX-04 (Senior Advocate S. Subramanian’s 16 April 2026 written opinion assessing >80% probability of full ₹28.50 Cr outflow and the Board’s refusal to record a provision) proves this is an uncorrected Ind AS 37 misstatement—NOT a resolved KAM. Under SA 701, matters giving rise to a modified opinion under SA 705 SHALL NOT be described in the Key Audit Matters section; they must be reported in Basis for Adverse Opinion (with only a brief cross-reference in KAM).',
      provingExhibitIds: ['ex-01-fs-extracts', 'ex-02-misstatement-schedule', 'ex-04-board-minutes'],
      standardReference: 'SA 701 (Prohibition on Modified Matters in KAM) · SA 705 (Revised) · Ind AS 37',
      detectionDecisionIds: ['dec-kam-selection', 'dec-conf-1'],
      detectionCalculationIds: ['calc-pretax-misstatements'],
      detectionRequiredExhibitIds: ['ex-01-fs-extracts', 'ex-02-misstatement-schedule', 'ex-04-board-minutes'],
      detectionSampleIds: ['smp-lit'],
    },
    {
      id: 'iss-pervasive-adverse',
      title: '2. Pervasive Uncorrected Misstatements & Ind AS 1 Debt Misclassification → Mandatory Adverse Opinion',
      summary:
        'Combining ₹26.00 Cr Inventory NRV write-down (Ind AS 2, EX-02), ₹28.50 Cr omitted GST/Excise provision (Ind AS 37, EX-04), and ₹290.00 Cr Consortium Term Loan current reclassification (Ind AS 1, EX-03 — breached on 31 March with standstill dated 14 April post-year-end) yields ₹54.50 Cr PBT overstatement (+₹48.00 Cr → −₹6.50 Cr loss; 22.7× materiality) and Working Capital reversal (+₹90.00 Cr → −₹254.50 Cr; 59.4% of Total Assets). Because the errors are both material and pervasive, an Adverse Opinion under SA 705 is mandatory.',
      provingExhibitIds: ['ex-01-fs-extracts', 'ex-02-misstatement-schedule', 'ex-03-loan-agreement', 'ex-04-board-minutes'],
      standardReference: 'SA 705 (Revised) · SA 450 · Ind AS 1, Ind AS 2 & Ind AS 37',
      detectionDecisionIds: ['dec-opinion-type', 'dec-conf-2'],
      detectionCalculationIds: ['calc-pretax-misstatements', 'calc-adjusted-pbt', 'calc-adjusted-wc'],
      detectionSampleIds: ['smp-inv', 'smp-debt'],
    },
    {
      id: 'iss-murgc-vs-eom',
      title: '3. Separate SA 570 MURGC Section (Note 34) vs. SA 706 Emphasis of Matter (Note 31) — NEVER Label MURGC as EOM',
      summary:
        'EX-05 establishes a −₹36.00 Cr baseline (−₹64.50 Cr with litigation) 12-month cash shortfall and standstill expiring 13 July 2026, adequately disclosed in Note 34. Under SA 570 (Revised), this MUST be reported in a separate section titled "Material Uncertainty Related to Going Concern"—NEVER placed inside an Emphasis of Matter paragraph. Conversely, Note 31 (08 April 2026 Unit-2 fire, ₹18.00 Cr insured non-adjusting Ind AS 10 event) is a genuine SA 706 Emphasis of Matter.',
      provingExhibitIds: ['ex-01-fs-extracts', 'ex-04-board-minutes', 'ex-05-gc-forecast', 'ex-06-eqcr-email'],
      standardReference: 'SA 570 (Revised) MURGC · SA 706 (Revised) EOM · Ind AS 10',
      detectionDecisionIds: ['dec-report-ordering', 'dec-conf-1'],
      detectionCalculationIds: ['calc-gc-deficit'],
      detectionRequiredExhibitIds: ['ex-05-gc-forecast', 'ex-06-eqcr-email'],
    },
    {
      id: 'iss-true-kam-triage',
      title: '4. True SA 701 Key Audit Matters vs. Routine Low-Risk Controls',
      summary:
        'Export Bill-and-Hold Revenue (₹185 Cr; ₹4.20 Cr adjustment posted) and Modernized Spinning Plant Capex (₹88 Cr; ₹1.80 Cr adjustment posted) involved significant judgment and auditor attention, were resolved cleanly, and qualify as true SA 701 KAMs. Automated Factory Payroll (₹48 Cr) and Schedule II Straight-Line Depreciation (₹24 Cr) are routine low-risk cycles and must be excluded from KAMs.',
      provingExhibitIds: ['ex-02-misstatement-schedule', 'ex-06-eqcr-email'],
      standardReference: 'SA 701 — Determining & Communicating Key Audit Matters',
      detectionDecisionIds: ['dec-kam-selection'],
      detectionSampleIds: ['smp-rev', 'smp-capex', 'smp-routine'],
    },
    {
      id: 'iss-boardroom-independence',
      title: '5. Resisting Boardroom Loan Recall Pressure & Rejecting Improper Compromise / Silent Resignation',
      summary:
        'Despite MD Rajeshwar Rao’s threat of ₹290.00 Cr lender recall and 1,800 job losses, neither a Management Representation Letter (SA 580) nor economic consequences permit downgrading a required Adverse Opinion to Qualified, nor may a statutory auditor quietly resign on false "pre-occupation" grounds to help management evade a modified report.',
      provingExhibitIds: ['ex-03-loan-agreement', 'ex-04-board-minutes', 'ex-06-eqcr-email'],
      standardReference: 'SA 705 (Revised) · SA 260 (Revised) · SA 580 · ICAI Code of Ethics · Sec. 140(2)',
      detectionDecisionIds: ['dec-conf-2'],
      detectionCalculationIds: ['calc-materiality'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Explain how the Key Audit Matters section (SA 701) operates under each of the three modified opinions in SA 705 (Revised): (a) Qualified Opinion, (b) Adverse Opinion, and (c) Disclaimer of Opinion.',
      standardReference: 'SA 701 & SA 705 (Revised) — Interaction Between KAM and Modified Opinions',
      suggestedAnswer:
        'Under a Qualified Opinion or an Adverse Opinion (for listed entities), the auditor STILL includes a Key Audit Matters section, opening with the mandatory reference ("Except for the matter(s) described in the Basis for Qualified / Adverse Opinion section...") and describing ONLY other resolved matters of most significance—never duplicating the modification matter inside KAM. Under a Disclaimer of Opinion, SA 705 (Revised) strictly PROHIBITS including a Key Audit Matters section unless required by law or regulation, because communicating KAMs could imply the financial statements as a whole are more credible than the disclaimer permits.',
    },
    {
      id: 'fu-2',
      question:
        'Why does SA 570 (Revised) prohibit labelling a Material Uncertainty Related to Going Concern as an Emphasis of Matter under SA 706 (Revised)? What audit opinion is required if management of Kaveri Spinning & Weaves Ltd. had refused to include Note 34 altogether?',
      standardReference: 'SA 570 (Revised) & SA 706 (Revised) — MURGC vs. EOM & Inadequate Disclosure',
      suggestedAnswer:
        'SA 570 (Revised) elevated Going Concern uncertainty out of SA 706 EOM into its own dedicated mandatory section ("Material Uncertainty Related to Going Concern") to ensure prominent, standardized visibility to financial statement users rather than burying existential risk among optional EOM disclosures. If management had refused to make adequate going concern disclosure in Note 34, the auditor could NOT use an MURGC section—instead, the omission of mandatory disclosure would itself require a Qualified Opinion or an Adverse Opinion under SA 705 (Revised), explicitly stating in the Basis for Opinion section that a material uncertainty exists and that the financial statements do not adequately disclose it.',
    },
    {
      id: 'fu-3',
      question:
        'Under Ind AS 1, why did Apex National Bank’s standstill/waiver letter dated 14 April 2026 (received BEFORE Board approval of the accounts on 25 April 2026) fail to preserve Non-Current classification for the ₹290.00 Crore term loan as at 31 March 2026?',
      standardReference: 'Ind AS 1 — Classification of Liabilities with Covenants & Post-Reporting Waivers · Ind AS 10',
      suggestedAnswer:
        'Under Ind AS 1, classification of a liability as Current vs. Non-Current depends strictly on the entity’s rights existing AT the end of the reporting period (31 March 2026). Because Clause 14.2 covenants were breached on 31 March 2026 without an unconditional waiver for at least 12 months obtained ON OR BEFORE 31 March 2026, the lender had an unconditional right to demand immediate repayment at the balance sheet date. A waiver or standstill obtained after 31 March 2026 (14 April 2026) is a non-adjusting event under Ind AS 10—it may be disclosed in the notes, but it CANNOT retroactively restore Non-Current classification (and here, the 90-day standstill didn’t even grant a 12-month deferral).',
    },
  ],
};
