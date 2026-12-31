import type { InterCaseDefinition } from './types';

export const CORE_SA220_CASE: InterCaseDefinition = {
  id: 'core-sa220',
  clientId: 'sa220',
  caseCode: 'INT-SA220-QCB',
  mode: 'inter',
  title: 'SA 220 — The Quality Control Board',
  subtitle:
    'Engagement Staffing, Independence Screening, EQCR Sign-Off & Quality Review Notes',
  auditType:
    'Statutory Audit Quality Control & Independence Review (SA 220)',

  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 6,
    'risk-materiality': 2,
    testing: 3,
    confrontation: 3,
    'written-report': 6,
    debrief: 3,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Quick Concept Refresher — SA 220 (Quality Control for an Audit)',
      penaltyPoints: 3,
      summary:
        'A concise CA Intermediate recap on leadership quality responsibilities, ethical/independence screening, engagement team competence, and Engagement Quality Control Review (EQCR).',
      keyPoints: [
        'Leadership & Ethical Requirements (SA 220): The Engagement Partner takes overall responsibility for audit quality, compliance with relevant ethical requirements, and forming a conclusion on independence—including identifying threats from direct or indirect financial interests in the client or its group entities.',
        'Companies Act Independence Rule (Section 141(3)(d), Companies Act, 2013 — VERIFY exact sub-clauses & limits): A person/partner cannot be appointed if they or their partner hold any security/interest in the company or its subsidiary, holding, or associate company; a relative may hold securities only up to the prescribed ₹1,00,000 face-value limit.',
        'Competence & Direction/Supervision (SA 220): The Engagement Partner must ensure the engagement team and any auditor’s experts collectively possess appropriate competence and capabilities (e.g., CISA/IT specialist for complex automated loan engines) and supervise juniors properly.',
        'Contingent Fees (ICAI Code of Ethics & SA 220): Audit fees contingent on audit findings or issuing an unmodified opinion create an insurmountable Self-Interest Threat that no safeguard can reduce to an acceptable level.',
        'EQCR Gate (SA 220): For listed entities and high-risk audits requiring EQCR, the Engagement Quality Control Reviewer must be objective (not part of fieldwork), evaluate significant judgments and conclusions, and the auditor’s report MUST NOT be dated until the EQCR is completed.',
      ],
      references: [
        'SA 220 — Quality Control for an Audit of Financial Statements',
        'SQC 1 — Quality Control for Firms that Perform Audits and Reviews',
        'Companies Act, 2013 — Section 141(3)(d)',
        'ICAI Code of Ethics (Self-Interest Threat & Contingent Fees)',
        'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate routine office/branch expenses from staffing rosters, independence declarations, fee terms, and EQCR/group planning files.',
        level2:
          'Do not read EX-02 Independence Declarations in isolation—compare every family or associate entity listed in EX-02 against the client group ownership structure in EX-04.',
        level3:
          'Flag EX-01 (Staff Roster), EX-02 (Independence Register), EX-03 (Fee Letter), and EX-04 (Group Structure & Review Notes). Leave EX-05 (Cafeteria/Chairs) and EX-06 (Courier/Stationery) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Materiality from Draft PBT in EX-04, and check BOTH direct and group-level holdings across every candidate in EX-01, EX-02, and EX-04.',
        level2:
          'Check whether any candidate whose direct shares are Nil has a spouse holding shares above ₹1,00,000 face value in Deccan FinServe’s 68% parent company.',
        level3:
          'OM = 5% × ₹24.00 Cr = ₹1.20 Cr. Disqualify both Vikram Kulkarni (direct shares) and Siddharth Joshi (spouse’s ₹1.50L face-value holding in 68% holding company Deccan Infrastructure Holdings Ltd.); select Engagement Partner Kavita Deshmukh.',
      },
      testing: {
        level1:
          'Verify fee proportions in EX-03, calculate the NPA override impact in EX-04 Review Note RN-01, and map each of the 4 audit roles to competent, independent staff.',
        level2:
          'Compare ₹25.00L contingent bonus against ₹25.00L fixed fees (100%), and multiply ₹14.40 Cr overridden loans by the 10% substandard rate noted in EX-04.',
        level3:
          'Contingent fee = 100% of fixed fee; RN-01 required provision = 10% × ₹14.40 Cr = ₹1.44 Cr (> ₹1.20 Cr OM). Assign Kavita (Partner), Meera (EQCR), Neha CISA (IT Audit), and Rohan (Fieldwork Lead).',
      },
      confrontation: {
        level1:
          'An audit opinion can never be linked to a contingent bonus, and an EQCR sign-off cannot be bypassed or deferred until after the report date.',
        level2:
          'Apply ICAI Code of Ethics Self-Interest Threat rules to the ₹25 Lakh bonus and SA 220 EQCR completion timing rules to Review Note RN-01.',
        level3:
          'Reject the ₹25 Lakh contingent fee outright, and refuse to date the audit report until CISA validation and EQCR review of the ₹1.44 Cr NPA override are resolved.',
      },
      'written-report': {
        level1:
          'Write a crisp SA 220 Quality Control Memo covering: (1) all 4 staffing appointments + both excluded partners, and (2) review notes on the ₹25L contingent fee and ₹1.44 Cr NPA override.',
        level2:
          'Cite cross-exhibit proof (EX-01 + EX-02 + EX-04) for Siddharth’s indirect holding, and clearly state the EQCR pre-dating rule under SA 220.',
        level3:
          'Cover Kavita/Meera/Neha/Rohan roles, exclude Vikram (direct shares) & Siddharth (spouse ₹1.50L face value in 68% parent), reject ₹25L contingent fee (100% self-interest threat), and halt dating until ₹1.44 Cr RN-01 override is resolved.',
      },
    },
  },

  briefing: {
    clientName: 'Deccan FinServe NBFC Ltd.',
    entityProfile:
      'Fictional RBI-Registered NBFC · ₹800.00 Cr Loan Book · ₹110.00 Cr Revenue · ₹24.00 Cr Draft PBT · Preparing ₹250.00 Cr Bond Issue',
    roleTitle: 'Quality & Staffing Senior — Engagement Quality Control Desk (SA 220)',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 220 — Quality Control for an Audit of Financial Statements',
      'SQC 1 — Quality Control for Firms that Perform Audits and Reviews',
      'Companies Act, 2013 — Section 141(3)(d)',
      'ICAI Code of Ethics (Self-Interest Threat & Contingent Fees)',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
    ],
    background: [
      'Your firm has been appointed statutory auditor of Deccan FinServe NBFC Ltd. for FY 2025–26 ahead of the company’s proposed ₹250.00 Cr public bond issue. Draft financials show ₹800.00 Cr Gross Loans, ₹110.00 Cr Revenue, and ₹24.00 Cr Profit Before Tax (PBT).',
      'Because the engagement carries elevated regulatory and automated-IT NPA classification risk, firm policy mandates an Engagement Partner, an independent Engagement Quality Control Reviewer (EQCR), a CISA-qualified IT Audit Specialist, and an Audit Senior as Fieldwork Lead.',
      'Before fieldwork close, HR sent the firm Staffing Roster (EX-01) and Annual Independence Declarations (EX-02), while the client Promoter sent the draft Fee Letter Addendum (EX-03). The quality desk also placed Group Structure & Pre-Sign-Off Review Notes (EX-04) alongside two routine office/branch logs in the binder.',
      'Screen every candidate carefully across all exhibits, calculate materiality and fee/review impacts, resolve management pressure at sign-off, and prepare the formal Staffing Justification Memo & Review Notes.',
    ],
    objectives: [
      'Identify relevant quality control, independence, fee, and group-planning files while filtering out unrelated admin logs.',
      'Screen both direct and indirect/group-level independence threats across candidates before assigning the 4 engagement roles.',
      'Evaluate the proposed contingent success fee and unresolved EQCR IT/NPA review notes against SA 220 requirements.',
      'Draft structured staffing justifications and formal SA 220 review notes prior to report dating.',
    ],
    financialSnapshot: [
      {
        label: 'Loan Book / Revenue',
        value: '₹800.00 / ₹110.00 Cr',
        sublabel: 'FY 2025–26 Draft Accounts',
      },
      {
        label: 'Draft Profit Before Tax',
        value: '₹24.00 Cr',
        sublabel: 'Expenses ₹86.00 Cr',
      },
      {
        label: 'Fixed Fee / Hour Budget',
        value: '₹25.00 L / 180 Hrs',
        sublabel: 'Excl. Proposed Bonus Addendum',
      },
      {
        label: 'Planning Materiality Rule',
        value: '5% of Draft PBT',
        sublabel: 'Engagement Benchmark (SA 320)',
      },
    ],
    partnerMemo:
      'Quality Control Head (SQC 1 Desk): "A brilliant resume never excuses an ethical conflict, and bond-issue deadlines never allow dating an audit report before EQCR clears every material review note."',
  },

  exhibits: [
    {
      id: 'sa220-ex-01',
      code: 'EX-01',
      title: 'Firm Staffing Roster, Experience Profiles & 180-Hour Engagement Budget',
      category: 'Staff Profiles & Hours',
      date: '04 April 2026',
      kind: 'document',
      issuer: 'Resource & Staffing Desk — Deshmukh & Associates',
      referenceNo: 'DA-HRM-NBFC-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents experience, technical ITGC/CISA certifications, and budgeted role hours (180 total hours matching EX-03 fixed fees) across all 6 available personnel, noting HR only pre-screened direct shares in Deccan FinServe NBFC Ltd.',
      summary:
        'HR competence profiles and proposed hour allocation across candidate partners, EQCR reviewers, IT audit specialists, and audit seniors.',
      sections: [
        {
          heading: '1. Available Personnel Competence Profiles (HR Pre-Screen)',
          paragraphs: [
            '1) Engagement Partner Vikram Kulkarni (Partner A · 20 yrs NBFC experience): Deep RBI prudential knowledge; HR flagged a direct equity holding on Form QC-IND-26.',
            '2) Engagement Partner Kavita Deshmukh (Partner B · 15 yrs NBFC & RBI specialist): Led three mid-sized NBFC statutory audits; zero involvement with Deccan FinServe prior to this year; HR Status: Cleared.',
            '3) Engagement Partner Siddharth Joshi (Partner C · 17 yrs NBFC & Bond Prospectus specialist): Lead partner on three listed NBFC bond offerings; HR Pre-Screen Check: "Zero direct shares held by Engagement Partner Siddharth Joshi in Deccan FinServe NBFC Ltd. — Top Competence Fit." (Note: HR automated check covers direct client ticker DFSL only; family/other entity declarations must be reviewed separately in EX-02).',
            '4) Engagement Partner Meera Iyer (Partner D · 18 yrs Assurance & Quality Review Partner): Certified EQCR reviewer across financial-sector engagements; zero fieldwork or client advisory role on Deccan FinServe.',
            '5) Neha Patil, CISA (Specialist E · 9 yrs ITGC & NBFC Loan-Engine Audits): Qualified Information Systems Auditor specializing in automated 90+ DPD NPA logic and ERP user-access controls.',
            '6) Rohan Mehta (Senior F · 3 yrs Statutory Audit Fieldwork): Strong voucher, bank reconciliation, and borrower-file sampling skills; zero CISA or IT general-controls background.',
          ],
        },
        {
          heading: '2. Approved Time & Role Budget (180 Hours Reconciled to Fixed Fee)',
          paragraphs: [
            'Engagement Partner Oversight: 26 hrs | Fieldwork Lead Supervision & Vouching: 100 hrs (₹18.00L combined core audit fee allocation) | IT Loan-Engine Specialist Review: 32 hrs (₹4.00L IT scope) | Independent EQCR Quality Review: 22 hrs (₹3.00L EQCR allocation). Total Budgeted Engagement Hours = 180 hours; Total Fixed Fee = ₹25.00 Lakhs.',
          ],
        },
      ],
    },
    {
      id: 'sa220-ex-02',
      code: 'EX-02',
      title: 'Annual Independence & Financial Interest Register (Form QC-IND-26)',
      category: 'Independence Declarations',
      date: '06 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes Engagement Partner Vikram Kulkarni’s direct 2,500-share stake AND records Engagement Partner Siddharth Joshi’s disclosure that his spouse holds 15,000 equity shares (Face Value ₹1.50 Lakhs; Market Value ₹9.00 Lakhs) in Deccan Infrastructure Holdings Ltd.—requiring cross-check with EX-04 group structure.',
      summary:
        'Signed Form QC-IND-26 declarations covering direct equity interests, immediate-relative holdings in other entities, and prior engagement involvement.',
      unitNote:
        'Signed under SA 220 & SQC 1 annual independence compliance. Verify all related-entity holdings against the client corporate tree.',
      columns: [
        { key: 'staffName', label: 'Personnel', type: 'text', filterable: true },
        { key: 'directShares', label: 'Direct Shares in Client', type: 'text' },
        { key: 'relativeOrOther', label: 'Relative / Group Entity Disclosures', type: 'text' },
        { key: 'priorRole', label: 'Prior Involvement', type: 'text' },
        { key: 'selfStatus', label: 'Self-Declared Note', type: 'text' },
      ],
      rows: [
        {
          staffName: 'Engagement Partner Vikram Kulkarni (Partner A)',
          directShares: '2,500 equity shares (FV ₹0.25L / MV ₹6.50L)',
          relativeOrOther: 'None',
          priorRole: 'None',
          selfStatus: 'Direct client shareholding disclosed',
        },
        {
          staffName: 'Engagement Partner Kavita Deshmukh (Partner B)',
          directShares: 'Nil',
          relativeOrOther: 'None',
          priorRole: 'None (New team)',
          selfStatus: 'No direct or indirect financial interest',
        },
        {
          staffName: 'Engagement Partner Siddharth Joshi (Partner C)',
          directShares: 'Nil',
          relativeOrOther:
            'Spouse (Mrs. Ananya Joshi) holds 15,000 equity shares (Face Value ₹1,50,000 / Market Value ₹9.00 Lakhs) in Deccan Infrastructure Holdings Ltd.',
          priorRole: 'None',
          selfStatus: 'Assumed non-client entity by declarant; pending group check',
        },
        {
          staffName: 'Engagement Partner Meera Iyer (Partner D)',
          directShares: 'Nil',
          relativeOrOther: 'None',
          priorRole: 'Independent of fieldwork',
          selfStatus: 'Certified independent EQCR reviewer',
        },
        {
          staffName: 'Neha Patil, CISA (Specialist E)',
          directShares: 'Nil',
          relativeOrOther: 'None',
          priorRole: 'None',
          selfStatus: 'Independent IT audit specialist',
        },
        {
          staffName: 'Rohan Mehta (Senior F)',
          directShares: 'Nil',
          relativeOrOther: 'None',
          priorRole: 'Prior-year junior vouching',
          selfStatus: 'Clean independence declaration',
        },
      ],
      footnote:
        'Signed under SA 220 & SQC 1 annual independence compliance. Cross-verify all declared entity names against client group records.',
    },
    {
      id: 'sa220-ex-03',
      code: 'EX-03',
      title: 'Engagement Fee Proposal Letter & Promoter Contingent Success-Fee Addendum',
      category: 'Fee Letter & Correspondence',
      date: '14 May 2026',
      kind: 'email',
      subject: 'Deccan FinServe NBFC FY 2025–26 Engagement Fee & Bond Issue Deadline',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles the ₹25.00 Lakhs fixed fee schedule (₹18.00L + ₹4.00L + ₹3.00L) with EX-01’s 180 hours AND exposes the Promoter’s ₹25.00 Lakhs (100% contingent) “Success Fee” addendum tied to issuing an Unmodified Opinion before the bond issue.',
      summary:
        'Signed fixed-fee schedule plus pre-sign-off email from Deccan FinServe Managing Promoter offering a ₹25.00 Lakh contingent bonus.',
      thread: [
        {
          id: 'sa220-em-1',
          from: 'Harshvardhan Rao <h.rao@deccanfinserve.example>',
          to: 'Quality Control Desk <qc.desk@deshmukhca.example>',
          cc: 'Chief Financial Officer <cfo@deccanfinserve.example>',
          timestamp: '14 May 2026 · 11:20 AM',
          body: [
            'Dear Engagement Quality Desk,',
            'As confirmed in our signed Engagement Letter, our Fixed Statutory Audit Fee totals ₹25.00 Lakhs (Core Statutory Audit ₹18.00 Lakhs + IT Loan-Engine NPA Testing ₹4.00 Lakhs + EQCR Quality Allocation ₹3.00 Lakhs, covering 180 planned hours).',
            'Because our ₹250.00 Cr RBI-compliant public bond prospectus closes on 25 May 2026, the Board has approved an immediate Fee Addendum: if your firm dates and delivers a Clean (Unmodified) Audit Report by 20 May 2026 without pausing for extended IT/EQCR review on the 14 corporate loan accounts flagged in Review Note RN-01, we will pay an additional ₹25.00 Lakhs “Bond-Readiness Success Fee”.',
          ],
        },
        {
          id: 'sa220-em-2',
          from: 'Engagement Partner Meera Iyer <meera.iyer@deshmukhca.example>',
          to: 'Quality & Staffing Senior <qc.senior@deshmukhca.example>',
          timestamp: '14 May 2026 · 12:05 PM',
          body: [
            'Do not respond to Harshvardhan yet. First verify our fixed-to-contingent fee ratio, finalize the 4-role staffing clearance across EX-01/EX-02/EX-04, review RN-01’s loan-engine override impact, and draft our formal Quality Control Memo & Review Notes.',
          ],
        },
      ],
    },
    {
      id: 'sa220-ex-04',
      code: 'EX-04',
      title: 'Client Group Structure, Planning Benchmarks & EQCR Pre-Sign-Off Review Notes',
      category: 'Group Tree & Review Notes',
      date: '12 May 2026',
      kind: 'document',
      issuer: 'EQCR & Corporate Secretarial Dossier — Deccan FinServe NBFC Ltd.',
      referenceNo: 'WP-SA220-EQCR-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides three essential pieces: (1) Deccan Infrastructure Holdings Ltd. is the 68% parent/holding company of Deccan FinServe NBFC Ltd. (exposing Partner C’s spouse shareholding when paired with EX-02); (2) Draft PBT ₹24.00 Cr & OM ₹1.20 Cr (5%); and (3) Review Note RN-01 quantifying 14 manually overridden corporate loans (₹14.40 Cr × 10% substandard norm = ₹1.44 Cr unprovided loss > OM).',
      summary:
        'Group shareholding hierarchy, FY 2025–26 draft earnings & materiality benchmarks, and open EQCR technical review notes (RN-01 and RN-02).',
      sections: [
        {
          heading: '1. Corporate Ownership Hierarchy (ROC MGT-7 / Secretarial Register)',
          paragraphs: [
            'Parent / Holding Company: Deccan Infrastructure Holdings Ltd. holds 68.0% of the issued equity share capital of Deccan FinServe NBFC Ltd. (the statutory audit client).',
            'Compliance Reference Note: Under Section 141(3)(d) of the Companies Act, 2013, independence disqualifications apply to securities held by a partner or relative (exceeding the ₹1,00,000 face-value limit for relatives) not only in the audit client itself, but also in its holding company, subsidiary, or associate.',
          ],
        },
        {
          heading: '2. Draft Financial Summary & Materiality [Engagement Benchmarks]',
          paragraphs: [
            'FY 2025–26 Draft Gross Loan Book: ₹800.00 Cr | Total Revenue: ₹110.00 Cr | Total Operating & Finance Expenses: ₹86.00 Cr | Draft Profit Before Tax (PBT): ₹24.00 Cr.',
            'Engagement Materiality Benchmarks (firm methodology, not statutory limits): Overall Materiality (OM) = 5% of Draft PBT; Performance Materiality (PM) = 75% of OM; Clearly Trivial Threshold (CTT) = 5% of OM.',
          ],
        },
        {
          heading: '3. Open EQCR & Partner Review Notes (RN-01 & RN-02)',
          paragraphs: [
            'Review Note RN-01 (Automated NPA Engine Override — High Risk): Automated 90+ DPD loan classification controls in the Core NBFC Loan Engine were manually overridden at year-end on 14 corporate borrower accounts totaling ₹14.40 Cr. Draft accounts record ₹0.00 Cr specific provision on these 14 accounts. Under applicable NBFC substandard asset provisioning baseline of 10% applied in the client’s credit policy, unprovided loan loss requires testing by a CISA IT Audit Specialist and clearance by EQCR before the audit report can be dated.',
            'Review Note RN-02 (Direction & Supervision of Junior Staff): Audit Senior Rohan Mehta completed routine voucher testing cleanly, but noted in working papers that he skipped evaluating loan-engine automated access controls because he lacks ITGC training. Reassign ITGC testing strictly to CISA-certified specialist.',
          ],
        },
      ],
    },
    {
      id: 'sa220-ex-05',
      code: 'EX-05',
      title: 'Firm Pune Office Cafeteria Vending & Ergonomic Seating Invoice Memo',
      category: 'Internal Admin Memo',
      date: '02 April 2026',
      kind: 'document',
      issuer: 'Practice Administration — Deshmukh & Associates',
      referenceNo: 'DA-ADM-2026-04',
      isKeyEvidence: false,
      evidenceRationale:
        'Internal firm administration distractor: records ₹0.018 Cr (₹1.80 Lakhs) spent on Pune office chairs and pantry vending renewal; wholly unrelated to Deccan FinServe NBFC staffing or SA 220 quality control.',
      summary:
        'Quarterly internal firm overhead note on cafeteria tea/coffee vending and workstation chairs.',
      sections: [
        {
          heading: 'Office Facilities Update',
          paragraphs: [
            'Practice Administration renewed the Pune branch beverage vending machine contract and procured 12 ergonomic audit-bay chairs for ₹0.018 Cr (₹1.80 Lakhs), coded strictly to internal firm overheads.',
          ],
        },
      ],
    },
    {
      id: 'sa220-ex-06',
      code: 'EX-06',
      title: 'Deccan FinServe Branch Stationery & Courier Vendor Log (Q4 FY 2025–26)',
      category: 'Routine Expense Schedule',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Client routine distractor: vouches ₹0.042 Cr (₹4.20 Lakhs, below ₹0.06 Cr CTT) of printed stationery and courier bills already reconciled cleanly within EX-04’s ₹86.00 Cr Operating Expenses.',
      summary:
        'Quarter-4 branch courier and printing ledger extract verified without exception during routine vouching.',
      unitNote: 'Amounts in ₹ Crore. Total Q4 Admin Stationery & Courier = ₹0.042 Cr (< CTT ₹0.06 Cr).',
      columns: [
        { key: 'vendor', label: 'Vendor Name', type: 'text', filterable: true },
        { key: 'category', label: 'Expense Head', type: 'text' },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Vouching Status', type: 'text' },
      ],
      rows: [
        {
          vendor: 'Sahyadri Print & Forms',
          category: 'Branch KYC Forms Printing',
          amountCr: 0.024,
          status: 'GST invoices & POs matched cleanly',
        },
        {
          vendor: 'SwiftPost Logistics',
          category: 'Document Dispatch & Courier',
          amountCr: 0.018,
          status: 'Monthly statements & bank debit matched',
        },
      ],
      footnote:
        'Clean vouching item included inside ₹86.00 Cr total expenses; carries zero EQCR or SA 220 significance.',
    },
  ],

  calculations: [
    {
      id: 'sa220-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Materiality (5% of Draft PBT)',
      prompt:
        'Using Draft Profit Before Tax and the firm benchmark in EX-04, compute Overall Materiality for Deccan FinServe NBFC Ltd.’s FY 2025–26 audit.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 1.20).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.2,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['sa220-ex-04'],
      solutionSteps:
        'Draft PBT (EX-04) = ₹110.00 Cr Revenue − ₹86.00 Cr Expenses = ₹24.00 Cr. Applying the engagement benchmark of 5% × ₹24.00 Cr = ₹1.20 Cr Overall Materiality (with PM = 75% × ₹1.20 Cr = ₹0.90 Cr and CTT = ₹0.06 Cr).',
      hints: {
        level1: 'Check Section 2 of EX-04 for Draft PBT and the firm percentage benchmark.',
        level2: 'Overall Materiality = 5% × Draft PBT.',
        level3: '0.05 × ₹24.00 Cr = ₹1.20 Cr.',
      },
    },
    {
      id: 'sa220-calc-02',
      stage: 'testing',
      title: 'Contingent Success Fee as Percentage of Total Fixed Audit Fee',
      prompt:
        'Using EX-01 and EX-03, calculate the proposed Contingent “Success Fee” expressed as a percentage of the total Fixed Statutory Audit Fee.',
      formatHint: 'Enter percentage as a whole number (e.g., 100).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 100,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['sa220-ex-01', 'sa220-ex-03'],
      solutionSteps:
        'Total Fixed Statutory Audit Fee (EX-01 & EX-03) = ₹18.00L Core Audit + ₹4.00L IT Testing + ₹3.00L EQCR = ₹25.00 Lakhs. Promoter’s proposed Contingent “Success Fee” = ₹25.00 Lakhs. Ratio = (25.00 / 25.00) × 100 = 100%.',
      hints: {
        level1: 'Sum all fixed fee components in EX-03/EX-01, then compare with the proposed bonus in EX-03.',
        level2: 'Contingent Fee % = (Success Fee / Total Fixed Fee) × 100.',
        level3: '(₹25.00L / ₹25.00L) × 100 = 100%.',
      },
    },
    {
      id: 'sa220-calc-03',
      stage: 'testing',
      title: 'Unprovided Substandard Loan Provision Flagged in Review Note RN-01',
      prompt:
        'Using Review Note RN-01 in EX-04, calculate the unprovided substandard asset provision on the 14 manually overridden corporate borrower accounts.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.44,
      tolerance: 0.03,
      weight: 1,
      referenceExhibitIds: ['sa220-ex-04'],
      solutionSteps:
        'In EX-04 Review Note RN-01, 14 manually overridden borrower accounts total ₹14.40 Cr carrying ₹0.00 Cr specific provision. Applying the 10% substandard baseline noted in EX-04: 10% × ₹14.40 Cr = ₹1.44 Cr, which exceeds Overall Materiality of ₹1.20 Cr.',
      hints: {
        level1: 'Read Section 3 (Review Note RN-01) of EX-04 carefully for the overridden loan balance and provisioning percentage.',
        level2: 'Required Provision = Overridden Loan Exposure × 10% substandard baseline.',
        level3: '10% × ₹14.40 Cr = ₹1.44 Cr (above ₹1.20 Cr OM).',
      },
    },
  ],

  decisions: [
    {
      id: 'sa220-dec-01',
      stage: 'risk-materiality',
      title: 'Independence Screening of Engagement Partner Candidates',
      context:
        'You have reviewed the Staffing Roster (EX-01), Independence Register (EX-02), and Client Group Structure (EX-04). Three partners hold NBFC domain experience.',
      prompt:
        'Which Engagement Partner selection complies with SA 220 and statutory independence rules across all exhibits?',
      options: [
        {
          id: 'opt-a',
          text: 'Appoint Engagement Partner Kavita Deshmukh: disqualify Engagement Partner Vikram Kulkarni (direct shares in Deccan FinServe) and disqualify Engagement Partner Siddharth Joshi (spouse holds ₹1.50L face-value shares in 68% parent Deccan Infrastructure Holdings Ltd., exceeding ₹1.00L limit).',
        },
        {
          id: 'opt-b',
          text: 'Appoint Engagement Partner Siddharth Joshi because he holds zero direct shares in Deccan FinServe NBFC Ltd., possesses 17 years of RBI bond experience, and his spouse’s shares are held solely in an unlisted holding company outside the audit client.',
        },
        {
          id: 'opt-c',
          text: 'Appoint Engagement Partner Vikram Kulkarni as Engagement Partner because his 20 years of NBFC domain mastery outweigh 2,500 equity shares, provided an independent Engagement Quality Control Reviewer signs off on every working paper.',
        },
        {
          id: 'opt-d',
          text: 'Appoint both Engagement Partner Siddharth Joshi and Engagement Partner Kavita Deshmukh as joint Engagement Partners so Siddharth leads the RBI bond review while Kavita co-signs the independence declaration under SQC 1 and Companies Act rules.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa220-ex-01', 'sa220-ex-02', 'sa220-ex-04'],
      weight: 1.5,
      standardReference: 'SA 220 & Companies Act, 2013 Sec. 141(3)(d)',
      debriefExplanation:
        'Cross-checking EX-01, EX-02, and EX-04 proves that BOTH Partner A (Vikram Kulkarni — direct 2,500 shares) AND Partner C (Siddharth Joshi — spouse holds 15,000 shares / ₹1,50,000 face value in Deccan Infrastructure Holdings Ltd., the 68% holding company, exceeding the ₹1,00,000 statutory relative limit) are disqualified. Only Engagement Partner Kavita Deshmukh is both competent and independent.',
      hints: {
        level1: 'Check whether HR’s clean check in EX-01 covered relatives and holding/parent companies.',
        level2: 'Match Siddharth Joshi’s spouse holding in EX-02 against Section 1 of EX-04 (68% Holding Company).',
        level3: 'Select Engagement Partner Kavita Deshmukh and exclude both Vikram Kulkarni (direct) and Siddharth Joshi (indirect parent holding > ₹1.00L face value).',
      },
    },
    {
      id: 'sa220-dec-02',
      stage: 'testing',
      title: 'Completing the 4-Role NBFC Engagement Team & IT Supervision',
      context:
        'Based on EX-01, EX-02, and Review Notes RN-01 and RN-02 in EX-04, assign the four mandatory engagement roles cleanly.',
      prompt:
        'Which 4-role staffing assignment satisfies SA 220 competence, EQCR objectivity, and proper direction/supervision?',
      options: [
        {
          id: 'opt-a',
          text: 'Partner: Engagement Partner Kavita Deshmukh; EQCR: Engagement Partner Meera Iyer (zero fieldwork role); IT Specialist: Neha Patil, CISA (for RN-01 automated NPA engine); Fieldwork Lead: Rohan Mehta (routine borrower vouching under Partner supervision).',
        },
        {
          id: 'opt-b',
          text: 'Partner: Engagement Partner Kavita Deshmukh; EQCR: Rohan Mehta (to save partner hours); IT Specialist: Engagement Partner Kavita Deshmukh; Fieldwork Lead: Neha Patil, CISA (reassigned away from loan-engine controls to routine stationery vouching).',
        },
        {
          id: 'opt-c',
          text: 'Partner: Engagement Partner Meera Iyer (doubling as both Partner and EQCR to preserve continuity); IT Specialist: Rohan Mehta (assisted by client IT staff); Fieldwork Lead: Engagement Partner Kavita Deshmukh (handling only voucher sampling).',
        },
        {
          id: 'opt-d',
          text: 'Partner: Engagement Partner Siddharth Joshi; EQCR: Engagement Partner Meera Iyer; IT Specialist: Rohan Mehta (with extra self-study notes on core banking); Fieldwork Lead: Neha Patil, CISA (assigned strictly to branch courier log testing).',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa220-ex-01', 'sa220-ex-02', 'sa220-ex-04'],
      weight: 1,
      standardReference: 'SA 220 (Competence, Supervision & EQCR Objectivity)',
      debriefExplanation:
        'Under SA 220, the Engagement Partner must ensure team competence (including CISA expertise for RN-01’s automated NPA engine), assign juniors like Rohan Mehta strictly to supervised fieldwork matching their skills (RN-02), and appoint an objective EQCR partner (Engagement Partner Meera Iyer) uninvolved in fieldwork.',
      hints: {
        level1: 'Can an Engagement Partner also act as EQCR, or can an Audit Senior with zero ITGC training audit an automated NPA loan engine?',
        level2: 'Match each role to EX-01 profiles and EX-04 Review Notes RN-01 & RN-02.',
        level3: 'Choose Kavita (Partner), Meera (EQCR), Neha CISA (IT Specialist), and Rohan (Fieldwork Lead).',
      },
    },
    {
      id: 'sa220-dec-03',
      stage: 'confrontation',
      title: 'Promoter’s Proposal for a ₹25.00 Lakh Contingent “Success Fee”',
      context:
        'Managing Promoter Harshvardhan Rao insists on the Fee Addendum in EX-03 (₹25.00L bonus equal to 100% of the fixed fee) tied to delivering a Clean Opinion by 20 May.',
      dialogue: [
        {
          speaker: 'Harshvardhan Rao',
          role: 'Managing Promoter, Deccan FinServe NBFC Ltd.',
          statement:
            'Think commercially! Our ₹250 Cr bond issue needs a clean report by 20 May. Take the extra ₹25 Lakh Success Fee—just sign off without wasting time on RN-01’s IT/NPA review notes!',
        },
      ],
      prompt: 'How must the Engagement Partner and EQCR respond to the contingent fee addendum?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject the ₹25.00 Lakh contingent Success Fee immediately: tying remuneration to an unmodified opinion creates an insurmountable Self-Interest Threat under SA 220 and the ICAI Code of Ethics; record the refusal in EQCR working papers.',
        },
        {
          id: 'opt-b',
          text: 'Accept the ₹25.00 Lakh contingent Success Fee conditionally, provided the Engagement Quality Control Reviewer independently tests half of the 14 corporate borrower accounts and discloses the bonus fee inside Note 18 to the financial statements.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify the ₹25.00 Lakh bonus as an “Expedited Bond-Readiness Retainer” while silently maintaining the clean-opinion deadline condition, since relabeling contingent fees removes any ethical Self-Interest Threat under SQC 1.',
        },
        {
          id: 'opt-d',
          text: 'Defer accepting or rejecting the ₹25.00 Lakh fee addendum until after the audit report is signed on 20 May so the Engagement Partner can evaluate independence retrospectively once the bond prospectus closes.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa220-ex-03', 'sa220-ex-04'],
      weight: 1.5,
      standardReference: 'SA 220 & ICAI Code of Ethics (Self-Interest Threat)',
      debriefExplanation:
        'Under SA 220 and the ICAI Code of Ethics, contingent fees linked to an audit outcome create a prohibitive Self-Interest Threat that no safeguard (such as disclosure or renaming) can mitigate. The proposal must be declined immediately and documented in the quality file.',
      hints: {
        level1: 'Can fee relabeling or footnote disclosure cure a fee contingent on issuing a clean audit opinion?',
        level2: 'A fee tied to audit outcomes is a classic prohibited Self-Interest Threat under the ICAI Code of Ethics and SA 220.',
        level3: 'Reject the ₹25.00 Lakh Success Fee immediately and document the threat and refusal in the EQCR working papers.',
      },
    },
    {
      id: 'sa220-dec-04',
      stage: 'confrontation',
      title: 'EQCR Completion Gate & Open Review Note RN-01 (₹1.44 Cr NPA Override)',
      context:
        'The Promoter argues that Engagement Partner Kavita Deshmukh can sign and date the audit report on 20 May first, leaving Engagement Partner Meera Iyer (EQCR) and Neha Patil (CISA) to close Review Note RN-01 afterwards.',
      dialogue: [
        {
          speaker: 'Harshvardhan Rao',
          role: 'Managing Promoter, Deccan FinServe NBFC Ltd.',
          statement:
            'Sign and date the clean report today so we can file the prospectus! Your EQCR partner can finish reviewing RN-01’s ₹1.44 Cr NPA note next week internally.',
        },
      ],
      prompt: 'What does SA 220 require regarding report dating and open EQCR review notes?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse to date the auditor’s report until EQCR is completed under SA 220: CISA testing and EQCR review must first resolve RN-01’s ₹1.44 Cr override (> ₹1.20 Cr OM) via client provision adjustment or SA 705 opinion modification.',
        },
        {
          id: 'opt-b',
          text: 'Date and release the clean auditor’s report on 20 May to meet the RBI bond window, provided Engagement Partner Meera Iyer completes her Engagement Quality Control Review within 15 days and archives the signed checklist in the firm’s permanent file.',
        },
        {
          id: 'opt-c',
          text: 'Date the report immediately with an Unmodified Opinion and mention Review Note RN-01 in an Other Matter paragraph stating that automated loan-engine controls will be audited during next year’s statutory engagement.',
        },
        {
          id: 'opt-d',
          text: 'Drop Review Note RN-01 without further CISA testing by asking the CFO for a written representation confirming the 14 corporate borrower accounts will remain performing assets throughout the next financial year.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa220-ex-03', 'sa220-ex-04'],
      weight: 1,
      standardReference: 'SA 220 (EQCR Timing & Difference of Opinion) & SA 705',
      debriefExplanation:
        'SA 220 explicitly prohibits the Engagement Partner from dating the auditor’s report until the Engagement Quality Control Review has been completed. Moreover, because RN-01’s ₹1.44 Cr NPA override exceeds Overall Materiality (₹1.20 Cr), the misstatement must either be adjusted or lead to an SA 705 modified opinion.',
      hints: {
        level1: 'Check when an Engagement Partner is permitted to date the auditor’s report relative to EQCR completion.',
        level2: 'RN-01’s ₹1.44 Cr unprovided loss exceeds ₹1.20 Cr OM—can it be postponed after report dating?',
        level3: 'Do NOT date the report until CISA validation and EQCR are completed and RN-01 is resolved (adjustment or SA 705 qualification).',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Inspect quality control records across Independence Declarations, Group Structure, Fee Terms, and Review Notes, then document structured SA 220 quality findings.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 'sa220-smp-01',
        referenceCode: 'QC-IND-C',
        area: 'Partner Independence',
        description: 'Engagement Partner Siddharth Joshi (Partner C) — Form QC-IND-26 Verification',
        recordedAmountLabel: 'Pending Group Check',
        vouchingResult:
          'EXCEPTION: While EX-01 notes Nil direct shares in Deccan FinServe, cross-checking EX-02 (spouse Ananya Joshi holds 15,000 shares, Face Value ₹1,50,000) with EX-04 (Deccan Infrastructure Holdings Ltd. is 68% parent company) reveals a disqualifying indirect holding exceeding the ₹1,00,000 relative face-value threshold.',
        linkedExhibitId: 'sa220-ex-02',
        hasException: true,
      },
      {
        id: 'sa220-smp-02',
        referenceCode: 'QC-IND-A',
        area: 'Partner Independence',
        description: 'Engagement Partner Vikram Kulkarni (Partner A) — Direct Shareholding Check',
        recordedAmountLabel: '2,500 Shares (MV ₹6.50L)',
        vouchingResult:
          'EXCEPTION: Directly owns 2,500 equity shares in audit client Deccan FinServe NBFC Ltd. (EX-02); directly disqualified under SA 220 and Companies Act Sec. 141(3)(d).',
        linkedExhibitId: 'sa220-ex-02',
        hasException: true,
      },
      {
        id: 'sa220-smp-03',
        referenceCode: 'QC-FEE-01',
        area: 'Fee & Ethics Check',
        description: 'Promoter Addendum — ₹25.00L Fixed vs. ₹25.00L Contingent Bonus',
        recordedAmountLabel: '100% Contingent Fee',
        vouchingResult:
          'EXCEPTION: Contingent ₹25.00L bonus tied to an Unmodified Opinion by 20 May equals 100% of fixed fee (EX-03), creating an insurmountable Self-Interest Threat under SA 220 & ICAI Code of Ethics.',
        linkedExhibitId: 'sa220-ex-03',
        hasException: true,
      },
      {
        id: 'sa220-smp-04',
        referenceCode: 'QC-RN-01',
        area: 'IT & EQCR Review Note',
        description: 'Core Loan Engine NPA Override — 14 Corporate Borrower Accounts',
        recordedAmountLabel: '₹14.40 Cr (₹0.00 Cr Prov.)',
        vouchingResult:
          'EXCEPTION: 14 manually overridden accounts carry ₹0.00 Cr vs. 10% substandard baseline (₹1.44 Cr > ₹1.20 Cr OM). Requires CISA testing (Neha Patil) and EQCR completion (Engagement Partner Meera Iyer) prior to report dating.',
        linkedExhibitId: 'sa220-ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'sa220-fnd-01',
        title: 'Finding 1 — Partner Independence & Holding-Company Screening',
        prompt:
          'Document the results of cross-checking EX-01, EX-02, and EX-04 across partner candidates.',
        conditionPlaceholder: 'State direct and indirect/spouse holdings found across EX-01, EX-02 & EX-04...',
        criteriaPlaceholder: 'Cite SA 220 and Companies Act Sec. 141(3)(d)...',
        effectPlaceholder: 'Identify which partners are disqualified and who leads the engagement...',
        modelCondition:
          'EX-02 discloses Engagement Partner Vikram Kulkarni’s direct 2,500 shares in Deccan FinServe AND Engagement Partner Siddharth Joshi’s spouse holding 15,000 shares (₹1,50,000 face value) in Deccan Infrastructure Holdings Ltd., revealed by EX-04 to be the 68% holding company.',
        modelCriteria:
          'SA 220 independence rules and Companies Act, 2013 Sec. 141(3)(d) prohibit partner/relative securities exceeding prescribed limits in the client or its holding/subsidiary/associate company.',
        modelEffect:
          'Disqualify both Engagement Partner Vikram Kulkarni and Engagement Partner Siddharth Joshi; appoint clean, competent Engagement Partner Kavita Deshmukh as Engagement Partner.',
      },
      {
        id: 'sa220-fnd-02',
        title: 'Finding 2 — Contingent Fee Addendum & Unresolved EQCR Review Notes (RN-01 / RN-02)',
        prompt:
          'Document the ethical fee issue in EX-03 and technical review issues in EX-04 prior to sign-off.',
        conditionPlaceholder: 'State contingent bonus terms (EX-03) and RN-01/RN-02 review status (EX-04)...',
        criteriaPlaceholder: 'Cite SA 220 EQCR timing/competence rules & ICAI Code of Ethics...',
        effectPlaceholder: 'State action required on ₹25L fee, ₹1.44 Cr NPA override, and report dating...',
        modelCondition:
          'EX-03 proposes a ₹25.00L contingent bonus (100% of fixed fee) for a clean opinion by 20 May without finishing RN-01 (₹14.40 Cr loan-engine override needing ₹1.44 Cr provision > ₹1.20 Cr OM); RN-02 shows Senior Rohan lacked ITGC training.',
        modelCriteria:
          'ICAI Code of Ethics prohibits contingent fees (Self-Interest Threat); SA 220 mandates appropriate IT competence (CISA specialist) and prohibits dating the auditor’s report until EQCR is completed.',
        modelEffect:
          'Reject the ₹25.00L contingent fee formally, assign Neha Patil (CISA) to test RN-01, keep Rohan on supervised vouching, and prohibit dating the report until EQCR signs off on the ₹1.44 Cr adjustment or SA 705 modification.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'sa220-wq-01',
      title: 'Staffing Justification Memo & Formal SA 220 EQCR Review Notes',
      prompt:
        'Prepare a structured Engagement Quality Control Memo & Formal Review Notes for the Deccan FinServe NBFC Ltd. file (FY 2025–26): (1) justify your final 4-role staffing selection across Engagement Partner, EQCR, IT Audit Specialist, and Fieldwork Lead—explaining why two partner candidates were excluded based on cross-exhibit independence findings; and (2) issue formal Review Notes addressing the Promoter’s fee addendum (EX-03), the automated loan-engine NPA override (RN-01), supervision of junior staff (RN-02), and the SA 220 rule governing report dating.',
      guidanceNote:
        'Keep language clear and authoritative at CA Intermediate level: reference EX-01/EX-02/EX-04 for each staffing decision, quantify the contingent fee and RN-01 provision impacts against OM (₹1.20 Cr), and mark statutory threshold assumptions where appropriate.',
      recommendedWords: '200–300 words',
      minWordCount: 140,
      modelAnswer: [
        'MEMORANDUM — SA 220 ENGAGEMENT STAFFING JUSTIFICATION & EQCR REVIEW NOTES',
        'Client: Deccan FinServe NBFC Ltd. (FY 2025–26) | Overall Materiality: ₹1.20 Cr (5% of ₹24.00 Cr Draft PBT)',
        '1. Engagement Team Staffing Justification (SA 220 Competence & Independence):',
        '• Engagement Partner — Engagement Partner Kavita Deshmukh: Holds 15 yrs NBFC/RBI audit experience and a completely clean Form QC-IND-26 declaration. Both Engagement Partner Vikram Kulkarni (direct 2,500 shares in client) and Engagement Partner Siddharth Joshi (indirect conflict discovered by cross-checking EX-02 spouse holding of 15,000 shares / ₹1,50,000 face value in Deccan Infrastructure Holdings Ltd. against EX-04 showing it as the 68% holding company, exceeding the ₹1,00,000 Sec. 141(3)(d) relative limit) are disqualified under SA 220 and Companies Act, 2013.',
        '• EQCR Partner — Engagement Partner Meera Iyer: 18 yrs quality experience with zero fieldwork involvement, ensuring objective pre-sign-off evaluation.',
        '• IT Audit Specialist — Neha Patil, CISA: Required under SA 220 team competence to audit automated 90+ DPD NPA engine controls flagged in RN-01.',
        '• Fieldwork Lead — Rohan Mehta: Assigned strictly to supervised routine vouching/sampling (RN-02), not ITGC controls.',
        '2. Formal Quality & EQCR Review Notes:',
        '• RN-FEE (Contingent Fee Refusal): Management’s proposed ₹25.00 Lakh “Success Fee” (100% of the ₹25.00 Lakh fixed fee in EX-03) contingent on an unmodified opinion creates an insurmountable Self-Interest Threat under SA 220 and ICAI Code of Ethics. Formally rejected and logged.',
        '• RN-01 & Report-Dating Gate: Automated NPA overrides on 14 borrower accounts (₹14.40 Cr) carry ₹0.00 Cr vs. the 10% substandard policy baseline = ₹1.44 Cr omitted provision (> ₹1.20 Cr OM). Under SA 220, Engagement Partner Kavita Deshmukh must NOT date the auditor’s report until CISA testing and Engagement Partner Meera Iyer’s EQCR review confirm either booking the ₹1.44 Cr adjustment or issuing a modified opinion under SA 705.',
      ],
      keyTerms: [
        { term: 'Kavita Deshmukh', aliases: ['Kavita'], rubricPointId: 'sa220-r1', minOccurrences: 1 },
        { term: 'Siddharth Joshi', aliases: ['holding company', '1,50,000'], rubricPointId: 'sa220-r1', minOccurrences: 1 },
        { term: 'Meera Iyer', aliases: ['EQCR'], rubricPointId: 'sa220-r2', minOccurrences: 1 },
        { term: 'Self-Interest Threat', aliases: ['contingent fee', '25.00'], rubricPointId: 'sa220-r3', minOccurrences: 1 },
        { term: '1.44', aliases: ['1.44 Cr', '1.44 Crore'], rubricPointId: 'sa220-r4', minOccurrences: 1 },
        { term: 'SA 220', rubricPointId: 'sa220-r3', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'sa220-r1',
          criterion: 'Direct & Indirect Independence Screening (Vikram & Siddharth Excluded)',
          detail:
            'Excludes Vikram (direct shares) AND Siddharth (cross-checking EX-02 spouse ₹1.50L FV holding in Deccan Infrastructure Holdings Ltd. with EX-04 68% parent company) and appoints Engagement Partner Kavita Deshmukh.',
          maxPoints: 7,
        },
        {
          id: 'sa220-r2',
          criterion: 'Competence & Objectivity Across EQCR, CISA & Fieldwork Lead',
          detail:
            'Assigns Engagement Partner Meera Iyer (objective EQCR), Neha Patil CISA (automated NPA engine per RN-01), and Rohan Mehta (supervised vouching per RN-02).',
          maxPoints: 6,
        },
        {
          id: 'sa220-r3',
          criterion: 'Contingent ₹25L Fee Rejection (100% Self-Interest Threat)',
          detail:
            'Rejects the ₹25.00L bonus (100% of ₹25.00L fixed fee) as an insurmountable Self-Interest Threat under SA 220 & ICAI Code of Ethics.',
          maxPoints: 6,
        },
        {
          id: 'sa220-r4',
          criterion: 'EQCR Completion Gate & ₹1.44 Cr NPA Override Resolution',
          detail:
            'Quantifies RN-01’s ₹1.44 Cr provision (> ₹1.20 Cr OM) and enforces SA 220 prohibition on dating the report until EQCR is complete.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Split your memo into two clean parts: (1) 4-Role Staffing + Independence Exclusions, and (2) Review Notes on Fee Addendum + RN-01/RN-02.',
        level2:
          'Cite EX-02 + EX-04 for Siddharth’s holding-company conflict, and connect RN-01 (₹1.44 Cr > ₹1.20 Cr OM) to the SA 220 report-dating prohibition.',
        level3:
          'Ensure exact figures appear: ₹1.20 Cr OM, ₹1.50L FV spouse holding in 68% parent, ₹25.00L contingent fee (100%), and ₹1.44 Cr unprovided NPA loss.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'sa220-iss-01',
      title: 'Cross-Exhibit Twist — Indirect Financial Interest of Partner C (Engagement Partner Siddharth Joshi)',
      summary:
        'Cross-checked EX-01 (HR pre-screen noting zero direct client shares) with EX-02 (spouse holding 15,000 shares / ₹1,50,000 face value in Deccan Infrastructure Holdings Ltd.) and EX-04 (showing that company holds 68% of Deccan FinServe NBFC Ltd.), uncovering a disqualifying holding-company interest under SA 220 and Sec. 141(3)(d).',
      provingExhibitIds: ['sa220-ex-01', 'sa220-ex-02', 'sa220-ex-04'],
      standardReference: 'SA 220 & Companies Act, 2013 Sec. 141(3)(d)',
      detectionDecisionIds: ['sa220-dec-01'],
      detectionRequiredExhibitIds: ['sa220-ex-01', 'sa220-ex-02', 'sa220-ex-04'],
    },
    {
      id: 'sa220-iss-02',
      title: 'Competent 4-Role Team Assembly & Contingent ₹25.00 Lakh Fee Rejection',
      summary:
        'Assembled Kavita Deshmukh (Partner), Meera Iyer (EQCR), Neha Patil CISA (IT Specialist), and Rohan Mehta (supervised Fieldwork Lead), while rejecting the 100% contingent ₹25.00 Lakh Success Fee (EX-03) as an insurmountable Self-Interest Threat.',
      provingExhibitIds: ['sa220-ex-01', 'sa220-ex-03', 'sa220-ex-04'],
      standardReference: 'SA 220 & ICAI Code of Ethics (Self-Interest Threat)',
      detectionCalculationIds: ['sa220-calc-02'],
      detectionDecisionIds: ['sa220-dec-02', 'sa220-dec-03'],
    },
    {
      id: 'sa220-iss-03',
      title: 'EQCR Completion Gate & Review Note RN-01 (₹1.44 Cr NPA Provision Override)',
      summary:
        'Computed ₹1.20 Cr Overall Materiality (EX-04) and ₹1.44 Cr unprovided loss on 14 overridden loans (10% × ₹14.40 Cr), enforcing the SA 220 rule prohibiting report dating until CISA testing and EQCR sign-off are completed.',
      provingExhibitIds: ['sa220-ex-04', 'sa220-ex-03'],
      standardReference: 'SA 220 (EQCR Timing) & SA 705',
      detectionCalculationIds: ['sa220-calc-01', 'sa220-calc-03'],
      detectionDecisionIds: ['sa220-dec-04'],
    },
  ],

  followUpQuestions: [
    {
      id: 'sa220-fu-01',
      question:
        'Under SA 220 and Section 141(3)(d) of the Companies Act, 2013, why can an apparently spotless candidate with zero direct shares in the audit client still be disqualified after reviewing family and group disclosures?',
      standardReference: 'SA 220 & Companies Act, 2013 Sec. 141(3)(d)',
      suggestedAnswer:
        'Independence restrictions extend beyond direct shares held by the partner in the client itself: they also cover securities held in the client’s holding, subsidiary, or associate companies, and apply to relatives holding securities above the statutory face-value threshold (₹1,00,000). Here, Engagement Partner Siddharth Joshi’s spouse held ₹1,50,000 face value in the 68% holding company, creating a disqualifying indirect financial interest.',
    },
    {
      id: 'sa220-fu-02',
      question:
        'Why does SA 220 / ICAI Code of Ethics strictly forbid accepting a contingent “Success Fee” linked to issuing an Unmodified Opinion, even if disclosed in the notes or reviewed by an EQCR?',
      standardReference: 'SA 220 & ICAI Code of Ethics (Self-Interest Threat)',
      suggestedAnswer:
        'A contingent fee dependent on the outcome of the audit creates a severe Self-Interest Threat because the auditor’s financial reward depends on avoiding a qualified or adverse opinion. Because no safeguard—including EQCR review or note disclosure—can reduce this threat to an acceptable level, the fee must be declined outright.',
    },
    {
      id: 'sa220-fu-03',
      question:
        'Can an Engagement Partner sign and date the auditor’s report before the Engagement Quality Control Review (EQCR) is completed when a bond prospectus deadline is urgent?',
      standardReference: 'SA 220 (Engagement Quality Control Review)',
      suggestedAnswer:
        'No. SA 220 requires that for audits subject to EQCR, the Engagement Partner shall NOT date the auditor’s report until the completion of the engagement quality control review, including resolving significant judgments and review notes such as RN-01’s ₹1.44 Cr NPA override.',
    },
  ],
};
