import type { InterCaseDefinition } from './types';

export const SPECIALIZED_WARROOM_EXTENSION: InterCaseDefinition = {
  id: 'audit-desk-warroom-pack',
  clientId: 'warroom-multitask',
  caseCode: 'CASE-INTER-WAR12',
  title: 'The Audit War Room — Multi-Track Evidence Pack & Root-Cause Investigation',
  subtitle:
    'Day 12 Fieldwork Triage · Ticket Evidence Packs across Debtors/AP, Inventory/Bank & IT Controls',
  auditType: 'Statutory Audit · Multi-Track Fieldwork Simulation (CA Intermediate)',
  mode: 'inter',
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
    conceptRefresher: {
      title: 'Day 12 Multi-Track Triage & Evidence Integration (SA 315 · SA 330 · SA 500 · SA 230)',
      summary:
        'Under tight partner deadlines, audit triage requires completing high-risk procedures first while reading the underlying source schedules carefully rather than relying on verbal staff summaries.',
      keyPoints: [
        'Track Priority (SA 315 / SA 330): High-risk cash restrictions and physical inventory tampering take precedence over routine policy reviews, while third-party confirmations are dispatched early so replies arrive while other work runs.',
        'Control Exception vs. Substantive Misstatement: A missing approval signature is a control deficiency; whether a financial statement misstatement exists depends on corroborating delivery evidence (GRNs, subsequent clearances, and physical counts).',
        'IT General Controls & Management Override (SA 315 / SA 240): Routine IT policy slippage differs sharply from privileged emergency user sessions that temporarily bypass automated application controls or post direct ledger adjustments.',
        'Written Partner Reporting (SA 230 / SA 260): Never certify a working paper as clean when material bank restrictions, count alterations, or unsupported vendor disbursements remain unresolved.',
      ],
      references: ['SA 315', 'SA 330', 'SA 500', 'SA 501', 'SA 505', 'SA 240', 'SA 230'],
      penaltyPoints: 3,
    },
    hintLevelPenalties: [1, 1, 2],
    stageHints: {
      'exhibit-room': {
        level1:
          'Read past the verbal interview notes in EX-04 and inspect every line of the source tables in EX-01, EX-02, and EX-03.',
        level2:
          'Compare reference codes inside EX-01 (AP override register) and EX-02 (Bin 14 perpetual movement log) with Part 2 of EX-03.',
        level3:
          'Flag EX-01, EX-02, EX-03, and EX-04 as active audit evidence; EX-05 (Payroll/PF) and EX-06 (Utility/ISO) reconcile cleanly.',
      },
      'risk-materiality': {
        level1:
          'Distinguish between the three CFO-approved AP vouchers by checking which ones lack a Goods Receipt Note (GRN).',
        level2:
          'For Cash and Cash Equivalents, separate the current account balance from any Fixed Deposit carrying a formal bank lien.',
        level3:
          'Only PV-2603-881 and PV-2603-907 lack GRNs (26.50 + 18.00); deduct the Rs 50.00 lakh BG margin FD from Rs 192.50 lakh Draft Note 11 cash.',
      },
      testing: {
        level1:
          'Check every ticket sample item against its source exhibit before recording Condition, Criteria, and Effect.',
        level2:
          'Look closely at the timestamps and change-ticket numbers in EX-01, EX-02, and EX-03 rather than stopping at IT Manager Vikram’s verbal summary.',
        level3:
          'Aggregate Rs 50.00 lakh (FD lien) + Rs 8.10 lakh (Bin 14 overstatement) + Rs 44.50 lakh (missing-GRN AP outflows), and verify Bin 14 at 1,240 bales x Rs 4,500.',
      },
      confrontation: {
        level1:
          'Evaluate Partner Ravi’s verbal shortcut against SA 230 documentation sufficiency and third-party corroboration.',
        level2:
          'A working paper cannot be marked clean when restricted bank cash, altered count sheets, and super-user overrides remain open.',
        level3:
          'Decline to clear WP-WAR cleanly; escalate all quantified exceptions and system override trails in an urgent Status Memo to Partner Engagement Partner Ravi Sharma.',
      },
      'written-report': {
        level1:
          'Organise the Status Memo by Track Status, Quantified Exceptions, Root-Cause Control Impact, and Day 13 Next Steps.',
        level2:
          'Include exact figures (Rs 2.41 Cr confirmations, Rs 50.00 L pledge, Rs 8.10 L Bin 14, Rs 44.50 L unsupported AP) and system user IDs/tickets.',
        level3:
          'Address the memo directly to Engagement Partner Ravi Sharma, explain why ERP-SUPER-01 overrides undermine automated controls across operations, and request Day 13 forensic/RPT follow-up.',
      },
    },
  },
  briefing: {
    clientName: 'Kaveri Spinning Mills Ltd. — Day 12 Audit War Room',
    entityProfile:
      'Listed mid-sized cotton & blended yarn manufacturer (FY 2025-26 Statutory Audit) · Overall Materiality Rs 60.00 lakh (PM Rs 45.00 lakh)',
    roleTitle: 'Audit Senior (Covering for Arjun Nair on Emergency Leave)',
    reportingPeriod: 'Fieldwork Day 12 (Accounts for Year Ended 31 March 2026)',
    applicableStandards: [
      'SA 315 & SA 330 (Risk Assessment & Responses)',
      'SA 500, SA 501 & SA 505 (Audit Evidence, Inventory & Confirmations)',
      'SA 240 (Fraud & Management Override)',
      'SA 230 (Audit Documentation)',
      'Schedule III, Companies Act, 2013',
    ],
    background: [
      'On Day 12 of the Kaveri Spinning audit, Associate Arjun Nair left on emergency family leave, leaving WP-WAR incomplete across three active Kanban tracks: Track A (Debtors & Accounts Payable), Track B (Inventory & Deccan Commercial Bank), and Track C (IT General Controls).',
      'Senior Engagement Partner Engagement Partner Ravi Sharma wants the draft Day 12 file on his desk by tomorrow morning. While the original War Room board tracks high-level token allocation (10 Time Tokens), the raw supporting schedules, ERP export logs, bank statements, and interview transcripts behind every Kanban ticket have now arrived in the evidence room.',
      'Your task is to examine the full underlying evidence pack across all three tracks, separate clean reconciliations and routine distractors from genuine misstatements, reconcile every rupee figure, and deliver an evidence-backed Day 12 Status Memorandum to Engagement Partner Ravi Sharma.',
    ],
    objectives: [
      'Inspect Exhibits EX-01 through EX-06 and separate active audit anomalies from routine clean schedules.',
      'Reconcile Track A debtor confirmations (Rs 241.00 lakh / Rs 2.41 Cr) and distinguish control overrides from unsupported AP disbursements.',
      'Verify Track B physical Bin 14 inventory records (Rs 680.00 lakh total inventory) and unrestricted cash balances under Deccan Commercial Bank statements.',
      'Evaluate Track C ERP access and change-control exports alongside verbal staff representations.',
      'Draft a formal Day 12 Status Memorandum to Partner Engagement Partner Ravi Sharma detailing quantified exposures and immediate Day 13 procedures.',
    ],
    financialSnapshot: [
      {
        label: 'Overall Materiality',
        value: 'Rs 60.00 L',
        sublabel: 'PM (75%): Rs 45.00 L',
      },
      {
        label: 'Track A Priority Debtors',
        value: 'Rs 241.00 L',
        sublabel: 'Rs 2.41 Cr of Rs 18.40 Cr TB',
      },
      {
        label: 'Track A CFO Override Batch',
        value: 'Rs 64.00 L',
        sublabel: '3 direct CFO-approved vouchers',
      },
      {
        label: 'Track B Draft Note 11 Cash',
        value: 'Rs 192.50 L',
        sublabel: 'Deccan Commercial Bank Current A/c + Fixed Deposit',
      },
    ],
    partnerMemo:
      'Memo from Engagement Partner Ravi Sharma (Day 12, 09:30 IST): "Arjun is out today. You hold 10 Time Tokens on the War Room board, and every ticket now has its full underlying backup pack attached. Don’t just skim summaries—verify the actual tables and logs before you report back to me tonight."',
  },
  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      title: 'Track A Evidence Pack — Top Debtors Confirmations & CFO AP Override Register',
      category: 'Track A · Debtors & AP',
      date: '2026-04-12',
      kind: 'table',
      summary:
        'Positive confirmation log for the Rs 241.00 lakh (Rs 2.41 Cr) priority debtor batch plus the March 2026 Accounts Payable override voucher register pulled during Suresh’s interview.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves that Coimbatore Loom Works’ Rs 2.50 L variance is a clean timing cheque (#409182) while exposing two missing-GRN Sri Balaji Traders payments totaling Rs 44.50 L processed under change tickets IT-4092 and IT-4115.',
      unitNote: 'Amounts in Rs lakh · Total Trade Receivables TB = Rs 1,840.00 lakh (Rs 18.40 Cr)',
      columns: [
        { key: 'ref', label: 'Ticket / Ref', type: 'text', filterable: true },
        { key: 'party', label: 'Counterparty / Track Item', type: 'text', filterable: true },
        { key: 'bookAmt', label: 'Book / Voucher (Rs L)', type: 'number', align: 'right' },
        { key: 'corroboration', label: 'Confirmation / GRN Status', type: 'text' },
        { key: 'controlNote', label: 'Approval & ERP Ref', type: 'text' },
      ],
      rows: [
        {
          ref: 'DEBT-01',
          party: 'Sri Balaji Traders (Debtor Balance)',
          bookAmt: 118.0,
          corroboration: 'Confirmed Rs 118.00 L (Positive reply received; note dual vendor ID VND-104 in AP)',
          controlNote: 'Track A Task 1/2 · Dispatched Turn 1',
        },
        {
          ref: 'DEBT-02',
          party: 'Vardhman Textiles Pvt. Ltd.',
          bookAmt: 54.0,
          corroboration: 'Confirmed Rs 54.00 L cleanly by Finance Controller',
          controlNote: 'Track A Task 1/2 · Clean',
        },
        {
          ref: 'DEBT-03',
          party: 'Coimbatore Loom Works',
          bookAmt: 42.0,
          corroboration: 'Confirmed Rs 39.50 L · Diff Rs 2.50 L = Chq #409182 dated 29 Mar 2026',
          controlNote: 'Verify Apr bank clearance',
        },
        {
          ref: 'DEBT-04',
          party: 'Narmada Spinners LLP',
          bookAmt: 27.0,
          corroboration: 'Confirmed Rs 27.00 L cleanly by Managing Partner',
          controlNote: 'Track A Task 1/2 · Clean',
        },
        {
          ref: 'PV-2603-881',
          party: 'Sri Balaji Traders (VND-104) · 18 Mar 13:24',
          bookAmt: 26.5,
          corroboration: 'GRN-NULL (No Goods Receipt Note on file; paid RTGS UTR-88192 on 19 Mar)',
          controlNote: 'CFO Override (MD bypassed) · Change Ref IT-4092',
        },
        {
          ref: 'PV-2603-894',
          party: 'Meenakshi Packaging Co. (VND-119) · 24 Mar 16:05',
          bookAmt: 19.5,
          corroboration: 'GRN-4412 matched · Physical cartons verified in Store B',
          controlNote: 'CFO Approval (MD travelling) · Clean delivery',
        },
        {
          ref: 'PV-2603-907',
          party: 'Sri Balaji Traders (VND-104) · 28 Mar 21:42',
          bookAmt: 18.0,
          corroboration: 'GRN-NULL (No Goods Receipt Note on file; paid RTGS UTR-90741 on 29 Mar)',
          controlNote: 'CFO Override (MD bypassed) · Change Ref IT-4115',
        },
      ],
      footnote:
        'Reconciliation check: Priority Debtors Subtotal (DEBT-01..04) = Rs 241.00 lakh (Rs 2.41 Cr). CFO-Approved Override Vouchers Subtotal (PV-2603-881, 894, 907) = Rs 64.00 lakh.',
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      title: 'Track B Evidence Pack — Bin 14 Count & Movement Register + Deccan Commercial Bank Statement',
      category: 'Track B · Inventory & Bank',
      date: '2026-04-12',
      kind: 'table',
      summary:
        'Physical count vs. perpetual ERP stock movements for Bin 14 (Combed Ring-Spun Yarn @ Rs 4,500/bale) and comparison bins, together with the certified March 2026 Deccan Commercial Bank Statement and early April clearing extract.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes Bin 14’s Rs 8.10 L overstatement (1,240 physical vs. 1,420 whiteout/ERP via manual journal STJ-2603-19 under ref IT-4118), reveals the undisclosed Rs 50.00 L BG margin lien (DCB-BG-908), and clears Cheque #409182 on 02 Apr 2026.',
      unitNote: 'Total Inventory across 24 bins = Rs 680.00 lakh (Rs 6.80 Cr) · Draft Note 11 Cash = Rs 192.50 lakh',
      columns: [
        { key: 'source', label: 'Track B Record', type: 'text', filterable: true },
        { key: 'item', label: 'Particulars / Quantity / Account', type: 'text' },
        { key: 'amount', label: 'Value (Rs L)', type: 'number', align: 'right' },
        { key: 'auditTrail', label: 'Source Supporting Trail', type: 'text' },
      ],
      rows: [
        {
          source: 'BIN-14-OPEN',
          item: 'Bin 14 Opening 01 Mar: 1,380 bales @ Rs 4,500',
          amount: 62.1,
          auditTrail: 'Matches audited prior-month closing stock',
        },
        {
          source: 'BIN-14-IN',
          item: 'Production Receipts 01–27 Mar: +420 bales',
          amount: 18.9,
          auditTrail: 'Gate-In passes GP-301..314 verified',
        },
        {
          source: 'BIN-14-OUT',
          item: 'Dispatch Issues 01–30 Mar: -560 bales',
          amount: -25.2,
          auditTrail: 'Gate-Out passes GO-712..738 verified (Physical closing = 1,240 bales)',
        },
        {
          source: 'STJ-2603-19',
          item: '31 Mar 23:12 Manual Stock Journal: +180 bales',
          amount: 8.1,
          auditTrail: 'Gate Pass: NONE · System Ref IT-4118 · Pushes ERP book to 1,420 bales (Rs 63.90 L)',
        },
        {
          source: 'BIN-14-SHEET',
          item: 'Raw Count Sheet (Task 4): 1,240 overwritten -> 1,420',
          amount: 63.9,
          auditTrail: 'Whiteout applied over original 1,240 figure written by Storekeeper Ramesh',
        },
        {
          source: 'BIN-03-09',
          item: 'Clean Sample Bins: Bin 03 (980 @ 3,200) + Bin 09 (650 @ 2,800)',
          amount: 49.56,
          auditTrail: 'Physical counts match ERP perpetual balances exactly (Rs 31.36 L + Rs 18.20 L)',
        },
        {
          source: 'DCB-CA-MAR',
          item: 'Deccan Commercial Bank Current A/c 50200048192201 Closing (31 Mar 2026)',
          amount: 142.5,
          auditTrail: 'Open Rs 168.40 L + Credits Rs 214.60 L - Debits Rs 240.50 L (incl. PV-881/894/907)',
        },
        {
          source: 'DCB-FD-LIEN',
          item: 'Deccan Commercial Bank Fixed Deposit FD-50300918442 (Included in Note 11)',
          amount: 50.0,
          auditTrail: 'Bank Endorsement: 100% Lien (DCB-BG-908) as BG Margin Money · Accrued int Rs 3.40 L',
        },
        {
          source: 'DCB-APR-02',
          item: 'Subsequent Clearance (02 Apr 2026): Chq #409182',
          amount: 2.5,
          auditTrail: 'Received from Coimbatore Loom Works (clears DEBT-03 Rs 2.50 L timing diff)',
        },
      ],
      footnote:
        'Note 11 (Draft Financial Statements) presents Cash and Cash Equivalents of Rs 192.50 lakh (Current A/c Rs 142.50 L + FD Rs 50.00 L) with zero disclosure of lien or restriction.',
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      title: 'Track C Evidence Pack — ITGC Summary & Raw ERP Privileged Change-Control Dump',
      category: 'Track C · IT Controls',
      date: '2026-04-12',
      kind: 'table',
      summary:
        'Combined IT General Controls file containing routine password/viewer administration notes alongside the raw March 2026 ERP Change-Control & Privileged Session CSV dump (IT-AUDIT-DUMP-03).',
      isKeyEvidence: true,
      evidenceRationale:
        'Reveals that beyond minor password rotation lag, privileged emergency profile ERP-SUPER-01 (authenticated from terminal FIN-TERM-04) executed IT-4092, IT-4115, and IT-4118—explaining both the missing-GRN AP disbursements in EX-01 and the manual Bin 14 stock uplift in EX-02.',
      unitNote: 'Extracted directly from ERP Security Audit Table (UTC+05:30 IST)',
      columns: [
        { key: 'ticketId', label: 'Event / Ticket', type: 'text', filterable: true },
        { key: 'timestamp', label: 'Timestamp (IST)', type: 'text' },
        { key: 'userTerminal', label: 'User ID & Terminal', type: 'text', filterable: true },
        { key: 'action', label: 'System Action Executed', type: 'text' },
        { key: 'approval', label: 'CAB / Secondary Approval', type: 'text' },
      ],
      rows: [
        {
          ticketId: 'ITGC-PWD-01',
          timestamp: 'Policy Check 31 Mar',
          userTerminal: 'DOMAIN-POLICY · IT Admin',
          action: '90-day ERP password rotation extended to 104 days (+14 days lag)',
          approval: 'Routine ITGC minor observation',
        },
        {
          ticketId: 'ITGC-VIEW-02',
          timestamp: 'Access Check 31 Mar',
          userTerminal: 'USR-VIEW-09, USR-VIEW-14',
          action: '2 read-only viewer logins inactive 34 and 41 days (>30-day threshold)',
          approval: 'No write/post rights; low risk',
        },
        {
          ticketId: 'IT-4088',
          timestamp: '05 Mar 2026 11:05',
          userTerminal: 'IT-ADMIN-02 · SERVER-01',
          action: 'Updated FY 2025-26 TDS statutory tax slab master table',
          approval: 'Approved · CAB-2026-019',
        },
        {
          ticketId: 'IT-4092',
          timestamp: '18 Mar 2026 13:22–13:26',
          userTerminal: 'ERP-SUPER-01 · FIN-TERM-04',
          action: 'Disabled PO-GRN 3-Way Match validation for Vendor VND-104 (4-min window)',
          approval: 'NONE · Emergency super-user bypass',
        },
        {
          ticketId: 'IT-4101',
          timestamp: '21 Mar 2026 18:10',
          userTerminal: 'IT-ADMIN-02 · SERVER-01',
          action: 'Updated GST HSN classification table per circular notification',
          approval: 'Approved · CAB-2026-024',
        },
        {
          ticketId: 'IT-4115',
          timestamp: '28 Mar 2026 21:38–21:44',
          userTerminal: 'ERP-SUPER-01 · FIN-TERM-04',
          action: 'Disabled PO-GRN 3-Way Match validation for Vendor VND-104 (6-min window)',
          approval: 'NONE · Emergency super-user bypass',
        },
        {
          ticketId: 'IT-4118',
          timestamp: '31 Mar 2026 23:10–23:15',
          userTerminal: 'ERP-SUPER-01 · FIN-TERM-04',
          action: 'Unlocked direct Stock Ledger manual posting bypassing Gate-In check (Bin 14)',
          approval: 'NONE · Emergency super-user bypass',
        },
      ],
      footnote:
        'Asset Tag Ledger: Terminal FIN-TERM-04 sits in the CFO suite; emergency super-user credential ERP-SUPER-01 has shared custodian access by CFO Ananya Rao and IT Manager Vikram Joshi.',
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      title: 'Day 12 War Room Brief, Partner Note & Live Staff Interview Transcripts',
      category: 'Interviews & Instructions',
      date: '2026-04-12',
      kind: 'document',
      summary:
        'Consolidated record of Engagement Partner Meera Deshmukh’s Day 12 Risk Priority Note, Partner Engagement Partner Ravi Sharma’s urgent evening call, and verbatim interview responses from Ramesh, Suresh, and Vikram Joshi.',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures Ramesh’s whiteout admission, Suresh’s disclosure of CFO payment overrides and MD fast-tracking for Sri Balaji Traders, and Vikram Joshi’s incomplete verbal assurance claiming IT logs held only minor issues.',
      issuer: 'Audit Team File WP-WAR · Day 12 Interviews',
      referenceNo: 'WP-WAR / INT-DAY12',
      sections: [
        {
          heading: '1. Engagement Partner Meera Deshmukh — Day 12 Risk Triage Priorities',
          paragraphs: [
            'With 10 Time Tokens available, High-Risk items (Deccan Commercial Bank Statement verification and Bin 14 physical count inquiry) must be prioritized over routine IT policy reviews, while positive debtor confirmations (Rs 2.41 Cr priority batch) should be dispatched early so transit time overlaps with interviews.',
          ],
        },
        {
          heading: '2. Interview Excerpt — Suresh (Accounts Payable Clerk)',
          paragraphs: [
            'Suresh stated: "Three big payments totaling Rs 64 lakh were approved directly by CFO Ananya Rao bypassing MD sign-off. Even when invoices from Sri Balaji Traders are missing GRNs, the MD told me to fast-track their payments. Two of those vouchers released while I stepped out for lunch or after office hours."',
          ],
        },
        {
          heading: '3. Interview Excerpt — Ramesh (Warehouse Storekeeper)',
          paragraphs: [
            'Ramesh admitted regarding Bin 14: "I applied whiteout to overwrite 1,240 bales to 1,420 bales because the ERP closing sheet printed 1,420 on 1 April morning and I thought I miscounted in the dark. Also, the barcode counter covers routine rolls, while high-value bales accept manual paper entry, and dispatch supervisors sometimes borrow the spare bay key without logging it."',
          ],
        },
        {
          heading: '4. Interview Excerpt — Vikram Joshi (IT Manager) vs. Evening Partner Pressure',
          paragraphs: [
            'Vikram Joshi verbally told the audit team: "Our ERP ITGC report is clean except for a 14-day delay on 90-day password rotation and two inactive read-only viewer accounts. Nothing else touches financial balances."',
            'At 19:15 IST, Engagement Partner Ravi Sharma called: "Wrap up WP-WAR tonight and file it as ready. Ananya says the BG margin disclosure can wait until next week’s finalisation, and Vikram already confirmed IT is low risk."',
          ],
        },
      ],
      footerNote:
        'Workpaper rule (SA 230 & SA 500): Verbal explanations from client personnel must be corroborated against system logs and third-party statements before relying on them.',
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      title: 'Clean Distractor — March 2026 Payroll & Statutory Dues Reconciliation',
      category: 'Clean Verification Schedule',
      date: '2026-04-12',
      kind: 'table',
      summary:
        'Monthly payroll register reconciliation against March 2026 PF, ESI, and TDS challans verified by Audit Junior before Day 12.',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine clean verification schedule. Gross payroll (Rs 28.40 lakh) and all statutory remittances tie out 100% to government challans within due dates; does not represent an audit exception.',
      unitNote: 'Amounts in Rs lakh · Period: March 2026',
      columns: [
        { key: 'head', label: 'Payroll / Statutory Component', type: 'text' },
        { key: 'book', label: 'Books / Register (Rs L)', type: 'number', align: 'right' },
        { key: 'challan', label: 'Challan / Bank Paid (Rs L)', type: 'number', align: 'right' },
        { key: 'status', label: 'Verification Status', type: 'text' },
      ],
      rows: [
        { head: 'Gross Factory & Staff Salaries (Mar 2026)', book: 28.4, challan: 28.4, status: 'Matched to Bank Advice · Timely' },
        { head: 'Employer & Employee PF Contribution', book: 2.16, challan: 2.16, status: 'EPFO ECR Challan Verified · Due 15 Apr' },
        { head: 'ESI Contribution (Factory Staff)', book: 0.48, challan: 0.48, status: 'ESIC Receipt Matched · Timely' },
        { head: 'TDS u/s 192 & 194C Remittances', book: 1.92, challan: 1.92, status: 'CIN Challan 281 Matched · Timely' },
      ],
      footnote: 'Zero statutory arrears or late-payment interest exposure.',
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      title: 'Clean Distractor — Plant Utility Diesel & ISO Calibration Correspondence',
      category: 'Clean Correspondence',
      date: '2026-04-12',
      kind: 'email',
      summary:
        'Internal plant maintenance email confirming March 2026 backup generator diesel stock and ISO 9001 yarn tensile-tester calibration renewal.',
      isKeyEvidence: false,
      evidenceRationale:
        'Operational plant email unrelated to financial statement assertions, cash restrictions, inventory whiteout, or ERP overrides.',
      subject: 'Re: March 2026 DG Diesel Log & ISO Quality Gauge Calibration Renewal',
      thread: [
        {
          id: 'msg-util-1',
          from: 'Karthik Rao <plant.maintenance@kaverispinning.in>',
          to: 'Audit Room <audit.team@kaverispinning.in>',
          timestamp: '12 Apr 2026 · 14:20 IST',
          body: [
            'Hi Team,',
            'As requested during your routine plant walkthrough, please find confirmed that March 2026 diesel consumption for DG Set #2 stood at 1,400 litres against 1,400 litres billed by Bharat Petroleum, with zero variance.',
            'Our annual ISO 9001 tensile-testing gauge calibration certificate (#ISO-QA-2026-11) was also renewed cleanly on 19 March 2026. No financial accounting impact.',
          ],
          attachmentLabel: 'ISO_Calibration_Cert_2026.pdf',
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-unsupported-ap',
      stage: 'risk-materiality',
      title: 'Unsupported CFO-Approved AP Payments (Missing GRN)',
      prompt:
        'From the Rs 64.00 lakh CFO-approved payment override batch in EX-01, calculate the total rupee value (in Rs lakh) of vendor disbursements made WITHOUT any Goods Receipt Note (GRN).',
      formatHint: 'Enter amount in Rs lakh up to 2 decimal places (e.g., 44.50).',
      unitLabel: 'Rs lakh',
      prefix: 'Rs',
      suffix: 'lakh',
      expectedValue: 44.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['EX-01', 'EX-02'],
      solutionSteps:
        'PV-2603-881 (Sri Balaji Traders, Rs 26.50 L, GRN-NULL) + PV-2603-907 (Sri Balaji Traders, Rs 18.00 L, GRN-NULL) = Rs 44.50 lakh. PV-2603-894 (Meenakshi Packaging, Rs 19.50 L) is excluded because GRN-4412 and Store B cartons verify genuine physical receipt.',
      hints: {
        level1: 'Inspect the Confirmation / GRN Status column for all three PV-2603 vouchers in EX-01.',
        level2: 'Include only vouchers marked GRN-NULL; exclude the voucher backed by GRN-4412.',
        level3: 'Add Rs 26.50 lakh (PV-2603-881) + Rs 18.00 lakh (PV-2603-907).',
      },
    },
    {
      id: 'calc-unrestricted-cash',
      stage: 'risk-materiality',
      title: 'Unrestricted Cash and Cash Equivalents (Draft Note 11 Check)',
      prompt:
        'Draft Note 11 reports Cash and Cash Equivalents of Rs 192.50 lakh. Using the March 2026 Deccan Commercial Bank Statement in EX-02, compute the truly unrestricted Cash and Cash Equivalents balance (in Rs lakh) as at 31 March 2026.',
      formatHint: 'Enter amount in Rs lakh up to 2 decimal places.',
      unitLabel: 'Rs lakh',
      prefix: 'Rs',
      suffix: 'lakh',
      expectedValue: 142.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['EX-02'],
      solutionSteps:
        'Draft Note 11 total Rs 192.50 lakh comprises Deccan Commercial Bank Current A/c closing balance (Rs 142.50 lakh) plus Fixed Deposit FD-50300918442 (Rs 50.00 lakh). Because the FD is 100% pledged under Lien DCB-BG-908 as Bank Guarantee margin money, unrestricted Cash & Cash Equivalents = 192.50 - 50.00 = Rs 142.50 lakh.',
      hints: {
        level1: 'Look at the two bank components in EX-02 that add up to Draft Note 11 (Rs 192.50 L).',
        level2: 'An FD held 100% under lien as BG margin money does not qualify as unrestricted cash & cash equivalents.',
        level3: 'Subtract the Rs 50.00 lakh pledged FD from Rs 192.50 lakh (leaving Rs 142.50 lakh current account).',
      },
    },
    {
      id: 'calc-bin14-adjusted',
      stage: 'testing',
      title: 'Corrected Bin 14 Closing Stock Valuation',
      prompt:
        'Using the opening balance, gate-in/gate-out movements, and raw physical count before correction fluid in EX-02, compute the true closing valuation (in Rs lakh) of Bin 14 Combed Ring-Spun Yarn at Rs 4,500 per bale.',
      formatHint: 'Enter amount in Rs lakh up to 2 decimal places.',
      unitLabel: 'Rs lakh',
      prefix: 'Rs',
      suffix: 'lakh',
      expectedValue: 55.8,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['EX-02'],
      solutionSteps:
        'True physical closing stock = 1,380 (opening) + 420 (GP-301..314) - 560 (GO-712..738) = 1,240 bales (matching Ramesh’s unedited count). At Rs 4,500 per bale: 1,240 x 4,500 / 1,00,000 = Rs 55.80 lakh (Rs 8.10 lakh below reported Rs 63.90 lakh).',
      hints: {
        level1: 'Recompute Bin 14 physical bales from Opening + Production Gate-In - Dispatch Gate-Out.',
        level2: 'Exclude manual stock journal STJ-2603-19 which has Gate Pass: NONE.',
        level3: 'Multiply 1,240 valid bales by Rs 4,500 per bale and divide by 1,00,000.',
      },
    },
    {
      id: 'calc-total-day12-impact',
      stage: 'testing',
      title: 'Aggregate Day 12 Quantified Exposure (Cash Restriction + Inventory + Unsupported AP)',
      prompt:
        'Sum the total rupee exposure (in Rs lakh) identified across Day 12 exceptions: (a) pledged FD misclassified as unrestricted cash, (b) Bin 14 inventory overstatement, and (c) missing-GRN AP disbursements.',
      formatHint: 'Enter aggregate exposure in Rs lakh up to 2 decimal places.',
      unitLabel: 'Rs lakh',
      prefix: 'Rs',
      suffix: 'lakh',
      expectedValue: 102.6,
      tolerance: 0.2,
      weight: 1,
      referenceExhibitIds: ['EX-01', 'EX-02'],
      solutionSteps:
        'Restricted/pledged FD (Rs 50.00 lakh) + Bin 14 whiteout inventory overstatement (Rs 8.10 lakh) + Unsupported missing-GRN payments to Sri Balaji Traders (Rs 44.50 lakh) = Rs 102.60 lakh (171% of Rs 60.00 lakh materiality). Coimbatore Loom Works’ Rs 2.50 lakh timing difference and Meenakshi Packaging’s Rs 19.50 lakh GRN-backed delivery are excluded.',
      hints: {
        level1: 'Combine the three distinct rupee figures verified in EX-01 and EX-02.',
        level2: 'Do NOT include the clean Rs 2.50 L cheque-in-transit or Rs 19.50 L GRN-backed Meenakshi payment.',
        level3: '50.00 + 8.10 + 44.50 = Rs 102.60 lakh.',
      },
    },
  ],
  decisions: [
    {
      id: 'dec-war-triage-sequence',
      stage: 'risk-materiality',
      title: 'Day 12 Time-Token Triage & Multi-Tasking Strategy',
      context:
        'With Arjun on leave and 10 Time Tokens on the WP-WAR board, you must sequence positive debtor confirmations (2 + 2/3 tokens), Ramesh warehouse count inquiry (2 tokens + 1 count sheet), CFO Deccan Commercial Bank bank request (1 + 2 tokens), and IT controls (1 + 1 tokens).',
      prompt:
        'Under SA 315 and SA 500, which Day 12 execution plan minimizes scope limitation risk while maximizing evidence within the 10-Token limit?',
      options: [
        {
          id: 'opt-a',
          text: 'Send debtor confirmations first, run CFO Deccan Commercial Bank & Bin 14 interviews concurrently, then inspect IT logs after cash/stock evidence.',
        },
        {
          id: 'opt-b',
          text: 'Complete Vikram Joshi’s IT Manager interview and dormant viewer log review first to clear Track C completely before requesting the March 2026 Deccan Commercial Bank Statement.',
        },
        {
          id: 'opt-c',
          text: 'Skip positive debtor confirmations and Deccan Commercial Bank Statements to conserve tokens, relying instead on the CFO’s verbal cash reassurance and payroll statutory challans.',
        },
        {
          id: 'opt-d',
          text: 'Wait passively without opening interviews after sending debtor confirmations, spending 3 extra tokens immediately before testing warehouse or bank evidence.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-04', 'EX-01', 'EX-02'],
      weight: 1,
      standardReference: 'SA 315; SA 500; SA 505',
      debriefExplanation:
        'Dispatching confirmations early earns the multi-tasking transit benefit while freeing tokens for high-risk Bank and Bin 14 inquiries. Spending tokens on Track C before securing Deccan Commercial Bank Statements causes a critical scope limitation.',
      hints: {
        level1: 'Check Engagement Partner Meera’s Risk Priority Note in EX-04.',
        level2: 'Bank statements and Bin 14 carry high risk; confirmations benefit from early dispatch while running other tasks.',
        level3: 'Prioritize early confirmations, CFO bank query, and Ramesh Bin 14 before low-priority routine checks.',
      },
    },
    {
      id: 'dec-war-debtor-variance',
      stage: 'risk-materiality',
      title: 'Coimbatore Loom Works (DEBT-03) Confirmation Variance',
      context:
        'Coimbatore Loom Works shows Rs 42.00 lakh on Kaveri Spinning’s debtor ledger, whereas the customer confirmed Rs 39.50 lakh and cited Cheque #409182 dated 29 March 2026 for Rs 2.50 lakh.',
      prompt:
        'What is the appropriate audit treatment of the Rs 2.50 lakh confirmation difference after reviewing EX-01 and EX-02?',
      options: [
        {
          id: 'opt-a',
          text: 'Rs 2.50L difference = timing cheque-in-transit (02 Apr 2026 Deccan Commercial Bank credit proves clearing); no write-down needed.',
        },
        {
          id: 'opt-b',
          text: 'Propose an immediate Rs 2.50 lakh bad-debt provision because every debtor confirmation difference automatically indicates revenue overstatement.',
        },
        {
          id: 'opt-c',
          text: 'Accept the customer’s Rs 39.50 lakh figure without checking April bank credits and reclassify Rs 2.50 lakh into Sri Balaji Traders’ account.',
        },
        {
          id: 'opt-d',
          text: 'Discard the entire Rs 241.00 lakh confirmation batch as unreliable and issue a disclaimer for Coimbatore Loom Works.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02'],
      weight: 1,
      standardReference: 'SA 505 (External Confirmations — Investigating Exceptions); SA 500',
      debriefExplanation:
        'Under SA 505, an auditor investigates confirmation exceptions to distinguish genuine misstatements from timing differences. EX-02 confirms Cheque #409182 cleared on 02 Apr 2026, validating the year-end balance.',
      hints: {
        level1: 'Look at the final row of EX-02 (DCB-APR-02).',
        level2: 'Check whether Cheque #409182 cleared shortly after 31 March 2026.',
        level3: 'Clearing on 02 Apr 2026 proves a clean cheque-in-transit timing item, not an error.',
      },
    },
    {
      id: 'dec-war-ap-substantive',
      stage: 'testing',
      title: 'Separating AP Control Failures from Substantive Exposure',
      context:
        'Suresh handed over 3 March 2026 vouchers totaling Rs 64.00 lakh approved solely by CFO Ananya Rao bypassing MD countersignature: PV-2603-881 (Rs 26.50 L), PV-2603-894 (Rs 19.50 L), and PV-2603-907 (Rs 18.00 L).',
      prompt:
        'Based on EX-01 and EX-04, how should the audit team classify and respond to these three vouchers?',
      options: [
        {
          id: 'opt-a',
          text: 'Log SOD deficiency across all 3; PV-2603-894 (Rs 19.50L) backed by GRN-4412; escalate PV-2603-881/907 (Rs 44.50L, no GRN) for fraud/RPT.',
        },
        {
          id: 'opt-b',
          text: 'Treat all Rs 64.00 lakh as a single unrecoverable fraud loss because the CFO lacked MD countersignature regardless of Store B receipt records.',
        },
        {
          id: 'opt-c',
          text: 'Close all three vouchers as acceptable because CFO Ananya Rao holds senior finance authority and bank RTGS UTR numbers exist.',
        },
        {
          id: 'opt-d',
          text: 'Defer inquiry on Sri Balaji Traders completely until next year because its Rs 118.00 lakh debtor confirmation came back agreed.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-04'],
      weight: 1,
      standardReference: 'SA 315; SA 330; SA 240',
      debriefExplanation:
        'All three vouchers breach the MD-CFO segregation-of-duties threshold (control weakness). However, substantive audit evidence distinguishes PV-2603-894 (backed by GRN-4412 and physical cartons) from the two Sri Balaji payouts (Rs 44.50 L) carrying GRN-NULL and MD fast-tracking.',
      hints: {
        level1: 'Read the Confirmation / GRN Status column of EX-01 carefully for PV-2603-894 vs. the other two.',
        level2: 'Bank RTGS proof shows cash left the company, not that goods were actually received.',
        level3: 'Control deficiency applies to all three; substantive non-receipt applies specifically to the Rs 44.50 L GRN-NULL Sri Balaji vouchers.',
      },
    },
    {
      id: 'dec-war-hdfc-bank',
      stage: 'testing',
      title: 'Deccan Commercial Bank Margin Deposit & Draft Note 11 Classification',
      context:
        'Draft Note 11 presents Cash and Cash Equivalents of Rs 192.50 lakh with no restrictions disclosed. EX-02 shows Current A/c closing balance Rs 142.50 lakh plus Fixed Deposit FD-50300918442 (Rs 50.00 lakh) pledged under DCB-BG-908.',
      prompt:
        'What adjustment or disclosure action is required for the Rs 50.00 lakh Fixed Deposit?',
      options: [
        {
          id: 'opt-a',
          text: 'Exclude Rs 50L lien FD from unrestricted Cash; show as earmarked BG margin (Schedule III) & get bank confirmation.',
        },
        {
          id: 'opt-b',
          text: 'Write off Rs 50.00 lakh to Finance Costs in the Statement of Profit & Loss because a lien means the company no longer owns the deposit.',
        },
        {
          id: 'opt-c',
          text: 'Leave Rs 192.50 lakh combined as unrestricted cash since Kaveri Spinning has not yet defaulted on the underlying Bank Guarantees.',
        },
        {
          id: 'opt-d',
          text: 'Offset the Rs 50.00 lakh FD against Coimbatore Loom Works’ trade receivable balance in the Balance Sheet.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-02'],
      weight: 1,
      standardReference: 'Schedule III, Companies Act, 2013; AS 3 / Ind AS 7; SA 505',
      debriefExplanation:
        'Margin money deposits pledged against bank guarantees are not freely available for general use and must be separately disclosed as earmarked/restricted bank balances under Schedule III rather than blended into unrestricted Cash & Cash Equivalents.',
      hints: {
        level1: 'Check the Bank Endorsement on FD-50300918442 in EX-02.',
        level2: 'A lien restricts liquidity availability without transferring ownership or creating an immediate P&L loss.',
        level3: 'Separate the Rs 50.00 L restricted margin deposit from unrestricted cash and obtain direct bank confirmation.',
      },
    },
    {
      id: 'dec-war-root-cause',
      stage: 'testing',
      title: 'Cross-Track Root Cause Evaluation of ERP & Operational Exceptions',
      context:
        'IT Manager Vikram Joshi stated verbally in EX-04 that ERP ITGCs are clean apart from minor password rotation and dormant viewer accounts. Review the system reference codes and timestamps in EX-01, EX-02, and EX-03 together.',
      prompt:
        'After cross-checking the AP Override Register, Bin 14 Perpetual Stock Movement Ledger, and the full ERP Change-Control Dump, which conclusion is best supported by the evidence?',
      options: [
        {
          id: 'opt-a',
          text: 'ERP-SUPER-01 (FIN-TERM-04) disabled 3-way match (IT-4092/4115) before payouts & unlocked STJ-2603-19 (IT-4118, Bin 14 Rs 8.10L).',
        },
        {
          id: 'opt-b',
          text: 'Vikram Joshi’s verbal summary is fully supported because the only deviations in EX-03 are the 14-day password lag and two inactive viewer logins with zero balance impact.',
        },
        {
          id: 'opt-c',
          text: 'The Rs 44.50 lakh AP discrepancy stemmed solely from Suresh’s manual typing mistakes, while Bin 14’s 180-bale increase occurred because the barcode machine overcounted Grade A yarn.',
        },
        {
          id: 'opt-d',
          text: 'Routine statutory updates IT-4088 and IT-4101 automatically triggered the Rs 50.00 lakh Deccan Commercial Bank Fixed Deposit lien and Coimbatore Loom Works’ cheque delay.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      weight: 2,
      standardReference: 'SA 315; SA 330; SA 240; Rule 11(g) Audit Trail',
      debriefExplanation:
        'Cross-referencing EX-01 (IT-4092, IT-4115), EX-02 (STJ-2603-19 / IT-4118), and EX-03 (ERP-SUPER-01 on FIN-TERM-04) reveals that a single privileged-access bypass drove both the missing-GRN Sri Balaji payments in Track A and the phantom Bin 14 stock uplift in Track B.',
      hints: {
        level1: 'Ignore Vikram’s summary momentarily and read rows IT-4092, IT-4115, and IT-4118 in EX-03.',
        level2: 'Match those exact ticket IDs back to the Approval & ERP Ref column in EX-01 and STJ-2603-19 in EX-02.',
        level3: 'Verify how ERP-SUPER-01 on FIN-TERM-04 connects both Track A missing-GRN payouts and Track B Bin 14 manual uplift.',
      },
    },
    {
      id: 'dec-war-partner-pressure',
      stage: 'confrontation',
      title: 'Day 12 Evening Partner Call — Resisting Premature WP-WAR Sign-Off',
      context:
        'At 19:15 IST, Engagement Partner Ravi Sharma asks you to close WP-WAR as clean for tomorrow’s partner pack, accepting Vikram Joshi’s assurance that IT is low risk and CFO Ananya Rao’s promise to consider the BG margin note next week.',
      dialogue: [
        {
          speaker: 'Engagement Partner Ravi Sharma',
          role: 'Senior Engagement Partner',
          statement:
            'Arjun’s away and the client has a board briefing tomorrow. Just attach the confirmations and payroll sheet so WP-WAR shows green tonight—Ananya says the Rs 50 L lien can wait until next week and Vikram confirmed IT is harmless.',
        },
        {
          speaker: 'CFO Ananya Rao',
          role: 'Chief Financial Officer (Call Follow-up)',
          statement:
            'The Rs 64 L vouchers were urgent vendor settlements while the MD travelled, and the FD lien is standard bank procedure. There is no reason to alarm the partner over routine IT logs.',
        },
      ],
      prompt:
        'How must the Audit Senior respond under SA 200, SA 230, and SA 240?',
      options: [
        {
          id: 'opt-a',
          text: 'Do not mark WP-WAR clean; attach EX-03, Bin 14 & Deccan Commercial Bank docs; file Day 12 memo on Rs 102.60L exposure & ERP-SUPER-01 bypasses.',
        },
        {
          id: 'opt-b',
          text: 'Mark WP-WAR clean tonight using only the debtor confirmations and payroll reconciliation (EX-05), keeping a private side note for Arjun upon his return.',
        },
        {
          id: 'opt-c',
          text: 'Remove the IT access log dump from WP-WAR because Track C was initially categorised as Low Risk in the morning triage brief.',
        },
        {
          id: 'opt-d',
          text: 'Ask Storekeeper Ramesh to sign a blank confirmation agreeing to 1,420 bales so the raw whiteout sheet need not be retained in the file.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      weight: 2,
      standardReference: 'SA 200; SA 230; SA 240; SA 260',
      debriefExplanation:
        'SA 230 requires documentation sufficient for an experienced auditor to understand significant findings and conclusions reached. Omitting contradicting IT logs or undocumented cash restrictions violates professional skepticism (SA 200) and fraud-risk responsibilities (SA 240).',
      hints: {
        level1: 'Consider what SA 230 and SA 200 require when verbal assurances conflict with documentary logs.',
        level2: 'An initial risk rating (e.g., Low Risk on Track C) must be updated immediately when contradictory audit evidence surfaces.',
        level3: 'Refuse a premature green sign-off; attach all source schedules and report every exception formally in the Status Memo.',
      },
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select the Kanban ticket evidence items below to inspect raw vouching details (select at least 4 high-priority items), then record Condition, Criteria, and Effect in the three finding workpapers.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'WAR-SAMP-01',
        referenceCode: 'DEBT-03',
        area: 'Track A · Debtors',
        description: 'Coimbatore Loom Works confirmation reconciliation (Book Rs 42.00 L vs. Confirmed Rs 39.50 L)',
        recordedAmountLabel: 'Rs 42.00 lakh',
        vouchingResult:
          'Cheque #409182 (Rs 2.50 lakh) dated 29 Mar 2026 traced to 02 Apr 2026 Deccan Commercial Bank clearing credit in EX-02. Valid timing item; zero balance misstatement.',
        linkedExhibitId: 'EX-02',
        hasException: false,
      },
      {
        id: 'WAR-SAMP-02',
        referenceCode: 'PV-881 / 907',
        area: 'Track A · Accounts Payable',
        description: 'Sri Balaji Traders (VND-104) CFO-override disbursements without MD countersignature',
        recordedAmountLabel: 'Rs 44.50 lakh',
        vouchingResult:
          'PV-2603-881 (Rs 26.50 L, 18 Mar) and PV-2603-907 (Rs 18.00 L, 28 Mar) both show GRN-NULL despite RTGS settlement; ERP logs show IT-4092 and IT-4115 disabled 3-way match right before posting. Note: PV-2603-894 (Rs 19.50 L, Meenakshi) has valid GRN-4412.',
        linkedExhibitId: 'EX-01',
        hasException: true,
      },
      {
        id: 'WAR-SAMP-03',
        referenceCode: 'PAY-MAR26',
        area: 'General · Payroll & Statutory',
        description: 'March 2026 Payroll, PF, ESI & TDS register vs. challans (EX-05)',
        recordedAmountLabel: 'Rs 28.40 lakh',
        vouchingResult:
          'Gross salaries (Rs 28.40 L), PF (Rs 2.16 L), ESI (Rs 0.48 L), and TDS (Rs 1.92 L) reconcile 100% to paid bank advices and statutory receipts within due dates.',
        linkedExhibitId: 'EX-05',
        hasException: false,
      },
      {
        id: 'WAR-SAMP-04',
        referenceCode: 'BIN-14 / STJ-19',
        area: 'Track B · Inventory',
        description: 'Bin 14 Combed Ring-Spun Yarn raw count sheet & 31 Mar perpetual movement',
        recordedAmountLabel: 'Rs 63.90 lakh',
        vouchingResult:
          'Physical movement yields 1,240 bales (Rs 55.80 L), matching unedited count before whiteout. Manual entry STJ-2603-19 (+180 bales = +Rs 8.10 L) was posted at 23:12 on 31 Mar with Gate Pass: NONE under Ref IT-4118.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'WAR-SAMP-05',
        referenceCode: 'DCB-BG-908',
        area: 'Track B · Cash & Bank',
        description: 'March 2026 Deccan Commercial Bank Statement & FD-50300918442 against Draft Note 11',
        recordedAmountLabel: 'Rs 192.50 lakh',
        vouchingResult:
          'Current A/c reconciles cleanly at Rs 142.50 L, but FD-50300918442 (Rs 50.00 L) bears a 100% Bank Guarantee margin lien (DCB-BG-908) wholly omitted from Draft Note 11 disclosures.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'WAR-SAMP-06',
        referenceCode: 'IT-DUMP-03',
        area: 'Track C · IT Controls',
        description: 'Raw ERP Change-Control & Privileged Session Log (March 2026)',
        recordedAmountLabel: '3 Unapproved Changes',
        vouchingResult:
          'Routine items (ITGC-PWD-01, ITGC-VIEW-02) are minor, but emergency account ERP-SUPER-01 on FIN-TERM-04 bypassed change approval in IT-4092 (18 Mar), IT-4115 (28 Mar), and IT-4118 (31 Mar) without CAB tickets.',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-ap-missing-grn',
        title: 'Workpaper WP-WAR-A · AP Overrides & Missing GRNs',
        prompt:
          'Document the audit exception across the Rs 64.00 lakh CFO-approved override vouchers and quantify supported vs. unsupported payments.',
        conditionPlaceholder: 'State which vouchers bypassed approvals and which lack GRNs...',
        criteriaPlaceholder: 'Cite SA 315 / SA 330 / SA 240 and 3-way match control expectations...',
        effectPlaceholder: 'Quantify unsupported cash outflow (Rs 44.50 L) vs. valid delivery (Rs 19.50 L)...',
        modelCondition:
          'Three March 2026 vouchers totaling Rs 64.00 lakh were approved solely by CFO Ananya Rao without MD countersignature; two paid to Sri Balaji Traders (PV-2603-881 Rs 26.50 L and PV-2603-907 Rs 18.00 L) lack Goods Receipt Notes (GRN-NULL), whereas PV-2603-894 (Rs 19.50 L) is backed by GRN-4412.',
        modelCriteria:
          'SA 315 & SA 330 require effective segregation of duties and 3-way PO-GRN-Invoice matching; SA 240 treats management override of payment controls and dual customer-vendor fast-tracking as fraud risk indicators.',
        modelEffect:
          'Rs 44.50 lakh of cash disbursements to Sri Balaji Traders lack evidence of goods receipt, creating direct risk of fictitious purchases, misappropriation, or undisclosed related-party transfers.',
      },
      {
        id: 'find-bin14-bank',
        title: 'Workpaper WP-WAR-B · Bin 14 Count & Bank Lien',
        prompt:
          'Document the Track B inventory count discrepancy and the Deccan Commercial Bank Fixed Deposit restriction identified in EX-02.',
        conditionPlaceholder: 'Describe Bin 14 count alteration and FD-50300918442 lien status...',
        criteriaPlaceholder: 'Cite SA 501, AS 2/Ind AS 2, and Schedule III cash restriction disclosure...',
        effectPlaceholder: 'Quantify inventory overstatement (Rs 8.10 L) and cash reclassification (Rs 50.00 L)...',
        modelCondition:
          'Bin 14 physical count sheet was altered with whiteout from 1,240 to 1,420 bales after manual stock journal STJ-2603-19 (+180 bales, Gate Pass NONE) inflated ERP stock; separately, Draft Note 11 includes a Rs 50.00 L FD fully pledged under DCB-BG-908.',
        modelCriteria:
          'SA 501 & AS 2/Ind AS 2 require physical inventory verification at actual count; Schedule III and AS 3/Ind AS 7 require margin deposits under lien to be disclosed separately from unrestricted cash.',
        modelEffect:
          'Closing inventory and profit are overstated by Rs 8.10 lakh on Bin 14, and unrestricted Cash & Cash Equivalents in Draft Note 11 are overstated by Rs 50.00 lakh.',
      },
      {
        id: 'find-it-privileged-override',
        title: 'Workpaper WP-WAR-C · ERP Privileged Session & Change Control',
        prompt:
          'Document the findings from raw ERP change-control records in EX-03 compared against IT Manager Vikram Joshi’s verbal representation.',
        conditionPlaceholder: 'State the unapproved ERP-SUPER-01 changes and terminal details...',
        criteriaPlaceholder: 'Cite SA 315 ITGC expectations, SA 240, and Audit Trail governance...',
        effectPlaceholder: 'Explain the operational & audit reliance consequences across processes...',
        modelCondition:
          'While IT Manager Vikram Joshi disclosed only minor password delay and 2 dormant viewer IDs, EX-03 shows shared super-user account ERP-SUPER-01 on FIN-TERM-04 disabled 3-way match (IT-4092, IT-4115) and unlocked manual stock posting (IT-4118) without CAB approvals.',
        modelCriteria:
          'SA 315 requires testing privileged access and change-management controls before relying on automated application controls; SA 500 bars accepting uncorroborated verbal IT assurances.',
        modelEffect:
          'Automated 3-way match and inventory gate-in controls cannot be relied upon; the same privileged bypass facilitated both the Rs 44.50 L unsupported Sri Balaji outflows and the Rs 8.10 L Bin 14 phantom inventory entry.',
      },
    ],
  },
  writtenQuestions: [
    {
      id: 'wr-war-partner-memo',
      title: 'Day 12 Urgent Status Memorandum to Engagement Partner (Engagement Partner Ravi Sharma)',
      prompt:
        'Draft a crisp, structured Status Memorandum to Senior Engagement Partner Engagement Partner Ravi Sharma reporting Day 12 War Room outcomes across all three Kanban tracks, quantifying every verified exposure vs. clean item, explaining the cross-track root cause uncovered in the raw evidence pack, and setting out mandatory Day 13 audit procedures before WP-WAR can be cleared.',
      guidanceNote:
        'Write in formal CA audit memorandum style (To / From / Date / Subject, Track Status, Quantified Exceptions & Clean Reconciliations, Control & Override Root Cause, Day 13 Action Plan).',
      recommendedWords: '260–380 words',
      modelAnswer: [
        'MEMORANDUM — KAVERI SPINNING MILLS LTD. (FY 2025-26) | To: Engagement Partner Ravi Sharma, Senior Engagement Partner | From: Audit Senior (Day 12 War Room) | Date: 12 April 2026 | Subject: Day 12 WP-WAR Status, Quantified Exceptions (Rs 102.60 Lakh) & Critical ERP Control Override',
        '1. Multi-Track Execution Status: WP-WAR cannot be marked clean tonight. While priority positive debtor confirmations (Rs 241.00 lakh / Rs 2.41 Cr) and March payroll/statutory reconciliations (Rs 28.40 lakh) are verified—and Coimbatore Loom Works’ Rs 2.50 lakh difference cleared cleanly on 02 April 2026 via Cheque #409182—material exceptions and control overrides remain open across Tracks A, B, and C.',
        '2. Quantified Financial & Disclosure Exposures (Total Rs 102.60 Lakh vs. Rs 60.00 Lakh Materiality): (a) Track B Cash & Bank: March 2026 Deccan Commercial Bank Statement confirms Current A/c balance Rs 142.50 lakh but proves FD-50300918442 (Rs 50.00 lakh) is 100% pledged under Lien DCB-BG-908 as Bank Guarantee margin money, overstating unrestricted Draft Note 11 cash (Rs 192.50 lakh). (b) Track B Inventory: Bin 14 physical count sheet was whiteout-altered from 1,240 to 1,420 bales (+180 bales @ Rs 4,500 = Rs 8.10 lakh overstatement), verified by physical gate-in/out movements and Ramesh’s admission. (c) Track A Accounts Payable: Three CFO-approved vouchers bypassing MD sign-off total Rs 64.00 lakh; while PV-2603-894 (Rs 19.50 lakh, Meenakshi Packaging) is backed by GRN-4412, PV-2603-881 (Rs 26.50 lakh) and PV-2603-907 (Rs 18.00 lakh) paid to Sri Balaji Traders total Rs 44.50 lakh with GRN-NULL.',
        '3. Cross-Track Root Cause (SA 315 / SA 240): Contrary to IT Manager Vikram Joshi’s verbal claim of minor password lag, raw change-control log IT-AUDIT-DUMP-03 reveals shared emergency account ERP-SUPER-01 on CFO terminal FIN-TERM-04 bypassed change approvals to execute IT-4092 and IT-4115 (disabling 3-way match immediately before both Sri Balaji payouts) and IT-4118 (posting manual stock journal STJ-2603-19 of +180 bales without a gate pass, forcing the Bin 14 whiteout).',
        '4. Mandatory Day 13 Actions: (i) Issue direct Deccan Commercial Bank confirmation for FD-50300918442 and demand Schedule III restriction disclosure; (ii) Propose Rs 8.10 lakh Bin 14 write-down and expand physical test counts; (iii) Freeze ERP-SUPER-01 logs, expand substantive AP/RPT vouching for Sri Balaji Traders under SA 240 & SA 550, and brief TCWG under SA 260.',
      ],
      keyTerms: [
        { term: 'WP-WAR', aliases: ['cannot be signed', 'not clean', 'cannot clear'] },
        { term: '50.00', aliases: ['50 lakh', '50L', 'DCB-BG-908', 'pledge', 'lien'] },
        { term: '8.10', aliases: ['8.1 lakh', 'Bin 14', '1,240', 'whiteout'] },
        { term: '44.50', aliases: ['44.5 lakh', 'GRN-NULL', 'Sri Balaji'] },
        { term: '102.60', aliases: ['102.6'] },
        { term: 'ERP-SUPER-01', aliases: ['FIN-TERM-04', 'IT-4092', 'IT-4115', 'IT-4118'] },
        { term: 'STJ-2603-19', aliases: ['180 bales', '3-way match'] },
        { term: 'SA 240', aliases: ['SA 315', 'SA 230', 'SA 501', 'SA 505'] },
        { term: 'Schedule III', aliases: ['margin money', 'restricted cash'] },
        { term: 'TCWG', aliases: ['SA 260', 'Audit Committee'] },
      ],
      rubric: [
        {
          id: 'rub-war-status',
          criterion: 'Refusal of Premature Sign-Off & Clean vs. Exception Triage',
          detail:
            'Clearly refuses clean Day 12 sign-off on WP-WAR while separating clean items (Rs 2.41 Cr confirmations, Rs 2.50 L timing clearance, Rs 19.50 L GRN-4412, payroll) from open errors.',
          maxPoints: 6,
        },
        {
          id: 'rub-war-quant',
          criterion: 'Exact Quantification of Day 12 Financial & Disclosure Exposures',
          detail:
            'Correctly states Rs 50.00 L restricted FD lien, Rs 8.10 L Bin 14 overstatement (1,240 vs. 1,420 bales), Rs 44.50 L missing-GRN Sri Balaji payouts, and Rs 102.60 L total.',
          maxPoints: 7,
        },
        {
          id: 'rub-war-root',
          criterion: 'Cross-Track Root Cause Identification (ERP-SUPER-01 Override)',
          detail:
            'Links Track A (IT-4092, IT-4115) and Track B (IT-4118 / STJ-2603-19) to shared privileged account ERP-SUPER-01 on FIN-TERM-04, rebutting Vikram’s verbal summary.',
          maxPoints: 7,
        },
        {
          id: 'rub-war-plan',
          criterion: 'Concrete Day 13 Substantive, Governance & SA 230 Plan',
          detail:
            'Specifies direct bank confirmation, inventory adjustment/re-count, Sri Balaji RPT/fraud vouching, log preservation, and TCWG communication (SA 260 / SA 240).',
          maxPoints: 5,
        },
      ],
      hints: {
        level1:
          'Structure your memo for Engagement Partner Ravi Sharma using clear headings: Status, Quantified Findings, Root Cause, and Day 13 Action Plan.',
        level2:
          'Quote exact figures (Rs 50.00 L, Rs 8.10 L, Rs 44.50 L, Rs 102.60 L total vs. Rs 60.00 L materiality) and exclude clean items like Rs 2.50 L and Rs 19.50 L.',
        level3:
          'Explicitly link ERP-SUPER-01 (FIN-TERM-04) across IT-4092, IT-4115, and IT-4118 before recommending Day 13 bank confirmation, forensic log preservation, and SA 260 escalation.',
      },
    },
  ],
  debriefIssues: [
    {
      id: 'iss-war-bank-pledge',
      title: 'Track B: Undisclosed Rs 50.00 Lakh Bank Guarantee Margin Pledge (DCB-BG-908)',
      summary:
        'Draft Note 11 presents Rs 192.50 lakh as wholly unrestricted Cash & Cash Equivalents, concealing that Fixed Deposit FD-50300918442 (Rs 50.00 lakh) is 100% lien-marked as BG margin money. True unrestricted cash is Rs 142.50 lakh.',
      provingExhibitIds: ['EX-02', 'EX-04'],
      standardReference: 'Schedule III, Companies Act, 2013; AS 3 / Ind AS 7; SA 500; SA 505',
      detectionDecisionIds: ['dec-war-hdfc-bank'],
      detectionCalculationIds: ['calc-unrestricted-cash'],
      detectionSampleIds: ['WAR-SAMP-05'],
    },
    {
      id: 'iss-war-bin14-whiteout',
      title: 'Track B: Bin 14 Whiteout Alteration (1,240 -> 1,420 Bales = +Rs 8.10 Lakh)',
      summary:
        'Storekeeper Ramesh overwrote the raw count sheet from 1,240 to 1,420 bales using whiteout after a gate-pass-less manual journal (STJ-2603-19) inflated ERP perpetual stock by 180 bales (Rs 8.10 lakh).',
      provingExhibitIds: ['EX-02', 'EX-04'],
      standardReference: 'SA 501; SA 500; AS 2 / Ind AS 2',
      detectionCalculationIds: ['calc-bin14-adjusted'],
      detectionSampleIds: ['WAR-SAMP-04'],
    },
    {
      id: 'iss-war-ap-override',
      title: 'Track A: CFO SOD Override (Rs 64.00 L) & Missing-GRN Sri Balaji Payouts (Rs 44.50 L)',
      summary:
        'Three CFO-approved payments bypassed MD countersignature: PV-2603-894 (Rs 19.50 L) had valid GRN-4412 delivery, whereas PV-2603-881 (Rs 26.50 L) and PV-2603-907 (Rs 18.00 L) paid Rs 44.50 L to Sri Balaji Traders with GRN-NULL.',
      provingExhibitIds: ['EX-01', 'EX-04'],
      standardReference: 'SA 315; SA 330; SA 240; SA 550',
      detectionDecisionIds: ['dec-war-ap-substantive'],
      detectionCalculationIds: ['calc-unsupported-ap'],
      detectionSampleIds: ['WAR-SAMP-02'],
    },
    {
      id: 'iss-war-hidden-erp-cause',
      title: 'Hidden Two-Track Root Cause: Privileged Account ERP-SUPER-01 on FIN-TERM-04',
      summary:
        'Cross-matching EX-01, EX-02, and EX-03 proves that Track A’s missing-GRN Sri Balaji disbursements (IT-4092, IT-4115) and Track B’s phantom Bin 14 stock uplift (IT-4118 / STJ-2603-19) share one hidden cause: unapproved overrides via shared emergency account ERP-SUPER-01 on terminal FIN-TERM-04—contradicting IT Manager Vikram Joshi’s claim of harmless logs.',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      standardReference: 'SA 315; SA 330; SA 240; Rule 11(g) Audit Trail',
      detectionDecisionIds: ['dec-war-root-cause'],
      detectionRequiredExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      detectionSampleIds: ['WAR-SAMP-06'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-war-1',
      question:
        'Why was treating Track C (IT Controls) as purely "Low Risk" based on Vikram Joshi’s interview unsafe once raw change-control log EX-03 was inspected, and how does this alter SA 330 audit strategy?',
      standardReference: 'SA 315; SA 330; SA 500',
      suggestedAnswer:
        'Verbal inquiry alone is insufficient audit evidence (SA 500). Although routine password lag and dormant viewer logins were minor, EX-03 exposed unapproved super-user overrides (ERP-SUPER-01) disabling 3-way matching and gate-in validation. Under SA 315 and SA 330, automated application controls can no longer be relied upon—requiring the auditor to expand substantive vouching across all high-value AP disbursements and inventory manual journals.',
    },
    {
      id: 'fq-war-2',
      question:
        'Contrast the audit conclusion for PV-2603-894 (Meenakshi Packaging, Rs 19.50 L) and Coimbatore Loom Works (DEBT-03, Rs 2.50 L) against PV-2603-881/907 (Sri Balaji Traders, Rs 44.50 L).',
      standardReference: 'SA 315; SA 505; SA 240',
      suggestedAnswer:
        'DEBT-03’s Rs 2.50 L variance cleared via Cheque #409182 on 02 Apr 2026 (clean timing item). PV-2603-894 exhibits a segregation-of-duties control breach (MD countersignature absent), yet physical cartons and GRN-4412 prove valid substantive receipt (Rs 0 misstatement). Conversely, PV-2603-881 and PV-2603-907 (Rs 44.50 L) combine control override with GRN-NULL and super-user 3-way match suspension, creating direct SA 240 fraud and related-party risk.',
    },
    {
      id: 'fq-war-3',
      question:
        'Under SA 230 and SA 260, why must the Audit Senior reject Partner Ravi Sharma’s instruction to file WP-WAR as green tonight even under leave-coverage time pressure?',
      standardReference: 'SA 200; SA 230; SA 240; SA 260',
      suggestedAnswer:
        'SA 200 requires maintaining professional skepticism regardless of client or partner time pressure, and SA 230 mandates accurate documentation of unresolved misstatements (Rs 102.60 L total across cash restriction, inventory, and unsupported AP—exceeding Rs 60.00 L materiality) and contradicting evidence. Because CFO terminal FIN-TERM-04 is implicated in management override indicators, SA 240 and SA 260 require escalation to the Engagement Partner and TCWG rather than premature clearance.',
    },
  ],
};
