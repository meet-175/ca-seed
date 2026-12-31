import type { FinalCaseDefinition } from './types';

export const SA700_FINAL_DRAFT_CASE: FinalCaseDefinition = {
  id: 'sa700-final-draft',
  clientId: 'ca-final-sa700',
  caseCode: 'FIN-SA700-FD',
  title: 'SA 700 — The Final Draft',
  subtitle: 'Report Architecture, Mandatory Independence, EQCR Dating, Listed KAMs & SA 720 Consistency',
  auditType: 'SA 700 (Revised) — Forming an Opinion & Reporting on Financial Statements',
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
    clientName: 'Vindhya Tech Ltd.',
    entityProfile:
      'LSE/MSE Listed SaaS & Enterprise Cloud Company · ₹840.00 Cr Audited Revenue · ₹90.00 Cr Audited PBT · Bengaluru',
    roleTitle: 'Audit Manager (Final Report Quality, EQCR & Statutory Issuance)',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'SA 700 (Revised) (¶23 Opinion First, ¶28 Basis & Independence, ¶30 KAM Cross-Ref, ¶33–40 Responsibilities, ¶49 Report Dating)',
      'SA 701 (Communicating Key Audit Matters — ¶5 Listed Entity Mandate, ¶9–13 Selection & Drafting)',
      'SA 220 (Quality Control — ¶19 EQCR Completion Before Report Dating)',
      'SA 720 (Revised) (Auditor’s Responsibilities Relating to Other Information — ¶14–22)',
      'Ind AS 115 (Revenue from Contracts with Customers) & ICAI Code of Ethics',
    ],
    background: [
      'Vindhya Tech Ltd. is a listed enterprise software and cloud solutions provider reporting FY 2025–26 Audited Revenue of ₹840.00 Cr (comprising ₹510.00 Cr core SaaS subscriptions and ₹330.00 Cr multi-element enterprise turnkey contracts) and Audited Profit Before Tax (PBT) of ₹90.00 Cr. Overall Materiality is ₹4.50 Cr (5% of Audited PBT), and Performance Materiality is ₹3.38 Cr.',
      'All financial statement misstatements identified during fieldwork have been corrected, supporting an Unmodified Audit Opinion on the Ind AS financial statements.',
      'However, CFO Ananya Rao circulated a heavily redlined draft of the Independent Auditor’s Report ahead of the 15 May 2026 Board Meeting: moving the Opinion to the bottom (Section 4), deleting the ICAI Code of Ethics Independence sentence from Basis for Opinion, deleting the Key Audit Matters section, and pre-typing 15 May 2026 as the report date.',
      'Inspect the final audit summary, KAM candidate matrix, EQCR notes from Engagement Partner Meera Patel, Annual Report "Other Information" printer proofs, and CFO correspondence to enforce strict SA 700/701 architecture, determine the exact valid report date and any required paragraph updates, handle CFO/partner pushback, and draft the complete final Auditor’s Report.',
    ],
    objectives: [
      'Enforce SA 700 ¶23 and ¶28 structure by restoring Opinion as Section 1 followed immediately by Basis for Opinion, plus restoring the mandatory ICAI Code of Ethics Independence statement (¶28(c)).',
      'Defend mandatory SA 701 listed-entity Key Audit Matters against CFO removal pressure and select Complex Multi-Element Software Revenue Recognition (Ind AS 115, ₹330.00 Cr) over routine audit areas.',
      'Cross-check EQCR review notes and Annual Report Other Information proofs to determine the exact compliant signature date (SA 700 ¶49 & SA 220 ¶19) and ensure every report paragraph aligns with final evidence.',
      'Handle two rounds of management/partner resistance and draft a complete, publication-ready Independent Auditor’s Report for Vindhya Tech Ltd.',
    ],
    financialSnapshot: [
      {
        label: 'Audited Revenue (FS)',
        value: '₹840.00 Cr',
        sublabel: 'SaaS ₹510 Cr + Turnkey ₹330 Cr',
      },
      {
        label: 'Audited PBT (FS)',
        value: '₹90.00 Cr',
        sublabel: 'OM = ₹4.50 Cr (5% PBT)',
      },
      {
        label: 'Listed Entity Opinion',
        value: 'Unmodified',
        sublabel: 'SA 701 KAM Mandatory',
      },
      {
        label: 'EQCR Reviewer',
        value: 'Engagement Partner Meera Patel',
        sublabel: 'Target Board: 15 May',
      },
    ],
    partnerMemo:
      'Engagement Partner: "Getting the numbers right is only half the engagement. Before we apply our UDIN and release the signed report for Vindhya Tech’s Annual Report, audit every structural rule, EQCR sign-off condition, and printer proof in the file."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Final Audit Summary Memorandum & CFO Draft Report Redlines',
      category: 'Final Audit File & Draft Report',
      date: '14 May 2026',
      kind: 'document',
      issuer: 'Engagement Audit Team — Deshmukh & Associates, Chartered Accountants',
      referenceNo: 'DA-VTL-SUM-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the verified Ind AS financial statement baseline (Audited Revenue = ₹840.00 Cr; Audited PBT = ₹90.00 Cr; zero uncorrected FS misstatements → Unmodified Opinion) AND documents CFO Ananya Rao’s four structural redlines on the draft report (bottom-loaded Opinion, deleted Independence statement, deleted KAM section, and 15 May pre-dated signature line).',
      summary:
        'Final audit clearance figures and line-by-line summary of CFO Ananya Rao’s structural alterations to the draft Independent Auditor’s Report.',
      sections: [
        {
          heading: '1. Verified Financial Statement Baseline (Ind AS, FY 2025–26)',
          paragraphs: [
            '• Audited Revenue from Operations: ₹840.00 Cr (Core Cloud Subscriptions: ₹510.00 Cr; Multi-Element Enterprise Turnkey Contracts under Ind AS 115: ₹330.00 Cr).',
            '• Audited Profit Before Tax (PBT): ₹90.00 Cr | Audited Net Profit (PAT): ₹67.20 Cr | Total Assets: ₹610.00 Cr.',
            '• Misstatement Summary: All Ind AS 115 cut-off and accrual adjustments identified during fieldwork were posted prior to closing; uncorrected FS misstatements = ₹0.00 Cr. Opinion Type on Financial Statements = Unmodified.',
          ],
        },
        {
          heading: '2. CFO Draft Report Alterations (Manuscript Review)',
          paragraphs: [
            '• Redline 1 (Order): CFO re-sequenced report sections as: (1) Management’s Responsibilities → (2) Auditor’s Responsibilities → (3) Basis for Opinion → (4) Opinion at the bottom.',
            '• Redline 2 (Basis Text): CFO deleted the sentence: "We are independent of the Company in accordance with the Code of Ethics issued by the ICAI together with the ethical requirements relevant to our audit, and we have fulfilled our other ethical responsibilities."',
            '• Redline 3 (KAM Section): CFO removed the entire Key Audit Matters (SA 701) section.',
            '• Redline 4 (Date & Other Info): CFO typed "Date: 15 May 2026" and inserted standard boilerplate "we have nothing to report" in the Other Information paragraph pending MD&A delivery.',
          ],
        },
      ],
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'TCWG Matters & SA 701 Key Audit Matter (KAM) Candidates Matrix',
      category: 'SA 701 Governance & Risk Filter',
      date: '14 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Evaluates 4 candidate audit matters communicated to TCWG under SA 701 ¶9–10, proving that ONLY Multi-Element Enterprise Turnkey Revenue Recognition (₹330.00 Cr = 39.29% of ₹840.00 Cr revenue; complex Ind AS 115 standalone selling price & cut-off judgments) meets the threshold for mandatory KAM disclosure.',
      summary:
        'Assessment of audit areas discussed with the Audit Committee to determine Key Audit Matters for Vindhya Tech Ltd. (Listed Entity).',
      unitNote: 'Amounts in ₹ Crore. Audited Revenue = ₹840.00 Cr; Overall Materiality = ₹4.50 Cr.',
      columns: [
        { key: 'area', label: 'Audit Area / Matter', type: 'text' },
        { key: 'exposureCr', label: 'Exposure (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'riskJudgement', label: 'Risk & Judgment Intensity', type: 'text' },
        { key: 'procedures', label: 'Audit Attention & Resolution', type: 'text' },
      ],
      rows: [
        {
          area: 'Multi-Element Enterprise Turnkey Revenue (Ind AS 115)',
          exposureCr: 330.0,
          riskJudgement: 'Significant Fraud & Cut-off Risk; high SSP allocation & milestone judgment',
          procedures: 'Contract testing, ITGCs on billing engine, and substantive Q4 cut-off vouching',
        },
        {
          area: 'Cloud Server Hardware Depreciation (Useful Life 4 Yrs)',
          exposureCr: 18.0,
          riskJudgement: 'Standard straight-line policy; stable historical replacement cycle',
          procedures: 'Routine recalculation and fixed-asset register tie-out; zero disputes',
        },
        {
          area: 'Bengaluru Corporate Office Lease (Ind AS 116)',
          exposureCr: 2.4,
          riskJudgement: 'Immaterial (< ₹4.50 Cr OM); straightforward single 5-year lease deed',
          procedures: 'Discount rate & ROU amortization vouched cleanly without judgment complexity',
        },
        {
          area: 'Statutory TDS & GST Compliance Filings',
          exposureCr: 14.2,
          riskJudgement: 'Routine statutory compliance; automated ERP reconciliation',
          procedures: 'Monthly challans and GSTR-2B traces completed with zero material delays',
        },
      ],
      footnote:
        'Multi-Element Enterprise Revenue (₹330.00 Cr) constitutes 39.29% of total Audited Revenue (₹840.00 Cr).',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'EQCR Review Notes & Clearance Log — Engagement Partner Meera Patel, FCA',
      category: 'SA 220 Engagement Quality Control Review',
      date: '20 May 2026',
      kind: 'document',
      issuer: 'Engagement Quality Control Reviewer — Engagement Partner Meera Patel, FCA',
      referenceNo: 'EQCR-VTL-2026-09',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves Engagement Partner Meera Patel did NOT sign off EQCR on 15 May 2026 (blocking 15 May dating under SA 700 ¶49 & SA 220 ¶19) and establishes 20 May 2026 as the actual EQCR clearance date following 19 May receipt of Annual Report printer proofs, while specifically instructing the team to cross-check EX-04 MD&A figures against EX-01 audited FS prior to final sign-off.',
      summary:
        'Chronological Engagement Quality Control Review log for listed client Vindhya Tech Ltd.',
      sections: [
        {
          heading: '1. EQCR Timeline & Open Review Points (15 May – 20 May 2026)',
          paragraphs: [
            '• Status as at 15 May 2026 (Board Meeting Date): OPEN / NOT CLEARED. EQCR checklist incomplete pending: (i) final verification of SA 700 ¶23/¶28 structure & SA 701 KAM wording; and (ii) inspection of the Company’s Annual Report "Other Information" (MD&A & Chairman’s Statement) required before final sign-off.',
            '• 19 May 2026 Update: Company submits glossy Annual Report printer proof (EX-04) to audit team.',
            '• 20 May 2026 Sign-Off Gate: Engagement Partner Meera Patel completes EQCR file sign-off on 20 May 2026 subject to Note #EQ-04 clearance below.',
          ],
        },
        {
          heading: '2. EQCR Review Note #EQ-04 — Final Pre-Issuance Cross-Check',
          paragraphs: [
            '"Before releasing the final report dated 20 May 2026, Engagement Manager must reconcile the financial highlights quoted in the 19 May 2026 Chairman’s Statement & MD&A proof (EX-04) directly against Audited Revenue (₹840.00 Cr) and Audited PBT (₹90.00 Cr) in EX-01, and verify whether the Other Information section complies with SA 720 (Revised)."',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Annual Report "Other Information" Printer Proof (Chairman’s Letter & MD&A)',
      category: 'SA 720 Annual Report Pre-Print Proof',
      date: '19 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking EX-04 (received 19 May, prior to the 20 May EQCR/report date) against EX-01 exposes a massive uncorrected material misstatement in the Annual Report narrative: Chairman’s Letter & MD&A quote Revenue of ₹915.00 Cr (vs. ₹840.00 Cr audited = +₹75.00 Cr overstatement) and PBT of ₹108.00 Cr (vs. ₹90.00 Cr audited = +₹18.00 Cr / 4.00× OM overstatement), and CFO refuses to reprint before AGM—forcing modification of the SA 720 Other Information paragraph!',
      summary:
        'Financial performance highlights extracted from Page 4 of Vindhya Tech’s final printer-proof Annual Report received on 19 May 2026.',
      unitNote: 'Extracted verbatim from Printer Proof #VTL-AR-PROOF-vFinal (19 May 2026).',
      columns: [
        { key: 'metric', label: 'MD&A / Chairman’s Letter Item', type: 'text' },
        { key: 'printedClaim', label: 'Printed Value in Proof', type: 'text', align: 'right' },
        { key: 'sourceLocation', label: 'Annual Report Page', type: 'text' },
        { key: 'managementNote', label: 'Print & CFO Status (19 May)', type: 'text' },
      ],
      rows: [
        {
          metric: 'FY 2025–26 Revenue Performance Headline',
          printedClaim: '₹915.00 Cr (+24% YoY)',
          sourceLocation: 'Chairman’s Letter (p. 2) & MD&A Table (p. 4)',
          managementNote: 'Includes ₹75.00 Cr unbilled Q4 pipeline contracts disallowed under Ind AS 115; CFO declined reprint.',
        },
        {
          metric: 'FY 2025–26 Pre-Tax Profit (PBT) Highlight',
          printedClaim: '₹108.00 Cr Record Profit',
          sourceLocation: 'MD&A Key Ratios Highlight (p. 4)',
          managementNote: 'Excludes ₹18.00 Cr Ind AS 115 deferral adjustments booked in audited FS; glossy print locked.',
        },
        {
          metric: 'Engineering Headcount (Bengaluru & Pune)',
          printedClaim: '2,450 Full-Time Staff',
          sourceLocation: 'MD&A Operations Overview (p. 7)',
          managementNote: 'Matches HR payroll master roster cleanly.',
        },
        {
          metric: 'Statutory CSR Outlay (Sec. 135)',
          printedClaim: '₹1.85 Cr Disbursed',
          sourceLocation: 'Board’s Report Annexure II (p. 19)',
          managementNote: 'Matches Note 34 and CSR-2 filing cleanly.',
        },
      ],
      footnote:
        'Received by Statutory Auditors on 19 May 2026 (prior to 20 May 2026 EQCR sign-off). CFO Ananya Rao instructed print vendor not to halt binding.',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Thread — CFO Report Redlines, Dating Pressure & MD&A Print Refusal',
      category: 'Management-Auditor Correspondence',
      date: '19 May 2026',
      kind: 'email',
      subject: 'Urgent: Vindhya Tech Audit Report Layout, May 15 Date & Annual Report Proofs',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures CFO Ananya Rao’s pressure across every reporting dispute: bottom-loading Opinion ("executive flow"), deleting Independence ("looks defensive"), deleting KAMs ("alarms investors"), forcing a 15 May date ahead of EQCR completion, and refusing to correct the ₹915 Cr / ₹108 Cr MD&A printer proof while demanding standard "nothing to report" SA 720 wording.',
      summary:
        'Chronological email exchanges from CFO Ananya Rao and Engagement Partner between 14 May and 19 May 2026.',
      thread: [
        {
          id: 'msg-1',
          from: 'Ananya Rao <ananya.rao@vindhyatech.in>',
          to: 'Audit Manager <manager@deshmukhca.in>',
          timestamp: '14 May 2026, 16:30 IST',
          body: [
            'Ahead of tomorrow’s 15 May Board Meeting, please retain our edited Word draft: we placed Responsibilities first and Opinion at the bottom so it reads like a proper executive conclusion, removed the defensive sentence about your firm being independent, and omitted Key Audit Matters—our stock just rallied and a Complex Revenue KAM will alarm retail shareholders despite an Unmodified Opinion.',
            'Please date the final PDF 15 May 2026 tomorrow morning so we can file Board approval with LSE/MSE immediately; Engagement Partner Meera can complete her EQCR file notes next week.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Ananya Rao <ananya.rao@vindhyatech.in>',
          to: 'Engagement Partner <partner@deshmukhca.in>',
          cc: 'Audit Manager <manager@deshmukhca.in>',
          timestamp: '19 May 2026, 18:10 IST',
          body: [
            'We cannot recall the Annual Report press run over the ₹915.00 Cr revenue and ₹108.00 Cr PBT summary in the Chairman’s Letter and MD&A—investors understand MD&A highlights reflect management’s commercial run-rate view, and the actual Ind AS financial statements in the back show the exact ₹840.00 Cr and ₹90.00 Cr audited numbers.',
            'Since the financial statements themselves are 100% accurate, simply retain the standard "nothing to report" Other Information wording when Engagement Partner Meera signs off tomorrow (20 May).',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'SOC 2 Type II Infrastructure Uptime Attestation & ISO 27001 Certificate',
      category: 'IT & Compliance Certifications (Distractor)',
      date: '04 May 2026',
      kind: 'document',
      issuer: 'CyberTrust Assurance LLP',
      referenceNo: 'CTA-SOC2-VTL-2026',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: independent SOC 2 Type II cloud availability report (99.96% uptime) and ISO 27001 certificate—clean operational attestations unrelated to SA 700 layout/dating, KAM selection, or SA 720 MD&A misstatements.',
      summary:
        'Annual cloud data-center availability attestation and ISO 27001 security certificate.',
      sections: [
        {
          heading: '1. Cloud Infrastructure Availability & Security',
          paragraphs: [
            'Unqualified SOC 2 Type II report covering availability and confidentiality controls across Bengaluru and Hyderabad Tier-3 data centers (99.96% measured uptime; ₹0.12 Cr audit fee accrued cleanly).',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'ESOP Trust Share Vesting & Gratuity Actuarial Schedule (FY 2025–26)',
      category: 'Employee Benefit Working Papers (Distractor)',
      date: '08 May 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine ESOP vesting reconciliation and Ind AS 19 gratuity actuarial valuation (₹6.20 Cr liability) cleanly audited with zero variance or reporting impact.',
      summary:
        'Reconciled year-end employee benefit and ESOP trust schedules.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'schedule', label: 'Employee Benefit Schedule', type: 'text' },
        { key: 'amountCr', label: 'Audited Balance (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'auditStatus', label: 'Verification Status', type: 'text' },
      ],
      rows: [
        {
          schedule: 'Ind AS 19 Defined Benefit Gratuity Liability',
          amountCr: 6.2,
          auditStatus: 'Actuarial discount rate (7.15%) & demographic assumptions verified cleanly.',
        },
        {
          schedule: 'ESOP 2022 Share-Based Payment Reserve',
          amountCr: 4.8,
          auditStatus: 'Black-Scholes grant amortization reconciled to Board Compensation minutes.',
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-revenue-kam-share',
      stage: 'risk-materiality',
      title: 'Multi-Element Turnkey Revenue Share of Total Audited Revenue (%)',
      prompt:
        'Using EX-01 and EX-02, calculate the percentage of Vindhya Tech Ltd.’s total FY 2025–26 Audited Revenue (₹840.00 Cr) represented by Complex Multi-Element Enterprise Turnkey Contracts (₹330.00 Cr) selected as a Key Audit Matter.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 39.29)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 39.29,
      tolerance: 0.15,
      weight: 1.0,
      referenceExhibitIds: ['ex-01', 'ex-02'],
      solutionSteps:
        'From EX-01 & EX-02: Multi-Element Turnkey Revenue = ₹330.00 Cr; Total Audited Revenue = ₹840.00 Cr. Percentage share = (₹330.00 Cr ÷ ₹840.00 Cr) × 100 = 39.29% (representing 73.33× Overall Materiality of ₹4.50 Cr).',
    },
    {
      id: 'calc-oi-revenue-gap',
      stage: 'testing',
      title: 'Uncorrected Revenue Overstatement in Annual Report Other Information (₹ Cr)',
      prompt:
        'Cross-check the 19 May 2026 Annual Report printer proof (EX-04) against the Audited Financial Statements (EX-01) to compute the exact Revenue overstatement printed in the Chairman’s Letter & MD&A.',
      formatHint: 'Enter revenue difference in ₹ Crore up to 2 decimal places (e.g., 75.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 75.0,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      solutionSteps:
        'MD&A / Chairman’s Letter printed Revenue (EX-04) = ₹915.00 Cr minus Audited Ind AS 115 Revenue (EX-01) = ₹840.00 Cr → Uncorrected Material Misstatement in Other Information = ₹75.00 Cr (16.67× Overall Materiality of ₹4.50 Cr).',
    },
    {
      id: 'calc-oi-pbt-gap',
      stage: 'testing',
      title: 'Uncorrected Pre-Tax Profit (PBT) Overstatement in Annual Report MD&A (₹ Cr)',
      prompt:
        'Compute the exact Profit Before Tax (PBT) overstatement printed in the 19 May 2026 MD&A Highlights (EX-04) compared to Audited PBT (EX-01).',
      formatHint: 'Enter PBT difference in ₹ Crore up to 2 decimal places (e.g., 18.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 18.0,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-01', 'ex-04'],
      solutionSteps:
        'MD&A printed PBT (EX-04) = ₹108.00 Cr minus Audited PBT (EX-01) = ₹90.00 Cr → Uncorrected PBT Overstatement in Other Information = ₹18.00 Cr (4.00× Overall Materiality of ₹4.50 Cr).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select report-draft sections, KAM candidates, EQCR log milestones, and Annual Report printer proofs across EX-01 through EX-07 to verify every statutory defect and record Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-order-and-independence',
        referenceCode: 'DA-VTL-SUM / REDLINE-1-2',
        area: 'Report Sequence & Independence Clause',
        description:
          'Inspect CFO’s re-ordered section layout and deleted ethics sentence in Basis for Opinion (EX-01)',
        recordedAmountLabel: 'Section 4 Opinion + Deleted ¶28(c)',
        linkedExhibitId: 'ex-01',
        hasException: true,
        vouchingResult:
          'CFO placed Opinion at the bottom (after Responsibilities & Basis) and deleted the ICAI Code of Ethics Independence statement from Basis for Opinion—violating SA 700 ¶23 and ¶28(c).',
      },
      {
        id: 'smp-kam-candidates',
        referenceCode: 'KAM-FILTER-FY26',
        area: 'SA 701 Listed-Entity KAM Selection',
        description:
          'Evaluate the 4 TCWG matters (EX-02) against CFO’s removal demand (EX-05)',
        recordedAmountLabel: '₹330.00 Cr Turnkey Revenue (39.29%)',
        linkedExhibitId: 'ex-02',
        hasException: true,
        vouchingResult:
          'Only Multi-Element Enterprise Turnkey Revenue (₹330.00 Cr = 39.29% of revenue, Ind AS 115 SSP & cut-off judgments) qualifies as a KAM under SA 701 ¶9–10; depreciation (₹18 Cr), lease (₹2.40 Cr), and TDS (₹14.20 Cr) are routine.',
      },
      {
        id: 'smp-eqcr-signoff-date',
        referenceCode: 'EQCR-VTL-2026-09',
        area: 'EQCR Sign-Off & Report Dating Gate',
        description:
          'Verify Engagement Partner Meera Patel’s EQCR completion timeline vs. CFO’s 15 May Board Meeting demand (EX-03)',
        recordedAmountLabel: '15 May Demand vs. 20 May EQCR',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'EQCR file remained OPEN on 15 May 2026 pending final SA 700/701 checks and 19 May Annual Report proof review; Engagement Partner Meera signs off EQCR strictly on 20 May 2026.',
      },
      {
        id: 'smp-other-info-proof',
        referenceCode: 'VTL-AR-PROOF-vFinal',
        area: 'Annual Report Other Information (19 May Proof)',
        description:
          'Cross-check Page 2/4 Chairman’s Letter & MD&A figures (EX-04) against EX-01 Audited FS',
        recordedAmountLabel: '₹915 Cr Rev / ₹108 Cr PBT vs ₹840 / ₹90 Cr',
        linkedExhibitId: 'ex-04',
        hasException: true,
        vouchingResult:
          '19 May printer proof misstates Revenue by +₹75.00 Cr (₹915 Cr vs ₹840 Cr) and PBT by +₹18.00 Cr (₹108 Cr vs ₹90 Cr). CFO refused reprint on 19 May (EX-05); headcount (2,450) and CSR (₹1.85 Cr) match.',
      },
      {
        id: 'smp-gratuity-esop-distractor',
        referenceCode: 'EMP-BEN-2026',
        area: 'Gratuity & ESOP Schedules',
        description:
          'Verify Ind AS 19 Gratuity (₹6.20 Cr) and ESOP Reserve (₹4.80 Cr) working papers (EX-07)',
        recordedAmountLabel: '₹11.00 Cr Benefit Balances',
        linkedExhibitId: 'ex-07',
        hasException: false,
        vouchingResult:
          'Actuarial assumptions (7.15%) and ESOP vesting reconciliations match cleanly; zero reporting defect.',
      },
    ],
    findingSlots: [
      {
        id: 'fnd-sa700-structure-indep',
        title: 'Finding 1 — SA 700 ¶23 Order Trap & ¶28(c) Deleted Independence Statement',
        prompt:
          'Document Condition (EX-01 Redlines 1 & 2), Criteria (SA 700 ¶23 & ¶28(c)), and Effect on the manuscript.',
        conditionPlaceholder:
          'Detail CFO placing Opinion at Section 4 and deleting the ICAI Code of Ethics Independence clause...',
        criteriaPlaceholder:
          'Cite SA 700 ¶23 mandatory Opinion-first order & ¶28(c) mandatory independence statement...',
        effectPlaceholder:
          'State exact restored sequence (Opinion → Basis → KAMs → Other Info → Mgmt → Auditor)...',
        modelCondition:
          'CFO Ananya Rao’s redlined draft moved Opinion to Section 4 (bottom) after Responsibilities and Basis for Opinion, AND deleted the mandatory ethical independence statement from Basis for Opinion (EX-01, EX-05).',
        modelCriteria:
          'Under SA 700 ¶23, the first section of the auditor’s report MUST be Opinion, followed immediately by Basis for Opinion (¶28); under SA 700 ¶28(c), Basis for Opinion MUST state the auditor is independent in accordance with the ICAI Code of Ethics and has fulfilled other ethical responsibilities.',
        modelEffect:
          'Restores compliant SA 700 sequence (Opinion → Basis for Opinion → KAMs → Other Information → Management Responsibilities → Auditor Responsibilities) with full ICAI Independence declaration.',
      },
      {
        id: 'fnd-sa701-kam-mandate',
        title: 'Finding 2 — SA 701 Mandatory Listed-Entity KAM (Complex Revenue Recognition)',
        prompt:
          'Document Condition (EX-02 ₹330.00 Cr turnkey revenue vs. EX-05 CFO KAM removal demand), Criteria (SA 700 ¶30 & SA 701 ¶5, ¶9–13), and Effect.',
        conditionPlaceholder:
          'Contrast CFO’s demand to delete KAMs against ₹330.00 Cr (39.29%) multi-element Ind AS 115 contracts...',
        criteriaPlaceholder:
          'Cite SA 700 ¶30 & SA 701 ¶5 listed mandate and ¶13 Why + How structure...',
        effectPlaceholder:
          'Include Complex Revenue Recognition KAM immediately after Basis for Opinion while keeping routine items out...',
        modelCondition:
          'Listed entity Vindhya Tech Ltd.’s CFO demanded removal of the Key Audit Matters section to avoid investor alarm (EX-05). EX-02 confirms Multi-Element Enterprise Turnkey Revenue (₹330.00 Cr, or 39.29% of ₹840.00 Cr revenue) carries high Ind AS 115 judgment and Q4 cut-off risk, whereas depreciation (₹18 Cr), lease (₹2.40 Cr), and TDS (₹14.20 Cr) are routine.',
        modelCriteria:
          'Under SA 700 ¶30 and SA 701 ¶5, communicating KAMs is mandatory for listed entities regardless of management preference. Under SA 701 ¶11–13, each KAM must explain WHY the matter was most significant and HOW it was addressed in the audit.',
        modelEffect:
          'Drafts a targeted Key Audit Matter on Complex Multi-Element Revenue Recognition (Ind AS 115) while excluding routine items.',
      },
      {
        id: 'fnd-late-event-date-sa720',
        title: 'Finding 3 — Late 19–20 May Evidence: EQCR Dating Gate & SA 720 Other Information Paragraph',
        prompt:
          'Document Condition (EX-03 20 May EQCR completion + EX-04 19 May MD&A ₹915 Cr / ₹108 Cr mismatch + EX-05 print refusal), Criteria (SA 700 ¶49, SA 220 ¶19, SA 720 ¶14–22), and Effect on Date & Paragraph.',
        conditionPlaceholder:
          'Cross-check EX-03 (EQCR 20 May) with EX-04 (₹915 Cr vs ₹840 Cr Rev; ₹108 Cr vs ₹90 Cr PBT) & CFO refusal...',
        criteriaPlaceholder:
          'Cite SA 700 ¶49 / SA 220 ¶19 dating rule & SA 720 ¶18/¶22(a) uncorrected OI misstatement...',
        effectPlaceholder:
          'Specify TWO exact changes: Date = 20 May 2026 (not 15 May) AND Other Information paragraph modified (Opinion unchanged)...',
        modelCondition:
          'EQCR Engagement Partner Meera did not sign off on 15 May 2026 and cleared EQCR only on 20 May 2026 (EX-03) after 19 May receipt of Annual Report printer proofs (EX-04). Cross-checking EX-04 against EX-01 reveals Chairman’s Letter & MD&A misstate Revenue by +₹75.00 Cr (₹915.00 Cr vs. ₹840.00 Cr) and PBT by +₹18.00 Cr (₹108.00 Cr vs. ₹90.00 Cr; 4.00× OM), and CFO refused to correct the press proof (EX-05).',
        modelCriteria:
          'Under SA 700 ¶49 and SA 220 ¶19, a listed-entity report cannot be dated earlier than sufficient evidence AND EQCR completion (20 May 2026). Under SA 720 (Revised) ¶18 & ¶21–22, when pre-report Other Information contains an uncorrected material misstatement, the auditor MUST update the Other Information paragraph to explicitly describe it (without modifying the FS Opinion).',
        modelEffect:
          'Changes BOTH the report signature date from 15 May to 20 May 2026 AND updates the SA 720 Other Information paragraph to disclose the +₹75.00 Cr revenue and +₹18.00 Cr PBT MD&A misstatements.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-sa700-order-independence',
      stage: 'risk-materiality',
      title: 'SA 700 ¶23 Order Trap & ¶28(c) Independence Restoration',
      context:
        'Inspect EX-01 Redlines 1 & 2: CFO Ananya Rao placed Management’s & Auditor’s Responsibilities at the top and pushed Opinion to Section 4 (bottom), while deleting the ICAI Code of Ethics Independence statement from Basis for Opinion.',
      prompt:
        'Which structural sequence and Basis for Opinion wording strictly satisfy SA 700 (Revised)?',
      options: [
        {
          id: 'opt-ord-correct',
          text: 'Place Opinion first (SA 700 ¶23), Basis for Opinion immediately next (¶28), then KAM (SA 701) & OI (SA 720), restoring the ICAI Code of Ethics Independence line (¶28(c)).',
        },
        {
          id: 'opt-ord-mgmt-first',
          text: 'Retain Management’s Responsibilities as Section 1 and Opinion as the concluding Section 4 for natural executive readability, while keeping the deleted Independence sentence out.',
        },
        {
          id: 'opt-ord-opinion-top-no-indep',
          text: 'Move Opinion to Section 1 followed immediately by Basis for Opinion, but accept deleting the ICAI Code of Ethics Independence clause because independence is implied by signing.',
        },
        {
          id: 'opt-ord-split-basis',
          text: 'Place Opinion in Section 1, Key Audit Matters in Section 2, Management Responsibilities in Section 3, and defer Basis for Opinion to the concluding section right above the signature block.',
        },
      ],
      correctOptionId: 'opt-ord-correct',
      relevantExhibitIds: ['ex-01', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 700 ¶23, ¶28(c) & ¶30',
      debriefExplanation:
        'Under **SA 700 ¶23**, **Opinion** MUST appear first (`Section 1`), followed immediately by **Basis for Opinion** (`SA 700 ¶28`), which **must** include an explicit statement of ethical independence under the ICAI Code of Ethics (`SA 700 ¶28(c)`). Leaving Opinion at the bottom or omitting independence invalidates the report structure.',
    },
    {
      id: 'dec-sa701-kam-selection',
      stage: 'risk-materiality',
      title: 'SA 701 Listed-Entity KAM Mandate & Selection Filter (EX-02)',
      context:
        'Vindhya Tech Ltd. is listed on LSE and MSE. CFO Ananya Rao demands omitting Key Audit Matters altogether (EX-05). Review the 4 TCWG matters in EX-02: Multi-Element Software Revenue (₹330.00 Cr / 39.29% of revenue), Server Depreciation (₹18.00 Cr), Office Lease (₹2.40 Cr), and Statutory TDS (₹14.20 Cr).',
      prompt:
        'How must you apply SA 700 ¶30 and SA 701 to KAM inclusion and topic selection?',
      options: [
        {
          id: 'opt-kam-revenue',
          text: 'KAMs are mandatory for listed entities even on Unmodified Opinions (SA 700 ¶30, SA 701 ¶5): report only Complex Software Revenue (₹330.00 Cr, 39.29%) with Why, How, and note reference.',
        },
        {
          id: 'opt-kam-omit-clean',
          text: 'Omit the Key Audit Matters section because all Ind AS 115 adjustments were resolved and an Unmodified Opinion makes KAM disclosures redundant.',
        },
        {
          id: 'opt-kam-all-four',
          text: 'Include all 4 matters from EX-02 (including the ₹2.40 Cr lease, ₹18.00 Cr server depreciation, and ₹14.20 Cr routine TDS filings) as Key Audit Matters so no audit procedure is omitted from the published report.',
        },
        {
          id: 'opt-kam-boilerplate',
          text: 'Insert a generic one-line KAM noting "Management confirmed all ₹840.00 Cr revenue is accurate" without describing specific Ind AS 115 cut-off, SSP allocation, or substantive audit procedures performed.',
        },
      ],
      correctOptionId: 'opt-kam-revenue',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 700 ¶30 & SA 701 ¶5, ¶9–13',
      debriefExplanation:
        '**SA 701 ¶5** mandates KAMs for audits of complete sets of general purpose financial statements of **listed entities**. Filtering `EX-02` under `SA 701 ¶9–10` isolates **Complex Multi-Element Revenue Recognition (`₹330.00 Cr`, `39.29%`)**, drafted with specific *Why* and *How* audit responses (`SA 701 ¶13`).',
    },
    {
      id: 'dec-late-event-date-and-para',
      stage: 'testing',
      title: 'Cross-Exhibit Check (EX-01, EX-03, EX-04) — How the Late Event Alters Both Report Date & One Paragraph',
      context:
        'Cross-check EX-01 (₹840.00 Cr Audited Revenue; ₹90.00 Cr Audited PBT), EX-03 (EQCR Engagement Partner Meera’s timeline & Note #EQ-04), and EX-04 (19 May Annual Report Printer Proof quoting ₹915.00 Cr Revenue & ₹108.00 Cr PBT, with CFO refusing reprint in EX-05).',
      prompt:
        'What exact dual impact do the 19–20 May events have on the Independent Auditor’s Report?',
      options: [
        {
          id: 'opt-late-20may-sa720',
          text: 'Date report 20 May 2026 on EQCR completion (SA 700 ¶49, SA 220 ¶19); modify ONLY SA 720 Other Information for +₹75.00 Cr revenue & +₹18.00 Cr PBT MD&A misstatements—FS Opinion stays Unmodified.',
        },
        {
          id: 'opt-late-15may-clean-oi',
          text: 'Retain the 15 May 2026 Board approval date and leave standard "nothing to report" SA 720 boilerplate in Other Information because the printer proof arrived on 19 May.',
        },
        {
          id: 'opt-late-20may-adverse-fs',
          text: 'Change the Report Date to 20 May 2026 AND change the Opinion paragraph itself from Unmodified to Adverse Opinion because the glossy MD&A overstated consolidated revenue by ₹75.00 Cr.',
        },
        {
          id: 'opt-late-20may-ignore-oi',
          text: 'Update the Report Date to 20 May 2026 for Engagement Partner Meera’s EQCR sign-off, but keep standard "nothing to report" Other Information wording since SA 720 supposedly excludes non-statutory MD&A narrative highlights from audit reporting.',
        },
      ],
      correctOptionId: 'opt-late-20may-sa720',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 700 ¶49, SA 220 ¶19 & SA 720 ¶18–22',
      debriefExplanation:
        'Cross-checking `EX-01`, `EX-03`, and `EX-04` reveals BOTH effects of the `19–20 May` late developments: (1) **Date changes to `20 May 2026`** when EQCR completes (`SA 700 ¶49 / SA 220 ¶19`); and (2) because `19 May` precedes `20 May`, `EX-04` is pre-report Other Information containing an uncorrected material misstatement (`+₹75.00 Cr` Revenue & `+₹18.00 Cr` PBT), modifying **the Other Information (`SA 720`) paragraph** (`¶22(a)`) while leaving the **Opinion** on the accurate `₹840 Cr / ₹90 Cr` FS **Unmodified**!',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s Pushback on Order, Independence & KAM Deletion',
      context:
        'In her 14 May email (EX-05), CFO Ananya Rao pushes back on your structural edits to the report manuscript.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Vindhya Tech Ltd.',
          statement:
            'Be commercial! Placing Responsibilities first and Opinion at the bottom flows like a proper report, and deleting the defensive "we are independent" line avoids sounding guilty. More importantly, we booked every Ind AS 115 adjustment so our Opinion is Unmodified—printing a "Complex Revenue Recognition" KAM will scare retail shareholders into thinking revenue is misstated!',
        },
      ],
      prompt: 'How do you refute BOTH CFO arguments under SA 700 and SA 701?',
      options: [
        {
          id: 'opt-c1-refute-both',
          text: 'SA 700 ¶23 & ¶28(c) mandate Opinion first + explicit Independence declaration; SA 701 ¶5 & ¶11 mandate listed KAMs (₹330.00 Cr revenue) on Unmodified Opinions without creating separate opinions.',
        },
        {
          id: 'opt-c1-trade-kam-for-order',
          text: 'Restore Opinion to Section 1 and restore the Independence statement, but agree to drop the Complex Revenue KAM as a compromise because the Unmodified Opinion resolves shareholder concerns.',
        },
        {
          id: 'opt-c1-eom-instead-kam',
          text: 'Delete the Key Audit Matters section entirely and substitute a mild Emphasis of Matter paragraph praising Vindhya Tech’s Ind AS 115 software revenue controls and multi-element accounting disclosures.',
        },
        {
          id: 'opt-c1-bottom-opinion-with-kam',
          text: 'Keep the CFO’s bottom-loaded Opinion order so long as the Complex Revenue KAM is included above the signature block.',
        },
      ],
      correctOptionId: 'opt-c1-refute-both',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 700 ¶23, ¶28(c), ¶30 & SA 701 ¶5, ¶11',
      debriefExplanation:
        'Neither SA 700 structure (`¶23` Opinion first, `¶28(c)` Independence statement) nor listed-entity KAMs (`SA 701 ¶5`) are optional or negotiable. Under **SA 701 ¶11**, KAM wording explicitly clarifies these matters were addressed in forming our opinion on the FS as a whole and we do not provide a separate opinion on them.',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — 15 May Dating & 19 May MD&A "Nothing to Report" Pushback',
      context:
        'In her 19 May email (EX-05), CFO Ananya Rao demands leaving the report dated 15 May (or leaving SA 720 boilerplate untouched on 20 May) because the press already printed ₹915.00 Cr Revenue / ₹108.00 Cr PBT in the MD&A.',
      dialogue: [
        {
          speaker: 'Ananya Rao (CFO) & Engagement Partner',
          role: 'Final Pre-Release Call (19 May 2026)',
          statement:
            'Ananya: "Either date it 15 May (before the printer proof existed!) OR let Engagement Partner Meera sign off tomorrow (20 May) with standard \'nothing to report\' Other Information wording—our Ind AS financials are 100% accurate at ₹840 Cr / ₹90 Cr, so investors aren’t misled by commercial MD&A highlights!" Partner: "Wait—is she right that accurate FS let us keep standard SA 720 wording?"',
        },
      ],
      prompt: 'Which final ruling strictly enforces SA 700 ¶49, SA 220 ¶19, and SA 720?',
      options: [
        {
          id: 'opt-c2-20may-oi-misstate',
          text: 'No backdating to 15 May (SA 700 ¶49, SA 220 ¶19): date 20 May 2026, notify TCWG, and report +₹75.00 Cr revenue & +₹18.00 Cr PBT MD&A misstatements under SA 720 ¶18/¶21–22.',
        },
        {
          id: 'opt-c2-backdate-15may',
          text: 'Date the signed audit report 15 May 2026 (the Board approval date) so the 19 May MD&A printer proof qualifies as post-report Other Information excluded from immediate reporting.',
        },
        {
          id: 'opt-c2-20may-standard-oi',
          text: 'Date the report 20 May 2026 upon EQCR completion, but retain standard "we have nothing to report" SA 720 boilerplate since the audited financial statements themselves show ₹840.00 Cr and ₹90.00 Cr.',
        },
        {
          id: 'opt-c2-suppress-report',
          text: 'Refuse to mention the MD&A misstatement in the Other Information paragraph and instead re-classify the ₹75.00 Cr sales pipeline into Audited Revenue so both the Annual Report and Ind AS statements show ₹915.00 Cr.',
        },
      ],
      correctOptionId: 'opt-c2-20may-oi-misstate',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 700 ¶49, SA 220 ¶19 & SA 720 ¶18–22',
      debriefExplanation:
        'Backdating to `15 May` to dodge a `19 May` MD&A inconsistency violates **SA 700 ¶49 & SA 220 ¶19** (EQCR finishes **`20 May 2026`**). And once pre-report Other Information (`19 May < 20 May`) contains an uncorrected material misstatement (`+₹75.00 Cr` Revenue, `+₹18.00 Cr` PBT = `4.00× OM`) and management refuses correction, **SA 720 ¶22(a)** mandates describing that misstatement in the **Other Information** section.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa700-complete-report',
      title: 'Complete Independent Auditor’s Report for Vindhya Tech Ltd. (SA 700 / SA 701 / SA 720)',
      prompt:
        'Draft the complete, publication-ready **Independent Auditor’s Report** for **Vindhya Tech Ltd.** (LSE/MSE Listed Entity, FY ended 31 March 2026; Audited Revenue ₹840.00 Cr; Audited PBT ₹90.00 Cr). Your typed report MUST include every mandatory section in strict SA 700 sequence:\n' +
        '1. **Title & Addressee** (`To the Members of Vindhya Tech Ltd.`)\n' +
        '2. **1. Opinion** (`SA 700 ¶23` — Unmodified Opinion on Ind AS FS; placed FIRST)\n' +
        '3. **2. Basis for Opinion** (`SA 700 ¶28` — Standards on Auditing u/s 143(10) + restored **ICAI Code of Ethics Independence Declaration** `¶28(c)`)\n' +
        '4. **3. Key Audit Matters** (`SA 700 ¶30 & SA 701` — Complex Multi-Element Enterprise Turnkey Revenue `₹330.00 Cr` / `39.29%` under Ind AS 115: Why + How + Outcome)\n' +
        '5. **4. Information Other than the Financial Statements and Auditor’s Report Thereon (SA 720)** — Updated accurately to report the uncorrected material misstatements in `19 May` Chairman’s Letter & MD&A (`₹915.00 Cr` vs `₹840.00 Cr` Revenue = `+₹75.00 Cr`; `₹108.00 Cr` vs `₹90.00 Cr` PBT = `+₹18.00 Cr`)\n' +
        '6. **5. Management’s Responsibilities & 6. Auditor’s Responsibilities** (`SA 700 ¶33 & ¶38` concise statutory clauses)\n' +
        '7. **Signature & Date Block** — Dated accurately upon Engagement Partner Meera Patel’s EQCR sign-off (**`20 May 2026`**, `SA 700 ¶49 & SA 220 ¶19`).',
      guidanceNote:
        'Write as a clean formal legal Independent Auditor’s Report in strict section order, preserving exact ₹ Crore figures and the 20 May 2026 EQCR date.',
      recommendedWords: '500–750 words',
      minWordCount: 350,
      modelAnswer: [
        'INDEPENDENT AUDITOR’S REPORT',
        'To the Members of Vindhya Tech Ltd.',
        '1. Opinion',
        'We have audited the financial statements of Vindhya Tech Ltd. ("the Company"), which comprise the Balance Sheet as at 31 March 2026, the Statement of Profit and Loss (including Other Comprehensive Income), Statement of Changes in Equity, and Statement of Cash Flows for the year then ended (reflecting Revenue of ₹840.00 Cr and Profit Before Tax of ₹90.00 Cr), and notes to the financial statements, including a summary of material accounting policies.',
        'In our opinion and to the best of our information and according to the explanations given to us, the aforesaid financial statements give the information required by the Companies Act, 2013 in the manner so required and give a true and fair view in conformity with Indian Accounting Standards (Ind AS) prescribed under section 133 of the Act and other accounting principles generally accepted in India, of the state of affairs of the Company as at 31 March 2026, its profit, changes in equity, and cash flows for the year ended on that date.',
        '2. Basis for Opinion',
        'We conducted our audit in accordance with the Standards on Auditing (SAs) specified under section 143(10) of the Companies Act, 2013. Our responsibilities under those Standards are further described in the Auditor’s Responsibilities section of our report. We are independent of the Company in accordance with the Code of Ethics issued by the Institute of Chartered Accountants of India (ICAI) together with the ethical requirements that are relevant to our audit of the financial statements under the provisions of the Companies Act, 2013 and the Rules thereunder, and we have fulfilled our other ethical responsibilities in accordance with these requirements and the ICAI Code of Ethics (SA 700 ¶28(c)). We believe that the audit evidence we have obtained is sufficient and appropriate to provide a basis for our opinion.',
        '3. Key Audit Matters (SA 700 ¶30 & SA 701)',
        'Key audit matters are those matters that, in our professional judgment, were of most significance in our audit of the financial statements of the current period. These matters were addressed in the context of our audit of the financial statements as a whole, and in forming our opinion thereon, and we do not provide a separate opinion on these matters:',
        '• Complex Multi-Element Revenue Recognition (Ind AS 115): Multi-element enterprise turnkey contracts contribute ₹330.00 Cr (39.29% of ₹840.00 Cr audited revenue) and involve significant management judgment in identifying distinct performance obligations, allocating standalone selling prices (SSP), and determining year-end milestone cut-off. How our audit addressed the KAM: We evaluated revenue recognition policies against Ind AS 115, tested IT General Controls and automated billing controls, reviewed sample enterprise contracts for SSP allocation, and performed substantive Q4 cut-off testing, resulting in complete reflection of required deferral adjustments in the audited ₹840.00 Cr revenue.',
        '4. Information Other than the Financial Statements and Auditor’s Report Thereon (SA 720 (Revised))',
        'The Company’s Board of Directors is responsible for the other information (Chairman’s Letter, MD&A, and Board’s Report), which we obtained prior to the date of this auditor’s report (19 May 2026). Our opinion on the financial statements does not cover the other information and we do not express any form of assurance conclusion thereon. Based on our reading of the other information and consistency check against the audited financial statements, we report an uncorrected material misstatement: the Chairman’s Statement and Management Discussion & Analysis (MD&A) present FY 2025–26 Revenue as ₹915.00 Cr and Profit Before Tax as ₹108.00 Cr—overstating Audited Revenue (₹840.00 Cr) by ₹75.00 Cr and Audited PBT (₹90.00 Cr) by ₹18.00 Cr (4.00× materiality) due to unbilled Q4 pipeline amounts disallowed under Ind AS 115. Management has declined to revise the printed Annual Report proofs prior to issuance (SA 720 ¶22(a)).',
        '5. Responsibilities of Management and Those Charged With Governance for the Financial Statements (SA 700 ¶33)',
        'The Company’s Board of Directors is responsible for the preparation and fair presentation of the financial statements in accordance with Ind AS, maintenance of adequate accounting records, safeguarding of assets, preventing/detecting fraud, assessing going concern, and internal financial controls.',
        '6. Auditor’s Responsibilities for the Audit of the Financial Statements (SA 700 ¶38)',
        'Our objectives are to obtain reasonable assurance about whether the financial statements as a whole are free from material misstatement, whether due to fraud or error, and to issue an auditor’s report that includes our opinion. Reasonable assurance is a high level of assurance, but is not a guarantee that an audit conducted in accordance with SAs will always detect a material misstatement when it exists.',
        'For Deshmukh & Associates, Chartered Accountants | Place: Bengaluru | Date: 20 May 2026 (Upon completion of EQCR by Engagement Partner Meera Patel, FCA, under SA 700 ¶49 & SA 220 ¶19).',
      ],
      keyTerms: [
        { term: 'Basis for Opinion', aliases: ['1. Opinion', 'SA 700 ¶23', 'SA 700 ¶28'], rubricPointId: 'rub-sa700-sequence', minOccurrences: 1 },
        { term: 'Code of Ethics', aliases: ['independent', 'ICAI', 'ethical responsibilities'], rubricPointId: 'rub-independence-clause', minOccurrences: 1 },
        { term: 'Key Audit Matters', aliases: ['330.00', '39.29%', 'Ind AS 115', 'SA 701'], rubricPointId: 'rub-sa701-kam', minOccurrences: 1 },
        { term: '915.00', aliases: ['75.00', '108.00', '18.00', 'Other Information', 'SA 720'], rubricPointId: 'rub-sa720-other-info', minOccurrences: 1 },
        { term: '20 May 2026', aliases: ['EQCR', 'Engagement Partner Meera', 'SA 700 ¶49'], rubricPointId: 'rub-eqcr-date-resp', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-sa700-sequence',
          criterion: 'SA 700 ¶23 & ¶28 Section Sequence (Opinion First → Basis Immediately After)',
          detail: 'Places Opinion at Section 1 and Basis for Opinion at Section 2 (never at the bottom) with clean Unmodified FS wording (₹840.00 Cr / ₹90.00 Cr).',
          maxPoints: 6,
        },
        {
          id: 'rub-independence-clause',
          criterion: 'Restored Mandatory ICAI Code of Ethics Independence Statement (SA 700 ¶28(c))',
          detail: 'Explicitly restores independence in accordance with ICAI Code of Ethics and fulfillment of other ethical responsibilities inside Basis for Opinion.',
          maxPoints: 5,
        },
        {
          id: 'rub-sa701-kam',
          criterion: 'Listed-Entity Complex Revenue Recognition KAM (SA 701)',
          detail: 'Includes KAM section highlighting ₹330.00 Cr (39.29%) multi-element Ind AS 115 contracts (Why + How + No separate opinion disclaimer).',
          maxPoints: 7,
        },
        {
          id: 'rub-sa720-other-info',
          criterion: 'Updated SA 720 Other Information Paragraph (EX-04 Mismatch)',
          detail: 'Explicitly reports uncorrected +₹75.00 Cr Revenue (₹915 vs ₹840 Cr) and +₹18.00 Cr PBT (₹108 vs ₹90 Cr) misstatements in MD&A while keeping Opinion Unmodified.',
          maxPoints: 7,
        },
        {
          id: 'rub-eqcr-date-resp',
          criterion: 'Responsibilities Sections & Compliant 20 May 2026 EQCR Date (SA 700 ¶49)',
          detail: 'Includes Management & Auditor Responsibilities and dates the report strictly 20 May 2026 upon EQCR completion (never 15 May).',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-order-and-independence',
      title: 'SA 700 ¶23 Order Trap & ¶28(c) Restored ICAI Independence Declaration',
      summary:
        'Corrected CFO Ananya Rao’s scrambled manuscript (EX-01, EX-05) by placing Opinion FIRST (Section 1), Basis for Opinion immediately SECOND (Section 2), and restoring the deleted ICAI Code of Ethics ethical independence statement inside Basis for Opinion.',
      provingExhibitIds: ['ex-01', 'ex-05'],
      standardReference: 'SA 700 ¶23 & ¶28(c)',
      detectionDecisionIds: ['dec-sa700-order-independence', 'dec-conf-1'],
      detectionSampleIds: ['smp-order-and-independence'],
    },
    {
      id: 'iss-listed-kam',
      title: 'SA 701 Listed-Entity KAM Mandate — Complex Multi-Element Revenue (₹330.00 Cr / 39.29%)',
      summary:
        'Rejected CFO pressure to omit KAMs on an Unmodified listed-entity report (EX-05), filtered EX-02 candidates to isolate Multi-Element Software Revenue Recognition (₹330.00 Cr = 39.29% of ₹840.00 Cr revenue under Ind AS 115), and structured Why → How → Outcome.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      standardReference: 'SA 700 ¶30 & SA 701 ¶5, ¶9–13',
      detectionDecisionIds: ['dec-sa701-kam-selection', 'dec-conf-1'],
      detectionCalculationIds: ['calc-revenue-kam-share'],
      detectionSampleIds: ['smp-kam-candidates'],
    },
    {
      id: 'iss-late-event-eqcr-sa720',
      title: 'Hidden Cross-Exhibit Twist — 19–20 May Events Alter Both Report Date (20 May) & SA 720 Paragraph',
      summary:
        'Cross-checking EX-03 (EQCR Engagement Partner Meera clearing only on 20 May 2026 after 19 May MD&A receipt) against EX-04 (19 May Annual Report proof quoting ₹915.00 Cr Revenue & ₹108.00 Cr PBT) and EX-01 (₹840.00 Cr & ₹90.00 Cr audited FS) proved BOTH that the report date must shift from 15 May to 20 May 2026 (SA 700 ¶49 / SA 220 ¶19) AND that the SA 720 Other Information paragraph must be modified to disclose +₹75.00 Cr Revenue and +₹18.00 Cr PBT uncorrected misstatements.',
      provingExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-05'],
      standardReference: 'SA 700 ¶49, SA 220 ¶19 & SA 720 ¶18–22',
      detectionDecisionIds: ['dec-late-event-date-and-para', 'dec-conf-2'],
      detectionCalculationIds: ['calc-oi-revenue-gap', 'calc-oi-pbt-gap'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      detectionSampleIds: ['smp-eqcr-signoff-date', 'smp-other-info-proof'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Why does SA 700 (Revised) insist on placing Opinion FIRST (¶23) followed immediately by Basis for Opinion (¶28) including the Independence statement, rather than at the conclusion of the report?',
      standardReference: 'SA 700 ¶23 & ¶28(c)',
      suggestedAnswer:
        'SA 700 (Revised) restructured the Independent Auditor’s Report to enhance communicative value for investors and regulators: users immediately see the audit conclusion (Opinion) at the top, followed directly by the evidentiary and ethical foundation supporting that conclusion (Basis for Opinion, including explicit independence under the ICAI Code of Ethics under ¶28(c)), before reading KAMs and standardized responsibilities.',
    },
    {
      id: 'fu-2',
      question:
        'How does late receipt of the Annual Report MD&A proof on 19 May 2026 (overstating Revenue by ₹75.00 Cr and PBT by ₹18.00 Cr) interact with Engagement Partner Meera’s 20 May EQCR sign-off under SA 700 ¶49 and SA 720?',
      standardReference: 'SA 700 ¶49, SA 220 ¶19 & SA 720 ¶18–22',
      suggestedAnswer:
        'Under SA 700 ¶49 and SA 220 ¶19, a listed-entity audit report cannot be dated earlier than the completion of sufficient appropriate audit evidence AND Engagement Quality Control Review (20 May 2026). Because the Annual Report MD&A arrived on 19 May—prior to the 20 May report date—it falls under pre-report Other Information in SA 720. When management refuses to fix a material misstatement (+₹75.00 Cr Revenue, +₹18.00 Cr PBT), the auditor communicates with TCWG and updates the Other Information paragraph (SA 720 ¶22(a)) to describe it, while leaving the FS Opinion Unmodified.',
    },
    {
      id: 'fu-3',
      question:
        'Why did management’s argument that "a Complex Revenue Recognition KAM implies our ₹840.00 Cr revenue is misstated" misunderstand SA 701?',
      standardReference: 'SA 700 ¶30 & SA 701 ¶5, ¶11',
      suggestedAnswer:
        'Under SA 701 ¶11, Key Audit Matters are NOT a substitute for disclosures, NOT a modified opinion, and do NOT express a separate opinion on an individual account. For listed entities (SA 701 ¶5), KAMs highlight matters of most significance in the current-period audit—such as multi-element Ind AS 115 contracts (39.29% of revenue)—and transparently describe both why the area posed high judgment and how audit procedures resolved it under an Unmodified Opinion.',
    },
  ],
};
