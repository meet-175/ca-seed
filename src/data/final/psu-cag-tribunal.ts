import type { FinalCaseDefinition } from './types';

export const PSU_CAG_TRIBUNAL_CASE: FinalCaseDefinition = {
  id: 'psu-cag-tribunal',
  clientId: 'ca-final-psu-audit',
  caseCode: 'FIN-PSU-CAG',
  title: 'Audit of PSUs — The C&AG Tribunal',
  subtitle:
    'Financial vs Performance (3 Es) vs Propriety Audit Classification, Public Prudence Test, Cross-Exhibit Voucher Reconciliation & Constitutional Parliamentary Reporting Hierarchy',
  auditType:
    'Audit of Public Sector Undertakings — Companies Act Sec. 143(5)–(7), Constitution Art. 151, Propriety Canons & 3 Es Performance Audit',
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
    clientName: 'Indraprastha Heavy Engineering Ltd. (IHEL)',
    entityProfile:
      'Union Maharatna PSU (Govt. of India 74% Equity) · Revenue: ₹1,850.00 Cr · Posted Net Loss: ₹500.00 Cr · New Delhi & Chhattisgarh',
    roleTitle: 'Assistant Audit Officer — Office of the Comptroller & Auditor General (C&AG) of India',
    reportingPeriod: 'FY 2025–26 (Section 143(6) Supplementary Audit as at 31 March 2026)',
    applicableStandards: [
      'Constitution of India — Article 151 (Submission of C&AG Reports to President → Parliament → PAC / CoPU)',
      'Companies Act, 2013 — Sections 143(5), 143(6) & 143(7) (C&AG Directions & Supplementary Audit of Govt Companies)',
      'C&AG Propriety Audit Canons — Wisdom, Faithfulness, Economy & Public Prudence Beyond Legal Vouchers',
      'C&AG Performance Audit Guidelines — The 3 Es (Economy, Efficiency & Effectiveness)',
      'SA 200, SA 315, SA 500, SA 550 & SA 705 (Completeness of Liabilities, Related Parties & Statutory Financial Audit Review)',
    ],
    background: [
      'Indraprastha Heavy Engineering Ltd. (IHEL), a Union Government PSU in which the Central Government holds 74% equity, closed FY 2025–26 with Revenue of ₹1,850.00 Crore and a Posted Net Loss of ₹500.00 Crore. Statutory auditors Mehta & Kapoor, Chartered Accountants, have signed off the financial statements.',
      'You are leading the C&AG’s Supplementary Audit team under Section 143(6) of the Companies Act, 2013. Early file triage flagged three headline concerns: an omitted bank term loan on the Balance Sheet, ₹50.00 Lakhs spent on imported luxury SUVs for Board Directors while worker wages were delayed four months, and a newly built Chhattisgarh Forging Plant running far below capacity.',
      'Your evidence vault contains C&AG Section 143(5)/(6) Audit Directions & Financial Overview (EX-01), Tender File CONS-2026-412 for a ₹10.00 Crore single-source consultancy (EX-02), the Approved Expense Vouchers & Treasury Disbursement Register (EX-03), the Plant Capacity & District PSU Hospital 3 Es Operations Report (EX-04), CEO Rajendra Kulkarni’s correspondence (EX-05), Constitutional Reporting Rules (EX-06), plus two routine welfare and safety logs.',
      'Inspect all exhibits carefully, classify PSU findings across Financial, Performance, and Propriety mandates, verify every expenditure voucher against operational schedules, defeat CEO pushbacks on prudence and report routing, and draft formal C&AG Audit Paras plus your rebuttal to management.',
    ],
    objectives: [
      'Separate Financial Audit (completeness/accuracy of statements), Performance Audit (the 3 Es: Economy, Efficiency, Effectiveness), and Propriety Audit (wisdom, prudence, and waste prevention).',
      'Challenge IHEL’s ₹10.00 Crore consultancy award (CONS-2026-412) on Financial Propriety even though signed Board vouchers match the invoice arithmetically.',
      'Reconcile all expense vouchers in EX-03 against operational and capacity schedules in EX-04 to test whether technically lawful spending satisfies public prudence.',
      'Reject CEO Rajendra Kulkarni’s demand for pre-publication clearance and uphold the Constitutional reporting route (President of India → Parliament → PAC & CoPU).',
    ],
    financialSnapshot: [
      {
        label: 'FY 2025–26 Revenue / Net Loss',
        value: '₹1,850 / (₹500) Cr',
        sublabel: 'Cash: ₹0.40 Cr · OD Rate: 11.5% p.a.',
      },
      {
        label: 'Unpaid Worker Wage Arrears',
        value: '₹18.50 Crore',
        sublabel: 'Delayed 4 Months Across Plants',
      },
      {
        label: 'Flagged Consultancy File',
        value: '₹10.00 Crore',
        sublabel: 'CONS-2026-412 · Single-Source Award',
      },
      {
        label: 'Delegation of Powers (DoP)',
        value: '≤ ₹2.00 Crore',
        sublabel: 'Chairman Cap (Clause 9 · EX-01)',
      },
    ],
    partnerMemo:
      'Principal Director of Commercial Audit (C&AG): "A private CA firm stops once vouchers carry signatures and totals agree. Our constitutional duty goes deeper: verify whether public money under a ₹500 Crore loss was spent with wisdom and necessity, cross-check every capital voucher against actual plant operations, and never let PSU management pre-vet a Parliamentary report."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'C&AG Section 143(5)/(6) Audit Directions & IHEL Financial Reconciliation Note',
      category: 'Statutory & C&AG Mandate',
      date: '14 April 2026',
      kind: 'document',
      issuer: 'Office of the Principal Director of Commercial Audit (C&AG of India)',
      referenceNo: 'CAG/COMM/IHEL/2026-01',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes IHEL’s ₹500.00 Cr loss, ₹18.50 Cr 4-month wage arrears, ₹0.40 Cr cash / 11.5% OD position, Chairman DoP Clause 9 (≤ ₹2.00 Cr cap), and documents the missing ₹120.00 Cr National Industrial Bank Term Loan omitted from Draft Balance Sheet borrowings (Financial Audit exception).',
      summary:
        'C&AG supplementary audit scoping memorandum detailing statutory financial baseline figures, Delegation of Powers rules, and an omitted bank borrowing alert.',
      sections: [
        {
          heading: '1. Financial Position & Working Capital Distress (FY 2025–26)',
          paragraphs: [
            'Indraprastha Heavy Engineering Ltd. (IHEL) reported Consolidated Revenue of ₹1,850.00 Crore and a Posted Net Loss of ₹500.00 Crore for the year ended 31 March 2026. Unencumbered bank cash stood at ₹0.40 Crore, forcing treasury to fund ongoing outflows from an 11.5% p.a. working-capital overdraft.',
            'Payroll Ledger Reconciliation confirms employee salary and statutory wage arrears totaling ₹18.50 Crore remain unpaid for 4 consecutive months (Dec 2025–Mar 2026). Under Board Delegation of Powers (DoP) Clause 9, the Chairman is authorized to sanction non-RPT civil/facility outlays up to ₹2.00 Crore per work after obtaining three competitive quotes.',
          ],
        },
        {
          heading: '2. Statutory Financial Audit Gap — Omitted Term Loan Liability',
          paragraphs: [
            'During Section 143(6) treasury bank confirmation cross-checks, C&AG field staff traced a ₹120.00 Crore Term Loan disbursed by National Industrial Bank (Corporate Branch, Sanction Ref: National Industrial Bank/CAG-IND/884) on 28 February 2026 directly into IHEL’s Escrow Project Account.',
            'Due to a year-end ledger cut-off omission overlooked by statutory auditors Mehta & Kapoor, CA, the ₹120.00 Crore long-term borrowing liability is completely missing from the audited Balance Sheet as at 31 March 2026 (Materiality threshold for financial error: ₹9.25 Crore, 0.5% of Revenue).',
          ],
        },
      ],
      footerNote:
        'DoP Clause 9 ceiling of ₹2.00 Crore applies strictly to Chairman-approved non-related-party civil works.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Tender File & Procurement Dossier — Contract CONS-2026-412 (Turnaround Consultancy)',
      category: 'Tender & Contracting File',
      date: '19 January 2026',
      kind: 'document',
      issuer: 'Corporate Contracts & Vigilance Wing — IHEL',
      referenceNo: 'FILE/CONS-2026-412',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves ₹10.00 Cr consultancy contract was awarded without open tender on single-source nomination to Aravalli Strategy Advisors LLP (incorporated 4 months earlier, ₹1 Lakh capital, owned by MD Rajendra Kulkarni’s first cousin) — legally board-minuted yet failing Financial Propriety.',
      summary:
        'Complete procurement file covering justification note, vendor incorporation check, relationship note, and payment authorisation for ₹10.00 Crore advisory contract.',
      sections: [
        {
          heading: '1. Award Mode & Vendor Credentials',
          paragraphs: [
            'Contract CONS-2026-412 (“Strategic Turnaround & Debt Restructuring Consultancy”) valued at ₹10.00 Crore (₹10,00,00,000 + GST) was awarded to M/s Aravalli Strategy Advisors LLP on Single-Source Nomination citing “urgent Board sensitivity,” bypassing open RFP and GeM tendering.',
            'MCA Registry check shows Aravalli Strategy Advisors LLP was incorporated barely 4 months prior to award with ₹1.00 Lakh capital and zero prior PSU heavy-engineering credentials. Designated Partner Saurabh Kulkarni is the first cousin of IHEL Managing Director Rajendra Kulkarni.',
          ],
        },
        {
          heading: '2. Technical Compliance vs Value-for-Money Review',
          paragraphs: [
            'IHEL’s Finance Committee passed a formal board resolution approving the award; tax deductions (TDS Sec. 194J) were deposited, and the signed payment vouchers reconcile arithmetically to the ₹10.00 Crore invoice.',
            'However, deliverables on file consist solely of an 18-page generic slide deck duplicating publicly available industry ratios, with zero cost-savings roadmap implemented against the ₹500.00 Crore loss.',
          ],
        },
      ],
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Approved Expense Vouchers & Treasury Disbursement Register (FY 2025–26 Extract)',
      category: 'Expense Vouchers & Ledger',
      date: '05 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents VCH-405 (₹10.00 Cr consultancy), VCH-411 (₹0.50 Cr luxury SUVs while wages delayed), VCH-422 (₹3.20 Cr statutory pollution scrubber — valid), and VCH-418 (₹1.95 Cr Chhattisgarh VIP Guest-House & Helipad Upgrade — lawful/3-bid/within ₹2.00 Cr Chairman cap, exposing the hidden propriety failure only when paired with EX-04).',
      summary:
        'Audit sample of major FY 2025–26 non-payroll expenditure vouchers cleared by IHEL Treasury, detailing DoP sanction, tendering mode, and cash/bank status.',
      unitNote: 'Amounts in ₹ Crore. Every voucher below passed automated ERP voucher-match and statutory tax verification.',
      columns: [
        { key: 'voucher', label: 'Voucher & Vendor', type: 'text' },
        { key: 'particulars', label: 'Nature of Expenditure', type: 'text' },
        { key: 'sanction', label: 'Sanction & Tender Compliance', type: 'text' },
        { key: 'status', label: 'Legal & Voucher Audit Status', type: 'text' },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          voucher: 'VCH-405 · Aravalli Strategy Advisors LLP',
          particulars: 'Turnaround Consultancy (CONS-2026-412)',
          sanction: 'Board Fin. Committee · Single-Source Nomination (MD’s Cousin)',
          status: 'Vouchers & GST Matched; No Open RFP',
          amountCr: 10.0,
        },
        {
          voucher: 'VCH-411 · Imperial Motors Pvt. Ltd.',
          particulars: '2 Imported Luxury SUVs for Board Directors (₹25.00L each)',
          sanction: 'Board Resolution BR-2025-88 (Within ₹50L Fleet Cap)',
          status: 'Paid During 4-Month Staff Salary Freeze (₹18.50 Cr Arrears)',
          amountCr: 0.5,
        },
        {
          voucher: 'VCH-418 · Horizon Hospitality & Infra Ltd.',
          particulars: 'Chhattisgarh Complex VIP Guest-House Luxury Wing & Helipad Apron Upgrade',
          sanction: 'Chairman Sanction (DoP Clause 9 ≤ ₹2.00 Cr) · 3-Bid Competitive Quote',
          status: 'Lawful, Non-RPT, Tax-Compliant; Funded via 11.5% OD',
          amountCr: 1.95,
        },
        {
          voucher: 'VCH-422 · Deccan Thermal Boilers Ltd.',
          particulars: 'CPCB Mandatory Pollution Scrubber Overhaul (Pune Main Plant — 92% Capacity)',
          sanction: 'Open L1 Public Tender · Statutory Environmental Mandate',
          status: 'Verified Prudent & Essential Statutory Outlay',
          amountCr: 3.2,
        },
      ],
      footnote:
        'Treasury Footnote: Bank Statement shows National Industrial Bank Term Loan inflow of ₹120.00 Cr (28 Feb 2026) credited to Project Escrow, omitted from Draft Balance Sheet borrowings schedule per EX-01.',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Plant Capacity Utilisation, Capital Outlay & District PSU Hospital 3 Es Report',
      category: 'Operations & Performance Data',
      date: '11 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Quantifies Performance Audit failures (Chhattisgarh Plant at 2,400/12,000 MT = 20% capacity; ₹360 Cr vs ₹120 Cr = ₹240 Cr overrun; Hospital ₹2.80 Cr MRI Economy loss, 1:42 doctor ratio, static IMR 38) AND reveals Chhattisgarh complex had ZERO VIP visits, 4-month unpaid plant wages, and pending mothballing — proving VCH-418 (₹1.95 Cr) fails Propriety despite legality.',
      summary:
        'Operational performance dashboard for the Chhattisgarh Forging Plant (including site occupancy & staff arrears) and the IHEL District PSU Hospital.',
      unitNote: 'Data compiled from Plant Production Log, Guest-House Biometric Register, and Chief Medical Officer KPI Return.',
      columns: [
        { key: 'unit', label: 'PSU Facility / Programme', type: 'text' },
        { key: 'metric', label: 'Audited Metric / Operational Parameter', type: 'text' },
        { key: 'actual', label: 'Actual FY 2025–26', type: 'text' },
        { key: 'benchmark', label: 'Benchmark / Norm & Field Remark', type: 'text' },
      ],
      rows: [
        {
          unit: 'Chhattisgarh Turbine Forging Plant',
          metric: 'Annual Production Volume vs Installed Capacity',
          actual: '2,400 MT (Metric Tonnes)',
          benchmark: '12,000 MT Installed Capacity (Sub-economic utilisation; unit placed under mothballing review)',
        },
        {
          unit: 'Chhattisgarh Turbine Forging Plant',
          metric: 'Project Capital Construction Cost',
          actual: '₹360.00 Crore',
          benchmark: '₹120.00 Crore PSU Market Benchmark (3× benchmark cost due to delays & redesigns)',
        },
        {
          unit: 'Chhattisgarh Plant Complex',
          metric: 'VIP Guest-House Stays & Local Staff Wage Status',
          actual: '0 Executive/Board Visits · 4 Months Staff Wages Unpaid',
          benchmark: '₹6.20 Cr local worker arrears unpaid; complex closed to export customers since Apr 2025',
        },
        {
          unit: 'IHEL District PSU Hospital',
          metric: 'Diagnostic MRI/CT Equipment Purchase (4 Units)',
          actual: '₹11.20 Crore (₹2.80 Cr / unit)',
          benchmark: '₹8.40 Crore L1 GeM Benchmark (₹2.10 Cr / unit) for identical medical specification',
        },
        {
          unit: 'IHEL District PSU Hospital',
          metric: 'Doctor-to-Patient Ratio & Elective Surgery Turnaround',
          actual: '1 : 42 Ratio · 19 Days Wait',
          benchmark: 'Standard Norm 1 : 20 · Target 6 Days Surgical Turnaround',
        },
        {
          unit: 'IHEL District PSU Hospital',
          metric: 'District Infant Mortality Rate (IMR Policy Goal)',
          actual: '38 per 1,000 live births (Unchanged)',
          benchmark: 'Scheme Mandate Target: Reduce IMR below 24 per 1,000 live births',
        },
      ],
      footnote:
        'Pune Main Plant (where VCH-422 pollution scrubber was installed) operated at 92% capacity throughout FY 2025–26.',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Correspondence — CEO Rajendra Kulkarni & Statutory Auditor CA Vinayak Mehta',
      category: 'Management & Statutory Correspondence',
      date: '16 April 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents CEO’s double pushback: (1) claiming Board/Chairman DoP legality immunizes CONS-2026-412 and plant facility spends from C&AG scrutiny, and (2) ordering C&AG to submit the draft report to his CEO Secretariat for pre-publication approval.',
      summary:
        'Official correspondence regarding C&AG draft audit observations, legality vs propriety objections, and pre-release sign-off demand.',
      subject: 'Urgent: IHEL FY 2025–26 C&AG Supplementary Audit — Legal Approvals & Report Clearance',
      thread: [
        {
          id: 'em-01',
          from: 'Rajendra Kulkarni <md.ceo@ihel.gov.in> (Chairman & Managing Director)',
          to: 'Assistant Audit Officer <aao.comm@cag.gov.in>',
          timestamp: '15 April 2026, 17:10 IST',
          body: [
            'I strongly object to your draft queries on Contract CONS-2026-412 (₹10.00 Cr) and our Chhattisgarh capital vouchers. Every voucher carries duly signed Board/Chairman sanctions within Delegation of Powers, GST invoices match bank payouts, and a first cousin is not even a covered “relative” under Companies Act Section 2(76). C&AG cannot audit Board commercial wisdom once legal formalities are met.',
            'Further, given our ₹500 Crore loss and stock-market sensitivity, do NOT transmit your C&AG Supplementary Audit Report directly outside IHEL. Send the final report exclusively to my CEO Office for pre-publication approval before it goes any further.',
          ],
        },
        {
          id: 'em-02',
          from: 'CA Vinayak Mehta <vmehta@mehtakapoor.in> (Statutory Auditor)',
          to: 'Assistant Audit Officer <aao.comm@cag.gov.in>',
          timestamp: '16 April 2026, 10:05 IST',
          body: [
            'We acknowledge the ₹120.00 Crore National Industrial Bank Term Loan omission caught in your Section 143(6) escrow reconciliation and will re-evaluate our SA 705 opinion impact. However, since Board luxury cars and Chhattisgarh capacity/hospital metrics did not breach arithmetic vouchers, we treated them as outside our audit remit.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Constitutional & Statutory Reporting Protocol — Article 151, Sec. 143(6) & C&AG Canons',
      category: 'Constitutional Framework',
      date: '01 April 2026',
      kind: 'document',
      issuer: 'Manual of Standing Orders (Audit) — Office of the C&AG of India',
      referenceNo: 'MSO-CAG-PSU-151',
      isKeyEvidence: true,
      evidenceRationale:
        'Sets out exact reporting route (President of India → Parliament → PAC & CoPU, prohibiting CEO pre-approval) and defines Financial, Performance (3 Es), and Propriety Audit standards.',
      summary:
        'Statutory reference manual summarizing C&AG’s three PSU audit dimensions and mandatory Parliamentary reporting hierarchy.',
      sections: [
        {
          heading: '1. Three Dimensions of C&AG PSU Audit',
          paragraphs: [
            'Financial Audit verifies true and fair view, completeness of liabilities/assets, and statutory compliance under Companies Act Sec. 143 and SAs.',
            'Performance Audit evaluates the 3 Es — Economy (minimizing input cost for benchmark quality), Efficiency (maximizing output per unit of input / turnaround), and Effectiveness (achieving stated public policy outcomes).',
            'Propriety Audit tests the “wisdom, faithfulness, and economy” of public expenditure. Even if an expense is 100% legal, competitive-bid, intra-vires under Delegation of Powers, and arithmetically matched, it FAILS Propriety if it constitutes wasteful extravagance, personal favouritism, or imprudent spending disproportionate to operational reality.',
          ],
        },
        {
          heading: '2. Constitutional Reporting Route (Article 151 & Parliamentary Committees)',
          paragraphs: [
            'Under Article 151(1) of the Constitution of India read with Companies Act Sec. 143(6)/(7), the C&AG NEVER seeks approval from PSU management or the CEO. While draft audit paragraphs are shared solely for factual verification / management replies, the final C&AG Audit Report on a Union PSU is submitted to the President of India (Governor for a State PSU), who causes it to be laid before Parliament (or State Legislature).',
            'Once tabled in Parliament, C&AG PSU reports are examined by the Public Accounts Committee (PAC) and specifically by the Committee on Public Undertakings (CoPU).',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'IHEL Inter-Unit Sports Complex & Annual Kabaddi Tournament Calendar (FY 2025–26)',
      category: 'Employee Welfare Admin',
      date: '22 March 2026',
      kind: 'document',
      issuer: 'Employees Recreation Club — Indraprastha Heavy Engineering Ltd.',
      referenceNo: 'WEL-SPORT-2026-04',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: employee club tournament funded by voluntary staff trust contributions with zero PSU treasury outlay or C&AG audit relevance.',
      summary:
        'Circular listing annual inter-plant kabaddi and badminton fixtures hosted at the employee trust sports ground.',
      sections: [
        {
          heading: '1. Event Schedule & Trust Funding',
          paragraphs: [
            'All match logistics were financed 100% out of the independent Staff Welfare Trust corpus with zero charge to IHEL corporate funds.',
          ],
        },
      ],
    },

    {
      id: 'ex-08',
      code: 'EX-08',
      title: 'Factory Fire-Drill & ISO-45001 Occupational Safety Attendance Register',
      category: 'HSE Compliance Log',
      date: '29 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: routine statutory fire-drill attendance logs showing 100% safety drill compliance with zero financial, performance, or propriety exceptions.',
      summary:
        'Quarterly evacuation drill compliance log across IHEL manufacturing gates.',
      columns: [
        { key: 'plant', label: 'Facility Gate', type: 'text' },
        { key: 'drillDate', label: 'Drill Date', type: 'text' },
        { key: 'compliance', label: 'HSE Status', type: 'text' },
      ],
      rows: [
        { plant: 'Pune Main Plant Gate A', drillDate: '12 Feb 2026', compliance: '100% Evacuated in 4m 10s' },
        { plant: 'Chhattisgarh Foundry Gate', drillDate: '18 Mar 2026', compliance: '100% Compliant' },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-01',
      stage: 'risk-materiality',
      title: 'Chhattisgarh Forging Plant Capacity Utilisation Rate (%)',
      prompt:
        'From EX-04, compute the FY 2025–26 installed capacity utilisation percentage (%) of the Chhattisgarh Turbine Forging Plant (Actual Output: 2,400 MT vs Installed Capacity: 12,000 MT).',
      formatHint: 'Enter percentage number (e.g., 20)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 20,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-04'],
      solutionSteps:
        'Capacity Utilisation = (2,400 MT / 12,000 MT) × 100 = 20.0%. Operating at 20% capacity alongside a 3× capital cost overrun demonstrates severe Performance Audit inefficiency.',
    },
    {
      id: 'calc-02',
      stage: 'risk-materiality',
      title: 'Chhattisgarh Plant Capital Cost Overrun Above Market Benchmark (₹ Crore)',
      prompt:
        'Using EX-04, calculate the excess capital outlay (in ₹ Crore) incurred on constructing the Chhattisgarh Forging Plant above the PSU market benchmark (Actual Capital Cost: ₹360.00 Crore vs Benchmark Cost: ₹120.00 Crore).',
      formatHint: 'Enter amount in ₹ Crore (e.g., 240)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 240,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['ex-04'],
      solutionSteps:
        'Excess Capital Cost Overrun = Actual ₹360.00 Cr − PSU Benchmark ₹120.00 Cr = ₹240.00 Crore (3× benchmark rate).',
    },
    {
      id: 'calc-03',
      stage: 'testing',
      title: 'District PSU Hospital — Economy Overpayment on Diagnostic Equipment (₹ Crore)',
      prompt:
        'Using EX-04, calculate the Economy loss (excess purchase price paid in ₹ Crore, up to 2 decimal places) across the 4 Diagnostic MRI/CT units acquired by IHEL District PSU Hospital compared with the L1 GeM benchmark price.',
      formatHint: 'Enter excess cost in ₹ Crore (e.g., 2.80)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 2.8,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-04'],
      solutionSteps:
        'Actual Paid = 4 units × ₹2.80 Cr = ₹11.20 Cr. L1 GeM Benchmark = 4 units × ₹2.10 Cr = ₹8.40 Cr. Economy Overpayment = ₹11.20 − ₹8.40 = ₹2.80 Crore.',
    },
    {
      id: 'calc-04',
      stage: 'testing',
      title: 'Total Propriety-Defective Expenditure Across Audited Vouchers (EX-02, EX-03 & EX-04)',
      prompt:
        'Inspect every expenditure voucher in EX-03 and cross-check EX-02 and EX-04 operational facts. Calculate the TOTAL expenditure (in ₹ Crore, up to 2 decimal places) that violates C&AG Financial Propriety canons—including any voucher that is procedurally legal and intra-vires under Delegation of Powers yet imprudent or wasteful given operational reality.',
      formatHint: 'Enter total in ₹ Crore up to 2 decimal places',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 12.45,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Summing all Propriety-defective vouchers in EX-03: VCH-405 (₹10.00 Cr single-source cousin consultancy) + VCH-411 (₹0.50 Cr luxury SUVs while ₹18.50 Cr staff wages delayed 4 months) + VCH-418 (₹1.95 Cr legal 3-bid VIP Guest-House & Helipad Upgrade at the mothballed 20%-capacity Chhattisgarh Plant with ZERO VIP stays and 4-month unpaid plant staff, funded via 11.5% OD) = ₹12.45 Crore. (VCH-422 ₹3.20 Cr statutory pollution scrubber at 92%-utilised Pune plant is valid and excluded.)',
    },
  ],

  decisions: [
    {
      id: 'dec-01',
      stage: 'risk-materiality',
      title: 'PSU Audit Type Classifier — Financial vs Performance vs Propriety Mandate',
      context:
        'Preliminary Section 143(6) triage identified three distinct exceptions at IHEL: (1) Missing ₹120.00 Cr National Industrial Bank Term Loan on the Balance Sheet (EX-01); (2) ₹50.00 Lakhs spent on Board Luxury SUVs while ₹18.50 Cr worker wages stayed unpaid 4 months (EX-03); and (3) Chhattisgarh Forging Plant running at 20% capacity after costing 3× benchmark (EX-04).',
      prompt:
        'Which classification correctly assigns all three IHEL findings across C&AG’s three PSU audit types?',
      options: [
        {
          id: 'opt-a',
          text: '₹120 Cr Loan = Financial; ₹50 L SUVs = Propriety; 20% Cap / 3× Cost Plant = Performance.',
        },
        {
          id: 'opt-b',
          text: '₹120 Cr Loan = Propriety; ₹50 L SUVs = Financial; 20% Cap Plant = Compliance.',
        },
        {
          id: 'opt-c',
          text: 'All three belong under Financial Audit since each originates from a ledger or asset schedule.',
        },
        {
          id: 'opt-d',
          text: '₹120 Cr Loan = Performance; ₹50 L Luxury SUVs = Economy Audit; 20% Capacity Factory = Propriety Audit.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-06'],
      weight: 1,
      standardReference: 'Companies Act Sec. 143(6) & C&AG Audit Typology',
      debriefExplanation:
        'Financial Audit verifies true-and-fair completeness of Balance Sheet liabilities (omitted ₹120.00 Cr loan). Propriety Audit scrutinizes prudence, morality, and waste (buying luxury SUVs while workers go unpaid). Performance Audit measures the 3 Es of operational projects (20% capacity plant built at 3× cost).',
    },
    {
      id: 'dec-02',
      stage: 'risk-materiality',
      title: 'Performance Audit — Mapping the 3 Es at IHEL District PSU Hospital',
      context:
        'EX-04 tracks three KPIs for IHEL’s District PSU Hospital: (Metric 1) Buying 4 MRI/CT units at ₹2.80 Cr each vs ₹2.10 Cr competitive GeM price; (Metric 2) Doctor-to-patient ratio 1:42 & 19-day surgery turnaround; and (Metric 3) Failure to lower district infant mortality rate below 24 per 1,000.',
      prompt:
        'How do these three hospital metrics map across Economy, Efficiency, and Effectiveness?',
      options: [
        {
          id: 'opt-a',
          text: 'Metric 1 = Efficiency; Metric 2 = Economy; Metric 3 = Effectiveness.',
        },
        {
          id: 'opt-b',
          text: 'Metric 1 (GeM price) = Economy; Metric 2 (ratio/turnaround) = Efficiency; Metric 3 (IMR) = Effectiveness.',
        },
        {
          id: 'opt-c',
          text: 'Metric 1 = Effectiveness; Metric 2 = Efficiency; Metric 3 = Financial Propriety across PSU operations.',
        },
        {
          id: 'opt-d',
          text: 'Metric 1 (equipment cost) = Economy; Metric 2 (doctor ratio) = Effectiveness; Metric 3 (mortality rate) = Efficiency.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-04', 'ex-06'],
      weight: 1,
      standardReference: 'C&AG Performance Auditing Guidelines (3 Es)',
      debriefExplanation:
        'Economy = minimizing cost of inputs (L1 equipment price ₹2.10 Cr vs ₹2.80 Cr); Efficiency = optimizing throughput/outputs per unit of input (doctor-to-patient ratio & surgical turnaround time); Effectiveness = achieving intended public policy impact (reducing district infant mortality rate).',
    },
    {
      id: 'dec-03',
      stage: 'testing',
      title: 'Cross-Exhibit Voucher Test — VCH-418 (₹1.95 Cr VIP Wing & Helipad Upgrade)',
      context:
        'EX-03 shows VCH-418 (₹1.95 Crore to Horizon Hospitality & Infra Ltd.) had a 3-bid competitive quote, Chairman sanction within DoP Clause 9 (≤ ₹2.00 Cr), non-RPT status, and full tax/invoice compliance. You then cross-check EX-04’s Chhattisgarh Plant operational logs.',
      prompt:
        'Based on cross-checking EX-03 against EX-04, what is your C&AG audit conclusion on VCH-418 (₹1.95 Crore)?',
      options: [
        {
          id: 'opt-a',
          text: 'Pass VCH-418: 3-bid tender, DoP ≤ ₹2 Cr, GST, and non-RPT checks all passed cleanly.',
        },
        {
          id: 'opt-b',
          text: 'Reclassify VCH-418 as a Financial Audit Balance Sheet misstatement and capitalize it as Freehold Land.',
        },
        {
          id: 'opt-c',
          text: 'Flag VCH-418 (₹1.95 Cr) as a Propriety violation: legal, yet wasteful luxury suites/helipad at an idle plant.',
        },
        {
          id: 'opt-d',
          text: 'Recommend lowering the Chairman’s future DoP cap without raising any FY 2025–26 audit paragraph on VCH-418 expenditures.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-06'],
      weight: 1.5,
      standardReference: 'C&AG Propriety Audit Canons (Wisdom & Needfulness)',
      debriefExplanation:
        'This is the classic PSU Propriety Audit insight: an expense can be 100% legal, competitively bid, non-RPT, and within Delegation of Powers (≤ ₹2.00 Cr) yet still constitute a severe Propriety violation when cross-checked against operational reality (zero visits at an idle 20%-capacity unit while wages go unpaid under a ₹500 Cr loss).',
    },
    {
      id: 'dec-04',
      stage: 'confrontation',
      title: 'Round 1 Confrontation — CEO Rajendra Kulkarni’s “Legal Vouchers & Sec. 2(76)” Defense',
      context:
        'CMD Rajendra Kulkarni challenges your Propriety Paras on Contract CONS-2026-412 (₹10.00 Cr) and VCH-418 (₹1.95 Cr) using technical legal and accounting defenses.',
      dialogue: [
        {
          speaker: 'Rajendra Kulkarni',
          role: 'Chairman & Managing Director — Indraprastha Heavy Engineering Ltd.',
          statement:
            'Every single rupee on CONS-2026-412 (₹10.00 Cr) and VCH-418 (₹1.95 Cr) passed Board Finance Committee or Chairman DoP approval, tax deductions match invoices to the last paisa, and a first cousin is not even a statutory “relative” under Section 2(76) of the Companies Act! C&AG cannot question lawful Board approvals.',
        },
      ],
      prompt:
        'How must the C&AG Audit Officer refute CMD Kulkarni’s technical legality defense?',
      options: [
        {
          id: 'opt-a',
          text: 'Drop both paras since DoP approval and Sec. 2(76) technicalities remove C&AG review authority.',
        },
        {
          id: 'opt-b',
          text: 'Add only a 2-line Ind AS 24 disclosure note while dropping single-source nomination and waste criticism.',
        },
        {
          id: 'opt-c',
          text: 'Reject legality shield: Propriety tests wisdom/prudence beyond Sec. 2(76) — ₹10 Cr LLP, SUVs, and ₹1.95 Cr helipad fail.',
        },
        {
          id: 'opt-d',
          text: 'Convert both items into Performance Audit Effectiveness metrics so the Board need not respond on vendor selection fairness.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04', 'ex-05', 'ex-06'],
      weight: 1.5,
      standardReference: 'C&AG Propriety Audit Canons & Companies Act Sec. 143(6)',
      debriefExplanation:
        'C&AG Propriety Audit exists precisely because formal Board signatures, arithmetical voucher matching, and narrow statutory definitions (like Companies Act Sec. 2(76) excluding first cousins) do not excuse favouritism, single-bid patronage, or wasteful spending of public funds.',
    },
    {
      id: 'dec-05',
      stage: 'confrontation',
      title: 'Round 2 Confrontation — CEO Pre-Approval Demand & Constitutional Reporting Route',
      context:
        'CMD Kulkarni next demands that the final Section 143(6) Supplementary Audit Report be routed solely to his CEO Secretariat for pre-publication clearance before going anywhere else.',
      dialogue: [
        {
          speaker: 'Rajendra Kulkarni',
          role: 'Chairman & Managing Director — Indraprastha Heavy Engineering Ltd.',
          statement:
            'Our ₹500 Crore loss makes equity markets fragile. Under corporate governance courtesy, send your final C&AG Report exclusively to my office for approval and edits before releasing it outside IHEL.',
        },
      ],
      prompt:
        'What is the mandatory Constitutional & Statutory reporting route for C&AG’s Union PSU report?',
      options: [
        {
          id: 'opt-a',
          text: 'Send the C&AG Report to the PSU CEO for pre-publication approval before Board disclosure.',
        },
        {
          id: 'opt-b',
          text: 'Refuse pre-approval; submit under Art. 151 to President → Parliament → PAC/CoPU.',
        },
        {
          id: 'opt-c',
          text: 'Send the C&AG Report solely to Mehta & Kapoor CA to attach quietly to next year’s AGM notice.',
        },
        {
          id: 'opt-d',
          text: 'Submit the C&AG Report to the State Governor and State Assembly regardless of 74% Central Government ownership.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-05', 'ex-06'],
      weight: 1.5,
      standardReference: 'Constitution of India Art. 151 · Companies Act Sec. 143(6)/(7)',
      debriefExplanation:
        'Under Article 151(1) of the Constitution and Sec. 143(6)/(7), C&AG is an independent constitutional authority who never reports to PSU management. For a Union PSU, C&AG submits the report to the President of India → laid before Parliament → examined by PAC and CoPU.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-01',
      title: 'Draft C&AG Section 143(6) Audit Paras & Rebuttal to PSU Management Reply',
      prompt:
        'Prepare two formal C&AG Supplementary Audit deliverables for Indraprastha Heavy Engineering Ltd. (FY 2025–26): (Part A) Three structured C&AG Audit Paras covering (1) Financial Audit — ₹120.00 Crore omitted National Industrial Bank Term Loan, (2) Propriety Audit — ₹12.45 Crore total defective spend (₹10.00 Cr CONS-2026-412 cousin consultancy, ₹0.50 Cr luxury SUVs during wage freeze, and ₹1.95 Cr legal-yet-imprudent VCH-418 Chhattisgarh VIP Wing & Helipad Upgrade), and (3) Performance Audit — Chhattisgarh 20% capacity / ₹240.00 Cr overrun plus District Hospital 3 Es (₹2.80 Cr Economy loss, 1:42 doctor ratio / 19-day Efficiency gap, static IMR 38 Effectiveness gap); and (Part B) Formal C&AG Rebuttal to CMD Kulkarni’s reply rejecting legality immunity and CEO pre-approval while affirming the President → Parliament → PAC & CoPU constitutional chain.',
      guidanceNote:
        'Use structured Condition–Criteria–Effect framing for every Audit Para, reconcile exact rupee figures (₹120.00 Cr, ₹12.45 Cr = ₹10.00 + ₹0.50 + ₹1.95 Cr, ₹240.00 Cr, ₹2.80 Cr), distinguish Companies Act Sec. 143(6) & Art. 151 clearly, and state why VCH-418 fails Propriety despite DoP compliance.',
      recommendedWords: '380–540 words',
      minWordCount: 266,
      modelAnswer: [
        'PART A — C&AG SECTION 143(6) SUPPLEMENTARY AUDIT PARAS (IHEL · FY 2025–26)',
        'Para 1 (Financial Audit — Omitted Term Loan Liability ₹120.00 Crore): National Industrial Bank disbursed a ₹120.00 Crore Term Loan on 28 Feb 2026 into Project Escrow (EX-01/EX-03) which was completely omitted from Borrowings in the Draft Balance Sheet, materially misstating liabilities far above the ₹9.25 Crore planning materiality threshold and requiring statutory audit comment under Sec. 143(6) & SA 705.',
        'Para 2 (Propriety Audit — Imprudent & Wasteful Public Expenditure ₹12.45 Crore): Despite IHEL posting a ₹500.00 Crore Net Loss, holding ₹0.40 Crore cash, borrowing at 11.5% OD, and defaulting on ₹18.50 Crore of worker wages for 4 months, management incurred ₹12.45 Crore failing C&AG Financial Propriety canons: (a) ₹10.00 Crore single-source consultancy (CONS-2026-412) awarded without RFP to a 4-month-old LLP owned by the MD’s cousin (₹1 Lakh capital) for an unused 18-page deck; (b) ₹0.50 Crore (₹50 Lakhs) on 2 luxury Board SUVs during the 4-month wage freeze; and (c) ₹1.95 Crore (VCH-418) on VIP Guest-House & Helipad upgrades at the Chhattisgarh Forging Plant—which, though 3-bid competitive and within Chairman DoP Clause 9 (≤ ₹2.00 Cr), had ZERO executive stays all year, 20% plant capacity, and mothballing review.',
        'Para 3 (Performance Audit — 3 Es Failures in Plant & District Hospital): (a) Chhattisgarh Forging Plant suffered a ₹240.00 Crore cost overrun (₹360.00 Cr actual vs ₹120.00 Cr benchmark, 3× cost) and operated at just 20% capacity (2,400 MT / 12,000 MT); (b) IHEL District Hospital breached Economy by paying ₹11.20 Crore vs ₹8.40 Crore L1 GeM norm for 4 MRI/CT units (₹2.80 Crore avoidable loss), Efficiency (1:42 doctor ratio vs 1:20 norm; 19-day surgery wait vs 6 days), and Effectiveness (district IMR stagnant at 38 vs < 24 target).',
        'PART B — FORMAL C&AG REBUTTAL TO MANAGEMENT REPLY & CONSTITUTIONAL ROUTING',
        '1. Rejection of Technical Legality Shield: Management’s argument that Board/Chairman DoP sanctions, GST matching, and Companies Act Sec. 2(76) non-coverage immunize CONS-2026-412 and VCH-418 is untenable. Under C&AG Propriety Audit canons, public expenditure must demonstrate wisdom, faithfulness, economy, and operational necessity—not merely arithmetical compliance or intra-vires signatures.',
        '2. Refusal of CEO Pre-Approval & Constitutional Escalation: While management’s factual comments are recorded on file, C&AG cannot submit reports to the PSU CEO for approval. Pursuant to Article 151(1) of the Constitution and Section 143(6)/(7) of the Companies Act, 2013, the finalised Supplementary Audit Report is submitted to the President of India for laying before Parliament and scrutiny by the Public Accounts Committee (PAC) and Committee on Public Undertakings (CoPU).',
      ],
      keyTerms: [
        { term: '₹120.00', aliases: ['120 Cr', '120.00 Cr', 'Term Loan'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: '₹12.45', aliases: ['12.45 Cr', '1.95', '10.00', '0.50'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: 'Propriety', aliases: ['Financial Propriety', 'wisdom'], rubricPointId: 'rub-04', minOccurrences: 1 },
        { term: 'Economy', aliases: ['Efficiency', 'Effectiveness', '3 Es'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: '20%', aliases: ['240', '240.00'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: '₹2.80', aliases: ['2.80 Cr', '2.8 Cr'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: 'President', aliases: ['Article 151', 'Parliament'], rubricPointId: 'rub-05', minOccurrences: 1 },
        { term: 'PAC', aliases: ['CoPU', 'Committee on Public Undertakings'], rubricPointId: 'rub-05', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-01',
          criterion: 'Financial Audit Para (₹120.00 Cr Unrecorded Loan)',
          detail:
            'Clearly flags the omitted ₹120.00 Cr National Industrial Bank Term Loan against ₹9.25 Cr materiality and explains Sec. 143(6) / SA 705 impact.',
          maxPoints: 6,
        },
        {
          id: 'rub-02',
          criterion: 'Propriety Audit Paras Including Hidden Legal-Yet-Imprudent Twist (₹12.45 Cr)',
          detail:
            'Consolidates ₹10.00 Cr cousin consultancy, ₹0.50 Cr luxury SUVs during wage freeze, AND ₹1.95 Cr VCH-418 idle-plant helipad upgrade despite DoP legality.',
          maxPoints: 6,
        },
        {
          id: 'rub-03',
          criterion: 'Performance Audit 3 Es Quantification (Plant & Hospital)',
          detail:
            'Quantifies 20% capacity / ₹240.00 Cr overrun plus Hospital Economy (₹2.80 Cr), Efficiency (1:42 / 19 days), and Effectiveness (IMR 38).',
          maxPoints: 6,
        },
        {
          id: 'rub-04',
          criterion: 'Rebuttal to Legality / Sec. 2(76) Excuse',
          detail:
            'Explains why Propriety Audit looks beyond Board signatures, competitive quotes, and technical RPT definitions to test public wisdom and waste.',
          maxPoints: 6,
        },
        {
          id: 'rub-05',
          criterion: 'Constitutional Reporting Route Upheld',
          detail:
            'Refuses PSU CEO pre-approval and routes report via President of India → Parliament → PAC & CoPU under Art. 151 / Sec. 143(6).',
          maxPoints: 6,
        },
      ],
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select audit samples across EX-01..EX-04 covering the omitted bank loan, tender file CONS-2026-412, expense vouchers (VCH-411, VCH-418, VCH-422), and plant/hospital performance data.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-01',
        referenceCode: 'SMP-01',
        area: 'Financial Audit (Completeness)',
        description: 'National Industrial Bank Corporate Term Loan Sanction vs Draft Balance Sheet (EX-01 & EX-03)',
        recordedAmountLabel: '₹120.00 Cr Cash Inflow · ₹0 Recorded in Debt',
        vouchingResult:
          'EXCEPTION (Financial Audit): ₹120.00 Cr National Industrial Bank Term Loan credited to Escrow on 28 Feb 2026 was omitted from Balance Sheet Borrowings, exceeding ₹9.25 Cr materiality by 13×.',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-02',
        referenceCode: 'SMP-02',
        area: 'Propriety (Consultancy)',
        description: 'VCH-405 · Contract CONS-2026-412 Aravalli Strategy Advisors LLP (EX-02 & EX-03)',
        recordedAmountLabel: '₹10.00 Cr (Single-Source Award)',
        vouchingResult:
          'EXCEPTION (Propriety): Vouchers and GST match arithmetically, but awarded without open RFP to 4-month-old LLP (₹1L capital) owned by MD’s cousin for a generic 18-page slide deck.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-03',
        referenceCode: 'SMP-03',
        area: 'Propriety (Executive Fleet)',
        description: 'VCH-411 · 2 Imported Luxury SUVs vs Staff Salary Freeze (EX-03 & EX-01)',
        recordedAmountLabel: '₹0.50 Cr (₹50.00 Lakhs)',
        vouchingResult:
          'EXCEPTION (Propriety): Formally backed by Board Resolution BR-2025-88, yet incurred during a ₹500.00 Cr Net Loss and 4-month employee wage freeze (₹18.50 Cr unpaid arrears).',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-04',
        referenceCode: 'SMP-04',
        area: 'Propriety Cross-Check (Plant Ops)',
        description: 'VCH-418 · Chhattisgarh VIP Wing & Helipad Upgrade (EX-03 vs EX-04)',
        recordedAmountLabel: '₹1.95 Cr (Within Chairman ₹2.00 Cr Cap)',
        vouchingResult:
          'EXCEPTION (Cross-Exhibit Propriety Failure): 3-bid competitive quote and Chairman Clause 9 sanction ≤ ₹2.00 Cr are 100% legal, non-RPT, and tax-compliant — YET EX-04 proves Chhattisgarh Plant runs at 20% capacity (mothballing review), logged 0 executive visits all year, and owes ₹6.20 Cr unpaid worker wages while IHEL pays 11.5% OD.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-05',
        referenceCode: 'SMP-05',
        area: 'Performance Audit (3 Es)',
        description: 'Chhattisgarh Plant Capacity & District PSU Hospital KPIs (EX-04)',
        recordedAmountLabel: '₹360 Cr Capex · ₹11.20 Cr Medical Equip.',
        vouchingResult:
          'EXCEPTION (Performance 3 Es): Plant at 20% capacity (2,400/12,000 MT) with ₹240.00 Cr overrun; Hospital overpaid ₹2.80 Cr vs L1 GeM norm (Economy), ran 1:42 doctor ratio / 19-day surgeries (Efficiency), and failed IMR goal at 38/1,000 (Effectiveness).',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-06',
        referenceCode: 'SMP-06',
        area: 'Statutory Environmental Capex',
        description: 'VCH-422 · Deccan Thermal Boilers CPCB Pollution Scrubber (EX-03 & EX-04)',
        recordedAmountLabel: '₹3.20 Cr (Open L1 Tender)',
        vouchingResult:
          'VERIFIED CLEAN: Mandatory CPCB compliance equipment at Pune Main Plant operating at 92% capacity; procured via open L1 tender. Zero exception.',
        linkedExhibitId: 'ex-03',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-01',
        title: 'Finding 1 — Financial Audit Completeness Defect (₹120.00 Cr Term Loan)',
        prompt:
          'Document the omitted borrowing traced during C&AG bank reconciliation.',
        conditionPlaceholder: 'State ₹120.00 Cr National Industrial Bank Term Loan omitted from Draft Balance Sheet...',
        criteriaPlaceholder: 'Cite Companies Act Sec. 143(6), SA 200/320 (₹9.25 Cr materiality) & SA 705...',
        effectPlaceholder: 'Quantify ₹120.00 Cr liability understatement & statutory opinion impact...',
        modelCondition:
          'A ₹120.00 Crore National Industrial Bank Term Loan disbursed on 28 Feb 2026 into Project Escrow (EX-01/EX-03) was completely omitted from Borrowings in IHEL’s audited Balance Sheet.',
        modelCriteria:
          'Financial Audit completeness assertions and SA 320 materiality (₹9.25 Cr threshold) require full liability recognition and SA 705 modification if uncorrected under Sec. 143(6).',
        modelEffect:
          'Understates long-term debt by ₹120.00 Crore (~13× materiality), distorting solvency and leverage ratios.',
      },
      {
        id: 'fnd-02',
        title: 'Finding 2 — Propriety Audit Failures & Cross-Exhibit Discovery (₹12.45 Cr Total)',
        prompt:
          'Consolidate CONS-2026-412, luxury SUVs, and the legal-but-imprudent VCH-418 helipad/guest-house spend.',
        conditionPlaceholder: 'List ₹10.00 Cr consultancy, ₹0.50 Cr SUVs & ₹1.95 Cr VCH-418 vs EX-04...',
        criteriaPlaceholder: 'Cite C&AG Propriety Audit canons (wisdom, faithfulness, avoiding waste beyond DoP legality)...',
        effectPlaceholder: 'Quantify ₹12.45 Cr wasteful outflow amid ₹500 Cr loss & 4-month wage freeze...',
        modelCondition:
          'IHEL disbursed ₹10.00 Cr (single-bid consultancy to MD’s cousin), ₹0.50 Cr (luxury Board SUVs), and ₹1.95 Cr (VCH-418: 3-bid/DoP-legal VIP Wing & Helipad Upgrade at the 20%-capacity Chhattisgarh unit recording ZERO executive visits and 4-month unpaid wages).',
        modelCriteria:
          'C&AG Financial Propriety Audit evaluates public prudence, necessity, and faithfulness even where vouchers are arithmetically matched, 3-bid compliant, and intra-vires under Chairman DoP Clause 9.',
        modelEffect:
          '₹12.45 Crore of scarce 11.5% overdraft funds were wasted while posting a ₹500.00 Crore Net Loss and owing ₹18.50 Crore in employee salaries.',
      },
      {
        id: 'fnd-03',
        title: 'Finding 3 — Performance Audit (3 Es) & Constitutional Parliamentary Reporting',
        prompt:
          'Document the plant/hospital 3 Es gaps and reject CEO pre-publication approval.',
        conditionPlaceholder: 'State 20% plant capacity / ₹240 Cr overrun, Hospital 3 Es & CEO approval demand...',
        criteriaPlaceholder: 'Cite Performance Audit 3 Es, Constitution Art. 151 & Sec. 143(6)...',
        effectPlaceholder: 'State mandatory submission to President → Parliament → PAC & CoPU...',
        modelCondition:
          'Chhattisgarh Plant runs at 20% capacity after a ₹240.00 Cr overrun; Hospital failed Economy (₹2.80 Cr excess equipment cost), Efficiency (1:42 doctor ratio; 19-day wait), and Effectiveness (IMR stagnant at 38). CMD Kulkarni demanded pre-publication veto of the C&AG report.',
        modelCriteria:
          'Performance Audit enforces Economy, Efficiency, and Effectiveness; under Article 151 and Sec. 143(6), C&AG never seeks PSU CEO clearance.',
        modelEffect:
          'Audit paras must be routed independently to the President of India, tabled in Parliament, and examined by PAC & CoPU.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 'iss-01',
      title: 'Financial Audit Defect — Missing ₹120.00 Crore National Industrial Bank Term Loan Liability',
      summary:
        'Classified the omitted ₹120.00 Cr National Industrial Bank Term Loan under Financial Audit (completeness/SA 705 impact exceeding ₹9.25 Cr materiality) rather than Performance or Propriety Audit.',
      provingExhibitIds: ['ex-01', 'ex-03', 'ex-05'],
      standardReference: 'Companies Act Sec. 143(6), SA 320 & SA 705',
      detectionDecisionIds: ['dec-01'],
      detectionSampleIds: ['smp-01'],
    },
    {
      id: 'iss-02',
      title: 'Propriety Wisdom Test — ₹10.00 Cr Single-Bid Cousin Consultancy & ₹0.50 Cr Luxury SUVs',
      summary:
        'Rejected CMD Kulkarni’s technical voucher & Sec. 2(76) defense to flag ₹10.00 Cr CONS-2026-412 and ₹0.50 Cr luxury SUVs (during ₹18.50 Cr unpaid wages) as Propriety violations.',
      provingExhibitIds: ['ex-02', 'ex-03', 'ex-05', 'ex-06'],
      standardReference: 'C&AG Propriety Audit Canons & SA 550',
      detectionDecisionIds: ['dec-01', 'dec-04'],
      detectionSampleIds: ['smp-02', 'smp-03'],
    },
    {
      id: 'iss-03',
      title: 'Performance Audit (3 Es) — 20% Plant Capacity (₹240 Cr Overrun) & Hospital Metrics (₹2.80 Cr)',
      summary:
        'Mapped and quantified Chhattisgarh Forging Plant inefficiency (20% capacity, ₹240.00 Cr overrun) alongside Hospital Economy (₹2.80 Cr overpayment), Efficiency (1:42 / 19 days), and Effectiveness (IMR 38).',
      provingExhibitIds: ['ex-04', 'ex-06'],
      standardReference: 'C&AG Performance Audit Guidelines (3 Es)',
      detectionCalculationIds: ['calc-01', 'calc-02', 'calc-03'],
      detectionDecisionIds: ['dec-02'],
      detectionSampleIds: ['smp-05'],
    },
    {
      id: 'iss-04',
      title: 'Hidden Cross-Exhibit Twist — Legal-Yet-Imprudent VCH-418 (₹1.95 Cr VIP Wing & Helipad)',
      summary:
        'Cross-checked EX-03 (VCH-418: 3-bid competitive, Chairman DoP ≤ ₹2.00 Cr legal cap) with EX-04 (20% mothballed plant, 0 executive stays, 4-month unpaid wages) to catch ₹12.45 Cr total Propriety failures.',
      provingExhibitIds: ['ex-03', 'ex-04'],
      standardReference: 'C&AG Propriety Audit Canons (Legal ≠ Prudent)',
      detectionCalculationIds: ['calc-04'],
      detectionDecisionIds: ['dec-03'],
      detectionRequiredExhibitIds: ['ex-03', 'ex-04'],
      detectionSampleIds: ['smp-04'],
    },
    {
      id: 'iss-05',
      title: 'Constitutional Reporting Hierarchy — Refusing CEO Pre-Approval (President → Parliament → PAC / CoPU)',
      summary:
        'Upheld C&AG constitutional independence under Article 151 and Sec. 143(6) by refusing CMD pre-publication clearance and routing the report through the President to Parliament, PAC, and CoPU.',
      provingExhibitIds: ['ex-05', 'ex-06'],
      standardReference: 'Constitution of India Art. 151 & Companies Act Sec. 143(6)/(7)',
      detectionDecisionIds: ['dec-05'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-01',
      question:
        'Why can a PSU expenditure like VCH-418 (₹1.95 Crore) pass every legal, Delegation of Powers, competitive tendering, and tax audit test in EX-03 yet still receive an adverse C&AG Propriety Audit paragraph?',
      standardReference: 'C&AG Propriety Audit Canons',
      suggestedAnswer:
        'Statutory regularity audit checks legality, authority, and voucher arithmetic. C&AG Propriety Audit goes further to test the wisdom, faithfulness, and economy of public spending—requiring that expenditure be genuinely necessary in the public interest. Spending ₹1.95 Cr of 11.5% overdraft money on VIP suites and a helipad apron at a plant running at 20% capacity with zero executive visits and unpaid worker wages is wasteful and imprudent regardless of DoP compliance.',
    },
    {
      id: 'fu-02',
      question:
        'Distinguish the constitutional reporting path and scrutiny committees for a Union Government PSU like IHEL versus a State Government PSU under Article 151.',
      standardReference: 'Constitution of India Article 151(1) & 151(2)',
      suggestedAnswer:
        'For a Union PSU (Art. 151(1)), the C&AG submits the report to the President of India, who causes it to be laid before Parliament; scrutiny is performed by the Public Accounts Committee (PAC) and Committee on Public Undertakings (CoPU). For a State PSU (Art. 151(2)), the report is submitted to the Governor of the State for laying before the State Legislature and corresponding State PAC/CoPU.',
    },
    {
      id: 'fu-03',
      question:
        'Explain how the statutory auditor’s Section 143(5) & 143(6) relationship with the C&AG works when a ₹120.00 Crore Term Loan omission is uncovered during Supplementary Audit.',
      standardReference: 'Companies Act, 2013 Sec. 143(5)–(6) & SA 705',
      suggestedAnswer:
        'The C&AG appoints the statutory auditor (Sec. 139(5)) and issues directions under Sec. 143(5) on internal control and system checks. Within 60 days of receiving the statutory audit report (Sec. 143(6)), the C&AG conducts a Supplementary Audit and issues comments upon/supplements the audit report—exposing the ₹120.00 Cr omitted loan for Board disclosure and Parliamentary laying alongside the audited accounts.',
    },
  ],
};
