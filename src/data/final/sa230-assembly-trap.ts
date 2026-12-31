import type { FinalCaseDefinition } from './types';

export const SA230_ASSEMBLY_TRAP_CASE: FinalCaseDefinition = {
  id: 'sa230-assembly-trap',
  clientId: 'ca-final-sa230',
  caseCode: 'CAF-SA230-09',
  title: 'SA 230 — The 60-Day Assembly Trap',
  subtitle:
    'Audit Documentation Integrity, Administrative Assembly vs. Substantive Additions, Zero-Deletion & Post-Assembly Modification Memo',
  auditType: 'Statutory Audit — Post-Report File Assembly & Quality Control Review (SA 230 & SQC 1)',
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
    clientName: 'Deccan Precision Forgings Ltd.',
    entityProfile:
      'Listed automotive and heavy industrial forging manufacturer headquartered in Pune, Maharashtra (MSE/LSE listed; subject to NFRA oversight under Section 132 of the Companies Act, 2013). Audited by Gokhale, Deshpande & Co., Chartered Accountants.',
    roleTitle: 'Audit Quality & Documentation Manager',
    reportingPeriod: 'Financial Year Ended 31 March 2026',
    applicableStandards: [
      'SA 230 — Audit Documentation (¶8, ¶10–11, ¶13–16, ¶A21–A23)',
      'SQC 1 — Quality Control for Firms (Still in Force: ICAI deferred SQM 1 & SQM 2 on 31 March 2026 until further notice; ¶57–59, ¶75, ¶82)',
      'SA 560 — Subsequent Events (¶10–17)',
      'SA 450 — Evaluation of Misstatements Identified during the Audit',
      'SA 220 — Quality Control for an Audit of Financial Statements (¶22)',
    ],
    background: [
      'Gokhale, Deshpande & Co., Chartered Accountants signed an Unmodified Independent Auditor’s Report on the FY 2025–26 standalone financial statements of Deccan Precision Forgings Ltd. on 15 May 2026. The firm manages all audit working papers on its cloud Document Management System (AuditVault DMS) under engagement code ENG-DPF-2026.',
      'On 15 July 2026, AuditVault’s automated compliance monitor triggered an escalation to your Audit Quality & Documentation desk after Engagement Partner Engagement Partner Rajeshwar Gokhale logged an urgent IT support ticket (#IT-9042) seeking to unlock the archived file, adjust the archival lock date, insert a newly received external legal confirmation, and finalise a previously held deletion request.',
      'Your mandate is to inspect the complete engagement file index, external confirmation headers, DMS change log, partner emails, and firm quality control policy. Do not rely on calendar dates alone—exercise documentation judgement to separate legitimate administrative assembly from impermissible substantive additions, improper deletions, and post-assembly breaches.',
    ],
    objectives: [
      'Verify the governing Indian quality control standard, exact assembly deadline, elapsed days to the IT unlock request, and the statutory 7-year retention expiry date.',
      'Cross-check the DMS change log against the file index and confirmation metadata to distinguish permitted administrative assembly from impermissible post-report substantive revisions.',
      'Enforce the zero-deletion rule for audit evidence and partner technical dispute documentation while separating genuinely superseded clerical drafts.',
      'Quantify all unadjusted pre-year-end misstatements emerging from post-report confirmations against Overall Materiality (5% of PBT).',
      'Withstand Engagement Partner pushback and draft a complete, compliant Post-Report & Post-Assembly Modification Memorandum under SA 230 ¶16 and ¶13.',
    ],
    financialSnapshot: [
      {
        label: 'FY 2025–26 Revenue',
        value: '₹420.00 Cr',
        sublabel: 'Standalone audited statements',
      },
      {
        label: 'Profit Before Tax (PBT)',
        value: '₹36.00 Cr',
        sublabel: 'Overall Materiality (5%): ₹1.80 Cr',
      },
      {
        label: 'Trade Receivables',
        value: '₹84.00 Cr',
        sublabel: 'Performance Materiality (75%): ₹1.35 Cr',
      },
      {
        label: 'Auditor’s Report Date',
        value: '15 May 2026',
        sublabel: 'Unmodified Opinion | ENG-DPF-2026',
      },
    ],
    partnerMemo:
      'From: Engagement Partner Meenakshi Deshpande, EQCR & Quality Control Partner\nTo: Audit Quality & Documentation Manager\nDate: 15 July 2026, 12:05 IST\n\nAuditVault alerted me to IT Ticket #IT-9042 and a pending deletion order on ENG-DPF-2026. I have placed an immediate administrative freeze on all DMS changes until you review the file index, confirmations pack, change log, and internal emails. Inspect every post-report entry carefully—calendar proximity to the lock date is not the only test. Report back with your quantified findings and a formal draft Post-Report Modification Memo ready for sign-off.',
  },
  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      title: 'Engagement File Index & AuditVault DMS Timestamp Register (ENG-DPF-2026)',
      category: 'File Index',
      date: '15 July 2026',
      summary:
        'Complete working paper register for Deccan Precision Forgings Ltd. (FY 2025–26) showing creation, sign-off, modification, lock, and retention timestamps.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the 15 May 2026 Auditor’s Report date, the 12 May 2026 pre-report sign-off of WP-REV-09A citing Godavari’s confirmation, the unreviewed 22 June 2026 overwrite of WP-AR-01 (v2), the pending deletion flag on WP-REV-09, the 14 July 2026 archive lock, and the erroneous 31 March 2033 retention expiry (45 days short of 15 May 2033).',
      kind: 'table',
      unitNote: 'All timestamps in IST | Engagement Code: ENG-DPF-2026 | FY Ended: 31 March 2026',
      columns: [
        { key: 'wpCode', label: 'WP Code', type: 'text', filterable: true },
        { key: 'title', label: 'Working Paper Title', type: 'text' },
        { key: 'owner', label: 'Preparer / Sign-Off', type: 'text', filterable: true },
        { key: 'signedDate', label: 'Signed / Uploaded', type: 'date' },
        { key: 'version', label: 'Ver.', type: 'text' },
        { key: 'status', label: 'Current DMS Status & Notes', type: 'text' },
      ],
      rows: [
        {
          wpCode: 'WP-AR-01',
          title: 'Trade Receivables Lead Schedule (₹84.00 Cr)',
          owner: 'R. Kulkarni (v1 signed EP; v2 unsigned)',
          signedDate: '22 Jun 2026',
          version: 'v2',
          status: 'v1 signed 13 May 2026; overwritten with v2 on 22 Jun 2026 (no EP/EQCR re-sign-off)',
        },
        {
          wpCode: 'WP-AR-04-DRAFT-v1',
          title: 'Debtors Ageing Scratchpad (unformatted formulas)',
          owner: 'R. Kulkarni (Draft — Unsigned)',
          signedDate: '10 May 2026',
          version: 'v1',
          status: 'Superseded by WP-AR-04-FINAL on 14 May 2026; purged on 28 May 2026',
        },
        {
          wpCode: 'WP-AR-04-FINAL',
          title: 'Final Trade Receivables Ageing Schedule (₹84.00 Cr)',
          owner: 'R. Kulkarni / CA R. Gokhale',
          signedDate: '14 May 2026',
          version: 'Final',
          status: 'Locked 14 Jul 2026; fully reconciled to audited Trial Balance',
        },
        {
          wpCode: 'WP-AR-14',
          title: 'External Balance Confirmation — Godavari Heavy Axles (₹1.50 Cr net)',
          owner: 'R. Kulkarni',
          signedDate: '04 Jun 2026',
          version: 'v1',
          status: 'PDF uploaded 04 Jun 2026; cross-referenced to WP-REV-09A (signed 12 May 2026)',
        },
        {
          wpCode: 'WP-AR-18',
          title: 'External Balance Confirmation — Tungabhadra Auto (₹4.80 Cr book)',
          owner: 'R. Kulkarni',
          signedDate: '22 Jun 2026',
          version: 'v1',
          status: 'PDF uploaded 22 Jun 2026; no partner or EQCR review sign-off recorded',
        },
        {
          wpCode: 'WP-REV-09',
          title: 'Partner Technical Dispute Memo — Godavari ₹3.40 Cr Overdue Exposure',
          owner: 'CA A. Subramanian (Technical Partner)',
          signedDate: '11 May 2026',
          version: 'Final',
          status: 'Flagged for Deletion by EP on 02 Jul 2026 — Placed on Automated QA Hold',
        },
        {
          wpCode: 'WP-REV-09A',
          title: 'Dispute Resolution & ECL Memo (₹1.90 Cr ECL booked; ₹1.50 Cr confirmed)',
          owner: 'CA R. Gokhale & CA A. Subramanian',
          signedDate: '12 May 2026',
          version: 'Final',
          status: 'Signed 12 May 2026 19:15 IST; explicitly cites Godavari CFO 12 May email confirmation',
        },
        {
          wpCode: 'WP-EQCR-01',
          title: 'EQCR Completion & Pre-Release Sign-Off Checklist',
          owner: 'CA M. Deshpande (EQCR Partner)',
          signedDate: '14 May 2026',
          version: 'Final',
          status: 'Signed 14 May 2026 (prior to Auditor’s Report date); Locked 14 Jul 2026',
        },
        {
          wpCode: 'WP-REP-01',
          title: 'Signed Independent Auditor’s Report — FY 2025–26 (Unmodified)',
          owner: 'CA R. Gokhale (Engagement Partner)',
          signedDate: '15 May 2026',
          version: 'Final',
          status: 'Executed & released 15 May 2026; UDIN generated 15 May 2026',
        },
        {
          wpCode: 'WP-ARC-01',
          title: 'Final Audit File Assembly Lock & Retention Certificate',
          owner: 'AuditVault System / QA Desk',
          signedDate: '14 Jul 2026',
          version: 'Final',
          status: 'Locked 14 Jul 2026 18:00 IST | Auto-Retention Expiry set to: 31 Mar 2033',
        },
      ],
      footnote:
        'AuditVault Retention Config Note: Default template computes 7-year retention from Financial Year-End Date (31 March 2026 → 31 March 2033) unless manually overridden to the Auditor’s Report Date.',
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      title: 'External Confirmations & Email Metadata Pack (Debtors & Legal Counsel)',
      category: 'Confirmations',
      date: '15 July 2026',
      summary:
        'Verbatim confirmation responses and authentic email receipt timestamps for Godavari Heavy Axles, Tungabhadra Auto Components, and Desai & Joshi Advocates.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves the hidden twist and misstatement totals: Godavari’s ₹1.50 Cr confirmation was received on 12 May 2026 (pre-report), whereas Tungabhadra’s confirmation arrived on 19 June 2026 revealing a ₹2.20 Cr pre-year-end dispute (Debit Note DN-418 dated 26 March 2026), and Desai & Joshi’s legal letter arrived on 15 July 2026 disclosing an unrecorded ₹0.95 Cr adjudication demand dated 29 March 2026.',
      kind: 'document',
      issuer: 'Third-Party Confirming Parties (Verified Email Headers)',
      referenceNo: 'CONF-PACK-DPF-2026',
      sections: [
        {
          heading: '1. Debtor Confirmation A — Godavari Heavy Axles Pvt. Ltd. (Filed as WP-AR-14)',
          paragraphs: [
            'Email Header Metadata: From: cfo@godavariheavyaxles.in | To: rohan.kulkarni@gdcoca.in | Received Timestamp: 12 May 2026, 16:42 IST | Original Request Sent: 08 May 2026.',
            'Confirmation Text: "Reference your audit balance confirmation request for Deccan Precision Forgings Ltd. as at 31 March 2026. Out of gross invoices totalling ₹3.40 Crore, our quality claim of ₹1.90 Crore has been mutually settled via Settlement Deed dated 11 May 2026. We hereby confirm the remaining undisputed net payable balance of ₹1.50 Crore, scheduled for remittance by 30 June 2026."',
            'Audit Trail Verification: Per WP-REV-09A (signed 12 May 2026 at 19:15 IST by Engagement Partner Rajeshwar Gokhale and Engagement Partner Arvind Subramanian), Deccan booked an Expected Credit Loss / quality allowance of ₹1.90 Crore in FY 2025–26, bringing net carrying value to ₹1.50 Crore. Both partners reviewed this 16:42 IST email during their 18:00 IST call on 12 May 2026; Manager Rohan Kulkarni exported the email to PDF and uploaded it to WP-AR-14 on 04 June 2026.',
          ],
        },
        {
          heading: '2. Debtor Confirmation B — Tungabhadra Auto Components Ltd. (Filed as WP-AR-18)',
          paragraphs: [
            'Email Header Metadata: From: accounts.head@tungabhadraauto.in | To: rohan.kulkarni@gdcoca.in | Received Timestamp: 19 June 2026, 11:18 IST | Original Request Sent: 08 May 2026 (2nd reminder sent 09 June 2026).',
            'Confirmation Text: "We are unable to confirm the balance of ₹4.80 Crore stated in Deccan Precision Forgings Ltd.’s books as at 31 March 2026. Our confirmed payable balance as at 31 March 2026 is ₹2.60 Crore only. The difference of ₹2.20 Crore represents Debit Note No. DN-418 dated 26 March 2026 for 1,420 rejected forged axle shafts returned to Deccan’s Chakan plant under Lorry Receipts MH-12-TR-8841 and MH-12-TR-8842 (acknowledged by Deccan’s gate inward register on 29 March 2026)."',
            'Prior Audit File Note: On 13 May 2026 (WP-AR-01 v1), prior to receiving any written reply from Tungabhadra, the engagement team had recorded the full ₹4.80 Crore balance as "verified via management representation; confirmation awaited." On 22 June 2026, WP-AR-01 v1 was overwritten with v2 adding a single line: "Management expects commercial settlement in Q2 FY27; no FY26 adjustment." No inspection of Debit Note DN-418 or the 29 March inward gate log was performed.',
          ],
        },
        {
          heading: '3. External Legal Counsel Confirmation — Desai & Joshi Advocates (Unfiled — Received 15 July 2026)',
          paragraphs: [
            'Email Header Metadata: From: senior.partner@desaijoshiadvocates.in | To: rohan.kulkarni@gdcoca.in; rajeshwar.gokhale@gdcoca.in | Received Timestamp: 15 July 2026, 09:40 IST | Original Request Sent: 09 May 2026 (delayed due to High Court summer recess).',
            'Confirmation Text: "In response to your statutory audit inquiry regarding pending litigation and regulatory demands against Deccan Precision Forgings Ltd. as at 31 March 2026: Please note that the Commissioner of Central Excise & Customs, Pune passed Adjudication Order No. ADJ/PUNE/2026/114 dated 29 March 2026 confirming a duty shortfall and statutory penalty demand of ₹0.95 Crore relating to FY 2023–24 input credit claims. In our legal opinion, the liability is probable and an appeal before CESTAT requires mandatory pre-deposit."',
            'Financial Statement Verification: Note 34 (Contingent Liabilities & Provisions) of the audited FY 2025–26 financial statements records ₹0.00 Crore provision and ₹0.00 Crore contingent liability disclosure for Order ADJ/PUNE/2026/114.',
          ],
        },
      ],
      footerNote:
        'All email headers authenticated via AuditVault DKIM/SPF verification logs. Financial figures expressed in ₹ Crore.',
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      title: 'AuditVault DMS Post-Report Change & Audit Trail Log',
      category: 'Change Log',
      date: '15 July 2026',
      summary:
        'Immutable system log of every addition, modification, deletion, lock, and IT ticket recorded on ENG-DPF-2026 from 15 May 2026 through 15 July 2026.',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures all six post-report events (CHG-01 through CHG-06) with neutral system descriptions, proving the exact dates and actors behind permitted assembly (CHG-01, CHG-02) versus breaches (CHG-03 overwrite, CHG-04 deletion order, CHG-05 retention bug, CHG-06 backdate ticket).',
      kind: 'table',
      unitNote: 'System Log Export — Engagement ENG-DPF-2026 | Auditor’s Report Date: 15 May 2026',
      columns: [
        { key: 'logId', label: 'Log ID', type: 'text', filterable: true },
        { key: 'timestamp', label: 'Event Date & Time (IST)', type: 'text' },
        { key: 'wpRef', label: 'Target WP / File', type: 'text', filterable: true },
        { key: 'action', label: 'DMS Action', type: 'text', filterable: true },
        { key: 'actor', label: 'Initiated By', type: 'text' },
        { key: 'narration', label: 'User / System Narration', type: 'text' },
      ],
      rows: [
        {
          logId: 'CHG-01',
          timestamp: '28 May 2026, 14:22',
          wpRef: 'WP-AR-04-DRAFT-v1',
          action: 'DELETE',
          actor: 'R. Kulkarni (Manager)',
          narration:
            'Removed unsigned formatting scratchpad superseded on 14 May 2026 by signed WP-AR-04-FINAL (₹84.00 Cr tied to TB).',
        },
        {
          logId: 'CHG-02',
          timestamp: '04 Jun 2026, 11:05',
          wpRef: 'WP-AR-14',
          action: 'ADD & CROSS-REF',
          actor: 'R. Kulkarni (Manager)',
          narration:
            'Uploaded external balance confirmation PDF (Godavari Heavy Axles, ₹1.50 Cr) and cross-referenced to WP-REV-09A.',
        },
        {
          logId: 'CHG-03',
          timestamp: '22 Jun 2026, 17:40',
          wpRef: 'WP-AR-18 & WP-AR-01',
          action: 'ADD & OVERWRITE (v1→v2)',
          actor: 'R. Kulkarni (Manager)',
          narration:
            'Administrative collation: uploaded balance confirmation PDF (Tungabhadra Auto, ₹4.80 Cr book) and updated WP-AR-01 to v2.',
        },
        {
          logId: 'CHG-04',
          timestamp: '02 Jul 2026, 16:10',
          wpRef: 'WP-REV-09',
          action: 'DELETE REQUEST (QA HOLD)',
          actor: 'CA R. Gokhale (EP)',
          narration:
            'Requested permanent deletion of 11 May 2026 Technical Dispute Memo prior to archive lock; superseded by WP-REV-09A.',
        },
        {
          logId: 'CHG-05',
          timestamp: '14 Jul 2026, 18:00',
          wpRef: 'ENG-DPF-2026 (WP-ARC-01)',
          action: 'FINAL ARCHIVE LOCK',
          actor: 'AuditVault System',
          narration:
            'Engagement file locked automatically upon expiry of assembly window; retention expiry calculated as 31 Mar 2033.',
        },
        {
          logId: 'CHG-06',
          timestamp: '15 Jul 2026, 11:25',
          wpRef: 'ENG-DPF-2026 (IT #9042)',
          action: 'UNLOCK & BACKDATE REQ.',
          actor: 'CA R. Gokhale (EP)',
          narration:
            'Ticket #IT-9042: Request to unlock archive, set lock timestamp to 13 Jul 2026, insert Desai & Joshi legal letter, and purge WP-REV-09.',
        },
      ],
      footnote:
        'AuditVault logs cannot be edited by engagement personnel. Pending QA holds (CHG-04 and CHG-06) require written clearance from Audit Quality & Documentation Manager.',
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      title: 'Internal Email Thread — Partner Instructions on File Cleanup & Ticket #IT-9042',
      category: 'Correspondence',
      date: '15 July 2026',
      summary:
        'Three internal emails between Engagement Partner Engagement Partner Rajeshwar Gokhale, Audit Manager Rohan Kulkarni, and IT Support regarding WP-REV-09, Tungabhadra, and the 15 July archive unlock.',
      isKeyEvidence: true,
      evidenceRationale:
        'Demonstrates intent to purge partner disagreement evidence (WP-REV-09), reveals the erroneous claim that SQM 1 replaced SQC 1 in April 2026, exposes the quiet burial of Tungabhadra’s 19 June confirmation, and documents the improper instruction to backdate the locked file to 13 July 2026.',
      kind: 'email',
      subject: 'RE: ENG-DPF-2026 File Assembly Cleanup & Late Legal Letter (URGENT)',
      thread: [
        {
          id: 'msg-1',
          from: 'Engagement Partner Rajeshwar Gokhale (Engagement Partner)',
          to: 'Rohan Kulkarni (Audit Manager)',
          cc: 'Audit Quality Desk',
          timestamp: '02 July 2026, 15:55 IST',
          body: [
            'Rohan — With NFRA inspection cycles intensifying this year, we must make sure ENG-DPF-2026 looks crisp before lock. Please permanently delete WP-REV-09 (Arvind’s 11 May technical objection memo on Godavari).',
            'We are well inside the 60-day assembly period, and SA 230 lets us discard superseded drafts. Arvind and I already settled the matter in WP-REV-09A after the client booked ₹1.90 Cr ECL—keeping his raw initial disagreement memo just creates unnecessary noise. Besides, I read that ICAI replaced SQC 1 with SQM 1 from April 2026 with more flexible risk-based documentation rules.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Rohan Kulkarni (Audit Manager)',
          to: 'Engagement Partner Rajeshwar Gokhale (Engagement Partner)',
          timestamp: '15 July 2026, 10:30 IST',
          body: [
            'Sir — Two quick updates. First, AuditVault put an automated QA hold on deleting WP-REV-09, and the file auto-locked yesterday evening at 18:00 IST. Second, Desai & Joshi Advocates finally emailed their legal confirmation at 09:40 IST this morning disclosing a ₹0.95 Cr excise/customs adjudication order from 29 March 2026.',
            'Earlier on 22 June, when Tungabhadra’s confirmation arrived showing a ₹2.20 Cr dispute, I uploaded it under WP-AR-18 and updated WP-AR-01 to v2 inside the 60-day window so we would not have to disturb the signed report. How should we handle today’s legal confirmation now that the file is locked?',
          ],
        },
        {
          id: 'msg-3',
          from: 'Engagement Partner Rajeshwar Gokhale (Engagement Partner)',
          to: 'IT Helpdesk (AuditVault Admin)',
          cc: 'Rohan Kulkarni; Audit Quality Desk',
          timestamp: '15 July 2026, 11:15 IST',
          body: [
            'IT Team — Raising urgent Ticket #IT-9042 for ENG-DPF-2026. The external advocate’s letter arrived barely 16 hours after last evening’s lock because of court recess, and ₹0.95 Cr is well below our ₹1.80 Cr materiality anyway.',
            'Please temporarily unlock ENG-DPF-2026, roll the system archival timestamp back to 13 July 2026, allow Rohan to upload the legal confirmation and execute the pending deletion of WP-REV-09, and then re-lock. I do not want a messy Post-Report Modification Memo sitting on top of the file for a one-day administrative delay.',
          ],
          attachmentLabel: 'Ticket_IT_9042_Unlock_Request.pdf',
        },
      ],
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      title: 'Firm Quality Control Manual — Section 7: Audit Documentation & Archival (SQC 1 Edition)',
      category: 'Firm Policy & Standards',
      date: '02 April 2026',
      summary:
        'Authoritative firm policy reflecting ICAI’s 31 March 2026 deferral of SQM 1 & SQM 2, SA 230 assembly limits, zero-deletion mandate, retention computation, and post-assembly modification memos.',
      isKeyEvidence: true,
      evidenceRationale:
        'Confirms SQC 1 remains in force (ICAI deferred SQM 1 & SQM 2 on 31 March 2026 until further notice) and sets out the binding SA 230 ¶11, ¶13–16, ¶A21–A23 rules on administrative assembly, zero deletion, 7-year retention from report date, and mandatory modification memos.',
      kind: 'document',
      issuer: 'Gokhale, Deshpande & Co., CAs — National Quality Control Board',
      referenceNo: 'GDC-QCM-SEC7-2026',
      sections: [
        {
          heading: '7.1 Governing Quality Control Standard in India (Update Effective 01 April 2026)',
          paragraphs: [
            'IMPORTANT REGULATORY NOTICE: On 31 March 2026, the Institute of Chartered Accountants of India (ICAI) formally deferred the implementation of SQM 1 and SQM 2 until further notice. Accordingly, SQC 1 ("Quality Control for Firms that Perform Audits and Reviews of Historical Financial Information, and Other Assurance and Related Services Engagements") remains fully in force for all statutory audits performed by the firm. Partners and staff shall NOT cite SQM 1 as superseding SQC 1.',
          ],
        },
        {
          heading: '7.2 Final Audit File Assembly Window & Permitted Administrative Changes (SA 230 ¶14, ¶A21–A22 & SQC 1 ¶75)',
          paragraphs: [
            'The engagement team shall assemble the final audit file on a timely basis—ordinarily not more than 60 calendar days after the date of the auditor’s report. Completion of assembly is strictly an administrative process that does NOT involve the performance of new audit procedures or the drawing of new conclusions.',
            'Permitted administrative changes during the 60-day window (SA 230 ¶A22) are restricted to: (a) deleting or discarding genuinely superseded drafts (e.g., formatting scratchpads replaced before sign-off); (b) sorting, collating, and cross-referencing working papers; (c) signing off on file assembly completion checklists; and (d) documenting audit evidence that was obtained, discussed, and agreed with relevant members of the engagement team BEFORE the date of the auditor’s report.',
          ],
        },
        {
          heading: '7.3 Zero-Deletion Integrity & Partner Differences of Opinion (SA 230 ¶11, ¶15 & SQC 1 ¶57–59)',
          paragraphs: [
            'Substantive audit evidence, records of inconsistencies with final conclusions (SA 230 ¶11), and memoranda documenting differences of opinion between engagement partners, technical reviewers, or EQCR (SQC 1 ¶57–59; SA 220 ¶22) are NEVER "superseded drafts." Deleting or purging them—whether before or after the 60-day lock—is strictly prohibited. Both the initial objection and the final resolution rationale must remain permanently preserved.',
            'After assembly of the final audit file is completed, audit documentation of ANY nature shall NOT be deleted or discarded before the end of the retention period (SA 230 ¶15).',
          ],
        },
        {
          heading: '7.4 Minimum Retention Period (SA 230 ¶A23 & SQC 1 ¶82)',
          paragraphs: [
            'The retention period for audit engagements ordinarily is no shorter than seven (7) years from the DATE OF THE AUDITOR’S REPORT (or, if later, the date of the group auditor’s report). Measuring 7 years from the financial year-end date is non-compliant and creates an unlawful retention shortfall.',
          ],
        },
        {
          heading: '7.5 Post-Assembly Modifications (SA 230 ¶16) & Post-Report New Procedures/Facts (SA 230 ¶13)',
          paragraphs: [
            'IT unlocking or backdating of a locked audit file is a gross professional misconduct offence. Where it becomes necessary to modify existing documentation or add new documentation AFTER final assembly (SA 230 ¶16), the original locked file must remain intact and a formal Post-Assembly Modification Memo must document: (a) the specific reasons for making the changes; and (b) when and by whom they were made and reviewed.',
            'Furthermore, where exceptional circumstances after the date of the auditor’s report cause the auditor to perform new or additional procedures or draw new conclusions (e.g., late evidence of pre-year-end material misstatements under SA 560), SA 230 ¶13 mandates documenting: (a) the circumstances encountered; (b) the new or additional audit procedures performed, audit evidence obtained, and conclusions reached, and their effect on the auditor’s report; and (c) when and by whom the resulting changes to audit documentation were made and reviewed.',
          ],
        },
      ],
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      title: 'Pune Office AuditVault Cloud Storage & Server Utilisation Report (Q1 FY 2026–27)',
      category: 'IT Operations (Routine)',
      date: '10 July 2026',
      summary:
        'Quarterly IT infrastructure metrics showing AuditVault server uptime, disk usage across client engagements, and annual cloud subscription billing.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant operational distractor. Server uptime, gigabyte consumption, and SaaS subscription fees have no bearing on SA 230 documentation compliance, the hidden assembly twist, or unadjusted misstatements.',
      kind: 'table',
      unitNote: 'Quarterly Infrastructure Summary — Pune Practice Office',
      columns: [
        { key: 'metric', label: 'Infrastructure Metric', type: 'text' },
        { key: 'value', label: 'Q1 FY27 Reading', type: 'text' },
        { key: 'benchmark', label: 'Firm SLA Target', type: 'text' },
        { key: 'remarks', label: 'IT Operations Remarks', type: 'text' },
      ],
      rows: [
        {
          metric: 'AuditVault Cloud Uptime',
          value: '99.97%',
          benchmark: '≥ 99.90%',
          remarks: 'No unplanned downtime during May–July 2026',
        },
        {
          metric: 'ENG-DPF-2026 Storage Footprint',
          value: '1.84 GB',
          benchmark: '≤ 10.00 GB / client',
          remarks: 'Within standard listed-client allocation',
        },
        {
          metric: 'Encrypted Offsite Backup Frequency',
          value: 'Every 6 Hours',
          benchmark: 'Daily',
          remarks: 'Mumbai & Hyderabad geo-redundant vaults active',
        },
        {
          metric: 'Annual AuditVault Enterprise Licence',
          value: '₹4.20 Lakhs',
          benchmark: '₹4.50 Lakhs budget',
          remarks: 'Renewed cleanly through March 2027',
        },
      ],
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      title: 'Deccan Precision Forgings Ltd. — Press Release: Chakan Solar Plant & ISO 14001 Award',
      category: 'Client Press Release',
      date: '05 June 2026',
      summary:
        'Public corporate communications announcement regarding rooftop solar commissioning and environmental management certification at the client’s Chakan factory.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. A post-year-end sustainability award and solar commissioning press release has no impact on FY 2025–26 audit documentation assembly, receivables, legal claims, or SA 230 compliance.',
      kind: 'document',
      issuer: 'Deccan Precision Forgings Ltd. — Corporate Communications',
      referenceNo: 'DPFL/PR/2026-27/04',
      sections: [
        {
          heading: 'Chakan Facility Achieves 1.2 MW Rooftop Solar Milestone',
          paragraphs: [
            'Pune, 05 June 2026 — Deccan Precision Forgings Ltd. announced the commissioning of a 1.2 MW rooftop solar array at its Chakan forging unit, expected to offset 18% of plant grid power usage starting Q2 FY 2026–27. Capital expenditure of ₹5.40 Crore was contracted and incurred entirely in May 2026.',
            'The facility was simultaneously re-certified under ISO 14001:2015 environmental standards with zero non-conformities reported by the external environmental registrar.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Calendar Days Elapsed to IT Unlock Request (15 July 2026)',
      prompt:
        'Using the Auditor’s Report date in EX-01 (Day 0) and the date of Ticket #IT-9042 in EX-03/EX-04, calculate the exact number of calendar days elapsed from the Auditor’s Report date to 15 July 2026.',
      formatHint: 'Enter a whole number of calendar days (e.g., 45)',
      unitLabel: 'days',
      suffix: ' days',
      expectedValue: 61,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['EX-01', 'EX-03', 'EX-04', 'EX-05'],
      solutionSteps:
        'Auditor’s Report Date (EX-01, WP-REP-01) = 15 May 2026 (Day 0). Remaining days in May 2026 = 31 − 15 = 16 days. Days in June 2026 = 30 days (cumulative = 46 days as of 30 June). Day 60 (assembly deadline) = 14 July 2026 (46 + 14 = 60). Ticket #IT-9042 on 15 July 2026 = 46 + 15 = 61 calendar days after the Auditor’s Report date (post-lockdown).',
    },
    {
      id: 'calc-2',
      stage: 'risk-materiality',
      title: 'Minimum 7-Year Retention Shortfall in AuditVault DMS (Days)',
      prompt:
        'Compare the auto-populated retention expiry date in EX-01 (WP-ARC-01) against the mandatory 7-year minimum retention rule in EX-05 (measured from the Auditor’s Report date under SA 230 ¶A23 and SQC 1). Calculate how many calendar days short the DMS retention setting falls.',
      formatHint: 'Enter a whole number of calendar days (e.g., 30)',
      unitLabel: 'days',
      suffix: ' days',
      expectedValue: 45,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['EX-01', 'EX-03', 'EX-05'],
      solutionSteps:
        'Under SA 230 ¶A23 and SQC 1 ¶82, minimum retention is 7 years from the Date of the Auditor’s Report (15 May 2026) → 15 May 2033. AuditVault DMS (EX-01, WP-ARC-01) mistakenly calculated 7 years from FY-end (31 March 2026) → 31 March 2033. Shortfall from 31 March 2033 to 15 May 2033 = 30 days in April 2033 + 15 days in May 2033 = 45 calendar days.',
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Total Unadjusted Pre-Year-End Misstatements from Post-Report Confirmations (₹ Crore)',
      prompt:
        'From the external confirmations in EX-02 (cross-checked against booked provisions in EX-01), compute the aggregate unadjusted FY 2025–26 misstatements (overstated receivables plus unrecorded probable liabilities) in ₹ Crore.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 1.45)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: ' Cr',
      expectedValue: 3.15,
      tolerance: 0.02,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-02'],
      solutionSteps:
        '1) Godavari Heavy Axles: ₹3.40 Cr gross − ₹1.90 Cr ECL already booked prior to signing (WP-REV-09A) = ₹1.50 Cr net carrying value, matching 12 May confirmation → ₹0.00 Cr unadjusted.\n2) Tungabhadra Auto Components (EX-02, 19 June): ₹4.80 Cr ledger balance − ₹2.60 Cr confirmed = ₹2.20 Cr unrecorded pre-year-end Debit Note DN-418 (26 March 2026).\n3) Desai & Joshi Advocates (EX-02, 15 July): ₹0.95 Cr unrecorded probable customs/excise demand (Order ADJ/PUNE/2026/114 dated 29 March 2026).\nTotal Unadjusted Misstatements = ₹0.00 + ₹2.20 + ₹0.95 = ₹3.15 Crore.',
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Aggregate Unadjusted Misstatements as % of Overall Materiality',
      prompt:
        'Using Overall Materiality (5% of FY 2025–26 PBT of ₹36.00 Cr) and your total unadjusted misstatements from EX-02, compute the aggregate unadjusted misstatements as a percentage of Overall Materiality.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 120.50)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 175,
      tolerance: 0.5,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-02'],
      solutionSteps:
        'Overall Materiality = 5% × ₹36.00 Cr = ₹1.80 Cr. Aggregate Unadjusted Misstatements = ₹3.15 Cr (₹2.20 Cr Tungabhadra receivable overstatement + ₹0.95 Cr unrecorded legal demand). Percentage of Overall Materiality = (₹3.15 Cr ÷ ₹1.80 Cr) × 100 = 175.00% (also 8.75% of PBT).',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Inspect the six post-report DMS events from EX-03. Select at least 4 high-risk items (or all 6 for full coverage) to vouch their underlying timestamps, email headers, and working paper integrity, then record structured Condition / Criteria / Effect findings below.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'SMP-01',
        referenceCode: 'CHG-01 (28 May 2026)',
        area: 'Superseded Draft Deletion',
        description: 'Deletion of WP-AR-04-DRAFT-v1 (Debtors Ageing Scratchpad) by Manager R. Kulkarni.',
        recordedAmountLabel: 'WP-AR-04-FINAL: ₹84.00 Cr',
        vouchingResult:
          'Vouched against EX-01 & EX-03: WP-AR-04-DRAFT-v1 was an unsigned working scratchpad with formatting/formula glitches created 10 May 2026 and fully superseded prior to report sign-off by signed WP-AR-04-FINAL (14 May 2026, reconciled to ₹84.00 Cr Trial Balance). Deleted 13 days after report date within the assembly window.',
        linkedExhibitId: 'EX-01',
        hasException: false,
      },
      {
        id: 'SMP-02',
        referenceCode: 'CHG-02 (04 Jun 2026)',
        area: 'Debtor Confirmation Upload',
        description: 'Upload of WP-AR-14 (Godavari Heavy Axles confirmation PDF) & link to WP-REV-09A.',
        recordedAmountLabel: '₹1.50 Cr net confirmed',
        vouchingResult:
          'Vouched against EX-01 & EX-02: DKIM-verified email header confirms Godavari CFO sent this exact ₹1.50 Cr confirmation on 12 May 2026 at 16:42 IST (3 days before the 15 May report date). WP-REV-09A (signed 12 May 2026 at 19:15 IST by both EP and Technical Partner) explicitly records that this confirmation was reviewed and agreed before sign-off. Uploaded into DMS 20 days post-report.',
        linkedExhibitId: 'EX-02',
        hasException: false,
      },
      {
        id: 'SMP-03',
        referenceCode: 'CHG-03 (22 Jun 2026)',
        area: 'Debtor Confirmation & WP Overwrite',
        description: 'Upload of WP-AR-18 (Tungabhadra Auto) & overwrite of WP-AR-01 (v1 → v2).',
        recordedAmountLabel: '₹4.80 Cr book vs. ₹2.60 Cr conf.',
        vouchingResult:
          'Vouched against EX-01, EX-02 & EX-03: Email header proves Tungabhadra’s reply arrived on 19 June 2026 (35 days AFTER the 15 May report date) and disputed ₹2.20 Cr via Debit Note DN-418 dated 26 March 2026 (goods returned 29 March 2026). Manager overwrote signed WP-AR-01 v1 with unsigned v2 on 22 June 2026 ("Q2 settlement; no adjustment"), omitting SA 230 ¶13 documentation, SA 560 escalation, and EP/EQCR sign-off.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'SMP-04',
        referenceCode: 'CHG-04 (02 Jul 2026)',
        area: 'Partner Dispute Memo Deletion Order',
        description: 'EP request to permanently purge WP-REV-09 (CA A. Subramanian’s 11 May Dispute Memo).',
        recordedAmountLabel: '₹3.40 Cr exposure memo',
        vouchingResult:
          'Vouched against EX-01, EX-03 & EX-04: WP-REV-09 is a signed technical partner disagreement memo documenting an inconsistency on a ₹3.40 Cr overdue debtor. EP instructed permanent deletion on 02 July 2026 claiming SA 230 allows discarding superseded notes and citing SQM 1. Automated QA hold blocked execution.',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
      {
        id: 'SMP-05',
        referenceCode: 'CHG-05 (14 Jul 2026)',
        area: 'Final File Lock & Retention Timer',
        description: 'Automated archive lock certificate (WP-ARC-01) and 7-year retention expiry date.',
        recordedAmountLabel: 'Expiry set: 31 Mar 2033',
        vouchingResult:
          'Vouched against EX-01 & EX-05: Archive lock occurred on 14 July 2026 at 18:00 IST (exact 60th calendar day from 15 May 2026 report date). However, AuditVault computed 7-year retention from FY-end (31 March 2026 → 31 March 2033) instead of the Auditor’s Report date (15 May 2026 → 15 May 2033), creating a 45-day retention shortfall.',
        linkedExhibitId: 'EX-01',
        hasException: true,
      },
      {
        id: 'SMP-06',
        referenceCode: 'CHG-06 (15 Jul 2026)',
        area: 'Post-Lockdown Unlock & Backdate Ticket',
        description: 'IT Ticket #IT-9042 to unlock file, backdate lock to 13 July 2026, and add legal letter.',
        recordedAmountLabel: '₹0.95 Cr legal demand',
        vouchingResult:
          'Vouched against EX-02, EX-03 & EX-04: External counsel’s letter arrived 15 July 2026 (61 days post-report, after archive lock) disclosing probable ₹0.95 Cr adjudication demand (Order ADJ/PUNE/2026/114 dated 29 March 2026). EP instructed IT to unlock the file, backdate the lock timestamp to 13 July 2026, bypass a Modification Memo, and complete WP-REV-09 deletion.',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-1',
        title: 'Finding 1 — Assembly Window Judgement: CHG-02 vs. CHG-03',
        prompt:
          'Document the Condition, Criteria, and Effect separating CHG-02 (Godavari WP-AR-14) from CHG-03 (Tungabhadra WP-AR-18 & WP-AR-01 v2).',
        conditionPlaceholder:
          'State what cross-checking EX-01, EX-02, and EX-03 revealed about both uploads and their underlying receipt/agreement dates...',
        criteriaPlaceholder:
          'Cite SA 230 ¶14, ¶A22, ¶13, and SA 560 rules governing administrative assembly vs. new post-report evidence...',
        effectPlaceholder:
          'State the materiality impact against Overall Materiality and the required remediation on WP-AR-01 and the issued report...',
        modelCondition:
          'While CHG-02 (04 June) merely archived Godavari’s ₹1.50 Cr confirmation already received and agreed on 12 May before report sign-off (WP-REV-09A), CHG-03 (22 June) inserted Tungabhadra’s 19 June post-report reply revealing an unrecorded ₹2.20 Cr pre-year-end Debit Note (DN-418, 26 March 2026) and silently overwrote signed WP-AR-01 v1 with unsigned v2.',
        modelCriteria:
          'SA 230 ¶14 and ¶A22 restrict the 60-day assembly window to administrative tasks (including documenting evidence obtained, discussed, and agreed before the report date—validating CHG-02). Performing new procedures or evaluating new post-report evidence requires SA 230 ¶13 documentation and SA 560 subsequent-events action.',
        modelEffect:
          'Disguising CHG-03 as administrative assembly concealed a standalone material misstatement of ₹2.20 Cr (122.22% of ₹1.80 Cr Overall Materiality), destroyed original signed evidence (WP-AR-01 v1), and bypassed mandatory SA 560 discussions with management/TCWG on revising FY 2025–26 financials.',
      },
      {
        id: 'find-2',
        title: 'Finding 2 — Zero-Deletion Rule & Partner Technical Dispute Trail (CHG-01 vs. CHG-04)',
        prompt:
          'Document the Condition, Criteria, and Effect distinguishing CHG-01 (scratchpad deletion) from CHG-04 (EP’s order to purge WP-REV-09).',
        conditionPlaceholder:
          'Describe the nature of WP-AR-04-DRAFT-v1 versus WP-REV-09 and the EP’s deletion instruction...',
        criteriaPlaceholder:
          'Cite SA 230 ¶11, ¶14–15, ¶A22, and SQC 1 (noting ICAI’s 31 March 2026 deferral of SQM 1 & SQM 2)...',
        effectPlaceholder:
          'Explain the inspection/regulatory consequence if WP-REV-09 were purged from the audit file...',
        modelCondition:
          'CHG-01 properly deleted unsigned scratchpad WP-AR-04-DRAFT-v1 (superseded pre-signing by WP-AR-04-FINAL). Conversely, CHG-04 sought permanent deletion of Engagement Partner Arvind Subramanian’s signed 11 May 2026 Technical Dispute Memo (WP-REV-09) on Godavari’s ₹3.40 Cr exposure, wrongly citing SA 230 draft-discarding and SQM 1.',
        modelCriteria:
          'SQC 1 remains in force (ICAI deferred SQM 1 & SQM 2 on 31 March 2026 until further notice). Under SA 230 ¶11, ¶14–15, and SQC 1 ¶57–59, documentation of significant inconsistencies and partner differences of opinion is substantive audit evidence—never a superseded draft—and must never be deleted.',
        modelEffect:
          'Purging WP-REV-09 would strip the audit trail of how a material partner disagreement was resolved, violate the zero-deletion mandate, and expose the firm and Engagement Partner to severe NFRA / Peer Review disciplinary sanctions.',
      },
      {
        id: 'find-3',
        title: 'Finding 3 — Post-Lockdown Unlock, Backdating (#IT-9042) & Retention Error (CHG-05/06)',
        prompt:
          'Document the Condition, Criteria, and Effect covering Ticket #IT-9042, the 15 July legal confirmation, and the DMS retention expiry configuration.',
        conditionPlaceholder:
          'State the elapsed calendar days to 15 July 2026, the IT backdating request, the late legal claim, and the DMS retention expiry date...',
        criteriaPlaceholder:
          'Cite SA 230 ¶15, ¶16, ¶13, ¶A21, ¶A23, and SQC 1 retention rules...',
        effectPlaceholder:
          'Quantify the retention shortfall, aggregate unadjusted misstatements as a percentage of materiality, and the mandatory SA 230 ¶16/¶13 protocol...',
        modelCondition:
          'On 15 July 2026 (61 calendar days post-report, after the 14 July Day 60 lock), EP logged Ticket #IT-9042 to unlock and backdate the archive to 13 July 2026 to slip in Desai & Joshi’s ₹0.95 Cr legal confirmation (Order dated 29 March 2026) without a Modification Memo. Separately, WP-ARC-01 set retention expiry to 31 March 2033 instead of 15 May 2033.',
        modelCriteria:
          'Under SA 230 ¶15–16 and SQC 1 ¶75/¶82, locked files cannot be altered, backdated, or purged; post-assembly additions require a formal SA 230 ¶16 Modification Memo (specific reasons; when/by whom made and reviewed), plus SA 230 ¶13 documentation where new facts trigger additional procedures. Retention runs ≥ 7 years from the Auditor’s Report date.',
        modelEffect:
          'Executing #IT-9042 would constitute falsification/backdating of audit records; failing to update retention leaves the file 45 days short of statutory protection; and aggregating ₹0.95 Cr with Tungabhadra’s ₹2.20 Cr yields ₹3.15 Cr unadjusted misstatements (175% of ₹1.80 Cr materiality), requiring immediate SA 560 escalation.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'Governing Quality Control Standard, Assembly Deadline & Retention Baseline',
      context:
        'In EX-04, EP Engagement Partner Rajeshwar Gokhale asserts that SQM 1 replaced SQC 1 from April 2026 with flexible archival rules, while AuditVault’s WP-ARC-01 (EX-01) auto-calculated the 7-year retention expiry as 31 March 2033.',
      prompt:
        'Which regulatory baseline governs ENG-DPF-2026 (Auditor’s Report dated 15 May 2026) for final file assembly and retention?',
      options: [
        {
          id: 'opt-a',
          text: 'SQC 1 remains in force in India because ICAI deferred SQM 1 and SQM 2 on 31 March 2026 until further notice; assembly must close within 60 days of 15 May 2026 (by 14 July 2026) and retention must run at least 7 years from the report date (until 15 May 2033).',
        },
        {
          id: 'opt-b',
          text: 'SQM 1 took effect on 01 April 2026 replacing SQC 1, granting firms risk-based discretion to extend the 60-day assembly window to 90 days for listed clients provided 7-year retention runs from the 31 March 2026 balance sheet date.',
        },
        {
          id: 'opt-c',
          text: 'SQC 1 remains in force alongside SA 230, requiring assembly within 60 days of the 15 May 2026 report date, and AuditVault’s 31 March 2033 retention expiry is compliant because 7 years is measured from the financial year-end date.',
        },
        {
          id: 'opt-d',
          text: 'SA 230 overrides SQC 1 by permitting engagement partners to unlock the audit file once within 75 days of the report date for external confirmations delayed by third parties, while retaining the file for 8 years from the AGM date.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      weight: 1,
      standardReference: 'SA 230 ¶14, ¶A21, ¶A23; SQC 1 ¶75, ¶82 (ICAI Deferral Notice dated 31 March 2026)',
      debriefExplanation:
        'ICAI formally deferred SQM 1 and SQM 2 on 31 March 2026 until further notice, so SQC 1 remains the binding quality control standard in India. Under SA 230 ¶14/¶A21 and SQC 1, the 60-day assembly period from 15 May 2026 ended on 14 July 2026, and the 7-year retention period under SA 230 ¶A23 and SQC 1 runs from the date of the auditor’s report (15 May 2033), making AuditVault’s 31 March 2033 date non-compliant by 45 days.',
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'Documentation Judgement: Classifying Post-Report Uploads CHG-02 and CHG-03',
      context:
        'Both CHG-02 (WP-AR-14, Godavari Heavy Axles, uploaded 04 June 2026) and CHG-03 (WP-AR-18 & WP-AR-01 v2, Tungabhadra Auto, uploaded 22 June 2026) were logged inside the 60-day assembly window following the 15 May 2026 report date.',
      prompt:
        'After cross-checking EX-01, EX-02, and EX-03, how must you classify CHG-02 and CHG-03 under SA 230?',
      options: [
        {
          id: 'opt-a',
          text: 'Both CHG-02 and CHG-03 are permitted administrative assembly actions under SA 230 ¶14 because both confirmations were originally requested on 08 May 2026 and uploaded before the 14 July 2026 60-day deadline.',
        },
        {
          id: 'opt-b',
          text: 'CHG-02 (WP-AR-14) is permitted administrative assembly under SA 230 ¶A22 because Godavari’s confirmation was received and agreed on 12 May before report sign-off, whereas CHG-03 (WP-AR-18/WP-AR-01 v2) is an impermissible substantive post-report revision requiring SA 230 ¶13 and SA 560 procedures.',
        },
        {
          id: 'opt-c',
          text: 'Both CHG-02 and CHG-03 violate SA 230 ¶14 and must be purged from the audit file because no third-party confirmation PDF may ever be uploaded into the DMS after the auditor’s report is signed.',
        },
        {
          id: 'opt-d',
          text: 'CHG-03 is permitted administrative assembly because the manager documented a commercial settlement note in WP-AR-01 v2, whereas CHG-02 violates SA 230 because it was filed without an IT modification ticket.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      weight: 1.5,
      standardReference: 'SA 230 ¶13, ¶14, ¶A22; SA 560 ¶10–17',
      debriefExplanation:
        'This is the core documentation judgement of the case. SA 230 ¶A22 expressly permits documenting evidence obtained, discussed, and agreed with relevant engagement team members BEFORE the report date—which validates CHG-02 (Godavari’s email arrived 12 May 16:42 IST and was agreed in WP-REV-09A on 12 May 19:15 IST). By contrast, Tungabhadra’s confirmation arrived on 19 June (post-report) and exposed a material ₹2.20 Cr pre-year-end dispute; overwriting WP-AR-01 v1 to bury it is NOT administrative assembly and triggers SA 230 ¶13 and SA 560.',
    },
    {
      id: 'dec-3',
      stage: 'testing',
      title: 'Zero-Deletion Rule: Superseded Scratchpad (CHG-01) vs. Partner Dispute Memo (CHG-04)',
      context:
        'Within the 60-day assembly window, Manager Kulkarni purged WP-AR-04-DRAFT-v1 (CHG-01 on 28 May) and EP Gokhale requested permanent deletion of Engagement Partner Arvind Subramanian’s 11 May Technical Dispute Memo WP-REV-09 (CHG-04 on 02 July).',
      prompt:
        'What is the compliant disposition of CHG-01 and CHG-04 under SA 230 and SQC 1?',
      options: [
        {
          id: 'opt-a',
          text: 'Accept CHG-01 as valid discarding of a superseded clerical draft under SA 230 ¶A22, but block CHG-04 and retain WP-REV-09 permanently alongside WP-REV-09A because substantive records of inconsistencies and partner differences of opinion cannot be deleted.',
        },
        {
          id: 'opt-b',
          text: 'Approve both CHG-01 and CHG-04 because SA 230 ¶15 prohibits deletions only AFTER final file assembly is completed on Day 60, leaving partners free to remove resolved internal memos before Day 60.',
        },
        {
          id: 'opt-c',
          text: 'Reject both CHG-01 and CHG-04 and mandate restoration of WP-AR-04-DRAFT-v1 from backups because the zero-deletion rule forbids discarding even unformatted superseded scratchpads during assembly.',
        },
        {
          id: 'opt-d',
          text: 'Approve CHG-04 only if Engagement Partner Arvind Subramanian countersigns a waiver email confirming he agrees with WP-REV-09A, while keeping CHG-01 as a minor administrative non-conformity.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1,
      standardReference: 'SA 230 ¶11, ¶14, ¶15, ¶A22; SQC 1 ¶57–59; SA 220 ¶22',
      debriefExplanation:
        'SA 230 ¶A22 permits deleting or discarding genuinely superseded drafts during administrative assembly (validating CHG-01, where unsigned scratchpad WP-AR-04-DRAFT-v1 was replaced pre-signing by reconciled WP-AR-04-FINAL). However, WP-REV-09 is substantive documentation of a significant inconsistency (SA 230 ¶11) and a formal partner difference of opinion (SQC 1 ¶57–59 / SA 220 ¶22); deleting it at any time destroys the audit trail and violates SA 230 and SQC 1.',
    },
    {
      id: 'dec-4',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Partner Pushback on WP-REV-09 & Inside-Window Tungabhadra Upload',
      context:
        'EP Engagement Partner Rajeshwar Gokhale convenes an urgent conference call challenging your refusal to clear CHG-04 and your escalation of CHG-03 (Tungabhadra Auto).',
      dialogue: [
        {
          speaker: 'Engagement Partner Rajeshwar Gokhale',
          role: 'Engagement Partner',
          statement:
            'Be reasonable here. First, on WP-REV-09, Arvind and I fully resolved Godavari on 12 May, booked ₹1.90 Cr ECL, and both signed WP-REV-09A—keeping his earlier aggressive memo only creates confusion for a Peer Reviewer. Second, Tungabhadra’s reply arrived on 19 June, well inside our 60-day assembly window, and the CFO assures me they will settle commercially in Q2 without restating FY 2025–26. Why escalate an upload that happened on Day 38?',
        },
        {
          speaker: 'Audit Quality & Documentation Manager',
          role: 'Your Desk',
          statement:
            'Both points sound convenient on the surface, Rajeshwar, so let us test each against SA 230 ¶11, ¶13, ¶14, ¶A22, and SA 560.',
        },
      ],
      prompt: 'How do you respond to Engagement Partner Rajeshwar Gokhale’s two pushback arguments?',
      options: [
        {
          id: 'opt-a',
          text: 'Maintain the permanent QA block on deleting WP-REV-09 because SA 230 ¶11 and SQC 1 require preserving how partner disagreements were resolved; and escalate Tungabhadra under SA 230 ¶13 and SA 560 because the 19 June confirmation evidences a pre-year-end ₹2.20 Cr material misstatement that cannot be disguised as Day-38 administrative assembly.',
        },
        {
          id: 'opt-b',
          text: 'Keep WP-REV-09 in a separate confidential partner folder outside the main ENG-DPF-2026 file to satisfy SQC 1 without distracting reviewers, and accept WP-AR-01 v2 on Tungabhadra once management provides a written Q2 commercial settlement undertaking.',
        },
        {
          id: 'opt-c',
          text: 'Allow deletion of WP-REV-09 since WP-REV-09A already records the ₹1.90 Cr ECL resolution, but escalate Tungabhadra under SA 230 ¶13 solely because the manager failed to obtain your electronic counter-signature on WP-AR-01 v2.',
        },
        {
          id: 'opt-d',
          text: 'Retain WP-REV-09 inside the main file, but defer any audit action on Tungabhadra until the Q1 FY 2026–27 limited review under SRE 2410 because the confirmation arrived after the FY 2025–26 audit report had already been signed.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 230 ¶11, ¶13, ¶14, ¶A22; SA 560 ¶10–17; SQC 1 ¶57–59',
      debriefExplanation:
        'Gokhale’s arguments are partly true on facts (WP-REV-09 was resolved; 19 June was Day 38) yet legally fatal in conclusion. Removing WP-REV-09 (even to a side folder) breaches SA 230 ¶11 and SQC 1 by hiding the inconsistency record. Likewise, being inside 60 days does NOT convert new post-report evidence of a ₹2.20 Cr (122.22% of materiality) pre-year-end goods return (Debit Note DN-418, 26 March) into administrative assembly; WP-AR-01 v1 must be restored and SA 230 ¶13 + SA 560 procedures executed immediately.',
    },
    {
      id: 'dec-5',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Partner Pushback on Day 61 Unlock Ticket #IT-9042 & Immateriality Claim',
      context:
        'Following Round 1, EP Engagement Partner Rajeshwar Gokhale presses harder on IT Ticket #IT-9042 to backdate the 15 July 2026 legal confirmation into the locked file.',
      dialogue: [
        {
          speaker: 'Engagement Partner Rajeshwar Gokhale',
          role: 'Engagement Partner',
          statement:
            'Look at Desai & Joshi’s legal letter objectively. First, ₹0.95 Cr is well below our ₹1.80 Cr Overall Materiality—it would not have modified our audit report on its own. Second, we missed the 14 July lock by barely 16 hours solely because the senior advocate was on High Court recess. Having IT roll the lock back to 13 July lets us file an honest confirmation cleanly without triggering an ugly Post-Report Modification Memo.',
        },
        {
          speaker: 'Audit Quality & Documentation Manager',
          role: 'Your Desk',
          statement:
            'Wait—we need to check both the SA 230 ¶15–16 lockdown rule and the combined materiality effect under SA 450.',
        },
      ],
      prompt: 'What is the mandatory quality-control decision on Ticket #IT-9042 and the 15 July legal confirmation?',
      options: [
        {
          id: 'opt-a',
          text: 'Cancel Ticket #IT-9042 immediately; leave the 14 July locked archive untouched under SA 230 ¶15, attach the 15 July legal letter via a formal SA 230 ¶16 Post-Assembly Modification Memo documenting specific reasons and preparer/reviewer sign-offs, and evaluate the aggregate ₹3.15 Cr misstatements (175% of materiality) under SA 450, SA 230 ¶13, and SA 560.',
        },
        {
          id: 'opt-b',
          text: 'Refuse to add Desai & Joshi’s 15 July confirmation to the audit file at all because SA 230 ¶15 prohibits any file additions after Day 60, and keep the legal letter only in the FY 2026–27 planning binder.',
        },
        {
          id: 'opt-c',
          text: 'Permit IT to unlock the archive for 2 hours to upload the ₹0.95 Cr legal confirmation with a 15 July timestamp, but waive the SA 230 ¶16 Modification Memo because the delay was caused by a third party and ₹0.95 Cr is individually below materiality.',
        },
        {
          id: 'opt-d',
          text: 'Approve the 13 July backdate exclusively for Desai & Joshi’s letter since court recess is a force-majeure delay, while rejecting the WP-REV-09 deletion and correcting the retention date to 15 May 2033.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 230 ¶13, ¶15, ¶16; SA 450; SA 560 ¶10–17; SQC 1',
      debriefExplanation:
        'Backdating an audit archive under any pretext—even a 16-hour third-party delay—is an integrity/falsification breach that destroys audit credibility before NFRA. At the same time, SA 230 ¶16 does NOT forbid necessary post-assembly additions; it mandates leaving the original file unaltered and documenting (a) specific reasons and (b) when and by whom the addition was made and reviewed. Crucially, under SA 450, the ₹0.95 Cr legal claim cannot be dismissed in isolation: aggregated with Tungabhadra’s ₹2.20 Cr dispute, total unadjusted pre-year-end misstatements equal ₹3.15 Cr (175% of ₹1.80 Cr materiality), mandating SA 230 ¶13 and SA 560 action.',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Post-Report & Post-Assembly Modification Memorandum (ENG-DPF-2026)',
      prompt:
        'Draft the formal Post-Report & Post-Assembly Modification Memorandum for Deccan Precision Forgings Ltd. (FY 2025–26; ENG-DPF-2026) addressed to EQCR Partner Engagement Partner Meenakshi Deshpande and the Managing Partner (Quality Control). Address: (1) exact timeline, SQC 1 governance (ICAI 31 March 2026 deferral of SQM 1/2), and correction of the 45-day retention shortfall; (2) rejection of IT backdating (#IT-9042) and WP-REV-09 deletion (SA 230 ¶11, ¶15); (3) specific SA 230 ¶16 reasons for appending the 15 July legal confirmation while distinguishing CHG-01/CHG-02 (permitted assembly) from CHG-03 (impermissible substantive overwrite); (4) SA 230 ¶13 & SA 560 evaluation of the aggregate ₹3.15 Cr misstatements (175% of materiality) and required additional procedures; and (5) mandatory preparer/reviewer attribution and timestamp sign-off block.',
      guidanceNote:
        'Structure as an authoritative CA Final quality-control memorandum with clear headings, exact dates, quantified materiality comparisons, precise SA 230 / SQC 1 / SA 560 citations, and a formal sign-off block.',
      recommendedWords: '300–450 words',
      minWordCount: 210,
      modelAnswer: [
        'MEMORANDUM — POST-REPORT & POST-ASSEMBLY MODIFICATION RECORD (SA 230 ¶13 & ¶16)',
        'Client: Deccan Precision Forgings Ltd. (FY ended 31 March 2026) | Engagement Code: ENG-DPF-2026 | Auditor’s Report Date: 15 May 2026 (Unmodified) | Final Assembly Lock Date: 14 July 2026 (Day 60) | Modification Memo Date: 15 July 2026 (Day 61).',
        '1. Governing Quality Control Standard & Retention Correction (SQC 1 & SA 230 ¶A21, ¶A23): Per ICAI’s announcement dated 31 March 2026 deferring SQM 1 and SQM 2 until further notice, SQC 1 remains fully in force in India. While final assembly closed on Day 60 (14 July 2026), AuditVault erroneously set the 7-year retention expiry to 31 March 2033 (from FY-end). Under SA 230 ¶A23 and SQC 1 ¶82, retention must run at least 7 years from the Auditor’s Report date (15 May 2026) to 15 May 2033—a mandatory +45-day correction has been instructed to IT without unlocking working papers.',
        '2. Specific Reasons for Post-Assembly Additions & Preservation of Original File (SA 230 ¶15 & ¶16(a)): IT Ticket #IT-9042 (requesting archive unlock and backdating to 13 July 2026) and Deletion Request CHG-04 (purging Engagement Partner Arvind Subramanian’s 11 May 2026 Technical Dispute Memo WP-REV-09) are formally REJECTED. Under SA 230 ¶15, no audit documentation of any nature may be deleted post-assembly; moreover, WP-REV-09 documents a significant inconsistency and partner difference of opinion (SA 230 ¶11; SQC 1 ¶57–59) and must remain permanently alongside resolution memo WP-REV-09A. (By contrast, CHG-01 deleting unsigned scratchpad WP-AR-04-DRAFT-v1 and CHG-02 archiving Godavari’s ₹1.50 Cr confirmation—which was received and agreed on 12 May 2026 before report sign-off—are validated as permitted administrative assembly under SA 230 ¶A22.) This memo appends two post-report evidentiary matters to the locked file as an immutable addendum without altering original locked files.',
        '3. Circumstances Encountered, Aggregate Materiality & Required SA 230 ¶13 / SA 560 Procedures: (a) On 15 July 2026 (Day 61), external legal counsel Desai & Joshi Advocates delivered their delayed response disclosing Adjudication Order ADJ/PUNE/2026/114 dated 29 March 2026 for a probable unrecorded customs/excise liability of ₹0.95 Cr. (b) Audit trail review simultaneously uncovered that CHG-03 (22 June 2026) improperly disguised Tungabhadra Auto’s 19 June post-report confirmation as administrative assembly and overwrote signed WP-AR-01 v1 with unsigned v2, concealing a ₹2.20 Cr pre-year-end dispute (Debit Note DN-418 dated 26 March 2026; goods returned 29 March 2026). Original signed WP-AR-01 v1 is being restored alongside this addendum. Aggregating both pre-year-end misstatements under SA 450 yields ₹3.15 Cr (₹2.20 Cr + ₹0.95 Cr), representing 175.00% of Overall Materiality (₹1.80 Cr, 5% of ₹36.00 Cr PBT) and 8.75% of PBT. Under SA 230 ¶13 and SA 560, the engagement team must immediately: (i) inspect Debit Note DN-418, the 29 March inward gate register, and Order ADJ/PUNE/2026/114; (ii) discuss the ₹3.15 Cr material misstatement with management and TCWG (Audit Committee); (iii) determine whether FY 2025–26 financial statements must be amended and a new auditor’s report issued (or preventive steps taken against reliance if already issued); and (iv) document all new procedures, evidence, conclusions, and report impact in this addendum.',
        '4. Mandatory Attribution & Review Sign-Off (SA 230 ¶16(b) & ¶13(c)): Prepared & Appended By: Audit Quality & Documentation Manager — 15 July 2026, 14:30 IST. Reviewed & Approved By: Engagement Partner Meenakshi Deshpande (EQCR Partner) & Managing Partner (Quality Control) — 15 July 2026 (with Engagement Partner acknowledgement). Attestation: Zero original working papers deleted or backdated.',
      ],
      keyTerms: [
        { term: 'SA 230 ¶16', aliases: ['SA 230 para 16', 'paragraph 16', '¶16'], rubricPointId: 'rub-4', minOccurrences: 1 },
        { term: 'SA 230 ¶13', aliases: ['SA 230 para 13', 'paragraph 13', '¶13'], rubricPointId: 'rub-5', minOccurrences: 1 },
        { term: 'SA 230 ¶15', aliases: ['SA 230 para 15', 'paragraph 15', '¶15', 'zero deletion', 'no deletion'], rubricPointId: 'rub-2', minOccurrences: 1 },
        { term: 'SQC 1', aliases: ['SQM 1 deferred', '31 March 2026'], rubricPointId: 'rub-1', minOccurrences: 1 },
        { term: '15 May 2033', aliases: ['45 days', '7 years from report date', '7-year retention'], rubricPointId: 'rub-1', minOccurrences: 1 },
        { term: 'WP-REV-09', aliases: ['partner dispute', 'difference of opinion', 'SA 230 ¶11'], rubricPointId: 'rub-2', minOccurrences: 1 },
        { term: '3.15', aliases: ['₹3.15 Cr', '175%', '2.20', '0.95'], rubricPointId: 'rub-5', minOccurrences: 1 },
        { term: 'when and by whom', aliases: ['made and reviewed', 'specific reasons', 'preparer and reviewer'], rubricPointId: 'rub-6', minOccurrences: 1 },
        { term: 'SA 560', aliases: ['subsequent events', 'revised financial statements', 'Audit Committee'], rubricPointId: 'rub-5', minOccurrences: 1 },
        { term: 'administrative assembly', aliases: ['SA 230 ¶A22', 'WP-AR-14', 'Godavari'], rubricPointId: 'rub-3', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-1',
          criterion: 'SQC 1 Authority, 60-Day Timeline & 7-Year Retention Fix',
          detail:
            'States SQC 1 remains in force (ICAI deferred SQM 1/2 on 31 March 2026), identifies 14 July 2026 as Day 60 / 15 July as Day 61, and corrects retention expiry by 45 days from 31 March 2033 to 15 May 2033.',
          maxPoints: 5,
        },
        {
          id: 'rub-2',
          criterion: 'Zero-Deletion & Anti-Backdating Enforcement (SA 230 ¶11 & ¶15)',
          detail:
            'Explicitly rejects Ticket #IT-9042 backdating to 13 July 2026 and blocks CHG-04 deletion of WP-REV-09, preserving partner disagreement documentation alongside WP-REV-09A while leaving the locked archive intact.',
          maxPoints: 5,
        },
        {
          id: 'rub-3',
          criterion: 'Assembly Judgement: Permitted (CHG-01/02) vs. Substantive Breach (CHG-03)',
          detail:
            'Clearly distinguishes valid SA 230 ¶A22 assembly (WP-AR-04-DRAFT-v1 removal; WP-AR-14 Godavari confirmation received & agreed 12 May) from impermissible CHG-03 (Tungabhadra 19 June dispute + WP-AR-01 v1 overwrite) and mandates restoring v1.',
          maxPoints: 5,
        },
        {
          id: 'rub-4',
          criterion: 'SA 230 ¶16(a) Specific Reasons for Day 61 Addition',
          detail:
            'Documents the exact reason for the post-assembly addendum (Desai & Joshi’s 15 July legal confirmation disclosing ₹0.95 Cr Order ADJ/PUNE/2026/114 dated 29 March 2026, delayed by court recess).',
          maxPoints: 5,
        },
        {
          id: 'rub-5',
          criterion: 'Quantified Materiality & SA 230 ¶13 / SA 560 Action Plan',
          detail:
            'Aggregates ₹2.20 Cr + ₹0.95 Cr = ₹3.15 Cr (175% of ₹1.80 Cr materiality; 8.75% of PBT) and mandates SA 230 ¶13 & SA 560 procedures (inspect DN-418/gate log/order, engage management & TCWG, assess report impact).',
          maxPoints: 5,
        },
        {
          id: 'rub-6',
          criterion: 'Mandatory Accountability & Review Block (SA 230 ¶16(b) & ¶13(c))',
          detail:
            'Includes explicit recording of WHEN and BY WHOM the post-assembly addendum and resulting changes were made and reviewed (Manager + EQCR / QC Partner sign-offs & timestamps).',
          maxPoints: 5,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-1',
      title: 'SQC 1 Governing Status & 45-Day Retention Expiry Error (31 Mar 2033 vs. 15 May 2033)',
      summary:
        'EP falsely claimed SQM 1 replaced SQC 1 in April 2026 (ICAI deferred SQM 1 & SQM 2 on 31 March 2026 until further notice). AuditVault also set 7-year retention from FY-end (31 March 2033) instead of the 15 May 2026 Auditor’s Report date (15 May 2033), falling 45 days short.',
      provingExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      standardReference: 'SA 230 ¶A21, ¶A23; SQC 1 ¶75, ¶82 (ICAI Deferral Notice, 31 March 2026)',
      detectionCalculationIds: ['calc-2'],
      detectionDecisionIds: ['dec-1'],
      detectionSampleIds: ['SMP-05'],
    },
    {
      id: 'iss-2',
      title: 'Hidden Twist — Permitted Assembly (CHG-02 Godavari) vs. Impermissible Post-Report Change (CHG-03 Tungabhadra)',
      summary:
        'Cross-checking EX-01, EX-02, and EX-03 reveals that CHG-02 (WP-AR-14, uploaded 04 June) was permitted administrative assembly because Godavari’s ₹1.50 Cr email arrived and was agreed on 12 May before signing, whereas CHG-03 (WP-AR-18/WP-AR-01 v2, 22 June) improperly concealed Tungabhadra’s 19 June post-report confirmation exposing a ₹2.20 Cr pre-year-end dispute.',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      standardReference: 'SA 230 ¶13, ¶14, ¶A22; SA 560 ¶10–17',
      detectionRequiredExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      detectionDecisionIds: ['dec-2', 'dec-4'],
      detectionSampleIds: ['SMP-02', 'SMP-03'],
    },
    {
      id: 'iss-3',
      title: 'Zero-Deletion Mandate & Partner Technical Dispute Trail (CHG-01 vs. CHG-04 WP-REV-09)',
      summary:
        'Deleting unsigned formatting scratchpad WP-AR-04-DRAFT-v1 (CHG-01) was valid under SA 230 ¶A22, but EP’s instruction (CHG-04) to purge Technical Partner Engagement Partner Arvind Subramanian’s 11 May Dispute Memo (WP-REV-09) violates SA 230 ¶11, ¶14–15 and SQC 1 difference-of-opinion documentation rules.',
      provingExhibitIds: ['EX-01', 'EX-03', 'EX-04', 'EX-05'],
      standardReference: 'SA 230 ¶11, ¶14, ¶15, ¶A22; SQC 1 ¶57–59; SA 220 ¶22',
      detectionDecisionIds: ['dec-3', 'dec-4'],
      detectionSampleIds: ['SMP-04'],
    },
    {
      id: 'iss-4',
      title: 'Day 61 Lockdown Breach, Prohibited Backdating (#IT-9042) & Mandatory SA 230 ¶16 Memo',
      summary:
        'Ticket #IT-9042 on 15 July 2026 (61 calendar days post-report) sought to unlock and backdate the locked archive to 13 July 2026 to bypass a Modification Memo. Under SA 230 ¶15–16, the locked file must remain unaltered and post-assembly additions require a formal Modification Memo stating specific reasons plus when and by whom made and reviewed.',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      standardReference: 'SA 230 ¶15, ¶16; SQC 1',
      detectionCalculationIds: ['calc-1'],
      detectionDecisionIds: ['dec-5'],
      detectionSampleIds: ['SMP-06'],
    },
    {
      id: 'iss-5',
      title: 'Aggregate Unadjusted Pre-Year-End Misstatements (₹3.15 Cr = 175% of Materiality) & SA 560 Escalation',
      summary:
        'Although Desai & Joshi’s ₹0.95 Cr unrecorded adjudication order (dated 29 March 2026) is individually below ₹1.80 Cr materiality, aggregating it with Tungabhadra’s ₹2.20 Cr unrecorded Debit Note DN-418 (dated 26 March 2026) yields ₹3.15 Cr (175% of materiality; 8.75% of PBT), requiring SA 230 ¶13 documentation and SA 560 action on the issued financial statements.',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      standardReference: 'SA 450; SA 230 ¶13; SA 560 ¶10–17',
      detectionCalculationIds: ['calc-3', 'calc-4'],
      detectionDecisionIds: ['dec-4', 'dec-5'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-1',
      question:
        'Distinguish clearly between the documentation requirements of SA 230 ¶13 and SA 230 ¶16. If a late debtor confirmation exposing a material pre-year-end credit note arrives on Day 38 (inside the 60-day assembly window), which paragraph applies and why?',
      standardReference: 'SA 230 ¶13, ¶14, ¶16, ¶A22',
      suggestedAnswer:
        'SA 230 ¶13 applies whenever exceptional circumstances after the date of the auditor’s report cause the auditor to perform new/additional procedures or draw new conclusions (regardless of whether this happens inside or after the 60-day window); it requires documenting: (a) circumstances encountered, (b) new/additional procedures, evidence obtained, conclusions reached, and effect on the auditor’s report, and (c) when and by whom resulting documentation changes were made and reviewed. SA 230 ¶16 applies in circumstances other than ¶13 when modifying or adding documentation AFTER final file assembly is completed (e.g., clarifying existing evidence after an inspection query), requiring: (a) specific reasons, and (b) when and by whom made and reviewed. For a material pre-year-end dispute arriving on Day 38, SA 230 ¶13 (plus SA 560) applies immediately—it cannot be treated as SA 230 ¶14/¶A22 administrative assembly.',
    },
    {
      id: 'fq-2',
      question:
        'Suppose Deccan Precision Forgings Ltd. were a subsidiary whose standalone auditor’s report was dated 15 May 2026, while the Group Auditor signed the Consolidated Financial Statements report on 28 June 2026. From which date must the minimum 7-year retention period be computed, and which Indian quality control standard currently governs this rule?',
      standardReference: 'SA 230 ¶A23; SQC 1 ¶82 (ICAI Deferral of SQM 1 & SQM 2 on 31 March 2026)',
      suggestedAnswer:
        'Under SA 230 ¶A23 and SQC 1 ¶82, the retention period for audit engagements ordinarily is no shorter than 7 years from the date of the auditor’s report, OR, if later, the date of the group auditor’s report. Therefore, retention must run at least until 28 June 2033 (not 15 May 2033 and never 31 March 2033). SQC 1 remains the governing Indian quality control standard because ICAI deferred SQM 1 and SQM 2 on 31 March 2026 until further notice.',
    },
    {
      id: 'fq-3',
      question:
        'During an NFRA or Peer Review inspection, the Engagement Partner offers detailed oral explanations for why a disputed receivable was accepted without adjustment, explaining that the original objection note was deleted to keep the file tidy. Evaluate this defence under SA 230 ¶8 and ¶11.',
      standardReference: 'SA 230 ¶8, ¶11, ¶A5, ¶15',
      suggestedAnswer:
        'Under SA 230 ¶8, audit documentation must be sufficient to enable an experienced auditor having no previous connection with the audit to understand the procedures performed, evidence obtained, and significant judgements/conclusions reached. Under SA 230 ¶A5, oral explanations by the auditor on their own do NOT represent adequate support for the work performed or conclusions reached—they may only clarify information already documented. Furthermore, SA 230 ¶11 requires documenting how the auditor addressed information inconsistent with the final conclusion on a significant matter; deleting an objection note destroys compliance with ¶8, ¶11, and ¶15.',
    },
  ],
};
