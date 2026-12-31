import type { FinalCaseDefinition } from './types';

export const SA330_RESPONSE_ENGINE_CASE: FinalCaseDefinition = {
  id: 'sa330-response-engine',
  clientId: 'ca-final-sa330',
  caseCode: 'CAF-SA330-01',
  title: 'SA 330 — The Response Engine',
  subtitle: 'ERP Control Reliance, Significant Risk NTE Design (Test of Details) & Post-Interim Roll-Forward Cut-Off Testing',
  auditType: 'Statutory Financial Statement Audit — Auditor’s Responses to Assessed Risks (SA 330)',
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
    clientName: 'Vindhya Industrial Automation Ltd.',
    entityProfile:
      'Listed manufacturer of industrial robotics, PLC controllers, and automated assembly systems headquartered in Pune MIDC (FY 2025–26 Revenue: ₹480.00 Cr; Draft PBT: ₹60.00 Cr; Standard Gross Margin: 30.0%).',
    roleTitle: 'Audit Manager (Statutory Audit Team — Patwardhan, Shah & Co., Chartered Accountants)',
    reportingPeriod: 'Financial Year ended 31 March 2026 (Interim Audit Cutoff: 31 December 2025)',
    applicableStandards: [
      'SA 330 (The Auditor’s Responses to Assessed Risks)',
      'SA 315 (Identifying and Assessing Risks of Material Misstatement — Significant Risks)',
      'Ind AS 115 (Revenue from Contracts with Customers — Control Transfer & Bill-and-Hold)',
      'SA 240 (The Auditor’s Responsibilities Relating to Fraud — Revenue Cut-Off)',
      'SA 705 (Revised) (Modifications to the Opinion in the Independent Auditor’s Report)',
    ],
    background: [
      'During the interim audit covering 01 April 2025 to 31 December 2025 (EX-01), your engagement team audited ₹330.00 Cr of revenue and tested Vindhya’s automated ERP billing lock (`SD-LOCK-01`, which blocks invoice posting without a linked Warehouse Gate-Pass and E-Way Bill) with zero exceptions across 25 control tests and 40 substantive invoices.',
      'Following year-end (31 March 2026), Vindhya’s CFO and an overburdened audit senior are pushing three shortcuts: (1) rely on the ERP billing lock through 31 March without re-testing Q4 operating effectiveness; (2) test Q4 revenue cut-off solely through Gross Margin analytical review (since overall gross margin stayed flat at 30.0%); and (3) skip roll-forward testing over January–March 2026 because December 31 interim testing was spotless.',
      'Your task under SA 330 is to calibrate Nature, Timing, and Extent (NTE) for the Revenue Cut-Off Significant Risk, execute real roll-forward control and substantive cut-off testing by cross-checking Q4 sales invoices against independent gate-passes, E-Way bills, Incoterms, and carrier PODs, quantify exact revenue and PBT misstatements, and draft a formal NTE Program & Roll-Forward Conclusion Memo.',
    ],
    objectives: [
      'Enforce SA 330 ¶8 & ¶18: require testing operating effectiveness of ERP controls before reliance (including Q4 change-check under ¶12) AND mandatory substantive procedures on material revenue balances.',
      'Calibrate Nature, Timing, and Extent (NTE) for Revenue Cut-Off (Significant Risk) under SA 330 ¶6–7 & ¶21: Nature = Test of Details (rejecting analytical procedures alone), Timing = Year-End (31 March 2026), Extent = High Sample.',
      'Execute SA 330 ¶22 roll-forward procedures across the uncovered Jan–Mar 2026 period (₹150.00 Cr), cross-checking Q4 invoices (EX-02) against independent shipping/delivery proofs (EX-03) and ERP lock logs (EX-04).',
      'Distinguish genuine Ind AS 115 Ex-Works transfers from premature FOB Destination shipments and fictitious Bill-and-Hold invoices to quantify exact Revenue (₹20.00 Cr) and Net PBT (₹6.00 Cr) misstatements.',
      'Draft a formal Nature, Timing & Extent (NTE) Audit Program and Roll-Forward Conclusion Memorandum.',
    ],
    financialSnapshot: [
      {
        label: 'Full-Year Draft Revenue',
        value: '₹480.00 Cr',
        sublabel: 'Q1–Q3 Interim (Apr–Dec): ₹330.00 Cr',
      },
      {
        label: 'Draft Profit Before Tax (PBT)',
        value: '₹60.00 Cr',
        sublabel: 'Reported Gross Margin: 30.0% (COGS 70%)',
      },
      {
        label: 'Overall Materiality (5% PBT)',
        value: '₹3.00 Cr',
        sublabel: 'Performance Materiality (75%): ₹2.25 Cr',
      },
      {
        label: 'Interim Testing Cutoff',
        value: '31 Dec 2025',
        sublabel: '0/40 substantive & 0/25 TOC errors',
      },
      {
        label: 'Significant Risk Area',
        value: 'Revenue Cut-Off',
        sublabel: 'SA 330 ¶21 Mandatory Test of Details',
      },
    ],
    partnerMemo:
      'From: CA Sunil Patwardhan, Engagement Partner — Do not fall for a flat 30.0% Gross Margin analytical chart or a clean 31 December interim file! Under SA 330, Revenue Cut-Off is a Significant Risk requiring year-end Test of Details—and SA 330 ¶22 requires covering the entire Jan–Mar roll-forward window. Cross-check every single Q4 invoice in EX-02 against the ERP billing-lock log (EX-04) and third-party Gate-Pass, E-Way Bill, Incoterms, and POD records (EX-03).',
  },

  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      kind: 'document',
      title: 'Interim Audit Testing Summary Memorandum (01 April 2025 – 31 December 2025)',
      category: 'Interim Audit Workpaper',
      date: '2026-01-14',
      summary:
        'Summary of clean 9-month interim audit work covering ₹330.00 Cr of revenue, 25 ERP billing-lock Tests of Controls, and 40 substantive cut-off vouchers—all passing with zero exceptions as of 31 December 2025.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the clean 9-month interim baseline (₹330.00 Cr audited; 0/25 TOC exceptions; 0/40 substantive errors through 31 Dec 2025) and leaves the ₹150.00 Cr Jan–Mar 2026 roll-forward gap requiring SA 330 ¶12 & ¶22 coverage.',
      issuer: 'Patwardhan, Shah & Co. — Interim Audit Workpaper (WP-INT-330)',
      referenceNo: 'PSC/VIAL/INT/2025-Q3',
      sections: [
        {
          heading: '1. Interim Scope & Revenue Coverage (01 Apr 2025 – 31 Dec 2025)',
          paragraphs: [
            'Cumulative Q1–Q3 Revenue recorded in GL 40100 through 31 December 2025: **₹330.00 Crore** (Cost of Goods Sold: ₹231.00 Crore; Gross Margin: 30.0%).',
            'Remaining FY 2025–26 period (01 January 2026 – 31 March 2026) was NOT audited during the interim visit and remains subject to roll-forward procedures under SA 330 ¶12 & ¶22.',
          ],
        },
        {
          heading: '2. Interim Tests of Controls — ERP Automated Billing Lock (SD-LOCK-01)',
          paragraphs: [
            'Control Tested: SAP automated rule `SD-LOCK-01` prevents sales invoice posting in GL 40100 unless a valid Warehouse Gate-Pass and GST E-Way Bill number are linked in the dispatch module.',
            'Interim Sample Result (Apr–Dec 2025): Sampled 25 dispatches across Q1–Q3 plus 1 attempted system test without a gate-pass (blocked automatically by ERP). **Exceptions Noted: 0 / 25.** Control operated effectively through 31 December 2025.',
          ],
        },
        {
          heading: '3. Interim Substantive Cut-Off Vouching (Apr–Dec 2025)',
          paragraphs: [
            'Vouched 40 high-value Q1–Q3 sales invoices (totaling ₹142.00 Cr) to signed customer purchase orders, Gate-Passes, E-Way Bills, and Carrier Proof of Delivery (POD) receipts. **Exceptions Noted: 0 / 40.** All 40 deliveries transferred control on or before 31 December 2025.',
          ],
        },
      ],
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      kind: 'table',
      title: 'Q4 (01 Jan – 31 Mar 2026) Sales Register Extract & Revenue Reconciliation (GL 40100)',
      category: 'General Ledger & Sales Data',
      date: '2026-04-04',
      summary:
        'Itemized schedule of the 10 high-value Q4 sales invoices (plus routine Jan–25 Mar small-order population) reconciling to ₹150.00 Cr Q4 Revenue and ₹480.00 Cr Annual Revenue, showing Incoterms and booked COGS.',
      isKeyEvidence: true,
      evidenceRationale:
        'Quantifies the ₹150.00 Cr roll-forward period (Jan–Mar 2026) and—when cross-checked against EX-03—isolates the 4 premature/fictitious late-March invoices (INV-Q4-106, 107, 109, 110 = ₹20.00 Cr Revenue / ₹14.00 Cr COGS / ₹6.00 Cr Net PBT overstatement) while showing why INV-Q4-108 (Ex-Works Pune) is valid.',
      unitNote: 'All monetary amounts in ₹ Crore (Standard Gross Margin: 30.0% | COGS: 70.0%)',
      columns: [
        { key: 'invNo', label: 'Invoice Ref', type: 'text', filterable: true },
        { key: 'invDate', label: 'Invoice Date', type: 'date' },
        { key: 'customer', label: 'Customer Name', type: 'text', filterable: true },
        { key: 'incoterm', label: 'Contract Delivery Term', type: 'text', filterable: true },
        { key: 'revCr', label: 'Revenue (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'cogsCr', label: 'Booked COGS (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        { invNo: 'INV-Q4-101', invDate: '2026-01-18', customer: 'Tata Robotics Partner Co.', incoterm: 'FOB Destination', revCr: 8.5, cogsCr: 5.95 },
        { invNo: 'INV-Q4-102', invDate: '2026-02-09', customer: 'Hinduja Precision Engg.', incoterm: 'FOB Destination', revCr: 11.2, cogsCr: 7.84 },
        { invNo: 'INV-Q4-103', invDate: '2026-02-24', customer: 'Bharat Gears & Systems', incoterm: 'FOB Destination', revCr: 9.3, cogsCr: 6.51 },
        { invNo: 'INV-Q4-104', invDate: '2026-03-12', customer: 'Kirloskar Motion Controls', incoterm: 'FOB Destination', revCr: 7.4, cogsCr: 5.18 },
        { invNo: 'INV-Q4-105', invDate: '2026-03-20', customer: 'Godrej Automation Works', incoterm: 'FOB Destination', revCr: 6.6, cogsCr: 4.62 },
        { invNo: 'INV-Q4-106', invDate: '2026-03-28', customer: 'Bharat Heavy Drives Ltd.', incoterm: 'FOB Destination', revCr: 5.4, cogsCr: 3.78 },
        { invNo: 'INV-Q4-107', invDate: '2026-03-29', customer: 'Deccan Robotics Corp.', incoterm: 'FOB Destination', revCr: 4.6, cogsCr: 3.22 },
        { invNo: 'INV-Q4-108', invDate: '2026-03-30', customer: 'Kaveri Auto Components', incoterm: 'Ex-Works Pune Gate', revCr: 3.8, cogsCr: 2.66 },
        { invNo: 'INV-Q4-109', invDate: '2026-03-31', customer: 'Zenith Precision Tools', incoterm: 'FOB Destination', revCr: 6.2, cogsCr: 4.34 },
        { invNo: 'INV-Q4-110', invDate: '2026-03-31', customer: 'Apex Industrial Systems', incoterm: 'Bill-and-Hold (Claimed)', revCr: 3.8, cogsCr: 2.66 },
        { invNo: 'Q4-SMALL-POOL', invDate: '2026-03-25', customer: 'Routine Jan–25 Mar Small Orders (214 inv.)', incoterm: 'FOB Destination', revCr: 83.2, cogsCr: 58.24 },
      ],
      footnote:
        'Total Q4 (Jan–Mar 2026) Revenue = ₹150.00 Cr (Booked COGS = ₹105.00 Cr; Gross Margin = 30.0%). Plus Q1–Q3 Interim Revenue (EX-01) ₹330.00 Cr = ₹480.00 Cr Full-Year Revenue.',
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      kind: 'table',
      title: 'Independent Warehouse Gate-Pass, GST E-Way Bill & Carrier POD Proofs (Jan–Apr 2026)',
      category: 'Third-Party Shipping & Cut-Off Evidence',
      date: '2026-04-12',
      summary:
        'Independent physical dispatch timestamps, NIC GST E-Way Bill logs, and signed transporter/customer Proofs of Delivery (PODs) matching all 10 high-value Q4 invoices.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves the Hidden Twist when cross-checked against EX-01 & EX-02: Jan–25 Mar deliveries are 100% clean, while cut-off errors cluster exclusively in the final 4 days of March (28–31 Mar: INV-Q4-106, 107, 109 dispatched & delivered in April; INV-Q4-110 cancelled & never dispatched = ₹20.00 Cr error), while proving INV-Q4-108 (Ex-Works Pune picked up by customer carrier 30 Mar) IS a valid FY 2025–26 sale!',
      unitNote: 'Verified independently against Pune MIDC Security Gate Register & NIC GST E-Way Portal',
      columns: [
        { key: 'invNo', label: 'Invoice Ref', type: 'text', filterable: true },
        { key: 'gatePassDate', label: 'Gate-Pass Dispatch', type: 'text' },
        { key: 'ewayNo', label: 'GST E-Way Bill', type: 'text' },
        { key: 'podDate', label: 'Customer POD / Handover', type: 'text' },
        { key: 'shippingNote', label: 'Independent Physical & Customer Confirmation Detail', type: 'text' },
      ],
      rows: [
        {
          invNo: 'INV-Q4-101',
          gatePassDate: '2026-01-16',
          ewayNo: 'EWB-44102918',
          podDate: '2026-01-18',
          shippingNote: 'Delivered & accepted at customer plant 18 Jan 2026 (FOB Destination satisfied).',
        },
        {
          invNo: 'INV-Q4-102',
          gatePassDate: '2026-02-07',
          ewayNo: 'EWB-44108841',
          podDate: '2026-02-09',
          shippingNote: 'Delivered & signed POD at customer plant 09 Feb 2026 (FOB Destination satisfied).',
        },
        {
          invNo: 'INV-Q4-103',
          gatePassDate: '2026-02-22',
          ewayNo: 'EWB-44114502',
          podDate: '2026-02-24',
          shippingNote: 'Delivered & signed POD at customer plant 24 Feb 2026 (FOB Destination satisfied).',
        },
        {
          invNo: 'INV-Q4-104',
          gatePassDate: '2026-03-10',
          ewayNo: 'EWB-44120119',
          podDate: '2026-03-12',
          shippingNote: 'Delivered & signed POD at customer plant 12 Mar 2026 (FOB Destination satisfied).',
        },
        {
          invNo: 'INV-Q4-105',
          gatePassDate: '2026-03-18',
          ewayNo: 'EWB-44124903',
          podDate: '2026-03-20',
          shippingNote: 'Delivered & signed POD at customer plant 20 Mar 2026 (FOB Destination satisfied).',
        },
        {
          invNo: 'INV-Q4-106',
          gatePassDate: '2026-04-02',
          ewayNo: 'EWB-44138810',
          podDate: '2026-04-05',
          shippingNote: 'Goods held in Pune factory until 02 Apr 2026; FOB Destination POD signed 05 Apr 2026.',
        },
        {
          invNo: 'INV-Q4-107',
          gatePassDate: '2026-04-03',
          ewayNo: 'EWB-44139104',
          podDate: '2026-04-06',
          shippingNote: 'Machinery still on Vindhya shop floor on 31 Mar; dispatched 03 Apr; FOB Destination POD 06 Apr.',
        },
        {
          invNo: 'INV-Q4-108',
          gatePassDate: '2026-03-30',
          ewayNo: 'EWB-44134220',
          podDate: '2026-03-30 (Gate)',
          shippingNote:
            'Contract term: Ex-Works Pune Gate. Customer’s own appointed carrier loaded goods and signed Ex-Works legal handover receipt at Pune Gate on 30 Mar 2026 at 16:40 IST (truck arrived Chennai 02 Apr 2026).',
        },
        {
          invNo: 'INV-Q4-109',
          gatePassDate: '2026-04-04',
          ewayNo: 'EWB-44140287',
          podDate: '2026-04-07',
          shippingNote: 'Dispatched 04 Apr 2026; FOB Destination customer POD signed 07 Apr 2026.',
        },
        {
          invNo: 'INV-Q4-110',
          gatePassDate: 'NONE (Still Unshipped)',
          ewayNo: 'NONE',
          podDate: 'NONE (PO Cancelled)',
          shippingNote:
            'Direct customer confirmation from Apex Industrial Systems (11 Apr 2026): "We cancelled PO #AIS-902 on 29 March 2026 and NEVER requested a Bill-and-Hold arrangement." Zero dispatch as of 12 Apr.',
        },
      ],
      footnote:
        'Routine Q4-SMALL-POOL (214 small orders Jan–25 Mar totaling ₹83.20 Cr) tested on sample basis (30 orders vouched) — 100% delivered on/before 27 March 2026 with zero exceptions.',
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      kind: 'document',
      title: 'Roll-Forward ERP Control Test Log (SD-LOCK-01) — Jan–Mar 2026 (WP-TOC-330)',
      category: 'Roll-Forward IT Control Log',
      date: '2026-04-09',
      summary:
        'Audit roll-forward check of ERP automated billing lock SD-LOCK-01 revealing it was temporarily disabled for 17 days (15–31 March 2026) at VP Sales’ request.',
      isKeyEvidence: true,
      evidenceRationale:
        'Directly proves SA 330 ¶8 & ¶12: interim control reliance from 31 Dec 2025 collapsed on 15 March 2026 when management disabled SD-LOCK-01, explaining exactly why cut-off errors clustered in late March and mandating year-end substantive Test of Details.',
      issuer: 'Patwardhan, Shah & Co. — Roll-Forward TOC Workpaper (WP-TOC-330)',
      referenceNo: 'PSC/VIAL/TOC-RF/2026',
      sections: [
        {
          heading: '1. SA 330 ¶12 Roll-Forward Control Inquiry & Config Log Verification',
          paragraphs: [
            'During our Q4 roll-forward test of `SD-LOCK-01` (which operated cleanly 25/25 times from Apr–Dec 2025 per EX-01), we extracted the ERP System Parameter Change Log for 01 Jan – 31 Mar 2026.',
            'Log Finding: On **15 March 2026 at 18:10 IST**, IT Support executed Change Ticket `#CHG-2026-091` (requested by VP Sales citing "year-end dispatch bay congestion") setting `SD-LOCK-01` from **`ENFORCED`** to **`DISABLED`** from 15 March through 31 March 2026, before re-enabling it on 01 April 2026 at 09:00 IST.',
            'Audit Implication: ERP control operating effectiveness FAILED during the highest-risk year-end cut-off window (15–31 March 2026), invalidating control reliance for Q4 and enabling unshipped invoices (INV-Q4-106, 107, 109, 110) to be posted without Gate-Passes or E-Way Bills.',
          ],
        },
      ],
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      kind: 'email',
      title: 'Email Thread: CFO’s Analytical-Only Shortcut & Senior’s Interim Roll-Forward Query',
      category: 'Client & Team Correspondence',
      date: '2026-04-10',
      summary:
        'CFO argues flat 30% Gross Margin analytical review and spotless Dec 31 interim testing eliminate any need for Q4 roll-forward or Test of Details; Senior asks whether to agree.',
      isKeyEvidence: true,
      evidenceRationale:
        'Encapsulates all three SA 330 traps: relying on ERP controls without testing Q4 operating effectiveness (SA 330 ¶8 & ¶12), using analytical procedures alone on a Significant Risk (prohibited under SA 330 ¶21—especially since flat 30% GM completely masks simultaneous premature Revenue & COGS!), and skipping Jan–Mar roll-forward (prohibited under SA 330 ¶22).',
      subject: 'RE: FY 2025-26 Revenue Cut-Off — Analytical Review & Dec 31 Interim Coverage',
      thread: [
        {
          id: 'msg-1',
          from: 'Arvind Joshi <a.joshi@vindhyaautomation.in> (CFO)',
          to: 'Audit Manager <manager@pscca.in>',
          timestamp: '08 April 2026, 16:20 IST',
          body: [
            'Hi Manager,',
            'Your interim audit already covered ₹330.00 Cr (nearly 70% of our annual sales) with zero errors, and our ERP billing lock passed 25 out of 25 times in December! Why are you wasting a week pulling Pune gate-passes and E-Way bills for March?',
            'Look at the Q4 analytical review: our Gross Margin was exactly 30.0% in Q1–Q3 (₹99 Cr / ₹330 Cr) and is STILL exactly 30.0% in Q4 (₹45 Cr / ₹150 Cr)! Clearly there is zero revenue distortion in Q4. Please accept our ERP control plus a quick analytical review and skip Q4 Test of Details.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Neha Deshmukh <neha.d@pscca.in> (Audit Senior)',
          to: 'Audit Manager <manager@pscca.in>',
          timestamp: '10 April 2026, 09:50 IST',
          body: [
            'Hi Manager,',
            'The CFO’s point about the 30.0% Gross Margin staying completely flat in Q4 looks convincing at first glance, and Dec 31 interim testing had 0/40 errors. Can we close Revenue Cut-Off using substantive analytical procedures alone and minimal Q4 roll-forward inquiries to save 40 fieldwork hours?',
          ],
        },
      ],
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      kind: 'table',
      title: 'Pune Factory — Employee Uniforms & Safety Helmet Procurement Register (FY 2025–26)',
      category: 'Factory Administration (Routine)',
      date: '2026-03-28',
      summary:
        'Routine annual procurement schedule for shop-floor safety boots, helmets, and technician uniforms.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Immaterial routine safety-gear spend (₹0.42 Cr vs. ₹3.00 Cr materiality) reconciled cleanly to store receipts with zero bearing on SA 330 revenue cut-off or roll-forward testing.',
      unitNote: 'Amounts in ₹ Crore',
      columns: [
        { key: 'item', label: 'Safety Item', type: 'text' },
        { key: 'qty', label: 'Units Procured', type: 'number', align: 'right' },
        { key: 'costCr', label: 'Total Cost (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        { item: 'Industrial Safety Helmets (ISI)', qty: 640, costCr: 0.08 },
        { item: 'Steel-Toe Work Boots', qty: 640, costCr: 0.19 },
        { item: 'Anti-Static Technician Uniforms', qty: 1280, costCr: 0.15 },
      ],
      footnote: 'Total Annual Safety Gear Spend: ₹0.42 Cr (within ₹0.45 Cr HR safety budget).',
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      kind: 'document',
      title: 'Pune MIDC Fire Brigade — Annual Fire-Safety NOC Renewal Certificate (Feb 2026)',
      category: 'Facilities Compliance (Routine)',
      date: '2026-02-19',
      summary:
        'Routine municipal fire-hydrant and sprinkler renewal certificate valid through February 2027.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Clean routine municipal facility NOC with zero connection to SA 330 revenue cut-off, ERP billing locks, or roll-forward procedures.',
      issuer: 'Chief Fire Officer, Pune MIDC Industrial Fire Station',
      referenceNo: 'MIDC-FIRE/NOC/2026/4418',
      sections: [
        {
          heading: 'Annual Inspection Clearance',
          paragraphs: [
            'Fire hydrant pumps, foam extinguishers, and emergency exit signage at Vindhya Industrial Automation Ltd. (Plot C-14, Bhosari MIDC) passed annual inspection on 16 February 2026. NOC renewed until 15 February 2027.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Total Post-Interim Roll-Forward Period Revenue (01 Jan – 31 Mar 2026)',
      prompt:
        'Cross-check the interim audit scope in EX-01 (01 Apr–31 Dec 2025) against Vindhya’s full-year revenue and the Q4 sales register in EX-02. Calculate the total revenue (in ₹ Crore) recorded during the remaining roll-forward period (01 Jan – 31 Mar 2026) requiring SA 330 ¶22 coverage.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 112.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 150.0,
      tolerance: 0.5,
      weight: 1.0,
      referenceExhibitIds: ['EX-01', 'EX-02'],
      solutionSteps:
        'Full-Year Draft Revenue (GL 40100): ₹480.00 Cr.\n' +
        'Less: Q1–Q3 Revenue Audited at Interim Cutoff (01 Apr–31 Dec 2025, EX-01): ₹330.00 Cr.\n' +
        'Check directly from EX-02 Q4 Sales Register: 8.50 + 11.20 + 9.30 + 7.40 + 6.60 + 5.40 + 4.60 + 3.80 + 6.20 + 3.80 + 83.20 = ₹150.00 Cr.\n' +
        'Total Unaudited Post-Interim Roll-Forward Period Revenue = ₹150.00 Cr (31.25% of annual sales; 50× Overall Materiality!).',
    },
    {
      id: 'calc-2',
      stage: 'testing',
      title: 'Total FY 2025–26 Revenue Overstatement from Post-Interim Cut-Off Errors',
      prompt:
        'Cross-check every Q4 sales invoice in EX-02 (including Contract Delivery Terms) against independent Gate-Pass, GST E-Way Bill, and Carrier POD delivery proofs in EX-03. Calculate the TOTAL FY 2025–26 revenue overstatement (in ₹ Crore) from invoices where control did NOT transfer on or before 31 March 2026.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 14.75)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 20.0,
      tolerance: 0.1,
      weight: 1.5,
      referenceExhibitIds: ['EX-02', 'EX-03', 'EX-04'],
      solutionSteps:
        'Evaluate all 10 itemized Q4 invoices across EX-02 & EX-03:\n' +
        '• INV-Q4-101 to 105 (Jan–20 Mar): All FOB Destination PODs signed on/before 20 Mar 2026 → Valid (₹0.00 Cr error).\n' +
        '• INV-Q4-106 (28 Mar, FOB Destination, ₹5.40 Cr): Dispatched 02 Apr, POD 05 Apr → ERROR: ₹5.40 Cr.\n' +
        '• INV-Q4-107 (29 Mar, FOB Destination, ₹4.60 Cr): Dispatched 03 Apr, POD 06 Apr → ERROR: ₹4.60 Cr.\n' +
        '• INV-Q4-108 (30 Mar, Ex-Works Pune Gate, ₹3.80 Cr): Customer’s own carrier loaded & signed Ex-Works handover at Pune Gate on 30 Mar 2026 → VALID FY 2025–26 SALE (₹0.00 Cr error!).\n' +
        '• INV-Q4-109 (31 Mar, FOB Destination, ₹6.20 Cr): Dispatched 04 Apr, POD 07 Apr → ERROR: ₹6.20 Cr.\n' +
        '• INV-Q4-110 (31 Mar, Claimed Bill-and-Hold, ₹3.80 Cr): Cancelled PO, zero E-Way Bill, never dispatched → FICTITIOUS ERROR: ₹3.80 Cr.\n' +
        'Total Revenue Overstatement = 5.40 + 4.60 + 6.20 + 3.80 = ₹20.00 Cr (666.7% of ₹3.00 Cr Overall Materiality!).',
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Net Profit Before Tax Overstatement After Reversing Associated COGS',
      prompt:
        'Using the Revenue and Booked COGS columns in EX-02 for the erroneous cut-off invoices identified above, compute the NET Profit Before Tax overstatement (in ₹ Crore) after reversing both premature revenue and its associated Cost of Goods Sold back to Inventory.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 4.25)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 6.0,
      tolerance: 0.1,
      weight: 1.5,
      referenceExhibitIds: ['EX-02', 'EX-03'],
      solutionSteps:
        'Premature/Fictitious Revenue to Reverse: ₹5.40 + ₹4.60 + ₹6.20 + ₹3.80 = ₹20.00 Cr.\n' +
        'Associated Booked COGS to Reverse Back to Inventory (70% per EX-02): ₹3.78 + ₹3.22 + ₹4.34 + ₹2.66 = ₹14.00 Cr.\n' +
        'Net Profit Before Tax Overstatement = ₹20.00 Cr − ₹14.00 Cr = ₹6.00 Cr (200.0% of ₹3.00 Cr Overall Materiality!).\n' +
        '(Notice why CFO’s flat 30.0% Gross Margin analytical review completely missed this: both Revenue and COGS were prematurely inflated in the exact 100:70 ratio!)',
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'True Adjusted Profit Before Tax After Cut-Off Reversal',
      prompt:
        'Starting from Draft Profit Before Tax (₹60.00 Cr), calculate Vindhya Industrial Automation’s true Adjusted Profit Before Tax (in ₹ Crore) after reversing the net profit impact of the post-interim cut-off errors.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 49.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 54.0,
      tolerance: 0.1,
      weight: 1.0,
      referenceExhibitIds: ['EX-02', 'EX-03'],
      solutionSteps:
        'Draft Profit Before Tax = ₹60.00 Cr.\n' +
        'Less: Net PBT Overstatement from 4 erroneous late-March cut-off invoices = ₹6.00 Cr.\n' +
        'True Adjusted Profit Before Tax = ₹60.00 Cr − ₹6.00 Cr = ₹54.00 Cr (and True Adjusted Revenue = ₹480.00 Cr − ₹20.00 Cr = ₹460.00 Cr).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select control tests and Q4 sales invoices across EX-01 through EX-04 to execute roll-forward procedures and year-end cut-off Test of Details. Select at least 4 high-risk items (testing valid Jan–Feb or Ex-Works invoices too sharpens cut-off precision).',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'SMP-01',
        referenceCode: 'SD-LOCK-01 (Q4)',
        area: 'ERP Control Roll-Forward (SA 330 ¶8 & ¶12)',
        description: 'Inspect Q4 ERP System Change Log for Billing Lock SD-LOCK-01 (EX-04)',
        recordedAmountLabel: 'Disabled: 15–31 Mar 2026',
        vouchingResult:
          'Inspected EX-04 change log: although SD-LOCK-01 passed 25/25 interim tests through 31 Dec 2025, IT Support disabled SD-LOCK-01 from 15 Mar to 31 Mar 2026 (#CHG-2026-091 at VP Sales’ request) before re-enabling it on 01 Apr 2026. Operating effectiveness FAILED during the critical year-end window—halting Q4 ERP control reliance immediately!',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
      {
        id: 'SMP-02',
        referenceCode: 'INV-Q4-101 to 105',
        area: 'Early Q4 Sales Cut-Off (Jan – 20 Mar 2026)',
        description: 'Vouch 5 Jan–20 Mar Sales Invoices (EX-02) to Gate-Pass & Carrier PODs (EX-03)',
        recordedAmountLabel: '5 Invoices: ₹43.00 Cr',
        vouchingResult:
          'Vouched INV-Q4-101 (₹8.50 Cr), 102 (₹11.20 Cr), 103 (₹9.30 Cr), 104 (₹7.40 Cr), and 105 (₹6.60 Cr) against NIC E-Way Bills and customer PODs in EX-03. All 5 shipments were delivered and signed on/before 20 March 2026—ZERO exceptions while SD-LOCK-01 was active.',
        linkedExhibitId: 'EX-03',
        hasException: false,
      },
      {
        id: 'SMP-03',
        referenceCode: 'INV-Q4-106 & 107',
        area: 'Year-End Cut-Off (28–29 Mar FOB Destination)',
        description: 'Vouch INV-Q4-106 (₹5.40 Cr) & INV-Q4-107 (₹4.60 Cr) to Gate-Pass & PODs',
        recordedAmountLabel: '2 Invoices: ₹10.00 Cr',
        vouchingResult:
          'Cross-checked EX-02 (FOB Destination) with EX-03: INV-Q4-106 (billed 28 Mar, ₹5.40 Cr / COGS ₹3.78 Cr) did not leave Pune until 02 Apr (POD 05 Apr); INV-Q4-107 (billed 29 Mar, ₹4.60 Cr / COGS ₹3.22 Cr) sat on shop floor through 31 Mar (dispatched 03 Apr, POD 06 Apr). Both violate Ind AS 115 point-in-time delivery cut-off.',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'SMP-04',
        referenceCode: 'INV-Q4-108 (Ex-Works)',
        area: 'Year-End Cut-Off Nuance (30 Mar Ex-Works Pune)',
        description: 'Verify Delivery Terms & Carrier Handover on INV-Q4-108 (₹3.80 Cr)',
        recordedAmountLabel: '1 Invoice: ₹3.80 Cr',
        vouchingResult:
          'Examined EX-02 & EX-03: Contract specifies **Ex-Works Pune Gate** (control transfers upon handover to customer’s carrier at Vindhya’s factory gate). Customer’s appointed transporter loaded goods and signed the Ex-Works handover receipt on 30 March 2026 at 16:40 IST (EWB-44134220). Valid FY 2025–26 revenue despite truck arriving in Chennai on 02 Apr!',
        linkedExhibitId: 'EX-03',
        hasException: false,
      },
      {
        id: 'SMP-05',
        referenceCode: 'INV-Q4-109 & 110',
        area: '31 March Cut-Off & Cancelled Bill-and-Hold',
        description: 'Vouch INV-Q4-109 (₹6.20 Cr) & INV-Q4-110 (₹3.80 Cr) to Shipping & Customer Emails',
        recordedAmountLabel: '2 Invoices: ₹10.00 Cr',
        vouchingResult:
          'Cross-checked EX-02 with EX-03: INV-Q4-109 (31 Mar, FOB Destination, ₹6.20 Cr / COGS ₹4.34 Cr) was dispatched 04 Apr and delivered 07 Apr (premature). INV-Q4-110 (31 Mar, ₹3.80 Cr / COGS ₹2.66 Cr) had ZERO E-Way Bill, ZERO dispatch through 12 Apr, and direct confirmation from Apex Industrial Systems that PO #AIS-902 was cancelled on 29 Mar with NO Bill-and-Hold request—fictitious year-end revenue fraud!',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'SMP-06',
        referenceCode: 'Q4-GM-ANALYTICS',
        area: 'Analytical Procedures Sufficiency Check',
        description: 'Evaluate CFO’s Flat 30.0% Gross Margin Analytical Argument (EX-05)',
        recordedAmountLabel: 'Q1–Q3: 30% | Q4: 30%',
        vouchingResult:
          'Recomputed Gross Margin: Q1–Q3 = 30.0% (₹99 Cr / ₹330 Cr); Q4 = 30.0% (₹45 Cr / ₹150 Cr). Because Vindhya booked both premature Revenue (100%) and associated COGS (70%) simultaneously, analytical gross-margin ratios showed ZERO variance—demonstrating concretely why SA 330 ¶21 prohibits relying on analytical procedures alone for a Significant Risk!',
        linkedExhibitId: 'EX-05',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'FND-01',
        title: 'Finding 1 — Q4 Collapse of ERP Billing Lock (SD-LOCK-01) & Halt of Control Reliance',
        prompt:
          'Document the Condition (EX-01 interim pass vs. EX-04 15–31 Mar disablement), Criteria (SA 330 ¶8, ¶12 & ¶18), and Effect (why ERP reliance halts and mandatory substantive procedures apply).',
        conditionPlaceholder:
          'Contrast clean Apr–Dec SD-LOCK-01 testing with Change Ticket #CHG-2026-091 disabling it on 15–31 March...',
        criteriaPlaceholder:
          'Cite SA 330 ¶8 (testing operating effectiveness), ¶12 (roll-forward control changes), and ¶18 (mandatory substantive)...',
        effectPlaceholder:
          'State how disabling SD-LOCK-01 invalidated Q4 control reliance and enabled unshipped late-March billing...',
        modelCondition:
          'Although ERP automated billing lock SD-LOCK-01 passed 25/25 interim tests through 31 Dec 2025 (EX-01), roll-forward change-log inspection (EX-04) revealed IT Support disabled SD-LOCK-01 for 17 days (15–31 March 2026, #CHG-2026-091) at VP Sales’ request before re-enabling it on 01 April 2026.',
        modelCriteria:
          'Under SA 330 ¶8 & ¶12, an auditor cannot rely on an automated ERP control without testing operating effectiveness AND checking for control changes during the post-interim period. Furthermore, SA 330 ¶18 requires substantive procedures for all material balances regardless of control assessment.',
        modelEffect:
          'Q4 control reliance must be halted immediately; the 17-day disablement directly opened the door for ₹20.00 Cr of unshipped/cancelled year-end invoices to bypass ERP safeguards.',
      },
      {
        id: 'FND-02',
        title: 'Finding 2 — Post-Interim Clustering of Cut-Off Errors & Fictitious Bill-and-Hold',
        prompt:
          'Document the Condition (zero errors Apr–25 Mar vs. 4 late-March errors totaling ₹20.00 Cr, distinguishing valid Ex-Works INV-Q4-108), Criteria (SA 330 ¶21–22 & Ind AS 115), and Effect (₹20 Cr Revenue / ₹6 Cr PBT misstatement).',
        conditionPlaceholder:
          'Summarize clean Q1–Q3 & Jan–20 Mar deliveries, list the 4 erroneous late-March invoices, exclude valid Ex-Works INV-Q4-108...',
        criteriaPlaceholder:
          'Cite SA 330 ¶21 (Test of Details for Significant Risks), SA 330 ¶22 (Jan–Mar roll-forward), and Ind AS 115...',
        effectPlaceholder:
          'Quantify ₹20.00 Cr Revenue overstatement, ₹14.00 Cr COGS reversal, ₹6.00 Cr Net PBT impact (Adjusted PBT ₹54.00 Cr)...',
        modelCondition:
          'While Q1–Q3 interim revenue (₹330 Cr, 0/40 errors) and Jan–25 Mar deliveries were completely clean, cross-checking EX-02 against EX-03 revealed four cut-off errors clustered strictly in 28–31 March 2026: INV-Q4-106 (₹5.40 Cr), INV-Q4-107 (₹4.60 Cr), and INV-Q4-109 (₹6.20 Cr) were FOB Destination orders dispatched/delivered in April 2026, while INV-Q4-110 (₹3.80 Cr) was a cancelled order falsely booked as Bill-and-Hold with zero dispatch. (INV-Q4-108 of ₹3.80 Cr was properly recognized on 30 Mar under Ex-Works Pune carrier handover.)',
        modelCriteria:
          'Under SA 330 ¶21, Significant Risks (Revenue Cut-Off) mandate substantive **Test of Details** (not flat-GM analytical review); SA 330 ¶22–23 requires roll-forward testing over Jan–Mar 2026 and modifying planned NTE when unexpected errors emerge. Under Ind AS 115, FOB Destination revenue transfers only upon delivery and Bill-and-Hold requires strict customer-requested criteria.',
        modelEffect:
          'FY 2025–26 Revenue is overstated by ₹20.00 Cr (666.7% of ₹3.00 Cr materiality), COGS is overstated by ₹14.00 Cr (Inventory understated by ₹14.00 Cr), and Net PBT is overstated by ₹6.00 Cr (200% of materiality; Adjusted PBT = ₹54.00 Cr). Fictitious INV-Q4-110 also triggers SA 240 fraud escalation to the Audit Committee.',
      },
      {
        id: 'FND-03',
        title: 'Finding 3 — Failure of Flat-Margin Analytical Procedures & Final NTE Conclusion',
        prompt:
          'Explain why CFO’s flat 30.0% Gross Margin analytical test failed to detect ₹20.00 Cr of misstatements and document the required final Year-End High-Sample Test of Details conclusion.',
        conditionPlaceholder:
          'Explain why Q4 Gross Margin stayed exactly 30.0% despite ₹20 Cr of premature/fictitious sales...',
        criteriaPlaceholder:
          'Cite SA 330 ¶6–7 (NTE calibration) and SA 330 ¶21 (prohibiting analytical-only response to Significant Risks)...',
        effectPlaceholder:
          'State required 100% cut-off testing of 15–31 March invoices, ₹20 Cr/₹6 Cr adjustment demand, and SA 705 warning...',
        modelCondition:
          'CFO (EX-05) argued Q4 required no Test of Details because Gross Margin remained steady at exactly 30.0% across Q1–Q3 and Q4. Because management simultaneously recorded matching 70% COGS (₹14.00 Cr) alongside the ₹20.00 Cr premature/fictitious sales, aggregate margin ratios showed zero anomaly.',
        modelCriteria:
          'SA 330 ¶6–7 & ¶21 mandate calibrating NTE for Revenue Cut-Off Significant Risk to: Nature = Test of Details (substantive analytical procedures alone are prohibited), Timing = Year-End (31 March 2026), and Extent = High Sample (expanded to 100% of material invoices posted during the 15–31 March control-disablement window under SA 330 ¶23).',
        modelEffect:
          'Requiring full reversal of ₹20.00 Cr Revenue / ₹14.00 Cr COGS (₹6.00 Cr Net PBT) and escalating the intentional SD-LOCK-01 disablement and cancelled INV-Q4-110 booking to the Audit Committee; refusal to adjust requires a Qualified or Adverse Opinion under SA 705.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'ERP Control Reliance & Mandatory Substantive Procedures (SA 330 ¶8, ¶12 & ¶18)',
      context:
        'In EX-05, the CFO insists that because ERP billing lock SD-LOCK-01 passed 25/25 tests during the 31 December 2025 interim visit (EX-01), you should rely on it for the rest of FY 2025–26 without Q4 testing or substantive year-end sales testing.',
      prompt:
        'What is the mandatory audit requirement under SA 330 ¶8, ¶12, and ¶18?',
      options: [
        {
          id: 'opt-a',
          text: 'Test operating effectiveness with Q4 roll-forward for control changes (SA 330 ¶8, ¶12) AND run mandatory substantive revenue testing (SA 330 ¶18).',
        },
        {
          id: 'opt-b',
          text: 'Rely on SD-LOCK-01 through 31 March 2026 without further testing because passing 25/25 interim tests through 31 December 2025 satisfies SA 330 ¶8 for the entire fiscal year.',
        },
        {
          id: 'opt-c',
          text: 'Skip Tests of Controls completely during interim and year-end, relying solely on management’s written representation that SD-LOCK-01 stayed active.',
        },
        {
          id: 'opt-d',
          text: 'Perform Tests of Controls on SD-LOCK-01 in Q4 only, and if SD-LOCK-01 passes, omit all substantive testing on Revenue under SA 330 ¶18 since automated IT controls eliminate misstatement risk.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      weight: 1.0,
      standardReference: 'SA 330 ¶8, ¶12 & ¶18',
      debriefExplanation:
        'Under **SA 330 ¶8**, the auditor MUST test operating effectiveness before relying on any automated ERP control. Under **SA 330 ¶12**, when controls are tested at an interim date (31 Dec 2025), the auditor MUST obtain evidence regarding significant changes during the remaining period (here uncovering `#CHG-2026-091`, which disabled `SD-LOCK-01` from 15–31 March!). And under **SA 330 ¶18**, substantive procedures are ALWAYS mandatory for every material class of transactions (Revenue ₹480 Cr) irrespective of control results!',
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'Calibrating NTE for Revenue Cut-Off Significant Risk (SA 330 ¶6–7 & ¶21)',
      context:
        'Both the CFO and Audit Senior (EX-05) suggest testing Q4 Revenue Cut-Off via Gross Margin analytical review because Gross Margin stayed completely flat at 30.0% across Q1–Q3 and Q4.',
      prompt:
        'Which Nature, Timing, and Extent (NTE) configuration strictly satisfies SA 330 ¶6–7 and ¶21 for the Revenue Cut-Off Significant Risk?',
      options: [
        {
          id: 'opt-a',
          text: 'Nature = Substantive Test of Details (gate-passes/E-Way/PODs per SA 330 ¶21); Timing = Year-End (31 Mar, 15–31 Mar focus); Extent = High Sample.',
        },
        {
          id: 'opt-b',
          text: 'Nature = Substantive Analytical Procedures (comparing Q4 30.0% Gross Margin against Q1–Q3 30.0% Gross Margin); Timing = Interim (31 December 2025); Extent = Low Sample.',
        },
        {
          id: 'opt-c',
          text: 'Nature = Inquiry of VP Sales and Analytical Procedures; Timing = Year-End (31 March 2026); Extent = Moderate Sample (40% of Q4 invoices).',
        },
        {
          id: 'opt-d',
          text: 'Nature = Test of Details; Timing = Interim (31 December 2025 only, extrapolating 0/40 errors forward to March 31); Extent = High Sample (80% of Q1–Q3 invoices).',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-02', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 330 ¶6–7 & ¶21',
      debriefExplanation:
        'Under **SA 330 ¶21**, when an assessed risk is a **Significant Risk** (Revenue Cut-Off), substantive procedures MUST include **Tests of Details** (substantive analytical procedures alone are strictly prohibited—and EX-02/EX-05 prove why: booking premature Revenue and matching 70% COGS left Gross Margin flat at 30.0%!). Because cut-off errors occur at the balance sheet date (especially when `SD-LOCK-01` was disabled 15–31 Mar), **Timing** must be **Year-End (31 March)** and **Extent** must be **High Sample**!',
    },
    {
      id: 'dec-3',
      stage: 'testing',
      title: 'SA 330 ¶22–23 Roll-Forward Conclusion & Ind AS 115 Cut-Off Precision',
      context:
        'You have executed roll-forward testing across Jan–Mar 2026 (EX-02, EX-03, EX-04), finding 0 errors in Jan–25 Mar and 4 erroneous invoices clustered in 28–31 Mar (plus INV-Q4-108 shipped Ex-Works Pune on 30 Mar).',
      prompt:
        'Which roll-forward conclusion and adjustment accurately reflects SA 330 ¶22–23, Ind AS 115, and SA 240?',
      options: [
        {
          id: 'opt-a',
          text: 'Expand Test of Details across 15–31 Mar (#CHG-2026-091, SA 330 ¶23); reverse INV-Q4-106/107/109/110 (accept Ex-Works 108); escalate 110 & lock bypass (SA 240).',
        },
        {
          id: 'opt-b',
          text: 'Reverse ALL FIVE late-March invoices (including Ex-Works INV-Q4-108 because the truck arrived on 02 April 2026), and re-audit Q1–Q3 interim testing from scratch.',
        },
        {
          id: 'opt-c',
          text: 'Reverse ONLY the cancelled Bill-and-Hold invoice (INV-Q4-110) and keep INV-Q4-106, 107, and 109 in FY 2025–26 revenue because customers accepted delivery in early April 2026.',
        },
        {
          id: 'opt-d',
          text: 'Conclude that because Jan–25 Mar deliveries were clean, the Q4 error rate is acceptable and no year-end adjustment is required.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      weight: 1.5,
      standardReference: 'SA 330 ¶22–23; Ind AS 115; SA 240',
      debriefExplanation:
        'SA 330 ¶22 requires covering the Jan–Mar roll-forward window, and **SA 330 ¶23** states that if unexpected misstatements or control breakdowns emerge during the roll-forward period, the auditor MUST modify the planned NTE for the remaining period (expanding to 100% of 15–31 March sales, while clean Q1–Q3 interim results remain valid!). Under Ind AS 115: INV-Q4-108 (Ex-Works Pune picked up by customer carrier 30 Mar) IS valid FY 2025–26 revenue, whereas FOB Destination deliveries in April (106, 107, 109) and cancelled Bill-and-Hold (110) = ₹20.00 Cr Revenue / ₹6.00 Cr PBT MUST be reversed, and the intentional lock-disablement + cancelled invoice escalated to TCWG!',
    },
    {
      id: 'dec-4',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s "April Delivery & Net Profit Buffer" Pushback',
      context:
        'During the audit closing meeting, CFO Arvind Joshi challenges your ₹20.00 Cr revenue / ₹6.00 Cr PBT adjustment with a partly reasonable commercial argument.',
      dialogue: [
        {
          speaker: 'Arvind Joshi',
          role: 'Chief Financial Officer, Vindhya Industrial Automation Ltd.',
          statement:
            'Okay, I admit VP Sales crossed the line on INV-Q4-110 (₹3.80 Cr) since Apex cancelled that PO—we will reverse INV-Q4-110 right away (only ₹1.14 Cr net PBT impact!). But reversing INV-Q4-106, 107, and 109 (₹16.20 Cr total) is pure accounting nitpicking! All three machines were already manufactured, tested, and sitting on our Pune loading dock on 31 March, and all three customers received and signed PODs by 07 April—just 5 to 7 days later! Besides, you even agreed INV-Q4-108 (delivered 02 April!) counts in FY 2025–26! Let us keep 106, 107, and 109 in FY 2025–26!',
        },
      ],
      prompt:
        'Select the most rigorous, Ind AS 115 and SA 330 compliant refutation of the CFO’s argument.',
      options: [
        {
          id: 'opt-a',
          text: 'Ind AS 115: INV-Q4-108 (Ex-Works) transferred control 30 Mar; 106/107/109 (FOB Dest.) transferred 05–07 Apr—reverse all four (₹20.00 Cr Rev / ₹6.00 Cr PBT = 200% OM) or SA 705.',
        },
        {
          id: 'opt-b',
          text: 'Accept reversing only the cancelled INV-Q4-110 (₹3.80 Cr) because INV-Q4-106, 107, and 109 were physically completed on 31 March and delivered within 7 days of year-end.',
        },
        {
          id: 'opt-c',
          text: 'Compromise by reversing INV-Q4-110 and INV-Q4-109 (₹10.00 Cr), while letting INV-Q4-106 and 107 stay in FY 2025–26 since they were billed before 31 March.',
        },
        {
          id: 'opt-d',
          text: 'Reverse INV-Q4-108 (Ex-Works Pune) as well to be consistent with the CFO’s dock-date argument, raising the total revenue reversal from ₹20.00 Cr to ₹23.80 Cr.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-02', 'EX-03', 'EX-04'],
      weight: 1.5,
      standardReference: 'Ind AS 115; SA 330 ¶21–23; SA 705 (Revised)',
      debriefExplanation:
        'The CFO’s comparison to INV-Q4-108 is cleverly misleading—both trucks arrived in April, YET under Ind AS 115 **point-in-time transfer of control depends on contractual delivery terms**: Ex-Works Pune Gate (INV-Q4-108) transferred legal control on 30 March 2026 when the customer’s carrier took custody at Pune Gate, whereas FOB Destination (INV-Q4-106, 107, 109) transfers control ONLY upon physical arrival/acceptance at the buyer’s premises (05–07 April 2026 = FY 2026–27!). Even excluding INV-Q4-110, the three FOB Destination errors alone overstate Revenue by ₹16.20 Cr and PBT by ₹4.86 Cr (> ₹3.00 Cr materiality)—all ₹20.00 Cr / ₹6.00 Cr MUST be reversed!',
    },
    {
      id: 'dec-5',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Engagement Partner Review on Q1–Q3 Interim Reliance & Remaining Q4 Pool',
      context:
        'After you uncover #CHG-2026-091 (disabling SD-LOCK-01 from 15–31 March 2026) and ₹20.00 Cr of late-March errors, a reviewing senior suggests over-reacting in one direction—or under-reacting in another.',
      dialogue: [
        {
          speaker: 'Engagement Partner Vikram Gokhale',
          role: 'Senior Audit Manager (Peer Review)',
          statement:
            'Wait—if SD-LOCK-01 failed in late March and ₹20.00 Cr of errors popped up in our 10 high-value Q4 invoices, what about two things? First, shouldn’t we throw out our clean 31 December interim audit (₹330 Cr) and re-vouch all of Q1–Q3? Second, since our 30-order sample of the ₹83.20 Cr Q4 small-order pool (Jan–25 Mar) was clean, we don’t need to check whether any SMALL orders were also booked unshipped between 26 March and 31 March—right?',
        },
      ],
      prompt:
        'Select the most precise SA 330 ¶12, ¶22–23 response to both parts of the peer reviewer’s question.',
      options: [
        {
          id: 'opt-a',
          text: 'Retain clean Q1–Q3 interim work (₹330 Cr, SD-LOCK-01 active to 14 Mar); expand Year-End testing to ALL 15–31 Mar orders (incl. small) + April credit notes (SA 330 ¶12/¶23).',
        },
        {
          id: 'opt-b',
          text: 'Discard the entire Q1–Q3 interim workpaper (₹330 Cr) and re-vouch 100% of full-year sales from 01 April 2025, while leaving 26–31 March small orders untested.',
        },
        {
          id: 'opt-c',
          text: 'Retain Q1–Q3 interim work AND skip testing 26–31 March small orders because small orders individually fall below ₹3.00 Cr Overall Materiality.',
        },
        {
          id: 'opt-d',
          text: 'Issue an immediate Disclaimer of Opinion because SD-LOCK-01 was disabled for 17 days in March, making substantive verification of Vindhya’s revenue impossible across the entire fiscal year.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      weight: 1.0,
      standardReference: 'SA 330 ¶12 & ¶22–23; SA 530',
      debriefExplanation:
        'Brilliant SA 330 surgical judgment! (1) You do NOT blindly discard clean Q1–Q3 interim evidence when ERP change logs (EX-04) pinpoint the exact control-disablement window (`15–31 March 2026`). (2) Conversely, you MUST NOT leave the `15–31 March` small-order population unexamined—small invoices booked without gate-passes during the 17-day disablement could easily aggregate above materiality! Testing 15–31 March orders (large and small) plus inspecting post-year-end April credit notes (`SA 560` / cut-off reversal check) closes the detection gap cleanly without an unjustified Disclaimer!',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Written Audit Program & Memo — SA 330 Nature, Timing & Extent (NTE) Program and Roll-Forward Conclusion (WP-REV-330)',
      prompt:
        'Draft a formal **SA 330 Nature, Timing & Extent (NTE) Revenue Audit Program and Q4 Roll-Forward Conclusion Memorandum** for Vindhya Industrial Automation Ltd. (FY 2025–26; Draft Revenue ₹480.00 Cr; Draft PBT ₹60.00 Cr; Overall Materiality ₹3.00 Cr; Performance Materiality ₹2.25 Cr). Your memorandum MUST address:\n' +
        '1. **ERP Control Reliance & Roll-Forward Failure (SA 330 ¶8, ¶12 & ¶18)**: Contrast clean Apr–Dec `SD-LOCK-01` results (25/25 clean) with Q4 Change Ticket `#CHG-2026-091` (disabled 15–31 Mar 2026), halting Q4 ERP reliance and affirming mandatory substantive procedures.\n' +
        '2. **Significant Risk NTE Calibration (SA 330 ¶6–7 & ¶21)**: Specify **Nature = Test of Details** (explaining concretely why CFO’s flat 30.0% Gross Margin analytical review failed), **Timing = Year-End (31 March 2026)**, and **Extent = High Sample / 100% of 15–31 March population** + April credit-note review.\n' +
        '3. **Q4 Roll-Forward Execution & Ind AS 115 Cut-Off Reconciliation (SA 330 ¶22–23)**: Cover the **₹150.00 Cr** post-interim gap (Jan–Mar 2026), reconcile all four late-March errors (`INV-Q4-106` ₹5.40 Cr, `107` ₹4.60 Cr, `109` ₹6.20 Cr FOB Destination delivered in April; `110` ₹3.80 Cr cancelled Bill-and-Hold = **₹20.00 Cr Revenue** / **₹14.00 Cr COGS** / **₹6.00 Cr Net PBT** → **Adjusted PBT ₹54.00 Cr**), and explicitly justify keeping valid Ex-Works `INV-Q4-108` (`₹3.80 Cr`).\n' +
        '4. **Audit Scope Retention, Fraud Escalation & Opinion Impact**: Retain clean Q1–Q3 interim work (`₹330.00 Cr`), require expansion into 15–31 Mar small orders, escalate `#CHG-2026-091` & cancelled `INV-Q4-110` to the Audit Committee under SA 240 & SA 265, and state SA 705 consequences if unadjusted.',
      guidanceNote:
        'Present cleanly under structured workpaper headings with exact invoice references, rupee amounts, and SA 330 paragraph citations.',
      recommendedWords: '450–650 words',
      minWordCount: 315,
      modelAnswer: [
        'AUDIT WORKPAPER WP-REV-330 — SA 330 NTE REVENUE PROGRAM & Q4 ROLL-FORWARD CONCLUSION (FY 2025–26)',
        'Client: Vindhya Industrial Automation Ltd. | Draft Revenue: ₹480.00 Cr | Draft PBT: ₹60.00 Cr | OM: ₹3.00 Cr | PM: ₹2.25 Cr',
        '1. ERP Control Reliance & Q4 Roll-Forward Control Assessment (SA 330 ¶8, ¶12 & ¶18): During interim fieldwork (01 Apr–31 Dec 2025; EX-01), automated ERP billing lock `SD-LOCK-01` passed 25/25 Tests of Controls with zero errors. However, per SA 330 ¶8 & ¶12, reliance cannot be extended blindly to year-end without checking post-interim changes. Roll-forward log review (EX-04) revealed Change Ticket `#CHG-2026-091` disabled `SD-LOCK-01` from **15 March to 31 March 2026** at VP Sales’ request before re-enabling it on 01 April. Accordingly, Q4 ERP control reliance is HALTED, Control Risk for 15–31 March is elevated to Maximum, and mandatory substantive procedures apply under SA 330 ¶18.',
        '2. Calibrated NTE Program for Revenue Cut-Off Significant Risk (SA 330 ¶6–7 & ¶21):',
        '• Nature: Substantive **Test of Details**—vouching invoices directly to independent Pune MIDC Gate-Passes, NIC GST E-Way Bills, signed Carrier PODs, Incoterms, and direct customer confirmations, plus post-year-end April credit-note inspection. CFO’s proposal to rely on Gross Margin analytical review is strictly prohibited under SA 330 ¶21 and empirically disproved: booking premature Revenue (100%) and matching COGS (70%) simultaneously kept Gross Margin flat at 30.0% across Q1–Q3 and Q4 despite ₹20.00 Cr of misstatements.',
        '• Timing: **Year-End (31 March 2026)**, targeting the exact period where cut-off manipulation and the 15–31 March control disablement occurred.',
        '• Extent: **High Sample**—100% substantive vouching of all high-value Q4 invoices AND expanded testing of all remaining small-value invoices billed during the 15–31 March 2026 disablement window (SA 330 ¶23). Clean Q1–Q3 interim work (₹330.00 Cr; 0/40 errors while `SD-LOCK-01` operated) is retained.',
        '3. Q4 Roll-Forward Results & Ind AS 115 Cut-Off Reconciliation (SA 330 ¶22–23; ₹150.00 Cr Remaining Period): While Jan–25 Mar deliveries (`INV-Q4-101` to `105` + 30 sampled small orders) tested 100% clean, cut-off errors clustered strictly in 28–31 March 2026:',
        '• INV-Q4-106 (28 Mar, FOB Destination, ₹5.40 Cr / COGS ₹3.78 Cr): Dispatched 02 Apr, POD 05 Apr → Reverse.',
        '• INV-Q4-107 (29 Mar, FOB Destination, ₹4.60 Cr / COGS ₹3.22 Cr): Dispatched 03 Apr, POD 06 Apr → Reverse.',
        '• INV-Q4-109 (31 Mar, FOB Destination, ₹6.20 Cr / COGS ₹4.34 Cr): Dispatched 04 Apr, POD 07 Apr → Reverse.',
        '• INV-Q4-110 (31 Mar, Claimed Bill-and-Hold, ₹3.80 Cr / COGS ₹2.66 Cr): Zero E-Way Bill, never dispatched, customer confirmed PO cancelled 29 Mar with no Bill-and-Hold request → Reverse (Fraudulent sale).',
        '• Valid Exclusion — INV-Q4-108 (30 Mar, ₹3.80 Cr): Contract is **Ex-Works Pune Gate**; customer’s carrier loaded and signed handover on 30 March 2026 (16:40 IST) → Control transferred in FY 2025–26 per Ind AS 115 (No adjustment).',
        '• Financial Adjustment Summary: Reverse **₹20.00 Cr Revenue** (666.7% of ₹3.00 Cr OM) and **₹14.00 Cr COGS** (restoring ₹14.00 Cr Inventory) → **Net PBT Overstatement = ₹6.00 Cr** (200% of OM), reducing Draft PBT from ₹60.00 Cr to **Adjusted PBT of ₹54.00 Cr** (Adjusted Revenue: ₹460.00 Cr).',
        '4. Governance Escalation & Opinion Conclusion: Escalate intentional disablement of `SD-LOCK-01` (`#CHG-2026-091`) and fraudulent booking of cancelled order `INV-Q4-110` in writing to the Audit Committee under SA 240 and SA 265 ¶9. Failure by management to record the ₹20.00 Cr Revenue / ₹6.00 Cr Net PBT adjustment mandates a Qualified or Adverse Opinion under SA 705 (Revised).',
      ],
      keyTerms: [
        { term: 'SA 330 ¶8', aliases: ['SD-LOCK-01', 'CHG-2026-091', '15 March', 'SA 330 ¶12', 'SA 330 ¶18'], rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: 'Test of Details', aliases: ['SA 330 ¶21', 'Year-End', 'High Sample', '30.0%', 'analytical'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: 'SA 330 ¶22', aliases: ['roll-forward', '150.00', 'SA 330 ¶23'], rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: '20.00', aliases: ['5.40', '4.60', '6.20', '3.80', 'INV-Q4-106', 'INV-Q4-110'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: 'Ex-Works', aliases: ['INV-Q4-108', '30 March', 'Ind AS 115'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: '14.00', aliases: ['6.00', '54.00', 'COGS', 'Inventory'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: '15–31 March', aliases: ['small orders', 'credit notes', '330.00'], rubricPointId: 'r1-4', minOccurrences: 1 },
        { term: 'SA 240', aliases: ['Audit Committee', 'SA 265', 'SA 705', 'Bill-and-Hold'], rubricPointId: 'r1-5', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r1-1',
          criterion: 'ERP Control Reliance Halt & Roll-Forward Control Check (SA 330 ¶8, ¶12, ¶18)',
          detail: 'Contrasts clean Apr–Dec SD-LOCK-01 results with 15–31 Mar disablement (#CHG-2026-091), halts Q4 ERP reliance, and affirms mandatory substantive procedures.',
          maxPoints: 6,
        },
        {
          id: 'r1-2',
          criterion: 'Significant Risk NTE Calibration (SA 330 ¶6–7 & ¶21)',
          detail: 'Prescribes Test of Details + Year-End (31 Mar) + High Sample/100% of 15–31 Mar population, explaining concretely why CFO’s flat 30.0% Gross Margin analytical test failed.',
          maxPoints: 6,
        },
        {
          id: 'r1-3',
          criterion: 'Roll-Forward Coverage & Exact Ind AS 115 Cut-Off Reconciliation',
          detail: 'Covers ₹150.00 Cr Jan–Mar gap, accurately isolates INV-Q4-106/107/109/110 = ₹20.00 Cr Revenue / ₹14.00 Cr COGS / ₹6.00 Cr Net PBT (Adjusted PBT ₹54.00 Cr), and properly excludes valid Ex-Works INV-Q4-108.',
          maxPoints: 9,
        },
        {
          id: 'r1-4',
          criterion: 'Surgical Scope Expansion & Retention of Clean Interim Evidence (SA 330 ¶23)',
          detail: 'Retains valid Q1–Q3 interim work (₹330 Cr) while expanding Year-End Test of Details to small orders in the 15–31 Mar disablement window and April credit notes.',
          maxPoints: 5,
        },
        {
          id: 'r1-5',
          criterion: 'Fraud Escalation (SA 240 / SA 265) & SA 705 Reporting Consequence',
          detail: 'Escalates #CHG-2026-091 & cancelled INV-Q4-110 to the Audit Committee and specifies Qualified/Adverse Opinion under SA 705 if ₹20 Cr/₹6 Cr adjustments are refused.',
          maxPoints: 4,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-1',
      title: 'ERP Control Reliance & Mandatory Substantive Testing (SA 330 ¶8, ¶12 & ¶18)',
      summary:
        'Refused blind reliance on clean Dec 31 interim ERP results (EX-01); roll-forward inspection of EX-04 uncovered Change Ticket #CHG-2026-091 disabling SD-LOCK-01 from 15–31 March 2026, halting Q4 control reliance and enforcing mandatory substantive testing.',
      provingExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      standardReference: 'SA 330 ¶8, ¶12 & ¶18',
      detectionDecisionIds: ['dec-1'],
      detectionSampleIds: ['SMP-01'],
    },
    {
      id: 'iss-2',
      title: 'NTE Calibration for Significant Risk — Rejecting Flat 30% GM Analytical Review (SA 330 ¶21)',
      summary:
        'Calibrated Revenue Cut-Off Significant Risk to Nature = Test of Details, Timing = Year-End (31 Mar), Extent = High Sample—refuting CFO’s flat 30.0% Gross Margin analytical shortcut (which missed ₹20.00 Cr of errors because matching 70% COGS was booked simultaneously).',
      provingExhibitIds: ['EX-02', 'EX-05'],
      standardReference: 'SA 330 ¶6–7 & ¶21',
      detectionDecisionIds: ['dec-2'],
      detectionSampleIds: ['SMP-06'],
    },
    {
      id: 'iss-3',
      title: 'Hidden Twist — Post-Interim Clustering of ₹20.00 Cr Cut-Off Errors (28–31 Mar 2026)',
      summary:
        'Cross-checking clean Q1–Q3 interim work (EX-01: ₹330 Cr, 0/40 errors) and Jan–25 Mar Q4 sales against EX-02 & EX-03 exposed four cut-off errors clustered strictly in 28–31 March (INV-Q4-106 ₹5.40 Cr, 107 ₹4.60 Cr, 109 ₹6.20 Cr FOB Destination delivered in April + INV-Q4-110 ₹3.80 Cr cancelled Bill-and-Hold = ₹20.00 Cr Revenue / ₹14.00 Cr COGS / ₹6.00 Cr Net PBT → Adjusted PBT ₹54.00 Cr), while properly accepting Ex-Works INV-Q4-108 (₹3.80 Cr).',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      standardReference: 'SA 330 ¶22–23; Ind AS 115; SA 240',
      detectionDecisionIds: ['dec-3', 'dec-4'],
      detectionCalculationIds: ['calc-1', 'calc-2', 'calc-3', 'calc-4'],
      detectionRequiredExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      detectionSampleIds: ['SMP-03', 'SMP-04', 'SMP-05'],
    },
    {
      id: 'iss-4',
      title: 'Surgical Roll-Forward Scope Modification — Retaining Q1–Q3 While Expanding 15–31 Mar Testing',
      summary:
        'Under SA 330 ¶23, retained valid Q1–Q3 interim results (while SD-LOCK-01 functioned) but expanded Year-End Test of Details to cover ALL orders (large and small) billed during the 15–31 March disablement window plus post-year-end April credit notes.',
      provingExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      standardReference: 'SA 330 ¶12 & ¶22–23',
      detectionDecisionIds: ['dec-5'],
      detectionSampleIds: ['SMP-01', 'SMP-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-1',
      question:
        'Why does SA 330 ¶21 strictly prohibit relying solely on substantive analytical procedures when responding to a Significant Risk such as Revenue Cut-Off? Illustrate your answer directly from Vindhya Industrial Automation’s 30.0% Gross Margin.',
      standardReference: 'SA 330 ¶21 & ¶A53',
      suggestedAnswer:
        'Substantive analytical procedures rely on plausible aggregate relationships (like Gross Margin %) that are easily masked when management books offsetting or proportionate misstatements. At Vindhya, management booked ₹20.00 Cr of premature/fictitious late-March revenue AND simultaneously relieved ₹14.00 Cr (70%) of COGS—leaving Gross Margin completely flat at exactly 30.0% across both Q1–Q3 and Q4! Therefore, SA 330 ¶21 mandates substantive **Tests of Details** (vouching invoices directly to independent Gate-Passes, E-Way Bills, PODs, and customer confirmations) whenever addressing a Significant Risk substantively.',
    },
    {
      id: 'fq-2',
      question:
        'Under SA 330 ¶22–23, what factors determine whether substantive procedures performed at an interim date (31 December) can be rolled forward to year-end (31 March) using analytical procedures vs. requiring further Tests of Details?',
      standardReference: 'SA 330 ¶22–23 & ¶A54–A58',
      suggestedAnswer:
        'Under SA 330 ¶22–23, rolling forward interim substantive work requires evaluating: (1) the length of the remaining period (3 months here); (2) the control environment and whether relevant controls operated effectively during the remaining period (`SD-LOCK-01` FAILED on 15–31 Mar!); (3) whether misstatements were detected at interim or during roll-forward (here, ₹20.00 Cr clustered in late March!); and (4) the nature of the assertion (year-end cut-off cannot be proven by December testing!). Because controls were deliberately disabled in late March and unexpected material errors emerged, SA 330 ¶23 forbids light analytical roll-forward and mandates full year-end Tests of Details.',
    },
    {
      id: 'fq-3',
      question:
        'Under Ind AS 115, what four cumulative conditions must be met before a company can legitimately recognise revenue on a "Bill-and-Hold" arrangement (like INV-Q4-110)?',
      standardReference: 'Ind AS 115 (Bill-and-Hold Criteria)',
      suggestedAnswer:
        'Under Ind AS 115 (Application Guidance on Bill-and-Hold Arrangements), in addition to standard control-transfer indicators, ALL FOUR criteria must be satisfied: (1) the reason for the bill-and-hold arrangement must be **substantive** (e.g., explicitly requested by the customer); (2) the product must be **identified separately** as belonging to the customer; (3) the product must currently be **ready for physical transfer** to the customer; and (4) the entity **cannot have the ability to use the product or direct it to another customer**. INV-Q4-110 failed every criterion—Apex Industrial Systems explicitly confirmed they cancelled PO #AIS-902 on 29 March and never requested bill-and-hold!',
    },
  ],
};
