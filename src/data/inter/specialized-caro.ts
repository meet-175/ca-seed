import type { InterCaseDefinition } from './types';

export const SPECIALIZED_CARO_EXTENSION: InterCaseDefinition = {
  id: 'clause-checker-caro-pack',
  clientId: 'caro-clause-pack',
  caseCode: 'CASE-INTER-CARO20',
  title: 'CARO 2020 — 10 Integrated Company Case Files & Reporting Pack',
  subtitle:
    'Companies (Auditor’s Report) Order, 2020 · Multi-Clause Group Review, Quantitative Tests & Statutory Paragraph Drafting',
  auditType: 'Statutory Audit · CARO 2020 Comprehensive Practice (CA Intermediate)',
  mode: 'inter',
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
      title: 'CARO 2020 Core Reporting Framework & Multi-Clause Thresholds',
      summary:
        'CARO 2020 reporting turns on exact applicability, class-level percentage thresholds, statutory-due aging, cash-loss adjustments, and cross-checking management representations against external registry and bank records.',
      keyPoints: [
        'Applicability & Exemptions (Para 1): Private companies satisfying paid-up capital/reserves, borrowing, and turnover thresholds without holding/subsidiary status of a public company are exempt.',
        'PPE & Inventory Clauses: Clause 3(i)(c) covers title deeds not held in the company’s name; Clause 3(i)(d) triggers on >= 10% PPE/intangible revaluation; Clause 3(ii)(a) triggers on >= 10% discrepancy in any class of inventory; Clause 3(ii)(b) covers quarterly bank returns for working-capital limits > Rs 5 crore.',
        'Loans, Diversion, Fraud & Cash Losses: Exclude routine HR non-KMP employee advances from Clause 3(iii); Clause 3(ix)(b)-(d) track wilful defaulter status, term-loan diversion, and short-term funds used long-term; Clause 3(xi)(b) requires Form ADT-4 only when fraud >= Rs 1.00 crore; Clause 3(xvii) adjusts accounting profit/loss for non-cash items.',
        'Going Concern Linkage (Clause 3(xix) vs. SA 570): Clause 3(xix) addresses whether material uncertainty exists regarding liabilities falling due within 1 year; in the main audit report, report under a separate Material Uncertainty Related to Going Concern section (never as an Emphasis of Matter).',
      ],
      references: ['CARO 2020', 'Companies Act, 2013', 'SA 570', 'SA 240', 'SA 230'],
      penaltyPoints: 3,
    },
    hintLevelPenalties: [1, 1, 2],
    stageHints: {
      'exhibit-room': {
        level1:
          'Review every company file CF-01..CF-10 plus the group correspondence digest EX-11; distinguish clean files from files containing reportable clause exceptions.',
        level2:
          'Check Company Identification Numbers (CIN) and bank notices across EX-11 against management representations inside CF-06.',
        level3:
          'CF-08 (Nilgiri Tea) and CF-10 (Deccan Software, exempt private entity) are clean; the other 8 company files plus EX-11 hold active evidence.',
      },
      'risk-materiality': {
        level1:
          'Re-compute PPE revaluation percentage on Carrying Value (pre-revaluation base) and inventory shortage percentage on the specific inventory class.',
        level2:
          'Apply CARO exemption rules before testing clauses on CF-10, and remember the Rs 1.00 crore threshold separating Board vs. Form ADT-4 fraud reporting.',
        level3:
          'CF-01 land increase = (1,180 - 980) / 980; CF-02 Finished Flour shortage = 34.10 / 310.00.',
      },
      testing: {
        level1:
          'Cross-check every company’s Q3 bank returns, cash losses, unrecorded tax disclosures, and bank consortium notices across EX-01..EX-11.',
        level2:
          'Compare CF-06 management’s representation on wilful default against Western Public Bank notice BOB/SAMB/2026/WD-419 in EX-11.',
        level3:
          'Aggregate CF-02 bank overstatement = 1,180 - 940; CF-03 cash loss = 105 - 65; ensure CF-07 main report uses SA 570 MURGC, not Emphasis of Matter.',
      },
      confrontation: {
        level1:
          'Evaluate management’s pushback under SA 200 professional skepticism and factual reporting requirements of CARO 2020.',
        level2:
          'Pending writ petitions or later credit-limit renewals do not erase a bank’s wilful defaulter declaration or a Q3 quarterly stock-statement mismatch.',
        level3:
          'Report Western Public Bank’s declared wilful defaulter tag under Cl. 3(ix)(b) and CF-02’s Rs 240.00 L Q3 stock mismatch under Cl. 3(ii)(b).',
      },
      'written-report': {
        level1:
          'Draft concise, factual CARO 2020 paragraphs citing exact company names, rupee figures, sub-clauses, and dates.',
        level2:
          'Cover CF-01 (3(i)(c)/(d)), CF-02 (3(ii)(a)/(b)), CF-06 (3(ix)(b)/(c)), and CF-07 (3(xix) + SA 570 MURGC separation).',
        level3:
          'For CF-07, state clearly that the main audit report carries a separate Material Uncertainty Related to Going Concern section under SA 570 and never an Emphasis of Matter.',
      },
    },
  },
  briefing: {
    clientName: 'CARO 2020 Multi-Company Review Desk — 10 Integrated Audit Files',
    entityProfile:
      'Audit Partner Consolidation Desk · Reviewing FY 2025-26 Draft CARO Schedules across 10 Fictional Group & Standalone Client Companies (CF-01 to CF-10)',
    roleTitle: 'Audit Senior — CARO 2020 Technical Review',
    reportingPeriod: 'Financial Year Ended 31 March 2026',
    applicableStandards: [
      'Companies (Auditor’s Report) Order, 2020 (CARO 2020)',
      'Companies Act, 2013 (Sec. 42, 62, 73–76, 135, 138, 143(12), 148, 177, 188)',
      'SA 240, SA 250, SA 500, SA 570 & SA 230',
    ],
    background: [
      'Rather than isolated three-click drills, real statutory audit sign-off requires reviewing complete client files containing multiple overlapping CARO 2020 clauses, reconciling figures, clean balances, and routine administrative material.',
      'Across Exhibits EX-01 to EX-10 sit ten complete company case files (CF-01 through CF-10), covering Fixed Assets & Title Deeds, Inventory & Bank Statements, Loans & Cash Losses, Deposits & Fraud, Cost Records & Tax Surrenders, Term Loans & CSR, Going Concern & Auditor Resignation, Preferred Allotments, and Private-Company Exemptions—alongside EX-11, a routine administrative & registry digest.',
      'Inspect all files systematically, verify every computation and clause applicability decision, cross-check company CINs and representations across documents, and draft the formal CARO 2020 reporting paragraphs for review.',
    ],
    objectives: [
      'Examine all 10 Company Case Files (CF-01..CF-10) and Group Digest EX-11, distinguishing exempt/clean companies from reportable files.',
      'Verify quantitative CARO triggers (10% PPE revaluation, 10% inventory class variance, Q3 working-capital bank mismatch, and cash loss adjustment).',
      'Reconcile cross-document facts affecting statutory clauses and refute incomplete management representations.',
      'Draft formal CARO 2020 reporting paragraphs ready for statutory sign-off without conflating Going Concern (SA 570 MURGC) with Emphasis of Matter.',
    ],
    financialSnapshot: [
      {
        label: 'Client Files Reviewed',
        value: '10 Companies',
        sublabel: 'CF-01..CF-10 + Group Digest EX-11',
      },
      {
        label: 'Clauses Tested',
        value: 'Cl. 3(i)–3(xx)',
        sublabel: 'Full CA Intermediate scope',
      },
      {
        label: 'CF-01 PPE Gross Block',
        value: 'Rs 4,200.00 L',
        sublabel: 'Land revalued +Rs 200.00 L',
      },
      {
        label: 'CF-02 Inventory / Limit',
        value: 'Rs 940.00 L / 12 Cr',
        sublabel: 'Finished Flour book Rs 310.00 L',
      },
    ],
    partnerMemo:
      'Review Note from Engagement Partner Vikram Seth (Engagement Manager): "Every junior on our team filed one summary sheet per company—CF-01 through CF-10—plus our weekly admin & legal digest (EX-11). Check whether any company is actually exempt or clean, verify every percentage and reconciliation, cross-check all notices carefully, and draft the final CARO paragraphs before Partner sign-off."',
  },
  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      title: 'CF-01 · Narmada Precision Castings Ltd. (PPE, Title Deeds & Statutory Dues)',
      category: 'Company File CF-01',
      date: '2026-04-10',
      kind: 'document',
      summary:
        'Multi-clause PPE and tax compliance dossier for Narmada Precision Castings Ltd. (Public Listed Entity, FY 2025-26).',
      isKeyEvidence: true,
      evidenceRationale:
        'Triggers CARO Cl. 3(i)(c) (Rs 185.00 L annex building deed in former promoter’s name), Cl. 3(i)(d) (20.41% upward revaluation of Freehold Land exceeding 10%), Cl. 3(vii)(a) (Rs 14.20 L undisputed GST unpaid > 6 months), and Cl. 3(vii)(b) (Rs 28.50 L disputed IT demand at CIT(A)).',
      issuer: 'Statutory Audit File · CF-01',
      referenceNo: 'CF-01 / CIN U72900MH2021PTC0DEMO',
      sections: [
        {
          heading: '1. Property, Plant & Equipment Schedule (Clauses 3(i)(a), (b), (c), (d))',
          paragraphs: [
            'Total Closing Gross Block as of 31 March 2026 equals Rs 4,200.00 lakh, comprising Plant & Machinery Rs 2,650.00 lakh, Land & Factory Buildings Rs 1,180.00 lakh, and Vehicles & IT Hardware Rs 370.00 lakh. Quantitative Fixed Asset Register records full location and identification numbers, and annual physical verification covered 100% of machinery with zero material discrepancies.',
            'Revaluation Record (Clause 3(i)(d)): Effective 31 December 2025, Freehold Land was revalued upwards from its carrying value of Rs 980.00 lakh to Rs 1,180.00 lakh (+Rs 200.00 lakh) based on a valuation report dated 20 December 2025 issued by Registered Valuer Er. S. Patwardhan.',
            'Title Deed Inspection (Clause 3(i)(c)): Within Buildings, the Plot-B Factory Annex carrying value Rs 185.00 lakh (acquired in FY 2019-20) still stands registered in the personal name of former promoter-director Shri R. K. Deshmukh; mutation into company name remains pending due to stamp duty dispute.',
          ],
        },
        {
          heading: '2. Statutory Dues Summary & Routine Operations (Clause 3(vii) & Distractor)',
          paragraphs: [
            'Clause 3(vii)(a): Undisputed CGST/SGST liability for July 2025 totaling Rs 14.20 lakh (statutory due date 20 August 2025) remained unpaid as on 31 March 2026 (outstanding for more than 6 months from payable date). PF and TDS were paid on time.',
            'Clause 3(vii)(b): Disputed Income-tax demand for AY 2021-22 amounting to Rs 28.50 lakh (Rs 5.70 lakh deposited under protest) is currently pending appeal before the Commissioner of Income-tax (Appeals).',
            'Irrelevant Operational Note: Annual ISO 14001 safety committee audit passed with 12/12 attendance logs, and staff canteen subsidy bills totaling Rs 6.40 lakh reconciled to vendor invoices.',
          ],
        },
      ],
      footerNote:
        'PPE Reconciliation: Rs 2,650.00 L + Rs 1,180.00 L + Rs 370.00 L = Rs 4,200.00 lakh.',
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      title: 'CF-02 · Dakshin Agro Foods Ltd. (Inventory Verification & Working Capital Limits)',
      category: 'Company File CF-02',
      date: '2026-04-10',
      kind: 'table',
      summary:
        'Class-wise physical inventory verification summary and Q3 Deccan Commercial Bank working-capital bank statement comparison (Sanctioned Cash Credit limit Rs 12.00 Crore against current assets).',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes 11.00% (>= 10% threshold) physical shortage in Finished Flour (Rs 34.10 L on Rs 310.00 L) under Cl. 3(ii)(a) and a Rs 240.00 L overstatement in Q3 Dec 2025 stock statements submitted to Deccan Commercial Bank under Cl. 3(ii)(b).',
      unitNote: 'Amounts in Rs lakh · Public Company · Sanctioned Deccan Commercial Bank CC Limit = Rs 12.00 Crore (> Rs 5 Crore)',
      columns: [
        { key: 'ref', label: 'Class / Return Item', type: 'text', filterable: true },
        { key: 'books', label: 'Book Value (Rs L)', type: 'number', align: 'right' },
        { key: 'verified', label: 'Physical / Bank Reported (Rs L)', type: 'number', align: 'right' },
        { key: 'variance', label: 'Variance / Remarks', type: 'text' },
      ],
      rows: [
        {
          ref: 'INV-RAW · Raw Wheat & Grain',
          books: 510.0,
          verified: 504.9,
          variance: 'Shortage Rs 5.10 L (1.00% — below 10% class threshold; adjusted in books)',
        },
        {
          ref: 'INV-PKG · Packaging Materials',
          books: 120.0,
          verified: 120.0,
          variance: 'Nil variance · Physical count matches perpetual register',
        },
        {
          ref: 'INV-FIN · Finished Flour & Bran',
          books: 310.0,
          verified: 275.9,
          variance: 'Physical shortage Rs 34.10 L (11.00% of Finished Flour class — moisture & pilferage)',
        },
        {
          ref: 'WC-Q3 · Q3 Dec 2025 Stock Statement (Deccan Commercial Bank)',
          books: 940.0,
          verified: 1180.0,
          variance: 'Bank statement reported Rs 1,180.00 L vs. Books Rs 940.00 L (unreconciled +Rs 240.00 L)',
        },
        {
          ref: 'UTIL-COLD · Distractor: Cold-Storage Power Bill',
          books: 4.15,
          verified: 4.15,
          variance: 'Paid cleanly on due date to BESCOM · Not a CARO clause item',
        },
      ],
      footnote:
        'Total Book Inventory = Rs 510.00 L + Rs 120.00 L + Rs 310.00 L = Rs 940.00 lakh. Deccan Commercial Bank CC limit was renewed routinely on 05 March 2026.',
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      title: 'CF-03 · Suryodaya Logistics & Warehousing Ltd. (Loans, Defaults & Cash Losses)',
      category: 'Company File CF-03',
      date: '2026-04-10',
      kind: 'table',
      summary:
        'Consolidated schedule of loans granted, Meridian Bank term-loan repayment status, and 2-year cash-loss reconciliation for Suryodaya Logistics & Warehousing Ltd.',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes Cl. 3(iii)(a)/(c)/(f) interest-free demand advance of Rs 145.00 L to associate company (while excluding Rs 6.00 L HR employee loan), Cl. 3(ix)(a) 38-day default on Rs 24.00 L Meridian Bank instalment, and Cl. 3(xvii) Rs 40.00 L current-year Cash Loss.',
      unitNote: 'Amounts in Rs lakh · Financial Year 2025-26',
      columns: [
        { key: 'area', label: 'Clause / Ledger Area', type: 'text', filterable: true },
        { key: 'particulars', label: 'Transaction / Balance Description', type: 'text' },
        { key: 'amount', label: 'Amount (Rs L)', type: 'number', align: 'right' },
        { key: 'terms', label: 'Terms / Status on 31 Mar 2026', type: 'text' },
      ],
      rows: [
        {
          area: 'Cl. 3(iii) · Associate Advance',
          particulars: 'Unsecured loan to Suryodaya Containers Pvt. Ltd. (Associate)',
          amount: 145.0,
          terms: 'Interest-free; repayable on demand with no written repayment schedule',
        },
        {
          area: 'Cl. 3(iii) · Staff Housing Loan',
          particulars: 'Loan to M. Nair (Non-KMP Fleet Supervisor) per HR policy',
          amount: 6.0,
          terms: '8.5% interest; regular EMI payroll deductions; standard HR benefit',
        },
        {
          area: 'Cl. 3(ix)(a) · Bank Borrowing',
          particulars: 'Meridian Bank Term Loan (Closing Principal Rs 320.00 L)',
          amount: 24.0,
          terms: 'Principal+interest instalment Rs 24.00 L due 21 Feb 2026 unpaid (38 days overdue on 31 Mar)',
        },
        {
          area: 'Cl. 3(xvii) · Current FY P&L',
          particulars: 'FY 2025-26 Accounting Net Loss Before Tax',
          amount: -105.0,
          terms: 'Includes non-cash Depreciation & Amortisation charge of Rs 65.00 L (zero other non-cash items)',
        },
        {
          area: 'Cl. 3(xvii) · Prior FY P&L',
          particulars: 'FY 2024-25 Preceding Year Adjusted Cash Profit',
          amount: 22.0,
          terms: 'Preceding year accounting profit Rs 18.00 L + non-cash items; Nil cash loss in FY 2024-25',
        },
      ],
      footnote:
        'Note: Fleet tyre maintenance contract renewal (Rs 11.40 L) was checked and found within approved operating budget.',
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      title: 'CF-04 · Meera Spinning & Yarns Ltd. (Deposits, Fraud Threshold & Internal Audit)',
      category: 'Company File CF-04',
      date: '2026-04-10',
      kind: 'document',
      summary:
        'CARO review memorandum covering deemed deposits, detected stores fraud u/s 143(12), and internal audit applicability for Meera Spinning & Yarns Ltd. (Turnover Rs 260.00 Cr).',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes Cl. 3(v) Rs 38.00 L disguised deposits violating Sec. 73–76, Cl. 3(xi)(a) Rs 42.00 L fraud (< Rs 1.00 Cr Rule 13 limit so NO Form ADT-4 under Cl. 3(xi)(b)), and Cl. 3(xiv) missing Q1–Q3 internal audit reports despite Rs 260 Cr turnover.',
      issuer: 'Statutory Audit File · CF-04',
      referenceNo: 'CF-04 / CIN U72900MH2021PTC0DEMO',
      sections: [
        {
          heading: '1. Note 18 Long-Pending "Trade Advances" (Clause 3(v) — Public Deposits)',
          paragraphs: [
            'Inspection of Note 18 reveals Rs 38.00 lakh received in January 2025 from four individuals who are neither directors nor shareholders of the company (friends of a former director), grouped as "Customer Trade Advances".',
            'Zero yarn dispatches or purchase orders exist against these Rs 38.00 lakh receipts for over 14 months, attracting deemed-deposit classification violating Sections 73 to 76 of the Companies Act, 2013 and RBI/MCA deposit rules.',
          ],
        },
        {
          heading: '2. Detected Stores Collusion Fraud & Internal Audit Scope (Clauses 3(xi) & 3(xiv))',
          paragraphs: [
            'Clause 3(xi)(a)–(b): During November 2025, management uncovered forged spare-parts receipts perpetrated by a stores clerk colluding with an external vendor totaling Rs 42.00 lakh. The audit team reported the matter to the Audit Committee / Board within 2 days under Section 143(12), and evaluated whether Form ADT-4 to the Central Government applies given the Rs 1.00 crore threshold.',
            'Clause 3(xiv)(a)–(b): Meera Spinning recorded FY 2025-26 turnover of Rs 260.00 crore (above the Rs 200.00 crore Sec. 138 mandatory internal audit threshold). However, the internal auditor was appointed only on 15 February 2026 to cover Q4 alone, leaving Q1–Q3 without internal audit reports for statutory auditor consideration.',
            'Irrelevant Note: Mandatory CSR expenditure of Rs 18.00 lakh on village tree-plantation was 100% disbursed and verified against NGO utilisation certificates.',
          ],
        },
      ],
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      title: 'CF-05 · Coastal Pharma Labs Ltd. (Cost Records, Tax Survey Surrender & RPTs)',
      category: 'Company File CF-05',
      date: '2026-04-10',
      kind: 'document',
      summary:
        'Audit dossier on Section 148(1) cost records, Income-tax survey surrender of unrecorded income, and related-party warehouse lease for Coastal Pharma Labs Ltd.',
      isKeyEvidence: true,
      evidenceRationale:
        'Triggers Cl. 3(vi) (cost records missing despite Rs 48.00 Cr pharma API turnover) and Cl. 3(viii) (Rs 55.00 L scrap income surrendered in tax survey not recorded in books), while confirming Cl. 3(xiii) RPT lease complies with Sec. 177/188.',
      issuer: 'Statutory Audit File · CF-05',
      referenceNo: 'CF-05 / CIN U72900MH2021PTC0DEMO',
      sections: [
        {
          heading: '1. Cost Accounting Records & Income-Tax Survey (Clauses 3(vi) & 3(viii))',
          paragraphs: [
            'Clause 3(vi): Coastal Pharma Labs Ltd. manufactures Bulk Active Pharmaceutical Ingredients (APIs) falling under mandatory Cost Records rules, with FY 2025-26 turnover of Rs 48.00 crore (exceeding the Rs 35.00 crore threshold). Management maintains daily Batch Production Registers (BPR) for quality control only and has not maintained cost records prescribed under Section 148(1).',
            'Clause 3(viii): Following an Income-tax survey under Section 133A in December 2025, the company voluntarily surrendered Rs 55.00 lakh of previously unrecorded solvent/drum scrap sales in its tax computation for AY 2026-27, but has refused to pass the corresponding income entry in the FY 2025-26 books of account.',
          ],
        },
        {
          heading: '2. Related Party Lease Verification (Clause 3(xiii) — Compliant)',
          paragraphs: [
            'Company paid annual warehouse rent of Rs 18.00 lakh (Rs 1.50 lakh/month) to Coastal Realty LLP (owned by a director’s spouse). Both Audit Committee omnibus approval (Section 177) and Board resolution (Section 188) are on file, and independent broker quotes confirm Rs 1,100/sq ft matches local prevailing market rent (Rs 1,120/sq ft).',
          ],
        },
      ],
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      title: 'CF-06 · Sahyadri Auto Components Ltd. (Term Loans, Representations & CSR Account)',
      category: 'Company File CF-06',
      date: '2026-04-10',
      kind: 'document',
      summary:
        'Borrowings, end-use verification, CSR Special Account deposit challan, and management representation letter for Sahyadri Auto Components Ltd.',
      isKeyEvidence: true,
      evidenceRationale:
        'Shows Cl. 3(ix)(c) Rs 45.00 L IDBI term-loan diversion and compliant Cl. 3(xx)(b) CSR Special Account transfer on 22 Apr 2026, while recording management’s representation denying wilful defaulter status (contradicted by EX-11 referencing CIN U72900MH2021PTC0DEMO).',
      issuer: 'Statutory Audit File · CF-06',
      referenceNo: 'CF-06 / CIN U72900MH2021PTC0DEMO',
      sections: [
        {
          heading: '1. Term Loan End-Use & Borrowing Status (Clauses 3(ix)(a), (b), (c))',
          paragraphs: [
            'Sanctioned Term Loans: Existing Western Public Bank term loan balance of Rs 640.00 lakh is regular on principal and interest instalments as of 31 March 2026.',
            'New IDBI Bank Term Loan (Clause 3(ix)(c)): Sanctioned Rs 200.00 lakh specifically for "CNC Machining Line Phase-II". Bank payment trail proves Rs 155.00 lakh was remitted to Bharat CNC Pvt. Ltd. against machinery invoices, while Rs 45.00 lakh was transferred to the general cash-credit pool to pay overdue working-capital raw-material suppliers.',
            'Management Written Representation (Clause 3(ix)(b)): Signed by CFO & MD stating: "M/s Sahyadri Auto Components Ltd. (CIN U72900MH2021PTC0DEMO) has not been declared a wilful defaulter by any bank, financial institution, or other lender as of 31 March 2026."',
          ],
        },
        {
          heading: '2. Ongoing CSR Project Unspent Balance & Quality Fees (Clause 3(xx)(b))',
          paragraphs: [
            'Section 135(5) CSR obligation for FY 2025-26 = Rs 24.00 lakh. Actual spend during FY 2025-26 on an Board-approved multi-year Skill Training Centre = Rs 16.00 lakh, leaving Rs 8.00 lakh unspent at 31 March 2026.',
            'Verified Deccan Commercial Bank Challan dated 22 April 2026: Rs 8.00 lakh transferred into dedicated "Unspent CSR Account — FY 2025-26" within 30 days from close of the financial year under Section 135(6).',
            'Irrelevant Note: Routine ISO/TS 16949 audit renewal fees of Rs 3.20 lakh were expensed cleanly.',
          ],
        },
      ],
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      title: 'CF-07 · Vindhya Steel & Tubes Ltd. (Auditor Resignation & Going Concern Ratios)',
      category: 'Company File CF-07',
      date: '2026-04-10',
      kind: 'document',
      summary:
        'Outgoing auditor ADT-3 correspondence, working-capital liquidity ratios, and debt maturity profile for Vindhya Steel & Tubes Ltd.',
      isKeyEvidence: true,
      evidenceRationale:
        'Triggers Cl. 3(xviii) (incoming auditor must consider fee/scope disagreements in outgoing auditor M/s Desai & Associates’ 14 Oct 2025 resignation) and Cl. 3(xix) (0.63x current ratio, Rs 540 L working capital deficit, Rs 480 L near-term debt maturities requiring SA 570 MURGC section, not Emphasis of Matter).',
      issuer: 'Statutory Audit File · CF-07',
      referenceNo: 'CF-07 / CIN U72900MH2021PTC0DEMO',
      sections: [
        {
          heading: '1. Resignation of Previous Statutory Auditor (Clause 3(xviii))',
          paragraphs: [
            'Previous statutory auditor M/s Desai & Associates resigned mid-year on 14 October 2025. Form ADT-3 and exit handover letter cite unresolved scope restrictions over obsolete pipe-yard valuation and refusal to revise audit timelines.',
          ],
        },
        {
          heading: '2. Financial Ratios & Maturity of Liabilities (Clause 3(xix) & SA 570)',
          paragraphs: [
            'As of 31 March 2026: Current Assets = Rs 920.00 lakh against Current Liabilities = Rs 1,460.00 lakh, yielding a Working Capital deficit of Rs 540.00 lakh (Current Ratio = 0.63x). Operating cash flows have been negative for two consecutive years.',
            'Scheduled term-loan repayments and letter-of-credit devolvements falling due within 12 months of balance sheet date total Rs 480.00 lakh, with refinancing sanction still unapproved. Note 32 adequately discloses this uncertainty.',
            'Irrelevant Note: Employee Diwali safety kit purchases totaling Rs 2.80 lakh were vouchered cleanly.',
          ],
        },
      ],
    },
    {
      id: 'EX-08',
      code: 'EX-08',
      title: 'CF-08 · Nilgiri Tea & Plantations Ltd. (Clean Multi-Clause Benchmark File)',
      category: 'Company File CF-08',
      date: '2026-04-10',
      kind: 'table',
      summary:
        'Clean multi-clause CARO audit checklist across PPE, inventory, statutory dues, bank loans, and RPTs for Nilgiri Tea & Plantations Ltd.',
      isKeyEvidence: false,
      evidenceRationale:
        'Clean distractor company file: physical inventory variance (0.8%) is far below the 10% threshold, all statutory dues are current, bank repayments are on schedule, and RPTs match Audit Committee approvals.',
      unitNote: 'Public Listed Company · All figures in Rs lakh',
      columns: [
        { key: 'clause', label: 'CARO Area', type: 'text' },
        { key: 'book', label: 'Book / Obligation (Rs L)', type: 'number', align: 'right' },
        { key: 'finding', label: 'Audit Verification Result', type: 'text' },
      ],
      rows: [
        {
          clause: 'Cl. 3(i) PPE & Deeds',
          book: 1840.0,
          finding: 'All estate deeds in company name; 100% verified; zero revaluation',
        },
        {
          clause: 'Cl. 3(ii)(a) Inventory',
          book: 420.0,
          finding: 'Physical shortage Rs 3.36 L (0.80% < 10% threshold); properly adjusted',
        },
        {
          clause: 'Cl. 3(vii) Statutory Dues',
          book: 62.5,
          finding: 'All GST, PF, TDS, and Agricultural Income-tax paid before statutory due dates',
        },
        {
          clause: 'Cl. 3(ix) Bank Loans',
          book: 310.0,
          finding: 'Zero defaults on principal or interest; no wilful defaulter status',
        },
        {
          clause: 'Cl. 3(xiii) RPTs',
          book: 24.0,
          finding: 'Packaging supply contract approved by Audit Committee u/s 177 at market rates',
        },
      ],
      footnote: 'Clean file requiring standard unmodified affirmative CARO reporting across clauses.',
    },
    {
      id: 'EX-09',
      code: 'EX-09',
      title: 'CF-09 · Godavari Renewable Power Ltd. (Short-Term Diversion & Preferential Issue)',
      category: 'Company File CF-09',
      date: '2026-04-10',
      kind: 'document',
      summary:
        'Utilisation audit of short-term commercial paper / cash credit and Rs 300.00 lakh preferential equity allotment for Godavari Renewable Power Ltd.',
      isKeyEvidence: true,
      evidenceRationale:
        'Triggers Cl. 3(ix)(d) (Rs 110.00 L short-term funds diverted to long-term turbine foundation capex) and Cl. 3(x)(b) (Rs 75.00 L unutilised preferential issue proceeds parked in general OD account and spent on routine salaries despite Sec. 42/62 compliance).',
      issuer: 'Statutory Audit File · CF-09',
      referenceNo: 'CF-09 / CIN U72900MH2021PTC0DEMO',
      sections: [
        {
          heading: '1. Short-Term Funds Applied for Long-Term Purposes (Clause 3(ix)(d))',
          paragraphs: [
            'Fund-flow tracing confirms that Rs 110.00 lakh drawn from short-term Cash Credit (Rs 60.00 lakh) and 90-day Commercial Paper (Rs 50.00 lakh) was remitted directly to civil contractors for constructing long-term wind-turbine foundations (useful life 20 years).',
          ],
        },
        {
          heading: '2. Preferential Allotment Utilisation Deviation (Clause 3(x)(b))',
          paragraphs: [
            'During October 2025, the company raised Rs 300.00 lakh via Preferential Allotment of Equity Shares after passing valid Special Resolution and filing PAS-3 in compliance with Sections 42 and 62 of the Companies Act, 2013.',
            'Stated Object: Solar Inverter Plant Expansion. Actual deployment: Rs 225.00 lakh paid toward solar inverter equipment, while the remaining Rs 75.00 lakh was commingled into a general operating overdraft account and utilised for routine staff payroll.',
          ],
        },
      ],
    },
    {
      id: 'EX-10',
      code: 'EX-10',
      title: 'CF-10 · Deccan Software Services Pvt. Ltd. (Private Company Exemption Verification)',
      category: 'Company File CF-10',
      date: '2026-04-10',
      kind: 'document',
      summary:
        'Standalone statutory applicability sheet and trial balance snapshot for Deccan Software Services Pvt. Ltd. (FY 2025-26).',
      isKeyEvidence: false,
      evidenceRationale:
        'Clean/exempt distractor company file: standalone private company with Paid-up Capital + Reserves Rs 0.90 Cr (<= Rs 1 Cr), maximum Bank Borrowings Rs 0.45 Cr (<= Rs 1 Cr), and Turnover Rs 6.80 Cr (<= Rs 10 Cr); CARO 2020 is NOT applicable.',
      issuer: 'Statutory Audit File · CF-10',
      referenceNo: 'CF-10 / CIN U72900MH2021PTC0DEMO',
      sections: [
        {
          heading: '1. CARO 2020 Applicability Assessment (Para 1(2)(v))',
          paragraphs: [
            'Entity Status: Standalone Private Limited Company (neither a holding company nor a subsidiary of any public company; not a banking, insurance, Sec. 8, or One Person Company).',
            'Balance Sheet & Revenue Metrics (31 March 2026): Paid-up Share Capital = Rs 0.60 crore + Reserves & Surplus = Rs 0.30 crore (Total = Rs 0.90 crore). Peak Borrowings from any bank/financial institution at any point during FY 2025-26 = Rs 0.45 crore. Total Revenue per Statement of Profit & Loss = Rs 6.80 crore.',
          ],
        },
        {
          heading: '2. Routine Tax & Payroll Tie-Out',
          paragraphs: [
            'All GST liabilities (Rs 14.20 lakh) and monthly payroll PF/TDS remittances were paid prior to statutory due dates with zero disputes.',
          ],
        },
      ],
    },
    {
      id: 'EX-11',
      code: 'EX-11',
      title: 'Group Secretarial Digest — Office Lease Renewal, MCA Maintenance & Consortium Notices',
      category: 'Group Admin & Legal Mail',
      date: '2026-04-11',
      kind: 'email',
      summary:
        'Weekly regional admin, lease renewal, and banking consortium circulation email sent to the engagement team mailbox.',
      isKeyEvidence: true,
      evidenceRationale:
        'Crucial cross-document proof: amidst routine lease and MCA portal notices, forwarded Western Public Bank notice BOB/SAMB/2026/WD-419 confirms Sahyadri Auto Components Ltd. (CIN U72900MH2021PTC0DEMO, matching CF-06) was declared a Wilful Defaulter on 19 February 2026—triggering Clause 3(ix)(b) reporting.',
      subject: 'Weekly Digest: Pune Co-Working Lease, MCA Portal Downtime & Bank Recovery Circular',
      thread: [
        {
          id: 'msg-grp-1',
          from: 'Admin Desk <admin.pune@firmmail.in>',
          to: 'Audit Consolidation Team <audit.desk@firmmail.in>',
          timestamp: '11 Apr 2026 · 10:15 IST',
          body: [
            'Team,',
            '1. Pune Branch Office Lease: Agreement for Apex Infotech floor renewed cleanly at Rs 1.25 lakh/month from 01 April 2026.',
            '2. MCA V3 Portal Advisory: Scheduled maintenance window on Sunday 01:00–05:00 IST.',
          ],
        },
        {
          id: 'msg-grp-2',
          from: 'Legal & Banking Monitor <alerts.legal@firmmail.in>',
          to: 'Audit Consolidation Team <audit.desk@firmmail.in>',
          timestamp: '11 Apr 2026 · 16:40 IST',
          body: [
            'Forwarding consortium credit-bureau alert Ref: BOB/SAMB/2026/WD-419 (originally circulated 19 February 2026):',
            '"Western Public Bank Stressed Assets Management Branch (SAMB) Wilful Defaulter Review Committee has classified M/s Sahyadri Auto Components Ltd. (CIN U72900MH2021PTC0DEMO) as a Declared Wilful Defaulter effective 19 February 2026 in respect of an earlier settled cash-credit dispute. Company writ petition challenging classification is pending admission."',
          ],
          attachmentLabel: 'BOB_SAMB_WD419_Notice.pdf',
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-caro-reval-pct',
      stage: 'risk-materiality',
      title: 'CF-01 · PPE Revaluation Percentage Change (Clause 3(i)(d))',
      prompt:
        'In CF-01 (EX-01), Freehold Land was revalued upwards from Rs 980.00 lakh to Rs 1,180.00 lakh. Calculate the percentage change (%) in the net carrying value of Freehold Land to test the 10% CARO Clause 3(i)(d) threshold.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 20.41).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 20.41,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['EX-01'],
      solutionSteps:
        'Revaluation increase = Rs 1,180.00 L - Rs 980.00 L = Rs 200.00 L. Percentage change = (200.00 / 980.00) x 100 = 20.41%. Since 20.41% >= 10%, Clause 3(i)(d) requires disclosing the Registered Valuer valuation and exact change.',
      hints: {
        level1: 'Compute the rupee uplift over the pre-revaluation carrying value.',
        level2: 'Divide (Revalued Value - Carrying Value) by Pre-Revaluation Carrying Value and multiply by 100.',
        level3: '(1180 - 980) / 980 x 100 = 20.41%.',
      },
    },
    {
      id: 'calc-caro-inv-class-pct',
      stage: 'risk-materiality',
      title: 'CF-02 · Finished Flour Class Inventory Shortage Percentage (Clause 3(ii)(a))',
      prompt:
        'In CF-02 (EX-02), physical verification of Finished Flour & Bran (book balance Rs 310.00 lakh) uncovered a physical balance of Rs 275.90 lakh. Compute the discrepancy percentage (%) for the Finished Flour class.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 11.00).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 11.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['EX-02'],
      solutionSteps:
        'Shortage = Rs 310.00 L - Rs 275.90 L = Rs 34.10 L. Class discrepancy % = (34.10 / 310.00) x 100 = 11.00%. Because 11.00% >= 10% in that class of inventory, it is reportable under Clause 3(ii)(a) even though Raw Wheat was only 1.00%.',
      hints: {
        level1: 'Clause 3(ii)(a) tests discrepancies class by class, not only total inventory.',
        level2: 'Divide Finished Flour shortage (310.00 - 275.90) by Finished Flour book value (310.00).',
        level3: '34.10 / 310.00 x 100 = 11.00%.',
      },
    },
    {
      id: 'calc-caro-wc-mismatch',
      stage: 'testing',
      title: 'CF-02 · Q3 Bank Stock Statement Overstatement (Clause 3(ii)(b))',
      prompt:
        'Using CF-02 (EX-02), compute the rupee overstatement (in Rs lakh) reported to Deccan Commercial Bank in the Q3 December 2025 working-capital statement compared against actual book inventory.',
      formatHint: 'Enter amount in Rs lakh up to 2 decimal places.',
      unitLabel: 'Rs lakh',
      prefix: 'Rs',
      suffix: 'lakh',
      expectedValue: 240.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['EX-02'],
      solutionSteps:
        'Q3 Dec 2025 Bank Statement = Rs 1,180.00 lakh minus Actual Books Inventory (510 + 120 + 310 = Rs 940.00 lakh) = Rs 240.00 lakh overstatement. Because Deccan Commercial Bank sanctioned limits (Rs 12.00 Cr) exceed Rs 5.00 Cr, report this discrepancy under Clause 3(ii)(b).',
      hints: {
        level1: 'Compare the WC-Q3 row in EX-02 against total book inventory.',
        level2: 'Sum Raw Wheat + Packaging + Finished Flour to confirm Rs 940.00 L book value.',
        level3: '1,180.00 - 940.00 = Rs 240.00 lakh.',
      },
    },
    {
      id: 'calc-caro-cash-loss',
      stage: 'testing',
      title: 'CF-03 · Current Year Cash Loss (Clause 3(xvii))',
      prompt:
        'In CF-03 (EX-03), Suryodaya Logistics & Warehousing Ltd. posted an accounting Net Loss Before Tax of Rs 105.00 lakh after charging non-cash Depreciation & Amortisation of Rs 65.00 lakh. Calculate the Cash Loss (in Rs lakh) reportable for FY 2025-26 under Clause 3(xvii).',
      formatHint: 'Enter cash loss as a positive figure in Rs lakh up to 2 decimal places.',
      unitLabel: 'Rs lakh',
      prefix: 'Rs',
      suffix: 'lakh',
      expectedValue: 40.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['EX-03'],
      solutionSteps:
        'Cash Loss = Accounting Loss Rs 105.00 L minus non-cash Depreciation & Amortisation Rs 65.00 L = Rs 40.00 lakh for FY 2025-26 (and Nil cash loss for FY 2024-25 since prior year had a Rs 22.00 L cash profit).',
      hints: {
        level1: 'Remove non-cash expenses from accounting net loss to determine cash loss.',
        level2: 'Add back +Rs 65.00 L depreciation to -Rs 105.00 L accounting loss.',
        level3: '105.00 - 65.00 = Rs 40.00 lakh cash loss.',
      },
    },
  ],
  decisions: [
    {
      id: 'dec-caro-applicability',
      stage: 'risk-materiality',
      title: 'CARO 2020 Applicability & Threshold Triage (CF-10 vs. CF-04)',
      context:
        'CF-10 (Deccan Software Services Pvt. Ltd.) is a standalone private company with Paid-up Capital + Reserves of Rs 0.90 Cr, peak Bank Borrowings of Rs 0.45 Cr, and Turnover of Rs 6.80 Cr. CF-04 (Meera Spinning & Yarns Ltd.) is a public company with Turnover of Rs 260.00 Cr that appointed an internal auditor only on 15 Feb 2026.',
      prompt:
        'How should the auditor determine CARO 2020 applicability for CF-10 and internal audit reporting for CF-04?',
      options: [
        {
          id: 'opt-a',
          text: 'CF-10 exempt from CARO 2020 (private-co limits met); report CF-04 Q1–Q3 IA gap under Cl. 3(xiv) (Rs 260 Cr turnover).',
        },
        {
          id: 'opt-b',
          text: 'Apply CARO 2020 to CF-10 because software companies exceed Rs 5 Cr turnover, and ignore CF-04’s Q1–Q3 internal audit gap since Q4 was reviewed before 31 March.',
        },
        {
          id: 'opt-c',
          text: 'Exempt both CF-10 and CF-08 from CARO 2020 because neither company defaulted on bank loans or overdue statutory tax dues during FY 2025-26.',
        },
        {
          id: 'opt-d',
          text: 'Report CF-10 under Clause 3(vii)(a) for its Rs 14.20 lakh GST payments even though all challans were deposited on time and exemption thresholds apply.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-10', 'EX-04'],
      weight: 1,
      standardReference: 'CARO 2020 Para 1(2)(v); Clause 3(xiv); Sec. 138',
      debriefExplanation:
        'A standalone private company meeting all three financial caps (paid-up capital + reserves <= Rs 1 Cr, borrowings <= Rs 1 Cr, turnover <= Rs 10 Cr) is exempt from CARO 2020. For CF-04 (public company > Rs 200 Cr turnover), absence of Q1–Q3 internal audit reports must be noted under Clause 3(xiv).',
      hints: {
        level1: 'Compare CF-10 metrics against the private-company exemption caps in Para 1.',
        level2: 'Check whether CF-04’s internal auditor covered the full audit period or only Q4.',
        level3: 'CF-10 is wholly exempt from CARO 2020; CF-04 triggers Clause 3(xiv) reporting.',
      },
    },
    {
      id: 'dec-caro-loans-fraud',
      stage: 'risk-materiality',
      title: 'Employee Loan Exclusion (Cl. 3(iii)) & Fraud Threshold (Cl. 3(xi)(b))',
      context:
        'CF-03 granted a Rs 6.00 L 8.5% housing loan to non-KMP employee M. Nair and Rs 145.00 L interest-free demand advance to associate Suryodaya Containers. CF-04 uncovered a Rs 42.00 L stores fraud.',
      prompt:
        'Which combination accurately captures CARO 2020 reporting for CF-03 loans and CF-04 fraud?',
      options: [
        {
          id: 'opt-a',
          text: 'Exclude M. Nair HR loan from Cl. 3(iii); report Rs 145L advance (Cl. 3(iii)) & CF-04 Rs 42L fraud (Cl. 3(xi)(a)); no ADT-4 (<Rs 1 Cr).',
        },
        {
          id: 'opt-b',
          text: 'Report both the Rs 6.00 L employee loan and Rs 145.00 L associate advance under Cl. 3(iii), and state under Cl. 3(xi)(b) that Form ADT-4 was mandatory within 15 days for the Rs 42.00 L fraud.',
        },
        {
          id: 'opt-c',
          text: 'Omit the Rs 145.00 L associate advance from Cl. 3(iii) since it carries zero interest, and skip Cl. 3(xi)(a) on CF-04 because management already terminated the stores clerk.',
        },
        {
          id: 'opt-d',
          text: 'Classify the Rs 42.00 L stores fraud in CF-04 as a cash loss under Cl. 3(xvii) instead of Cl. 3(xi)(a), and treat the Rs 145.00 L demand loan as a public deposit.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-03', 'EX-04'],
      weight: 1,
      standardReference: 'CARO 2020 Clause 3(iii), 3(xi)(a)-(b); Sec. 143(12) & Rule 13',
      debriefExplanation:
        'Routine HR loans to non-KMP employees are outside Clause 3(iii), whereas interest-free demand loans to associates must be reported under Clause 3(iii)(a)/(c)/(f). Fraud of Rs 42.00 L (< Rs 1.00 Cr) is reported to the Board/Audit Committee u/s 143(12) and under Clause 3(xi)(a), with no Form ADT-4 required under Clause 3(xi)(b).',
      hints: {
        level1: 'Verify ICAI Guidance Note treatment of routine HR staff loans vs. associate demand advances.',
        level2: 'Recall the Rs 1.00 crore threshold separating Central Government Form ADT-4 from Audit Committee/Board reporting.',
        level3: 'Exclude the Rs 6.00 L staff loan; report the Rs 145.00 L advance (3(iii)) and Rs 42.00 L fraud under 3(xi)(a) without ADT-4.',
      },
    },
    {
      id: 'dec-caro-sahyadri-wilful',
      stage: 'testing',
      title: 'CF-06 · Sahyadri Auto Components Ltd. — Borrowings & CSR Evaluation',
      context:
        'In CF-06 (EX-06), management certified that Sahyadri Auto Components Ltd. (CIN U72900MH2021PTC0DEMO) is not a wilful defaulter, showed Rs 45.00 L of an IDBI term loan used for working capital, and transferred Rs 8.00 L unspent CSR into a Special Account on 22 April 2026. Check all documents in EX-01..EX-11.',
      prompt:
        'After inspecting CF-06 alongside the full Evidence Room (EX-01..EX-11), what is the correct CARO 2020 position for Sahyadri Auto Components Ltd.?',
      options: [
        {
          id: 'opt-a',
          text: 'Report Rs 45L diversion (Cl. 3(ix)(c)) & BoB wilful defaulter BOB/SAMB/2026/WD-419 (Cl. 3(ix)(b)); 22 Apr CSR complies (Cl. 3(xx)(b)).',
        },
        {
          id: 'opt-b',
          text: 'Report only the Rs 45.00 lakh term-loan diversion under Clause 3(ix)(c), rely on management’s certification of no wilful default under Clause 3(ix)(b), and report CSR default under Clause 3(xx)(b).',
        },
        {
          id: 'opt-c',
          text: 'Report an unspent CSR violation under Clause 3(xx)(a) because Rs 8.00 lakh was unspent on 31 March, and treat the Rs 45.00 lakh working-capital shift as permissible under Clause 3(ix)(c).',
        },
        {
          id: 'opt-d',
          text: 'Issue clean affirmative CARO opinions on both Clauses 3(ix) and 3(xx) because Sahyadri’s Western Public Bank loan instalments were regular on 31 March and a writ petition is pending.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-06', 'EX-11'],
      weight: 2,
      standardReference: 'CARO 2020 Clauses 3(ix)(b), 3(ix)(c), 3(xx)(b); Sec. 135(6); SA 500',
      debriefExplanation:
        'EX-11 embeds Western Public Bank notice BOB/SAMB/2026/WD-419 naming Sahyadri’s exact CIN (U72900MH2021PTC0DEMO) as a declared Wilful Defaulter on 19 Feb 2026, contradicting CF-06 management’s representation. In addition, Rs 45.00 L IDBI term loan diversion triggers Cl. 3(ix)(c), whereas the Rs 8.00 L ongoing-project CSR transfer within 30 days (22 Apr 2026) complies with Sec. 135(6) / Cl. 3(xx)(b).',
      hints: {
        level1: 'Have you checked every email in EX-11 for the CIN of Sahyadri Auto Components Ltd.?',
        level2: 'Verify whether Western Public Bank notice WD-419 affects Clause 3(ix)(b), and check the 30-day rule on Section 135(6) ongoing CSR.',
        level3: 'Report both Cl. 3(ix)(b) (wilful defaulter per EX-11) and Cl. 3(ix)(c) (Rs 45.00 L diversion), while accepting the 22 April CSR transfer.',
      },
    },
    {
      id: 'dec-caro-taxes-cost-unrecorded',
      stage: 'testing',
      title: 'Statutory Disputes, Cost Records, Unrecorded Tax Income & RPTs (CF-01 & CF-05)',
      context:
        'CF-01 holds Rs 14.20 L undisputed GST > 6 months and Rs 28.50 L disputed IT demand at CIT(A). CF-05 (turnover Rs 48.00 Cr Bulk API pharma) maintains only Batch Production Registers, surrendered Rs 55.00 L unrecorded scrap sales in a Dec 2025 IT survey, and leases a warehouse from Coastal Realty LLP at market rates with Sec. 177/188 approvals.',
      prompt:
        'Which reporting set accurately addresses CF-01 and CF-05 under CARO 2020?',
      options: [
        {
          id: 'opt-a',
          text: 'CF-01: Cl. 3(vii)(a) (GST >6m) & Cl. 3(vii)(b) (CIT(A)); CF-05: Cl. 3(vi) (Sec. 148) & Cl. 3(viii) (Rs 55L); RPT lease ok (Cl. 3(xiii)).',
        },
        {
          id: 'opt-b',
          text: 'Omit CF-01’s CIT(A) demand under Cl. 3(vii)(b) because Rs 5.70 L was paid under protest, treat CF-05’s Batch Production Registers as valid Sec. 148 cost records, and report the Coastal Realty lease as adverse under Cl. 3(xiii).',
        },
        {
          id: 'opt-c',
          text: 'Group CF-05’s Rs 55.00 L surrendered scrap income under Cl. 3(vii)(b) as a tax dispute and ignore Cl. 3(vi) unless the Central Government also ordered a cost audit.',
        },
        {
          id: 'opt-d',
          text: 'Classify CF-01’s Rs 14.20 L GST arrears as disputed under Cl. 3(vii)(b) and omit Cl. 3(viii) on CF-05 because the tax return already disclosed the Rs 55.00 L surrender.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-05'],
      weight: 1,
      standardReference: 'CARO 2020 Clauses 3(vi), 3(vii)(a)-(b), 3(viii), 3(xiii); Sec. 148(1)',
      debriefExplanation:
        'Paying part-deposit under protest does not eliminate Clause 3(vii)(b) dispute reporting. Clause 3(vi) requires prescribed Sec. 148(1) cost records (not mere quality BPRs) above the Rs 35 Cr threshold, Clause 3(viii) catches tax-surrendered income unrecorded in books, and arm’s-length Sec. 177/188 approved leases satisfy Clause 3(xiii).',
      hints: {
        level1: 'Check whether paying Rs 5.70 L under protest removes a disputed demand from Clause 3(vii)(b).',
        level2: 'Verify the distinction between quality Batch Production Registers and statutory cost records under Sec. 148(1).',
        level3: 'Report CF-01 Cl. 3(vii)(a)&(b) and CF-05 Cl. 3(vi)&(viii); keep Coastal Realty LLP’s RPT lease clean under Cl. 3(xiii).',
      },
    },
    {
      id: 'dec-caro-going-concern-reporting',
      stage: 'testing',
      title: 'CF-07 · Vindhya Steel & Tubes Ltd. — Clause 3(xix), Resignation & Main Audit Report',
      context:
        'CF-07 shows Current Ratio 0.63x, Working Capital deficit Rs 540.00 L, Rs 480.00 L near-term debt maturities without refinancing, negative operating cash flows (adequately disclosed in Note 32), and outgoing auditor M/s Desai & Associates’ 14 Oct 2025 resignation citing scope/valuation disagreements.',
      prompt:
        'How must CARO 2020 and the Main Independent Auditor’s Report address CF-07’s financial position and outgoing auditor resignation?',
      options: [
        {
          id: 'opt-a',
          text: 'Cl. 3(xix): material uncertainty on Rs 480L/1yr; add separate SA 570 GC section (never EOM); cover resignation under Cl. 3(xviii).',
        },
        {
          id: 'opt-b',
          text: 'Issue a clean Cl. 3(xix) statement because Note 32 discloses the liquidity gap, and draw users’ attention via an Emphasis of Matter paragraph under SA 706 in the Main Audit Report.',
        },
        {
          id: 'opt-c',
          text: 'Ignore M/s Desai & Associates’ resignation under Cl. 3(xviii) because Form ADT-3 was filed four months before 31 March, and report only Current Ratio 0.63x under Cl. 3(xvii).',
        },
        {
          id: 'opt-d',
          text: 'Combine Cl. 3(xviii) and Cl. 3(xix) into an Adverse Opinion on the financial statements even though Note 32 adequately discloses the going concern uncertainty.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-07'],
      weight: 1,
      standardReference: 'CARO 2020 Clauses 3(xviii), 3(xix); SA 570',
      debriefExplanation:
        'When Note 32 adequately discloses a material going-concern uncertainty, SA 570 mandates an Unmodified Opinion with a dedicated "Material Uncertainty Related to Going Concern" section—never an Emphasis of Matter. Parallel CARO reporting requires addressing Clause 3(xix) liability uncertainty and Clause 3(xviii) outgoing auditor issues.',
      hints: {
        level1: 'Check what SA 570 requires in the Main Audit Report when going-concern uncertainty is adequately disclosed in Note 32.',
        level2: 'Verify which CARO clauses apply to outgoing auditor resignations and 1-year liability capability.',
        level3: 'Report Cl. 3(xviii) + Cl. 3(xix) in CARO, and use a dedicated SA 570 Material Uncertainty Related to Going Concern section (never Emphasis of Matter).',
      },
    },
    {
      id: 'dec-caro-confrontation',
      stage: 'confrontation',
      title: 'Management Pushback on Wilful Defaulter & Bank Stock Variance',
      context:
        'During consolidation sign-off, Group CFO Rohan Kulkarni challenges both CF-06 Clause 3(ix)(b) and CF-02 Clause 3(ii)(b) CARO qualifications.',
      dialogue: [
        {
          speaker: 'Rohan Kulkarni',
          role: 'Group Chief Financial Officer',
          statement:
            'Look, Sahyadri filed a writ petition against Western Public Bank’s WD-419 circular—until the High Court rules, we refuse any wilful defaulter reference in CARO. And for Dakshin Agro, Deccan Commercial Bank renewed the Rs 12 Cr CC limit in March 2026 anyway, so drop the Q3 Rs 240 L stock statement comment.',
        },
        {
          speaker: 'Engagement Partner Vikram Seth',
          role: 'Engagement Manager',
          statement:
            'He wants clean CARO text on both items before tonight’s partner call. Check the exact reporting rule before deciding.',
        },
      ],
      prompt:
        'What position must the statutory auditor take under CARO 2020 and SA 200?',
      options: [
        {
          id: 'opt-a',
          text: 'Report BoB wilful defaulter status (Cl. 3(ix)(b), CF-06, note writ) & Rs 240L Q3 stock mismatch (Cl. 3(ii)(b), CF-02) despite renewal.',
        },
        {
          id: 'opt-b',
          text: 'Omit Cl. 3(ix)(b) pending High Court writ disposal, and waive Cl. 3(ii)(b) reporting because Deccan Commercial Bank did not call an event of default when renewing the limit.',
        },
        {
          id: 'opt-c',
          text: 'Shift both findings exclusively into a private SA 260 Management Letter so the published CARO 2020 report remains unmodified.',
        },
        {
          id: 'opt-d',
          text: 'Report only if the client voluntarily withdraws its High Court writ and restates the Q3 December bank return retroactively.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-02', 'EX-06', 'EX-11'],
      weight: 2,
      standardReference: 'CARO 2020 Clauses 3(ii)(b), 3(ix)(b); SA 200; SA 230',
      debriefExplanation:
        'CARO 2020 mandates factual reporting: once a bank declares a company a wilful defaulter (EX-11), Clause 3(ix)(b) applies regardless of a pending court challenge. Similarly, subsequent renewal of Deccan Commercial Bank’s CC limit does not cure a Rs 240.00 L quarterly return mismatch existing during the year under Clause 3(ii)(b).',
      hints: {
        level1: 'Does a pending writ petition vacate an active bank classification as of year-end?',
        level2: 'Does Clause 3(ii)(b) depend on whether the bank noticed or penalised the Q3 mismatch?',
        level3: 'Report both facts cleanly under Cl. 3(ix)(b) and Cl. 3(ii)(b); management disagreement cannot override statutory CARO reporting.',
      },
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select company files and records below (select at least 4 items across the group) to examine detailed CARO testing notes, then document Condition, Criteria, and Effect across the three consolidated workpapers.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'CARO-SAMP-01',
        referenceCode: 'CF-01 / CF-02',
        area: 'PPE & Inventory/Bank',
        description: 'Narmada Precision (Cl. 3(i)) & Dakshin Agro Foods (Cl. 3(ii)) verification sheets',
        recordedAmountLabel: 'Rs 4,200 L / Rs 940 L',
        vouchingResult:
          'CF-01 confirms Rs 185.00 L Annex building deed remains in R. K. Deshmukh’s name and Freehold Land rose +20.41% (Rs 980 L -> Rs 1,180 L). CF-02 confirms 11.00% Finished Flour shortage (Rs 34.10 L) and +Rs 240.00 L Q3 Deccan Commercial Bank statement variance.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'CARO-SAMP-02',
        referenceCode: 'CF-03 / CF-04',
        area: 'Loans, Fraud & Internal Audit',
        description: 'Suryodaya Logistics (Cl. 3(iii), 3(ix)(a), 3(xvii)) & Meera Spinning (Cl. 3(v), 3(xi), 3(xiv))',
        recordedAmountLabel: 'Rs 145 L / Rs 42 L',
        vouchingResult:
          'CF-03: Rs 145.00 L demand advance to associate, Rs 24.00 L Meridian Bank 38-day default, Rs 40.00 L FY26 cash loss (excl. Rs 6.00 L staff loan). CF-04: Rs 38.00 L disguised deposits, Rs 42.00 L fraud (Sec 143(12) Board notice; < Rs 1 Cr so no ADT-4), Q1–Q3 internal audit absent.',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'CARO-SAMP-03',
        referenceCode: 'CF-08',
        area: 'Benchmark Estate Co.',
        description: 'Nilgiri Tea & Plantations Ltd. — Multi-Clause Checklist (EX-08)',
        recordedAmountLabel: 'Rs 1,840 L PPE',
        vouchingResult:
          'Clean benchmark: 0.80% inventory variance (< 10%), 100% deeds in company name, zero tax/bank arrears, and Audit Committee approved RPTs.',
        linkedExhibitId: 'EX-08',
        hasException: false,
      },
      {
        id: 'CARO-SAMP-04',
        referenceCode: 'CF-09',
        area: 'Funds & Equity Issue',
        description: 'Godavari Renewable Power Ltd. — Short-Term Funds & Preferential Issue (EX-09)',
        recordedAmountLabel: 'Rs 110 L / Rs 300 L',
        vouchingResult:
          'Rs 110.00 L short-term CC/CP deployed in long-term turbine foundations (Cl. 3(ix)(d)). Of Rs 300.00 L preferential equity (Sec. 42/62 compliant), Rs 75.00 L unutilised balance was spent on routine salaries via OD account (Cl. 3(x)(b)).',
        linkedExhibitId: 'EX-09',
        hasException: true,
      },
      {
        id: 'CARO-SAMP-05',
        referenceCode: 'CF-10',
        area: 'Applicability Test',
        description: 'Deccan Software Services Pvt. Ltd. — Threshold & Tax Sheet (EX-10)',
        recordedAmountLabel: 'Rs 6.80 Cr Rev',
        vouchingResult:
          'Standalone private entity with Capital+Reserves Rs 0.90 Cr, Peak Borrowings Rs 0.45 Cr, Revenue Rs 6.80 Cr; exempt from CARO 2020, and all taxes paid cleanly.',
        linkedExhibitId: 'EX-10',
        hasException: false,
      },
      {
        id: 'CARO-SAMP-06',
        referenceCode: 'EX-11',
        area: 'Group Correspondence',
        description: 'Group Secretarial Digest — Lease, MCA Maintenance & Consortium Notices (EX-11)',
        recordedAmountLabel: 'Group Digest',
        vouchingResult:
          'Routine Pune lease and MCA notices aside, Ref: BOB/SAMB/2026/WD-419 confirms Sahyadri Auto Components Ltd. (CIN U72900MH2021PTC0DEMO, matching CF-06) was classified as Declared Wilful Defaulter on 19 Feb 2026.',
        linkedExhibitId: 'EX-11',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-caro-ppe-inv',
        title: 'WP-CARO-1 · Fixed Assets & Inventory/Working Capital (CF-01, CF-02)',
        prompt:
          'Document title-deed, revaluation, Finished Flour shortage, and Q3 Deccan Commercial Bank stock statement discrepancies.',
        conditionPlaceholder: 'State deed holder, revaluation %, inventory shortage %, and Q3 bank variance...',
        criteriaPlaceholder: 'Cite CARO 2020 Clauses 3(i)(c), 3(i)(d), 3(ii)(a), and 3(ii)(b)...',
        effectPlaceholder: 'State required statutory disclosures and class/amount details...',
        modelCondition:
          'CF-01 holds Rs 185.00 L Annex building deed in R. K. Deshmukh’s name and revalued Freehold Land +20.41% (Rs 980 L -> Rs 1,180 L); CF-02 shows 11.00% Finished Flour shortage (Rs 34.10 L) and +Rs 240.00 L Q3 bank return variance against Rs 12.00 Cr limit.',
        modelCriteria:
          'CARO 2020 Cl. 3(i)(c), Cl. 3(i)(d) (>= 10% revaluation), Cl. 3(ii)(a) (>= 10% class discrepancy), and Cl. 3(ii)(b) (> Rs 5 Cr WC quarterly returns).',
        modelEffect:
          'Specific structured disclosures must be included in CARO 2020 for both companies; CF-08 and CF-10 require no adverse reporting.',
      },
      {
        id: 'find-caro-loans-wilful',
        title: 'WP-CARO-2 · Loans, Diversion & Wilful Defaulter (CF-03, CF-06, CF-09, EX-11)',
        prompt:
          'Document demand loans, bank defaults, cash losses, fund diversions, and cross-checked consortium status.',
        conditionPlaceholder: 'Record demand loan, default days, cash loss, diversions, and consortium notice...',
        criteriaPlaceholder: 'Cite CARO 2020 Clauses 3(iii), 3(ix)(a)-(d), 3(x)(b), and 3(xvii)...',
        effectPlaceholder: 'Explain why CF-06 representation is overridden and CSR 3(xx)(b) remains clean...',
        modelCondition:
          'CF-03 shows Rs 145.00 L associate demand advance, Rs 24.00 L Meridian Bank 38-day default, and Rs 40.00 L current cash loss; CF-06 shows Rs 45.00 L IDBI term-loan diversion and Western Public Bank Declared Wilful Defaulter status in EX-11 (contradicting CF-06 rep); CF-09 diverted Rs 110.00 L ST funds to LT capex and Rs 75.00 L preferential proceeds to payroll.',
        modelCriteria:
          'CARO 2020 Clauses 3(iii), 3(ix)(a)-(d), 3(x)(b), 3(xvii), and 3(xx)(b) read with SA 500.',
        modelEffect:
          'Mandatory adverse CARO disclosures across CF-03, CF-06 (including Cl. 3(ix)(b) despite pending writ), and CF-09; CF-06 CSR transfer on 22 Apr 2026 stays compliant.',
      },
      {
        id: 'find-caro-fraud-gc',
        title: 'WP-CARO-3 · Statutory Dues, Deposits, Fraud, Cost & Going Concern (CF-01, CF-04, CF-05, CF-07)',
        prompt:
          'Document GST/IT dues, deemed deposits, fraud threshold, missing cost/tax entries, internal audit, and CF-07 liquidity.',
        conditionPlaceholder: 'Summarize GST/IT dues, deposits, Rs 42 L fraud, cost/tax surrender, IA gap, and CF-07...',
        criteriaPlaceholder: 'Cite Cl. 3(v)-(viii), 3(xi), 3(xiv), 3(xviii), 3(xix), and SA 570...',
        effectPlaceholder: 'State CARO reporting plus Main Report SA 570 MURGC separation...',
        modelCondition:
          'CF-01 has Rs 14.20 L GST > 6m and Rs 28.50 L CIT(A) IT dispute; CF-04 holds Rs 38.00 L deemed deposits, Rs 42.00 L stores fraud, and missing Q1–Q3 IA; CF-05 lacks Sec. 148 cost records and books for Rs 55.00 L tax surrender; CF-07 has 14 Oct auditor resignation, 0.63x current ratio, and Rs 480.00 L short-term debt maturities.',
        modelCriteria:
          'CARO 2020 Cl. 3(v), 3(vi), 3(vii), 3(viii), 3(xi)(a)-(b), 3(xiv), 3(xviii), 3(xix); Sec. 143(12) / Rule 13; SA 570.',
        modelEffect:
          'All non-compliances must be reported under their exact CARO sub-clauses (with no ADT-4 on Rs 42 L fraud), and CF-07 Main Report must carry a separate SA 570 MURGC section, never Emphasis of Matter.',
      },
    ],
  },
  writtenQuestions: [
    {
      id: 'wr-caro-paragraphs',
      title: 'Draft Statutory CARO 2020 Paragraphs (CF-01, CF-02, CF-06 & CF-07)',
      prompt:
        'Draft formal, audit-report-ready CARO 2020 paragraphs for partner sign-off covering: (1) CF-01 Narmada Precision Castings Ltd. — Clauses 3(i)(c) & 3(i)(d); (2) CF-02 Dakshin Agro Foods Ltd. — Clauses 3(ii)(a) & 3(ii)(b); (3) CF-06 Sahyadri Auto Components Ltd. — Clauses 3(ix)(b) & 3(ix)(c) (addressing the 22 April CSR transfer if mentioned); and (4) CF-07 Vindhya Steel & Tubes Ltd. — Clause 3(xix), clearly stating how the Main Audit Report treats Going Concern under SA 570.',
      guidanceNote:
        'Write crisp, third-person statutory CARO 2020 wording quoting exact clause numbers, company names, amounts, dates, and distinction from clean/exempt entities.',
      recommendedWords: '280–400 words',
      modelAnswer: [
        'ANNEXURE TO THE INDEPENDENT AUDITOR’S REPORT — DRAFT CARO 2020 REPORTING PARAGRAPHS (FY 2025-26)',
        '1. Narmada Precision Castings Ltd. (CF-01) — Clauses 3(i)(c) & 3(i)(d): "(i)(c) According to the information and explanations given to us and records examined, the title deeds of all immovable properties disclosed in the financial statements are held in the name of the Company, except for the Plot-B Factory Annex (gross carrying value Rs 185.00 lakh, held since FY 2019-20), whose title deed continues to stand in the name of former promoter-director Shri R. K. Deshmukh pending stamp-duty mutation. (i)(d) The Company revalued Freehold Land during the year from Rs 980.00 lakh to Rs 1,180.00 lakh based on a Registered Valuer’s report dated 20 December 2025, representing an upward change of Rs 200.00 lakh (20.41%, being 10% or more of the net carrying value of the class)." [Note: Undisputed GST Rs 14.20 L > 6 months under Cl. 3(vii)(a) and Rs 28.50 L CIT(A) IT dispute under Cl. 3(vii)(b) reported separately.]',
        '2. Dakshin Agro Foods Ltd. (CF-02) — Clauses 3(ii)(a) & 3(ii)(b): "(ii)(a) Physical verification of inventory was conducted by management at reasonable intervals; however, in the class of Finished Flour & Bran (book value Rs 310.00 lakh), discrepancies of Rs 34.10 lakh (11.00%, exceeding the 10% class threshold) were noticed on physical count and adjusted in the books. (ii)(b) During the year, the Company held sanctioned working-capital limits of Rs 12.00 crore (exceeding Rs 5.00 crore) from Deccan Commercial Bank on security of current assets; the Q3 December 2025 stock statement filed with the bank reported inventory of Rs 1,180.00 lakh against books of Rs 940.00 lakh, resulting in an unreconciled overstatement of Rs 240.00 lakh notwithstanding subsequent limit renewal."',
        '3. Sahyadri Auto Components Ltd. (CF-06) — Clauses 3(ix)(b) & 3(ix)(c): "(ix)(b) Contrary to initial management representation, bank consortium notice Ref: BOB/SAMB/2026/WD-419 indicates that the Company (CIN U72900MH2021PTC0DEMO) was declared a Wilful Defaulter by Western Public Bank on 19 February 2026 (writ petition challenging classification pending admission). (ix)(c) Of the Rs 200.00 lakh IDBI Bank term loan sanctioned for CNC Machining Line Phase-II, Rs 155.00 lakh was applied for the stated machinery while Rs 45.00 lakh was diverted to clear overdue working-capital supplier payables." [Cl. 3(xx)(b): Rs 8.00 lakh unspent CSR was duly transferred to the Special Unspent CSR Account on 22 April 2026 within 30 days under Sec. 135(6) — compliant.]',
        '4. Vindhya Steel & Tubes Ltd. (CF-07) — Clause 3(xix) & SA 570 Reporting Linkage: "(xix) On the basis of financial ratios (Current Ratio 0.63x, working-capital deficit Rs 540.00 lakh), ageing/maturity of Rs 480.00 lakh financial liabilities falling due within one year without approved refinancing, and two years of negative operating cash flows, a material uncertainty exists as at balance sheet date that the Company may not be capable of meeting its liabilities existing at the date of balance sheet as and when they fall due within a period of one year." In the Main Independent Auditor’s Report, as Note 32 adequately discloses this uncertainty, we issue an Unmodified Opinion with a dedicated "Material Uncertainty Related to Going Concern" section under SA 570—never an Emphasis of Matter paragraph. (Deccan Software Services Pvt. Ltd., CF-10, is exempt from CARO 2020.)',
      ],
      keyTerms: [
        { term: '3(i)(c)', aliases: ['185.00', 'Deshmukh', 'title deed'] },
        { term: '3(i)(d)', aliases: ['20.41%', 'revaluation', 'Registered Valuer'] },
        { term: '3(ii)(a)', aliases: ['11.00%', '34.10', 'Finished Flour'] },
        { term: '3(ii)(b)', aliases: ['240.00', '1,180', 'working capital'] },
        { term: '3(ix)(b)', aliases: ['Wilful Defaulter', 'Western Public Bank', 'WD-419'] },
        { term: '3(ix)(c)', aliases: ['45.00', 'diverted', 'IDBI'] },
        { term: '3(xix)', aliases: ['480.00', '0.63', 'within a period of one year'] },
        { term: 'Material Uncertainty Related to Going Concern', aliases: ['SA 570', 'MURGC'] },
        { term: 'not an Emphasis of Matter', aliases: ['never Emphasis of Matter', 'never as an Emphasis of Matter'] },
        { term: 'CARO 2020', aliases: ['exempt', 'Deccan Software'] },
      ],
      rubric: [
        {
          id: 'rub-caro-ppe-inv',
          criterion: 'CF-01 Cl. 3(i)(c)-(d) & CF-02 Cl. 3(ii)(a)-(b) Exact Drafting',
          detail:
            'Drafts factual CARO paragraphs quoting Rs 185.00 L promoter-held deed, 20.41% land revaluation, 11.00% Finished Flour shortage, and Rs 240.00 L Q3 bank statement mismatch.',
          maxPoints: 7,
        },
        {
          id: 'rub-caro-sahyadri',
          criterion: 'CF-06 Cl. 3(ix)(b) Wilful Defaulter & Cl. 3(ix)(c) Diversion',
          detail:
            'Reports Western Public Bank WD-419 declared wilful defaulter status (overriding management rep despite pending writ) and Rs 45.00 L IDBI term-loan diversion, noting 22 Apr CSR compliance.',
          maxPoints: 7,
        },
        {
          id: 'rub-caro-gc',
          criterion: 'CF-07 Cl. 3(xix) & SA 570 MURGC Distinction',
          detail:
            'Drafts factual Cl. 3(xix) uncertainty on Rs 480.00 L 1-year liabilities and states Main Report uses a separate Material Uncertainty Related to Going Concern section under SA 570 (never Emphasis of Matter).',
          maxPoints: 6,
        },
        {
          id: 'rub-caro-precision',
          criterion: 'Statutory Tone, Exact Sub-Clause Citations & Exemption Note',
          detail:
            'Uses crisp statutory CARO language with exact sub-clauses and distinguishes exempt/clean companies (CF-10 / CF-08) accurately.',
          maxPoints: 5,
        },
      ],
      hints: {
        level1:
          'Draft four numbered CARO 2020 sub-paragraphs matching CF-01, CF-02, CF-06, and CF-07.',
        level2:
          'Include exact amounts/percentages (Rs 185.00 L, 20.41%, 11.00%, Rs 240.00 L, Rs 45.00 L, WD-419, Rs 480.00 L) and sub-clauses.',
        level3:
          'Close CF-07 by explicitly placing Going Concern in a separate SA 570 Material Uncertainty Related to Going Concern section—never an Emphasis of Matter.',
      },
    },
  ],
  debriefIssues: [
    {
      id: 'iss-caro-cf01-02',
      title: 'CF-01 & CF-02: PPE Deed/Revaluation (Cl. 3(i)(c),(d)) & Inventory/Bank Mismatch (Cl. 3(ii)(a),(b))',
      summary:
        'CF-01 holds Rs 185.00 L building deed in a former promoter’s name, revalued land +20.41% (>= 10%), and has Rs 14.20 L GST > 6 months plus Rs 28.50 L disputed tax. CF-02 has an 11.00% Finished Flour physical shortage and a Rs 240.00 L overstatement in its Q3 Deccan Commercial Bank stock statement.',
      provingExhibitIds: ['EX-01', 'EX-02'],
      standardReference: 'CARO 2020 Clauses 3(i)(c), 3(i)(d), 3(ii)(a), 3(ii)(b), 3(vii)(a)-(b)',
      detectionCalculationIds: ['calc-caro-reval-pct', 'calc-caro-inv-class-pct', 'calc-caro-wc-mismatch'],
      detectionSampleIds: ['CARO-SAMP-01'],
    },
    {
      id: 'iss-caro-cf03-04',
      title: 'CF-03 & CF-04: Demand Loan, Bank Default, Cash Loss, Deemed Deposits, Fraud & IA Gap',
      summary:
        'CF-03 triggers Cl. 3(iii) (Rs 145 L associate advance, excluding Rs 6 L staff loan), Cl. 3(ix)(a) (38-day Meridian Bank default), and Cl. 3(xvii) (Rs 40 L current cash loss). CF-04 triggers Cl. 3(v) (Rs 38 L disguised deposits), Cl. 3(xi)(a) (Rs 42 L fraud without ADT-4), and Cl. 3(xiv) (missing Q1–Q3 IA).',
      provingExhibitIds: ['EX-03', 'EX-04'],
      standardReference: 'CARO 2020 Cl. 3(iii), 3(v), 3(ix)(a), 3(xi)(a)-(b), 3(xiv), 3(xvii); Sec. 143(12)',
      detectionDecisionIds: ['dec-caro-applicability', 'dec-caro-loans-fraud'],
      detectionCalculationIds: ['calc-caro-cash-loss'],
      detectionSampleIds: ['CARO-SAMP-02'],
    },
    {
      id: 'iss-caro-cf05-07-09',
      title: 'CF-05, CF-07 & CF-09: Cost Records, Unrecorded Tax Income, Going Concern & Fund Diversions',
      summary:
        'CF-05 lacks Sec. 148 cost records (Cl. 3(vi)) and omitted Rs 55 L tax-surrendered scrap sales (Cl. 3(viii)) while RPTs are compliant. CF-07 requires Cl. 3(xviii) resignation consideration, Cl. 3(xix) reporting, and a separate SA 570 MURGC section. CF-09 diverted Rs 110 L short-term funds and Rs 75 L preferential issue cash.',
      provingExhibitIds: ['EX-05', 'EX-07', 'EX-09'],
      standardReference: 'CARO 2020 Cl. 3(vi), 3(viii), 3(ix)(d), 3(x)(b), 3(xiii), 3(xviii), 3(xix); SA 570',
      detectionDecisionIds: ['dec-caro-taxes-cost-unrecorded', 'dec-caro-going-concern-reporting'],
      detectionSampleIds: ['CARO-SAMP-04'],
    },
    {
      id: 'iss-caro-hidden-cf06-ex11',
      title: 'Hidden Cross-Document Fact: CF-06 Declared Wilful Defaulter Status Sitting in Unrelated Digest EX-11',
      summary:
        'CF-06 management certified no wilful default, yet unrelated Group Admin Digest EX-11 contains Western Public Bank notice BOB/SAMB/2026/WD-419 naming Sahyadri Auto Components Ltd. (CIN U72900MH2021PTC0DEMO) as a Declared Wilful Defaulter on 19 February 2026, requiring Clause 3(ix)(b) reporting alongside Clause 3(ix)(c) Rs 45 L diversion.',
      provingExhibitIds: ['EX-06', 'EX-11'],
      standardReference: 'CARO 2020 Clauses 3(ix)(b), 3(ix)(c); SA 500; SA 200',
      detectionDecisionIds: ['dec-caro-sahyadri-wilful', 'dec-caro-confrontation'],
      detectionRequiredExhibitIds: ['EX-06', 'EX-11'],
      detectionSampleIds: ['CARO-SAMP-06'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-caro-1',
      question:
        'Why is the Rs 42.00 lakh stores collusion fraud in CF-04 (Meera Spinning & Yarns Ltd.) reported under Clause 3(xi)(a) without triggering Form ADT-4 reporting under Clause 3(xi)(b)?',
      standardReference: 'CARO 2020 Clauses 3(xi)(a) & 3(xi)(b); Sec. 143(12) & Rule 13',
      suggestedAnswer:
        'Clause 3(xi)(a) requires reporting whether any fraud by the company or any fraud on the company has been noticed or reported during the year, stating its nature and amount regardless of threshold. Clause 3(xi)(b) separately asks whether the auditor filed Form ADT-4 with the Central Government under Section 143(12) and Rule 13—which applies only where the fraud involves Rs 1.00 crore or more. Because Rs 42.00 lakh is below Rs 1.00 crore, the auditor reports to the Audit Committee/Board within 2 days and states "No ADT-4 required" under Clause 3(xi)(b).',
    },
    {
      id: 'fq-caro-2',
      question:
        'Explain why Sahyadri Auto Components Ltd.’s Rs 8.00 lakh unspent CSR on 31 March 2026 (CF-06) and Suryodaya Logistics’ Rs 6.00 lakh employee housing loan (CF-03) do NOT trigger adverse CARO reporting.',
      standardReference: 'CARO 2020 Clauses 3(iii) & 3(xx)(b); Sec. 135(6)',
      suggestedAnswer:
        'In CF-06, the Rs 8.00 lakh unspent balance relates to an ongoing multi-year CSR project and was transferred to a dedicated Special Unspent CSR Account on 22 April 2026, within the statutory 30-day window under Section 135(6); Clause 3(xx)(b) is therefore complied with. In CF-03, the Rs 6.00 lakh housing loan to a non-KMP employee under standard HR policy falls outside Clause 3(iii) scope per the ICAI Guidance Note on CARO 2020.',
    },
    {
      id: 'fq-caro-3',
      question:
        'For Vindhya Steel & Tubes Ltd. (CF-07), explain how CARO 2020 Clause 3(xix) reporting differs from—and links to—the Main Independent Auditor’s Report under SA 570 when Note 32 adequately discloses going-concern uncertainty.',
      standardReference: 'CARO 2020 Clause 3(xix); SA 570',
      suggestedAnswer:
        'CARO 2020 Clause 3(xix) requires the auditor’s opinion on whether any material uncertainty exists as at balance sheet date regarding capability to meet liabilities existing at balance sheet date falling due within one year (based on financial ratios, debt ageing, and cash flows). In the Main Independent Auditor’s Report, when Note 32 adequately discloses the going-concern uncertainty, SA 570 mandates an Unmodified Opinion plus a separate "Material Uncertainty Related to Going Concern" section—never an Emphasis of Matter paragraph under SA 706.',
    },
  ],
};
