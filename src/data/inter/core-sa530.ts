import type { InterCaseDefinition } from './types';

export const CORE_SA530_CASE: InterCaseDefinition = {
  id: 'core-sa530',
  clientId: 'sa530',
  caseCode: 'INT-SA530-SMP',
  mode: 'inter',
  title: 'SA 530 — The Sampling Simulator',
  subtitle:
    'Systematic Sample Design, Physical GRN Vouching, Root-Cause Evaluation & Misstatement Projection',
  auditType: 'Audit Sampling & Evaluation of Sample Results (SA 530)',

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
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Quick Concept Refresher — SA 530 (Audit Sampling)',
      penaltyPoints: 3,
      summary:
        'A CA Intermediate recap on sampling risk, systematic selection with a random start, nature and cause of deviations/misstatements, and projecting misstatements under SA 530.',
      keyPoints: [
        'Sample Design & Sampling Risk (SA 530): Sample size must balance Sampling Risk (risk that the auditor’s conclusion based on a sample differs from testing the entire population) against Tolerable Misstatement (TM).',
        'Systematic Selection: Divide Population Size (N) by Sample Size (n) to get the Sampling Interval (k = N ÷ n), pick a Random Start between 1 and k, and select every k-th item thereafter.',
        'Investigating Nature & Cause (SA 530): Never jump straight to multiplying every sample error! Check whether an error shares a recurring control failure across the population (representative/systematic) OR arose from an isolated event demonstrably absent elsewhere in the population (anomaly).',
        'Projecting Misstatements (SA 530): Project ALL non-anomalous misstatements found in the sample to the population (e.g., Sample Misstatement ÷ n × N, or Sample Misstatement ÷ Sample Value × Population Value). Exclude a confirmed anomaly from projection—then ADD the uncorrected anomaly back to Projected Misstatement when comparing against Tolerable Misstatement.',
      ],
      references: [
        'SA 530 — Audit Sampling (Sample Design, Nature & Cause, Projecting & Evaluating Results)',
        'SA 320 — Materiality in Planning and Performing an Audit',
        'SA 330 — The Auditor’s Responses to Assessed Risks',
        'SA 500 — Audit Evidence (Physical GRN & External Dispatch Verification)',
        'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate the routine canteen/stationery logs from the 50-invoice sample register (EX-01), Warehouse GRN log (EX-02), Sampling Plan & ERP audit trail (EX-03), and Procurement Head memo (EX-04).',
        level2:
          'Don’t only check rows labeled "Pending (Challan)" in EX-01—also cross-check every sampled GRN number (including GRN-8812) against EX-02 and check the root-cause logs in EX-03.',
        level3:
          'Flag EX-01, EX-02, EX-03, and EX-04. Leave EX-05 (Canteen) and EX-06 (Office Stationery) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Use N = 5,000 invoices and n = 50 from EX-03 to compute Sampling Interval (k), and compare each invoice exception across EX-01, EX-02, and EX-03.',
        level2:
          'Notice how three Plant-2 Night Shift invoices share a year-round disabled 3-way match, while INV-3642 ties to a single 40-minute tax-patch window verified empty elsewhere by CAAT.',
        level3:
          'Sampling Interval k = 5,000 ÷ 50 = 100. Only the Plant-2 Night Shift errors represent population-wide risk for projection.',
      },
      testing: {
        level1:
          'Sum the three missing-GRN Plant-2 Night Shift misstatements separately from the EX-02 overstatement on INV-3642 / GRN-8812, then check EX-03 before projecting.',
        level2:
          'Project only the non-anomalous Plant-2 misstatements (₹18,500 + ₹14,200 + ₹17,300 = ₹50,000 = ₹0.50 Lakh) by × 100, then add the known ₹0.25 Lakh anomaly separately.',
        level3:
          'Projected systematic error = (₹0.50 Lakh ÷ 50) × 5,000 = ₹50.00 Lakh. Total Estimated Misstatement = ₹50.00 + ₹0.25 = ₹50.25 Lakh (> ₹25.00 Lakh TM).',
      },
      confrontation: {
        level1:
          'Can an auditor accept Procurement Head Vikram Rao’s demand to book only the ₹50,000 sample error without projecting across the 5,000-invoice population?',
        level2:
          'Under SA 530, known errors in a sample cannot be treated as the whole population error; projected error (₹50.00 Lakh) plus the anomaly (₹0.25 Lakh) exceeds TM (₹25.00 Lakh).',
        level3:
          'Reject reporting only ₹50,000; project non-anomalous misstatements, exclude the anomaly from projection, extend substantive testing on Plant-2 Night Shift, and consider SA 705 if unadjusted.',
      },
      'written-report': {
        level1:
          'Structure your working paper into: (1) Sample Design (N=5,000, n=50, k=100, Start #42), (2) Root-Cause Separation (EX-01 + EX-02 + EX-03), and (3) Projection vs. Tolerable Misstatement & Next Steps.',
        level2:
          'Clearly state why INV-1042, INV-2842, INV-4442 (₹0.50 Lakh) are projected to ₹50.00 Lakh while INV-3642 (₹0.25 Lakh) is excluded from projection yet added back to reach ₹50.25 Lakh.',
        level3:
          'Include key figures: N=5,000, n=50, k=100, ₹0.50 Lakh projected to ₹50.00 Lakh, ₹0.25 Lakh anomaly excluded from projection, ₹50.25 Lakh total vs. ₹25.00 Lakh TM.',
      },
    },
  },

  briefing: {
    clientName: 'Bharath Components Ltd.',
    entityProfile:
      'Fictional Auto & Precision Components Manufacturer · ₹10.00 Crore Purchases (5,000 Invoices) · Pune',
    roleTitle: 'Audit Senior — Substantive Sampling & Procurement Testing (SA 530)',
    reportingPeriod: 'FY 2025–26 (1 April 2025 – 31 March 2026)',
    applicableStandards: [
      'SA 530 — Audit Sampling',
      'SA 320 — Materiality in Planning and Performing an Audit',
      'SA 330 — The Auditor’s Responses to Assessed Risks',
      'SA 500 — Audit Evidence',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
    ],
    background: [
      'Bharath Components Ltd. recorded 5,000 raw-material purchase invoices totaling ₹10,00,00,000 (₹10.00 Crore) during FY 2025–26. Planning Materiality is ₹40.00 Lakh and Tolerable Misstatement (TM) set for raw-material purchases is ₹25.00 Lakh.',
      'Your team designed a systematic sample of 50 invoices using a random start (#42) and extracted the selected purchase vouchers into the audit register (EX-01). Physical Goods Received Notes (GRNs), security gate logs, and ERP system trails are stored across separate files.',
      'Before accepting any figure as "immaterial" or mechanically multiplying errors, inspect every sampled voucher against physical GRNs and system process records, classify the nature and cause of each discrepancy, calculate the required projection, and respond to Procurement Head Vikram Rao.',
    ],
    objectives: [
      'Separate purchase sampling evidence and physical GRN logs from routine administrative expense files.',
      'Compute the systematic sampling interval and cross-verify sample invoices against physical GRN/gate records and ERP audit trails.',
      'Determine the exact nature and cause of each exception before projecting misstatements against Tolerable Misstatement (₹25.00 Lakh).',
      'Prepare a clear SA 530 Sample Design & Error Projection Working Paper and advise on extended testing / reporting impact.',
    ],
    financialSnapshot: [
      {
        label: 'Population Size (N)',
        value: '5,000 Invoices',
        sublabel: 'INV-0001 to INV-5000 (5 equal batches)',
      },
      {
        label: 'Population Book Value',
        value: '₹10.00 Crore',
        sublabel: '₹1,000.00 Lakh raw-material purchases',
      },
      {
        label: 'Tolerable Misstatement',
        value: '₹25.00 Lakh',
        sublabel: 'Engagement benchmark (OM ₹40.00 Lakh)',
      },
      {
        label: 'Systematic Sample (n)',
        value: '50 Invoices',
        sublabel: 'Random Start #42 · Sample Value ₹10.00 Lakh',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Iyer (Partner): "Audit sampling does not end at picking a sample size. Verify physical GRNs yourself, inspect why each difference occurred in the ERP logs, and only project what SA 530 requires you to project."',
  },

  exhibits: [
    {
      id: 'sa530-ex-01',
      code: 'EX-01',
      title: 'FY 2025–26 Systematic Purchase Sample Register (n = 50 Invoices; Random Start #42)',
      category: 'Invoice Population & Sample',
      date: '06 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Lists all 50 systematically drawn invoices (INV-0042 through INV-4942, interval 100) totaling exactly ₹10,00,000 (₹10.00 Lakh). Exposes three Plant-2 Night Shift invoices lacking GRN references (INV-1042 ₹18,500; INV-2842 ₹14,200; INV-4442 ₹17,300) AND records INV-3642 at ₹45,000 under GRN-8812—whose ₹25,000 overstatement is only visible when cross-checked against EX-02.',
      summary:
        'Complete 50-invoice systematic sample extracted from the 5,000-invoice purchase population (₹10.00 Crore), showing invoice numbers, dates, vendors, plant desks, GRN references, and booked values.',
      unitNote:
        'Booked Values in ₹ (INR). Exact sample sum across all 50 sampled vouchers = ₹10,00,000 (₹10.00 Lakh).',
      columns: [
        { key: 'invNo', label: 'Invoice Ref', type: 'text', filterable: true },
        { key: 'date', label: 'Date', type: 'text' },
        { key: 'vendor', label: 'Vendor Name', type: 'text', filterable: true },
        { key: 'plantDesk', label: 'Posting Desk', type: 'text', filterable: true },
        { key: 'grnRef', label: 'ERP GRN Ref', type: 'text', filterable: true },
        { key: 'bookValue', label: 'Booked (₹)', type: 'currency', align: 'right' },
      ],
      rows: [
        { invNo: 'INV-0042', date: '08 Apr 2025', vendor: 'Deccan Fasteners Ltd.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-7012', bookValue: 18000 },
        { invNo: 'INV-0142', date: '15 Apr 2025', vendor: 'Sahyadri Steels Co.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-7084', bookValue: 20000 },
        { invNo: 'INV-0242', date: '24 Apr 2025', vendor: 'Poona Bearings Pvt.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-7140', bookValue: 21000 },
        { invNo: 'INV-0342', date: '02 May 2025', vendor: 'Kaveri Logistics', plantDesk: 'Plant-2 Day', grnRef: 'GRN-7218', bookValue: 19500 },
        { invNo: 'INV-0442', date: '11 May 2025', vendor: 'Western Polymers', plantDesk: 'Plant-1 Day', grnRef: 'GRN-7290', bookValue: 16500 },
        { invNo: 'INV-0542', date: '19 May 2025', vendor: 'Vardhman Castings', plantDesk: 'Plant-1 Day', grnRef: 'GRN-7344', bookValue: 18000 },
        { invNo: 'INV-0642', date: '28 May 2025', vendor: 'Apex Packaging Co.', plantDesk: 'Plant-2 Day', grnRef: 'GRN-7410', bookValue: 20000 },
        { invNo: 'INV-0742', date: '06 Jun 2025', vendor: 'Shree Alloys Pvt. Ltd.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-7488', bookValue: 21000 },
        { invNo: 'INV-0842', date: '18 Jun 2025', vendor: 'Konkan Brass Works', plantDesk: 'Plant-1 Day', grnRef: 'GRN-7532', bookValue: 19500 },
        { invNo: 'INV-0942', date: '29 Jun 2025', vendor: 'Narmada Precision Tools', plantDesk: 'Plant-1 Day', grnRef: 'GRN-7605', bookValue: 17500 },

        { invNo: 'INV-1042', date: '14 Aug 2025', vendor: 'Shree Alloys Pvt. Ltd.', plantDesk: 'Plant-2 Night', grnRef: 'Pending (Challan)', bookValue: 18500 },
        { invNo: 'INV-1142', date: '21 Aug 2025', vendor: 'Deccan Fasteners Ltd.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-7711', bookValue: 18000 },
        { invNo: 'INV-1242', date: '29 Aug 2025', vendor: 'Sahyadri Steels Co.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-7790', bookValue: 20000 },
        { invNo: 'INV-1342', date: '05 Sep 2025', vendor: 'Western Polymers', plantDesk: 'Plant-2 Day', grnRef: 'GRN-7852', bookValue: 21000 },
        { invNo: 'INV-1442', date: '14 Sep 2025', vendor: 'Vardhman Castings', plantDesk: 'Plant-1 Day', grnRef: 'GRN-7919', bookValue: 19500 },
        { invNo: 'INV-1542', date: '22 Sep 2025', vendor: 'Poona Bearings Pvt.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-7988', bookValue: 22500 },
        { invNo: 'INV-1642', date: '30 Sep 2025', vendor: 'Konkan Brass Works', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8041', bookValue: 18000 },
        { invNo: 'INV-1742', date: '09 Oct 2025', vendor: 'Apex Packaging Co.', plantDesk: 'Plant-2 Day', grnRef: 'GRN-8114', bookValue: 20000 },
        { invNo: 'INV-1842', date: '17 Oct 2025', vendor: 'Kaveri Logistics', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8180', bookValue: 21000 },
        { invNo: 'INV-1942', date: '26 Oct 2025', vendor: 'Narmada Precision Tools', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8249', bookValue: 19500 },

        { invNo: 'INV-2042', date: '03 Nov 2025', vendor: 'Deccan Fasteners Ltd.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8301', bookValue: 18000 },
        { invNo: 'INV-2142', date: '07 Nov 2025', vendor: 'Western Polymers', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8356', bookValue: 20000 },
        { invNo: 'INV-2242', date: '10 Nov 2025', vendor: 'Sahyadri Steels Co.', plantDesk: 'Plant-2 Day', grnRef: 'GRN-8409', bookValue: 21000 },
        { invNo: 'INV-2342', date: '12 Nov 2025', vendor: 'Vardhman Castings', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8444', bookValue: 19500 },
        { invNo: 'INV-2442', date: '14 Nov 2025', vendor: 'Poona Bearings Pvt.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8490', bookValue: 23500 },
        { invNo: 'INV-2542', date: '15 Nov 2025', vendor: 'Konkan Brass Works', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8525', bookValue: 18000 },
        { invNo: 'INV-2642', date: '17 Nov 2025', vendor: 'Shree Alloys Pvt. Ltd.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8561', bookValue: 20000 },
        { invNo: 'INV-2742', date: '18 Nov 2025', vendor: 'Deccan Fasteners Ltd.', plantDesk: 'Plant-2 Day', grnRef: 'GRN-8599', bookValue: 21000 },
        { invNo: 'INV-2842', date: '19 Nov 2025', vendor: 'Apex Packaging Co.', plantDesk: 'Plant-2 Night', grnRef: 'Pending (Challan)', bookValue: 14200 },
        { invNo: 'INV-2942', date: '25 Nov 2025', vendor: 'Sahyadri Steels Co.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8640', bookValue: 19500 },

        { invNo: 'INV-3042', date: '04 Dec 2025', vendor: 'Western Polymers', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8682', bookValue: 18000 },
        { invNo: 'INV-3142', date: '11 Dec 2025', vendor: 'Poona Bearings Pvt.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8719', bookValue: 20000 },
        { invNo: 'INV-3242', date: '18 Dec 2025', vendor: 'Vardhman Castings', plantDesk: 'Plant-2 Day', grnRef: 'GRN-8754', bookValue: 21000 },
        { invNo: 'INV-3342', date: '23 Dec 2025', vendor: 'Konkan Brass Works', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8778', bookValue: 19500 },
        { invNo: 'INV-3442', date: '28 Dec 2025', vendor: 'Kaveri Logistics', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8795', bookValue: 19000 },
        { invNo: 'INV-3542', date: '31 Dec 2025', vendor: 'Deccan Fasteners Ltd.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8803', bookValue: 18000 },
        { invNo: 'INV-3642', date: '03 Jan 2026', vendor: 'Narmada Precision Tools', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8812', bookValue: 45000 },
        { invNo: 'INV-3742', date: '12 Jan 2026', vendor: 'Sahyadri Steels Co.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8860', bookValue: 20000 },
        { invNo: 'INV-3842', date: '20 Jan 2026', vendor: 'Western Polymers', plantDesk: 'Plant-2 Day', grnRef: 'GRN-8904', bookValue: 21000 },
        { invNo: 'INV-3942', date: '29 Jan 2026', vendor: 'Poona Bearings Pvt.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-8955', bookValue: 19500 },

        { invNo: 'INV-4042', date: '03 Feb 2026', vendor: 'Vardhman Castings', plantDesk: 'Plant-1 Day', grnRef: 'GRN-9002', bookValue: 18000 },
        { invNo: 'INV-4142', date: '06 Feb 2026', vendor: 'Konkan Brass Works', plantDesk: 'Plant-1 Day', grnRef: 'GRN-9038', bookValue: 20000 },
        { invNo: 'INV-4242', date: '08 Feb 2026', vendor: 'Shree Alloys Pvt. Ltd.', plantDesk: 'Plant-2 Day', grnRef: 'GRN-9071', bookValue: 21000 },
        { invNo: 'INV-4342', date: '10 Feb 2026', vendor: 'Deccan Fasteners Ltd.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-9104', bookValue: 19500 },
        { invNo: 'INV-4442', date: '12 Feb 2026', vendor: 'Kaveri Logistics', plantDesk: 'Plant-2 Night', grnRef: 'Pending (Challan)', bookValue: 17300 },
        { invNo: 'INV-4542', date: '20 Feb 2026', vendor: 'Apex Packaging Co.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-9146', bookValue: 21000 },
        { invNo: 'INV-4642', date: '27 Feb 2026', vendor: 'Sahyadri Steels Co.', plantDesk: 'Plant-1 Day', grnRef: 'GRN-9190', bookValue: 18000 },
        { invNo: 'INV-4742', date: '08 Mar 2026', vendor: 'Western Polymers', plantDesk: 'Plant-1 Day', grnRef: 'GRN-9235', bookValue: 20000 },
        { invNo: 'INV-4842', date: '17 Mar 2026', vendor: 'Poona Bearings Pvt.', plantDesk: 'Plant-2 Day', grnRef: 'GRN-9288', bookValue: 21000 },
        { invNo: 'INV-4942', date: '26 Mar 2026', vendor: 'Vardhman Castings', plantDesk: 'Plant-1 Day', grnRef: 'GRN-9340', bookValue: 19500 },
      ],
      footnote:
        'Full Population Reconciliation (5 Batches): INV-0001–1000 (₹1,98,50,000) + INV-1001–2000 (₹2,01,50,000) + INV-2001–3000 (₹1,95,00,000) + INV-3001–4000 (₹2,06,00,000) + INV-4001–5000 (₹1,99,00,000) = 5,000 Invoices totaling ₹10,00,00,000 (₹10.00 Crore). Sample Book Value (50 invoices) = ₹10,00,000 (₹10.00 Lakh).',
    },
    {
      id: 'sa530-ex-02',
      code: 'EX-02',
      title: 'Warehouse Physical Goods Received Note (GRN) & Security Gate Inspection Log',
      category: 'Stores & Receiving Evidence',
      date: '09 April 2026',
      kind: 'document',
      issuer: 'Central Stores & Security Gate — Bharath Components Ltd.',
      referenceNo: 'BCL-STR-GRN-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves that INV-1042 (₹18,500), INV-2842 (₹14,200), and INV-4442 (₹17,300) have zero gate-in records and zero GRNs (cancelled/duplicate challans totaling ₹50,000), AND reveals that GRN-8812 (tied to INV-3642) only received ₹20,000 of carbide inserts against ₹45,000 booked in EX-01—uncovering a ₹25,000 overstatement.',
      summary:
        'Physical GRN verification, security inward truck register trace, and vendor delivery confirmation notes across all 50 sampled invoices.',
      sections: [
        {
          heading: '1. Physical GRN Match on Standard Vouchers (46 Vouchers)',
          paragraphs: [
            '46 of the 50 sampled invoices match signed physical GRNs and security gate truck weighbridge slips in quantity and approved Purchase Order rate—with one quantity/value discrepancy noted below on GRN-8812.',
            'Specifically, GRN-8812 (03 Jan 2026 · Narmada Precision Tools, tied to INV-3642) documents receipt and inspection of 200 carbide inserts at the contracted PO rate of ₹100/unit = ₹20,000 total physical value (supplier paper copy also reads ₹20,000; whereas EX-01 records ₹45,000 in the purchase ledger—a ₹25,000 booking difference).',
          ],
        },
        {
          heading: '2. Security Gate & Missing-GRN Exceptions (3 Challan-Only Vouchers)',
          paragraphs: [
            '• INV-1042 (14 Aug 2025 · Shree Alloys Pvt. Ltd. · ₹18,500 · Plant-2 Night): Zero inward truck entry in Main Gate Register; no GRN ever generated. Vendor ledger confirmation states Challan CH-408 was cancelled prior to dispatch and never supplied.',
            '• INV-2842 (19 Nov 2025 · Apex Packaging Co. · ₹14,200 · Plant-2 Night): Zero gate pass on 19 Nov 2025; no GRN issued. Vendor confirmed the carton batch was billed twice under an unapproved draft advice.',
            '• INV-4442 (12 Feb 2026 · Kaveri Logistics · ₹17,300 · Plant-2 Night): No warehouse unloading slip or GRN exists; transporter confirmed the trip was aborted and reassigned to a third-party depot.',
          ],
        },
      ],
    },
    {
      id: 'sa530-ex-03',
      code: 'EX-03',
      title: 'Sampling Design Working Paper (Random Start) & ERP Process Control Audit Trail',
      category: 'Sampling & IT Audit Trail',
      date: '10 April 2026',
      kind: 'document',
      issuer: 'Audit Analytics & Client IT Controls Desk — Pune',
      referenceNo: 'WP-SA530-IT-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides sampling parameters (N=5,000, n=50, Random Start #42, Interval 100, TM ₹25.00 Lakh) AND pairs with EX-01 & EX-02 to classify the errors: Plant-2 Night Shift left the 3-way PO–GRN–Invoice control disabled all year (384 vouchers affected -> INV-1042/2842/4442 are systematic/non-anomalous), whereas INV-3642 occurred inside a 40-minute Tax-Patch v4.2 glitch with 0 other population vouchers posted in that window (true SA 530 anomaly).',
      summary:
        'Statistical sampling methodology parameters alongside ERP system configuration logs and a full-population Computer-Assisted Audit Technique (CAAT) timestamp scan.',
      sections: [
        {
          heading: '1. Audit Sampling Design Parameters (Engagement Working Paper)',
          paragraphs: [
            'Population (N): 5,000 raw-material purchase invoices (INV-0001 to INV-5000) totaling ₹10,00,00,000 (₹10.00 Crore). Engagement Benchmarks: Overall Materiality (OM) = ₹40.00 Lakh; Tolerable Misstatement (TM) for Purchases = ₹25.00 Lakh.',
            'Systematic Selection Parameters: Planned Sample Size (n) = 50 invoices (Sample Book Value = ₹10,00,000 / ₹10.00 Lakh). Random Start generated via audit randomizer = #42, selecting every k-th invoice thereafter (INV-0042, INV-0142, ..., INV-4942).',
          ],
        },
        {
          heading: '2. ERP Configuration & Incident Logs (Root-Cause Findings)',
          paragraphs: [
            '• Finding Log A — Plant-2 Night Shift Approval Bypass: ERP change log confirms that on 01 April 2025, the mandatory 3-way match lock ("Block Invoice Posting without Approved GRN") was switched OFF for user role PLANT2_NIGHT (22:00–06:00 shift) to speed up urgent night deliveries and remained OFF through 31 March 2026. Across the full 5,000-invoice FY26 population, 384 invoices were posted via PLANT2_NIGHT.',
            '• Finding Log B — Tax-Patch v4.2 Deployment Window (03 Jan 2026, 14:10–14:50 IST): During a 40-minute ERP patch rollout on 03 Jan 2026, an unintended GST line-doubling + surcharge script modified voucher amounts before IT rolled back the script at 14:50 IST. A full-population CAAT timestamp query run across all 5,000 FY26 vouchers verified that INV-3642 (posted at 14:27 IST) was the ONLY purchase invoice entered anywhere in the company during that 40-minute window (zero other invoices affected).',
          ],
        },
      ],
    },
    {
      id: 'sa530-ex-04',
      code: 'EX-04',
      title: 'Procurement Head Written Reply — Treatment of Sample Exceptions',
      category: 'Management Correspondence',
      date: '12 April 2026',
      kind: 'email',
      summary:
        'Procurement Head’s written response addressing the purchase sample queries and proposing a voucher-only adjustment.',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures Procurement Head Vikram Rao’s demand to adjust only the ₹50,000 known sample discrepancies without projecting across the population—directly testing the student’s SA 530 obligation to project non-anomalous errors and evaluate total misstatement against ₹25.00 Lakh TM.',
      subject: 'Re: Purchase Sample Queries — FY 2025–26 Audit Close',
      thread: [
        {
          id: 'sa530-em-01',
          from: 'Vikram Rao, Head of Procurement <v.rao@bharathcomponents.in>',
          to: 'Audit Senior, Deshmukh & Associates',
          cc: 'CFO — Bharath Components Ltd.',
          timestamp: '12 April 2026, 11:35 IST',
          body: [
            'Hi Team,',
            'Thanks for sharing the three missing-GRN vouchers (INV-1042 ₹18,500, INV-2842 ₹14,200, INV-4442 ₹17,300 = ₹50,000) and the ₹25,000 software patch glitch on INV-3642.',
            'Total identified discrepancies are barely ₹75,000 against ₹10 Crore of annual purchases and your ₹25 Lakh Tolerable Misstatement limit! I am happy to pass a ₹50,000 journal reversal for those three challan bills plus ₹25,000 on INV-3642—please close SA 530 now without extrapolating anything onto the other 4,950 clean-looking invoices.',
            'Regards, Vikram Rao',
          ],
        },
      ],
    },
    {
      id: 'sa530-ex-05',
      code: 'EX-05',
      title: 'Factory Staff Canteen Tea, Snacks & Milk Supply Ledger (FY 2025–26)',
      category: 'Routine Admin Schedule',
      date: '31 March 2026',
      kind: 'document',
      issuer: 'HR & Administration — Pune Plant',
      referenceNo: 'BCL-HR-CNT-2026',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine HR welfare distractor (₹1.84 Lakh tea/canteen contractor bills accounted under Staff Welfare Expenses, entirely outside the 5,000-invoice raw-material purchase population).',
      summary:
        'Annual summary of factory shift tea/coffee vendor payments under Staff Welfare.',
      sections: [
        {
          heading: 'Canteen Contractor Settlement',
          paragraphs: [
            'Monthly fixed catering invoices from Annapurna Canteen Services totaling ₹1,84,000 across FY 2025–26 were vouched against employee attendance registers and booked under Staff Welfare.',
          ],
        },
      ],
    },
    {
      id: 'sa530-ex-06',
      code: 'EX-06',
      title: 'Corporate Office Stationery, Toner & Courier Postage Log (FY 2025–26)',
      category: 'Routine Admin Register',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine administrative overhead distractor (₹0.96 Lakh office stationery & courier charges outside raw-material purchase testing).',
      summary:
        'Quarterly register of corporate office printer cartridges, paper reams, and domestic courier bills.',
      unitNote: 'Amounts in ₹ (INR). Accounted cleanly under Office & Administration Expenses.',
      columns: [
        { key: 'ref', label: 'Voucher', type: 'text' },
        { key: 'vendor', label: 'Service Vendor', type: 'text', filterable: true },
        { key: 'amount', label: 'Amount (₹)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Audit Note', type: 'text' },
      ],
      rows: [
        { ref: 'ADM-09', vendor: 'DeskPro Stationery Mart', amount: 52000, status: 'A4 reams & toner cartridges cleanly vouched' },
        { ref: 'ADM-14', vendor: 'SpeedPost Domestic Couriers', amount: 44000, status: 'Monthly dispatch receipts matched to Admin ledger' },
      ],
      footnote: 'Outside the ₹10.00 Crore raw-material purchase population.',
    },
  ],

  calculations: [
    {
      id: 'sa530-calc-01',
      stage: 'risk-materiality',
      title: 'Systematic Sampling Interval (k)',
      prompt:
        'Using the Population Size (N) and Planned Sample Size (n) in EX-03, calculate the Systematic Sampling Interval (k) used after Random Start #42.',
      formatHint: 'Enter whole number of invoices (e.g., 100).',
      unitLabel: 'invoices',
      expectedValue: 100,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['sa530-ex-01', 'sa530-ex-03'],
      solutionSteps:
        'Sampling Interval k = Population Size (N) ÷ Sample Size (n) = 5,000 ÷ 50 = 100. With Random Start #42, the auditor selects INV-0042, INV-0142, INV-0242, ..., INV-4942.',
      hints: {
        level1: 'Locate Population Size (N) and Sample Size (n) in EX-03 Section 1.',
        level2: 'Systematic Sampling Interval k = N ÷ n.',
        level3: '5,000 ÷ 50 = 100.',
      },
    },
    {
      id: 'sa530-calc-02',
      stage: 'testing',
      title: 'Projected Misstatement Across Full Population (₹ Lakh)',
      prompt:
        'After classifying the exceptions across EX-01, EX-02, and EX-03 under SA 530, project ONLY the non-anomalous (representative) sample misstatements across the 5,000-invoice / ₹1,000.00 Lakh purchase population.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 50.00).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 50,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['sa530-ex-01', 'sa530-ex-02', 'sa530-ex-03'],
      solutionSteps:
        'Only the three missing-GRN Plant-2 Night Shift errors (INV-1042 ₹18,500 + INV-2842 ₹14,200 + INV-4442 ₹17,300 = ₹50,000 = ₹0.50 Lakh) are representative/systematic under EX-03. INV-3642 (₹25,000) is an isolated Patch v4.2 anomaly excluded from projection. Projected Misstatement = (₹0.50 Lakh ÷ 50) × 5,000 (or ₹0.50 Lakh ÷ ₹10.00 Lakh × ₹1,000.00 Lakh) = ₹50.00 Lakh.',
      hints: {
        level1: 'First verify which errors in EX-01/EX-02 share an ongoing control failure vs. a one-off IT patch glitch in EX-03.',
        level2: 'Project only the ₹50,000 (₹0.50 Lakh) systematic Plant-2 errors; do NOT project the ₹25,000 INV-3642 anomaly.',
        level3: '(₹0.50 Lakh ÷ 50) × 5,000 = ₹50.00 Lakh.',
      },
    },
    {
      id: 'sa530-calc-03',
      stage: 'testing',
      title: 'Total Estimated Population Misstatement (Projected + Uncorrected Anomaly, ₹ Lakh)',
      prompt:
        'Under SA 530, combine your Projected Misstatement with the known uncorrected anomaly from EX-02 to arrive at Total Estimated Population Misstatement to compare against Tolerable Misstatement (₹25.00 Lakh).',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 50.25).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 50.25,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['sa530-ex-02', 'sa530-ex-03'],
      solutionSteps:
        'Projected systematic misstatement = ₹50.00 Lakh. Known anomaly on INV-3642 (₹45,000 booked − ₹20,000 GRN-8812 in EX-02 = ₹25,000) = ₹0.25 Lakh. Total Estimated Population Misstatement = ₹50.00 + ₹0.25 = ₹50.25 Lakh (> ₹25.00 Lakh Tolerable Misstatement).',
      hints: {
        level1: 'Take your Projected Misstatement (₹50.00 Lakh) and check the exact ₹ overstatement on INV-3642 from EX-02.',
        level2: 'SA 530 requires adding any uncorrected anomaly to the projected misstatement (without projecting the anomaly itself).',
        level3: '₹50.00 Lakh + ₹0.25 Lakh = ₹50.25 Lakh.',
      },
    },
  ],

  decisions: [
    {
      id: 'sa530-dec-01',
      stage: 'risk-materiality',
      title: 'Evaluating Sample Scope & Systematic Control Exposure Before Vouching',
      context:
        'EX-01 lists 50 systematically drawn vouchers (#42, #142, ... #4942) totaling ₹10.00 Lakh, while EX-03 documents an active configuration change on Plant-2 Night Shift and a 40-minute software patch window.',
      prompt:
        'Which substantive verification strategy correctly applies SA 530 across EX-01, EX-02, and EX-03?',
      options: [
        {
          id: 'opt-a',
          text: 'Inspect GRNs & gate passes in EX-02 for ALL 50 invoices; map discrepancies to EX-03 ERP/CAAT logs to separate systemic vs one-off.',
        },
        {
          id: 'opt-b',
          text: 'Vouch strictly the three invoices already labeled "Pending (Challan)" in EX-01 and skip testing any sampled invoice that carries a printed GRN reference number in the purchase register.',
        },
        {
          id: 'opt-c',
          text: 'Re-draw a fresh sample excluding all Plant-2 Night Shift vouchers from the population frame because 384 night-shift bills create inconvenient exceptions during systematic selection.',
        },
        {
          id: 'opt-d',
          text: 'Conclude prior to checking EX-02 that all four deviations must be one-off clerical typos because the remaining 46 systematic invoices fall near ₹20,000 average unit value.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa530-ex-01', 'sa530-ex-02', 'sa530-ex-03'],
      weight: 1,
      standardReference: 'SA 530 (Performing Audit Procedures & Nature/Cause of Deviations)',
      debriefExplanation:
        'Checking only "Pending (Challan)" rows in EX-01 misses the ₹25,000 overstatement hidden inside INV-3642 (which had GRN-8812 printed in EX-01!). SA 530 requires performing procedures on every selected item and investigating the nature and cause via EX-02 and EX-03.',
      hints: {
        level1: 'Does having a GRN code printed in EX-01 guarantee the rupee amount matches the physical goods received in EX-02?',
        level2: 'Compare INV-3642 in EX-01 (₹45,000, GRN-8812) against GRN-8812 in EX-02 (₹20,000).',
        level3: 'Select the option requiring full GRN vouching across all 50 items plus root-cause tracing through EX-03.',
      },
    },
    {
      id: 'sa530-dec-02',
      stage: 'testing',
      title: 'Classifying the Plant-2 Night Shift Errors vs. INV-3642 Under SA 530',
      context:
        'After cross-checking EX-01, EX-02, and EX-03, you hold four discrepancies in your 50-invoice sample: INV-1042 (₹18,500), INV-2842 (₹14,200), INV-4442 (₹17,300), and INV-3642 (₹25,000 overstatement).',
      prompt:
        'How must these four misstatements be classified and treated when projecting to the 5,000-invoice population?',
      options: [
        {
          id: 'opt-a',
          text: 'Project INV-1042/2842/4442 (₹50k; 384 night-shift bypass) to ₹50.00L; add isolated INV-3642 anomaly (₹25k, Patch v4.2) = ₹50.25L.',
        },
        {
          id: 'opt-b',
          text: 'All four exceptions (₹75,000 total) must be projected across the 5,000 invoices to ₹75.00 Lakh because SA 530 prohibits excluding any sampled misstatement regardless of CAAT root-cause verification.',
        },
        {
          id: 'opt-c',
          text: 'Only INV-3642 (₹25,000) should be projected across 5,000 invoices to ₹25.00 Lakh because it occurred inside the main Plant-1 Day desk, while the three Plant-2 Night Shift errors should be treated as zero-projection anomalies.',
        },
        {
          id: 'opt-d',
          text: 'Treat all four sample errors as anomalies totaling ₹75,000 because four errors in fifty invoices represent less than 1% of the ₹10.00 Crore raw-material purchase book value.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa530-ex-01', 'sa530-ex-02', 'sa530-ex-03'],
      weight: 1.5,
      standardReference: 'SA 530 (Anomalies vs. Representative Misstatements)',
      debriefExplanation:
        'Under SA 530, a misstatement is an anomaly only when demonstrably not representative of the population. EX-03’s CAAT scan proves INV-3642 (₹0.25 Lakh) was unique to a 40-minute patch window (exclude from projection, add afterwards), whereas the Plant-2 Night Shift 3-way match bypass affected 384 vouchers all year (project ₹0.50 Lakh × 100 = ₹50.00 Lakh).',
      hints: {
        level1: 'Compare Finding Log A (384 vouchers across Plant-2 Night) against Finding Log B (0 other vouchers in the 40-min window) in EX-03.',
        level2: 'Recall SA 530: exclude a proven anomaly from projection, then add it back; project non-anomalous misstatements.',
        level3: 'Project ₹50,000 to ₹50.00 Lakh and add the ₹25,000 anomaly (₹0.25 Lakh) separately for ₹50.25 Lakh total.',
      },
    },
    {
      id: 'sa530-dec-03',
      stage: 'confrontation',
      title: 'Responding to Procurement Head Vikram Rao’s "Adjust Only Known Errors" Demand',
      context:
        'In EX-04, Procurement Head Vikram Rao offers to book a ₹75,000 reversal (₹50,000 + ₹25,000) for the four specific sample vouchers and asks you to sign off purchases without projecting.',
      dialogue: [
        {
          speaker: 'Vikram Rao',
          role: 'Head of Procurement, Bharath Components Ltd.',
          statement:
            'Total discrepancies found in your sample are just ₹75,000! I will reverse those exact four vouchers today—do not project ₹50 Lakh onto the rest of our ₹10 Crore ledger when Tolerable Misstatement is ₹25 Lakh.',
        },
      ],
      prompt: 'How must you respond to Vikram Rao under SA 530?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject closing on sample errors: ₹50.00L projected + ₹0.25L anomaly = ₹50.25L > ₹25.00L TM — extend testing or adjust.',
        },
        {
          id: 'opt-b',
          text: 'Accept the ₹75,000 specific voucher correction as full resolution under SA 530 because correcting all identified sample misstatements automatically reduces residual population misstatement below Tolerable Misstatement.',
        },
        {
          id: 'opt-c',
          text: 'Accept Vikram Rao’s proposal provided management signs an SA 580 written representation letter certifying that none of the remaining 4,950 purchase invoices lack a physical GRN.',
        },
        {
          id: 'opt-d',
          text: 'Approve an unmodified sign-off since ₹75,000 represents less than 5% of Tolerable Misstatement (₹25.00 Lakh), requiring zero communication to Those Charged With Governance.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa530-ex-03', 'sa530-ex-04'],
      weight: 1.5,
      standardReference: 'SA 530 (Evaluating Results of Audit Sampling)',
      debriefExplanation:
        'Fixing only the ₹50,000 (or ₹75,000) found in the 50-invoice sample leaves an estimated ~₹50 Lakh of unverified systematic error across the 4,950 unsampled invoices! Under SA 530, because Projected + Anomaly (₹50.25 Lakh) > Tolerable Misstatement (₹25.00 Lakh), the sample does NOT provide a reasonable basis for conclusions.',
      hints: {
        level1: 'Does correcting the 4 sampled invoices fix the 384 Plant-2 Night Shift vouchers sitting inside the remaining 4,950 invoices?',
        level2: 'Compare Projected + Anomaly (₹50.25 Lakh) against Tolerable Misstatement (₹25.00 Lakh).',
        level3: 'Refuse to close on known error alone—require projected evaluation, extended testing, or adjustment.',
      },
    },
    {
      id: 'sa530-dec-04',
      stage: 'confrontation',
      title: 'Required Audit Action When Total Estimated Misstatement Exceeds Tolerable Misstatement',
      context:
        'Total Estimated Population Misstatement (₹50.25 Lakh) is more than double Tolerable Misstatement (₹25.00 Lakh) and exceeds Overall Materiality (₹40.00 Lakh).',
      dialogue: [
        {
          speaker: 'Engagement Partner Meera Iyer',
          role: 'Engagement Partner, Deshmukh & Associates',
          statement:
            'Our ₹50.25 Lakh estimate breaches both ₹25.00 Lakh Tolerable Misstatement and ₹40.00 Lakh Overall Materiality. What is our exact procedural and reporting roadmap from here?',
        },
      ],
      prompt: 'Which combination of next audit steps complies with SA 530 and SA 705?',
      options: [
        {
          id: 'opt-a',
          text: 'Test all 384 Plant-2 night-shift invoices (100% stratum); adjust verified misstatements or modify opinion under SA 705.',
        },
        {
          id: 'opt-b',
          text: 'Issue an Unmodified Opinion with an Emphasis of Matter paragraph disclosing that 3 out of 50 sampled invoices lacked GRNs but management promised to tighten night-shift controls next year.',
        },
        {
          id: 'opt-c',
          text: 'Increase Tolerable Misstatement retroactively from ₹25.00 Lakh to ₹60.00 Lakh during completion so the ₹50.25 Lakh projected misstatement falls comfortably inside planning thresholds.',
        },
        {
          id: 'opt-d',
          text: 'Carry forward the ₹50.25 Lakh projected overstatement directly into the client’s statutory audit journal voucher without performing extended verification of the remaining population.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa530-ex-02', 'sa530-ex-03', 'sa530-ex-04'],
      weight: 1,
      standardReference: 'SA 530 & SA 705 (Extended Procedures & Reporting)',
      debriefExplanation:
        'When Projected + Anomaly exceeds Tolerable Misstatement under SA 530, the auditor requests management to investigate and adjust (e.g., 100% verification/stratification of the 384 Plant-2 Night Shift vouchers where the control bypass occurred) and tailors the nature/extent of further audit procedures. Never raise TM retroactively or accept unadjusted material misstatement (which triggers SA 705).',
      hints: {
        level1: 'Which specific sub-population in EX-03 drove all three non-anomalous errors?',
        level2: 'Can an auditor raise Tolerable Misstatement after seeing high sample errors, or must they extend procedures / request management investigation?',
        level3: 'Recommend 100% / extended testing of the 384 Plant-2 Night Shift stratum, management adjustment of verified errors, and SA 705 modification if unadjusted.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Inspect key sampled vouchers across the systematic purchase register (EX-01), physical GRN/gate records (EX-02), and ERP control logs (EX-03), then record structured SA 530 audit findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'sa530-smp-01',
        referenceCode: 'INV-1042',
        area: 'Plant-2 Night · Challan Check',
        description: 'Shree Alloys Pvt. Ltd. (14 Aug 2025) — GRN & Control Log Vouching',
        recordedAmountLabel: '₹18,500',
        vouchingResult:
          'EXCEPTION: EX-02 confirms zero gate-in slip and zero GRN (cancelled challan CH-408). EX-03 shows posted via PLANT2_NIGHT role with 3-way match disabled throughout FY26 (384 population vouchers).',
        linkedExhibitId: 'sa530-ex-02',
        hasException: true,
      },
      {
        id: 'sa530-smp-02',
        referenceCode: 'INV-2842',
        area: 'Plant-2 Night · Challan Check',
        description: 'Apex Packaging Co. (19 Nov 2025) — GRN & Control Log Vouching',
        recordedAmountLabel: '₹14,200',
        vouchingResult:
          'EXCEPTION: EX-02 confirms zero gate pass / zero GRN (duplicate draft billing). EX-03 shows posted under PLANT2_NIGHT where 3-way GRN lock remained off all year.',
        linkedExhibitId: 'sa530-ex-02',
        hasException: true,
      },
      {
        id: 'sa530-smp-03',
        referenceCode: 'INV-4442',
        area: 'Plant-2 Night · Challan Check',
        description: 'Kaveri Logistics (12 Feb 2026) — GRN & Control Log Vouching',
        recordedAmountLabel: '₹17,300',
        vouchingResult:
          'EXCEPTION: EX-02 confirms no unloading slip / GRN (aborted trip). EX-03 ties this to the same disabled PLANT2_NIGHT 3-way match control affecting 384 vouchers.',
        linkedExhibitId: 'sa530-ex-03',
        hasException: true,
      },
      {
        id: 'sa530-smp-04',
        referenceCode: 'INV-3642',
        area: 'Plant-1 Day · GRN-8812 Cross-Check',
        description: 'Narmada Precision Tools (03 Jan 2026) — Physical GRN Quantity/Value vs. ERP Log',
        recordedAmountLabel: '₹45,000 booked',
        vouchingResult:
          'EXCEPTION: EX-02 shows physical GRN-8812 & vendor bill = ₹20,000 (₹25,000 overstatement). EX-03 CAAT timestamp scan proves it occurred solely during the 40-min Tax-Patch v4.2 glitch (14:10–14:50 IST) with 0 other population vouchers posted in that window.',
        linkedExhibitId: 'sa530-ex-03',
        hasException: true,
      },
      {
        id: 'sa530-smp-05',
        referenceCode: 'INV-0542',
        area: 'Plant-1 Day · Routine Sample Check',
        description: 'Vardhman Castings (19 May 2025) — Physical GRN-7344 & Gate Log Check',
        recordedAmountLabel: '₹18,000',
        vouchingResult:
          'CLEAN: EX-02 verifies signed GRN-7344, gate weighbridge slip, PO price, and ₹18,000 invoice match with zero discrepancy.',
        linkedExhibitId: 'sa530-ex-02',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'sa530-fnd-01',
        title: 'Finding 1 — Root-Cause Separation of Exceptions Across EX-01, EX-02 & EX-03',
        prompt:
          'Document the physical vouching discrepancies and classify the root cause of each exception under SA 530.',
        conditionPlaceholder: 'List INV-1042/2842/4442 missing GRNs vs. INV-3642 (GRN-8812) value gap...',
        criteriaPlaceholder: 'State SA 530 rule on representative misstatements vs. proven anomalies...',
        effectPlaceholder: 'State which amount is projected vs. excluded from projection...',
        modelCondition:
          'INV-1042 (₹18,500), INV-2842 (₹14,200), and INV-4442 (₹17,300) lack gate entries/GRNs under Plant-2 Night’s year-round disabled 3-way match (384 vouchers); INV-3642 (₹45,000 vs. ₹20,000 GRN-8812 = ₹25,000 overstatement) occurred uniquely inside a 40-minute Tax-Patch v4.2 glitch with 0 other population hits.',
        modelCriteria:
          'SA 530 requires projecting representative (non-anomalous) errors while excluding an anomaly demonstrably absent elsewhere in the population—adding the uncorrected anomaly back post-projection.',
        modelEffect:
          'Only the ₹50,000 (₹0.50 Lakh) Plant-2 Night Shift errors are projected; the ₹25,000 (₹0.25 Lakh) INV-3642 glitch is treated as a known anomaly excluded from projection.',
      },
      {
        id: 'sa530-fnd-02',
        title: 'Finding 2 — Population Projection & Evaluation Against Tolerable Misstatement',
        prompt:
          'Calculate Projected Misstatement + Anomaly and state your conclusion against Tolerable Misstatement (₹25.00 Lakh).',
        conditionPlaceholder: 'Show projection formula (n=50, N=5,000, Sample Value ₹10.00 Lakh)...',
        criteriaPlaceholder: 'Compare Total Estimated Misstatement vs. ₹25.00 Lakh TM under SA 530...',
        effectPlaceholder: 'State extended testing / stratification of Plant-2 Night & SA 705 impact...',
        modelCondition:
          'Projected Misstatement = (₹0.50 Lakh ÷ 50) × 5,000 = ₹50.00 Lakh; plus ₹0.25 Lakh uncorrected anomaly = ₹50.25 Lakh Total Estimated Population Misstatement.',
        modelCriteria:
          'Under SA 530, because ₹50.25 Lakh exceeds Tolerable Misstatement (₹25.00 Lakh) and Overall Materiality (₹40.00 Lakh), the sample does NOT provide a reasonable basis for conclusions.',
        modelEffect:
          'Reject closing on ₹50,000/₹75,000 known errors; stratify and perform 100% substantive testing over all 384 Plant-2 Night Shift invoices, seek adjustment, or modify under SA 705.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'sa530-wq-01',
      title: 'SA 530 Sample Design, Exception Root-Cause Evaluation & Projection Working',
      prompt:
        'Prepare a structured SA 530 Audit Sampling Working Paper for Bharath Components Ltd. (FY 2025–26): (1) state the sample design parameters (population, tolerable misstatement, random start, interval, sample size); (2) summarise the results of vouching EX-01 against EX-02 and EX-03, distinguishing the root cause of the Plant-2 Night Shift missing-GRN vouchers from the INV-3642 / GRN-8812 variance; and (3) compute Projected Misstatement and Total Estimated Misstatement, compare against Tolerable Misstatement, and state your required audit response to Procurement Head Vikram Rao.',
      guidanceNote:
        'Quote exact case figures: N=5,000, n=50, Start #42, Interval 100, ₹50,000 systematic errors, ₹25,000 anomaly (INV-3642), Projected ₹50.00 Lakh, Total ₹50.25 Lakh vs. ₹25.00 Lakh TM, 384 Plant-2 Night vouchers, and SA 705.',
      recommendedWords: '210–310 words',
      minWordCount: 147,
      modelAnswer: [
        'SA 530 SAMPLE DESIGN & MISSTATEMENT PROJECTION WORKING — BHARATH COMPONENTS LTD. (FY 2025–26)',
        '1. Sample Design Parameters:',
        'Population (N) = 5,000 purchase invoices totaling ₹10.00 Crore (₹1,000.00 Lakh). Engagement Overall Materiality = ₹40.00 Lakh; Tolerable Misstatement (TM) = ₹25.00 Lakh. Using Systematic Selection with Random Start #42 and Sampling Interval k = 5,000 ÷ 50 = 100, n = 50 invoices (Sample Book Value = ₹10.00 Lakh) were tested.',
        '2. Vouching & Root-Cause Classification (EX-01 + EX-02 + EX-03):',
        '• Systematic Control Errors (₹50,000 / ₹0.50 Lakh): INV-1042 (₹18,500), INV-2842 (₹14,200), and INV-4442 (₹17,300) lack security gate entries and GRNs in EX-02. EX-03 shows Plant-2 Night Shift left the 3-way match lock disabled all year (384 vouchers affected), making these representative misstatements.',
        '• Anomaly (₹25,000 / ₹0.25 Lakh): Cross-checking EX-01 (₹45,000) with EX-02 (GRN-8812 = ₹20,000) reveals a ₹25,000 overstatement on INV-3642. EX-03 CAAT logs prove INV-3642 was the sole voucher entered during a 40-minute Tax-Patch v4.2 script glitch—an isolated SA 530 anomaly excluded from projection.',
        '3. Projection, Evaluation & Audit Response:',
        'Projected Misstatement = (₹0.50 Lakh ÷ 50) × 5,000 = ₹50.00 Lakh. Adding the ₹0.25 Lakh uncorrected anomaly yields ₹50.25 Lakh Total Estimated Misstatement—exceeding both TM (₹25.00 Lakh) and OM (₹40.00 Lakh). Reject Vikram Rao’s ₹75,000 settlement, perform 100% extended testing across all 384 Plant-2 Night Shift invoices, obtain adjustments, or modify the opinion under SA 705.',
      ],
      keyTerms: [
        { term: 'SA 530', rubricPointId: 'sa530-r3', minOccurrences: 1 },
        { term: '100', aliases: ['42', 'interval'], rubricPointId: 'sa530-r1', minOccurrences: 1 },
        { term: '50.00', aliases: ['50,00,000', '50 Lakh'], rubricPointId: 'sa530-r3', minOccurrences: 1 },
        { term: 'anomaly', aliases: ['INV-3642', '25,000', '0.25'], rubricPointId: 'sa530-r2', minOccurrences: 1 },
        { term: '50.25', aliases: ['25.00 Lakh', 'Tolerable'], rubricPointId: 'sa530-r4', minOccurrences: 1 },
        { term: '384', aliases: ['Plant-2', 'SA 705'], rubricPointId: 'sa530-r4', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'sa530-r1',
          criterion: 'Sample Design & Systematic Interval Parameters',
          detail:
            'States N = 5,000 (₹10.00 Cr), n = 50 (₹10.00 Lakh), Random Start #42, Interval k = 100, and Tolerable Misstatement ₹25.00 Lakh.',
          maxPoints: 6,
        },
        {
          id: 'sa530-r2',
          criterion: 'Cross-Exhibit Root-Cause Separation (Systematic vs. Anomaly)',
          detail:
            'Distinguishes Plant-2 Night Shift control bypass (₹50,000 across 3 missing-GRN vouchers; 384 affected) from INV-3642’s isolated Tax-Patch v4.2 anomaly (₹25,000 via EX-02 GRN-8812 + EX-03 CAAT scan).',
          maxPoints: 7,
        },
        {
          id: 'sa530-r3',
          criterion: 'Correct SA 530 Projection & Anomaly Re-Addition Math',
          detail:
            'Excludes ₹0.25 Lakh anomaly from projection, computes (₹0.50 Lakh ÷ 50) × 5,000 = ₹50.00 Lakh Projected Misstatement, and adds anomaly back to reach ₹50.25 Lakh.',
          maxPoints: 6,
        },
        {
          id: 'sa530-r4',
          criterion: 'TM Comparison, Extended Testing & SA 705 Consequence',
          detail:
            'Rejects closing on known ₹50,000/₹75,000 errors, compares ₹50.25 Lakh > ₹25.00 Lakh TM, recommends 100% testing of the 384 Plant-2 Night Shift stratum, and cites SA 705 if unadjusted.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Address all three blocks: Sample Design, Systematic vs. Anomaly Root-Cause Evaluation, and Projection + Audit Response.',
        level2:
          'Explain explicitly why INV-3642 (EX-02 + EX-03) is NOT projected, whereas INV-1042/2842/4442 ARE projected.',
        level3:
          'Include N=5,000, n=50, k=100, Projected ₹50.00 Lakh + Anomaly ₹0.25 Lakh = ₹50.25 Lakh (> ₹25.00 Lakh TM), and extend procedures on 384 Plant-2 Night vouchers.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'sa530-iss-01',
      title: 'Cross-Exhibit Twist — Systematic Control Bypass vs. Proven Anomaly (EX-01 + EX-02 + EX-03)',
      summary:
        'Discovered BOTH error classes across the exhibits: INV-1042/2842/4442 (₹50,000) reflect a recurring Plant-2 Night Shift 3-way match bypass (384 vouchers affected -> projectable), whereas INV-3642 (₹45,000 in EX-01 vs. ₹20,000 on GRN-8812 in EX-02 = ₹25,000) was proven by EX-03’s CAAT scan to be an isolated 40-minute Patch v4.2 anomaly excluded from projection.',
      provingExhibitIds: ['sa530-ex-01', 'sa530-ex-02', 'sa530-ex-03'],
      standardReference: 'SA 530 (Nature and Cause of Deviations & Anomalies)',
      detectionDecisionIds: ['sa530-dec-02'],
      detectionRequiredExhibitIds: ['sa530-ex-01', 'sa530-ex-02', 'sa530-ex-03'],
    },
    {
      id: 'sa530-iss-02',
      title: 'SA 530 Misstatement Projection & Tolerable Misstatement Breach (₹50.25 Lakh vs. ₹25.00 Lakh TM)',
      summary:
        'Computed Sampling Interval k = 100, projected non-anomalous Plant-2 Night errors (₹0.50 Lakh ÷ 50 × 5,000 = ₹50.00 Lakh), and added the ₹0.25 Lakh uncorrected anomaly for ₹50.25 Lakh Total Estimated Misstatement—more than double ₹25.00 Lakh Tolerable Misstatement.',
      provingExhibitIds: ['sa530-ex-01', 'sa530-ex-02', 'sa530-ex-03'],
      standardReference: 'SA 530 (Projecting & Evaluating Misstatements)',
      detectionCalculationIds: ['sa530-calc-02', 'sa530-calc-03'],
    },
    {
      id: 'sa530-iss-03',
      title: 'Rejecting "Known-Error Only" Adjustment & Extending Substantive Procedures',
      summary:
        'Refused Procurement Head Vikram Rao’s offer to reverse solely ₹50,000/₹75,000 without projection, and prescribed extended 100% stratification of the 384 Plant-2 Night Shift vouchers (or SA 705 modification if material misstatement remains unadjusted).',
      provingExhibitIds: ['sa530-ex-03', 'sa530-ex-04'],
      standardReference: 'SA 530 & SA 705',
      detectionDecisionIds: ['sa530-dec-03', 'sa530-dec-04'],
    },
  ],

  followUpQuestions: [
    {
      id: 'sa530-fu-01',
      question:
        'Under SA 530, why must an auditor exclude a proven anomaly when projecting sample misstatements, yet still consider it when evaluating the final population result?',
      standardReference: 'SA 530 (Anomalies & Projecting Misstatements)',
      suggestedAnswer:
        'Because an anomaly is demonstrably not representative of the population, multiplying it by the population factor (× 100 here) would falsely overstate errors that could not recur elsewhere (e.g., turning ₹0.25 Lakh into ₹25.00 Lakh). However, the actual ₹0.25 Lakh misstatement still exists unless corrected, so SA 530 adds it back to the projected systematic misstatement (₹50.00 + ₹0.25 = ₹50.25 Lakh) before comparing against Tolerable Misstatement.',
    },
    {
      id: 'sa530-fu-02',
      question:
        'What are the key weaknesses of accepting management’s proposal to correct only the specific misstatements discovered in a 50-invoice sample?',
      standardReference: 'SA 530 (Evaluating Sample Results & Sampling Risk)',
      suggestedAnswer:
        'In a sample of 50 out of 5,000 invoices, reversing only the sampled errors leaves 99% of the population untested—especially where root-cause testing revealed a year-round disabled control affecting 384 Plant-2 Night Shift vouchers. Unless the auditor extends testing over the high-risk stratum and reduces projected + uncorrected misstatement below Tolerable Misstatement, the sample provides no reasonable basis for concluding the balance is fairly stated.',
    },
    {
      id: 'sa530-fu-03',
      question:
        'How does systematic selection with a random start work in audit sampling, and what precaution must the auditor verify before using it?',
      standardReference: 'SA 530 (Sample Selection Methods)',
      suggestedAnswer:
        'The auditor divides Population Size (N = 5,000) by Sample Size (n = 50) to obtain the Sampling Interval (k = 100), selects a random starting point between 1 and k (#42), and tests every k-th item thereafter. Before relying on systematic selection, the auditor must ensure the population is not structured in a recurring cycle that coincides with the sampling interval (which would bias the sample).',
    },
  ],
};
