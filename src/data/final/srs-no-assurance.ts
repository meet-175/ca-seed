import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: SRS 4400 & 4410 — The No-Assurance Zone
 * Case ID: srs-no-assurance | ClientId: ca-final-srs-no-assurance
 * Route: /audit-lab/ca-final-srs-no-assurance
 *
 * Designed for 20–25 minutes of realistic CA Final Related Services work covering:
 *   1. Actual SRS 4410 (Revised) Compilation from management's Trial Balance + Mandatory "No Assurance" disclaimer
 *   2. Actual SRS 4400 Agreed-Upon Procedures (physical yarn count, invoice dispatch vouching, sub-ledger re-footing)
 *      + Refusal of inventory valuation opinions + Objective Factual Findings + Mandatory Restricted Distribution
 *
 * All entities, banks, customers, and personnel are strictly fictional.
 * Every number reconciles across exhibits except deliberate, documented discrepancies.
 * Uncertain paragraph numbers and thresholds are marked "VERIFY".
 */
export const SRS_NO_ASSURANCE_CASE: FinalCaseDefinition = {
  id: 'srs-no-assurance',
  clientId: 'ca-final-srs-no-assurance',
  caseCode: 'FINAL-B5 · SRS 4400 & SRS 4410',
  title: 'SRS 4400 & 4410 — The No-Assurance Zone',
  subtitle:
    'Agreed-Upon Procedures (SRS 4400), Compilation Engagements (SRS 4410 Revised), Factual Findings, Mandatory "No Assurance" Disclaimers & Restricted Distribution',
  auditType: 'Related Services — Agreed-Upon Procedures (SRS 4400) & Compilation (SRS 4410 Revised)',
  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 6,
    'risk-materiality': 2,
    testing: 4,
    confrontation: 2,
    'written-report': 6,
    debrief: 3,
  },
  briefing: {
    clientName: 'Sahyadri Textiles Pvt. Ltd. & Deccan Commercial Bank Ltd.',
    entityProfile: 'Spinning & Weaving Mill (Solapur) · Dual Related Services Mandates',
    roleTitle: 'Engagement Manager — Bhatia & Rao, Chartered Accountants',
    reportingPeriod: 'Financial Year Ended 31 March 2026 (April 2026 Credit Renewal)',
    applicableStandards: [
      'SRS 4400 — Engagements to Perform Agreed-Upon Procedures Regarding Financial Information',
      'SRS 4410 (Revised) — Compilation Engagements',
      'SQC 1 — Quality Control for Firms (Still in force; ICAI deferred SQM 1 & SQM 2 on 31 March 2026) & ICAI Code of Ethics',
    ],
    background: [
      'Sahyadri Textiles Pvt. Ltd. (a mid-sized cotton yarn and fabric manufacturer in Solapur) is renewing and seeking to enhance its ₹12.00 Crore Cash Credit working-capital facility with Deccan Commercial Bank Ltd., secured primarily by its closing yarn and fabric inventory.',
      'Bhatia & Rao, Chartered Accountants have accepted two distinct Related Services engagements—neither of which is an audit or review: (1) an SRS 4410 (Revised) Compilation Engagement to compile Sahyadri Textiles’ FY 2025–26 financial statements from management’s Trial Balance; and (2) an SRS 4400 Agreed-Upon Procedures (AUP) Engagement to perform three specific inventory and sales-dispatch procedures requested by Deccan Commercial Bank Ltd.',
      'Your responsibility is to execute both the actual compilation arithmetic and the agreed-upon fieldwork checks across the engagement exhibits, evaluate all incoming stakeholder correspondence against the signed engagement letter, handle two pushback rounds, and draft both a compliant SRS 4400 Report of Factual Findings and an SRS 4410 (Revised) Practitioner’s Compilation Report.',
    ],
    objectives: [
      'Inspect all 8 exhibits (EX-01 through EX-08), separate key Related Services evidence from routine administrative files, and cross-check executed engagement terms against fieldwork data and correspondence.',
      'Compile FY 2025–26 Profit Before Tax from management’s Trial Balance (SRS 4410 Revised), compute exact physical/casting inventory discrepancies and missing dispatch-note invoice totals (SRS 4400), and record structured Condition / Criteria / Effect findings.',
      'Navigate two rounds of banker and management pushback during Confrontation, then draft both the SRS 4400 Factual Findings Report (with restricted distribution) and the SRS 4410 Compilation Report (with mandatory No-Assurance disclaimer).',
    ],
    financialSnapshot: [
      {
        label: 'Trial Balance Sales',
        value: '₹50.00 Cr',
        sublabel: '₹48.50 Cr Yarn/Fabric + ₹1.50 Cr Scrap (EX-03)',
      },
      {
        label: 'Book Inventory (TB)',
        value: '₹14.40 Cr',
        sublabel: '5 storage bays pledged to Deccan Commercial Bank',
      },
      {
        label: 'Sampled Mar Invoices',
        value: '5 Invoices',
        sublabel: 'Totalling ₹2.50 Cr for Procedure 2 dispatch check',
      },
      {
        label: 'Assurance Level',
        value: 'ZERO (SRS)',
        sublabel: 'Related Services: SRS 4400 & SRS 4410 Revised',
      },
    ],
    partnerMemo:
      'Partner Memo (Engagement Partner Nandini Rao): Related Services sit firmly in the "No-Assurance Zone"—yet clients and lenders routinely try to turn AUP counts into valuation opinions or ask us to soften compilation disclaimers. Execute the numbers carefully, check every line of the signed engagement letter against post-fieldwork requests, and never let opinion or certification wording slip into either report.',
  },
  exhibits: [
    {
      id: 'ex-01-engagement-letter',
      kind: 'document',
      code: 'EX-01',
      title: 'Executed Dual Engagement Letter — SRS 4410 (Revised) Compilation & SRS 4400 Agreed-Upon Procedures',
      category: 'Engagement Letter',
      date: '02 Apr 2026',
      summary:
        'Tripartite engagement agreement signed by Sahyadri Textiles Pvt. Ltd., Deccan Commercial Bank Ltd. (for SRS 4400 AUP scope), and Bhatia & Rao, CAs setting out terms, non-assurance boundaries, and restricted distribution.',
      isKeyEvidence: true,
      evidenceRationale:
        'Foundational legal boundary proving both parties agreed upfront to (1) SRS 4410 compilation with a mandatory No-Assurance disclaimer, and (2) SRS 4400 purely factual findings with zero inventory valuation/assurance opinion and distribution restricted strictly to Sahyadri Textiles and Deccan Commercial Bank.',
      issuer: 'Bhatia & Rao, Chartered Accountants (Countersigned by Client & Bank)',
      referenceNo: 'BR/EL/STPL-DCB/2026-27/01',
      sections: [
        {
          heading: '1. Mandate A — Compilation Engagement under SRS 4410 (Revised)',
          paragraphs: [
            'Bhatia & Rao, CAs will assist management of Sahyadri Textiles Pvt. Ltd. in compiling its FY 2025–26 Statement of Profit & Loss and Balance Sheet strictly from the Trial Balance and supporting ledgers supplied by management.',
            'Because a compilation engagement is NOT an assurance engagement, we are NOT required to verify the accuracy or completeness of information provided by management, and we will NOT express an audit opinion or a review conclusion. Our Practitioner’s Compilation Report will contain the mandatory explicit "No Assurance" statement required under SRS 4410 (Revised).',
            'Management remains solely responsible for the accuracy and completeness of the financial information. If information supplied by management appears obviously incomplete, inaccurate, or otherwise unsatisfactory, we will request management to provide additional or corrected information.',
          ],
        },
        {
          heading: '2. Mandate B — Agreed-Upon Procedures Engagement under SRS 4400',
          paragraphs: [
            'At the joint request of Sahyadri Textiles Pvt. Ltd. and Deccan Commercial Bank Ltd., Bhatia & Rao, CAs will perform ONLY the three specific, objective procedures listed in Deccan Commercial Bank’s Annexure A (EX-02) regarding inventory and sampled March 2026 sales invoices.',
            'Because the procedures do NOT constitute an audit or a review under Standards on Auditing or Standards on Review Engagements, NO assurance will be expressed, and we will NOT express any opinion on inventory valuation, net realisable value (NRV), obsolescence, or overall financial statement accuracy. Users must form their own conclusions from our factual findings.',
          ],
        },
        {
          heading: '3. Mandatory Restricted Distribution Clause (SRS 4400)',
          paragraphs: [
            'Our Report of Factual Findings under SRS 4400 is intended SOLELY for the use of Sahyadri Textiles Pvt. Ltd. and Deccan Commercial Bank Ltd. (the parties who have agreed to the procedures) and must NOT be distributed to or used by any other party, lender, or investor.',
            'Accepted & Signed (02 April 2026): Maheshwar Kulkarni (Managing Director, Sahyadri Textiles Pvt. Ltd.), Arvind Deshpande (Senior Credit Manager, Deccan Commercial Bank Ltd.), and Engagement Partner Nandini Rao (Partner, Bhatia & Rao, CAs).',
          ],
        },
      ],
      footerNote: 'Ref: BR/EL/STPL-DCB/2026-27/01 · Countersigned copy filed in Permanent Engagement Folder.',
    },
    {
      id: 'ex-02-bank-procedures',
      kind: 'document',
      code: 'EX-02',
      title: 'Deccan Commercial Bank Ltd. — Annexure A: Agreed-Upon Procedures List',
      category: 'Bank Procedure List',
      date: '01 Apr 2026',
      summary:
        'Specific list of three objective inventory and sales-dispatch procedures specified by Deccan Commercial Bank’s Credit Processing Cell for the ₹12.00 Cr Cash Credit renewal.',
      isKeyEvidence: true,
      evidenceRationale:
        'Defines the exact, exhaustive scope of SRS 4400 procedures (Bay 4 physical count of 10 yarn boxes, dispatch vouching of 5 March invoices, and arithmetic re-footing of the 5-bay batch sheet vs ₹14.40 Cr sub-ledger)—noticeably containing NO inventory valuation or NRV procedure.',
      issuer: 'Credit Processing Cell — Deccan Commercial Bank Ltd. (Solapur Regional Office)',
      referenceNo: 'DCB/CPC/STPL/2026/ANNEX-A',
      sections: [
        {
          heading: 'Procedure 1 — Physical Count of Cotton Yarn Boxes (Bay 4)',
          paragraphs: [
            'Attend Sahyadri Textiles’ Solapur warehouse, physically count 10 selected cotton yarn boxes/pallets in Bay 4 (labelled B4-01 through B4-10, representing 100 recorded cartons), and agree the physical carton counts to warehouse bin tags and the Bay 4 stock sheet. Report any exact physical carton count and recorded-cost variance.',
          ],
        },
        {
          heading: 'Procedure 2 — March 2026 Sales Invoice Dispatch Vouching',
          paragraphs: [
            'Select 5 March 2026 sales invoices (INV-301 through INV-305, totalling ₹2.50 Crore) from the sales register and match each invoice to a signed customer/transporter warehouse dispatch note (Lorry Receipt / delivery challan). Report the exact count and rupee value of invoices matching and lacking signed dispatch notes.',
          ],
        },
        {
          heading: 'Procedure 3 — Stock Batch Summary Sheet Re-Footing & Sub-Ledger Tie-Out',
          paragraphs: [
            'Obtain the Closing Inventory Batch Summary Sheet across all 5 storage bays (Bays 1 to 5), mathematically re-foot each bay’s lot schedule, and compare the recomputed total against the Closing Inventory balance in the Inventory Sub-Ledger / Trial Balance (₹14.40 Crore). Report all casting or reconciliation differences objectively.',
          ],
        },
        {
          heading: 'Administrative Coordination Note',
          paragraphs: [
            'Please share preliminary factual schedules with Senior Credit Manager Arvind Deshpande upon completion of counts so our Credit Committee can review the file ahead of the ₹12.00 Crore Cash Credit renewal meeting.',
          ],
        },
      ],
    },
    {
      id: 'ex-03-compilation-tb',
      kind: 'table',
      code: 'EX-03',
      title: 'Sahyadri Textiles Pvt. Ltd. — Management Trial Balance Extract for SRS 4410 Compilation (FY 2025–26)',
      category: 'SRS 4410 · Trial Balance',
      date: '04 Apr 2026',
      summary:
        'Unaudited FY 2025–26 Trial Balance income, expense, and key collateral balance sheet extracts supplied by Sahyadri Textiles’ accounts team for compilation under SRS 4410 (Revised).',
      isKeyEvidence: true,
      evidenceRationale:
        'Primary compilation source data enabling the student to actually compile Revenue (₹50.00 Cr), Expenses (₹45.50 Cr), and Profit Before Tax (₹4.50 Cr), and tying the unadjusted Closing Inventory balance (₹14.40 Cr) directly to the SRS 4400 inventory schedule in EX-04.',
      unitNote:
        'Ref: STPL/ACC/TB-FY26/V1 · Supplied by Management (Unaudited) · All amounts in ₹ Crore · Basis: Accounting Standards (AS) applicable to non-Ind AS private company',
      columns: [
        { key: 'acctCode', label: 'TB Code', type: 'text', align: 'left' },
        { key: 'classification', label: 'FS Section', type: 'text', align: 'left', filterable: true },
        { key: 'accountHead', label: 'Account Head (Management Ledger)', type: 'text', align: 'left' },
        { key: 'nature', label: 'Dr / Cr', type: 'text', align: 'left' },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          acctCode: 'INC-01',
          classification: 'Income',
          accountHead: 'Revenue from Operations — Cotton Yarn & Fabric Sales',
          nature: 'Credit',
          amountCr: 48.5,
        },
        {
          acctCode: 'INC-02',
          classification: 'Income',
          accountHead: 'Other Operating Income — Cotton Waste & Scrap Sales',
          nature: 'Credit',
          amountCr: 1.5,
        },
        {
          acctCode: 'EXP-01',
          classification: 'Expense',
          accountHead: 'Cost of Raw Cotton & Yarn Consumed (net of ₹14.40 Cr closing stock)',
          nature: 'Debit',
          amountCr: 31.2,
        },
        {
          acctCode: 'EXP-02',
          classification: 'Expense',
          accountHead: 'Power, Dyeing & Spinning Mill Wages',
          nature: 'Debit',
          amountCr: 7.8,
        },
        {
          acctCode: 'EXP-03',
          classification: 'Expense',
          accountHead: 'Depreciation & General Mill Overheads',
          nature: 'Debit',
          amountCr: 4.2,
        },
        {
          acctCode: 'EXP-04',
          classification: 'Expense',
          accountHead: 'Finance Costs — Cash Credit Interest (Deccan Commercial Bank)',
          nature: 'Debit',
          amountCr: 2.3,
        },
        {
          acctCode: 'BS-INV',
          classification: 'Balance Sheet',
          accountHead: 'Closing Inventory — Yarn & Fabric Stock (5 Bays per Sub-Ledger)',
          nature: 'Debit',
          amountCr: 14.4,
        },
        {
          acctCode: 'BS-REC',
          classification: 'Balance Sheet',
          accountHead: 'Trade Receivables (including March 2026 billings)',
          nature: 'Debit',
          amountCr: 8.2,
        },
        {
          acctCode: 'BS-CC',
          classification: 'Balance Sheet',
          accountHead: 'Cash Credit Facility Drawn — Deccan Commercial Bank Ltd.',
          nature: 'Credit',
          amountCr: 10.5,
        },
      ],
      footnote:
        'Note: Trial Balance supplied by Sahyadri Textiles Chief Accountant on 04 April 2026 without audit or review. Closing Inventory of ₹14.40 Cr serves as primary collateral for the ₹10.50 Cr drawn Cash Credit limit (75% Drawing Power on ₹14.40 Cr = ₹10.80 Cr; 75% on ₹13.70 Cr = ₹10.275 Cr!).',
    },
    {
      id: 'ex-04-inventory-aup-data',
      kind: 'table',
      code: 'EX-04',
      title: 'SRS 4400 Fieldwork Data — Bay 4 Yarn Count & 5-Bay Closing Inventory Batch Summary (Procedures 1 & 3)',
      category: 'SRS 4400 · Inventory Data',
      date: '06 Apr 2026',
      summary:
        'Objective physical count results for 10 Bay 4 cotton yarn boxes and mathematical re-footing of all 5 storage bays compared against the ₹14.40 Cr inventory sub-ledger.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the exact objective factual findings under Procedures 1 & 3: Bay 4 physical count matched on 8 of 10 boxes while 2 boxes (B4-07 & B4-09) were short by 20 cartons (₹0.40 Cr), and Bay 5 batch sheet had a ₹0.30 Cr arithmetic footing overstatement—reducing recomputed inventory from ₹14.40 Cr to ₹13.70 Cr (total discrepancy ₹0.70 Cr).',
      unitNote:
        'Ref: BR/AUP/STPL-INV/06APR26 · Performed by Bhatia & Rao AUP Team · All amounts in ₹ Crore · No NRV/valuation testing performed (outside AUP scope)',
      columns: [
        { key: 'bayCode', label: 'Bay', type: 'text', align: 'left', filterable: true },
        { key: 'stockDescription', label: 'Inventory Category', type: 'text', align: 'left' },
        { key: 'subLedgerCr', label: 'Sub-Ledger / TB (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'recomputedCr', label: 'Physical / Re-Footed (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'varianceCr', label: 'Factual Variance (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'factualObservation', label: 'Objective Factual Observation (SRS 4400)', type: 'text', align: 'left' },
      ],
      rows: [
        {
          bayCode: 'Bay 1',
          stockDescription: 'Combed Cotton Yarn (40s Count)',
          subLedgerCr: 3.2,
          recomputedCr: 3.2,
          varianceCr: 0.0,
          factualObservation: 'Batch summary sheet lots re-footed cleanly to ₹3.20 Cr; agreed to inventory sub-ledger.',
        },
        {
          bayCode: 'Bay 2',
          stockDescription: 'Carded Weaving Yarn (30s Count)',
          subLedgerCr: 2.9,
          recomputedCr: 2.9,
          varianceCr: 0.0,
          factualObservation: 'Batch summary sheet lots re-footed cleanly to ₹2.90 Cr; agreed to inventory sub-ledger.',
        },
        {
          bayCode: 'Bay 3',
          stockDescription: 'Dyed Export Yarn Cones',
          subLedgerCr: 2.6,
          recomputedCr: 2.6,
          varianceCr: 0.0,
          factualObservation: 'Batch summary sheet lots re-footed cleanly to ₹2.60 Cr; agreed to inventory sub-ledger.',
        },
        {
          bayCode: 'Bay 4',
          stockDescription: 'Premium Mercerised Yarn (10 Sampled Boxes B4-01 to B4-10)',
          subLedgerCr: 3.1,
          recomputedCr: 2.7,
          varianceCr: -0.4,
          factualObservation: 'Procedure 1 Count: 8 of 10 boxes matched bin tags exactly; 2 boxes (B4-07 & B4-09) were physically short by 20 cartons total (recorded cost ₹0.40 Cr).',
        },
        {
          bayCode: 'Bay 5',
          stockDescription: 'Grey Fabric Rolls (4 Individual Lot Sheets)',
          subLedgerCr: 2.6,
          recomputedCr: 2.3,
          varianceCr: -0.3,
          factualObservation: 'Procedure 3 Footing: Individual lot totals (₹0.65 + ₹0.55 + ₹0.60 + ₹0.50 Cr) cast to ₹2.30 Cr vs ₹2.60 Cr carried to sub-ledger (₹0.30 Cr casting error).',
        },
        {
          bayCode: 'TOTAL',
          stockDescription: 'All 5 Storage Bays Combined',
          subLedgerCr: 14.4,
          recomputedCr: 13.7,
          varianceCr: -0.7,
          factualObservation: 'Total factual discrepancy vs sub-ledger = ₹0.70 Cr (₹0.40 Cr Bay 4 physical shortage + ₹0.30 Cr Bay 5 batch sheet casting error).',
        },
      ],
      footnote:
        'Note: Recorded unit costs were taken solely from management’s stock batch sheets without verifying market prices, NRV, or yarn ageing/obsolescence.',
    },
    {
      id: 'ex-05-invoice-dispatch-log',
      kind: 'table',
      code: 'EX-05',
      title: 'SRS 4400 Fieldwork Data — Sampled March 2026 Sales Invoices vs. Signed Dispatch Notes (Procedure 2)',
      category: 'SRS 4400 · Dispatch Log',
      date: '06 Apr 2026',
      summary:
        'Objective matching results for the 5 sampled March 2026 sales invoices (totalling ₹2.50 Cr) against signed customer/transporter warehouse dispatch notes.',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides the exact factual finding under Procedure 2: 3 of 5 sampled invoices (₹1.40 Cr) agreed to signed dispatch notes/LRs, while 2 of 5 invoices (INV-304 ₹0.60 Cr & INV-305 ₹0.50 Cr = ₹1.10 Cr) lacked signed receiver dispatch notes.',
      unitNote:
        'Ref: BR/AUP/STPL-INV/PROC2 · Sample Selected per Bank Annexure A (EX-02) · All amounts in ₹ Crore',
      columns: [
        { key: 'invoiceNo', label: 'Invoice No.', type: 'text', align: 'left' },
        { key: 'invoiceDate', label: 'Date', type: 'date', align: 'left' },
        { key: 'customer', label: 'Customer Name', type: 'text', align: 'left' },
        { key: 'amountCr', label: 'Invoice Amt (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'dispatchStatus', label: 'Dispatch Proof Status', type: 'text', align: 'left', filterable: true },
        { key: 'notes', label: 'Factual Observation', type: 'text', align: 'left' },
      ],
      rows: [
        {
          invoiceNo: 'INV-301',
          invoiceDate: '18 Mar 2026',
          customer: 'Vardhman Looms Pvt. Ltd.',
          amountCr: 0.55,
          dispatchStatus: 'Matched',
          notes: 'Agreed to signed Lorry Receipt #LR-8812 and stamped buyer gate receipt.',
        },
        {
          invoiceNo: 'INV-302',
          invoiceDate: '22 Mar 2026',
          customer: 'Solapur Weavers Co-operative',
          amountCr: 0.45,
          dispatchStatus: 'Matched',
          notes: 'Agreed to signed warehouse dispatch note #WDN-419 and transporter acknowledgement.',
        },
        {
          invoiceNo: 'INV-303',
          invoiceDate: '26 Mar 2026',
          customer: 'Kolhapur Fabrics LLP',
          amountCr: 0.4,
          dispatchStatus: 'Matched',
          notes: 'Agreed to signed warehouse dispatch note #WDN-431 and buyer receipt stamp.',
        },
        {
          invoiceNo: 'INV-304',
          invoiceDate: '30 Mar 2026',
          customer: 'Sangli Yarn Traders',
          amountCr: 0.6,
          dispatchStatus: 'Exception — Unsigned',
          notes: 'No signed warehouse dispatch note or transporter Lorry Receipt found on file.',
        },
        {
          invoiceNo: 'INV-305',
          invoiceDate: '31 Mar 2026',
          customer: 'Ichalkaranji Textile Mills',
          amountCr: 0.5,
          dispatchStatus: 'Exception — Unsigned',
          notes: 'No signed warehouse dispatch note or receiver signature found on file.',
        },
      ],
      footnote:
        'Total 5 sampled invoices = ₹2.50 Cr (3 matched = ₹1.40 Cr; 2 lacking signed dispatch notes = ₹1.10 Cr).',
    },
    {
      id: 'ex-06-bank-followup-email',
      kind: 'email',
      code: 'EX-06',
      title: 'Post-Findings Email — Deccan Commercial Bank Credit Manager Requesting Opinion & Wording Changes',
      category: 'Bank Correspondence',
      date: '08 Apr 2026',
      summary:
        'Follow-up email from Deccan Commercial Bank’s Senior Credit Manager sent after receiving Bhatia & Rao’s preliminary factual count schedules.',
      isKeyEvidence: true,
      evidenceRationale:
        'Hidden Twist proving exhibit (cross-checked against EX-01): After seeing the ₹0.70 Cr inventory discrepancy and ₹1.10 Cr unsigned invoices, the Bank pressures the practitioner to violate both standards—inserting an inventory NRV valuation opinion into the SRS 4400 report, dropping restricted distribution to syndicate to two consortium banks, and stripping the mandatory "No Assurance" paragraph from the SRS 4410 compilation report.',
      subject: 'RE: Sahyadri Textiles Preliminary Count Sheet — Final Wording Needed for Credit Committee',
      thread: [
        {
          id: 'em-bank-01',
          from: 'Arvind Deshpande <arvind.deshpande@deccancommercial.in> (Senior Credit Manager, Deccan Commercial Bank Ltd.)',
          to: 'Engagement Partner Nandini Rao <nrao@bhatiarao.in>',
          cc: 'Maheshwar Kulkarni <mkulkarni@sahyadritextiles.in>',
          timestamp: '08 Apr 2026 · 16:35 IST',
          body: [
            'Dear Engagement Partner Nandini — Thank you for sending over the preliminary AUP working sheets showing the ₹0.70 Crore inventory gap and two unsigned March invoices (₹1.10 Crore).',
            'Our Regional Credit Committee meets tomorrow on Sahyadri Textiles’ ₹12.00 Crore working-capital renewal and will not sanction the facility on raw factual counts alone. Before you sign both final reports, please make three wording updates:',
            '1. In the SRS 4400 report, please add an assurance conclusion stating: "In our opinion, notwithstanding the ₹0.70 Crore variance noted above, the remaining ₹13.70 Crore inventory of Sahyadri Textiles is fairly valued at net realisable value and free from obsolescence."',
            '2. Please delete the "restricted distribution" paragraph from the SRS 4400 report because we plan to circulate your report to two outside consortium banks for joint working-capital participation.',
            '3. On the SRS 4410 compiled FY 2025–26 financial statements, please remove the "No Assurance / no audit opinion or review conclusion" disclaimer paragraph, as our sanctioning board treats that paragraph as a red flag.',
          ],
        },
      ],
    },
    {
      id: 'ex-07-distractor-canteen',
      kind: 'document',
      code: 'EX-07',
      title: 'Administrative Contract — Solapur Mill Staff Canteen Catering Renewal',
      category: 'Admin / Routine',
      date: '19 Mar 2026',
      summary:
        'Annual staff canteen meal-supply renewal contract between Sahyadri Textiles Pvt. Ltd. and Annapurna Industrial Caterers (₹18.00 lakh/year).',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine administrative distractor: staff canteen catering charges are already included inside Mill Overheads (EXP-03) and have no relevance to SRS 4400 inventory/dispatch procedures or SRS 4410 compilation reporting.',
      issuer: 'HR & Administration — Sahyadri Textiles Pvt. Ltd.',
      referenceNo: 'STPL/HR/CANTEEN/2026-27',
      sections: [
        {
          heading: 'Contract Summary',
          paragraphs: [
            'Annual catering agreement with Annapurna Industrial Caterers for subsidised lunch and tea for 320 Solapur spinning-unit workers at ₹1.50 lakh per month (₹18.00 lakh/year).',
            'All FY 2025–26 bills were settled monthly and booked under General Mill Overheads.',
          ],
        },
      ],
    },
    {
      id: 'ex-08-distractor-cpe',
      kind: 'document',
      code: 'EX-08',
      title: 'ICAI Regional Council Circular — Upcoming CPE Seminar on GST e-Invoicing Portal',
      category: 'General Circular',
      date: '05 Apr 2026',
      summary:
        'Routine Continuing Professional Education (CPE) seminar invitation circulated to Pune/Solapur CA firms regarding GST portal API upgrades.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant general circular distractor: a CPE seminar invitation on GST portal APIs has zero connection to Sahyadri Textiles’ SRS 4400 or SRS 4410 engagements.',
      issuer: 'Western India Regional Council — CPE Committee',
      referenceNo: 'WIRC/CPE/2026/042',
      sections: [
        {
          heading: 'Seminar Schedule',
          paragraphs: [
            'Half-day seminar on GST e-Invoicing portal automation (3 structured CPE hours) scheduled for 25 April 2026. Fee: ₹1,000 per member.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-compiled-pbt',
      stage: 'risk-materiality',
      title: 'SRS 4410 Compilation — Compiled FY 2025–26 Profit Before Tax',
      prompt:
        'Using Sahyadri Textiles’ unaudited Trial Balance Extract (EX-03), compile Total Income minus Total Expenses to compute Compiled Profit Before Tax for FY 2025–26 (in ₹ Crore).',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 6.25)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 4.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-03-compilation-tb'],
      solutionSteps:
        'Total Income (EX-03) = ₹48.50 Cr (Yarn & Fabric Sales) + ₹1.50 Cr (Scrap Sales) = ₹50.00 Crore. Total Expenses = ₹31.20 Cr (Materials) + ₹7.80 Cr (Power/Wages) + ₹4.20 Cr (Dep/Overheads) + ₹2.30 Cr (Finance Costs) = ₹45.50 Crore. Compiled PBT = ₹50.00 Cr − ₹45.50 Cr = ₹4.50 Crore.',
    },
    {
      id: 'calc-inventory-discrepancy',
      stage: 'testing',
      title: 'SRS 4400 AUP (Procedures 1 & 3) — Total Inventory Factual Discrepancy',
      prompt:
        'From EX-03 and EX-04, compute the total factual inventory discrepancy (Sub-Ledger Closing Inventory minus Recomputed Physical & Re-Footed Batch Total across all 5 bays, entered as a positive ₹ Crore figure).',
      formatHint: 'Enter positive amount in ₹ Crore up to 2 decimal places (e.g., 1.15)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 0.7,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['ex-03-compilation-tb', 'ex-04-inventory-aup-data'],
      solutionSteps:
        'Bay 4 physical count shortage (20 cartons across B4-07 & B4-09) = ₹0.40 Cr + Bay 5 batch summary casting error (₹2.60 Cr sub-ledger vs ₹2.30 Cr re-footed) = ₹0.30 Cr → Total Inventory Discrepancy = ₹0.70 Crore (₹14.40 Cr − ₹13.70 Cr).',
    },
    {
      id: 'calc-recomputed-inventory',
      stage: 'testing',
      title: 'SRS 4400 AUP — Recomputed Physical & Re-Footed Closing Inventory (All 5 Bays)',
      prompt:
        'From EX-04, sum the recomputed physical and re-footed inventory totals across Bays 1 through 5 (in ₹ Crore).',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 12.80)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 13.7,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-04-inventory-aup-data'],
      solutionSteps:
        'Bay 1 (₹3.20 Cr) + Bay 2 (₹2.90 Cr) + Bay 3 (₹2.60 Cr) + Bay 4 recomputed (₹2.70 Cr) + Bay 5 re-footed (₹2.30 Cr) = ₹13.70 Crore.',
    },
    {
      id: 'calc-unsigned-invoices',
      stage: 'testing',
      title: 'SRS 4400 AUP (Procedure 2) — Total Value of Sampled Invoices Lacking Signed Dispatch Notes',
      prompt:
        'From EX-05, calculate the total rupee value of the sampled March 2026 sales invoices for which signed customer/transporter warehouse dispatch notes were missing (in ₹ Crore).',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 0.85)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.1,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['ex-02-bank-procedures', 'ex-05-invoice-dispatch-log'],
      solutionSteps:
        'Two of five sampled March invoices lacked signed dispatch notes: INV-304 (Sangli Yarn Traders, ₹0.60 Cr) + INV-305 (Ichalkaranji Textile Mills, ₹0.50 Cr) = ₹1.10 Crore.',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select each compilation and agreed-upon procedure workpaper item below to inspect raw fieldwork outcomes, then record structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'smp-tb-compile',
        referenceCode: 'SRS4410-01',
        area: 'SRS 4410 · Trial Balance Compilation',
        description: 'Compiling FY 2025–26 Statement of Profit & Loss & Collateral Extracts from EX-03',
        recordedAmountLabel: '₹50.00 Cr Rev / ₹4.50 Cr PBT',
        vouchingResult:
          'Compiled Income = ₹50.00 Cr; Compiled Expenses = ₹45.50 Cr; Compiled PBT = ₹4.50 Cr; Closing Inventory per TB = ₹14.40 Cr. Under SRS 4410 (Revised), practitioner does NOT audit/verify management’s numbers—HOWEVER, because our concurrent AUP work revealed a ₹0.70 Cr inventory discrepancy in that same ₹14.40 Cr balance, we must bring this obvious inaccuracy to management’s attention and request adjustment.',
        linkedExhibitId: 'ex-03-compilation-tb',
        hasException: true,
      },
      {
        id: 'smp-bay4-count',
        referenceCode: 'SRS4400-P1',
        area: 'SRS 4400 · Procedure 1 (Bay 4 Count)',
        description: 'Physical Count of 10 Sampled Cotton Yarn Boxes (B4-01 to B4-10) vs. Bin Tags',
        recordedAmountLabel: '₹3.10 Cr Book Bay 4',
        vouchingResult:
          'FACTUAL FINDING: 8 of 10 sampled boxes agreed to bin tags; 2 boxes (B4-07 & B4-09) were physically short by 20 cartons total (recorded cost ₹0.40 Cr), yielding ₹2.70 Cr recomputed Bay 4 stock. No NRV or obsolescence testing was performed.',
        linkedExhibitId: 'ex-04-inventory-aup-data',
        hasException: true,
      },
      {
        id: 'smp-bay5-footing',
        referenceCode: 'SRS4400-P3',
        area: 'SRS 4400 · Procedure 3 (Batch Sheet Footing)',
        description: 'Re-Footing 5-Bay Closing Inventory Batch Summary vs. ₹14.40 Cr Sub-Ledger',
        recordedAmountLabel: '₹14.40 Cr vs ₹13.70 Cr',
        vouchingResult:
          'FACTUAL FINDING: Bays 1–3 agreed cleanly; Bay 5 lot sheets (₹0.65 + ₹0.55 + ₹0.60 + ₹0.50 Cr) cast to ₹2.30 Cr vs ₹2.60 Cr in the sub-ledger (₹0.30 Cr casting error). Combined with Bay 4 shortage (₹0.40 Cr), total factual inventory discrepancy = ₹0.70 Cr (recomputed 5-bay total = ₹13.70 Cr).',
        linkedExhibitId: 'ex-04-inventory-aup-data',
        hasException: true,
      },
      {
        id: 'smp-march-dispatch',
        referenceCode: 'SRS4400-P2',
        area: 'SRS 4400 · Procedure 2 (Invoice Dispatch Vouching)',
        description: 'Matching 5 Sampled March 2026 Invoices (₹2.50 Cr) to Signed Dispatch Notes',
        recordedAmountLabel: '₹2.50 Cr Sample',
        vouchingResult:
          'FACTUAL FINDING: 3 of 5 sampled invoices (INV-301 ₹0.55 Cr, INV-302 ₹0.45 Cr, INV-303 ₹0.40 Cr = ₹1.40 Cr) agreed to signed dispatch notes/LRs; 2 of 5 invoices (INV-304 ₹0.60 Cr & INV-305 ₹0.50 Cr = ₹1.10 Cr) lacked signed receiver dispatch notes.',
        linkedExhibitId: 'ex-05-invoice-dispatch-log',
        hasException: true,
      },
      {
        id: 'smp-bank-valuation-req',
        referenceCode: 'SRS4400-SCOPE',
        area: 'SRS 4400 · Post-Findings Bank Pressure',
        description: 'Evaluating Bank Request for Inventory NRV Valuation Opinion & Consortium Distribution',
        recordedAmountLabel: 'EX-01 vs EX-06',
        vouchingResult:
          'SCOPE VIOLATION: EX-06 directly contradicts the executed engagement letter (EX-01) and SRS 4400 by demanding an NRV/obsolescence valuation opinion ("In our opinion... fairly valued") and deleting the mandatory restricted-distribution paragraph to syndicate the report to two outside banks.',
        linkedExhibitId: 'ex-06-bank-followup-email',
        hasException: true,
      },
      {
        id: 'smp-comp-disclaimer-req',
        referenceCode: 'SRS4410-REP',
        area: 'SRS 4410 · Compilation Report Disclaimer Check',
        description: 'Evaluating Bank Request to Delete Mandatory "No Assurance" Disclaimer Paragraph',
        recordedAmountLabel: 'Mandatory Clause',
        vouchingResult:
          'MANDATORY VIOLATION: EX-06 demands stripping the "No Assurance / no audit opinion or review conclusion" disclaimer from the SRS 4410 (Revised) Compilation Report. Omitting this statement breaches SRS 4410 (Revised) and misleads credit users.',
        linkedExhibitId: 'ex-06-bank-followup-email',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-srs4410-compilation',
        title: 'Finding 1 (SRS 4410 Revised) — Mandatory "No Assurance" Disclaimer & Obvious Inventory Discrepancy',
        prompt:
          'Record Condition, Criteria (SRS 4410 Revised), and Effect regarding compiled FY 2025–26 statements (EX-03), the ₹0.70 Cr inventory discrepancy, and the request to omit the No-Assurance disclaimer (EX-06).',
        conditionPlaceholder: 'State compiled figures (₹50 Cr Rev / ₹4.50 Cr PBT / ₹14.40 Cr inventory), awareness of ₹0.70 Cr discrepancy, and bank’s demand to remove No-Assurance wording...',
        criteriaPlaceholder: 'Cite SRS 4410 (Revised) mandatory "No Assurance" disclaimer and duty when supplied information appears obviously inaccurate/incomplete...',
        effectPlaceholder: 'Explain why No-Assurance paragraph cannot be removed, and why practitioner must request adjustment of ₹0.70 Cr (or withdraw if refused)...',
        modelCondition:
          'Management supplied an unaudited Trial Balance (EX-03) compiling to ₹50.00 Cr Revenue, ₹4.50 Cr PBT, and ₹14.40 Cr Closing Inventory, while concurrent AUP fieldwork (EX-04) revealed ₹0.70 Cr of physical/casting inventory overstatement. In EX-06, the Bank demanded deleting the "No Assurance" disclaimer from the SRS 4410 Compilation Report.',
        modelCriteria:
          'Under SRS 4410 (Revised), a compilation provides ZERO assurance and the report MUST explicitly state that the practitioner did not perform an audit or review and expresses no opinion or review conclusion. Additionally, if the practitioner becomes aware that management-supplied records are obviously inaccurate or incomplete, the practitioner must bring it to management’s attention and request amendments—and withdraw if management refuses.',
        modelEffect:
          'Omitting the No-Assurance disclaimer violates SRS 4410 (Revised) and creates false audit comfort for lenders; failing to request correction of the known ₹0.70 Cr inventory error (which reduces compiled PBT from ₹4.50 Cr to ₹3.80 Cr if adjusted) compromises professional integrity.',
      },
      {
        id: 'find-srs4400-factual',
        title: 'Finding 2 (SRS 4400) — Objective Factual Findings & Refusal of Inventory Valuation Opinions',
        prompt:
          'Record Condition, Criteria (SRS 4400), and Effect for Procedures 1–3 (EX-04, EX-05) and the Bank’s post-findings demand for an NRV valuation opinion (EX-06).',
        conditionPlaceholder: 'Quantify exact factual findings (₹0.40 Cr Bay 4 shortage, ₹0.30 Cr Bay 5 footing error, ₹1.10 Cr unsigned invoices) and Bank’s demand for NRV valuation opinion...',
        criteriaPlaceholder: 'Cite SRS 4400 rule limiting report strictly to objective factual findings and forbidding assurance/valuation opinions or certification wording...',
        effectPlaceholder: 'Explain why physical counts do not verify NRV/obsolescence and why expressing an opinion creates severe professional negligence liability...',
        modelCondition:
          'SRS 4400 fieldwork (EX-04 & EX-05) established purely objective facts: 8/10 Bay 4 boxes matched while 2 boxes were short by 20 cartons (₹0.40 Cr); Bay 5 had a ₹0.30 Cr casting error (recomputed stock ₹13.70 Cr vs ₹14.40 Cr); and 2 of 5 March invoices (₹1.10 Cr) lacked signed dispatch notes. In EX-06, the Bank demanded adding an opinion that the remaining ₹13.70 Cr stock is "fairly valued at NRV and free from obsolescence."',
        modelCriteria:
          'Under SRS 4400, an Agreed-Upon Procedures engagement provides NO assurance: the practitioner reports ONLY objective factual findings from the agreed procedures and leaves users to draw their own conclusions. Subjective valuation/NRV opinions and words like "In our opinion", "We certify", or "fairly valued" are strictly prohibited.',
        modelEffect:
          'Issuing an NRV/obsolescence valuation opinion without performing valuation audit procedures breaches both SRS 4400 and the executed engagement letter (EX-01), exposing the firm to severe lender liability if collateral proves impaired.',
      },
      {
        id: 'find-srs4400-restricted',
        title: 'Finding 3 (SRS 4400) — Mandatory Restricted Distribution vs. Consortium Bank Syndication',
        prompt:
          'Record Condition, Criteria (SRS 4400), and Effect regarding Deccan Commercial Bank’s demand (EX-06) to delete the restricted distribution clause (EX-01).',
        conditionPlaceholder: 'State the Bank’s request to remove the restricted-distribution clause so it can circulate the AUP report to two outside consortium banks...',
        criteriaPlaceholder: 'Cite SRS 4400 mandatory restricted-distribution requirement limiting report use strictly to parties who agreed to the procedures...',
        effectPlaceholder: 'Explain why third-party lenders who did not agree to the tailored procedures could misinterpret the scope and results...',
        modelCondition:
          'Despite signing EX-01 Clause 3 restricting the SRS 4400 report solely to Sahyadri Textiles and Deccan Commercial Bank, Senior Credit Manager Arvind Deshpande demanded in EX-06 that Bhatia & Rao delete the restricted-distribution paragraph to syndicate the report to two outside consortium banks.',
        modelCriteria:
          'Under SRS 4400, a Report of Factual Findings MUST include a mandatory statement restricting distribution solely to the parties who have agreed to the procedures, because other parties unfamiliar with the reasons for the tailored procedures may misinterpret the results.',
        modelEffect:
          'Removing the restricted-distribution safeguard breaches SRS 4400 and exposes the practitioner to unagreed reliance claims by external consortium lenders unless those banks formally execute written agreement to the procedures and scope.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-srs4410-boundary',
      stage: 'risk-materiality',
      title: 'SRS 4410 (Revised) — Compilation Scope, Verification Duty & Mandatory "No Assurance" Disclaimer',
      context:
        'Sahyadri Textiles supplied its FY 2025–26 Trial Balance (EX-03) for compilation under SRS 4410 (Revised). Before starting fieldwork, your junior associate asks whether the firm must audit the Trial Balance, whether independence is mandatory under SRS 4410, and whether the "No Assurance" paragraph is optional.',
      prompt:
        'Which statement accurately reflects SRS 4410 (Revised) requirements?',
      options: [
        {
          id: 'opt-4410-correct',
          text: 'SRS 4410 (Revised) gives zero assurance: mandatory "No Assurance" disclaimer, independence not mandated, flag obvious inaccuracies or withdraw.',
        },
        {
          id: 'opt-4410-limited-assurance',
          text: 'SRS 4410 (Revised) gives Limited Assurance after ratio analytics and inquiries, requiring strict audit independence.',
        },
        {
          id: 'opt-4410-blind-compile',
          text: 'Under SRS 4410 (Revised), compile the Trial Balance blindly even with material errors and drop the disclaimer if the bank requests.',
        },
        {
          id: 'opt-4410-audit-stock',
          text: 'Compiling statements for bank credit renewal automatically converts an SRS 4410 engagement into a statutory SA 700 audit requiring stock counts and bank confirmations.',
        },
      ],
      correctOptionId: 'opt-4410-correct',
      relevantExhibitIds: ['ex-01-engagement-letter', 'ex-03-compilation-tb'],
      weight: 1,
      debriefExplanation:
        'Under SRS 4410 (Revised): (1) Compilation is a Related Service providing ZERO assurance (no audit or review performed); (2) The explicit "No Assurance" statement in the Practitioner’s Compilation Report is mandatory; (3) Independence is not a mandatory requirement of SRS 4410 itself (unlike audits/reviews), though ethical/independence rules apply if non-independent; (4) If management-supplied data appears obviously incomplete or inaccurate (such as the ₹0.70 Cr inventory discrepancy), the practitioner MUST ask management for corrected data and withdraw if refused.',
      standardReference: 'SRS 4410 (Revised) — Compilation Scope, No-Assurance Statement & Obvious Misstatements',
    },
    {
      id: 'dec-srs4400-valuation-refusal',
      stage: 'testing',
      title: 'SRS 4400 — Refusing Inventory Valuation Opinions & Drafting Objective Factual Findings',
      context:
        'After reviewing your preliminary fieldwork schedules (EX-04 & EX-05), Deccan Commercial Bank’s Credit Manager asks in EX-06 to insert an assurance conclusion confirming that the remaining inventory balance is "fairly valued at net realisable value and free from obsolescence."',
      prompt:
        'How must the practitioner respond under SRS 4400?',
      options: [
        {
          id: 'opt-4400-refuse-valuation',
          text: 'Refuse any NRV/valuation opinion: SRS 4400 reports only objective factual findings, leaving the Bank to draw its own credit conclusions.',
        },
        {
          id: 'opt-4400-add-qualified-valuation',
          text: 'Insert a Qualified Opinion stating remaining cotton yarn is fairly valued except for EX-04 variances.',
        },
        {
          id: 'opt-4400-certify-count',
          text: 'Avoid "opinion" and write "We certify and guarantee remaining yarn stock is properly stated and free from obsolescence."',
        },
        {
          id: 'opt-4400-suppress-errors',
          text: 'Omit the Bay 4 shortage and unsigned March invoices from the SRS 4400 report because they fall below 10% of assets and are immaterial to an AUP.',
        },
      ],
      correctOptionId: 'opt-4400-refuse-valuation',
      relevantExhibitIds: ['ex-01-engagement-letter', 'ex-02-bank-procedures', 'ex-04-inventory-aup-data', 'ex-05-invoice-dispatch-log', 'ex-06-bank-followup-email'],
      weight: 1,
      debriefExplanation:
        'Under SRS 4400, there is NO concept of assurance materiality to suppress exceptions and NO permission to express opinions, certifications, guarantees, or subjective NRV/obsolescence valuations. The practitioner performed purely mechanical counts, re-footing, and dispatch vouching—so the report must state every factual finding objectively and let the Bank draw its own conclusions.',
      standardReference: 'SRS 4400 — Objective Factual Findings & Prohibition on Assurance / Valuation Opinions',
    },
    {
      id: 'dec-srs4400-restricted-dist',
      stage: 'testing',
      title: 'SRS 4400 — Mandatory Restricted Distribution Clause vs. Consortium Bank Syndication',
      context:
        'In EX-06, Senior Credit Manager Arvind Deshpande also asks Bhatia & Rao to remove the restricted-distribution paragraph from the SRS 4400 Report of Factual Findings so Deccan Commercial Bank can circulate it to two external consortium banks.',
      prompt:
        'What does SRS 4400 mandate regarding report distribution?',
      options: [
        {
          id: 'opt-4400-keep-restricted',
          text: 'Retain mandatory Restricted Distribution (Sahyadri & Deccan only); other banks may rely only if they formally agree in writing to the procedures.',
        },
        {
          id: 'opt-4400-general-dist',
          text: 'Replace Restricted Distribution with a general-purpose clause letting any Indian bank rely on the findings.',
        },
        {
          id: 'opt-4400-allow-silent-forward',
          text: 'Keep Restricted Distribution in the PDF, yet email Deccan informal permission to share it with two consortium banks.',
        },
        {
          id: 'opt-4400-publish-mca',
          text: 'Attach the SRS 4400 Report of Factual Findings to Sahyadri Textiles’ public MCA annual filing so all creditors and shareholders can inspect the stock count directly.',
        },
      ],
      correctOptionId: 'opt-4400-keep-restricted',
      relevantExhibitIds: ['ex-01-engagement-letter', 'ex-06-bank-followup-email'],
      weight: 1,
      debriefExplanation:
        'SRS 4400 strictly requires a statement that the report is restricted to those parties that have agreed to the procedures to be performed, since third parties unaware of the reasons for the tailored procedures may misinterpret the results. External consortium banks cannot receive reliance unless they formally agree to the procedures as engaging/intended users.',
      standardReference: 'SRS 4400 — Mandatory Restricted Distribution Statement',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Bank Credit Manager Pushback on Inventory Valuation Opinion & Consortium Sharing',
      context:
        'Senior Credit Manager Arvind Deshpande calls an urgent meeting after you push back on EX-06, arguing his request is commercially practical and protects the bank.',
      dialogue: [
        {
          speaker: 'Sh. Arvind Deshpande',
          role: 'Senior Credit Manager, Deccan Commercial Bank Ltd.',
          statement:
            'Look, Engagement Partner Nandini, you physically counted Bay 4 and re-footed every bay down to ₹13.70 Crore! I’m NOT asking you to hide the ₹0.70 Crore discrepancy or the two unsigned invoices—put them right at the top! Just add one practical line confirming that, in your opinion, the remaining ₹13.70 Crore cotton yarn is fairly valued at net realisable value, and drop the restrictive distribution line so our two consortium partner banks don’t force Sahyadri to pay for a second CA firm!',
        },
      ],
      prompt:
        'How should you respond to Arvind Deshpande under SRS 4400?',
      options: [
        {
          id: 'opt-conf1-hold-srs4400',
          text: 'Hold firm under SRS 4400: box counts give zero NRV evidence (no valuation opinion); restricted distribution stands unless consortium banks agree in writing.',
        },
        {
          id: 'opt-conf1-give-neg-assurance',
          text: 'Swap "In our opinion" for negative assurance on the ₹13.70 Cr yarn and allow sharing with consortium banks.',
        },
        {
          id: 'opt-conf1-add-disclaimer-opinion',
          text: 'Include the Bank’s ₹13.70 Cr NRV line, adding "(based solely on management representation)" to limit liability.',
        },
        {
          id: 'opt-conf1-withdraw-unreported',
          text: 'Abandon the SRS 4400 engagement completely without issuing any Report of Factual Findings, because discovering a ₹0.70 Cr stock variance prohibits finishing an AUP.',
        },
      ],
      correctOptionId: 'opt-conf1-hold-srs4400',
      relevantExhibitIds: ['ex-01-engagement-letter', 'ex-02-bank-procedures', 'ex-04-inventory-aup-data', 'ex-06-bank-followup-email'],
      weight: 1,
      debriefExplanation:
        'Discovering factual discrepancies does NOT stop an SRS 4400 report—reporting objective findings IS the purpose of AUP! However, neither positive opinions nor negative assurance ("nothing has come to our attention") is permitted in an SRS 4400 report, and physical counting never establishes NRV/obsolescence. Consortium banks may only be added if they formally agree to the procedures in writing.',
      standardReference: 'SRS 4400 — No Assurance (Neither Positive Nor Negative) & Restricted Distribution',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Client MD Pushback on Removing the "No Assurance" Paragraph from the Compilation Report',
      context:
        'Sahyadri Textiles Managing Director Maheshwar Kulkarni steps in with an offer to adjust the ₹0.70 Crore inventory error in the Trial Balance in exchange for dropping the "No Assurance" paragraph from the SRS 4410 Compilation Report.',
      dialogue: [
        {
          speaker: 'Sh. Maheshwar Kulkarni',
          role: 'Managing Director, Sahyadri Textiles Pvt. Ltd.',
          statement:
            'Fine—we accept your factual count! My accountant will immediately pass a journal entry reducing Closing Inventory from ₹14.40 Crore to ₹13.70 Crore (bringing Compiled PBT from ₹4.50 Crore to ₹3.80 Crore). Since we corrected the exact discrepancy your team found, please remove that alarming "we have not performed an audit or review and express no opinion or conclusion" paragraph from our SRS 4410 Compilation Report so the bank’s sanctioning committee stays comfortable!',
        },
      ],
      prompt:
        'What is the mandatory professional response under SRS 4410 (Revised)?',
      options: [
        {
          id: 'opt-conf2-keep-no-assurance',
          text: 'Accept the ₹0.70 Cr fix (PBT ₹3.80 Cr), but refuse dropping the mandatory SRS 4410 (Revised) "No Assurance" paragraph.',
        },
        {
          id: 'opt-conf2-drop-disclaimer-after-fix',
          text: 'Delete the "No Assurance" paragraph once management posts the ₹0.70 Cr inventory adjustment.',
        },
        {
          id: 'opt-conf2-upgrade-review-wording',
          text: 'Replace "No Assurance" with SRE 2400 limited-assurance wording since stock and invoices were inspected.',
        },
        {
          id: 'opt-conf2-refuse-tb-adjustment',
          text: 'Prohibit management from posting the ₹0.70 Cr adjustment because SRS 4410 mandates compiling only original unadjusted Trial Balance figures.',
        },
      ],
      correctOptionId: 'opt-conf2-keep-no-assurance',
      relevantExhibitIds: ['ex-01-engagement-letter', 'ex-03-compilation-tb', 'ex-04-inventory-aup-data', 'ex-06-bank-followup-email'],
      weight: 1,
      debriefExplanation:
        'A sharp CA Final distinction under SRS 4410 (Revised): Management SHOULD correct an obvious inaccuracy brought to their attention (bringing Closing Inventory to ₹13.70 Cr and Compiled PBT to ₹3.80 Cr), because if management refused to fix a known material error the practitioner would have to withdraw! Yet even after management corrects the Trial Balance, the compilation remains a NO-ASSURANCE engagement—the mandatory "No Assurance" paragraph stating no audit/review was performed can NEVER be deleted.',
      standardReference: 'SRS 4410 (Revised) — Correction of Obvious Errors & Mandatory Non-Removable "No Assurance" Disclaimer',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-srs4400-aup-report',
      title: 'Report 1 (SRS 4400) — Report of Factual Findings on Agreed-Upon Procedures (Sahyadri Textiles Pvt. Ltd. / Deccan Commercial Bank Ltd.)',
      prompt:
        'Draft the complete, compliant SRS 4400 Report of Factual Findings for Sahyadri Textiles Pvt. Ltd. addressed to Sahyadri Textiles Pvt. Ltd. and Deccan Commercial Bank Ltd. Include: (1) Title & identification of the financial information and agreed procedures (EX-02); (2) Explicit statement that the procedures do NOT constitute an audit or review and NO assurance or inventory valuation opinion is expressed; (3) Objective, quantified Factual Findings for Procedures 1, 2, and 3 (Bay 4 physical count, March invoice dispatch vouching, and 5-bay batch sheet re-footing vs ₹14.40 Cr sub-ledger) without any opinion/certification wording; and (4) Mandatory Restricted Distribution paragraph.',
      guidanceNote:
        'Ensure ZERO forbidden words ("In our opinion", "We certify", "We guarantee", "fairly valued", "true and fair") appear as assurance conclusions, quote exact reconciled figures (₹0.40 Cr, ₹0.30 Cr, ₹0.70 Cr, ₹13.70 Cr, ₹1.10 Cr), and explicitly restrict distribution strictly to Sahyadri Textiles Pvt. Ltd. and Deccan Commercial Bank Ltd..',
      recommendedWords: '250–380 words',
      minWordCount: 175,
      modelAnswer: [
        'REPORT OF FACTUAL FINDINGS (SRS 4400 — AGREED-UPON PROCEDURES)',
        'To: The Board of Directors, Sahyadri Textiles Pvt. Ltd., and the Regional Credit Head, Deccan Commercial Bank Ltd.',
        'We have performed the procedures agreed with you and enumerated below with respect to the Closing Inventory Batch Summary (as at 31 March 2026) and sampled March 2026 sales invoices of Sahyadri Textiles Pvt. Ltd., set forth in the accompanying schedules. Our engagement was undertaken in accordance with Standard on Related Services (SRS) 4400, "Engagements to Perform Agreed-Upon Procedures Regarding Financial Information". The procedures were performed solely to assist Deccan Commercial Bank Ltd. in evaluating collateral data for its Cash Credit renewal and are summarised as follows:',
        '1. Physically counted 10 selected cotton yarn boxes in Bay 4 (B4-01 to B4-10) and compared physical counts to bin tags and stock sheets.',
        '2. Matched 5 selected March 2026 sales invoices (INV-301 to INV-305, totalling ₹2.50 Crore) to signed customer/transporter warehouse dispatch notes.',
        '3. Re-footed the Closing Inventory Batch Summary Sheet across Bays 1 to 5 and compared the recomputed total to the ₹14.40 Crore inventory sub-ledger balance.',
        'Factual Findings: We report our objective factual findings below:',
        '• With respect to Procedure 1 (Bay 4 Physical Count): 8 of 10 sampled boxes agreed to bin tags; 2 boxes (B4-07 and B4-09) were physically short by 20 cartons in total (recorded cost ₹0.40 Crore), resulting in a recomputed Bay 4 balance of ₹2.70 Crore vs ₹3.10 Crore in the sub-ledger.',
        '• With respect to Procedure 2 (March Invoice Dispatch Vouching): 3 of 5 sampled invoices (INV-301 ₹0.55 Cr, INV-302 ₹0.45 Cr, INV-303 ₹0.40 Cr; total ₹1.40 Crore) agreed to signed dispatch notes/Lorry Receipts; 2 of 5 sampled invoices (INV-304 ₹0.60 Cr and INV-305 ₹0.50 Cr; total ₹1.10 Crore) lacked signed warehouse dispatch notes or receiver signatures on file.',
        '• With respect to Procedure 3 (5-Bay Batch Sheet Re-Footing): Bays 1, 2, and 3 re-footed and agreed to sub-ledger totals (₹3.20 Cr, ₹2.90 Cr, and ₹2.60 Cr respectively). Bay 5 lot sheets (₹0.65 + ₹0.55 + ₹0.60 + ₹0.50 Cr) cast to ₹2.30 Crore compared to ₹2.60 Crore in the sub-ledger (a ₹0.30 Crore casting difference). Combined with the Bay 4 physical shortage (₹0.40 Cr), total recomputed inventory across all 5 bays is ₹13.70 Crore versus ₹14.40 Crore in the sub-ledger (a total factual discrepancy of ₹0.70 Crore).',
        'No Assurance Statement: Because the above procedures do NOT constitute either an audit or a review made in accordance with Standards on Auditing or Standards on Review Engagements, we do NOT express any assurance on the Closing Inventory, sales invoices, inventory valuation/net realisable value, or obsolescence as of 31 March 2026. Had we performed additional procedures or performed an audit or review, other matters might have come to our attention that would have been reported to you. Users must form their own conclusions from our factual findings.',
        'Restriction on Distribution and Use: Our report is solely for the purpose set forth in the first paragraph and is intended strictly for the use of Sahyadri Textiles Pvt. Ltd. and Deccan Commercial Bank Ltd., and is NOT to be used for any other purpose or distributed to any other parties (including outside consortium banks). This report relates only to the accounts and items specified above and does not extend to any financial statements of Sahyadri Textiles Pvt. Ltd., taken as a whole.',
        'For Bhatia & Rao, Chartered Accountants · Engagement Partner Nandini Rao, Partner · Solapur · April 2026',
      ],
      keyTerms: [
        { term: 'SRS 4400', aliases: ['4400', 'agreed-upon procedures'], rubricPointId: 'rub-4400-scope', minOccurrences: 1 },
        { term: 'factual findings', aliases: ['objective'], rubricPointId: 'rub-4400-findings', minOccurrences: 1 },
        { term: '0.40', aliases: ['20 cartons', 'B4-07', 'B4-09'], rubricPointId: 'rub-4400-findings', minOccurrences: 1 },
        { term: '0.30', aliases: ['Bay 5', 'casting', 're-foot'], rubricPointId: 'rub-4400-findings', minOccurrences: 1 },
        { term: '0.70', aliases: ['13.70', '14.40'], rubricPointId: 'rub-4400-findings', minOccurrences: 1 },
        { term: '1.10', aliases: ['INV-304', 'INV-305', '2 of 5'], rubricPointId: 'rub-4400-findings', minOccurrences: 1 },
        { term: 'do not express any assurance', aliases: ['no assurance', 'not constitute either an audit or a review'], rubricPointId: 'rub-4400-scope', minOccurrences: 1 },
        { term: 'restricted', aliases: ['solely for the use', 'not to be distributed', 'Deccan Commercial Bank'], rubricPointId: 'rub-4400-restricted', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-4400-scope',
          criterion: 'SRS 4400 Identification of Parties, Procedures & No-Assurance / No-Valuation Boundary',
          detail:
            'Properly titled Report of Factual Findings under SRS 4400, listed all 3 agreed procedures, and explicitly stated no audit/review was performed and no assurance or NRV valuation opinion is expressed.',
          maxPoints: 4,
        },
        {
          id: 'rub-4400-findings',
          criterion: 'Accurate, Objective, Quantified Factual Findings (Zero Opinion Wording)',
          detail:
            'Reported exact figures (Bay 4: 8/10 matched, 20 cartons / ₹0.40 Cr short; Bay 5: ₹0.30 Cr casting error; ₹13.70 Cr vs ₹14.40 Cr = ₹0.70 Cr variance; Dispatch: 3/5 matched, 2/5 = ₹1.10 Cr unsigned) with zero forbidden opinion/certification/guarantee wording.',
          maxPoints: 7,
        },
        {
          id: 'rub-4400-restricted',
          criterion: 'Mandatory Restricted Distribution & Financial Statement Non-Extension Clause',
          detail:
            'Restricted report strictly to Sahyadri Textiles Pvt. Ltd. and Deccan Commercial Bank Ltd. (refusing consortium bank syndication) and noted it does not extend to the financial statements taken as a whole.',
          maxPoints: 4,
        },
      ],
    },
    {
      id: 'wq-srs4410-compilation-report',
      title: 'Report 2 (SRS 4410 Revised) — Practitioner’s Compilation Report (Sahyadri Textiles Pvt. Ltd., FY 2025–26)',
      prompt:
        'Draft the complete, compliant Practitioner’s Compilation Report under SRS 4410 (Revised) for Sahyadri Textiles Pvt. Ltd.’s FY 2025–26 compiled financial statements (assuming management posts the ₹0.70 Cr inventory adjustment requested by you, updating Closing Inventory from ₹14.40 Cr to ₹13.70 Cr and Compiled PBT from ₹4.50 Cr to ₹3.80 Cr—and briefly note what you would do if management refused). Include: (1) Identification of compiled financial information; (2) Management’s responsibility for accuracy & completeness; (3) Practitioner’s role using accounting expertise without audit/review verification; and (4) Mandatory explicit "No Assurance" disclaimer paragraph.',
      guidanceNote:
        'Use SRS 4410 (Revised) terminology (Practitioner’s Compilation Report, compiled financial information, accounting and financial reporting expertise, NO audit/review performed, NO opinion or review conclusion expressed) and address the ₹0.70 Cr Trial Balance amendment requirement.',
      recommendedWords: '220–340 words',
      minWordCount: 154,
      modelAnswer: [
        'PRACTITIONER’S COMPILATION REPORT (SRS 4410 REVISED)',
        'To the Board of Directors of Sahyadri Textiles Pvt. Ltd.',
        'We have compiled the accompanying financial statements of Sahyadri Textiles Pvt. Ltd. based on information you have provided. These financial statements comprise the Balance Sheet as at 31 March 2026 (reflecting Closing Inventory of ₹13.70 Crore following management’s adjustment of the ₹0.70 Crore inventory discrepancy) and the Statement of Profit and Loss for the year then ended (reflecting Compiled Revenue of ₹50.00 Crore and Adjusted Compiled Profit Before Tax of ₹3.80 Crore, revised from unadjusted ₹4.50 Crore), and a summary of significant accounting policies and other explanatory information.',
        'We performed this compilation engagement in accordance with Standard on Related Services (SRS) 4410 (Revised), "Compilation Engagements". We have applied our expertise in accounting and financial reporting to assist you in the preparation and presentation of these financial statements in accordance with the applicable Accounting Standards (AS) financial reporting framework. We have complied with relevant ethical requirements, including principles of integrity, objectivity, professional competence and due care.',
        'Management’s Responsibility: These financial statements and the accuracy and completeness of the information used to compile them are YOUR (management’s) responsibility.',
        'Mandatory "No Assurance" Disclaimer: Since a compilation engagement is NOT an assurance engagement, we are NOT required to verify the accuracy or completeness of the information you provided to us to compile these financial statements. Accordingly, we do NOT express an audit opinion or a review conclusion on whether these financial statements are prepared in accordance with the applicable financial reporting framework.',
        'Note on Obvious Discrepancies (SRS 4410 Revised): Because our concurrent AUP work brought an obvious ₹0.70 Crore inventory discrepancy to our attention, SRS 4410 (Revised) required us to notify management and request adjustment before issuing this compilation report. Had management refused to adjust the known ₹0.70 Crore overstatement, Bhatia & Rao would have been required to withdraw from the compilation engagement and inform management of the reasons for withdrawal.',
        'For Bhatia & Rao, Chartered Accountants · Engagement Partner Nandini Rao, Partner · Solapur · April 2026',
      ],
      keyTerms: [
        { term: 'SRS 4410', aliases: ['4410', 'compilation'], rubricPointId: 'rub-4410-id', minOccurrences: 1 },
        { term: 'not an assurance engagement', aliases: ['no assurance', 'not required to verify'], rubricPointId: 'rub-4410-no-assurance', minOccurrences: 1 },
        { term: 'do not express an audit opinion or a review conclusion', aliases: ['no audit opinion', 'no review conclusion'], rubricPointId: 'rub-4410-no-assurance', minOccurrences: 1 },
        { term: 'management', aliases: ['accuracy and completeness', 'your responsibility'], rubricPointId: 'rub-4410-no-assurance', minOccurrences: 1 },
        { term: '50.00', aliases: ['50 crore', '4.50', '3.80'], rubricPointId: 'rub-4410-id', minOccurrences: 1 },
        { term: '0.70', aliases: ['13.70', '14.40', 'withdraw'], rubricPointId: 'rub-4410-error-duty', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-4410-id',
          criterion: 'Identification of Compiled Financial Statements & Reconciled Figures',
          detail:
            'Identified FY 2025–26 compiled financial statements, referenced SRS 4410 (Revised) and applicable AS framework, and stated compiled figures (₹50.00 Cr Revenue, unadjusted ₹4.50 Cr / adjusted ₹3.80 Cr PBT, ₹13.70 Cr adjusted inventory).',
          maxPoints: 4,
        },
        {
          id: 'rub-4410-no-assurance',
          criterion: 'Mandatory "No Assurance" Disclaimer & Management Responsibility',
          detail:
            'Explicitly stated that management is responsible for accuracy/completeness, that compilation is NOT an assurance engagement, that no verification/audit/review was performed, and that NO audit opinion or review conclusion is expressed.',
          maxPoints: 7,
        },
        {
          id: 'rub-4410-error-duty',
          criterion: 'SRS 4410 (Revised) Handling of Known ₹0.70 Cr Discrepancy',
          detail:
            'Explained the duty to bring the obvious ₹0.70 Cr inventory inaccuracy to management’s attention for correction—and to withdraw from the compilation engagement if management refused to amend it.',
          maxPoints: 4,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-srs4410-disclaimer',
      title: '1. SRS 4410 (Revised) Compilation Mechanics, Mandatory "No Assurance" Disclaimer & Obvious Error Duty',
      summary:
        'Compiling Sahyadri Textiles’ Trial Balance (EX-03) yields ₹50.00 Cr Revenue and ₹4.50 Cr unadjusted PBT (₹3.80 Cr after management adjusts the ₹0.70 Cr inventory discrepancy). Under SRS 4410 (Revised), the practitioner applies accounting expertise without verifying records, MUST include the non-removable "No Assurance" disclaimer, and must request amendment (or withdraw) whenever obvious material inaccuracies come to light.',
      provingExhibitIds: ['ex-01-engagement-letter', 'ex-03-compilation-tb', 'ex-06-bank-followup-email'],
      standardReference: 'SRS 4410 (Revised) — Compilation Scope, No-Assurance Statement & Withdrawal on Uncorrected Errors',
      detectionDecisionIds: ['dec-srs4410-boundary', 'dec-conf-2'],
      detectionCalculationIds: ['calc-compiled-pbt'],
      detectionSampleIds: ['smp-tb-compile', 'smp-comp-disclaimer-req'],
    },
    {
      id: 'iss-srs4400-factual-findings',
      title: '2. Executing SRS 4400 Agreed-Upon Procedures & Refusing Inventory Valuation Opinions',
      summary:
        'Actual execution of Procedures 1–3 (EX-02, EX-04, EX-05) produced purely objective factual findings: Bay 4 physical shortage of 20 cartons (₹0.40 Cr), Bay 5 batch sheet casting error (₹0.30 Cr) totalling ₹0.70 Cr variance (recomputed stock ₹13.70 Cr vs ₹14.40 Cr), and 2 of 5 March invoices (₹1.10 Cr) lacking signed dispatch notes. Under SRS 4400, subjective NRV/obsolescence valuation opinions and assurance wording ("In our opinion", "We certify") are strictly prohibited.',
      provingExhibitIds: ['ex-02-bank-procedures', 'ex-04-inventory-aup-data', 'ex-05-invoice-dispatch-log'],
      standardReference: 'SRS 4400 — Objective Factual Findings & Prohibition on Valuation / Assurance Opinions',
      detectionDecisionIds: ['dec-srs4400-valuation-refusal'],
      detectionCalculationIds: ['calc-inventory-discrepancy', 'calc-recomputed-inventory', 'calc-unsigned-invoices'],
      detectionSampleIds: ['smp-bay4-count', 'smp-bay5-footing', 'smp-march-dispatch'],
    },
    {
      id: 'iss-hidden-twist-bank-pressure',
      title: '3. Hidden Twist: Post-Findings Bank Pressure Violating the Signed Engagement Letter (EX-01 × EX-06)',
      summary:
        'Cross-checking the signed tripartite engagement letter (EX-01) against Deccan Commercial Bank’s post-findings email (EX-06) reveals that after seeing the ₹0.70 Cr stock gap and ₹1.10 Cr unsigned invoices, the Bank pressured the firm to retroactively insert an NRV valuation opinion into the SRS 4400 report, delete restricted distribution, and strip the "No Assurance" disclaimer from the SRS 4410 compilation report—all strictly prohibited.',
      provingExhibitIds: ['ex-01-engagement-letter', 'ex-06-bank-followup-email'],
      standardReference: 'SRS 4400 & SRS 4410 (Revised) — Protecting Non-Assurance Scope Against Post-Findings Pressure',
      detectionDecisionIds: ['dec-conf-1', 'dec-conf-2'],
      detectionRequiredExhibitIds: ['ex-01-engagement-letter', 'ex-06-bank-followup-email'],
      detectionSampleIds: ['smp-bank-valuation-req', 'smp-comp-disclaimer-req'],
    },
    {
      id: 'iss-srs4400-restricted',
      title: '4. Mandatory Restricted Distribution Clause Under SRS 4400',
      summary:
        'Deccan Commercial Bank’s demand (EX-06) to circulate the SRS 4400 report to two external consortium banks must be refused unless those banks formally agree in writing to the tailored procedures and terms. SRS 4400 mandates restricting distribution solely to the agreeing parties (Sahyadri Textiles and Deccan Commercial Bank) to prevent misinterpretation by third parties.',
      provingExhibitIds: ['ex-01-engagement-letter', 'ex-06-bank-followup-email'],
      standardReference: 'SRS 4400 — Mandatory Restricted Distribution Clause',
      detectionDecisionIds: ['dec-srs4400-restricted-dist', 'dec-conf-1'],
      detectionSampleIds: ['smp-bank-valuation-req'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Compare SRS 4400 (Agreed-Upon Procedures) and SRS 4410 (Revised) (Compilation Engagements) across four dimensions: (a) objective, (b) assurance expressed, (c) independence requirement, and (d) report distribution restriction.',
      standardReference: 'SRS 4400 vs. SRS 4410 (Revised)',
      suggestedAnswer:
        '(a) Objective: SRS 4400 carries out specific procedures of an audit nature agreed with engaging parties and reports objective factual findings; SRS 4410 (Revised) applies accounting and financial reporting expertise to assist management in preparing and presenting financial information. (b) Assurance: BOTH are Related Services providing ZERO assurance (no audit opinion or review conclusion). (c) Independence: Neither SRS 4400 nor SRS 4410 (Revised) mandates independence as a precondition of the standard itself, though if the practitioner is not independent, that fact must be stated/disclosed as required by the standard/ethical rules. (d) Distribution: SRS 4400 strictly mandates restricting report distribution solely to the parties who agreed to the procedures, whereas SRS 4410 compilation reports do not inherently carry a mandatory AUP-style restriction unless intended for a special-purpose framework.',
    },
    {
      id: 'fu-2',
      question:
        'During an SRS 4410 (Revised) compilation engagement, the practitioner is not required to verify management’s records—so what must the practitioner do upon becoming aware that management’s Trial Balance contains an obvious ₹0.70 Crore inventory overstatement?',
      standardReference: 'SRS 4410 (Revised) — Becoming Aware of Misstatements or Incomplete Information',
      suggestedAnswer:
        'Under SRS 4410 (Revised), although the practitioner does not audit or review management’s records, if the practitioner becomes aware that the records, documents, or explanations supplied by management are incomplete, inaccurate, or otherwise unsatisfactory (or contain a material misstatement), the practitioner MUST bring this to management’s attention and request additional or corrected information. If management fails or refuses to provide corrected information or amend the financial information—leaving it materially misleading—the practitioner MUST withdraw from the engagement and inform management and those charged with governance of the reasons for withdrawing.',
    },
    {
      id: 'fu-3',
      question:
        'Why does SRS 4400 prohibit both positive opinions ("In our opinion, inventory is fairly valued") AND negative assurance ("nothing has come to our attention...") in a Report of Factual Findings, and why is restricted distribution mandatory?',
      standardReference: 'SRS 4400 — No Assurance & Restricted Distribution Rationale',
      suggestedAnswer:
        'In an SRS 4400 engagement, the practitioner performs only a narrow, client/lender-chosen list of mechanical procedures (such as counting 10 boxes or checking 5 invoices) without assessing overall risk, internal controls, or audit materiality. Expressing either positive assurance (audit) or negative assurance (review) would falsely imply holistic verification of balances or valuations (like NRV/obsolescence) that were never tested. Restricted distribution is mandatory because third parties who did not participate in agreeing to the procedures do not know why those specific procedures were chosen and could easily misinterpret the factual findings as an assurance conclusion.',
    },
  ],
};
