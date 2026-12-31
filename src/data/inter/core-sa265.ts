import type { InterCaseDefinition } from './types';

export const CORE_SA265_CASE: InterCaseDefinition = {
  id: 'core-sa265',
  clientId: 'sa265',
  caseCode: 'INT-SA265-MGT',
  mode: 'inter',
  title: 'SA 265 — The Management Letter',
  subtitle:
    'Walkthroughs, ERP Access Rights, Exception Logs, Deficiency Severity & Communicating to TCWG',
  auditType: 'Communicating Internal Control Deficiencies (SA 265)',

  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 6,
    'risk-materiality': 2,
    testing: 3,
    confrontation: 3,
    'written-report': 6,
    debrief: 3,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Quick Concept Refresher — SA 265 (Internal Control Deficiencies)',
      penaltyPoints: 3,
      summary:
        'A CA Intermediate recap on identifying deficiencies in internal control, judging whether individual or combined deficiencies are "Significant", and communicating them properly to TCWG and Management under SA 265.',
      keyPoints: [
        'Deficiency vs. Significant Deficiency (SA 265): A deficiency exists when a control cannot prevent/detect/correct misstatements on a timely basis, or a necessary control is missing. A Significant Deficiency is one (or a combination of deficiencies!) that in the auditor’s professional judgment is of sufficient importance to merit the attention of Those Charged with Governance (TCWG).',
        'Evaluating Deficiencies in Combination: Never assess control weaknesses in silos! Two seemingly low-limit rules or minor access permissions that sit in different workflows can combine into an unmitigated override/fraud exposure exceeding materiality.',
        'Non-Financial Red Herrings: Operational IT/office issues with no direct link to financial reporting reliability (such as isolated visitor guest Wi-Fi or fire-drill logs) are NOT financial reporting deficiencies under SA 265.',
        'Written Communication Mandate & Content (SA 265): Significant deficiencies MUST be communicated in writing on a timely basis to TCWG (Audit Committee) as well as appropriate Management. The letter must describe the deficiencies, explain their potential effects, and include the mandatory SA 265 scope disclaimer (audit expressed an opinion on financial statements, not on the effectiveness of internal control). Minor deficiencies are communicated separately to an appropriate level of Management.',
      ],
      references: [
        'SA 265 — Communicating Deficiencies in Internal Control to Those Charged with Governance and Management',
        'SA 315 — Identifying and Assessing the Risks of Material Misstatement Through Understanding the Entity and Its Environment',
        'SA 330 — The Auditor’s Responses to Assessed Risks',
        'SA 260 — Communication with Those Charged with Governance',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate office safety / guest Wi-Fi logs from the Walkthrough Notes (EX-01), ERP Access Matrix (EX-02), Exception Log (EX-03), and CFO email (EX-04).',
        level2:
          'Read EX-01’s procurement limits side by side with EX-02’s user permissions and EX-03’s vendor-batch exceptions.',
        level3:
          'Flag EX-01, EX-02, EX-03, and EX-04. Leave EX-05 (Guest Wi-Fi) and EX-06 (Fire-Drill Checklist) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Materiality from IndusMed’s ₹800.00 Lakh Draft PBT (5% benchmark in EX-01), then classify the Cash/BRS gap, Office Manager stamp, and Guest Wi-Fi.',
        level2:
          'Cashier holding both physical cash custody and BRS preparation/approval is a clear Significant Deficiency; isolated guest Wi-Fi is non-financial.',
        level3:
          'Overall Materiality = 5% × ₹800.00 Lakh = ₹40.00 Lakh. Cashier BRS SoD = Significant; Office Manager PAID stamp = Minor; Guest Wi-Fi = Not Financial Reporting.',
      },
      testing: {
        level1:
          'Trace USR-SB04 across EX-01 (sub-₹1.00 Lakh PO rule), EX-02 (VM_EDIT + GRN_POST permissions), and EX-03 (EXC-01 to EXC-04 split bills to VND-884).',
        level2:
          'Add the four Q1–Q4 split-invoice batches in EX-03 (EXC-01..04) and compare the sum against ₹40.00 Lakh Overall Materiality.',
        level3:
          'Aggregate split-limit exposure = 11.52 + 12.48 + 14.40 + 9.60 = ₹48.00 Lakh, which exceeds ₹40.00 Lakh OM by ₹8.00 Lakh!',
      },
      confrontation: {
        level1:
          'Can CFO Rakesh Nair keep Significant Deficiencies private within Management without writing to the Audit Committee?',
        level2:
          'Recall SA 265: TCWG (Audit Committee) MUST receive written communication of Significant Deficiencies alongside the mandatory scope disclaimer.',
        level3:
          'Address the written Management Letter jointly to the Audit Committee (TCWG) and Management, covering both Significant Deficiencies, potential effects, and the SA 265 scope disclaimer.',
      },
      'written-report': {
        level1:
          'Draft a formal letter to the Audit Committee & Management including: (1) Scope/Purpose Disclaimer, (2) Both Significant Deficiencies + Effects + Remediation, and (3) Minor Deficiency handling.',
        level2:
          'Highlight how EX-01 + EX-02 + EX-03 combined into ₹48.00 Lakh (> ₹40.00 Lakh OM) alongside the Cashier BRS SoD gap (₹5.20 Lakh lag).',
        level3:
          'Include exact figures (OM ₹40.00 Lakh, ₹48.00 Lakh split-invoice exposure on VND-884, Cashier BRS SoD), SA 265 disclaimer, remediation steps, and note Minor item (PAID stamp) goes only to Management.',
      },
    },
  },

  briefing: {
    clientName: 'IndusMed Healthcare Equipments Ltd.',
    entityProfile:
      'Fictional Diagnostic Devices Manufacturer · ₹110.00 Crore Revenue · ₹8.00 Crore (₹800 Lakh) Draft PBT · Bengaluru',
    roleTitle: 'Audit Senior — Internal Controls & Governance Desk (SA 265)',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 265 — Communicating Deficiencies in Internal Control to Those Charged with Governance and Management',
      'SA 315 — Identifying and Assessing the Risks of Material Misstatement',
      'SA 330 — The Auditor’s Responses to Assessed Risks',
      'SA 260 — Communication with Those Charged with Governance',
    ],
    background: [
      'You are wrapping up the FY 2025–26 statutory audit of IndusMed Healthcare Equipments Ltd. (Draft Revenue ₹110.00 Crore; Draft Expenses ₹102.00 Crore; Draft PBT ₹8.00 Crore / ₹800.00 Lakh; Engagement Overall Materiality = 5% of Draft PBT).',
      'Your audit file contains Process Walkthrough Notes (EX-01), the ERP User Access Matrix (EX-02), the Fieldwork Control Exception Log (EX-03), a correspondence thread from CFO Rakesh Nair (EX-04), and two site facility/IT checklists.',
      'Before drafting the SA 265 Management Letter, evaluate every control finding across the walkthrough, access list, and exception log—checking whether any observations interact with one another—classify each issue accurately, and ensure governance communication satisfies SA 265.',
    ],
    objectives: [
      'Separate financial-reporting control evidence from non-financial operational IT and safety distractors.',
      'Cross-examine walkthrough policies, ERP access rights, and payment exception logs to classify Significant vs. Minor vs. non-FR items.',
      'Respond properly to CFO pressure regarding Management Letter recipients and mandatory SA 265 disclaimers.',
      'Draft a complete SA 265 Management Letter addressed to the Audit Committee (TCWG) and Management.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Revenue / PBT',
        value: '₹110.00 / ₹8.00 Cr',
        sublabel: 'Draft PBT = ₹800.00 Lakh',
      },
      {
        label: 'Planning Materiality Rule',
        value: '5% of Draft PBT',
        sublabel: 'Engagement benchmark (SA 320)',
      },
      {
        label: 'Key Governance Body',
        value: 'Audit Committee',
        sublabel: 'Those Charged with Governance (TCWG)',
      },
      {
        label: 'ERP Under Review',
        value: 'MedCore ERP v6',
        sublabel: '6 key user roles mapped in EX-02',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Iyer (Partner): "Never classify control notes in isolation from IT access tables and exception logs—and never let management keep Significant Deficiencies out of the Audit Committee’s hands."',
  },

  exhibits: [
    {
      id: 'sa265-ex-01',
      code: 'EX-01',
      title: 'FY 2025–26 Internal Control Walkthrough Notes & Planning Benchmark',
      category: 'Walkthrough Working Paper',
      date: '04 April 2026',
      kind: 'document',
      issuer: 'Audit Walkthrough Desk — Deshmukh & Associates',
      referenceNo: 'WP-SA265-WK-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents (1) Overall Materiality = 5% of ₹800.00 Lakh Draft PBT (= ₹40.00 Lakh), (2) Cashier holding both physical cash custody and monthly BRS preparation/approval (Significant Deficiency), (3) Office Manager stamping "PAID" instead of AP Clerk (Minor Deficiency), and (4) the < ₹1.00 Lakh expedited Procurement approval rule that looks benign until paired with EX-02 & EX-03.',
      summary:
        'Detailed process walkthrough notes covering Cash & Treasury, Accounts Payable Filing, and Procurement Limits alongside engagement materiality.',
      sections: [
        {
          heading: '1. Engagement Materiality & Draft Figures [Engagement Benchmark]',
          paragraphs: [
            'Draft FY 2025–26 Revenue: ₹110.00 Cr | Draft Operating Costs: ₹102.00 Cr | Draft Profit Before Tax (PBT): ₹8.00 Cr (₹800.00 Lakh).',
            'Firm Planning Materiality Benchmark (not a statutory limit): Overall Materiality (OM) = 5% of Draft PBT; Performance Materiality = 75% of OM.',
          ],
        },
        {
          heading: '2. Cash & Treasury Walkthrough (Treasury Desk)',
          paragraphs: [
            'Walkthrough confirmed that Treasury Cashier Sanjay Mane (USR-CS02) collects incoming counter cash/cheques, holds the main petty-cash vault key, AND independently prepares and finalises the monthly Bank Reconciliation Statement (BRS) in MedCore ERP without secondary review by the Finance Controller.',
          ],
        },
        {
          heading: '3. Accounts Payable & Procurement Walkthrough (Procurement & AP Desk)',
          paragraphs: [
            '• Filing Stamp Practice: Once a vendor bill clears automated 3-way match and NEFT/UTR payment, the Office Manager applies the physical “PAID” rubber stamp to archived printouts instead of the AP Clerk due to seating proximity.',
            '• Sub-₹1.00 Lakh Expedited Procurement Rule: To avoid delays on urgent lab spares when the Procurement Lead travels, Management permitted single Purchase Orders and invoices strictly below ₹1,00,000 (₹1.00 Lakh) to pass through ERP straight to payment scheduling on a single Senior Buyer approval without secondary Procurement Lead countersignature. IT management relied on this ₹1.00 Lakh threshold as an upper risk cap.',
          ],
        },
      ],
    },
    {
      id: 'sa265-ex-02',
      code: 'EX-02',
      title: 'MedCore ERP v6 User Access & Segregation-of-Duties Matrix (As at 31 Mar 2026)',
      category: 'ERP Access List',
      date: '05 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes TWO major SoD conflicts: (a) USR-CS02 Cashier has Cash Custody + BRS Approval, and (b) USR-SB04 Senior Buyer Rohan Kulkarni holds PO_CREATE + VM_EDIT (Vendor Bank Account Update) + GRN_POST (Goods Receipt Override)—which IT left active assuming EX-01’s ₹1.00 Lakh bill limit prevented material harm.',
      summary:
        'Active user role permissions across Treasury, Procurement, Stores, and Accounts Payable inside MedCore ERP.',
      unitNote:
        'Permissions extracted directly from MedCore ERP Security Log (no manual exclusions).',
      columns: [
        { key: 'userId', label: 'User ID', type: 'text', filterable: true },
        { key: 'roleHolder', label: 'Employee & Designation', type: 'text', filterable: true },
        { key: 'permissions', label: 'Assigned ERP Modules / Rights', type: 'text' },
        { key: 'capNote', label: 'Approval Ceiling / Review Note', type: 'text' },
      ],
      rows: [
        {
          userId: 'USR-CS02',
          roleHolder: 'Sanjay Mane — Treasury Cashier',
          permissions: 'CASH_CUSTODY · CHEQUE_RECEIPT · BRS_PREPARE · BRS_APPROVE',
          capNote: 'No secondary Finance Controller sign-off enabled on monthly BRS',
        },
        {
          userId: 'USR-SB04',
          roleHolder: 'Rohan Kulkarni — Senior Buyer',
          permissions: 'PO_CREATE · VM_EDIT (Vendor Master / Bank Edit) · GRN_POST (Override)',
          capNote: 'Single-approver cap set < ₹1,00,000; VM_EDIT & GRN_POST left from 2024 migration',
        },
        {
          userId: 'USR-FC01',
          roleHolder: 'Meenakshi Rao — Finance Controller',
          permissions: 'GL_VIEW · PAYMENT_RELEASE (> ₹1,00,000) · FS_CLOSE',
          capNote: 'Does not receive automated alerts for vouchers < ₹1,00,000 or vendor bank edits',
        },
        {
          userId: 'USR-AP03',
          roleHolder: 'Deepak Nair — Accounts Payable Clerk',
          permissions: 'INV_INDEX · 3WAY_MATCH_VIEW · ARCHIVE_LOG',
          capNote: 'Cannot edit Vendor Master or override GRN; physical PAID stamp delegated',
        },
        {
          userId: 'USR-OM01',
          roleHolder: 'Kavita Menon — Office Manager',
          permissions: 'ADMIN_ARCHIVE_STAMP (Physical Filing Only · No ERP Posting)',
          capNote: 'Zero financial transaction or master-data privileges in ERP',
        },
        {
          userId: 'USR-IT02',
          roleHolder: 'Arjun Shetty — ERP Admin',
          permissions: 'SYS_USER_PROVISION · PATCH_DEPLOY (Zero Business Posting)',
          capNote: 'Quarterly role changes logged cleanly',
        },
      ],
      footnote:
        'Audit Note: IT Admin confirmed VM_EDIT allows editing vendor bank details without dual approval for buyers provisioned prior to Jan 2025.',
    },
    {
      id: 'sa265-ex-03',
      code: 'EX-03',
      title: 'Fieldwork Control Exception & Payment Batch Log (FY 2025–26)',
      category: 'Exception Log',
      date: '07 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents 50 sequential split invoices to VND-884 NovaMed Components (₹94k–₹98k each, sitting cleanly beneath EX-01’s ₹1.00 Lakh limit) entered by USR-SB04 after changing VND-884’s bank account—totaling ₹48.00 Lakh (EXC-01 to EXC-04), exceeding ₹40.00 Lakh Overall Materiality! Also documents the Cashier BRS lag (₹5.20 Lakh) and zero-variance PAID stamp batch.',
      summary:
        'Summary of control exceptions extracted via CAAT and physical voucher vouching across Q1–Q4 FY 2025–26.',
      unitNote:
        'Amounts in ₹ Lakh. EXC-01 to EXC-04 tie to VND-884 NovaMed Components (USR-SB04).',
      columns: [
        { key: 'excId', label: 'Ref', type: 'text', filterable: true },
        { key: 'quarter', label: 'Period', type: 'text', filterable: true },
        { key: 'controlArea', label: 'Control / User Involved', type: 'text', filterable: true },
        { key: 'itemCount', label: 'Count', type: 'number', align: 'right' },
        { key: 'exposureLakh', label: 'Amount (₹ Lakh)', type: 'currency', align: 'right' },
        { key: 'remark', label: 'Fieldwork Verification Detail', type: 'text' },
      ],
      rows: [
        {
          excId: 'EXC-01',
          quarter: 'Q1 (Apr–Jun 25)',
          controlArea: 'VND-884 NovaMed · USR-SB04',
          itemCount: 12,
          exposureLakh: 11.52,
          remark:
            '12 sequential bills (₹96,000 avg, all < ₹1.00 Lakh); USR-SB04 edited VND-884 bank details & posted GRN override.',
        },
        {
          excId: 'EXC-02',
          quarter: 'Q2 (Jul–Sep 25)',
          controlArea: 'VND-884 NovaMed · USR-SB04',
          itemCount: 13,
          exposureLakh: 12.48,
          remark:
            '13 sequential bills (₹96,000 avg, all < ₹1.00 Lakh) bypassed secondary sign-off via self-posted GRN.',
        },
        {
          excId: 'EXC-03',
          quarter: 'Q3 (Oct–Dec 25)',
          controlArea: 'VND-884 NovaMed · USR-SB04',
          itemCount: 15,
          exposureLakh: 14.4,
          remark:
            '15 sequential bills (₹96,000 avg, all < ₹1.00 Lakh) routed to updated VND-884 account without Controller alert.',
        },
        {
          excId: 'EXC-04',
          quarter: 'Q4 (Jan–Mar 26)',
          controlArea: 'VND-884 NovaMed · USR-SB04',
          itemCount: 10,
          exposureLakh: 9.6,
          remark:
            '10 sequential bills (₹96,000 avg, all < ₹1.00 Lakh); forensic check pending on employee-linked bank account.',
        },
        {
          excId: 'EXC-05',
          quarter: 'Q1–Q4 Monthly',
          controlArea: 'Cash & BRS · USR-CS02',
          itemCount: 12,
          exposureLakh: 5.2,
          remark:
            'Monthly BRS delayed 14–22 days & self-approved by Cashier; ₹5.20 Lakh cash-in-transit / float difference cleared only in April.',
        },
        {
          excId: 'EXC-06',
          quarter: 'Q1–Q4 Filing',
          controlArea: 'AP PAID Stamp · USR-OM01',
          itemCount: 19,
          exposureLakh: 0,
          remark:
            'Office Manager stamped 19 settled bills "PAID"; all 19 matched 3-way ERP PO–GRN–UTR bank debits with ₹0.00 error.',
        },
      ],
      footnote:
        'Sum Check: Split-invoice exposure EXC-01 to EXC-04 (50 bills) = 11.52 + 12.48 + 14.40 + 9.60 = ₹48.00 Lakh.',
    },
    {
      id: 'sa265-ex-04',
      code: 'EX-04',
      title: 'CFO Correspondence — Management Letter Audience & Scope',
      category: 'Management Correspondence',
      date: '09 April 2026',
      kind: 'email',
      summary:
        'CFO Rakesh Nair asks the audit team to limit the SA 265 letter solely to Management and omit the Audit Committee.',
      isKeyEvidence: true,
      evidenceRationale:
        'Demonstrates explicit management pressure to suppress TCWG communication of Significant Deficiencies—directly violating SA 265’s mandatory requirement to communicate Significant Deficiencies in writing to Those Charged with Governance (Audit Committee).',
      subject: 'Confidential: Draft Controls Observations — Please Address to Management Only',
      thread: [
        {
          id: 'sa265-em-01',
          from: 'Rakesh Nair, CFO <rakesh.nair@indusmed.in>',
          to: 'Audit Senior, Deshmukh & Associates',
          cc: 'Meenakshi Rao (Finance Controller)',
          timestamp: '09 April 2026, 16:10 IST',
          body: [
            'Hi Team,',
            'I reviewed your preliminary notes on the Cashier’s BRS duty and Rohan Kulkarni’s legacy ERP permissions. We will clean up ERP roles and review the VND-884 invoices internally over Q1.',
            'Please address the SA 265 Management Letter solely to Meenakshi and me—there is no need to copy the Audit Committee (TCWG) or alarm independent directors at this stage when the financial statements themselves have not been modified.',
            'Thanks, Rakesh Nair',
          ],
        },
      ],
    },
    {
      id: 'sa265-ex-05',
      code: 'EX-05',
      title: 'Guest Reception Lounge Wi-Fi & Visitor Access Router Note',
      category: 'IT Facility Hygiene Note',
      date: '22 March 2026',
      kind: 'document',
      issuer: 'Facilities & Reception Desk — Bengaluru',
      referenceNo: 'IND-FAC-WIFI-26',
      isKeyEvidence: false,
      evidenceRationale:
        'Non-financial red herring: isolated visitor guest Wi-Fi password on a physically segregated ISP router has no connection to MedCore ERP financial reporting controls under SA 265.',
      summary:
        'IT facility ticket noting a simple 8-character guest Wi-Fi passphrase in the client reception lobby.',
      sections: [
        {
          heading: 'Isolated Visitor Network Note',
          paragraphs: [
            'The front-desk reception lounge provides visitors with guest internet access over a standalone retail broadband line (VLAN-GUEST) with a basic 8-character password ("Guest2026"). Network firewall testing confirmed complete physical and logical separation from the corporate MedCore ERP LAN.',
          ],
        },
      ],
    },
    {
      id: 'sa265-ex-06',
      code: 'EX-06',
      title: 'Annual Fire-Drill & First-Aid Cabinet Inspection Checklist (FY 2025–26)',
      category: 'Routine Safety Log',
      date: '29 March 2026',
      kind: 'document',
      issuer: 'Admin & Safety Officer — IndusMed Healthcare',
      referenceNo: 'IND-SAF-2026-04',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine workplace safety compliance distractor with zero relevance to financial reporting internal controls or SA 265.',
      summary:
        'Yearly plant evacuation drill timing and medical kit expiry sign-off sheet.',
      sections: [
        {
          heading: 'EHS Drill Compliance',
          paragraphs: [
            'Annual fire evacuation drill completed in 3 minutes 40 seconds across Assembly Wings A and B; all 14 first-aid kits were replenished and certified compliant through December 2026.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'sa265-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Materiality (5% of Draft PBT, ₹ Lakh)',
      prompt:
        'Using Draft Profit Before Tax and the firm benchmark in EX-01, calculate Overall Materiality for IndusMed Healthcare Equipments Ltd.’s FY 2025–26 audit.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 40.00).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 40,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['sa265-ex-01'],
      solutionSteps:
        'Draft PBT (EX-01) = ₹8.00 Crore = ₹800.00 Lakh. Applying the engagement benchmark of 5% × ₹800.00 Lakh = ₹40.00 Lakh Overall Materiality (with PM = 75% × ₹40.00 Lakh = ₹30.00 Lakh).',
      hints: {
        level1: 'Check EX-01 Section 1 for Draft PBT in ₹ Lakh and the firm percentage.',
        level2: 'Overall Materiality = 5% × ₹800.00 Lakh.',
        level3: '0.05 × 800 = ₹40.00 Lakh.',
      },
    },
    {
      id: 'sa265-calc-02',
      stage: 'testing',
      title: 'Aggregate Procurement Control-Bypass Exposure (EXC-01 to EXC-04, ₹ Lakh)',
      prompt:
        'Cross-check EX-01, EX-02, and EX-03 to calculate the total value of sequential sub-₹1.00 Lakh invoices processed under USR-SB04’s unsegregated permissions across Q1–Q4 (EXC-01 through EXC-04).',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 48.00).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 48,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['sa265-ex-01', 'sa265-ex-02', 'sa265-ex-03'],
      solutionSteps:
        'Summing the four quarterly VND-884 split-invoice batches in EX-03 (EXC-01 to EXC-04): ₹11.52 + ₹12.48 + ₹14.40 + ₹9.60 = ₹48.00 Lakh across 50 sub-₹1.00 Lakh vouchers.',
      hints: {
        level1: 'Filter or scan EX-03 for the rows linked to VND-884 / USR-SB04 (EXC-01 through EXC-04).',
        level2: 'Sum Q1 (₹11.52L) + Q2 (₹12.48L) + Q3 (₹14.40L) + Q4 (₹9.60L).',
        level3: '11.52 + 12.48 + 14.40 + 9.60 = ₹48.00 Lakh.',
      },
    },
    {
      id: 'sa265-calc-03',
      stage: 'testing',
      title: 'Amount by Which Aggregate Bypass Exposure Exceeds Overall Materiality (₹ Lakh)',
      prompt:
        'Compare the aggregate VND-884 control-bypass exposure computed above against Overall Materiality (₹40.00 Lakh) to quantify the excess over Overall Materiality.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 8.00).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 8,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['sa265-ex-01', 'sa265-ex-03'],
      solutionSteps:
        'Aggregate VND-884 split-invoice exposure (₹48.00 Lakh) − Overall Materiality (₹40.00 Lakh) = ₹8.00 Lakh above Overall Materiality.',
      hints: {
        level1: 'Subtract Overall Materiality (₹40.00 Lakh) from the EXC-01..04 aggregate.',
        level2: 'Excess = ₹48.00 Lakh − ₹40.00 Lakh.',
        level3: '48.00 − 40.00 = ₹8.00 Lakh.',
      },
    },
  ],

  decisions: [
    {
      id: 'sa265-dec-01',
      stage: 'risk-materiality',
      title: 'Classifying Treasury BRS, AP Filing Stamp & Guest Wi-Fi Under SA 265',
      context:
        'Your walkthrough notes (EX-01), access matrix (EX-02), exception log (EX-03), and facilities memo (EX-05) contain cash-reconciliation, filing-stamp, and visitor-router observations.',
      prompt:
        'Which classification correctly applies SA 265 across these three individual observations?',
      options: [
        {
          id: 'opt-a',
          text: 'Cashier BRS SoD = Significant Deficiency (written to TCWG); Office Mgr PAID stamp = Minor Deficiency; Guest Wi-Fi = not FR deficiency.',
        },
        {
          id: 'opt-b',
          text: 'All three items—Cashier BRS SoD, Office Manager PAID stamp delegation, and weak Guest Wi-Fi password—must be elevated jointly as Significant Deficiencies in the written Management Letter sent to the Audit Committee.',
        },
        {
          id: 'opt-c',
          text: 'Reception Guest Wi-Fi is a Significant ITGC Deficiency because any wireless router exposes MedCore ERP, whereas Cashier BRS approval without review is a Minor Deficiency once bank statements balance at year-end.',
        },
        {
          id: 'opt-d',
          text: 'Only the Office Manager PAID stamp lapse (19 invoices in EXC-06) requires written Audit Committee escalation because physical rubber-stamp delegation breaks formal voucher archival policy.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa265-ex-01', 'sa265-ex-02', 'sa265-ex-03'],
      weight: 1,
      standardReference: 'SA 265 (Identifying & Classifying Control Deficiencies)',
      debriefExplanation:
        'Under SA 265, Cashier Sanjay Mane holding cash custody + BRS preparation/approval creates severe fraud/concealment risk (Significant Deficiency -> written communication to TCWG). The Office Manager stamping "PAID" on already matched/paid vouchers carries zero financial error in EXC-06 (Minor Deficiency -> Management only). Isolated guest Wi-Fi in EX-05 has no link to financial reporting controls.',
      hints: {
        level1: 'Evaluate financial misstatement likelihood & magnitude for each control gap using EX-01, EX-02, and EX-03.',
        level2: 'Check whether VLAN-GUEST connects to MedCore ERP (EX-05), and whether EXC-06 caused any misstatement.',
        level3: 'Cashier BRS SoD = Significant; PAID stamp = Minor; Guest Wi-Fi = Not Financial Reporting.',
      },
    },
    {
      id: 'sa265-dec-02',
      stage: 'testing',
      title: 'Evaluating Interacting Control Weaknesses Across Walkthrough, Access & Exceptions',
      context:
        'In EX-01, single bills < ₹1.00 Lakh skip secondary procurement approval. In EX-02, USR-SB04 retains VM_EDIT and GRN_POST alongside PO_CREATE. EX-03 documents EXC-01 to EXC-04.',
      prompt:
        'How must the auditor evaluate these procurement and access findings under SA 265?',
      options: [
        {
          id: 'opt-a',
          text: 'Combine them: <₹1L single-approver + legacy Buyer rights enabled ₹48.00L self-approved VND-884 splits (>₹40.00L OM) = Significant Deficiency.',
        },
        {
          id: 'opt-b',
          text: 'Classify both items strictly as separate Minor Deficiencies because every individual voucher paid to VND-884 (₹96,000 average) remained below the Board-approved ₹1.00 Lakh dual-approval cap and below ₹40.00 Lakh OM.',
        },
        {
          id: 'opt-c',
          text: 'Ignore USR-SB04’s VM_EDIT and GRN_POST rights in the Management Letter because EX-02 notes those permissions were carried over unintentionally from a 2024 stock-take ERP migration rather than active fraud policy.',
        },
        {
          id: 'opt-d',
          text: 'Exclude EXC-01 through EXC-04 from internal control reporting altogether and classify only the Office Manager’s physical PAID stamp as an entity-level control failure.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa265-ex-01', 'sa265-ex-02', 'sa265-ex-03'],
      weight: 1.5,
      standardReference: 'SA 265 (Evaluating Combination of Deficiencies)',
      debriefExplanation:
        'SA 265 explicitly requires evaluating whether a combination of deficiencies constitutes a Significant Deficiency. By cross-checking EX-01 (< ₹1.00 Lakh rule), EX-02 (VM_EDIT + GRN_POST on USR-SB04), and EX-03 (50 split invoices = ₹48.00 Lakh > ₹40.00 Lakh OM), two individually small weaknesses combined into a critical material fraud exposure.',
      hints: {
        level1: 'What happens when the person creating POs < ₹1.00 Lakh can also change vendor bank accounts (EX-02) and override GRNs?',
        level2: 'Check the cumulative rupee total of EXC-01..04 in EX-03 against ₹40.00 Lakh Overall Materiality.',
        level3: 'Treat the combined < ₹1.00 Lakh rule + USR-SB04 ERP SoD breach (₹48.00 Lakh exposure) as a Significant Deficiency.',
      },
    },
    {
      id: 'sa265-dec-03',
      stage: 'confrontation',
      title: 'Addressing CFO Rakesh Nair’s Demand to Exclude the Audit Committee (TCWG)',
      context:
        'In EX-04, CFO Rakesh Nair acknowledges the control findings and promises Q1 cleanup, but asks you to address the Management Letter strictly to Management and leave out the Audit Committee.',
      dialogue: [
        {
          speaker: 'Rakesh Nair',
          role: 'Chief Financial Officer, IndusMed Healthcare Equipments Ltd.',
          statement:
            'Your audit opinion on the financial statements isn’t even modified yet—we will fix Rohan Kulkarni’s ERP permissions and review the Cashier’s BRS next quarter. Address the SA 265 letter to Management only so the Audit Committee isn’t alarmed.',
        },
      ],
      prompt: 'What does SA 265 require regarding recipients of this written communication?',
      options: [
        {
          id: 'opt-a',
          text: 'Decline: SA 265 requires timely written report of Significant Deficiencies to TCWG (Audit Committee) & Management even if opinion is unmodified.',
        },
        {
          id: 'opt-b',
          text: 'Agree to send the letter solely to Management for 90 days and elevate to the Audit Committee only if the same ERP access gaps still appear during next year’s statutory audit.',
        },
        {
          id: 'opt-c',
          text: 'Read out both Significant Deficiencies orally at the CFO’s quarterly wrap-up meeting and omit written communication to TCWG once Management commits to an internal IT remediation timetable.',
        },
        {
          id: 'opt-d',
          text: 'Substitute a formal SA 580 management representation letter promising ERP remediation in place of issuing any written SA 265 Management Letter to either Management or TCWG.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa265-ex-04'],
      weight: 1.5,
      standardReference: 'SA 265 (Mandatory Written Communication to TCWG)',
      debriefExplanation:
        'Under SA 265, the auditor MUST communicate Significant Deficiencies in internal control in writing on a timely basis to Those Charged with Governance (here, the Audit Committee) as well as appropriate Management—regardless of whether the audit opinion is modified or Management promises future remediation.',
      hints: {
        level1: 'Does an unmodified financial statement opinion excuse omitting the Audit Committee under SA 265?',
        level2: 'Can oral notice or Management-only letters replace written communication to TCWG for Significant Deficiencies?',
        level3: 'Refuse CFO Nair’s request and issue the written Management Letter to the Audit Committee (TCWG) and Management.',
      },
    },
    {
      id: 'sa265-dec-04',
      stage: 'confrontation',
      title: 'Mandatory Elements & Disclaimers in the SA 265 Management Letter',
      context:
        'Engagement Partner Meera Iyer asks you to finalise the structure of the written SA 265 Management Letter before dispatch to IndusMed’s Audit Committee and CFO.',
      dialogue: [
        {
          speaker: 'Engagement Partner Meera Iyer',
          role: 'Engagement Partner, Deshmukh & Associates',
          statement:
            'Make sure our Management Letter doesn’t read like a casual email—verify that every mandatory SA 265 clause is covered and our Minor finding isn’t mixed up carelessly.',
        },
      ],
      prompt: 'Which structure satisfies SA 265’s mandatory written communication rules?',
      options: [
        {
          id: 'opt-a',
          text: 'Include: (1) both Significant Deficiencies + potential effects; (2) context + SA 265 scope disclaimer (not IC opinion); Minor item to Mgmt only.',
        },
        {
          id: 'opt-b',
          text: 'Include solely a one-line recommendation to disable USR-SB04’s permissions without describing potential financial effects or adding any scope disclaimer regarding internal control effectiveness.',
        },
        {
          id: 'opt-c',
          text: 'Certify inside the Management Letter that, except for the Cashier BRS and VND-884 issues, IndusMed’s remaining internal controls operated at 100% effectiveness throughout FY 2025–26.',
        },
        {
          id: 'opt-d',
          text: 'Include the Reception Guest Wi-Fi note (EX-05) and Annual Fire-Drill Checklist (EX-06) as primary Significant Deficiencies while omitting the mandatory SA 265 purpose disclaimer.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa265-ex-01', 'sa265-ex-02', 'sa265-ex-03', 'sa265-ex-04'],
      weight: 1,
      standardReference: 'SA 265 (Required Contents & Scope Disclaimer)',
      debriefExplanation:
        'SA 265 requires the written communication to include: (a) a description of the Significant Deficiencies and an explanation of their potential effects, and (b) sufficient information to enable TCWG/Management to understand the context—explicitly stating that the audit’s purpose was to express an opinion on the financial statements and NOT to express an opinion on internal control effectiveness. Minor deficiencies go to appropriate Management.',
      hints: {
        level1: 'Check the three core elements required in every written SA 265 letter (description, potential effects, and scope/purpose disclaimer).',
        level2: 'Should an auditor give a negative/100% assurance certification on all remaining internal controls inside an SA 265 letter?',
        level3: 'Select Option A covering both Significant Deficiencies, potential effects, the SA 265 scope disclaimer, and separate Management handling of Minor items.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Cross-verify control items across Walkthrough Notes (EX-01), ERP Access Matrix (EX-02), Exception Log (EX-03), and Facilities Note (EX-05), then record structured SA 265 findings.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 'sa265-smp-01',
        referenceCode: 'CTL-TREAS',
        area: 'Cash & Bank Reconciliation',
        description: 'Treasury Cashier (USR-CS02) — Cash Custody vs. Monthly BRS Check',
        recordedAmountLabel: '₹5.20 Lakh lag',
        vouchingResult:
          'SIGNIFICANT DEFICIENCY: EX-01 & EX-02 confirm USR-CS02 holds cash/cheque custody AND prepares/approves BRS with no Controller sign-off; EX-03 (EXC-05) shows 14–22 day BRS delays & ₹5.20 Lakh transit/float discrepancy.',
        linkedExhibitId: 'sa265-ex-02',
        hasException: true,
      },
      {
        id: 'sa265-smp-02',
        referenceCode: 'CTL-PROC',
        area: 'Procurement & ERP Rights',
        description: 'Sub-₹1.00 Lakh Rule (EX-01) & USR-SB04 Rights (EX-02) vs. EXC-01..04 (EX-03)',
        recordedAmountLabel: '₹48.00 Lakh (50 bills)',
        vouchingResult:
          'EXCEPTION: EX-01 waives dual approval below ₹1.00 Lakh; EX-02 leaves USR-SB04 with PO_CREATE + VM_EDIT + GRN_POST; EX-03 shows 50 split VND-884 invoices (₹96k avg) after vendor bank edit totaling ₹48.00 Lakh (> ₹40.00 Lakh OM).',
        linkedExhibitId: 'sa265-ex-03',
        hasException: true,
      },
      {
        id: 'sa265-smp-03',
        referenceCode: 'CTL-FILE',
        area: 'AP Archive Stamp',
        description: 'Office Manager "PAID" Stamp on Matched Invoices (EXC-06)',
        recordedAmountLabel: '19 bills / ₹0.00 error',
        vouchingResult:
          'MINOR DEFICIENCY: EX-01 & EX-02 show USR-OM01 has zero ERP posting rights; EX-03 (EXC-06) confirms all 19 invoices cleared 3-way match & UTR debit cleanly with ₹0.00 misstatement.',
        linkedExhibitId: 'sa265-ex-03',
        hasException: false,
      },
      {
        id: 'sa265-smp-04',
        referenceCode: 'CTL-WIFI',
        area: 'Reception Facilities',
        description: 'Guest Lounge Wi-Fi Router Password Check (EX-05)',
        recordedAmountLabel: 'Non-FR Item',
        vouchingResult:
          'NOT FINANCIAL REPORTING: EX-05 confirms VLAN-GUEST runs on an isolated visitor line physically separated from MedCore ERP LAN.',
        linkedExhibitId: 'sa265-ex-05',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'sa265-fnd-01',
        title: 'Finding 1 — Combined Procurement & Access Control Deficiency (EX-01 + EX-02 + EX-03)',
        prompt:
          'Document how the two procurement/IT observations across EX-01 and EX-02 interact in EX-03 and why they rise to a Significant Deficiency.',
        conditionPlaceholder: 'Cite EX-01 <₹1.00L rule, EX-02 USR-SB04 rights, and EX-03 ₹48.00L...',
        criteriaPlaceholder: 'Cite SA 265 evaluation of interacting/combined deficiencies...',
        effectPlaceholder: 'Compare ₹48.00L vs ₹40.00L OM and state mandatory TCWG action...',
        modelCondition:
          'EX-01 exempts POs/bills < ₹1.00 Lakh from secondary approval, while EX-02 leaves USR-SB04 holding PO_CREATE, VM_EDIT (vendor bank edit), and GRN_POST—allowing 50 split VND-884 invoices in EX-03 totaling ₹48.00 Lakh.',
        modelCriteria:
          'Under SA 265, individually minor control weaknesses must be evaluated in combination; when combined exposure is material, they form a Significant Deficiency.',
        modelEffect:
          'Creates a ₹48.00 Lakh unauthorized payout exposure (₹8.00 Lakh above ₹40.00 Lakh OM), requiring urgent written reporting to the Audit Committee and forensic verification.',
      },
      {
        id: 'sa265-fnd-02',
        title: 'Finding 2 — Treasury SoD & Governance Communication Protocol (SA 265)',
        prompt:
          'Document the Cashier BRS deficiency and specify proper SA 265 reporting recipients and clauses against CFO Nair’s email.',
        conditionPlaceholder: 'State USR-CS02 SoD & ₹5.20L lag + CFO request to omit TCWG...',
        criteriaPlaceholder: 'State SA 265 written communication to TCWG & scope disclaimer...',
        effectPlaceholder: 'State Audit Committee letter + separate Management note on PAID stamp...',
        modelCondition:
          'USR-CS02 holds cash custody and prepares/approves BRS without Controller review (EXC-05: 14–22 day lag, ₹5.20 Lakh), while CFO Nair (EX-04) asks to omit the Audit Committee.',
        modelCriteria:
          'SA 265 requires written communication of Significant Deficiencies on a timely basis to TCWG (Audit Committee) and Management, including potential effects and the SA 265 scope disclaimer.',
        modelEffect:
          'Deliver the formal SA 265 Management Letter to the Audit Committee & CFO covering both Significant Deficiencies; communicate the Minor PAID-stamp lapse only to Management.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'sa265-wq-01',
      title: 'Draft the SA 265 Management Letter (Audit Committee & Management)',
      prompt:
        'Draft a formal SA 265 Management Letter addressed appropriately for IndusMed Healthcare Equipments Ltd. (FY 2025–26): (1) include proper addressees and the mandatory SA 265 scope/purpose disclaimer; (2) describe each Significant Deficiency uncovered across EX-01, EX-02, and EX-03, explain their potential financial effects (including exact rupee figures), and provide actionable remediation; and (3) state briefly how the Minor Deficiency (PAID stamp) and non-financial items (Guest Wi-Fi) are handled.',
      guidanceNote:
        'Address the Audit Committee (TCWG) & Management; include SA 265 disclaimer, USR-CS02 Cashier BRS SoD (₹5.20 Lakh lag), combined USR-SB04 + <₹1.00 Lakh split-invoice breach (₹48.00 Lakh > ₹40.00 Lakh OM), remediation, and separate Management treatment for the Minor PAID-stamp item.',
      recommendedWords: '210–310 words',
      minWordCount: 147,
      modelAnswer: [
        'INDEPENDENT AUDITOR’S MANAGEMENT LETTER (SA 265)',
        'To: The Audit Committee (Those Charged with Governance) & Management, IndusMed Healthcare Equipments Ltd.',
        '1. Purpose & Mandatory Scope Disclaimer (SA 265):',
        'In connection with our audit of the financial statements for FY 2025–26 (Overall Materiality: ₹40.00 Lakh), we considered internal control relevant to financial reporting solely to design appropriate audit procedures—and NOT for expressing an opinion on the effectiveness of internal control. Accordingly, we do not express an opinion on internal control effectiveness.',
        '2. Significant Deficiencies Requiring Governance Attention:',
        '• Deficiency A — Combined Procurement Limit & ERP Access Breach (₹48.00 Lakh Exposure): Single invoices below ₹1.00 Lakh bypass secondary Procurement Lead approval (EX-01), while Senior Buyer USR-SB04 retains Vendor Bank Edit (VM_EDIT) and GRN Override (GRN_POST) alongside PO creation (EX-02). Combined, these permitted 50 split invoices to VND-884 totaling ₹48.00 Lakh (> ₹40.00 Lakh OM) after a bank-detail change (EX-03). Potential Effect: Fictitious vendor payouts and unrecorded asset misappropriation. Recommendation: Immediately revoke VM_EDIT/GRN_POST from Buyers, require dual sign-off on vendor bank edits, and flag split invoices to the Finance Controller.',
        '• Deficiency B — Lack of Segregation in Cash & Bank Reconciliations: Cashier USR-CS02 holds cash custody and self-approves monthly BRS (EXC-05: 14–22 day delays, ₹5.20 Lakh lag). Potential Effect: Concealment of cash skimming or lapping. Recommendation: Enforce independent monthly Finance Controller review and sign-off on BRS.',
        '3. Minor Deficiency & Non-Financial Matters:',
        'The Office Manager applying the physical “PAID” stamp (EXC-06, ₹0.00 variance) is a Minor Deficiency communicated separately to Management; isolated Reception Guest Wi-Fi (EX-05) falls outside financial reporting controls.',
      ],
      keyTerms: [
        { term: 'Audit Committee', aliases: ['TCWG', 'Governance'], rubricPointId: 'sa265-r1', minOccurrences: 1 },
        { term: 'SA 265', aliases: ['effectiveness', 'opinion on internal control'], rubricPointId: 'sa265-r1', minOccurrences: 1 },
        { term: '48.00', aliases: ['48 Lakh', 'VND-884', 'USR-SB04'], rubricPointId: 'sa265-r2', minOccurrences: 1 },
        { term: 'Cashier', aliases: ['BRS', 'USR-CS02', 'segregation'], rubricPointId: 'sa265-r3', minOccurrences: 1 },
        { term: 'Minor', aliases: ['PAID stamp', 'Management'], rubricPointId: 'sa265-r4', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'sa265-r1',
          criterion: 'Proper Addressees (TCWG + Management) & SA 265 Scope Disclaimer',
          detail:
            'Addresses the Audit Committee (TCWG) & Management directly and includes the SA 265 disclaimer (audit conducted for FS opinion, not internal control effectiveness).',
          maxPoints: 6,
        },
        {
          id: 'sa265-r2',
          criterion: 'Combined Procurement/Access Significant Deficiency (₹48.00 Lakh)',
          detail:
            'Links EX-01 (<₹1.00 Lakh rule), EX-02 (USR-SB04 VM_EDIT + GRN_POST), and EX-03 (₹48.00 Lakh VND-884 split bills > ₹40.00 Lakh OM), states potential fraud effect, and recommends ERP remediation.',
          maxPoints: 7,
        },
        {
          id: 'sa265-r3',
          criterion: 'Treasury Cashier BRS SoD Significant Deficiency & Effects',
          detail:
            'Describes Cashier USR-CS02 cash custody + self-approved BRS (₹5.20 Lakh lag), explains concealment/skimming risk, and recommends independent Controller review.',
          maxPoints: 6,
        },
        {
          id: 'sa265-r4',
          criterion: 'Handling of Minor Deficiency vs. Non-Financial Red Herrings',
          detail:
            'Classifies the PAID stamp lapse as Minor (to appropriate Management only) and properly excludes Guest Wi-Fi / Fire Drill as non-financial.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Format as a real Management Letter: Addressee -> SA 265 Disclaimer -> Two Significant Deficiencies (with Effects + Recommendations) -> Minor Deficiency handling.',
        level2:
          'Make sure you show how EX-01 + EX-02 + EX-03 combine into ₹48.00 Lakh (> ₹40.00 Lakh OM) alongside the Cashier BRS SoD gap.',
        level3:
          'Address Audit Committee & Management, quote ₹48.00 Lakh / ₹40.00 Lakh OM and ₹5.20 Lakh BRS lag, include the SA 265 scope disclaimer, and separate the Minor PAID-stamp item.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'sa265-iss-01',
      title: 'Cross-Exhibit Twist — Two Small Weaknesses Combining Into a ₹48.00 Lakh Breach (EX-01 + EX-02 + EX-03)',
      summary:
        'Cross-checked EX-01 (< ₹1.00 Lakh single-approver rule) with EX-02 (USR-SB04 holding VM_EDIT + GRN_POST) and EX-03 (50 split VND-884 bills totaling ₹48.00 Lakh > ₹40.00 Lakh OM), identifying a Significant Deficiency created by combining individually small weaknesses.',
      provingExhibitIds: ['sa265-ex-01', 'sa265-ex-02', 'sa265-ex-03'],
      standardReference: 'SA 265 (Evaluating Combinations of Control Deficiencies)',
      detectionDecisionIds: ['sa265-dec-02'],
      detectionCalculationIds: ['sa265-calc-02', 'sa265-calc-03'],
      detectionRequiredExhibitIds: ['sa265-ex-01', 'sa265-ex-02', 'sa265-ex-03'],
    },
    {
      id: 'sa265-iss-02',
      title: 'Treasury Segregation-of-Duties & Classification of Minor / Non-FR Items',
      summary:
        'Classified Cashier cash custody + self-approved BRS (₹5.20 Lakh lag) as a Significant Deficiency, Office Manager PAID stamp (₹0.00 error) as Minor, and isolated Guest Wi-Fi as non-financial.',
      provingExhibitIds: ['sa265-ex-01', 'sa265-ex-02', 'sa265-ex-03'],
      standardReference: 'SA 265 & SA 315',
      detectionCalculationIds: ['sa265-calc-01'],
      detectionDecisionIds: ['sa265-dec-01'],
    },
    {
      id: 'sa265-iss-03',
      title: 'Mandatory Written Communication to Audit Committee (TCWG) & Scope Disclaimer',
      summary:
        'Rejected CFO Nair’s demand to omit the Audit Committee and included the mandatory SA 265 scope disclaimer, potential effects, and practical remediation recommendations.',
      provingExhibitIds: ['sa265-ex-04'],
      standardReference: 'SA 265 (Written Communication to TCWG & Required Contents)',
      detectionDecisionIds: ['sa265-dec-03', 'sa265-dec-04'],
    },
  ],

  followUpQuestions: [
    {
      id: 'sa265-fu-01',
      question:
        'Under SA 265, can a combination of several minor internal control weaknesses constitute a Significant Deficiency? Illustrate using an approval-threshold and ERP access example.',
      standardReference: 'SA 265 (Evaluating Combined Deficiencies)',
      suggestedAnswer:
        'Yes. Under SA 265, the auditor evaluates not only individual deficiencies but whether a combination of deficiencies creates a reasonable possibility of a material misstatement. For instance, allowing single-approver POs under ₹1.00 Lakh (EX-01) while leaving Vendor Bank Edit and GRN Override rights with a Buyer (EX-02) enabled ₹48.00 Lakh of split invoices exceeding ₹40.00 Lakh Overall Materiality.',
    },
    {
      id: 'sa265-fu-02',
      question:
        'Why is an auditor prohibited from accepting a CFO’s request to send Significant Deficiencies solely to Management instead of the Audit Committee?',
      standardReference: 'SA 265 & SA 260 (Communication to TCWG)',
      suggestedAnswer:
        'SA 265 mandates that Significant Deficiencies be communicated in writing on a timely basis directly to Those Charged with Governance (Audit Committee) as well as appropriate Management. Sending them only to Management allows executives who may be part of control overrides to conceal governance-level risks from independent directors.',
    },
    {
      id: 'sa265-fu-03',
      question:
        'What scope disclaimer must accompany every written SA 265 communication of Significant Deficiencies, and why?',
      standardReference: 'SA 265 (Contents of Written Communication)',
      suggestedAnswer:
        'The letter must explicitly clarify that the audit was conducted to express an opinion on the financial statements—not to express an opinion on the effectiveness of internal control—and that matters reported are limited to deficiencies identified during the audit that the auditor concluded merit TCWG’s attention. This prevents readers from misinterpreting the letter as comprehensive ICFR certification.',
    },
  ],
};
