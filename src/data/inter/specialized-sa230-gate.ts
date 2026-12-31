import type { InterCaseDefinition } from './types';

export const SPECIALIZED_SA230_PAPER_TRAIL_EXTENSION: InterCaseDefinition = {
  id: 'audit-desk-sa230-ext',
  clientId: 'sa230-paper-trail',
  mode: 'inter',
  caseCode: 'INT-SA230-01',
  title: 'SA 230 — The Paper Trail: Extended Documentation File (WP-04 to WP-06)',
  subtitle:
    'Cross-Referenced Working Papers, File Index Verification, 60-Day Assembly Integrity & Working Paper Redrafting',
  auditType: 'CA Intermediate · Audit Documentation Review File (SA 230)',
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
    conceptRefresher: {
      title:
        'SA 230 Audit Documentation Refresher — Form, Content, Timely Prep & File Assembly',
      penaltyPoints: 3,
      summary:
        'CA Intermediate Paper 5 framework for evaluating working paper sufficiency (the experienced auditor test), preparer/reviewer sign-offs, timely preparation, and post-report file assembly.',
      keyPoints: [
        'Experienced Auditor Standard (SA 230): Documentation must enable an experienced auditor with no previous connection to the audit to understand the nature, timing, and extent of procedures, identifying characteristics of specific items tested, results and evidence obtained, and significant professional judgments reached.',
        'Timely Preparation & Reviewer Sign-Off (SA 230): Prepare audit documentation on a timely basis (before the audit report date). Always record who performed the work and the completion date, plus who reviewed the work and the date and extent of review.',
        'Substance Over Presentation: Clean tickmarks, neat dates, and cross-reference codes mean nothing if the underlying source index or voucher folder lacks actual evidence supporting the conclusion.',
        'Final Audit File Assembly & Post-Report Integrity (SA 230 & SQC 1): Complete final assembly ordinarily within 60 days after the audit report date (15 May 2026 to 14 July 2026). During assembly, purely administrative changes are permitted; never delete or discard audit documentation before the end of its retention period, and document the specific reasons, author, and date for any post-report addition.',
      ],
      references: [
        'SA 230 — Audit Documentation (Timely Preparation, Form/Content & File Assembly)',
        'SQC 1 — Quality Control for Firms (60-Day File Assembly & Retention Policy)',
        'SA 500 — Audit Evidence & SA 505 — External Confirmations',
        'SA 560 — Subsequent Events & Ind AS 1 / Ind AS 16',
        'SA 570 — Going Concern (Separate MURGC section, never Emphasis of Matter)',
        'SA 580 — Written Representations',
      ],
    },
    hintLevelPenalties: [1, 1, 2],
    stageHints: {
      'exhibit-room': {
        level1:
          'Inspect all three added working papers (WP-04, WP-05, WP-06) alongside the DMS File Index (EX-04) and CAPEX source schedule (EX-05).',
        level2:
          'Do not judge any working paper on layout alone—trace every cross-reference code (e.g., CNF-BNK-02, FA-REG-01, INV-CAP-12..18, JV-DEP-09, LN-COV-02) into EX-04 and EX-05.',
        level3:
          'Flag EX-01 through EX-05 as relevant audit documentation evidence; EX-06 (ISO 9001 certificate) and EX-07 (HO pantry petty cash) are clean operational records.',
      },
      'risk-materiality': {
        level1:
          'Check the 60-day assembly window from the 15 May 2026 report date and evaluate the unvouched proportion of PPE additions using EX-05.',
        level2:
          'From 20 June 2026 to 14 July 2026 is 24 days remaining. Unvouched CAPEX = ₹143.00 L / ₹185.00 L = 77.30%.',
        level3:
          'Verify whether each working paper’s cross-references actually exist in EX-04 and EX-05, and check WP-06’s preparation date against the 15 May 2026 report date.',
      },
      testing: {
        level1:
          'Quantify both the unadjusted Bank BRS items (EX-01) and the depreciation recomputation shortfall (EX-05), then test all 6 sample items.',
        level2:
          'BRS adjustment = ₹14.00 L bounced cheque + ₹1.50 L bank charges = ₹15.50 L. Depreciation shortfall = ₹628.50 L − ₹610.00 L = ₹18.50 L.',
        level3:
          'Document exact Condition, Criteria, and Effect across BRS/confirmations, PPE file evidence vs tickmarks, and WP-06 post-report covenant documentation.',
      },
      confrontation: {
        level1:
          'Refuse to rely on phone-only confirmations, unverified cross-references, or post-report file deletions.',
        level2:
          'Explain why appearance and tickmarks never replace underlying evidence on file, and why post-report additions require written dates and reasons without deleting any record.',
        level3:
          'Require obtaining missing CAPEX invoices/FAR, re-verifying ₹628.50 L depreciation, documenting Ind AS 1/SA 570 loan covenant work cleanly, and logging formal SA 230 modification memos.',
      },
      'written-report': {
        level1:
          'Rewrite WP-05 (Property, Plant & Equipment & Depreciation) as a complete SA 230-compliant working paper.',
        level2:
          'Include preparer/reviewer metadata with dates, gross block/accumulated depreciation reconciliation (₹5,420.00 L WDV), itemised identifying characteristics for INV-CAP-12..18 (₹42.00 L vouched vs ₹143.00 L exception), ₹18.50 L depreciation adjustment, and an evidence-backed conclusion.',
        level3:
          'Explicitly cross-reference FA-REG-01, INV-CAP-12..18, JV-DEP-09, and note that sign-off is withheld pending resolution of the ₹143.00 L unvouched additions and ₹18.50 L depreciation shortfall.',
      },
    },
  },
  briefing: {
    clientName: 'Kaveri Spinning & Weaves Ltd.',
    entityProfile:
      'Listed cotton & dyed-yarn textile manufacturer · Statutory Audit File Review (Report Date: 15 May 2026)',
    roleTitle: 'Audit Senior — Working Paper File Reviewer & Assembly Lead',
    reportingPeriod: 'FY 2025–26 Audit Documentation Review (Assembly Deadline: 14 July 2026)',
    applicableStandards: [
      'SA 230 — Audit Documentation',
      'SQC 1 — Quality Control for Firms (60-Day File Assembly)',
      'SA 500 — Audit Evidence & SA 505 — External Confirmations',
      'SA 560 — Subsequent Events & SA 570 — Going Concern',
      'SA 580 — Written Representations & Ind AS 1 / Ind AS 16',
    ],
    background: [
      'Following your initial review of WP-01 (Debtors), WP-02 (Inventory), and WP-03 (Legal Provisions), EQCR Partner Engagement Partner Meera Deshmukh has routed the remaining three working papers submitted by Audit Associate Arjun Nair — WP-04 (Bank & BRS), WP-05 (Property, Plant & Equipment), and WP-06 (Borrowings & Subsequent Events) — for file-closure inspection.',
      'The statutory audit report for FY 2025–26 was signed on 15 May 2026, setting the 60-day final audit file assembly window through 14 July 2026. It is now 20 June 2026.',
      'Attached alongside the three working papers are the DMS Electronic File & Upload Log as at 19 June 2026 (EX-04), the underlying FY 2025–26 CAPEX Voucher & Depreciation Recalculation Schedule (EX-05), and two routine factory/office compliance logs.',
    ],
    objectives: [
      'Inspect all 7 exhibits (WP-04, WP-05, WP-06, DMS Index, CAPEX Schedule, and routine logs) and separate material audit documentation exhibits from distractors.',
      'Verify dates, preparer/reviewer sign-offs, mathematical reconciliations, and whether cited cross-references hold genuine audit evidence.',
      'Quantify unadjusted BRS misstatements, unvouched PPE additions, depreciation discrepancies, and remaining file assembly days.',
      'Address Arjun Nair and Engagement Partner Meera Deshmukh on documentation integrity, then rewrite a complete SA 230-compliant working paper.',
    ],
    financialSnapshot: [
      {
        label: 'Audit Report Signed',
        value: '15 May 2026',
        sublabel: '60-day close: 14 July 2026',
      },
      {
        label: 'Net Block PPE (31 Mar)',
        value: '₹5,420.00 L',
        sublabel: 'Additions: ₹185.00 L',
      },
      {
        label: 'Total Borrowings',
        value: '₹4,820.00 L',
        sublabel: 'Term Loans + CC',
      },
      {
        label: 'Planning Materiality',
        value: '₹44.00 L',
        sublabel: '5% of ₹880.00 L PBT',
      },
    ],
    partnerMemo:
      'From: Engagement Partner Meera Deshmukh (EQCR Partner) — Audit Senior, we have 24 days left in our 60-day assembly window after the 15 May report date. Arjun submitted WP-04, WP-05, and WP-06 with dates and cross-references already filled in. Verify every working paper not just on its face, but against the actual DMS evidence binder and source schedules before locking the final file.',
  },
  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'WP-04: Cash & Bank Reconciliation Statement (National Industrial Bank Operational Current A/c)',
      category: 'Working Paper WP-04 (Submitted)',
      date: '2026-05-06',
      isKeyEvidence: true,
      summary:
        'Working paper covering year-end National Industrial Bank Current Account BRS reconciliation, cross-referenced to TB-BNK-01, BRS-DCB-01, and CNF-BNK-02.',
      evidenceRationale:
        'Key documentation exhibit: Arithmetic reconciles (₹142.50 L + ₹36.50 L − ₹14.00 L − ₹1.50 L = ₹163.50 L), but reveals a ₹15.50 L unadjusted overstatement dismissed without threshold basis and relies on an unverified phone call instead of a written SA 505 confirmation.',
      kind: 'document',
      issuer: 'Prepared by: Arjun Nair, Audit Associate · Reviewed by: Audit Senior (09 May 2026)',
      referenceNo: 'WP-04 | File Ref: TB-BNK-01 / BRS-NIB-04 | Prepared: 06 May 2026',
      sections: [
        {
          heading: '1. Bank Reconciliation Summary as on 31 March 2026 (National Industrial Bank Current A/c #40182)',
          paragraphs: [
            'Balance as per Cash Book (TB-BNK-01): ₹142.50 Lakhs.',
            'Add: Cheques issued on 29–30 Mar 2026 cleared in April 2026 (CHQ-412 ₹21.50 L + CHQ-419 ₹15.00 L): ₹36.50 Lakhs.',
            'Less: Cheque deposited 28 Mar 2026 returned dishonoured on 02 Apr 2026 (DEP-904 — Southern Yarn Traders): ₹14.00 Lakhs.',
            'Less: Q4 Bank processing & RTGS charges debited by National Industrial Bank on 31 Mar 2026, not booked in Cash Book: ₹1.50 Lakhs.',
            'Balance as per National Industrial Bank Bank Statement (Cross-ref BRS-NIB-04): ₹163.50 Lakhs.',
          ],
        },
        {
          heading: '2. Audit Procedures, Evidence & Conclusion Recorded by Preparer',
          paragraphs: [
            'External Confirmation (Cross-ref CNF-BNK-02): Telephoned National Industrial Bank Commercial Branch Manager on 05 May 2026 who verbally confirmed the ₹163.50 Lakhs closing balance.',
            'Conclusion: BRS casts accurately (142.50 + 36.50 − 14.00 − 1.50 = 163.50). Dishonoured cheque (₹14.00 L) and unbooked charges (₹1.50 L) treated as routine timing differences; no adjustment proposed. Cash & Bank fairly stated.',
          ],
        },
      ],
      footerNote:
        'Cross-references: TB-BNK-01 (Trial Balance), BRS-NIB-04 (April Cut-Off Statement), CNF-BNK-02 (SA 505 Confirmation).',
    },
    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'WP-05: Property, Plant & Equipment (PPE) & Depreciation Verification',
      category: 'Working Paper WP-05 (Submitted)',
      date: '2026-05-08',
      isKeyEvidence: true,
      summary:
        'Working paper reconciling FY 2025–26 Gross Block, Additions (₹185.00 L), Disposals (₹25.00 L), Depreciation (₹610.00 L), and Closing Net Block (₹5,420.00 L).',
      evidenceRationale:
        'Critical proving exhibit (document 1 of 2): On its face, WP-05 has timely dates (08 May & 11 May), neat sign-offs, reconciled TB figures, and full tickmarks [✓]; cross-checking EX-04 and EX-05 proves its cited files (FA-REG-01, INV-CAP-15..18, JV-DEP-09) lack underlying evidence and mask an ₹18.50 L depreciation shortfall.',
      kind: 'document',
      issuer: 'Prepared by: Arjun Nair, Audit Associate · Reviewed by: Audit Senior (11 May 2026)',
      referenceNo: 'WP-05 | File Ref: TB-FA-01 / FA-REG-01 | Prepared: 08 May 2026',
      sections: [
        {
          heading: '1. Fixed Assets & Depreciation Movement Schedule (FY 2025–26)',
          paragraphs: [
            'Gross Block: Opening Balance ₹6,840.00 Lakhs + Additions ₹185.00 Lakhs (Cross-ref INV-CAP-12..18) − Disposals ₹25.00 Lakhs = Closing Gross Block ₹7,000.00 Lakhs [✓ Cast & agreed to TB-FA-01].',
            'Accumulated Depreciation: Opening Balance ₹980.00 Lakhs + Depreciation Charge for FY 2025–26 ₹610.00 Lakhs (Cross-ref JV-DEP-09) − Accumulated Depreciation on Disposals ₹10.00 Lakhs = Closing Accumulated Depreciation ₹1,580.00 Lakhs [✓].',
            'Closing Net Block (WDV as at 31 March 2026): ₹7,000.00 Lakhs − ₹1,580.00 Lakhs = ₹5,420.00 Lakhs [✓ Agreed to Schedule III Non-Current Assets].',
          ],
        },
        {
          heading: '2. Audit Work Performed, Cross-References & Sign-Off',
          paragraphs: [
            'Procedures: (a) Reconciled Fixed Asset Register (FA-REG-01) with General Ledger [✓]; (b) Vouched 100% of FY 2025–26 PPE additions (₹185.00 Lakhs across INV-CAP-12 to INV-CAP-18) to tax invoices and installation certificates [✓]; (c) Recomputed annual depreciation of ₹610.00 Lakhs under Companies Act Schedule II useful lives and exact put-to-use dates (JV-DEP-09) [✓].',
            'Conclusion: Based on complete testing of INV-CAP-12..18 and depreciation recomputation, PPE closing balance of ₹5,420.00 Lakhs and depreciation of ₹610.00 Lakhs are fairly stated. | Prepared: Arjun Nair (08 May 2026) | Reviewed: Senior Audit Executive (11 May 2026).',
          ],
        },
      ],
      footerNote:
        'Cross-references cited: TB-FA-01, FA-REG-01, INV-CAP-12..18, JV-DEP-09.',
    },
    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'WP-06: Borrowings, Debt Covenants & Subsequent Events Review',
      category: 'Working Paper WP-06 (Submitted)',
      date: '2026-05-18',
      isKeyEvidence: true,
      summary:
        'Working paper reconciling ₹4,820.00 L total borrowings and ₹760.00 L finance costs, alongside Q4 covenant and subsequent event notes.',
      evidenceRationale:
        'Key documentation exhibit: Dated 18 May 2026 (3 days AFTER the 15 May report date — violating SA 230 timely preparation), leaves Reviewer blank, and ignores a Q4 DSCR covenant breach (1.08× vs 1.25× floor) on ₹1,100.00 L Term Loan B without an Ind AS 1 / SA 570 conclusion.',
      kind: 'document',
      issuer: 'Prepared by: Arjun Nair, Audit Associate · Reviewed by: [Pending Review]',
      referenceNo: 'WP-06 | File Ref: TB-LN-01 / LN-COV-02 | Prepared: 18 May 2026',
      sections: [
        {
          heading: '1. Borrowings Schedule as on 31 March 2026 (Cross-ref TB-LN-01)',
          paragraphs: [
            'Term Loan A (Sahyadri Commercial Bank Secured Machinery Loan — Non-Current): ₹2,140.00 Lakhs.',
            'Term Loan B (Axis Expansion Loan — Shown under Non-Current Borrowings): ₹1,100.00 Lakhs.',
            'Deccan Commercial Bank Working Capital Cash Credit Facility (Current Borrowings): ₹1,580.00 Lakhs.',
            'Total Borrowings: ₹2,140.00 + ₹1,100.00 + ₹1,580.00 = ₹4,820.00 Lakhs (Total Finance Cost in P&L: ₹760.00 Lakhs).',
          ],
        },
        {
          heading: '2. Covenant & Subsequent Events Note (Cross-ref LN-COV-02 & SUB-EVT-03)',
          paragraphs: [
            'Note on Axis Term Loan B (₹1,100.00 Lakhs): Financial covenant requires minimum Debt Service Coverage Ratio (DSCR) of 1.25×. Actual Q4 DSCR stood at 1.08×. Client CFO emailed lender requesting condonation waiver on 04 May 2026; formal written bank waiver has not yet been received.',
            'Subsequent Events (01 Apr – 15 May 2026): Scanned board minutes and legal register; no material post-balance-sheet items noted.',
            'Conclusion: Borrowings of ₹4,820.00 Lakhs properly classified as long-term; covenant waiver expected shortly, so no Ind AS 1 reclassification or going concern disclosure analysis needed. | Prepared: Arjun Nair (18 May 2026) | Reviewed by: [Blank].',
          ],
        },
      ],
      footerNote:
        'Cross-references: TB-LN-01, LN-COV-02 (Term Loan B Sanction Letter), SUB-EVT-03.',
    },
    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'DMS Electronic Audit Binder Index & File Upload Audit Trail (As at 19 June 2026)',
      category: 'Electronic Binder Upload Log',
      date: '2026-06-19',
      isKeyEvidence: true,
      summary:
        'System-generated Document Management System (DMS) log detailing every attachment uploaded, missing, or deleted across WP-01 to WP-06.',
      evidenceRationale:
        'Critical proving exhibit (document 2 of 2): Exposes that WP-05’s cited files (FA-REG-01, INV-CAP-15..18, JV-DEP-09) are either prior-year copies, missing (₹143.00 L), or unreviewed error alerts; also documents WP-04’s missing written bank confirmation and the June 19 post-report deletion of Bin 14 whiteout photo.',
      kind: 'table',
      unitNote: 'DMS Audit File #KSW-FY26 · Report Date: 15 May 2026 · Assembly Cutoff: 14 July 2026',
      columns: [
        { key: 'fileRef', label: 'Cited File Ref', type: 'text' },
        { key: 'wpLink', label: 'Linked WP', type: 'text' },
        { key: 'uploadDate', label: 'DMS Event Date', type: 'text' },
        { key: 'status', label: 'Actual File Status & System Hash Log', type: 'text' },
      ],
      rows: [
        {
          fileRef: 'BRS-NIB-04',
          wpLink: 'WP-04',
          uploadDate: '06 May 2026',
          status: 'Uploaded — PDF National Industrial Bank March & April cut-off bank statement matches ₹163.50 L.',
        },
        {
          fileRef: 'CNF-BNK-02',
          wpLink: 'WP-04',
          uploadDate: 'No Upload',
          status: 'MISSING PDF — Only 3-line memo of telephone call logged by Arjun Nair.',
        },
        {
          fileRef: 'FA-REG-01',
          wpLink: 'WP-05',
          uploadDate: '08 May 2026',
          status: 'DEFECTIVE ATTACHMENT — File uploaded is FY 2024–25 Fixed Asset Register (Prior Year); FY 2025–26 FAR not uploaded.',
        },
        {
          fileRef: 'INV-CAP-12..14',
          wpLink: 'WP-05',
          uploadDate: '08 May 2026',
          status: 'Uploaded — 3 CAPEX vendor invoices on file totaling ₹42.00 Lakhs.',
        },
        {
          fileRef: 'INV-CAP-15..18',
          wpLink: 'WP-05',
          uploadDate: 'No Upload',
          status: 'MISSING EVIDENCE — Zero invoices, zero installation certs, and zero verification notes on file for ₹143.00 Lakhs of additions.',
        },
        {
          fileRef: 'JV-DEP-09',
          wpLink: 'WP-05',
          uploadDate: '08 May 2026',
          status: 'UNRESOLVED WORKBOOK — Excel sheet shows formula variance (₹628.50 L recomputed vs ₹610.00 L booked), never cleared.',
        },
        {
          fileRef: 'LN-COV-02',
          wpLink: 'WP-06',
          uploadDate: '18 May 2026',
          status: 'POST-REPORT UPLOAD — Sanction agreement uploaded 3 days after 15 May report; no lender waiver attached.',
        },
        {
          fileRef: 'Bin14_Whiteout_Photo.jpg',
          wpLink: 'WP-02',
          uploadDate: '19 Jun 2026',
          status: 'DELETED BY A. NAIR — System trash log: removed after client complaint during 60-day assembly.',
        },
      ],
    },
    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'CAPEX Vouchers Inventory & Schedule II Depreciation Recomputation Extract',
      category: 'Underlying Audit Source Schedule',
      date: '2026-05-08',
      isKeyEvidence: true,
      summary:
        'Line-by-line register of FY 2025–26 PPE additions (INV-CAP-12..18 = ₹185.00 L) and Schedule II depreciation recomputation vs ₹610.00 L booked.',
      evidenceRationale:
        'Quantitative corroboration exhibit: Proves that only ₹42.00 L of ₹185.00 L additions (3 items) have invoices while ₹143.00 L (77.30%) lack evidence, and establishes the ₹18.50 L depreciation understatement (₹628.50 L vs ₹610.00 L).',
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Reconciled to ₹185.00 L PPE Additions & JV-DEP-09',
      columns: [
        { key: 'voucherRef', label: 'Ref Code', type: 'text' },
        { key: 'assetDesc', label: 'Asset Addition / Computation Line', type: 'text' },
        { key: 'amountL', label: 'Amount (₹ L)', type: 'number', align: 'right' },
        { key: 'docStatus', label: 'Underlying Evidence / Depreciation Check', type: 'text' },
      ],
      rows: [
        {
          voucherRef: 'INV-CAP-12',
          assetDesc: 'Ring Frame High-Efficiency Motor Upgrade',
          amountL: 16.0,
          docStatus: 'Tax Invoice & Commissioning Cert Verified on File',
        },
        {
          voucherRef: 'INV-CAP-13',
          assetDesc: 'Automatic Cone Winding Unit Retrofit',
          amountL: 14.0,
          docStatus: 'Tax Invoice & Commissioning Cert Verified on File',
        },
        {
          voucherRef: 'INV-CAP-14',
          assetDesc: 'Effluent Recycling Pump Replacement',
          amountL: 12.0,
          docStatus: 'Tax Invoice & Commissioning Cert Verified on File',
        },
        {
          voucherRef: 'INV-CAP-15',
          assetDesc: 'Automated Combing Line Phase II',
          amountL: 68.0,
          docStatus: 'NO Vendor Invoice / NO Put-to-Use Cert on File',
        },
        {
          voucherRef: 'INV-CAP-16',
          assetDesc: 'Dye Vat Automation PLC Panel',
          amountL: 45.0,
          docStatus: 'Proforma PO Only — NO Tax Invoice / NO GRN on File',
        },
        {
          voucherRef: 'INV-CAP-17',
          assetDesc: 'Captive Sub-Station Cable Laying',
          amountL: 19.0,
          docStatus: 'NO Contractor Bill / NO Installation Cert on File',
        },
        {
          voucherRef: 'INV-CAP-18',
          assetDesc: 'Packing Bay Conveyor Expansion',
          amountL: 11.0,
          docStatus: 'NO Vendor Invoice / NO Physical Check Note on File',
        },
        {
          voucherRef: 'TOTAL-CAP',
          assetDesc: 'Total PPE Additions (Vouched ₹42.00 L + Unvouched ₹143.00 L)',
          amountL: 185.0,
          docStatus: 'Matches WP-05 Addition Total (77.30% Unvouched)',
        },
        {
          voucherRef: 'DEP-COMP',
          assetDesc: 'Recomputed FY 2025–26 Depreciation (Correct Put-to-Use & Shift)',
          amountL: 628.5,
          docStatus: 'vs ₹610.00 L booked in TB & WP-05 (₹18.50 L Shortfall)',
        },
      ],
    },
    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'ISO 9001:2015 Quality Management System Surveillance Certificate',
      category: 'Routine Operational Certification',
      date: '2026-03-14',
      isKeyEvidence: false,
      summary:
        'Annual third-party ISO 9001 surveillance audit certificate for Coimbatore Yarn Spinning Units I & II.',
      evidenceRationale:
        'Irrelevant operational distractor: Standard manufacturing quality certification with an immaterial ₹0.35 L fee properly expensed; no bearing on SA 230 documentation or working paper integrity.',
      kind: 'document',
      issuer: 'Apex Industrial Standards Certification Pvt. Ltd.',
      referenceNo: 'ISO-QMS-2026-8841',
      sections: [
        {
          heading: 'Annual Quality Surveillance Renewal',
          paragraphs: [
            'Kaveri Spinning & Weaves Ltd. passed its annual ISO 9001:2015 surveillance review on 14 March 2026 with zero major non-conformities.',
            'Certification renewal invoice of ₹0.35 Lakhs was paid via NEFT and cleanly booked under Quality Testing & Inspection.',
          ],
        },
      ],
      footerNote: 'Routine quality certificate; clean compliance record.',
    },
    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Head Office Pantry & Courier Stamp Imprest Ledger (Q4 FY 2025–26)',
      category: 'Routine Administrative Imprest',
      date: '2026-03-31',
      isKeyEvidence: false,
      summary:
        'Quarter-4 petty cash disbursement sheet for office beverages, local courier stamps, and printer ribbons.',
      evidenceRationale:
        'Irrelevant administrative distractor: Total Q4 imprest spend of ₹0.44 Lakhs plus ₹0.06 Lakhs cash-in-hand reconciles cleanly to the ₹0.50 Lakh imprest float and is immaterial to SA 230 file closure.',
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Reconciled Q4 HO Imprest Float',
      columns: [
        { key: 'voucher', label: 'Voucher No.', type: 'text' },
        { key: 'date', label: 'Date', type: 'date' },
        { key: 'detail', label: 'Particulars', type: 'text' },
        { key: 'amountL', label: 'Amount (₹ L)', type: 'number', align: 'right' },
      ],
      rows: [
        {
          voucher: 'PC-801',
          date: '2026-01-20',
          detail: 'Pantry Filter Coffee & Tea Supplies',
          amountL: 0.16,
        },
        {
          voucher: 'PC-814',
          date: '2026-02-19',
          detail: 'Registered Post & Courier Dispatch Stamps',
          amountL: 0.12,
        },
        {
          voucher: 'PC-829',
          date: '2026-03-27',
          detail: 'Laser Printer Drums & Spiral Binding',
          amountL: 0.16,
        },
        {
          voucher: 'TOTAL',
          date: '2026-03-31',
          detail: 'Total Q4 Spend (₹0.44 L Vouchers + ₹0.06 L Cash = ₹0.50 L Imprest)',
          amountL: 0.44,
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-assembly-days-left',
      stage: 'risk-materiality',
      title: '1. Days Remaining in 60-Day File Assembly Window (as at 20 June 2026)',
      prompt:
        'Using the Audit Report date (15 May 2026) and the 60-day assembly rule closing on 14 July 2026 in EX-04, calculate how many calendar days remain as at 20 June 2026 to complete file assembly.',
      formatHint: 'Enter whole number of days (e.g., 24).',
      unitLabel: 'Days',
      suffix: 'days',
      expectedValue: 24,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['ex-04'],
      solutionSteps:
        'Audit Report Date: 15 May 2026. 60-day window = 16 remaining days in May + 30 days in June + 14 days in July = 14 July 2026. From 20 June 2026 to 14 July 2026 = (30 − 20) in June + 14 in July = 24 days remaining.',
      hints: {
        level1: 'Count remaining days from 20 June 2026 up to the 14 July 2026 assembly deadline.',
        level2: 'June has 30 days: (30 − 20) + 14.',
        level3: '24 days remain until the 60-day assembly window closes.',
      },
    },
    {
      id: 'calc-unvouched-ppe-pct',
      stage: 'risk-materiality',
      title: '2. Proportion of PPE Additions Lacking Underlying Vouchers (%)',
      prompt:
        'From EX-05, calculate what percentage of the ₹185.00 Lakhs total PPE additions has no supporting tax invoices or installation certificates on file.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 77.30).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 77.3,
      tolerance: 0.15,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      solutionSteps:
        'Unvouched additions = INV-CAP-15 (₹68.00L) + INV-CAP-16 (₹45.00L) + INV-CAP-17 (₹19.00L) + INV-CAP-18 (₹11.00L) = ₹143.00 Lakhs. Total Additions = ₹185.00 Lakhs. Percentage = (143.00 / 185.00) × 100 = 77.30%.',
      hints: {
        level1: 'Add the four unvouched CAPEX items in EX-05 and divide by ₹185.00 Lakhs.',
        level2: '(68 + 45 + 19 + 11) / 185 × 100 = (143 / 185) × 100.',
        level3: '77.30% of PPE additions lack supporting vouchers.',
      },
    },
    {
      id: 'calc-brs-adjustment',
      stage: 'testing',
      title: '3. Unadjusted Cash & Bank Overstatement in WP-04 (₹ Lakhs)',
      prompt:
        'Using WP-04 (EX-01), calculate the total ₹ Lakhs overstatement in closing Cash & Bank balances arising from unadjusted non-timing BRS items.',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places.',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 15.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01'],
      solutionSteps:
        'Cheques issued ₹36.50L are genuine timing differences. However, DEP-904 (₹14.00L customer cheque bounced on 02 Apr 2026) and ₹1.50L unrecorded National Industrial Bank bank charges debited on 31 Mar 2026 are not timing differences — Total Cash & Bank overstatement = ₹14.00L + ₹1.50L = ₹15.50 Lakhs.',
      hints: {
        level1: 'Exclude genuine issued-not-presented timing cheques; sum the dishonoured cheque and unbooked bank charges.',
        level2: '₹14.00 L + ₹1.50 L.',
        level3: 'Total Cash & Bank overstatement = ₹15.50 Lakhs.',
      },
    },
    {
      id: 'calc-dep-shortfall',
      stage: 'testing',
      title: '4. Unrecorded FY 2025–26 Depreciation Shortfall in WP-05 / JV-DEP-09 (₹ Lakhs)',
      prompt:
        'Compare the depreciation figure recorded and tickmarked in WP-05 (EX-02) against the recomputed Schedule II schedule in EX-05 to determine the understatement in ₹ Lakhs.',
      formatHint: 'Enter shortfall in ₹ Lakhs up to 2 decimal places.',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 18.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      solutionSteps:
        'Recomputed FY 2025–26 Depreciation (EX-05) = ₹628.50 Lakhs. Depreciation booked and ticked [✓] in WP-05 = ₹610.00 Lakhs. Understatement = ₹628.50L − ₹610.00L = ₹18.50 Lakhs.',
      hints: {
        level1: 'Subtract WP-05’s booked depreciation figure from EX-05’s recomputed Schedule II figure.',
        level2: '628.50 − 610.00.',
        level3: 'Depreciation shortfall = ₹18.50 Lakhs.',
      },
    },
  ],
  decisions: [
    {
      id: 'dec-wp-evidence-substance',
      stage: 'risk-materiality',
      title: 'Risk Judgement 1 — File Reliability Across WP-04, WP-05 & WP-06',
      context:
        'All three working papers carry reference codes and reconciled summary totals. Before signing off the final file checklist, you must verify which papers actually satisfy SA 230’s Experienced Auditor standard.',
      prompt:
        'Cross-checking WP-04, WP-05, and WP-06 (EX-01..EX-03) against EX-04 and EX-05, which assessment is strictly accurate?',
      options: [
        {
          id: 'opt-wp05-lacks-evidence',
          text: 'WP-05 lacks real evidence despite ticks/dates: FA-REG-01 is prior-year, ₹143L (77.3%) additions lack invoices, JV-DEP-09 hides ₹18.5L gap.',
        },
        {
          id: 'opt-wp05-clean',
          text: 'WP-05 is fully compliant with SA 230 because it carries valid dates (08 May & 11 May), reviewer sign-off, and exact TB reconciliation to ₹5,420.00L.',
        },
        {
          id: 'opt-wp04-only-issue',
          text: 'Only WP-04 and WP-06 have documentation defects, whereas WP-05 requires zero remediation prior to file assembly.',
        },
        {
          id: 'opt-wp06-fix-date',
          text: 'Backdate WP-06 from 18 May to 14 May so all three papers conform to SA 230 timely preparation without further testing.',
        },
      ],
      correctOptionId: 'opt-wp05-lacks-evidence',
      relevantExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference:
        'SA 230 — Audit Documentation (Experienced Auditor Test & Sufficiency of Evidence on File)',
      debriefExplanation:
        'WP-05 (EX-02) illustrates the "pretty but empty" documentation trap: its dates (08/11 May), sign-offs, and arithmetic look exemplary, yet EX-04 and EX-05 expose that FA-REG-01 is the prior-year schedule, ₹143.00 L (77.30%) of additions have no uploaded invoices, and JV-DEP-09 carries an unresolved ₹18.50 L depreciation error. Under SA 230, tickmarks and neat cross-references without underlying evidence fail the experienced auditor test.',
    },
    {
      id: 'dec-wp06-timely-covenant',
      stage: 'risk-materiality',
      title: 'Risk Judgement 2 — WP-06 Timely Preparation, Covenants & Reporting Section',
      context:
        'WP-06 (EX-03) was prepared on 18 May 2026 (three days after the 15 May report date) with a blank reviewer block and notes a Q4 DSCR breach (1.08× vs 1.25×) on ₹1,100.00 L Term Loan B without a formal lender waiver.',
      prompt:
        'Which audit documentation and reporting conclusion complies with SA 230, Ind AS 1, and SA 570?',
      options: [
        {
          id: 'opt-wp06-violation-murgc',
          text: 'WP-06 breaches SA 230 timely prep/sign-off; Ind AS 1 ₹1,100L callable debt needs written waiver; GC goes in separate MURGC (not EOM).',
        },
        {
          id: 'opt-wp06-eom',
          text: 'Keep Term Loan B as non-current based on CFO email assurance and cover any going-concern covenant uncertainty in an Emphasis of Matter paragraph.',
        },
        {
          id: 'opt-wp06-ok-60days',
          text: 'Dating WP-06 on 18 May 2026 is fully compliant because auditors have 60 days after 15 May to perform new covenant audit work.',
        },
        {
          id: 'opt-wp06-verbal',
          text: 'Record "waiver assured orally by Meridian Bank" inside WP-06 and omit reviewer sign-off since EQCR Engagement Partner Meera already reviewed WP-03.',
        },
      ],
      correctOptionId: 'opt-wp06-violation-murgc',
      relevantExhibitIds: ['ex-03', 'ex-04'],
      weight: 1,
      standardReference:
        'SA 230 (Timely Preparation & Review) · Ind AS 1 (Covenant Breach) · SA 570 (Separate MURGC Section)',
      debriefExplanation:
        'Audit work supporting the opinion must be performed and documented BEFORE the report date (15 May); the 60-day SQC 1 / SA 230 assembly window covers only administrative collation, never late fieldwork. Furthermore, if a DSCR covenant breach triggers a material uncertainty related to going concern that is adequately disclosed in the notes, SA 570 mandates a separate "Material Uncertainty Related to Going Concern" section — never an Emphasis of Matter paragraph.',
    },
    {
      id: 'dec-arjun-wp05-confrontation',
      stage: 'confrontation',
      title: 'Discussion 1 — Confronting Arjun Nair on WP-05 Tickmarks & Missing Evidence',
      context:
        'When questioned on why WP-05 carries [✓] tickmarks against FA-REG-01, INV-CAP-12..18, and JV-DEP-09 despite EX-04 showing missing files, Arjun offers a shortcut.',
      dialogue: [
        {
          speaker: 'Arjun Nair',
          role: 'Audit Associate',
          statement:
            'Senior, I was swamped on 08 May, so I reused last year’s FAR format, verified the first three bills totaling ₹42.00 Lakhs, and ticked the rest assuming management’s total ₹185.00 Lakhs matched. Shall I quietly slip the missing invoices into the binder dated 08 May and delete the DMS error alert?',
        },
      ],
      prompt:
        'How must you instruct Arjun Nair under SA 230 and SQC 1 during the 60-day assembly window?',
      options: [
        {
          id: 'opt-no-backdate-reperform',
          text: 'Forbid backdating/deleting DMS log: escalate ₹143L CAPEX & ₹18.5L depr. gap to Partner/EQCR; verify dated 20 Jun with written reasons.',
        },
        {
          id: 'opt-allow-backdate',
          text: 'Allow Arjun to upload the invoices dated 08 May 2026 since they relate to FY 2025–26 anyway and remove the unresolved Excel alert.',
        },
        {
          id: 'opt-rely-rep',
          text: 'Retain the ₹5,420.00 L sign-off by obtaining a one-line Management Representation letter confirming ₹185.00 L additions are genuine.',
        },
        {
          id: 'opt-delete-wp05',
          text: 'Remove WP-05 from the final binder entirely and merge its ₹5,420.00 L summary line into Trial Balance lead sheet TB-FA-01.',
        },
      ],
      correctOptionId: 'opt-no-backdate-reperform',
      relevantExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference:
        'SA 230 (Integrity of Audit Documentation, Post-Report Additions & Prohibition on Deletion/Backdating) · SA 580',
      debriefExplanation:
        'Backdating or deleting audit logs violates SA 230 integrity rules. Furthermore, discovering after the report date that ₹143.00 L (77.30%) of PPE additions were never vouched and depreciation is understated by ₹18.50 L requires immediate escalation to Partner Engagement Partner Ravi Sharma & EQCR Engagement Partner Meera under SA 230 / SA 560, obtaining genuine evidence now, and recording the exact current date (20 June) and reasons for any documentation added.',
    },
    {
      id: 'dec-meera-assembly-closure',
      stage: 'confrontation',
      title: 'Discussion 2 — EQCR Engagement Partner Meera Deshmukh on File Assembly & Written Confirmations',
      context:
        'Engagement Partner Meera checks WP-04’s missing written bank confirmation (CNF-BNK-02) and the 19 June deletion of Bin14_Whiteout_Photo.jpg ahead of the 14 July assembly cutoff.',
      dialogue: [
        {
          speaker: 'Engagement Partner Meera Deshmukh',
          role: 'EQCR Partner',
          statement:
            'Look at EX-04: Arjun deleted Bin 14’s whiteout photo on 19 June at the client’s request, logged a phone call instead of a written bank confirmation on WP-04, and skipped the ₹15.50 L BRS adjustment. What steps close this file cleanly?',
        },
      ],
      prompt:
        'Which comprehensive action plan satisfies Engagement Partner Meera and SA 230?',
      options: [
        {
          id: 'opt-restore-document-all',
          text: 'Restore Bin 14 photo with Jun 20 memo (SA 230: add only), get written SA 505 confirm, log WP-04 ₹15.5L BRS, assemble by 14 Jul 2026.',
        },
        {
          id: 'opt-keep-phone-note',
          text: 'Leave Bin 14 photo in trash as a duplicate, keep the signed phone memo in WP-04 since oral confirmations satisfy SA 505, and lock the binder today.',
        },
        {
          id: 'opt-extend-90days',
          text: 'Notify the Quality Review Board for an automatic 90-day extension to 15 August 2026 and resolve all missing papers next quarter.',
        },
        {
          id: 'opt-discard-rough',
          text: 'Purge both the June 19 deletion audit log and the WP-04 BRS sheet so only clean final Trial Balance extracts remain.',
        },
      ],
      correctOptionId: 'opt-restore-document-all',
      relevantExhibitIds: ['ex-01', 'ex-04'],
      weight: 1,
      standardReference:
        'SA 230 (Assembly & Retention) · SQC 1 (60-Day Limit) · SA 505 (Written External Confirmations)',
      debriefExplanation:
        'Under SA 230 and SQC 1, audit documentation must NEVER be deleted prior to the end of its retention period; Bin14_Whiteout_Photo.jpg must be restored with a dated June 20 modification memo stating who made/reviewed the addition and why. Under SA 505, external confirmations require direct written (or secure electronic) response—oral telephone calls do not suffice—and the ₹15.50 L unadjusted BRS error must be scheduled rather than dismissed.',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Test each working paper line and file index link across WP-04, WP-05, WP-06, EX-04, and EX-05. Record structured Condition, Criteria, and Effect findings for every documentation failure.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-wp04-brs',
        referenceCode: 'WP-04 / BRS-NIB-04',
        area: 'Bank BRS & SA 505 Confirmation',
        description:
          'Verify ₹163.50 L National Industrial Bank reconciliation arithmetic, ₹14.00 L bounced cheque (DEP-904), ₹1.50 L bank charges, and CNF-BNK-02 phone note.',
        recordedAmountLabel: '₹142.50 L Cash Book / ₹15.50 L Error',
        vouchingResult:
          'Arithmetic reconciles (142.50 + 36.50 − 14.00 − 1.50 = 163.50), but WP-04 contains two substantive errors: ₹15.50 L of genuine misstatements (bounced cheque + unbooked charges) are wrongly dismissed as timing differences, and CNF-BNK-02 in EX-04 has NO written SA 505 bank confirmation (telephone call memo only).',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-wp05-far',
        referenceCode: 'WP-05 / FA-REG-01',
        area: 'Fixed Asset Register Cross-Reference',
        description:
          'Trace cross-reference FA-REG-01 from cleanly presented WP-05 into the DMS Electronic File Upload Log (EX-04).',
        recordedAmountLabel: '₹5,420.00 L Closing WDV',
        vouchingResult:
          'Cross-document exception: Although WP-05 ticks FA-REG-01 [✓] and dates review 11 May 2026, EX-04 reveals the attached file FA-REG-01 is actually the PRIOR-YEAR FY 2024–25 Fixed Asset Register. No FY 2025–26 Fixed Asset Register exists on file.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-wp05-capex',
        referenceCode: 'WP-05 / INV-CAP-12..18',
        area: 'PPE Additions Vouching & Identifying Chars',
        description:
          'Trace all 7 CAPEX additions (₹185.00 L) ticked as "100% vouched [✓]" in WP-05 against EX-04 and EX-05.',
        recordedAmountLabel: '₹185.00 L Additions (₹143.00 L Missing)',
        vouchingResult:
          'Severe evidence gap: Only 3 vouchers (INV-CAP-12..14 = ₹42.00 L) exist in the binder. Items INV-CAP-15..18 totaling ₹143.00 Lakhs (77.30% of additions, 3.25× overall materiality) have zero invoices, installation certs, or physical verification notes.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
      {
        id: 'smp-wp05-dep',
        referenceCode: 'WP-05 / JV-DEP-09',
        area: 'Schedule II Depreciation Recomputation',
        description:
          'Verify JV-DEP-09 cross-referenced in WP-05 against DMS alert (EX-04) and recomputed Schedule II schedule (EX-05).',
        recordedAmountLabel: '₹610.00 L Booked vs ₹628.50 L Due',
        vouchingResult:
          'Misstatement hidden behind [✓] tickmark: EX-05 establishes correct FY 2025–26 depreciation is ₹628.50 Lakhs against ₹610.00 Lakhs booked — leaving an unadjusted understatement of ₹18.50 Lakhs that EX-04 shows was flagged as an unresolved workbook error.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
      {
        id: 'smp-wp06-cov',
        referenceCode: 'WP-06 / LN-COV-02',
        area: 'Borrowings Date, Sign-Off & Covenant Breach',
        description:
          'Verify WP-06 preparation date (18 May vs 15 May report), reviewer sign-off, and Axis Term Loan B (₹1,100.00 L) DSCR breach.',
        recordedAmountLabel: '₹1,100.00 L Term Loan B (DSCR 1.08×)',
        vouchingResult:
          'Multiple SA 230 & reporting errors: WP-06 was prepared on 18 May 2026 (post-report date), has a blank Reviewer block, and ignores an uncured Q4 DSCR covenant breach (1.08× vs 1.25× floor) with no written lender waiver or Ind AS 1/SA 570 analysis.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-ops-iso-imprest',
        referenceCode: 'EX-06 / EX-07',
        area: 'ISO 9001 Certificate & HO Petty Cash Float',
        description:
          'Check EX-06 (₹0.35 L ISO QMS fee) and EX-07 (₹0.44 L Q4 petty cash vouchers + ₹0.06 L cash = ₹0.50 L float).',
        recordedAmountLabel: '₹0.79 L Clean Operational Items',
        vouchingResult:
          'Clean operational records: Both schedules reconcile and are immaterial routine operating files unrelated to SA 230 documentation exceptions.',
        linkedExhibitId: 'ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-wp05-substance',
        title: 'Finding 1 — WP-05 Cross-Reference & Evidence Verification',
        prompt:
          'Document the results of tracing WP-05 (EX-02) cross-references into EX-04 and EX-05.',
        conditionPlaceholder:
          'Compare what WP-05 claims and tickmarks versus actual files uploaded in EX-04 and EX-05...',
        criteriaPlaceholder: 'Cite SA 230 (Experienced Auditor test & evidence on file) and SA 500...',
        effectPlaceholder:
          'Quantify missing vouchers (₹143.00 L / 77.30%), missing FY26 FAR, and ₹18.50 L depreciation shortfall...',
        modelCondition:
          'Although WP-05 is neatly presented with timely dates (08/11 May 2026), full sign-offs, reconciled TB figures (₹5,420.00 L WDV), and [✓] tickmarks, EX-04 and EX-05 prove FA-REG-01 is a prior-year FY24–25 file, INV-CAP-15..18 (₹143.00 L) have zero invoices or verification notes on file, and JV-DEP-09 masks an unresolved ₹18.50 L depreciation error.',
        modelCriteria:
          'SA 230 (documentation must enable an experienced auditor to understand evidence obtained and conclusions reached; work not supported on file is not audit evidence) and SA 500.',
        modelEffect:
          '₹143.00 Lakhs (77.30% of additions, 3.25× overall materiality of ₹44.00 L) is completely unsubstantiated, and depreciation is understated by ₹18.50 Lakhs. Requires immediate Partner/EQCR escalation and full evidence remediation.',
      },
      {
        id: 'fnd-wp04-brs-confirm',
        title: 'Finding 2 — WP-04 Bank Confirmation & Unadjusted BRS Errors',
        prompt:
          'Document the SA 505 confirmation and ₹15.50 L misstatement issues on WP-04 (EX-01).',
        conditionPlaceholder:
          'Note the verbal telephone call memo in CNF-BNK-02 and the ₹14.00 L + ₹1.50 L unadjusted BRS lines...',
        criteriaPlaceholder: 'Cite SA 230 and SA 505 (direct written confirmation)...',
        effectPlaceholder:
          'Quantify the ₹15.50 L overstatement of Cash & Bank and required documentation fix...',
        modelCondition:
          'WP-04 closes Cash & Bank with only a telephone memo to the National Industrial Bank Branch Manager (CNF-BNK-02 missing PDF in EX-04) and treats a ₹14.00 L dishonoured cheque (DEP-904) plus ₹1.50 L unbooked Q4 bank charges as immaterial timing differences.',
        modelCriteria:
          'SA 505 (external confirmations must be written/securely authenticated direct replies) and SA 230 (documenting all misstatements accumulated and basis for materiality conclusion).',
        modelEffect:
          'Cash & Bank is overstated by ₹15.50 Lakhs (Debtors understated ₹14.00 L; Bank Charges understated ₹1.50 L), and year-end cash existence lacks valid SA 505 documentation.',
      },
      {
        id: 'fnd-wp06-assembly',
        title: 'Finding 3 — WP-06 Post-Report Date, Covenant Breach & June 19 Deletion',
        prompt:
          'Record the SA 230 timely preparation, reviewer sign-off, Ind AS 1 / SA 570, and post-assembly file integrity breaches.',
        conditionPlaceholder:
          'Note 18 May date on WP-06, blank reviewer, DSCR 1.08× covenant breach, and June 19 Bin 14 deletion...',
        criteriaPlaceholder: 'Cite SA 230, SQC 1 (60-day assembly), Ind AS 1, and SA 570 (MURGC section)...',
        effectPlaceholder:
          'Specify file integrity remediation required before the 14 July 2026 assembly cutoff...',
        modelCondition:
          'WP-06 is dated 18 May 2026 (3 days after the 15 May report date) with no reviewer sign-off and dismisses an uncured DSCR breach (1.08× vs 1.25×) on ₹1,100.00 L Term Loan B without lender waiver evidence; additionally, EX-04 records deletion of Bin14_Whiteout_Photo.jpg on 19 June 2026.',
        modelCriteria:
          'SA 230 & SQC 1 (timely preparation before report date; 60-day administrative assembly only; no deletions; additions logged with date & reason), Ind AS 1, and SA 570 (separate MURGC section, never Emphasis of Matter).',
        modelEffect:
          'Must restore Bin 14 photo with a dated June 20 modification memo, prevent any backdating of WP-06, escalate missing covenant/PPE evidence to Partner & EQCR, and complete clean assembly by 14 July 2026.',
      },
    ],
  },
  writtenQuestions: [
    {
      id: 'wq-sa230-wp05-rewrite',
      title:
        'Written Task — Rewrite WP-05 (Property, Plant & Equipment & Depreciation) to SA 230 Standards',
      prompt:
        'Rewrite WP-05 (EX-02) from scratch as a complete, honest, SA 230-compliant working paper that fixes every documentation flaw revealed by EX-04 and EX-05: proper preparer/reviewer metadata and dates, reconciled PPE movement schedule, specific identifying characteristics for every item tested (separating vouched INV-CAP-12..14 from unvouched INV-CAP-15..18), depreciation recomputation variance (₹18.50 L shortfall), and an evidence-backed conclusion requiring Partner/EQCR escalation.',
      guidanceNote:
        'Do NOT copy WP-05’s false [✓] tickmarks or rubber-stamp conclusion! Include: (1) Complete Header Block (Client, FY, WP Ref WP-05-REV, Actual Preparation/Review Date 20 June 2026 — never backdated, Preparer & Reviewer names/designations); (2) Reconciled Gross Block & Net Block Table (₹6,840.00 L + ₹185.00 L − ₹25.00 L = ₹7,000.00 L; Accum Dep ₹1,580.00 L; Net Block ₹5,420.00 L); (3) Itemised Identifying Characteristics & Results Table showing INV-CAP-12 (₹16.00 L), INV-CAP-13 (₹14.00 L), and INV-CAP-14 (₹12.00 L) totaling ₹42.00 L verified, vs INV-CAP-15 (₹68.00 L), INV-CAP-16 (₹45.00 L), INV-CAP-17 (₹19.00 L), and INV-CAP-18 (₹11.00 L) totaling ₹143.00 L (77.30%) lacking evidence, plus FA-REG-01 prior-year file defect; (4) Schedule II Depreciation Computation variance (₹628.50 L recomputed vs ₹610.00 L booked = ₹18.50 L shortfall); and (5) Clear Conclusion withholding sign-off & documenting SA 230 post-report remediation log.',
      recommendedWords: '260–420 words',
      modelAnswer: [
        'WORKING PAPER REF: WP-05-REV (Replaces defective draft WP-05) | Client: Kaveri Spinning & Weaves Ltd. | Period: FY 2025–26 (31 March 2026) | Subject: Property, Plant & Equipment (Ind AS 16) & Depreciation Audit Testing | Current Remediation Date: 20 June 2026 (Audit Report Date: 15 May 2026; Added per SA 230 during 60-day assembly window closing 14 July 2026 — NOT backdated) | Prepared/Re-tested by: Arjun Nair, Audit Associate | Reviewed by: Audit Senior (20 June 2026) | Cross-Refs: TB-FA-01, FA-REG-01 (Defect Noted), INV-CAP-12..18, JV-DEP-09.',
        '1. Trial Balance & Movement Schedule Reconciliation: Opening Gross Block ₹6,840.00 L + Additions ₹185.00 L − Disposals ₹25.00 L = Closing Gross Block ₹7,000.00 L. Opening Accum. Depreciation ₹980.00 L + Booked Depreciation ₹610.00 L − Disposals Dep. ₹10.00 L = Closing Accum. Depreciation ₹1,580.00 L. Closing Book Net Block (WDV) = ₹5,420.00 L (matches TB-FA-01 prior to audit adjustments). EXCEPTION ON FAR (FA-REG-01): DMS file FA-REG-01 uploaded on 08 May 2026 is a prior-year FY 2024–25 register; FY 2025–26 FAR reconciliation could NOT be completed and must be obtained.',
        '2. Identifying Characteristics & Vouching Results of FY 2025–26 Additions (Total ₹185.00 L; Population Tested: 100% of 7 Capex items INV-CAP-12 to INV-CAP-18): (a) Verified with Tax Invoices & Commissioning Certificates (₹42.00 L / 22.70%): INV-CAP-12 Ring Frame Motor Upgrade ₹16.00 L [✓]; INV-CAP-13 Winding Unit Retrofit ₹14.00 L [✓]; INV-CAP-14 Effluent Pump Replacement ₹12.00 L [✓]. (b) EXCEPTIONS — No Tax Invoices, Installation Certs, or Physical Verification Notes on File (₹143.00 L / 77.30%, exceeding ₹44.00 L Planning Materiality by 3.25×): INV-CAP-15 Automated Combing Line Phase II (₹68.00 L); INV-CAP-16 Dye Vat Automation PLC Panel — Proforma PO only (₹45.00 L); INV-CAP-17 Captive Sub-Station Cable Laying (₹19.00 L); INV-CAP-18 Packing Bay Conveyor Expansion (₹11.00 L).',
        '3. Depreciation Recomputation (JV-DEP-09 under Schedule II & Ind AS 16): Recomputed depreciation using verified put-to-use dates and shift allowances = ₹628.50 Lakhs vs ₹610.00 Lakhs booked in Trial Balance. Unadjusted Depreciation Shortfall = ₹18.50 Lakhs (Dr Depreciation Expense ₹18.50 L / Cr Accumulated Depreciation ₹18.50 L, reducing Closing Net Block to ₹5,401.50 L).',
        '4. Conclusion & SA 230 Post-Report Assembly Action Note: Prior sign-off on draft WP-05 is revoked because underlying evidence was missing from the audit file despite tickmarks. Insufficient appropriate audit evidence exists on file for ₹143.00 Lakhs (77.30%) of PPE additions, FY 2025–26 FAR is absent, and depreciation is understated by ₹18.50 Lakhs. Escalated immediately to Engagement Partner Engagement Partner Ravi Sharma & EQCR Engagement Partner Meera Deshmukh on 20 June 2026 under SA 230 and SA 560 for urgent CAPEX verification and adjustment assessment; original draft WP-05 and DMS logs are retained intact (no deletions).',
      ],
      keyTerms: [
        { term: '20 June', aliases: ['june 20', 'not backdated', '15 may'] },
        { term: 'FA-REG-01', aliases: ['prior-year', 'fixed asset register'] },
        { term: '42.00', aliases: ['INV-CAP-12', 'INV-CAP-13', 'INV-CAP-14'] },
        { term: '143.00', aliases: ['77.30', 'INV-CAP-15', 'INV-CAP-16', 'INV-CAP-17', 'INV-CAP-18'] },
        { term: '628.50', aliases: ['18.50', 'JV-DEP-09'] },
        { term: '5,420.00', aliases: ['5420', '185.00', '7,000.00'] },
        { term: 'SA 230', aliases: ['experienced auditor', 'no deletions', 'retained'] },
        { term: 'Engagement Partner Meera', aliases: ['Ravi Sharma', 'escalat', 'revoked'] },
      ],
      rubric: [
        {
          id: 'rub-header-dates',
          criterion: 'Honest Metadata, Current Date & SA 230 Modification Trail',
          detail:
            'Includes complete WP-05-REV header, preparer & reviewer names, actual remediation date (20 June 2026) without backdating, and cross-references.',
          maxPoints: 5,
        },
        {
          id: 'rub-tb-far-tie',
          criterion: 'PPE Movement Reconciliation & Missing FY 2025–26 FAR Disclosure',
          detail:
            'Reconciles Gross Block (₹7,000.00 L), Accum Dep (₹1,580.00 L), and WDV (₹5,420.00 L) while explicitly flagging FA-REG-01 as prior-year.',
          maxPoints: 5,
        },
        {
          id: 'rub-identifying-chars',
          criterion: 'Identifying Characteristics of Specific Items Tested (INV-CAP-12..18)',
          detail:
            'Lists specific item IDs separating ₹42.00 L vouched additions (INV-CAP-12..14) from ₹143.00 L (77.30%) unvouched additions (INV-CAP-15..18).',
          maxPoints: 5,
        },
        {
          id: 'rub-dep-variance',
          criterion: 'Depreciation Recomputation & ₹18.50 L Variance Entry',
          detail:
            'Documents Schedule II recomputation (₹628.50 L vs ₹610.00 L booked) and states the ₹18.50 L unadjusted shortfall.',
          maxPoints: 5,
        },
        {
          id: 'rub-conclusion-escalation',
          criterion: 'Evidence-Backed Conclusion, Retention & Partner/EQCR Escalation',
          detail:
            'Withdraws false clearance, concludes evidence is insufficient, preserves original file logs without deletion, and escalates to Partner & EQCR.',
          maxPoints: 5,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-wp05-empty-facade',
      title: '1. Well-Presented WP-05 Has No Real Underlying Evidence on File',
      summary:
        'WP-05 (EX-02) carried clean dates (08 & 11 May), reviewer sign-off, reconciled totals (₹5,420.00 L), and [✓] tickmarks, but cross-checking EX-04 (DMS Log) and EX-05 proves FA-REG-01 is prior-year FY 2024–25, ₹143.00 L (77.30%) of additions (INV-CAP-15..18) have zero invoices/certs, and JV-DEP-09 hides an ₹18.50 L depreciation understatement.',
      provingExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      standardReference:
        'SA 230 (Experienced Auditor Test & Evidentiary Support) · SA 500 · Ind AS 16',
      detectionDecisionIds: ['dec-wp-evidence-substance', 'dec-arjun-wp05-confrontation'],
      detectionCalculationIds: ['calc-unvouched-ppe-pct', 'calc-dep-shortfall'],
      detectionRequiredExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
    },
    {
      id: 'iss-wp04-brs-confirm',
      title: '2. WP-04 Unadjusted BRS Misstatement (₹15.50 L) & Missing Written SA 505 Confirmation',
      summary:
        'WP-04 (EX-01) reconciles arithmetically to ₹163.50 L but wrongly dismisses a ₹14.00 L bounced cheque and ₹1.50 L unbooked charges (₹15.50 L overstatement) and relies on an oral phone call instead of a written SA 505 confirmation (EX-04 CNF-BNK-02).',
      provingExhibitIds: ['ex-01', 'ex-04'],
      standardReference: 'SA 230 (Conclusions Matching Results) · SA 505 (Written Confirmations)',
      detectionSampleIds: ['smp-wp04-brs'],
      detectionCalculationIds: ['calc-brs-adjustment'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-04'],
    },
    {
      id: 'iss-wp06-late-covenant',
      title: '3. WP-06 Dated After Audit Report (18 May), Blank Reviewer & Covenant Breach',
      summary:
        'WP-06 (EX-03) was prepared on 18 May 2026 (3 days after the 15 May report date) with no reviewer sign-off, and dismisses an uncured Q4 DSCR breach (1.08× vs 1.25×) on ₹1,100.00 L Term Loan B without Ind AS 1 / SA 570 analysis.',
      provingExhibitIds: ['ex-03', 'ex-04'],
      standardReference:
        'SA 230 (Timely Preparation & Reviewer Sign-Off) · Ind AS 1 · SA 570 (Separate MURGC Section)',
      detectionDecisionIds: ['dec-wp06-timely-covenant'],
      detectionSampleIds: ['smp-wp06-cov'],
      detectionRequiredExhibitIds: ['ex-03', 'ex-04'],
    },
    {
      id: 'iss-june19-deletion',
      title: '4. Post-Report File Deletion of Bin 14 Photo & 60-Day Assembly Integrity',
      summary:
        'EX-04 logs Arjun Nair deleting Bin14_Whiteout_Photo.jpg on 19 June 2026 with 24 days left in the 60-day assembly window (closing 14 July 2026). Additions are allowed with logged reasons/dates; deletions are strictly forbidden.',
      provingExhibitIds: ['ex-04'],
      standardReference: 'SA 230 (Post-Report Assembly & No Deletion) · SQC 1 (60-Day Assembly)',
      detectionDecisionIds: ['dec-meera-assembly-closure'],
      detectionCalculationIds: ['calc-assembly-days-left'],
      detectionRequiredExhibitIds: ['ex-04'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-sa230-1',
      question:
        'Exam Question 1 (SA 230 — Experienced Auditor & Evidentiary Substance): During file inspection, a Fixed Assets working paper bears timely preparer/reviewer dates, exact Trial Balance ties, and "[✓]" tickmarks across 100% of additions, yet the electronic binder lacks underlying vendor invoices for 77.30% of additions and attaches the prior-year FAR. Does this working paper comply with SA 230?',
      standardReference: 'SA 230 — Audit Documentation (Form, Content & Extent) · SA 500',
      suggestedAnswer:
        'No. Under SA 230, audit documentation must be sufficient to enable an experienced auditor, having no previous connection with the audit, to understand the nature, timing, and extent of procedures performed, the results obtained, and the audit evidence gathered. Neat formatting, timely dates, and rubber-stamped "[✓]" tickmarks without the underlying FAR, tax invoices, and recomputation workpapers on file fail SA 230 and SA 500, and cannot support an audit conclusion.',
    },
    {
      id: 'fq-sa230-2',
      question:
        'Exam Question 2 (SA 230 & SQC 1 — Assembly Window vs. Late Audit Work): The statutory audit report was signed on 15 May 2026. Associate Arjun prepares WP-06 on 18 May 2026, and later deletes a whiteout inventory photo on 19 June 2026 inside the 60-day window ending 14 July 2026. Evaluate both actions.',
      standardReference: 'SA 230 (Timely Preparation & File Assembly) · SQC 1 (60-Day Assembly Limit)',
      suggestedAnswer:
        'Both actions breach SA 230. First, SA 230 requires timely preparation of audit documentation before the auditor’s report date (15 May); the 60-day final file assembly window under SQC 1 is strictly an administrative collation process and does not allow performing or documenting new substantive procedures after the report date (18 May). Second, SA 230 strictly prohibits deleting or discarding audit documentation of any nature before the end of its retention period—deleting Bin 14’s whiteout photo on 19 June is impermissible; it must be restored with a dated modification note recording who made/reviewed the addition and why.',
    },
    {
      id: 'fq-sa230-3',
      question:
        'Exam Question 3 (SA 230, Ind AS 1 & SA 570 — Debt Covenant Breach Documentation): If WP-06 uncovers an uncured DSCR covenant breach (1.08× vs 1.25×) on ₹1,100.00 Lakhs of Term Loan B without a written pre-year-end waiver, what must be documented, and how should any adequately disclosed material uncertainty related to going concern be presented in the Auditor’s Report?',
      standardReference: 'SA 230 · Ind AS 1 · SA 570 (Material Uncertainty Related to Going Concern)',
      suggestedAnswer:
        'The auditor must document the exact loan covenant terms, actual DSCR calculation, absence of an unconditional lender waiver prior to year-end, the Ind AS 1 current/non-current reclassification impact on the ₹1,100.00 Lakhs loan, and management’s going concern assessment. Under SA 570, if a material uncertainty related to going concern exists and is adequately disclosed in the financial statements, the auditor must report it under a separate section titled "Material Uncertainty Related to Going Concern" (MURGC)—never inside an Emphasis of Matter paragraph.',
    },
  ],
};
