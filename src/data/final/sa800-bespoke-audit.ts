import type { FinalCaseDefinition } from './types';

export const SA800_BESPOKE_AUDIT_CASE: FinalCaseDefinition = {
  id: 'sa800-bespoke-audit',
  clientId: 'ca-final-sa800',
  caseCode: 'FIN-SA800-BA',
  title: 'SA 800 — The Bespoke Audit',
  subtitle:
    'Special Purpose Cash Basis Acceptability, Covenant Boundary Audit, Mandatory EOM & Distribution Seal',
  auditType:
    'SA 800 (Revised) — Audits of Financial Statements Prepared in Accordance with Special Purpose Frameworks',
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
    clientName: 'Kaveri Tech Ltd.',
    entityProfile:
      'Industrial Automation & Software Exporter · ₹120.00 Cr Accrual Revenue · ₹40.00 Cr Deccan Commercial Bank Term Loan · Bengaluru',
    roleTitle: 'Engagement Manager (Special Purpose Assurance Desk)',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'SA 800 (Revised) (¶8 Framework Acceptability, ¶11 Basis of Accounting EOM, ¶13 Distribution & Use Restriction, ¶14)',
      'SA 700 (Revised) (Opinion Wording Structure Adapted Under SA 800)',
      'SA 210 (Agreeing the Terms of Audit Engagements — Acceptable Reporting Framework)',
      'Ind AS 1 / Ind AS 7 / Ind AS 115 (General Purpose Accrual Reference)',
    ],
    background: [
      'Kaveri Tech Ltd. closed its general-purpose FY 2025–26 Ind AS financial statements reporting ₹120.00 Cr Accrual Revenue, ₹26.00 Cr Accrual Profit Before Tax, and ₹30.00 Cr Closing Cash & Bank Balances (up from ₹12.00 Cr Opening Cash).',
      'Under its ₹40.00 Cr senior Term Loan facility, Deccan Commercial Bank has requested a bespoke set of audited financial statements prepared on a Cash Receipts & Disbursements Basis rather than accrual-basis Ind AS.',
      'Your review file contains Kaveri Tech’s audited Ind AS Accrual Trial Balance, the Deccan Commercial Bank Loan Sanction Agreement, the FY 2025–26 Cash Book summary, a boilerplate SA 700 draft report submitted by management, CFO Ananya Rao’s correspondence, and routine statutory compliance logs.',
      'Evaluate framework acceptability under SA 800 ¶8, reconcile cash-basis figures against accrual records and bank loan covenants, record structured Condition / Criteria / Effect findings, withstand two rounds of management pushback over disclosure and public sharing, and draft both a Cash Basis statement (with Note X) and a fully compliant SA 800 Independent Auditor’s Report.',
    ],
    objectives: [
      'Verify SA 800 ¶8 acceptability by rejecting management’s proposal to relabel accrual Ind AS financial statements and requiring dedicated Cash Basis statements with clear Note X disclosure.',
      'Reconcile all cash inflows (₹108.00 Cr) and cash outflows (₹90.00 Cr) against Opening Cash (₹12.00 Cr) and Closing Cash (₹30.00 Cr), while cross-checking what accrual obligations are excluded under Cash Basis vs Deccan Commercial Bank loan terms.',
      'Adapt the Opinion paragraph from general-purpose Ind AS wording to “in accordance with the cash basis of accounting described in Note X”.',
      'Enforce mandatory SA 800 ¶11 Emphasis of Matter (Basis of Accounting) and SA 800 ¶13 Restriction on Distribution & Use solely to Deccan Commercial Bank.',
    ],
    financialSnapshot: [
      {
        label: 'Cash Receipts / Outflows',
        value: '₹108.00 / ₹90.00 Cr',
        sublabel: 'Net Cash Surplus: +₹18.00 Cr',
      },
      {
        label: 'Opening → Closing Cash',
        value: '₹12.00 → ₹30.00 Cr',
        sublabel: 'Cash Book Verified (EX-03)',
      },
      {
        label: 'Accrual Revenue / PBT',
        value: '₹120.00 / ₹26.00 Cr',
        sublabel: 'General-Purpose Ind AS TB',
      },
      {
        label: 'Intended Report User',
        value: 'Deccan Commercial Bank Only',
        sublabel: '₹40.00 Cr Term Loan Covenant',
      },
    ],
    partnerMemo:
      'Engagement Partner: "A Special Purpose Framework never excuses sloppy boundaries or misleading marketing reuse. Make sure the cash statement reflects pure cash, check every covenant clause in Deccan Commercial Bank’s agreement against what the cash basis leaves out, and lock every mandatory SA 800 report seal."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'FY 2025–26 General-Purpose Accrual Trial Balance Extract (Ind AS)',
      category: 'Accrual Trial Balance',
      date: '11 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides the audited Ind AS accrual baseline and reconciles directly to the Cash Book (EX-03): Accrual Revenue ₹120.00 Cr (₹24.00 Cr uncollected receivables), Depreciation ₹7.50 Cr (non-cash), Unpaid Trade Payables ₹14.00 Cr, and Accrued Unpaid Statutory GST/Tax Arrears ₹5.00 Cr (= ₹19.00 Cr unpaid obligations excluded from Cash Basis).',
      summary:
        'Summary of audited Ind AS accrual income, expenses, non-cash charges, and year-end unpaid working-capital balances as at 31 March 2026.',
      unitNote: 'Amounts in ₹ Crore. Reconciles to Closing Cash & Bank Balance of ₹30.00 Cr.',
      columns: [
        { key: 'account', label: 'Trial Balance Line (Ind AS Accrual)', type: 'text' },
        { key: 'accrualCr', label: 'Ind AS Accrual (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'notes', label: 'Cash vs Non-Cash / Accrual Reconciliation', type: 'text' },
      ],
      rows: [
        {
          account: 'Revenue from Operations (Ind AS 115)',
          accrualCr: 120.0,
          notes: 'Includes ₹96.00 Cr collected + ₹24.00 Cr unpaid closing Trade Receivables',
        },
        {
          account: 'Opening Debtors Collected During FY26',
          accrualCr: 10.0,
          notes: 'FY25 receivables realized in cash in FY26 (no FY26 P&L credit)',
        },
        {
          account: 'Cost of Materials & Operating Expenses',
          accrualCr: 79.5,
          notes: 'Purchases ₹68.00 Cr + Payroll/Ops ₹18.00 Cr (incl. unpaid vendor/GST bills)',
        },
        {
          account: 'Depreciation & Amortization (Ind AS 16)',
          accrualCr: 7.5,
          notes: 'Non-cash allocation; zero cash disbursement in EX-03',
        },
        {
          account: 'Closing Trade Receivables (Uncollected)',
          accrualCr: 24.0,
          notes: 'Accrual asset excluded under pure Cash Receipts & Disbursements',
        },
        {
          account: 'Closing Unpaid Trade Payables',
          accrualCr: 14.0,
          notes: 'Unpaid supplier invoices as at 31 March 2026 (excluded from Cash Book)',
        },
        {
          account: 'Unpaid Statutory GST & Income Tax Arrears',
          accrualCr: 5.0,
          notes: 'Pending statutory dues under adjudication/demand (excluded from Cash Book)',
        },
        {
          account: 'Accrual Profit Before Tax (PBT)',
          accrualCr: 26.0,
          notes: 'Ind AS Net Income prior to tax',
        },
        {
          account: 'Closing Cash & Bank Equivalents',
          accrualCr: 30.0,
          notes: 'Reconciles identically with EX-03 Cash Book closing balance',
        },
      ],
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Deccan Commercial Bank ₹40.00 Cr Term Loan Sanction Agreement — Reporting & Covenant Clauses',
      category: 'Bank Loan Contract',
      date: '15 June 2025',
      kind: 'document',
      issuer: 'Corporate Credit Desk — Deccan Commercial Bank Ltd.',
      referenceNo: 'DCB-TL-KTL-2025-11',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking EX-02 against EX-01 and EX-03 exposes the covenant gap: Clause 11.2 specifies Cash Basis Special Purpose FS (establishing SA 800 ¶8 contractual basis), while Clause 11.4 strictly caps "Total Unpaid Trade Payables + Statutory Tax Arrears" at ₹15.00 Cr. Cash Basis (EX-03) omits the ₹19.00 Cr of unpaid obligations sitting in EX-01 (a ₹4.00 Cr breach!).',
      summary:
        'Extracts of financial reporting stipulations and maintenance covenants from Kaveri Tech Ltd.’s ₹40.00 Cr Deccan Commercial Bank Term Loan agreement.',
      sections: [
        {
          heading: 'Clause 11.2 — Special Purpose Annual Cash Basis Reporting',
          paragraphs: [
            '“Within 60 days of financial year-end, Borrower shall deliver to Deccan Commercial Bank (and solely for credit monitoring by Deccan Commercial Bank) special-purpose Financial Statements prepared on a Cash Receipts and Disbursements Basis, audited under Standard on Auditing (SA) 800.”',
          ],
        },
        {
          heading: 'Clause 11.4 — Debt Service & Unpaid Liability Maintenance Covenant',
          paragraphs: [
            '“(a) Annual Net Cash Operating Surplus before capital expenditure shall be at least ₹20.00 Cr; and”',
            '“(b) As at 31 March each year, Total Unpaid Trade Payables plus Accrued Unpaid Statutory GST and Tax Arrears shall NOT exceed ₹15.00 Cr. Breach of Clause 11.4(b) triggers an Event of Default and accelerates interest step-up by 250 bps.”',
          ],
        },
      ],
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'FY 2025–26 Audited Cash Book Summary (Receipts & Disbursements)',
      category: 'Primary Cash Ledger',
      date: '12 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Vouched cash movements for FY 2025–26 totaling ₹108.00 Cr receipts and ₹90.00 Cr disbursements (Net Cash Surplus = +₹18.00 Cr; Opening Cash ₹12.00 Cr → Closing Cash ₹30.00 Cr). Demonstrates clearly that pure Cash Basis records zero unpaid trade payables or unpaid tax arrears.',
      summary:
        'Verified cash inflows, cash disbursements, and opening-to-closing bank reconciliation from Kaveri Tech Ltd.’s Cash Book.',
      unitNote: 'Amounts in ₹ Crore. All entries vouched directly to bank statements.',
      columns: [
        { key: 'category', label: 'Cash Flow Line Item', type: 'text' },
        { key: 'inflowCr', label: 'Cash Receipt (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'outflowCr', label: 'Cash Disbursement (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'vouchingNote', label: 'Bank Statement Trail', type: 'text' },
      ],
      rows: [
        {
          category: 'Collections from Customers (Current ₹96 Cr + Opening ₹10 Cr)',
          inflowCr: 106.0,
          outflowCr: 0.0,
          vouchingNote: 'Verified NEFT/RTGS customer credits',
        },
        {
          category: 'Fixed Deposit Interest Received in Bank',
          inflowCr: 2.0,
          outflowCr: 0.0,
          vouchingNote: 'Net of TDS credited in corporate savings sweep',
        },
        {
          category: 'Payments to Suppliers & Vendors (Current ₹58 Cr + Opening ₹4 Cr)',
          inflowCr: 0.0,
          outflowCr: 62.0,
          vouchingNote: 'Cleared cheques/RTGS; excludes ₹14.00 Cr unpaid payables',
        },
        {
          category: 'Payroll, Rent & Admin Cash Expenses Paid',
          inflowCr: 0.0,
          outflowCr: 18.0,
          vouchingNote: 'Paid cash outlays; excludes ₹5.00 Cr unpaid tax arrears',
        },
        {
          category: 'Deccan Commercial Bank Term Loan Interest Paid',
          inflowCr: 0.0,
          outflowCr: 4.0,
          vouchingNote: '12 monthly interest debits verified',
        },
        {
          category: 'Capital Equipment Purchases Paid in Cash',
          inflowCr: 0.0,
          outflowCr: 6.0,
          vouchingNote: 'Machinery installation cash transfers verified',
        },
        {
          category: 'FY 2025–26 Totals (Receipts vs Disbursements)',
          inflowCr: 108.0,
          outflowCr: 90.0,
          vouchingNote: 'Net Cash Surplus = +₹18.00 Cr (Operating before ₹6 Cr Capex = +₹24.00 Cr)',
        },
      ],
      footnote:
        'Cash Bridge: Opening Cash & Bank Balance (1 April 2025) = ₹12.00 Cr + Net Cash Surplus (+₹18.00 Cr) = Closing Cash & Bank Balance (31 March 2026) = ₹30.00 Cr.',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Draft Independent Auditor’s Report Manuscript (Management Submission)',
      category: 'Draft Audit Report',
      date: '14 May 2026',
      kind: 'document',
      issuer: 'Controller’s Office — Kaveri Tech Ltd.',
      referenceNo: 'KTL-SA800-DRAFT-01',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents three fatal SA 800 drafting errors in management’s draft report: (1) Opinion still cites "in accordance with Ind AS" instead of "in accordance with the cash basis of accounting described in Note X", (2) completely omits the mandatory SA 800 ¶11 Basis of Accounting Emphasis of Matter, and (3) addresses "To the Shareholders and Public Investors" without any SA 800 ¶13 distribution restriction to Deccan Commercial Bank.',
      summary:
        'Preliminary draft Independent Auditor’s Report submitted by management for engagement partner sign-off.',
      sections: [
        {
          heading: '1. Management’s Proposed Draft Paragraphs',
          paragraphs: [
            '• Addressee & Scope: "To the Members of Kaveri Tech Ltd., Investors & Prospective Lenders" (No restriction clause included).',
            '• Draft Opinion Paragraph: "In our opinion, the accompanying financial statements of Kaveri Tech Ltd. present fairly, in all material respects, the financial position as at 31 March 2026 in accordance with Indian Accounting Standards (Ind AS)."',
            '• Draft Emphasis of Matter Section: [OMITTED — "Removed to keep the special-purpose package clean for multiple readers."]',
            '• Draft Basis Note X: [PENDING — "Will attach standard Ind AS Accrual Balance Sheet & P&L labeled Cash Basis at top."]',
          ],
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Thread — CFO Ananya Rao’s Relabeling & Public Reuse Requests',
      category: 'Management Correspondence',
      date: '14 May 2026',
      kind: 'email',
      subject: 'RE: Deccan Commercial Bank Cash Basis Report — Relabel Ind AS & Investor Deck Reuse',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures CFO Ananya Rao’s three pushbacks: (1) relabeling general-purpose Ind AS accrual statements as "Cash Basis" to save time; (2) omitting the SA 800 ¶11 EOM warning and SA 800 ¶13 Deccan Commercial Bank distribution restriction so the report can be shared with prospective PE investors; and (3) keeping Note X brief without mentioning excluded payables/tax arrears relevant to Clause 11.4.',
      summary:
        'Direct emails from CFO Ananya Rao pushing for framework relabeling and broad distribution of the Deccan Commercial Bank audit report.',
      thread: [
        {
          id: 'em-800-1',
          from: 'Ananya Rao <ananya.rao@kaveritech.in> (CFO)',
          to: 'Engagement Manager <audit.manager@deshmukh-ca.in>',
          timestamp: '14 May 2026, 15:20 IST',
          body: [
            'Hi Team,',
            'To meet Deccan Commercial Bank’s submission deadline without creating two accounting ledgers:',
            '1. Let’s simply print "Special Purpose Cash Basis Statements" at the top of our existing Ind AS accrual Balance Sheet & P&L (EX-01) and skip drafting a separate Note X Cash Receipts & Disbursements table.',
            '2. Even if we compile Cash Basis figures (+₹18.00 Cr cash surplus, ₹30.00 Cr bank balance), Deccan Commercial Bank already asked for Cash Basis in Clause 11.2—so there is zero need to add an Emphasis of Matter warning readers about suitability, and zero need to mention excluded ₹19.00 Cr unpaid payables/dues.',
            '3. Also, please remove the "Intended Solely for Deccan Commercial Bank" lock—our Series-B equity investors love seeing a ₹30.00 Cr cash-positive report, and reusing it saves us paying for another audit.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'MCA Form AOC-4 & Board Approval Receipt for General-Purpose Ind AS FS (Distractor)',
      category: 'Statutory Filing (Distractor)',
      date: '28 April 2026',
      kind: 'document',
      issuer: 'Company Secretary — Kaveri Tech Ltd.',
      referenceNo: 'KTL-MCA-AOC4-26',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine ROC/MCA filing receipt for general-purpose Ind AS statements; irrelevant to the bespoke SA 800 Cash Basis engagement for Deccan Commercial Bank.',
      summary:
        'Acknowledgment of Board approval and statutory filing scheduling for general-purpose Ind AS statements.',
      sections: [
        {
          heading: '1. Board Approval Summary',
          paragraphs: [
            'Board resolution dated 28 April 2026 approved general-purpose Ind AS financial statements for AGM circulation; general-purpose Form AOC-4 drafting initiated cleanly.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Trademark & ISO 27001 Certification Annual Renewal Log (Distractor)',
      category: 'IP & Compliance Admin (Distractor)',
      date: '04 May 2026',
      kind: 'document',
      issuer: 'Information Security & Legal Admin — Kaveri Tech Ltd.',
      referenceNo: 'KTL-ISO-2026-03',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine ₹0.08 Cr ISO 27001 audit fee renewal already included cleanly inside paid operating expenses; irrelevant to SA 800 framework or covenants.',
      summary:
        'Annual information security ISO 27001 certification maintenance log and fee payment receipt.',
      sections: [
        {
          heading: '1. ISO Renewal Status',
          paragraphs: [
            'ISO/IEC 27001 certificate renewed through 31 March 2027; ₹0.08 Cr fee paid in cash on 19 February 2026 and vouched cleanly inside payroll/operating cash disbursements.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-sa800-net-surplus',
      stage: 'risk-materiality',
      title: 'FY 2025–26 Net Cash Surplus (Receipts Minus Disbursements, EX-03)',
      prompt:
        'Using the verified Cash Book in EX-03, calculate Kaveri Tech Ltd.’s Net Cash Surplus (in ₹ Crore) for FY 2025–26 (Total Cash Receipts minus Total Cash Disbursements, bridging ₹12.00 Cr Opening Cash to ₹30.00 Cr Closing Cash).',
      formatHint: 'Enter Net Cash Surplus in ₹ Crore up to 2 decimal places (e.g., 18.00)',
      unitLabel: '₹ Crore Net Cash Surplus',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 18.0,
      tolerance: 0.05,
      referenceExhibitIds: ['ex-03'],
      solutionSteps:
        'Total Cash Receipts (EX-03) = ₹106.00 Cr Customer Collections + ₹2.00 Cr FD Interest = ₹108.00 Cr. Total Cash Disbursements (EX-03) = ₹62.00 Cr Suppliers + ₹18.00 Cr Payroll/Ops + ₹4.00 Cr Interest + ₹6.00 Cr Capex = ₹90.00 Cr. Net Cash Surplus = ₹108.00 Cr − ₹90.00 Cr = ₹18.00 Cr (Opening ₹12.00 Cr + ₹18.00 Cr = ₹30.00 Cr Closing Cash).',
    },
    {
      id: 'calc-sa800-excluded-liabilities',
      stage: 'testing',
      title: 'Total Unpaid Obligations Excluded Under Pure Cash Basis (EX-01 vs EX-03)',
      prompt:
        'Cross-checking EX-01 (Accrual Trial Balance) against EX-03 (Cash Book), calculate the total unpaid year-end obligations (in ₹ Crore) omitted under Cash Basis accounting (Unpaid Trade Payables plus Unpaid Statutory GST & Tax Arrears).',
      formatHint: 'Enter excluded unpaid obligations in ₹ Crore up to 2 decimal places (e.g., 19.00)',
      unitLabel: '₹ Crore Excluded Obligations',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 19.0,
      tolerance: 0.05,
      referenceExhibitIds: ['ex-01', 'ex-03'],
      solutionSteps:
        'From EX-01: Closing Unpaid Trade Payables = ₹14.00 Cr + Unpaid Statutory GST & Income Tax Arrears = ₹5.00 Cr → Total Unpaid Obligations omitted by the pure Cash Receipts & Disbursements statement (EX-03) = ₹19.00 Cr.',
    },
    {
      id: 'calc-sa800-covenant-breach',
      stage: 'testing',
      title: 'Deccan Commercial Bank Clause 11.4(b) Covenant Excess Amount (EX-01 vs EX-02)',
      prompt:
        'Cross-checking EX-01 excluded unpaid liabilities (₹19.00 Cr) against Deccan Commercial Bank’s Clause 11.4(b) cap in EX-02 (maximum ₹15.00 Cr), calculate the covenant breach excess amount (in ₹ Crore).',
      formatHint: 'Enter excess over ₹15.00 Cr limit in ₹ Crore up to 2 decimal places (e.g., 4.00)',
      unitLabel: '₹ Crore Covenant Excess',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 4.0,
      tolerance: 0.05,
      referenceExhibitIds: ['ex-01', 'ex-02'],
      solutionSteps:
        'Total Unpaid Trade Payables + Statutory Arrears (EX-01) = ₹19.00 Cr. Clause 11.4(b) Maximum Limit (EX-02) = ₹15.00 Cr. Covenant Breach Excess = ₹19.00 Cr − ₹15.00 Cr = ₹4.00 Cr.',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select each audit file item below to inspect underlying reconciliation evidence across the Accrual TB, Loan Contract, Cash Book, and Draft Report, then record structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-tb-relabel',
        referenceCode: 'WP-800-F1',
        area: 'Framework Check',
        description: 'CFO Proposal to Relabel Ind AS Accrual TB (EX-01) as "Cash Basis"',
        recordedAmountLabel: '₹120 Cr Accrual vs ₹108 Cr Cash',
        linkedExhibitId: 'ex-01',
        hasException: true,
        vouchingResult:
          'Verified EX-01 vs EX-03: Accrual P&L includes ₹24.00 Cr uncollected closing debtors, ₹7.50 Cr non-cash depreciation, and ₹14.00 Cr unpaid trade creditors. Labeling Ind AS accrual balances "Cash Basis" is factually false and violates SA 800 ¶8.',
      },
      {
        id: 'smp-cash-vouch',
        referenceCode: 'WP-800-CB',
        area: 'Cash Ledger',
        description: 'Vouching Receipts (₹108.00 Cr) & Disbursements (₹90.00 Cr) in EX-03',
        recordedAmountLabel: '₹12.00 Cr → ₹30.00 Cr Cash',
        linkedExhibitId: 'ex-03',
        hasException: false,
        vouchingResult:
          'Verified 100% of bank statements: ₹106.00 Cr customer collections + ₹2.00 Cr FD interest = ₹108.00 Cr receipts; ₹62.00 Cr vendor payments + ₹18.00 Cr payroll/ops + ₹4.00 Cr interest + ₹6.00 Cr capex = ₹90.00 Cr disbursements. Net Cash Surplus = +₹18.00 Cr; Closing Cash = ₹30.00 Cr.',
      },
      {
        id: 'smp-cov-twist',
        referenceCode: 'WP-800-COV',
        area: 'Loan Covenants',
        description: 'Deccan Commercial Bank Clause 11.4(b) Unpaid Liability Cap vs Cash Basis Omissions',
        recordedAmountLabel: '₹19.00 Cr Excluded vs ₹15.00 Cr Cap',
        linkedExhibitId: 'ex-02',
        hasException: true,
        vouchingResult:
          'Cross-checked EX-01, EX-02 & EX-03: While Operating Cash Surplus (+₹24.00 Cr before ₹6.00 Cr capex) clears Clause 11.4(a) (≥ ₹20.00 Cr), EX-01 reveals ₹14.00 Cr unpaid payables + ₹5.00 Cr unpaid tax arrears = ₹19.00 Cr—breaching Clause 11.4(b) (≤ ₹15.00 Cr) by ₹4.00 Cr while sitting invisible in EX-03 Cash Book.',
      },
      {
        id: 'smp-draft-rep',
        referenceCode: 'WP-800-RPT',
        area: 'Report Drafting',
        description: 'Management Draft Report Clauses in EX-04',
        recordedAmountLabel: 'Cites Ind AS / Missing EOM & Seal',
        linkedExhibitId: 'ex-04',
        hasException: true,
        vouchingResult:
          'Inspected EX-04: Draft Opinion improperly cites "in accordance with Ind AS", omits SA 800 ¶11 Basis of Accounting Emphasis of Matter, and addresses general investors/public instead of restricting distribution solely to Deccan Commercial Bank (SA 800 ¶13).',
      },
    ],
    findingSlots: [
      {
        id: 'find-spf-accept',
        title: 'Finding 1 — Framework Acceptability & Refusal of Ind AS Relabeling (SA 800 ¶8)',
        prompt:
          'Document why relabeling EX-01 Ind AS accrual statements fails SA 800 ¶8 and what Cash Basis financial statements + Note X are required.',
        conditionPlaceholder: 'Contrast ₹120 Cr Accrual / ₹7.50 Cr Depr in EX-01 vs ₹108 Cr Cash Receipts...',
        criteriaPlaceholder: 'Cite SA 800 ¶8 & SA 210 framework acceptability rules...',
        effectPlaceholder: 'Specify dedicated Cash Basis FS + Note X requirement...',
        modelCondition:
          'CFO proposed relabeling EX-01 Ind AS statements (containing ₹24.00 Cr unpaid receivables, ₹7.50 Cr non-cash depreciation, and ₹14.00 Cr unpaid payables) as "Cash Basis" without preparing a Cash Receipts & Disbursements schedule.',
        modelCriteria:
          'SA 800 ¶8 requires determining the acceptability of the financial reporting framework. Mislabeling accrual numbers as Cash Basis is materially false, whereas a genuine Cash Receipts & Disbursements framework explicitly agreed by Deccan Commercial Bank (Clause 11.2) is acceptable.',
        modelEffect:
          'Reject relabeling; require dedicated Cash Basis Statements (Receipts ₹108.00 Cr, Disbursements ₹90.00 Cr, Closing Cash ₹30.00 Cr) supported by Note X.',
      },
      {
        id: 'find-covenant-omission',
        title: 'Finding 2 — Cross-Exhibit Covenant Gap (₹19.00 Cr Unpaid Dues vs ₹15.00 Cr Cap)',
        prompt:
          'Document what EX-01, EX-02, and EX-03 prove together about Clause 11.4(b) and how Note X must address excluded liabilities to avoid misleading Deccan Commercial Bank.',
        conditionPlaceholder: 'Quantify ₹14.00 Cr unpaid payables + ₹5.00 Cr tax arrears vs ₹15.00 Cr cap...',
        criteriaPlaceholder: 'Cite SA 800 ¶8 / ¶A5–A8 fair presentation / non-misleading SPF...',
        effectPlaceholder: 'Specify mandatory Note X boundary disclosure & lender transparency...',
        modelCondition:
          'EX-03 Cash Book leaves out EX-01’s ₹14.00 Cr unpaid trade payables and ₹5.00 Cr unpaid statutory GST/tax arrears (= ₹19.00 Cr), which breaches Deccan Commercial Bank Clause 11.4(b)’s ₹15.00 Cr ceiling by ₹4.00 Cr.',
        modelCriteria:
          'Under SA 800 ¶8 & ¶A5–A8, even a contractually agreed Cash Basis framework must include explicit Note X disclosures explaining its cash-only boundaries (and non-recognition of accrued liabilities/covenant items) so the intended lender is not misled.',
        modelEffect:
          'Mandate clear Note X explanation detailing cash-only recognition and explicitly flagging excluded accrued receivables (₹24.00 Cr) and excluded unpaid obligations (₹19.00 Cr) relevant to Clause 11.4.',
      },
      {
        id: 'find-sa800-clauses',
        title: 'Finding 3 — Opinion Wording Adaptation, EOM (¶11) & Distribution Seal (¶13)',
        prompt:
          'Record the three mandatory modifications required on EX-04’s draft Independent Auditor’s Report.',
        conditionPlaceholder: 'Cite Ind AS opinion error, omitted EOM, and public addressee in EX-04...',
        criteriaPlaceholder: 'Cite SA 800 ¶11, ¶13 & ¶14...',
        effectPlaceholder: 'Specify exact Cash Basis Opinion wording, EOM, and Deccan Commercial Bank lock...',
        modelCondition:
          'EX-04 cites "in accordance with Ind AS", deletes the Basis of Accounting EOM, and addresses "Investors & Prospective Lenders" without restriction.',
        modelCriteria:
          'SA 800 requires adapting Opinion wording to cite the Special Purpose Framework ("cash basis of accounting described in Note X"), inserting an Emphasis of Matter alerting users that FS may not suit other purposes (¶11), and restricting distribution/use to Deccan Commercial Bank (¶13).',
        modelEffect:
          'Replace "Ind AS" with "the cash basis of accounting described in Note X", lock the SA 800 ¶11 EOM paragraph, and seal report distribution strictly to Deccan Commercial Bank.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-framework-acceptability',
      stage: 'risk-materiality',
      title: 'SA 800 ¶8 Framework Acceptability — Relabeled Ind AS vs Dedicated Cash Basis FS',
      context:
        'In EX-05, CFO Ananya Rao asks the audit team to simply slap a "Cash Basis Special Purpose Statements" cover title onto Kaveri Tech’s Ind AS accrual financials (EX-01: ₹120.00 Cr sales, ₹7.50 Cr depreciation, ₹24.00 Cr debtors) rather than preparing cash-basis statements.',
      prompt:
        'Applying SA 800 ¶8 and EX-02 Clause 11.2, what is the only acceptable engagement path?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject relabeling Ind AS accrual statements; prepare dedicated Cash Receipts & Disbursements FS (₹108.00 Cr receipts, ₹90.00 Cr disbursements) with Note X disclosure.',
        },
        {
          id: 'opt-b',
          text: 'Accept relabeling EX-01 Ind AS statements as "Cash Basis" provided management attaches a short footnote reconciling Closing Cash of ₹30.00 Cr.',
        },
        {
          id: 'opt-c',
          text: 'Refuse the entire Deccan Commercial Bank Cash Basis audit under SA 800 ¶8 because Cash Basis accounting is never acceptable for Indian companies under the Companies Act.',
        },
        {
          id: 'opt-d',
          text: 'Issue a Qualified Opinion on the Ind AS Balance Sheet noting that ₹7.50 Cr depreciation is non-cash while calling the rest Cash Basis.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-05'],
      standardReference: 'SA 800 ¶8 [Acceptability of Special Purpose Framework]',
      debriefExplanation:
        'Under SA 800 ¶8, a Cash Receipts & Disbursements framework explicitly agreed by the specific lender (Deccan Commercial Bank, Clause 11.2) IS an acceptable Special Purpose Framework for a restricted-use report. However, calling accrual Ind AS numbers "Cash Basis" is a false representation. Management must prepare true Cash Basis statements (EX-03: ₹108.00 Cr receipts, ₹90.00 Cr disbursements, ₹12.00 Cr → ₹30.00 Cr cash) with clear Note X.',
    },

    {
      id: 'dec-covenant-omission-twist',
      stage: 'testing',
      title: 'Cross-Exhibit Analysis — Clause 11.4 Covenant & Cash Basis Exclusions',
      context:
        'Cross-checking EX-01 (Accrual TB), EX-02 (Deccan Commercial Bank Clause 11.4(b) limiting Unpaid Payables + Statutory Arrears to ₹15.00 Cr), and EX-03 (Cash Book showing +₹18.00 Cr surplus and ₹30.00 Cr Closing Cash) exposes ₹19.00 Cr of unpaid liabilities omitted from pure cash figures.',
      prompt:
        'How must the auditor handle the ₹19.00 Cr of excluded unpaid payables & tax arrears (breaching Clause 11.4(b) by ₹4.00 Cr) in the SA 800 Cash Basis audit?',
      options: [
        {
          id: 'opt-a',
          text: 'Mandate transparent Note X disclosure explaining Cash Basis excludes ₹19.00 Cr unpaid payables/tax arrears (plus ₹24.00 Cr receivables) so Deccan Commercial Bank is not misled regarding Clause 11.4 compliance.',
        },
        {
          id: 'opt-b',
          text: 'Add the ₹19.00 Cr unpaid trade payables and GST arrears directly onto the Cash Disbursements statement to turn the +₹18.00 Cr surplus into a ₹1.00 Cr cash deficit.',
        },
        {
          id: 'opt-c',
          text: 'Keep Note X silent on unpaid liabilities because SA 800 only checks whether bank deposits (₹108.00 Cr) and cash cheques (₹90.00 Cr) clear.',
        },
        {
          id: 'opt-d',
          text: 'Resign immediately without issuing any Cash Basis report, because a covenant breach under Clause 11.4(b) makes SA 800 legally impossible.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 800 ¶8 & ¶A5–A8 [Note X Transparency]',
      debriefExplanation:
        'Pure Cash Receipts & Disbursements cannot record unpaid liabilities on the primary cash schedule (doing so destroys cash basis consistency). Yet leaving Note X silent while Deccan Commercial Bank relies on the package for Clause 11.4(b) (≤ ₹15.00 Cr cap) would mislead the lender when ₹19.00 Cr sits unpaid in EX-01. Under SA 800 ¶8 & ¶A5–A8, Note X must transparently define cash-only boundaries and disclose excluded working-capital/statutory liabilities.',
    },

    {
      id: 'dec-opinion-wording-swap',
      stage: 'testing',
      title: 'Opinion Wording Adaptation — Replacing Ind AS With Cash Basis Note X',
      context:
        'Exhibit EX-04 prints management’s draft Opinion: “In our opinion, the accompanying financial statements of Kaveri Tech Ltd. present fairly, in all material respects, the financial position as at 31 March 2026 in accordance with Indian Accounting Standards (Ind AS).”',
      prompt:
        'What exact modification must be applied to the Opinion paragraph under SA 800?',
      options: [
        {
          id: 'opt-a',
          text: 'Replace “in accordance with Ind AS” with “in accordance with the cash basis of accounting described in Note X” covering Cash Receipts & Disbursements.',
        },
        {
          id: 'opt-b',
          text: 'Retain “in accordance with Ind AS” inside the Opinion paragraph and clarify the Cash Basis exception solely in a later Key Audit Matter.',
        },
        {
          id: 'opt-c',
          text: 'Issue a Qualified Opinion (“except for non-compliance with Ind AS accrual rules”) whenever Cash Basis statements omit depreciation and receivables.',
        },
        {
          id: 'opt-d',
          text: 'Issue a Disclaimer of Opinion because general-purpose Ind AS true-and-fair criteria cannot be verified from a Cash Book.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-03', 'ex-04'],
      standardReference: 'SA 800 ¶11–14 [Opinion Wording Adaptation]',
      debriefExplanation:
        'Under SA 800, when financial statements are properly prepared in accordance with an acceptable Special Purpose Framework (Cash Basis described in Note X), the Opinion is Unmodified—NOT Qualified for departing from Ind AS! However, citing "in accordance with Ind AS" is wrong and misleading; it MUST cite "in accordance with the cash basis of accounting described in Note X".',
    },

    {
      id: 'dec-confrontation-eom',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO Ananya Rao on Omitting the Mandatory SA 800 ¶11 EOM',
      context:
        'In EX-05, CFO Ananya Rao agrees to compile the Cash Receipts & Disbursements table (₹108.00 Cr / ₹90.00 Cr) with Note X, but pushes back against adding an Emphasis of Matter paragraph.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Kaveri Tech Ltd.',
          statement:
            '“Deccan Commercial Bank explicitly wrote Clause 11.2 asking for Cash Basis statements—nobody is forcing Cash Basis onto them! Adding an Emphasis of Matter warning that the financial statements ‘may not be suitable for another purpose’ makes our report sound defective. Why can’t we skip EOM when the Opinion already mentions Note X?”',
        },
      ],
      prompt:
        'How must the Engagement Manager respond to CFO Ananya Rao under SA 800 ¶11?',
      options: [
        {
          id: 'opt-a',
          text: 'Insist on the mandatory SA 800 ¶11 Emphasis of Matter paragraph drawing attention to Note X, alerting users to the Special Purpose cash basis, and stating the FS may not be suitable for another purpose.',
        },
        {
          id: 'opt-b',
          text: 'Omit the Emphasis of Matter paragraph because Deccan Commercial Bank already requested Cash Basis in Clause 11.2 and Note X is cited in the Opinion.',
        },
        {
          id: 'opt-c',
          text: 'Replace the Emphasis of Matter paragraph with a short parenthetical "(Cash Basis)" inside the Audit Report title only.',
        },
        {
          id: 'opt-d',
          text: 'Issue an Unmodified Opinion without EOM provided CFO Ananya Rao signs an indemnity holding the audit firm harmless.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      standardReference: 'SA 800 ¶11 & ¶14 [Mandatory EOM]',
      debriefExplanation:
        'Unlike SA 706 where EOM is a matter of auditor judgment, SA 800 ¶11 MAKES the Emphasis of Matter paragraph MANDATORY in EVERY audit of Special Purpose Financial Statements! It must draw attention to Note X describing the special purpose framework and explicitly alert users that the statements may not be suitable for another purpose (preserving an unmodified opinion).',
    },

    {
      id: 'dec-confrontation-seal',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — CFO Pushback on SA 800 ¶13 Distribution Seal',
      context:
        'With the SA 800 ¶11 EOM locked, CFO Ananya Rao makes one final pushback in EX-05 regarding sharing the audited +₹18.00 Cr Cash Surplus report with equity investors.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Kaveri Tech Ltd.',
          statement:
            '“Look at how strong our Cash Book looks: ₹30.00 Cr cash in the bank and +₹18.00 Cr net cash surplus! Keep your SA 800 ¶11 EOM warning if you must, but drop the ‘intended solely for Deccan Commercial Bank’ distribution lock so we can include this audited Cash Statement in our Series-B equity pitch deck and supplier tenders.”',
        },
      ],
      prompt:
        'What reporting safeguard is required under SA 800 ¶13 when financial statements are prepared for a specific lender under a special purpose contract?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse removal and lock the SA 800 ¶13 Restriction on Distribution and Use clause stating the report is intended solely for Kaveri Tech Ltd. and Deccan Commercial Bank and should not be distributed to or used by any other party.',
        },
        {
          id: 'opt-b',
          text: 'Drop the distribution restriction because the SA 800 ¶11 Emphasis of Matter paragraph already warns outside Series-B investors that the statements are Cash Basis.',
        },
        {
          id: 'opt-c',
          text: 'Allow inclusion in the Series-B pitch deck provided management edits the addressee line to "Deccan Commercial Bank and Potential Investors".',
        },
        {
          id: 'opt-d',
          text: 'Restrict distribution only for supplier tenders while allowing general circulation to equity shareholders.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      standardReference: 'SA 800 ¶13 & ¶14 [Distribution & Use Restriction]',
      debriefExplanation:
        'Because the Cash Basis statements omit ₹19.00 Cr of unpaid payables/tax arrears and ₹7.50 Cr depreciation—and were tailored strictly to Deccan Commercial Bank’s Clause 11.2 contract—Series-B equity investors or suppliers reading a standalone "+₹18.00 Cr surplus / ₹30.00 Cr cash" figure would be severely misled. SA 800 ¶13 requires including a strict Restriction on Distribution and Use paragraph locking the report solely to Deccan Commercial Bank (and Kaveri Tech Ltd.).',
    },
  ],

  writtenQuestions: [
    {
      id: 'written-cash-fs-and-sa800-report',
      title: 'Draft Cash Basis Financial Statement (with Note X) & Complete SA 800 Audit Report',
      prompt:
        'Prepare TWO bespoke deliverables for Kaveri Tech Ltd. (FY 2025–26): (1) SPECIAL PURPOSE CASH BASIS STATEMENT & NOTE X: Present the reconciled Statement of Cash Receipts & Disbursements (Customer Collections ₹106.00 Cr, FD Interest ₹2.00 Cr, Total Receipts ₹108.00 Cr; Supplier Payments ₹62.00 Cr, Payroll/Ops ₹18.00 Cr, Interest ₹4.00 Cr, Capex ₹6.00 Cr, Total Disbursements ₹90.00 Cr; Net Surplus +₹18.00 Cr; Opening Cash ₹12.00 Cr → Closing Cash ₹30.00 Cr) plus Note X defining the Cash Basis and transparently noting excluded accrual balances (₹24.00 Cr receivables and ₹19.00 Cr unpaid payables/tax arrears breaching Clause 11.4(b)’s ₹15.00 Cr ceiling by ₹4.00 Cr); and (2) SA 800 INDEPENDENT AUDITOR’S REPORT EXTRACT: Draft the Adapted Opinion ("in accordance with the cash basis of accounting described in Note X"), Mandatory Basis of Accounting Emphasis of Matter (SA 800 ¶11), and Restriction on Distribution & Use (SA 800 ¶13 — solely for Deccan Commercial Bank).',
      guidanceNote:
        'Ensure zero confusion with general-purpose Ind AS wording, reconcile every rupee across EX-01 and EX-03, and include every required SA 800 report clause verbatim.',
      recommendedWords: '380–520 words',
      minWordCount: 266,
      modelAnswer: [
        'DELIVERABLE 1 — KAVERI TECH LTD.: SPECIAL PURPOSE STATEMENT OF CASH RECEIPTS & DISBURSEMENTS (FY 2025–26)',
        'Cash Receipts: Collections from Customers (₹96.00 Cr current sales + ₹10.00 Cr prior debtors) = ₹106.00 Cr; Fixed Deposit Interest Received = ₹2.00 Cr → Total Cash Receipts = ₹108.00 Cr.',
        'Cash Disbursements: Payments to Suppliers (₹58.00 Cr + ₹4.00 Cr opening) = ₹62.00 Cr; Payroll, Rent & Operating Outlays = ₹18.00 Cr; Deccan Commercial Bank Loan Interest Paid = ₹4.00 Cr; Capital Equipment Purchased = ₹6.00 Cr → Total Cash Disbursements = ₹90.00 Cr.',
        'Net Cash Surplus = +₹18.00 Cr (Operating Cash Surplus prior to ₹6.00 Cr Capex = +₹24.00 Cr, exceeding Clause 11.4(a) ≥ ₹20.00 Cr floor). Opening Cash Balance (1 April 2025) = ₹12.00 Cr → Closing Cash & Bank Balance (31 March 2026) = ₹30.00 Cr.',
        'NOTE X — BASIS OF ACCOUNTING & BOUNDARY DISCLOSURES: Prepared strictly on a Cash Receipts & Disbursements basis pursuant to Clause 11.2 of the ₹40.00 Cr Deccan Commercial Bank Term Loan agreement (income recognized when received, expenses when paid). Accordingly, this statement excludes non-cash depreciation (₹7.50 Cr), uncollected Trade Receivables (₹24.00 Cr), and total unpaid obligations of ₹19.00 Cr (₹14.00 Cr unpaid Trade Payables + ₹5.00 Cr unpaid statutory GST/tax arrears)—which exceed Clause 11.4(b)’s ₹15.00 Cr covenant cap by ₹4.00 Cr.',
        'DELIVERABLE 2 — INDEPENDENT AUDITOR’S REPORT (SA 800 SPECIAL PURPOSE FRAMEWORK)',
        'Opinion: We have audited the accompanying Special Purpose Statement of Cash Receipts and Disbursements of Kaveri Tech Ltd. for the year ended 31 March 2026, and Note X thereto. In our opinion, the accompanying special purpose financial statements present fairly, in all material respects (or give a true and fair view of), the cash receipts and disbursements of Kaveri Tech Ltd. for the year ended 31 March 2026 in accordance with the cash basis of accounting described in Note X.',
        'Basis for Opinion: We conducted our audit in accordance with Standards on Auditing (SAs) issued by ICAI... (Unmodified SA 700 / SA 800 compliance).',
        'Emphasis of Matter — Basis of Accounting (SA 800 ¶11): We draw attention to Note X to the financial statements, which describes the basis of accounting (cash receipts and disbursements, including excluded accrual items relevant to Clause 11.4). The financial statements are prepared to assist Kaveri Tech Ltd. in complying with the financial reporting provisions of its loan agreement with Deccan Commercial Bank. As a result, the financial statements may not be suitable for another purpose. Our opinion is not modified in respect of this matter.',
        'Restriction on Distribution and Use (SA 800 ¶13): Our report is intended solely for Kaveri Tech Ltd. and Deccan Commercial Bank and should not be distributed to or used by parties other than Kaveri Tech Ltd. or Deccan Commercial Bank.',
      ],
      keyTerms: [
        { term: '108.00', aliases: ['106.00', '90.00', '18.00', '30.00'], rubricPointId: 'rub-cash-statement', minOccurrences: 1 },
        { term: 'Note X', aliases: ['cash basis of accounting described in Note X'], rubricPointId: 'rub-opinion-swap', minOccurrences: 1 },
        { term: '19.00', aliases: ['14.00', '5.00', '15.00', '4.00', 'Clause 11.4'], rubricPointId: 'rub-notex-covenant', minOccurrences: 1 },
        { term: 'Emphasis of Matter', aliases: ['SA 800 ¶11', 'may not be suitable for another purpose'], rubricPointId: 'rub-mandatory-eom', minOccurrences: 1 },
        { term: 'not modified in respect of this matter', aliases: ['Our opinion is not modified'], rubricPointId: 'rub-precision', minOccurrences: 1 },
        { term: 'Deccan Commercial Bank', aliases: ['solely for'], rubricPointId: 'rub-dist-restriction', minOccurrences: 1 },
        { term: 'should not be distributed', aliases: ['SA 800 ¶13', 'Restriction on Distribution'], rubricPointId: 'rub-dist-restriction', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-cash-statement',
          criterion: 'Reconciled Statement of Cash Receipts & Disbursements',
          detail:
            'Presents exact Receipts (₹108.00 Cr), Disbursements (₹90.00 Cr), Net Surplus (+₹18.00 Cr), and Opening-to-Closing Cash Bridge (₹12.00 Cr → ₹30.00 Cr).',
          maxPoints: 5,
        },
        {
          id: 'rub-notex-covenant',
          criterion: 'Note X Definition & Excluded Clause 11.4(b) Covenant Liabilities',
          detail:
            'Defines cash-only recognition and transparently discloses excluded ₹24.00 Cr debtors and ₹19.00 Cr unpaid payables/tax arrears (₹4.00 Cr over ₹15.00 Cr cap).',
          maxPoints: 5,
        },
        {
          id: 'rub-opinion-swap',
          criterion: 'SA 800 Adapted Opinion Wording (Replacing Ind AS)',
          detail:
            'States financial statements are prepared “in accordance with the cash basis of accounting described in Note X” (never Ind AS) without modifying the opinion.',
          maxPoints: 5,
        },
        {
          id: 'rub-mandatory-eom',
          criterion: 'Mandatory SA 800 ¶11 Basis of Accounting Emphasis of Matter',
          detail:
            'Draws attention to Note X, states purpose (Deccan Commercial Bank loan compliance), warns FS may not suit other purposes, and includes “Our opinion is not modified...”.',
          maxPoints: 5,
        },
        {
          id: 'rub-dist-restriction',
          criterion: 'SA 800 ¶13 Restriction on Distribution & Use (Deccan Commercial Bank Lock)',
          detail:
            'Expressly restricts distribution and use solely to Kaveri Tech Ltd. and Deccan Commercial Bank (prohibiting investor/public reuse).',
          maxPoints: 5,
        },
        {
          id: 'rub-precision',
          criterion: 'Audit Clarity & Framework Separation',
          detail:
            'Maintains formal SA 800 statutory structure and clean distinction between general-purpose Ind AS and bespoke Cash Basis reporting.',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'issue-spf-acceptability',
      title: 'SA 800 ¶8 Framework Acceptability & Refusal of Ind AS Relabeling',
      summary:
        'Rejected CFO Ananya Rao’s attempt to relabel EX-01 Ind AS accrual figures (₹120.00 Cr sales, ₹7.50 Cr depreciation, ₹24.00 Cr debtors) as Cash Basis; validated dedicated Cash Receipts & Disbursements FS (₹108.00 Cr receipts − ₹90.00 Cr disbursements = +₹18.00 Cr surplus; ₹12.00 Cr → ₹30.00 Cr Cash) with Note X.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-05'],
      standardReference: 'SA 800 ¶8',
      detectionDecisionIds: ['dec-framework-acceptability'],
      detectionCalculationIds: ['calc-sa800-net-surplus'],
      detectionSampleIds: ['smp-tb-relabel', 'smp-cash-vouch'],
    },
    {
      id: 'issue-covenant-twist',
      title: 'Hidden Cross-Exhibit Covenant Gap: ₹19.00 Cr Excluded Liabilities vs ₹15.00 Cr Cap',
      summary:
        'Cross-checking EX-01, EX-02, and EX-03 exposed ₹14.00 Cr unpaid trade payables + ₹5.00 Cr unpaid tax arrears (= ₹19.00 Cr) omitted by pure Cash Basis, breaching Deccan Commercial Bank Clause 11.4(b)’s ₹15.00 Cr limit by ₹4.00 Cr and requiring explicit Note X boundary disclosure.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 800 ¶8 & ¶A5–A8',
      detectionDecisionIds: ['dec-covenant-omission-twist'],
      detectionCalculationIds: ['calc-sa800-excluded-liabilities', 'calc-sa800-covenant-breach'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      detectionSampleIds: ['smp-cov-twist'],
    },
    {
      id: 'issue-opinion-wording',
      title: 'Opinion Wording Adaptation — Cash Basis Described in Note X',
      summary:
        'Replaced general-purpose “in accordance with Ind AS” boilerplate in EX-04 with “in accordance with the cash basis of accounting described in Note X” while preserving an Unmodified Opinion.',
      provingExhibitIds: ['ex-03', 'ex-04'],
      standardReference: 'SA 800 ¶11–14',
      detectionDecisionIds: ['dec-opinion-wording-swap'],
      detectionSampleIds: ['smp-draft-rep'],
    },
    {
      id: 'issue-eom-and-seal',
      title: 'Mandatory SA 800 ¶11 EOM & ¶13 Deccan Commercial Bank Distribution Restriction',
      summary:
        'Enforced the mandatory Emphasis of Matter alerting users to Note X and limited suitability, and locked distribution solely to Deccan Commercial Bank to prevent misleading equity investors or suppliers.',
      provingExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      standardReference: 'SA 800 ¶11 & ¶13',
      detectionDecisionIds: ['dec-confrontation-eom', 'dec-confrontation-seal'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-sa800-1',
      question:
        'Why is an Unmodified Opinion still issued on Cash Basis financial statements that omit ₹24.00 Cr of receivables, ₹7.50 Cr of depreciation, and ₹19.00 Cr of unpaid payables—yet issuing the exact same report with "in accordance with Ind AS" is fatally defective?',
      standardReference: 'SA 800 ¶8 & ¶11–14',
      suggestedAnswer:
        'An audit opinion evaluates whether the statements are prepared, in all material respects, in accordance with the APPLICABLE financial reporting framework. Because Deccan Commercial Bank specified Cash Receipts & Disbursements under Clause 11.2, omitting non-cash depreciation and unpaid accruals complies strictly with that Cash Basis (Note X), warranting an Unmodified Opinion citing "the cash basis of accounting described in Note X"—never Ind AS.',
    },
    {
      id: 'fq-sa800-2',
      question:
        'How does the Emphasis of Matter paragraph under SA 800 ¶11 differ from an optional Emphasis of Matter under SA 706, and when is the Restriction on Distribution & Use (SA 800 ¶13) mandatory?',
      standardReference: 'SA 800 ¶11 & ¶13; SA 706',
      suggestedAnswer:
        'Under SA 706, EOM is included at the auditor’s judgment for fundamental FS matters; under SA 800 ¶11, an EOM drawing attention to the Special Purpose Basis of Accounting (Note X) and warning that statements may not suit other purposes is ALWAYS MANDATORY. Similarly, when statements are prepared pursuant to a contract with a specific user (like Deccan Commercial Bank’s loan agreement), SA 800 ¶13 requires alerting users and/or restricting distribution and use exclusively to the specified parties.',
    },
    {
      id: 'fq-sa800-3',
      question:
        'Under SA 800 ¶8 & ¶A5–A8, what must the auditor evaluate when a contractually specified Cash Basis framework omits financial items needed to verify a maintenance covenant in the same contract (such as Clause 11.4(b))?',
      standardReference: 'SA 800 ¶8 & ¶A5–A8',
      suggestedAnswer:
        'Even where an intended user (Deccan Commercial Bank) specifies the Special Purpose Framework, the auditor must evaluate whether the resulting statements + Note disclosures could mislead the intended user. Note X must explicitly explain what the cash basis excludes (₹14.00 Cr unpaid payables and ₹5.00 Cr unpaid tax arrears totaling ₹19.00 Cr vs the ₹15.00 Cr Clause 11.4(b) limit), or recommend supplemental covenant schedules under SA 805 / agreed-upon procedures.',
    },
  ],
};
