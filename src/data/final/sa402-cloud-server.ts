import type { FinalCaseDefinition } from './types';

export const SA402_CLOUD_SERVER_CASE: FinalCaseDefinition = {
  id: 'sa402-cloud-server',
  clientId: 'ca-final-sa402',
  caseCode: 'CAF-SA402-01',
  title: 'SA 402 — The Cloud Server',
  subtitle: 'SOC 1 Type 1 vs. Type 2, CUEC Failures, Bridge-Period Roll-Forward & Section IV Payroll Exceptions',
  auditType: 'Statutory Audit — Outsourced Service Organization Controls (SA 402)',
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
    clientName: 'Kaveri Spinning Mills Ltd.',
    entityProfile:
      'Listed cotton-yarn and technical-textiles manufacturer headquartered in Coimbatore, Tamil Nadu (1,240 employees). Payroll processing, gross-to-net calculations, statutory deductions, and bank disbursement files are outsourced to CloudSecure Payroll Systems Pvt. Ltd. (a multi-tenant SaaS payroll service organization).',
    roleTitle: 'Audit Manager (User Auditor — Menon, Rao & Co., Chartered Accountants)',
    reportingPeriod: 'Financial Year ended 31 March 2026 (01 April 2025 – 31 March 2026)',
    applicableStandards: [
      'SA 402 (Audit Considerations Relating to an Entity Using a Service Organization)',
      'SAE 3402 (Assurance Reports on Controls at a Service Organization)',
      'SA 330 (The Auditor’s Responses to Assessed Risks)',
      'SA 240 (The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements)',
      'SA 705 (Revised) (Modifications to the Opinion in the Independent Auditor’s Report)',
      'Companies Act, 2013 — Section 143(12)',
    ],
    background: [
      'Kaveri Spinning Mills Ltd. recorded ₹4,800.00 Lakhs (₹48.00 Cr) in Employee Benefit Expenses during FY 2025–26 against Draft Profit Before Tax (PBT) of ₹2,000.00 Lakhs (₹20.00 Cr). Because payroll represents 240% of PBT and is entirely processed on CloudSecure’s cloud servers, Payroll Occurrence and Accuracy are assessed as Significant Risks.',
      'In early April 2026, VP Finance Mr. Karthik Subramanian requested the audit team to adopt a low-substantive "controls-reliance" strategy on payroll by relying on CloudSecure’s assurance reports. Initially, management provided only a SOC 1 Type 1 report; upon audit pushback, management uploaded CloudSecure’s 40-page-style SOC 1 Type 2 report extract (issued by Apex Assurance LLP), the Complementary User Entity Controls (CUEC) compliance tracker, the CloudSecure Portal User Access List, and the FY 2025–26 Monthly Payroll Disbursement Register.',
      'Your task as User Auditor is to inspect the underlying SOC 1 report sections, CUEC matrix, access list, and raw monthly payroll ledger—without relying on management’s assurances—to determine whether controls can be relied upon, quantify every unauthorized disbursement, and design an adapted substantive and bridge-period audit response.',
    ],
    objectives: [
      'Distinguish SOC 1 Type 1 (point-in-time design snapshot) from SOC 1 Type 2 (operating effectiveness over a specified period) under SA 402 ¶16 and verify full coverage of the user entity’s fiscal year.',
      'Evaluate Kaveri Spinning’s implementation of Complementary User Entity Controls (CUECs) under SA 402 ¶9 & ¶16(b) by cross-checking the CUEC tracker against the portal user access list.',
      'Extract and trace Section IV payroll master-file exceptions from the SOC 1 Type 2 report directly into Kaveri Spinning’s monthly payroll disbursement ledger to quantify financial misstatements.',
      'Design expanded substantive procedures under SA 402 ¶17 and SA 330—including roll-forward procedures for any uncovered period before year-end—and assess fraud-reporting implications.',
      'Draft a formal CUEC Testing Working Paper and Bridge-Period Substantive Audit Program.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue from Operations',
        value: '₹290.00 Cr',
        sublabel: '₹29,000.00 Lakhs (FY 2025–26)',
      },
      {
        label: 'Draft Profit Before Tax (PBT)',
        value: '₹2,000.00 L',
        sublabel: '₹20.00 Cr (before payroll adjustments)',
      },
      {
        label: 'Recorded Payroll Expense (GL 51100)',
        value: '₹4,800.00 L',
        sublabel: '₹48.00 Cr (1,240 active staff on HR master)',
      },
      {
        label: 'Overall Materiality (5% PBT)',
        value: '₹100.00 L',
        sublabel: 'Performance Materiality (75%): ₹75.00 L',
      },
      {
        label: 'Service Organization',
        value: 'CloudSecure v6.4',
        sublabel: 'Tenant ID: KSM-104 (Outsourced SaaS)',
      },
    ],
    partnerMemo:
      'From: Engagement Partner Meenakshi Menon, Engagement Partner — Do not take VP Finance’s word that CloudSecure’s report gives us a clean pass on payroll controls. Read the SOC 1 Type 2 cover dates, opinion scope, CUEC dependencies, and Section IV control-test matrices line by line. Cross-check every single portal admin account against HR exits and reconcile all 12 months of GL 51100 payroll disbursements. If CUECs failed or exceptions hit our tenant, halt control reliance immediately and quantify the exact rupee exposure across the entire fiscal year.',
  },

  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      kind: 'document',
      title: 'CloudSecure Payroll Systems Pvt. Ltd. — SOC 1 Type 2 Report Extract (Sections I–IV, 40-Page Format)',
      category: 'Service Auditor Report (SAE 3402)',
      date: '2026-01-25',
      summary:
        'Structured extract of the 40-page SAE 3402 / SOC 1 Type 2 Report issued by Apex Assurance LLP covering CloudSecure’s multi-tenant payroll platform, including Sections I–IV and raw control testing outcomes.',
      isKeyEvidence: true,
      evidenceRationale:
        'Core SA 402 evidence proving two critical findings: (1) Examination Period is strictly 01 April 2025 to 31 December 2025 (leaving a 3-month uncovered bridge period from 01 Jan to 31 Mar 2026 when cross-checked against EX-05); and (2) Section IV contains three un-summarized payroll master-file & bank-override exceptions on Tenant KSM-104 (CO-3.2, CO-3.4, CO-4.1) plus explicit CUEC reliance dependencies.',
      issuer: 'Apex Assurance LLP (Independent Service Auditors, Bengaluru)',
      referenceNo: 'APEX/SOC1-T2/2025-26/CS-88',
      sections: [
        {
          heading: 'Report Metadata & Section I — Independent Service Auditor’s Report (Pages 1–3)',
          paragraphs: [
            'Service Organization: CloudSecure Payroll Systems Pvt. Ltd. — CloudSecure SaaS Payroll Engine v6.4 (Multi-Tenant Production Environment).',
            'Reporting Standard: Standard on Assurance Engagements (SAE) 3402 (Assurance Reports on Controls at a Service Organization).',
            'Examination Period Covered: 01 April 2025 to 31 December 2025 (9-Month Testing Window). Report Issuance Date: 25 January 2026.',
            'Qualified Opinion Extract: "In our opinion, except for the matters described in the Basis for Qualified Opinion paragraph relating to Control Objective 3 (Payroll Master-File Integrity) and Control Objective 4 (Bank Disbursement File Controls), the controls stated in CloudSecure’s description were fairly presented, suitably designed as of 31 December 2025, and operated effectively throughout the period 01 April 2025 to 31 December 2025 to achieve the related control objectives, PROVIDED that User Entities applied the Complementary User Entity Controls (CUECs) described in Section III (Pages 19–22)."',
          ],
        },
        {
          heading: 'Section II & III — System Description & CUEC Dependencies (Pages 4–22)',
          paragraphs: [
            'System Scope: CloudSecure v6.4 hosts employee master records, salary structures, statutory deduction engines (PF, ESIC, TDS), and automated NEFT/RTGS bank upload generators across 140 Indian corporate tenants (Kaveri Spinning Mills Ltd. is hosted on Tenant ID: KSM-104).',
            'Mandatory User Entity Responsibilities (Pages 19–22): CloudSecure’s controls are designed on the explicit assumption that each User Entity implements five Complementary User Entity Controls (CUEC-01 through CUEC-05, detailed in EX-03), specifically including monthly independent reconciliation of payroll outputs to HR master records prior to bank upload (CUEC-01) and quarterly user-access reviews with mandatory 48-hour revocation tickets for terminated portal administrators (CUEC-02).',
          ],
        },
        {
          heading: 'Section IV — Tests of Operating Effectiveness: CO-1 & CO-2 (Pages 23–29)',
          paragraphs: [
            'CO-1 (Application Program Change Management — Control 1.1 & 1.2): Service Auditor inspected a sample of 25 production code releases between 01 April 2025 and 31 December 2025 for CAB approval, UAT sign-off, and segregated deployment. Testing Result: No exceptions noted.',
            'CO-2 (Database Encryption & Automated Nightly Backups — Control 2.1 & 2.2): Inspected AES-256 database encryption keys and 36 weekly backup-restoration drill logs across the examination period. Testing Result: No exceptions noted.',
          ],
        },
        {
          heading: 'Section IV — Tests of Operating Effectiveness: CO-3 Payroll Master-File Integrity (Pages 30–35)',
          paragraphs: [
            'Control CO-3.1 (Multi-Factor Authentication on Portal Logins): Tested 40 user login sessions across all tenants for enforced OTP/TOTP authentication. Testing Result: No exceptions noted.',
            'Control CO-3.2 (HR Workflow Approval for New Employee Master Inserts): Sampled 40 new employee master-file additions across the platform between 01 April 2025 and 31 December 2025. Testing Result: EXCEPTION NOTED — For 3 new employee records inserted on Tenant KSM-104 on 01 July 2025 (Employee IDs: EMP-9041, EMP-9042, EMP-9043), the emergency bulk-import utility bypassed the mandatory HR-approval ticket queue. CloudSecure Management Response: Utility access was restricted in December 2025; User Entity should have detected unauthorized additions through CUEC-01 monthly HR-to-payroll reconciliation.',
            'Control CO-3.4 (Revocation of Terminated User-Entity Portal Admins & Dormant ID Locks): Sampled 25 user-entity admin access records and dormant employee status transitions. Testing Result: EXCEPTION NOTED — On Tenant KSM-104, privileged admin credential USR-KSM-09 remained active past the employee’s HR separation date and executed a direct override reactivating dormant terminated Employee ID EMP-6118 on 01 October 2025 without a change-control ticket. CloudSecure Management Response: CloudSecure has no visibility into User Entity HR terminations unless a revocation ticket is logged under CUEC-02.',
          ],
        },
        {
          heading: 'Section IV — Tests of Operating Effectiveness: CO-4 Disbursement Bank-File Integrity (Pages 36–40)',
          paragraphs: [
            'Control CO-4.1 (Maker-Checker Dual Authorization for Bank Account Master & Off-Cycle Overrides): Sampled 30 bank-account routing modifications and off-cycle disbursement batches during 01 April 2025 – 31 December 2025. Testing Result: EXCEPTION NOTED — On 14 November 2025 (Batch Ref: PR-409 on Tenant KSM-104), privileged user USR-KSM-09 modified the beneficiary bank account routing on an off-cycle overtime payout batch and pushed the batch into the November bank SFTP file without secondary treasury checker approval.',
            'Control CO-4.2 (Encrypted SFTP Transmission to Clearing Banks): Inspected PGP encryption logs for 20 monthly bank transmissions. Testing Result: No exceptions noted.',
          ],
        },
      ],
      footerNote:
        'Note: Apex Assurance LLP’s engagement concluded on 31 December 2025. No assurance procedures were performed on transactions or controls operating after 31 December 2025.',
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      kind: 'email',
      title: 'Email Thread: VP Finance SOC 1 Type 1 Submission & Control-Reliance Pushback',
      category: 'Client Correspondence',
      date: '2026-04-10',
      summary:
        'VP Finance first sends CloudSecure’s SOC 1 Type 1 snapshot (as of 31 Dec 2025) demanding immediate control reliance, then reluctantly uploads the Type 2 report while resisting CUEC testing and Q4 substantive vouching.',
      isKeyEvidence: true,
      evidenceRationale:
        'Directly tests SA 402 ¶16 (rejecting SOC 1 Type 1 as evidence of operating effectiveness) and exposes management’s attempt to bypass CUEC verification and Q4 bridge-period testing.',
      subject: 'RE: FY 2025-26 Payroll Audit — CloudSecure SOC 1 Reports & Control Reliance',
      thread: [
        {
          id: 'msg-1',
          from: 'Karthik Subramanian <k.subramanian@kaverispinning.in> (VP Finance)',
          to: 'Audit Manager <manager@menonraoca.in>',
          timestamp: '08 April 2026, 11:20 IST',
          body: [
            'Hi Team,',
            'To fast-track the FY 2025–26 audit sign-off, I have attached CloudSecure’s clean SOC 1 Type 1 Report (dated as of 31 December 2025, issued by Apex Assurance LLP) confirming that CloudSecure’s payroll system controls are suitably designed and implemented.',
            'Since a reputed audit firm has certified CloudSecure’s payroll controls, please confirm today that you will rely on CloudSecure’s controls and limit payroll testing to a brief analytical review of total ₹48.00 Cr payroll expense.',
          ],
          attachmentLabel: 'CloudSecure_SOC1_Type1_AsOf_31Dec2025.pdf',
        },
        {
          id: 'msg-2',
          from: 'Siddharth Iyer <s.iyer@menonraoca.in> (Audit Senior)',
          to: 'Karthik Subramanian <k.subramanian@kaverispinning.in>',
          cc: 'Audit Manager <manager@menonraoca.in>',
          timestamp: '09 April 2026, 10:05 IST',
          body: [
            'Dear Karthik,',
            'Under SA 402, a SOC 1 Type 1 report evaluates design and implementation only as of a single point in time—it provides zero evidence that controls operated effectively throughout FY 2025–26. Please provide the SOC 1 Type 2 report, evidence of Kaveri Spinning’s CUEC execution, the current CloudSecure portal user access list, and the full 12-month payroll register (GL 51100).',
          ],
        },
        {
          id: 'msg-3',
          from: 'Karthik Subramanian <k.subramanian@kaverispinning.in> (VP Finance)',
          to: 'Audit Manager <manager@menonraoca.in>',
          timestamp: '10 April 2026, 16:40 IST',
          body: [
            'Fine—I have uploaded the SOC 1 Type 2 extract (EX-01), our CUEC tracker (EX-03), the portal access export (EX-04), and the FY 2025–26 monthly payroll ledger (EX-05).',
            'Frankly, Apex Assurance already audited CloudSecure’s platform and gave an opinion covering FY 2025–26, and any minor glitches in Section IV are CloudSecure’s responsibility, not ours. Also, our HR Manager was on sabbatical after June 2025, so please don’t penalize us over internal review checklists—our CFO signed every monthly bank transfer!',
          ],
        },
      ],
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      kind: 'table',
      title: 'Complementary User Entity Controls (CUECs) Implementation Matrix — FY 2025–26',
      category: 'User Entity Internal Controls',
      date: '2026-04-10',
      summary:
        'Mapping of the 5 mandatory CUECs stipulated in CloudSecure SOC 1 Section III (Pages 19–22) against Kaveri Spinning’s actual operating evidence during FY 2025–26.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves that Kaveri Spinning failed two foundational CUECs (CUEC-01 monthly HR-to-payroll reconciliation suspended after Jun 2025; CUEC-02 quarterly access review & 48-hour termination revocation failed) and weakened CUEC-03, legally barring control reliance under SA 402 ¶9 & ¶16(b).',
      unitNote: 'Testing Period Reviewed: 01 April 2025 – 31 March 2026',
      columns: [
        { key: 'cuecId', label: 'CUEC ID', type: 'text', filterable: true },
        { key: 'controlDesc', label: 'Required User Entity Control (per SOC 1 Sec. III)', type: 'text' },
        { key: 'owner', label: 'Client Owner', type: 'text', filterable: true },
        { key: 'evidenceObserved', label: 'Observed FY 2025–26 Execution & Audit Evidence', type: 'text' },
        { key: 'status', label: 'Control Status', type: 'text', filterable: true },
      ],
      rows: [
        {
          cuecId: 'CUEC-01',
          controlDesc:
            'Monthly independent reconciliation of CloudSecure payroll register (headcount, new hires, exits, gross pay) to signed HR master & attendance logs prior to bank SFTP upload.',
          owner: 'HR Manager & Payroll Controller',
          evidenceObserved:
            'Signed reconciliations exist ONLY for Apr–Jun 2025. Suspended from July 2025 through March 2026 after HR Manager sabbatical; Payroll Clerk uploaded bank files directly without independent HR check.',
          status: 'FAILED (9 Months Unperformed)',
        },
        {
          cuecId: 'CUEC-02',
          controlDesc:
            'Quarterly review of active CloudSecure portal users and mandatory logging of revocation tickets within 48 hours of any employee/admin separation.',
          owner: 'IT Security & HR Operations',
          evidenceObserved:
            'Only Q1 (30 Jun 2025) review documented. Q2, Q3, and Q4 quarterly reviews were NEVER performed. Terminated Payroll Supervisor (USR-KSM-09, exited 15 Aug 2025) was never revoked.',
          status: 'FAILED (No Revocation / Reviews)',
        },
        {
          cuecId: 'CUEC-03',
          controlDesc:
            'Dual-custody banking token authorization by CFO / Finance Controller after inspecting batch-level variance report and off-cycle payout approvals.',
          owner: 'CFO / Treasury',
          evidenceObserved:
            'CFO released aggregate bank payment files using banking token, but admitted no batch-level variance report or off-cycle approval memo (PR-409, PR-512) was reviewed before clicking approve.',
          status: 'DEFICIENT (Rubber-Stamp Approval)',
        },
        {
          cuecId: 'CUEC-04',
          controlDesc:
            'Physical keycard restriction and screen-lock timeout (5 min) on local Coimbatore HR workstations accessing CloudSecure.',
          owner: 'Facilities & Local IT',
          evidenceObserved:
            'Inspected access badge logs and GPO workstation timeout screenshots across all 4 quarters; functioning as designed.',
          status: 'EFFECTIVE',
        },
        {
          cuecId: 'CUEC-05',
          controlDesc:
            'Monthly reconciliation of statutory PF, ESIC, and TDS challans generated by CloudSecure to General Ledger liability accounts (GL 22300).',
          owner: 'Tax & Compliance Team',
          evidenceObserved:
            'All 12 monthly statutory challans reconciled cleanly to GL 22300 and government portal payment receipts.',
          status: 'EFFECTIVE',
        },
      ],
      footnote:
        'Per CloudSecure SOC 1 Section I & III, overall achievement of Control Objectives CO-3 and CO-4 depends on effective User Entity operation of CUEC-01, CUEC-02, and CUEC-03.',
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      kind: 'table',
      title: 'CloudSecure Portal User Access List vs. HR Termination Master (As of 31 March 2026)',
      category: 'IT General Controls & Access Logs',
      date: '2026-04-02',
      summary:
        'System export of all active user IDs on CloudSecure Tenant KSM-104 cross-referenced against Kaveri Spinning’s HR active/terminated employment register.',
      isKeyEvidence: true,
      evidenceRationale:
        'Confirms CUEC-02 failure and reveals that terminated Payroll Supervisor Suresh Nair (USR-KSM-09, separated 15 Aug 2025) retained privileged Payroll_Master_Admin access through 31 March 2026—with an active login on 18 February 2026 (during the uncovered bridge period!) matching unauthorized off-cycle Batch PR-512 in EX-05.',
      unitNote: 'Export Timestamp: 31 March 2026, 23:59 IST — Tenant KSM-104',
      columns: [
        { key: 'userId', label: 'Portal User ID', type: 'text', filterable: true },
        { key: 'employeeName', label: 'User Name', type: 'text' },
        { key: 'portalRole', label: 'Assigned Portal Role', type: 'text', filterable: true },
        { key: 'hrStatus', label: 'HR Employment Status', type: 'text', filterable: true },
        { key: 'lastLogin', label: 'Last Portal Login', type: 'text' },
        { key: 'lastReview', label: 'Last Access Review', type: 'date' },
      ],
      rows: [
        {
          userId: 'USR-KSM-01',
          employeeName: 'R. Balasubramanian',
          portalRole: 'HR_Director_Approver',
          hrStatus: 'Active (On Sabbatical Jul–Mar)',
          lastLogin: '2025-06-28 17:12 IST',
          lastReview: '2025-06-30',
        },
        {
          userId: 'USR-KSM-02',
          employeeName: 'Kavitha Natarajan',
          portalRole: 'Payroll_Processor',
          hrStatus: 'Active',
          lastLogin: '2026-03-30 18:05 IST',
          lastReview: '2025-06-30',
        },
        {
          userId: 'USR-KSM-03',
          employeeName: 'Karthik Subramanian',
          portalRole: 'Finance_Viewer',
          hrStatus: 'Active (VP Finance)',
          lastLogin: '2026-03-31 15:40 IST',
          lastReview: '2025-06-30',
        },
        {
          userId: 'USR-KSM-04',
          employeeName: 'A. Venkataraman',
          portalRole: 'Treasury_Bank_Viewer',
          hrStatus: 'Active (CFO)',
          lastLogin: '2026-03-31 16:15 IST',
          lastReview: '2025-06-30',
        },
        {
          userId: 'USR-KSM-05',
          employeeName: 'Priya Sundar',
          portalRole: 'Tax_Compliance_ReadOnly',
          hrStatus: 'Active',
          lastLogin: '2026-03-29 14:22 IST',
          lastReview: '2025-06-30',
        },
        {
          userId: 'USR-KSM-06',
          employeeName: 'Deepak Menon',
          portalRole: 'Internal_Audit_ReadOnly',
          hrStatus: 'Active',
          lastLogin: '2026-02-10 11:30 IST',
          lastReview: '2025-06-30',
        },
        {
          userId: 'USR-KSM-09',
          employeeName: 'Suresh Nair',
          portalRole: 'Payroll_Master_Admin (Create/Edit/Off-Cycle)',
          hrStatus: 'TERMINATED — 15 Aug 2025',
          lastLogin: '2026-02-18 22:47 IST',
          lastReview: '2025-06-30',
        },
        {
          userId: 'USR-KSM-12',
          employeeName: 'Meenakshi Iyer',
          portalRole: 'HR_ReadOnly',
          hrStatus: 'TERMINATED — 20 Jan 2026',
          lastLogin: '2026-01-19 16:50 IST',
          lastReview: '2025-06-30',
        },
      ],
      footnote:
        'Audit Log Cross-Check: USR-KSM-09 executed login sessions on 01-Oct-2025 (21:55 IST), 14-Nov-2025 (22:18 IST), and 18-Feb-2026 (22:47 IST) despite HR separation on 15-Aug-2025.',
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      kind: 'table',
      title: 'FY 2025–26 Monthly Payroll Disbursement Register & Master-File Audit Trail (GL 51100)',
      category: 'General Ledger & Payroll Data',
      date: '2026-04-04',
      summary:
        'Complete 12-month payroll disbursement schedule (April 2025 – March 2026) reconciling to GL 51100 (₹4,800.00 Lakhs), separating HR-verified base payroll from unapproved master-file & off-cycle payouts.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves the full financial impact of both SOC 1 period exceptions (Apr–Dec 2025: ₹55.50 L) AND uncovered Q4 bridge-period payouts (Jan–Mar 2026: ₹1,234.50 L total payroll processed outside SOC 1 coverage, containing ₹64.50 L additional unauthorized disbursements including ₹39.00 L Batch PR-512), pushing full-year misstatement to ₹120.00 L (exceeding ₹100.00 L materiality).',
      unitNote: 'All monetary amounts in ₹ Lakhs (100 Lakhs = ₹1 Crore)',
      columns: [
        { key: 'month', label: 'Payroll Month', type: 'text', filterable: true },
        { key: 'verifiedBaseL', label: 'HR-Verified Base (₹ L)', type: 'currency', align: 'right' },
        { key: 'unapprovedL', label: 'Unapproved Items (₹ L)', type: 'currency', align: 'right' },
        { key: 'totalPaidL', label: 'Total Paid (₹ L)', type: 'currency', align: 'right' },
        { key: 'auditTrailNote', label: 'Master-File & Batch Audit Trail', type: 'text' },
      ],
      rows: [
        {
          month: '2025-04 (Apr 2025)',
          verifiedBaseL: 390.0,
          unapprovedL: 0.0,
          totalPaidL: 390.0,
          auditTrailNote: '1,240 active HR-verified employees; CUEC-01 signed off by HR Manager.',
        },
        {
          month: '2025-05 (May 2025)',
          verifiedBaseL: 390.0,
          unapprovedL: 0.0,
          totalPaidL: 390.0,
          auditTrailNote: '1,240 active HR-verified employees; CUEC-01 signed off by HR Manager.',
        },
        {
          month: '2025-06 (Jun 2025)',
          verifiedBaseL: 390.0,
          unapprovedL: 0.0,
          totalPaidL: 390.0,
          auditTrailNote: '1,240 active HR-verified employees; final month with CUEC-01 sign-off.',
        },
        {
          month: '2025-07 (Jul 2025)',
          verifiedBaseL: 390.0,
          unapprovedL: 6.0,
          totalPaidL: 396.0,
          auditTrailNote:
            'Includes ₹6.00 L paid to 3 unapproved IDs (EMP-9041, EMP-9042, EMP-9043 @ ₹2.00 L each; zero HR onboarding files — CO-3.2).',
        },
        {
          month: '2025-08 (Aug 2025)',
          verifiedBaseL: 390.0,
          unapprovedL: 6.0,
          totalPaidL: 396.0,
          auditTrailNote: 'Includes recurring ₹6.00 L to EMP-9041, EMP-9042, EMP-9043 (no HR files).',
        },
        {
          month: '2025-09 (Sep 2025)',
          verifiedBaseL: 390.0,
          unapprovedL: 6.0,
          totalPaidL: 396.0,
          auditTrailNote: 'Includes recurring ₹6.00 L to EMP-9041, EMP-9042, EMP-9043 (no HR files).',
        },
        {
          month: '2025-10 (Oct 2025)',
          verifiedBaseL: 390.0,
          unapprovedL: 8.5,
          totalPaidL: 398.5,
          auditTrailNote:
            'Includes ₹6.00 L (3 ghost IDs) + ₹2.50 L paid to reactivated terminated ID EMP-6118 (reactivated 01-Oct by USR-KSM-09 — CO-3.4).',
        },
        {
          month: '2025-11 (Nov 2025)',
          verifiedBaseL: 390.0,
          unapprovedL: 20.5,
          totalPaidL: 410.5,
          auditTrailNote:
            'Includes ₹6.00 L (3 ghost IDs) + ₹2.50 L (EMP-6118) + ₹12.00 L unauthorized off-cycle overtime Batch PR-409 diverted via bank edit by USR-KSM-09 (14-Nov — CO-4.1).',
        },
        {
          month: '2025-12 (Dec 2025)',
          verifiedBaseL: 390.0,
          unapprovedL: 8.5,
          totalPaidL: 398.5,
          auditTrailNote: 'Includes ₹6.00 L (3 ghost IDs) + ₹2.50 L (reactivated EMP-6118).',
        },
        {
          month: '2026-01 (Jan 2026)',
          verifiedBaseL: 390.0,
          unapprovedL: 8.5,
          totalPaidL: 398.5,
          auditTrailNote: 'Includes recurring ₹6.00 L (3 ghost IDs) + ₹2.50 L (reactivated EMP-6118); CUEC-01 unperformed.',
        },
        {
          month: '2026-02 (Feb 2026)',
          verifiedBaseL: 390.0,
          unapprovedL: 47.5,
          totalPaidL: 437.5,
          auditTrailNote:
            'Includes ₹6.00 L (3 ghost IDs) + ₹2.50 L (EMP-6118) + ₹39.00 L off-cycle "Special Retention Incentive" Batch PR-512 pushed by terminated admin USR-KSM-09 on 18-Feb-2026 (22:47 IST) with zero HR/Board approval.',
        },
        {
          month: '2026-03 (Mar 2026)',
          verifiedBaseL: 390.0,
          unapprovedL: 8.5,
          totalPaidL: 398.5,
          auditTrailNote: 'Includes recurring ₹6.00 L (3 ghost IDs) + ₹2.50 L (reactivated EMP-6118); CUEC-01 unperformed.',
        },
      ],
      footnote:
        'Total FY 2025–26 Recorded Payroll Expense per Trial Balance (GL 51100): ₹4,800.00 Lakhs (₹48.00 Cr). Verified HR Base (12 months): ₹4,680.00 Lakhs.',
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      kind: 'document',
      title: 'CloudSecure Mumbai Tier-3 Data Center — ISO/IEC 27001 & Physical Security Brochure',
      category: 'Vendor Infrastructure Brochure (Routine)',
      date: '2025-11-15',
      summary:
        'General marketing and physical data-center security overview highlighting biometric mantraps, dual diesel generators, and FM-200 fire suppression at CloudSecure’s Mumbai colocation facility.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. An ISO 27001 marketing brochure or physical fire-suppression certificate does NOT constitute a SOC 1 Type 2 (SAE 3402) report on Internal Control over Financial Reporting (ICFR) and provides zero audit evidence over payroll master-file or disbursement accuracy.',
      issuer: 'CloudSecure Payroll Systems Pvt. Ltd. — Marketing & Infrastructure Team',
      referenceNo: 'CS-MKT/DC-MUM/2025-11',
      sections: [
        {
          heading: 'World-Class Physical Resilience & Uptime',
          paragraphs: [
            'CloudSecure hosts its multi-tenant infrastructure in a Tier-3 Mumbai colocation vault certified to ISO/IEC 27001:2022 with 99.98% uptime SLA, 24×7 CCTV monitoring, biometric turnstiles, and automated FM-200 clean-agent fire suppression.',
            'Disclaimer: This brochure summarizes physical hosting infrastructure only and does not represent an assurance opinion on application-level payroll processing controls or user-entity financial reporting.',
          ],
        },
      ],
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      kind: 'table',
      title: 'Coimbatore Yarn Mill — Electricity & Diesel Generator Consumption Log (Q4 FY 2025–26)',
      category: 'Plant Utilities (Routine)',
      date: '2026-04-01',
      summary:
        'Routine quarterly factory power consumption and backup generator diesel log reconciled to state utility bills.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine spinning-mill utility expenditure (₹168.00 L in Q4) reconciled cleanly to TANGEDCO invoices and has zero connection to CloudSecure, SA 402 controls, or payroll disbursements.',
      unitNote: 'Utility cost in ₹ Lakhs',
      columns: [
        { key: 'month', label: 'Month', type: 'text' },
        { key: 'gridUnitsKwh', label: 'Grid Power (kWh)', type: 'number', align: 'right' },
        { key: 'dgLitres', label: 'DG Diesel (Litres)', type: 'number', align: 'right' },
        { key: 'totalCostL', label: 'Total Cost (₹ L)', type: 'currency', align: 'right' },
      ],
      rows: [
        { month: 'Jan 2026', gridUnitsKwh: 612400, dgLitres: 4200, totalCostL: 55.8 },
        { month: 'Feb 2026', gridUnitsKwh: 598100, dgLitres: 3950, totalCostL: 54.4 },
        { month: 'Mar 2026', gridUnitsKwh: 634900, dgLitres: 4510, totalCostL: 57.8 },
      ],
      footnote: 'Reconciled 100% to TANGEDCO monthly statements and GL 53200 (Power & Fuel).',
    },
  ],

  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Payroll Processed Outside the SOC 1 Type 2 Examination Period',
      prompt:
        'Cross-check the examination period covered in EX-01 (CloudSecure’s SOC 1 Type 2 report) against Kaveri Spinning’s FY 2025–26 monthly payroll ledger in EX-05. Calculate the TOTAL payroll disbursement (in ₹ Lakhs) processed during any portion of FY 2025–26 falling OUTSIDE the SOC 1 Type 2 report period (enter 0 if the entire fiscal year is covered).',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 850.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 1234.5,
      tolerance: 0.5,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-05'],
      solutionSteps:
        '1. Cross-check Report Dates: Kaveri Spinning’s fiscal year runs 01 April 2025 to 31 March 2026 (EX-05). However, CloudSecure’s SOC 1 Type 2 report (EX-01 Section I) covers strictly 01 April 2025 to 31 December 2025—leaving a 3-month uncovered bridge period (01 January 2026 to 31 March 2026).\n' +
        '2. Sum Q4 (Bridge Period) Total Payroll Disbursements from EX-05:\n' +
        '• Jan 2026: ₹398.50 Lakhs\n' +
        '• Feb 2026: ₹437.50 Lakhs\n' +
        '• Mar 2026: ₹398.50 Lakhs\n' +
        'Total Payroll Processed Outside SOC 1 Type 2 Coverage = 398.50 + 437.50 + 398.50 = ₹1,234.50 Lakhs (25.72% of total ₹4,800.00 L annual payroll).',
    },
    {
      id: 'calc-2',
      stage: 'testing',
      title: 'Unauthorized Payroll Disbursements During SOC 1 Type 2 Period (Apr–Dec 2025)',
      prompt:
        'Trace the three Section IV exceptions on Tenant KSM-104 in EX-01 (CO-3.2, CO-3.4, and CO-4.1) into the April–December 2025 rows of EX-05. Calculate total unauthorized payroll disbursements (in ₹ Lakhs) occurring strictly during the 9-month SOC 1 Type 2 examination period (01 Apr 2025 – 31 Dec 2025).',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 42.75)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 55.5,
      tolerance: 0.25,
      weight: 1.0,
      referenceExhibitIds: ['EX-01', 'EX-05'],
      solutionSteps:
        'Trace each Section IV exception in EX-01 into Apr–Dec 2025 rows of EX-05:\n' +
        '• CO-3.2 (3 ghost IDs EMP-9041/42/43 @ ₹2.00 L/month each = ₹6.00 L/month × 6 months Jul–Dec 2025): ₹36.00 Lakhs\n' +
        '• CO-3.4 (Reactivated terminated ID EMP-6118 @ ₹2.50 L/month × 3 months Oct–Dec 2025): ₹7.50 Lakhs\n' +
        '• CO-4.1 (Unauthorized bank-override Batch PR-409 on 14 Nov 2025): ₹12.00 Lakhs\n' +
        'Check by monthly unapproved column (Apr–Dec): 0 + 0 + 0 + 6.00 + 6.00 + 6.00 + 8.50 + 20.50 + 8.50 = ₹55.50 Lakhs.\n' +
        '(Crucial insight: Taken in isolation, ₹55.50 L is below Performance Materiality of ₹75.00 L and Overall Materiality of ₹100.00 L—which is why failing to test the uncovered Q4 bridge period would cause a fatal audit failure!)',
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Additional Unauthorized Payroll Disbursements in Uncovered Q4 Bridge Period (Jan–Mar 2026)',
      prompt:
        'Using EX-04 and EX-05, quantify the total unauthorized payroll disbursements (in ₹ Lakhs) occurring during the uncovered 3-month bridge period (01 January 2026 – 31 March 2026), including continuing ghost/reactivated payouts and any new unapproved off-cycle batches.',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 31.25)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 64.5,
      tolerance: 0.25,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      solutionSteps:
        'Sum Q4 (Jan–Mar 2026) unauthorized items from EX-05 (corroborated by USR-KSM-09 login on 18-Feb-2026 in EX-04):\n' +
        '• Jan 2026: ₹6.00 L (3 ghosts) + ₹2.50 L (reactivated EMP-6118) = ₹8.50 Lakhs\n' +
        '• Feb 2026: ₹6.00 L (3 ghosts) + ₹2.50 L (EMP-6118) + ₹39.00 L (unauthorized Batch PR-512 pushed by terminated admin USR-KSM-09 on 18-Feb-2026) = ₹47.50 Lakhs\n' +
        '• Mar 2026: ₹6.00 L (3 ghosts) + ₹2.50 L (EMP-6118) = ₹8.50 Lakhs\n' +
        'Total Uncovered Bridge-Period Unauthorized Payouts = 8.50 + 47.50 + 8.50 = ₹64.50 Lakhs.',
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Total Full-Year FY 2025–26 Unauthorized Payroll Misstatement / Fraud Loss',
      prompt:
        'Compute the combined full-year FY 2025–26 unauthorized payroll disbursements (in ₹ Lakhs) across all 12 months—compare this figure against Kaveri Spinning’s ₹100.00 Lakhs Overall Materiality (and the ₹1 Crore statutory fraud-reporting threshold under Section 143(12)).',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 94.50)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 120.0,
      tolerance: 0.25,
      weight: 1.0,
      referenceExhibitIds: ['EX-01', 'EX-03', 'EX-04', 'EX-05'],
      solutionSteps:
        'SOC 1 Type 2 Period Unauthorized Payouts (Apr–Dec 2025): ₹55.50 Lakhs\n' +
        'Plus: Uncovered Bridge-Period Unauthorized Payouts (Jan–Mar 2026): ₹64.50 Lakhs\n' +
        'Full-Year Breakdown by Scheme:\n' +
        '• 3 Ghost Employees (EMP-9041/42/43 × 9 months Jul–Mar): ₹54.00 Lakhs\n' +
        '• Reactivated Terminated ID (EMP-6118 × 6 months Oct–Mar): ₹15.00 Lakhs\n' +
        '• Unauthorized Off-Cycle Batches (PR-409 ₹12.00 L + PR-512 ₹39.00 L): ₹51.00 Lakhs\n' +
        'Total Full-Year Unauthorized Payroll / Cash Misappropriation = 55.50 + 64.50 = ₹120.00 Lakhs (₹1.20 Crore = 120% of ₹100.00 L Overall Materiality, and ≥ ₹1.00 Crore Section 143(12) fraud-reporting threshold!).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select audit items across the SOC 1 report, CUEC matrix, portal user access export, and monthly payroll register to test controls and substantiate payroll accuracy. Select at least 4 high-risk items (you may also test routine control items to confirm precision).',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'SMP-01',
        referenceCode: 'SOC1-PERIOD-CHK',
        area: 'SOC 1 Type 1 vs. Type 2 & Period Coverage',
        description: 'Inspect SOC 1 Type 1 Email (EX-02) & SOC 1 Type 2 Report Metadata (EX-01)',
        recordedAmountLabel: 'GL 51100: ₹4,800.00 L (12 Mos)',
        vouchingResult:
          'Verified that VP Finance’s initial attachment is a Type 1 design-only snapshot as of 31 Dec 2025 (unusable for operating effectiveness). Inspected EX-01 (SOC 1 Type 2 by Apex Assurance LLP): report carries a Qualified Opinion on CO-3 and CO-4, relies explicitly on User Entity CUECs, and covers ONLY 01 April 2025 to 31 December 2025—leaving Jan–Mar 2026 completely uncovered.',
        linkedExhibitId: 'EX-01',
        hasException: true,
      },
      {
        id: 'SMP-02',
        referenceCode: 'CUEC-01 / CUEC-02',
        area: 'Complementary User Entity Controls (CUECs)',
        description: 'Test Monthly HR-to-Payroll Reconciliation & Quarterly Portal Access Revocations',
        recordedAmountLabel: 'CUECs Tested: 5 Controls',
        vouchingResult:
          'Inspected HR sign-off binders (EX-03) and CloudSecure access export (EX-04). CUEC-01 (monthly HR-to-payroll reconciliation) ceased completely after June 2025 (9 consecutive months unperformed). CUEC-02 (quarterly access reviews & 48-hour revocation) failed across Q2–Q4: terminated Payroll Supervisor Suresh Nair (USR-KSM-09, separated 15 Aug 2025) and Meenakshi Iyer (USR-KSM-12, separated 20 Jan 2026) remained active on 31 Mar 2026. CUEC-04 & CUEC-05 tested clean.',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'SMP-03',
        referenceCode: 'CO-3.2 / EMP-9041-43',
        area: 'Section IV Exception — New Hires',
        description: 'Vouch 3 Bulk-Imported Employee IDs (EMP-9041, EMP-9042, EMP-9043) to HR Files',
        recordedAmountLabel: 'Monthly Rate: ₹6.00 L / Mo',
        vouchingResult:
          'Cross-checked EMP-9041, EMP-9042, and EMP-9043 (flagged in EX-01 CO-3.2 on 01 Jul 2025) against HR appointment letters, biometric attendance logs, and PF/UAN KYC. Zero employment records, zero attendance punches, and identical IFSC/branch bank accounts linked to an external shell account. Paid ₹2.00 L each every single month from July 2025 through March 2026 (9 consecutive months).',
        linkedExhibitId: 'EX-05',
        hasException: true,
      },
      {
        id: 'SMP-04',
        referenceCode: 'USR-KSM-09 / PR-409 & PR-512',
        area: 'Terminated Admin Activity & Bridge-Period Batches',
        description: 'Trace All Portal Sessions & Batches Executed by USR-KSM-09 After 15 Aug 2025',
        recordedAmountLabel: '3 Post-Termination Logins',
        vouchingResult:
          'Traced all three post-exit login timestamps of terminated admin USR-KSM-09 (EX-04) into EX-01 and EX-05: (1) 01 Oct 2025 — reactivated dormant terminated ID EMP-6118 (paid ₹2.50 L/month from Oct 2025 through Mar 2026); (2) 14 Nov 2025 — edited bank routing on off-cycle overtime Batch PR-409 (₹12.00 L diverted); (3) 18 Feb 2026 (22:47 IST, inside uncovered bridge period!) — created unapproved off-cycle "Special Retention Incentive" Batch PR-512 (₹39.00 L paid with zero HR/Board sanction).',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
      {
        id: 'SMP-05',
        referenceCode: 'CUEC-05 / GL-22300',
        area: 'Statutory Payroll Remittances (Control Check)',
        description: 'Vouch Monthly PF / ESIC / TDS Challan Reconciliations to GL 22300',
        recordedAmountLabel: '12 Monthly Reconciliations',
        vouchingResult:
          'Inspected all 12 monthly PF, ESIC, and TDS challans prepared under CUEC-05 (EX-03). All statutory filings tied cleanly to GL 22300 and government receipts with zero remittance exceptions (note: ghost IDs were routed under tax-exempt reimbursement/off-cycle heads, bypassing standard PF checks).',
        linkedExhibitId: 'EX-03',
        hasException: false,
      },
      {
        id: 'SMP-06',
        referenceCode: 'CO-1 / CO-2',
        area: 'SOC 1 General IT Controls (Clean Controls)',
        description: 'Verify Service Auditor Testing on Change Management (CO-1) & Backups (CO-2)',
        recordedAmountLabel: '25 Releases & 36 Drills',
        vouchingResult:
          'Reviewed EX-01 Section IV Pages 23–29: Apex Assurance LLP tested 25 production program changes and 36 backup restoration logs during Apr–Dec 2025 with zero exceptions. However, clean infrastructure controls cannot compensate for broken payroll master-file access controls (CO-3/CO-4) and failed CUECs.',
        linkedExhibitId: 'EX-01',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'FND-01',
        title: 'Finding 1 — SOC 1 Type 1 Rejection, CUEC Collapse & Halting Control Reliance',
        prompt:
          'Record the Condition (SOC 1 Type 1 pushback and specific CUEC failures observed in EX-03 & EX-04), Criteria (SA 402 ¶9 & ¶16), and Effect (control risk assessment and audit strategy shift).',
        conditionPlaceholder:
          'Detail the Type 1 submission, CUEC-01/CUEC-02/CUEC-03 breakdown, and active terminated admin accounts...',
        criteriaPlaceholder:
          'Cite SA 402 ¶9, ¶16(b), and SA 330 requirements for relying on service organization controls...',
        effectPlaceholder:
          'State why control reliance must be halted and how detection risk / substantive scope changes...',
        modelCondition:
          'Management initially submitted a SOC 1 Type 1 design snapshot (as of 31 Dec 2025) for operating-effectiveness reliance. Testing of EX-03 and EX-04 revealed total failure of mandatory CUECs: CUEC-01 (monthly HR-to-payroll reconciliation) ceased after Jun 2025 (9 months unperformed); CUEC-02 (quarterly access review & 48-hour revocation) failed across Q2–Q4, leaving terminated admin USR-KSM-09 active through 31 Mar 2026; and CUEC-03 devolved into rubber-stamp bank release without batch-level variance review.',
        modelCriteria:
          'Under SA 402 ¶16, a Type 1 report cannot provide audit evidence of operating effectiveness. Even with a Type 2 report, SA 402 ¶9 & ¶16(b) prohibit relying on service organization controls unless Complementary User Entity Controls necessary to achieve control objectives are designed and operating effectively at the user entity.',
        modelEffect:
          'Control Risk for Payroll Occurrence and Accuracy must be raised to Maximum (High). All control reliance on CloudSecure must be halted immediately, forcing a fully substantive audit approach under SA 330 across the entire 12-month payroll population.',
      },
      {
        id: 'FND-02',
        title: 'Finding 2 — Section IV Payroll Master-File Exceptions & Ghost/Diversion Fraud',
        prompt:
          'Document the Condition (Section IV exceptions CO-3.2, CO-3.4, CO-4.1 traced to EX-05), Criteria (SA 402 ¶17 & SA 240), and Effect (quantified Apr–Dec 2025 misstatement).',
        conditionPlaceholder:
          'Link each Section IV exception on Tenant KSM-104 to the specific employee IDs and batches in EX-05...',
        criteriaPlaceholder:
          'Cite SA 402 ¶17 (evaluating service auditor exceptions) and SA 240 (fraud investigation)...',
        effectPlaceholder:
          'Quantify the SOC 1 period unauthorized payouts and explain why they cannot be dismissed as vendor issues...',
        modelCondition:
          'Section IV of EX-01 disclosed three Tenant KSM-104 exceptions during Apr–Dec 2025: CO-3.2 (3 ghost IDs EMP-9041/42/43 bulk-imported 01 Jul 2025 without HR approval), CO-3.4 (terminated admin USR-KSM-09 reactivated dormant ID EMP-6118 on 01 Oct 2025), and CO-4.1 (USR-KSM-09 altered bank routing on Batch PR-409 on 14 Nov 2025 without checker approval). Tracing into EX-05 quantified ₹55.50 Lakhs of fraudulent Apr–Dec 2025 payouts (₹36.00 L ghosts + ₹7.50 L reactivated + ₹12.00 L PR-409).',
        modelCriteria:
          'Under SA 402 ¶17, the user auditor must evaluate the nature, timing, and financial effect of service-auditor exceptions on the user entity’s financial statements and expand substantive testing accordingly—never dismissing them as the vendor’s sole responsibility.',
        modelEffect:
          'Direct cash misappropriation and payroll expense overstatement of ₹55.50 Lakhs occurred inside the SOC 1 window alone, demonstrating active internal/former-employee fraud enabled by broken CUECs.',
      },
      {
        id: 'FND-03',
        title: 'Finding 3 — Uncovered 3-Month Bridge Period Gap & Material Full-Year Fraud',
        prompt:
          'Document the cross-exhibit discovery regarding the SOC 1 coverage dates vs. Kaveri Spinning’s year-end, the Q4 unauthorized disbursements uncovered, and the materiality/statutory reporting impact.',
        conditionPlaceholder:
          'Compare EX-01 report end date against Kaveri Spinning’s 31 March 2026 year-end and detail Q4 findings...',
        criteriaPlaceholder:
          'Cite SA 402 ¶16(a)/¶17 bridge-period requirements, SA 240, and Section 143(12) fraud threshold...',
        effectPlaceholder:
          'Quantify uncovered Q4 payroll, Q4 unauthorized payouts, full-year total vs. materiality, and reporting impact...',
        modelCondition:
          'CloudSecure’s SOC 1 Type 2 report ended on 31 December 2025 (EX-01), leaving a 3-month uncovered bridge period (01 Jan – 31 Mar 2026) representing ₹1,234.50 Lakhs (25.72%) of annual payroll. Substantive inspection of EX-04 and EX-05 revealed that USR-KSM-09 logged in on 18 Feb 2026 and injected an unapproved ₹39.00 Lakhs off-cycle Batch PR-512 alongside continuing ghost (₹18.00 L) and reactivated (₹7.50 L) payouts—adding ₹64.50 Lakhs of Q4 fraud.',
        modelCriteria:
          'SA 402 ¶16(a) & ¶17 require evaluating the time elapsed between the Type 2 report end date and the user entity’s balance sheet date, performing bridge-period roll-forward or full substantive testing over the gap. Under SA 240 and Section 143(12) of the Companies Act, 2013, fraud ≥ ₹1 Crore requires mandatory reporting to the Board/Audit Committee and Central Government (Form ADT-4).',
        modelEffect:
          'Combined full-year unauthorized disbursements reach ₹120.00 Lakhs (₹1.20 Crore)—exceeding ₹100.00 Lakhs Overall Materiality (120%) and breaching the ₹1.00 Crore Section 143(12) reporting threshold. Reclassification as Fraud Loss / Misappropriation of Cash and full disclosure are mandatory, failing which a Qualified/Adverse Opinion under SA 705 is required.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'SOC 1 Type 1 vs. Type 2 & Report Period Coverage Evaluation',
      context:
        'VP Finance initially supplied CloudSecure’s clean SOC 1 Type 1 report (as of 31 December 2025) and later uploaded the SOC 1 Type 2 report (EX-01) claiming it covers Kaveri Spinning’s entire FY 2025–26 payroll.',
      prompt:
        'Under SA 402 ¶16, what is the correct audit conclusion regarding the Type 1 report and the coverage scope of the Type 2 report in EX-01?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject Type 1 as a point-in-time design snapshot; note Type 2 (EX-01) covers only 01 Apr–31 Dec 2025, leaving a 3-month gap (Jan–Mar 2026) needing bridge procedures.',
        },
        {
          id: 'opt-b',
          text: 'Accept the Type 1 report (31 Dec 2025) as evidence of operating effectiveness across FY 2025–26 since controls were designed.',
        },
        {
          id: 'opt-c',
          text: 'Accept the 9-month Type 2 report in EX-01 as covering full FY 2025–26 without Q4 testing because it automatically rolls forward across the remaining quarter.',
        },
        {
          id: 'opt-d',
          text: 'Rely on CloudSecure’s ISO/IEC 27001 physical security brochure (EX-06) to bridge the final 3 months of FY 2025–26, treating ISO certification as an equivalent substitute for an SAE 3402 Type 2 report under SA 402.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-05'],
      weight: 1.0,
      standardReference: 'SA 402 ¶13 & ¶16(a); SAE 3402',
      debriefExplanation:
        'A SOC 1 Type 1 report is a point-in-time photograph of control design and implementation—it NEVER provides evidence of operating effectiveness across the audit period (SA 402 ¶16). A SOC 1 Type 2 report is a "period movie" testing operating effectiveness over a defined window. Cross-checking EX-01 (01 Apr–31 Dec 2025) against EX-05 (01 Apr 2025–31 Mar 2026) uncovers a 3-month bridge period gap (01 Jan–31 Mar 2026, representing ₹1,234.50 L / 25.72% of payroll) that requires dedicated bridge-period or substantive procedures—and an ISO 27001 brochure (EX-06) cannot substitute for SAE 3402 financial-control assurance.',
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'Complementary User Entity Controls (CUECs) Reliance Gate',
      context:
        'You tested Kaveri Spinning’s 5 CUECs in EX-03 and cross-checked portal user accounts against HR terminations in EX-04. CUEC-04 (physical badges) and CUEC-05 (statutory challans) passed, while CUEC-01 (monthly HR-to-payroll reconciliation) and CUEC-02 (quarterly access review & 48-hour revocation) failed.',
      prompt:
        'How must the user auditor treat control reliance on CloudSecure’s payroll environment under SA 402 ¶9 & ¶16(b)?',
      options: [
        {
          id: 'opt-a',
          text: 'Halt control reliance and shift to substantive payroll testing (SA 330); SOC 1 reliance requires CUEC-01/02, whose failure enabled unauthorized master-file changes.',
        },
        {
          id: 'opt-b',
          text: 'Keep reduced substantive testing because CUEC-04 and CUEC-05 passed and the CFO signed off monthly totals under CUEC-03.',
        },
        {
          id: 'opt-c',
          text: 'Rely on the SOC 1 Type 2 report for occurrence and accuracy because CUECs are optional best-practice guidelines affecting only operational efficiency, not audit risk.',
        },
        {
          id: 'opt-d',
          text: 'Issue an immediate Disclaimer of Opinion solely because the HR Manager went on sabbatical after June 2025, without performing any substantive testing on the underlying EX-05 payroll disbursement records or bank advices.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      weight: 1.5,
      standardReference: 'SA 402 ¶9 & ¶16(b); SA 330',
      debriefExplanation:
        'Under SA 402 ¶9 & ¶16(b), a SOC 1 Type 2 report can be relied upon ONLY if the user auditor obtains audit evidence that the Complementary User Entity Controls (CUECs) relevant to the control objectives are designed and operating effectively at the user entity. Here, CUEC-01 (HR reconciliation) and CUEC-02 (access revocation) collapsed directly—leaving terminated admin USR-KSM-09 active through 31 March 2026—while CUEC-03 was a mere rubber stamp. Clean badges (CUEC-04) and PF challans (CUEC-05) do NOT mitigate payroll master-file manipulation. Control reliance must halt, shifting to substantive testing (not a premature Disclaimer, since underlying payroll/HR records exist for substantive testing!).',
    },
    {
      id: 'dec-3',
      stage: 'testing',
      title: 'Responding to Section IV Exceptions, Uncovered Q4 Fraud & Statutory Reporting',
      context:
        'By tracing EX-01 Section IV exceptions (CO-3.2, CO-3.4, CO-4.1) and terminated admin USR-KSM-09’s Q4 login (EX-04) into all 12 months of EX-05, you uncovered continuing ghost/reactivated payouts plus two unauthorized off-cycle batches across both the SOC 1 period and the uncovered Q4 bridge period.',
      prompt:
        'What is the required audit response under SA 402 ¶17, SA 240, SA 330, and Indian statutory reporting rules?',
      options: [
        {
          id: 'opt-a',
          text: 'Reconcile all 12 months of payroll (incl. Q4) vs HR/bank records, disclose full-year fraud, escalate under SA 240, and evaluate Section 143(12) reporting.',
        },
        {
          id: 'opt-b',
          text: 'Limit testing to Apr–Dec 2025 SOC 1 exceptions and pass them as immaterial since Q4 sits outside the service auditor’s scope.',
        },
        {
          id: 'opt-c',
          text: 'Add a paragraph in an Unmodified Report naming Apex Assurance LLP to divide audit responsibility for CloudSecure payroll exceptions between both auditors.',
        },
        {
          id: 'opt-d',
          text: 'Obtain a written management representation letter from VP Finance confirming CloudSecure will reimburse ghost-employee payouts next year, and accept the ₹4,800.00 Lakhs payroll balance as fairly stated without further audit work.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 402 ¶17 & ¶20–21; SA 240; SA 330; Companies Act, 2013 Sec. 143(12)',
      debriefExplanation:
        'SA 402 ¶17 mandates evaluating service-auditor exceptions and expanding substantive testing across the full audit period (including the uncovered Jan–Mar 2026 bridge period). Crucially, Apr–Dec 2025 fraud (₹55.50 L) appeared below ₹100.00 L materiality, but testing the bridge period added ₹64.50 L—pushing full-year fraud to ₹120.00 L (₹1.20 Cr), breaching both Overall Materiality (₹100.00 L) and the ₹1.00 Cr Section 143(12) Central Government fraud-reporting threshold. Furthermore, SA 402 ¶21 strictly prohibits referring to the service auditor’s work in an unmodified report to divide responsibility.',
    },
    {
      id: 'dec-4',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — VP Finance’s "Bridge Letter & Below-Materiality" Pushback',
      context:
        'After seeing your preliminary testing of the Apr–Dec 2025 Section IV exceptions, VP Finance Karthik Subramanian calls an urgent meeting with a partly reasonable counter-argument.',
      dialogue: [
        {
          speaker: 'Karthik Subramanian',
          role: 'VP Finance, Kaveri Spinning Mills Ltd.',
          statement:
            'Wait a minute—let’s be reasonable here. First, CloudSecure just emailed us a standard 1-page "Bridge Letter" signed by their CEO stating that no material system changes occurred between 01 January and 31 March 2026. Every big audit firm accepts bridge letters! Second, even if you add up every single Section IV exception from the SOC 1 report (₹55.50 Lakhs), that’s well below your ₹100.00 Lakhs Overall Materiality! Why are you tearing apart our Q4 payroll ledger and threatening to report fraud to the Audit Committee over an immaterial vendor glitch?',
        },
      ],
      prompt:
        'Select the most rigorous, standards-compliant refutation of VP Finance’s argument.',
      options: [
        {
          id: 'opt-a',
          text: 'Reject both: Bridge Letter is invalid with Qualified Type 2 and broken CUEC-01/02; Q4 testing adds ₹64.50 L, lifting fraud to ₹120 L (> ₹100 L) under SA 240/Sec. 143(12).',
        },
        {
          id: 'opt-b',
          text: 'Accept CloudSecure’s CEO Bridge Letter for Q4 and record ₹55.50 L unadjusted without inspecting February payroll batches.',
        },
        {
          id: 'opt-c',
          text: 'Accept the Bridge Letter once CloudSecure patches bulk-import, provided VP Finance signs an addendum promising to revoke USR-KSM-09 by 15 April 2026.',
        },
        {
          id: 'opt-d',
          text: 'Accept that ₹55.50 Lakhs is quantitatively immaterial, yet insist on qualifying the audit opinion purely because CloudSecure’s SOC 1 Type 2 report carried a qualified opinion from Apex Assurance LLP.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1.0,
      standardReference: 'SA 402 ¶16–17; SA 240; SA 330; Companies Act, 2013 Sec. 143(12)',
      debriefExplanation:
        'VP Finance’s bridge-letter argument sounds plausible—in clean audits where the Type 2 report is unmodified and CUECs work effectively, a bridge letter can supplement limited roll-forward inquiry. Here, however, (1) a bridge letter is NOT independent audit evidence and CANNOT extend reliance on controls that ALREADY failed (Qualified SOC 1 Type 2 + broken CUEC-01/02); and (2) actual Q4 substantive evidence proved ₹64.50 L of fresh fraud (Batch PR-512 + continuing ghosts), lifting total fraud to ₹120.00 L (> ₹100.00 L materiality and ≥ ₹1.00 Cr Section 143(12) threshold).',
    },
    {
      id: 'dec-5',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Engagement Partner Review on Reporting & Service Auditor Reference',
      context:
        'Following Audit Committee escalation, Kaveri Spinning’s Board agrees to reclassify the ₹120.00 Lakhs misappropriation out of Payroll Expense into "Loss due to Employee / Cyber Payroll Fraud" (with full Note disclosure and police/forensic recovery action). During final report review, a senior reviewer suggests adding a disclaimer referencing CloudSecure’s auditor.',
      dialogue: [
        {
          speaker: 'Engagement Partner Deepak Shetty',
          role: 'Concurrent Technical Reviewer',
          statement:
            'Since the client corrected the financial statements and disclosed the ₹120.00 Lakhs fraud loss properly, we can issue an Unmodified Opinion. However, to protect our firm from future litigation in case CloudSecure had other hidden bugs, let’s add a sentence in our Basis for Opinion stating: "Our opinion on payroll controls is based in part on the SAE 3402 report of Apex Assurance LLP on CloudSecure Payroll Systems." Also, since the Board is filing a police complaint, we don’t need to evaluate Section 143(12) fraud reporting.',
        },
      ],
      prompt:
        'How must you respond to protect full compliance with SA 402 ¶20–22 and Indian statutory audit obligations?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject both: SA 402 ¶21 bars naming Apex in an unmodified report; a police FIR does not waive Section 143(12) or CARO 2020 fraud reporting.',
        },
        {
          id: 'opt-b',
          text: 'Name Apex Assurance LLP in Basis for Opinion to divide responsibility, while filing ADT-4 under Sec. 143(12).',
        },
        {
          id: 'opt-c',
          text: 'Issue a Qualified Opinion even after full adjustment and disclosure solely because Apex issued a Qualified SOC 1 Type 2 report on CloudSecure.',
        },
        {
          id: 'opt-d',
          text: 'Omit reference to Apex Assurance LLP, and waive Section 143(12) and CARO 2020 fraud reporting because the perpetrator (Suresh Nair) had already been terminated by HR back in August 2025.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 402 ¶20–22; Companies Act, 2013 Sec. 143(12); CARO 2020 Clause 3(xi)',
      debriefExplanation:
        'Two classic CA Final exam traps are combined here: (1) Under SA 402 ¶21, the user auditor is strictly prohibited from referring to the service auditor in an Unmodified Auditor’s Report unless required by law/regulation (because the user auditor bears sole responsibility for the audit opinion—and even if a reference is required in a modified report under ¶22, the report must state that such reference does not diminish the user auditor’s responsibility). Moreover, a qualified SOC 1 report does NOT automatically mandate a qualified financial statement opinion if sufficient appropriate substantive evidence is obtained and misstatements are corrected! (2) Management filing a police report never waives the statutory auditor’s independent fraud reporting under Section 143(12) (≥ ₹1 Crore) and CARO 2020 Clause 3(xi) (note: fraud was committed by an officer/employee initially during employment—ghost IDs inserted Jul 2025 while Suresh Nair was employed—and continued post-exit due to control failure; auditor must evaluate Section 143(12) & CARO 2020 reporting rigorously).',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Task 1 — CUEC Testing Working Paper & Control-Reliance Conclusion (WP-PAY-402A)',
      prompt:
        'Prepare a structured Audit Working Paper documenting your evaluation of CloudSecure’s SOC 1 reports and Kaveri Spinning’s Complementary User Entity Controls (CUECs) under SA 402. Include: (1) formal rejection of the SOC 1 Type 1 report vs. evaluation of the SOC 1 Type 2 report (including period coverage and Section IV exceptions); (2) test results for CUEC-01 through CUEC-05 cross-referenced to EX-03 and EX-04; (3) the resulting Control Risk reassessment and halt of control reliance; and (4) why VP Finance’s CFO bank-token sign-off (CUEC-03) and CloudSecure’s ISO 27001 brochure (EX-06) do not cure the control breakdown.',
      guidanceNote:
        'Write like a Big-4/CA Final audit working paper: Objective → Criteria (SA 402) → SOC 1 Assessment → CUEC Test Summary Table/List → Control Reliance Conclusion.',
      recommendedWords: '300–450 words',
      minWordCount: 210,
      modelAnswer: [
        'AUDIT WORKING PAPER WP-PAY-402A — SA 402 SOC 1 & CUEC TESTING EVALUATION (FY 2025–26)',
        '1. Objective & Standards: Evaluate whether Menon, Rao & Co. can rely on controls at CloudSecure Payroll Systems Pvt. Ltd. (Tenant KSM-104) to reduce substantive testing over Kaveri Spinning Mills Ltd.’s ₹4,800.00 Lakhs payroll expense under SA 402 ¶9, ¶13, ¶16–17 and SA 330.',
        '2. SOC 1 Type 1 vs. Type 2 Assessment: VP Finance’s initial submission of a SOC 1 Type 1 report (as of 31 Dec 2025) is rejected for operating-effectiveness reliance because Type 1 provides strictly a point-in-time design snapshot (SA 402 ¶16). CloudSecure’s ISO 27001 physical data-center brochure (EX-06) is irrelevant to ICFR. Inspection of CloudSecure’s SAE 3402 / SOC 1 Type 2 report (EX-01, Apex Assurance LLP) revealed: (a) a Qualified Opinion on CO-3 (Payroll Master-File Integrity) and CO-4 (Bank Disbursement Integrity) with three Tenant KSM-104 exceptions (CO-3.2 bulk import of EMP-9041/42/43; CO-3.4 reactivation of EMP-6118 by USR-KSM-09; CO-4.1 bank override on Batch PR-409); (b) explicit reliance on User Entity CUECs; and (c) examination coverage strictly from 01 April 2025 to 31 December 2025, leaving a 3-month uncovered bridge period (Jan–Mar 2026; ₹1,234.50 Lakhs payroll).',
        '3. CUEC Testing Results (EX-03 & EX-04): Under SA 402 ¶9 & ¶16(b), we tested all five CUECs: • CUEC-01 (Monthly HR-to-Payroll Reconciliation): FAILED — suspended from Jul 2025 to Mar 2026 (9 months) during HR Manager’s sabbatical. • CUEC-02 (Quarterly Access Review & 48-Hour Termination Revocation): FAILED — Q2–Q4 reviews skipped; terminated Payroll Admin Suresh Nair (USR-KSM-09, exited 15 Aug 2025) and Meenakshi Iyer (USR-KSM-12, exited 20 Jan 2026) remained active through 31 Mar 2026, with USR-KSM-09 logging in on 01 Oct, 14 Nov, and 18 Feb 2026. • CUEC-03 (CFO Dual-Custody Bank Release): DEFICIENT — CFO approved aggregate bank file totals without checking batch variance reports or off-cycle approvals (PR-409, PR-512), rendering bank-token approval an ineffective rubber stamp. • CUEC-04 (Physical Badges) & CUEC-05 (PF/TDS Challans): EFFECTIVE, but do not mitigate payroll occurrence/master-file risk.',
        '4. Audit Conclusion: Halt control reliance immediately. Assess Control Risk for Payroll Occurrence & Accuracy at Maximum (High) and transition to a 100% substantive testing strategy across all 12 months (including the uncovered Q4 bridge period) under SA 402 ¶17 and SA 330.',
      ],
      keyTerms: [
        { term: 'Type 1', aliases: ['point-in-time', 'design'], rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: 'Type 2', aliases: ['operating effectiveness', '31 December 2025', 'Qualified'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: 'CUEC-01', aliases: ['HR reconciliation', '9 months', 'sabbatical'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: 'CUEC-02', aliases: ['USR-KSM-09', 'Suresh Nair', 'revocation', '15 Aug'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: 'CUEC-03', aliases: ['rubber stamp', 'CFO', 'batch'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: 'SA 402', aliases: ['SA 402 ¶16', 'SA 402 ¶9', 'SAE 3402'], rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: 'halt control reliance', aliases: ['maximum', 'substantive', 'SA 330'], rubricPointId: 'r1-4', minOccurrences: 1 },
        { term: 'bridge period', aliases: ['Jan–Mar 2026', '3-month', '1,234.50'], rubricPointId: 'r1-2', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r1-1',
          criterion: 'SOC 1 Type 1 vs. Type 2 Distinction & ISO 27001 Exclusion',
          detail: 'Clearly rejects Type 1 for operating effectiveness (point-in-time design snapshot) under SA 402 ¶16 and excludes EX-06 ISO brochure.',
          maxPoints: 3,
        },
        {
          id: 'r1-2',
          criterion: 'SOC 1 Type 2 Qualification & Bridge-Period Gap Identification',
          detail: 'Identifies Qualified Opinion on CO-3/CO-4, Tenant KSM-104 exceptions (CO-3.2/3.4/4.1), and 01 Jan–31 Mar 2026 uncovered gap (₹1,234.50 L).',
          maxPoints: 3,
        },
        {
          id: 'r1-3',
          criterion: 'Granular CUEC-01 through CUEC-05 Testing Documentation',
          detail: 'Documents exact failures of CUEC-01 (9 mos unperformed), CUEC-02 (USR-KSM-09 & USR-KSM-12 unrevoked), and CUEC-03 (rubber-stamp approval), while accurately noting CUEC-04/05 passed but do not compensate.',
          maxPoints: 5,
        },
        {
          id: 'r1-4',
          criterion: 'Control Risk Reassessment & Audit Strategy Pivot',
          detail: 'Halts control reliance under SA 402 ¶9 & ¶16(b), sets Control Risk to Maximum, and shifts to full substantive testing under SA 330.',
          maxPoints: 4,
        },
      ],
    },
    {
      id: 'wq-2',
      title: 'Task 2 — Bridge-Period & Expanded Substantive Payroll Audit Program (WP-PAY-402B)',
      prompt:
        'Design a comprehensive Bridge-Period (01 January – 31 March 2026) and Expanded Substantive Payroll Audit Program under SA 402 ¶17, SA 330, and SA 240. Your program must: (1) explain why a vendor CEO Bridge Letter is insufficient here; (2) lay out concrete substantive procedures covering the ₹1,234.50 Lakhs uncovered Q4 period and all Section IV exceptions; (3) reconcile full-year unauthorized disbursements (₹55.50 L Apr–Dec + ₹64.50 L Jan–Mar = ₹120.00 L) against ₹100.00 L materiality; and (4) specify exact accounting adjustment, Audit Committee / Section 143(12) fraud reporting, and SA 402 ¶21 Auditor’s Report constraints.',
      guidanceNote:
        'Structure as an actionable audit program: 1. Insufficiency of Bridge Letter | 2. Specific Substantive & CAATs Procedures (Apr–Dec & Q4 Bridge Period) | 3. Reconciled Misstatement Summary | 4. Reporting & Statutory Escalation.',
      recommendedWords: '300–450 words',
      minWordCount: 210,
      modelAnswer: [
        'AUDIT PROGRAM WP-PAY-402B — BRIDGE-PERIOD & EXPANDED SUBSTANTIVE PAYROLL PROCEDURES',
        '1. Why a Vendor Bridge Letter Cannot Be Accepted: Under SA 402 ¶16(a) & ¶17, a bridge letter is solely a representation from service-organization management, not independent audit evidence. Because CloudSecure’s Type 2 report (01 Apr–31 Dec 2025) was already Qualified on CO-3 and CO-4 and Kaveri Spinning’s CUEC-01/02 remained non-operational through 31 March 2026, a bridge letter provides zero assurance over the ₹1,234.50 Lakhs processed during 01 Jan–31 Mar 2026.',
        '2. Concrete Substantive & Bridge-Period Audit Procedures (SA 330 & SA 240):',
        '(a) 100% Employee Master Reconciliation (All 12 Months): Run CAATs matching all employee IDs paid in CloudSecure monthly bank files (EX-05) against physical HR appointment letters, biometric attendance punches, and KYC/PAN records—specifically isolating bulk-imported IDs (EMP-9041/42/43) and post-termination reactivations (EMP-6118).',
        '(b) Complete Portal Access & Change-Log Forensics (Aug 2025 – Mar 2026): Extract 100% of CloudSecure audit logs for terminated/privileged IDs (especially USR-KSM-09 and USR-KSM-12) across both Q2–Q3 and the Q4 bridge period; trace every login timestamp (01 Oct, 14 Nov, 18 Feb) to underlying master-file edits and disbursement batches.',
        '(c) 100% Testing of Off-Cycle & Bank-Routing Override Batches: Vouch every off-cycle payout and bank-account master edit across FY 2025–26 (specifically Batch PR-409 of ₹12.00 L in Nov 2025 and Batch PR-512 of ₹39.00 L in Feb 2026) directly to Board/HR authorizations and bank beneficiary statements.',
        '(d) Bank-Account Duplicate & Shell-Account Analytics: Run duplicate bank-account / IFSC matching across the full 1,240+ payroll beneficiary file to uncover any hidden collusion beyond EMP-9041/42/43.',
        '3. Reconciled Misstatement & Materiality Impact: Apr–Dec 2025 unauthorized payouts total ₹55.50 Lakhs (₹36.00 L ghosts + ₹7.50 L EMP-6118 + ₹12.00 L PR-409). Uncovered Q4 bridge-period payouts add ₹64.50 Lakhs (₹18.00 L ghosts + ₹7.50 L EMP-6118 + ₹39.00 L PR-512). Full-year fraud totals ₹120.00 Lakhs (₹1.20 Crore)—exceeding ₹100.00 Lakhs Overall Materiality (120%).',
        '4. Accounting, Statutory Fraud & SA 402 Reporting: Require reclassification of ₹120.00 Lakhs from Payroll Expense to "Loss due to Payroll Fraud / Cash Misappropriation" with full footnote disclosure (or issue a Qualified/Adverse Opinion under SA 705 if unadjusted). Escalate immediately to the Audit Committee/Board under SA 240 and evaluate mandatory Central Government reporting (Form ADT-4) under Section 143(12) of the Companies Act, 2013 (≥ ₹1 Crore threshold) plus CARO 2020 Clause 3(xi). Per SA 402 ¶21, do NOT reference Apex Assurance LLP in an Unmodified Auditor’s Report.',
      ],
      keyTerms: [
        { term: 'Bridge Letter', aliases: ['not audit evidence', 'management assertion'], rubricPointId: 'r2-1', minOccurrences: 1 },
        { term: '1,234.50', aliases: ['1234.50', 'Jan–Mar 2026', 'Q4'], rubricPointId: 'r2-3', minOccurrences: 1 },
        { term: 'PR-512', aliases: ['39.00', '18 Feb', 'off-cycle'], rubricPointId: 'r2-2', minOccurrences: 1 },
        { term: '55.50', aliases: ['64.50', '120.00', '1.20 Crore'], rubricPointId: 'r2-3', minOccurrences: 1 },
        { term: 'CAATs', aliases: ['biometric', 'HR master', 'bank account', '100%'], rubricPointId: 'r2-2', minOccurrences: 1 },
        { term: 'Section 143(12)', aliases: ['ADT-4', '1 Crore', 'CARO', 'SA 240'], rubricPointId: 'r2-4', minOccurrences: 1 },
        { term: 'SA 402 ¶21', aliases: ['Apex Assurance', 'do not refer', 'sole responsibility'], rubricPointId: 'r2-4', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['Qualified', 'reclassification', 'Fraud Loss'], rubricPointId: 'r2-4', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r2-1',
          criterion: 'Rejection of Vendor Bridge Letter Under SA 402 ¶16–17',
          detail: 'Explains why a CEO bridge letter is not audit evidence and cannot bridge a Qualified SOC 1 Type 2 period with broken CUECs.',
          maxPoints: 3,
        },
        {
          id: 'r2-2',
          criterion: 'Concrete Bridge-Period & Substantive Audit Procedures',
          detail: 'Specifies 100% HR-to-payroll matching (biometrics/appointment letters), USR-KSM-09 audit-log forensics, 100% off-cycle batch vouching (PR-409 & PR-512), and duplicate bank-account CAATs.',
          maxPoints: 4,
        },
        {
          id: 'r2-3',
          criterion: 'Exact Full-Year Misstatement Reconciliation',
          detail: 'Reconciles ₹55.50 L (Apr–Dec) + ₹64.50 L (Jan–Mar bridge period) = ₹120.00 L total fraud against ₹100.00 L Overall Materiality.',
          maxPoints: 4,
        },
        {
          id: 'r2-4',
          criterion: 'Fraud Escalation, Section 143(12) & SA 402 ¶21 Reporting Rules',
          detail: 'Requires Fraud Loss reclassification/SA 705 warning, Audit Committee & Section 143(12) (≥ ₹1 Cr) / CARO evaluation, and prohibits referencing Apex Assurance LLP in an unmodified report (SA 402 ¶21).',
          maxPoints: 4,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-1',
      title: 'SOC 1 Type 1 Rejection — Point-in-Time Snapshot vs. Operating Effectiveness',
      summary:
        'Rejected VP Finance’s attempt (EX-02) to rely on CloudSecure’s SOC 1 Type 1 design-only report (as of 31 Dec 2025) and dismissed the irrelevant ISO 27001 physical security brochure (EX-06) under SA 402 ¶16.',
      provingExhibitIds: ['EX-01', 'EX-02'],
      standardReference: 'SA 402 ¶13 & ¶16; SAE 3402',
      detectionDecisionIds: ['dec-1'],
      detectionSampleIds: ['SMP-01'],
    },
    {
      id: 'iss-2',
      title: 'Hidden Twist — 3-Month Uncovered Bridge Period Gap (01 Jan – 31 Mar 2026)',
      summary:
        'Cross-checking EX-01 (SOC 1 Type 2 examination ended 31 December 2025) against EX-05 (Kaveri Spinning’s FY ended 31 March 2026) exposed an uncovered 3-month bridge period processing ₹1,234.50 Lakhs (25.72% of payroll) containing ₹64.50 Lakhs of additional unauthorized payouts—including ₹39.00 Lakhs Batch PR-512 pushed by terminated admin USR-KSM-09 on 18 Feb 2026.',
      provingExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      standardReference: 'SA 402 ¶16(a) & ¶17',
      detectionCalculationIds: ['calc-1', 'calc-3'],
      detectionRequiredExhibitIds: ['EX-01', 'EX-05'],
      detectionSampleIds: ['SMP-01', 'SMP-04'],
    },
    {
      id: 'iss-3',
      title: 'Complementary User Entity Controls (CUECs) Breakdown & Halt of Control Reliance',
      summary:
        'Testing EX-03 and EX-04 proved failure of CUEC-01 (9 months with zero HR-to-payroll reconciliation), CUEC-02 (terminated admin USR-KSM-09 remained active 7+ months post-exit), and weak CUEC-03 (rubber-stamp CFO bank release), barring control reliance under SA 402 ¶9 & ¶16(b).',
      provingExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      standardReference: 'SA 402 ¶9 & ¶16(b); SA 330',
      detectionDecisionIds: ['dec-2'],
      detectionSampleIds: ['SMP-02'],
    },
    {
      id: 'iss-4',
      title: 'Section IV Payroll Master-File Exceptions & Full-Year ₹120.00 Lakhs Fraud Quantification',
      summary:
        'Traced CO-3.2 (3 ghost IDs EMP-9041/42/43: ₹54.00 L over 9 mos), CO-3.4 (reactivated EMP-6118: ₹15.00 L over 6 mos), CO-4.1 (Batch PR-409: ₹12.00 L), and bridge-period Batch PR-512 (₹39.00 L) to total ₹120.00 Lakhs (₹55.50 L Apr–Dec + ₹64.50 L Jan–Mar), breaching ₹100.00 Lakhs Overall Materiality (120%) and the ₹1.00 Cr Section 143(12) statutory fraud threshold.',
      provingExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      standardReference: 'SA 402 ¶17; SA 240; Companies Act, 2013 Sec. 143(12)',
      detectionDecisionIds: ['dec-3', 'dec-4'],
      detectionCalculationIds: ['calc-2', 'calc-3', 'calc-4'],
      detectionSampleIds: ['SMP-03', 'SMP-04'],
    },
    {
      id: 'iss-5',
      title: 'SA 402 ¶21 Prohibition on Referencing Service Auditor & Independent Fraud Reporting',
      summary:
        'Prevented the firm from citing Apex Assurance LLP in an Unmodified Auditor’s Report (prohibited under SA 402 ¶21) and preserved independent Section 143(12) & CARO 2020 Clause 3(xi) fraud-reporting duties despite management’s police complaint.',
      provingExhibitIds: ['EX-01', 'EX-05'],
      standardReference: 'SA 402 ¶20–22; Companies Act, 2013 Sec. 143(12); CARO 2020',
      detectionDecisionIds: ['dec-5'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-1',
      question:
        'Under what exact circumstances may a user auditor rely on a "Bridge Letter" issued by a service organization for a gap between the SOC 1 Type 2 report end date and the user entity’s balance sheet date—and what additional factors govern the length of an acceptable gap under SA 402?',
      standardReference: 'SA 402 ¶16(a) & ¶A33–A34',
      suggestedAnswer:
        'A bridge letter alone is NEVER sufficient audit evidence because it is an uncorroborated management assertion from the service organization. It may only supplement audit procedures when (1) the underlying SOC 1 Type 2 report is unmodified with no relevant exceptions, (2) User Entity CUECs operated effectively through year-end, (3) the uncovered gap is short (typically ≤ 3 months, evaluated based on inherent risk, significance of controls, and whether changes occurred), and (4) the user auditor performs corroborative roll-forward procedures (inquiry, inspecting change logs, testing user-entity reconciliations, or substantive analytics). Where the Type 2 report is already Qualified and CUECs failed (as at Kaveri Spinning), a bridge letter has zero audit value.',
    },
    {
      id: 'fq-2',
      question:
        'Suppose CloudSecure outsourced its database hosting and payroll batch calculation engine to a fourth-party subservice organization ("SubCloud Hosting Ltd.") using the "Carve-Out Method" in its SOC 1 Type 2 report. What additional responsibilities fall on Kaveri Spinning’s user auditor under SA 402?',
      standardReference: 'SA 402 ¶18 & ¶A40',
      suggestedAnswer:
        'Under the Carve-Out Method, the service auditor’s opinion excludes the subservice organization’s controls (unlike the Inclusive Method). Under SA 402 ¶18, the user auditor must apply the full requirements of SA 402 to the subservice organization as well—evaluating the significance of the carved-out services to Kaveri Spinning’s financial statements, obtaining the subservice organization’s own SOC 1 Type 2 report (if planning to rely on controls), or performing alternative direct/substantive audit procedures.',
    },
    {
      id: 'fq-3',
      question:
        'Does a Qualified Opinion in a service organization’s SOC 1 Type 2 report automatically require the user auditor to issue a Modified Opinion on the user entity’s financial statements? Explain with reference to SA 402 ¶20–22.',
      standardReference: 'SA 402 ¶20–22; SA 705 (Revised)',
      suggestedAnswer:
        'No. A qualified SOC 1 Type 2 report means the user auditor cannot rely on the affected service-organization controls (raising Control Risk), NOT that the financial statements are automatically misstated or unauditable. If the user auditor shifts to expanded substantive procedures (e.g., 100% vouching of payroll against HR files and bank statements), obtains sufficient appropriate audit evidence, and management corrects and discloses all identified misstatements (₹120.00 L fraud loss), the user auditor issues an **Unmodified Opinion**—and under SA 402 ¶21, MUST NOT refer to the service auditor in that unmodified report. A modified opinion under SA 705 is required ONLY if misstatements remain uncorrected or sufficient appropriate audit evidence cannot be obtained.',
    },
  ],
};
