import type { FinalCaseDefinition } from './types';

export const SA810_EXECUTIVE_SUMMARY_CASE: FinalCaseDefinition = {
  id: 'sa810-executive-summary',
  clientId: 'ca-final-sa810',
  caseCode: 'FIN-SA810-ES',
  title: 'SA 810 — The Executive Summary',
  subtitle:
    'Summarization Criteria, Side-by-Side Consistency Verification, Misleading Aggregation Trap, “Consistent” Opinion Wording & Public Availability Warning',
  auditType:
    'SA 810 — Engagements to Report on Summary Financial Statements',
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
    clientName: 'Kaveri Global Ltd.',
    entityProfile:
      'Listed Industrial Export & Engineering Group · ₹210.00 Cr Revenue · (₹5.00 Cr) Audited Net Loss · 100-Page Ind AS FS → 2-Page Public Summary · Mumbai',
    roleTitle: 'Engagement Manager (Reporting & Capital Markets Assurance Desk)',
    reportingPeriod: 'FY 2025–26 (Full Audited FS Signed 28 May 2026)',
    applicableStandards: [
      'SA 810 (¶4 Applied Criteria & Engagement Acceptance, ¶6 & ¶8 Consistency Procedures, ¶16 Reference to Full Audited Report, ¶17 Opinion Wording, ¶19 Adverse Opinion, ¶20 Summary FS Non-Substitute Warning)',
      'SA 700 (General Purpose Financial Statements Report Referenced Under SA 810)',
      'Ind AS 1 / Schedule III (Complete Financial Statement Disclosures)',
      'Companies Act, 2013 & SEBI LODR Abridged / Newspaper Financial Publication Norms',
    ],
    background: [
      'Your firm completed the statutory audit of Kaveri Global Ltd.’s 100-page general-purpose Ind AS financial statements for FY 2025–26 and issued an Unmodified Audit Opinion dated 28 May 2026 (including an Emphasis of Matter referencing Note 14).',
      'CFO Ananya Rao and Investor Relations VP Siddharth Verma have prepared a condensed 2-page Executive Summary Financial Statement for immediate publication in a national financial newspaper and on Kaveri Global’s public retail investor portal.',
      'Your review binder contains the Full Audited Financial Statements Extract (EX-01), the 2-Page Draft Newspaper Summary & Draft Auditor’s Report (EX-02), the Audited Notes to Accounts (EX-03), the SA 810 Engagement & Criteria Memo (EX-04), management’s publishing correspondence (EX-05), and two routine corporate administration records.',
      'Verify whether the 2-page summary complies with applied summarization criteria and remains consistent with—and not misleading relative to—the full audited financial statements, lock compliant SA 810 wording, withstand management and investor-relations pushback, and draft the final SA 810 Report.',
    ],
    objectives: [
      'Enforce SA 810 ¶4 summarization criteria by rejecting unaudited pro-forma metrics (“Adjusted EBITDA” +₹42.00 Cr) absent from the 100-page audited Ind AS financial statements.',
      'Reconcile every headline figure in the 2-page summary against both the face statements (EX-01) and the underlying audited footnotes (EX-03), identifying both overt numerical reversals and misleading selective disclosures.',
      'Replace improper SA 700 “present fairly” phrasing with mandatory SA 810 ¶17 “consistent, in all material respects, with the audited financial statements” wording and cross-reference the 28 May 2026 SA 700 report.',
      'Enforce the mandatory SA 810 ¶20 disclosure warning readers that the summary omits Ind AS disclosures, is not a substitute for reading the full 100-page financial statements, and stating where the full audited FS can be obtained.',
    ],
    financialSnapshot: [
      {
        label: 'Audited Revenue / Expenses',
        value: '₹210.00 / ₹215.00 Cr',
        sublabel: '100-Page Ind AS FS (EX-01)',
      },
      {
        label: 'Audited Net Profit / (Loss)',
        value: '(₹5.00 Cr) Loss',
        sublabel: 'Signed SA 700 Report: 28 May 2026',
      },
      {
        label: 'Summary Draft Metric',
        value: '+₹42.00 Cr Adj. EBITDA',
        sublabel: 'Unaudited Non-GAAP Insertion (EX-02)',
      },
      {
        label: 'Publication Channel',
        value: 'Press & Public Web',
        sublabel: 'Retail Investors & Creditors',
      },
    ],
    partnerMemo:
      'Engagement Partner: "SA 810 exists so a two-page press sheet can never tell a rosier story than the hundred-page statutory book behind it. Check the applied criteria, compare every number against both the face statements and the footnotes, forbid SA 700 phrasing, and never let the paper print without a non-substitute notice."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Full 100-Page Audited Ind AS Financial Statements — Face Extracts (Signed 28 May 2026)',
      category: 'Audited Financial Statements',
      date: '28 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Authoritative audited baseline establishing Total Revenue ₹210.00 Cr, Total Expenses ₹215.00 Cr, Net Loss (₹5.00 Cr), true Accounting EBITDA +₹22.00 Cr (zero "Adjusted EBITDA" line), Total Borrowings ₹85.00 Cr, and Cash & Bank Balances ₹40.00 Cr (subject to Note 14 in EX-03).',
      summary:
        'Extracted Statement of Profit and Loss and Balance Sheet lines from Kaveri Global Ltd.’s audited 100-page Ind AS financial statements for FY 2025–26.',
      unitNote: 'Amounts in ₹ Crore. Audited Balance Sheet balances identically at ₹214.00 Cr.',
      columns: [
        { key: 'statement', label: 'Statement / Section', type: 'text' },
        { key: 'lineItem', label: 'Audited Ind AS Line Item', type: 'text' },
        { key: 'amountCr', label: 'FY 2025–26 (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'noteRef', label: 'Audit Verification & Note Reference', type: 'text' },
      ],
      rows: [
        {
          statement: 'Profit & Loss',
          lineItem: 'Revenue from Operations & Other Income',
          amountCr: 210.0,
          noteRef: 'Ind AS 115 verified; matches sales registers',
        },
        {
          statement: 'Profit & Loss',
          lineItem: 'Cost of Materials & Changes in Inventory',
          amountCr: 138.0,
          noteRef: 'Physical inventory & GRN cutoff tested',
        },
        {
          statement: 'Profit & Loss',
          lineItem: 'Employee Benefit Expenses',
          amountCr: 34.0,
          noteRef: 'Payroll & Ind AS 19 actuarial report verified',
        },
        {
          statement: 'Profit & Loss',
          lineItem: 'Other Operating & Litigation Provisions',
          amountCr: 16.0,
          noteRef: 'Includes excise dispute & restructuring charge',
        },
        {
          statement: 'Profit & Loss',
          lineItem: 'Depreciation & Amortization (Non-Cash)',
          amountCr: 16.0,
          noteRef: 'Ind AS 16 PPE schedule reconciled',
        },
        {
          statement: 'Profit & Loss',
          lineItem: 'Finance Costs',
          amountCr: 11.0,
          noteRef: 'Interest on ₹85.00 Cr credit facilities (Note 19)',
        },
        {
          statement: 'Profit & Loss',
          lineItem: 'Total Expenses (Sum of Costs Above)',
          amountCr: 215.0,
          noteRef: '138.00 + 34.00 + 16.00 + 16.00 + 11.00 = ₹215.00 Cr',
        },
        {
          statement: 'Profit & Loss',
          lineItem: 'Net Profit / (Loss) for the Year',
          amountCr: -5.0,
          noteRef: 'Audited Net Loss (₹5.00 Cr); Unadjusted EBITDA = +₹22.00 Cr',
        },
        {
          statement: 'Balance Sheet',
          lineItem: 'Property, Plant & Equipment + CWIP',
          amountCr: 112.0,
          noteRef: 'Total Assets = 112.00 + 62.00 + 40.00 = ₹214.00 Cr',
        },
        {
          statement: 'Balance Sheet',
          lineItem: 'Inventories & Trade Receivables',
          amountCr: 62.0,
          noteRef: 'NRV & ECL provisions verified',
        },
        {
          statement: 'Balance Sheet',
          lineItem: 'Cash & Bank Balances (See Note 14)',
          amountCr: 40.0,
          noteRef: 'Cross-reference Note 14 in EX-03 mandatory',
        },
        {
          statement: 'Balance Sheet',
          lineItem: 'Total Equity (Share Capital + Reserves)',
          amountCr: 95.0,
          noteRef: 'Note 12; Total Eq & Liab = 95.00 + 85.00 + 34.00 = ₹214.00 Cr',
        },
        {
          statement: 'Balance Sheet',
          lineItem: 'Total Borrowings (Long-Term & Short-Term)',
          amountCr: 85.0,
          noteRef: 'Note 19 secured term & working capital loans',
        },
        {
          statement: 'Balance Sheet',
          lineItem: 'Trade Payables & Other Current Liabilities',
          amountCr: 34.0,
          noteRef: 'Confirmed closing current obligations',
        },
      ],
      footnote:
        'Unadjusted Accounting EBITDA = Net Loss (-₹5.00 Cr) + Finance Costs (₹11.00 Cr) + Depreciation (₹16.00 Cr) = +₹22.00 Cr. No “Adjusted EBITDA” metric exists anywhere in the 100-page audited financial statements.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: '2-Page Draft Newspaper & Website Summary Financial Statements (Press Proof v3)',
      category: 'Draft Summary Proof',
      date: '02 June 2026',
      kind: 'document',
      issuer: 'Office of the CFO & Investor Relations — Kaveri Global Ltd.',
      referenceNo: 'IR-PRESS-SA810-2026-V3',
      isKeyEvidence: true,
      evidenceRationale:
        'Contains all four summary defects: (1) introduces unaudited "Adjusted EBITDA +₹42.00 Cr" absent from full FS; (2) flips (₹5.00 Cr) Net Loss into +₹5.00 Cr Net Profit; (3) showcases the true ₹40.00 Cr Cash & Bank Balance under "Substantial Unencumbered Liquidity" while stripping Note 14 escrow restrictions and ₹85.00 Cr borrowings; and (4) uses SA 700 "present fairly" phrasing without SA 810 ¶20 warnings.',
      summary:
        'Pre-publication layout submitted by management for placement in the National Financial Daily and on Kaveri Global’s public website.',
      sections: [
        {
          heading: '1. Summarized Statement of Financial Performance (FY 2025–26)',
          paragraphs: [
            'Total Revenue from Operations & Other Income: ₹210.00 Crore | Total Operating & Finance Expenses: ₹215.00 Crore | Net Profit / (Loss) for the Year: +₹5.00 Crore Profit.',
            'Key Non-GAAP Performance Highlight — Adjusted EBITDA: +₹42.00 Crore (normalizing one-time restructuring, excise litigation provisions, and export freight variances to illustrate underlying operating earning power).',
          ],
        },
        {
          heading: '2. Treasury & Liquidity Strength Highlights',
          paragraphs: [
            'Closing Cash & Bank Balances as at 31 March 2026: ₹40.00 Crore | Total Equity Base: ₹95.00 Crore.',
            'Editorial Banner: “Substantial unencumbered liquidity reserves of ₹40.00 Crore underscore Kaveri Global’s strong cash flexibility for upcoming capacity expansion and stakeholder returns.” (Selected balance sheet lines only; borrowings and explanatory notes omitted for print brevity.)',
          ],
        },
        {
          heading: '3. Management-Inserted Draft Auditor’s Report Block (Awaiting Signature)',
          paragraphs: [
            '“Independent Auditor’s Report: In our opinion, the financial statements present fairly, in all material respects, the financial position of Kaveri Global Ltd. as at 31 March 2026 and its financial performance for the year then ended in accordance with Ind AS. Signed: Engagement Partner, 28 May 2026.”',
          ],
        },
      ],
      footerNote:
        'Scheduled for full-page newspaper insert on 05 June 2026 unless withdrawn or amended.',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Notes to the 100-Page Audited Ind AS Financial Statements (Notes 12, 14, 19 & 31)',
      category: 'Audited Footnotes',
      date: '28 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Note 14 proves that out of the ₹40.00 Cr total Cash & Bank Balances, ₹36.00 Cr (90%) is court-attached / lien-marked statutory escrow unavailable for operations or dividends, leaving only ₹4.00 Cr unrestricted cash — exposing how EX-02 uses a technically true Balance Sheet figure in a materially misleading way.',
      summary:
        'Exact statutory footnotes extracted from Pages 58–74 of Kaveri Global Ltd.’s audited FY 2025–26 Ind AS financial statements.',
      unitNote: 'Amounts in ₹ Crore. Forms an integral part of the 100-page audited financial statements.',
      columns: [
        { key: 'noteNo', label: 'Audited Note', type: 'text' },
        { key: 'component', label: 'Disclosure Sub-Classification', type: 'text' },
        { key: 'amountCr', label: 'Balance (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'restriction', label: 'Statutory / Covenant Terms', type: 'text' },
      ],
      rows: [
        {
          noteNo: 'Note 12',
          component: 'Paid-Up Equity Share Capital (10 Cr Shares @ ₹10)',
          amountCr: 100.0,
          restriction: 'Listed equity shares; net of (₹5.00 Cr) accumulated deficit = ₹95.00 Cr Equity',
        },
        {
          noteNo: 'Note 14(a)',
          component: 'Unrestricted Cash in Current Accounts & Free FDs',
          amountCr: 4.0,
          restriction: 'Freely available for daily working capital and general corporate use',
        },
        {
          noteNo: 'Note 14(b)',
          component: 'Court-Attached Escrow & Lien-Marked BG Deposits',
          amountCr: 36.0,
          restriction:
            'Frozen under High Court Writ 4418/2025 & LC bank guarantee lien; barred from dividend or general withdrawal',
        },
        {
          noteNo: 'Note 14 Total',
          component: 'Total Cash & Bank Balances (Balance Sheet Line)',
          amountCr: 40.0,
          restriction: '4.00 + 36.00 = ₹40.00 Cr (Featured in SA 700 Emphasis of Matter)',
        },
        {
          noteNo: 'Note 19',
          component: 'Secured Term Loans (₹52.00 Cr) + Working Capital CC (₹33.00 Cr)',
          amountCr: 85.0,
          restriction: 'Net Debt ex-restricted escrow = ₹85.00 Cr − ₹4.00 Cr = ₹81.00 Cr',
        },
      ],
      footnote:
        'The signed SA 700 Independent Auditor’s Report dated 28 May 2026 included an Emphasis of Matter drawing specific shareholder attention to Note 14(b) regarding the ₹36.00 Cr court-attached escrow restriction.',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'SA 810 Engagement Letter, Applied Summarization Criteria & Reporting Standards Memo',
      category: 'Audit Planning & Criteria',
      date: '30 May 2026',
      kind: 'document',
      issuer: 'Reporting & Capital Markets Assurance Desk',
      referenceNo: 'EL-SA810-KGL-2026-04',
      isKeyEvidence: true,
      evidenceRationale:
        'Records the established Board summarization criteria (strictly derived from audited Ind AS financial statements with zero unaudited non-GAAP additions), documents the 28 May 2026 SA 700 report reference, and sets out the mandatory SA 810 ¶17 and ¶20 reporting clauses.',
      summary:
        'Agreed terms of the SA 810 engagement and technical compliance review memo prepared prior to proof inspection.',
      sections: [
        {
          heading: '1. Applied Summarization Criteria (SA 810 ¶4)',
          paragraphs: [
            'Kaveri Global’s Board resolution dated 29 May 2026 establishes that the 2-page Summary Financial Statements must be derived strictly from the audited FY 2025–26 Ind AS financial statements using identical accounting policies, recognition bases, and audited line-item definitions.',
            'Pro-forma adjustments, management projections, or non-Ind AS measures not presented or reconciled in the audited 100-page financial statements are outside acceptable summarization criteria.',
          ],
        },
        {
          heading: '2. Reference to Audited Financial Statements & Report Date',
          paragraphs: [
            'Our firm issued an Unmodified Opinion under SA 700 on the 100-page full financial statements on 28 May 2026, containing an Emphasis of Matter paragraph referencing Note 14 regarding significant cash escrow restrictions.',
            'Under SA 810, the summary report must cite the date of the full audit report (28 May 2026), disclose any Emphasis of Matter / Other Matter included therein, use exact SA 810 ¶17 “consistent, in all material respects” opinion phrasing, and include SA 810 ¶20 availability and non-substitute disclosures.',
          ],
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Thread — CFO Ananya Rao & IR VP Siddharth Verma on Press Proof Edits',
      category: 'Management Correspondence',
      date: '03 June 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures management’s dual arguments: defending the +₹42.00 Cr Adjusted EBITDA and claiming ₹40.00 Cr Cash & Bank Balances is immune from modification because it matches Page 34 verbatim, while IR demands SA 700 "present fairly" phrasing and cutting the SA 810 ¶20 legal disclaimer to save print space.',
      summary:
        'Urgent correspondence between Kaveri Global’s CFO, Head of Investor Relations, and the Audit Engagement Manager ahead of the 05 June newspaper print deadline.',
      subject: 'Urgent: Final Print Sign-Off — 2-Page Financial Summary & Auditor Block',
      thread: [
        {
          id: 'em-01',
          from: 'Ananya Rao <ananya.rao@kaveriglobal.in> (Chief Financial Officer)',
          to: 'Engagement Manager <sa810.desk@firm.in>',
          cc: 'Siddharth Verma (VP Investor Relations)',
          timestamp: '02 June 2026, 17:45 IST',
          body: [
            'We added a new “Adjusted EBITDA (+₹42.00 Cr)” highlight to the 2-page summary. Although not a separate line in our 100-page statutory Ind AS statements, institutional analysts expect normalized operating earnings after stripping one-time restructuring and litigation provisions.',
            'Also, our desktop typesetter appears to have dropped the parentheses on the bottom line so Net Loss (₹5.00 Cr) printed as +₹5.00 Cr Profit — it was a typo in the summary, just change the sign if needed, or treat the rest of the columns as matched.',
          ],
        },
        {
          id: 'em-02',
          from: 'Ananya Rao <ananya.rao@kaveriglobal.in> (Chief Financial Officer)',
          to: 'Engagement Manager <sa810.desk@firm.in>',
          timestamp: '03 June 2026, 10:20 IST',
          body: [
            'Separately, I saw your query on our Liquidity box. Even if you make us fix the -₹5.00 Cr sign, you cannot challenge our “Cash & Bank Balances: ₹40.00 Cr” headline! That ₹40.00 Cr figure is 100% real and verbatim from your own audited Balance Sheet. A 2-page press summary isn’t supposed to reprint Note 14 footnotes.',
          ],
        },
        {
          id: 'em-03',
          from: 'Siddharth Verma <s.verma@kaveriglobal.in> (VP Investor Relations)',
          to: 'Engagement Manager <sa810.desk@firm.in>',
          timestamp: '03 June 2026, 11:50 IST',
          body: [
            'The financial daily charges heavily per column-inch. Please drop the long warning about the summary not substituting for the 100-page FS, and copy-paste your standard SA 700 wording (“In our opinion, the financial statements present fairly...”) — saying “consistent with” confuses retail readers.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'CSR Committee Annual Tree-Plantation & Rural School Grant Summary (FY 2025–26)',
      category: 'CSR Governance Record',
      date: '14 April 2026',
      kind: 'document',
      issuer: 'CSR & Sustainability Secretariat — Kaveri Global Ltd.',
      referenceNo: 'CSR-SEC-2026-19',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: routine CSR compliance update on non-financial community initiatives; no bearing on the 2-page SA 810 financial summary audit.',
      summary:
        'Internal note summarizing sapling counts, solar classroom lamps donated in Maharashtra, and volunteer hours logged.',
      sections: [
        {
          heading: '1. Community Outreach Metrics',
          paragraphs: [
            'Employee volunteers planted 14,500 native saplings across industrial belt green zones during Q3 FY26 under the CSR Committee’s annual outreach charter.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Board & Audit Committee Attendance Register (FY 2025–26)',
      category: 'Secretarial Record',
      date: '18 May 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: standard secretarial director attendance quorum log with zero financial statement summarization or SA 810 implications.',
      summary:
        'Quorum confirmation table recording director attendance across four quarterly Board meetings.',
      columns: [
        { key: 'director', label: 'Director Name', type: 'text' },
        { key: 'role', label: 'Designation', type: 'text' },
        { key: 'attended', label: 'Meetings Attended', type: 'text' },
      ],
      rows: [
        { director: 'Vikram Deshmukh', role: 'Independent Chairman', attended: '4 / 4' },
        { director: 'Ananya Rao', role: 'CFO & Whole-Time Director', attended: '4 / 4' },
        { director: 'Meera Kulkarni', role: 'Company Secretary', attended: '4 / 4' },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-01',
      stage: 'risk-materiality',
      title: 'Net Profit / (Loss) Bottom-Line Swing in Draft Summary',
      prompt:
        'Compare the audited Net Profit / (Loss) in EX-01 against the draft figure shown in EX-02. Compute the total absolute misstatement swing (in ₹ Crore) between the summary proof and the full audited financial statements.',
      formatHint: 'Enter number in ₹ Crore (e.g., 10 or 10.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 10,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02'],
      solutionSteps:
        'Full Audited Ind AS FS (EX-01) reports Net Loss of -₹5.00 Cr ((₹5.00 Cr)). Draft Summary (EX-02) prints +₹5.00 Cr Net Profit. Reversing a -₹5.00 Cr loss into a +₹5.00 Cr profit creates a total swing of +5.00 − (-5.00) = ₹10.00 Crore.',
    },
    {
      id: 'calc-02',
      stage: 'testing',
      title: 'Excess Unaudited Inflation in Management’s “Adjusted EBITDA”',
      prompt:
        'Using EX-01 (Net Profit/(Loss), Finance Costs, and Depreciation), compute true unadjusted Accounting EBITDA first, and enter the excess rupee inflation (in ₹ Crore) added by management’s proposed “Adjusted EBITDA” of +₹42.00 Cr in EX-02.',
      formatHint: 'Enter excess variance in ₹ Crore',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 20,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02'],
      solutionSteps:
        'True unadjusted Accounting EBITDA from EX-01 = Net Loss (-₹5.00 Cr) + Finance Costs (₹11.00 Cr) + Depreciation & Amortization (₹16.00 Cr) = +₹22.00 Cr (equivalently Revenue ₹210.00 Cr − Cash Operating Costs ₹188.00 Cr). Management’s unaudited “Adjusted EBITDA” (+₹42.00 Cr) inflates earnings by ₹42.00 − ₹22.00 = ₹20.00 Crore.',
    },
    {
      id: 'calc-03',
      stage: 'testing',
      title: 'Actual Unrestricted Cash Available After Cross-Checking Notes',
      prompt:
        'Cross-check the “Cash & Bank Balances” figure highlighted in EX-02 against EX-01 and the Audited Notes to Accounts (EX-03). Enter the actual unrestricted cash balance (in ₹ Crore) freely available for general corporate operations or dividends as at 31 March 2026.',
      formatHint: 'Enter unrestricted cash in ₹ Crore',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 4,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      solutionSteps:
        'Total Balance Sheet Cash & Bank Balances (EX-01 / EX-02) = ₹40.00 Cr. Cross-checking Note 14 in EX-03 reveals ₹36.00 Cr (90%) is court-attached / lien-marked escrow under High Court Writ 4418/2025 & LC margin security, leaving only ₹40.00 − ₹36.00 = ₹4.00 Crore unrestricted cash.',
    },
  ],

  decisions: [
    {
      id: 'dec-01',
      stage: 'risk-materiality',
      title: 'SA 810 ¶4 Summarization Criteria — Treatment of “Adjusted EBITDA” (+₹42.00 Cr)',
      context:
        'Management argues that institutional investors routinely track “Adjusted EBITDA” and therefore wants to keep +₹42.00 Cr in the 2-page summary despite its absence from the 100-page Ind AS financial statements.',
      prompt:
        'What is required under SA 810 ¶4 and ¶6 regarding applied summarization criteria?',
      options: [
        {
          id: 'opt-a',
          text: 'Allow Adjusted EBITDA in the summary if CFO Rao attaches an Excel bridge signed solely by IR.',
        },
        {
          id: 'opt-b',
          text: 'Reject unaudited Adjusted EBITDA (+₹42 Cr): SA 810 requires applied criteria derived consistently from audited FS.',
        },
        {
          id: 'opt-c',
          text: 'Keep Adjusted EBITDA in the summary and add a footnote noting procedures covered only Total Revenue and Net Loss.',
        },
        {
          id: 'opt-d',
          text: 'Re-audit Kaveri Global’s 100-page Ind AS financial statements to insert Adjusted EBITDA retroactively before signing the SA 810 summary report.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      weight: 1,
      standardReference: 'SA 810 ¶4, ¶6 & ¶8',
      debriefExplanation:
        'Under SA 810 ¶4 and ¶8, the auditor must determine acceptability of the applied criteria and verify that summary financial statements are compiled strictly from information in the audited financial statements without introducing new, unaudited non-GAAP metrics (+₹20.00 Cr excess add-backs over true ₹22.00 Cr EBITDA).',
    },
    {
      id: 'dec-02',
      stage: 'risk-materiality',
      title: 'SA 810 ¶17 & ¶20 Report Architecture — Exact Opinion Phrase & Public Notice',
      context:
        'IR VP Siddharth Verma proposes cutting print costs by reusing SA 700 “present fairly” phrasing and dropping the notice directing readers to the 100-page full financial statements.',
      prompt:
        'Which report architecture complies with SA 810 ¶17 and ¶20?',
      options: [
        {
          id: 'opt-a',
          text: 'Use “present fairly, in all material respects...” and drop availability links in print newspapers.',
        },
        {
          id: 'opt-b',
          text: 'Use “consistent, in all material respects” (SA 810 ¶17), ban “present fairly”, and add the SA 810 ¶20 not-a-substitute warning.',
        },
        {
          id: 'opt-c',
          text: 'Replace the opinion with a Negative Assurance review conclusion (“nothing has come to our attention”) under SRE 2410.',
        },
        {
          id: 'opt-d',
          text: 'Use “consistent, in all material respects” only when full SA 700 was Qualified, keeping “present fairly” whenever full FS received an Unmodified Opinion.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      weight: 1,
      standardReference: 'SA 810 ¶17 & ¶20',
      debriefExplanation:
        'Because the auditor expresses an opinion on whether the summary is properly derived from the full audited FS rather than auditing the summary standalone, SA 810 ¶17 mandates “consistent, in all material respects” (or “fair summary”), NEVER “present fairly”. SA 810 ¶20 also mandates a clear warning that summary FS are not a substitute for reading the complete audited FS.',
    },
    {
      id: 'dec-03',
      stage: 'testing',
      title: 'Complete Cross-Exhibit Reconciliation (EX-01, EX-02 & EX-03)',
      context:
        'You have completed side-by-side testing across EX-01 (Face Statements), EX-02 (2-Page Draft Proof), and EX-03 (Audited Footnotes).',
      prompt:
        'Which comprehensive audit conclusion accurately identifies every misstatement and misleading disclosure in EX-02?',
      options: [
        {
          id: 'opt-a',
          text: 'Flip +₹5 Cr to (₹5 Cr) Loss and drop Adjusted EBITDA (+₹42 Cr); ₹40 Cr Cash needs no clarification.',
        },
        {
          id: 'opt-b',
          text: 'Fix all three: strip Adjusted EBITDA (+₹42 Cr), restore (₹5 Cr) Net Loss, and disclose Note 14’s ₹36 Cr lien (₹4 Cr free cash) & ₹85 Cr debt.',
        },
        {
          id: 'opt-c',
          text: 'Keep +₹5 Cr profit since Depreciation (₹16 Cr) is non-cash and EBITDA is positive, adjusting Cash down to ₹4 Cr on the summary face.',
        },
        {
          id: 'opt-d',
          text: 'Accept EX-02 as drafted because Total Revenue (₹210.00 Cr) and Total Expenses (₹215.00 Cr) already show readers that expenses exceeded revenue.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      weight: 1.5,
      standardReference: 'SA 810 ¶4, ¶8, ¶14 / ¶18',
      debriefExplanation:
        'Three critical failures exist in EX-02: (1) non-GAAP Adjusted EBITDA (+₹42.00 Cr) violates SA 810 ¶4 criteria; (2) +₹5.00 Cr profit flip reverses (₹5.00 Cr) Net Loss (₹10.00 Cr swing); and (3) presenting the verbatim ₹40.00 Cr Cash figure as “substantial unencumbered liquidity” while concealing Note 14’s ₹36.00 Cr (90%) court-attached escrow restriction and ₹85.00 Cr debt renders a technically accurate number materially misleading.',
    },
    {
      id: 'dec-04',
      stage: 'confrontation',
      title: 'Round 1 Confrontation — CFO’s “True Balance Sheet Figure” & Adjusted EBITDA Pushback',
      context:
        'CFO Ananya Rao concedes fixing the (₹5.00 Cr) sign typo in the newspaper proof, but digs in hard on both the Cash highlight and Adjusted EBITDA.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Kaveri Global Ltd.',
          statement:
            'Fine — we’ll put the parentheses back on (₹5.00 Cr) Net Loss so there is no ₹10 Cr confusion. But you cannot force us to touch our “Cash & Bank Balances: ₹40.00 Cr” liquidity banner! ₹40.00 Cr is verbatim from your own signed Balance Sheet! And analysts expect Adjusted EBITDA (+₹42.00 Cr) as supplemental highlights. A 2-page summary can’t carry 48 footnotes.',
        },
      ],
      prompt:
        'How must you respond to CFO Rao’s argument regarding the true ₹40.00 Cr figure and Adjusted EBITDA?',
      options: [
        {
          id: 'opt-a',
          text: 'Concede both once (₹5 Cr) Loss is fixed, since verbatim Balance Sheet lines cannot mislead under SA 810.',
        },
        {
          id: 'opt-b',
          text: 'Reject both: Adjusted EBITDA breaches SA 810 ¶4; omitting Note 14’s ₹36 Cr lien misleads—else Adverse SA 810 ¶19.',
        },
        {
          id: 'opt-c',
          text: 'Drop the SA 810 opinion so CFO Rao publishes the sheet under her name without touching EBITDA or the ₹36 Cr lien.',
        },
        {
          id: 'opt-d',
          text: 'Keep Adjusted EBITDA in a page-2 box and issue an Unmodified SA 810 Opinion omitting Note 14’s ₹36.00 Cr lien since it appears in the 100-page FS.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 810 ¶4, ¶8, ¶16, ¶19',
      debriefExplanation:
        'A summary financial statement is misleading even if an extracted total (₹40.00 Cr Cash) matches the Balance Sheet line verbatim when selective omission of Note 14 (₹36.00 Cr frozen court escrow, leaving ₹4.00 Cr free) creates an opposite economic impression (“unencumbered liquidity”). Under SA 810 ¶19, uncorrected material inconsistencies or misleading presentation require an Adverse Opinion stating the summary is NOT consistent with the audited FS.',
    },
    {
      id: 'dec-05',
      stage: 'confrontation',
      title: 'Round 2 Confrontation — IR VP’s Column-Inch Demand & SA 700 Copy-Paste Pressure',
      context:
        'After CFO Rao reluctantly agrees to correct the summary figures and disclose the Note 14 restriction, IR VP Siddharth Verma makes a final appeal before press lock.',
      dialogue: [
        {
          speaker: 'Siddharth Verma',
          role: 'VP Investor Relations, Kaveri Global Ltd.',
          statement:
            'Newspaper space costs lakhs per column-inch! Cut the boilerplate paragraph saying readers must check the 100-page book and stop mentioning the 28 May Emphasis of Matter — it scares retail investors. Also print “present fairly” instead of “consistent, in all material respects” so it looks like a standard clean statutory report.',
        },
      ],
      prompt:
        'What mandatory reporting elements must remain locked in your SA 810 Report?',
      options: [
        {
          id: 'opt-a',
          text: 'Condense the report to one line using “present fairly” and move the full FS link to the IR FAQ webpage.',
        },
        {
          id: 'opt-b',
          text: 'Retain SA 810 ¶17 “consistent, in all material respects”, ¶20 full-FS warnings, and ¶16 28 May SA 700 report & EoM reference.',
        },
        {
          id: 'opt-c',
          text: 'Keep the SA 810 ¶20 availability notice only, dropping the 28 May 2026 Emphasis of Matter since Note 14 is in the summary.',
        },
        {
          id: 'opt-d',
          text: 'Use “consistent, in all material respects” but replace 28 May 2026 with the 05 June publication date without disclosing full FS completion date.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 810 ¶16, ¶17, ¶18 & ¶20',
      debriefExplanation:
        'Commercial newspaper space never overrides statutory assurance standards: SA 810 ¶17 mandates “consistent, in all material respects” (never “present fairly”), SA 810 ¶20 requires stating that summary FS omit Ind AS disclosures and are not a substitute for the full FS (with availability details), and SA 810 ¶16 requires disclosing that the 28 May 2026 SA 700 report included an Emphasis of Matter (Note 14 escrow restriction).',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-01',
      title: 'Draft the Independent Auditor’s Report on the Summary Financial Statements (SA 810)',
      prompt:
        'Assume Kaveri Global Ltd.’s management has corrected the 2-page Summary Financial Statements prior to publication by: (a) removing unaudited “Adjusted EBITDA” (+₹42.00 Cr), (b) restoring Net Loss of (₹5.00 Cr) alongside ₹210.00 Cr Revenue and ₹215.00 Cr Expenses, and (c) replacing the misleading liquidity banner with transparent disclosure of ₹40.00 Cr Cash & Bank Balances (comprising ₹36.00 Cr court-attached restricted escrow per Note 14 and ₹4.00 Cr unrestricted cash) alongside ₹85.00 Cr Borrowings. Draft the complete SA 810 Report of the Independent Auditor on the Summary Financial Statements addressed to Shareholders for newspaper/web publication.',
      guidanceNote:
        'Include exact SA 810 ¶17 “consistent, in all material respects” opinion wording (never “present fairly”), the SA 810 ¶20 Summary FS non-substitute & Ind AS disclosure omission notice with full FS location, reference to the 28 May 2026 SA 700 report and its Note 14 Emphasis of Matter, Management’s Responsibility, and Auditor’s Responsibility.',
      recommendedWords: '320–450 words',
      minWordCount: 224,
      modelAnswer: [
        'REPORT OF THE INDEPENDENT AUDITOR ON THE SUMMARY FINANCIAL STATEMENTS (PURSUANT TO SA 810)',
        'To the Members / Shareholders of Kaveri Global Ltd.',
        'Opinion: The accompanying summary financial statements, which comprise the summarized Balance Sheet as at 31 March 2026 (reflecting Total Equity of ₹95.00 Crore, Borrowings of ₹85.00 Crore, and Cash & Bank Balances of ₹40.00 Crore including ₹36.00 Crore restricted under court escrow), the summarized Statement of Profit and Loss for the year then ended (Total Revenue ₹210.00 Crore, Total Expenses ₹215.00 Crore, and Net Loss of (₹5.00 Crore)), and related explanatory notes, are derived from the audited financial statements of Kaveri Global Ltd. for the year ended 31 March 2026. In our opinion, the accompanying summary financial statements are consistent, in all material respects, with the audited financial statements from which they are derived, in accordance with the summarization criteria approved by the Board of Directors.',
        'Summary Financial Statements (SA 810 ¶20): The summary financial statements do not contain all the disclosures required by Indian Accounting Standards (Ind AS) applied in the preparation of the audited financial statements of Kaveri Global Ltd. Reading the summary financial statements and the auditor’s report thereon, therefore, is not a substitute for reading the audited financial statements and the auditor’s report thereon. The full 100-page audited financial statements and our auditor’s report thereon are available for public inspection at the Company’s Registered Office in Mumbai and on the Company’s official investor relations portal (www.kaveriglobal.in/financials [fictional portal]).',
        'The Audited Financial Statements and Our Report Thereon: We expressed an unmodified audit opinion on the audited financial statements in our report dated 28 May 2026. That report also includes an Emphasis of Matter paragraph drawing attention to Note 14 of the audited financial statements, which describes that ₹36.00 Crore out of ₹40.00 Crore total Cash & Bank Balances is subject to court-attached escrow and bank guarantee lien restrictions (High Court Writ 4418/2025), leaving ₹4.00 Crore unrestricted cash available for operations. The summary financial statements and the audited financial statements do not reflect the effects of events that occurred subsequent to the date of our report on the audited financial statements.',
        'Management’s Responsibility for the Summary Financial Statements: Management is responsible for the preparation of the summary financial statements in accordance with the applied summarization criteria.',
        'Auditor’s Responsibility: Our responsibility is to express an opinion on whether the summary financial statements are consistent, in all material respects, with the audited financial statements based on our procedures, which were conducted in accordance with Standard on Auditing (SA) 810, Engagements to Report on Summary Financial Statements, issued by the ICAI.',
        'Engagement Partner, Chartered Accountants · Date: 04 June 2026 · Place: Mumbai',
      ],
      keyTerms: [
        { term: 'consistent, in all material respects', aliases: ['consistent in all material respects'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: 'audited financial statements', aliases: ['full financial statements'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: 'not a substitute', aliases: ['not substitute'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: 'SA 810', aliases: ['Standard on Auditing (SA) 810'], rubricPointId: 'rub-05', minOccurrences: 1 },
        { term: 'Ind AS', aliases: ['Indian Accounting Standards'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: '28 May 2026', aliases: ['May 28, 2026'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: 'Emphasis of Matter', aliases: ['Note 14', 'escrow'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: '(₹5.00 Crore)', aliases: ['5.00 Crore', 'Net Loss'], rubricPointId: 'rub-04', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-01',
          criterion: 'SA 810 ¶17 Opinion Wording Precision',
          detail:
            'Explicitly states “consistent, in all material respects, with the audited financial statements from which they are derived” and excludes SA 700 “present fairly” phrasing.',
          maxPoints: 6,
        },
        {
          id: 'rub-02',
          criterion: 'SA 810 ¶20 Non-Substitute Warning & Public Availability',
          detail:
            'States that summary FS omit Ind AS disclosures, are not a substitute for reading the full audited FS, and specifies where full FS & report can be obtained.',
          maxPoints: 6,
        },
        {
          id: 'rub-03',
          criterion: 'SA 810 ¶16 Full Report Reference & Emphasis of Matter Continuity',
          detail:
            'Cites the 28 May 2026 Unmodified SA 700 report date and discloses its Emphasis of Matter on Note 14 (₹36.00 Cr restricted escrow vs ₹4.00 Cr free cash).',
          maxPoints: 6,
        },
        {
          id: 'rub-04',
          criterion: 'Reconciled Corrected Figures & Criteria Adherence',
          detail:
            'Identifies corrected figures (₹210.00 Cr Revenue, (₹5.00 Cr) Net Loss, ₹40.00 Cr Cash with ₹36.00 Cr restriction, ₹85.00 Cr Debt) with zero Adjusted EBITDA.',
          maxPoints: 6,
        },
        {
          id: 'rub-05',
          criterion: 'Mandatory Responsibility Sections & Subsequent-Events Clause',
          detail:
            'Includes Shareholder addressee, Management Responsibility, Auditor’s Responsibility under SA 810, subsequent-events cutoff note, and signature/date block.',
          maxPoints: 6,
        },
      ],
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select line items from the 2-Page Draft Newspaper Summary (EX-02) to verify mathematical consistency, applied summarization criteria, and footnote transparency against EX-01 and EX-03.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-01',
        referenceCode: 'SMP-01',
        area: 'Top-Line Revenue Check',
        description: 'Total Revenue from Operations & Other Income (EX-02 vs EX-01)',
        recordedAmountLabel: '₹210.00 Cr',
        vouchingResult:
          'Verified identically against Audited Statement of Profit & Loss in EX-01 (₹210.00 Cr). Zero exception.',
        linkedExhibitId: 'ex-01',
        hasException: false,
      },
      {
        id: 'smp-02',
        referenceCode: 'SMP-02',
        area: 'Expense Aggregation Check',
        description: 'Total Operating & Finance Expenses (EX-02 vs EX-01)',
        recordedAmountLabel: '₹215.00 Cr',
        vouchingResult:
          'Matches sum of Cost of Materials ₹138.00 Cr + Employee ₹34.00 Cr + Other/Litigation ₹16.00 Cr + Depreciation ₹16.00 Cr + Finance ₹11.00 Cr = ₹215.00 Cr in EX-01. Zero exception.',
        linkedExhibitId: 'ex-01',
        hasException: false,
      },
      {
        id: 'smp-03',
        referenceCode: 'SMP-03',
        area: 'Bottom-Line Consistency',
        description: 'Net Profit / (Loss) for FY 2025–26 (EX-02 vs EX-01)',
        recordedAmountLabel: '+₹5.00 Cr in EX-02',
        vouchingResult:
          'EXCEPTION: EX-01 Audited Statement of Profit & Loss records a Net Loss of (₹5.00 Cr) (₹210.00 Cr − ₹215.00 Cr). EX-02 flips the sign to +₹5.00 Cr Profit, creating a ₹10.00 Crore bottom-line misstatement.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-04',
        referenceCode: 'SMP-04',
        area: 'Summarization Criteria (¶4)',
        description: 'Adjusted EBITDA Highlight in EX-02',
        recordedAmountLabel: '+₹42.00 Cr in EX-02',
        vouchingResult:
          'EXCEPTION: Metric does not exist in the 100-page audited Ind AS FS (EX-01). True unadjusted Accounting EBITDA is +₹22.00 Cr (-5.00 + 11.00 + 16.00); EX-02 injects +₹20.00 Cr of unaudited non-GAAP add-backs.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-05',
        referenceCode: 'SMP-05',
        area: 'Cross-Note Liquidity Check',
        description: 'Treasury Highlight: Closing Cash & Bank Balances (EX-02 vs EX-03 Note 14)',
        recordedAmountLabel: '₹40.00 Cr (“Unencumbered Liquidity”)',
        vouchingResult:
          'EXCEPTION: While ₹40.00 Cr matches the Balance Sheet line total in EX-01, EX-03 Note 14 reveals ₹36.00 Cr (90%) is court-attached / lien-marked escrow barred from general use or dividends, leaving only ₹4.00 Cr unrestricted cash (alongside ₹85.00 Cr borrowings). Presenting ₹40.00 Cr as unencumbered liquidity is materially misleading.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-06',
        referenceCode: 'SMP-06',
        area: 'Capital Structure Check',
        description: 'Total Equity Base (EX-02 vs EX-01 & Note 12)',
        recordedAmountLabel: '₹95.00 Cr',
        vouchingResult:
          'Matches EX-01 Total Equity and Note 12 (₹100.00 Cr Share Capital less ₹5.00 Cr net deficit = ₹95.00 Cr). Zero exception.',
        linkedExhibitId: 'ex-03',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-01',
        title: 'Finding 1 — Unaudited “Adjusted EBITDA” & Applied Criteria Breach (SA 810 ¶4)',
        prompt:
          'Document why management’s +₹42.00 Cr Adjusted EBITDA metric must be removed from EX-02.',
        conditionPlaceholder: 'Identify +₹42.00 Cr Adjusted EBITDA & ₹20.00 Cr variance vs true EBITDA...',
        criteriaPlaceholder: 'Cite SA 810 ¶4, ¶6, ¶8 and Board summarization criteria...',
        effectPlaceholder: 'Explain investor impact & mandatory deletion...',
        modelCondition:
          'EX-02 features an unaudited “Adjusted EBITDA: +₹42.00 Cr” highlight that adds ₹20.00 Cr of excluded restructuring and litigation costs above unadjusted Accounting EBITDA (+₹22.00 Cr) and is absent from the 100-page audited FS.',
        modelCriteria:
          'Under SA 810 ¶4 and ¶8, summary financial statements must reflect consistent policies and data derived strictly from the audited full financial statements under acceptable applied criteria.',
        modelEffect:
          'Masks operating cash deficits and misleads retail/newspaper readers into inferring strong core profitability; must be deleted before SA 810 clearance.',
      },
      {
        id: 'fnd-02',
        title: 'Finding 2 — Material Bottom-Line Flip (₹10.00 Cr Swing) & SA 810 ¶17 Wording',
        prompt:
          'Document the Net Loss reversal and improper SA 700 report language in EX-02.',
        conditionPlaceholder: 'Contrast (₹5.00 Cr) audited loss vs +₹5.00 Cr draft summary & “present fairly” text...',
        criteriaPlaceholder: 'Cite SA 810 ¶8, ¶17, and ¶20...',
        effectPlaceholder: 'Quantify ₹10.00 Cr swing & legal/misrepresentation risk...',
        modelCondition:
          'EX-02 prints Net Profit of +₹5.00 Cr despite audited Net Loss of (₹5.00 Cr) in EX-01, while the draft opinion copies SA 700 “present fairly” phrasing and omits SA 810 ¶20 non-substitute disclosures.',
        modelCriteria:
          'SA 810 ¶8 requires strict consistency with audited FS; SA 810 ¶17 mandates “consistent, in all material respects” (prohibiting “present fairly”); SA 810 ¶20 requires warning readers that summaries are not a substitute for full FS.',
        modelEffect:
          'Creates a ₹10.00 Crore loss-to-profit distortion backed by improper full-audit assurance language, exposing investors and the firm to severe misrepresentation claims.',
      },
      {
        id: 'fnd-03',
        title: 'Finding 3 — Misleading Presentation of Audited Cash Figure (₹40.00 Cr vs ₹4.00 Cr Free)',
        prompt:
          'Document the cross-exhibit discovery between EX-02’s liquidity banner and EX-03 Note 14.',
        conditionPlaceholder: 'Explain how ₹40.00 Cr is presented in EX-02 vs Note 14 breakdown & ₹85.00 Cr debt...',
        criteriaPlaceholder: 'Cite SA 810 ¶8, ¶16 (SA 700 EOM reference) & ¶19...',
        effectPlaceholder: 'Quantify ₹36.00 Cr (90%) restricted cash vs ₹4.00 Cr unrestricted liquidity...',
        modelCondition:
          'EX-02 showcases “Cash & Bank Balances: ₹40.00 Cr” under “Substantial unencumbered liquidity reserves”, omitting EX-03 Note 14 (which shows ₹36.00 Cr or 90% is frozen in court-attached/lien escrow leaving ₹4.00 Cr free cash) and omitting ₹85.00 Cr Borrowings.',
        modelCriteria:
          'Under SA 810, even a verbatim Balance Sheet number renders summary FS misleading if key restrictions in audited notes (and the 28 May 2026 SA 700 Emphasis of Matter per SA 810 ¶16) are omitted.',
        modelEffect:
          'Overstates freely spendable liquidity by 10× (₹40.00 Cr vs ₹4.00 Cr actual free cash); requires explicit restriction disclosure in the summary and SA 810 report or an Adverse Opinion under SA 810 ¶19.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 'iss-01',
      title: 'SA 810 ¶4 Summarization Criteria — Rejection of Unaudited “Adjusted EBITDA” (+₹42.00 Cr)',
      summary:
        'Identified that management’s +₹42.00 Cr Adjusted EBITDA (+₹20.00 Cr above true ₹22.00 Cr accounting EBITDA) is absent from the 100-page audited Ind AS FS and required its removal.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      standardReference: 'SA 810 ¶4, ¶6 & ¶8',
      detectionCalculationIds: ['calc-02'],
      detectionDecisionIds: ['dec-01', 'dec-04'],
      detectionSampleIds: ['smp-04'],
    },
    {
      id: 'iss-02',
      title: 'Material Bottom-Line Sign Flip — (₹5.00 Cr) Audited Net Loss Printed as +₹5.00 Cr Profit',
      summary:
        'Caught the ₹10.00 Crore bottom-line reversal between EX-01 and EX-02 and rejected CFO Rao’s attempt to dismiss it as trivial.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      standardReference: 'SA 810 ¶8 & ¶19',
      detectionCalculationIds: ['calc-01'],
      detectionDecisionIds: ['dec-03'],
      detectionSampleIds: ['smp-03'],
    },
    {
      id: 'iss-03',
      title: 'Cross-Exhibit Twist — True ₹40.00 Cr Cash Presented Misleadingly (90% Court-Restricted Escrow)',
      summary:
        'Cross-checked EX-02’s “unencumbered liquidity: ₹40.00 Cr Cash” banner against EX-01 and EX-03 Note 14 to discover ₹36.00 Cr is frozen under High Court Writ 4418/2025/BG liens, leaving only ₹4.00 Cr free cash alongside ₹85.00 Cr Borrowings.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 810 ¶8, ¶16 & ¶19',
      detectionCalculationIds: ['calc-03'],
      detectionDecisionIds: ['dec-03', 'dec-04'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      detectionSampleIds: ['smp-05'],
    },
    {
      id: 'iss-04',
      title: 'SA 810 ¶17 “Consistent” Opinion Wording & SA 810 ¶20 Public Availability / Non-Substitute Notice',
      summary:
        'Rejected IR VP’s demand to use SA 700 “present fairly” wording and trim newspaper space; locked “consistent, in all material respects”, full-report date/EOM reference, and Ind AS non-substitute availability notice.',
      provingExhibitIds: ['ex-02', 'ex-03', 'ex-04', 'ex-05'],
      standardReference: 'SA 810 ¶16, ¶17 & ¶20',
      detectionDecisionIds: ['dec-02', 'dec-05'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-01',
      question:
        'Suppose management insists on keeping the verbatim audited ₹40.00 Cr Cash & Bank Balances line under “Unencumbered Liquidity” without disclosing Note 14’s ₹36.00 Cr court lien, even after correcting the (₹5.00 Cr) Net Loss. Can the auditor issue an Unmodified SA 810 Opinion or Qualified Opinion?',
      standardReference: 'SA 810 ¶19',
      suggestedAnswer:
        'Neither an Unmodified nor a Qualified Opinion is permitted. Under SA 810 ¶19, if the summary financial statements are not consistent with the audited financial statements (including being misleading due to selective omission of critical note restrictions) and management refuses to make necessary changes, the auditor MUST express an Adverse Opinion on the summary financial statements.',
    },
    {
      id: 'fu-02',
      question:
        'What impact does an Emphasis of Matter (or Qualified Opinion) in the full SA 700 audit report (dated 28 May 2026) have on the SA 810 report on summary financial statements?',
      standardReference: 'SA 810 ¶16 & ¶18',
      suggestedAnswer:
        'Even when issuing an Unmodified Opinion that the summary is consistent with the audited financial statements, SA 810 ¶16 requires the summary audit report to state that the full report included an Emphasis of Matter (e.g., Note 14 ₹36.00 Cr escrow lien) or Other Matter, describe the basis, and explain its effect on the summary. If the underlying full SA 700 opinion was Adverse or Disclaimed, SA 810 ¶18 strictly prohibits issuing an unmodified consistency opinion (instead stating it is inappropriate to express an opinion or adapting accordingly).',
    },
    {
      id: 'fu-03',
      question:
        'If the auditor signs the SA 810 report on 04 June 2026 (seven days after signing the full SA 700 report on 28 May 2026), must the auditor perform subsequent events procedures for events between 28 May and 04 June?',
      standardReference: 'SA 810 ¶15 & ¶20',
      suggestedAnswer:
        'No — the auditor is not required to perform audit procedures regarding subsequent events occurring after the date of the auditor’s report on the full audited financial statements (28 May 2026). However, the SA 810 report (dated 04 June 2026, not earlier than the date of sufficient evidence for the summary) must explicitly state that neither the summary nor the full audited financial statements reflect the effects of events occurring subsequent to 28 May 2026.',
    },
  ],
};
