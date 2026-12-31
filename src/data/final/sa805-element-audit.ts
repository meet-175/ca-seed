import type { FinalCaseDefinition } from './types';

export const SA805_ELEMENT_AUDIT_CASE: FinalCaseDefinition = {
  id: 'sa805-element-audit',
  clientId: 'ca-final-sa805',
  caseCode: 'FIN-SA805-EA',
  title: 'SA 805 — The Element Audit',
  subtitle:
    'Single-Element Scope Boundaries, Element Materiality Calibration, Cross-Exhibit Cutoff Testing & Double-Entry Interdependency',
  auditType:
    'SA 805 — Special Considerations — Audits of Single Financial Statements and Specific Elements, Accounts or Items of a Financial Statement',
  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 6,
    'risk-materiality': 2,
    testing: 3,
    confrontation: 3,
    'written-report': 6,
    debrief: 3,
  },

  briefing: {
    clientName: 'Vindhya Tech Ltd.',
    entityProfile:
      'Industrial Automation & Precision Components Manufacturer · ₹4.20 Cr Purchases & OpEx · ₹10,00,000 Reported Schedule of Trade Payables · Pune',
    roleTitle: 'Engagement Manager (Transaction Assurance & Special Engagements Desk)',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'SA 805 (¶6 Entity Risk Assessment & Scope, ¶10 Element Materiality, ¶12 Opinion Wording & Interdependency, ¶A14)',
      'SA 315 (Identifying and Assessing Risks of Material Misstatement — Entity-Wide Context)',
      'SA 320 (Materiality in Planning and Performing an Audit)',
      'SA 450 (Evaluation of Misstatements — Prohibition on Gross Netting)',
      'SA 700 / SA 705 (Forming an Opinion & Modifications on Specific Elements)',
    ],
    background: [
      'Deccan Growth Partners (a Private Equity fund) has signed an exclusivity term sheet to acquire a controlling stake in Vindhya Tech Ltd. Rather than commissioning a second full statutory audit, the buyer engaged your firm under SA 805 specifically to audit two targets: the Schedule of Trade Payables (specific element) as at 31 March 2026 and the Statement of Profit and Loss (single financial statement) for FY 2025–26.',
      'Vindhya Tech’s management compiled a Schedule of Trade Payables totaling ₹10,00,000 alongside Statement of Profit and Loss Purchases & Operating Expenses of ₹4.20 Crore (vendor settlements during the year totaled ₹4.10 Crore). At the entity-wide level, overall financial statement materiality had previously been set at ₹1.00 Crore.',
      'Your audit workpaper room contains the FY 2025–26 Schedule of Trade Payables (EX-01), Warehouse Goods Received Note & Service Completion Register (EX-02), Independent External Supplier Statements (EX-03), the April 2026 Subsequent Bank Disbursements Register (EX-04), the PE Engagement Terms & Draft Report (EX-05), CFO Ananya Rao’s emails (EX-06), plus two routine administrative logs.',
      'Reconcile every vendor balance across the exhibits, calibrate Element Materiality without relying on the ₹1.00 Crore entity threshold, verify double-entry linkages between Trade Payables and P&L, withstand management and deal-team pushback, and draft an authoritative SA 805 Independent Auditor’s Report.',
    ],
    objectives: [
      'Enforce SA 805 ¶6 scope boundaries by performing entity-wide SA 315 risk assessment and tracing P&L purchases and subsequent cash disbursements into Trade Payables.',
      'Recalibrate materiality under SA 805 ¶10 from entity-wide ₹1.00 Crore down to a 5% Element Materiality of ₹50,000 on the ₹10,00,000 Schedule of Trade Payables.',
      'Cross-verify all payables balances against warehouse receiving records (EX-02), external supplier statements (EX-03), and post-year-end bank disbursements (EX-04) to quantify gross and net adjustments.',
      'Enforce SA 805 ¶12 Opinion precision (“Schedule of Trade Payables” and “Statement of Profit and Loss”) and require dual-entry adjustments across both statements rather than single-sided Balance Sheet patches.',
    ],
    financialSnapshot: [
      {
        label: 'Reported Trade Payables',
        value: '₹10,00,000',
        sublabel: 'Specific Element (5 Vendors in EX-01)',
      },
      {
        label: 'P&L Purchases & OpEx',
        value: '₹4.20 Crore',
        sublabel: 'In-Scope Single Statement',
      },
      {
        label: 'Entity Overall Materiality',
        value: '₹1.00 Crore',
        sublabel: '10× Larger Than Target Element',
      },
      {
        label: 'Intended Report User',
        value: 'PE Buyer & Board',
        sublabel: 'Deccan Growth Partners Due Diligence',
      },
    ],
    partnerMemo:
      'Engagement Partner: "An SA 805 engagement is a precision instrument, not a shortcut. Never audit a Balance Sheet line in isolation, never bring an entity-wide ₹1 Crore materiality hammer to a ₹10 Lakh payable schedule, and trace every supplier record end-to-end across deliveries, confirmations, and April bank clearings before signing off."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Schedule of Trade Payables & P&L Expense Linkage (As at 31 March 2026)',
      category: 'Element Schedule',
      date: '04 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reports total Trade Payables of ₹10,00,000 across 5 suppliers, including bogus ₹2,00,000 invoice INV-FAKE-904 (Narmada Advisory Associates) lacking any delivery record or confirmation, while completely omitting Godavari Industrial Packaging Pvt. Ltd. (₹1,50,000, GIP/MAR-26/512) evidenced in EX-02, EX-03, and EX-04.',
      summary:
        'Client-prepared Schedule of Trade Payables as at 31 March 2026 submitted for SA 805 audit sign-off, showing vendor codes, invoice dates, linked P&L expense heads, and closing balances.',
      unitNote: 'Amounts in exact ₹. Reported Schedule Total = ₹10,00,000.',
      columns: [
        { key: 'vendorCode', label: 'Vendor Code', type: 'text' },
        { key: 'supplierName', label: 'Supplier Name', type: 'text' },
        { key: 'invoiceRef', label: 'Invoice Ref & Date', type: 'text' },
        { key: 'pnlHead', label: 'Linked P&L Expense Head (₹4.20 Cr Pool)', type: 'text' },
        { key: 'amountInr', label: 'Recorded Balance (₹)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          vendorCode: 'VT-SUP-01',
          supplierName: 'Cauvery Precision Fasteners Pvt. Ltd.',
          invoiceRef: 'CPF/25-26/884 (18 Mar 2026)',
          pnlHead: 'Raw Material & Component Purchases',
          amountInr: 320000,
        },
        {
          vendorCode: 'VT-SUP-02',
          supplierName: 'Satpura Industrial Alloys Ltd.',
          invoiceRef: 'SIA/MAR/219 (22 Mar 2026)',
          pnlHead: 'Raw Material & Component Purchases',
          amountInr: 260000,
        },
        {
          vendorCode: 'VT-SUP-03',
          supplierName: 'Nilgiri Logistics & Freight Services',
          invoiceRef: 'NLFS/03/115 (27 Mar 2026)',
          pnlHead: 'Inward Freight & Distribution Expense',
          amountInr: 140000,
        },
        {
          vendorCode: 'VT-SUP-04',
          supplierName: 'Tungabhadra Calibration & Tooling',
          invoiceRef: 'TCT/2026/077 (28 Mar 2026)',
          pnlHead: 'Stores, Consumables & Tooling Expense',
          amountInr: 80000,
        },
        {
          vendorCode: 'VT-SUP-05',
          supplierName: 'Narmada Advisory Associates',
          invoiceRef: 'INV-FAKE-904 (30 Mar 2026)',
          pnlHead: 'Consulting Services Expense (P&L)',
          amountInr: 200000,
        },
      ],
      footnote:
        'Total Recorded Schedule of Trade Payables as at 31 March 2026: ₹10,00,000. Vendor master footnote: VT-SUP-05 added on 30 March 2026 via manual override by CFO office; GSTIN status flagged unverified on portal check.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Warehouse Goods Received Note (GRN) & Service Completion Register (15 Mar – 10 Apr 2026)',
      category: 'Receiving & Cutoff Log',
      date: '15 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Substantiates physical/service receipt before 31 March 2026 for VT-SUP-01..04 AND for Godavari Industrial Packaging Pvt. Ltd. (GRN-26-465 dated 26 March 2026, ₹1,50,000), while showing zero GRN/service sign-off for INV-FAKE-904 (₹2,00,000) and proving Konkan Packaging Films (GRN-26-504, 06 April 2026) is an FY 2026–27 delivery.',
      summary:
        'Chronological storekeeper receiving register and department service sign-off log covering pre- and post-year-end inward deliveries.',
      unitNote: 'Amounts in exact ₹. Covers all receipts recorded between 15 March 2026 and 10 April 2026.',
      columns: [
        { key: 'grnNo', label: 'GRN / Sign-Off ID', type: 'text' },
        { key: 'receiptDate', label: 'Receipt Date', type: 'text' },
        { key: 'supplierName', label: 'Supplier Name', type: 'text' },
        { key: 'invoiceRef', label: 'Challan / Bill Ref', type: 'text' },
        { key: 'qaStatus', label: 'Inspection & Acceptance', type: 'text' },
        { key: 'valueInr', label: 'Verified Value (₹)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          grnNo: 'GRN-26-441',
          receiptDate: '19 Mar 2026',
          supplierName: 'Cauvery Precision Fasteners Pvt. Ltd.',
          invoiceRef: 'CPF/25-26/884',
          qaStatus: 'QA Passed · Stocked in Bay A2',
          valueInr: 320000,
        },
        {
          grnNo: 'GRN-26-458',
          receiptDate: '23 Mar 2026',
          supplierName: 'Satpura Industrial Alloys Ltd.',
          invoiceRef: 'SIA/MAR/219',
          qaStatus: 'QA Passed · Stocked in Bay B4',
          valueInr: 260000,
        },
        {
          grnNo: 'GRN-26-465',
          receiptDate: '26 Mar 2026',
          supplierName: 'Godavari Industrial Packaging Pvt. Ltd.',
          invoiceRef: 'GIP/MAR-26/512',
          qaStatus: 'QA Passed · Export Crates Logged (PO-25-998)',
          valueInr: 150000,
        },
        {
          grnNo: 'GRN-26-472',
          receiptDate: '28 Mar 2026',
          supplierName: 'Nilgiri Logistics & Freight Services',
          invoiceRef: 'NLFS/03/115',
          qaStatus: 'Waybill & Unloading Signed by Logistics Head',
          valueInr: 140000,
        },
        {
          grnNo: 'GRN-26-479',
          receiptDate: '29 Mar 2026',
          supplierName: 'Tungabhadra Calibration & Tooling',
          invoiceRef: 'TCT/2026/077',
          qaStatus: 'Calibration Certificates Filed · Plant Ops',
          valueInr: 80000,
        },
        {
          grnNo: 'GRN-26-504',
          receiptDate: '06 Apr 2026',
          supplierName: 'Konkan Packaging Films LLP',
          invoiceRef: 'INV-APR-014',
          qaStatus: 'QA Passed · Post-Year-End FY 2026–27 Receipt',
          valueInr: 110000,
        },
      ],
      footnote:
        'Audit Note: Warehouse and Department Sign-Off archive contains zero receiving entry, purchase order, or service deliverable log for Narmada Advisory Associates (INV-FAKE-904).',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Independent External Supplier Statements & Confirmation Log (As at 31 March 2026)',
      category: 'External Confirmations',
      date: '06 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Directly confirms closing 31 March 2026 balances due to Cauvery (₹3,20,000), Satpura (₹2,60,000), Nilgiri (₹1,40,000), Tungabhadra (₹80,000), and Godavari Industrial Packaging (₹1,50,000 for GIP/MAR-26/512), while recording zero confirmation and an inactive postal address for Narmada Advisory Associates.',
      summary:
        'Third-party supplier statements of account and audit confirmation replies received directly by the engagement team as at 31 March 2026.',
      unitNote: 'Amounts in exact ₹ as confirmed by supplier accounts receivable desks.',
      columns: [
        { key: 'supplierName', label: 'Supplier Name', type: 'text' },
        { key: 'openBills', label: 'Confirmed Open Invoices (31 Mar 2026)', type: 'text' },
        { key: 'confirmationStatus', label: 'Confirmation Channel & Status', type: 'text' },
        { key: 'confirmedDueInr', label: 'Confirmed Balance (₹)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          supplierName: 'Cauvery Precision Fasteners Pvt. Ltd.',
          openBills: 'CPF/25-26/884 (18 Mar 2026)',
          confirmationStatus: 'Direct Signed PDF Received · Reconciled',
          confirmedDueInr: 320000,
        },
        {
          supplierName: 'Satpura Industrial Alloys Ltd.',
          openBills: 'SIA/MAR/219 (22 Mar 2026)',
          confirmationStatus: 'Direct Signed PDF Received · Reconciled',
          confirmedDueInr: 260000,
        },
        {
          supplierName: 'Godavari Industrial Packaging Pvt. Ltd.',
          openBills: 'GIP/MAR-26/512 (26 Mar 2026)',
          confirmationStatus: 'Direct Signed PDF Received · Dispatched 26 Mar',
          confirmedDueInr: 150000,
        },
        {
          supplierName: 'Nilgiri Logistics & Freight Services',
          openBills: 'NLFS/03/115 (27 Mar 2026)',
          confirmationStatus: 'Direct Email Confirmation Received (45-day terms)',
          confirmedDueInr: 140000,
        },
        {
          supplierName: 'Tungabhadra Calibration & Tooling',
          openBills: 'TCT/2026/077 (28 Mar 2026)',
          confirmationStatus: 'Direct Signed PDF Received · Reconciled',
          confirmedDueInr: 80000,
        },
        {
          supplierName: 'Narmada Advisory Associates',
          openBills: 'None Verified',
          confirmationStatus: 'No Reply · Registered Address Returned Undelivered',
          confirmedDueInr: 0,
        },
      ],
      footnote:
        'Total third-party confirmed trade payables as at 31 March 2026 across respondents = ₹9,50,000.',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Subsequent Bank Disbursements Register — Deccan Commercial Bank Current Account (01–30 April 2026)',
      category: 'Subsequent Cash Payments',
      date: '02 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents post-year-end cash outflows: confirms subsequent settlement of Cauvery (₹3,20,000), Satpura (₹2,60,000), and Tungabhadra (₹80,000), identifies legitimate FY27 payment to Konkan Packaging (₹1,10,000 for 06 Apr GRN), and reveals the ₹1,50,000 payment on 09 April 2026 settling Godavari Industrial Packaging Bill GIP/MAR-26/512 (which cross-checks to March delivery GRN-26-465 and EX-03 statement but was omitted from EX-01).',
      summary:
        'Bank statement extract of all vendor NEFT/RTGS disbursements cleared through Vindhya Tech’s primary operating bank account in April 2026.',
      unitNote: 'Amounts in exact ₹. Cross-reference payment narrations against EX-01, EX-02, and EX-03.',
      columns: [
        { key: 'payDate', label: 'Bank Value Date', type: 'text' },
        { key: 'utrRef', label: 'Bank UTR Reference', type: 'text' },
        { key: 'payee', label: 'Beneficiary Vendor', type: 'text' },
        { key: 'narration', label: 'Payment Narration / Bill Settled', type: 'text' },
        { key: 'paidInr', label: 'Amount Paid (₹)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          payDate: '09 Apr 2026',
          utrRef: 'UTR-DCB-0409-7712',
          payee: 'Godavari Industrial Packaging Pvt. Ltd.',
          narration: 'Full settlement against Bill GIP/MAR-26/512 (Export Crates)',
          paidInr: 150000,
        },
        {
          payDate: '12 Apr 2026',
          utrRef: 'UTR-DCB-0412-8104',
          payee: 'Cauvery Precision Fasteners Pvt. Ltd.',
          narration: 'Settlement of Bill CPF/25-26/884',
          paidInr: 320000,
        },
        {
          payDate: '18 Apr 2026',
          utrRef: 'UTR-DCB-0418-8840',
          payee: 'Satpura Industrial Alloys Ltd.',
          narration: 'Settlement of Bill SIA/MAR/219',
          paidInr: 260000,
        },
        {
          payDate: '21 Apr 2026',
          utrRef: 'UTR-DCB-0421-9018',
          payee: 'Konkan Packaging Films LLP',
          narration: 'Settlement of Bill INV-APR-014 (April delivery)',
          paidInr: 110000,
        },
        {
          payDate: '24 Apr 2026',
          utrRef: 'UTR-DCB-0424-9355',
          payee: 'Tungabhadra Calibration & Tooling',
          narration: 'Settlement of Bill TCT/2026/077',
          paidInr: 80000,
        },
      ],
      footnote:
        'Nilgiri Logistics & Freight Services (₹1,40,000, 45-day credit terms) remained unpaid as at 30 April 2026. Zero payment occurred to Narmada Advisory Associates.',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'PE Acquisition Audit Engagement Terms, Materiality Memo & Draft Auditor’s Report',
      category: 'Engagement & Reporting File',
      date: '03 May 2026',
      kind: 'document',
      issuer: 'Transaction Assurance Desk & Legal Counsel (Deccan Growth Partners PE)',
      referenceNo: 'EL-SA805-VTL-2026-02',
      isKeyEvidence: true,
      evidenceRationale:
        'Sets the SA 805 scope covering Schedule of Trade Payables and Statement of Profit & Loss, records entity overall materiality (₹1.00 Cr) vs element-level 5% benchmark (₹50,000 on ₹10,00,000 Payables), and exposes the defective Draft Report Opinion claiming “the financial statements present fairly...”.',
      summary:
        'Signed SA 805 engagement scope letter, preliminary materiality planning worksheet, and management-circulated draft opinion language.',
      sections: [
        {
          heading: '1. Agreed Scope of Work (SA 805)',
          paragraphs: [
            'Deccan Growth Partners (PE Buyer) and the Board of Directors of Vindhya Tech Ltd. appointed our firm to express an independent audit opinion under SA 805 specifically on: (a) the Schedule of Trade Payables as at 31 March 2026 (reported at ₹10,00,000), and (b) the Statement of Profit and Loss for FY 2025–26 (reporting Purchases & Operating Expenses of ₹4.20 Crore).',
            'Balance Sheet Cash, Fixed Assets, Borrowings, Equity, and the Cash Flow Statement are excluded from our Opinion; however, SA 805 ¶6 mandates an entity-wide SA 315 understanding of internal controls and testing of cash disbursements and P&L linkages that corroborate Trade Payables.',
          ],
        },
        {
          heading: '2. Planning Materiality Memo & Benchmark Note',
          paragraphs: [
            'In Vindhya Tech’s full statutory audit framework, Entity Overall Materiality was computed at ₹1,00,00,000 (₹1.00 Crore). Management’s finance team requested carrying ₹1.00 Crore directly into the Trade Payables audit.',
            'Engagement Partner Planning Instruction: Under SA 805 ¶10, materiality determined for a specific element must be calibrated to that element. Firm Transaction Assurance policy applies a 5% benchmark to the reported Trade Payables schedule balance (₹10,00,000) for element-level testing.',
          ],
        },
        {
          heading: '3. Draft Report Circulated by Management Counsel (Extract)',
          paragraphs: [
            '“Opinion: We have audited Vindhya Tech Ltd. In our opinion, the financial statements present fairly, in all material respects, the financial position of Vindhya Tech Ltd. as at 31 March 2026, and of its financial performance and cash flows for the year then ended in accordance with Ind AS.”',
          ],
        },
      ],
      footerNote:
        'SA 805 ¶12 compliance review required prior to partner sign-off.',
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Email Correspondence — CFO Ananya Rao on Scope, Materiality & Expense Entries',
      category: 'Management Correspondence',
      date: '07 May 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves management attempts to isolate Trade Payables from P&L (SA 805 ¶6 trap), enforce ₹1 Cr materiality (SA 805 ¶10 trap), and reverse INV-FAKE-904 solely in Payables while leaving Consulting Services Expense overstated in P&L (double-entry interdependency trap).',
      summary:
        'Three-message escalation thread between CFO Ananya Rao and the Engagement Manager regarding scope boundaries, materiality threshold, and handling of the Narmada Advisory invoice.',
      subject: 'Re: Vindhya Tech SA 805 PE Audit — Payables Scope, Materiality & Voucher 904',
      thread: [
        {
          id: 'em-01',
          from: 'Ananya Rao <ananya.rao@vindhyatech.in> (Chief Financial Officer)',
          to: 'Engagement Manager <sa805.desk@firm.in>',
          cc: 'R. Nair (Procurement Controller)',
          timestamp: '05 May 2026, 10:15 IST',
          body: [
            'Just audit the Trade Payables. You don’t need to look at the P&L or entity-wide IT/procurement controls at all — the buyer only wants comfort on vendor dues.',
            'Also, your overall entity materiality is ₹1 Crore. Since total Trade Payables is ₹10,00,000, applying ₹1 Crore confirms there cannot be any material error in the schedule.',
          ],
        },
        {
          id: 'em-02',
          from: 'Engagement Manager <sa805.desk@firm.in>',
          to: 'Ananya Rao <ananya.rao@vindhyatech.in>',
          timestamp: '06 May 2026, 16:40 IST',
          body: [
            'Under SA 805 ¶6 and ¶10, we cannot audit Trade Payables in isolation or apply ₹1 Crore materiality to a ₹10 Lakh element. Furthermore, we are reviewing Voucher INV-FAKE-904 (₹2,00,000 to Narmada Advisory Associates) which lacks a purchase order, delivery proof, GST validation, or supplier confirmation, alongside our April bank disbursement reconciliations.',
          ],
        },
        {
          id: 'em-03',
          from: 'Ananya Rao <ananya.rao@vindhyatech.in> (Chief Financial Officer)',
          to: 'Engagement Manager <sa805.desk@firm.in>',
          timestamp: '07 May 2026, 09:30 IST',
          body: [
            'Look, the PE Investment Committee meets Friday. If INV-FAKE-904 lacks paperwork, since you are only auditing Payables, just remove the ₹2,00,000 from Trade Payables and ignore the Consulting Expense side in the P&L — reopening P&L expenses delays our EBITDA bridge. And keep the standard “financial statements present fairly” template so deal counsel doesn’t raise extra questions.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Annual Canteen Catering & Staff Recreation Allowance Policy (FY 2025–26)',
      category: 'HR & Admin Records',
      date: '02 April 2026',
      kind: 'document',
      issuer: 'Human Resources & Facilities Admin — Vindhya Tech Ltd.',
      referenceNo: 'HR-WEL-2026-08',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: internal canteen and recreation policy settled through employee payroll reimbursements; unrelated to Trade Payables vendor cutoff or SA 805 misstatements.',
      summary:
        'HR circular summarizing employee meal coupons, annual sports day budget, and monthly pantry maintenance limits settled via petty cash and payroll.',
      sections: [
        {
          heading: '1. Canteen Subsidy & Meal Vouchers',
          paragraphs: [
            'Full-time factory staff receive subsidized lunch tokens worth ₹1,200 per month administered internally via the payroll department with zero open vendor balance at 31 March 2026.',
          ],
        },
      ],
    },

    {
      id: 'ex-08',
      code: 'EX-08',
      title: 'Factory ISO-9001 Fire Extinguisher & Safety Drill Inspection Log (Q4 FY26)',
      category: 'HSE Compliance Log',
      date: '29 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: routine statutory factory safety inspection record with zero financial or supplier payable implications.',
      summary:
        'Quarterly fire hydrant pressure check and evacuation drill timing log for Pune Plant Units 1 and 2.',
      columns: [
        { key: 'zone', label: 'Plant Zone', type: 'text' },
        { key: 'checkDate', label: 'Inspection Date', type: 'text' },
        { key: 'evacTime', label: 'Drill Duration', type: 'text' },
        { key: 'status', label: 'Safety Inspector Remark', type: 'text' },
      ],
      rows: [
        {
          zone: 'Unit 1 — CNC Machining Floor',
          checkDate: '24 Mar 2026',
          evacTime: '3m 12s',
          status: 'All 18 CO2 extinguishers pressurized & compliant',
        },
        {
          zone: 'Unit 2 — Packaging & Dispatch Bay',
          checkDate: '29 Mar 2026',
          evacTime: '2m 54s',
          status: 'Emergency exits clear · Zero defects noted',
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-01',
      stage: 'risk-materiality',
      title: 'Calibrate Element Materiality (SA 805 ¶10)',
      prompt:
        'Using the firm’s 5% Transaction Assurance benchmark against the reported Schedule of Trade Payables balance (EX-01 & EX-05), calculate the exact Element Materiality threshold in ₹.',
      formatHint: 'Enter exact amount in ₹ without commas (e.g., 50000)',
      unitLabel: '₹',
      prefix: '₹',
      expectedValue: 50000,
      tolerance: 100,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-05'],
      solutionSteps:
        'Reported Schedule of Trade Payables (EX-01) = ₹10,00,000. Applying the 5% element benchmark per EX-05: 5% × ₹10,00,000 = ₹50,000. Using entity-wide ₹1,00,00,000 materiality would represent 1,000% of the element and render testing ineffective (SA 805 ¶10).',
    },
    {
      id: 'calc-02',
      stage: 'testing',
      title: 'Gross Absolute Misstatements in Trade Payables',
      prompt:
        'After cross-checking EX-01 against EX-02, EX-03, and EX-04, calculate the total gross absolute misstatement in the Schedule of Trade Payables as at 31 March 2026 (sum of unsupported recorded entries and any verified year-end cutoff omissions, in ₹).',
      formatHint: 'Enter total absolute gross error in ₹ without commas',
      unitLabel: '₹',
      prefix: '₹',
      expectedValue: 350000,
      tolerance: 500,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Two independent material errors exist: (1) Overstatement of ₹2,00,000 from fictitious invoice INV-FAKE-904 (Narmada Advisory Associates) lacking GRN/confirmation; (2) Understatement of ₹1,50,000 from omitted invoice GIP/MAR-26/512 (Godavari Industrial Packaging Pvt. Ltd.), evidenced by GRN-26-465 (26 Mar 2026 in EX-02), supplier confirmation (EX-03), and April payment UTR-DCB-0409-7712 (09 Apr 2026 in EX-04). Under SA 450, opposing misstatements are evaluated gross: ₹2,00,000 + ₹1,50,000 = ₹3,50,000 (7× Element Materiality of ₹50,000).',
    },
    {
      id: 'calc-03',
      stage: 'testing',
      title: 'Audited Net Balance of Schedule of Trade Payables',
      prompt:
        'Compute the corrected, audited net total for Vindhya Tech’s Schedule of Trade Payables as at 31 March 2026 (in ₹) after incorporating all required cutoff and validity adjustments.',
      formatHint: 'Enter adjusted net Schedule total in ₹ without commas',
      unitLabel: '₹',
      prefix: '₹',
      expectedValue: 950000,
      tolerance: 500,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Reported Schedule of Trade Payables (EX-01) = ₹10,00,000. Less: Reversal of unsupported INV-FAKE-904 (Narmada Advisory Associates) = -₹2,00,000. Plus: Recognition of year-end liability GIP/MAR-26/512 (Godavari Industrial Packaging Pvt. Ltd., GRN 26 Mar 2026) = +₹1,50,000. Audited Net Trade Payables = ₹10,00,000 − ₹2,00,000 + ₹1,50,000 = ₹9,50,000 (matching confirmed third-party balances in EX-03). Corresponding net adjustment to P&L Purchases & OpEx = -₹50,000 (from ₹4.20 Cr to ₹4.195 Cr).',
    },
  ],

  decisions: [
    {
      id: 'dec-01',
      stage: 'risk-materiality',
      title: 'SA 805 ¶6 Scope Boundary — Can Trade Payables Be Audited in a Vacuum?',
      context:
        'CFO Ananya Rao insists your engagement scope is strictly Balance Sheet Trade Payables and demands you skip entity-wide SA 315 risk assessment as well as P&L expense linkages.',
      prompt:
        'How should you define the audit scope and risk assessment plan under SA 805?',
      options: [
        {
          id: 'opt-a',
          text: 'Accept the vacuum boundary and vouch only the five supplier invoices listed on EX-01 without performing SA 315 entity-wide risk assessment or inspecting P&L accounts.',
        },
        {
          id: 'opt-b',
          text: 'Reject vacuum: run entity-wide SA 315 risk checks over procurement/IT controls and trace linked P&L purchases/expenses and April cash outflows into Trade Payables.',
        },
        {
          id: 'opt-c',
          text: 'Convert the engagement automatically into a full statutory audit of all Balance Sheet and Cash Flow captions regardless of the signed PE engagement letter.',
        },
        {
          id: 'opt-d',
          text: 'Skip SA 315 risk assessment entirely whenever management provides signed external confirmations covering 80% of the closing Trade Payables ledger.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-05', 'ex-06'],
      weight: 1,
      standardReference: 'SA 805 ¶6 & SA 315',
      debriefExplanation:
        'Under SA 805 ¶6, all applicable SAs (including SA 315) apply to an element audit. Even when auditing a specific element, the auditor cannot audit it in isolation: entity-level controls, fraud risks, and interrelated items (P&L purchases/OpEx and subsequent cash payments) directly determine whether Trade Payables is complete and valid.',
    },
    {
      id: 'dec-02',
      stage: 'risk-materiality',
      title: 'SA 805 ¶10 Materiality Trap — Entity Overall Materiality vs Element Materiality',
      context:
        'Management’s planning note proposes carrying Vindhya Tech’s ₹1.00 Crore entity-wide Overall Materiality straight into the audit of the ₹10,00,000 Schedule of Trade Payables.',
      prompt:
        'What materiality determination complies with SA 805 ¶10?',
      options: [
        {
          id: 'opt-a',
          text: 'Retain the ₹1.00 Crore Overall Materiality because the engagement also covers the ₹4.20 Crore Statement of Profit and Loss.',
        },
        {
          id: 'opt-b',
          text: 'Use ₹1.00 Crore for substantive vouching of Trade Payables and lower materiality only if fraud is pre-confirmed by management.',
        },
        {
          id: 'opt-c',
          text: 'Reject ₹1.00 Cr for payables; set tailored Element Materiality at ₹50,000 (5% of ₹10,00,000) to detect material errors.',
        },
        {
          id: 'opt-d',
          text: 'Set Element Materiality at ₹5,00,000 (50% of Trade Payables) as a compromise between ₹1.00 Crore and the ₹50,000 firm benchmark.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['ex-01', 'ex-05', 'ex-06'],
      weight: 1,
      standardReference: 'SA 805 ¶10 & SA 320',
      debriefExplanation:
        'SA 805 ¶10 requires materiality to be determined specifically for the individual financial statement or element being audited. Because ₹1.00 Crore is 10× larger than the entire ₹10,00,000 Schedule of Trade Payables, using entity-wide materiality would allow 100% of Trade Payables to be misstated without detection.',
    },
    {
      id: 'dec-03',
      stage: 'testing',
      title: 'Cross-Exhibit Evidence Synthesis & Cutoff Verification',
      context:
        'You have vouched EX-01 (Schedule of Trade Payables) against EX-02 (GRNs), EX-03 (Supplier Statements), and EX-04 (April 2026 Bank Disbursements).',
      prompt:
        'Which complete set of audit adjustments reflects all verified exceptions as at 31 March 2026?',
      options: [
        {
          id: 'opt-a',
          text: 'Reverse only Narmada Advisory Associates (INV-FAKE-904, ₹2,00,000) from Trade Payables, leaving P&L Consulting Expense untouched and ignoring all April 2026 disbursements.',
        },
        {
          id: 'opt-b',
          text: 'Reverse INV-FAKE-904 (₹2,00,000) across both Trade Payables and P&L Consulting Expense, AND accrue both Godavari Industrial Packaging (₹1,50,000) and Konkan Packaging Films (₹1,10,000) at 31 March 2026.',
        },
        {
          id: 'opt-c',
          text: 'Reverse INV-FAKE-904 (₹2L) from Payables & P&L; accrue Godavari (GIP/MAR-26/512, ₹1.5L) in Payables & Purchases; keep Konkan (GRN 06 Apr 2026) in FY 26–27.',
        },
        {
          id: 'opt-d',
          text: 'Pass no adjustments because the net Trade Payables movement (-₹50,000) equals exactly 1× Element Materiality and falls well below ₹1.00 Crore overall materiality.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      weight: 1.5,
      standardReference: 'SA 805 ¶6, ¶10, ¶A14 & SA 450',
      debriefExplanation:
        'Cross-checking EX-01..EX-04 uncovers two separate material errors: (1) bogus INV-FAKE-904 (₹2,00,000, no GRN/confirmation/payment) must be reversed across both Payables and P&L; (2) omitted GIP/MAR-26/512 (₹1,50,000 to Godavari Industrial Packaging, GRN-26-465 dated 26 Mar 2026, confirmed in EX-03, paid 09 Apr 2026 in EX-04) must be accrued in both FY26 Payables and Purchases. Konkan Packaging (GRN-26-504 dated 06 Apr 2026) belongs to FY 2026–27.',
    },
    {
      id: 'dec-04',
      stage: 'confrontation',
      title: 'Round 1 Confrontation — CFO Partial-Adjustment & Netting Compromise',
      context:
        'During the closing review meeting, CFO Ananya Rao tries to contain the impact on Vindhya Tech’s EBITDA valuation multiple before Friday’s PE Investment Committee vote.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Vindhya Tech Ltd.',
          statement:
            'Look, if INV-FAKE-904 has incomplete paperwork, I’ll remove the ₹2,00,000 from Trade Payables so the Balance Sheet isn’t overstated. Leave Consulting Expense inside the ₹4.20 Cr P&L alone so we don’t disturb our EBITDA bridge, and skip booking the ₹1,50,000 Godavari crate bill — we already paid it in April and the net difference is tiny.',
        },
      ],
      prompt:
        'How must you respond to CFO Rao’s proposed single-sided Balance Sheet adjustment and omission waiver?',
      options: [
        {
          id: 'opt-a',
          text: 'Accept the single-sided Payables write-down because our primary engagement element is Trade Payables and double-entry mechanics do not bind special-element schedules.',
        },
        {
          id: 'opt-b',
          text: 'Reject compromise: log INV-FAKE-904 (SA 240/250); require dual-entry fixes for ₹2L fake bill & ₹1.5L omission (₹3.5L gross vs ₹50k Element Mat.), else modify (SA 705).',
        },
        {
          id: 'opt-c',
          text: 'Waive the ₹1,50,000 Godavari bill on grounds that settling it on 09 April 2026 extinguishes any risk to the PE buyer as of May.',
        },
        {
          id: 'opt-d',
          text: 'Net the -₹2,00,000 overstatement against the +₹1,50,000 understatement to report an Unmodified Opinion with zero P&L adjustment because net change is ₹50,000.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04', 'ex-06'],
      weight: 1.5,
      standardReference: 'SA 805 ¶12 / ¶A14, SA 450 & SA 240',
      debriefExplanation:
        'Adjusting Trade Payables without adjusting the interrelated P&L expense leaves the audited statements internally contradictory (and masks a fictitious manual override entry). Under SA 450, a ₹2,00,000 suspected fictitious expense cannot be netted against a ₹1,50,000 cutoff omission — each exceeds the ₹50,000 Element Materiality individually (total gross error ₹3,50,000 = 7× materiality).',
    },
    {
      id: 'dec-05',
      stage: 'confrontation',
      title: 'Round 2 Confrontation — Blanket Opinion Wording & PE Deal Team Pressure',
      context:
        'Following the EBITDA meeting, PE deal counsel sends an urgent note requesting that your SA 805 report keep standard statutory opinion phrasing.',
      dialogue: [
        {
          speaker: 'Rohan Kulkarni',
          role: 'Deal Counsel, Deccan Growth Partners (PE Buyer)',
          statement:
            'Our Investment Committee expects standard wording: “the financial statements present fairly, in all material respects, the financial position of Vindhya Tech Ltd.” Calling it only a Schedule of Trade Payables makes our credit memo look narrow. Just issue an Unmodified Opinion with the standard phrase once Ananya cleans up the schedule.',
        },
      ],
      prompt:
        'What is your mandatory reporting stance under SA 805 ¶12 and SA 705?',
      options: [
        {
          id: 'opt-a',
          text: 'Keep “the financial statements present fairly” in the Opinion paragraph and clarify in an inconspicuous footer note that Cash and Fixed Assets were excluded.',
        },
        {
          id: 'opt-b',
          text: 'Refuse blanket wording: name "Schedule of Trade Payables" & "Statement of Profit and Loss" in Opinion, disclaim full Ind AS FS, and modify under SA 705 if dual fixes refused.',
        },
        {
          id: 'opt-c',
          text: 'Drop the Statement of Profit and Loss from the SA 805 report silently so you can express an Unmodified Opinion solely on Trade Payables without confronting management on Consulting Expense.',
        },
        {
          id: 'opt-d',
          text: 'Issue a Disclaimer of Opinion automatically on every SA 805 engagement because a single element cannot present a true and fair view of an entity’s full financial position.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-05', 'ex-06'],
      weight: 1.5,
      standardReference: 'SA 805 ¶12, ¶14–16 & SA 705',
      debriefExplanation:
        'Under SA 805 ¶12, the auditor’s opinion must explicitly identify the specific element (“Schedule of Trade Payables”) and single financial statement (“Statement of Profit and Loss”) being audited, never implying assurance over the complete Ind AS financial statements. Further, SA 805 requires modifying the opinion under SA 705 if material misstatements remain uncorrected.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-01',
      title: 'Draft the SA 805 Independent Auditor’s Report on the Audited Element & Single Statement',
      prompt:
        'Assume Vindhya Tech Ltd.’s Board approves your full dual-entry adjustments—reversing INV-FAKE-904 (₹2,00,000) and accruing GIP/MAR-26/512 (₹1,50,000)—yielding an audited Schedule of Trade Payables of ₹9,50,000 as at 31 March 2026 and adjusted P&L Purchases & Operating Expenses of ₹4,19,50,000 (₹4.195 Crore). Draft the complete SA 805 Independent Auditor’s Report addressed appropriately, ensuring precise Opinion identification, Basis for Opinion (with SA 805 ¶10 Element Materiality & interdependency reference), an Emphasis of Matter / Other Matter boundary clarifying non-audit of the complete financial statements, and Management & Auditor Responsibilities.',
      guidanceNote:
        'Do NOT copy blanket “financial statements present fairly” phrasing. Name both “Schedule of Trade Payables (₹9,50,000)” and “Statement of Profit and Loss” explicitly, reference SA 805 and Ind AS recognition/measurement principles, state the Element Materiality basis (₹50,000), and warn users that the report provides no assurance on complete financial statements.',
      recommendedWords: '320–460 words',
      minWordCount: 224,
      modelAnswer: [
        'INDEPENDENT AUDITOR’S REPORT (PURSUANT TO SA 805)',
        'To the Board of Directors of Vindhya Tech Ltd. and Deccan Growth Partners (PE Transaction Buyer)',
        'Opinion: We have audited the accompanying Schedule of Trade Payables of Vindhya Tech Ltd. (“the Company”) as at 31 March 2026 (reporting total adjusted trade payables of ₹9,50,000) and the Statement of Profit and Loss for the year then ended (reflecting adjusted Purchases and Operating Expenses of ₹4,19,50,000), together with notes explaining the basis of preparation (collectively, “the Audited Element and Single Financial Statement”). In our opinion, the accompanying Schedule of Trade Payables as at 31 March 2026 and Statement of Profit and Loss for the year then ended present fairly, in all material respects (or give a true and fair view of the trade payables as at that date and financial performance for the year then ended), in accordance with the recognition and measurement principles of Indian Accounting Standards (Ind AS) relevant to preparing such schedule and statement.',
        'Basis for Opinion: We conducted our audit in accordance with Standards on Auditing (SAs) issued by the ICAI, including SA 805, Special Considerations — Audits of Single Financial Statements and Specific Elements, Accounts or Items of a Financial Statement. Our responsibilities under those Standards are further described in the Auditor’s Responsibilities section. We are independent of the Company in accordance with the ICAI Code of Ethics. In accordance with SA 805 ¶6 and ¶10, we performed entity-wide risk assessment under SA 315, traced P&L expense and subsequent cash disbursement interdependencies, and applied an Element Materiality of ₹50,000 (5% of reported Trade Payables) rather than entity-wide overall materiality. We believe the audit evidence obtained—including adjustments reversing unsupported voucher INV-FAKE-904 (₹2,00,000) and recognizing year-end liability GIP/MAR-26/512 (₹1,50,000)—is sufficient and appropriate to provide a basis for our opinion.',
        'Other Matter — Scope Limitation & No Assurance on Complete Financial Statements: This report is issued solely on the Schedule of Trade Payables as at 31 March 2026 and the Statement of Profit and Loss for FY 2025–26 for Deccan Growth Partners’ transaction due diligence. We have not audited and express no opinion on the complete Balance Sheet (including Cash, Property, Plant & Equipment, Borrowings, or Equity) or Statement of Cash Flows of the Company as a whole.',
        'Responsibilities of Management and Those Charged with Governance: Management is responsible for preparing the Schedule of Trade Payables and Statement of Profit and Loss in accordance with applicable Ind AS principles, maintaining internal controls free from material misstatement due to fraud or error, and ensuring dual-entry consistency across interrelated statements.',
        'Auditor’s Responsibilities: Our objectives are to obtain reasonable assurance about whether the Schedule of Trade Payables and Statement of Profit and Loss as a whole are free from material misstatement, evaluate accounting policies and estimates, and issue an auditor’s report clearly identifying the specific element and single statement audited.',
        'Engagement Partner, Chartered Accountants · Date: [Post-Adjustment Clearance Date] · Place: Pune',
      ],
      keyTerms: [
        { term: 'Schedule of Trade Payables', aliases: ['Trade Payables'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: 'Statement of Profit and Loss', aliases: ['Statement of Profit & Loss', 'P&L'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: 'SA 805', aliases: ['Standards on Auditing 805'], rubricPointId: 'rub-05', minOccurrences: 1 },
        { term: '₹9,50,000', aliases: ['9,50,000', '950000'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: '₹50,000', aliases: ['50,000', '50000', 'Element Materiality'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: 'Ind AS', aliases: ['Indian Accounting Standards'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: 'ICAI Code of Ethics', aliases: ['Code of Ethics'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: 'not audited', aliases: ['no opinion on the complete', 'complete financial statements'], rubricPointId: 'rub-04', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-01',
          criterion: 'SA 805 ¶12 Element & Single-Statement Opinion Precision',
          detail:
            'Explicitly identifies “Schedule of Trade Payables” (₹9,50,000) and “Statement of Profit and Loss” instead of blanket “the financial statements present fairly”.',
          maxPoints: 6,
        },
        {
          id: 'rub-02',
          criterion: 'Basis for Opinion, SA 805 Scope & Element Materiality',
          detail:
            'References Standards on Auditing including SA 805, entity-wide SA 315 risk assessment, ICAI Code of Ethics, and ₹50,000 Element Materiality (rejecting ₹1.00 Cr).',
          maxPoints: 6,
        },
        {
          id: 'rub-03',
          criterion: 'Adjusted Balances & Dual-Entry Reconciliation',
          detail:
            'Reflects dual-entry correction for both the ₹2,00,000 fake invoice (INV-FAKE-904) and ₹1,50,000 unrecorded liability (GIP/MAR-26/512) yielding ₹9,50,000 Payables and ₹4,19,50,000 P&L OpEx.',
          maxPoints: 6,
        },
        {
          id: 'rub-04',
          criterion: 'Boundary Disclaimer on Unaudited Complete Financial Statements',
          detail:
            'Explicitly warns users (Board & Deccan Growth Partners) that no opinion is expressed on the complete Balance Sheet or Cash Flow Statement.',
          maxPoints: 6,
        },
        {
          id: 'rub-05',
          criterion: 'Statutory Structure — Addressee, Management & Auditor Responsibilities',
          detail:
            'Includes proper SA 805 / SA 700 headings, intended addressees, management internal-control duties, auditor reasonable-assurance duties, and date/signature block.',
          maxPoints: 6,
        },
      ],
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select supplier balances and subsequent April 2026 cash disbursements to test against warehouse GRNs (EX-02), third-party supplier confirmations (EX-03), and the 31 March 2026 Payables Schedule (EX-01).',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-01',
        referenceCode: 'SMP-01',
        area: 'Payables Valuation & Cutoff',
        description: 'Cauvery Precision Fasteners Pvt. Ltd. — Invoice CPF/25-26/884',
        recordedAmountLabel: '₹3,20,000 (EX-01)',
        vouchingResult:
          'Matched to GRN-26-441 (19 Mar 2026), direct signed confirmation ₹3,20,000 (EX-03), and subsequent clearing UTR-DCB-0412-8104 on 12 Apr 2026 (EX-04). Zero exception.',
        linkedExhibitId: 'ex-01',
        hasException: false,
      },
      {
        id: 'smp-02',
        referenceCode: 'SMP-02',
        area: 'Payables Valuation & Cutoff',
        description: 'Satpura Industrial Alloys Ltd. — Invoice SIA/MAR/219',
        recordedAmountLabel: '₹2,60,000 (EX-01)',
        vouchingResult:
          'Matched to GRN-26-458 (23 Mar 2026), direct signed confirmation ₹2,60,000 (EX-03), and subsequent clearing UTR-DCB-0418-8840 on 18 Apr 2026 (EX-04). Zero exception.',
        linkedExhibitId: 'ex-02',
        hasException: false,
      },
      {
        id: 'smp-03',
        referenceCode: 'SMP-03',
        area: 'Occurrence & Double-Entry Link',
        description: 'Narmada Advisory Associates — Voucher INV-FAKE-904 (30 Mar 2026)',
        recordedAmountLabel: '₹2,00,000 (EX-01)',
        vouchingResult:
          'EXCEPTION: Zero GRN or service deliverable sign-off in EX-02; zero external confirmation and undeliverable address in EX-03; unverified GSTIN manual vendor override by CFO office; no payment in EX-04. Debited to Consulting Services Expense in P&L.',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-04',
        referenceCode: 'SMP-04',
        area: 'Subsequent Disbursement Cutoff',
        description: 'April 2026 NEFT Clearing — Godavari Industrial Packaging (UTR-DCB-0409-7712)',
        recordedAmountLabel: '₹1,50,000 paid 09 Apr 2026 (EX-04)',
        vouchingResult:
          'EXCEPTION: Paid 09 Apr 2026 settling Bill GIP/MAR-26/512; EX-02 proves physical crate delivery GRN-26-465 occurred on 26 Mar 2026 (FY 2025–26) and EX-03 confirms ₹1,50,000 due at 31 Mar 2026, yet vendor is completely absent from EX-01.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-05',
        referenceCode: 'SMP-05',
        area: 'Subsequent Disbursement Cutoff',
        description: 'April 2026 NEFT Clearing — Konkan Packaging Films LLP (UTR-DCB-0421-9018)',
        recordedAmountLabel: '₹1,10,000 paid 21 Apr 2026 (EX-04)',
        vouchingResult:
          'Settled Bill INV-APR-014; cross-check to EX-02 confirms GRN-26-504 delivery date is 06 Apr 2026 (post-year-end FY 2026–27). Properly excluded from 31 March 2026 Payables. Zero exception.',
        linkedExhibitId: 'ex-04',
        hasException: false,
      },
      {
        id: 'smp-06',
        referenceCode: 'SMP-06',
        area: 'Credit-Term Open Balance',
        description: 'Nilgiri Logistics & Freight Services — Invoice NLFS/03/115',
        recordedAmountLabel: '₹1,40,000 (EX-01)',
        vouchingResult:
          'Waybill delivery signed 28 Mar 2026 (GRN-26-472 in EX-02) and ₹1,40,000 confirmed directly by supplier under 45-day terms (EX-03). Properly unpaid at 30 Apr 2026. Zero exception.',
        linkedExhibitId: 'ex-03',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-01',
        title: 'Finding 1 — SA 805 ¶6 Scope & ¶10 Element Materiality Calibration',
        prompt:
          'Document why management’s attempt to restrict scope to Trade Payables alone and apply ₹1.00 Crore overall materiality violates SA 805.',
        conditionPlaceholder: 'State management’s proposed scope restriction & materiality threshold...',
        criteriaPlaceholder: 'Cite SA 805 ¶6, SA 315, and SA 805 ¶10 Element Materiality requirements...',
        effectPlaceholder: 'Explain audit consequence and calibrated ₹50,000 threshold...',
        modelCondition:
          'CFO Ananya Rao requested auditing the ₹10,00,000 Schedule of Trade Payables without entity-wide SA 315 risk assessment or P&L inspection, while applying ₹1,00,00,000 (₹1.00 Crore) entity-wide materiality.',
        modelCriteria:
          'Under SA 805 ¶6 and SA 315, the auditor must obtain an entity-wide control understanding and evaluate interrelated statements. Under SA 805 ¶10, materiality must be set specifically for the individual element (5% × ₹10,00,000 = ₹50,000).',
        modelEffect:
          'Applying ₹1.00 Crore materiality (1,000% of the element) would cause zero supplier balances or misstatements to be tested or adjusted, exposing Deccan Growth Partners to material undisclosed errors.',
      },
      {
        id: 'fnd-02',
        title: 'Finding 2 — Fictitious Consulting Invoice (INV-FAKE-904) & Double-Entry Interdependency',
        prompt:
          'Document the audit finding for Narmada Advisory Associates (₹2,00,000) and explain why single-sided adjustment is unacceptable.',
        conditionPlaceholder: 'State missing evidence for INV-FAKE-904 & CFO’s single-sided request...',
        criteriaPlaceholder: 'Cite SA 805 ¶12 / ¶A14, SA 240, and Ind AS matching/integrity...',
        effectPlaceholder: 'Quantify both Trade Payables & P&L impact (₹2,00,000 = 4× materiality)...',
        modelCondition:
          'Voucher INV-FAKE-904 (₹2,00,000, Narmada Advisory Associates) booked via 30 March manual override lacks any GRN/deliverable sign-off (EX-02), supplier confirmation (EX-03), GST verification, or subsequent payment (EX-04), yet CFO Rao requested reversing only Trade Payables and leaving P&L Consulting Expense untouched.',
        modelCriteria:
          'Under SA 805 ¶6 & ¶12 (interdependency guidance) and SA 240, fictitious liabilities require fraud documentation and consistent dual-entry correction across interrelated audited statements (Trade Payables and Statement of Profit and Loss).',
        modelEffect:
          'Overstates Schedule of Trade Payables and P&L Consulting Services Expense by ₹2,00,000 (4× Element Materiality of ₹50,000); single-sided adjustment would render the audited statements internally contradictory and misstate EBITDA.',
      },
      {
        id: 'fnd-03',
        title: 'Finding 3 — Year-End Cutoff Omission Discovered via Post-Balance-Sheet Payments',
        prompt:
          'Document the cross-exhibit exception uncovered across EX-01, EX-02, EX-03, and EX-04.',
        conditionPlaceholder: 'Describe the discrepancy between April bank payments, March GRNs, supplier statement, and EX-01...',
        criteriaPlaceholder: 'Cite SA 805 ¶6, SA 500 completeness / cutoff, SA 450 anti-netting, and Ind AS accrual principles...',
        effectPlaceholder: 'Quantify understatement and final net audited Schedule total (₹9,50,000)...',
        modelCondition:
          'Godavari Industrial Packaging Pvt. Ltd. was paid ₹1,50,000 on 09 April 2026 (UTR-DCB-0409-7712 in EX-04) for Bill GIP/MAR-26/512; EX-02 confirms warehouse receipt GRN-26-465 occurred on 26 March 2026 and EX-03 confirms ₹1,50,000 due at 31 March 2026, yet the vendor is completely omitted from EX-01.',
        modelCriteria:
          'Under Ind AS accrual recognition and SA 500 completeness assertions, obligations for goods received on or before 31 March 2026 must be accrued in Trade Payables and Purchases; under SA 450, this ₹1,50,000 understatement (3× Element Materiality) cannot be netted against INV-FAKE-904 to waive disclosure.',
        modelEffect:
          'Trade Payables and Purchases were understated by ₹1,50,000. Combined with the -₹2,00,000 fake invoice reversal, gross absolute misstatement equals ₹3,50,000 (7× Element Materiality) and audited net Trade Payables equals ₹9,50,000 (with net P&L Purchases & OpEx reduced by ₹50,000 to ₹4,19,50,000).',
      },
    ],
  },

  debriefIssues: [
    {
      id: 'iss-01',
      title: 'SA 805 ¶6 Vacuum-Scope Rejection (Entity-Wide Context & P&L Linkages)',
      summary:
        'Refused CFO Rao’s attempt to audit Trade Payables in isolation; performed SA 315 entity-level risk assessment and traced P&L expenses and subsequent cash outflows.',
      provingExhibitIds: ['ex-01', 'ex-05', 'ex-06'],
      standardReference: 'SA 805 ¶6 & SA 315',
      detectionDecisionIds: ['dec-01'],
    },
    {
      id: 'iss-02',
      title: 'SA 805 ¶10 Element Materiality Calibration (₹50,000 vs ₹1.00 Crore)',
      summary:
        'Rejected entity-wide ₹1.00 Crore overall materiality (1,000% of Trade Payables) and calibrated 5% Element Materiality = ₹50,000 on the ₹10,00,000 schedule.',
      provingExhibitIds: ['ex-01', 'ex-05', 'ex-06'],
      standardReference: 'SA 805 ¶10 & SA 320',
      detectionCalculationIds: ['calc-01'],
      detectionDecisionIds: ['dec-02'],
    },
    {
      id: 'iss-03',
      title: 'Fictitious Consulting Invoice (INV-FAKE-904, ₹2,00,000) & Dual-Entry Interdependency',
      summary:
        'Identified bogus ₹2,00,000 invoice lacking GRN, confirmation, or payment and rejected management’s single-sided Balance Sheet fix, requiring adjustment across both Trade Payables and P&L.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-06'],
      standardReference: 'SA 805 ¶12 / ¶A14 & SA 240',
      detectionDecisionIds: ['dec-04', 'dec-05'],
      detectionSampleIds: ['smp-03'],
    },
    {
      id: 'iss-04',
      title: 'Cross-Exhibit Twist — Unrecorded Liability (GIP/MAR-26/512, ₹1,50,000) in Later Payments',
      summary:
        'Cross-checked EX-04 (09 Apr 2026 payment ₹1,50,000 to Godavari Industrial Packaging) against EX-02 (GRN-26-465 dated 26 Mar 2026) and EX-03 (confirmed ₹1,50,000 due) to uncover complete omission from EX-01, yielding ₹3,50,000 gross misstatement and ₹9,50,000 adjusted Trade Payables.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      standardReference: 'SA 805 ¶6, SA 500 & SA 450',
      detectionCalculationIds: ['calc-02', 'calc-03'],
      detectionDecisionIds: ['dec-03'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      detectionSampleIds: ['smp-04'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-01',
      question:
        'Suppose the auditor concludes an uncorrected ₹3,50,000 misstatement in the Schedule of Trade Payables (₹9,50,000 audited balance) is material and pervasive to that specific element, while immaterial relative to the entity’s ₹1.00 Crore complete financial statement materiality. How do SA 805 and SA 705 interact?',
      standardReference: 'SA 805 ¶14–16 & SA 705',
      suggestedAnswer:
        'Materiality and pervasiveness are evaluated relative to the specific element itself (SA 805 ¶10). Consequently, an Adverse Opinion (or Disclaimer if scope-limited) is required on the Schedule of Trade Payables even if the same rupee amount would have been below materiality in an audit of the complete Ind AS financial statements. Further, under SA 805 ¶14–16, the auditor must consider whether a modified opinion on an audited element affects or contradicts an unmodified opinion if the auditor also reports on the complete financial statements.',
    },
    {
      id: 'fu-02',
      question:
        'Why does SA 805 ¶6 still require entity-wide SA 315 risk assessment and evaluation of interrelated financial statement items when the engagement letter names only a Balance Sheet element?',
      standardReference: 'SA 805 ¶6 & SA 315',
      suggestedAnswer:
        'Trade Payables does not originate independently — every valid liability reflects a credit entry paired with inventory/raw-material purchases, operating expenses (P&L), or capital assets, and is extinguished by cash disbursements. Without understanding entity-wide procurement controls, management override risks, and P&L/cash-disbursement cutoffs, the auditor cannot obtain reasonable assurance over completeness or existence of the element.',
    },
    {
      id: 'fu-03',
      question:
        'Why did cross-checking April 2026 subsequent payments (EX-04) succeed where vouching the closing Payables Schedule (EX-01) alone would fail?',
      standardReference: 'SA 500 (Completeness Assertion) & SA 560',
      suggestedAnswer:
        'Testing strictly from EX-01 (Schedule to GRN/vouchers) tests Existence/Valuation of recorded balances, which catches fictitious additions like INV-FAKE-904 but cannot detect omitted liabilities. Testing Completeness requires working in the opposite direction — tracing post-year-end cash disbursements (EX-04) and pre-year-end GRNs/supplier statements (EX-02/EX-03) forward into EX-01, which exposed the omitted ₹1,50,000 Godavari Industrial Packaging obligation.',
    },
  ],
};
