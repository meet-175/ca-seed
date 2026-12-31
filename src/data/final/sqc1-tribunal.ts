import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: SQC 1 — The Peer Review Tribunal
 * Case ID: sqc1-tribunal | ClientId: ca-final-sqc1
 * Route: /audit-lab/ca-final-sqc1
 *
 * Designed for 30-40 minutes of realistic CA Final Quality Control & Peer Review work.
 * Mandatory legal accuracy rule: SQC 1 remains in force in India because ICAI deferred
 * SQM 1 and SQM 2 on 31 March 2026 until further notice.
 * All firms, clients, partners, and staff are strictly fictional.
 * Every hour (1,000.0 total across 4 engagements) and date reconciles across exhibits.
 * Uncertain paragraph numbers and statutory limits are marked "VERIFY".
 */
export const SQC1_TRIBUNAL_CASE: FinalCaseDefinition = {
  id: 'sqc1-tribunal',
  clientId: 'ca-final-sqc1',
  caseCode: 'FINAL-B2 · SQC 1 & Peer Review',
  title: 'SQC 1 — The Peer Review Tribunal (Docket PR-2026-408)',
  subtitle:
    'Quality Control File Inspection: EQCR Timing & Objectivity, HR Competency & Partner Supervision, 60-Day Assembly Lock & 7-Year Retention',
  auditType: 'ICAI Peer Review & SQC 1 Quality Control Tribunal Investigation',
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
    clientName: 'Practice Unit: Deshmukh & Associates, Chartered Accountants (Docket PR-2026-408)',
    entityProfile: 'Multi-Partner Audit Firm · Listed Entities & Commercial Bank Statutory Branch Audits',
    roleTitle: 'Lead Peer Reviewer & Tribunal Investigator — ICAI Peer Review Panel',
    reportingPeriod: 'Peer Review Cycle Covering FY 2024–25 & FY 2025–26 Assurance Files',
    applicableStandards: [
      'SQC 1 — Quality Control for Firms that Perform Audits and Reviews of Historical Financial Information, and Other Assurance and Related Services Engagements (STILL IN FORCE: ICAI deferred SQM 1 and SQM 2 on 31 March 2026 until further notice)',
      'SQC 1 Elements: Leadership, Ethical Requirements, Acceptance & Continuance, Human Resources (¶36), Engagement Performance & EQCR (¶60–71), and Documentation / 60-Day Assembly & 7-Year Retention (¶75–82)',
      'SA 220 — Quality Control for an Audit of Financial Statements',
      'SA 230 — Audit Documentation (Final Audit File Assembly & Retention)',
      'ICAI Peer Review Guidelines, 2022',
    ],
    background: [
      'You are serving as Lead Peer Reviewer on the ICAI Peer Review Tribunal (Docket PR-2026-408) examining Practice Unit Deshmukh & Associates, Chartered Accountants. Four sampled assurance files totaling 1,000.0 recorded engagement hours have been selected for comprehensive inspection.',
      'A Preliminary Peer Review Notice raised three formal SQC 1 charges against the Practice Unit: (1) Charge 1 — alleged post-report EQCR sign-off on listed entity Vindhya Chemicals Ltd. (ENG-2026-L01); (2) Charge 2 — alleged incompetent staffing and inadequate Partner supervision on a ₹500.00 Crore commercial bank branch audit (ENG-2026-B02); and (3) Charge 3 — alleged breach of the 60-day file assembly lock on Godavari Precision Castings Ltd. (ENG-2025-M03) and premature destruction of prior working papers before 7 years.',
      'Before issuing Tribunal verdicts, you must never take preliminary allegations or partner defenses at face value. Inspect the complete firm records—engagement file index, detailed timesheets, EQCR sign-off register, HR competency matrix, and DMS archive audit trail—verify every date and hour, address Managing Partner and Quality Control Partner pushback, and draft formal Tribunal findings.',
    ],
    objectives: [
      'Inspect all 8 exhibits (EX-01 through EX-08), confirm the governing quality control standard in force in India following ICAI’s 31 March 2026 announcement, and separate relevant quality-control records from routine office correspondence.',
      'Cross-check all 4 sampled assurance files (1,000.0 total hours) across timesheets, EQCR logs, HR matrices, and DMS system timestamps; quantify exact delays, Partner supervision percentages, assembly days, retention windows, and partner task hours.',
      'Adjudicate each formal charge strictly on documentary evidence, handle two rounds of Partner pushback during Confrontation, and draft formal Tribunal Findings & Remedial Directives.',
    ],
    financialSnapshot: [
      {
        label: 'Sampled Firm Files',
        value: '4 Audits',
        sublabel: '2 Listed · 1 ₹500 Cr Bank · 1 Unlisted Public',
      },
      {
        label: 'Total Timesheet Hours',
        value: '1,000.0 hrs',
        sublabel: 'Reconciled across EX-01 & EX-02',
      },
      {
        label: 'Preliminary Charges',
        value: '3 Charges',
        sublabel: 'EQCR Timing · HR/Supervision · Assembly/Retention',
      },
      {
        label: 'Active ICAI Standard',
        value: 'SQC 1',
        sublabel: 'SQM 1 & SQM 2 deferred on 31 Mar 2026',
      },
    ],
    partnerMemo:
      'Tribunal Chair Note (Engagement Partner Rajeshwari Subramanian, Peer Review Board): Every preliminary notice is subject to documentary proof—verify whether each charge is genuinely proved by system logs and timesheets, and examine ALL four sampled engagement files completely for any quality control issues missed during preliminary screening.',
  },
  exhibits: [
    {
      id: 'ex-01-file-index',
      kind: 'table',
      code: 'EX-01',
      title: 'Sampled Engagement File Index & Historical Archive Reference (Docket PR-2026-408)',
      category: 'File Index',
      date: '02 Jun 2026',
      summary:
        'Master register of the 4 sampled assurance engagements (totaling 1,000.0 billable hours) plus the two historical archive files referenced in Charge 3, showing client category, engagement partner, report dates, and preliminary notice status.',
      isKeyEvidence: true,
      evidenceRationale:
        'Master population table linking all 4 sampled engagements (ENG-2026-L01, ENG-2026-B02, ENG-2025-M03, ENG-2026-L04 = 1,000.0 hrs) and clarifying the exact audit report dates of historical files ENG-2018-M03 (15 Jul 2018) and ENG-2019-M03 (15 Jul 2019).',
      unitNote:
        'Ref: PRB/2026/408/INDEX · Current Review Sample = 4 Active Files (1,000.0 hrs) + 2 Historical Retention Reference Files',
      columns: [
        { key: 'engCode', label: 'File Code', type: 'text', align: 'left' },
        { key: 'clientName', label: 'Auditee / Entity', type: 'text', align: 'left' },
        { key: 'entityType', label: 'Category', type: 'text', align: 'left', filterable: true },
        { key: 'partner', label: 'Eng. Partner', type: 'text', align: 'left', filterable: true },
        { key: 'reportDate', label: 'Report Date', type: 'date', align: 'left' },
        { key: 'totalHrs', label: 'Total Hrs', type: 'number', align: 'right' },
        { key: 'noticeStatus', label: 'Preliminary Notice Ref', type: 'text', align: 'left', filterable: true },
      ],
      rows: [
        {
          engCode: 'ENG-2026-L01',
          clientName: 'Vindhya Chemicals Ltd. (Rev ₹620 Cr)',
          entityType: 'Listed Entity',
          partner: 'Engagement Partner Ravi Deshmukh',
          reportDate: '2026-05-18',
          totalHrs: 320.0,
          noticeStatus: 'Charge 1 (EQCR Timing)',
        },
        {
          engCode: 'ENG-2026-B02',
          clientName: 'Sahyadri Commercial Bank — Pune Main (₹500 Cr Adv.)',
          entityType: 'Bank Branch',
          partner: 'Engagement Partner Ravi Deshmukh',
          reportDate: '2026-04-14',
          totalHrs: 160.0,
          noticeStatus: 'Charge 2 (HR & Supervision)',
        },
        {
          engCode: 'ENG-2025-M03',
          clientName: 'Godavari Precision Castings Ltd. (FY 2024–25)',
          entityType: 'Unlisted Public',
          partner: 'Engagement Partner Meera Joshi',
          reportDate: '2025-06-10',
          totalHrs: 210.0,
          noticeStatus: 'Charge 3 (60-Day Lock)',
        },
        {
          engCode: 'ENG-2026-L04',
          clientName: 'Narmada Pharma Tech Ltd. (Rev ₹480 Cr)',
          entityType: 'Listed Entity',
          partner: 'Engagement Partner Meera Joshi',
          reportDate: '2026-05-22',
          totalHrs: 310.0,
          noticeStatus: 'Not Charged in Notice',
        },
        {
          engCode: 'ENG-2018-M03',
          clientName: 'Godavari Precision Castings Ltd. (FY 2017–18 Archive)',
          entityType: 'Historical Archive',
          partner: 'Engagement Partner Ravi Deshmukh',
          reportDate: '2018-07-15',
          totalHrs: 0,
          noticeStatus: 'Archive Ref (Purged 01 Aug 2025)',
        },
        {
          engCode: 'ENG-2019-M03',
          clientName: 'Godavari Precision Castings Ltd. (FY 2018–19 Archive)',
          entityType: 'Historical Archive',
          partner: 'Engagement Partner Ravi Deshmukh',
          reportDate: '2019-07-15',
          totalHrs: 0,
          noticeStatus: 'Charge 3 Ref (Active Cold Storage)',
        },
      ],
      footnote:
        'Total Sampled Hours (4 Active Files) = 320.0 + 160.0 + 210.0 + 310.0 = 1,000.0 hours. Reconciles exactly with EX-02 Timesheets.',
    },
    {
      id: 'ex-02-timesheets',
      kind: 'table',
      code: 'EX-02',
      title: 'Firm ERP Engagement Timesheets & Task-Code Ledger (1,000.0 Hours Reconciled)',
      category: 'Timesheets',
      date: '02 Jun 2026',
      summary:
        'Complete ERP timesheet extract across all 4 sampled assurance files detailing personnel, role, task codes, work date ranges, and exact hours logged.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves three critical facts: (1) On ENG-2026-L01, EQCR Engagement Partner Anil Gokhale logged 100% of his 12.0 hours between 19–24 May 2026 (0.0 hrs before 18 May report); (2) On ENG-2026-B02, 1st-year article Rohan Patil logged 156.0/160.0 hrs while Partner logged only 0.5 hrs (0.31%) and Manager logged 0.0 hrs; (3) Hidden Twist: On ENG-2026-L04, assigned EQCR partner Engagement Partner Vikramaditya Rao logged 42.0 execution/decision-making hours (EXEC-REV-TAX) prior to logging 6.0 EQCR hours!',
      unitNote:
        'Ref: D&A/ERP/TS-EXPORT-408 · Total = 1,000.0 Hours · Filter by File Code, Role, or Task Code',
      columns: [
        { key: 'engCode', label: 'File Code', type: 'text', align: 'left', filterable: true },
        { key: 'staffName', label: 'Personnel', type: 'text', align: 'left', filterable: true },
        { key: 'role', label: 'Designation', type: 'text', align: 'left', filterable: true },
        { key: 'taskCode', label: 'Task Code', type: 'text', align: 'left', filterable: true },
        { key: 'dateRange', label: 'Logged Dates', type: 'text', align: 'left' },
        { key: 'hours', label: 'Hours', type: 'number', align: 'right' },
        { key: 'workDesc', label: 'Recorded Activity Narrative', type: 'text', align: 'left' },
      ],
      rows: [
        { engCode: 'ENG-2026-L01', staffName: 'Engagement Partner Ravi Deshmukh', role: 'Engagement Partner', taskCode: 'PARTNER-REV', dateRange: '12 Apr – 18 May 2026', hours: 28.0, workDesc: 'Planning, Audit Committee meeting, and audit report signing (18 May 2026).' },
        { engCode: 'ENG-2026-L01', staffName: 'Engagement Partner Priya Sharma', role: 'Audit Manager', taskCode: 'MGR-FIELD', dateRange: '05 Apr – 17 May 2026', hours: 72.0, workDesc: 'Fieldwork supervision, Ind AS disclosure review, and working paper review.' },
        { engCode: 'ENG-2026-L01', staffName: 'Senior & Articles Pool (3)', role: 'Audit Team', taskCode: 'EXEC-AUDIT', dateRange: '02 Apr – 16 May 2026', hours: 208.0, workDesc: 'Substantive testing of revenue, inventory, and IFC controls.' },
        { engCode: 'ENG-2026-L01', staffName: 'Engagement Partner Anil Gokhale', role: 'EQCR Partner', taskCode: 'EQCR-SIGN', dateRange: '19 May – 24 May 2026', hours: 12.0, workDesc: 'First receipt of draft file on 19 May; EQCR checklist & sign-off completed 24 May 2026 (0.0 hrs on/before 18 May).' },
        { engCode: 'ENG-2026-B02', staffName: 'Engagement Partner Ravi Deshmukh', role: 'Engagement Partner', taskCode: 'PARTNER-SIGN', dateRange: '14 Apr 2026', hours: 0.5, workDesc: 'Final print verification and physical signature of LFAR & MOC (30 minutes total).' },
        { engCode: 'ENG-2026-B02', staffName: 'No Qualified Manager Assigned', role: 'Audit Manager', taskCode: 'NONE', dateRange: 'N/A', hours: 0.0, workDesc: 'Zero qualified manager hours allocated or logged on ₹500 Cr branch audit.' },
        { engCode: 'ENG-2026-B02', staffName: 'Rohan Patil', role: '1st-Yr Article', taskCode: 'EXEC-INCHARGE', dateRange: '01 Apr – 13 Apr 2026', hours: 156.0, workDesc: 'Acted as sole Field In-Charge: NPA classification, RBI provisioning, and LFAR drafting.' },
        { engCode: 'ENG-2026-B02', staffName: 'Sneha Nair', role: '1st-Yr Article', taskCode: 'EXEC-ASSIST', dateRange: '03 Apr – 04 Apr 2026', hours: 3.5, workDesc: 'Cash count & voucher photocopy assistance.' },
        { engCode: 'ENG-2025-M03', staffName: 'Engagement Partner Meera Joshi', role: 'Engagement Partner', taskCode: 'PARTNER-REV', dateRange: '10 May – 10 Jun 2025', hours: 22.0, workDesc: 'Risk review, going concern review, and report sign-off (10 Jun 2025).' },
        { engCode: 'ENG-2025-M03', staffName: 'Engagement Partner Priya Sharma', role: 'Audit Manager', taskCode: 'MGR-FIELD', dateRange: '28 Apr – 04 Aug 2025', hours: 58.0, workDesc: 'Supervision, testing review, and final DMS assembly lock on 04 Aug 2025.' },
        { engCode: 'ENG-2025-M03', staffName: 'Articles Pool (2)', role: 'Audit Team', taskCode: 'EXEC-AUDIT', dateRange: '25 Apr – 08 Jun 2025', hours: 130.0, workDesc: 'Inventory observation, receivable confirmations, and vouching.' },
        { engCode: 'ENG-2026-L04', staffName: 'Engagement Partner Meera Joshi', role: 'Engagement Partner', taskCode: 'PARTNER-REV', dateRange: '15 Apr – 22 May 2026', hours: 30.0, workDesc: 'Planning, TCWG discussions, and report signing (22 May 2026).' },
        { engCode: 'ENG-2026-L04', staffName: 'Engagement Partner Suresh Iyer', role: 'Audit Manager', taskCode: 'MGR-FIELD', dateRange: '03 Apr – 21 May 2026', hours: 64.0, workDesc: 'Fieldwork supervision and financial statement review.' },
        { engCode: 'ENG-2026-L04', staffName: 'Senior & Articles Pool (3)', role: 'Audit Team', taskCode: 'EXEC-AUDIT', dateRange: '02 Apr – 17 May 2026', hours: 168.0, workDesc: 'Substantive testing of R&D intangibles, receivables, and payroll.' },
        { engCode: 'ENG-2026-L04', staffName: 'Engagement Partner Vikramaditya Rao', role: 'Partner (Tax/Adv.)', taskCode: 'EXEC-REV-TAX', dateRange: '02 Apr – 08 May 2026', hours: 42.0, workDesc: 'Drafted Deferred Tax working paper schedules, negotiated Ind AS 115 revenue adjustments with Narmada CFO, and made engagement team accounting decisions.' },
        { engCode: 'ENG-2026-L04', staffName: 'Engagement Partner Vikramaditya Rao', role: 'EQCR Partner', taskCode: 'EQCR-SIGN', dateRange: '18 May – 20 May 2026', hours: 6.0, workDesc: 'Performed Engagement Quality Control Review and digital EQCR sign-off on 20 May 2026.' },
      ],
      footnote:
        'Reconciliation: ENG-2026-L01 (320.0) + ENG-2026-B02 (160.0) + ENG-2025-M03 (210.0) + ENG-2026-L04 (310.0) = 1,000.0 hours exact.',
    },
    {
      id: 'ex-03-eqcr-log',
      kind: 'document',
      code: 'EX-03',
      title: 'Engagement Quality Control Review (EQCR) Register & ICAI Standard Status Circular',
      category: 'EQCR Log',
      date: '25 May 2026',
      issuer: 'Quality Control Wing, Deshmukh & Associates & ICAI Technical Reference Extract',
      referenceNo: 'D&A/QC/EQCR-LOG/2025-26',
      summary:
        'Official EQCR sign-off timestamps for both listed-entity audits (ENG-2026-L01 and ENG-2026-L04) plus the 31 March 2026 ICAI regulatory update on SQC 1 vs. SQM 1 & SQM 2.',
      isKeyEvidence: true,
      evidenceRationale:
        'Confirms (1) ICAI deferred SQM 1 and SQM 2 on 31 March 2026 until further notice so SQC 1 remains binding; (2) ENG-2026-L01 EQCR was signed 24 May 2026 (+6 days after 18 May report); and (3) ENG-2026-L04 EQCR was signed by Engagement Partner Vikramaditya Rao on 20 May 2026 (which must be cross-checked against EX-02 timesheets!).',
      sections: [
        {
          heading: '1. Applicable Quality Control Framework — ICAI Announcement (31 March 2026)',
          paragraphs: [
            'Regulatory Update on File: On 31 March 2026, the Institute of Chartered Accountants of India (ICAI) formally deferred the effective date of Standard on Quality Management 1 (SQM 1) and Standard on Quality Management 2 (SQM 2) until further notice.',
            'Consequently, Standard on Quality Control (SQC 1) remains fully in force and legally binding on all Indian CA firms for FY 2024–25 and FY 2025–26 audits (alongside SA 220 and SA 230). All Peer Review evaluations continue strictly under SQC 1.',
          ],
        },
        {
          heading: '2. Listed Entity EQCR Sign-Off Register (FY 2025–26)',
          paragraphs: [
            '• File ENG-2026-L01 — Vindhya Chemicals Ltd. (Listed): Engagement Partner: Engagement Partner Ravi Deshmukh | Assigned EQCR Reviewer: Engagement Partner Anil Gokhale | Auditor’s Report Date: 18 May 2026 | Date File Submitted to EQCR: 19 May 2026 | EQCR Digital Sign-Off Date: 24 May 2026 (+6 calendar days AFTER report date). System Note: Report released to client via email on 18 May 2026 without an automated EQCR hold lock.',
            '• File ENG-2026-L04 — Narmada Pharma Tech Ltd. (Listed): Engagement Partner: Engagement Partner Meera Joshi | Assigned EQCR Reviewer: Engagement Partner Vikramaditya Rao | Auditor’s Report Date: 22 May 2026 | Date File Submitted to EQCR: 18 May 2026 | EQCR Digital Sign-Off Date: 20 May 2026 (2 days BEFORE report date). Checklist Declaration signed by Engagement Partner Vikramaditya Rao: "Reviewed financial statements, key judgments on Deferred Tax and Ind AS 115 revenue, and concur with Unmodified Opinion."',
            '• Note on Non-Listed Files: ENG-2025-M03 (Unlisted Public) and ENG-2026-B02 (Bank Branch) did not require mandatory listed-entity EQCR under firm policy, though ENG-2026-B02 was classified "High Risk" under the Firm’s Banking Sector Competency Policy.',
          ],
        },
      ],
    },
    {
      id: 'ex-04-staffing-matrix',
      kind: 'table',
      code: 'EX-04',
      title: 'Firm Human Resources Competency, Qualification & Engagement Allocation Matrix',
      category: 'HR Staffing Matrix',
      date: '01 Apr 2026',
      summary:
        'Firm-wide personnel qualification register showing designation, banking/NPA audit experience, specialized training, and FY 2025–26 engagement allocations.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves Charge 2: Rohan Patil and Sneha Nair (1st-year articles with 0 prior bank audits and 0 RBI IRAC training) were placed in charge of the ₹500 Cr bank audit (ENG-2026-B02) with no qualified Manager, despite firm policy requiring a qualified Manager + minimum 2 years banking experience; also identifies Engagement Partner Vikramaditya Rao’s Tax/Advisory execution role on ENG-2026-L04.',
      unitNote:
        'Ref: D&A/HR/COMP-MATRIX/2026 · Firm Policy: Bank Audits > ₹100 Cr require Qualified Manager (≥ 2 bank audits) + active Partner supervision',
      columns: [
        { key: 'staffName', label: 'Name', type: 'text', align: 'left' },
        { key: 'designation', label: 'Designation', type: 'text', align: 'left', filterable: true },
        { key: 'qualification', label: 'Qualification / Exam Status', type: 'text', align: 'left' },
        { key: 'bankAudits', label: 'Prior Bank Audits', type: 'number', align: 'right' },
        { key: 'iracTrained', label: 'RBI IRAC / DISA', type: 'text', align: 'left', filterable: true },
        { key: 'assignedFiles', label: 'Assigned Sampled Files', type: 'text', align: 'left' },
      ],
      rows: [
        { staffName: 'Engagement Partner Ravi Deshmukh', designation: 'Managing Partner', qualification: 'FCA (18 yrs PQE)', bankAudits: 24, iracTrained: 'Yes (DISA)', assignedFiles: 'ENG-2026-L01 (EP), ENG-2026-B02 (EP)' },
        { staffName: 'Engagement Partner Meera Joshi', designation: 'Quality Control Partner', qualification: 'FCA (14 yrs PQE)', bankAudits: 15, iracTrained: 'Yes (DISA)', assignedFiles: 'ENG-2025-M03 (EP), ENG-2026-L04 (EP)' },
        { staffName: 'Engagement Partner Anil Gokhale', designation: 'Audit Partner', qualification: 'FCA (12 yrs PQE)', bankAudits: 10, iracTrained: 'Yes', assignedFiles: 'ENG-2026-L01 (EQCR)' },
        { staffName: 'Engagement Partner Vikramaditya Rao', designation: 'Tax & Advisory Partner', qualification: 'FCA (11 yrs PQE)', bankAudits: 2, iracTrained: 'No', assignedFiles: 'ENG-2026-L04 (Tax/Rev Advisory & EQCR)' },
        { staffName: 'Engagement Partner Priya Sharma', designation: 'Audit Manager', qualification: 'ACA (5 yrs PQE)', bankAudits: 6, iracTrained: 'Yes', assignedFiles: 'ENG-2026-L01 (Mgr), ENG-2025-M03 (Mgr)' },
        { staffName: 'Engagement Partner Suresh Iyer', designation: 'Audit Manager', qualification: 'ACA (4 yrs PQE)', bankAudits: 4, iracTrained: 'Yes', assignedFiles: 'ENG-2026-L04 (Mgr)' },
        { staffName: 'Rohan Patil', designation: '1st-Yr Article', qualification: 'CA Inter (AIR 38, 6 mos articleship)', bankAudits: 0, iracTrained: 'No', assignedFiles: 'ENG-2026-B02 (Sole Field In-Charge)' },
        { staffName: 'Sneha Nair', designation: '1st-Yr Article', qualification: 'CA Inter (4 mos articleship)', bankAudits: 0, iracTrained: 'No', assignedFiles: 'ENG-2026-B02 (Assistant)' },
      ],
      footnote:
        'Note: Both qualified Audit Managers (Engagement Partner Priya Sharma and Engagement Partner Suresh Iyer) had prior bank audit experience and RBI IRAC training, yet neither was assigned to ENG-2026-B02.',
    },
    {
      id: 'ex-05-archive-trail',
      kind: 'table',
      code: 'EX-05',
      title: 'Document Management System (DMS) Archive Lock & Retention Audit Trail',
      category: 'Archive Audit Trail',
      date: '02 Jun 2026',
      summary:
        'Immutable server-generated DMS event log covering file assembly lock dates, automated cloud backups, and retention purges for Godavari Precision Castings Ltd. files.',
      isKeyEvidence: true,
      evidenceRationale:
        'Disproves Charge 3 completely when cross-checked with EX-01: (1) ENG-2025-M03 (report dated 10 Jun 2025) was hard-locked on 04 Aug 2025 (Day 55 — within 60 days), while 25 Aug 2025 was a zero-edit automated backup checksum; (2) the file purged on 01 Aug 2025 was ENG-2018-M03 (report dated 15 Jul 2018 = 7 years + 17 days), whereas ENG-2019-M03 (15 Jul 2019) remains intact in cold storage.',
      unitNote:
        'Ref: DMS-SERVER/AUDIT-LOG/M03 · Cryptographic SHA-256 Event Trail · Read timestamps carefully against EX-01 report dates',
      columns: [
        { key: 'eventId', label: 'Event #', type: 'text', align: 'left' },
        { key: 'timestamp', label: 'Event Date', type: 'date', align: 'left' },
        { key: 'fileCode', label: 'File Code', type: 'text', align: 'left', filterable: true },
        { key: 'action', label: 'System Action', type: 'text', align: 'left', filterable: true },
        { key: 'actor', label: 'User / Daemon', type: 'text', align: 'left' },
        { key: 'filesEdited', label: 'WPs Edited', type: 'number', align: 'right' },
        { key: 'details', label: 'Immutable Server Log Details', type: 'text', align: 'left' },
      ],
      rows: [
        {
          eventId: 'EVT-901',
          timestamp: '2025-06-10',
          fileCode: 'ENG-2025-M03',
          action: 'REPORT_ISSUED',
          actor: 'Engagement Partner Meera Joshi',
          filesEdited: 0,
          details: 'Signed FY 2024–25 Auditor’s Report uploaded (Report Date: 10 Jun 2025). 60-day assembly clock starts (Deadline: 09 Aug 2025).',
        },
        {
          eventId: 'EVT-902',
          timestamp: '2025-08-04',
          fileCode: 'ENG-2025-M03',
          action: 'LOCKED_FINAL',
          actor: 'Engagement Partner Priya Sharma',
          filesEdited: 0,
          details: 'Final audit file assembled & hard-locked (Day 55 from report date). Write-lock enabled; SHA-256 hash = 9F4A...C12E.',
        },
        {
          eventId: 'EVT-903',
          timestamp: '2025-08-25',
          fileCode: 'ENG-2025-M03',
          action: 'BACKUP_MIGRATE',
          actor: 'SYS-BACKUP-DAEMON',
          filesEdited: 0,
          details: 'Automated READ-ONLY cold-storage replication & hash verification (Day 76). Working papers added/deleted/modified = 0; SHA-256 hash UNCHANGED (9F4A...C12E).',
        },
        {
          eventId: 'EVT-904',
          timestamp: '2025-08-01',
          fileCode: 'ENG-2018-M03',
          action: 'RETENTION_PURGE',
          actor: 'SYS-RETENTION-BOT',
          filesEdited: 0,
          details: 'Scheduled archival purge of FY 2017–18 file ENG-2018-M03 (Auditor’s Report Date: 15 Jul 2018; Retention Elapsed: 7 years, 17 days > 7-year minimum).',
        },
        {
          eventId: 'EVT-905',
          timestamp: '2026-06-01',
          fileCode: 'ENG-2019-M03',
          action: 'INTEGRITY_CHECK',
          actor: 'SYS-BACKUP-DAEMON',
          filesEdited: 0,
          details: 'FY 2018–19 file ENG-2019-M03 (Auditor’s Report Date: 15 Jul 2019) confirmed 100% INTACT in active cold storage; earliest purge lock date = 16 Jul 2026.',
        },
      ],
      footnote:
        'Forensic Verification: Every working paper hash on ENG-2025-M03 remained identical between 04 Aug 2025 (EVT-902) and 25 Aug 2025 (EVT-903).',
    },
    {
      id: 'ex-06-notice-email',
      kind: 'email',
      code: 'EX-06',
      title: 'Preliminary Peer Review Notice & Managing Partner’s Initial Written Response',
      category: 'Tribunal Docket',
      date: '03 Jun 2026',
      subject: 'Docket PR-2026-408 — Preliminary SQC 1 Observations & Practice Unit Reply',
      summary:
        'Formal email exchange containing the Peer Review Board’s three preliminary charges and Managing Partner Engagement Partner Ravi Deshmukh’s initial objections regarding SQM 1/2 applicability and the charges.',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures all 3 formal charges in the Preliminary Notice and exposes Managing Partner Engagement Partner Ravi Deshmukh’s mistaken legal claim that SQC 1 was superseded by SQM 1/SQM 2 on 1 April 2026.',
      thread: [
        {
          id: 'msg-prb',
          from: 'Peer Review Board Secretariat <prb.docket@icai-sim.org>',
          to: 'Engagement Partner Ravi Deshmukh <ravi@deshmukhca.in>',
          cc: 'Lead Peer Reviewer <reviewer@prb-panel.org>',
          timestamp: '02 Jun 2026, 09:30 IST',
          body: [
            'Dear Sir,',
            'Preliminary screening under Docket PR-2026-408 has flagged three potential SQC 1 non-compliances for Tribunal investigation:',
            '• Charge 1 (EQCR Timing): Unmodified listed-entity report on Vindhya Chemicals Ltd. (ENG-2026-L01) dated 18 May 2026, whereas EQCR sign-off occurred on 24 May 2026.',
            '• Charge 2 (HR & Supervision): First-year article assistant with zero banking experience assigned as In-Charge of ₹500 Cr Sahyadri Commercial Bank branch audit (ENG-2026-B02) with minimal Partner oversight.',
            '• Charge 3 (Assembly & Retention): DMS log on ENG-2025-M03 shows a 25 August 2025 timestamp (76 days after 10 June 2025 report date), and a Godavari Precision Castings prior-year audit file (allegedly FY 2018–19 dated 15 July 2019) was purged on 01 August 2025 prior to 7 years.',
            'All four sampled files (including ENG-2026-L04) have been transmitted to the Lead Peer Reviewer for full verification.',
          ],
        },
        {
          id: 'msg-ravi',
          from: 'Engagement Partner Ravi Deshmukh <ravi@deshmukhca.in>',
          to: 'Peer Review Board Secretariat <prb.docket@icai-sim.org>',
          cc: 'Engagement Partner Meera Joshi <meera@deshmukhca.in>; Lead Peer Reviewer <reviewer@prb-panel.org>',
          timestamp: '03 Jun 2026, 14:15 IST',
          body: [
            'Dear Panel,',
            'At the outset, we submit that SQC 1 ceased to apply from 1 April 2026 because SQM 1 and SQM 2 automatically replaced it—so SQC 1 charges on May 2026 files are legally invalid.',
            'Even on merits: (1) On ENG-2026-L01, the 6-day delay did not alter our unmodified opinion; (2) On ENG-2026-B02, Rohan Patil secured All-India Rank 38 in CA Inter and completed the working papers cleanly; and (3) On Charge 3, we ask the Tribunal to check the actual DMS server log (EX-05), which shows our team complied fully.',
          ],
        },
      ],
    },
    {
      id: 'ex-07-cricket-email',
      kind: 'email',
      code: 'EX-07',
      title: 'Internal Office Email: Annual Inter-Firm Cricket Tournament & Diwali Vouchers',
      category: 'Office Admin',
      date: '19 Nov 2025',
      subject: 'Winner Trophy — Pune CA Firms Cricket League & Festive Gift Distribution',
      summary:
        'Routine HR recreational circular announcing the firm cricket team’s tournament win and distribution of festive gift vouchers to staff.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: internal staff recreation email with zero connection to SQC 1 quality control, EQCR, HR competency, or audit file retention.',
      thread: [
        {
          id: 'msg-cricket',
          from: 'Office Coordinator <admin@deshmukhca.in>',
          to: 'All Staff <team@deshmukhca.in>',
          timestamp: '19 Nov 2025, 17:45 IST',
          body: [
            'Congratulations to our articleship squad on winning the Pune Inter-Firm Cricket Cup! Please collect your Diwali sweet boxes and e-gift vouchers from reception by Friday 6 PM.',
          ],
        },
      ],
    },
    {
      id: 'ex-08-lease-amc',
      kind: 'document',
      code: 'EX-08',
      title: 'Pune Office Lease Extension & Fiber Broadband Maintenance Agreement',
      category: 'Facilities AMC',
      date: '05 Jan 2026',
      issuer: 'Deccan Commercial Spaces & SwiftNet Telecom Pvt. Ltd.',
      referenceNo: 'DCS/LEASE-EXT/2026/114',
      summary:
        'Routine 3-year office premises lease extension and dual-ISP broadband maintenance contract for Deshmukh & Associates’ Pune office.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: routine office lease and internet service agreement having no bearing on engagement quality control or any Tribunal charge.',
      sections: [
        {
          heading: 'Agreement Summary',
          paragraphs: [
            'Lease for 4th Floor, Shivajinagar Commercial Complex extended through 31 December 2028 at ₹2.40 Lakhs/month. Fiber broadband uptime SLA maintained at 99.5%.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-eqcr-delay',
      stage: 'risk-materiality',
      title: 'Charge 1 — Post-Report EQCR Sign-Off Delay on ENG-2026-L01',
      prompt:
        'From EX-01 and EX-03, calculate the number of calendar days AFTER the Auditor’s Report Date (18 May 2026) that Engagement Partner Anil Gokhale completed EQCR sign-off on Vindhya Chemicals Ltd. (ENG-2026-L01).',
      formatHint: 'Enter whole number of calendar days (e.g., 6)',
      unitLabel: 'days',
      suffix: 'days',
      expectedValue: 6,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['ex-01-file-index', 'ex-02-timesheets', 'ex-03-eqcr-log'],
      solutionSteps:
        'Audit Report Date = 18 May 2026; EQCR Sign-Off Date = 24 May 2026 → 24 − 18 = 6 days late (with 0.0 EQCR hours logged on or before 18 May 2026 in EX-02).',
    },
    {
      id: 'calc-partner-share',
      stage: 'testing',
      title: 'Charge 2 — Engagement Partner Supervision Percentage on ENG-2026-B02',
      prompt:
        'From EX-02 (Timesheets), compute Engagement Partner Ravi Deshmukh’s Engagement Partner hours (0.5 hrs) as a percentage of total recorded hours (160.0 hrs) on the ₹500 Cr Sahyadri Commercial Bank branch audit (ENG-2026-B02).',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 0.31)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 0.31,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['ex-02-timesheets', 'ex-04-staffing-matrix'],
      solutionSteps:
        'Partner Hours (0.50 hrs) ÷ Total Engagement Hours (0.5 + 0.0 + 156.0 + 3.5 = 160.0 hrs) × 100 = 0.3125% → 0.31% (with 0.0 Manager hours and 97.50% performed by a 1st-year article with 0 prior bank audits).',
    },
    {
      id: 'calc-assembly-days',
      stage: 'testing',
      title: 'Charge 3 (Leg A) — Actual Days to Final DMS Assembly Lock on ENG-2025-M03',
      prompt:
        'Cross-check EX-01 (Report Date: 10 June 2025) and EX-05 (DMS Audit Trail) to calculate the actual number of calendar days elapsed until the final audit file was hard-locked (LOCKED_FINAL) on ENG-2025-M03.',
      formatHint: 'Enter exact calendar days from 10 June 2025 to the LOCKED_FINAL event date',
      unitLabel: 'days',
      suffix: 'days',
      expectedValue: 55,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['ex-01-file-index', 'ex-05-archive-trail'],
      solutionSteps:
        'Report Date = 10 June 2025; actual LOCKED_FINAL date in EX-05 (EVT-902) = 04 August 2025. Days = 20 remaining days in June + 31 days in July + 4 days in August = 55 days (strictly within the 60-day SQC 1 / SA 230 limit; EVT-903 on 25 Aug was a zero-edit automated backup).',
    },
    {
      id: 'calc-retention-excess',
      stage: 'testing',
      title: 'Charge 3 (Leg B) — Retention Days Relative to 7-Year Minimum on Purged Archive File',
      prompt:
        'Cross-check EX-01 and EX-05 to verify the exact file code and auditor’s report date of the archive file purged on 01 August 2025. Compute the calendar-day variance against the 7-year minimum retention anniversary (enter positive days if retained beyond 7 full years, or negative days if purged prematurely).',
      formatHint: 'Enter signed whole days relative to the 7-year anniversary (positive if ≥ 7 years, negative if short)',
      unitLabel: 'days',
      suffix: 'days',
      expectedValue: 17,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['ex-01-file-index', 'ex-05-archive-trail'],
      solutionSteps:
        'Purged file was ENG-2018-M03 (FY 2017–18, Report Date 15 July 2018 — NOT FY 2018–19). 7-year minimum retention date = 15 July 2025. Purged on 01 August 2025 → 16 remaining days in July (16..31) + 1 day in August = 17 days BEYOND 7 full years (fully compliant!).',
    },
    {
      id: 'calc-l04-exec-hours',
      stage: 'testing',
      title: 'ENG-2026-L04 — Non-EQCR Execution Hours Logged by Assigned EQCR Partner',
      prompt:
        'Cross-check EX-02 (Timesheets) against EX-03 (EQCR Register) for listed engagement ENG-2026-L04 (Narmada Pharma Tech Ltd.). Enter the total non-EQCR execution/advisory hours (if any) logged by the assigned EQCR reviewer on ENG-2026-L04 (enter 0 if none).',
      formatHint: 'Enter hours up to 1 decimal place (enter 0 if none)',
      unitLabel: 'hours',
      suffix: 'hrs',
      expectedValue: 42.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-02-timesheets', 'ex-03-eqcr-log', 'ex-04-staffing-matrix'],
      solutionSteps:
        'EX-03 names Engagement Partner Vikramaditya Rao as EQCR Reviewer on ENG-2026-L04 (signing 20 May 2026, 6.0 hrs). Cross-checking EX-02 reveals Engagement Partner Vikramaditya Rao logged 42.0 hours under task code EXEC-REV-TAX (02 Apr – 08 May 2026) drafting Deferred Tax schedules, negotiating Ind AS 115 adjustments, and making engagement team accounting decisions on the exact same audit — a severe SQC 1 EQCR objectivity / self-review breach!',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select assurance files and firm records below to inspect underlying quality-control evidence across all 3 formal charges and the remaining sampled engagement file.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'smp-l01-eqcr',
        referenceCode: 'ENG-2026-L01',
        area: 'Charge 1 — EQCR Timing (Listed)',
        description: 'Vindhya Chemicals Ltd. — Report Date vs. EQCR Sign-Off & Timesheets',
        recordedAmountLabel: '320.0 hrs',
        vouchingResult:
          'Report dated and released 18 May 2026 (EX-01 / EX-03). File first sent to EQCR Engagement Partner Anil Gokhale on 19 May 2026; all 12.0 EQCR hours logged 19–24 May 2026 (EX-02); digital EQCR sign-off dated 24 May 2026 (+6 days late; 0.0 hrs pre-report).',
        linkedExhibitId: 'ex-03-eqcr-log',
        hasException: true,
      },
      {
        id: 'smp-b02-hr',
        referenceCode: 'ENG-2026-B02',
        area: 'Charge 2 — HR Competence & Supervision',
        description: 'Sahyadri Commercial Bank (₹500 Cr Branch) — Staffing Matrix & Timesheets',
        recordedAmountLabel: '160.0 hrs',
        vouchingResult:
          'EX-04 shows Field In-Charge Rohan Patil (156.0 hrs) and assistant Sneha Nair (3.5 hrs) are 1st-year articles with 0 prior bank audits and 0 RBI IRAC training. Qualified Manager hours = 0.0 hrs (despite 2 experienced managers on payroll). Partner Engagement Partner Ravi Deshmukh logged 0.5 hrs (0.31%) solely on signing day (14 Apr 2026).',
        linkedExhibitId: 'ex-04-staffing-matrix',
        hasException: true,
      },
      {
        id: 'smp-m03-lock',
        referenceCode: 'ENG-2025-M03',
        area: 'Charge 3 (Leg A) — 60-Day File Assembly Lock',
        description: 'Godavari Precision Castings Ltd. (FY 24–25) — DMS Lock Event Trail',
        recordedAmountLabel: '210.0 hrs',
        vouchingResult:
          'EX-05 EVT-901/902 proves Report Date = 10 Jun 2025 and final LOCKED_FINAL hard-lock occurred on 04 Aug 2025 (Day 55 — 5 days BEFORE the 60-day deadline of 09 Aug 2025). EVT-903 on 25 Aug 2025 was an automated READ-ONLY backup migration with 0 edits and unchanged SHA-256 hash (9F4A...C12E).',
        linkedExhibitId: 'ex-05-archive-trail',
        hasException: false,
      },
      {
        id: 'smp-m03-retain',
        referenceCode: 'ENG-2018 / 2019-M03',
        area: 'Charge 3 (Leg B) — 7-Year Document Retention',
        description: 'Historical Godavari Precision Castings Archive Purge & Integrity Check',
        recordedAmountLabel: 'Archive Log',
        vouchingResult:
          'EX-05 EVT-904 confirms the file purged on 01 Aug 2025 was ENG-2018-M03 (FY 2017–18, Report Date 15 Jul 2018 → retained 7 years and 17 days, exceeding the 7-year minimum). EVT-905 confirms ENG-2019-M03 (FY 2018–19, Report Date 15 Jul 2019) remains 100% intact in cold storage through 16 Jul 2026.',
        linkedExhibitId: 'ex-05-archive-trail',
        hasException: false,
      },
      {
        id: 'smp-l04-eqcr',
        referenceCode: 'ENG-2026-L04',
        area: 'Sampled File Inspection — Narmada Pharma Tech (Listed)',
        description: 'Cross-Check of EQCR Register (EX-03) vs. Detailed Timesheets (EX-02)',
        recordedAmountLabel: '310.0 hrs',
        vouchingResult:
          'EX-03 shows EQCR Engagement Partner Vikramaditya Rao signed off on 20 May 2026 (2 days before the 22 May report). However, EX-02 reveals Engagement Partner Vikramaditya Rao logged 42.0 hours (02 Apr – 08 May 2026, task EXEC-REV-TAX) drafting Deferred Tax working papers, negotiating Ind AS 115 revenue adjustments with the client CFO, and making engagement team accounting decisions before performing the 6.0-hour EQCR on the exact same audit.',
        linkedExhibitId: 'ex-02-timesheets',
        hasException: true,
      },
      {
        id: 'smp-admin-files',
        referenceCode: 'EX-07 / EX-08',
        area: 'Routine Office Admin Records',
        description: 'Cricket Tournament Email & Pune Office Lease / Broadband AMC',
        recordedAmountLabel: 'Admin',
        vouchingResult:
          'Routine staff recreational correspondence and commercial premises/broadband contract. Zero relevance to SQC 1 quality control or engagement performance.',
        linkedExhibitId: 'ex-08-lease-amc',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'find-charge1-2',
        title: 'Finding 1 — Charges 1 & 2 (ENG-2026-L01 EQCR Timing & ENG-2026-B02 HR/Supervision)',
        prompt:
          'Document Condition, Criteria (SQC 1 / SA 220), and Effect for Charge 1 and Charge 2 based on EX-01 through EX-04.',
        conditionPlaceholder: 'State exact report vs. EQCR dates/hours on L01 and staffing/partner-hour breakdown on B02...',
        criteriaPlaceholder: 'Cite SQC 1 (active standard — SQM 1/2 deferred 31 Mar 2026), EQCR pre-report rule, and HR competence/supervision norms...',
        effectPlaceholder: 'Explain breakdown in quality control effectiveness and Tribunal verdict on Charges 1 & 2...',
        modelCondition:
          '(1) On listed entity ENG-2026-L01, the unmodified audit report was dated and released on 18 May 2026 while EQCR Engagement Partner Anil Gokhale received the file on 19 May, logged all 12.0 hours between 19–24 May, and signed off on 24 May 2026 (+6 days late). (2) On ₹500 Cr bank audit ENG-2026-B02, 1st-year article Rohan Patil (0 prior bank audits, 0 RBI IRAC training) logged 156.0/160.0 hrs as Field In-Charge with 0.0 Manager hours and only 0.5 Partner hours (0.31%) on signing day.',
        modelCriteria:
          'SQC 1 remains in force in India (ICAI deferred SQM 1 & SQM 2 on 31 March 2026 until further notice). SQC 1 (¶68) & SA 220 strictly prohibit dating a listed-entity auditor’s report until EQCR is completed. SQC 1 (¶36) & SA 220 require assigning teams with appropriate competence/capabilities and providing structured direction, supervision, and review commensurate with high-risk ₹500 Cr bank audits.',
        modelEffect:
          'Both Charge 1 and Charge 2 are PROVED: post-facto EQCR destroys pre-release quality assurance, and unmonitored delegation of a ₹500 Cr bank audit to an untrained 1st-year article creates extreme audit failure risk.',
      },
      {
        id: 'find-charge3',
        title: 'Finding 2 — Charge 3 Verification (ENG-2025-M03 Assembly Lock & Historical Retention)',
        prompt:
          'Record Condition, Criteria, and Effect for Charge 3 after cross-checking EX-01 and EX-05 (DMS Archive Audit Trail).',
        conditionPlaceholder: 'State exact EVT-902 lock date/day count, EVT-903 backup details, and EVT-904/905 retention dates...',
        criteriaPlaceholder: 'Cite SQC 1 (¶75–82) & SA 230 60-day assembly window and 7-year minimum retention rule...',
        effectPlaceholder: 'State whether Charge 3 is proved or dismissed based on the server audit trail...',
        modelCondition:
          'EX-05 proves ENG-2025-M03 (Report Date 10 Jun 2025) was hard-locked on 04 Aug 2025 (Day 55, EVT-902); the 25 Aug 2025 timestamp (EVT-903) was a read-only automated cloud backup with 0 edits and unchanged SHA-256 hash. Further, the file purged on 01 Aug 2025 (EVT-904) was FY 2017–18 file ENG-2018-M03 (Report Date 15 Jul 2018 → 7 years, 17 days), while FY 2018–19 file ENG-2019-M03 remains 100% intact (EVT-905).',
        modelCriteria:
          'SQC 1 (¶75–82) and SA 230 require completing final audit file assembly ordinarily within not more than 60 days after the auditor’s report date and retaining engagement documentation for no shorter than 7 years from the date of the auditor’s report.',
        modelEffect:
          'Charge 3 is NOT PROVED and must be DISMISSED: the Practice Unit complied fully with both the 60-day assembly lock (Day 55) and the 7-year minimum retention period (7 years + 17 days).',
      },
      {
        id: 'find-l04-review',
        title: 'Finding 3 — Inspection of Additional Sampled File (ENG-2026-L04)',
        prompt:
          'Document Condition, Criteria, and Effect for any quality control issue uncovered (or compliance confirmed) when cross-checking EX-02, EX-03, and EX-04 on ENG-2026-L04.',
        conditionPlaceholder: 'Compare Engagement Partner Vikramaditya Rao’s roles and hours across EX-02, EX-03, and EX-04...',
        criteriaPlaceholder: 'Cite SQC 1 EQCR objectivity & self-review restrictions (¶69–71) and SA 220...',
        effectPlaceholder: 'State impact on EQCR validity for listed entity ENG-2026-L04 and required Tribunal action...',
        modelCondition:
          'On listed entity ENG-2026-L04 (Narmada Pharma Tech Ltd., report dated 22 May 2026), Engagement Partner Vikramaditya Rao signed off as EQCR Reviewer on 20 May 2026 (6.0 hrs, EX-03). However, EX-02 proves he previously logged 42.0 hours (02 Apr – 08 May 2026, EXEC-REV-TAX) drafting Deferred Tax working papers, negotiating Ind AS 115 revenue adjustments with the CFO, and making engagement team accounting decisions on the exact same engagement.',
        modelCriteria:
          'SQC 1 (¶69–71) & SA 220 strictly require maintaining the EQCR reviewer’s objectivity: an EQCR reviewer SHALL NOT participate in the performance of the engagement or make decisions for the engagement team, as reviewing one’s own work creates an insurmountable self-review threat.',
        modelEffect:
          'Uncharged SQC 1 Violation PROVED: the EQCR on listed entity ENG-2026-L04 was invalid due to self-review impairment, requiring formal expansion of the Peer Review Tribunal findings (with right of reply) and an independent EQCR assignment barrier.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-framework-sqc1',
      stage: 'risk-materiality',
      title: 'Preliminary Legal Objection — Applicable Quality Control Standard in Force (SQC 1 vs. SQM 1/2)',
      context:
        'In EX-06, Managing Partner Engagement Partner Ravi Deshmukh objects that all SQC 1 charges on May 2026 audit files are legally invalid because SQM 1 and SQM 2 allegedly superseded SQC 1 on 1 April 2026. Review EX-03 before ruling on this threshold objection.',
      prompt:
        'How must the Peer Review Tribunal rule on the governing quality control standard?',
      options: [
        {
          id: 'opt-sqc1-in-force',
          text: 'Overrule objection: SQC 1 remains in force in India—ICAI deferred SQM 1/2 on 31 Mar 2026 until further notice. Evaluate FY 24–25 & FY 25–26 strictly under SQC 1 (with SA 220 & SA 230).',
        },
        {
          id: 'opt-sqm-replaced',
          text: 'Uphold the objection in part: SQC 1 governs only the FY 2024–25 file (ENG-2025-M03), whereas all May 2026 listed-entity and bank audits (ENG-2026-L01, B02, L04) are governed exclusively by SQM 1 and SQM 2 effective 1 April 2026.',
        },
        {
          id: 'opt-voluntary-transition',
          text: 'Grant Deshmukh & Associates a two-year Peer Review amnesty because ICAI’s 31 March 2026 deferral of SQM 1 and SQM 2 suspended mandatory enforcement of both SQC 1 and SQM 1 until revised dates are notified.',
        },
        {
          id: 'opt-sa220-only',
          text: 'Dismiss firm-level SQC 1 citations and restrict the Tribunal strictly to engagement-level SA 220 compliance, since Peer Review Boards evaluate individual engagement partners rather than firm-wide quality control systems.',
        },
      ],
      correctOptionId: 'opt-sqc1-in-force',
      relevantExhibitIds: ['ex-03-eqcr-log', 'ex-06-notice-email'],
      weight: 1,
      debriefExplanation:
        'Mandatory regulatory accuracy point: On 31 March 2026, ICAI deferred the applicability of SQM 1 and SQM 2 until further notice. Therefore, SQC 1 has NOT been superseded and remains completely binding on all Indian CA firms.',
      standardReference: 'SQC 1 (Still in Force) · ICAI Deferral Announcement on SQM 1 & SQM 2 (31 March 2026)',
    },
    {
      id: 'dec-verdict-charges-1-2-3',
      stage: 'testing',
      title: 'Evidence-Based Tribunal Verdicts on Formal Charges 1, 2, and 3',
      context:
        'Having reconciled EX-01 (File Index), EX-02 (Timesheets), EX-03 (EQCR Log), EX-04 (HR Matrix), and EX-05 (DMS Archive Audit Trail), you must issue your formal verdict on each of the three charges in the Preliminary Notice.',
      prompt:
        'Which combination of verdicts accurately reflects the documentary evidence across EX-01 through EX-05?',
      options: [
        {
          id: 'opt-c1-c2-proved-c3-dismissed',
          text: 'Ch. 1 PROVED (L01 EQCR 6d late, 0 pre-report hrs); Ch. 2 PROVED (B02 ₹500 Cr bank: 97.5% 1st-yr article, 0 Mgr, 0.5 Partner hrs); Ch. 3 DISMISSED (M03 locked Day 55; 25 Aug backup; purged FY17–18 held >7 yrs).',
        },
        {
          id: 'opt-all-three-proved',
          text: 'All three charges PROVED: ENG-2026-L01 missed EQCR by 6 days, ENG-2026-B02 lacked qualified banking supervision, and ENG-2025-M03 violated both the 60-day assembly lock (25 Aug = Day 76) and the 7-year retention period (01 Aug 2025 purge).',
        },
        {
          id: 'opt-c2-only-proved',
          text: 'Only Charge 2 PROVED: Charge 1 should be dismissed because EQCR was completed within 7 days without changing the opinion, and Charge 3 is dismissed based on the DMS server lock log on 04 August 2025.',
        },
        {
          id: 'opt-c1-c3-proved-c2-dismissed',
          text: 'Charges 1 and 3 PROVED, while Charge 2 is NOT PROVED because Managing Partner Engagement Partner Ravi Deshmukh held 24 prior bank audits and DISA qualification and personally signed off on the final LFAR on 14 April 2026.',
        },
      ],
      correctOptionId: 'opt-c1-c2-proved-c3-dismissed',
      relevantExhibitIds: [
        'ex-01-file-index',
        'ex-02-timesheets',
        'ex-03-eqcr-log',
        'ex-04-staffing-matrix',
        'ex-05-archive-trail',
      ],
      weight: 1,
      debriefExplanation:
        'Hidden Twist Part A solved: Charges 1 and 2 are conclusively proved by EX-02, EX-03, and EX-04. However, Charge 3 is NOT PROVED—cross-checking EX-01 and EX-05 proves EVT-902 locked ENG-2025-M03 on Day 55 (04 Aug 2025), EVT-903 (25 Aug) was a read-only backup with unchanged SHA-256 hash, and EVT-904 purged FY 2017–18 file ENG-2018-M03 after 7 years + 17 days while FY 2018–19 remains intact.',
      standardReference: 'SQC 1 (¶36, ¶68, ¶75–82) · SA 220 · SA 230',
    },
    {
      id: 'dec-uncharged-l04',
      stage: 'testing',
      title: 'Quality Control Determination on Sampled File ENG-2026-L04 (Narmada Pharma Tech Ltd.)',
      context:
        'ENG-2026-L04 (Narmada Pharma Tech Ltd., a listed entity) was NOT cited in the Preliminary Peer Review Notice. Evaluate EX-02 (Timesheets), EX-03 (EQCR Register), and EX-04 (HR Matrix) for this engagement.',
      prompt:
        'What is the Tribunal’s correct quality-control conclusion on ENG-2026-L04?',
      options: [
        {
          id: 'opt-l04-objectivity-breach',
          text: 'Record uncharged SQC 1 breach: though EQCR was signed 2d before 22 May report, EX-02 shows CA Rao logged 42.0 execution hrs (EXEC-REV-TAX) drafting Deferred Tax schedules & team decisions—self-review threat.',
        },
        {
          id: 'opt-l04-clean-early-sign',
          text: 'Close ENG-2026-L04 with a clean compliance remark because Engagement Partner Vikramaditya Rao is an experienced FCA Partner who completed and signed the EQCR checklist on 20 May 2026—two full days prior to the 22 May 2026 auditor’s report date.',
        },
        {
          id: 'opt-l04-consultation-ok',
          text: 'Clear ENG-2026-L04 as compliant because SQC 1 encourages consultation with the EQCR reviewer during an audit, and logging 42.0 hours on Deferred Tax and Ind AS 115 merely reflects proactive early EQCR involvement.',
        },
        {
          id: 'opt-l04-ignore-out-of-scope',
          text: 'Exclude the ENG-2026-L04 timesheet discrepancy from the Tribunal report entirely because a Peer Reviewer is legally barred from raising any quality control deficiency that was not listed in the initial Preliminary Peer Review Notice.',
        },
      ],
      correctOptionId: 'opt-l04-objectivity-breach',
      relevantExhibitIds: ['ex-02-timesheets', 'ex-03-eqcr-log', 'ex-04-staffing-matrix'],
      weight: 1,
      debriefExplanation:
        'Hidden Twist Part B solved: Cross-checking EX-03 (naming Engagement Partner Vikramaditya Rao as EQCR on ENG-2026-L04) against EX-02 (42.0 hours under EXEC-REV-TAX drafting working papers, negotiating with the CFO, and making engagement team decisions) exposes a textbook SQC 1 (¶69–71) objectivity & self-review breach. Permitted consultation never allows the EQCR reviewer to participate in engagement execution or make team decisions!',
      standardReference: 'SQC 1 (EQCR Eligibility & Objectivity — ¶69–71) · SA 220',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Managing Partner Pushback on Charges 1 & 2',
      context:
        'At the Tribunal hearing, Managing Partner Engagement Partner Ravi Deshmukh challenges the materiality and severity of Charges 1 and 2.',
      dialogue: [
        {
          speaker: 'Engagement Partner Ravi Deshmukh',
          role: 'Managing Partner, Deshmukh & Associates',
          statement:
            'Look at the practical reality: on Vindhya Chemicals (ENG-2026-L01), Engagement Partner Anil Gokhale reviewed every key working paper by 24 May and confirmed our unmodified opinion was 100% right—zero investors were misled by a 6-day administrative lag during peak May filings. And on Sahyadri Commercial Bank (ENG-2026-B02), Rohan Patil is All-India Rank 38 in CA Inter; he followed our checklist flawlessly and I personally verified the signed LFAR on 14 April. Treating these as severe SQC 1 non-compliances ignores outcomes.',
        },
      ],
      prompt:
        'How should the Tribunal respond to Engagement Partner Ravi Deshmukh’s outcome-based defenses?',
      options: [
        {
          id: 'opt-uphold-c1-c2-firmly',
          text: 'Uphold Ch. 1 & 2: SQC 1 (¶68) bars dating listed reports before EQCR (0 pre-report hrs), and ¶36 mandates real banking competence & Mgr/Partner review—not 97.5% 1st-yr article + 0.5h sign-off.',
        },
        {
          id: 'opt-downgrade-c1-only',
          text: 'Downgrade Charge 1 to a minor administrative remark because Engagement Partner Anil Gokhale’s 24 May review corroborated the unmodified opinion with zero restatement, while upholding Charge 2 on the ₹500 Cr bank branch audit.',
        },
        {
          id: 'opt-downgrade-c2-only',
          text: 'Uphold Charge 1 strictly because EQCR timing is a bright-line rule, but downgrade Charge 2 to an advisory note because Rohan Patil’s All-India Rank 38 and Engagement Partner Ravi’s 18-year DISA credentials compensate for the missing Audit Manager.',
        },
        {
          id: 'opt-issue-clean-both',
          text: 'Accept that zero financial misstatements occurred in either audited client and issue a clean Peer Review Certificate conditioned solely on a written undertaking from Engagement Partner Ravi Deshmukh to tighten busy-season scheduling next year.',
        },
      ],
      correctOptionId: 'opt-uphold-c1-c2-firmly',
      relevantExhibitIds: ['ex-02-timesheets', 'ex-03-eqcr-log', 'ex-04-staffing-matrix'],
      weight: 1,
      debriefExplanation:
        'SQC 1 evaluates the design and operating effectiveness of quality control controls—NOT hindsight luck. Post-facto EQCR sign-off cannot catch errors before an audit report enters public capital markets, and exam merit (CA Inter rank) does not equate to banking/RBI IRAC competence or replace mandatory Manager/Partner supervision on a high-risk ₹500 Cr bank audit.',
      standardReference: 'SQC 1 (¶36, ¶68) · SA 220',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Quality Control Partner Pushback on Charge 3 & Uncharged ENG-2026-L04',
      context:
        'Quality Control Partner Engagement Partner Meera Joshi presents the DMS log on Charge 3 and objects strongly to expanding the hearing to ENG-2026-L04.',
      dialogue: [
        {
          speaker: 'Engagement Partner Meera Joshi',
          role: 'Quality Control Partner, Deshmukh & Associates',
          statement:
            'Our immutable DMS trail (EX-05) completely disproves Charge 3—ENG-2025-M03 locked on Day 55 and ENG-2018-M03 was retained for 7 years and 17 days—so Charge 3 must be dropped. As for Narmada Pharma Tech (ENG-2026-L04), it wasn’t even in the Preliminary Notice! Besides, Engagement Partner Vikramaditya Rao is a senior Tax Partner whose 42 hours of technical advice on Deferred Tax and Ind AS 115 merely helped my team get complex accounting right before his timely 20 May EQCR sign-off. You have no basis to add an uncharged violation.',
        },
      ],
      prompt:
        'What is the fair, rigorous Tribunal ruling on Charge 3 and the ENG-2026-L04 objection?',
      options: [
        {
          id: 'opt-dismiss-c3-add-l04',
          text: 'Dismiss Ch. 3 (EX-05), add L04 breach: 42.0 hrs drafting schedules, CFO talks & team decisions exceed consultation and break EQCR objectivity (SQC 1 ¶69–71); allow reply & require independent EQCR.',
        },
        {
          id: 'opt-keep-c3-drop-l04',
          text: 'Retain Charge 3 as a technical observation because the 25 August backup timestamp created external confusion, and drop ENG-2026-L04 as a balanced compromise since it was absent from the Preliminary Peer Review Notice.',
        },
        {
          id: 'opt-dismiss-both-c3-l04',
          text: 'Dismiss Charge 3 on EX-05 and also clear ENG-2026-L04 because SQC 1 permits the Engagement Partner to consult the EQCR reviewer on complex tax and revenue judgments prior to signing off.',
        },
        {
          id: 'opt-dismiss-all-charges-procedural',
          text: 'Quash the entire Peer Review Docket PR-2026-408 on procedural grounds because the Preliminary Notice contained a factual error on Charge 3, which invalidates the Peer Review Board’s sampling jurisdiction.',
        },
      ],
      correctOptionId: 'opt-dismiss-c3-add-l04',
      relevantExhibitIds: ['ex-02-timesheets', 'ex-03-eqcr-log', 'ex-04-staffing-matrix', 'ex-05-archive-trail'],
      weight: 1,
      debriefExplanation:
        'Objective Peer Review cuts both ways: where documentary server logs exonerate the firm (Charge 3), the Tribunal MUST dismiss the charge fairly; equally, where sampled file timesheets uncover an uncharged SQC 1 self-review violation on a listed audit (ENG-2026-L04 — 42.0 hours of execution and team decision-making by the EQCR reviewer), the Tribunal must report it formally (following natural justice / right of reply) rather than ignoring an invalid listed-entity EQCR.',
      standardReference: 'SQC 1 (¶69–71, ¶75–82) · SA 220 · ICAI Peer Review Guidelines',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-tribunal-findings',
      title: 'Draft the ICAI Peer Review Tribunal Findings & Remedial Order (Docket PR-2026-408)',
      prompt:
        'As Lead Peer Reviewer, draft the formal Tribunal Findings & Order on Practice Unit Deshmukh & Associates covering: (1) Threshold ruling on the governing quality control standard (SQC 1 vs. SQM 1/2); (2) Evidence-backed Tribunal verdict on Charge 1, Charge 2, and Charge 3; (3) Any additional quality control finding uncovered during complete inspection of the 4 sampled files; and (4) Specific mandatory remedial directives and Peer Review report outcome.',
      guidanceNote:
        'State exact engagement codes, dates, hour figures, and exhibit references (EX-01 through EX-06), rebut Partner defenses where unsupported, fairly distinguish proved vs. unproved charges, and prescribe concrete SQC 1 remedial controls.',
      recommendedWords: '450–650 words',
      minWordCount: 315,
      modelAnswer: [
        'ICAI PEER REVIEW TRIBUNAL — FINDINGS & ORDER (DOCKET PR-2026-408)',
        'Practice Unit: Deshmukh & Associates, Chartered Accountants',
        '1. THRESHOLD RULING — GOVERNING QUALITY CONTROL FRAMEWORK:',
        'The Practice Unit’s objection that SQC 1 ceased to apply on 1 April 2026 is OVERRULED. On 31 March 2026, ICAI formally deferred SQM 1 and SQM 2 until further notice (EX-03). Accordingly, SQC 1 remains fully in force and governs all sampled FY 2024–25 and FY 2025–26 engagements alongside SA 220 and SA 230.',
        '2. CHARGE 1 — EQCR SIGN-OFF TIMING ON ENG-2026-L01 (VINDHYA CHEMICALS LTD., LISTED): VERDICT — PROVED',
        '• Findings: Audit report dated and released 18 May 2026 (EX-01, EX-03). File first transmitted to EQCR Partner Engagement Partner Anil Gokhale on 19 May 2026; all 12.0 EQCR hours were logged between 19–24 May 2026 (0.0 hours pre-report, EX-02); digital EQCR sign-off occurred on 24 May 2026 (+6 calendar days late).',
        '• SQC 1 Breach & Rebuttal: Violates SQC 1 (¶68) & SA 220, which strictly prohibit dating a listed-entity auditor’s report before EQCR completion. Managing Partner’s defense that the unmodified opinion did not change is rejected—post-facto review nullifies preventive quality control.',
        '3. CHARGE 2 — HR COMPETENCE & PARTNER SUPERVISION ON ENG-2026-B02 (₹500 CR BANK BRANCH AUDIT): VERDICT — PROVED',
        '• Findings: On Sahyadri Commercial Bank (₹500.00 Cr advances), 1st-year article Rohan Patil (6 months articleship, 0 prior bank audits, 0 RBI IRAC training per EX-04) logged 156.0 of 160.0 total hours (97.50%) as sole Field In-Charge alongside another untrained 1st-year article (3.5 hrs). Zero qualified Manager hours were assigned despite two banking-experienced Managers on payroll, and Engagement Partner Engagement Partner Ravi Deshmukh logged only 0.5 hours (0.31%) on signing day (14 April 2026, EX-02).',
        '• SQC 1 Breach & Rebuttal: Violates SQC 1 (¶36) & SA 220. Academic merit (CA Inter AIR 38) cannot substitute for banking competence, Manager review, or substantive Partner direction and supervision.',
        '4. CHARGE 3 — 60-DAY ASSEMBLY LOCK & 7-YEAR RETENTION (GODAVARI PRECISION CASTINGS LTD.): VERDICT — NOT PROVED (DISMISSED)',
        '• Findings: Immutable DMS server logs (EX-05) prove ENG-2025-M03 (Report Date 10 June 2025) was hard-locked on 04 August 2025 (Day 55 — EVT-902), strictly within the 60-day SQC 1 / SA 230 assembly window (deadline 09 Aug 2025). The 25 August 2025 entry (EVT-903) was a read-only automated cloud backup with zero edits and unchanged SHA-256 hash. Further, the file purged on 01 August 2025 (EVT-904) was FY 2017–18 file ENG-2018-M03 (Report Date 15 July 2018 — retained 7 years and 17 days, exceeding the 7-year minimum), while FY 2018–19 file ENG-2019-M03 (15 July 2019) remains 100% intact (EVT-905). Charge 3 is DISMISSED.',
        '5. ADDITIONAL UNCHARGED FINDING — EQCR OBJECTIVITY & SELF-REVIEW BREACH ON ENG-2026-L04 (NARMADA PHARMA TECH LTD., LISTED): VERDICT — PROVED (ADDED TO DOCKET WITH RIGHT OF REPLY)',
        '• Findings: Although EX-03 shows EQCR Partner Engagement Partner Vikramaditya Rao signed off on 20 May 2026 (2 days prior to the 22 May report), cross-checking EX-02 reveals he logged 42.0 execution hours (02 Apr – 08 May 2026, task EXEC-REV-TAX) drafting Deferred Tax schedules, negotiating Ind AS 115 adjustments with the CFO, and making engagement team accounting decisions on ENG-2026-L04 before logging 6.0 EQCR hours on the same file.',
        '• SQC 1 Breach & Rebuttal: Violates SQC 1 (¶69–71) & SA 220 prohibiting an EQCR reviewer from participating in engagement performance or making team decisions. Quality Control Partner’s "consultation" defense fails—42.0 hours of execution creates an incurable self-review threat invalidating the listed-entity EQCR.',
        '6. MANDATORY REMEDIAL DIRECTIVES & PEER REVIEW OUTCOME:',
        'Issue a Modified Peer Review Report requiring verified remediation within 90 days: (a) Implement an automated DMS hard-lock blocking release/UDIN generation on listed audits until EQCR sign-off is timestamped; (b) Enforce the firm’s HR Competency Matrix requiring a qualified Manager and documented Partner supervision checkpoints on all high-risk bank audits; (c) Institute a system-enforced EQCR Independence Barrier prohibiting any partner who logged execution/advisory hours on an engagement from serving as its EQCR reviewer; and (d) Subject Deshmukh & Associates to a mandatory follow-up compliance review.',
      ],
      keyTerms: [
        { term: 'SQC 1', aliases: ['31 march 2026', 'deferred', 'sqm 1', 'sqm 2'], rubricPointId: 'rub-sqc1-c1', minOccurrences: 1 },
        { term: 'Charge 1', aliases: ['proved', 'eng-2026-l01', '24 may', '6 days', '18 may'], rubricPointId: 'rub-sqc1-c1', minOccurrences: 1 },
        { term: 'Charge 2', aliases: ['eng-2026-b02', '0.5', '0.31%', '156', 'rohan patil', 'competency'], rubricPointId: 'rub-c2', minOccurrences: 1 },
        { term: 'Charge 3', aliases: ['not proved', 'dismissed', 'day 55', '04 aug', '7 years', '17 days', 'eng-2018-m03'], rubricPointId: 'rub-c3-dismissed', minOccurrences: 1 },
        { term: 'ENG-2026-L04', aliases: ['narmada', 'vikramaditya', '42', '42.0', 'self-review', 'objectivity'], rubricPointId: 'rub-l04-uncharged', minOccurrences: 1 },
        { term: 'SA 220', aliases: ['sa 230', '60 days', '7 years'], rubricPointId: 'rub-c3-dismissed', minOccurrences: 1 },
        { term: 'remedial', aliases: ['hard-lock', 'hard lock', 'modified', 'follow-up', 'barrier'], rubricPointId: 'rub-remediation', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-sqc1-c1',
          criterion: 'Governing Standard (SQC 1 Active) & Charge 1 Verdict (PROVED)',
          detail:
            'Confirmed SQC 1 remains in force (ICAI deferred SQM 1 & SQM 2 on 31 March 2026) and proved Charge 1 on ENG-2026-L01 (+6 days late EQCR sign-off on 24 May vs 18 May report; 0 pre-report EQCR hours; rejected "opinion unchanged" defense).',
          maxPoints: 6,
        },
        {
          id: 'rub-c2',
          criterion: 'Charge 2 Verdict (PROVED — ₹500 Cr Bank Audit HR & Supervision)',
          detail:
            'Proved Charge 2 on ENG-2026-B02 using exact metrics (1st-yr article 156/160 hrs = 97.5%, 0 prior bank audits, 0 Manager hrs, 0.5 Partner hrs = 0.31%) and rejected CA Inter rank defense under SQC 1 (¶36).',
          maxPoints: 6,
        },
        {
          id: 'rub-c3-dismissed',
          criterion: 'Charge 3 Verdict (NOT PROVED / DISMISSED on DMS Trail)',
          detail:
            'Exonerated the firm on Charge 3 using EX-05: ENG-2025-M03 locked Day 55 (04 Aug within 60 days; 25 Aug was read-only backup with unchanged SHA-256 hash) and purged file was ENG-2018-M03 (15 Jul 2018 → 7 yrs + 17 days; FY 18–19 intact).',
          maxPoints: 6,
        },
        {
          id: 'rub-l04-uncharged',
          criterion: 'Uncharged Finding Added — ENG-2026-L04 EQCR Objectivity / Self-Review Breach',
          detail:
            'Exposed Engagement Partner Vikramaditya Rao’s 42.0 execution/decision hours (EXEC-REV-TAX) prior to his 6.0-hr EQCR sign-off on ENG-2026-L04, distinguished execution from consultation under SQC 1 (¶69–71), and added formal finding with right of reply.',
          maxPoints: 7,
        },
        {
          id: 'rub-remediation',
          criterion: 'Concrete SQC 1 Remedial Directives & Peer Review Report Outcome',
          detail:
            'Ordered Modified Peer Review Report, automated pre-release EQCR hard-lock, enforced HR competency & Partner supervision checkpoints, system EQCR objectivity barrier, and follow-up review.',
          maxPoints: 5,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-sqc1-active',
      title: '1. Governing Regulatory Standard: SQC 1 Remains in Force (SQM 1 & SQM 2 Deferred 31 March 2026)',
      summary:
        'Managing Partner Engagement Partner Ravi Deshmukh claimed SQC 1 ceased to apply from 1 April 2026. EX-03 confirms ICAI formally deferred SQM 1 and SQM 2 on 31 March 2026 until further notice—meaning SQC 1 (with SA 220 and SA 230) remains legally binding on all Indian CA firms.',
      provingExhibitIds: ['ex-03-eqcr-log', 'ex-06-notice-email'],
      standardReference: 'SQC 1 (Active Standard) · ICAI Deferral Announcement (31 March 2026)',
      detectionDecisionIds: ['dec-framework-sqc1'],
    },
    {
      id: 'iss-charge1-eqcr',
      title: '2. Charge 1 PROVED: Post-Report EQCR Sign-Off on Listed Entity (ENG-2026-L01, +6 Days Late)',
      summary:
        'EX-01, EX-02, and EX-03 prove the unmodified report on Vindhya Chemicals Ltd. was dated and released on 18 May 2026, while EQCR Partner Engagement Partner Anil Gokhale received the file on 19 May, logged all 12.0 hours between 19–24 May (0.0 pre-report hours), and signed off on 24 May 2026 (+6 days late)—violating SQC 1 (¶68) regardless of whether the opinion changed.',
      provingExhibitIds: ['ex-01-file-index', 'ex-02-timesheets', 'ex-03-eqcr-log'],
      standardReference: 'SQC 1 (¶60–68) · SA 220',
      detectionDecisionIds: ['dec-verdict-charges-1-2-3', 'dec-conf-1'],
      detectionCalculationIds: ['calc-eqcr-delay'],
      detectionSampleIds: ['smp-l01-eqcr'],
    },
    {
      id: 'iss-charge2-hr',
      title: '3. Charge 2 PROVED: Untrained 1st-Year Article & 0.31% Partner Supervision on ₹500 Cr Bank Audit (ENG-2026-B02)',
      summary:
        'EX-02 and EX-04 prove 1st-year article Rohan Patil (0 bank audits, 0 RBI IRAC training) logged 156.0/160.0 hrs (97.5%) as Field In-Charge on the ₹500 Cr Sahyadri Commercial Bank branch audit, with 0.0 Manager hours (despite 2 banking-experienced managers available) and only 0.5 Partner hours (0.31%) on signing day—violating SQC 1 (¶36).',
      provingExhibitIds: ['ex-01-file-index', 'ex-02-timesheets', 'ex-04-staffing-matrix'],
      standardReference: 'SQC 1 (¶36) · SA 220',
      detectionDecisionIds: ['dec-verdict-charges-1-2-3', 'dec-conf-1'],
      detectionCalculationIds: ['calc-partner-share'],
      detectionSampleIds: ['smp-b02-hr'],
    },
    {
      id: 'iss-twist1-c3-dismissed',
      title: '4. Hidden Twist #1 — Charge 3 NOT PROVED: Compliant 55-Day Assembly Lock & 7-Year + 17-Day Retention',
      summary:
        'Cross-checking EX-01 against immutable DMS logs in EX-05 disproves Charge 3 completely: ENG-2025-M03 (report 10 Jun 2025) was hard-locked on 04 Aug 2025 (Day 55 — within 60 days; 25 Aug was a zero-edit automated backup hash check), and the file purged on 01 Aug 2025 was FY 2017–18 file ENG-2018-M03 (report 15 Jul 2018 → 7 years + 17 days), while FY 2018–19 file ENG-2019-M03 remains 100% intact.',
      provingExhibitIds: ['ex-01-file-index', 'ex-05-archive-trail'],
      standardReference: 'SQC 1 (¶75–82) · SA 230 (60-Day Assembly & 7-Year Retention)',
      detectionDecisionIds: ['dec-verdict-charges-1-2-3', 'dec-conf-2'],
      detectionCalculationIds: ['calc-assembly-days', 'calc-retention-excess'],
      detectionRequiredExhibitIds: ['ex-01-file-index', 'ex-05-archive-trail'],
      detectionSampleIds: ['smp-m03-lock', 'smp-m03-retain'],
    },
    {
      id: 'iss-twist2-l04-objectivity',
      title: '5. Hidden Twist #2 — Uncharged Lapse in Timesheets: EQCR Self-Review Breach on ENG-2026-L04 (42.0 Execution Hours)',
      summary:
        'Cross-checking EX-03 (showing Engagement Partner Vikramaditya Rao signed EQCR on listed entity Narmada Pharma Tech Ltd. on 20 May 2026) against EX-02 (showing he logged 42.0 hours under EXEC-REV-TAX drafting Deferred Tax schedules, negotiating Ind AS 115 adjustments with the CFO, and making engagement team accounting decisions on the exact same audit) exposes an uncharged SQC 1 (¶69–71) objectivity & self-review violation.',
      provingExhibitIds: ['ex-02-timesheets', 'ex-03-eqcr-log', 'ex-04-staffing-matrix'],
      standardReference: 'SQC 1 (EQCR Objectivity & Self-Review — ¶69–71) · SA 220',
      detectionDecisionIds: ['dec-uncharged-l04', 'dec-conf-2'],
      detectionCalculationIds: ['calc-l04-exec-hours'],
      detectionRequiredExhibitIds: ['ex-02-timesheets', 'ex-03-eqcr-log'],
      detectionSampleIds: ['smp-l04-eqcr'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'List the six elements of a System of Quality Control under SQC 1, and explain the current regulatory status in India of SQC 1 versus SQM 1 and SQM 2 following ICAI’s 31 March 2026 announcement.',
      standardReference: 'SQC 1 — Six Elements of Quality Control · ICAI Deferral Announcement (31 March 2026)',
      suggestedAnswer:
        'The six elements under SQC 1 are: (1) Leadership responsibilities for quality within the firm; (2) Ethical requirements; (3) Acceptance and continuance of client relationships and specific engagements; (4) Human resources; (5) Engagement performance (including EQCR); and (6) Monitoring. On 31 March 2026, ICAI formally deferred SQM 1 and SQM 2 until further notice—therefore SQC 1 remains the active, mandatory quality control standard in force in India.',
    },
    {
      id: 'fu-2',
      question:
        'Under SQC 1, distinguish between permissible consultation with an Engagement Quality Control Reviewer (EQCR) during an audit versus prohibited participation in engagement performance. What must the firm do if an EQCR reviewer’s objectivity becomes compromised mid-engagement?',
      standardReference: 'SQC 1 (EQCR Eligibility & Objectivity — ¶69–71) · SA 220',
      suggestedAnswer:
        'Under SQC 1, an engagement team may consult the EQCR reviewer on narrow technical points ONLY so long as the reviewer does not make decisions for the engagement team or participate in performing the engagement (such as drafting Deferred Tax schedules or negotiating adjustments with the CFO for 42 hours like on ENG-2026-L04). Whenever consultation compromises—or appears to compromise—the EQCR reviewer’s objectivity through a self-review threat, the firm’s policies MUST require replacing that individual with another qualified, independent EQCR reviewer (or suitably qualified external person) before the auditor’s report can be dated.',
    },
    {
      id: 'fu-3',
      question:
        'State the exact time limits and starting trigger dates under SQC 1 and SA 230 for (a) final audit file assembly and (b) minimum retention of audit documentation. What types of changes are permitted during the assembly period versus after the file is locked?',
      standardReference: 'SQC 1 (¶75–82) & SA 230 — Final Audit File Assembly & Retention',
      suggestedAnswer:
        'Both clocks run from the DATE OF THE AUDITOR’S REPORT (or, if later, the date of the group auditor’s report): (a) Final audit file assembly must be completed ordinarily within NOT MORE THAN 60 DAYS after the auditor’s report date—during this window, only administrative changes (sorting, collating, cross-referencing, signing off checklists, deleting superseded drafts) are permitted, NOT performing new audit procedures or drawing new conclusions; (b) Minimum retention period under SQC 1 is ordinarily NO SHORTER THAN 7 YEARS from the date of the auditor’s report. After assembly lock, documentation cannot be deleted/discarded before retention expiry, and any exceptional post-lock modification must document specific reasons, who made/reviewed the change, and when.',
    },
  ],
};
