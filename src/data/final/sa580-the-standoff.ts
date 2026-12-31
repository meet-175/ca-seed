import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: SA 580 — The Standoff (Written Representations)
 * Case ID: sa580-the-standoff | ClientId: ca-final-sa580 | Route: /audit-lab/ca-final-sa580
 *
 * Designed for 20-25 minutes of realistic CA Final audit finalization work.
 * All entities, counterparties, and personnel are strictly fictional.
 * Mandatory doctrinal correction: Distinguishes mandatory Disclaimer triggers under
 * SA 580 para 20 (refusal/unreliability of core para 10-11 representations or severe
 * integrity doubts) from refusal of other requested representations (e.g., fraud clause),
 * which require discussion, integrity re-evaluation, TCWG escalation, and SA 705 judgement.
 * Uncertain paragraph numbers, firm benchmarks, and statutory timelines are marked "VERIFY".
 */
export const SA580_THE_STANDOFF_CASE: FinalCaseDefinition = {
  id: 'sa580-the-standoff',
  clientId: 'ca-final-sa580',
  caseCode: 'FINAL-A4 · SA 580 Written Representations',
  title: 'SA 580 — The Standoff',
  subtitle:
    'Refused Clauses, Core ¶10–11 vs. Other Representations, Contradictory Evidence & Representation Dating',
  auditType: 'Written Representations & Audit Finalization — SA 580',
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
    clientName: 'Kaveri Spinning Ltd.',
    entityProfile: 'Listed Yarn & Technical Textiles Manufacturer (Ind AS · Schedule III)',
    roleTitle: 'Audit Manager — Deshmukh & Associates (Statutory Auditors)',
    reportingPeriod: 'Financial Year Ended 31 March 2026 (Audit Report Due: 15 May 2026)',
    applicableStandards: [
      'SA 580 — Written Representations (¶4, ¶10–11, ¶14, ¶16, ¶19, ¶20)',
      'SA 705 (Revised) — Modifications to the Opinion',
      'SA 240 — Auditor’s Responsibilities Relating to Fraud',
      'SA 550 — Related Parties & Ind AS 24 Disclosures',
      'SA 560 — Subsequent Events',
      'SA 260 (Revised) — Communication with Those Charged with Governance',
      'SA 320 & SA 450 — Materiality & Evaluation of Misstatements',
      'Companies Act, 2013 — Sec. 143(12) & Rule 13 (₹1 Cr fraud reporting threshold)',
    ],
    background: [
      'It is 10 May 2026. Deshmukh & Associates is five days away from signing the FY 2025–26 Statutory Independent Auditor’s Report (scheduled date: 15 May 2026) for Kaveri Spinning Ltd., which reports Draft Revenue of ₹420.00 Crore and Draft Profit Before Tax (PBT) of ₹48.00 Crore.',
      'Fieldwork turned up two major finalization issues: (1) on 2 May 2026, internal forensic review verified an Accounts Payable Manager vendor-diversion fraud totaling ₹1.60 Crore across February–April 2026, and (2) your SA 550 testing uncovered substantial undisclosed related-party transactions involving the Managing Director’s brother-in-law.',
      'CFO Ananya Rao has now circulated a signed redlined Draft Management Representation Letter (EX-01) along with email correspondence from corporate legal counsel (EX-02). Management is pushing to close the file immediately ahead of the 15 May Board adoption.',
    ],
    objectives: [
      'Inspect every exhibit in the Exhibit Room closely—read every clause of the CFO’s redlined Draft Management Representation Letter against the email thread, forensic report, SA 550 schedule, and engagement letter.',
      'Calculate planning materiality, verify exact fraud and undisclosed related-party totals, quantify the representation dating gap, and record structured Condition / Criteria / Effect findings.',
      'Evaluate management’s refusals and contradictions accurately under SA 580 without over- or under-applying the mandatory Disclaimer rule.',
      'Handle two rounds of pushback during Confrontation, then draft the corrected representation letter clauses and formal TCWG escalation note.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Total Revenue',
        value: '₹420.00 Cr',
        sublabel: 'FY 2025–26 Draft Ind AS Financials',
      },
      {
        label: 'Draft Profit Before Tax',
        value: '₹48.00 Cr',
        sublabel: 'Benchmark basis for SA 320 materiality',
      },
      {
        label: 'Current Review Date',
        value: '10 May 2026',
        sublabel: '5 days before scheduled sign-off',
      },
      {
        label: 'Audit Report Date',
        value: '15 May 2026',
        sublabel: 'Board approval & statutory sign-off',
      },
    ],
    partnerMemo:
      'Partner Memo (Engagement Partner Vikram Deshmukh): Read EVERY single clause of CFO Ananya Rao’s redlined draft letter line-by-line against her emails and our engagement checklist. Do not assume all refused clauses carry the same SA 580 reporting consequence.',
  },
  exhibits: [
    {
      id: 'ex-01-draft-mrl',
      kind: 'document',
      code: 'EX-01',
      title: 'Draft Management Representation Letter (Redlined & Stamped by CFO Ananya Rao)',
      category: 'Representation Letter',
      date: '15 Apr 2026',
      issuer: 'Kaveri Spinning Ltd. — Signed Draft from CFO Ananya Rao to Deshmukh & Associates',
      referenceNo: 'KSL/MRL/FY26/DRAFT-R2',
      summary:
        'Six-clause draft Management Representation Letter stamped 15 April 2026 containing CFO redlines on Clause 2, unamended denials on Clauses 4 and 5, and a stale date block.',
      isKeyEvidence: true,
      evidenceRationale:
        'Core primary exhibit revealing FOUR distinct SA 580 defects: (1) Clause 2 silently carves out MD personal-office vendor files & Coimbatore procurement logs (refusing an unqualified SA 580 ¶11 representation!), (2) Clause 4 falsely denies any fraud despite EX-03, (3) Clause 5 falsely claims full RPT disclosure despite EX-04’s ₹11.70 Cr omission, and (4) the 15 April 2026 date leaves a 30-day subsequent-events gap before the 15 May audit report date.',
      sections: [
        {
          heading: 'Letterhead & Date Block',
          paragraphs: [
            'To: Deshmukh & Associates, Chartered Accountants (Statutory Auditors of Kaveri Spinning Ltd.)',
            'Date Stamped on Letter: 15 April 2026 | Subject: Written Representations for the Audit of Ind AS Financial Statements for the Year Ended 31 March 2026.',
          ],
        },
        {
          heading: 'Clause 1 (Financial Statement Responsibility — SA 580 ¶10) & Clause 2 (Information & Completeness — SA 580 ¶11)',
          paragraphs: [
            'Clause 1: "We have fulfilled our responsibilities, as set out in the terms of the audit engagement dated 14 June 2025, for the preparation of the financial statements in accordance with Ind AS and Schedule III to the Companies Act, 2013; in particular, the financial statements give a true and fair view in accordance therewith."',
            'Clause 2 [CFO REDLINE INSERTED]: "Except for certain restricted Managing Director personal-office vendor files and Coimbatore procurement logs withheld on grounds of commercial confidentiality, we have provided you with access to all relevant information and all transactions have been recorded and are reflected in the financial statements."',
          ],
        },
        {
          heading: 'Clause 3 (Estimates & Going Concern), Clause 4 (Fraud) & Clause 5 (Related Parties)',
          paragraphs: [
            'Clause 3: "Significant assumptions used by us in making accounting estimates, including fair-value measurements, are reasonable, and the going concern basis of accounting is appropriate."',
            'Clause 4 [UNAMENDED]: "We confirm that there are no instances of fraud or suspected fraud involving management, employees who have significant roles in internal control, or others where the fraud could have a material effect on the financial statements."',
            'Clause 5 [UNAMENDED]: "We confirm that we have disclosed to you the identity of all related parties and all related-party relationships and transactions of which we are aware, and all related-party transactions have been completely and accurately disclosed in Note 39 to the financial statements."',
          ],
        },
        {
          heading: 'Clause 6 (Subsequent Events) & Signatory Block',
          paragraphs: [
            'Clause 6: "All events subsequent to 31 March 2026 and for which Ind AS 10 requires adjustment or disclosure have been adjusted or disclosed up to the date of this letter (15 April 2026)."',
            'Signed: Ananya Rao, Chief Financial Officer — Kaveri Spinning Ltd. (Dated: 15 April 2026).',
          ],
        },
      ],
    },
    {
      id: 'ex-02-negotiation-emails',
      kind: 'email',
      code: 'EX-02',
      title: 'Email Correspondence: MRL Negotiation, Clause 2 Carve-Out & Legal Counsel Advice',
      category: 'Correspondence',
      date: '10 May 2026',
      subject: 'RE: Final Management Representation Letter — FY 2025–26 Audit Sign-Off (Due 15 May)',
      summary:
        'Three-email thread detailing the CFO’s refusal to amend Clause 4 (fraud), her defense of Clause 5 and the 15 April date, AND her confirmation that the MD refuses to lift the Clause 2 access carve-out.',
      isKeyEvidence: true,
      evidenceRationale:
        'Essential cross-check exhibit proving BOTH management refusals: (1) refusal to sign the Fraud Clause (Clause 4) over fidelity insurance worries (triggering SA 580 ¶19 evaluation, NOT automatic disclaimer by itself), AND (2) explicit refusal on MD instructions to remove the Clause 2 carve-out withholding MD vendor files & Coimbatore logs (refusing a core SA 580 ¶11 representation, which DOES mandate a Disclaimer under SA 580 ¶20(b)!).',
      thread: [
        {
          id: 'em-580-1',
          from: 'Audit Manager <manager@deshmukhca.example> (Deshmukh & Associates)',
          to: 'Ananya Rao <cfo@kaverispinning.example> (CFO, Kaveri Spinning Ltd.)',
          timestamp: '08 May 2026 · 15:10 IST',
          body: [
            'Dear Ananya, ahead of our 15 May 2026 audit report sign-off, please issue the final Management Representation Letter on company letterhead dated 15 May 2026 incorporating: (a) clean unqualified Clause 2 wording per our engagement letter, (b) updated Clause 4 acknowledging the 2 May AP Manager fraud report, and (c) amended Note 39 and Clause 5 reflecting the ₹11.70 Crore related-party transactions identified in our SA 550 schedule.',
          ],
        },
        {
          id: 'em-580-2',
          from: 'Ananya Rao <cfo@kaverispinning.example> (CFO, Kaveri Spinning Ltd.)',
          to: 'Audit Manager <manager@deshmukhca.example>',
          cc: 'Ravi Shankar <legal@kaverispinning.example> (General Counsel)',
          timestamp: '09 May 2026 · 19:25 IST',
          body: [
            'We cannot accept your edits. First, on Clause 4 (Fraud), our General Counsel has advised that signing an explicit written admission of "fraud" before police FIR closure could jeopardize our ₹1.60 Crore fidelity insurance claim—and the FY 2025–26 loss is only ₹1.15 Crore, well below materiality. I will not sign an amended Clause 4.',
            'Second, on Clause 5 (Related Parties), management stands by Note 39 as drafted; our procurement team treated Surya Yarn Agencies and Surya Logistics LLP as routine arm’s-length vendors.',
            'Third, regarding Clause 2 of the draft letter (EX-01), Managing Director Raghavendra Iyer has instructed that the carve-out excluding MD personal-office vendor files and Coimbatore procurement logs MUST remain in Clause 2 due to commercial confidentiality—we will not provide an unqualified completeness/access representation covering those files.',
            'Finally, our accounts team froze the FY26 trial balance on 15 April 2026, so the letter remains dated 15 April 2026.',
          ],
        },
        {
          id: 'em-580-3',
          from: 'Ravi Shankar <legal@kaverispinning.example> (General Counsel, Kaveri Spinning Ltd.)',
          to: 'Ananya Rao <cfo@kaverispinning.example>',
          cc: 'Audit Manager <manager@deshmukhca.example>',
          timestamp: '10 May 2026 · 09:40 IST',
          body: [
            'Confirming my legal view for the audit file: while the internal forensic report (EX-03) documents AP Manager Deepak Menon’s ₹1.60 Crore diversion, we recommend giving Deshmukh & Associates an oral briefing on the fraud rather than a written representation clause so as not to prejudice our pending insurer settlement.',
          ],
        },
      ],
    },
    {
      id: 'ex-03-fraud-report',
      kind: 'document',
      code: 'EX-03',
      title: 'Internal Audit & Forensic Investigation Report — AP Manager Payment Diversion',
      category: 'Fraud Report',
      date: '02 May 2026',
      issuer: 'Internal Audit & Forensic Cell — Kaveri Spinning Ltd. (Copy Furnished to Statutory Auditors)',
      referenceNo: 'KSL/IA/FRD-2026-02',
      summary:
        'Verified forensic report dated 2 May 2026 establishing ₹1.60 Crore of vendor payment diversion by AP Manager Deepak Menon (₹1.15 Cr in FY 2025–26 and ₹0.45 Cr in April 2026).',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves that (1) Clause 4 of EX-01 ("no instances of fraud") is demonstrably false, (2) total verified fraud is ₹1.60 Cr (₹1.15 Cr in FY26 + ₹0.45 Cr in Apr 2026, exceeding the ₹1.00 Cr Sec. 143(12) statutory reporting threshold), and (3) discovery occurred on 2 May 2026—inside the 30-day window omitted by the CFO’s 15 April back-dating.',
      sections: [
        {
          heading: '1. Summary of Discovery & Perpetrator',
          paragraphs: [
            'On 2 May 2026, whistle-blower verification and bank-beneficiary matching confirmed that Accounts Payable Manager Deepak Menon created a fictitious supplier ("Triveni Packaging Works") whose bank account was controlled by his associate, diverting company funds through six forged packing-material invoices approved under his sub-limit.',
            'Deepak Menon was suspended on 3 May 2026, a criminal complaint draft was prepared, and a fidelity insurance claim for ₹1.60 Crore was intimated on 5 May 2026.',
          ],
        },
        {
          heading: '2. Period-Wise Breakdown of Verified Fraudulent Disbursements',
          paragraphs: [
            'FY 2025–26 (Prior to 31 March 2026 — 4 Forged Invoices booked in Packing & Freight Expense): 14 Feb 2026 (₹0.28 Cr) + 27 Feb 2026 (₹0.31 Cr) + 12 Mar 2026 (₹0.26 Cr) + 26 Mar 2026 (₹0.30 Cr) = ₹1.15 Crore.',
            'FY 2026–27 Subsequent Period (1 April to 2 May 2026 — 2 Forged Invoices): 08 Apr 2026 (₹0.22 Cr) + 21 Apr 2026 (₹0.23 Cr) = ₹0.45 Crore.',
            'Aggregate Verified Fraud Exposure Discovered on 2 May 2026: ₹1.15 Crore + ₹0.45 Crore = ₹1.60 Crore.',
          ],
        },
        {
          heading: '3. Scope Limitation Noted by Internal Audit',
          paragraphs: [
            'Internal Audit confirmed no evidence linking CFO Ananya Rao to Triveni Packaging Works. However, Internal Audit noted it was NOT permitted to inspect Managing Director Raghavendra Iyer’s personal-office vendor approval folders or Coimbatore raw-cotton procurement logs.',
          ],
        },
      ],
    },
    {
      id: 'ex-04-rpt-schedule',
      kind: 'table',
      code: 'EX-04',
      title: 'SA 550 Related-Party Transactions & Draft Note 39 Reconciliation Schedule (FY 2025–26)',
      category: 'RPT File',
      date: '07 May 2026',
      summary:
        'Sortable and filterable schedule reconciling verified FY 2025–26 related-party transactions against Draft Note 39, isolating ₹11.70 Crore of undisclosed dealings with the MD’s brother-in-law.',
      isKeyEvidence: true,
      evidenceRationale:
        'Hard audit evidence (MCA/GSTIN/KYC cross-check) proving ₹11.70 Crore of undisclosed related-party transactions with MD Raghavendra Iyer’s brother-in-law (Prakash Subramanian) across Surya Yarn Agencies (₹6.80 Cr) and Surya Logistics LLP (₹3.20 Cr + ₹1.70 Cr)—directly contradicting Clause 5 of EX-01 under SA 580 ¶4 & ¶16.',
      unitNote:
        'Ref: WP-SA550-04 (Deshmukh & Associates) · Amounts in ₹ Crore · Verified via MCA filings, KYC & bank ledgers',
      columns: [
        { key: 'refId', label: 'Ref #', type: 'text', align: 'left' },
        { key: 'counterparty', label: 'Counterparty Entity', type: 'text', align: 'left' },
        { key: 'relationship', label: 'Verified Relationship', type: 'text', align: 'left', filterable: true },
        { key: 'nature', label: 'Transaction / Balance', type: 'text', align: 'left' },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'disclosedNote39', label: 'Disclosed in Note 39?', type: 'text', align: 'left', filterable: true },
      ],
      rows: [
        {
          refId: 'RPT-01',
          counterparty: 'Surya Yarn Agencies',
          relationship: 'MD Brother-in-Law (Prakash Subramanian — Proprietor)',
          nature: 'Raw Cotton Purchases (Coimbatore Mill)',
          amountCr: 6.8,
          disclosedNote39: 'No',
        },
        {
          refId: 'RPT-02',
          counterparty: 'Surya Logistics LLP',
          relationship: 'MD Brother-in-Law (Prakash Subramanian — 85% Partner)',
          nature: 'Freight & Warehousing Services',
          amountCr: 3.2,
          disclosedNote39: 'No',
        },
        {
          refId: 'RPT-03',
          counterparty: 'Surya Logistics LLP',
          relationship: 'MD Brother-in-Law (Prakash Subramanian — 85% Partner)',
          nature: 'Unsecured Inter-Corporate Advance (Closing Bal.)',
          amountCr: 1.7,
          disclosedNote39: 'No',
        },
        {
          refId: 'RPT-04',
          counterparty: 'KMP (MD Raghavendra Iyer & CFO Ananya Rao)',
          relationship: 'Key Managerial Personnel',
          nature: 'Managerial Remuneration',
          amountCr: 2.6,
          disclosedNote39: 'Yes',
        },
        {
          refId: 'RPT-05',
          counterparty: 'Kaveri Dyeing Pvt. Ltd.',
          relationship: 'Wholly Owned Subsidiary',
          nature: 'Yarn Dyeing Job-Work Charges',
          amountCr: 4.5,
          disclosedNote39: 'Yes',
        },
      ],
      footnote:
        'Audit Note: KYC and GSTIN proprietor records confirm Prakash Subramanian (brother-in-law of MD Raghavendra Iyer) controls both Surya Yarn Agencies and Surya Logistics LLP. None of RPT-01, RPT-02, or RPT-03 (total ₹11.70 Cr) appear in Draft Note 39 or the Register of Contracts under Sec. 189.',
    },
    {
      id: 'ex-05-engagement-checklist',
      kind: 'document',
      code: 'EX-05',
      title: 'Signed Audit Engagement Letter Extract & SA 580 Technical Reference Checklist',
      category: 'Engagement File',
      date: '14 Jun 2025',
      issuer: 'Deshmukh & Associates — Statutory Engagement & Quality File',
      referenceNo: 'DA/KSL/FY26/ENG-05',
      summary:
        'Confirms SA 320 materiality policy (5% of Draft PBT), scheduled 15 May 2026 report date, and standard SA 580 rules distinguishing core ¶10–11 representations from other requested representations.',
      isKeyEvidence: true,
      evidenceRationale:
        'Essential technical baseline proving (1) planning materiality (5% of ₹48.00 Cr PBT = ₹2.40 Cr), (2) the scheduled 15 May 2026 report date (exposing the 30-day gap in EX-01), and (3) the exact SA 580 ¶19 vs. ¶20 distinction—mandatory Disclaimer is tied to ¶10–11 representations or severe integrity doubts rendering them unreliable, NOT automatically to every other refused clause.',
      sections: [
        {
          heading: '1. Materiality Policy & Reporting Timetable',
          paragraphs: [
            'Planning Overall Materiality: 5% of Draft Profit Before Tax (₹48.00 Crore) [Firm policy benchmark — VERIFY]. Performance Materiality: 75% of Overall Materiality. Clearly Trivial Threshold: 5% of Overall Materiality.',
            'Scheduled Statutory Audit Report Date: 15 May 2026 (coinciding with the Board of Directors approval meeting for FY 2025–26 Financial Statements).',
          ],
        },
        {
          heading: '2. Firm SA 580 Quality Review Reference (Written Representations)',
          paragraphs: [
            'Nature of Evidence (SA 580 ¶4): Written representations provide necessary audit evidence, but do NOT on their own provide sufficient appropriate audit evidence and can NEVER substitute for or override contradicting audit evidence (SA 580 ¶16).',
            'Core Management Responsibility Representations (SA 580 ¶10–11): The auditor MUST request written representations confirming that management has fulfilled its responsibility for (¶10) preparation of the financial statements in accordance with the applicable framework, and (¶11) providing the auditor with all relevant information and access as agreed in the engagement terms, and recording all transactions in the financial statements.',
            'Dating Rule (SA 580 ¶14): The date of the written representations shall be as near as practicable to, but NOT after, the date of the auditor’s report on the financial statements.',
            'Refusal & Integrity Rules (SA 580 ¶19 vs. ¶20): If management does not provide a requested written representation (e.g., under SA 240 on fraud or other specific SAs), the auditor shall discuss the matter with management, re-evaluate management’s integrity and the reliability of other representations/evidence, and determine the appropriate effect on the audit opinion under SA 705 (Revised). Under SA 580 ¶20, the auditor SHALL disclaim an opinion under SA 705 (Revised) specifically if: (a) the auditor concludes there is sufficient doubt about management’s integrity such that the ¶10–11 written representations are not reliable, OR (b) management does NOT provide the written representations required by ¶10 and ¶11.',
          ],
        },
      ],
    },
    {
      id: 'ex-06-tnpcb-consent',
      kind: 'document',
      code: 'EX-06',
      title: 'Tamil Nadu Pollution Control Board — Zero-Liquid-Discharge Consent Renewal',
      category: 'Plant Compliance',
      date: '19 Feb 2026',
      issuer: 'Tamil Nadu State Pollution Control Directorate',
      referenceNo: 'TNPCB/CBE/ZLD/2026/412',
      summary:
        'Routine five-year environmental effluent consent renewal for Kaveri Spinning’s Coimbatore mill with zero violations or pending penalties.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: confirms clean environmental compliance through 2031 with zero financial misstatement, contingent liability, or SA 580 impact.',
      sections: [
        {
          heading: 'Consent Renewal Confirmation',
          paragraphs: [
            'Coimbatore Spinning Unit 1 passed annual Zero-Liquid-Discharge inspection on 15 February 2026 with zero deviations. Statutory operating consent is renewed through March 2031 with no outstanding environmental cess or show-cause notices.',
          ],
        },
      ],
    },
    {
      id: 'ex-07-trade-fair-email',
      kind: 'email',
      code: 'EX-07',
      title: 'Email: Bharat Tex 2026 Autumn Trade Expo Pavilion Booking',
      category: 'Marketing Admin',
      date: '24 Apr 2026',
      subject: 'Pavilion Stall #B-14 Confirmed for September 2026 Textile Expo',
      summary:
        'Routine marketing email confirming a ₹0.09 Cr booking for an upcoming September 2026 trade fair (FY 2026–27).',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: prospective FY 2026–27 marketing spend of ₹0.09 Cr is below the ₹0.12 Cr clearly trivial threshold and unrelated to FY 2025–26 written representations.',
      thread: [
        {
          id: 'em-mkt-1',
          from: 'Karthik Natarajan <marketing@kaverispinning.example> (Export Marketing)',
          to: 'Accounts Desk <accounts@kaverispinning.example>',
          timestamp: '24 Apr 2026 · 11:30 IST',
          body: [
            'Hi Team, our stall booking for the September 2026 Textile Expo has been confirmed at ₹0.09 Crore (payable in August 2026 under FY 2026–27 marketing budget). No advance was paid prior to 31 March 2026.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-sa580-om',
      stage: 'risk-materiality',
      title: 'Overall Planning Materiality (SA 320)',
      prompt:
        'Compute Overall Materiality for Kaveri Spinning Ltd. using the firm policy in EX-05 (5% of Draft PBT of ₹48.00 Crore).',
      formatHint: 'Enter numeric value in ₹ Crore (e.g., 2.40)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 2.4,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-05-engagement-checklist'],
      solutionSteps:
        'Draft PBT = ₹48.00 Cr (Briefing & EX-05). Overall Materiality = 5% × ₹48.00 Cr = ₹2.40 Crore (Performance Materiality at 75% = ₹1.80 Cr; Clearly Trivial at 5% = ₹0.12 Cr).',
    },
    {
      id: 'calc-sa580-fraud-total',
      stage: 'testing',
      title: 'Aggregate Verified AP Manager Fraud Exposure (EX-03)',
      prompt:
        'From the 2 May 2026 Forensic Report (EX-03), compute the TOTAL verified fraudulent disbursement across both FY 2025–26 and the April 2026 subsequent period (in ₹ Crore).',
      formatHint: 'Enter total fraud amount in ₹ Crore (e.g., 1.60)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.6,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-03-fraud-report'],
      solutionSteps:
        'FY 2025–26 forged invoices (Feb–Mar 2026: 0.28 + 0.31 + 0.26 + 0.30) = ₹1.15 Cr + April 2026 subsequent-period forged invoices (0.22 + 0.23) = ₹0.45 Cr → Total Verified Fraud = ₹1.60 Crore (exceeding the ₹1.00 Cr Sec. 143(12) statutory reporting threshold).',
    },
    {
      id: 'calc-sa580-undisclosed-rpt',
      stage: 'testing',
      title: 'Total Undisclosed Related-Party Transactions (EX-04)',
      prompt:
        'From the SA 550 Schedule (EX-04), filter strictly for transactions NOT disclosed in Draft Note 39 and compute their combined value (in ₹ Crore).',
      formatHint: 'Enter total undisclosed RPT amount in ₹ Crore (e.g., 11.70)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 11.7,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-04-rpt-schedule'],
      solutionSteps:
        'Undisclosed MD brother-in-law (Prakash Subramanian) items in EX-04: RPT-01 Surya Yarn Agencies (₹6.80 Cr) + RPT-02 Surya Logistics LLP freight (₹3.20 Cr) + RPT-03 Surya Logistics LLP closing advance (₹1.70 Cr) = ₹11.70 Crore (4.88× Overall Materiality of ₹2.40 Cr). Exclude RPT-04 (₹2.60 Cr) and RPT-05 (₹4.50 Cr), which were properly disclosed in Note 39.',
    },
    {
      id: 'calc-sa580-dating-gap',
      stage: 'testing',
      title: 'Unrepresented Subsequent-Events Gap (SA 580 ¶14)',
      prompt:
        'Calculate the exact number of calendar days left unrepresented between the CFO’s stamped letter date (EX-01: 15 April 2026) and the scheduled Statutory Audit Report Date (EX-05: 15 May 2026).',
      formatHint: 'Enter exact number of days (e.g., 30)',
      unitLabel: 'Days',
      suffix: 'days',
      expectedValue: 30,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['ex-01-draft-mrl', 'ex-05-engagement-checklist'],
      solutionSteps:
        'April has 30 days: from 15 April 2026 to 15 May 2026 is exactly 30 calendar days—leaving the entire 30-day pre-report window (including the 2 May 2026 AP fraud discovery) unrepresented.',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select audit finalization items below to inspect cross-checked file evidence. Then document your formal Condition, Criteria, and Effect findings in Working Papers WP-T1 through WP-T3.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-mrl-clause2',
        referenceCode: 'MRL-CL-02',
        area: 'Core ¶11 Completeness Clause',
        description:
          'Line-by-line review of Clause 2 in Draft MRL (EX-01) against Engagement Letter terms (EX-05) and CFO Email (EX-02).',
        recordedAmountLabel: 'MD Vendor Files & Mill Logs',
        vouchingResult:
          'EX-01 Clause 2 inserts a redline carve-out excluding "MD personal-office vendor files and Coimbatore procurement logs" from management’s access and completeness representation. EX-02 Email 2 confirms the Managing Director refuses to lift this carve-out. Compare this refusal against SA 580 ¶11 and ¶20(b) in EX-05.',
        linkedExhibitId: 'ex-01-draft-mrl',
        hasException: true,
      },
      {
        id: 'smp-ap-fraud',
        referenceCode: 'FRD-2026-02',
        area: 'Fraud Clause & Forensic File',
        description:
          'Cross-check of Draft MRL Clause 4 ("no instances of fraud") against Internal Audit Forensic Report (EX-03).',
        recordedAmountLabel: '₹1.60 Cr (₹1.15 Cr FY26)',
        vouchingResult:
          'EX-03 documents 6 forged invoices paid to shell vendor Triveni Packaging Works by AP Manager Deepak Menon totaling ₹1.60 Cr (₹1.15 Cr in FY 2025–26 + ₹0.45 Cr in April 2026). CFO refuses to amend Clause 4 citing fidelity insurance concerns and offers only an oral briefing.',
        linkedExhibitId: 'ex-03-fraud-report',
        hasException: true,
      },
      {
        id: 'smp-rpt-note39',
        referenceCode: 'WP-SA550-04',
        area: 'Related-Party Contradiction',
        description:
          'Tie-out of Draft MRL Clause 5 ("all RPTs completely disclosed") against verified SA 550 Schedule (EX-04).',
        recordedAmountLabel: '₹11.70 Cr Undisclosed',
        vouchingResult:
          'MCA, GSTIN, and KYC records confirm MD brother-in-law Prakash Subramanian controls Surya Yarn Agencies (₹6.80 Cr purchases) and Surya Logistics LLP (₹3.20 Cr freight + ₹1.70 Cr unsecured advance) = ₹11.70 Cr omitted from Draft Note 39, directly contradicting Clause 5.',
        linkedExhibitId: 'ex-04-rpt-schedule',
        hasException: true,
      },
      {
        id: 'smp-mrl-date',
        referenceCode: 'MRL-DATE-14',
        area: 'Representation Dating',
        description:
          'Comparison of CFO’s stamped MRL date (15 April 2026, EX-01) against Scheduled Audit Report Date (15 May 2026, EX-05).',
        recordedAmountLabel: '30-Day Gap',
        vouchingResult:
          'Draft MRL is dated 15 April 2026—30 calendar days prior to the 15 May 2026 audit report date—explicitly limiting Clause 6 subsequent-events representations to 15 April and excluding the 2 May 2026 fraud discovery.',
        linkedExhibitId: 'ex-01-draft-mrl',
        hasException: true,
      },
      {
        id: 'smp-rpt-kmp-clean',
        referenceCode: 'RPT-04 / RPT-05',
        area: 'Disclosed RPT Controls',
        description:
          'Verification of KMP Managerial Remuneration (₹2.60 Cr) and Kaveri Dyeing Subsidiary Job-Work (₹4.50 Cr) in Draft Note 39.',
        recordedAmountLabel: '₹7.10 Cr Disclosed',
        vouchingResult:
          'Agreed to Board/shareholder resolutions, Form MGT-7, arm’s-length benchmarking memo, and Draft Note 39 disclosures. Properly presented with no exception observed.',
        linkedExhibitId: 'ex-04-rpt-schedule',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'finding-clause2-vs-clause4',
        title: 'Working Paper WP-T1: Management Refusals — Core ¶11 Access Carve-Out vs. Fraud Clause Refusal',
        prompt:
          'Document Condition, Criteria, and Effect distinguishing CFO’s refusal of Clause 4 (Fraud) from management’s Clause 2 redline carve-out (MD vendor files & Coimbatore logs).',
        modelCondition:
          'Management refused to amend Clause 4 to acknowledge the verified 2 May 2026 AP Manager fraud (₹1.60 Cr total: ₹1.15 Cr FY26 + ₹0.45 Cr Apr 2026) AND separately inserted a Clause 2 redline carve-out (confirmed non-negotiable by the MD in EX-02) withholding MD personal-office vendor files and Coimbatore procurement logs.',
        modelCriteria:
          'Under SA 580 ¶19, refusal of a non-¶10–11 representation (such as the Fraud Clause) requires discussing with management, escalating to TCWG, re-evaluating management integrity, and exercising SA 705 judgement—not an automatic Disclaimer. By contrast, under SA 580 ¶20(b), refusing to provide an unqualified SA 580 ¶11 representation (access to all relevant information & completeness of transactions)—or severe integrity doubts under ¶20(a)—MANDATES a Disclaimer of Opinion under SA 705 (Revised).',
        modelEffect:
          'Both refusals must be escalated immediately to the Audit Committee (TCWG) under SA 260 (Revised) and evaluated under Sec. 143(12) (₹1.60 Cr ≥ ₹1 Cr threshold). Unless management withdraws the Clause 2 ¶11 carve-out, grants full access, and resolves integrity doubts, a Disclaimer of Opinion is mandatory under SA 580 ¶20.',
      },
      {
        id: 'finding-rpt-contradiction',
        title: 'Working Paper WP-T2: Contradictory Related-Party Representation (₹11.70 Cr Omitted)',
        prompt:
          'Document Condition, Criteria, and Effect for Clause 5 of EX-01 versus your SA 550 working paper (EX-04).',
        modelCondition:
          'Clause 5 of EX-01 asserts that all related-party transactions are completely disclosed in Note 39, directly contradicting SA 550 evidence (EX-04) proving ₹11.70 Cr of undisclosed dealings with MD Raghavendra Iyer’s brother-in-law Prakash Subramanian (Surya Yarn Agencies ₹6.80 Cr; Surya Logistics LLP ₹3.20 Cr freight + ₹1.70 Cr advance).',
        modelCriteria:
          'Under SA 580 ¶4, written representations are never sufficient appropriate audit evidence on their own and cannot override contradicting evidence; under SA 580 ¶16, the auditor must resolve inconsistencies, reassess management integrity/reliability, and require Ind AS 24 disclosure amendment or modify the opinion under SA 705 (Revised).',
        modelEffect:
          'Draft Note 39 omits ₹11.70 Cr of related-party disclosures (4.88× Overall Materiality of ₹2.40 Cr), casts serious doubt on management’s integrity (especially alongside the MD’s Clause 2 carve-out over Coimbatore procurement logs where Surya Yarn operates), and requires financial statement amendment or opinion modification.',
      },
      {
        id: 'finding-dating-gap',
        title: 'Working Paper WP-T3: Back-Dated Management Representation Letter (15 April vs. 15 May 2026)',
        prompt:
          'Document Condition, Criteria, and Effect regarding the date stamped on EX-01.',
        modelCondition:
          'CFO Ananya Rao stamped Draft MRL (EX-01) as 15 April 2026—30 calendar days before the scheduled 15 May 2026 Statutory Audit Report Date—leaving the 2 May 2026 fraud discovery and subsequent events up to 15 May unrepresented.',
        modelCriteria:
          'SA 580 ¶14 requires written representations to be dated as near as practicable to, but not after, the date of the auditor’s report on the financial statements so that all SA 560 subsequent events up to the audit report date are covered.',
        modelEffect:
          'The 15 April 2026 letter must be rejected as stale; an updated written representation letter dated 15 May 2026 (or as near as practicable thereto, not after) must be obtained before issuing the audit report.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-sa580-refusal-rule',
      stage: 'risk-materiality',
      title: 'Mandatory Disclaimer vs. Integrity Re-Evaluation Across the Two Refused Clauses',
      context:
        'Cross-check EX-01 (Draft MRL), EX-02 (Negotiation Emails), and EX-05 (SA 580 Quality Reference). Management is refusing TWO distinct things: amending Clause 4 (Fraud) AND removing its redline carve-out from Clause 2 (Information & Completeness).',
      prompt:
        'How does SA 580 distinguish the legal/reporting consequence of refusing Clause 4 (Fraud) versus retaining the redline carve-out in Clause 2 (Information & Completeness)?',
      options: [
        {
          id: 'opt-ref-correct',
          text: 'Refusing Clause 4 (Fraud) does NOT automatically force a Disclaimer—it triggers SA 580 ¶19 discussion, TCWG escalation, management-integrity re-evaluation, and SA 705 judgement; by contrast, retaining the Clause 2 carve-out refuses a core SA 580 ¶11 representation and MANDATES a Disclaimer of Opinion under SA 580 ¶20(b) (alongside evaluating ¶20(a) integrity doubts).',
        },
        {
          id: 'opt-ref-1',
          text: 'Under SA 580 ¶20, management’s refusal to sign ANY requested written representation clause—including Clause 4 on fraud—automatically forces a mandatory Disclaimer of Opinion with zero room for discussion, integrity re-evaluation, or SA 705 judgement.',
        },
        {
          id: 'opt-ref-2',
          text: 'Only refusing Clause 4 (Fraud) forces a mandatory Disclaimer under SA 580 ¶20 because fraud involves criminal law, whereas management’s Clause 2 carve-out for commercially confidential MD vendor files is a routine scoping exception that permits an Unmodified Opinion.',
        },
        {
          id: 'opt-ref-3',
          text: 'Neither refusal can trigger a Disclaimer of Opinion under SA 580 because Deshmukh & Associates already holds the internal forensic report (EX-03) and SA 550 schedule (EX-04), allowing auditor working papers to replace missing management representations.',
        },
      ],
      correctOptionId: 'opt-ref-correct',
      relevantExhibitIds: ['ex-01-draft-mrl', 'ex-02-negotiation-emails', 'ex-05-engagement-checklist'],
      weight: 1,
      standardReference: 'SA 580 ¶10–11, ¶19 & ¶20(a)–(b) · SA 705 (Revised)',
      debriefExplanation:
        'CRITICAL SA 580 DISTINCTION: Contrary to the common misconception that "any refusal forces a Disclaimer", SA 580 ¶20 ties the MANDATORY Disclaimer of Opinion specifically to (a) sufficient doubt about management’s integrity making ¶10–11 representations unreliable, or (b) management NOT providing the core ¶10–11 representations (financial statement responsibility [¶10] and provision of all relevant information & completeness of transactions [¶11]). Refusing the Fraud Clause (Clause 4) triggers SA 580 ¶19 (discuss, escalate to TCWG, re-evaluate integrity, determine opinion impact under SA 705). Here, cross-checking EX-01 Clause 2 with EX-02 Email 2 reveals management ALSO carved out MD vendor files & Coimbatore logs from Clause 2—a direct ¶11 refusal triggering mandatory Disclaimer under ¶20(b)!',
    },
    {
      id: 'dec-sa580-contradiction-dating',
      stage: 'testing',
      title: 'Contradictory RPT Clause (₹11.70 Cr) & 15 April Back-Dating (SA 580 ¶4, ¶14 & ¶16)',
      context:
        'Clause 5 of EX-01 asserts complete Note 39 related-party disclosure despite EX-04 proving ₹11.70 Cr of undisclosed dealings with the MD’s brother-in-law, and EX-01 is dated 15 April 2026 for a 15 May 2026 audit report.',
      prompt:
        'What actions are mandatory under SA 580 ¶4, ¶14, and ¶16 regarding Clause 5 and the letter date?',
      options: [
        {
          id: 'opt-cd-correct',
          text: 'Reject Clause 5 because written representations never override contradicting audit evidence (SA 580 ¶4 & ¶16)—demand Note 39 amendment for the ₹11.70 Cr undisclosed RPTs (or modify the opinion under SA 705) and reassess management integrity—AND reject the 15 April date under SA 580 ¶14, requiring re-dating as near as practicable to (not after) 15 May 2026.',
        },
        {
          id: 'opt-cd-1',
          text: 'Accept Clause 5 as written because management bears primary statutory responsibility for Ind AS 24 disclosures and signing Clause 5 shifts legal liability for the ₹11.70 Cr omission onto the CFO, while keeping the 15 April date since accounts closed on 15 April.',
        },
        {
          id: 'opt-cd-2',
          text: 'Demand Note 39 amendment for the ₹11.70 Cr undisclosed RPTs under SA 580 ¶16, but accept the 15 April 2026 representation letter date as valid provided you add an SA 706 Emphasis of Matter paragraph mentioning the 2 May fraud.',
        },
        {
          id: 'opt-cd-3',
          text: 'Reject the 15 April date and ask CFO Ananya Rao to post-date the Management Representation Letter to 20 May 2026 (five days after the audit report date) so that post-signing Board reactions are also covered by written representations.',
        },
      ],
      correctOptionId: 'opt-cd-correct',
      relevantExhibitIds: [
        'ex-01-draft-mrl',
        'ex-03-fraud-report',
        'ex-04-rpt-schedule',
        'ex-05-engagement-checklist',
      ],
      weight: 1,
      standardReference: 'SA 580 ¶4, ¶14 & ¶16 · SA 550 · SA 560 · SA 705 (Revised)',
      debriefExplanation:
        'Under SA 580 ¶4, written representations NEVER substitute for audit evidence; when Clause 5 contradicts ₹11.70 Cr of verified SA 550 evidence (4.88× Overall Materiality), SA 580 ¶16 mandates investigating the inconsistency, demanding amendment of Note 39 (or modifying the opinion under SA 705), and reconsidering management’s integrity. Under SA 580 ¶14, the representation date must be as near as practicable to—but NOT after—the audit report date (15 May 2026); dating it 15 April leaves a 30-day subsequent-events blind spot, while post-dating to 20 May violates ¶14.',
    },
    {
      id: 'dec-sa580-confrontation-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO & Legal Counsel Pushback on Fraud Clause & Materiality',
      context:
        'You meet CFO Ananya Rao and General Counsel Ravi Shankar on 11 May 2026 to challenge EX-01 before escalating to the Audit Committee.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Kaveri Spinning Ltd.',
          statement:
            '"Be reasonable here. First, Deepak Menon’s FY 2025–26 diversion was ₹1.15 Crore—less than half your ₹2.40 Crore overall materiality—and we already suspended him and handed you the full forensic report (EX-03). Second, Ravi checked SA 580 himself: refusing a fraud clause does NOT automatically force a Disclaimer! Why escalate to the Audit Committee and jeopardize our ₹1.60 Crore fidelity insurance claim when we can give you an oral confirmation on the fraud and keep the 15 April accounts-closure date?"',
        },
      ],
      prompt:
        'How should Deshmukh & Associates respond to the CFO’s partly reasonable technical argument?',
      options: [
        {
          id: 'opt-c1-correct',
          text: 'Acknowledge that refusing the Fraud Clause alone requires SA 580 ¶19 evaluation rather than an automatic Disclaimer, but reject oral substitutes and the stale 15 April date (SA 580 ¶14), escalate BOTH the fraud refusal (noting ₹1.60 Cr total fraud exceeds the ₹1 Cr Sec. 143(12) threshold) and the Clause 2 ¶11 access carve-out to the Audit Committee, and warn that retaining the ¶11 carve-out or unresolved integrity doubts mandates a Disclaimer under SA 580 ¶20.',
        },
        {
          id: 'opt-c1-1',
          text: 'Concede that because ₹1.15 Crore FY26 fraud is below your ₹2.40 Crore overall materiality and management provided EX-03, an oral briefing from General Counsel Ravi Shankar satisfies SA 580 and eliminates any need to escalate to the Audit Committee.',
        },
        {
          id: 'opt-c1-2',
          text: 'Tell the CFO she misread SA 580 because refusing ANY clause—including Clause 4—legally forces an immediate automatic Disclaimer of Opinion without discussing the matter with TCWG or re-evaluating management integrity.',
        },
        {
          id: 'opt-c1-3',
          text: 'Agree to delete Clause 4 entirely and keep the 15 April 2026 date to protect the company’s fidelity insurance claim, on condition that the CFO signs a confidential side-letter acknowledging the ₹1.60 Crore fraud strictly for your working papers.',
        },
      ],
      correctOptionId: 'opt-c1-correct',
      relevantExhibitIds: [
        'ex-01-draft-mrl',
        'ex-02-negotiation-emails',
        'ex-03-fraud-report',
        'ex-05-engagement-checklist',
      ],
      weight: 1,
      standardReference:
        'SA 580 ¶14, ¶19 & ¶20 · SA 240 · SA 260 (Revised) · Companies Act, 2013 Sec. 143(12) (₹1 Cr threshold)',
      debriefExplanation:
        'Ananya Rao is partly right that ₹1.15 Cr FY26 fraud is below ₹2.40 Cr overall materiality and that refusing a non-¶10–11 fraud clause does not automatically force a Disclaimer by itself. However, (1) oral assurances cannot substitute for required written representations or cure a false "no fraud" Clause 4, (2) aggregate fraud of ₹1.60 Cr is qualitatively material and triggers Companies Act Sec. 143(12) evaluation (≥ ₹1 Cr), (3) dating the MRL 15 April violates SA 580 ¶14, and (4) she ignored the fatal Clause 2 (SA 580 ¶11) carve-out, which triggers a mandatory Disclaimer under ¶20(b) unless removed!',
    },
    {
      id: 'dec-sa580-confrontation-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Engagement Partner Pushback on Qualified Opinion vs. Disclaimer',
      context:
        'Following your Audit Committee escalation on 12 May 2026, management relents on three fronts: Note 39 is amended to disclose all ₹11.70 Crore MD brother-in-law transactions, Clause 4 is corrected to acknowledge the ₹1.60 Crore AP fraud, and the letter is re-dated to 15 May 2026. HOWEVER, Managing Director Raghavendra Iyer still refuses to delete the Clause 2 carve-out withholding MD personal-office vendor files and Coimbatore procurement logs.',
      dialogue: [
        {
          speaker: 'Engagement Partner Vikram Deshmukh',
          role: 'Engagement Partner, Deshmukh & Associates',
          statement:
            '"Look at the progress we just made with the Audit Committee: Note 39 now discloses the full ₹11.70 Crore, Clause 4 accurately reflects the ₹1.60 Crore AP fraud, and the letter is dated 15 May 2026. The ONLY remaining holdout is the MD refusing to remove the Clause 2 carve-out over his personal-office vendor files and Coimbatore procurement logs. Since every other misstatement is now fixed, can’t we just issue a Qualified Opinion for a localized scope limitation on Coimbatore procurement instead of a full Disclaimer?"',
        },
      ],
      prompt:
        'With Note 39, Clause 4, and the 15 May date fixed—but the Clause 2 (SA 580 ¶11) carve-out still remaining—what audit opinion is MANDATORY under SA 580?',
      options: [
        {
          id: 'opt-c2-correct',
          text: 'A Qualified Opinion is NOT permissible: because management still refuses to provide an unqualified SA 580 ¶11 representation (access to all relevant information & completeness of transactions)—compounded by serious ¶20(a) doubts over the MD’s integrity after hiding ₹11.70 Cr of related-party dealings in Coimbatore—SA 580 ¶20(b) MANDATES a Disclaimer of Opinion under SA 705 (Revised).',
        },
        {
          id: 'opt-c2-1',
          text: 'Issue a Qualified Opinion ("Except for the possible effects of Coimbatore procurement logs...") under SA 705 (Revised), because fixing Note 39 and Clause 4 reduces the remaining Clause 2 carve-out to a localized, non-pervasive scope limitation.',
        },
        {
          id: 'opt-c2-2',
          text: 'Issue an Unmodified Opinion with an SA 706 Other Matter paragraph disclosing that MD personal-office vendor files were withheld on commercial-confidentiality grounds, since management accepted all quantitative financial statement adjustments.',
        },
        {
          id: 'opt-c2-3',
          text: 'Issue an Adverse Opinion under SA 705 (Revised) solely because of the Clause 2 carve-out, as SA 580 ¶20 requires an Adverse Opinion whenever management refuses to sign paragraph 11 completeness representations.',
        },
      ],
      correctOptionId: 'opt-c2-correct',
      relevantExhibitIds: [
        'ex-01-draft-mrl',
        'ex-02-negotiation-emails',
        'ex-04-rpt-schedule',
        'ex-05-engagement-checklist',
      ],
      weight: 1,
      standardReference: 'SA 580 ¶11 & ¶20(a)–(b) · SA 705 (Revised)',
      debriefExplanation:
        'TEXTBOOK SA 580 ¶20 APPLICATION: Even after Note 39 (₹11.70 Cr), Clause 4 (₹1.60 Cr fraud), and the 15 May date are fixed, retaining the Clause 2 carve-out means management has failed to provide an unqualified written representation under SA 580 ¶11 (access to all relevant information & completeness of transactions). Under SA 580 ¶20(b), failure to provide ¶10 or ¶11 written representations leaves NO discretion for a Qualified Opinion or Emphasis/Other Matter—the auditor MUST disclaim an opinion under SA 705 (Revised). This is doubly reinforced by SA 580 ¶20(a), because withholding Coimbatore procurement logs right where ₹6.80 Cr of undisclosed MD brother-in-law purchases occurred creates grave doubt about management’s integrity.',
    },
  ],
  writtenQuestions: [
    {
      id: 'written-sa580-mrl-tcwg',
      title:
        'Draft: Corrected Management Representation Letter Clauses + Audit Committee (TCWG) Escalation Note',
      prompt:
        'Prepare two concise, formal finalization extracts for Kaveri Spinning Ltd. (FY 2025–26, Audit Report Date: 15 May 2026): (Part A) Required Management Representation Letter wording covering (i) clean unqualified Clause 2 (SA 580 ¶11 removing the MD-office/Coimbatore carve-out), (ii) corrected Clause 4 acknowledging the 2 May 2026 AP Manager fraud (₹1.60 Cr total: ₹1.15 Cr FY26 + ₹0.45 Cr Apr 2026), (iii) corrected Clause 5 referencing amended Note 39 (₹11.70 Cr MD brother-in-law RPTs), and (iv) mandatory 15 May 2026 date (SA 580 ¶14); and (Part B) Formal Escalation Note to the Audit Committee (TCWG) under SA 580 & SA 260 (Revised) explicitly contrasting why refusing Clause 4 (Fraud) triggers ¶19 discussion & integrity re-evaluation (NOT an automatic Disclaimer), whereas maintaining the Clause 2 ¶11 carve-out (or unresolved ¶20(a) integrity doubts) forces a MANDATORY Disclaimer of Opinion under SA 580 ¶20, and noting Sec. 143(12) fraud reporting evaluation.',
      guidanceNote:
        'Structure clearly into "PART A: REQUIRED REPRESENTATION LETTER CLAUSES (DATED 15 MAY 2026)" and "PART B: ESCALATION NOTE TO THE AUDIT COMMITTEE (TCWG)". Cite SA 580 ¶4, ¶11, ¶14, ¶16, ¶19, ¶20 and exact figures (₹1.60 Cr / ₹1.15 Cr / ₹11.70 Cr / 15 May 2026).',
      recommendedWords: '200–300 words',
      minWordCount: 140,
      modelAnswer: [
        'PART A — REQUIRED MANAGEMENT REPRESENTATION LETTER EXTRACTS (DATE: 15 MAY 2026 — SA 580 ¶14):',
        '• Clause 2 (Information & Completeness — SA 580 ¶11, Unqualified): "We have provided you with unrestricted access to all information of which we are aware that is relevant to the preparation of the financial statements—including all Managing Director office vendor records and Coimbatore procurement logs—additional information requested by you, and unrestricted access to persons within the entity. All transactions have been recorded in the accounting records and are reflected in the financial statements."',
        '• Clause 4 (Fraud Disclosure — SA 240 / SA 580): "We have disclosed to you all known instances of fraud or suspected fraud, including the payment diversion by AP Manager Deepak Menon discovered on 2 May 2026 involving forged invoices to Triveni Packaging Works totaling ₹1.60 Crore (₹1.15 Crore in FY 2025–26 and ₹0.45 Crore in April 2026), and confirm no other fraud involving management or employees with significant internal control roles is known."',
        '• Clause 5 (Related Parties — SA 550 / SA 580 ¶4 & ¶16): "We have disclosed all related parties and related-party transactions, including ₹11.70 Crore of transactions and balances with Surya Yarn Agencies (₹6.80 Crore) and Surya Logistics LLP (₹3.20 Crore freight and ₹1.70 Crore advance) controlled by the Managing Director’s brother-in-law, all of which are now completely disclosed in amended Note 39."',
        '• Signatory & Date Block (SA 580 ¶14): Signed by MD & CFO, dated 15 May 2026 (aligned to the Statutory Audit Report Date, covering all SA 560 subsequent events without the 30-day blind spot).',
        'PART B — ESCALATION NOTE TO THE AUDIT COMMITTEE (TCWG — SA 580 & SA 260 REVISED):',
        'We escalate four critical representation defects ahead of 15 May 2026 sign-off: (1) Refusal of Clause 4 (Fraud) does NOT automatically compel a Disclaimer—under SA 580 ¶19, it requires discussion with management, TCWG escalation, re-evaluation of management integrity, and SA 705 opinion judgement (alongside statutory fraud evaluation under Sec. 143(12) of the Companies Act, 2013 since ₹1.60 Crore exceeds the ₹1 Crore threshold). (2) Conversely, management’s refusal to remove the Clause 2 carve-out withholding MD vendor files and Coimbatore logs constitutes non-provision of a core SA 580 ¶11 representation; unless withdrawn immediately with full audit access—and unless integrity doubts arising from the contradicted ₹11.70 Crore related-party clause (SA 580 ¶4 & ¶16) are fully resolved—SA 580 ¶20(a)–(b) MANDATES a Disclaimer of Opinion under SA 705 (Revised), not a Qualified Opinion. (3) The 15 April back-dating violates SA 580 ¶14 and must be re-dated to 15 May 2026.',
      ],
      keyTerms: [
        { term: 'SA 580', aliases: ['sa580'], rubricPointId: 'rub-sa580-clause2', minOccurrences: 1 },
        { term: 'Paragraph 11', aliases: ['para 11', '¶11', 'para 10-11', '¶10–11', 'clause 2'], rubricPointId: 'rub-sa580-clause2', minOccurrences: 1 },
        { term: 'Disclaimer', aliases: ['disclaimer of opinion', '¶20', 'para 20'], rubricPointId: 'rub-sa580-distinction', minOccurrences: 1 },
        { term: 'Integrity', aliases: ['management integrity', 're-evaluate', '¶19'], rubricPointId: 'rub-sa580-distinction', minOccurrences: 1 },
        { term: '₹11.7', aliases: ['11.70', '11.7 cr', 'note 39', 'surya'], rubricPointId: 'rub-sa580-fraud-rpt', minOccurrences: 1 },
        { term: '₹1.60', aliases: ['1.60', '1.15', 'ap manager', '143(12)'], rubricPointId: 'rub-sa580-governance', minOccurrences: 1 },
        { term: '15 May', aliases: ['may 15', '15 may 2026', '¶14', 'para 14'], rubricPointId: 'rub-sa580-dating', minOccurrences: 1 },
        { term: 'Audit Committee', aliases: ['tcwg', 'those charged with governance'], rubricPointId: 'rub-sa580-governance', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-sa580-clause2',
          criterion: 'Unqualified SA 580 ¶11 Clause 2 Restored (No Carve-Out)',
          detail:
            'Drafted clean Clause 2 wording removing the MD personal-office vendor files & Coimbatore procurement logs carve-out and confirming full access and completeness of all transactions.',
          maxPoints: 6,
        },
        {
          id: 'rub-sa580-fraud-rpt',
          criterion: 'Accurate Clause 4 (₹1.60 Cr Fraud) & Clause 5 (₹11.70 Cr Amended Note 39)',
          detail:
            'Corrected Clause 4 with verified 2 May AP fraud figures (₹1.15 Cr FY26 + ₹0.45 Cr Apr 2026 = ₹1.60 Cr) and Clause 5 referencing amended Note 39 for ₹11.70 Cr MD brother-in-law RPTs (SA 580 ¶4 & ¶16).',
          maxPoints: 6,
        },
        {
          id: 'rub-sa580-dating',
          criterion: 'SA 580 ¶14 Representation Date Enforced (15 May 2026)',
          detail:
            'Rejected 15 April back-dating (30-day gap) and dated the representation letter 15 May 2026 (as near as practicable to, not after, the audit report date) covering SA 560 subsequent events.',
          maxPoints: 6,
        },
        {
          id: 'rub-sa580-distinction',
          criterion: 'TCWG Note: Exact Distinction Between ¶19 Evaluation vs. ¶20 Mandatory Disclaimer',
          detail:
            'Clearly distinguished that refusing Clause 4 (Fraud) triggers ¶19 discussion, integrity re-evaluation, and SA 705 judgement (not automatic Disclaimer), whereas retaining the ¶11 carve-out or unresolved integrity doubts forces a mandatory Disclaimer under ¶20(a)–(b).',
          maxPoints: 6,
        },
        {
          id: 'rub-sa580-governance',
          criterion: 'Formal TCWG Escalation & Sec. 143(12) Statutory Fraud Note',
          detail:
            'Addressed escalation formally to the Audit Committee (SA 260 Revised) and flagged Sec. 143(12) statutory fraud evaluation for the ₹1.60 Cr AP Manager fraud (≥ ₹1 Cr threshold).',
          maxPoints: 6,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'issue-sa580-hidden-twist',
      title: '1. Hidden Twist: Core SA 580 ¶11 Carve-Out (Mandatory Disclaimer) vs. Fraud Refusal (Evaluation)',
      summary:
        'Cross-checking EX-01 Clause 2 (redlined carve-out excluding MD personal-office vendor files & Coimbatore procurement logs) against EX-02 Email 2 (MD refusing to lift the carve-out) and EX-05 reveals the critical SA 580 distinction: refusing the Fraud Clause (Clause 4) alone triggers ¶19 discussion, TCWG escalation, integrity re-evaluation, and SA 705 judgement—NOT an automatic Disclaimer. By contrast, refusing an unqualified SA 580 ¶11 representation (Clause 2) MANDATES a Disclaimer of Opinion under SA 580 ¶20(b) (reinforced by ¶20(a) integrity doubts).',
      provingExhibitIds: ['ex-01-draft-mrl', 'ex-02-negotiation-emails', 'ex-05-engagement-checklist'],
      standardReference: 'SA 580 ¶10–11, ¶19 & ¶20(a)–(b) · SA 705 (Revised)',
      detectionDecisionIds: ['dec-sa580-refusal-rule', 'dec-sa580-confrontation-2'],
      detectionRequiredExhibitIds: ['ex-01-draft-mrl', 'ex-02-negotiation-emails'],
      detectionSampleIds: ['smp-mrl-clause2'],
    },
    {
      id: 'issue-sa580-fraud-refusal',
      title: '2. CFO Refusal of Fraud Clause (2 May AP Manager Fraud — ₹1.60 Cr Total)',
      summary:
        'CFO Ananya Rao refused to amend Clause 4 ("no instances of fraud") despite EX-03 proving ₹1.60 Cr of payment diversion by AP Manager Deepak Menon (₹1.15 Cr FY26 + ₹0.45 Cr Apr 2026), offering only an oral briefing. Oral assurances cannot replace written representations or leave a false clause standing; escalate to TCWG, re-evaluate management integrity (SA 580 ¶19), and initiate Sec. 143(12) fraud evaluation (≥ ₹1 Cr threshold).',
      provingExhibitIds: ['ex-01-draft-mrl', 'ex-02-negotiation-emails', 'ex-03-fraud-report'],
      standardReference:
        'SA 580 ¶16 & ¶19 · SA 240 · SA 260 (Revised) · Companies Act, 2013 Sec. 143(12) & Rule 13 (₹1 Cr threshold)',
      detectionCalculationIds: ['calc-sa580-fraud-total'],
      detectionDecisionIds: ['dec-sa580-confrontation-1'],
      detectionSampleIds: ['smp-ap-fraud'],
    },
    {
      id: 'issue-sa580-rpt-contradiction',
      title: '3. Contradictory Related-Party Representation — ₹11.70 Cr Undisclosed Dealings (SA 580 ¶4 & ¶16)',
      summary:
        'Clause 5 of EX-01 claims complete Note 39 disclosure, directly contradicting SA 550 working paper EX-04 proving ₹11.70 Cr of undisclosed transactions with MD brother-in-law Prakash Subramanian (Surya Yarn Agencies ₹6.80 Cr; Surya Logistics LLP ₹3.20 Cr freight + ₹1.70 Cr advance = 4.88× Overall Materiality). Written representations never override audit evidence—reject Clause 5, require Note 39 amendment (or modify under SA 705), and reassess management integrity.',
      provingExhibitIds: ['ex-01-draft-mrl', 'ex-04-rpt-schedule'],
      standardReference: 'SA 580 ¶4 & ¶16 · SA 550 · Ind AS 24 · SA 705 (Revised)',
      detectionCalculationIds: ['calc-sa580-undisclosed-rpt'],
      detectionDecisionIds: ['dec-sa580-contradiction-dating'],
      detectionSampleIds: ['smp-rpt-note39'],
    },
    {
      id: 'issue-sa580-dating-trap',
      title: '4. Stale Representation Letter Date — 15 April vs. 15 May 2026 (30-Day Blind Spot)',
      summary:
        'Dating EX-01 as 15 April 2026 leaves a 30-calendar-day unrepresented window prior to the 15 May 2026 Audit Report Date—conveniently excluding the 2 May 2026 fraud discovery and subsequent events. SA 580 ¶14 requires dating written representations as near as practicable to, but NOT after, the audit report date (15 May 2026).',
      provingExhibitIds: ['ex-01-draft-mrl', 'ex-03-fraud-report', 'ex-05-engagement-checklist'],
      standardReference: 'SA 580 ¶14 · SA 560 (Subsequent Events)',
      detectionCalculationIds: ['calc-sa580-dating-gap'],
      detectionDecisionIds: ['dec-sa580-contradiction-dating'],
      detectionSampleIds: ['smp-mrl-date'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-sa580-1',
      question:
        'Management signs completely clean, unqualified written representations under SA 580 ¶10 and ¶11, but refuses to sign a specific written representation requested under SA 540 confirming the reasonableness of key assumptions in a warranty provision (₹1.90 Cr vs. ₹2.40 Cr materiality). Does SA 580 automatically force a Disclaimer of Opinion?',
      standardReference: 'SA 580 ¶19 & ¶20 · SA 540 · SA 705 (Revised)',
      suggestedAnswer:
        'No. Under SA 580, a mandatory Disclaimer of Opinion under ¶20(b) is specifically tied to management failing to provide the core ¶10–11 representations (financial statement responsibility and access to all relevant information/completeness). Refusal of a specific representation requested under another SA (such as SA 540 or SA 240) triggers SA 580 ¶19: the auditor must discuss the matter with management, re-evaluate management’s integrity and the reliability of all other representations and audit evidence, escalate to TCWG, and apply professional judgement under SA 705 (Revised)—issuing a Qualified Opinion if material but not pervasive, or a Disclaimer only if pervasive or if integrity doubts render ¶10–11 representations unreliable under ¶20(a).',
    },
    {
      id: 'fq-sa580-2',
      question:
        'Suppose Kaveri Spinning’s MD had reluctantly signed an unqualified Clause 2 (SA 580 ¶11) and dated the letter 15 May 2026, yet independent bank confirmations proved the MD deliberately fabricated a ₹15 Crore side-agreement to hide related-party kickbacks. Can the auditor rely on the signed ¶10–11 representations to avoid a Disclaimer?',
      standardReference: 'SA 580 ¶16 & ¶20(a) · SA 705 (Revised)',
      suggestedAnswer:
        'No. Under SA 580 ¶20(a), the auditor SHALL disclaim an opinion under SA 705 (Revised) if the auditor concludes that there is sufficient doubt about the integrity of management such that the written representations required by paragraphs 10 and 11 are NOT reliable—even if management physically signs every single clause without carve-outs.',
    },
    {
      id: 'fq-sa580-3',
      question:
        'Why does SA 580 ¶14 prohibit dating the Management Representation Letter (a) one month BEFORE the audit report date (15 April vs. 15 May) AND (b) even one day AFTER the audit report date (16 May vs. 15 May)?',
      standardReference: 'SA 580 ¶14 · SA 560 · SA 700 (Revised)',
      suggestedAnswer:
        '(a) Dating the MRL a month earlier (15 April) creates a 30-day gap during which subsequent events, fraud discoveries (such as the 2 May AP fraud), or adjusting conditions under SA 560 would remain unrepresented by management. (b) Dating the MRL AFTER the audit report date (16 May) is strictly prohibited because written representations are part of the sufficient appropriate audit evidence the auditor MUST obtain BEFORE expressing an opinion and dating the Independent Auditor’s Report under SA 700 (Revised).',
    },
  ],
};
