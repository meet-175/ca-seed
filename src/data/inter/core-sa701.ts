import type { InterCaseDefinition } from './types';

export const CORE_SA701_CASE: InterCaseDefinition = {
  id: 'core-sa701',
  clientId: 'sa701',
  caseCode: 'INT-SA701-706',
  mode: 'inter',
  title: 'SA 701 & SA 706 — The KAM & EOM Builder',
  subtitle:
    'Separating Key Audit Matters (SA 701), Going Concern Sections (SA 570), Emphasis of Matter (SA 706) & Opinion Modifications (SA 705)',
  auditType:
    'Statutory Audit Report Assembly — Listed Company (SA 701, SA 706, SA 570 & SA 705)',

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
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Quick Concept Refresher — SA 701, SA 706, SA 570 & SA 705',
      penaltyPoints: 3,
      summary:
        'Use this plain-language guide if you want a quick recap of how matters are sorted across sections of a listed company’s Independent Auditor’s Report.',
      keyPoints: [
        'Key Audit Matters (SA 701): Mandatory for listed entities. Selected from matters communicated with Those Charged With Governance (TCWG / Audit Committee) that required significant auditor attention—such as high estimation uncertainty, significant risks, or major events. Always explain WHY it was most significant and HOW it was audited.',
        'Material Uncertainty Related to Going Concern (SA 570): When events cast significant doubt on going concern AND Note disclosures are adequate, report it in its OWN separate section titled “Material Uncertainty Related to Going Concern”. NEVER place Going Concern inside an Emphasis of Matter (SA 706), and do NOT describe it inside the KAM section—only cross-reference it from the KAM intro.',
        'Emphasis of Matter (SA 706): Draws users’ attention to a matter ALREADY properly presented or disclosed in the financial statements that is fundamental to users’ understanding. An EOM can ONLY be used if the matter is NOT a modification (SA 705) and NOT a KAM (SA 701). It MUST explicitly state: “Our opinion is not modified in respect of this matter.”',
        'Modified Opinion (SA 705): If financial statements contain an uncorrected material misstatement (e.g., an enforceable probable liability omitted from provisions), issue a Qualified or Adverse Opinion under SA 705. Neither an EOM nor a KAM can ever replace a required modification.',
      ],
      references: [
        'SA 701 (Communicating Key Audit Matters in the Independent Auditor’s Report)',
        'SA 706 (Emphasis of Matter Paragraphs and Other Matter Paragraphs)',
        'SA 570 (Going Concern)',
        'SA 705 (Modifications to the Opinion)',
        'SA 320 (Materiality in Planning and Performing an Audit)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate routine operating files (payroll, small office leases, CSR logistics) from documents that change the financial statements or audit report sections.',
        level2:
          'Do not read Note 19 in isolation—compare what Note 19 claims about pending tax orders with Item 4 of the Audit Committee Minutes and the quarterly rows in the FY 2026–27 Cash-Flow Forecast.',
        level3:
          'Flag EX-01 (Audit Committee Minutes), EX-02 (FS & Notes), EX-03 (Draft Audit Report V1), EX-04 (Cash-Flow Forecast), EX-05 (Valuation & Risk Workpaper), and EX-08 (CFO Emails). Leave EX-06 (Payroll/Lease) and EX-07 (CSR/AGM Memo) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Start with Draft Profit Before Tax from EX-02 and apply the engagement’s PBT materiality percentage noted in the Briefing / EX-05.',
        level2:
          'Remember: Going Concern uncertainty is NOT an Emphasis of Matter under SA 706, and a matter that qualifies as a KAM cannot also sit in an EOM.',
        level3:
          'Overall Materiality = 5% × ₹64.00 Cr = ₹3.20 Cr. Derivatives = KAM (SA 701); Loan Recall / Going Concern = separate SA 570 section; Bengaluru Flood (Note 28) = EOM (SA 706); Payroll = working paper only.',
      },
      testing: {
        level1:
          'Check every quarterly cash flow row in EX-04 carefully, including rows outside core operations and debt service.',
        level2:
          'Reconcile the 4 quarterly statutory instalments in EX-04 (₹2.70 Cr × 4) with Item 4 of EX-01 and Note 19 of EX-02.',
        level3:
          'H1 Cash Shortfall = ₹38.00 + (₹22.50 + ₹24.50) − (₹58.00 + ₹54.00) − (₹2.70 + ₹2.70) = ₹32.40 Cr deficit. Unprovided Order CT-409 = ₹10.80 Cr, reducing Draft PBT from ₹64.00 Cr to ₹53.20 Cr and requiring a Qualified Opinion under SA 705.',
      },
      confrontation: {
        level1:
          'Management’s convenience or lender optics cannot override mandatory audit report structure or accounting adjustments.',
        level2:
          'Check whether SA 570 allows hiding Going Concern inside an EOM, whether SA 706 allows dropping the non-modification line, and whether SA 706/701 can ever replace an SA 705 modification.',
        level3:
          'Reject all three CFO requests: keep Going Concern in its own SA 570 section, keep the SA 706 non-modification sentence in EOM (Note 28), and issue a SA 705 Qualified Opinion (cross-referenced from KAM) for the unrecorded ₹10.80 Cr Order CT-409 liability.',
      },
      'written-report': {
        level1:
          'Draft each required section cleanly with exact Note references: Note 2.4 for Going Concern, Note 11 for Derivatives KAM, and Note 28 for the Bengaluru flood EOM.',
        level2:
          'Check that your KAM opening paragraph cross-references both the Basis for Qualified Opinion section and the Material Uncertainty Related to Going Concern section without describing them inside KAM.',
        level3:
          'Include “Our opinion is not modified in respect of this matter” in both the SA 570 Going Concern section and the SA 706 Emphasis of Matter section, and structure the Derivatives KAM with both “Why the matter is a KAM” and “How our audit addressed the matter”.',
      },
    },
  },

  briefing: {
    clientName: 'Orion Capital Listed Ltd.',
    entityProfile:
      'LSE/MSE Listed Corporate & Infrastructure Finance Company · ₹440.00 Cr Total Income · ₹64.00 Cr Draft PBT · Mumbai',
    roleTitle: 'Audit Senior — Statutory Financial Statement Reporting Desk',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 701 — Communicating Key Audit Matters in the Independent Auditor’s Report',
      'SA 706 — Emphasis of Matter Paragraphs and Other Matter Paragraphs in the Independent Auditor’s Report',
      'SA 570 — Going Concern (Separate Material Uncertainty Section)',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
      'SA 320 — Materiality in Planning and Performing an Audit & SA 540 — Auditing Accounting Estimates',
      'AS 29 / Ind AS 37 (Provisions & Contingent Liabilities) & AS 4 / Ind AS 10 (Events After the Reporting Period)',
    ],
    background: [
      'You are reviewing the final audit file of Orion Capital Listed Ltd. (a fictional listed corporate finance entity) for the financial year ended 31 March 2026, ahead of the scheduled report signing on 22 May 2026.',
      'During the year, Orion Capital reported Total Income of ₹440.00 Cr and Draft Profit Before Tax (PBT) of ₹64.00 Cr on a Balance Sheet footing of ₹2,840.00 Cr. Following a 18 February 2026 loan recall notice on its ₹420.00 Cr consortium term facility, an external specialist review of ₹85.00 Cr Level-3 derivatives, and an April 2026 flash flood at its Bengaluru regional hub, the junior audit associate prepared Draft Independent Auditor’s Report V1 (EX-03).',
      'Your firm’s engagement planning methodology sets Overall Materiality at 5% of Draft PBT, Performance Materiality at 75% of Overall Materiality, and the Clearly Trivial Threshold at 5% of Overall Materiality [Firm Methodology Benchmarks].',
      'Read all eight exhibits in the file carefully—some are routine working schedules, while others require cross-checking against each other—to verify the numbers, decide the proper audit opinion and report structure, handle CFO pushback, and draft the corrected report sections.',
    ],
    objectives: [
      'Distinguish genuine audit evidence in the file from routine, immaterial working papers.',
      'Apply SA 320 materiality and verify cash-flow and liability figures across the financial statement notes, governance minutes, and forecast schedules.',
      'Correctly route each audit matter into its proper report section—Key Audit Matters (SA 701), Material Uncertainty Related to Going Concern (SA 570), Emphasis of Matter (SA 706), or a Modified Opinion (SA 705) if any unadjusted misstatement exists.',
      'Respond professionally to CFO pushback and draft compliant Material Uncertainty, Key Audit Matter, and Emphasis of Matter sections.',
    ],
    financialSnapshot: [
      {
        label: 'Total Income / Draft PBT',
        value: '₹440.00 / ₹64.00 Cr',
        sublabel: 'FY 2025–26 Draft P&L (EX-02)',
      },
      {
        label: 'Level-3 Derivatives Portfolio',
        value: '₹85.00 Cr',
        sublabel: 'Unquoted Forex Swaps (Note 11)',
      },
      {
        label: 'Recalled Consortium Facility',
        value: '₹420.00 Cr',
        sublabel: 'Notice 18 Feb 2026 · DSCR 0.88x',
      },
      {
        label: 'Closing Cash (31 Mar 2026)',
        value: '₹38.00 Cr',
        sublabel: 'Total Assets ₹2,840.00 Cr',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Check the associate’s draft report carefully against the underlying files—and do not accept any note at face value until you compare it against the Audit Committee minutes and next year’s cash-flow budget. Every rupee across the binder should tell one consistent story."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Audit Committee Minutes — 48th Meeting (Pre-Sign-Off Review)',
      category: 'Governance Minutes',
      date: '14 May 2026',
      kind: 'document',
      issuer: 'Company Secretary & Audit Committee — Orion Capital Listed Ltd.',
      referenceNo: 'OCLL-AC-MIN-48',
      isKeyEvidence: true,
      evidenceRationale:
        'Essential governance evidence: records Audit Committee discussion of Level-3 derivatives valuation sensitivity (₹85.00 Cr), consortium loan recall (₹420.00 Cr), Bengaluru hub flash flood (12 April 2026), AND under Item 4 reveals that stay on Statutory Order CT-409/2025-26 (₹10.80 Cr) was vacated on 24 March 2026 with management electing not to appeal further and to pay quarterly instalments.',
      summary:
        'Approved minutes of the 48th Audit Committee meeting reviewing FY 2025–26 financial close, treasury valuation, lender negotiations, legal/statutory orders, and post-year-end branch disruptions.',
      sections: [
        {
          heading: 'Item 1 — Financial Close Summary & Treasury Valuation (Note 11)',
          paragraphs: [
            'CFO Rajeshwar Menon tabled the draft FY 2025–26 financial statements showing Total Income of ₹440.00 Cr (Interest & Fee Income ₹412.00 Cr; Net Treasury & Derivatives Gain ₹28.00 Cr), Total Expenses of ₹376.00 Cr, and Draft Profit Before Tax of ₹64.00 Cr.',
            'Treasury Head Vikram Kulkarni presented the valuation memo for ₹85.00 Cr of unquoted cross-currency swaps and interest-rate collars (Note 11). Because these contracts lack active market quotes, management relied on an internal discounted cash-flow and volatility surface model. Sensitivity analysis confirmed that a ±150 bps shift in credit spread and implied volatility alters fair value by +₹9.40 Cr / −₹11.20 Cr.',
            'Audit Committee Chair Meera Deshpande noted that the external auditor engaged a valuation specialist whose independent fair-value range (₹81.80 Cr to ₹86.40 Cr) encompassed the carrying amount.',
          ],
        },
        {
          heading: 'Item 2 — Consortium Term Loan Recall & Restructuring Update (Note 2.4)',
          paragraphs: [
            'The Committee reviewed the 18 February 2026 covenant-breach and loan-recall notice issued by the lead consortium bank covering ₹420.00 Cr of senior term debt after full-year DSCR fell to 0.88x against the contractual facility covenant of 1.10x.',
            'Management confirmed that scheduled debt service obligations in H1 FY 2026–27 total ₹112.00 Cr against ₹38.00 Cr opening cash. The consortium granted an interim standstill until 30 June 2026 while a formal restructuring term sheet is placed before bank credit committees. The Board approved full disclosure of this material uncertainty in Note 2.4.',
          ],
        },
        {
          heading: 'Item 3 — Post-Balance-Sheet Flash Flood at Bengaluru Hub (Note 28)',
          paragraphs: [
            'Management briefed the Committee on the 12 April 2026 flash flood at the Bengaluru Regional Treasury & Branch Hub. Physical hardware and archive damage totalled ₹6.50 Cr. On 04 May 2026, the insurer issued a signed loss-assessment acceptance letter settling ₹5.40 Cr, leaving a net uninsured deductible and relocation cost of ₹1.10 Cr. Cloud disaster-recovery servers restored client operations within 48 hours.',
          ],
        },
        {
          heading: 'Item 4 — Routine Legal & Statutory Assessment Update (Order CT-409/2025-26)',
          paragraphs: [
            'General Counsel reported that the Commercial Tax Appellate Authority heard the Company’s stay application on 24 March 2026 regarding Assessment Order CT-409/2025-26 (comprising ₹9.60 Cr principal tax demand plus ₹1.20 Cr confirmed penalty, totalling ₹10.80 Cr). The Appellate Authority dismissed the stay application on 24 March 2026 and upheld enforceability.',
            'To avoid prolonged litigation and lender concern, the Executive Management Committee resolved on 02 April 2026 not to prefer a higher writ appeal and instead accepted a 4-instalment payment schedule of ₹2.70 Cr per quarter during FY 2026–27 (commencing Q1). CFO Menon noted that quarterly cash payouts are incorporated into the FY 2026–27 Cash-Flow Forecast.',
          ],
        },
        {
          heading: 'Item 5 — Other Administrative Matters',
          paragraphs: [
            'The Committee noted routine Corporate Social Responsibility (CSR) school lab disbursements of ₹0.35 Cr during Q4 and fixed Annual General Meeting dates for August 2026.',
          ],
        },
      ],
      footerNote:
        'Certified extract from the Minute Book of Orion Capital Listed Ltd. (Signed by Committee Chair Meera Deshpande on 14 May 2026).',
    },
    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Extracts from Draft Financial Statements & Notes to Accounts (31 March 2026)',
      category: 'Financial Statements & Notes',
      date: '15 May 2026',
      kind: 'document',
      issuer: 'Finance & Accounts Department — Orion Capital Listed Ltd.',
      referenceNo: 'OCLL-FS-FY26-DRAFT',
      isKeyEvidence: true,
      evidenceRationale:
        'Primary financial statement baseline establishing Draft PBT ₹64.00 Cr, complete Note 2.4 Going Concern disclosure, complete Note 11 Derivatives disclosure, complete Note 28 Bengaluru Flood disclosure, AND containing a false/omitted liability statement in Note 19 (claiming Order CT-409 is stayed with ₹0.00 Cr provision).',
      summary:
        'Management’s draft Statement of Profit & Loss, Balance Sheet summary, and Notes 2.4, 11, 19, and 28 prepared for statutory audit sign-off.',
      sections: [
        {
          heading: '1. Draft Statement of Profit & Loss (FY 2025–26, in ₹ Crore)',
          paragraphs: [
            'Interest & Fee Income: ₹412.00 Cr | Net Treasury & Derivatives Gain: ₹28.00 Cr → Total Income: ₹440.00 Cr.',
            'Finance Costs: ₹248.00 Cr | Employee Benefits & Admin Expenses (incl. ₹48.00 Cr payroll, ₹0.12 Cr branch lease, ₹0.35 Cr CSR): ₹92.00 Cr | Impairment & Provisions (₹35.60 Cr Loan ECL + ₹0.40 Cr municipal fee provision): ₹36.00 Cr → Total Expenses: ₹376.00 Cr.',
            'Draft Profit Before Tax (PBT): ₹64.00 Cr (Total Income ₹440.00 Cr minus Total Expenses ₹376.00 Cr).',
          ],
        },
        {
          heading: '2. Draft Balance Sheet Summary (As at 31 March 2026, in ₹ Crore)',
          paragraphs: [
            'Assets: Loans & Advances ₹2,590.00 Cr + Complex Level-3 Derivatives ₹85.00 Cr + Property, Equipment & Other Assets ₹127.00 Cr + Cash & Bank Balances ₹38.00 Cr = Total Assets ₹2,840.00 Cr.',
            'Equity & Liabilities: Total Equity ₹460.00 Cr + Recalled Consortium Term Loan ₹420.00 Cr + Other Borrowings & NCDs ₹1,740.00 Cr + Trade Payables & Other Liabilities (incl. ₹0.40 Cr municipal provision) ₹220.00 Cr = Total Equity & Liabilities ₹2,840.00 Cr.',
          ],
        },
        {
          heading: '3. Note 2.4 — Basis of Preparation & Going Concern Uncertainty',
          paragraphs: [
            'On 18 February 2026, the Company received a covenant breach and recall notice from its lead consortium bank covering ₹420.00 Cr of senior borrowings after the Company’s DSCR declined to 0.88x (covenant requirement: 1.10x). Scheduled debt service over H1 FY 2026–27 amounts to ₹112.00 Cr against opening cash of ₹38.00 Cr.',
            'Management is in advanced restructuring discussions with the consortium and holds an interim standstill waiver valid through 30 June 2026. Although the financial statements have been prepared on a going concern basis, failure to execute final restructuring documentation by 30 June 2026 indicates that a material uncertainty exists that may cast significant doubt on the Company’s ability to continue as a going concern.',
          ],
        },
        {
          heading: '4. Note 11 — Complex Financial Derivatives (Level-3 Fair Value)',
          paragraphs: [
            'Derivatives held for risk management include unquoted cross-currency swaps and interest-rate collars carried at ₹85.00 Cr using internal discounted cash-flow valuation models with unobservable counterparty credit spreads and volatility curves. A ±150 bps stress in key unobservable inputs changes fair value by +₹9.40 Cr / −₹11.20 Cr.',
          ],
        },
        {
          heading: '5. Note 19 — Provisions & Contingent Liabilities',
          paragraphs: [
            'Recorded Provisions as at 31 March 2026 consist solely of ₹0.40 Cr for routine municipal assessment fees. No provision has been recognised for Commercial Tax Demand Order CT-409/2025-26.',
            'Management Disclosure in Note 19: “A commercial tax demand of ₹10.80 Cr (Order CT-409/2025-26) remains under appellate stay as at the reporting date. Based on management assessment, outflow of economic resources is not probable and no enforceable liability exists. Other minor vendor claims disclosed as contingent liabilities aggregate ₹4.80 Cr.”',
          ],
        },
        {
          heading: '6. Note 28 — Events After the Reporting Period (Non-Adjusting Event)',
          paragraphs: [
            'On 12 April 2026, flash flooding damaged server room infrastructure and physical archives at the Bengaluru Regional Hub, resulting in gross asset damage estimated at ₹6.50 Cr. On 04 May 2026, the Company received formal written claim acceptance from its insurer for ₹5.40 Cr, leaving an estimated net uninsured cost of ₹1.10 Cr to be recognised in FY 2026–27. Core operations continued uninterrupted via cloud backup.',
          ],
        },
      ],
      footerNote:
        'Note 2.4, Note 11, and Note 28 disclosures verified for accuracy and completeness; Note 19 subject to final legal and forecast cross-check.',
    },
    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Draft Independent Auditor’s Report (Associate Draft V1 — For Partner Review)',
      category: 'Draft Audit Report',
      date: '16 May 2026',
      kind: 'document',
      issuer: 'Audit Associate Draft — Engagement Team',
      referenceNo: 'WP-RPT-DRAFT-V1',
      isKeyEvidence: true,
      evidenceRationale:
        'Demonstrates multiple serious reporting violations that the student must diagnose and repair: (1) wrongly places Going Concern (Note 2.4) inside Emphasis of Matter instead of a separate SA 570 section, (2) omits the mandatory SA 706 “Our opinion is not modified in respect of this matter” statement, (3) uses generic boilerplate for Derivatives KAM lacking Why/How specifics, and (4) treats all matters under an Unmodified Opinion without evaluating Note 19 vs EX-01/EX-04.',
      summary:
        'Preliminary draft of the Independent Auditor’s Report prepared prior to manager/partner review. Contains structural placement and wording errors.',
      sections: [
        {
          heading: 'Opinion (Draft V1)',
          paragraphs: [
            'We have audited the financial statements of Orion Capital Listed Ltd. for the year ended 31 March 2026. In our opinion, the financial statements give a true and fair view in conformity with the accounting principles generally accepted in India.',
          ],
        },
        {
          heading: 'Emphasis of Matter (Draft V1)',
          paragraphs: [
            '1. Going Concern: We draw attention to Note 2.4 of the financial statements, which describes the consortium loan recall notice of ₹420.00 Cr and pending debt restructuring, indicating a material uncertainty that may cast significant doubt on the Company’s ability to continue as a going concern.',
            '2. Tax & Legal Note: We also draw attention to Note 19 describing pending commercial tax matters under Order CT-409/2025-26.',
            '[Associate Note: Left out “opinion is not modified” sentence pending partner sign-off and merged Note 28 Bengaluru flood reference elsewhere.]',
          ],
        },
        {
          heading: 'Key Audit Matters (Draft V1)',
          paragraphs: [
            'Valuation of Financial Instruments: We considered derivatives of ₹85.00 Cr and routine monthly payroll of ₹48.00 Cr as important matters during the audit. We obtained management representations and tested calculations on a sample basis.',
            '[Associate Note: Did not include separate SA 570 or Basis for Modification cross-references in KAM preamble.]',
          ],
        },
      ],
      footerNote:
        'INTERNAL WORKING DRAFT — NOT CLEARED FOR ISSUANCE.',
    },
    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'FY 2026–27 Cash-Flow Forecast & Debt Covenant Schedule (Status-Quo Basis)',
      category: 'Cash-Flow Forecast',
      date: '12 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves two critical facts across the file: (1) quantifies the exact H1 FY 2026–27 cash shortfall of ₹32.40 Cr (₹38.00 opening + ₹47.00 operating inflows − ₹112.00 scheduled debt service − ₹5.40 Q1/Q2 CT-409 instalments), and (2) explicitly schedules four quarterly cash payments of ₹2.70 Cr (₹10.80 Cr total) for “Statutory Instalments — Order CT-409/2025-26”, contradicting Note 19’s claim of an appellate stay and zero probable outflow.',
      summary:
        'Management-approved quarterly treasury cash-flow forecast for FY 2026–27 prior to final bank restructuring execution.',
      unitNote:
        'All figures in ₹ Crore. Opening Cash & Bank Balance as at 01 April 2026 = ₹38.00 Cr (reconciled to EX-02 Balance Sheet).',
      columns: [
        { key: 'quarter', label: 'Period', type: 'text', filterable: true },
        { key: 'category', label: 'Cash-Flow Stream', type: 'text', filterable: true },
        { key: 'amountCr', label: 'Cash Flow (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'cumCashCr', label: 'Quarter-End Cash (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'notes', label: 'Treasury Basis / Covenant Note', type: 'text' },
      ],
      rows: [
        {
          quarter: 'Opening (01 Apr)',
          category: 'Opening Cash Balance',
          amountCr: 38.0,
          cumCashCr: 38.0,
          notes: 'Matches EX-02 Balance Sheet Cash & Bank Balances (31 Mar 2026)',
        },
        {
          quarter: 'Q1 (Apr–Jun 26)',
          category: 'Operating Cash Inflow (Net)',
          amountCr: 22.5,
          cumCashCr: 60.5,
          notes: 'Loan interest collections net of Q1 staff & admin payouts',
        },
        {
          quarter: 'Q1 (Apr–Jun 26)',
          category: 'Consortium Debt Service',
          amountCr: -58.0,
          cumCashCr: 2.5,
          notes: 'Scheduled principal & interest before restructuring standstill expiry',
        },
        {
          quarter: 'Q1 (Apr–Jun 26)',
          category: 'Statutory Instalments — Order CT-409',
          amountCr: -2.7,
          cumCashCr: -0.2,
          notes: 'Instalment 1 of 4 agreed post stay dismissal (EX-01 Item 4)',
        },
        {
          quarter: 'Q2 (Jul–Sep 26)',
          category: 'Operating Cash Inflow (Net)',
          amountCr: 24.5,
          cumCashCr: 24.3,
          notes: 'Projected recoveries; H1 operating total = ₹47.00 Cr',
        },
        {
          quarter: 'Q2 (Jul–Sep 26)',
          category: 'Consortium Debt Service',
          amountCr: -54.0,
          cumCashCr: -29.7,
          notes: 'Scheduled Q2 repayment; H1 debt service total = ₹112.00 Cr',
        },
        {
          quarter: 'Q2 (Jul–Sep 26)',
          category: 'Statutory Instalments — Order CT-409',
          amountCr: -2.7,
          cumCashCr: -32.4,
          notes: 'Instalment 2 of 4; Cumulative H1 closing cash deficit = −₹32.40 Cr',
        },
        {
          quarter: 'Q3 (Oct–Dec 26)',
          category: 'Operating Cash Inflow (Net)',
          amountCr: 26.0,
          cumCashCr: -6.4,
          notes: 'Assumes steady loan book yield absent fresh NPA stress',
        },
        {
          quarter: 'Q3 (Oct–Dec 26)',
          category: 'Consortium Debt Service',
          amountCr: -48.0,
          cumCashCr: -54.4,
          notes: 'Scheduled Q3 repayment absent restructuring moratorium',
        },
        {
          quarter: 'Q3 (Oct–Dec 26)',
          category: 'Statutory Instalments — Order CT-409',
          amountCr: -2.7,
          cumCashCr: -57.1,
          notes: 'Instalment 3 of 4 under accepted Commercial Tax order',
        },
        {
          quarter: 'Q4 (Jan–Mar 27)',
          category: 'Operating Cash Inflow (Net)',
          amountCr: 29.0,
          cumCashCr: -28.1,
          notes: 'Projected year-end portfolio collections',
        },
        {
          quarter: 'Q4 (Jan–Mar 27)',
          category: 'Consortium Debt Service',
          amountCr: -45.0,
          cumCashCr: -73.1,
          notes: 'Scheduled Q4 debt obligation absent restructuring',
        },
        {
          quarter: 'Q4 (Jan–Mar 27)',
          category: 'Statutory Instalments — Order CT-409',
          amountCr: -2.7,
          cumCashCr: -75.8,
          notes: 'Instalment 4 of 4; Total FY 2026–27 CT-409 payout = ₹10.80 Cr',
        },
      ],
      footnote:
        'Summary Check: Opening ₹38.00 Cr + H1 Operating ₹47.00 Cr − H1 Debt ₹112.00 Cr − H1 Order CT-409 ₹5.40 Cr = −₹32.40 Cr (₹32.40 Cr H1 liquidity deficit). Full-year Order CT-409 schedule = 4 × ₹2.70 Cr = ₹10.80 Cr.',
    },
    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Audit Workpaper: Valuation Specialist Findings & Matter Register',
      category: 'Audit Workpapers',
      date: '15 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Summarises auditor specialist range for Level-3 derivatives (₹81.80–₹86.40 Cr; midpoint ₹84.10 Cr; variance ₹0.90 Cr < OM ₹3.20 Cr), audit hours spent, and verification status of every matter in the file without pre-labelling their report sections.',
      summary:
        'Neutral working paper tracking audit effort, specialist fair-value benchmarks, and open review items across engagement focus areas.',
      unitNote:
        'Engagement Materiality: Overall = ₹3.20 Cr (5% of ₹64.00 Cr Draft PBT) · Performance Materiality = ₹2.40 Cr · Clearly Trivial = ₹0.16 Cr.',
      columns: [
        { key: 'matterCode', label: 'Ref', type: 'text' },
        { key: 'area', label: 'Audit Matter', type: 'text', filterable: true },
        { key: 'amountCr', label: 'Recorded (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'auditHours', label: 'Audit Hrs', type: 'number', align: 'right' },
        { key: 'riskRating', label: 'Assessed Risk', type: 'text', filterable: true },
        { key: 'findingSummary', label: 'Fieldwork Outcome (Neutral Summary)', type: 'text' },
      ],
      rows: [
        {
          matterCode: 'M-01',
          area: 'Level-3 Forex & IR Derivatives (Note 11)',
          amountCr: 85.0,
          auditHours: 46,
          riskRating: 'Significant Risk',
          findingSummary:
            'Auditor specialist range ₹81.80–₹86.40 Cr (midpoint ₹84.10 Cr; diff ₹0.90 Cr < PM ₹2.40 Cr). ±150 bps sensitivity (+₹9.40 / −₹11.20 Cr) verified and disclosed in Note 11.',
        },
        {
          matterCode: 'M-02',
          area: 'Consortium Loan Recall & Going Concern (Note 2.4)',
          amountCr: 420.0,
          auditHours: 38,
          riskRating: 'Significant Risk',
          findingSummary:
            'Recall notice (DSCR 0.88x vs 1.10x) & interim standstill to 30 Jun 2026 inspected; H1 cash gap verified against EX-04; Note 2.4 disclosure complete.',
        },
        {
          matterCode: 'M-03',
          area: 'Bengaluru Regional Hub Flood (Note 28)',
          amountCr: 1.1,
          auditHours: 4,
          riskRating: 'Low / Routine Check',
          findingSummary:
            'Non-adjusting 12 Apr 2026 event: gross ₹6.50 Cr damage minus ₹5.40 Cr insurer acceptance = ₹1.10 Cr net impact (< PM). Fire report & insurer letter verified cleanly.',
        },
        {
          matterCode: 'M-04',
          area: 'Commercial Tax Order CT-409/2025-26 (Note 19)',
          amountCr: 0.0,
          auditHours: 14,
          riskRating: 'Open Manager Review',
          findingSummary:
            'Note 19 records ₹0.00 Cr (only ₹0.40 Cr municipal fee provided) and states stay active. Legal/AC file (EX-01) and Forecast (EX-04) await senior manager reconciliation.',
        },
        {
          matterCode: 'M-05',
          area: 'Monthly Staff Payroll Controls',
          amountCr: 48.0,
          auditHours: 6,
          riskRating: 'Low Risk',
          findingSummary:
            'Automated payroll reconciled to HR master across 410 staff; 0/40 sample exceptions; reconciles to EX-02 Admin/Employee costs.',
        },
        {
          matterCode: 'M-06',
          area: 'Regional Sales Desk Lease Renewal',
          amountCr: 0.12,
          auditHours: 1,
          riskRating: 'Clearly Trivial',
          findingSummary:
            'Annual lease below CTT (₹0.16 Cr); stamped agreement verified without exception.',
        },
      ],
      footnote:
        'Total engagement hours logged across listed areas = 109 hours. Partner review required before locking Draft Report V1.',
    },
    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Routine Payroll & Branch Office Lease Register Extract',
      category: 'Routine Working Paper',
      date: '10 May 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine distractor schedule: reconciles ₹48.00 Cr payroll and ₹0.12 Cr branch lease inside EX-02 Employee & Admin Expenses (₹92.00 Cr) with zero deviations. Routine low-risk items are neither KAMs, EOMs, nor report modifications.',
      summary:
        'Annual payroll summary and minor regional sales desk lease schedule extracted from ERP.',
      unitNote: 'Amounts in ₹ Crore. Reconciled to EX-02 Employee & Admin Expense line (₹92.00 Cr total).',
      columns: [
        { key: 'head', label: 'Expense Head', type: 'text' },
        { key: 'headcountOrTerm', label: 'Volume / Term', type: 'text' },
        { key: 'amountCr', label: 'FY 2025–26 (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'controlStatus', label: 'Control Testing Result', type: 'text' },
      ],
      rows: [
        {
          head: 'Monthly Staff Payroll (Salaries & Bonus)',
          headcountOrTerm: '410 Employees · 12 Cycles',
          amountCr: 48.0,
          controlStatus: '0/40 sample deviations; automated bank disbursement verified',
        },
        {
          head: 'Staff Welfare, Training & Gratuity Actuarial Accrual',
          headcountOrTerm: 'Full-Year Schedule',
          amountCr: 11.4,
          controlStatus: 'Actuarial report agreed cleanly',
        },
        {
          head: 'Regional Sales Desk Lease Renewal (Pune Desk)',
          headcountOrTerm: '11-Month Commercial Lease',
          amountCr: 0.12,
          controlStatus: 'Below CTT (₹0.16 Cr); 0/12 rent payment exceptions',
        },
        {
          head: 'Other Head-Office & Branch Operating Costs (incl. ₹0.35 Cr CSR)',
          headcountOrTerm: 'Branches & IT Ops',
          amountCr: 32.48,
          controlStatus: 'Vouched on sample basis; sum = ₹92.00 Cr total Admin & Staff',
        },
      ],
    },
    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'CSR Committee Grant Utilisation & AGM Venue Logistics Memo',
      category: 'Routine Corporate Memo',
      date: '09 May 2026',
      kind: 'document',
      issuer: 'Corporate Secretarial Desk — Orion Capital Listed Ltd.',
      referenceNo: 'OCLL-SEC-2026-19',
      isKeyEvidence: false,
      evidenceRationale:
        'Administrative distractor: confirms ₹0.35 Cr CSR grant utilisation and August 2026 AGM hotel arrangements; carries no misstatement or audit report significance.',
      summary:
        'Internal secretarial update on Q4 CSR school computer grant completion and AGM banquet hall booking.',
      sections: [
        {
          heading: '1. CSR Digital Classroom Grant',
          paragraphs: [
            'During Q4 FY 2025–26, the Company disbursed ₹0.35 Cr toward digital science labs in four government-aided secondary schools, already included within the ₹92.00 Cr Employee Benefits & Admin line of EX-02. Completion certificates are on file.',
          ],
        },
        {
          heading: '2. Annual General Meeting Logistics',
          paragraphs: [
            'The Company Secretary has provisionally reserved the Nariman Point Auditorium for 21 August 2026 for shareholder attendance and audio-visual streaming arrangements.',
          ],
        },
      ],
    },
    {
      id: 'ex-08',
      code: 'EX-08',
      title: 'Email Thread: CFO Rajeshwar Menon & Engagement Partner on Draft Report V1',
      category: 'Client Correspondence',
      date: '17 May 2026',
      kind: 'email',
      subject: 'RE: Orion Capital FY26 Draft Audit Report — Wording & Lender Optics',
      isKeyEvidence: true,
      evidenceRationale:
        'Reveals three client pressures directly violating SA 570, SA 706, and SA 705: (1) keeping Going Concern inside Emphasis of Matter, (2) deleting “Our opinion is not modified in respect of this matter”, and (3) disclosing Order CT-409 only via EOM/KAM note instead of booking the ₹10.80 Cr liability or facing qualification.',
      summary:
        'Pre-sign-off email chain in which CFO Menon asks the audit team to soften report headings, drop non-modification wording, and leave Order CT-409 unprovided.',
      thread: [
        {
          id: 'em-01',
          from: 'Rajeshwar Menon <r.menon@orioncapital.example>',
          to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
          cc: 'Audit Senior <audit.desk@deshmukhca.example>',
          timestamp: '17 May 2026 · 10:15 AM',
          body: [
            'Dear Arvind,',
            'We reviewed Draft Report V1 ahead of our consortium bank restructuring committee meeting. Two urgent requests from management:',
            'First, please retain Note 2.4 Going Concern inside the Emphasis of Matter paragraph as shown in Draft V1—putting a standalone bold “Material Uncertainty Related to Going Concern” heading triggers automated alerts with retail shareholders. While editing EOM, please also drop the sentence “Our opinion is not modified in respect of this matter,” as our Board feels it reads defensively.',
            'Second, regarding Order CT-409/2025-26 (₹10.80 Cr): booking an expense provision now cuts our PBT from ₹64.00 Cr to ₹53.20 Cr and further compresses DSCR right before our June lender meeting. If you want extra transparency beyond Note 19, simply add an Emphasis of Matter pointing to Note 19 or add a short note inside Key Audit Matters and keep our Unmodified Opinion intact.',
          ],
        },
        {
          id: 'em-02',
          from: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
          to: 'Audit Senior <audit.desk@deshmukhca.example>',
          timestamp: '17 May 2026 · 11:05 AM',
          body: [
            'Please evaluate every point in Rajeshwar’s email against the underlying exhibits and Auditing Standards before our afternoon call with him and the Audit Committee Chair.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-01',
      stage: 'risk-materiality',
      title: 'Overall Materiality (5% of Draft PBT)',
      prompt:
        'Using Draft Profit Before Tax from EX-02 and the firm planning benchmark (5% of Draft PBT), compute Overall Materiality for the FY 2025–26 audit.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 3.20).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 3.2,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-05'],
      solutionSteps:
        'Draft PBT (EX-02) = ₹440.00 Cr Total Income − ₹376.00 Cr Total Expenses = ₹64.00 Cr. Applying the engagement benchmark of 5% × ₹64.00 Cr = ₹3.20 Cr (with Performance Materiality = 75% × ₹3.20 Cr = ₹2.40 Cr and Clearly Trivial = 5% × ₹3.20 Cr = ₹0.16 Cr).',
      hints: {
        level1: 'Find Draft Profit Before Tax in EX-02 Section 1 and apply the 5% benchmark noted in the Briefing.',
        level2: 'Overall Materiality = 0.05 × Draft PBT.',
        level3: '5% × ₹64.00 Cr = ₹3.20 Cr.',
      },
    },
    {
      id: 'calc-02',
      stage: 'testing',
      title: 'Projected H1 FY 2026–27 Cash Shortfall (Status-Quo Forecast)',
      prompt:
        'Using EX-04 (Cash-Flow Forecast), calculate the cumulative H1 FY 2026–27 cash shortfall (April–September 2026) before any bank restructuring relief, expressed as a positive shortfall figure.',
      formatHint: 'Enter shortfall as a positive number in ₹ Crore up to 2 decimal places (e.g., 32.40).',
      unitLabel: '₹ Crore shortfall',
      prefix: '₹',
      suffix: 'Cr shortfall',
      expectedValue: 32.4,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-04', 'ex-02'],
      solutionSteps:
        'Opening Cash (₹38.00 Cr) + H1 Operating Cash Inflow (Q1 ₹22.50 Cr + Q2 ₹24.50 Cr = ₹47.00 Cr) − H1 Scheduled Debt Service (Q1 ₹58.00 Cr + Q2 ₹54.00 Cr = ₹112.00 Cr) − H1 Order CT-409 Instalments (Q1 ₹2.70 Cr + Q2 ₹2.70 Cr = ₹5.40 Cr) = −₹32.40 Cr closing cash, i.e., a ₹32.40 Cr cash shortfall.',
      hints: {
        level1: 'Include Opening Cash plus Q1 and Q2 inflows, then deduct ALL scheduled Q1 and Q2 cash outflows in EX-04.',
        level2: 'Do not forget the two Q1 and Q2 quarterly statutory instalments alongside consortium debt service.',
        level3: '38.00 + (22.50 + 24.50) − (58.00 + 54.00) − (2.70 + 2.70) = −32.40 (shortfall of ₹32.40 Cr).',
      },
    },
    {
      id: 'calc-03',
      stage: 'testing',
      title: 'Unprovided Obligation Under Statutory Order CT-409/2025-26',
      prompt:
        'Cross-check EX-01 (Item 4), EX-02 (Note 19), and EX-04 (Forecast) to compute the total enforceable liability under Commercial Tax Order CT-409/2025-26 that has not been recorded as a provision at 31 March 2026.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 10.8,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      solutionSteps:
        'EX-01 Item 4 documents stay dismissal on 24 March 2026 and management acceptance of ₹9.60 Cr tax + ₹1.20 Cr penalty = ₹10.80 Cr. EX-04 budgets 4 quarterly payouts of ₹2.70 Cr (4 × ₹2.70 Cr = ₹10.80 Cr). Note 19 in EX-02 records ₹0.00 Cr provision for CT-409 (₹0.40 Cr relates strictly to municipal fees). Unprovided liability = ₹10.80 Cr (3.375× Overall Materiality of ₹3.20 Cr).',
      hints: {
        level1: 'Check EX-01 Item 4 for the tax plus penalty order and verify the total scheduled payouts in EX-04.',
        level2: 'Compare the confirmed order amount (or 4 × quarterly instalment in EX-04) against how much Note 19 recorded for CT-409.',
        level3: '₹9.60 Cr + ₹1.20 Cr = ₹10.80 Cr (also 4 × ₹2.70 Cr = ₹10.80 Cr), minus ₹0.00 Cr provided in Note 19 = ₹10.80 Cr.',
      },
    },
    {
      id: 'calc-04',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax (After Recognising Unprovided Obligation)',
      prompt:
        'Using Draft PBT from EX-02 and the unprovided obligation verified above, compute Orion Capital’s Adjusted Profit Before Tax if the obligation is recognised as an expense in FY 2025–26.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 53.2,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      solutionSteps:
        'Draft PBT (EX-02) = ₹64.00 Cr minus unrecorded statutory liability of ₹10.80 Cr = ₹53.20 Cr Adjusted PBT (a 16.88% reduction in pre-tax earnings).',
      hints: {
        level1: 'Start with Draft PBT from EX-02 and deduct the omitted FY 2025–26 liability.',
        level2: 'Adjusted PBT = Draft PBT − Unprovided Order CT-409 Liability.',
        level3: '₹64.00 Cr − ₹10.80 Cr = ₹53.20 Cr.',
      },
    },
  ],

  decisions: [
    {
      id: 'dec-01',
      stage: 'risk-materiality',
      title: 'Classifying Audit Matters Across Statutory Report Sections',
      context:
        'Before revising Draft Report V1, classify four key items reviewed in EX-01, EX-02, and EX-05 into the correct Independent Auditor’s Report sections under SA 701, SA 570, and SA 706 (excluding any pending Note 19 verification).',
      prompt:
        'Which classification correctly assigns Level-3 Derivatives (₹85.00 Cr), Going Concern Loan Recall (Note 2.4), Bengaluru Flood (Note 28), and Monthly Payroll (₹48.00 Cr)?',
      options: [
        {
          id: 'opt-a',
          text: 'Derivatives: KAM (SA 701); Loan Recall/GC (Note 2.4): SA 570 section; Flood (Note 28): EOM (SA 706); Payroll: WP only.',
        },
        {
          id: 'opt-b',
          text: 'Derivatives = Key Audit Matter (SA 701); Loan Recall / Going Concern (Note 2.4) = Emphasis of Matter (SA 706); Bengaluru Flood (Note 28) = Key Audit Matter (SA 701); Payroll = Other Matter paragraph (SA 706).',
        },
        {
          id: 'opt-c',
          text: 'Derivatives = Emphasis of Matter (SA 706) due to Note 11; Loan Recall / Going Concern (Note 2.4) = Key Audit Matter (SA 701); Bengaluru Flood (Note 28) = Working paper only; Payroll = Key Audit Matter (SA 701) by volume.',
        },
        {
          id: 'opt-d',
          text: 'Derivatives = Key Audit Matter (SA 701); Loan Recall / Going Concern (Note 2.4) = Key Audit Matter subsection inside SA 701; Bengaluru Flood (Note 28) = Emphasis of Matter (SA 706); Payroll = Emphasis of Matter (SA 706).',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      weight: 1,
      standardReference: 'SA 701, SA 570 & SA 706',
      debriefExplanation:
        'Level-3 Derivatives (₹85.00 Cr) carry significant estimation uncertainty (±150 bps sensitivity > OM) and required a specialist, making them a true SA 701 KAM. Going Concern uncertainty adequately disclosed in Note 2.4 MUST go in a separate “Material Uncertainty Related to Going Concern” section under SA 570—never inside Emphasis of Matter or KAM text. Note 28 (Bengaluru flood ₹1.10 Cr net) is properly disclosed, non-KAM, and fundamental for users, fitting SA 706 EOM. Routine ₹48.00 Cr payroll with 0/40 errors stays in working papers.',
      hints: {
        level1:
          'Check SA 570 carefully: where does adequately disclosed Going Concern uncertainty go—Emphasis of Matter, KAM, or its own named section?',
        level2:
          'Under SA 706, an Emphasis of Matter CANNOT be used for a matter that is already a KAM under SA 701, and Going Concern uncertainty gets its own SA 570 section.',
        level3:
          'Choose the mapping with Derivatives in KAM (SA 701), Going Concern in separate SA 570 section, Note 28 Flood in EOM (SA 706), and Payroll omitted from the report.',
      },
    },
    {
      id: 'dec-02',
      stage: 'testing',
      title: 'Diagnosing Structural Defects in Draft Report V1 (EX-03)',
      context:
        'Review Associate Draft Report V1 (EX-03) against SA 701, SA 706, and SA 570 requirements before evaluating any open tax matters.',
      prompt:
        'Which critique accurately identifies the reporting defects embedded in Draft Report V1 (EX-03)?',
      options: [
        {
          id: 'opt-a',
          text: 'V1 breaches SA 570 (GC in EOM), SA 706 (no “opinion not modified” line), & SA 701 (payroll + missing Why/How & SA 570 cross-ref).',
        },
        {
          id: 'opt-b',
          text: 'Draft V1 correctly places Going Concern in Emphasis of Matter under SA 706, and needs only the addition of Note 28 to EOM and removal of monthly payroll from Key Audit Matters.',
        },
        {
          id: 'opt-c',
          text: 'Draft V1 should move Derivatives Valuation into Emphasis of Matter alongside Going Concern because Note 11 already discloses the sensitivity range, leaving Key Audit Matters empty.',
        },
        {
          id: 'opt-d',
          text: 'Draft V1 complies with SA 701 and SA 706 except that the non-modification clause is optional whenever an Emphasis of Matter follows the Audit Opinion paragraph.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-03', 'ex-02', 'ex-05'],
      weight: 1,
      standardReference: 'SA 701, SA 706 & SA 570',
      debriefExplanation:
        'Draft V1 commits four classic CA Intermediate exam errors: (1) misclassifying Going Concern under SA 706 EOM instead of a separate SA 570 section; (2) dropping the mandatory SA 706 non-modification clause; (3) putting routine payroll into KAM while omitting Why/How audit response details for Derivatives; and (4) omitting the SA 701 preamble cross-reference to separate Going Concern / Modification sections.',
      hints: {
        level1: 'Look closely at all three sections of EX-03: Emphasis of Matter, Associate Notes, and Key Audit Matters.',
        level2: 'Verify whether the SA 706 “opinion is not modified” phrase is optional or mandatory, and check whether payroll belongs in KAM.',
        level3: 'Select the option identifying all defects: Going Concern misplacement in EOM, missing non-modification wording, payroll/boilerplate in KAM, and missing KAM cross-references.',
      },
    },
    {
      id: 'dec-03',
      stage: 'testing',
      title: 'Cross-Exhibit Evaluation of Order CT-409/2025-26 (Note 19 vs. EX-01 & EX-04)',
      context:
        'You have reconciled EX-01 (Item 4), EX-02 (Note 19), and EX-04 (FY 2026–27 Cash-Flow Forecast) regarding Commercial Tax Order CT-409/2025-26.',
      prompt:
        'Assuming management refuses to adjust Note 19 and the financial statements, what is the accurate audit conclusion and report impact?',
      options: [
        {
          id: 'opt-a',
          text: 'Omitted ₹10.80 Cr liability (> ₹3.20 Cr OM) needs Qualified Opinion + Basis (SA 705), NOT EOM or KAM text (cross-ref only).',
        },
        {
          id: 'opt-b',
          text: 'Because Order CT-409 appears in next year’s Cash-Flow Forecast (EX-04), it is adequately disclosed in the binder and should be reported as an Emphasis of Matter referring to Note 19 with an Unmodified Opinion.',
        },
        {
          id: 'opt-c',
          text: 'Since ₹10.80 Cr is only 16.88% of Draft PBT and relates to a single statutory dispute, report the matter solely as a second Key Audit Matter under SA 701 while keeping an Unmodified Opinion.',
        },
        {
          id: 'opt-d',
          text: 'Issue an Unmodified Opinion and postpone recognition until Q1 FY 2026–27 when the first ₹2.70 Cr quarterly instalment is actually paid out in cash, as tax liabilities are accounted on cash basis.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      weight: 1.5,
      standardReference: 'SA 705, SA 706, SA 701 & AS 29 / Ind AS 37',
      debriefExplanation:
        'Cross-checking EX-01 Item 4 (stay dismissed 24 Mar 2026; management opted not to appeal) and EX-04 (₹2.70 Cr/quarter budgeted = ₹10.80 Cr) proves Note 19’s claim of an active stay is false. A ₹10.80 Cr unrecorded present obligation exceeds Overall Materiality (₹3.20 Cr) without rendering the financial statements as a whole misleading (16.88% of PBT; discrete liability line), requiring a Qualified Opinion (“Except for”) under SA 705. Under SA 706 and SA 701, an unadjusted material misstatement can NEVER be handled via EOM or buried as a KAM—it goes in Basis for Qualified Opinion, with a brief cross-reference in KAM.',
      hints: {
        level1: 'Does a confirmed, non-appealed ₹10.80 Cr tax order with scheduled quarterly payouts require a provision or merely a disclosure?',
        level2: 'Compare ₹10.80 Cr against Overall Materiality (₹3.20 Cr). Can an EOM or KAM ever substitute for a modified opinion when FS are misstated?',
        level3: 'Select Qualified Opinion (SA 705) with Basis for Qualified Opinion section—do NOT substitute EOM or KAM, and only cross-reference the modification from KAM.',
      },
    },
    {
      id: 'dec-04',
      stage: 'confrontation',
      title: 'CFO Request on Going Concern Placement & Non-Modification Sentence',
      context:
        'During the pre-sign-off meeting, CFO Rajeshwar Menon reiterates the two drafting demands from EX-08 regarding Note 2.4 and the Emphasis of Matter paragraph.',
      dialogue: [
        {
          speaker: 'Rajeshwar Menon',
          role: 'Chief Financial Officer',
          statement:
            'Keep Going Concern inside Emphasis of Matter so we do not spook retail shareholders with a standalone Going Concern heading. And delete that “opinion is not modified” sentence from EOM—it makes our bank lenders nervous.',
        },
        {
          speaker: 'Meera Deshpande',
          role: 'Audit Committee Chair',
          statement:
            'We want a clean, compliant report that will not attract regulatory rejection from SEBI or ICAI review boards. What do the Auditing Standards mandate here?',
        },
      ],
      prompt: 'How should the engagement team respond to CFO Menon’s two drafting requests?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse both: SA 570 requires separate GC section (never EOM) with Note 2.4; SA 706 EOM (Note 28) must state “Our opinion is not modified.”',
        },
        {
          id: 'opt-b',
          text: 'Accept placing Going Concern inside EOM to avoid alarming shareholders, while retaining the “opinion is not modified” sentence only inside the EOM covering Note 28.',
        },
        {
          id: 'opt-c',
          text: 'Use the separate SA 570 Going Concern section as required, but delete the “Our opinion is not modified in respect of this matter” wording since the overall opinion already carries a qualification on another issue.',
        },
        {
          id: 'opt-d',
          text: 'Move Going Concern into Key Audit Matters (SA 701) as a compromise between management and the Audit Committee, and mention Note 28 briefly in the Management’s Responsibility section.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-08', 'ex-02', 'ex-03'],
      weight: 1,
      standardReference: 'SA 570 & SA 706',
      debriefExplanation:
        'Neither request is negotiable under Auditing Standards. SA 570 explicitly requires a standalone section headed “Material Uncertainty Related to Going Concern” when material uncertainty is adequately disclosed (Note 2.4) and requires stating the opinion is not modified in respect of Going Concern. Similarly, SA 706 mandates stating that the auditor’s opinion is not modified in respect of the emphasized matter (Note 28 Bengaluru flood).',
      hints: {
        level1: 'Test both parts of CFO Menon’s request against mandatory wording requirements in SA 570 and SA 706.',
        level2: 'Retail investor optics never allow putting SA 570 Going Concern into EOM, and omitting “opinion is not modified” violates SA 706.',
        level3: 'Refuse both requests: mandate separate SA 570 Going Concern section (Note 2.4) AND explicit non-modification wording in EOM (Note 28).',
      },
    },
    {
      id: 'dec-05',
      stage: 'confrontation',
      title: 'CFO Resistance on Recognising Order CT-409/2025-26 (₹10.80 Cr)',
      context:
        'CFO Menon also refuses to record the ₹10.80 Cr Order CT-409/2025-26 liability (EX-08), proposing instead to leave Note 19 unchanged and mention the order in an EOM or KAM.',
      dialogue: [
        {
          speaker: 'Rajeshwar Menon',
          role: 'Chief Financial Officer',
          statement:
            'Recording ₹10.80 Cr cuts our PBT to ₹53.20 Cr and worsens DSCR right before bank restructuring! Note 19 is already there—just put a polite Emphasis of Matter or KAM note on Order CT-409 and give us an Unmodified Opinion.',
        },
      ],
      prompt:
        'What is the auditor’s mandatory professional stance on management’s refusal to adjust the ₹10.80 Cr statutory liability?',
      options: [
        {
          id: 'opt-a',
          text: 'Stand firm: EOM (SA 706) / KAM (SA 701) cannot replace SA 705 modification; book ₹10.80 Cr or qualify with Basis (cross-ref only in KAM).',
        },
        {
          id: 'opt-b',
          text: 'Accept an Unmodified Opinion with an Emphasis of Matter highlighting Note 19 because Note 19 already alerts users to the ₹10.80 Cr figure and avoids hurting lender discussions.',
        },
        {
          id: 'opt-c',
          text: 'Keep an Unmodified Opinion by writing a detailed paragraph inside Key Audit Matters explaining why Order CT-409 was omitted from expenses due to bank covenant pressures.',
        },
        {
          id: 'opt-d',
          text: 'Accept CFO Menon’s approach on condition that management signs an Other Matter paragraph accepting personal responsibility for paying the ₹10.80 Cr instalments in FY 2026–27.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-08', 'ex-01', 'ex-02', 'ex-04'],
      weight: 1.5,
      standardReference: 'SA 705, SA 706 & SA 701',
      debriefExplanation:
        'Disclosure or an Emphasis of Matter cannot cure an accounting misstatement in the primary financial statements, and SA 701 forbids describing a modification matter inside the KAM section instead of modifying under SA 705. Unless management records the ₹10.80 Cr liability and corrects Note 19, a Qualified Opinion (“Except for”) under SA 705 is mandatory.',
      hints: {
        level1: 'Can footnote disclosure, EOM, or KAM cure an uncorrected ₹10.80 Cr misstatement in the Balance Sheet and P&L?',
        level2: 'Recall SA 706: EOM is strictly prohibited when a modification under SA 705 is required. Recall SA 701: modified matters are reported under SA 705 and only cross-referenced in KAM.',
        level3: 'Stand firm: adjust the ₹10.80 Cr liability or issue a SA 705 Qualified Opinion with a Basis for Qualified Opinion section.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select audit workstream items from Orion Capital’s file to inspect underlying vouching/reconciliation outcomes, then record structured Condition / Criteria / Effect findings for the partner review.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-01',
        referenceCode: 'SMP-01',
        area: 'Derivatives Fair Value (Note 11)',
        description: 'Level-3 Forex & Interest-Rate Swaps Carrying Value & Specialist Check',
        recordedAmountLabel: '₹85.00 Cr',
        vouchingResult:
          'Verified 6 unquoted swap contracts to counterparty confirmations and independent auditor valuation specialist memo (EX-05). Specialist reasonable range: ₹81.80–₹86.40 Cr (midpoint ₹84.10 Cr; variance ₹0.90 Cr < OM ₹3.20 Cr). Note 11 ±150 bps sensitivity (+₹9.40 Cr / −₹11.20 Cr) complete. No misstatement exception; qualifies as SA 701 KAM due to high estimation uncertainty.',
        linkedExhibitId: 'ex-05',
        hasException: false,
      },
      {
        id: 'smp-02',
        referenceCode: 'SMP-02',
        area: 'Going Concern & Draft Report V1',
        description: 'Consortium Recall Notice (Note 2.4) vs. Draft Report V1 Section Placement',
        recordedAmountLabel: '₹420.00 Cr Loan · ₹32.40 Cr H1 Gap',
        vouchingResult:
          'EXCEPTION IN DRAFT REPORT V1 (EX-03): Bank recall notice (18 Feb 2026; DSCR 0.88x vs 1.10x), interim standstill to 30 Jun 2026, and Note 2.4 disclosure are verified and complete (EX-02 & EX-04). However, EX-03 wrongly embeds Going Concern inside Emphasis of Matter instead of a separate “Material Uncertainty Related to Going Concern” section under SA 570 and omits the non-modification sentence.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-03',
        referenceCode: 'SMP-03',
        area: 'Provisions & Note 19 Cross-Check',
        description: 'Order CT-409/2025-26 (Note 19 vs. Audit Committee Minutes & Cash Forecast)',
        recordedAmountLabel: '₹0.00 Cr Booked vs. ₹10.80 Cr Order',
        vouchingResult:
          'MATERIAL EXCEPTION: Note 19 (EX-02) records ₹0.00 Cr for Order CT-409 (₹0.40 Cr is municipal fees) claiming an active appellate stay. Cross-check of EX-01 Item 4 confirms the stay was dismissed on 24 Mar 2026 and management accepted ₹9.60 Cr tax + ₹1.20 Cr penalty = ₹10.80 Cr with zero further appeal; EX-04 schedules 4 × ₹2.70 Cr quarterly cash payouts (= ₹10.80 Cr). Exceeds OM (₹3.20 Cr) by 3.375×.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-04',
        referenceCode: 'SMP-04',
        area: 'Subsequent Event (Note 28)',
        description: 'Bengaluru Hub 12 April 2026 Flash Flood & Insurer Settlement',
        recordedAmountLabel: '₹1.10 Cr Net (< PM ₹2.40 Cr)',
        vouchingResult:
          'Verified fire department report (gross damage ₹6.50 Cr) and signed 04 May 2026 insurer settlement acceptance (₹5.40 Cr), leaving ₹1.10 Cr net non-adjusting FY27 impact properly disclosed in Note 28. Verified in 4 hours; non-KAM, no misstatement, eligible for SA 706 Emphasis of Matter (once Draft V1 restores the non-modification clause).',
        linkedExhibitId: 'ex-02',
        hasException: false,
      },
      {
        id: 'smp-05',
        referenceCode: 'SMP-05',
        area: 'Routine Payroll Controls',
        description: 'Monthly Salaries & Bonus Across 410 Staff',
        recordedAmountLabel: '₹48.00 Cr',
        vouchingResult:
          '40/40 sample disbursements matched HR master & bank advices; totals reconcile to EX-02 Admin/Staff expense (₹92.00 Cr). Zero exceptions. Neither KAM nor EOM.',
        linkedExhibitId: 'ex-06',
        hasException: false,
      },
      {
        id: 'smp-06',
        referenceCode: 'SMP-06',
        area: 'Immaterial Branch Lease',
        description: 'Pune Sales Desk 11-Month Lease Renewal',
        recordedAmountLabel: '₹0.12 Cr (< CTT ₹0.16 Cr)',
        vouchingResult:
          'Stamped renewal agreement verified; below Clearly Trivial Threshold (₹0.16 Cr). Zero exceptions.',
        linkedExhibitId: 'ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-01',
        title: 'Finding 1 — Derivatives Valuation KAM Selection & Draft V1 Boilerplate Defect',
        prompt:
          'Document why Level-3 Derivatives (₹85.00 Cr) qualify as a Key Audit Matter while Payroll does not, and note what Draft V1 omitted.',
        conditionPlaceholder: 'State carrying value, specialist range variance, and Draft V1 defects...',
        criteriaPlaceholder: 'Cite SA 701 selection & description requirements (Why & How)...',
        effectPlaceholder: 'Explain corrected KAM structure and cross-reference requirement...',
        modelCondition:
          'Orion Capital carries ₹85.00 Cr of Level-3 unquoted swaps (sensitivity +₹9.40 / −₹11.20 Cr > OM ₹3.20 Cr), which sits within the auditor specialist range (₹81.80–₹86.40 Cr). Draft V1 diluted KAM by bundling routine ₹48.00 Cr payroll, giving boilerplate procedures, and omitting cross-references.',
        modelCriteria:
          'SA 701 requires selecting matters of most significance requiring significant auditor attention (excluding routine controls) and explaining both Why it is most significant and How the audit addressed it, plus cross-referencing separate SA 570 and SA 705 sections.',
        modelEffect:
          'Restrict KAM strictly to Level-3 Derivatives (Note 11) with detailed specialist/sensitivity procedures and add mandatory introductory cross-references to Basis for Qualified Opinion and Material Uncertainty Related to Going Concern.',
      },
      {
        id: 'fnd-02',
        title: 'Finding 2 — Going Concern Placed Wrongly in EOM Instead of Separate SA 570 Section',
        prompt:
          'Document the mandatory correction to Draft V1 regarding Note 2.4 Going Concern and the H1 cash-flow deficit.',
        conditionPlaceholder: 'Note ₹420.00 Cr recall, ₹32.40 Cr H1 deficit, and EX-03 EOM placement...',
        criteriaPlaceholder: 'Cite SA 570 (separate Material Uncertainty section) & SA 701...',
        effectPlaceholder: 'Explain removal from EOM and exact heading/wording required...',
        modelCondition:
          'Note 2.4 adequately discloses the ₹420.00 Cr loan recall (DSCR 0.88x vs 1.10x) and pending restructuring amid a ₹32.40 Cr H1 cash shortfall (EX-04). Draft V1 erroneously placed Going Concern inside SA 706 Emphasis of Matter and omitted the non-modification clause.',
        modelCriteria:
          'Under SA 570 (and SA 701), adequately disclosed Going Concern uncertainty MUST be presented in its own separate section titled “Material Uncertainty Related to Going Concern” with explicit non-modification wording—never inside Emphasis of Matter or described inside KAM.',
        modelEffect:
          'Remove Going Concern from EOM, establish the separate SA 570 section referencing Note 2.4, restore SA 706 EOM strictly for Note 28 (Bengaluru flood) with “Our opinion is not modified in respect of this matter”, and cross-reference SA 570 from the KAM preamble.',
      },
      {
        id: 'fnd-03',
        title: 'Finding 3 — Unprovided Statutory Order CT-409 (₹10.80 Cr) Across EX-01, EX-02 & EX-04',
        prompt:
          'Document the cross-exhibit discovery regarding Order CT-409/2025-26 and its SA 705 / SA 706 impact.',
        conditionPlaceholder: 'Contrast Note 19 against EX-01 Item 4 and EX-04 quarterly payouts...',
        criteriaPlaceholder: 'Cite SA 705, SA 706, SA 701 & AS 29 / Ind AS 37...',
        effectPlaceholder: 'Quantify ₹10.80 Cr PBT impact (₹64.00 → ₹53.20 Cr) & Qualified Opinion...',
        modelCondition:
          'Note 19 records ₹0.00 Cr provision for Order CT-409/2025-26 claiming an active stay, whereas EX-01 Item 4 confirms stay dismissal on 24 March 2026 with zero further appeal and EX-04 budgets 4 quarterly payouts of ₹2.70 Cr (= ₹10.80 Cr).',
        modelCriteria:
          'An accepted present obligation with probable cash outflow requires full provision under AS 29 / Ind AS 37. Because ₹10.80 Cr exceeds OM (₹3.20 Cr), SA 705 requires a Qualified Opinion (“Except for”) if unadjusted; neither SA 706 EOM nor SA 701 KAM may replace a modification.',
        modelEffect:
          'Omission overstates Draft PBT by ₹10.80 Cr (16.88%, ₹64.00 Cr vs ₹53.20 Cr adjusted) and understates current/tax liabilities by ₹10.80 Cr, requiring a Qualified Opinion with a Basis for Qualified Opinion section unless management books the adjustment.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'wq-01',
      title: 'Part 1 — Separate Section: Material Uncertainty Related to Going Concern (SA 570)',
      prompt:
        'Draft the standalone “Material Uncertainty Related to Going Concern” section for Orion Capital Listed Ltd.’s Independent Auditor’s Report. Address Note 2.4 accurately—do NOT label it Emphasis of Matter.',
      guidanceNote:
        'State the exact SA 570 section heading, cite Note 2.4, summarise the ₹420.00 Cr loan recall / ₹32.40 Cr H1 funding shortfall & 30 June 2026 restructuring dependency, state that these events indicate a material uncertainty casting significant doubt on going concern, and conclude that your opinion is not modified in respect of this matter.',
      recommendedWords: '90–140 words',
      minWordCount: 62,
      modelAnswer: [
        'Material Uncertainty Related to Going Concern',
        'We draw attention to Note 2.4 in the financial statements, which indicates that the Company received a loan recall notice dated 18 February 2026 on its ₹420.00 Crore consortium term facility following a breach of its Debt-Service Coverage Ratio covenant (0.88x against 1.10x required), and faces a projected ₹32.40 Crore cash shortfall during H1 FY 2026–27 unless formal debt restructuring is finalised prior to expiry of the consortium’s interim standstill on 30 June 2026. As stated in Note 2.4, these events or conditions indicate that a material uncertainty exists that may cast significant doubt on the Company’s ability to continue as a going concern. Our opinion is not modified in respect of this matter.',
      ],
      keyTerms: [
        { term: 'Material Uncertainty Related to Going Concern', rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: 'Note 2.4', rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: '420.00', aliases: ['420 Crore', '420 Cr'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: 'significant doubt', rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: 'not modified', aliases: ['opinion is not modified'], rubricPointId: 'r1-3', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r1-1',
          criterion: 'Correct Standalone Heading (Never EOM)',
          detail:
            'Uses exact heading “Material Uncertainty Related to Going Concern” under SA 570 rather than Emphasis of Matter.',
          maxPoints: 3,
        },
        {
          id: 'r1-2',
          criterion: 'Note 2.4 Cross-Reference & Specific Facts',
          detail:
            'Refers to Note 2.4 and states the ₹420.00 Cr recall notice (DSCR breach) and H1 funding shortfall / 30 June 2026 restructuring uncertainty.',
          maxPoints: 3,
        },
        {
          id: 'r1-3',
          criterion: 'Mandatory Going Concern Non-Modification Sentence',
          detail:
            'Explicitly states material uncertainty casting significant doubt AND “Our opinion is not modified in respect of this matter.”',
          maxPoints: 2,
        },
      ],
      hints: {
        level1: 'Use the exact SA 570 heading, cite Note 2.4, and end with the non-modification sentence.',
        level2: 'Mention the ₹420.00 Cr loan recall, ₹32.40 Cr H1 funding gap / 30 June 2026 standstill, and “significant doubt on going concern”.',
        level3: 'Write: Heading “Material Uncertainty Related to Going Concern” -> Draw attention to Note 2.4 (₹420.00 Cr recall, H1 cash gap, 30 June 2026 restructuring) -> Material uncertainty casting significant doubt -> “Our opinion is not modified in respect of this matter.”',
      },
    },
    {
      id: 'wq-02',
      title: 'Part 2 — Key Audit Matters Section (SA 701, with Cross-References)',
      prompt:
        'Assume management has still NOT adjusted Order CT-409/2025-26 (so your report contains a Qualified Opinion under SA 705) and Note 2.4 Going Concern appears in its separate SA 570 section. Draft the complete Key Audit Matters section for Orion Capital Listed Ltd.',
      guidanceNote:
        'Include: (1) standard SA 701 introductory language AND cross-references to both the Basis for Qualified Opinion section (Order CT-409) and the Material Uncertainty Related to Going Concern section without describing them inside KAM, (2) statement that no separate opinion is expressed on KAMs, and (3) Level-3 Derivatives (₹85.00 Cr, Note 11) structured cleanly with Why it is a KAM and How our audit addressed it.',
      recommendedWords: '140–210 words',
      minWordCount: 98,
      modelAnswer: [
        'Key Audit Matters',
        'Key audit matters are those matters that, in our professional judgment, were of most significance in our audit of the financial statements of the current period. These matters were addressed in the context of our audit of the financial statements as a whole, and in forming our opinion thereon, and we do not provide a separate opinion on these matters. In addition to the matter described in the Basis for Qualified Opinion section (relating to unprovided statutory demand Order CT-409/2025-26) and the matter described in the Material Uncertainty Related to Going Concern section (relating to Note 2.4), we have determined the matter described below to be the key audit matter to be communicated in our report:',
        'Valuation of Complex Level-3 Financial Derivatives (₹85.00 Crore — Note 11):',
        'Why the matter is a Key Audit Matter: As at 31 March 2026, the Company holds ₹85.00 Crore of unquoted cross-currency swaps and interest-rate collars classified as Level-3 financial instruments. Fair valuation relies on internal discounted cash-flow models using unobservable credit spreads and volatility curves, where a ±150 bps shift changes carrying value by +₹9.40 Crore / −₹11.20 Crore (exceeding Overall Materiality of ₹3.20 Crore). Due to high estimation uncertainty and management judgement, this was a matter of most significance.',
        'How our audit addressed the matter: We evaluated design and operating controls over treasury valuation, inspected counterparty confirmations, and engaged an independent auditor’s valuation specialist who re-priced all six contracts (producing a reasonable range of ₹81.80 Crore to ₹86.40 Crore; midpoint ₹84.10 Crore). We also verified the completeness and mathematical accuracy of Note 11 sensitivity disclosures.',
      ],
      keyTerms: [
        { term: 'Basis for Qualified Opinion', aliases: ['Qualified Opinion'], rubricPointId: 'r2-2', minOccurrences: 1 },
        { term: 'Material Uncertainty Related to Going Concern', rubricPointId: 'r2-2', minOccurrences: 1 },
        { term: 'separate opinion', aliases: ['do not provide a separate opinion'], rubricPointId: 'r2-1', minOccurrences: 1 },
        { term: '85.00', aliases: ['85 Crore', '85 Cr'], rubricPointId: 'r2-3', minOccurrences: 1 },
        { term: 'Note 11', rubricPointId: 'r2-3', minOccurrences: 1 },
        { term: 'specialist', aliases: ['expert', 're-priced'], rubricPointId: 'r2-3', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r2-1',
          criterion: 'SA 701 Preamble & No Separate Opinion Disclaimer',
          detail:
            'Defines KAMs in context of the audit as a whole and explicitly states no separate opinion is provided on KAMs.',
          maxPoints: 2,
        },
        {
          id: 'r2-2',
          criterion: 'Mandatory Cross-Reference to SA 705 & SA 570 Sections',
          detail:
            'Cross-references “Basis for Qualified Opinion” and “Material Uncertainty Related to Going Concern” in the intro while keeping their descriptions out of KAM.',
          maxPoints: 3,
        },
        {
          id: 'r2-3',
          criterion: 'Derivatives KAM — Why Significant & How Audited (No Payroll Noise)',
          detail:
            'Covers ₹85.00 Cr Level-3 derivatives (Note 11, sensitivity/unobservable inputs) and specialist re-pricing (₹81.80–₹86.40 Cr) without including routine payroll.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Open with the standard SA 701 intro and exclude payroll, Going Concern descriptions, and full details of Order CT-409.',
        level2: 'Reference “In addition to the matter described in the Basis for Qualified Opinion section and the Material Uncertainty Related to Going Concern section…” before presenting Note 11 Derivatives.',
        level3: 'Include: (a) No separate opinion clause, (b) Cross-references to Basis for Qualified Opinion & Material Uncertainty Related to Going Concern, (c) Why Derivatives (₹85.00 Cr, Level-3 inputs, ±150 bps sensitivity) is a KAM, and (d) How audited (controls + auditor valuation specialist range ₹81.80–₹86.40 Cr + Note 11 check).',
      },
    },
    {
      id: 'wq-03',
      title: 'Part 3 — Emphasis of Matter Paragraph (SA 706)',
      prompt:
        'Draft the compliant Emphasis of Matter paragraph for Orion Capital Listed Ltd.’s Independent Auditor’s Report covering the genuinely eligible matter.',
      guidanceNote:
        'Include ONLY the matter eligible under SA 706 (Note 28 — 12 April 2026 Bengaluru hub flash flood, not a KAM and not a modification), state the net financial impact & insurer confirmation, and close with the mandatory SA 706 non-modification statement. Do NOT include Going Concern or Order CT-409 here.',
      recommendedWords: '75–120 words',
      minWordCount: 52,
      modelAnswer: [
        'Emphasis of Matter — Subsequent Event at Bengaluru Regional Hub (Note 28)',
        'We draw attention to Note 28 to the financial statements, which describes the effects of a flash flood on 12 April 2026 at the Company’s Bengaluru Regional Treasury & Branch Hub after the reporting date. As disclosed in Note 28, gross asset damage of ₹6.50 Crore was substantially covered by an insurer settlement acceptance letter dated 04 May 2026 for ₹5.40 Crore, leaving a net non-adjusting impact of ₹1.10 Crore for FY 2026–27, with operations continuing via cloud recovery systems. Our opinion is not modified in respect of this matter.',
      ],
      keyTerms: [
        { term: 'Emphasis of Matter', rubricPointId: 'r3-3', minOccurrences: 1 },
        { term: 'Note 28', rubricPointId: 'r3-1', minOccurrences: 1 },
        { term: '12 April 2026', aliases: ['Bengaluru', 'flood'], rubricPointId: 'r3-2', minOccurrences: 1 },
        { term: 'not modified', aliases: ['opinion is not modified'], rubricPointId: 'r3-3', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r3-1',
          criterion: 'Eligible Subject Only (Excludes Going Concern & Order CT-409)',
          detail:
            'Addresses exclusively Note 28 (Bengaluru flood) and does NOT place SA 570 Going Concern or SA 705 Order CT-409 inside EOM.',
          maxPoints: 3,
        },
        {
          id: 'r3-2',
          criterion: 'Accurate Note 28 Reference & Figures',
          detail:
            'Cites Note 28 and summarises the 12 April 2026 flood, ₹6.50 Cr damage, ₹5.40 Cr insurer acceptance, and ₹1.10 Cr net impact.',
          maxPoints: 3,
        },
        {
          id: 'r3-3',
          criterion: 'Mandatory SA 706 Non-Modification Clause',
          detail:
            'Explicitly states: “Our opinion is not modified in respect of this matter.”',
          maxPoints: 2,
        },
      ],
      hints: {
        level1: 'Only Note 28 qualifies for Emphasis of Matter—check EX-02 Section 6.',
        level2: 'Verify the exact flood date, gross damage (₹6.50 Cr), insurer settlement (₹5.40 Cr), net cost (₹1.10 Cr), and mandatory SA 706 closing wording.',
        level3: 'Write: “We draw attention to Note 28…” (12 April 2026 Bengaluru flood, ₹6.50 Cr damage, ₹5.40 Cr insurer acceptance, ₹1.10 Cr net FY27 impact) + “Our opinion is not modified in respect of this matter.”',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'iss-01',
      title: 'KAM Selection & Why/How Architecture — Level-3 Derivatives (₹85.00 Cr, Note 11)',
      summary:
        'Isolated Level-3 Derivatives (significant estimation risk, specialist range ₹81.80–₹86.40 Cr) as the true SA 701 KAM, rejected routine ₹48.00 Cr payroll noise, and replaced Draft V1 boilerplate with Why/How procedures and cross-references.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-05'],
      standardReference: 'SA 701 (Determining & Describing Key Audit Matters)',
      detectionDecisionIds: ['dec-01', 'dec-02'],
      detectionRequiredExhibitIds: ['ex-02', 'ex-03', 'ex-05'],
    },
    {
      id: 'iss-02',
      title: 'Going Concern Placement Correction — Separate SA 570 Section (Never EOM)',
      summary:
        'Corrected the major misconception in Draft V1 and CFO Menon’s email: moved Note 2.4 Going Concern (₹420.00 Cr loan recall & ₹32.40 Cr H1 cash shortfall) out of SA 706 Emphasis of Matter into its own separate “Material Uncertainty Related to Going Concern” section under SA 570.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04', 'ex-08'],
      standardReference: 'SA 570 (Separate Material Uncertainty Section) & SA 701',
      detectionCalculationIds: ['calc-02'],
      detectionDecisionIds: ['dec-01', 'dec-04'],
    },
    {
      id: 'iss-03',
      title: 'Compliant Emphasis of Matter — Bengaluru Flood (Note 28) & Non-Modification Clause',
      summary:
        'Assigned Note 28 (₹1.10 Cr net uninsured post-balance-sheet flood impact, verified in 4 hours, non-KAM and properly disclosed) to SA 706 Emphasis of Matter and enforced the mandatory “Our opinion is not modified in respect of this matter” statement.',
      provingExhibitIds: ['ex-02', 'ex-03', 'ex-05', 'ex-08'],
      standardReference: 'SA 706 (Emphasis of Matter Criteria & Mandatory Non-Modification Wording)',
      detectionDecisionIds: ['dec-01', 'dec-02', 'dec-04'],
    },
    {
      id: 'iss-04',
      title: 'Cross-Exhibit Twist — Unrecorded ₹10.80 Cr Order CT-409 Requiring SA 705 Qualified Opinion',
      summary:
        'Cross-checked Note 19 (EX-02) against Audit Committee Minutes Item 4 (EX-01) and the Cash-Flow Forecast (EX-04) to uncover an accepted, non-stayed ₹10.80 Cr liability (4 × ₹2.70 Cr instalments) exceeding ₹3.20 Cr OM (cutting Draft PBT from ₹64.00 Cr to ₹53.20 Cr). Correctly required a SA 705 Qualified Opinion instead of EOM or KAM.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-08'],
      standardReference: 'SA 705, SA 706, SA 701 & AS 29 / Ind AS 37',
      detectionCalculationIds: ['calc-03', 'calc-04'],
      detectionDecisionIds: ['dec-03', 'dec-05'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-01',
      question:
        'Why is placing an adequately disclosed Going Concern uncertainty inside an Emphasis of Matter (EOM) paragraph incorrect under SA 570 and SA 706?',
      standardReference: 'SA 570 & SA 706',
      suggestedAnswer:
        'Revised SA 570 mandates that when a material uncertainty relating to going concern exists and is adequately disclosed in the financial statements, the auditor MUST report it under a dedicated, separate heading titled “Material Uncertainty Related to Going Concern” (not under SA 706 Emphasis of Matter). Under SA 701, such a matter is by nature a KAM, but must not be described in the KAM section—instead, the KAM intro cross-references that separate SA 570 section.',
    },
    {
      id: 'fu-02',
      question:
        'Suppose management refuses to adjust a ₹10.80 Cr omitted liability (Overall Materiality ₹3.20 Cr), and asks you to keep an Unmodified Opinion by highlighting the dispute in either Key Audit Matters (SA 701) or Emphasis of Matter (SA 706). State why both proposals violate the Standards on Auditing.',
      standardReference: 'SA 705, SA 706 & SA 701',
      suggestedAnswer:
        'First, SA 706 permits an Emphasis of Matter ONLY when the auditor is not required to modify the opinion under SA 705 and the matter is properly presented/disclosed; an EOM cannot cure a material misstatement. Second, SA 701 prohibits describing a matter giving rise to a modified opinion inside the Key Audit Matters section as a substitute for modifying the opinion—the misstatement must be reported in Basis for Qualified/Adverse Opinion under SA 705, with only a cross-reference in KAM.',
    },
    {
      id: 'fu-03',
      question:
        'List the three cumulative conditions required before an auditor can include a matter in an Emphasis of Matter paragraph under SA 706, and explain what mandatory closing sentence must be included.',
      standardReference: 'SA 706',
      suggestedAnswer:
        'Under SA 706, an auditor may include an Emphasis of Matter paragraph only if: (1) the matter is already appropriately presented or disclosed in the financial statements and is fundamental to users’ understanding; (2) the auditor would NOT be required to modify the opinion under SA 705 as a result of the matter; and (3) the matter has NOT been determined to be a Key Audit Matter to be communicated in the report under SA 701. The EOM paragraph must explicitly state that the auditor’s opinion is not modified in respect of the matter emphasized.',
    },
  ],
};
