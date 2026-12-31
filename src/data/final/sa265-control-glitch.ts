import type { FinalCaseDefinition } from './types';

export const SA265_CONTROL_GLITCH_CASE: FinalCaseDefinition = {
  id: 'sa265-control-glitch',
  clientId: 'ca-final-sa265',
  caseCode: 'CAF-SA265-01',
  title: 'SA 265 — The Internal Control Glitch',
  subtitle: 'Significant vs. Routine Deficiencies, Combined Control Failures, Written TCWG Reporting & Pre-Signoff Timeliness',
  auditType: 'Statutory Financial Statement Audit — Internal Control Deficiencies (SA 265)',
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
    clientName: 'Vindhya Commercial Bank Ltd.',
    entityProfile:
      'Scheduled private-sector commercial bank headquartered in Pune, operating 68 branches across Western India with a ₹2,800 Cr corporate loan portfolio, automated Core Banking System (CBS), CorePay corporate payments platform, and an active Treasury Nostro settlement desk.',
    roleTitle: 'Audit Manager (Statutory Audit Team — Joshi, Kulkarni & Associates, Chartered Accountants)',
    reportingPeriod: 'Financial Year ended 31 March 2026 (Fieldwork Completed: 15 March 2026 | Report Sign-Off Date: 15 May 2026)',
    applicableStandards: [
      'SA 265 (Communicating Deficiencies in Internal Control to Those Charged with Governance and Management)',
      'SA 260 (Revised) (Communication with Those Charged with Governance)',
      'SA 240 (The Auditor’s Responsibilities Relating to Fraud — Management Override)',
      'SA 315 & SA 330 (Understanding Controls, Compensating Controls & Substantive Response)',
      'Companies Act, 2013 — Section 143(3)(i) (Internal Financial Controls — IFC)',
    ],
    background: [
      'Your engagement team has just completed interim and year-end control fieldwork on 15 March 2026 for Vindhya Commercial Bank Ltd. (Total Interest & Fee Income: ₹420.00 Cr; Draft Profit Before Tax: ₹48.00 Cr; Overall Materiality at 5% PBT: ₹2.40 Cr). The Audit Committee meets on 08 May 2026 to approve the FY 2025–26 financial statements, with statutory audit report sign-off scheduled for 15 May 2026.',
      'Fieldwork process narratives, walkthrough notes, the ERP/CBS user access matrix, and the FY 2025–26 control exceptions log have surfaced multiple internal control observations across Corporate Payments (CorePay), CBS Interest Accruals, Treasury Nostro Settlements, Branch IT Wi-Fi, and the Pune regional server room.',
      'CFO Vikramaditya Deshmukh is pressuring the engagement partner to keep all control discussions strictly verbal over an informal coffee meeting—or, at minimum, delay any formal Management Letter to the Audit Committee until September 2026 (four months after the 15 May report sign-off). Your job is to evaluate every control observation thoroughly, test whether compensating controls actually operated, quantify financial exposures, and issue a compliant written SA 265 communication.',
    ],
    objectives: [
      'Evaluate process narratives, walkthrough notes, user access matrices, and raw exception logs to separate routine management-level deficiencies (branch Wi-Fi, server room door) from Significant Deficiencies (AP SoD conflict, CFO manual interest override, and any interacting control failures).',
      'Cross-examine compensating control assumptions across exhibits to determine whether individually modest observations interact to expose Vindhya Commercial Bank to material misstatement.',
      'Quantify exact rupee exposures across unapproved overrides, SoD breaches, and unreconciled settlement vouchers against ₹2.40 Cr Overall Materiality.',
      'Enforce SA 265 ¶9 mandatory written communication to Those Charged With Governance (Audit Committee) and timely pre-signoff delivery between 15 March fieldwork completion and 15 May report date.',
      'Draft a complete, technically compliant SA 265 Written Management Letter to the Audit Committee incorporating all mandatory SA 265 ¶11 disclosures.',
    ],
    financialSnapshot: [
      {
        label: 'Interest & Fee Income',
        value: '₹420.00 Cr',
        sublabel: 'Corporate Loan Book: ₹2,800 Cr',
      },
      {
        label: 'Draft Profit Before Tax (PBT)',
        value: '₹48.00 Cr',
        sublabel: 'Before audit adjustments',
      },
      {
        label: 'Overall Materiality (5% PBT)',
        value: '₹2.40 Cr',
        sublabel: 'Performance Materiality (75%): ₹1.80 Cr',
      },
      {
        label: 'Audit Fieldwork Completion',
        value: '15 Mar 2026',
        sublabel: 'Audit Committee Review: 08 May 2026',
      },
      {
        label: 'Scheduled Report Sign-Off',
        value: '15 May 2026',
        sublabel: 'Pre-signoff window: 15 Mar – 15 May',
      },
    ],
    partnerMemo:
      'From: Engagement Partner Pradeep Joshi, Engagement Partner — Do not rely on junior staff’s preliminary severity tags on walkthrough notes. Cross-check every compensating control claim directly against the ERP/CBS User Access Matrix (EX-03) and the Exceptions Log (EX-04). Separate genuine IT hygiene items from true Significant Deficiencies, refuse the CFO’s verbal-only suppression request, and ensure our written SA 265 letter reaches the Audit Committee well before our 15 May 2026 sign-off.',
  },

  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      kind: 'document',
      title: 'System Process Narratives — Corporate Payments (CorePay), CBS Interest Accruals & Branch WLAN',
      category: 'Process Documentation',
      date: '2026-03-04',
      summary:
        'Audit team process narratives detailing intended maker-checker workflows in CorePay AP, automated CBS interest accruals, and branch guest Wi-Fi network architecture.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the intended control design vs. actual system gaps for three key processes: lack of system-enforced SoD in CorePay (SD-01), unmonitored super-user CBS interest override capability (SD-02), and strict firewall VLAN isolation proving Nashik Branch Wi-Fi is a routine deficiency (Management Only).',
      issuer: 'Statutory Audit Team — Process Understanding Workpaper (WP-IC-101)',
      referenceNo: 'JKA/VCB/PROC/2025-26',
      sections: [
        {
          heading: '1. Corporate Vendor Onboarding & Payments (CorePay v4.2)',
          paragraphs: [
            'Intended Control Design: Procurement officers submit new vendor KYC, PAN, and GSTIN documents for verification; Accounts Payable (AP) Officers enter approved vendors into CorePay Vendor Master (`Create_Vendor_Master`), while an independent Finance Controller reviews supporting invoices and releases bank disbursements (`Approve_Payment_Release`).',
            'Observed System Design Gap: CorePay v4.2 has NO automated Segregation of Duties (SoD) conflict rule preventing a single User ID from being assigned both `Create_Vendor_Master` and `Approve_Payment_Release` simultaneously, nor does it trigger an exception alert when the same user creates a vendor and approves payment to that vendor.',
          ],
        },
        {
          heading: '2. Automated Corporate Loan Interest Accrual Engine (CBS Treasury Module)',
          paragraphs: [
            'Intended Control Design: Nightly CBS batch jobs automatically compute accrued interest across Vindhya Commercial Bank’s ₹2,800 Cr corporate loan book based on sanctioned interest-rate masters and upload entries directly to GL 41100 (Interest Income).',
            'Observed System Design Gap: A super-user role (`Override_Int_Accrual`) exists in CBS allowing direct manual overwrite of computed monthly interest accruals without secondary checker approval, supporting-document upload, or automated notification to Internal Audit or the Audit Committee.',
          ],
        },
        {
          heading: '3. Branch Wireless Network (Nashik Retail Branch Admin/Guest Wi-Fi)',
          paragraphs: [
            'Observed Issue: During branch IT walkthrough, the Nashik Branch Office Manager was using a weak 6-character WPA2 password ("VCB123") for the local branch admin/guest wireless router.',
            'Network Architecture Verification: Network topology schematics and firewall port scans verified by our IT Specialist confirm that the branch WLAN sits on an isolated guest VLAN strictly air-gapped from the Core Banking System (CBS), CorePay, and General Ledger subnets (zero routing access to financial applications or customer databases).',
          ],
        },
      ],
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      kind: 'document',
      title: 'Control Walkthrough Notes — Pune Server Room Physical Security & Treasury Nostro Reconciliation',
      category: 'Walkthrough Evidence',
      date: '2026-03-12',
      summary:
        'Field walkthrough memos covering the unlocked weekend latch on the Pune backup server room and a 21-day backlog on Treasury Nostro inter-bank reconciliations.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves two critical judgments: (1) Pune server room weekend lock issue is mitigated by AES-256 encryption, biometric rack tokens, and clean CCTV logs (routine Management-Only deficiency); and (2) Treasury’s 21-day Nostro reconciliation lag (OBS-TR-01) was prematurely dismissed as "minor" by relying on the ₹0.50 Cr dual-auth cap—which fails when cross-checked against EX-03 and EX-04!',
      issuer: 'Statutory Audit Team — Walkthrough Workpapers (WP-IC-104 & WP-IC-109)',
      referenceNo: 'JKA/VCB/WT/2026-03',
      sections: [
        {
          heading: 'Walkthrough A — Pune Regional Backup Server Room (WP-IC-104, Dated 07 March 2026)',
          paragraphs: [
            'Observation: Physical facility log review revealed that the magnetic entry door to the Pune Annex backup server room failed to auto-latch on two consecutive weekends in February 2026 (14–15 Feb and 21–22 Feb) after scheduled HVAC maintenance.',
            'Compensating Controls Verified: Audit team inspected hardware security logs and CCTV feeds for both weekends. All backup server racks remain locked inside steel cages requiring biometric + hardware-token authentication, all database volumes are AES-256 encrypted at rest, and 24×7 motion-triggered CCTV confirmed zero human entry into the room during both weekends. Door latch was replaced on 24 February 2026.',
            'Walkthrough Conclusion: Routine physical-security hygiene deficiency warranting written/verbal notice to facilities/IT management; low likelihood of financial statement misstatement.',
          ],
        },
        {
          heading: 'Walkthrough B — Treasury Back-Office Nostro Inter-Bank Reconciliation (WP-IC-109, Dated 12 March 2026)',
          paragraphs: [
            'Observation (OBS-TR-01): Vindhya Commercial Bank maintains Nostro Settlement Account #4401 with correspondent clearing bank EuroClear Mumbai (average monthly settlement volume ₹185 Cr). Bank policy requires daily T+1 Nostro reconciliation. Following a February 2026 SWIFT parser upgrade, Treasury Back-Office fell behind to a **21-day reconciliation lag** (reconciliations from 18 February through 10 March 2026 remained unperformed as of fieldwork).',
            'Junior Auditor’s Preliminary Note: "Tentatively assessed as a minor operational timing deficiency because Treasury Front-Office single-voucher authorization is capped at ₹0.50 Cr—any transfer above ₹0.50 Cr requires dual approval from the Head of Treasury, preventing large unauthorized outflows during the reconciliation lag."',
          ],
        },
      ],
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      kind: 'table',
      title: 'ERP & Core Banking System User Access Rights Matrix (As of 10 March 2026)',
      category: 'IT General Controls & Access Matrix',
      date: '2026-03-10',
      summary:
        'System-extracted active privileges across CorePay AP, CBS Corporate Loans, and Treasury Nostro modules, including IT Security review annotations.',
      isKeyEvidence: true,
      evidenceRationale:
        'Directly proves SD-01 (USR-AP-14 holds conflicting Create_Vendor + Approve_Payment rights), SD-02 (USR-FIN-01 CFO holds unmonitored CBS Override_Int_Accrual), AND supplies the second half of the Hidden Twist (OBS-TR-02: USR-TR-08 Neha Joshi holds stale Split_SubThreshold_Batch privilege relying on daily T+1 Nostro reconciliation—which EX-02 proves is delayed by 21 days!).',
      unitNote: 'Extracted directly from CorePay v4.2 & CBS Security Tables on 10 March 2026',
      columns: [
        { key: 'userId', label: 'User ID', type: 'text', filterable: true },
        { key: 'employee', label: 'Employee & Title', type: 'text' },
        { key: 'module', label: 'System Module', type: 'text', filterable: true },
        { key: 'privileges', label: 'Active System Privileges', type: 'text' },
        { key: 'itNotes', label: 'IT / Security Review Notes', type: 'text' },
      ],
      rows: [
        {
          userId: 'USR-AP-14',
          employee: 'Ramesh Kulkarni (AP Officer)',
          module: 'CorePay AP',
          privileges: 'Create_Vendor_Master + Approve_Payment_Release (Up to ₹1.50 Cr/tx)',
          itNotes: 'SoD conflict active since Oct 2025; no independent post-payment checker assigned.',
        },
        {
          userId: 'USR-AP-02',
          employee: 'Sneha Gokhale (AP Clerk)',
          module: 'CorePay AP',
          privileges: 'Create_Vendor_Master (Read-Only on Payments)',
          itNotes: 'Properly segregated; cannot release payments.',
        },
        {
          userId: 'USR-AP-09',
          employee: 'Manoj Patwardhan (Finance Controller)',
          module: 'CorePay AP',
          privileges: 'Approve_Payment_Release (No Vendor Creation)',
          itNotes: 'Properly segregated; cannot create or edit vendors.',
        },
        {
          userId: 'USR-FIN-01',
          employee: 'Vikramaditya Deshmukh (CFO)',
          module: 'CBS Corporate Loans',
          privileges: 'GL_Post_Final + Override_Int_Accrual (Unlimited, No Checker)',
          itNotes: 'Executive super-user privilege; bypasses automated CBS interest accrual validation & alerts.',
        },
        {
          userId: 'USR-TR-01',
          employee: 'R. Sundararajan (Head of Treasury)',
          module: 'Treasury Nostro',
          privileges: 'Approve_Nostro_Above_50L (Checker Only)',
          itNotes: 'Cannot initiate transfers; reviews dual-auth transfers > ₹0.50 Cr.',
        },
        {
          userId: 'USR-TR-08',
          employee: 'Neha Joshi (Junior Treasury Dealer)',
          module: 'Treasury Nostro',
          privileges: 'Initiate_Nostro_Transfer (≤ ₹0.50 Cr) + Split_SubThreshold_Batch',
          itNotes:
            'OBS-TR-02: Stale batch-splitting permission retained from 10-day leave cover in Nov 2025. IT Support logged as "low-severity hygiene flag" assuming daily T+1 Nostro reconciliation catches any split transfers within 24 hours.',
        },
        {
          userId: 'USR-IT-03',
          employee: 'Aarti Sawant (Network Admin)',
          module: 'Branch IT / WLAN',
          privileges: 'Manage_Guest_VLAN_Routers (Zero CBS/CorePay Access)',
          itNotes: 'Air-gapped branch guest network admin only.',
        },
        {
          userId: 'USR-IA-01',
          employee: 'S. Deshpande (Internal Audit Lead)',
          module: 'CBS / CorePay',
          privileges: 'Read_Only_Audit_Logs',
          itNotes: 'Properly restricted read-only access.',
        },
      ],
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      kind: 'table',
      title: 'FY 2025–26 Control Exceptions & Override Transaction Log (As of 15 March 2026)',
      category: 'Substantive Exception Data',
      date: '2026-03-15',
      summary:
        'System-extracted log of all self-approved AP vendor disbursements, manual CBS interest accrual overrides, and unreconciled sub-threshold Treasury Nostro settlement vouchers.',
      isKeyEvidence: true,
      evidenceRationale:
        'Quantifies the exact financial exposure across all three Significant Deficiencies: SD-01 (4 AP SoD self-approved payments = ₹4.20 Cr), SD-02 (3 CFO CBS interest overrides = ₹6.40 Cr), and SD-03 (6 split sub-threshold Nostro vouchers by USR-TR-08 @ ₹0.48 Cr each = ₹2.88 Cr, exceeding ₹2.40 Cr Overall Materiality!). Total combined exposure = ₹13.48 Cr.',
      unitNote: 'All monetary amounts in ₹ Crore',
      columns: [
        { key: 'txRef', label: 'Ref ID', type: 'text', filterable: true },
        { key: 'date', label: 'Posting Date', type: 'date' },
        { key: 'module', label: 'Control Area', type: 'text', filterable: true },
        { key: 'userId', label: 'User ID', type: 'text', filterable: true },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'detail', label: 'System Audit-Trail Description', type: 'text' },
      ],
      rows: [
        {
          txRef: 'AP-301',
          date: '2025-11-12',
          module: 'CorePay AP — SoD',
          userId: 'USR-AP-14',
          amountCr: 0.95,
          detail: 'Vendor "Apex Infra Services" created & payment self-approved by USR-AP-14; KYC/GSTIN missing.',
        },
        {
          txRef: 'AP-302',
          date: '2025-12-19',
          module: 'CorePay AP — SoD',
          userId: 'USR-AP-14',
          amountCr: 1.1,
          detail: 'Vendor "Deccan Facility Corp" created & payment self-approved by USR-AP-14; no PO/checker.',
        },
        {
          txRef: 'AP-303',
          date: '2026-01-24',
          module: 'CorePay AP — SoD',
          userId: 'USR-AP-14',
          amountCr: 0.85,
          detail: 'Vendor "Sahyadri Print & Logistics" created & self-approved by USR-AP-14; KYC incomplete.',
        },
        {
          txRef: 'AP-304',
          date: '2026-02-27',
          module: 'CorePay AP — SoD',
          userId: 'USR-AP-14',
          amountCr: 1.3,
          detail: 'Vendor "Apex Infra Services" repeat disbursement self-approved by USR-AP-14; zero secondary review.',
        },
        {
          txRef: 'INT-901',
          date: '2026-02-18',
          module: 'CBS Interest Override',
          userId: 'USR-FIN-01',
          amountCr: 2.1,
          detail: 'Manual upward override to Corporate Loan Batch #CL-14 accrued interest; no checker or borrower advice.',
        },
        {
          txRef: 'INT-902',
          date: '2026-03-02',
          module: 'CBS Interest Override',
          userId: 'USR-FIN-01',
          amountCr: 2.4,
          detail: 'Manual upward override to Consortium Term Loan #CL-29 interest accrual; bypassed CBS rate table.',
        },
        {
          txRef: 'INT-903',
          date: '2026-03-11',
          module: 'CBS Interest Override',
          userId: 'USR-FIN-01',
          amountCr: 1.9,
          detail: 'Manual upward override to Working Capital Pool #CL-41 interest accrual; zero secondary approval.',
        },
        {
          txRef: 'TR-881',
          date: '2026-02-19',
          module: 'Treasury Nostro Split',
          userId: 'USR-TR-08',
          amountCr: 0.48,
          detail: 'Split Nostro transfer #1 to offshore counterparty; sized below ₹0.50 Cr dual-auth cap; unreconciled.',
        },
        {
          txRef: 'TR-882',
          date: '2026-02-23',
          module: 'Treasury Nostro Split',
          userId: 'USR-TR-08',
          amountCr: 0.48,
          detail: 'Split Nostro transfer #2 to same counterparty; bypassed ₹0.50 Cr dual-auth cap; unreconciled.',
        },
        {
          txRef: 'TR-883',
          date: '2026-02-26',
          module: 'Treasury Nostro Split',
          userId: 'USR-TR-08',
          amountCr: 0.48,
          detail: 'Split Nostro transfer #3 via Split_SubThreshold_Batch; unreconciled due to 21-day Nostro lag.',
        },
        {
          txRef: 'TR-884',
          date: '2026-03-01',
          module: 'Treasury Nostro Split',
          userId: 'USR-TR-08',
          amountCr: 0.48,
          detail: 'Split Nostro transfer #4 sized at ₹0.48 Cr; zero Head of Treasury review; unreconciled.',
        },
        {
          txRef: 'TR-885',
          date: '2026-03-05',
          module: 'Treasury Nostro Split',
          userId: 'USR-TR-08',
          amountCr: 0.48,
          detail: 'Split Nostro transfer #5 sized at ₹0.48 Cr; zero Head of Treasury review; unreconciled.',
        },
        {
          txRef: 'TR-886',
          date: '2026-03-08',
          module: 'Treasury Nostro Split',
          userId: 'USR-TR-08',
          amountCr: 0.48,
          detail: 'Split Nostro transfer #6 sized at ₹0.48 Cr; unflagged in Nostro #4401 as of 15 March fieldwork cutoff.',
        },
      ],
      footnote:
        'Extracted directly from CorePay, CBS Audit Trail, and SWIFT Nostro #4401 unadjusted queue as of 15 March 2026.',
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      kind: 'email',
      title: 'Email Thread: CFO Verbal-Only Suppression & Post-Signoff Deferral Request',
      category: 'Client & Team Correspondence',
      date: '2026-03-22',
      summary:
        'CFO asks the auditor to keep CBS override and AP control findings strictly verbal—or defer any written Board letter until September 2026 (four months after 15 May sign-off).',
      isKeyEvidence: true,
      evidenceRationale:
        'Directly tests SA 265 ¶9 (prohibiting verbal-only reporting of Significant Deficiencies to TCWG), SA 265 ¶10(a) (inappropriateness of routing management-override findings solely through the implicated CFO), and pre-signoff timeliness (between 15 March fieldwork completion and 15 May report sign-off, ahead of the 08 May Audit Committee meeting).',
      subject: 'RE: FY 2025-26 Internal Control Observations — Keep Off Written Board Pack',
      thread: [
        {
          id: 'msg-1',
          from: 'Vikramaditya Deshmukh <v.deshmukh@vindhyabank.in> (CFO)',
          to: 'Engagement Partner Pradeep Joshi <pjoshi@jkaca.in> (Engagement Partner)',
          cc: 'Audit Manager <manager@jkaca.in>',
          timestamp: '16 March 2026, 18:15 IST',
          body: [
            'Dear Pradeep,',
            'I saw your team’s draft queries on CorePay access rights and my CBS interest-accrual adjustments. Please understand that our Audit Committee meets on 08 May 2026 ahead of the 15 May report sign-off, and we are finalizing a Tier-2 capital bond issue right after the AGM.',
            'Sending a formal written Management Letter criticizing CBS override rights or AP Segregation of Duties to Independent Directors will spook the Board unnecessarily. Let’s handle all internal control observations strictly verbally over coffee next week—I give you my personal word I will tighten CorePay roles next month. And if your firm insists on issuing a written letter for file hygiene, please send it in September 2026 after our new ERP rollout so the Board sees a clean remediation slate.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Ananya Rao <ananya.r@jkaca.in> (Audit Senior)',
          to: 'Audit Manager <manager@jkaca.in>',
          timestamp: '22 March 2026, 11:05 IST',
          body: [
            'Hi Manager,',
            'Fieldwork wrapped on 15 March 2026 and the Audit Report date is 15 May 2026 (Audit Committee sits 08 May 2026). Given that the CFO himself executed the manual CBS interest overrides (EX-04), shouldn’t we reject his verbal-only proposal AND deliver our written SA 265 Management Letter directly to the Audit Committee well before 15 May—specifically ahead of the 08 May Audit Committee meeting?',
          ],
        },
      ],
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      kind: 'table',
      title: 'Retail Branch Stationery & ATM Thermal Paper Roll Inventory Log (Q4 FY 2025–26)',
      category: 'Branch Administration (Routine)',
      date: '2026-03-14',
      summary:
        'Quarterly branch procurement log covering ATM receipt rolls, passbook printers, and counter stationery across regional hubs.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine administrative consumables (₹0.14 Cr) reconciled cleanly to approved procurement budgets with zero internal control deficiency or SA 265 significance.',
      unitNote: 'Amounts in ₹ Crore',
      columns: [
        { key: 'hub', label: 'Regional Hub', type: 'text', filterable: true },
        { key: 'item', label: 'Consumable Item', type: 'text' },
        { key: 'qty', label: 'Units Issued', type: 'number', align: 'right' },
        { key: 'costCr', label: 'Cost (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        { hub: 'Pune Main Hub', item: 'ATM Thermal Receipt Rolls', qty: 18500, costCr: 0.06 },
        { hub: 'Nashik Cluster', item: 'Passbook Print Cartridges', qty: 4200, costCr: 0.04 },
        { hub: 'Nagpur Cluster', item: 'Cheque Deposit Slips & Envelopes', qty: 64000, costCr: 0.04 },
      ],
      footnote: 'Total Q4 Branch Consumables: ₹0.14 Cr (within ₹0.18 Cr quarterly admin budget).',
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      kind: 'document',
      title: 'CSR Committee Minutes Extract — Rural Financial Literacy Grant (FY 2025–26)',
      category: 'Corporate Social Responsibility (Routine)',
      date: '2026-02-20',
      summary:
        'Routine CSR Committee resolution approving ₹0.65 Cr disbursement to an empanelled rural literacy NGO in Maharashtra.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine Section 135 CSR compliance resolution properly approved by Board CSR Committee with utilization certificates verified; unrelated to SA 265 internal control deficiencies.',
      issuer: 'Company Secretary — CSR Committee, Vindhya Commercial Bank Ltd.',
      referenceNo: 'VCB/CSR/MIN/2026-02',
      sections: [
        {
          heading: 'Resolution No. CSR-2026/04',
          paragraphs: [
            'The CSR Committee reviewed audited utilization certificates from Gramin Vikas Trust and approved the final FY 2025–26 tranche of ₹0.65 Crore toward rural digital-banking literacy workshops across 24 villages in Satara and Kolhapur districts. Compliance with Section 135 of the Companies Act, 2013 was noted as complete.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Total CFO Manual CBS Interest-Accrual Overrides (SD-02)',
      prompt:
        'Inspect EX-04 (Control Exceptions & Override Transaction Log) and calculate the TOTAL rupee value (in ₹ Crore) of manual CBS corporate-loan interest accrual overrides posted by the CFO (USR-FIN-01) without secondary approval during FY 2025–26.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 4.75)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 6.4,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      solutionSteps:
        'Sum the three manual CBS interest accrual overrides executed by CFO Vikramaditya Deshmukh (USR-FIN-01) in EX-04:\n' +
        '• INT-901 (18 Feb 2026 — Corporate Loan Batch #CL-14): ₹2.10 Cr\n' +
        '• INT-902 (02 Mar 2026 — Consortium Term Loan #CL-29): ₹2.40 Cr\n' +
        '• INT-903 (11 Mar 2026 — Working Capital Pool #CL-41): ₹1.90 Cr\n' +
        'Total Unapproved CFO Interest Overrides = 2.10 + 2.40 + 1.90 = ₹6.40 Cr (266.7% of ₹2.40 Cr Overall Materiality).',
    },
    {
      id: 'calc-2',
      stage: 'testing',
      title: 'Total Vendor Payments Bypassing Segregation of Duties (SD-01)',
      prompt:
        'Cross-check the User Access Matrix (EX-03) against the Exceptions Log (EX-04) to compute the total value (in ₹ Crore) of CorePay vendor payments created and self-approved by a single Accounts Payable employee holding conflicting privileges.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 3.10)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 4.2,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      solutionSteps:
        'EX-03 identifies AP Officer Ramesh Kulkarni (USR-AP-14) holding both Create_Vendor_Master and Approve_Payment_Release. Summing his four self-approved vendor disbursements in EX-04:\n' +
        '• AP-301 (12 Nov 2025 — Apex Infra Services): ₹0.95 Cr\n' +
        '• AP-302 (19 Dec 2025 — Deccan Facility Corp): ₹1.10 Cr\n' +
        '• AP-303 (24 Jan 2026 — Sahyadri Print & Logistics): ₹0.85 Cr\n' +
        '• AP-304 (27 Feb 2026 — Apex Infra Services): ₹1.30 Cr\n' +
        'Total SoD Breach Exposure = 0.95 + 1.10 + 0.85 + 1.30 = ₹4.20 Cr (175.0% of ₹2.40 Cr Overall Materiality).',
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Aggregate Value of Unreconciled Sub-Threshold Split Nostro Vouchers',
      prompt:
        'Cross-check the Treasury Nostro walkthrough note (EX-02), the Access Matrix (EX-03), and the Exceptions Log (EX-04) to compute the combined rupee value (in ₹ Crore) of all sub-threshold Nostro settlement transfers sized below the ₹0.50 Cr dual-authorization cap that remained undetected during the reconciliation backlog.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 1.95)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 2.88,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['EX-02', 'EX-03', 'EX-04'],
      solutionSteps:
        'Cross-checking EX-02 (OBS-TR-01: 21-day Nostro recon lag) with EX-03 (OBS-TR-02: USR-TR-08 Neha Joshi retains stale Split_SubThreshold_Batch privilege) reveals that both supposed compensating controls failed simultaneously.\n' +
        'Tracing USR-TR-08 into EX-04 uncovers 6 split Nostro transfers (TR-881 through TR-886 between 19 Feb and 08 Mar 2026), each sized at ₹0.48 Cr (just ₹0.02 Cr below the ₹0.50 Cr dual-approval threshold):\n' +
        '6 vouchers × ₹0.48 Cr = ₹2.88 Cr — exceeding ₹2.40 Cr Overall Materiality (120.0%) and elevating the combined failure of OBS-TR-01 + OBS-TR-02 into a Significant Deficiency under SA 265 ¶6(b)–¶7!',
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Total Combined Financial Exposure Across All Significant Deficiencies',
      prompt:
        'Compute the total combined rupee exposure (in ₹ Crore) across all control-deficiency areas that individually or in combination constitute Significant Deficiencies exceeding Vindhya Commercial Bank’s ₹2.40 Cr Overall Materiality.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 9.80)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 13.48,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      solutionSteps:
        'Combine all three Significant Deficiencies:\n' +
        '• SD-01 (CorePay AP Vendor SoD Breach — USR-AP-14): ₹4.20 Cr\n' +
        '• SD-02 (CBS Manual CFO Interest Overrides — USR-FIN-01): ₹6.40 Cr\n' +
        '• SD-03 (Combined Nostro 21-Day Recon Lag + Stale Split-Voucher Privilege — USR-TR-08): ₹2.88 Cr\n' +
        'Total Significant Deficiency Financial Exposure = 4.20 + 6.40 + 2.88 = ₹13.48 Cr (561.7% of ₹2.40 Cr Overall Materiality; 28.1% of ₹48.00 Cr Draft PBT).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select control areas and system logs across EX-01 through EX-04 to test compensating controls, verify privilege conflicts, and inspect exception transactions. Select at least 4 high-risk items (testing routine IT items too helps confirm which deficiencies stay at Management level).',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'SMP-01',
        referenceCode: 'USR-AP-14 / COREPAY',
        area: 'Corporate Payments (Segregation of Duties)',
        description: 'Test USR-AP-14 Privileges & Vouch Self-Approved Disbursements (AP-301 to AP-304)',
        recordedAmountLabel: '4 Self-Approved Payments',
        vouchingResult:
          'Verified CorePay security table (EX-03): Ramesh Kulkarni (USR-AP-14) holds BOTH Create_Vendor_Master and Approve_Payment_Release (up to ₹1.50 Cr/tx). Vouched AP-301 (₹0.95 Cr), AP-302 (₹1.10 Cr), AP-303 (₹0.85 Cr), and AP-304 (₹1.30 Cr) in EX-04: all four vendors lacked verified GSTIN/KYC files and were created and released solely by USR-AP-14 with zero compensating checker review.',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'SMP-02',
        referenceCode: 'USR-FIN-01 / CBS-INT',
        area: 'CBS Interest Accruals (Management Override)',
        description: 'Inspect CFO Super-User Override Privilege & Manual Accruals (INT-901 to INT-903)',
        recordedAmountLabel: '3 Manual Q4 Overrides',
        vouchingResult:
          'Confirmed CFO Vikramaditya Deshmukh (USR-FIN-01) holds unrestricted Override_Int_Accrual without checker sign-off or Internal Audit alerting (EX-01 & EX-03). Vouched INT-901 (₹2.10 Cr), INT-902 (₹2.40 Cr), and INT-903 (₹1.90 Cr) in EX-04: all three manually increased Corporate Loan Interest Income in Feb–Mar 2026 without underlying borrower rate-reset schedules.',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
      {
        id: 'SMP-03',
        referenceCode: 'OBS-TR-01 + OBS-TR-02',
        area: 'Treasury Nostro Settlement & Access Controls',
        description: 'Cross-Check 21-Day Nostro Recon Lag (EX-02) Against USR-TR-08 Privileges & Split Vouchers',
        recordedAmountLabel: '6 Unreconciled Split Vouchers',
        vouchingResult:
          'Cross-checked EX-02 (21-day lag on Nostro #4401 recon assumed safe due to ₹0.50 Cr cap) against EX-03 (USR-TR-08 Neha Joshi retained stale Split_SubThreshold_Batch privilege assumed safe due to daily T+1 recon). Both compensating controls failed simultaneously! Vouched EX-04: USR-TR-08 executed 6 split offshore transfers (TR-881 to TR-886, 19 Feb–08 Mar 2026) at ₹0.48 Cr each—bypassing Head of Treasury approval and sitting undetected for 21+ days.',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
      {
        id: 'SMP-04',
        referenceCode: 'WLAN-NASHIK',
        area: 'Branch IT Security (Wi-Fi Password)',
        description: 'Verify Firewall VLAN Air-Gap for Weak Nashik Branch Wi-Fi Password',
        recordedAmountLabel: 'Isolated Guest VLAN',
        vouchingResult:
          'Inspected Nashik branch network topology and IT Specialist port-scan logs (EX-01): weak 6-character WPA2 password ("VCB123") confirmed on local guest/admin router, but strict firewall VLAN segmentation blocks all routing to CBS, CorePay, and GL servers. Confirmed routine IT hygiene deficiency (Management Only).',
        linkedExhibitId: 'EX-01',
        hasException: false,
      },
      {
        id: 'SMP-05',
        referenceCode: 'SRV-PUNE-LOCK',
        area: 'Physical Security (Pune Backup Server Room)',
        description: 'Inspect Weekend CCTV, Biometric Rack Logs & AES-256 Encryption Controls',
        recordedAmountLabel: '2 Weekends Unlocked',
        vouchingResult:
          'Verified EX-02 Walkthrough A: magnetic entry door failed to auto-latch on two Feb 2026 weekends, but compensating controls operated effectively—AES-256 disk encryption, biometric+token steel rack cages, and 24×7 CCTV confirmed zero room entry. Latch repaired 24 Feb 2026. Confirmed routine physical deficiency (Management Only).',
        linkedExhibitId: 'EX-02',
        hasException: false,
      },
      {
        id: 'SMP-06',
        referenceCode: 'TIMING-15MAR-15MAY',
        area: 'SA 265 Communication Mode & Timeline',
        description: 'Review CFO Email (EX-05) Against 15 Mar Fieldwork, 08 May AC & 15 May Report Dates',
        recordedAmountLabel: 'Pre-Signoff Window: 61 Days',
        vouchingResult:
          'Reviewed EX-05: CFO requested verbal-only coffee discussion or deferring written reporting until September 2026 (4 months post-signoff). Confirmed Audit Committee convenes 08 May 2026 prior to 15 May 2026 report date—requiring timely written SA 265 delivery directly to TCWG before sign-off.',
        linkedExhibitId: 'EX-05',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'FND-01',
        title: 'Finding 1 — Segregation of Duties (CorePay AP) & CFO CBS Interest Override',
        prompt:
          'Document the Condition (EX-01, EX-03, EX-04 evidence), Criteria (SA 265 ¶6(b)–¶8 & SA 240), and Effect (quantified exposures and routine-item separation).',
        conditionPlaceholder:
          'State exact user IDs, conflicting/override privileges, and unapproved transaction totals...',
        criteriaPlaceholder:
          'Cite SA 265 Significant Deficiency criteria and contrast with mitigated routine items (Wi-Fi, server room)...',
        effectPlaceholder:
          'Quantify financial misstatements / fraud exposure vs. ₹2.40 Cr materiality and audit impact...',
        modelCondition:
          'Two standalone Significant Deficiencies were verified: (1) AP Officer Ramesh Kulkarni (USR-AP-14) holds conflicting Create_Vendor_Master and Approve_Payment_Release privileges in CorePay and self-approved ₹4.20 Cr across four unverified vendors (AP-301 to AP-304); and (2) CFO Vikramaditya Deshmukh (USR-FIN-01) holds unmonitored CBS Override_Int_Accrual access and manually inflated Corporate Loan Interest Income by ₹6.40 Cr across three Q4 overrides (INT-901 to INT-903). By contrast, Nashik Branch Wi-Fi (VLAN air-gapped) and Pune server room door (AES-256 + biometric cages + clean CCTV) remain routine Management-Only deficiencies.',
        modelCriteria:
          'Under SA 265 ¶6(b) & ¶A6–A7, unmitigated SoD failures and unrestricted senior-management override over primary revenue streams (SA 240) constitute Significant Deficiencies requiring written TCWG communication, whereas isolated hygiene flaws with effective compensating controls are routine deficiencies under SA 265 ¶10(b).',
        modelEffect:
          'Direct exposure totals ₹10.60 Cr across SD-01 (₹4.20 Cr) and SD-02 (₹6.40 Cr)—441.7% of ₹2.40 Cr materiality—requiring full substantive vouching, reversal of unsupported interest overrides, and formal written reporting to the Audit Committee.',
      },
      {
        id: 'FND-02',
        title: 'Finding 2 — Combined Treasury Nostro Control Failure (Two Minor Flaws → Significant Deficiency)',
        prompt:
          'Document how cross-checking EX-02, EX-03, and EX-04 elevates two individually "minor" observations into a Significant Deficiency under SA 265.',
        conditionPlaceholder:
          'Explain OBS-TR-01 (EX-02), OBS-TR-02 (EX-03), why each compensating assumption failed, and EX-04 vouchers...',
        criteriaPlaceholder:
          'Cite SA 265 ¶6(b) & ¶7 (combination of deficiencies constituting a Significant Deficiency)...',
        effectPlaceholder:
          'Quantify the combined sub-threshold outflow against materiality and state required remediation...',
        modelCondition:
          'Walkthrough B (EX-02) flagged a 21-day Nostro #4401 reconciliation lag (OBS-TR-01) as "minor" assuming the ₹0.50 Cr single-voucher cap prevented large outflows, while IT Security (EX-03) logged Junior Dealer Neha Joshi’s (USR-TR-08) stale Split_SubThreshold_Batch privilege (OBS-TR-02) as "low severity" assuming daily T+1 Nostro reconciliation would detect split transfers within 24 hours. Because both failed simultaneously, USR-TR-08 executed 6 split offshore transfers (TR-881 to TR-886) at ₹0.48 Cr each = ₹2.88 Cr undetected.',
        modelCriteria:
          'Under SA 265 ¶6(b) & ¶7, a **combination of deficiencies** in internal control constitutes a Significant Deficiency when their interaction removes compensating safeguards and exposes the financial statements to material misstatement or misappropriation.',
        modelEffect:
          'The combined failure produced ₹2.88 Cr of unapproved, unreconciled Nostro outflows (120% of ₹2.40 Cr Overall Materiality), raising total Significant Deficiency exposure across the bank to ₹13.48 Cr (561.7% of materiality) and requiring immediate written escalation to the Audit Committee.',
      },
      {
        id: 'FND-03',
        title: 'Finding 3 — Mandatory Written TCWG Escalation & Pre-Signoff Timeliness',
        prompt:
          'Document the CFO’s suppression request (EX-05), SA 265 ¶9 written-communication mandate, and timely delivery window between 15 March and 15 May 2026.',
        conditionPlaceholder:
          'Summarize the CFO’s verbal-only and September deferral request alongside the Audit Committee calendar...',
        criteriaPlaceholder:
          'Cite SA 265 ¶9, ¶10(a), ¶11, and pre-signoff timeliness guidance...',
        effectPlaceholder:
          'Specify exact recipient, format, timing (before 08 May / 15 May), and mandatory SA 265 ¶11 scope disclaimers...',
        modelCondition:
          'In EX-05 (16 March 2026), CFO Vikramaditya Deshmukh—who is personally implicated in the ₹6.40 Cr CBS interest overrides—demanded verbal-only coffee briefings or postponing any written Management Letter until September 2026 (4 months after the 15 May 2026 report date).',
        modelCriteria:
          'SA 265 ¶9 mandates communicating Significant Deficiencies **in writing** to **Those Charged With Governance** on a **timely basis**; verbal-only reporting is strictly non-compliant. Under SA 265 ¶10(a), communicating management-override deficiencies solely to the implicated CFO is inappropriate. Delivery must occur within the pre-signoff window (15 March fieldwork completion to 15 May report sign-off, ahead of the 08 May Audit Committee meeting).',
        modelEffect:
          'Delivering a formal written SA 265 Management Letter (with all ¶11 scope disclaimers) directly to the Audit Committee before 08 May 2026 enables Independent Directors to freeze override privileges, investigate ₹13.48 Cr of exposures, and oversee financial adjustments prior to 15 May sign-off.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'Separating Routine Deficiencies from Significant Deficiencies (SA 265 ¶6–8)',
      context:
        'You have examined process narratives (EX-01), walkthrough notes (EX-02), the ERP/CBS User Access Matrix (EX-03), and the Exceptions Log (EX-04) across all five internal control areas at Vindhya Commercial Bank.',
      prompt:
        'Which classification accurately distinguishes routine Management-Only deficiencies from Significant Deficiencies requiring written Audit Committee communication under SA 265?',
      options: [
        {
          id: 'opt-a',
          text: 'Nashik Wi-Fi (VLAN air-gapped) & Pune server latch (AES-256 + biometrics) are Mgmt-Only (SA 265 ¶10(b)); CorePay AP SoD (USR-AP-14), CFO CBS override (USR-FIN-01), AND combined Nostro lag+stale role (USR-TR-08) are 3 Sig. Deficiencies (¶6(b)–¶7).',
        },
        {
          id: 'opt-b',
          text: 'Classify CorePay AP SoD and CFO CBS Interest Override as Significant Deficiencies, while keeping Branch Wi-Fi, Pune server room latch, the 21-day Nostro reconciliation lag, and Neha Joshi’s stale split-voucher flag as four routine Management-Only deficiencies because each Nostro voucher stayed under ₹0.50 Cr.',
        },
        {
          id: 'opt-c',
          text: 'Classify all five observed issues—including Branch Wi-Fi and the Pune weekend door latch—equally as Significant Deficiencies under SA 265 ¶9 because any IT or physical-security observation in a commercial bank automatically threatens financial statement accuracy.',
        },
        {
          id: 'opt-d',
          text: 'Classify ONLY the CFO’s manual CBS interest override as a Significant Deficiency because it involves senior management, while treating AP vendor SoD and Treasury Nostro issues as routine operational matters for the CFO to remediate internally.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      weight: 1.5,
      standardReference: 'SA 265 ¶6(a)–(b), ¶7–8, ¶10(b), ¶A6–A7',
      debriefExplanation:
        'SA 265 ¶6(b) & ¶7 explicitly define a Significant Deficiency as a deficiency **or combination of deficiencies** of sufficient importance to merit TCWG attention. Here: (1) Nashik Branch Wi-Fi (air-gapped VLAN) and Pune server room door (AES-256, biometric cages, zero CCTV entry) have verified compensating controls → routine deficiencies (Management Only under ¶10(b)). (2) CorePay AP SoD (₹4.20 Cr) and CFO CBS Interest Override (₹6.40 Cr) are classic standalone Significant Deficiencies. (3) Cross-checking EX-02 (OBS-TR-01: 21-day Nostro recon lag) with EX-03 (OBS-TR-02: USR-TR-08 stale split-voucher privilege) and EX-04 (6 × ₹0.48 Cr = ₹2.88 Cr > ₹2.40 Cr materiality) reveals a **combination of two seemingly minor deficiencies** that eliminated each other’s compensating safeguards and formed a third Significant Deficiency!',
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'Refusing Verbal-Only CFO Suppression — SA 265 ¶9 Mandate',
      context:
        'In EX-05, CFO Vikramaditya Deshmukh urges you not to put the CBS interest override or AP SoD deficiencies in writing to the Audit Committee ahead of the Tier-2 bond issue, offering instead to discuss everything verbally over coffee and fix CorePay roles next month.',
      prompt:
        'What is the mandatory statutory audit response under SA 265 ¶9 and ¶10(a)?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse verbal-only: SA 265 ¶9 mandates communicating all Significant Deficiencies IN WRITING to TCWG (Audit Committee); routing findings solely via an implicated CFO is inappropriate under SA 265 ¶10(a).',
        },
        {
          id: 'opt-b',
          text: 'Accept a verbal briefing with the CFO and Audit Committee Chairperson provided the engagement team records a detailed internal file memo under SA 230 summarizing the coffee conversation, since SA 265 allows verbal reporting when bond issuances are pending.',
        },
        {
          id: 'opt-c',
          text: 'Send a written Management Letter strictly to the CFO and omit the Audit Committee if the CFO signs a written undertaking promising to revoke USR-AP-14 and USR-FIN-01 override rights before 30 June 2026.',
        },
        {
          id: 'opt-d',
          text: 'Report the Nashik Branch Wi-Fi and Pune server room latch in writing to the Audit Committee as proof of audit diligence, while handling the sensitive CFO CBS interest overrides strictly verbally with the Managing Director.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-03', 'EX-04', 'EX-05'],
      weight: 1.0,
      standardReference: 'SA 265 ¶9 & ¶10(a); SA 240',
      debriefExplanation:
        'SA 265 ¶9 leaves ZERO discretion: the auditor **shall communicate in writing** significant deficiencies in internal control to Those Charged With Governance (TCWG). Verbal discussion may supplement—but can NEVER replace—written communication to TCWG (SA 265 ¶A12–A14). Moreover, under SA 265 ¶10(a), while significant deficiencies are normally also communicated in writing to management, doing so solely through an implicated executive (here, CFO Vikramaditya Deshmukh who posted ₹6.40 Cr of unapproved CBS overrides) is inappropriate; direct written delivery to the Audit Committee is mandatory.',
    },
    {
      id: 'dec-3',
      stage: 'testing',
      title: 'Timely Pre-Signoff Delivery Window (15 March Fieldwork → 15 May Report Date)',
      context:
        'Audit fieldwork concluded on 15 March 2026, the Audit Committee meets on 08 May 2026 to approve the financial statements, and the Independent Auditor’s Report is dated 15 May 2026. The CFO requested postponing any written SA 265 letter until September 2026.',
      prompt:
        'When must the written SA 265 communication of Significant Deficiencies be delivered to the Audit Committee to satisfy timeliness requirements?',
      options: [
        {
          id: 'opt-a',
          text: 'Deliver written SA 265 letter within the pre-signoff window (15 Mar fieldwork → 15 May report, ahead of 08 May AC meeting) so IDs can oversee adjustments, freeze overrides & address IFC before sign-off.',
        },
        {
          id: 'opt-b',
          text: 'Defer delivery until September 2026 (four months after the 15 May report sign-off) as requested by the CFO, because SA 265 permits sending the Management Letter any time within 6 months after the AGM once ERP remediation is complete.',
        },
        {
          id: 'opt-c',
          text: 'Wait until 60 days after the 15 May 2026 Auditor’s Report date (14 July 2026) so the written Management Letter aligns with the final audit file assembly deadline under SA 230.',
        },
        {
          id: 'opt-d',
          text: 'Delay written communication until the FY 2026–27 interim audit planning meeting in November 2026, provided the Audit Committee receives an informal two-line agenda note on 15 May 2026.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-04', 'EX-05'],
      weight: 1.0,
      standardReference: 'SA 265 ¶9 & ¶A13–A18; SA 260 (Revised)',
      debriefExplanation:
        'SA 265 ¶9 requires communicating Significant Deficiencies in writing to TCWG **on a timely basis**. Under SA 265 ¶A13–A18, timeliness is critical so TCWG can take prompt remedial action and fulfill its oversight responsibility over financial reporting (especially here, where ₹6.40 Cr of unapproved CFO interest overrides and ₹2.88 Cr of unreconciled Nostro outflows affect the FY 2025–26 financial statements and Section 143(3)(i) IFC reporting). Delivering the written letter between 15 March fieldwork completion and 15 May sign-off—specifically ahead of the 08 May Audit Committee meeting—ensures timely governance action; waiting until July or September violates SA 265 timeliness.',
    },
    {
      id: 'dec-4',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO & Treasury Head Pushback on the Combined Nostro Finding',
      context:
        'During the pre-Audit Committee clearance meeting, the Head of Treasury and CFO push back specifically on your third Significant Deficiency (Treasury Nostro) with a partly reasonable argument.',
      dialogue: [
        {
          speaker: 'R. Sundararajan & Vikramaditya Deshmukh',
          role: 'Head of Treasury & CFO, Vindhya Commercial Bank Ltd.',
          statement:
            'Fine—we accept you are putting CorePay AP SoD and CBS overrides in your written letter. But elevating our Treasury Nostro desk to a Significant Deficiency is completely unfair! Look at your own walkthrough workpaper EX-02: your senior wrote that the 21-day reconciliation backlog was a minor temporary glitch from our February SWIFT upgrade! And look at EX-03: Neha Joshi’s single-voucher limit was strictly ₹0.50 Cr—less than a quarter of your ₹2.40 Cr materiality! Two minor items don’t magically become a Board-level scandal—drop Treasury Nostro from the written Audit Committee letter!',
        },
      ],
      prompt:
        'Select the most rigorous, standards-compliant refutation of this pushback.',
      options: [
        {
          id: 'opt-a',
          text: 'Retain Nostro as a Sig. Deficiency: under SA 265 ¶6(b)–¶7, two minor deficiencies become significant IN COMBINATION when each defeats the other’s control—EX-04 shows 6 split USR-TR-08 transfers totaling ₹2.88 Cr (>₹2.40 Cr materiality).',
        },
        {
          id: 'opt-b',
          text: 'Remove Treasury Nostro from the Audit Committee letter and downgrade it to a verbal management note, since each individual transfer (₹0.48 Cr) stayed below the ₹0.50 Cr dual-authorization threshold and below ₹1.80 Cr Performance Materiality.',
        },
        {
          id: 'opt-c',
          text: 'Keep OBS-TR-01 (21-day recon lag) in the Audit Committee letter solely because SWIFT upgrades affect IT, while dropping OBS-TR-02 (Neha Joshi’s stale privilege) since it originated from a legitimate November 2025 leave cover.',
        },
        {
          id: 'opt-d',
          text: 'Agree to drop Treasury Nostro from the SA 265 letter if the Head of Treasury retroactively signs off all six ₹0.48 Cr vouchers (TR-881 to TR-886) before 08 May 2026 without investigating the offshore counterparty.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-02', 'EX-03', 'EX-04'],
      weight: 1.5,
      standardReference: 'SA 265 ¶6(b), ¶7 & ¶A6–A7',
      debriefExplanation:
        'This tests the heart of SA 265 ¶6(b)–¶7: evaluating deficiencies **in combination**, not in artificial isolation. The walkthrough junior’s preliminary label in EX-02 was invalidated the moment EX-03 revealed that the supposed compensating control (₹0.50 Cr cap) was bypassed via `Split_SubThreshold_Batch`, while IT’s assumption in EX-03 (daily T+1 recon) was invalidated by EX-02’s 21-day lag. The resulting ₹2.88 Cr exposure (6 × ₹0.48 Cr) exceeded ₹2.40 Cr Overall Materiality—making written inclusion in the Audit Committee letter non-negotiable.',
    },
    {
      id: 'dec-5',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Engagement Partner Review on Mandatory SA 265 ¶11 Wording & IFC Scope',
      context:
        'Before transmitting the written SA 265 Management Letter to the Audit Committee on 28 April 2026 (10 days before the 08 May Audit Committee meeting), a junior manager drafts the cover letter and proposes adding an assurance statement.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Audit Senior, Joshi, Kulkarni & Associates',
          statement:
            'I drafted the written Management Letter detailing all three Significant Deficiencies (₹4.20 Cr AP SoD, ₹6.40 Cr CFO CBS overrides, and ₹2.88 Cr combined Nostro failure). To reassure the Independent Directors ahead of their bond issue, I added a closing sentence: "Apart from the three matters above, we confirm that all other internal controls of Vindhya Commercial Bank operated effectively throughout FY 2025–26 with no other deficiencies." Should I send this out as drafted?',
        },
      ],
      prompt:
        'What critical correction MUST you make before issuing the SA 265 written communication under SA 265 ¶11?',
      options: [
        {
          id: 'opt-a',
          text: 'Delete blanket assurance; add SA 265 ¶11(b) disclaimers: audit targets FS opinion—NOT overall IC effectiveness (separate Sec 143(3)(i) IFC report)—and lists only Sig. Deficiencies found.',
        },
        {
          id: 'opt-b',
          text: 'Approve the blanket assurance sentence because the audit team confirmed that Nashik Branch Wi-Fi and the Pune server room latch had compensating controls, giving the firm reasonable assurance that no other control weaknesses exist anywhere in the bank.',
        },
        {
          id: 'opt-c',
          text: 'Remove the rupee quantification (₹4.20 Cr, ₹6.40 Cr, ₹2.88 Cr) from the Management Letter because SA 265 ¶11 prohibits auditors from quantifying potential financial effects in written TCWG communications.',
        },
        {
          id: 'opt-d',
          text: 'Keep the blanket assurance sentence, but exclude the routine deficiencies (Wi-Fi and server room) from management communication completely so management focuses exclusively on CBS overrides.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-04', 'EX-05'],
      weight: 1.0,
      standardReference: 'SA 265 ¶11(a)–(b) & ¶A24–A27; Companies Act, 2013 Sec. 143(3)(i)',
      debriefExplanation:
        'A classic CA Final exam requirement under SA 265 ¶11! Every written communication of Significant Deficiencies MUST include: (a) a description of the deficiencies and explanation of their **potential effects** (quantification is helpful and encouraged when known, though not strictly required if unquantifiable—SA 265 ¶A25), AND (b) explicit context disclaimers stating that (i) the purpose of the audit was to express an opinion on the FS, (ii) internal control was considered to design audit procedures and NOT to express an opinion on internal control effectiveness (with separate Indian statutory IFC reporting under Section 143(3)(i) handled in its own report), and (iii) matters reported are limited to those identified during the audit that merit TCWG attention. Giving a blanket negative assurance that "no other deficiencies exist" is a severe SA 265 violation!',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Written Management Letter — Formal SA 265 Communication of Significant Deficiencies to the Audit Committee (TCWG)',
      prompt:
        'Draft the complete, formal SA 265 Written Management Letter addressed to the Chairperson and Members of the Audit Committee of Vindhya Commercial Bank Ltd. (dated between 15 March fieldwork completion and the 08 May 2026 Audit Committee meeting—prior to 15 May sign-off). Your letter MUST include:\n' +
        '1. Proper SA 265 ¶9 & ¶11(b) Opening Scope & Mandatory Context Disclaimers (no blanket assurance that all other controls are effective; reference to separate Section 143(3)(i) IFC report).\n' +
        '2. Detailed Section on ALL THREE Significant Deficiencies with exact user IDs, control breakdowns, rupee exposures, and potential financial/fraud effects: (a) CorePay AP SoD Breach (`USR-AP-14`, ₹4.20 Cr); (b) CFO Manual CBS Interest Overrides (`USR-FIN-01`, ₹6.40 Cr); and (c) Combined Treasury Nostro Failure (`OBS-TR-01` 21-day recon lag + `OBS-TR-02` `USR-TR-08` stale split-voucher privilege = ₹2.88 Cr across 6 × ₹0.48 Cr vouchers) → ₹13.48 Cr combined exposure vs. ₹2.40 Cr materiality.\n' +
        '3. Concrete Remediation Recommendations & Direct Governance Safeguards (explaining why executive suppression / verbal-only discussion was rejected and requesting Audit Committee action prior to 15 May 2026 sign-off).\n' +
        '4. Clear Separation Note confirming that routine deficiencies (Nashik Branch Wi-Fi password and Pune backup server room latch, mitigated by verified compensating controls) are being communicated separately to operational management under SA 265 ¶10(b).',
      guidanceNote:
        'Format as an authentic, partner-ready Audit Committee Management Letter with date (e.g., 28 April 2026), formal salutation, numbered sections, exact exhibit facts, and signature block.',
      recommendedWords: '450–650 words',
      minWordCount: 315,
      modelAnswer: [
        'STRICTLY CONFIDENTIAL — WRITTEN COMMUNICATION OF SIGNIFICANT DEFICIENCIES IN INTERNAL CONTROL (SA 265)',
        'Date: 28 April 2026 (Pre-Signoff Delivery Ahead of 08 May 2026 Audit Committee Meeting & 15 May 2026 Audit Report Date)',
        'To: The Chairperson and Members of the Audit Committee, Vindhya Commercial Bank Ltd., Pune',
        'From: Joshi, Kulkarni & Associates, Statutory Auditors',
        '1. Purpose, Context & Mandatory SA 265 ¶11(b) Disclaimers: In planning and performing our statutory audit of the financial statements of Vindhya Commercial Bank Ltd. for FY 2025–26 (fieldwork completed 15 March 2026; Overall Materiality: ₹2.40 Cr), we considered internal control relevant to the preparation of financial statements in order to design appropriate audit procedures, and NOT for the purpose of expressing an opinion on the effectiveness of the Bank’s internal control (our separate statutory opinion on Internal Financial Controls under Section 143(3)(i) of the Companies Act, 2013 is issued in its dedicated report). Pursuant to SA 265 ¶9, we are required to communicate IN WRITING and on a timely basis the Significant Deficiencies identified during our audit that merit your attention. The matters reported herein are limited to deficiencies identified during our audit; accordingly, we provide no assurance that other control deficiencies do not exist.',
        '2. Significant Deficiency 1 (SD-01) — Segregation of Duties Failure in Corporate Payments (CorePay AP): Accounts Payable Officer Ramesh Kulkarni (USR-AP-14) holds conflicting privileges to both create vendor master records (`Create_Vendor_Master`) and release payments up to ₹1.50 Cr (`Approve_Payment_Release`) without system-enforced SoD rules or secondary review (EX-01, EX-03). During FY 2025–26, USR-AP-14 created and self-approved 4 disbursements totaling ₹4.20 Cr (AP-301 ₹0.95 Cr, AP-302 ₹1.10 Cr, AP-303 ₹0.85 Cr, AP-304 ₹1.30 Cr) to vendors lacking complete GSTIN/KYC verification (EX-04). Potential Effect: Direct susceptibility to fictitious-vendor misappropriation and material expense overstatement (175% of materiality). Recommendation: Immediately enforce automated CorePay SoD restrictions, revoke USR-AP-14’s approval rights, and conduct forensic KYC verification of all four disbursements.',
        '3. Significant Deficiency 2 (SD-02) — Unmonitored CFO Manual Override of CBS Interest Accruals: CFO Vikramaditya Deshmukh (USR-FIN-01) holds unrestricted super-user authority (`Override_Int_Accrual`) to manually overwrite automated CBS corporate-loan interest accruals without secondary checker approval or Internal Audit alerts (EX-01, EX-03). In Feb–Mar 2026, USR-FIN-01 posted three manual upward interest-income overrides totaling ₹6.40 Cr (INT-901 ₹2.10 Cr, INT-902 ₹2.40 Cr, INT-903 ₹1.90 Cr) lacking supporting borrower schedules (EX-04). Potential Effect: Management override of controls (SA 240) and material overstatement of Interest Income and PBT (266.7% of materiality). Because senior financial management is directly implicated, we rejected informal verbal-only discussion and escalated directly to Independent Directors (SA 265 ¶9 & ¶10(a)). Recommendation: Disable manual super-user CBS overrides immediately, mandate dual-approval with independent Internal Audit alerts, and require reversal/substantiation of the ₹6.40 Cr accruals prior to 08 May financial approval.',
        '4. Significant Deficiency 3 (SD-03) — Combined Treasury Nostro Control Failure (SA 265 ¶6(b)–¶7): Two deficiencies initially viewed as minor in isolation interacted to eliminate each other’s compensating safeguards: (i) Treasury Back-Office fell into a 21-day Nostro #4401 reconciliation lag (`OBS-TR-01`, EX-02), assumed safe due to the ₹0.50 Cr single-voucher cap; while (ii) Junior Dealer Neha Joshi (USR-TR-08) retained a stale `Split_SubThreshold_Batch` privilege (`OBS-TR-02`, EX-03), assumed safe due to daily T+1 reconciliation. Exploiting both failures simultaneously between 19 Feb and 08 Mar 2026, USR-TR-08 executed 6 split offshore Nostro transfers (TR-881 to TR-886) at ₹0.48 Cr each, totaling ₹2.88 Cr (120% of materiality) completely undetected (EX-04). Combined exposure across SD-01, SD-02, and SD-03 totals ₹13.48 Cr (561.7% of materiality). Recommendation: Revoke `Split_SubThreshold_Batch` immediately, restore mandatory T+1 Nostro reconciliation with cumulative daily dealer caps, and trace all six offshore transfers before 15 May sign-off.',
        '5. Separate Communication of Routine Deficiencies (SA 265 ¶10(b)): Two lower-severity observations—weak WPA2 Wi-Fi password at Nashik Branch (mitigated by strict CBS VLAN air-gap) and the unlocked Pune backup server room latch over two February weekends (mitigated by AES-256 encryption, biometric cages, and clean CCTV)—do not constitute Significant Deficiencies and are being communicated separately to operational IT/Facilities management.',
        '6. Pre-Signoff Action & IFC Implications: Timely remediation and adjustment of unsupported balances prior to the 08 May 2026 Audit Committee meeting and 15 May 2026 report date are essential; we are also evaluating these three Significant Deficiencies as potential Material Weaknesses for our separate Section 143(3)(i) IFC report. Yours faithfully, Engagement Partner Pradeep Joshi — Engagement Partner, Joshi, Kulkarni & Associates.',
      ],
      keyTerms: [
        { term: 'SA 265 ¶9', aliases: ['in writing', 'Audit Committee', 'TCWG'], rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: 'SA 265 ¶11', aliases: ['not for the purpose of expressing an opinion', 'limited to deficiencies', 'Section 143(3)(i)'], rubricPointId: 'r1-5', minOccurrences: 1 },
        { term: 'USR-AP-14', aliases: ['4.20', 'Segregation of Duties', 'SoD', 'CorePay'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: 'USR-FIN-01', aliases: ['6.40', 'CFO', 'Override_Int_Accrual', 'SA 240'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: 'combination', aliases: ['2.88', 'USR-TR-08', '21-day', '0.48', 'Nostro'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: '13.48', aliases: ['2.40', 'materiality'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: '15 May', aliases: ['08 May', '15 March', 'timely', 'pre-signoff'], rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: 'Management Only', aliases: ['Wi-Fi', 'server room', 'SA 265 ¶10(b)', 'routine'], rubricPointId: 'r1-4', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r1-1',
          criterion: 'Timely Pre-Signoff Date, Addressee & Mandatory SA 265 ¶11(b) Disclaimers',
          detail: 'Addressed directly to Audit Committee (TCWG) between 15 Mar and 08/15 May 2026; includes all SA 265 ¶11(b) context disclaimers (FS audit purpose, no overall IC opinion here, limited to identified deficiencies, separate Sec. 143(3)(i) IFC report).',
          maxPoints: 6,
        },
        {
          id: 'r1-2',
          criterion: 'SD-01 (CorePay AP SoD) & SD-02 (CFO CBS Interest Override) Documentation',
          detail: 'Accurately documents USR-AP-14 (₹4.20 Cr across 4 payments) and USR-FIN-01 (₹6.40 Cr across 3 Q4 overrides), potential fraud/misstatement effects, and explicit rejection of verbal-only CFO suppression.',
          maxPoints: 8,
        },
        {
          id: 'r1-3',
          criterion: 'SD-03 Combined Treasury Nostro Deficiency (Hidden Twist)',
          detail: 'Explains how OBS-TR-01 (21-day recon lag) and OBS-TR-02 (USR-TR-08 stale split privilege) combined under SA 265 ¶6(b)–¶7 to produce ₹2.88 Cr (6 × ₹0.48 Cr) of undetected outflows (> ₹2.40 Cr materiality), summing to ₹13.48 Cr total exposure.',
          maxPoints: 8,
        },
        {
          id: 'r1-4',
          criterion: 'Actionable Remediation & Routine Deficiency Separation (SA 265 ¶10(b))',
          detail: 'Provides targeted technical/governance remediations for all 3 SDs prior to sign-off and cleanly separates routine Wi-Fi & server room deficiencies (with verified compensating controls) for Management-Only communication.',
          maxPoints: 4,
        },
        {
          id: 'r1-5',
          criterion: 'Professional Tone, Governance Escalation & IFC Linkage',
          detail: 'Maintains objective, board-grade tone suitable for Independent Directors, highlights SA 265 ¶10(a) senior-management implication, and flags potential Material Weakness impact on separate IFC reporting.',
          maxPoints: 4,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-1',
      title: 'Separating Routine Deficiencies (Wi-Fi & Server Room) from Significant Deficiencies',
      summary:
        'Properly verified compensating controls (VLAN air-gap on Nashik Branch Wi-Fi; AES-256 encryption, biometric cages & clean CCTV on Pune server room) to route both to Management Only under SA 265 ¶10(b), while elevating CorePay AP SoD (₹4.20 Cr) and CFO CBS Interest Overrides (₹6.40 Cr) to Significant Deficiencies.',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      standardReference: 'SA 265 ¶6(a)–(b), ¶8, ¶10(b), ¶A6–A7',
      detectionDecisionIds: ['dec-1'],
      detectionCalculationIds: ['calc-1', 'calc-2'],
      detectionSampleIds: ['SMP-01', 'SMP-02', 'SMP-04', 'SMP-05'],
    },
    {
      id: 'iss-2',
      title: 'Hidden Twist — Two Minor Deficiencies Combining Into a Significant Deficiency (₹2.88 Cr)',
      summary:
        'Cross-checking EX-02 (OBS-TR-01: 21-day Nostro recon lag assumed mitigated by ₹0.50 Cr cap) with EX-03 (OBS-TR-02: USR-TR-08 stale Split_SubThreshold_Batch privilege assumed mitigated by T+1 recon) and EX-04 proved both failed together—enabling 6 split transfers × ₹0.48 Cr = ₹2.88 Cr (> ₹2.40 Cr materiality), forming a third Significant Deficiency under SA 265 ¶6(b)–¶7 and lifting total exposure to ₹13.48 Cr.',
      provingExhibitIds: ['EX-02', 'EX-03', 'EX-04'],
      standardReference: 'SA 265 ¶6(b) & ¶7',
      detectionDecisionIds: ['dec-1', 'dec-4'],
      detectionCalculationIds: ['calc-3', 'calc-4'],
      detectionRequiredExhibitIds: ['EX-02', 'EX-03', 'EX-04'],
      detectionSampleIds: ['SMP-03'],
    },
    {
      id: 'iss-3',
      title: 'Refusing Verbal-Only CFO Suppression — Mandatory Written TCWG Communication',
      summary:
        'Rejected CFO Vikramaditya Deshmukh’s request (EX-05) for verbal-only coffee briefings; enforced mandatory written communication of all three Significant Deficiencies directly to the Audit Committee under SA 265 ¶9 (recognizing under ¶10(a) that routing override findings solely through an implicated CFO is inappropriate).',
      provingExhibitIds: ['EX-03', 'EX-04', 'EX-05'],
      standardReference: 'SA 265 ¶9 & ¶10(a); SA 240',
      detectionDecisionIds: ['dec-2'],
      detectionSampleIds: ['SMP-06'],
    },
    {
      id: 'iss-4',
      title: 'Timely Pre-Signoff Delivery (15 March Fieldwork → 08 May AC → 15 May Report Date)',
      summary:
        'Refused to postpone written communication until September 2026 (post-signoff); enforced timely written delivery between 15 March fieldwork completion and 15 May report sign-off (specifically before the 08 May Audit Committee meeting) so Independent Directors can oversee remediation and adjustments.',
      provingExhibitIds: ['EX-05'],
      standardReference: 'SA 265 ¶9 & ¶A13–A18; SA 260 (Revised)',
      detectionDecisionIds: ['dec-3'],
      detectionSampleIds: ['SMP-06'],
    },
    {
      id: 'iss-5',
      title: 'Mandatory SA 265 ¶11(b) Disclaimers & Prohibiting Blanket Control Assurance',
      summary:
        'Removed the audit senior’s dangerous blanket assurance clause ("all other controls operated effectively") and inserted mandatory SA 265 ¶11(b) scope disclaimers distinguishing the FS audit Management Letter from separate Section 143(3)(i) IFC reporting.',
      provingExhibitIds: ['EX-01', 'EX-05'],
      standardReference: 'SA 265 ¶11(a)–(b) & ¶A24–A27; Companies Act, 2013 Sec. 143(3)(i)',
      detectionDecisionIds: ['dec-5'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-1',
      question:
        'Suppose Vindhya Commercial Bank had experienced ZERO actual fraudulent payouts during FY 2025–26 (i.e., ₹0.00 Cr in EX-04), yet USR-AP-14 still held conflicting CorePay SoD rights and CFO USR-FIN-01 still held unrestricted CBS interest override access. Would those still constitute Significant Deficiencies requiring written Audit Committee communication under SA 265?',
      standardReference: 'SA 265 ¶A5–A6',
      suggestedAnswer:
        'Yes! Under SA 265 ¶A5, the significance of a deficiency in internal control depends NOT ONLY on whether a misstatement has actually occurred, but also on the **likelihood** that a misstatement could occur and the **potential magnitude** of the misstatement. Significant deficiencies may therefore exist even though the auditor has identified zero actual misstatements during the audit. Unrestricted CFO override over a ₹2,800 Cr loan book and unmitigated AP SoD remain Significant Deficiencies requiring written TCWG reporting.',
    },
    {
      id: 'fq-2',
      question:
        'What are the three mandatory contextual explanations required by SA 265 ¶11(b) in every written communication of Significant Deficiencies—and how does this interact with an Indian statutory auditor’s reporting duty under Section 143(3)(i) of the Companies Act, 2013?',
      standardReference: 'SA 265 ¶11(b); Companies Act, 2013 Sec. 143(3)(i)',
      suggestedAnswer:
        'Under SA 265 ¶11(b), the written communication must explicitly state that: (1) the purpose of the audit was to express an opinion on the financial statements; (2) the audit included consideration of internal control relevant to FS preparation to design appropriate audit procedures, and NOT to express an opinion on the effectiveness of internal control; and (3) the matters reported are limited to deficiencies identified during the audit that the auditor concluded are of sufficient importance to merit reporting to TCWG. In India, where Section 143(3)(i) separately mandates an opinion on Internal Financial Controls (IFC), the SA 265 letter should clarify that the separate IFC opinion is issued in its dedicated report—and any Significant Deficiency constituting a **Material Weakness** may trigger a Qualified or Adverse IFC opinion!',
    },
    {
      id: 'fq-3',
      question:
        'In a subsequent year’s audit (FY 2026–27), if Vindhya Commercial Bank’s management still has NOT remediated the CorePay AP SoD deficiency previously communicated in writing to the Audit Committee, may the auditor skip re-communicating it in writing since TCWG was already told last year?',
      standardReference: 'SA 265 ¶9 & ¶A17 / ¶A22',
      suggestedAnswer:
        'No. Under SA 265 ¶A17, if a previously communicated Significant Deficiency remains unremediated in the current audit, the auditor MUST repeat the written communication to TCWG (or refer to the prior written communication and explain that it remains unresolved). Persistent failure by management to correct known Significant Deficiencies without reasonable justification may itself indicate a further Significant Deficiency in the control environment and governance oversight!',
    },
  ],
};
