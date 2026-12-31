import type { InterCaseDefinition } from './types';

export const CORE_SA610_CASE: InterCaseDefinition = {
  id: 'core-sa610',
  clientId: 'sa610',
  caseCode: 'INT-SA610-IAF',
  mode: 'inter',
  title: 'SA 610 — The Inside Job (Internal Audit Reliance)',
  subtitle:
    'Evaluating Internal Audit Objectivity & Work Quality Across Cycles, Re-Performing Testing & Sole Responsibility',
  auditType: 'Using the Work of Internal Auditors (SA 610)',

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
      title: 'Quick Concept Refresher — SA 610 (Using the Work of Internal Auditors)',
      penaltyPoints: 3,
      summary:
        'A CA Intermediate recap on evaluating the internal audit function, testing its specific work across cycles, re-performing procedures, and preserving the external auditor’s sole responsibility under SA 610.',
      keyPoints: [
        'Three Mandatory Evaluation Pillars (SA 610): Before using internal audit work, evaluate (1) Objectivity (organizational status—reporting to TCWG / Audit Committee vs. management/CFO who approve appraisals and scope); (2) Competence (qualifications, training, experience); and (3) Systematic and disciplined approach (planning, documentation, quality control).',
        'Area-by-Area Work Evaluation (SA 610): Even when an internal audit team is competent, work quality can vary between cycles! The external auditor MUST read IA reports and perform audit procedures (including re-performance of some work) on specific areas before relying on them.',
        'When Reliance Fails: If objectivity is impaired or IA missed material exceptions in a tested area, the external auditor must reduce or eliminate planned reliance in that area and perform expanded independent substantive procedures.',
        'Sole Responsibility & Documentation (SA 610): Using the work of internal auditors NEVER reduces the external auditor’s sole responsibility for the audit opinion. Document objectivity conclusions, evaluation of IA work, and the exact procedures re-performed.',
      ],
      references: [
        'SA 610 — Using the Work of Internal Auditors (Evaluating Objectivity, Work & Documentation)',
        'SA 240 — The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements',
        'SA 320 — Materiality in Planning and Performing an Audit',
        'SA 500 — Audit Evidence (Independent Voucher & Delivery Verification)',
        'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate routine cotton-moisture logs and CSR notes from the Internal Audit Charter (EX-01), IA Sample Papers (EX-02), Independent Vouchers & Delivery Records (EX-03), and CFO email (EX-04).',
        level2:
          'Do not take "Checked & OK" in EX-02 at face value—check BOTH cycles (Cash Disbursements and Fixed Asset Capex) inside EX-03.',
        level3:
          'Flag EX-01, EX-02, EX-03, and EX-04. Leave EX-05 (CSR Scholarship Note) and EX-06 (Shift & Moisture Log) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Materiality (5% of ₹1,000.00 Lakh Draft PBT in EX-01), then review Section 2 of EX-01 for Mr. Sharma’s appraisal and reporting line.',
        level2:
          'Notice that while Mr. Sharma’s team holds strong qualifications, his annual appraisal, bonus, and Cash-cycle scope rest with CFO Ananya Rao rather than the Audit Committee.',
        level3:
          'Overall Materiality = 5% × ₹1,000.00 Lakh = ₹50.00 Lakh. Rate Objectivity as compromised / Low where CFO controls scope and appraisal.',
      },
      testing: {
        level1:
          'Check every sampled Cash voucher (CPV-4102..4180) and every Fixed Asset item (FA-201..204) in EX-02 against EX-03’s delivery records and invoices.',
        level2:
          'Notice how CPV-4144 (₹50.00 Lakh) lacks PO, gate pass, and GRN despite Mr. Sharma’s "OK", while FA-201..204 (₹180.00 Lakh) tie 100% to OEM invoices and floor tags.',
        level3:
          'Unsupported Cash Voucher (CPV-4144) = ₹92.00 Lakh − ₹42.00 Lakh = ₹50.00 Lakh; Verified Fixed Asset Sample (FA-201..204) = ₹180.00 Lakh.',
      },
      confrontation: {
        level1:
          'Can CFO Ananya Rao make the external auditor accept IA’s cash sample to cut audit hours, shifting responsibility onto Mr. Sharma?',
        level2:
          'Under SA 610, the external auditor retains SOLE responsibility for the audit opinion and must withdraw reliance on Cash, expand independent testing, and investigate CPV-4144.',
        level3:
          'Reject blind reliance on Cash (re-perform expanded testing on CPV-4144 / ₹50.00 Lakh = OM), distinguish sound Capex re-performance, and cite SA 705 if unadjusted.',
      },
      'written-report': {
        level1:
          'Organise your SA 610 Reliance Conclusion into: (1) Charter Evaluation (Objectivity/Competence/Discipline), (2) Cycle-by-Cycle Work Testing (Cash vs. Capex), and (3) External Audit Procedures & Sole Responsibility.',
        level2:
          'Explain why Cash reliance is rejected (CFO reporting line + CPV-4144 ₹50.00 Lakh missing GRN/delivery) while Fixed Asset testing (₹180.00 Lakh) proved accurate upon re-performance.',
        level3:
          'Quote ₹50.00 Lakh OM, CPV-4144 (₹50.00 Lakh unsupported out of ₹92.00 Lakh cash sample), FA-201..204 (₹180.00 Lakh verified), expanded cash sample, SA 610 documentation, and SA 705.',
      },
    },
  },

  briefing: {
    clientName: 'Kaveri Spinning & Weaves Ltd.',
    entityProfile:
      'Fictional Cotton Spinning & Textile Mill · ₹150.00 Crore Revenue · ₹10.00 Crore (₹1,000 Lakh) Draft PBT · Coimbatore',
    roleTitle: 'Audit Senior — External Audit & Internal Audit Evaluation Desk (SA 610)',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 610 — Using the Work of Internal Auditors',
      'SA 240 — Auditor’s Responsibilities Relating to Fraud',
      'SA 320 — Materiality in Planning and Performing an Audit',
      'SA 500 — Audit Evidence',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
    ],
    background: [
      'Kaveri Spinning & Weaves Ltd. maintains an in-house 3-member Internal Audit Department led by Head of Internal Audit R. Sharma. During FY 2025–26, Internal Audit completed sample testing across two major areas: Cash & Vendor Disbursements (₹92.00 Lakh sample) and Mill Capex / Fixed Asset Additions (₹180.00 Lakh sample).',
      'CFO Ananya Rao has written to your engagement partner asking the external audit team to place full reliance on Mr. Sharma’s signed working papers so substantive vouching can be skipped during busy season.',
      'Your audit binder contains the Internal Audit Charter (EX-01), Internal Audit’s Signed Sample Papers (EX-02), Independent Vouchers & Factory Delivery Records (EX-03), CFO Correspondence (EX-04), plus two operational mill logs.',
      'Evaluate the governance charter and sample testing across both audit cycles, decide where reliance is appropriate or impaired under SA 610, re-perform independent procedures where required, and write a clear SA 610 Reliance Conclusion Memorandum.',
    ],
    objectives: [
      'Separate governance charters, IA sample schedules, and independent delivery logs from routine mill administration files.',
      'Evaluate Objectivity, Competence, and Systematic Discipline in the Internal Audit Charter (EX-01).',
      'Cross-verify both cycles in Internal Audit’s sample papers (EX-02) against original vouchers, factory gate delivery logs, and stores GRNs (EX-03).',
      'Draft an SA 610 Reliance Conclusion safeguarding sole external auditor responsibility and addressing uncorroborated items.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue / Draft PBT',
        value: '₹150.00 / ₹10.00 Cr',
        sublabel: 'Draft PBT = ₹1,000.00 Lakh',
      },
      {
        label: 'Planning Materiality Rule',
        value: '5% of Draft PBT',
        sublabel: 'Engagement benchmark (SA 320)',
      },
      {
        label: 'IA Cash Sample (EX-02)',
        value: '₹92.00 Lakh',
        sublabel: '6 vouchers (CPV-4102 to CPV-4180)',
      },
      {
        label: 'IA Capex Sample (EX-02)',
        value: '₹180.00 Lakh',
        sublabel: '4 additions (FA-201 to FA-204)',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Iyer (Partner): "Never accept or reject Internal Audit work on reputation alone—inspect the reporting charter AND re-perform checks across every cycle before committing to reliance."',
  },

  exhibits: [
    {
      id: 'sa610-ex-01',
      code: 'EX-01',
      title: 'Internal Audit Charter, Staffing Profile & Planning Materiality Extract',
      category: 'Internal Audit Charter',
      date: '02 April 2026',
      kind: 'document',
      issuer: 'Kaveri Spinning & Weaves Ltd. & Engagement Planning Desk',
      referenceNo: 'KSW-IAC-2026-01',
      isKeyEvidence: true,
      evidenceRationale:
        'Sets Overall Materiality at 5% of ₹1,000.00 Lakh Draft PBT (= ₹50.00 Lakh) AND reveals two crucial charter facts: while the 3-member IA team is professionally qualified (Chartered/Cost Accountants), Mr. R. Sharma’s annual appraisal, bonus, and Cash-Disbursement audit scope are approved solely by CFO Ananya Rao rather than the Audit Committee—impairing objectivity under SA 610.',
      summary:
        'Board charter defining IA staffing, reporting lines, performance appraisal authority, audit coverage across cycles, and engagement materiality.',
      sections: [
        {
          heading: '1. Financial Overview & Planning Materiality [Engagement Benchmark]',
          paragraphs: [
            'FY 2025–26 Draft Revenue: ₹150.00 Cr | Draft Operating & Mill Costs: ₹140.00 Cr | Draft Profit Before Tax (PBT): ₹10.00 Cr (₹1,000.00 Lakh).',
            'Firm Planning Materiality Benchmarks (not statutory limits): Overall Materiality (OM) = 5% of Draft PBT; Performance Materiality = 75% of OM.',
          ],
        },
        {
          heading: '2. Internal Audit Charter — Reporting Lines, Appraisal & Team Profile',
          paragraphs: [
            '• Team Competence & Structure: The 3-member Internal Audit team comprises Head of IA R. Sharma (B.Com, 12 years textile audit experience), Senior Internal Auditor Meera Krishnan (CA Inter / Semi-Qualified, 6 years fixed-asset verification experience), and Junior Analyst S. Bala.',
            '• Organizational Status & Reporting Line: Under Clause 4.2 of the Charter, Head of IA R. Sharma reports administratively AND functionally on day-to-day treasury/disbursement reviews directly to CFO Ananya Rao, who approves Mr. Sharma’s annual appraisal, performance bonus, and discretionary cash-voucher exceptions (quarterly summary memos only are forwarded to the Audit Committee). By contrast, Capex physical verification uses a standardized OEM serial-number checklist filed jointly with Mill Engineering.',
          ],
        },
      ],
    },
    {
      id: 'sa610-ex-02',
      code: 'EX-02',
      title: 'Internal Audit Signed Sample Working Papers — Cash Disbursements & Fixed Assets',
      category: 'IA Sample Papers',
      date: '04 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Shows BOTH IA sample schedules marked 100% "Checked & OK": Cycle 1 Cash Disbursements (6 vouchers = ₹92.00 Lakh, including CPV-4144 ₹50.00 Lakh signed off by R. Sharma) and Cycle 2 Fixed Asset Capex (4 additions = ₹180.00 Lakh verified by Meera Krishnan). Requires cross-checking against EX-03 to see which cycle holds up.',
      summary:
        'Consolidated extract of Internal Audit’s FY 2025–26 substantive samples across Cash/Vendor Vouchers (₹92.00 Lakh) and Fixed Asset Additions (₹180.00 Lakh).',
      unitNote:
        'Amounts in ₹ Lakh. Cash Sample Total = ₹92.00 Lakh; Capex Sample Total = ₹180.00 Lakh.',
      columns: [
        { key: 'cycle', label: 'Audit Cycle', type: 'text', filterable: true },
        { key: 'voucherRef', label: 'Voucher / Asset Ref', type: 'text', filterable: true },
        { key: 'party', label: 'Payee / OEM Vendor', type: 'text', filterable: true },
        { key: 'amountLakh', label: 'Amount (₹ Lakh)', type: 'currency', align: 'right' },
        { key: 'iaSignOff', label: 'IA Working Paper Status', type: 'text' },
      ],
      rows: [
        {
          cycle: 'Cash Disbursements',
          voucherRef: 'CPV-4102',
          party: 'Tamil Nadu Power Generation Corp.',
          amountLakh: 4.2,
          iaSignOff: 'Checked & OK (R. Sharma) · Utility Bill Noted',
        },
        {
          cycle: 'Cash Disbursements',
          voucherRef: 'CPV-4119',
          party: 'Coimbatore Cotton Logistics',
          amountLakh: 6.85,
          iaSignOff: 'Checked & OK (R. Sharma) · Freight Bill Noted',
        },
        {
          cycle: 'Cash Disbursements',
          voucherRef: 'CPV-4144',
          party: 'Apex Mill Spares & Consulting',
          amountLakh: 50.0,
          iaSignOff: 'Checked & OK (R. Sharma) · CFO Verbal Clearance',
        },
        {
          cycle: 'Cash Disbursements',
          voucherRef: 'CPV-4160',
          party: 'Employees Provident Fund Org.',
          amountLakh: 8.1,
          iaSignOff: 'Checked & OK (R. Sharma) · Statutory Challan',
        },
        {
          cycle: 'Cash Disbursements',
          voucherRef: 'CPV-4172',
          party: 'Tiruppur Yarn Dyes Ltd.',
          amountLakh: 12.85,
          iaSignOff: 'Checked & OK (R. Sharma) · Dye Lot Invoice',
        },
        {
          cycle: 'Cash Disbursements',
          voucherRef: 'CPV-4180',
          party: 'Kovai Packaging Industries',
          amountLakh: 10.0,
          iaSignOff: 'Checked & OK (R. Sharma) · Carton Invoice',
        },
        {
          cycle: 'Fixed Asset Capex',
          voucherRef: 'FA-201',
          party: 'Lakshmi Machine Works Ltd.',
          amountLakh: 85.0,
          iaSignOff: 'Checked & OK (Meera Krishnan) · Ring Frame #RF-11',
        },
        {
          cycle: 'Fixed Asset Capex',
          voucherRef: 'FA-202',
          party: 'Texmaco Spinning Systems',
          amountLakh: 45.0,
          iaSignOff: 'Checked & OK (Meera Krishnan) · Draw Frame #DF-08',
        },
        {
          cycle: 'Fixed Asset Capex',
          voucherRef: 'FA-203',
          party: 'Voltas Industrial Humidification',
          amountLakh: 30.0,
          iaSignOff: 'Checked & OK (Meera Krishnan) · Chiller Unit #CH-03',
        },
        {
          cycle: 'Fixed Asset Capex',
          voucherRef: 'FA-204',
          party: 'Sulzer Loom Engineering',
          amountLakh: 20.0,
          iaSignOff: 'Checked & OK (Meera Krishnan) · Auto-Splicer Kit',
        },
      ],
      footnote:
        'Schedule Reconciliation: Cash Sample (6 items) = 4.20 + 6.85 + 50.00 + 8.10 + 12.85 + 10.00 = ₹92.00 Lakh | Capex Sample (4 items) = 85.00 + 45.00 + 30.00 + 20.00 = ₹180.00 Lakh.',
    },
    {
      id: 'sa610-ex-03',
      code: 'EX-03',
      title: 'External Audit Re-Performance: Original Vouchers, Gate Delivery Logs & GRNs',
      category: 'Vouchers & Delivery Records',
      date: '07 April 2026',
      kind: 'document',
      issuer: 'External Audit Fieldwork & Coimbatore Mill Stores',
      referenceNo: 'WP-SA610-VER-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides the decisive cross-document proof: 5 of 6 cash vouchers (₹42.00 Lakh) tie to bills/GRNs, while CPV-4144 (₹50.00 Lakh) has ZERO PO, ZERO gate delivery record, ZERO GRN, sole CFO signature, and an inactive GSTIN—proving IA Cash work is UNSOUND. Simultaneously, all 4 Fixed Asset items (₹180.00 Lakh across FA-201..204) match OEM invoices, e-way delivery challans, and physical floor inspection—proving IA Capex work was SOUND.',
      summary:
        'Independent verification of original disbursement vouchers, mill security gate delivery registers, stores GRNs, and physical capex installation records.',
      sections: [
        {
          heading: '1. Cash & Vendor Vouchers vs. Factory Delivery Records (₹92.00 Lakh Sample)',
          paragraphs: [
            '• Cleanly Corroborated Vouchers (₹42.00 Lakh): CPV-4102 (₹4.20L utility bill & UTR), CPV-4119 (₹6.85L lorry receipt & weighbridge slip), CPV-4160 (₹8.10L EPFO TRRN), CPV-4172 (₹12.85L dye delivery challan & GRN-3112), and CPV-4180 (₹10.00L carton GRN-3189) matched third-party invoices, security gate stamps, and bank debits cleanly.',
            '• Exception on CPV-4144 (₹50.00 Lakh — Apex Mill Spares & Consulting): Voucher bears only CFO Ananya Rao’s handwritten approval ("Urgent advisory & spares retainer"). Security Gate Register shows ZERO inward lorry delivery; Central Stores has ZERO GRN; Purchase Department has ZERO Purchase Order; GST portal search shows the stated GSTIN was struck off in 2024; funds moved to a priority bearer/escrow transfer.',
          ],
        },
        {
          heading: '2. Fixed Asset Additions vs. OEM Delivery & Physical Inspection (₹180.00 Lakh Sample)',
          paragraphs: [
            '• Independent external audit re-performance verified all four capital additions checked by Senior IA Meera Krishnan: FA-201 (₹85.00L Lakshmi Machine Works), FA-202 (₹45.00L Texmaco), FA-203 (₹30.00L Voltas), and FA-204 (₹20.00L Sulzer) totaling ₹180.00 Lakh.',
            '• Every machine’s OEM invoice, customs/GST e-way gate delivery challan, engineering commissioning certificate, and engraved plant floor serial tag matched Internal Audit’s schedule identically with zero exceptions (₹0.00 error).',
          ],
        },
      ],
    },
    {
      id: 'sa610-ex-04',
      code: 'EX-04',
      title: 'CFO Ananya Rao Email — Request for Blanket Reliance & CPV-4144 Waiver',
      category: 'Management Correspondence',
      date: '08 April 2026',
      kind: 'email',
      summary:
        'CFO Ananya Rao urges the external auditors to rely completely on IA’s cash and capex working papers without performing independent vouching.',
      isKeyEvidence: true,
      evidenceRationale:
        'Confirms direct executive pressure from CFO Ananya Rao—the very executive who approved CPV-4144 and controls Mr. Sharma’s appraisal—to waive external cash testing under SA 610.',
      subject: 'Audit Timetable: Rely on Mr. Sharma’s Signed IA Schedules',
      thread: [
        {
          id: 'sa610-em-01',
          from: 'Ananya Rao, CFO <ananya.rao@kaverispinning.in>',
          to: 'Audit Senior, Deshmukh & Associates',
          cc: 'R. Sharma (Head of Internal Audit)',
          timestamp: '08 April 2026, 15:20 IST',
          body: [
            'Dear Audit Team,',
            'To keep statutory audit hours on budget, please rely directly on Mr. Sharma’s signed schedules for both Cash Disbursements (₹92.00 Lakh) and Fixed Asset Additions (₹180.00 Lakh) rather than re-testing vouchers.',
            'In particular, I already explained CPV-4144 (₹50.00 Lakh) to Mr. Sharma as a confidential spares consultancy retainer—having IA sign off removes any need for your team to pursue gate delivery records or third-party vendor checks.',
            'Best regards, Ananya Rao, CFO',
          ],
        },
      ],
    },
    {
      id: 'sa610-ex-05',
      code: 'EX-05',
      title: 'Mill CSR Tree-Plantation & Worker Children Scholarship Note (FY 2025–26)',
      category: 'Routine CSR Schedule',
      date: '25 March 2026',
      kind: 'document',
      issuer: 'Mill Welfare Committee — Coimbatore',
      referenceNo: 'KSW-CSR-2026-03',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine CSR welfare note (₹1.45 Lakh sapling planting and school scholarships) audited under separate CSR disclosures and unrelated to SA 610 cash/capex reliance.',
      summary:
        'Summary of annual sapling plantation drive and mill worker education stipends.',
      sections: [
        {
          heading: 'Annual Welfare Activity',
          paragraphs: [
            'Company disbursed ₹1.45 Lakh towards 400 avenue saplings around the Coimbatore spinning complex and merit scholarships for 18 weaver-family students.',
          ],
        },
      ],
    },
    {
      id: 'sa610-ex-06',
      code: 'EX-06',
      title: 'Spinning Floor Shift Roster & Cotton Bale Moisture Test Register',
      category: 'Operational Production Log',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine operational quality log showing yarn moisture percentages across spinning shifts; has no financial reporting or SA 610 internal audit reliance relevance.',
      summary:
        'Quality lab readings for incoming raw-cotton moisture content across Q4 shifts.',
      unitNote: 'Readings recorded in % Moisture Content against 8.5% mill standard.',
      columns: [
        { key: 'lot', label: 'Cotton Lot', type: 'text', filterable: true },
        { key: 'shift', label: 'Mill Shift', type: 'text' },
        { key: 'moisture', label: 'Moisture (%)', type: 'percent', align: 'right' },
        { key: 'qaNote', label: 'QA Status', type: 'text' },
      ],
      rows: [
        { lot: 'LOT-812', shift: 'Morning Shift A', moisture: 7.9, qaNote: 'Within tolerance (< 8.5%)' },
        { lot: 'LOT-819', shift: 'Afternoon Shift B', moisture: 8.2, qaNote: 'Cleared for blow-room feed' },
      ],
      footnote: 'Routine production QA record; outside SA 610 audit scope.',
    },
  ],

  calculations: [
    {
      id: 'sa610-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Materiality (5% of Draft PBT, ₹ Lakh)',
      prompt:
        'Using Draft Profit Before Tax and the firm benchmark in EX-01, calculate Overall Materiality for Kaveri Spinning & Weaves Ltd.’s FY 2025–26 audit.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 50.00).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 50,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['sa610-ex-01'],
      solutionSteps:
        'Draft PBT (EX-01) = ₹10.00 Crore = ₹1,000.00 Lakh. Applying the engagement benchmark of 5% × ₹1,000.00 Lakh = ₹50.00 Lakh Overall Materiality.',
      hints: {
        level1: 'Check EX-01 Section 1 for Draft PBT in ₹ Lakh and the firm percentage.',
        level2: 'Overall Materiality = 5% × ₹1,000.00 Lakh.',
        level3: '0.05 × 1000 = ₹50.00 Lakh.',
      },
    },
    {
      id: 'sa610-calc-02',
      stage: 'testing',
      title: 'Unsupported Cash Disbursement Identified Across EX-02 & EX-03 (₹ Lakh)',
      prompt:
        'Subtract the cleanly corroborated cash vouchers in EX-03 from IA’s ₹92.00 Lakh Cash Disbursement sample in EX-02 to quantify the unsupported cash payout.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 50.00).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 50,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['sa610-ex-02', 'sa610-ex-03'],
      solutionSteps:
        'Cash Sample Total in EX-02 = ₹92.00 Lakh. Clean vouchers in EX-03 = ₹4.20 + ₹6.85 + ₹8.10 + ₹12.85 + ₹10.00 = ₹42.00 Lakh. Unsupported payout CPV-4144 = ₹92.00 − ₹42.00 = ₹50.00 Lakh (equal to 1.00× Overall Materiality!).',
      hints: {
        level1: 'Sum the five corroborated CPV vouchers in EX-03 Section 1 and compare against EX-02’s ₹92.00 Lakh cash total.',
        level2: 'Unsupported Payout = ₹92.00 Lakh − ₹42.00 Lakh (clean vouchers).',
        level3: 'CPV-4144 = ₹50.00 Lakh.',
      },
    },
    {
      id: 'sa610-calc-03',
      stage: 'testing',
      title: 'Corroborated Fixed Asset Capex Sample Verified Cleanly (FA-201 to FA-204, ₹ Lakh)',
      prompt:
        'From EX-02 and EX-03, calculate the total value of Internal Audit’s Fixed Asset additions (FA-201 to FA-204) verified clean against OEM invoices, delivery challans, and physical tags.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 180.00).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 180,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['sa610-ex-02', 'sa610-ex-03'],
      solutionSteps:
        'Verified Capex Sample across EX-02 & EX-03: FA-201 (₹85.00L) + FA-202 (₹45.00L) + FA-203 (₹30.00L) + FA-204 (₹20.00L) = ₹180.00 Lakh with ₹0.00 error.',
      hints: {
        level1: 'Sum the four Fixed Asset Capex items (FA-201 to FA-204) confirmed in EX-03 Section 2.',
        level2: '85.00 + 45.00 + 30.00 + 20.00.',
        level3: 'Total verified Capex sample = ₹180.00 Lakh.',
      },
    },
  ],

  decisions: [
    {
      id: 'sa610-dec-01',
      stage: 'risk-materiality',
      title: 'Evaluating the Internal Audit Charter Under SA 610',
      context:
        'Review Clause 4.2 and team credentials in EX-01 alongside CFO Ananya Rao’s correspondence in EX-04.',
      prompt:
        'How should the external auditor assess the Internal Audit function’s Objectivity and Competence before planning reliance?',
      options: [
        {
          id: 'opt-a',
          text: 'Competence adequate; Objectivity impaired for Cash — CFO Ananya Rao controls IA head R. Sharma’s appraisal, bonus & exceptions (not AC).',
        },
        {
          id: 'opt-b',
          text: 'Rate both Objectivity and Competence as high solely because Mr. Sharma holds 12 years of textile industry experience and forwards a quarterly summary memo to the Audit Committee.',
        },
        {
          id: 'opt-c',
          text: 'Reject Internal Audit’s technical competence altogether solely because Senior Internal Auditor Meera Krishnan is CA Inter semi-qualified rather than a Fellow Chartered Accountant.',
        },
        {
          id: 'opt-d',
          text: 'Accept CFO Ananya Rao’s functional oversight as ideal under SA 610 because Finance heads understand cash voucher urgency better than independent Audit Committee directors.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa610-ex-01', 'sa610-ex-04'],
      weight: 1,
      standardReference: 'SA 610 (Evaluating Objectivity & Competence of Internal Audit)',
      debriefExplanation:
        'Under SA 610, technical competence (12 yrs textile experience, qualified team) cannot cure an objectivity impairment: when the Head of IA’s appraisal, bonus, and cash-scope exceptions depend on the CFO (EX-01 Clause 4.2), organizational status is compromised—requiring heightened skepticism and independent verification wherever CFO authority applies.',
      hints: {
        level1: 'Check EX-01 Section 2 carefully: who decides Mr. Sharma’s annual appraisal and bonus?',
        level2: 'Separate Technical Competence from Organizational Objectivity under SA 610.',
        level3: 'Select Option A recognizing adequate team competence but impaired Objectivity due to CFO reporting/appraisal.',
      },
    },
    {
      id: 'sa610-dec-02',
      stage: 'testing',
      title: 'Evaluating IA Sample Work Across Cash vs. Fixed Assets (EX-02 + EX-03)',
      context:
        'Every item in EX-02 was signed off as "Checked & OK". You have now cross-checked all 10 sampled items against original vouchers, delivery challans, and physical checks in EX-03.',
      prompt:
        'Which conclusion accurately evaluates Internal Audit’s work quality across the two audited cycles?',
      options: [
        {
          id: 'opt-a',
          text: 'Cash IA UNSOUND (CPV-4144 ₹50L lacked PO/GRN/GSTIN → zero reliance, expand); Capex IA SOUND (FA-201..204, ₹180L, OEM-verified).',
        },
        {
          id: 'opt-b',
          text: 'IA work is equally sound across both cycles because 9 out of 10 sampled vouchers (90%) matched records cleanly and CPV-4144 had verbal CFO explanation.',
        },
        {
          id: 'opt-c',
          text: 'Reject Fixed Asset Capex (₹180.00L) as fabricated while relying completely on Cash Disbursements (₹92.00L) because five utility and logistics cash bills cleared bank statements cleanly.',
        },
        {
          id: 'opt-d',
          text: 'Conclude both cycles must be discarded completely with zero reading of Capex working papers once any single exception appears in Cash Disbursements, omitting CPV-4144 investigation.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa610-ex-02', 'sa610-ex-03'],
      weight: 1.5,
      standardReference: 'SA 610 (Evaluating Specific Work of Internal Auditors & Re-Performance)',
      debriefExplanation:
        'SA 610 requires evaluating specific work area-by-area. Cross-checking EX-02 against EX-03 proves IA’s Cash Disbursements testing failed (missing a material ₹50.00 Lakh undelivered voucher approved solely by the CFO), whereas IA’s Fixed Asset verification (₹180.00 Lakh) followed objective OEM/serial protocols verified cleanly on re-performance.',
      hints: {
        level1: 'Compare Part 1 (Cash) and Part 2 (Capex) of EX-03 against EX-02.',
        level2: 'Did both cycles fail verification, or did one cycle verify 100% cleanly while Cash hid a ₹50.00 Lakh exception?',
        level3: 'Withdraw reliance on Cash (investigate CPV-4144 & expand testing) while recognizing Capex work was corroborated sound upon re-performance.',
      },
    },
    {
      id: 'sa610-dec-03',
      stage: 'confrontation',
      title: 'Addressing CFO Ananya Rao’s Demand to Skip Independent Cash Vouching',
      context:
        'In EX-04, CFO Ananya Rao insists you rely on Mr. Sharma’s signed schedules to cut external audit hours and stop chasing gate delivery records on CPV-4144.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Kaveri Spinning & Weaves Ltd.',
          statement:
            'Mr. Sharma already ticked CPV-4144 and the rest of the ₹92 Lakh cash sample as Checked & OK. Relying on Internal Audit saves fees—drop the independent delivery checks!',
        },
      ],
      prompt: 'How must the external auditor respond under SA 610?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse CFO: SA 610 gives external auditor SOLE responsibility (never reduced by IA). Withdraw Cash reliance, expand testing, probe CPV-4144.',
        },
        {
          id: 'opt-b',
          text: 'Accept Mr. Sharma’s signed cash checklist and include a sentence in the Independent Auditor’s Report shifting responsibility for cash testing onto Internal Audit under SA 610.',
        },
        {
          id: 'opt-c',
          text: 'Wait until next year’s Audit Committee meeting before investigating CPV-4144 since ₹50.00 Lakh equals exactly 1× Overall Materiality and does not exceed Performance Materiality twice.',
        },
        {
          id: 'opt-d',
          text: 'Substitute a written indemnity from CFO Ananya Rao accepting liability for CPV-4144 instead of performing external audit cash procedures.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa610-ex-03', 'sa610-ex-04'],
      weight: 1.5,
      standardReference: 'SA 610 (Sole Responsibility & Expanded Testing)',
      debriefExplanation:
        'Under SA 610, the external auditor bears sole responsibility for the audit opinion expressed—and NEVER shares or delegates that responsibility by referencing IA in the auditor’s report. Because Cash objectivity failed and CPV-4144 (₹50.00 Lakh = 100% of OM) lacks delivery/vendor support, independent expanded testing is mandatory.',
      hints: {
        level1: 'Can an external auditor reference Internal Audit in the audit report to share responsibility for Cash?',
        level2: 'Recall SA 610’s core rule on sole responsibility + what happens when an exception equals Overall Materiality (₹50.00 Lakh).',
        level3: 'Refuse blanket reliance, affirm sole external auditor responsibility, and perform expanded independent cash testing.',
      },
    },
    {
      id: 'sa610-dec-04',
      stage: 'confrontation',
      title: 'Documentation, Governance Escalation & Reporting Consequence for CPV-4144',
      context:
        'Your independent vouching confirmed CPV-4144 (₹50.00 Lakh, equal to Overall Materiality) has zero delivery proof, inactive GSTIN, and sole CFO approval.',
      dialogue: [
        {
          speaker: 'Engagement Partner Meera Iyer',
          role: 'Engagement Partner, Deshmukh & Associates',
          statement:
            'Now tighten the final SA 610 Reliance Memo and reporting plan—what goes into our audit working papers and what happens if management won’t resolve CPV-4144?',
        },
      ],
      prompt: 'Which documentation and escalation step satisfies SA 610, SA 240, and SA 705?',
      options: [
        {
          id: 'opt-a',
          text: 'Document objectivity, cycle-wise IA checks & expanded cash work; escalate CPV-4144 (₹50L) & override to AC; modify u/s SA 705 if unresolved.',
        },
        {
          id: 'opt-b',
          text: 'Record solely a verbal note in the partner file praising Capex checklists and omit CPV-4144 from Audit Committee discussions once CFO Rao agrees to retain Mr. Sharma.',
        },
        {
          id: 'opt-c',
          text: 'State explicitly inside the Key Audit Matters section that the external auditor relied upon Head of IA R. Sharma’s Cash testing without independent verification.',
        },
        {
          id: 'opt-d',
          text: 'Issue an Unmodified Opinion with an Emphasis of Matter pointing to CPV-4144 consultancy retainers because fixed asset additions (₹180.00 Lakh) passed physical inspection.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa610-ex-01', 'sa610-ex-03', 'sa610-ex-04'],
      weight: 1,
      standardReference: 'SA 610, SA 240 & SA 705 (Documentation & Reporting)',
      debriefExplanation:
        'SA 610 requires formal documentation of objectivity/competence/discipline conclusions, specific IA work evaluated, and audit procedures performed by the external auditor. Because CPV-4144 (₹50.00 Lakh = Overall Materiality) indicates potential fraud / CFO override (SA 240), escalate directly to TCWG (Audit Committee) and modify under SA 705 if unresolved.',
      hints: {
        level1: 'Should CPV-4144 and CFO appraisal conflict be escalated to the Audit Committee or left only with CFO Rao?',
        level2: 'What SA 610 working-paper items must be documented, and what happens under SA 705 if ₹50.00 Lakh (= OM) remains unresolved?',
        level3: 'Document SA 610 cycle-wise conclusions & re-performance, escalate to TCWG, and apply SA 705 if CPV-4144 remains unadjusted.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Cross-verify sampled items across both Internal Audit cycles (EX-02) against independent vouchers, factory gate logs, and OEM records (EX-03), then document structured SA 610 findings.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 'sa610-smp-01',
        referenceCode: 'CPV-4144',
        area: 'Cash Disbursements',
        description: 'Apex Mill Spares & Consulting — Voucher, Gate Delivery & GST Check',
        recordedAmountLabel: '₹50.00 Lakh',
        vouchingResult:
          'EXCEPTION: Tickmarked "OK (R. Sharma)" on CFO verbal assurance, but EX-03 proves ZERO PO, ZERO gate-in delivery, ZERO GRN, sole CFO signature, and inactive/struck-off GSTIN.',
        linkedExhibitId: 'sa610-ex-03',
        hasException: true,
      },
      {
        id: 'sa610-smp-02',
        referenceCode: 'CPV-4172',
        area: 'Cash Disbursements',
        description: 'Tiruppur Yarn Dyes Ltd. — Dye Lot Invoice & GRN-3112 Check',
        recordedAmountLabel: '₹12.85 Lakh',
        vouchingResult:
          'CLEAN: EX-03 confirms valid third-party invoice, security gate stamp, GRN-3112, and matched bank debit (part of ₹42.00 Lakh valid cash items).',
        linkedExhibitId: 'sa610-ex-03',
        hasException: false,
      },
      {
        id: 'sa610-smp-03',
        referenceCode: 'FA-201',
        area: 'Fixed Asset Capex',
        description: 'Lakshmi Machine Works Ring Frame #RF-11 — OEM & Floor Inspection',
        recordedAmountLabel: '₹85.00 Lakh',
        vouchingResult:
          'CLEAN (IA WORK SOUND): EX-03 confirms original OEM invoice, e-way gate delivery challan, commissioning certificate, and engraved plant floor tag matching Meera Krishnan’s schedule.',
        linkedExhibitId: 'sa610-ex-03',
        hasException: false,
      },
      {
        id: 'sa610-smp-04',
        referenceCode: 'FA-202..204',
        area: 'Fixed Asset Capex',
        description: 'Texmaco, Voltas & Sulzer Additions — Delivery & Re-Performance Check',
        recordedAmountLabel: '₹95.00 Lakh',
        vouchingResult:
          'CLEAN (IA WORK SOUND): All remaining capex additions (total ₹180.00 Lakh with FA-201) matched OEM documents and physical tags cleanly with ₹0.00 exception.',
        linkedExhibitId: 'sa610-ex-03',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'sa610-fnd-01',
        title: 'Finding 1 — Charter Objectivity & Cycle-Wise Work Split (Cash vs. Capex)',
        prompt:
          'Document what EX-01, EX-02, and EX-03 establish separately for Cash Disbursements vs. Fixed Asset Capex.',
        conditionPlaceholder: 'Contrast CFO appraisal/CPV-4144 ₹50.00L failure vs. ₹180.00L Capex verification...',
        criteriaPlaceholder: 'Cite SA 610 objectivity & cycle-specific evaluation of IA work...',
        effectPlaceholder: 'State zero reliance on Cash vs. verified Capex re-performance conclusion...',
        modelCondition:
          'EX-01 places R. Sharma’s appraisal/bonus under CFO Rao; EX-02 ticks CPV-4144 (₹50.00L) "OK", yet EX-03 proves zero PO/gate pass/GRN & inactive GSTIN. Meanwhile, IA’s Capex work (₹180.00L) passed OEM delivery & physical inspection with ₹0.00 error.',
        modelCriteria:
          'SA 610 requires assessing both organizational objectivity and specific IA work quality by area—never trusting "OK" ticks without independent re-performance.',
        modelEffect:
          'Withdraw reliance entirely from Cash Disbursements and re-perform expanded independent testing; document that Capex work was corroborated cleanly on re-performance.',
      },
      {
        id: 'sa610-fnd-02',
        title: 'Finding 2 — Material Misstatement Exposure, TCWG Escalation & Sole Responsibility',
        prompt:
          'Quantify CPV-4144 against Overall Materiality and state reporting & governance consequences.',
        conditionPlaceholder: 'Compare CPV-4144 (₹50.00L) against OM (₹50.00L) and CFO pressure (EX-04)...',
        criteriaPlaceholder: 'Cite SA 610 sole responsibility, SA 240 override risk & SA 705...',
        effectPlaceholder: 'State Audit Committee escalation & SA 705 opinion impact if unresolved...',
        modelCondition:
          'CPV-4144 totals ₹50.00 Lakh (= 1.00× Overall Materiality of ₹50.00 Lakh) with sole CFO signature while CFO Rao pressures the team to skip independent checks (EX-04).',
        modelCriteria:
          'SA 610 establishes sole external auditor responsibility (never shared with IA); SA 240 requires escalating suspected fraud/management override directly to TCWG.',
        modelEffect:
          'Escalate CPV-4144 and IA reporting-line impairment to the Audit Committee; expand cash testing and modify opinion under SA 705 if ₹50.00 Lakh remains unadjusted.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'sa610-wq-01',
      title: 'SA 610 Internal Audit Reliance Conclusion Memorandum',
      prompt:
        'Prepare an SA 610 Reliance Conclusion Memorandum for Kaveri Spinning & Weaves Ltd. (FY 2025–26): (1) evaluate the Internal Audit function’s objectivity, competence, and reporting line under EX-01; (2) contrast the reliability of IA’s work across BOTH audited cycles using EX-02 and EX-03 (Cash Disbursements ₹92.00 Lakh vs. Fixed Asset Capex ₹180.00 Lakh); and (3) state your exact reliance decision, expanded external audit procedures, sole responsibility stance against CFO Rao’s email (EX-04), and SA 705 / TCWG implications.',
      guidanceNote:
        'Quote exact numbers: ₹50.00 Lakh OM, ₹92.00 Lakh cash sample (₹42.00L clean vs. CPV-4144 ₹50.00L unsupported), ₹180.00 Lakh verified Capex, CFO appraisal conflict, expanded testing, sole responsibility, TCWG escalation, and SA 705.',
      recommendedWords: '210–310 words',
      minWordCount: 147,
      modelAnswer: [
        'SA 610 RELIANCE CONCLUSION MEMORANDUM — KAVERI SPINNING & WEAVES LTD. (FY 2025–26)',
        'Planning Materiality: ₹50.00 Lakh (5% of ₹1,000.00 Lakh Draft PBT)',
        '1. Evaluation of Internal Audit Function (EX-01 Charter):',
        'While the 3-member IA team possesses adequate technical competence, organizational objectivity is severely impaired for treasury/cash areas because Head of IA R. Sharma’s appraisal, bonus, and scope exceptions sit with CFO Ananya Rao rather than the Audit Committee (TCWG).',
        '2. Cycle-by-Cycle Evaluation of IA Work (EX-02 + EX-03):',
        '• Cash Disbursements (₹92.00 Lakh Sample — UNSOUND / ZERO RELIANCE): Although Mr. Sharma ticked all 6 vouchers "OK", external verification (EX-03) proved only ₹42.00 Lakh valid and uncovered CPV-4144 (₹50.00 Lakh = 1.00× OM) to Apex Mill Spares lacking PO, gate delivery record, GRN, and active GSTIN—signed solely by CFO Rao.',
        '• Fixed Asset Capex (₹180.00 Lakh Sample — SOUND UPON RE-PERFORMANCE): External re-performance across FA-201 to FA-204 confirmed OEM invoices, gate delivery challans, and physical floor serial tags matching Meera Krishnan’s working papers with ₹0.00 error.',
        '3. Reliance Decision, Sole Responsibility & Escalation (SA 610 / SA 705):',
        'Reject CFO Rao’s demand (EX-04): under SA 610, the external auditor holds sole responsibility for the audit opinion and never delegates it to IA. Withdraw all reliance on IA Cash testing, perform expanded independent cash vouching, document cycle conclusions in working papers, escalate CPV-4144 and the IA reporting-line flaw to the Audit Committee, and modify under SA 705 if the ₹50.00 Lakh misstatement remains unresolved.',
      ],
      keyTerms: [
        { term: 'SA 610', rubricPointId: 'sa610-r4', minOccurrences: 1 },
        { term: 'objectivity', aliases: ['CFO', 'appraisal', 'Audit Committee'], rubricPointId: 'sa610-r1', minOccurrences: 1 },
        { term: 'CPV-4144', aliases: ['50.00', '92.00', '42.00'], rubricPointId: 'sa610-r2', minOccurrences: 1 },
        { term: '180.00', aliases: ['Capex', 'Fixed Asset', 'FA-201'], rubricPointId: 'sa610-r2', minOccurrences: 1 },
        { term: 'sole responsibility', aliases: ['re-perform', 'expanded'], rubricPointId: 'sa610-r3', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['TCWG', 'modify'], rubricPointId: 'sa610-r4', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'sa610-r1',
          criterion: 'Charter Evaluation (Objectivity vs. Competence)',
          detail:
            'Distinguishes adequate team competence from impaired objectivity caused by CFO Rao controlling R. Sharma’s appraisal, bonus, and cash-scope sign-off.',
          maxPoints: 6,
        },
        {
          id: 'sa610-r2',
          criterion: 'Cycle-by-Cycle Findings (Cash Unsound vs. Capex Sound)',
          detail:
            'Links EX-02 and EX-03 to expose CPV-4144 (₹50.00L out of ₹92.00L cash sample missing PO/GRN/active GSTIN) while confirming FA-201..204 (₹180.00L Capex) verified clean.',
          maxPoints: 7,
        },
        {
          id: 'sa610-r3',
          criterion: 'Reliance Withdrawal, Expanded Testing & Sole Responsibility',
          detail:
            'Rejects CFO Rao’s reliance pressure, withdraws Cash reliance, expands independent testing, documents IA evaluation, and affirms sole external auditor responsibility.',
          maxPoints: 6,
        },
        {
          id: 'sa610-r4',
          criterion: 'Governance Escalation & SA 705 Reporting Consequence',
          detail:
            'Escalates CPV-4144 (₹50.00L = 1.00× OM) & Charter independence gap to Audit Committee (TCWG) and requires SA 705 modification if unadjusted.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Structure into: (1) Charter Objectivity vs. Competence, (2) Cash (Unsound) vs. Capex (Sound), and (3) Reliance Decision, Sole Responsibility & Reporting.',
        level2:
          'Ensure you cite BOTH cycles cleanly—do not ignore the ₹180.00 Lakh Capex sample verified clean in EX-03!',
        level3:
          'Quote ₹50.00L OM, CPV-4144 ₹50.00L (₹92.00L − ₹42.00L), ₹180.00L Capex clean, zero Cash reliance, expanded cash sample, TCWG escalation, and SA 705.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'sa610-iss-01',
      title: 'Cross-Exhibit Twist — IA Work Unsound in Cash (CPV-4144) Yet Sound in Capex (FA-201..204)',
      summary:
        'Cross-checking EX-02 ("Checked & OK" across both cycles) against EX-03 exposed CPV-4144 (₹50.00 Lakh fake/undelivered voucher approved solely by CFO) in Cash Disbursements while confirming IA’s Capex verification (₹180.00 Lakh across FA-201..204) was 100% accurate upon re-performance.',
      provingExhibitIds: ['sa610-ex-02', 'sa610-ex-03'],
      standardReference: 'SA 610 (Evaluating Specific IA Work Area-by-Area & Re-Performance)',
      detectionCalculationIds: ['sa610-calc-02', 'sa610-calc-03'],
      detectionDecisionIds: ['sa610-dec-02'],
      detectionRequiredExhibitIds: ['sa610-ex-02', 'sa610-ex-03'],
    },
    {
      id: 'sa610-iss-02',
      title: 'Impaired Organizational Objectivity Under CFO Reporting Line (EX-01)',
      summary:
        'Identified from EX-01 Clause 4.2 that despite 3 qualified IA staff, Head of IA R. Sharma’s appraisal, bonus, and cash-scope sign-off rest with CFO Ananya Rao rather than the Audit Committee—impairing objectivity.',
      provingExhibitIds: ['sa610-ex-01', 'sa610-ex-04'],
      standardReference: 'SA 610 (Objectivity & Competence Assessment)',
      detectionCalculationIds: ['sa610-calc-01'],
      detectionDecisionIds: ['sa610-dec-01'],
    },
    {
      id: 'sa610-iss-03',
      title: 'Preserving Sole External Auditor Responsibility, TCWG Escalation & SA 705',
      summary:
        'Rejected CFO Rao’s pressure to skip independent cash testing, affirmed sole external auditor responsibility under SA 610, escalated CPV-4144 (₹50.00 Lakh = 1× OM) to TCWG, and flagged SA 705 modification if unresolved.',
      provingExhibitIds: ['sa610-ex-03', 'sa610-ex-04'],
      standardReference: 'SA 610, SA 240 & SA 705',
      detectionDecisionIds: ['sa610-dec-03', 'sa610-dec-04'],
    },
  ],

  followUpQuestions: [
    {
      id: 'sa610-fu-01',
      question:
        'Why must the external auditor evaluate BOTH organizational objectivity (SA 610 Charter) AND specific IA work quality by audit area rather than relying on Internal Audit across the board?',
      standardReference: 'SA 610 (Evaluating Objectivity & Work by Area)',
      suggestedAnswer:
        'An IA department may look competent on paper yet suffer localized management pressure—here, CFO Rao controlled Mr. Sharma’s appraisal and verbally cleared CPV-4144 (₹50.00L), corrupting Cash Disbursements, while Fixed Asset verification (₹180.00L) followed strict OEM/floor tag procedures verified clean on re-performance. Area-by-area evaluation prevents blind over-reliance where override risk is highest.',
    },
    {
      id: 'sa610-fu-02',
      question:
        'Can an external auditor reduce responsibility for the statutory audit opinion by stating in the Independent Auditor’s Report that cash disbursements were tested by Internal Audit?',
      standardReference: 'SA 610 (Sole Responsibility of the External Auditor)',
      suggestedAnswer:
        'No. Under SA 610, the external auditor has sole responsibility for the audit opinion expressed, and that responsibility is NOT reduced by the external auditor’s use of the work of the internal audit function (nor should the external auditor refer to IA’s work in an unmodified audit report).',
    },
    {
      id: 'sa610-fu-03',
      question:
        'What working-paper documentation must the external auditor retain when using (or reducing reliance on) the work of Internal Auditors under SA 610?',
      standardReference: 'SA 610 (Documentation Requirements)',
      suggestedAnswer:
        'The external auditor must document: (1) conclusions on evaluating IA’s objectivity, competence, and systematic/disciplined approach; (2) the nature and extent of work used and the basis for that decision; and (3) the audit procedures (including re-performance) executed by the external auditor to evaluate the adequacy of IA’s work.',
    },
  ],
};
