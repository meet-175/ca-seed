import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: SA 220 — The EQCR Veto
 * Case ID: sa220-eqcr-veto | ClientId: ca-final-sa220-eqcr
 * Route: /audit-lab/ca-final-sa220-eqcr
 *
 * Designed for 20–25 minutes of realistic CA Final Quality Control & Bank Audit work covering:
 *   1. Respecting independent EQCR veto authority before report release (SA 220 ¶19 & SQC 1 — still in force;
 *      ICAI deferred SQM 1 and SQM 2 on 31 March 2026 until further notice)
 *   2. Enforcing the Dating Rule: auditor's report date cannot precede EQCR completion (05 May vs 30 Apr 2026)
 *   3. Preserving veto messages, NPA evidence & Adverse Opinion difference-of-opinion resolution (SA 220 / SA 230)
 *   4. Hidden Twist: Team's own NPA working (EX-01) misclassified Loan LN-104 as D1 instead of D3 (10 Jan 2022
 *      NPA date in EX-02 = 3.22 yrs in Doubtful → 100% provision), missing +₹30.00 Cr shortfall that even
 *      the EQCR reviewer missed (true provision shortfall ₹126.20 Cr; total PBT overstatement ₹148.60 Cr = 61.92%)
 *
 * All entities, borrowers, and personnel are strictly fictional.
 * Every figure reconciles across exhibits except the documented team classification error on LN-104.
 * Uncertain paragraph numbers and regulatory rates/limits are marked "VERIFY".
 */
export const SA220_EQCR_VETO_CASE: FinalCaseDefinition = {
  id: 'sa220-eqcr-veto',
  clientId: 'ca-final-sa220-eqcr',
  caseCode: 'FINAL-A3 · SA 220 & SQC 1',
  title: 'SA 220 — The EQCR Veto',
  subtitle:
    'Independent EQCR Veto Authority (SA 220 ¶19 & SQC 1), Report Dating Rule, NPA Provisioning Verification & Difference-of-Opinion Preservation (SA 230)',
  auditType: 'Quality Control for an Audit of Financial Statements — Listed Bank Audit (SA 220 / SQC 1 / SA 230)',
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
    clientName: 'Sahyadri Mercantile Bank Ltd. (Listed Private Sector Bank)',
    entityProfile: 'Listed Commercial Bank · Mandatory EQCR Engagement under SA 220 & SQC 1',
    roleTitle: 'Senior Audit Manager — Chatterjee, Nair & Associates, Chartered Accountants',
    reportingPeriod: 'Financial Year Ended 31 March 2026 (April–May 2026 Sign-Off Standoff)',
    applicableStandards: [
      'SA 220 — Quality Control for an Audit of Financial Statements (¶19 EQCR Completion & Dating Rule; Differences of Opinion)',
      'SQC 1 — Quality Control for Firms (STILL IN FORCE: ICAI deferred SQM 1 and SQM 2 on 31 March 2026 until further notice)',
      'SA 230 — Audit Documentation (Preserving Significant Findings, EQCR Veto & Difference-of-Opinion Resolution; 60-Day Assembly)',
      'SA 705 (Revised) — Adverse Opinion (Material & Pervasive Misstatement) & RBI IRAC NPA Provisioning Norms',
    ],
    background: [
      'Chatterjee, Nair & Associates, Chartered Accountants are completing the FY 2025–26 statutory audit of Sahyadri Mercantile Bank Ltd., a listed private sector bank reporting Draft Profit Before Tax (PBT) of ₹240.00 Crore. Because the client is a listed entity, Engagement Quality Control Review (EQCR) is mandatory under SA 220 and SQC 1 (which remains in force following ICAI’s 31 March 2026 deferral of SQM 1 and SQM 2 until further notice).',
      'During final sign-off, a major standoff broke out between Engagement Partner Engagement Partner Rajesh Chatterjee (who prepared a draft Qualified Opinion pre-dated 30 April 2026 to match the Bank’s Board meeting date) and Independent EQCR Reviewer Engagement Partner Meenakshi Nair (who issued a formal EQCR Veto on 02 May 2026 insisting on an Adverse Opinion over massive unadjusted NPA provisions and unreversed interest).',
      'As Senior Audit Manager, you must audit the engagement file itself—cross-checking the team’s NPA working paper against the Core Banking NPA Ageing Register, reviewing the EQCR veto memo, draft report, and sign-off timeline, computing exact provisioning and PBT impacts, handling two rounds of partner pushback, and drafting the formal EQCR Query Response & Dating/Archival Memorandum.',
    ],
    objectives: [
      'Inspect all 7 exhibits (EX-01 through EX-07), separate substantive engagement-file evidence from routine bank circulars, and cross-check every stressed loan in the team’s NPA working paper against raw CBS ageing data.',
      'Calculate Overall Audit Materiality and verify every NPA provision shortfall and interest reversal across LN-101 through LN-104, recording structured Condition / Criteria / Effect findings.',
      'Resolve two pushback rounds from Engagement Partner Engagement Partner Rajesh Chatterjee on report dating, re-opening NPA workings, and file preservation, then draft the EQCR Query Response & SA 220 Dating Memorandum.',
    ],
    financialSnapshot: [
      {
        label: 'Bank Draft PBT',
        value: '₹240.00 Cr',
        sublabel: 'FY 2025–26 Unadjusted Draft P&L (EX-03/05)',
      },
      {
        label: '4 Stressed Loans',
        value: '₹340.00 Cr',
        sublabel: 'LN-101 to LN-104 Combined Exposure (EX-01/02)',
      },
      {
        label: 'Draft Report Date',
        value: '30 Apr 2026',
        sublabel: 'Board Approval Date vs 05 May EQCR Sign-Off',
      },
      {
        label: 'Quality Framework',
        value: 'SA 220 & SQC 1',
        sublabel: 'SQM 1/2 Deferred 31 Mar 2026 (SQC 1 In Force)',
      },
    ],
    partnerMemo:
      'EQCR Quality Desk Note (Engagement Partner Meenakshi Nair): Under SA 220 ¶19 and SQC 1, an Engagement Partner cannot bypass an EQCR veto or pre-date a report prior to EQCR completion. Before you draft our final resolution memorandum, re-verify EVERY calculation in WP-NPA-14 against the raw Core Banking System ageing register—never assume an engagement working paper is error-free.',
  },
  exhibits: [
    {
      id: 'ex-01-npa-working',
      kind: 'table',
      code: 'EX-01',
      title: 'Audit Team Working Paper WP-NPA-14 — Stressed Loan Provisioning & Interest Reversal Summary',
      category: 'NPA Working',
      date: '28 Apr 2026',
      summary:
        'Engagement team’s NPA provisioning working paper covering four high-value stressed corporate accounts (LN-101 to LN-104) submitted to the Engagement Partner and EQCR Reviewer.',
      isKeyEvidence: true,
      evidenceRationale:
        'Primary team working paper quantifying ₹96.20 Cr provision shortfall and ₹22.40 Cr unreversed interest (₹118.60 Cr total)—AND containing the hidden team error on LN-104 (misclassified as D1 @ 25% secured instead of D3 @ 100%, understating the provision shortfall by ₹30.00 Cr!).',
      unitNote:
        'Ref: CNA/SMB/WP-NPA-14 · Prepared by Audit Team (28 Apr 2026) · RBI IRAC Norms: Sub-Std Sec 15%, Sub-Std Unsec 25%, D1 Sec 25%, D2 Sec 40%, D3 Sec 100%, All Unsec Portion 100% · All amounts in ₹ Crore',
      columns: [
        { key: 'loanId', label: 'Loan ID', type: 'text', align: 'left' },
        { key: 'borrower', label: 'Borrower Account', type: 'text', align: 'left' },
        { key: 'teamClass', label: 'Team IRAC Class', type: 'text', align: 'left', filterable: true },
        { key: 'balanceCr', label: 'Balance (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'teamReqProvCr', label: 'Team Req. Prov (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'bankProvCr', label: 'Bank Prov (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'teamShortfallCr', label: 'Team Shortfall (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'intReversalCr', label: 'Interest Reversal (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          loanId: 'LN-101',
          borrower: 'Godavari Steel Alloys Ltd. (Secured)',
          teamClass: 'Sub-Standard (15%)',
          balanceCr: 110.0,
          teamReqProvCr: 16.5,
          bankProvCr: 0.44,
          teamShortfallCr: 16.06,
          intReversalCr: 8.8,
        },
        {
          loanId: 'LN-102',
          borrower: 'Konkan Ports Logistics Ltd. (Unsecured ab-initio)',
          teamClass: 'Sub-Standard Unsec (25%)',
          balanceCr: 90.0,
          teamReqProvCr: 22.5,
          bankProvCr: 0.36,
          teamShortfallCr: 22.14,
          intReversalCr: 7.2,
        },
        {
          loanId: 'LN-103',
          borrower: 'Deccan Infrastructure EPC Ltd. (₹50 Cr Sec / ₹30 Cr Unsec)',
          teamClass: 'Doubtful-2 (40% / 100%)',
          balanceCr: 80.0,
          teamReqProvCr: 50.0,
          bankProvCr: 12.0,
          teamShortfallCr: 38.0,
          intReversalCr: 6.4,
        },
        {
          loanId: 'LN-104',
          borrower: 'Vidarbha Textile Exports Ltd. (₹40 Cr Sec / ₹20 Cr Unsec)',
          teamClass: 'Doubtful-1 (25% / 100%)',
          balanceCr: 60.0,
          teamReqProvCr: 30.0,
          bankProvCr: 10.0,
          teamShortfallCr: 20.0,
          intReversalCr: 0.0,
        },
        {
          loanId: 'TOTAL',
          borrower: 'WP-NPA-14 Team Summary (As Submitted)',
          teamClass: '4 Stressed Accounts',
          balanceCr: 340.0,
          teamReqProvCr: 119.0,
          bankProvCr: 22.8,
          teamShortfallCr: 96.2,
          intReversalCr: 22.4,
        },
      ],
      footnote:
        'WP-NPA-14 Team Summary Total PBT Overstatement = ₹96.20 Cr (Provision Shortfall) + ₹22.40 Cr (Unreversed Accrued NPA Interest) = ₹118.60 Crore. Note: LN-104 interest had already been reversed in prior years.',
    },
    {
      id: 'ex-02-cbs-ageing-register',
      kind: 'table',
      code: 'EX-02',
      title: 'Core Banking System (CBS) NPA Ageing & Approved Collateral Valuation Register (As at 31 Mar 2026)',
      category: 'CBS Source Data',
      date: '31 Mar 2026',
      summary:
        'Raw Finacle/CBS NPA inception dates, elapsed duration in Doubtful category, and independent valuer realisable security values for LN-101 through LN-104.',
      isKeyEvidence: true,
      evidenceRationale:
        'Hidden Twist proving exhibit: cross-checking EX-02 against EX-01 reveals that Loan LN-104 (Vidarbha Textile Exports, ₹60.00 Cr) became NPA on 10 January 2022—meaning it has spent 3.22 YEARS in the Doubtful category (> 3 years = Doubtful-3 [D3] @ 100% on ALL ₹60.00 Cr, NOT D1 @ 25% on ₹40 Cr secured!). Both the team and EQCR missed this extra ₹30.00 Cr shortfall (true shortfall = ₹126.20 Cr; total PBT impact = ₹148.60 Cr = 61.92% of Draft PBT).',
      unitNote:
        'Ref: SMB/CBS/NPA-AGE/31MAR26 · Direct System Extract · RBI Doubtful Sub-Categories: D1 (≤1 yr in Doubtful: 25% Sec / 100% Unsec); D2 (1–3 yrs: 40% Sec / 100% Unsec); D3 (>3 yrs: 100% Sec & 100% Unsec)',
      columns: [
        { key: 'loanId', label: 'Loan ID', type: 'text', align: 'left' },
        { key: 'npaDate', label: 'CBS NPA Date', type: 'date', align: 'left' },
        { key: 'doubtfulSince', label: 'Doubtful Since', type: 'text', align: 'left' },
        { key: 'yrsDoubtful', label: 'Time in Doubtful', type: 'text', align: 'left' },
        { key: 'balanceCr', label: 'O/S Balance (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'secValueCr', label: 'Valued Security (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'unsecPortionCr', label: 'Unsecured (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          loanId: 'LN-101',
          npaDate: '16 Nov 2025',
          doubtfulSince: 'N/A (Sub-Standard)',
          yrsDoubtful: '135 days overdue',
          balanceCr: 110.0,
          secValueCr: 110.0,
          unsecPortionCr: 0.0,
        },
        {
          loanId: 'LN-102',
          npaDate: '02 Oct 2025',
          doubtfulSince: 'N/A (Sub-Standard Unsec)',
          yrsDoubtful: '180 days overdue',
          balanceCr: 90.0,
          secValueCr: 0.0,
          unsecPortionCr: 90.0,
        },
        {
          loanId: 'LN-103',
          npaDate: '15 Jan 2024',
          doubtfulSince: '15 Jan 2025',
          yrsDoubtful: '1.21 years (1–3 yrs)',
          balanceCr: 80.0,
          secValueCr: 50.0,
          unsecPortionCr: 30.0,
        },
        {
          loanId: 'LN-104',
          npaDate: '10 Jan 2022',
          doubtfulSince: '10 Jan 2023',
          yrsDoubtful: '3.22 years (> 3 yrs)',
          balanceCr: 60.0,
          secValueCr: 40.0,
          unsecPortionCr: 20.0,
        },
      ],
      footnote:
        'Extracted directly from Sahyadri Mercantile Bank Core Banking System (CBS) without manual intervention. Independent RICS/IBBI collateral valuations confirmed as at 28 Feb 2026.',
    },
    {
      id: 'ex-03-eqcr-review-notes',
      kind: 'document',
      code: 'EX-03',
      title: 'Independent EQCR Review Notes & Formal Veto Memorandum (Engagement Partner Meenakshi Nair)',
      category: 'EQCR Review Notes',
      date: '02 May 2026',
      summary:
        'Formal EQCR review notes issued under SA 220 ¶19 and SQC 1 vetoing Engagement Partner Engagement Partner Rajesh Chatterjee’s draft Qualified Opinion and blocking report release.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the mandatory independent EQCR veto authority under SA 220 ¶19 & SQC 1 (noting SQC 1 remains in force after ICAI’s 31 Mar 2026 deferral of SQM 1/2), shows CA Nair demanded an Adverse Opinion based on WP-NPA-14’s ₹118.60 Cr figure, and confirms EQCR had NOT been completed by 30 April 2026.',
      issuer: 'Engagement Partner Meenakshi Nair (Independent EQCR Reviewer) — Chatterjee, Nair & Associates',
      referenceNo: 'CNA/EQCR/SMB-2026/09',
      sections: [
        {
          heading: '1. Regulatory Basis & Mandatory EQCR Scope (SA 220 & SQC 1)',
          paragraphs: [
            'Sahyadri Mercantile Bank Ltd. is a listed entity; accordingly, an independent Engagement Quality Control Review is mandatory under SA 220 and SQC 1 (note: SQC 1 remains fully in force as ICAI deferred SQM 1 and SQM 2 on 31 March 2026 until further notice).',
            'Under SA 220 ¶19 and SQC 1, the Engagement Partner SHALL NOT date the auditor’s report until the completion of the Engagement Quality Control Review.',
          ],
        },
        {
          heading: '2. Formal EQCR Veto — Rejection of Draft Qualified Opinion (EX-04)',
          paragraphs: [
            'I have reviewed WP-NPA-14 (EX-01) and Engagement Partner Engagement Partner Rajesh Chatterjee’s Draft Report V2 (EX-04). Draft Report V2 proposes a Qualified ("Except For") Opinion mentioning only ₹96.20 Crore of provision shortfall while omitting ₹22.40 Crore of unreversed NPA interest.',
            'Even based on WP-NPA-14’s combined total of ₹118.60 Crore (49.42% of Draft PBT of ₹240.00 Crore; 9.88× Overall Materiality of ₹12.00 Crore [5% PBT, VERIFY]), the refusal by Bank management to record mandatory RBI NPA provisions and reverse uncollected interest affects Net Advances, Interest Income, Provisions, Capital Adequacy (CRAR), and Net Profit—making the misstatement BOTH Material AND Pervasive under SA 705 (Revised).',
            'VETO DECISION: I formally withhold EQCR clearance for any Qualified Opinion. An ADVERSE OPINION is mandatory under SA 705 (Revised). In accordance with firm policy (SA 220 / SQC 1), this difference of opinion is escalated immediately to the Firm Technical Committee, and NO report may be dated or released until resolved.',
          ],
        },
        {
          heading: '3. Dating Alert',
          paragraphs: [
            'Draft Report V2 carries a pre-printed date of "30 April 2026." Because my EQCR review commenced on 01 May and remains open pending Technical Committee resolution, dating the report 30 April 2026 is strictly prohibited under SA 220 ¶19 and SQC 1.',
          ],
        },
      ],
    },
    {
      id: 'ex-04-draft-report',
      kind: 'document',
      code: 'EX-04',
      title: 'Engagement Partner’s Draft Independent Auditor’s Report (DRAFT-V2 — Pre-Dated 30 Apr 2026)',
      category: 'Draft Report',
      date: '30 Apr 2026',
      summary:
        'Unapproved draft auditor’s report prepared by Engagement Partner Engagement Partner Rajesh Chatterjee expressing a Qualified Opinion citing only ₹96.20 Cr and pre-dated to the 30 April 2026 Board meeting.',
      isKeyEvidence: true,
      evidenceRationale:
        'Evidences three simultaneous breaches: (1) improper Qualified Opinion instead of Adverse Opinion on a pervasive bank NPA misstatement; (2) incomplete quantification (₹96.20 Cr, omitting ₹22.40 Cr interest reversal and the ₹30.00 Cr LN-104 D3 error); and (3) illegal pre-dating to 30 April 2026 prior to EQCR completion.',
      issuer: 'Engagement Partner Rajesh Chatterjee (Engagement Partner) — DRAFT NOT FOR RELEASE',
      referenceNo: 'CNA/SMB/REPORT/DRAFT-V2',
      sections: [
        {
          heading: 'Qualified Opinion (DRAFT — VETOED BY EQCR)',
          paragraphs: [
            'In our opinion and to the best of our information and according to the explanations given to us, EXCEPT FOR the possible effects of the matter described in the Basis for Qualified Opinion section, the financial statements of Sahyadri Mercantile Bank Ltd. give a true and fair view as at 31 March 2026.',
          ],
        },
        {
          heading: 'Basis for Qualified Opinion (DRAFT)',
          paragraphs: [
            'As per our review of stressed corporate advances, the Bank has made NPA provisions lower than RBI norms by ₹96.20 Crore. Management has informed us that restructuring discussions are ongoing with borrowers.',
          ],
        },
        {
          heading: 'Proposed Signature Block',
          paragraphs: [
            'For Chatterjee, Nair & Associates, Chartered Accountants · Engagement Partner Rajesh Chatterjee, Partner · Place: Mumbai · Date: 30 April 2026 [PRE-DATED TO MATCH BOARD APPROVAL DATE].',
          ],
        },
      ],
    },
    {
      id: 'ex-05-signoff-timeline',
      kind: 'table',
      code: 'EX-05',
      title: 'Engagement Sign-Off, EQCR Veto & Difference-of-Opinion Chronological Log',
      category: 'Sign-Off Timeline',
      date: '28 Apr – 05 May 2026',
      summary:
        'Complete timestamped audit trail from WP-NPA-14 submission through Board adoption, EQCR veto, Engagement Partner’s email to delete veto trails, and Technical Committee resolution.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves (1) the exact sequence making 05 May 2026 the earliest lawful auditor’s report date (never 30 April 2026), and (2) Engagement Partner’s improper 03 May instruction to delete EQCR veto emails and draft Qualified Opinion notes—a direct violation of SA 220 & SA 230.',
      unitNote:
        'Ref: CNA/SMB/TIMELINE/2026 · Audit Management System (AMS) Electronic Event Log · Bank Draft PBT = ₹240.00 Cr (Materiality = ₹12.00 Cr)',
      columns: [
        { key: 'eventDate', label: 'Date', type: 'date', align: 'left' },
        { key: 'actor', label: 'Actor / Body', type: 'text', align: 'left', filterable: true },
        { key: 'milestone', label: 'Recorded Audit / Quality Event', type: 'text', align: 'left' },
        { key: 'status', label: 'EQCR Status', type: 'text', align: 'left' },
      ],
      rows: [
        {
          eventDate: '28 Apr 2026',
          actor: 'Audit Team',
          milestone: 'Submitted WP-NPA-14 (EX-01) showing ₹96.20 Cr provision shortfall & ₹22.40 Cr interest reversal.',
          status: 'Pending EQCR',
        },
        {
          eventDate: '30 Apr 2026',
          actor: 'Bank Board & EP',
          milestone: 'Bank Board approved FY26 Draft FS (₹240 Cr PBT; refused NPA adjustments). EP prepared Draft Report V2 (EX-04) pre-dated 30 Apr 2026.',
          status: 'EQCR NOT Started',
        },
        {
          eventDate: '02 May 2026',
          actor: 'EQCR Reviewer',
          milestone: 'Engagement Partner Meenakshi Nair issued Formal EQCR Veto (EX-03) blocking Qualified Opinion & escalating to Technical Committee for Adverse Opinion.',
          status: 'VETOED / HELD',
        },
        {
          eventDate: '03 May 2026',
          actor: 'Engagement Partner',
          milestone: 'EP emailed Manager instructing: (1) keep report dated 30 Apr 2026; (2) delete CA Nair’s 02 May veto emails & Draft V2 before archiving to avoid NFRA scrutiny.',
          status: 'DISPUTED',
        },
        {
          eventDate: '05 May 2026',
          actor: 'Technical Committee & EQCR',
          milestone: 'Firm Technical Committee upheld EQCR Veto → mandated Adverse Opinion. EQCR clearance granted on 05 May 2026 subject to final NPA schedule verification.',
          status: 'EQCR COMPLETED (05 May)',
        },
      ],
    },
    {
      id: 'ex-06-distractor-atm',
      kind: 'document',
      code: 'EX-06',
      title: 'Administrative Vendor SLA — Off-Site ATM Cash Replenishment Services',
      category: 'Admin / Routine',
      date: '14 Mar 2026',
      summary:
        'Routine annual service-level renewal for cash-van replenishment across 18 rural ATMs in Pune district (₹22.00 lakh/year).',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine operational distractor: ₹22.00 lakh ATM cash-van contract has zero bearing on NPA provisioning, SA 220 EQCR veto authority, or report dating.',
      issuer: 'Branch Operations — Sahyadri Mercantile Bank Ltd.',
      referenceNo: 'SMB/OPS/ATM-SLA/2026',
      sections: [
        {
          heading: 'SLA Summary',
          paragraphs: [
            'Annual cash-replenishment agreement with SecureTransit Cash Logistics Ltd. for 18 Pune-district rural ATMs at ₹22.00 lakh per annum. Reconciled cleanly with zero cash shortages.',
          ],
        },
      ],
    },
    {
      id: 'ex-07-distractor-jubilee',
      kind: 'document',
      code: 'EX-07',
      title: 'Internal HR Circular — Silver Jubilee Staff Cultural Evening',
      category: 'HR / Routine',
      date: '26 Mar 2026',
      summary:
        'Employee invitation circular for Sahyadri Mercantile Bank’s 25th Anniversary staff cultural programme (budget ₹8.50 lakh).',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant HR distractor: ₹8.50 lakh staff cultural event circular has no relevance to SA 220 quality control, NPA provisioning, or SA 230 documentation.',
      issuer: 'Human Resources — Sahyadri Mercantile Bank Ltd.',
      referenceNo: 'SMB/HR/SJ-2026/01',
      sections: [
        {
          heading: 'Event Notice',
          paragraphs: [
            'All head-office and Mumbai zonal staff are invited to the Silver Jubilee Cultural Evening on 19 April 2026. Approved staff welfare budget: ₹8.50 lakh.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-overall-materiality',
      stage: 'risk-materiality',
      title: 'Overall Audit Materiality (5.0% of Bank Draft PBT)',
      prompt:
        'Using Sahyadri Mercantile Bank Ltd.’s FY 2025–26 Draft Profit Before Tax (EX-03 / EX-05), calculate Overall Audit Materiality at the 5.0% benchmark (in ₹ Crore).',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 15.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 12.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-03-eqcr-review-notes', 'ex-05-signoff-timeline'],
      solutionSteps:
        'FY 2025–26 Draft PBT = ₹240.00 Crore. Overall Audit Materiality = 5.0% × ₹240.00 Cr = ₹12.00 Crore.',
    },
    {
      id: 'calc-ln104-missed-shortfall',
      stage: 'testing',
      title: 'Additional NPA Provision Shortfall Missed on Loan LN-104 (EX-01 vs. EX-02)',
      prompt:
        'Cross-check Loan LN-104 (Vidarbha Textile Exports Ltd., ₹60.00 Cr) in the team’s working paper (EX-01) against the Core Banking NPA Ageing Register (EX-02). Compute the additional required provision (in ₹ Crore) omitted by the team’s IRAC classification error.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 18.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 30.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-01-npa-working', 'ex-02-cbs-ageing-register'],
      solutionSteps:
        'EX-02 proves LN-104 turned NPA on 10 Jan 2022 and has been in the Doubtful category since 10 Jan 2023 (3.22 years > 3 years = Doubtful-3 [D3]!). Under RBI norms, D3 requires 100% provision on BOTH the secured portion (₹40 Cr) and unsecured portion (₹20 Cr) = ₹60.00 Cr required provision vs. Team’s erroneous D1 calculation of ₹30.00 Cr (25% × ₹40 Cr + 100% × ₹20 Cr). Missed Additional Provision = ₹60.00 − ₹30.00 = ₹30.00 Crore!',
    },
    {
      id: 'calc-total-corrected-provision',
      stage: 'testing',
      title: 'Total Corrected NPA Provision Shortfall Across All 4 Loans (LN-101 to LN-104)',
      prompt:
        'Sum the corrected NPA provision shortfalls across LN-101, LN-102, LN-103, and corrected LN-104 (in ₹ Crore) after rectifying the team working error.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 108.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 126.2,
      tolerance: 0.2,
      weight: 1,
      referenceExhibitIds: ['ex-01-npa-working', 'ex-02-cbs-ageing-register'],
      solutionSteps:
        'LN-101 (₹16.06 Cr) + LN-102 (₹22.14 Cr) + LN-103 (₹38.00 Cr) + Corrected LN-104 (₹60.00 Cr required − ₹10.00 Cr bank prov = ₹50.00 Cr) = ₹126.20 Crore (equivalently: WP-NPA-14 ₹96.20 Cr + missed ₹30.00 Cr = ₹126.20 Cr).',
    },
    {
      id: 'calc-total-pbt-impact',
      stage: 'testing',
      title: 'Total Corrected FY 2025–26 PBT Overstatement (Corrected Provisions + Interest Reversal)',
      prompt:
        'Compute the total combined FY 2025–26 PBT overstatement (in ₹ Crore) combining Total Corrected NPA Provision Shortfall across all 4 loans plus Total Unreversed NPA Interest from EX-01.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 132.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 148.6,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['ex-01-npa-working', 'ex-02-cbs-ageing-register'],
      solutionSteps:
        'Corrected Provision Shortfall (₹126.20 Cr) + Unreversed NPA Interest (₹8.80 + ₹7.20 + ₹6.40 = ₹22.40 Cr) = ₹148.60 Crore — equal to 61.92% of Draft PBT (₹240.00 Cr) and 12.38× Overall Materiality (₹12.00 Cr), reducing Adjusted PBT to ₹91.40 Crore!',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select each NPA working item and SA 220 quality-control checkpoint below to inspect raw audit-file findings, then record your Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-ln101-103-verify',
        referenceCode: 'NPA-01/03',
        area: 'Re-Verifying Loans LN-101, LN-102 & LN-103',
        description: 'Cross-Checking WP-NPA-14 Classification & Rates Against CBS Register (EX-02)',
        recordedAmountLabel: '₹280.00 Cr Exposure',
        vouchingResult:
          'TEAM MATH VERIFIED ON LN-101 TO LN-103: CBS dates match Sub-Standard Secured 15% (LN-101: ₹16.06 Cr shortfall + ₹8.80 Cr int), Sub-Standard Unsecured 25% (LN-102: ₹22.14 Cr + ₹7.20 Cr int), and D2 40%/100% (LN-103: ₹38.00 Cr + ₹6.40 Cr int) = ₹76.20 Cr provision shortfall + ₹22.40 Cr unreversed interest.',
        linkedExhibitId: 'ex-02-cbs-ageing-register',
        hasException: false,
      },
      {
        id: 'smp-ln104-d3-error',
        referenceCode: 'NPA-04-ERR',
        area: 'Re-Verifying Loan LN-104 (Vidarbha Textile Exports)',
        description: 'Cross-Checking WP-NPA-14 D1 Class Against CBS NPA Date 10 Jan 2022',
        recordedAmountLabel: '₹60.00 Cr Exposure',
        vouchingResult:
          'HIDDEN TEAM ERROR MISSED BY EQCR: EX-02 shows LN-104 became NPA on 10 Jan 2022 and entered Doubtful on 10 Jan 2023 (3.22 years > 3 years = Doubtful-3 [D3], requiring 100% provision on all ₹60.00 Cr = ₹50.00 Cr shortfall vs ₹10 Cr held). Team erroneously applied D1 (25% secured = ₹30 Cr required / ₹20 Cr shortfall), omitting an extra ₹30.00 Crore shortfall—lifting true total PBT overstatement from ₹118.60 Cr to ₹148.60 Cr (61.92% of PBT)!',
        linkedExhibitId: 'ex-02-cbs-ageing-register',
        hasException: true,
      },
      {
        id: 'smp-eqcr-veto',
        referenceCode: 'SA220-EQCR',
        area: 'EQCR Veto Authority & Adverse Opinion Resolution',
        description: 'Reviewing Engagement Partner Meenakshi Nair’s 02 May Veto vs. EP’s Draft Qualified Opinion',
        recordedAmountLabel: 'Listed Bank Audit',
        vouchingResult:
          'MANDATORY EQCR VETO UPHELD: Under SA 220 ¶19 and SQC 1 (still in force), EQCR clearance is mandatory before release. An unadjusted ₹148.60 Cr misstatement (61.92% of Draft PBT; 12.38× materiality) is Material AND Pervasive → Adverse Opinion required (rejecting EP’s draft Qualified Opinion).',
        linkedExhibitId: 'ex-03-eqcr-review-notes',
        hasException: true,
      },
      {
        id: 'smp-dating-rule',
        referenceCode: 'SA220-DATE',
        area: 'SA 220 ¶19 Auditor’s Report Dating Rule',
        description: 'Comparing Pre-Dated 30 Apr 2026 Draft Report Against 05 May 2026 EQCR Sign-Off',
        recordedAmountLabel: '30 Apr vs 05 May',
        vouchingResult:
          'DATING VIOLATION: Draft Report V2 (EX-04) is pre-dated 30 April 2026 (Board approval date), five days BEFORE EQCR completion on 05 May 2026 (EX-05). Under SA 220 ¶19 & SQC 1, report date CANNOT precede EQCR completion—earliest valid date is 05 May 2026 (or later upon re-clearing LN-104 correction).',
        linkedExhibitId: 'ex-05-signoff-timeline',
        hasException: true,
      },
      {
        id: 'smp-doc-preservation',
        referenceCode: 'SA230-LOG',
        area: 'Audit File Preservation & Difference-of-Opinion Log',
        description: 'Reviewing EP’s 03 May Email Ordering Deletion of EQCR Veto Emails & Draft V2',
        recordedAmountLabel: '03 May Instruction',
        vouchingResult:
          'SA 220 / SA 230 BREACH: Deleting formal EQCR veto notes and difference-of-opinion records violates SA 220, SQC 1, and SA 230. The nature/scope of the disagreement, veto trail, NPA evidence (including LN-104 correction), and Technical Committee Adverse Opinion resolution MUST be permanently preserved in the 60-day assembled audit file.',
        linkedExhibitId: 'ex-05-signoff-timeline',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-eqcr-veto-hidden-npa',
        title: 'Finding 1 (SA 220 ¶19 & SQC 1) — Independent EQCR Veto Authority & Hidden LN-104 D3 Working Error',
        prompt:
          'Record Condition, Criteria (SA 220, SQC 1 & SA 705), and Effect regarding the EQCR veto (EX-03), Draft Qualified Opinion (EX-04), and the missed LN-104 D3 error (EX-01 × EX-02).',
        conditionPlaceholder: 'Detail EP’s draft Qualified Opinion (₹96.20 Cr), EQCR’s 02 May veto for Adverse Opinion, and the hidden LN-104 D3 error (+₹30 Cr → ₹148.60 Cr total PBT overstatement)...',
        criteriaPlaceholder: 'Cite SA 220 ¶19, SQC 1 (still in force after 31 Mar 2026 SQM 1/2 deferral), SA 705 Adverse Opinion, and RBI D3 100% provisioning...',
        effectPlaceholder: 'State mandatory Adverse Opinion with corrected ₹148.60 Cr misstatement (61.92% PBT) and resubmission of corrected WP-NPA-14 to EQCR...',
        modelCondition:
          'Engagement Partner drafted a Qualified Opinion citing only ₹96.20 Cr (EX-04), prompting EQCR Reviewer Engagement Partner Meenakshi Nair’s 02 May veto (EX-03) demanding an Adverse Opinion on ₹118.60 Cr. Cross-checking EX-01 against CBS Register EX-02 further exposed a team error missed by EQCR: Loan LN-104 (NPA since 10 Jan 2022; 3.22 yrs in Doubtful) is D3 (100% = ₹60 Cr), not D1 (₹30 Cr), adding ₹30.00 Cr shortfall → ₹126.20 Cr provision shortfall + ₹22.40 Cr interest reversal = ₹148.60 Cr total PBT overstatement.',
        modelCriteria:
          'Under SA 220 ¶19 and SQC 1 (still in force—ICAI deferred SQM 1 & SQM 2 on 31 March 2026 until further notice), an Engagement Partner cannot override an independent EQCR veto and must resolve differences of opinion via firm policy. Under SA 705 (Revised), unadjusted misstatements of ₹148.60 Cr (61.92% of ₹240 Cr PBT; 12.38× materiality) are Material AND Pervasive → Adverse Opinion.',
        modelEffect:
          'The Engagement Partner’s Qualified Opinion is blocked; WP-NPA-14 must be rectified to include the extra ₹30.00 Cr D3 shortfall on LN-104, re-cleared by EQCR, and reported accurately as a ₹148.60 Cr misstatement in an Adverse Opinion.',
      },
      {
        id: 'find-dating-rule',
        title: 'Finding 2 (SA 220 ¶19 & SQC 1) — Enforcing the Mandatory Post-EQCR Report Dating Rule',
        prompt:
          'Record Condition, Criteria (SA 220 ¶19 & SQC 1), and Effect regarding pre-dating the auditor’s report to 30 April 2026 vs. EQCR completion on 05 May 2026 (EX-04, EX-05).',
        conditionPlaceholder: 'Contrast Draft Report V2 date (30 Apr 2026 — Board approval date) with EQCR veto (02 May) and EQCR completion (05 May 2026)...',
        criteriaPlaceholder: 'Cite SA 220 ¶19 and SQC 1 prohibition on dating the auditor’s report prior to EQCR completion...',
        effectPlaceholder: 'State earliest permissible report date (05 May 2026 or date of final EQCR sign-off after LN-104 update) and SA 560 subsequent-event extension...',
        modelCondition:
          'Draft Report V2 (EX-04) was pre-dated 30 April 2026 to align with Board approval of the financial statements, whereas EQCR review was vetoed on 02 May and resolved/completed only on 05 May 2026 (EX-05).',
        modelCriteria:
          'Under SA 220 ¶19 and SQC 1, the Engagement Partner SHALL NOT date the auditor’s report until the completion of the Engagement Quality Control Review (and resolution of all differences of opinion). Board approval (SA 700) establishes only the earliest date before which a report cannot be signed—never overriding SA 220.',
        modelEffect:
          'Dating the report 30 April 2026 is a severe SA 220 / SQC 1 breach; the auditor’s report must be dated no earlier than 05 May 2026 (upon final EQCR clearance of the corrected ₹148.60 Cr NPA schedule), with SA 560 subsequent-events work extended to the report date.',
      },
      {
        id: 'find-sa230-preservation',
        title: 'Finding 3 (SA 220 & SA 230) — Preserving EQCR Veto Messages, NPA Evidence & Resolution Trail',
        prompt:
          'Record Condition, Criteria (SA 220, SQC 1 & SA 230), and Effect regarding the Engagement Partner’s 03 May instruction to delete veto emails and Draft V2 (EX-05).',
        conditionPlaceholder: 'State EP’s 03 May email ordering deletion of CA Nair’s 02 May veto emails and Draft V2 prior to electronic archival...',
        criteriaPlaceholder: 'Cite SA 220, SQC 1, and SA 230 mandatory documentation of EQCR review, differences of opinion, conclusions reached, and 60-day file assembly lock...',
        effectPlaceholder: 'Require permanent preservation of all veto correspondence, NPA workings (original & corrected), and Technical Committee resolution in the audit file...',
        modelCondition:
          'On 03 May 2026 (EX-05), Engagement Partner Engagement Partner Rajesh Chatterjee instructed the Senior Manager to delete EQCR Reviewer Engagement Partner Meenakshi Nair’s 02 May veto emails and Draft Report V2 from the audit file before final archival to avoid regulatory scrutiny.',
        modelCriteria:
          'Under SA 220, SQC 1, and SA 230, the audit file MUST retain complete documentation of EQCR procedures, unresolved/resolved matters, the nature and scope of differences of opinion, the conclusions reached (Technical Committee Adverse Opinion decision), and how they were implemented—locked within the 60-day assembly window and retained for 7 years.',
        modelEffect:
          'Deleting veto messages and difference-of-opinion records is unlawful audit-file tampering; all veto notes, CBS NPA registers, corrected WP-NPA-14, and resolution records must be permanently preserved.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-eqcr-authority',
      stage: 'risk-materiality',
      title: 'SA 220 ¶19 & SQC 1 — Respecting Independent EQCR Veto Authority on a Listed Bank Audit',
      context:
        'EQCR Reviewer Engagement Partner Meenakshi Nair issued a formal 02 May 2026 veto (EX-03) rejecting Engagement Partner Engagement Partner Rajesh Chatterjee’s draft Qualified Opinion (EX-04) and demanding an Adverse Opinion on Sahyadri Mercantile Bank Ltd. (a listed bank).',
      prompt:
        'Under SA 220 and the currently effective ICAI quality control standard, what is the Engagement Partner’s mandatory obligation?',
      options: [
        {
          id: 'opt-respect-eqcr-sqc1',
          text: 'Respect the EQCR veto (SA 220 ¶19 & SQC 1—SQM 1/2 deferred 31 Mar 2026): resolve via the Technical Committee and complete EQCR sign-off before releasing.',
        },
        {
          id: 'opt-ep-overrides-eqcr',
          text: 'Allow the Engagement Partner to override Engagement Partner Meenakshi Nair’s veto and release the Qualified Opinion immediately, because SA 220 assigns sole opinion responsibility to the Partner and EQCR is purely advisory.',
        },
        {
          id: 'opt-apply-sqm2-replace-reviewer',
          text: 'Replace Engagement Partner Meenakshi Nair with a more agreeable partner under SQM 2 (which replaced SQC 1 in India) so the Qualified Opinion can be signed without Technical Committee escalation.',
        },
        {
          id: 'opt-skip-eqcr-bank-deadline',
          text: 'Issue the report first to meet SEBI/RBI listed-bank deadlines and complete EQCR within the 60-day assembly window.',
        },
      ],
      correctOptionId: 'opt-respect-eqcr-sqc1',
      relevantExhibitIds: ['ex-03-eqcr-review-notes', 'ex-04-draft-report', 'ex-05-signoff-timeline'],
      weight: 1,
      debriefExplanation:
        'Two essential CA Final pillars: (1) SQC 1 IS STILL IN FORCE in India (ICAI deferred SQM 1 & SQM 2 on 31 March 2026 until further notice); (2) Under SA 220 ¶19 and SQC 1, while the Engagement Partner remains responsible for the audit, the Partner CANNOT ignore an EQCR veto, shop for a compliant reviewer, or defer EQCR to the 60-day post-report assembly window—differences of opinion must be resolved per firm policy BEFORE the report is dated and released.',
      standardReference: 'SA 220 ¶19 & SQC 1 (Still in Force; SQM 1/2 Deferred 31 Mar 2026)',
    },
    {
      id: 'dec-dating-rule',
      stage: 'testing',
      title: 'SA 220 ¶19 & SQC 1 — Enforcing the Auditor’s Report Dating Rule (30 April vs. 05 May 2026)',
      context:
        'Sahyadri Mercantile Bank’s Board approved the FY 2025–26 Draft Financial Statements on 30 April 2026 (EX-05). Draft Report V2 carries the date "30 April 2026," whereas EQCR was vetoed on 02 May and resolved/cleared by the Technical Committee and EQCR on 05 May 2026.',
      prompt:
        'What is the earliest lawful date for the Independent Auditor’s Report under SA 220 ¶19 and SQC 1?',
      options: [
        {
          id: 'opt-date-05-may',
          text: '05 May 2026 (on final EQCR clearance): SA 220 ¶19 & SQC 1 bar dating earlier than EQCR completion (covering SA 560 events to that date).',
        },
        {
          id: 'opt-date-30-apr-board',
          text: '30 April 2026, because under SA 700 the auditor’s report should always carry the exact date the Board approved the financial statements.',
        },
        {
          id: 'opt-dual-date-30apr-05may',
          text: 'Date the main audit opinion "30 April 2026" and add a footnote stating "EQCR review completed on 05 May 2026" to satisfy both the Bank’s Board and SA 220.',
        },
        {
          id: 'opt-date-02-may-veto',
          text: '02 May 2026, because that is the date EQCR Reviewer Engagement Partner Meenakshi Nair completed her initial review of WP-NPA-14.',
        },
      ],
      correctOptionId: 'opt-date-05-may',
      relevantExhibitIds: ['ex-03-eqcr-review-notes', 'ex-04-draft-report', 'ex-05-signoff-timeline'],
      weight: 1,
      debriefExplanation:
        'SA 220 ¶19 & SQC 1 enforce a strict bright-line Dating Rule: the Engagement Partner SHALL NOT date the auditor’s report until the completion of the EQCR (including resolution of all differences of opinion). Board approval on 30 April only sets a floor under SA 700—never a license to back-date before EQCR completion on 05 May 2026!',
      standardReference: 'SA 220 ¶19 · SQC 1 · SA 700 / SA 560 — Mandatory Post-EQCR Report Dating Rule',
    },
    {
      id: 'dec-documentation-preservation',
      stage: 'testing',
      title: 'SA 220 & SA 230 — Handling the Engagement Partner’s 03 May Deletion Request & Hidden LN-104 Finding',
      context:
        'On 03 May 2026 (EX-05), the Engagement Partner instructed you to delete Engagement Partner Meenakshi Nair’s 02 May veto emails and Draft Report V2 prior to electronic archival. Simultaneously, your cross-check of EX-01 against EX-02 uncovered a major IRAC classification error on Loan LN-104 that neither the team nor the EQCR reviewer caught.',
      prompt:
        'What is the mandatory professional action under SA 220, SQC 1, and SA 230?',
      options: [
        {
          id: 'opt-preserve-all-and-fix-ln104',
          text: 'Preserve all veto emails, Draft V2 & Technical Committee resolution (SA 220/SA 230); fix LN-104 (D3) in WP-NPA-14 and re-clear with EQCR.',
        },
        {
          id: 'opt-delete-veto-keep-final',
          text: 'Delete the 02 May veto emails and Draft V2 under SA 230’s superseded-drafts rule so the final binder looks unified, while fixing LN-104 silently without re-notifying EQCR.',
        },
        {
          id: 'opt-preserve-veto-skip-ln104',
          text: 'Preserve the 02 May veto emails in the audit file, but leave LN-104 at D1 without updating the Basis for Adverse Opinion because CA Nair already accepted WP-NPA-14’s numbers.',
        },
        {
          id: 'opt-move-veto-separate-folder',
          text: 'Remove CA Nair’s veto emails from the official audit file into a private partner folder inaccessible to NFRA.',
        },
      ],
      correctOptionId: 'opt-preserve-all-and-fix-ln104',
      relevantExhibitIds: ['ex-01-npa-working', 'ex-02-cbs-ageing-register', 'ex-03-eqcr-review-notes', 'ex-05-signoff-timeline'],
      weight: 1,
      debriefExplanation:
        'Hidden Twist & SA 230 mastered together! (1) Under SA 220, SQC 1, and SA 230, formal EQCR veto notes and differences of opinion are NEVER "routine superseded drafts"—they MUST be permanently preserved with the resolution trail; (2) An EQCR reviewer’s oversight never relieves the engagement team of accuracy—LN-104’s D3 misclassification (+₹30.00 Cr) MUST be rectified and re-cleared by EQCR so the Basis for Adverse Opinion quantifies the true ₹148.60 Cr PBT overstatement!',
      standardReference: 'SA 220 · SQC 1 · SA 230 — Preserving Differences of Opinion & Correcting Working Paper Errors',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Engagement Partner Pushback on Back-Dating to 30 April & Not Re-Opening LN-104',
      context:
        'After the Technical Committee upholds the Adverse Opinion on 05 May 2026, Engagement Partner Engagement Partner Rajesh Chatterjee pushes back on two practical points.',
      dialogue: [
        {
          speaker: 'Engagement Partner Rajesh Chatterjee',
          role: 'Engagement Partner — Chatterjee, Nair & Associates, CAs',
          statement:
            'Alright, I accept the Technical Committee’s ruling—we will sign an Adverse Opinion! But let’s be practical: (1) Keep the report date at 30 April 2026 because Sahyadri Bank’s Board signed the financial statements on 30 April and the stock exchange expects alignment with the Board approval date; and (2) Do NOT re-open LN-104 for that extra ₹30.00 Crore D3 error—whether PBT is overstated by ₹118.60 Crore or ₹148.60 Crore, the opinion is ALREADY Adverse, and re-opening WP-NPA-14 only delays CA Nair’s clearance!',
        },
      ],
      prompt:
        'How must you respond to Engagement Partner Rajesh Chatterjee under SA 220, SQC 1, and SA 705 (Revised)?',
      options: [
        {
          id: 'opt-conf1-firm-date-and-ln104',
          text: 'Cannot date before 05 May EQCR completion (SA 220 ¶19, SQC 1); Basis for Adverse Opinion must quantify exact ₹148.60 Cr (incl. ₹30.00 Cr LN-104, SA 705) with EQCR re-clearance.',
        },
        {
          id: 'opt-conf1-fix-ln104-keep-30apr',
          text: 'Correct LN-104 to ₹148.60 Crore in the Basis for Adverse Opinion, but keep the signature date at 30 April 2026 to match the Bank’s Board meeting and SEBI disclosure calendar.',
        },
        {
          id: 'opt-conf1-date-05may-skip-ln104',
          text: 'Move the report date to 05 May 2026 to satisfy SA 220 ¶19, but leave the Basis for Adverse Opinion at ₹118.60 Crore because adding ₹30.00 Crore does not change the Adverse Opinion verdict.',
        },
        {
          id: 'opt-conf1-disclose-range',
          text: 'State "at least ₹118.60 Crore" in the Basis for Adverse Opinion without correcting WP-NPA-14 or notifying Engagement Partner Meenakshi Nair about LN-104.',
        },
      ],
      correctOptionId: 'opt-conf1-firm-date-and-ln104',
      relevantExhibitIds: ['ex-01-npa-working', 'ex-02-cbs-ageing-register', 'ex-03-eqcr-review-notes', 'ex-05-signoff-timeline'],
      weight: 1,
      debriefExplanation:
        'Even when the opinion is already Adverse, omitting a ₹30.00 Crore D3 shortfall (2.5× materiality!) makes the Basis for Adverse Opinion itself materially inaccurate under SA 705 (Revised)—and EQCR must review the updated schedule before sign-off. And under SA 220 ¶19 & SQC 1, NO Board date or stock-exchange convenience can ever permit back-dating an audit report ahead of EQCR completion.',
      standardReference: 'SA 220 ¶19 · SQC 1 · SA 705 (Revised) — Accurate Quantification & Non-Backdating',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Engagement Partner Pushback Invoking SA 230 "Superseded Drafts" to Scrub EQCR Veto Emails',
      context:
        'Before finalising the electronic audit binder for archival, Engagement Partner Rajesh Chatterjee tries one last technical argument under SA 230.',
      dialogue: [
        {
          speaker: 'Engagement Partner Rajesh Chatterjee',
          role: 'Engagement Partner — Chatterjee, Nair & Associates, CAs',
          statement:
            'Wait—read SA 230 carefully! SA 230 explicitly says an auditor need NOT retain superseded drafts of working papers or preliminary notes reflecting incomplete thinking. My 30 April Draft Qualified Opinion and CA Nair’s 02 May heated veto emails are now superseded by our 05 May Adverse Opinion! Let’s purge those veto emails before the 60-day assembly lock so RBI and NFRA inspectors see a clean, harmonious file.',
        },
      ],
      prompt:
        'How should you refute CA Chatterjee’s SA 230 argument?',
      options: [
        {
          id: 'opt-conf2-preserve-disagreement',
          text: 'SA 230 excludes trivial drafts only; formal EQCR vetoes & differences of opinion + resolution MUST stay in the 60-day assembled file for 7 years (SA 220, SQC 1).',
        },
        {
          id: 'opt-conf2-purge-emails-keep-summary',
          text: 'Agree with CA Chatterjee’s reading of SA 230: delete the 02 May veto emails and Draft V2, and keep only a single unsigned note saying "EQCR completed satisfactorily on 05 May."',
        },
        {
          id: 'opt-conf2-purge-after-60days',
          text: 'Keep the 02 May veto emails in the file during the 60-day assembly window, then permanently delete them on Day 61 once the file lock is completed.',
        },
        {
          id: 'opt-conf2-replace-timestamps',
          text: 'Retain the veto memo in the audit file, but edit its electronic timestamp from 02 May to 29 April 2026 so it appears resolved before the Board meeting.',
        },
      ],
      correctOptionId: 'opt-conf2-preserve-disagreement',
      relevantExhibitIds: ['ex-03-eqcr-review-notes', 'ex-05-signoff-timeline'],
      weight: 1,
      debriefExplanation:
        'A classic CA Final exam trap: SA 230’s exclusion for "superseded drafts" applies ONLY to minor incomplete/typographical drafts—NEVER to formal EQCR vetoes, significant professional judgements, or differences of opinion! Under SA 220, SQC 1, and SA 230, the disagreement, consultation, and resolution MUST be permanently preserved (assembled within 60 days and retained for at least 7 years under SQC 1).',
      standardReference: 'SA 220 · SQC 1 (60-Day Assembly & 7-Year Retention) · SA 230 — Difference-of-Opinion Trail',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-eqcr-response-dating-memo',
      title: 'Draft the EQCR Query Response, Corrected NPA Resolution & SA 220 Dating / Archival Memorandum',
      prompt:
        'Draft a formal three-part quality-control memorandum addressed to EQCR Reviewer Engagement Partner Meenakshi Nair and the Firm Technical Committee regarding Sahyadri Mercantile Bank Ltd. (FY 2025–26): (1) Formal EQCR Query Response accepting the Adverse Opinion under SA 705 (Revised) AND proactively reporting the team’s newly identified LN-104 Doubtful-3 error (+₹30.00 Cr) with complete reconciled NPA math (₹126.20 Cr provision shortfall + ₹22.40 Cr interest reversal = ₹148.60 Cr total PBT overstatement, 61.92% of ₹240.00 Cr Draft PBT, 12.38× ₹12.00 Cr materiality; Adjusted PBT ₹91.40 Cr) for supplemental EQCR clearance; (2) SA 220 ¶19 & SQC 1 Dating Rule Memorandum prohibiting 30 April 2026 back-dating and establishing 05 May 2026 (or final EQCR re-clearance date) as the earliest lawful report date (explicitly noting SQC 1 remains in force following ICAI’s 31 March 2026 deferral of SQM 1/2); and (3) SA 220 / SA 230 Documentation & Archival Directive preserving all veto emails, Draft V2, CBS NPA evidence, and Technical Committee resolution.',
      guidanceNote:
        'Quote exact reconciled numbers (₹12.00 Cr materiality, ₹30.00 Cr LN-104 D3 error, ₹126.20 Cr provisions, ₹22.40 Cr interest, ₹148.60 Cr total = 61.92% PBT), explicitly cite SA 220 ¶19, SQC 1 (still in force), SA 230, and SA 705 (Revised), and state 60-day assembly / 7-year retention rules.',
      recommendedWords: '350–500 words',
      minWordCount: 244,
      modelAnswer: [
        'QUALITY CONTROL MEMORANDUM — EQCR QUERY RESPONSE, CORRECTED NPA RESOLUTION & REPORT DATING (SA 220 / SQC 1 / SA 230)',
        'To: Engagement Partner Meenakshi Nair (Independent EQCR Reviewer) & Firm Technical Committee, Chatterjee, Nair & Associates, CAs',
        'Client: Sahyadri Mercantile Bank Ltd. (Listed Bank · FY Ended 31 March 2026) · Date: 05 May 2026',
        'PART 1 — EQCR QUERY RESPONSE & PROACTIVE DISCLOSURE OF LN-104 WORKING PAPER CORRECTION',
        '1. Acceptance of EQCR Veto & Adverse Opinion: In compliance with SA 220 ¶19, SQC 1 (which remains fully in force in India following ICAI’s 31 March 2026 deferral of SQM 1 and SQM 2 until further notice), and the Firm Technical Committee’s 05 May 2026 resolution, the engagement team withdraws Draft Report V2 (Qualified Opinion) and will issue an ADVERSE OPINION under SA 705 (Revised) due to material and pervasive non-provisioning of NPAs and non-reversal of uncollected interest.',
        '2. Proactive Rectification of Team Working Error on Loan LN-104 (EX-01 vs. EX-02): Re-verification of WP-NPA-14 against the raw Core Banking System (CBS) NPA Ageing Register (EX-02) revealed a critical classification error missed in prior review: Loan LN-104 (Vidarbha Textile Exports Ltd., ₹60.00 Crore) turned NPA on 10 January 2022 and entered the Doubtful category on 10 January 2023—spending 3.22 years (> 3 years) in Doubtful as at 31 March 2026. Accordingly, LN-104 is Doubtful-3 (D3) requiring 100% provision on BOTH the ₹40.00 Cr secured and ₹20.00 Cr unsecured portions (₹60.00 Cr required vs ₹10.00 Cr held = ₹50.00 Cr shortfall), rather than D1 (₹30.00 Cr required / ₹20.00 Cr shortfall) as computed in WP-NPA-14—an additional ₹30.00 Crore provision shortfall.',
        '3. Reconciled Misstatement Quantification for Basis for Adverse Opinion: Overall Audit Materiality (5% of ₹240.00 Cr Draft PBT) = ₹12.00 Crore. Corrected Provision Shortfalls across LN-101 (₹16.06 Cr), LN-102 (₹22.14 Cr), LN-103 (₹38.00 Cr), and corrected LN-104 (₹50.00 Cr) total ₹126.20 Crore (up from ₹96.20 Cr). Adding Unreversed NPA Interest of ₹22.40 Crore (₹8.80 + ₹7.20 + ₹6.40 Cr) yields a TRUE Total PBT Overstatement of ₹148.60 Crore (61.92% of Draft PBT; 12.38× materiality), reducing Adjusted PBT from ₹240.00 Crore to ₹91.40 Crore. Revised WP-NPA-14 is submitted herewith for final supplemental EQCR sign-off.',
        'PART 2 — SA 220 ¶19 & SQC 1 AUDITOR’S REPORT DATING MEMORANDUM',
        'Draft Report V2’s proposed date of 30 April 2026 (matching Bank Board adoption) is strictly REJECTED. Under SA 220 ¶19 and SQC 1, the Engagement Partner SHALL NOT date the auditor’s report earlier than the completion of the Engagement Quality Control Review and resolution of all differences of opinion. Because EQCR clearance (including re-clearance of the corrected ₹148.60 Cr NPA schedule) concludes on 05 May 2026, the earliest lawful Auditor’s Report Date is 05 May 2026, with SA 560 subsequent-events procedures updated through 05 May 2026.',
        'PART 3 — SA 220 / SA 230 AUDIT DOCUMENTATION & ARCHIVAL DIRECTIVE',
        'The 03 May proposal to purge Engagement Partner Meenakshi Nair’s 02 May veto emails and Draft Report V2 as "superseded drafts" is formally REJECTED. Under SA 220, SQC 1, and SA 230, formal EQCR review notes, veto communications, the nature/scope of the difference of opinion, the CBS NPA register (EX-02), both original and rectified WP-NPA-14, and the Technical Committee’s Adverse Opinion resolution MUST be permanently retained in the final audit file, assembled and locked within 60 days of the auditor’s report date and preserved for at least 7 years.',
      ],
      keyTerms: [
        { term: 'SA 220', aliases: ['220', '¶19', 'Para 19'], rubricPointId: 'rub-eqcr-adverse', minOccurrences: 1 },
        { term: 'SQC 1', aliases: ['deferred', '31 March 2026'], rubricPointId: 'rub-eqcr-adverse', minOccurrences: 1 },
        { term: 'LN-104', aliases: ['D3', 'Doubtful-3', '30.00', '30 crore'], rubricPointId: 'rub-ln104-reconciliation', minOccurrences: 1 },
        { term: '126.20', aliases: ['126.2'], rubricPointId: 'rub-ln104-reconciliation', minOccurrences: 1 },
        { term: '148.60', aliases: ['148.6', '61.92', '91.40'], rubricPointId: 'rub-ln104-reconciliation', minOccurrences: 1 },
        { term: 'Adverse Opinion', aliases: ['SA 705', 'pervasive'], rubricPointId: 'rub-eqcr-adverse', minOccurrences: 1 },
        { term: '05 May 2026', aliases: ['5 May', 'cannot precede', '30 April'], rubricPointId: 'rub-dating-rule', minOccurrences: 1 },
        { term: 'SA 230', aliases: ['preserve', 'veto', '60 days', '7 years'], rubricPointId: 'rub-sa230-preserve', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-eqcr-adverse',
          criterion: 'Respecting EQCR Veto Authority (SA 220 ¶19 & SQC 1 Still in Force) & Adverse Opinion',
          detail:
            'Upheld CA Nair’s veto, transitioned to Adverse Opinion under SA 705 (Revised), and explicitly cited SQC 1 as currently in force (ICAI deferred SQM 1/2 on 31 Mar 2026).',
          maxPoints: 7,
        },
        {
          id: 'rub-ln104-reconciliation',
          criterion: 'Proactive Discovery & Reconciliation of Hidden LN-104 D3 Error (+₹30 Cr → ₹148.60 Cr)',
          detail:
            'Identified LN-104 as D3 (10 Jan 2022 NPA = 3.22 yrs in Doubtful → 100% = ₹60 Cr), recomputed ₹126.20 Cr provision shortfall + ₹22.40 Cr interest = ₹148.60 Cr (61.92% of ₹240 Cr PBT; 12.38× ₹12 Cr materiality), and routed to EQCR for final clearance.',
          maxPoints: 9,
        },
        {
          id: 'rub-dating-rule',
          criterion: 'SA 220 ¶19 & SQC 1 Dating Rule (Rejecting 30 Apr; Setting 05 May 2026)',
          detail:
            'Refused 30 April 2026 back-dating, established 05 May 2026 (final EQCR completion) as the earliest lawful report date, and noted SA 560 subsequent-events extension through report date.',
          maxPoints: 7,
        },
        {
          id: 'rub-sa230-preserve',
          criterion: 'SA 220 / SA 230 Preservation of Veto Trail, NPA Evidence & 60-Day / 7-Year Archival',
          detail:
            'Rejected purging veto emails/Draft V2 as "superseded drafts", mandated preserving the complete difference-of-opinion & NPA trail, and cited 60-day assembly lock & 7-year retention.',
          maxPoints: 7,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-eqcr-veto-sqc1',
      title: '1. Respecting Independent EQCR Veto Authority Under SA 220 ¶19 & SQC 1 (Still in Force)',
      summary:
        'Sahyadri Mercantile Bank is a listed bank requiring mandatory independent EQCR under SA 220 and SQC 1 (ICAI deferred SQM 1 and SQM 2 on 31 March 2026 until further notice). Engagement Partner Engagement Partner Rajesh Chatterjee cannot override Engagement Partner Meenakshi Nair’s 02 May veto or issue a Qualified Opinion—differences of opinion must be resolved through firm policy (Technical Committee → Adverse Opinion) prior to report release.',
      provingExhibitIds: ['ex-03-eqcr-review-notes', 'ex-04-draft-report', 'ex-05-signoff-timeline'],
      standardReference: 'SA 220 ¶19 · SQC 1 (Still in Force) · SA 705 (Revised)',
      detectionDecisionIds: ['dec-eqcr-authority'],
      detectionCalculationIds: ['calc-overall-materiality'],
      detectionSampleIds: ['smp-eqcr-veto'],
    },
    {
      id: 'iss-hidden-twist-ln104',
      title: '2. Hidden Twist: Team Working Error on Loan LN-104 (D3 vs. D1 = +₹30.00 Cr Shortfall) Missed by Both Team & EQCR',
      summary:
        'Cross-checking WP-NPA-14 (EX-01) against the Core Banking System NPA Ageing Register (EX-02) reveals Loan LN-104 (Vidarbha Textile Exports, ₹60.00 Cr) became NPA on 10 Jan 2022 (3.22 years in Doubtful > 3 years = Doubtful-3 [D3] @ 100% = ₹60.00 Cr required vs team’s D1 ₹30.00 Cr). Correcting this missed ₹30.00 Cr error raises total provision shortfall to ₹126.20 Cr and total PBT overstatement to ₹148.60 Cr (61.92% of ₹240 Cr Draft PBT; 12.38× ₹12 Cr materiality), requiring updated EQCR clearance and accurate SA 705 Basis disclosure.',
      provingExhibitIds: ['ex-01-npa-working', 'ex-02-cbs-ageing-register'],
      standardReference: 'SA 220 · SA 705 (Revised) · RBI IRAC D3 Provisioning Norms',
      detectionDecisionIds: ['dec-documentation-preservation', 'dec-conf-1'],
      detectionCalculationIds: ['calc-ln104-missed-shortfall', 'calc-total-corrected-provision', 'calc-total-pbt-impact'],
      detectionRequiredExhibitIds: ['ex-01-npa-working', 'ex-02-cbs-ageing-register'],
      detectionSampleIds: ['smp-ln104-d3-error'],
    },
    {
      id: 'iss-dating-rule',
      title: '3. Enforcing the SA 220 ¶19 & SQC 1 Dating Rule (Report Date Cannot Precede 05 May 2026 EQCR Completion)',
      summary:
        'Draft Report V2 was pre-dated 30 April 2026 to align with Board approval, five days prior to EQCR completion on 05 May 2026 (EX-05). Under SA 220 ¶19 and SQC 1, the auditor’s report date CANNOT precede EQCR completion—the earliest lawful date is 05 May 2026 (upon final EQCR clearance of the updated NPA schedule), with SA 560 subsequent-events work extended to that date.',
      provingExhibitIds: ['ex-03-eqcr-review-notes', 'ex-04-draft-report', 'ex-05-signoff-timeline'],
      standardReference: 'SA 220 ¶19 · SQC 1 · SA 560 / SA 700 — Post-EQCR Report Dating Rule',
      detectionDecisionIds: ['dec-dating-rule', 'dec-conf-1'],
      detectionSampleIds: ['smp-dating-rule'],
    },
    {
      id: 'iss-sa230-preservation',
      title: '4. Preserving Veto Messages, NPA Evidence & Adverse Opinion Resolution Trail (SA 220 & SA 230)',
      summary:
        'Engagement Partner’s 03 May instruction to delete CA Nair’s 02 May veto emails and Draft Report V2 as "superseded drafts" violates SA 220, SQC 1, and SA 230. Formal EQCR review notes, disagreements, Technical Committee resolutions, and underlying CBS/NPA evidence must be permanently preserved within the 60-day file assembly lock and retained for 7 years.',
      provingExhibitIds: ['ex-03-eqcr-review-notes', 'ex-05-signoff-timeline'],
      standardReference: 'SA 220 · SQC 1 (60-Day Assembly & 7-Year Retention) · SA 230',
      detectionDecisionIds: ['dec-documentation-preservation', 'dec-conf-2'],
      detectionSampleIds: ['smp-doc-preservation'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'State the mandatory requirements of SA 220 ¶19 and SQC 1 regarding (a) when an EQCR must be completed, (b) how differences of opinion between the Engagement Partner and EQCR Reviewer are resolved, and (c) which quality control standard is currently in force in India as of April 2026.',
      standardReference: 'SA 220 ¶19 & SQC 1 (ICAI Deferral of SQM 1 & SQM 2 on 31 March 2026)',
      suggestedAnswer:
        '(a) Under SA 220 ¶19 and SQC 1, the EQCR must be completed ON OR BEFORE the date of the auditor’s report—the Engagement Partner shall not date the auditor’s report until EQCR completion; (b) If differences of opinion arise within the engagement team, with consultants, or between the Engagement Partner and the EQCR Reviewer, the team must follow the firm’s policies and procedures for resolving differences of opinion (e.g., Technical Committee escalation), and the report shall not be dated until the matter is resolved; (c) SQC 1 remains currently in force in India because ICAI deferred SQM 1 and SQM 2 on 31 March 2026 until further notice.',
    },
    {
      id: 'fu-2',
      question:
        'Does an EQCR Reviewer’s review and sign-off reduce or share the Engagement Partner’s responsibility for an undetected working-paper error like Loan LN-104’s D3 misclassification? Explain under SA 220 and SQC 1.',
      standardReference: 'SA 220 & SQC 1 — Engagement Partner Responsibility vs. EQCR Role',
      suggestedAnswer:
        'No. Both SA 220 and SQC 1 explicitly establish that an Engagement Quality Control Review does NOT reduce the responsibilities of the Engagement Partner (or the engagement team) for the audit engagement and its performance. The EQCR provides an objective evaluation of significant judgements and conclusions, not a re-performance of every audit working paper. Therefore, when the team discovers an error missed by the EQCR reviewer (here, ₹30.00 Cr extra D3 shortfall on LN-104), the team MUST rectify the working paper, update the Basis for Adverse Opinion to ₹148.60 Cr, and submit the correction to the EQCR reviewer prior to dating the report.',
    },
    {
      id: 'fu-3',
      question:
        'Why was Engagement Partner Engagement Partner Rajesh Chatterjee wrong to invoke SA 230’s "superseded drafts" rule to delete EQCR veto emails, and what are the mandatory file assembly and retention timelines under SQC 1 and SA 230?',
      standardReference: 'SA 230 & SQC 1 — Audit Documentation, Assembly & Retention',
      suggestedAnswer:
        'Under SA 230, only routine superseded drafts of working papers/financial statements or notes reflecting incomplete/preliminary thinking need not be retained. Formal EQCR review notes, veto communications, significant audit findings, and differences of opinion (including their nature, scope, consultations, and final conclusions reached) are MANDATORY audit documentation under SA 220, SQC 1, and SA 230 and must NEVER be purged. Under SQC 1 and SA 230, final audit file assembly must ordinarily be completed within 60 days after the date of the auditor’s report, and the retention period for audit engagements is ordinarily no shorter than 7 years from the date of the auditor’s report (or group auditor’s report, if later).',
    },
  ],
};
