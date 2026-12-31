import type { FinalCaseDefinition } from './types';

export const SA315_IT_MATRIX_CASE: FinalCaseDefinition = {
  id: 'sa315-it-matrix',
  clientId: 'ca-final-sa315',
  caseCode: 'CAF-SA315-01',
  title: 'SA 315 — The IT Matrix',
  subtitle: 'GITCs vs. Application Controls, SAP Go-Live Significant Risks, End-to-End Walkthrough & Assertion Risk Register',
  auditType: 'Statutory Financial Statement Audit — Risk Assessment & IT Controls (SA 315)',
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
    clientName: 'Vindhya Enterprise Systems Ltd.',
    entityProfile:
      'Listed enterprise SaaS and multi-year ERP software implementation provider headquartered in Hyderabad. On 01 October 2025 (mid-year FY 2025–26), Vindhya migrated all Order-to-Cash (O2C), Procure-to-Pay (P2P), and General Ledger workflows from its legacy ERP onto SAP S/4HANA.',
    roleTitle: 'Audit Manager — IT & Risk Assessment Lead (Kulkarni, Nair & Associates, Chartered Accountants)',
    reportingPeriod: 'Financial Year ended 31 March 2026',
    applicableStandards: [
      'SA 315 (Identifying and Assessing the Risks of Material Misstatement Through Understanding the Entity and Its Environment)',
      'SA 330 (The Auditor’s Responses to Assessed Risks)',
      'SA 240 (The Auditor’s Responsibilities Relating to Fraud — Revenue Recognition & Management Override)',
      'Ind AS 115 (Revenue from Contracts with Customers)',
      'SA 265 (Communicating Deficiencies in Internal Control to TCWG)',
    ],
    background: [
      'Vindhya Enterprise Systems Ltd. reports FY 2025–26 Revenue of ₹32,000.00 Lakhs (₹320.00 Cr) and Draft Profit Before Tax (PBT) of ₹4,000.00 Lakhs (₹40.00 Cr). Overall Materiality (5% of PBT) is ₹200.00 Lakhs (₹2.00 Cr), and Performance Materiality (75%) is ₹150.00 Lakhs (₹1.50 Cr).',
      'Because Vindhya went live on SAP S/4HANA mid-year on 01 October 2025, IT Risk Assessment is the cornerstone of your FY 2025–26 audit. Both the IT Director and CFO have urged your team to rely solely on written inquiries and the 31 March 2026 SAP Configuration Snapshot (EX-01)—claiming that automated controls such as the ₹5.00 Lakhs PO-required invoice block and 18% GST calculation are "hard-coded and unbreakable."',
      'Your mission under SA 315 is to separate General IT Controls (GITCs) from Application Controls, isolate true Significant Risks from routine operating streams, execute a rigorous end-to-end walkthrough of real transactions rather than trusting inquiry alone, cross-check SAP access and change logs against the configuration snapshot, and compile an assertion-level Risk Register with controls mapped.',
    ],
    objectives: [
      'Distinguish General IT Controls (biometric server-room security, formal IT DRP, privileged access & change management) from Application Controls (automated ₹5.00 L PO invoice block, 18% GST auto-calc, automated revenue mapping) under SA 315 ¶21.',
      'Isolate Significant Risks (complex multi-element software revenue at ERP go-live & management override of ERP controls) from normal-risk streams (routine salaried payroll & monthly electricity utility auto-debits) under SA 315 ¶27–29 and SA 240.',
      'Reject inquiry-only shortcuts under SA 315 ¶14 & ¶18 by tracing a real post-go-live multi-element sales order end-to-end (Contract → UAT Delivery → SAP Billing/GST → GL Revenue) to verify design and implementation.',
      'Cross-check SAP Production Configuration (EX-01), User Access Lists (EX-02), and Production Change/Execution Logs (EX-03) to test whether GITC weaknesses undermine automated Application Controls.',
      'Build a comprehensive Assertion-Level Risk Register mapping every Significant and Normal Risk to financial statement assertions, IT controls, and substantive audit responses.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue from Operations',
        value: '₹32,000 L',
        sublabel: '₹320.00 Cr (SAP Go-Live: 01 Oct 2025)',
      },
      {
        label: 'Draft Profit Before Tax (PBT)',
        value: '₹4,000 L',
        sublabel: '₹40.00 Cr (before audit adjustments)',
      },
      {
        label: 'Overall Materiality (5% PBT)',
        value: '₹200.00 L',
        sublabel: 'Performance Materiality (75%): ₹150.00 L',
      },
      {
        label: 'Configured AP PO Block',
        value: '> ₹5.00 L',
        sublabel: 'SAP T-Code OMR6 / MIRO',
      },
      {
        label: 'Configured Domestic GST',
        value: '18.0%',
        sublabel: 'SAP Tax Code S18 (VF01 Billing)',
      },
    ],
    partnerMemo:
      'From: Engagement Partner Devika Kulkarni, Engagement Partner — Never accept a year-end ERP configuration screenshot or an IT Director’s email at face value. Under SA 315, inquiry alone cannot prove a control is designed and implemented effectively—trace a real multi-element sales order end-to-end, scrutinize who holds privileged SAP migration roles in SUIM, and pull the raw CDHDR/STAD change logs across Q3 and Q4. Map every resulting risk rigorously to assertions in your final Risk Register.',
  },

  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      kind: 'table',
      title: 'SAP S/4HANA Production Configuration Snapshot & IT Control Matrix (As of 31 March 2026)',
      category: 'ERP Configuration Screenshot (Table)',
      date: '2026-03-31',
      summary:
        'Year-end configuration export of Vindhya’s SAP S/4HANA environment showing General IT Controls (biometric access, DRP, privileged access policy) and Application Controls (₹5L PO block, 18% GST auto-calc, O2C revenue mapping).',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the GITC vs. Application Control architecture (SA 315 ¶21), reveals the APP-03 go-live revenue-mapping design flaw (Deferral Engine OFF), and sets up the cross-exhibit contrast: APP-01 (₹5L PO Block) displays "ACTIVE (Hard Block)" on 31 March 2026 ONLY because the super-user toggled it back after bypassing it four times in EX-03!',
      unitNote: 'Extracted from SAP S/4HANA Production Client 800 on 31 March 2026, 23:55 IST',
      columns: [
        { key: 'ctrlId', label: 'Control ID', type: 'text', filterable: true },
        { key: 'tcode', label: 'SAP T-Code / Ref', type: 'text' },
        { key: 'controlName', label: 'IT Control Description', type: 'text' },
        { key: 'configuredRule', label: 'Configured Parameter / Evidence', type: 'text' },
        { key: 'status31Mar', label: 'Status on 31 Mar 2026', type: 'text', filterable: true },
      ],
      rows: [
        {
          ctrlId: 'GITC-01',
          tcode: 'PHYS-HYD-01',
          controlName: 'Primary Data Center Biometric Access',
          configuredRule: 'Dual biometric palm-vein + RFID card entry for Hyderabad SAP server room; visitor escort logs.',
          status31Mar: 'ACTIVE (Verified)',
        },
        {
          ctrlId: 'GITC-02',
          tcode: 'DRP-BCP-02',
          controlName: 'Formal IT Disaster Recovery Plan (DRP)',
          configuredRule: 'Automated replication to Mumbai DR cloud vault; semi-annual failover drill passed Dec 2025 (RTO: 2 hrs).',
          status31Mar: 'ACTIVE (Verified)',
        },
        {
          ctrlId: 'GITC-03',
          tcode: 'SUIM / SE16N',
          controlName: 'Privileged Access & Config Change Control',
          configuredRule: 'Policy restricts SAP_ALL & OMR6 config changes exclusively to Basis Admins with CAB approval ticket.',
          status31Mar: 'POLICY ACTIVE (Unverified)',
        },
        {
          ctrlId: 'APP-01',
          tcode: 'OMR6 / MIRO',
          controlName: 'Automated PO-Required Invoice Block (> ₹5.00 L)',
          configuredRule: 'Message Type = "E" (Hard Error Block): blocks posting any vendor invoice > ₹5.00 Lakhs without approved PO.',
          status31Mar: 'ACTIVE (Hard Block)',
        },
        {
          ctrlId: 'APP-02',
          tcode: 'VK11 / VF01',
          controlName: 'Automated 18% GST Sales Calculation',
          configuredRule: 'Tax Code S18 locked at 18.0% IGST/CGST+SGST on all domestic enterprise software & AMC customer invoices.',
          status31Mar: 'ACTIVE (Locked 18%)',
        },
        {
          ctrlId: 'APP-03',
          tcode: 'VF01 / RAR-MAP',
          controlName: 'Multi-Element Software Revenue Posting Rule',
          configuredRule: 'Post-01 Oct 2025 go-live setting: Auto-posts 100% of billed invoice value to GL 40100 immediately (Deferral OFF).',
          status31Mar: 'ACTIVE (100% Upfront)',
        },
      ],
      footnote:
        'Snapshot reflects active configuration parameters strictly at timestamp 31 March 2026, 23:55 IST; does not display historical mid-period parameter toggles.',
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      kind: 'table',
      title: 'SAP S/4HANA Production User Access List (T-Code: SUIM / USR02 — As of 31 March 2026)',
      category: 'IT Access Matrix (GITC)',
      date: '2026-03-31',
      summary:
        'System-extracted table of active Production SAP user IDs, assigned role profiles, and sensitive transaction authorizations across Finance, AP, Billing, Payroll, and Basis IT.',
      isKeyEvidence: true,
      evidenceRationale:
        'Disproves the IT Director’s claim in EX-05: reveals Finance Director Rajeshwar Rao (SAP_FIN_99) still holds the unrevoked 01 Oct go-live super-user profile Z_MIG_SAP_ALL (including OMR6 config toggle, FB60_BYPASS_PO, VF01_FORCE_REV, and unrestricted FB50 manual JE posting), breaking GITC-03 and directly enabling the bypasses in EX-03.',
      unitNote: 'Extracted directly from SAP Table USR02 & AGR_USERS — Production Client 800',
      columns: [
        { key: 'sapUser', label: 'SAP User ID', type: 'text', filterable: true },
        { key: 'holder', label: 'Employee & Designation', type: 'text' },
        { key: 'roleProfile', label: 'Assigned SAP Role Profile', type: 'text', filterable: true },
        { key: 'sensitiveTcodes', label: 'Sensitive T-Codes / Privileges', type: 'text' },
        { key: 'provisioningNote', label: 'Provisioning & Review Audit Trail', type: 'text' },
      ],
      rows: [
        {
          sapUser: 'SAP_AP_01',
          holder: 'Prakash Reddy (AP Executive)',
          roleProfile: 'Z_AP_CLERK_STD',
          sensitiveTcodes: 'MIRO, FB60 (Bound by OMR6 > ₹5L Block)',
          provisioningNote: 'Standard AP role; cannot alter OMR6 or bypass PO requirement.',
        },
        {
          sapUser: 'SAP_AP_05',
          holder: 'Sunita Deshpande (AP Manager)',
          roleProfile: 'Z_AP_APPROVER',
          sensitiveTcodes: 'ME29N (PO Release), F110 (Payment Run)',
          provisioningNote: 'Properly segregated from vendor master creation and OMR6 config.',
        },
        {
          sapUser: 'SAP_SD_02',
          holder: 'Arjun Menon (Billing Specialist)',
          roleProfile: 'Z_SD_BILLING_STD',
          sensitiveTcodes: 'VF01 (Bound by Locked Tax Code S18 — 18% GST)',
          provisioningNote: 'Cannot edit GST rates or alter revenue deferral rules.',
        },
        {
          sapUser: 'SAP_PAY_01',
          holder: 'Kavya Sharma (Payroll Lead)',
          roleProfile: 'Z_HR_PAYROLL_STD',
          sensitiveTcodes: 'PC00_M40 (Salaried Payroll Run)',
          provisioningNote: 'Standard monthly salaried payroll profile; dual HR/Finance approval active.',
        },
        {
          sapUser: 'SAP_BASIS_01',
          holder: 'Karthik Rao (SAP Basis Lead)',
          roleProfile: 'Z_BASIS_FIREFIGHTER',
          sensitiveTcodes: 'STMS (Transport Import — CAB Ticket Required)',
          provisioningNote: 'Emergency firefighter ID; every session auto-emailed to CISO.',
        },
        {
          sapUser: 'SAP_FIN_99',
          holder: 'Rajeshwar Rao (Finance Director)',
          roleProfile: 'Z_MIG_SAP_ALL (Unrevoked Cutover Super-User)',
          sensitiveTcodes: 'OMR6 (Config Toggle), FB60_BYPASS_PO, VF01_FORCE_REV, FB50 (Unrestricted Manual JE)',
          provisioningNote:
            'Granted 28 Sep 2025 for 01 Oct SAP go-live cutover; scheduled expiry 15 Oct 2025 was NEVER executed. Bypasses CAB approval and CISO alerts.',
        },
        {
          sapUser: 'SAP_CFO_01',
          holder: 'Meera Krishnan (CFO)',
          roleProfile: 'Z_EXEC_REVIEWER',
          sensitiveTcodes: 'FAGLB03 (GL Display), F.01 (Financial Statements)',
          provisioningNote: 'Display & reporting role only.',
        },
        {
          sapUser: 'SAP_IA_01',
          holder: 'Nitin Joshi (Internal Audit)',
          roleProfile: 'Z_AUDIT_READONLY',
          sensitiveTcodes: 'CDHDR, STAD, SUIM (Read-Only)',
          provisioningNote: 'Properly restricted read-only audit profile.',
        },
      ],
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      kind: 'table',
      title: 'SAP Production Change & Super-User Execution Log (T-Code: CDHDR / STAD — Q3–Q4 FY 2025–26)',
      category: 'ERP Change & Override Logs',
      date: '2026-03-31',
      summary:
        'Timestamped SAP change-header (CDHDR) and transaction audit log (STAD) covering routine CAB transports, temporary OMR6 parameter toggles, and weekend manual journal entries.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves the Hidden Twist and Management Override Significant Risk: reveals that SAP_FIN_99 (using unrevoked Z_MIG_SAP_ALL from EX-02) temporarily switched APP-01 (OMR6 ₹5L PO Block) from "Hard Block (E)" to "Warning (W)" four times for 11–13 minute windows to post ₹240.00 Lakhs of non-PO invoices before restoring "Hard Block (E)", AND posted ₹160.00 Lakhs of unapproved Sunday manual override JEs (JE-9901 & JE-9902) on 29 March 2026!',
      unitNote: 'Monetary postings in ₹ Lakhs; all timestamps in IST',
      columns: [
        { key: 'logId', label: 'Log / Doc Ref', type: 'text', filterable: true },
        { key: 'timestamp', label: 'Date & Time (IST)', type: 'text' },
        { key: 'sapUser', label: 'SAP User', type: 'text', filterable: true },
        { key: 'tcodeAction', label: 'T-Code & System Action', type: 'text', filterable: true },
        { key: 'amountL', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
        { key: 'auditDetail', label: 'Raw System Log Detail', type: 'text' },
      ],
      rows: [
        {
          logId: 'TR-8801',
          timestamp: '2025-11-10 02:15',
          sapUser: 'SAP_BASIS_01',
          tcodeAction: 'STMS — Approved Transport',
          amountL: 0.0,
          auditDetail: 'CAB Ticket #CAB-2025-412: GST e-Invoicing API patch; UAT signed off by Tax & IT.',
        },
        {
          logId: 'TR-8814',
          timestamp: '2025-12-18 01:40',
          sapUser: 'SAP_BASIS_01',
          tcodeAction: 'STMS — Approved Transport',
          amountL: 0.0,
          auditDetail: 'CAB Ticket #CAB-2025-489: Monthly payroll bank-format update; UAT verified.',
        },
        {
          logId: 'BYP-01',
          timestamp: '2026-01-19 21:14–21:26',
          sapUser: 'SAP_FIN_99',
          tcodeAction: 'OMR6 Toggle + FB60_BYPASS_PO',
          amountL: 62.0,
          auditDetail:
            'Changed OMR6 (> ₹5L PO Block) from E (Hard Block) → W (Warning); posted INV-NP-401 (Orbit Cloud Advisory, ₹62.00 L, NO PO); reverted OMR6 to E at 21:26.',
        },
        {
          logId: 'BYP-02',
          timestamp: '2026-02-04 20:41–20:52',
          sapUser: 'SAP_FIN_99',
          tcodeAction: 'OMR6 Toggle + FB60_BYPASS_PO',
          amountL: 78.0,
          auditDetail:
            'Changed OMR6 from E → W; posted INV-NP-402 (Kiran Tech Consulting, ₹78.00 L, NO PO); reverted OMR6 to E at 20:52.',
        },
        {
          logId: 'BYP-03',
          timestamp: '2026-02-22 19:05–19:16',
          sapUser: 'SAP_FIN_99',
          tcodeAction: 'OMR6 Toggle + FB60_BYPASS_PO',
          amountL: 45.0,
          auditDetail:
            'Changed OMR6 from E → W; posted INV-NP-403 (Orbit Cloud Advisory, ₹45.00 L, NO PO); reverted OMR6 to E at 19:16.',
        },
        {
          logId: 'BYP-04',
          timestamp: '2026-03-14 22:02–22:15',
          sapUser: 'SAP_FIN_99',
          tcodeAction: 'OMR6 Toggle + FB60_BYPASS_PO',
          amountL: 55.0,
          auditDetail:
            'Changed OMR6 from E → W; posted INV-NP-404 (Nexus Infra Partners, ₹55.00 L, NO PO); reverted OMR6 to E at 22:15.',
        },
        {
          logId: 'JE-9901',
          timestamp: '2026-03-29 16:20 (Sun)',
          sapUser: 'SAP_FIN_99',
          tcodeAction: 'FB50 — Unrestricted Manual JE',
          amountL: 95.0,
          auditDetail:
            'Sunday manual entry reversing accrued Q4 subcontractor implementation costs (Dr. Accrued Exp / Cr. Direct Cost ₹95.00 L); no supporting vendor credit note or checker approval.',
        },
        {
          logId: 'JE-9902',
          timestamp: '2026-03-29 16:48 (Sun)',
          sapUser: 'SAP_FIN_99',
          tcodeAction: 'FB50 — Unrestricted Manual JE',
          amountL: 65.0,
          auditDetail:
            'Sunday manual entry accruing unbilled April 2026 SaaS renewals into March 2026 Revenue (Dr. Unbilled AR / Cr. Revenue ₹65.00 L); no signed renewal order prior to 31 Mar 2026.',
        },
      ],
      footnote:
        'All four OMR6 parameter toggles were executed without CAB tickets and reverted within 13 minutes, leaving EX-01 displaying "ACTIVE (Hard Block)" at year-end.',
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      kind: 'document',
      title: 'End-to-End Walkthrough Trail: Sales Order SO-2025-8812, Bypassed AP Invoices & Routine Streams (WP-WT-315)',
      category: 'Audit Walkthrough Documentation',
      date: '2026-04-03',
      summary:
        'Cradle-to-grave SA 315 walkthrough tracing real post-go-live multi-element software contract SO-2025-8812 from signed agreement to GL, plus vouching of bypassed AP invoices and normal-risk streams.',
      isKeyEvidence: true,
      evidenceRationale:
        'Demonstrates why SA 315 ¶14 & ¶18 mandate an end-to-end walkthrough over inquiry alone: tracing SO-2025-8812 verified APP-02 (18% GST = ₹172.80 L worked accurately) while exposing APP-03’s ₹500.00 L premature Ind AS 115 revenue overstatement (₹960 L booked vs. ₹460 L earned), and verified that the four bypassed AP invoices lacked POs/GRNs while payroll and electricity utilities remain normal-risk streams.',
      issuer: 'Kulkarni, Nair & Associates — Walkthrough Workpaper (WP-WT-315)',
      referenceNo: 'KNA/VESL/WT/2025-26',
      sections: [
        {
          heading: '1. End-to-End Sales Order Walkthrough — Contract SO-2025-8812 (Deccan Telecom Corp.)',
          paragraphs: [
            'Step 1 (Signed Customer Contract — Dated 10 Oct 2025, post SAP Go-Live): 3-year multi-element enterprise software contract totaling ₹960.00 Lakhs (excluding GST), comprising three distinct Ind AS 115 performance obligations with standalone selling prices: (a) Perpetual Core License: ₹360.00 Lakhs; (b) 24-Month Custom ERP Implementation Services: ₹400.00 Lakhs; and (c) 36-Month Post-Go-Live Support & AMC (commencing 01 April 2026): ₹200.00 Lakhs.',
            'Step 2 (Delivery & Milestone Evidence as of 31 March 2026): Signed UAT certificate confirms Perpetual Core License (₹360.00 L) was delivered and accepted on 15 Nov 2025 (100% satisfied). Independent Project Management Office (PMO) timesheets confirm Custom Implementation reached exactly 25.0% verified completion by 31 March 2026. Support & AMC period does not commence until 01 April 2026 (0% satisfied in FY 2025–26).',
            'Step 3 (SAP VF01 Billing & APP-02 GST Verification): Upfront milestone invoice #INV-SD-8812 billed ₹960.00 Lakhs base value + 18.0% automated IGST (Tax Code S18) of ₹172.80 Lakhs = ₹1,132.80 Lakhs gross receivable. Confirmed APP-02 (18% GST auto-calc) functioned accurately without error.',
            'Step 4 (GL 40100 Revenue Posting Trace — DESIGN FAILURE EXPOSED!): Due to APP-03’s post-go-live configuration ("Deferral OFF") and SAP_FIN_99’s billing force flag, SAP credited the ENTIRE ₹960.00 Lakhs to GL 40100 (Software Revenue) in FY 2025–26 with ₹0.00 Lakhs posted to Contract Liability (Deferred Revenue).',
          ],
        },
        {
          heading: '2. Vouching of Non-PO Vendor Invoices Flagged in CDHDR Log (EX-03)',
          paragraphs: [
            'Audit team vouched all four non-PO vendor invoices posted during SAP_FIN_99’s OMR6 toggle windows: INV-NP-401 (₹62.00 L — Orbit Cloud Advisory), INV-NP-402 (₹78.00 L — Kiran Tech Consulting), INV-NP-403 (₹45.00 L — Orbit Cloud Advisory), and INV-NP-404 (₹55.00 L — Nexus Infra Partners).',
            'Result: Zero approved Purchase Orders (ME23N), zero Goods Receipt / Service Entry Sheets (MIGO/ML81N), and vague one-line "strategic IT advisory" PDFs lacking verifiable deliverables—confirming that bypassing APP-01 exposed Vindhya to severe unauthorized-disbursement and fictitious-vendor fraud risk.',
          ],
        },
        {
          heading: '3. Routine Normal-Risk Transaction Streams (Walkthrough Baseline)',
          paragraphs: [
            'Routine Monthly Salaried Payroll (₹1,120.00 Lakhs/yr): Walked through February 2026 payroll run for 310 fixed salaried engineers—automated gross-to-net calculation tied cleanly to HR master letters and dual-approved bank transfers with zero exceptions (Normal Risk).',
            'Monthly Electricity Utility Bills (₹28.00 Lakhs/yr): Walked through March 2026 Telangana Discom invoice auto-debit (₹2.40 L)—reconciled 100% to meter billing statement with zero estimation complexity (Normal Risk).',
          ],
        },
      ],
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      kind: 'email',
      title: 'Email Thread: IT Director’s "Unbreakable SAP" Claim & CFO’s Walkthrough Resistance',
      category: 'Client Inquiry Correspondence',
      date: '2026-04-04',
      summary:
        'IT Director asserts zero business users hold SAP_ALL and automated controls are unbreakable; CFO demands skipping end-to-end walkthroughs and relying solely on inquiry plus the 31 March config table.',
      isKeyEvidence: true,
      evidenceRationale:
        'Directly sets up the SA 315 ¶14 & ¶18 walkthrough trap (why inquiry alone is never sufficient to establish control design and implementation) and contradicts EX-02/EX-03 on privileged access.',
      subject: 'RE: FY 2025-26 IT Audit — SAP Configuration Screenshots & Walkthrough Scope',
      thread: [
        {
          id: 'msg-1',
          from: 'Sanjay Verma <s.verma@vindhyaenterprise.in> (IT Director)',
          to: 'Audit Manager <manager@knaca.in>',
          timestamp: '02 April 2026, 14:30 IST',
          body: [
            'Hi Team,',
            'Our 01 October 2025 SAP S/4HANA migration was textbook-clean. I have attached the 31 March 2026 SAP Configuration Table (EX-01). Both our automated ₹5.00 Lakhs PO-required invoice block (OMR6) and our 18% GST auto-calculation (VK11) are hard-coded and unbreakable.',
            'I can also confirm on behalf of IT Security that our biometric server room and semi-annual DRP drills passed with zero exceptions, and NO business or finance executive holds SAP_ALL or configuration-change privileges in Production.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Meera Krishnan <m.krishnan@vindhyaenterprise.in> (CFO)',
          to: 'Engagement Partner Devika Kulkarni <dkulkarni@knaca.in> (Engagement Partner)',
          cc: 'Audit Manager <manager@knaca.in>',
          timestamp: '04 April 2026, 11:05 IST',
          body: [
            'Dear Devika,',
            'Your manager is asking to sit with our billing and AP teams for two full days to trace a live multi-element sales order end-to-end through SAP and extract six months of raw CDHDR change logs. That is complete overkill!',
            'Under SA 315, you now have Sanjay’s written inquiry response AND our 31 March SAP Configuration Table proving the PO block and GST controls are active. Please accept inquiry plus the config table, mark SAP controls as implemented and reliable, and wrap up risk assessment today.',
          ],
        },
      ],
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      kind: 'table',
      title: 'Hyderabad Corporate Campus — Pantry, Coffee Machine & Office Maintenance Log (FY 2025–26)',
      category: 'Office Administration (Routine)',
      date: '2026-03-30',
      summary:
        'Routine quarterly summary of office coffee vending, water dispensers, and pantry maintenance bills across Hyderabad HQ.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Immaterial routine office pantry spend (₹14.20 Lakhs vs. ₹200.00 Lakhs materiality) reconciled to vendor bills with zero SAP IT control or SA 315 Significant Risk impact.',
      unitNote: 'Amounts in ₹ Lakhs',
      columns: [
        { key: 'quarter', label: 'Quarter', type: 'text' },
        { key: 'vendor', label: 'Service Vendor', type: 'text' },
        { key: 'amountL', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
      ],
      rows: [
        { quarter: 'Q1 FY26', vendor: 'Deccan Brew & Pantry Services', amountL: 3.4 },
        { quarter: 'Q2 FY26', vendor: 'Deccan Brew & Pantry Services', amountL: 3.6 },
        { quarter: 'Q3 FY26', vendor: 'Deccan Brew & Pantry Services', amountL: 3.7 },
        { quarter: 'Q4 FY26', vendor: 'Deccan Brew & Pantry Services', amountL: 3.5 },
      ],
      footnote: 'Total Annual Pantry Spend: ₹14.20 Lakhs (within approved ₹16.00 L admin budget).',
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      kind: 'document',
      title: 'Annual Employee Health Check-Up & Wellness Camp Completion Report (Feb 2026)',
      category: 'HR Welfare (Routine)',
      date: '2026-02-26',
      summary:
        'Routine HR report summarizing participation rates in Vindhya’s annual preventive health check-up camp.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Voluntary employee wellness summary with zero relevance to SAP S/4HANA controls, revenue recognition, or financial statement risk assessment.',
      issuer: 'HR Operations — Vindhya Enterprise Systems Ltd.',
      referenceNo: 'VESL/HR/WELLNESS/2026',
      sections: [
        {
          heading: 'Camp Participation Summary',
          paragraphs: [
            '284 of 310 Hyderabad employees completed annual preventive medical screenings conducted by Apollo Diagnostics on 18–20 February 2026 under the existing group health insurance policy (zero incremental company cash outflow).',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'True Ind AS 115 Earned Revenue on Sales Order SO-2025-8812',
      prompt:
        'Using the signed multi-element contract terms and verified 31 March 2026 delivery/milestone evidence in EX-04 (Walkthrough of SO-2025-8812), calculate the TRUE revenue (in ₹ Lakhs, excluding GST) that Vindhya Enterprise Systems is permitted to recognise in FY 2025–26 under Ind AS 115.',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 315.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 460.0,
      tolerance: 0.5,
      weight: 1.0,
      referenceExhibitIds: ['EX-04'],
      solutionSteps:
        'Evaluate each distinct Ind AS 115 performance obligation on SO-2025-8812 (Total Contract Value ₹960.00 L excl. GST):\n' +
        '1. Perpetual Core License (₹360.00 L): UAT delivered & accepted 15 Nov 2025 (100% satisfied) → ₹360.00 Lakhs.\n' +
        '2. 24-Month Custom Implementation (₹400.00 L): Verified PMO completion at 31 Mar 2026 = 25.0% → 25% × ₹400.00 L = ₹100.00 Lakhs.\n' +
        '3. 36-Month Post-Go-Live Support & AMC (₹200.00 L): Commences 01 Apr 2026 (0% satisfied in FY 2025–26) → ₹0.00 Lakhs.\n' +
        'Total True Ind AS 115 Earned Revenue = 360.00 + 100.00 + 0.00 = ₹460.00 Lakhs (with ₹500.00 L required as Deferred Revenue / Contract Liability).',
    },
    {
      id: 'calc-2',
      stage: 'testing',
      title: 'Premature Revenue Overstatement on SO-2025-8812 (Go-Live Mapping Failure)',
      prompt:
        'Compare the revenue posted by SAP S/4HANA into GL 40100 for Sales Order SO-2025-8812 (EX-01 APP-03 & EX-04) against the true Ind AS 115 earned revenue. Calculate the resulting Revenue Overstatement (in ₹ Lakhs) that must be reclassified to Deferred Revenue (Contract Liability).',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 280.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 500.0,
      tolerance: 0.5,
      weight: 1.0,
      referenceExhibitIds: ['EX-01', 'EX-04'],
      solutionSteps:
        'Revenue Posted by SAP (APP-03 "100% Upfront / Deferral OFF" per EX-01 & EX-04): ₹960.00 Lakhs.\n' +
        'Less: True Ind AS 115 Earned Revenue (₹360.00 L License + ₹100.00 L Implementation): ₹460.00 Lakhs.\n' +
        'Premature Revenue Overstatement (Unrecorded Contract Liability) = ₹960.00 L − ₹460.00 L = ₹500.00 Lakhs (₹5.00 Cr = 250.0% of ₹200.00 L Overall Materiality!).',
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Total Non-PO Vendor Invoices (> ₹5L) Bypassing Automated Control APP-01',
      prompt:
        'Cross-check EX-01 (OMR6 ₹5L PO Block), EX-02 (SAP User Access), EX-03 (CDHDR/STAD Change Log), and EX-04 (AP Vouching) to compute the total value (in ₹ Lakhs) of non-PO vendor invoices exceeding ₹5.00 Lakhs that bypassed APP-01 during FY 2025–26 (enter 0 if the automated hard block prevented all non-PO postings).',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 145.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 240.0,
      tolerance: 0.5,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      solutionSteps:
        'Cross-checking EX-02 (Finance Director SAP_FIN_99 retains unrevoked Z_MIG_SAP_ALL) with EX-03 (4 temporary 11–13 min OMR6 toggles from Hard Block E → Warning W) and EX-04 uncovers 4 bypassed non-PO invoices:\n' +
        '• BYP-01 / INV-NP-401 (19 Jan 2026 — Orbit Cloud Advisory): ₹62.00 Lakhs\n' +
        '• BYP-02 / INV-NP-402 (04 Feb 2026 — Kiran Tech Consulting): ₹78.00 Lakhs\n' +
        '• BYP-03 / INV-NP-403 (22 Feb 2026 — Orbit Cloud Advisory): ₹45.00 Lakhs\n' +
        '• BYP-04 / INV-NP-404 (14 Mar 2026 — Nexus Infra Partners): ₹55.00 Lakhs\n' +
        'Total Bypassed Non-PO AP Invoices = 62.00 + 78.00 + 45.00 + 55.00 = ₹240.00 Lakhs (₹2.40 Cr = 120.0% of ₹200.00 L Overall Materiality!).',
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Total Profit Before Tax Overstatement (Premature Revenue + Weekend Manual Override JEs)',
      prompt:
        'Combine the premature Ind AS 115 revenue overstatement on SO-2025-8812 with the two unapproved Sunday manual override journal entries posted by SAP_FIN_99 on 29 March 2026 (JE-9901 & JE-9902 in EX-03) to compute total identified Profit Before Tax overstatement (in ₹ Lakhs).',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 425.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 660.0,
      tolerance: 0.5,
      weight: 1.5,
      referenceExhibitIds: ['EX-03', 'EX-04'],
      solutionSteps:
        '1. Premature Ind AS 115 Revenue on SO-2025-8812 (EX-04): ₹500.00 Lakhs\n' +
        '2. Unapproved Sunday Manual JE-9901 (29 Mar 2026 — unsupported reversal of accrued subcontractor costs): ₹95.00 Lakhs\n' +
        '3. Unapproved Sunday Manual JE-9902 (29 Mar 2026 — premature accrual of unbilled April 2026 SaaS renewals): ₹65.00 Lakhs\n' +
        'Total Identified PBT Overstatement = 500.00 + 95.00 + 65.00 = ₹660.00 Lakhs (₹6.60 Cr = 330.0% of ₹200.00 L Overall Materiality, cutting Draft PBT from ₹4,000.00 L to ₹3,340.00 L!).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select IT controls, user profiles, change logs, and transaction walkthroughs across EX-01 through EX-04 to test GITCs, Application Controls, and Significant Risks. Select at least 4 high-risk items (testing clean GITCs / normal streams too confirms accurate risk classification).',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'SMP-01',
        referenceCode: 'GITC-01 & GITC-02',
        area: 'General IT Controls (Physical & DRP)',
        description: 'Verify Hyderabad Biometric Server Room Access & Mumbai DRP Failover Logs',
        recordedAmountLabel: 'Pervasive IT Controls',
        vouchingResult:
          'Inspected Hyderabad vault biometric palm-vein logs and December 2025 Mumbai DRP failover test report (RTO 2 hours) in EX-01. Both GITC-01 (Biometric Access) and GITC-02 (IT DRP) operated effectively as designed. However, effective physical security and DRP do NOT compensate for broken logical privileged-access controls (GITC-03).',
        linkedExhibitId: 'EX-01',
        hasException: false,
      },
      {
        id: 'SMP-02',
        referenceCode: 'GITC-03 / SAP_FIN_99',
        area: 'Privileged Access & Automated Control Bypass',
        description: 'Cross-Check SUIM Access List (EX-02) with CDHDR/STAD Logs (EX-03) & APP-01 Config (EX-01)',
        recordedAmountLabel: '4 OMR6 Toggle Windows',
        vouchingResult:
          'Cross-checked EX-02 against EX-03: Finance Director Rajeshwar Rao (SAP_FIN_99) still holds unrevoked go-live profile Z_MIG_SAP_ALL (contradicting IT Director’s email in EX-05). On 19 Jan, 04 Feb, 22 Feb, and 14 Mar 2026, SAP_FIN_99 switched OMR6 (APP-01 ₹5L PO Block) from Hard Block (E) → Warning (W) for 11–13 minutes, posted 4 non-PO invoices (INV-NP-401 to 404; zero POs/GRNs per EX-04), and switched OMR6 back to Hard Block (E) so the 31 Mar config snapshot looked clean!',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'SMP-03',
        referenceCode: 'SO-2025-8812 / APP-02 & 03',
        area: 'End-to-End Sales Order Walkthrough (SA 315 ¶18)',
        description: 'Trace Contract SO-2025-8812 Through Delivery, VF01 Billing, 18% GST & GL 40100',
        recordedAmountLabel: 'Contract: ₹960.00 L (+18% GST)',
        vouchingResult:
          'Traced SO-2025-8812 cradle-to-grave (EX-04): APP-02 (18% GST Tax Code S18) accurately calculated ₹172.80 L IGST on ₹960.00 L billing (clean). However, APP-03 ("Deferral OFF" post-01 Oct go-live) posted 100% (₹960.00 L) upfront to GL 40100 despite only the ₹360.00 L license (100%) and 25% of the ₹400.00 L implementation being satisfied by 31 Mar 2026 (0% of ₹200.00 L AMC earned).',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
      {
        id: 'SMP-04',
        referenceCode: 'JE-9901 & JE-9902',
        area: 'Management Override — Manual Journal Entries',
        description: 'Vouch Weekend FB50 Manual JEs Posted by SAP_FIN_99 on 29 March 2026',
        recordedAmountLabel: '2 Sunday JEs (₹95 L + ₹65 L)',
        vouchingResult:
          'Inspected EX-03 STAD log: on Sunday 29 March 2026, SAP_FIN_99 used unrestricted FB50 access to post JE-9901 (₹95.00 L unsupported reversal of accrued subcontractor costs) and JE-9902 (₹65.00 L premature accrual of unbilled April 2026 SaaS renewals) with zero secondary review or supporting contracts—confirming active Management Override Significant Risk under SA 240 & SA 315.',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'SMP-05',
        referenceCode: 'PAYROLL & DISCOM',
        area: 'Routine Operating Streams (Normal Risk Check)',
        description: 'Review Walkthrough of Monthly Salaried Payroll & Electricity Utility Auto-Debits',
        recordedAmountLabel: 'Payroll ₹1,120 L | Power ₹28 L',
        vouchingResult:
          'Verified EX-04 Section 3: Routine monthly salaried payroll (310 fixed engineers, dual HR/Finance approval) and monthly Telangana Discom electricity auto-debit (₹2.40 L/mo) are systematic, non-judgmental streams with zero exceptions—confirming Normal Risk (NOT Significant Risk).',
        linkedExhibitId: 'EX-04',
        hasException: false,
      },
      {
        id: 'SMP-06',
        referenceCode: 'TR-8801 & TR-8814',
        area: 'Routine Basis Program Changes (Control Check)',
        description: 'Inspect Approved SAP Basis Transports in CDHDR Log (EX-03)',
        recordedAmountLabel: '2 Routine Transports',
        vouchingResult:
          'Vouched TR-8801 (GST e-Invoicing patch) and TR-8814 (payroll bank format) in EX-03: both executed by SAP_BASIS_01 under approved CAB tickets with UAT sign-off. Confirms standard Basis transport governance worked for IT staff—making Finance Director SAP_FIN_99’s unmonitored Z_MIG_SAP_ALL profile the critical GITC breach.',
        linkedExhibitId: 'EX-03',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'FND-01',
        title: 'Finding 1 — GITC-03 Super-User Failure & Automated Control Bypass (APP-01)',
        prompt:
          'Document the Condition (EX-01 vs. EX-02/EX-03/EX-04 super-user bypass), Criteria (SA 315 ¶21 GITC-to-App Control dependency), and Effect (non-PO exposure & halt of automated control reliance).',
        conditionPlaceholder:
          'Contrast EX-01’s 31 March "Hard Block" snapshot with SAP_FIN_99’s Z_MIG_SAP_ALL profile and 4 OMR6 toggles...',
        criteriaPlaceholder:
          'Cite SA 315 ¶21 (GITCs vs. Application Controls) and why broken privileged access invalidates automated controls...',
        effectPlaceholder:
          'Quantify the 4 bypassed non-PO invoices (₹240.00 L) vs. materiality and state substantive P2P audit response...',
        modelCondition:
          'Although EX-01 displays Application Control APP-01 (OMR6 ₹5.00 L PO-Required Invoice Block) as "ACTIVE (Hard Block)" on 31 March 2026, cross-checking EX-02 and EX-03 proves Finance Director Rajeshwar Rao (SAP_FIN_99) retained unrevoked go-live super-user profile Z_MIG_SAP_ALL (GITC-03 failure) and toggled OMR6 to "Warning" for 11–13 minutes four times (Jan–Mar 2026) to post ₹240.00 Lakhs of non-PO, non-GRN invoices (INV-NP-401 to 404) before toggling Hard Block back on.',
        modelCriteria:
          'Under SA 315 ¶21, automated Application Controls (like ₹5L PO blocks and 18% GST calculation) can ONLY be relied upon if underlying General IT Controls (especially Privileged Access and Change Management, not just Biometric Access and DRP) operate effectively throughout the entire audit period.',
        modelEffect:
          'Control reliance on APP-01 (and P2P IT controls generally) must be halted immediately; ₹240.00 Lakhs (120% of ₹200.00 L Overall Materiality) of unapproved vendor invoices require 100% forensic substantive vouching, and GITC-03 must be reported in writing to TCWG as a Significant Deficiency under SA 265 ¶9.',
      },
      {
        id: 'FND-02',
        title: 'Finding 2 — Significant Risk: Multi-Element Software Revenue at Go-Live & Walkthrough Trap',
        prompt:
          'Document how the end-to-end walkthrough of SO-2025-8812 exposed APP-03’s revenue-mapping error and refuted the CFO’s inquiry-only demand.',
        conditionPlaceholder:
          'Trace SO-2025-8812 (₹960 L booked vs. ₹460 L earned; 18% GST verified) and contrast with CFO’s EX-05 email...',
        criteriaPlaceholder:
          'Cite SA 315 ¶14 & ¶18 (inquiry alone insufficient; walkthrough required), SA 315 ¶27–28 (Significant Risk), and Ind AS 115...',
        effectPlaceholder:
          'Quantify the ₹500.00 L premature revenue overstatement and required Contract Liability reclassification...',
        modelCondition:
          'The CFO urged accepting inquiry plus EX-01 screenshots without a walkthrough (EX-05). Executing an end-to-end walkthrough of real post-go-live contract SO-2025-8812 (EX-04) confirmed APP-02 (18% GST = ₹172.80 L) functioned accurately, but uncovered that APP-03 ("Deferral OFF" after 01 Oct go-live) posted 100% of ₹960.00 L contract value to GL 40100 upfront—even though only ₹460.00 L was earned under Ind AS 115 (₹360 L license + 25% × ₹400 L implementation + ₹0 AMC).',
        modelCriteria:
          'Under SA 315 ¶14 & ¶18, inquiry alone is NEVER sufficient to evaluate control design and implementation; tracing a real transaction end-to-end (walkthrough) is essential. Complex multi-element software revenue at ERP go-live is a Significant Risk under SA 315 ¶27–29 and SA 240 ¶26, governed by Ind AS 115.',
        modelEffect:
          'Revenue is overstated and Contract Liabilities (Deferred Revenue) are understated by ₹500.00 Lakhs (250% of ₹200.00 L materiality) on SO-2025-8812 alone—requiring 100% substantive review of ALL post-go-live multi-element software contracts under SA 330 ¶21.',
      },
      {
        id: 'FND-03',
        title: 'Finding 3 — Significant Risk: Management Override via Weekend Manual Journal Entries',
        prompt:
          'Document the Sunday 29 March 2026 manual override JEs posted by SAP_FIN_99 and combined PBT misstatement.',
        conditionPlaceholder:
          'Detail JE-9901 (₹95 L) and JE-9902 (₹65 L) posted via unrestricted FB50 on Sunday 29 March 2026...',
        criteriaPlaceholder:
          'Cite SA 315 ¶27–28 and SA 240 ¶31–32 (Management Override of Controls as a presumed Significant Risk)...',
        effectPlaceholder:
          'Quantify combined PBT overstatement (₹660.00 L = 330% of materiality) and escalation to Audit Committee...',
        modelCondition:
          'Using the same unrevoked Z_MIG_SAP_ALL profile, Finance Director SAP_FIN_99 bypassed workflow approval on Sunday 29 March 2026 to post two manual FB50 journal entries (EX-03): JE-9901 (₹95.00 L unsupported reversal of accrued subcontractor costs) and JE-9902 (₹65.00 L premature accrual of unbilled April 2026 SaaS renewals) = ₹160.00 Lakhs.',
        modelCriteria:
          'Management override of ERP controls via non-standard manual journal entries is ALWAYS a Significant Risk under SA 315 ¶27–28 and SA 240 ¶31–32, requiring mandatory journal-entry testing and TCWG escalation.',
        modelEffect:
          'Combined with SO-2025-8812’s ₹500.00 L revenue overstatement, Draft PBT (₹4,000.00 L) is overstated by at least ₹660.00 Lakhs (330% of ₹200.00 L Overall Materiality), cutting Adjusted PBT to ₹3,340.00 Lakhs and triggering Audit Committee fraud escalation plus SA 705 warning if unadjusted.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'GITCs vs. Application Controls & Isolating Significant Risks (SA 315 ¶21 & ¶27–28)',
      context:
        'You have reviewed Vindhya’s SAP control matrix (EX-01) and transaction streams (EX-04): biometric server room access, formal IT DRP, ₹5.00 L PO invoice block, 18% GST auto-calc, multi-element software revenue around SAP go-live, ERP manual JE override, routine monthly salaried payroll, and monthly electricity bills.',
      prompt:
        'Which classification accurately separates GITCs from Application Controls AND isolates the true Significant Risks under SA 315?',
      options: [
        {
          id: 'opt-a',
          text: 'Biometrics/DRP/Change-Control = GITCs; ₹5L PO Block/GST/Rev-Map = Application Controls; Go-Live Revenue & Override = Significant Risks.',
        },
        {
          id: 'opt-b',
          text: '₹5L PO Block and 18% GST = GITCs; Biometrics and DRP = Application Controls; all four streams = Significant Risks.',
        },
        {
          id: 'opt-c',
          text: 'Biometrics/DRP = GITCs and PO Block/GST = Application Controls; routine Payroll and Electricity = Significant Risks.',
        },
        {
          id: 'opt-d',
          text: 'Biometrics, DRP, PO Block, and 18% GST uniformly = Application Controls; exclude Management Override unless actual cash theft is already proven.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-04'],
      weight: 1.5,
      standardReference: 'SA 315 ¶21 & ¶27–29; SA 240 ¶26 & ¶31',
      debriefExplanation:
        'Under SA 315 ¶21, **GITCs** (Biometric server room access, IT DRP, privileged access & change management) govern the overall IT environment across all applications, whereas **Application Controls** (₹5.00 L PO invoice block, 18% GST auto-calc, automated revenue mapping) are embedded transaction-level checks inside specific business cycles (P2P / O2C). Under SA 315 ¶27–28 and SA 240, **Significant Risks** focus on complexity, judgment, non-routine go-live cutovers, and fraud/override—isolating Multi-Element Software Revenue at ERP go-live and Management Override of ERP controls, while routine salaried payroll and monthly electricity auto-debits remain Normal Risks.',
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'The SA 315 ¶18 Walkthrough Trap — Inquiry Alone vs. End-to-End Trace',
      context:
        'In EX-05, CFO Meera Krishnan demands that you accept the IT Director’s written inquiry confirmation plus the 31 March SAP Configuration Table (EX-01) instead of performing a live end-to-end walkthrough of a post-go-live sales order and inspecting raw change logs.',
      prompt:
        'Why MUST the auditor reject inquiry alone and perform an end-to-end transaction walkthrough under SA 315 ¶14 & ¶18?',
      options: [
        {
          id: 'opt-a',
          text: 'Inquiry alone is never sufficient (SA 315 ¶14/¶18); tracing SO-2025-8812 proved SAP mis-posted 100% upfront revenue despite working GST.',
        },
        {
          id: 'opt-b',
          text: 'Accept inquiry plus the 31 March config table (EX-01) since IT Director emails corroborate operating effectiveness.',
        },
        {
          id: 'opt-c',
          text: 'Walk through only routine electricity and payroll entries, leaving Ind AS 115 software contracts purely for year-end substantive tests.',
        },
        {
          id: 'opt-d',
          text: 'Rely on the CFO’s representation that SAP controls work, provided the CFO signs an indemnity clause in the SA 580 Management Representation Letter covering go-live errors.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      weight: 1.0,
      standardReference: 'SA 315 ¶14, ¶18 & ¶A66–A68; Ind AS 115',
      debriefExplanation:
        'Under SA 315 ¶14 & ¶18, **inquiry alone is never sufficient** to evaluate the design of a control and determine whether it has been implemented—the auditor MUST combine inquiry with observation, inspection, and tracing real transactions through the information system (a walkthrough). Here, tracing real Sales Order SO-2025-8812 cradle-to-grave (EX-04) proved APP-02 (18% GST = ₹172.80 L) worked accurately while catching APP-03’s ₹500.00 L premature Ind AS 115 revenue overstatement that inquiry alone would have completely missed!',
    },
    {
      id: 'dec-3',
      stage: 'testing',
      title: 'Impact of GITC-03 Super-User Bypass on Automated Application Control Reliance',
      context:
        'EX-01 shows APP-01 (OMR6 ₹5.00 L PO Invoice Block) as "ACTIVE (Hard Block)" on 31 March 2026, and both GITC-01 (Biometric Access) and GITC-02 (IT DRP) tested clean. However, cross-checking EX-02 and EX-03 revealed SAP_FIN_99’s unrevoked Z_MIG_SAP_ALL profile and four temporary OMR6 toggle bypasses.',
      prompt:
        'What is the mandatory audit conclusion regarding reliance on automated Application Control APP-01 under SA 315 ¶21 and SA 330?',
      options: [
        {
          id: 'opt-a',
          text: 'Halt APP-01 reliance: failed GITC-03 lets SAP_FIN_99 bypass controls despite biometrics/DRP; vouch non-PO AP 100% and report under SA 265.',
        },
        {
          id: 'opt-b',
          text: 'Keep relying on APP-01 because OMR6 was bypassed under 50 minutes total and showed ACTIVE on 31 March.',
        },
        {
          id: 'opt-c',
          text: 'Rely on APP-01 because GITC-01 (Biometrics) and GITC-02 (Mumbai DRP) both passed, so 2 of 3 GITCs operated effectively.',
        },
        {
          id: 'opt-d',
          text: 'Treat the four OMR6 toggles as routine post-go-live adjustments requiring only an informal verbal reminder to IT to expire Z_MIG_SAP_ALL next quarter.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      weight: 1.5,
      standardReference: 'SA 315 ¶21; SA 330; SA 265 ¶9',
      debriefExplanation:
        'This is the golden rule of IT auditing under SA 315 ¶21: an automated Application Control is ONLY as reliable as the **Program Change Management and Privileged Access GITCs** protecting it! Even though Biometric Access (GITC-01) and DRP (GITC-02) worked cleanly, and even though OMR6 showed "ACTIVE (Hard Block)" on 31 March 2026, SAP_FIN_99’s unrevoked `Z_MIG_SAP_ALL` profile enabled him to turn the hard block OFF for 12-minute windows, push ₹240.00 Lakhs (> ₹200 L materiality) of non-PO invoices through, and turn it back ON—completely destroying automated control reliance.',
    },
    {
      id: 'dec-4',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — IT Director’s "Clean Year-End Config & Biometric Vault" Pushback',
      context:
        'During the IT audit closing meeting, IT Director Sanjay Verma pushes back on your finding that SAP automated controls cannot be relied upon, offering a partly reasonable technical defence.',
      dialogue: [
        {
          speaker: 'Sanjay Verma',
          role: 'IT Director, Vindhya Enterprise Systems Ltd.',
          statement:
            'Hold on—I admit our Basis team forgot to expire Rajeshwar’s temporary Z_MIG_SAP_ALL go-live role after 15 October. We just revoked it this morning! Look at the big picture: our Hyderabad biometric vault is rock-solid, our DRP passed with a 2-hour RTO, our 18% GST engine (APP-02) calculated every single rupee accurately on SO-2025-8812, and our ₹5L PO block (APP-01) blocked thousands of normal AP clerk postings all year! Why are you throwing out our ENTIRE P2P control reliance just because one executive toggled OMR6 for 48 minutes total across 4 nights?',
        },
      ],
      prompt:
        'Select the most rigorous, standards-compliant refutation of the IT Director’s argument.',
      options: [
        {
          id: 'opt-a',
          text: 'Credit GITC-01/02 and APP-02, but halt APP-01 reliance: 12-min toggles passed ₹240 L non-PO invoices & ₹160 L JEs; April fix cannot cure FY26.',
        },
        {
          id: 'opt-b',
          text: 'Restore full APP-01 reliance since Z_MIG_SAP_ALL is revoked in April, testing only the four flagged invoices.',
        },
        {
          id: 'opt-c',
          text: 'Declare APP-02 (18% GST) and GITC-01 (Biometrics) fraudulent too, issuing a Disclaimer of Opinion without substantive testing.',
        },
        {
          id: 'opt-d',
          text: 'Accept 48 minutes of downtime across 365 days as 99.99% uptime effectiveness, meeting deviation tolerance so P2P substantive sample sizes need not expand.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      weight: 1.5,
      standardReference: 'SA 315 ¶21; SA 330 ¶17; SA 240; SA 265 ¶9',
      debriefExplanation:
        'Sanjay’s argument is partly reasonable—biometrics, DRP, and 18% GST (APP-02) DID work cleanly, and revoking `Z_MIG_SAP_ALL` now is a good forward-looking remediation. However, control effectiveness is measured by **financial-misstatement prevention over the audit period**, NOT "percentage of minutes active"! Turning a vault lock off for 12 minutes four times allowed ₹240.00 Lakhs of non-PO invoices and ₹160.00 Lakhs of Sunday override JEs to bypass every safeguard—requiring full substantive P2P/JE/Revenue testing for FY 2025–26 and written SA 265 escalation to the Audit Committee.',
    },
    {
      id: 'dec-5',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — CFO’s Pushback on Ind AS 115 Deferral & Significant Risk Scope',
      context:
        'CFO Meera Krishnan challenges your proposed ₹500.00 Lakhs revenue deferral on SO-2025-8812 and your plan to perform 100% substantive review of all post-go-live multi-element contracts.',
      dialogue: [
        {
          speaker: 'Meera Krishnan',
          role: 'Chief Financial Officer, Vindhya Enterprise Systems Ltd.',
          statement:
            'Wait—Deccan Telecom signed a non-cancellable ₹960.00 Lakhs contract and already paid our invoice including ₹172.80 Lakhs of GST in cash! Under commercial reality, the sale is locked in—why defer ₹500.00 Lakhs just because implementation and AMC continue over the next 2–3 years? Even if we adjust SO-2025-8812, let’s treat it as an isolated one-off SAP bug so you don’t have to audit our other 18 post-go-live multi-element contracts!',
        },
      ],
      prompt:
        'How must you refute the CFO’s argument under Ind AS 115, SA 315 ¶27–29, and SA 330 ¶21?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject both: under Ind AS 115 defer ₹500 L (earn ₹460 L only); APP-03 is systemic, so SA 330 mandates testing all 18 post-go-live contracts.',
        },
        {
          id: 'opt-b',
          text: 'Allow ₹960 L upfront since billing is non-cancellable and GST was paid, accruing only a small AMC reserve.',
        },
        {
          id: 'opt-c',
          text: 'Adjust ₹500 L solely on SO-2025-8812 and skip the other 18 contracts based on CFO’s written representation.',
        },
        {
          id: 'opt-d',
          text: 'Defer the entire ₹960.00 Lakhs (including the delivered ₹360.00 Lakhs perpetual license) until the 36-month AMC ends in FY 2028–29 for maximum conservatism.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      weight: 1.0,
      standardReference: 'Ind AS 115; SA 315 ¶27–29; SA 330 ¶21; SA 240 ¶26',
      debriefExplanation:
        'Cash receipt + non-cancellable billing creates a **Contract Liability (Deferred Revenue)** under Ind AS 115—NEVER upfront revenue—for unsatisfied performance obligations (75% unperformed implementation = ₹300 L + 100% unearned AMC = ₹200 L → ₹500.00 L deferral; while the delivered license ₹360 L and 25% implementation ₹100 L ARE properly earned!). Moreover, because `APP-03` ("Deferral OFF") is a systemic post-01 Oct SAP configuration error affecting a Significant Risk, SA 330 ¶21 mandates substantive procedures across the ENTIRE population of post-go-live multi-element contracts!',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Written Risk Register — Assertion-Level Risk Register with Mapped IT Controls & Substantive Responses (SA 315 / SA 330)',
      prompt:
        'Prepare a comprehensive **Assertion-Level Risk Register & Control Mapping Matrix** for Vindhya Enterprise Systems Ltd. (FY 2025–26; Overall Materiality: ₹200.00 Lakhs; Performance Materiality: ₹150.00 Lakhs) pursuant to SA 315, SA 330, SA 240, and Ind AS 115. Your Risk Register MUST include:\n' +
        '1. **GITC vs. Application Control Architecture**: Clearly map GITC-01 (Biometric Access — Effective), GITC-02 (IT DRP — Effective), GITC-03 (Privileged Access `Z_MIG_SAP_ALL` — FAILED), APP-01 (`OMR6` ₹5L PO Block — BYPASSED via GITC-03), APP-02 (18% GST — Effective), and APP-03 (O2C Revenue Mapping — DESIGN FAILURE).\n' +
        '2. **Significant Risks Mapped to Exact Assertions**:\n' +
        '   - **SR-01 (Multi-Element Software Revenue at 01 Oct SAP Go-Live)**: Assertions (Occurrence, Cut-off, Accuracy, Classification — Contract Liability), Walkthrough Evidence (`SO-2025-8812`: ₹960 L booked vs. ₹460 L earned = **₹500.00 L overstatement**), and SA 330 substantive response across all post-go-live contracts.\n' +
        '   - **SR-02 (Management Override of ERP Controls — `SAP_FIN_99`)**: Assertions (Occurrence, Completeness, Cut-off across Revenue/Expenses/AP), Evidence (`JE-9901` ₹95 L + `JE-9902` ₹65 L = **₹160.00 L** Sunday override JEs + **₹240.00 L** bypassed non-PO AP invoices via 4 `OMR6` toggles → **₹660.00 L total PBT overstatement**), and SA 240 / SA 330 substantive & TCWG escalation plan.\n' +
        '3. **Normal Risks Mapped to Assertions**: Routine Monthly Salaried Payroll (₹1,120 L — Occurrence/Accuracy) and Monthly Electricity Utility Auto-Debits (₹28 L — Completeness/Accuracy), explaining why they are NOT Significant Risks.\n' +
        '4. **SA 315 ¶14/¶18 Walkthrough Conclusion & SA 265 Governance Note**: State why inquiry alone failed, why control reliance on P2P/Revenue IT controls is halted, and confirm written SA 265 reporting of GITC-03 and APP-03 to the Audit Committee.',
      guidanceNote:
        'Present cleanly by Risk ID (SR-01, SR-02, NR-01, NR-02) with explicit Assertions, Mapped GITCs/App Controls, Walkthrough/Testing Results, Quantified Misstatements, and SA 330 Substantive Responses.',
      recommendedWords: '480–680 words',
      minWordCount: 336,
      modelAnswer: [
        'AUDIT WORKPAPER WP-RA-315 — ASSERTION-LEVEL RISK REGISTER & IT CONTROL MAPPING (FY 2025–26)',
        'Client: Vindhya Enterprise Systems Ltd. | Draft PBT: ₹4,000.00 L | Overall Materiality: ₹200.00 L | Performance Materiality: ₹150.00 L',
        '1. IT Control Architecture & GITC Dependency Summary (SA 315 ¶21):',
        '• GITCs: GITC-01 (Hyderabad Biometric Server Room) = Effective; GITC-02 (Mumbai DRP Failover, 2-hr RTO) = Effective; GITC-03 (Privileged Access & Config Change Control — SUIM/CDHDR) = FAILED (Finance Director SAP_FIN_99 retained unrevoked go-live super-user profile Z_MIG_SAP_ALL through 31 Mar 2026).',
        '• Application Controls: APP-02 (18% GST Auto-Calc, Tax Code S18) = Effective (verified ₹172.80 L on SO-2025-8812); APP-03 (Post-Go-Live Revenue Mapping — "Deferral OFF") = DESIGN FAILURE; APP-01 (OMR6 ₹5.00 L PO-Required Invoice Block) = COMPROMISED / NO RELIANCE (despite showing "ACTIVE" on 31 Mar in EX-01, GITC-03 failure allowed SAP_FIN_99 to toggle OMR6 to Warning four times).',
        '2. SIGNIFICANT RISK REGISTER (SA 315 ¶27–29 & SA 240):',
        '• SR-01 — Complex Multi-Element Software Revenue Around 01 Oct SAP Go-Live (Ind AS 115 & SA 240 ¶26):',
        '  - Assertions at Risk: Occurrence, Cut-off, Accuracy (Revenue GL 40100) & Completeness/Classification (Deferred Revenue / Contract Liabilities).',
        '  - Mapped Controls: APP-03 (Deferral OFF — FAILED Design), APP-02 (18% GST — Effective), GITC-03 (VF01_FORCE_REV — FAILED).',
        '  - Walkthrough Evidence (SA 315 ¶14 & ¶18): Tracing real Sales Order SO-2025-8812 end-to-end (rejecting CFO’s inquiry-only demand) proved SAP posted 100% (₹960.00 L) upfront vs. ₹460.00 L true Ind AS 115 earned revenue (₹360 L delivered license + 25% × ₹400 L implementation + ₹0 AMC) → ₹500.00 L premature revenue overstatement (250% of materiality).',
        '  - SA 330 Substantive Response: Halt O2C revenue control reliance; test 100% of post-01 Oct multi-element software contracts against signed UAT/PMO milestone certificates; require ₹500.00 L Contract Liability adjustment on SO-2025-8812 plus any population errors.',
        '• SR-02 — Management Override of ERP Controls & Privileged Super-User Bypass (SA 240 ¶31–32):',
        '  - Assertions at Risk: Occurrence & Cut-off (Revenue & Expenses), Completeness (Accrued Liabilities), Occurrence/Authorization (AP Disbursements).',
        '  - Mapped Controls: GITC-03 (Privileged Access — FAILED), APP-01 (OMR6 ₹5L PO Block — BYPASSED 4×).',
        '  - Testing Evidence (EX-02/EX-03/EX-04): SAP_FIN_99 toggled OMR6 to Warning 4 times (11–13 min windows) posting ₹240.00 L of non-PO, non-GRN vendor invoices (INV-NP-401 ₹62 L, 402 ₹78 L, 403 ₹45 L, 404 ₹55 L = 120% of materiality), AND posted 2 unapproved Sunday FB50 manual JEs on 29 Mar 2026 (JE-9901 ₹95 L cost reversal + JE-9902 ₹65 L unbilled April renewal = ₹160.00 L). Total identified PBT overstatement = ₹500.00 L + ₹160.00 L = ₹660.00 L (330% of materiality; Adjusted PBT = ₹3,340.00 L).',
        '  - SA 330 Substantive Response: Halt P2P/JE control reliance; 100% forensic vouching of all non-PO invoices > ₹5 L and 100% testing of weekend/super-user/manual JEs via CAATs; immediate written escalation to Audit Committee under SA 240 & SA 265 ¶9.',
        '3. NORMAL RISK REGISTER:',
        '• NR-01 — Routine Monthly Salaried Payroll (₹1,120 L/yr): Assertions: Occurrence, Accuracy. Controls: SAP_PAY_01 standard role + dual HR/Finance approval (verified clean in EX-04). Routine substantive analytics + standard sample check.',
        '• NR-02 — Monthly Electricity Utility Auto-Debits (₹28 L/yr): Assertions: Completeness, Accuracy. Controls: Automated Telangana Discom billing reconciliation (clean in EX-04). Standard analytical review only.',
        '4. Governance Conclusion: Inquiry alone is rejected (SA 315 ¶14/¶18); GITC-03 (Z_MIG_SAP_ALL) and APP-03 (Deferral OFF) will be reported in writing to the Audit Committee as Significant Deficiencies under SA 265 ¶9, and failure to record the ₹660.00 L PBT adjustment triggers a Qualified/Adverse Opinion under SA 705.',
      ],
      keyTerms: [
        { term: 'GITC', aliases: ['Biometric', 'DRP', 'GITC-03', 'Z_MIG_SAP_ALL'], rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: 'Application Control', aliases: ['APP-01', 'OMR6', '18% GST', 'APP-02', 'APP-03'], rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: 'Occurrence', aliases: ['Cut-off', 'Accuracy', 'Completeness', 'Classification'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: 'Ind AS 115', aliases: ['460', '500', 'SO-2025-8812', 'Contract Liability'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: '240', aliases: ['INV-NP-401', 'non-PO', 'bypass', 'SAP_FIN_99'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: '660', aliases: ['160', 'JE-9901', 'JE-9902', 'Management Override'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: 'Normal Risk', aliases: ['payroll', 'electricity'], rubricPointId: 'r1-4', minOccurrences: 1 },
        { term: 'SA 315', aliases: ['walkthrough', 'SA 330', 'SA 265', 'SA 240'], rubricPointId: 'r1-5', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r1-1',
          criterion: 'GITC vs. Application Control Mapping & Dependency Analysis',
          detail: 'Accurately classifies GITC-01/02/03 vs. APP-01/02/03 and explains how GITC-03 (Z_MIG_SAP_ALL) invalidated APP-01 despite clean biometrics, DRP, and 31 March config snapshot.',
          maxPoints: 6,
        },
        {
          id: 'r1-2',
          criterion: 'SR-01 (Multi-Element Software Revenue at Go-Live) Assertion & Ind AS 115 Mapping',
          detail: 'Maps Occurrence/Cut-off/Accuracy/Classification assertions, cites SO-2025-8812 walkthrough (₹960 L booked vs. ₹460 L earned = ₹500 L overstatement; 18% GST verified), and prescribes 100% substantive review of post-go-live contracts.',
          maxPoints: 7,
        },
        {
          id: 'r1-3',
          criterion: 'SR-02 (Management Override & Super-User Bypass) Quantification & Response',
          detail: 'Documents SAP_FIN_99’s 4 OMR6 toggles (₹240 L non-PO AP invoices) + 2 Sunday manual JEs (JE-9901 ₹95 L + JE-9902 ₹65 L = ₹160 L) → ₹660 L PBT overstatement (330% materiality) with SA 240/330 substantive response.',
          maxPoints: 8,
        },
        {
          id: 'r1-4',
          criterion: 'Normal Risk Separation (Payroll & Electricity Utilities)',
          detail: 'Properly separates routine salaried payroll (₹1,120 L) and monthly electricity auto-debits (₹28 L) as Normal Risks with mapped assertions and lean audit responses.',
          maxPoints: 4,
        },
        {
          id: 'r1-5',
          criterion: 'SA 315 Walkthrough Rule, Control Reliance Halt & SA 265 / SA 705 Governance',
          detail: 'Explicitly rejects inquiry alone (SA 315 ¶14/¶18), halts P2P/O2C control reliance, and mandates written Audit Committee reporting under SA 265 ¶9 (plus SA 705 if unadjusted).',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-1',
      title: 'GITCs (Biometric, DRP, Access) vs. Application Controls (₹5L PO Block, 18% GST)',
      summary:
        'Properly separated pervasive GITCs (Hyderabad biometric vault, Mumbai DRP failover, privileged access/change control) from embedded Application Controls (OMR6 ₹5L PO block, VK11 18% GST auto-calc, O2C revenue mapping) under SA 315 ¶21.',
      provingExhibitIds: ['EX-01', 'EX-02'],
      standardReference: 'SA 315 ¶21',
      detectionDecisionIds: ['dec-1'],
      detectionSampleIds: ['SMP-01', 'SMP-03'],
    },
    {
      id: 'iss-2',
      title: 'Hidden Twist — Super-User SAP_FIN_99 Bypassed Automated ₹5L PO Block (₹240.00 Lakhs)',
      summary:
        'Cross-checking EX-01 (showing OMR6 "ACTIVE Hard Block" on 31 March) against EX-02 (Finance Director SAP_FIN_99 retained unrevoked go-live super-user profile Z_MIG_SAP_ALL) and EX-03/EX-04 uncovered 4 temporary 11–13 min OMR6 toggle bypasses posting ₹240.00 Lakhs of non-PO, non-GRN invoices—proving broken GITCs invalidate reliance on automated Application Controls.',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      standardReference: 'SA 315 ¶21; SA 330; SA 265 ¶9',
      detectionDecisionIds: ['dec-3', 'dec-4'],
      detectionCalculationIds: ['calc-3'],
      detectionRequiredExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      detectionSampleIds: ['SMP-02'],
    },
    {
      id: 'iss-3',
      title: 'SA 315 ¶14 & ¶18 Walkthrough Trap — End-to-End Trace of SO-2025-8812 (₹500.00 L Revenue Error)',
      summary:
        'Refused CFO’s inquiry-only shortcut (EX-05); traced real post-go-live contract SO-2025-8812 cradle-to-grave (EX-04), confirming 18% GST (₹172.80 L) functioned accurately while uncovering APP-03’s "Deferral OFF" design flaw that overstated revenue by ₹500.00 Lakhs (₹960 L booked vs. ₹460 L earned under Ind AS 115).',
      provingExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      standardReference: 'SA 315 ¶14, ¶18 & ¶27–28; Ind AS 115; SA 330 ¶21',
      detectionDecisionIds: ['dec-2', 'dec-5'],
      detectionCalculationIds: ['calc-1', 'calc-2'],
      detectionSampleIds: ['SMP-03'],
    },
    {
      id: 'iss-4',
      title: 'Isolating Significant Risks — Go-Live Software Revenue & Management Override (₹660.00 L PBT Impact)',
      summary:
        'Isolated Multi-Element Software Revenue at Go-Live (₹500.00 L) and Management Override via Sunday manual JEs (JE-9901 ₹95 L + JE-9902 ₹65 L = ₹160.00 L) as Significant Risks totaling ₹660.00 Lakhs PBT overstatement (330% of ₹200 L materiality), while keeping routine salaried payroll and electricity utilities as Normal Risks.',
      provingExhibitIds: ['EX-03', 'EX-04'],
      standardReference: 'SA 315 ¶27–29; SA 240 ¶26 & ¶31–32',
      detectionDecisionIds: ['dec-1', 'dec-5'],
      detectionCalculationIds: ['calc-4'],
      detectionSampleIds: ['SMP-04', 'SMP-05'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-1',
      question:
        'Explain the structural relationship between General IT Controls (GITCs) and Automated Application Controls under SA 315: why did Vindhya’s clean biometric vault (GITC-01) and DRP failover (GITC-02) NOT allow the auditor to rely on the ₹5.00 L PO invoice block (APP-01)?',
      standardReference: 'SA 315 ¶21 & ¶A96–A100',
      suggestedAnswer:
        'Automated Application Controls (such as OMR6’s ₹5.00 L PO block or VK11’s 18% GST calculation) operate consistently ONLY when protected by effective **Access Security** and **Program Change Management** GITCs. Physical security (biometrics) and Disaster Recovery (DRP) protect hardware availability and external intrusion, but they do NOT prevent an authorized insider holding an unrevoked `Z_MIG_SAP_ALL` super-user profile from toggling OMR6 off in Production, posting ₹240 L of non-PO invoices, and toggling it back on. Once Logical Access / Change Management GITCs fail, the auditor cannot rely on affected automated Application Controls (even if a year-end config screenshot looks clean) and must expand substantive testing.',
    },
    {
      id: 'fq-2',
      question:
        'Under SA 315 ¶29 and SA 330 ¶21, what TWO mandatory audit actions apply to Significant Risks (such as Vindhya’s post-go-live multi-element software revenue and management override) that do NOT necessarily apply to Normal Risks like electricity bills?',
      standardReference: 'SA 315 ¶29; SA 330 ¶15 & ¶21',
      suggestedAnswer:
        '(1) **Understanding Controls (SA 315 ¶29)**: For every Significant Risk, the auditor MUST obtain an understanding of the entity’s controls—including relevant control activities—specifically addressing that risk (even if the auditor plans to take a purely substantive approach). (2) **Substantive Response (SA 330 ¶21)**: The auditor MUST perform substantive procedures that are specifically responsive to that Significant Risk, and when the approach consists solely of substantive procedures, those procedures MUST include **tests of details** (substantive analytical procedures alone are NEVER sufficient for a Significant Risk!). Additionally, under SA 330 ¶15, if the auditor plans to rely on controls over a Significant Risk, those controls must be tested in the **current period** (cannot rely on prior-year rotation testing!).',
    },
    {
      id: 'fq-3',
      question:
        'During a mid-year ERP migration (like Vindhya’s 01 October 2025 SAP S/4HANA go-live), what specific data-migration audit procedures must the auditor perform beyond testing post-go-live transactions?',
      standardReference: 'SA 315 ¶21; SA 500',
      suggestedAnswer:
        'A mid-year ERP cutover introduces high risk of balance corruption across both the legacy period (01 Apr–30 Sep 2025) and the new SAP period (01 Oct 2025–31 Mar 2026). The auditor must: (1) reconcile 100% of closing Trial Balance and sub-ledger balances (AR, AP, Inventory, Deferred Revenue, Fixed Assets) from the legacy ERP on 30 September 2025 to opening balances loaded into SAP S/4HANA on 01 October 2025 (completeness & accuracy of migration); (2) test legacy-system controls/transactions for H1 separately from SAP controls/transactions for H2; (3) verify mapping tables (like revenue deferral rules in APP-03); and (4) confirm all temporary cutover super-user profiles (like `Z_MIG_SAP_ALL`) were revoked immediately post-cutover.',
    },
  ],
};
