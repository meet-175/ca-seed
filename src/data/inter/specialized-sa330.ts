import type { InterCaseDefinition } from './types';

export const SPECIALIZED_SA330_EXTENSION: InterCaseDefinition = {
  id: 'sa330-control-room',
  clientId: 'ca-final-sa330',
  caseCode: 'INT-SA330-EXT',
  mode: 'inter',
  title: 'Vindhya Precision Forgings Ltd. — SA 330 Test Execution & Dossier Conclusions',
  subtitle:
    'CA Inter Paper 5 · Ch. 3 Risk Assessment & Internal Control (SA 330) · Execution Test Data, Control Operating Reality & Overall Response Memo',
  auditType: 'SA 330 Execution & Strategy Desk (FY 2025–26)',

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
      title: 'SA 330 Field Execution Recap — Control Design vs. Operating Data & Substantive Depth',
      penaltyPoints: 3,
      summary:
        'Core CA Inter Paper 5 rules linking risk assessment (SA 315) and materiality (SA 320) to control testing vs. substantive execution under SA 330.',
      keyPoints: [
        'Nature, Timing & Extent Follow Risk (SA 330 ¶6 & ¶7): Significant risks with informal/defective controls receive Year-End Inspection or Reperformance and Larger samples, whereas clean Normal/low-exposure areas (e.g., AD password lockouts or ₹1.80 L small tools vs. ₹57.00 L materiality) stay lean.',
        'Controls Tested Clean on Paper vs. Substantive Reality (SA 330 ¶8 & ¶18): Automated or attribute control logs may pass 100% on paper inspection yet fail in operating reality due to management override or employee collusion—making mandatory substantive procedures under SA 330 ¶18 indispensable.',
        'Year-End Mandatory Cut-Off & Physical Inventory (SA 330 ¶22 & SA 501 ¶4): Where perpetual stock records have unexplained shortages or quarter-end dispatch surges occur under covenant pressure, interim testing + roll-forward cannot substitute for March 31 physical counts and cut-off testing.',
        'Management Override & RPTs Outside Normal Course (SA 550 & SA 240): Any direct promoter/MD override bypassing Audit Committee approvals is automatically a Significant Risk requiring independent MCA verification, arm’s-length benchmarking, and TCWG escalation.',
      ],
      references: [
        'SA 330 — The Auditor’s Responses to Assessed Risks (¶6, ¶7, ¶8, ¶10, ¶15, ¶18, ¶21, ¶22)',
        'SA 315 — Identifying and Assessing Risks of Material Misstatement & SA 320 — Materiality',
        'SA 500 — Audit Evidence, SA 501 — Physical Inventory & SA 505 — External Confirmations',
        'SA 550 — Related Parties, SA 240 — Fraud & SA 265 — Internal Control Deficiencies',
        'Ind AS 2 (Inventories), Ind AS 115 / AS 9 (Revenue Cut-Off), Ind AS 24 & Sec. 188',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate operational canteen/CSR and boiler calibration logs from the Engagement Trial Balance (EX-01), Sales/Purchase Cut-off Data (EX-02), Control Test Logs & Inventory Count (EX-03), RPT/Capex File (EX-04), and Payroll NEFT/Exit List (EX-05).',
        level2:
          'Compare the clean biometric export attribute test in EX-03 against contractor NEFT recipient accounts and HR exit dates in EX-05.',
        level3:
          'Flag EX-01 through EX-05. Leave EX-06 (Canteen & CSR Invoices) and EX-07 (ISO 9001 & Boiler Log) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Materiality using the 5% benchmark on Draft PBT (₹1,140.00 Lakhs) in EX-01.',
        level2: 'Overall Materiality = 5% × ₹1,140.00 Lakhs.',
        level3: '5% × ₹1,140.00 L = ₹57.00 Lakhs.',
      },
      testing: {
        level1:
          'Quantify: (1) Total R-02 Inventory Write-Down (₹195 L shortage + OEM NRV impairment); (2) Combined PBT Overstatement across R-01 Sales Cut-off, R-02 Inventory, R-03 Payroll & Net R-04 Purchases; and (3) Adjusted PBT.',
        level2:
          'R-02 = ₹195 + (₹280 − ₹70) = ₹405 L. Combine R-01 (₹340 L) + R-02 (₹405 L) + R-03 (₹28 L separated workers + ₹34 L overtime = ₹62 L) + Net R-04 (₹85 L + ₹45 L − ₹112 L = ₹18 L).',
        level3:
          'R-02 Write-down = ₹405.00 L; Combined Pre-Tax Reduction = ₹825.00 L; Adjusted PBT = ₹1,140.00 − ₹825.00 = ₹315.00 L.',
      },
      confrontation: {
        level1:
          'Challenge MD Vikramaditya Joshi on the ₹685.00 L Sahyadri Alloys LLP advance bypassed past the Audit Committee, ₹340.00 L unshipped March billing, ₹405.00 L inventory losses, and ₹62.00 L payroll fraud.',
        level2:
          'Do not treat C-03B as operating effectively once EX-05 reveals badge-proxy abuse by supervisors on 14 exited staff, and insist on Ind AS 24 / Sec. 188 disclosure + SA 240/265 escalation.',
        level3:
          'Enforce −₹825.00 L net PBT adjustments (Adjusted PBT ₹315.00 L), test ₹685.00 L RPT recoverability & mandate Note 38 disclosure, escalate SA 240/265 deficiencies, and qualify u/s SA 705 if refused.',
      },
      'written-report': {
        level1:
          'Structure your memorandum dossier-by-dossier (R-01 to R-08), covering procedures executed, data exceptions vs. paper controls, quantified PBT bridge (₹1,140 L -> ₹315 L), and SA 240/265/705 conclusions.',
        level2:
          'Quote exact figures: ₹57.00 L OM, ₹340.00 L Sales Cut-off, ₹405.00 L Inventory/NRV, ₹62.00 L Payroll (₹28 L exited workers + ₹34 L overtime via C-03B override), +₹18.00 L Net R-04 Purchases, and ₹685.00 L Sahyadri Alloys RPT advance.',
        level3:
          'Address every dossier’s overall response (Year-End Substantive vs. Lean Normal testing for R-06/R-07/R-08), explain why C-03B failed in EX-05 despite passing EX-03, and state the SA 705 / SA 265 / SA 240 conclusion.',
      },
    },
  },

  briefing: {
    clientName: 'Vindhya Precision Forgings Ltd.',
    entityProfile:
      'Auto Components & Castings · Chakan MIDC, Pune · Turnover ₹142.80 Crore · Draft PBT ₹11.40 Crore (Amounts in ₹ Lakhs)',
    roleTitle: 'Audit Senior — SA 330 Strategy & Execution Desk',
    reportingPeriod: 'Year Ended 31 March 2026 (Control Room & Field Execution Binder)',
    applicableStandards: [
      'SA 330 — The Auditor’s Responses to Assessed Risks & SA 315 / SA 320',
      'SA 500 — Audit Evidence, SA 501 — Physical Inventory & SA 505 — Confirmations',
      'SA 550 — Related Parties, SA 240 — Fraud & SA 265 — Deficiencies in Internal Control',
      'Ind AS 2, Ind AS 115 / AS 9, Ind AS 24 & Sec. 188, Companies Act, 2013',
    ],
    background: [
      'Having triaged risk dossiers and allocated your 24 Time Tokens across Vindhya Precision Forgings Ltd.’s FY 2025–26 audit plan, your field team has executed the planned tests of controls and substantive procedures. Management’s Draft Trial Balance (EX-01) reports Revenue of ₹14,280.00 Lakhs (₹142.80 Crore) and Draft PBT of ₹1,140.00 Lakhs (₹11.40 Crore).',
      'The Execution Binder contains sampled March dispatch invoices & SA 505 replies alongside Q4 manual purchase logs (EX-02), paper Tests of Controls logs plus the March 31 Chakan inventory count & OEM NRV valuation (EX-03), the Sahyadri Alloys LLP MCA extract, capex schedule & JV dump (EX-04), and contractor payroll NEFT advices matched against HR exit lists (EX-05).',
      'Cross-verify the paper control testing outcomes against raw substantive transaction data, quantify all adjustments to Draft PBT, respond to management pushback, and finalize your SA 330 Overall Response & Dossier Conclusion Memo.',
    ],
    objectives: [
      'Confirm Overall Materiality (5% of Draft PBT) and separate financial evidence (EX-01..EX-05) from routine canteen/engineering compliance records.',
      'Reconcile substantive test results for Sales Cut-Off (R-01), Physical Inventory & NRV (R-02), Payroll Disbursements (R-03), Q4 Purchases (R-04), Related-Party Advances (R-05), and Low-Risk dossiers (R-06..R-08).',
      'Identify where a control tested cleanly on paper yet broke down in substantive transaction data across two exhibits.',
      'Draft a dossier-by-dossier SA 330 Overall Response and Final Audit Conclusion Memorandum.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue & Materials',
        value: '₹14,280 L / ₹7,850 L',
        sublabel: '₹142.80 Cr Turnover · ₹78.50 Cr Steel Spend',
      },
      {
        label: 'Draft PBT & Materiality',
        value: '₹1,140.00 L / ₹57.00 L',
        sublabel: '5% SA 320 Planning Benchmark',
      },
      {
        label: 'Inventory & Payroll',
        value: '₹2,140.00 L / ₹1,820.00 L',
        sublabel: 'Chakan Yard & 410 Plant/Contract Staff',
      },
      {
        label: 'RPT Tooling Advance',
        value: '₹685.00 L',
        sublabel: 'Sahyadri Alloys LLP (Zero AC Approval)',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Deshmukh (EQCR): "Designing good tests is only half of SA 330. When field data contradicts paper control results, trace the transaction trail back to bank accounts and external registries before signing off any conclusion."',
  },

  exhibits: [
    {
      id: 'sa330-ex-01',
      code: 'EX-01',
      title: 'Draft Financial Summary & Engagement Scope Reconciliations (FY 2025–26)',
      category: 'Financial Overview',
      date: '06 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles Vindhya Precision Forgings Ltd.’s FY 2025–26 Draft P&L (Revenue ₹14,280.00 L − Costs ₹13,140.00 L = Draft PBT ₹1,140.00 L -> 5% OM = ₹57.00 L) and ties closing balances across all 8 risk dossiers.',
      summary:
        'Signed Draft Statement of Profit & Loss bridge and closing Balance Sheet dossier balances.',
      unitNote: 'Amounts in ₹ Lakhs (₹1 Crore = ₹100.00 Lakhs). Draft PBT = ₹1,140.00 Lakhs.',
      columns: [
        { key: 'dossier', label: 'Dossier / Line Item', type: 'text', filterable: true },
        { key: 'category', label: 'Type / Nature', type: 'text', filterable: true },
        { key: 'draftAmount', label: 'Draft Book Balance (₹ L)', type: 'currency', align: 'right' },
        { key: 'auditRef', label: 'Control / Execution Cross-Ref', type: 'text' },
      ],
      rows: [
        { dossier: 'Revenue from Operations (R-01)', category: 'P&L Credit', draftAmount: 14280.0, auditRef: 'Includes ₹1,460.00 L Q4 surge (EX-02)' },
        { dossier: 'Cost of Materials Consumed (R-04)', category: 'P&L Debit', draftAmount: 7850.0, auditRef: 'Includes ₹1,920.00 L Q4 manual postings (EX-02)' },
        { dossier: 'Employee Benefits Expense (R-03)', category: 'P&L Debit', draftAmount: 1820.0, auditRef: '410 plant & contract workers (EX-03 / EX-05)' },
        { dossier: 'Other Mfg, Admin & Fin. Expenses (incl. R-07)', category: 'P&L Debit', draftAmount: 3470.0, auditRef: 'Incl. ₹1.80 L small gauges expensed (EX-04)' },
        { dossier: 'Closing Inventories — Periodic Count (R-02)', category: 'Asset Balance', draftAmount: 2140.0, auditRef: 'Billets ₹1,860 L + OEM Castings ₹280 L (EX-03)' },
        { dossier: 'Tooling Advances — Sahyadri Alloys LLP (R-05)', category: 'Asset Balance', draftAmount: 685.0, auditRef: 'MD-approved RTGS advances (EX-04)' },
        { dossier: 'GST & TDS Statutory Dues Payable (R-08)', category: 'Liability Balance', draftAmount: 42.0, auditRef: 'Routine monthly dues (EX-03)' },
      ],
      footnote:
        'Draft PBT Reconciliation: ₹14,280.00 L Revenue − (₹7,850.00 L Materials + ₹1,820.00 L Payroll + ₹3,470.00 L Other Expenses) = ₹1,140.00 L (₹11.40 Crore). Overall Materiality = 5% of Draft PBT.',
    },
    {
      id: 'sa330-ex-02',
      code: 'EX-02',
      title: 'R-01 Sales Cut-Off / SA 505 Reply Schedule & R-04 Q4 Manual Purchase Vouching',
      category: 'Cut-Off & Payables Data',
      date: '08 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves ₹340.00 L premature March 30–31 billing dispatched April 2–4 (INV-26-8948 & 8955, zero COGS relieved from periodic physical count -> −₹340.00 L PBT) and R-04 Q4 manual purchase errors (₹112.00 L duplicate invoice vs. ₹130.00 L unrecorded March GRNs paid in April -> +₹18.00 L net expense / ₹242.00 L gross errors).',
      summary:
        'Substantive dispatch & SA 505 confirmation sample for R-01 (₹1,460.00 L) alongside R-04 Q4 purchase vouching and April post-year-end bank search.',
      unitNote:
        'Amounts in ₹ Lakhs. Under periodic inventory counting, physical goods awaiting dispatch on 31 March are already included in Closing Stock, so unshipped March invoices affect PBT in full.',
      columns: [
        { key: 'dossier', label: 'Dossier', type: 'text', filterable: true },
        { key: 'voucher', label: 'Invoice / GRN / Party', type: 'text', filterable: true },
        { key: 'amt', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
        { key: 'testResult', label: 'Executed Test Evidence & Exception', type: 'text' },
      ],
      rows: [
        { dossier: 'R-01 Sales', voucher: 'INV-26-8901 (16 Mar) · Kalyani Axles Ltd.', amt: 380.0, testResult: 'POD signed 19 Mar; SA 505 confirmed ₹380.00 L (Clean)' },
        { dossier: 'R-01 Sales', voucher: 'INV-26-8914 (22 Mar) · Chakan Tractor Gears', amt: 410.0, testResult: 'POD signed 25 Mar; SA 505 confirmed ₹410.00 L (Clean)' },
        { dossier: 'R-01 Sales', voucher: 'INV-26-8932 (26 Mar) · Nanded Agro Implements', amt: 330.0, testResult: 'POD signed 28 Mar; SA 505 confirmed ₹330.00 L (Clean)' },
        { dossier: 'R-01 Sales', voucher: 'INV-26-8948 (30 Mar) · Marathwada Chassis Pvt. Ltd.', amt: 190.0, testResult: 'Left plant 02 Apr (Gate WGP-0402); Buyer GRN 03 Apr; SA 505 disputes ₹190 L (Cut-off error)' },
        { dossier: 'R-01 Sales', voucher: 'INV-26-8955 (31 Mar) · Solapur Drivelines LLP', amt: 150.0, testResult: 'Staged in bay until 04 Apr; SA 505 denies FY26 delivery (Cut-off error)' },
        { dossier: 'R-04 Purchases', voucher: 'JV-PUR-041 (12 Feb) · Deccan Special Steels', amt: 460.0, testResult: 'Matched to GRN #1104 & paid cleanly (Clean)' },
        { dossier: 'R-04 Purchases', voucher: 'JV-PUR-079 (09 Mar) · Koyna Alloys Pvt. Ltd.', amt: 112.0, testResult: 'Duplicate manual entry of INV-KA-518 already booked 18 Feb (Overstated Pur/Creditors by ₹112 L)' },
        { dossier: 'R-04 Purchases', voucher: 'GRN #1288 (29 Mar) · Kolhapur Castings', amt: 85.0, testResult: 'Billets received 29 Mar, paid 06 Apr; omitted from FY26 Creditors (Unrecorded +₹85 L)' },
        { dossier: 'R-04 Purchases', voucher: 'GRN #1294 (31 Mar) · Satara Ferro Chrome', amt: 45.0, testResult: 'Ferro alloys received 31 Mar, paid 09 Apr; omitted from FY26 Creditors (Unrecorded +₹45 L)' },
      ],
      footnote:
        'R-01 Total Sampled = ₹1,460.00 L (₹340.00 L premature). R-04 Q4 Exceptions = −₹112.00 L duplicate purchase + ₹130.00 L unrecorded March GRNs = Net +₹18.00 L Cost of Materials (Gross ₹242.00 L).',
    },
    {
      id: 'sa330-ex-03',
      code: 'EX-03',
      title: 'Test of Controls Execution Sheet (C-03B, C-06B, C-08A) & R-02 Inventory Count',
      category: 'Control Logs & Stock Count',
      date: '09 April 2026',
      kind: 'document',
      issuer: 'Audit Field Team — Controls & Inventory Desk',
      referenceNo: 'VPF/SA330-TOC/2025-26/03',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents clean paper TOC results on C-03B (Biometric CSV Export 25/25 days clean), C-06B (AD lockout), and C-08A/B (GST/TDS ₹42 L paid), AND quantifies R-02 Inventory write-downs (₹195.00 L billet shortage + ₹210.00 L OEM castings NRV loss = ₹405.00 L).',
      summary:
        'Executed paper/IT Test of Controls logs for C-03B, C-06B, C-08A/B alongside Chakan March 31 inventory count & OEM NRV workings.',
      sections: [
        {
          heading: '1. Executed Test of Controls Summary (C-03B, C-06B, C-08A/B)',
          paragraphs: [
            '• C-03B (Biometric Gate Attendance Export — Sample: 25 Working Days): Factory IT Administrator demonstrated locked read-only daily CSV export configuration from plant turnstiles to Finance shared drive. For all 25 sampled days across Q1–Q4, automated daily punch counts (410 active biometric badge IDs) agreed 100% to the monthly attendance summary used by Payroll with zero file-tampering logs (Paper Attribute Test: 25/25 Clean).',
            '• C-06B (Active Directory Policy — R-06): Verified Domain GPO enforcing 12-character password complexity, 90-day expiry, and 5-attempt lockout; scanned 15 off-hour/weekend manual JVs > ₹10.00 L — all 15 carried dual Financial Controller sign-off (0 exceptions).',
            '• C-08A & C-08B (GST & TDS Compliance — R-08): Re-inspected 4/4 quarterly GSTR-2B reconciliations signed by Controller and tied closing ₹42.00 L statutory dues to timely April bank challans (CIN-GST-0419 & ITNS-281); zero > 6-month arrears.',
          ],
        },
        {
          heading: '2. R-02 March 31 Physical Inventory Count & Ind AS 2 NRV Test',
          paragraphs: [
            '• Chakan Raw Steel Billets Shortage: Perpetual stock ledger carried ₹1,860.00 L; independent March 31 floor-to-sheet weighment & physical count verified ₹1,665.00 L on hand -> ₹195.00 L (₹1.95 Crore) physical shortage confirmed (₹120 L unposted process scrap + ₹75 L unexplained shortfall). Full ₹195.00 L write-down required.',
            '• Slow-Moving OEM Custom Castings (14 Months Unmoved): Carrying cost for insolvent Deccan Heavy Motors castings = ₹280.00 L (₹2.80 Crore). Competitive written scrap tender quotes obtained on 04 April 2026 establish Net Realisable Value (NRV) of ₹70.00 L -> Mandatory Ind AS 2 write-down = ₹280.00 L − ₹70.00 L = ₹210.00 L.',
            '• Combined R-02 Inventory Write-Down = ₹195.00 L + ₹210.00 L = ₹405.00 Lakhs (Adjusted Inventory Balance = ₹2,140.00 − ₹405.00 = ₹1,735.00 Lakhs).',
          ],
        },
      ],
    },
    {
      id: 'sa330-ex-04',
      code: 'EX-04',
      title: 'R-05 Sahyadri Alloys LLP MCA Extract & Benchmarking / R-07 Fixed Asset Schedule',
      category: 'RPT Registry & PPE Scan',
      date: '09 April 2026',
      kind: 'document',
      issuer: 'MCA Registry Search & Fixed Assets Audit Working Paper',
      referenceNo: 'VPF/RPT-PPE/2025-26/04',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves Sahyadri Alloys LLP (₹685.00 L MD-approved advance) is beneficially owned 100% by MD’s in-laws at MD’s home address, omitted from MBP-1 & Note 38, and charges ₹75 L above arm’s length on ₹240 L quoted jobs; confirms R-07 small-tool threshold is ₹1.80 L (immaterial).',
      summary:
        'MCA LLP-3 extract, vendor rate benchmarking for Sahyadri Alloys LLP (₹685.00 L), and Repairs/Capex verification for R-07.',
      sections: [
        {
          heading: '1. R-05 Sahyadri Alloys LLP — MCA Ownership & Arm’s-Length Benchmarking',
          paragraphs: [
            '• MCA Registry Extract (LLPIN SED-321): Incorporated May 2025 with ₹1.00 L capital by Rohan Kulkarni (90%, brother-in-law of MD Vikramaditya Joshi) and Meenakshi Kulkarni (10%), sharing MD’s registered residential address in Baner, Pune. Omitted from Form MBP-1 and Draft Note 38 (Related Party Disclosures).',
            '• Treasury & Recoverability Check: ₹685.00 L (₹6.85 Crore) paid via unilateral MD RTGS authorization with zero Audit Committee omnibus approval; zero forging dies have been delivered at 31 March. Independent market quotes for the ₹240.00 L proposed machining scope average ₹165.00 L (a ₹75.00 L non-arm’s-length premium). Triggers SA 550 / SA 240 escalation, full Ind AS 24 / Sec. 188 disclosure, and recoverability testing.',
          ],
        },
        {
          heading: '2. R-07 Fixed Assets Additions & Small-Tools Scan (₹1.80 L)',
          paragraphs: [
            '• Major Machinery (> ₹5.00 L): Vouched all 4 CNC forging press additions totaling ₹410.00 L to CFO-approved Capex Notes and physical asset tags — 0 exceptions.',
            '• Repairs Ledger Scan (< ₹50,000 items): Confirmed 6 workshop replacement gauges costing ₹1.80 L total (₹0.28–₹0.32 L each) were expensed rather than capitalised under the ₹25,000 policy. Impact = ₹1.80 L (3.16% of ₹57.00 L Materiality); documented on Unadjusted Misstatement Summary as clearly immaterial.',
          ],
        },
      ],
    },
    {
      id: 'sa330-ex-05',
      code: 'EX-05',
      title: 'R-03 Payroll Bank NEFT Advices & HR Exit Settlement Register (Q4 FY 2025–26)',
      category: 'Payroll & HR Data',
      date: '10 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes ₹62.00 L payroll misstatement: 14 workers exited Nov 2025–Jan 2026 per HR Separation Register still show full attendance in payroll & received ₹28.00 L diverted into 2 supervisor bank accounts (contractor supervisors punched their surrendered cards at turnstiles), plus ₹34.00 L unsupported overtime entered unilaterally by K. Deshmukh.',
      summary:
        'Substantive cross-match of Q4 Payroll NEFT beneficiary accounts against signed HR Exit Clearance records and factory overtime production sheets.',
      unitNote: 'Amounts in ₹ Lakhs. Total Q4 Payroll Disbursed = ₹512.00 Lakhs (FY26 Total = ₹1,820.00 Lakhs).',
      columns: [
        { key: 'batchRef', label: 'Payroll Batch / Group', type: 'text', filterable: true },
        { key: 'headcount', label: 'Records', type: 'text' },
        { key: 'amt', label: 'Q4 Paid (₹ L)', type: 'currency', align: 'right' },
        { key: 'finding', label: 'NEFT Bank & HR Verification Finding', type: 'text' },
      ],
      rows: [
        { batchRef: 'Permanent Shop-Floor Rolls (IDs 001–310)', headcount: '310 active staff', amt: 378.0, finding: '100% matched to active HR files, individual salary bank accounts & shift logs (Clean)' },
        { batchRef: 'Verified Active Contract Staff (IDs 311–396)', headcount: '86 active staff', amt: 72.0, finding: 'Individual worker accounts verified on NEFT dump & floor headcount (Clean)' },
        { batchRef: 'Separated Contract Badges (#CON-309..322)', headcount: '14 exited workers', amt: 28.0, finding: 'All 14 signed HR Full-&-Final Exits (Nov–Jan), yet cards punched daily by 2 supervisors who collected ₹14 L + ₹14 L into 2 Deccan Commercial Bank accounts' },
        { batchRef: 'Q4 Manual Overtime Override Batch (OT-Q4-K)', headcount: 'K. Deshmukh upload', amt: 34.0, finding: 'Unilaterally entered & NEFT-released without plant shift-supervisor sheets; flat production tonnage confirms hours fabricated' },
      ],
      footnote:
        'Total Verified R-03 Payroll Fraud / Overstatement = ₹28.00 L (exited worker payouts to 2 supervisor accounts) + ₹34.00 L (unsubstantiated overtime) = ₹62.00 Lakhs.',
    },
    {
      id: 'sa330-ex-06',
      code: 'EX-06',
      title: 'Staff Canteen Meal Subsidy Ledger & Local CSR Tree Plantation Vouchers',
      category: 'Routine Admin Expenses',
      date: '29 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine employee welfare canteen invoices (₹14.40 L) and Chakan MIDC CSR saplings (₹4.80 L) fully vouched with zero audit exceptions.',
      summary:
        'Reconciled plant canteen vendor invoices and green-belt CSR donation receipts.',
      unitNote: 'Amounts in ₹ Lakhs. 100% supported by vendor tax invoices & bank payments.',
      columns: [
        { key: 'item', label: 'Expense Category', type: 'text' },
        { key: 'amt', label: 'Annual Spend (₹ L)', type: 'currency', align: 'right' },
        { key: 'note', label: 'Audit Verification', type: 'text' },
      ],
      rows: [
        { item: 'Annapurna Industrial Caterers (Staff Canteen)', amt: 14.4, note: 'Monthly headcount subsidy tallied 12/12 months' },
        { item: 'Pune Green-Belt Society (CSR Saplings)', amt: 4.8, note: 'Receipts & Board CSR Minutes verified; non-material' },
      ],
      footnote: 'Non-exception compliance exhibit; zero adjustments required.',
    },
    {
      id: 'sa330-ex-07',
      code: 'EX-07',
      title: 'ISO 9001 Calibration Certificates & Plant Boiler Inspection Log',
      category: 'Engineering Compliance',
      date: '27 March 2026',
      kind: 'document',
      issuer: 'Plant Quality Assurance & Safety Department',
      referenceNo: 'VPF/QA-ISO/2026/07',
      isKeyEvidence: false,
      evidenceRationale:
        'Valid statutory engineering certificates and vernier calibration logs; unrelated to financial statement assertions or SA 330 control execution tests.',
      summary:
        'Annual IATF/ISO 9001 micrometer calibration certificates and Directorate of Steam Boilers renewal certificate.',
      sections: [
        {
          heading: 'Operational Safety & Quality Summary',
          paragraphs: [
            'All 42 shop-floor gauges calibrated cleanly through November 2026 and Chakan Steam Boiler #02 passed Maharashtra Inspector hydro-testing on 19 March 2026. Zero financial or SA 330 impact.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'sa330-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Engagement Materiality (5% of Draft PBT, ₹ Lakhs)',
      prompt:
        'Using Draft Profit Before Tax (₹1,140.00 Lakhs) from EX-01 and the 5% planning benchmark, confirm Overall Materiality.',
      formatHint: 'Enter figure in ₹ Lakhs (e.g., 57.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 57,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['sa330-ex-01'],
      solutionSteps: 'Overall Materiality = 5% × ₹1,140.00 Lakhs = ₹57.00 Lakhs.',
      hints: {
        level1: 'Multiply Draft PBT (₹1,140.00 L) by 5%.',
        level2: 'OM = 0.05 × 1140.',
        level3: 'Overall Materiality = ₹57.00 Lakhs.',
      },
    },
    {
      id: 'sa330-calc-02',
      stage: 'testing',
      title: 'Total R-02 Inventory Write-Down Required (Shortage + NRV, ₹ Lakhs)',
      prompt:
        'Combine the Chakan alloy billet physical shortage and the Ind AS 2 NRV impairment on 14-month slow-moving custom castings from EX-03.',
      formatHint: 'Enter write-down in ₹ Lakhs (e.g., 405.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 405,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['sa330-ex-01', 'sa330-ex-03'],
      solutionSteps:
        'Physical Shortage = ₹1,860.00 L book − ₹1,665.00 L physical count = ₹195.00 L. OEM Castings NRV Write-down = ₹280.00 L cost − ₹70.00 L scrap NRV = ₹210.00 L. Total R-02 Write-down = ₹195.00 + ₹210.00 = ₹405.00 Lakhs.',
      hints: {
        level1: 'Add the Chakan physical billet shortfall to the cost-minus-NRV loss on OEM castings.',
        level2: '₹195.00 L shortage + (₹280.00 L − ₹70.00 L) NRV loss.',
        level3: '195 + 210 = ₹405.00 Lakhs.',
      },
    },
    {
      id: 'sa330-calc-03',
      stage: 'testing',
      title: 'Total Quantified Pre-Tax Earnings Reduction Across R-01..R-04 (₹ Lakhs)',
      prompt:
        'Sum the verified pre-tax reductions across R-01 (unshipped March sales cut-off), R-02 (inventory shortage & NRV), R-03 (exited-worker payouts + unsupported overtime), and R-04 (net unrecorded March GRNs less duplicate invoice), excluding the R-05 Sahyadri Alloys advance pending recoverability review and the immaterial ₹1.80 L R-07 tool issue.',
      formatHint: 'Enter total positive reduction in ₹ Lakhs (e.g., 825.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 825,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['sa330-ex-02', 'sa330-ex-03', 'sa330-ex-05'],
      solutionSteps:
        'R-01 Sales Cut-off = ₹340.00 L (₹190 L + ₹150 L); R-02 Inventory = ₹405.00 L (₹195 L + ₹210 L); R-03 Payroll = ₹62.00 L (₹28 L separated workers + ₹34 L overtime); R-04 Net Purchases = +₹18.00 L (₹85 L + ₹45 L unrecorded − ₹112 L duplicate). Total Pre-Tax Reduction = 340 + 405 + 62 + 18 = ₹825.00 Lakhs.',
      hints: {
        level1: 'Sum R-01 (₹340 L), R-02 (₹405 L), R-03 (₹28 L + ₹34 L), and R-04 net (₹85 + ₹45 − ₹112).',
        level2: '340 + 405 + 62 + 18.',
        level3: 'Total Pre-Tax Reduction = ₹825.00 Lakhs.',
      },
    },
    {
      id: 'sa330-calc-04',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax (PBT) After R-01..R-04 Exceptions (₹ Lakhs)',
      prompt:
        'Deduct the ₹825.00 L quantified pre-tax misstatements across R-01..R-04 from Draft PBT (₹1,140.00 Lakhs in EX-01) to compute Adjusted PBT prior to any R-05 Sahyadri Alloys recoverability reserve.',
      formatHint: 'Enter Adjusted PBT in ₹ Lakhs (e.g., 315.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 315,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['sa330-ex-01', 'sa330-ex-02', 'sa330-ex-03', 'sa330-ex-05'],
      solutionSteps:
        'Adjusted PBT = ₹1,140.00 L Draft PBT − ₹825.00 L quantified adjustments = ₹315.00 Lakhs (72.4% below reported profit!).',
      hints: {
        level1: 'Subtract the quantified R-01..R-04 misstatements (₹825.00 L) from Draft PBT (₹1,140.00 L).',
        level2: '1,140.00 − 825.00.',
        level3: 'Adjusted PBT = ₹315.00 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 'sa330-dec-01',
      stage: 'risk-materiality',
      title: 'SA 330 Effort Allocation & Low-Risk Resistance Across EX-01 & EX-04',
      context:
        'Time budget is capped at 24 Tokens with ₹57.00 L Overall Materiality. Management points out that R-07 workshop gauges (₹1.80 L) and R-08 statutory dues (₹42.00 L, clean reconciliations) exist alongside R-01..R-05 significant risks.',
      prompt:
        'Which overall audit strategy complies with SA 330 ¶6, ¶8, ¶15, and ¶18 across all 8 risk dossiers?',
      options: [
        {
          id: 'opt-a',
          text: 'Year-End Inspection/Reperformance for R-01..R-05; substantive tests on Normal risks (no Full Reliance); R-06/R-07 (₹1.8L)/R-08 lean.',
        },
        {
          id: 'opt-b',
          text: 'Select Option (C) Full Reliance on Controls for R-06 ITGC and R-08 GST/TDS statutory dues so the engagement team can shift all remaining tokens exclusively to Chakan Inventory.',
        },
        {
          id: 'opt-c',
          text: 'Allocate Large Reperformance tokens to R-07 small workshop tools (₹1.80 L) and apply Inquiry alone to R-01 March revenue cut-off testing.',
        },
        {
          id: 'opt-d',
          text: 'Test R-01 cut-off & R-02 stock at December interim dates with oral roll-forward.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa330-ex-01', 'sa330-ex-04'],
      weight: 1,
      standardReference: 'SA 330 ¶6, ¶8, ¶15, ¶18 & ¶22; SA 320',
      debriefExplanation:
        'SA 330 requires effort to mirror assessed risk and materiality: substantive procedures are mandatory on all material classes (¶18), Inquiry or Interim testing cannot handle significant year-end cut-off/stock risks (¶15/¶22), and Normal low-risk dossiers stay lean.',
      hints: {
        level1: 'Check SA 330 ¶18 (can you ever skip substantive procedures?) and compare ₹1.80 L against ₹57.00 L OM.',
        level2: 'Proportionate effort gives depth to R-01..R-05 and lean testing to R-06..R-08.',
        level3: 'Select the proportionate SA 330 strategy avoiding both Inquiry-only and Full Control Reliance.',
      },
    },
    {
      id: 'sa330-dec-02',
      stage: 'testing',
      title: 'Cross-Checking Control TOC Logs (EX-03) Against Substantive Payroll Data (EX-05)',
      context:
        'Control C-03B (Biometric Gate Attendance Export) is described as read-only daily turnstile CSVs sent directly to Finance.',
      prompt:
        'What does reading the executed Control TOC log (EX-03) together with the Payroll NEFT & HR Exit test data (EX-05) reveal about Control C-03B?',
      options: [
        {
          id: 'opt-a',
          text: 'C-03B passed 25/25 paper CSV checks (EX-03) but failed in EX-05: 14 exited staff badges diverted ₹28L + ₹34L fake overtime (₹62L fraud).',
        },
        {
          id: 'opt-b',
          text: 'Because C-03B passed 25/25 automated CSV days in EX-03 with zero file-tampering logs, all 14 contractor payouts flagged in EX-05 can be accepted as valid seasonal overtime.',
        },
        {
          id: 'opt-c',
          text: 'C-03B failed solely because Factory IT neglected to transmit five daily attendance CSV files during March.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify ₹28L payouts to R-07 Workshop Tools since total headcount matched.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa330-ex-03', 'sa330-ex-05'],
      weight: 1.5,
      standardReference: 'SA 330 ¶8, ¶10 & ¶18 · SA 240 · SA 265',
      debriefExplanation:
        'An automated CSV control tests well on paper when file-locks hold, yet employee collusion (punching surrendered badges) defeats attendance integrity—proving why SA 330 ¶18 mandates substantive cross-checking against HR exit logs and bank accounts.',
      hints: {
        level1: 'Compare the 25/25 biometric CSV tie-out in EX-03 with the HR Separation Register & bank account column in EX-05.',
        level2: 'Check why 14 exited workers still had active punches and where their ₹28.00 L bank NEFT went.',
        level3: 'Select the option identifying C-03B’s paper-clean TOC vs. real-data badge-proxy failure (₹62.00 L total payroll exception).',
      },
    },
    {
      id: 'sa330-dec-03',
      stage: 'confrontation',
      title: 'Closing Conference with MD Vikramaditya Joshi & Management on Overall SA 330 Findings',
      context:
        'MD Vikramaditya Joshi asks the audit team to waive the Sahyadri Alloys LLP disclosure ("it is only an advance"), book only half the ₹405 L inventory loss, and retain C-03B as an effective control.',
      dialogue: [
        {
          speaker: 'Vikramaditya Joshi',
          role: 'Managing Director, Vindhya Precision Forgings Ltd.',
          statement:
            'Our biometric CSVs matched 25 out of 25 test days—why dig up HR exit forms and vendor bank details? And Sahyadri Alloys LLP advances will reverse once dies arrive in June; cutting Draft PBT from ₹1,140 L to ₹315 L will breach our bank turnover and profit covenants!',
        },
      ],
      prompt: 'What statutory overall response and audit conclusion must Deshmukh & Associates enforce?',
      options: [
        {
          id: 'opt-a',
          text: 'Enforce −₹825L hit (PBT ₹315L); audit ₹685L RPT & Ind AS 24/Sec. 188 Note 38; drop C-03B; report SA 240/265 to TCWG; SA 705 if refused.',
        },
        {
          id: 'opt-b',
          text: 'Provide 50% of the ₹405 L inventory write-down, defer R-01 March 30–31 cut-off adjustments to April FY27, and omit Note 38 RPT disclosure until tooling arrives in June.',
        },
        {
          id: 'opt-c',
          text: 'Accept C-03B operating effectiveness based on EX-03 paper tests alone and treat ₹62.00 L payroll fraud as an immaterial variance.',
        },
        {
          id: 'opt-d',
          text: 'Net ₹112L duplicate purchase vs ₹340L sales without telling AC of MD overrides.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa330-ex-02', 'sa330-ex-03', 'sa330-ex-04', 'sa330-ex-05'],
      weight: 1.5,
      standardReference: 'SA 330, SA 550, SA 240, SA 265 & SA 705',
      debriefExplanation:
        'Each Significant finding far exceeds ₹57.00 L Overall Materiality and involves management override (R-05) and employee/payroll fraud (R-03), requiring full adjustment, Note 38 RPT disclosure, TCWG escalation under SA 240/265, and SA 705 modification if declined.',
      hints: {
        level1: 'Consider whether management override (₹685 L RPT) and ₹825 L PBT reductions can ever be waived for bank covenants.',
        level2: 'Every material misstatement (R-01..R-04), R-05 disclosure/recoverability, and C-03B/payroll/MD override escalation must be enforced.',
        level3: 'Mandate −₹825 L PBT entries (PBT ₹315 L), R-05 Note 38 & recoverability review, SA 240/265 TCWG escalation, and SA 705 if refused.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Execute and document all 5 SA 330 fieldwork packs across EX-01..EX-05 and complete the Condition/Criteria/Effect working papers.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'sa330-smp-01',
        referenceCode: 'R-06 / R-08',
        area: 'Low-Risk Execution (ITGC & GST/TDS)',
        description: 'AD Password Policy, 15 Weekend JVs > ₹10 L & ₹42.00 L Statutory Dues',
        recordedAmountLabel: '₹42.00 L / 15 JVs Clean',
        vouchingResult:
          'VERIFIED COMPLIANT: AD 12-char/90d/5-lockout verified, 15/15 off-hour JVs dual-approved, and ₹42.00 L statutory dues tied to timely April challans.',
        linkedExhibitId: 'sa330-ex-03',
        hasException: false,
      },
      {
        id: 'sa330-smp-02',
        referenceCode: 'R-01 (EX-02)',
        area: 'March Sales Cut-Off & SA 505 Replies',
        description: '5 Sampled Q4 Invoices (₹1,460.00 L) vs. Gate Passes & Buyer Confirmations',
        recordedAmountLabel: '₹340.00 L Cut-Off Error',
        vouchingResult:
          'EXCEPTION: INV-26-8948 (₹190 L) & INV-26-8955 (₹150 L) exited Chakan on 02/04 April and buyers disputed March ownership via SA 505 — reverse ₹340.00 L revenue.',
        linkedExhibitId: 'sa330-ex-02',
        hasException: true,
      },
      {
        id: 'sa330-smp-03',
        referenceCode: 'R-02 (EX-03)',
        area: 'Physical Inventory Count & Ind AS 2 NRV',
        description: 'Chakan Steel Billets (₹1,860 L) & 14-Month OEM Castings (₹280 L)',
        recordedAmountLabel: '₹405.00 L Write-Down',
        vouchingResult:
          'EXCEPTION: Physical count confirmed ₹195.00 L billet shortage; 04 Apr scrap tender quotes prove ₹210.00 L NRV loss on OEM castings (Total R-02 = −₹405.00 L).',
        linkedExhibitId: 'sa330-ex-03',
        hasException: true,
      },
      {
        id: 'sa330-smp-04',
        referenceCode: 'R-04 / R-05 (EX-02/04)',
        area: 'Q4 Purchases Unrecorded/Dupes & MD RPT Override',
        description: 'Manual ERP Q4 Purchases (₹242 L Gross / +₹18 L Net) & Sahyadri Alloys LLP (₹685 L)',
        recordedAmountLabel: '+₹18 L Net / ₹685 L RPT',
        vouchingResult:
          'EXCEPTION: Koyna duplicate (−₹112 L) offset by unrecorded Mar GRNs (+₹130 L -> +₹18 L Net Cost); MCA confirms Sahyadri Alloys (₹685 L) owned 100% by MD in-laws with ₹75 L excess pricing.',
        linkedExhibitId: 'sa330-ex-04',
        hasException: true,
      },
      {
        id: 'sa330-smp-05',
        referenceCode: 'R-03 + C-03B (EX-03/05)',
        area: 'Biometric Control C-03B vs. NEFT & HR Exit List',
        description: '25/25 Paper CSV Pass vs. 14 Separated Staff & K. Deshmukh Overtime',
        recordedAmountLabel: '₹62.00 L Payroll Fraud',
        vouchingResult:
          'HIDDEN FAILURE: C-03B read-only CSVs passed 25/25 days on paper (EX-03), but EX-05 proves 14 exited staff received ₹28.00 L into 2 supervisor accounts + ₹34.00 L fake overtime.',
        linkedExhibitId: 'sa330-ex-05',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'sa330-fnd-01',
        title: 'Finding 1 — Quantified Substantive Misstatements (PBT ₹1,140 L -> ₹315 L) & R-05 RPT',
        prompt:
          'Document Condition, Criteria, and Financial Effect across R-01 Sales Cut-off, R-02 Inventory/NRV, R-04 Q4 Purchases, and R-05 Sahyadri Alloys LLP.',
        conditionPlaceholder:
          'Summarize ₹340 L premature sales, ₹405 L inventory/NRV loss, ₹112 L dupe vs ₹130 L unrecorded GRNs, and ₹685 L undisclosed MD RPT advance...',
        criteriaPlaceholder:
          'Cite SA 330 ¶15/¶22, Ind AS 115/AS 9, SA 501 & Ind AS 2, SA 550 & Ind AS 24 / Sec. 188...',
        effectPlaceholder:
          'Show −₹825.00 L total quantified pre-tax hit (incl. R-03 ₹62 L) lowering Draft PBT ₹1,140.00 L -> ₹315.00 L plus R-05 exposure...',
        modelCondition:
          'INV-26-8948/8955 (₹340 L) billed pre-dispatch; Chakan billets short ₹195 L + OEM castings NRV down ₹210 L (₹405 L); Q4 manual purchases hold ₹112 L dupe vs ₹130 L omitted GRNs (+₹18 L net); ₹685 L RPT advance bypassed Audit Committee to MD in-laws LLP.',
        modelCriteria:
          'Violates Ind AS 115/AS 9, SA 501/Ind AS 2, SA 330 ¶15/¶22, and SA 550 / Ind AS 24 / Sec. 188; R-07 ₹1.80 L small tools tracked below ₹57.00 L OM.',
        modelEffect:
          'With R-03 (₹62 L), quantified pre-tax adjustments total −₹825.00 L (Adjusted PBT = ₹315.00 L vs. ₹1,140.00 L), plus ₹685.00 L RPT recoverability & Note 38 disclosure.',
      },
      {
        id: 'sa330-fnd-02',
        title: 'Finding 2 — Control C-03B Passing Paper TOC (EX-03) Yet Failing in Data (EX-05)',
        prompt:
          'Cross-reference EX-03 (TOC-C03B) and EX-05 (NEFT Advices & HR Exit List) to explain why paper control assurance failed in operating data.',
        conditionPlaceholder:
          'Contrast 25/25 clean biometric CSV days in EX-03 against 14 exited staff paid ₹28 L into 2 supervisor accounts + ₹34 L overtime in EX-05...',
        criteriaPlaceholder:
          'Cite SA 330 ¶8, ¶10 & ¶18 (mandatory substantive verification), SA 240 (collusion/override) & SA 265...',
        effectPlaceholder:
          'State revocation of control reliance on C-03B, ₹62.00 L payroll adjustment, and formal SA 240 / SA 265 TCWG escalation...',
        modelCondition:
          'Paper TOC (EX-03) confirmed 25/25 locked read-only biometric CSV exports matching 410 IDs. However, substantive cross-matching in EX-05 uncovered 14 workers exited Nov–Jan whose surrendered badges were punched by 2 supervisors collecting ₹28.00 L, plus ₹34.00 L unsubstantiated K. Deshmukh overtime.',
        modelCriteria:
          'Demonstrates SA 330 ¶8/¶10/¶18 principle: paper/IT control attributes cannot detect employee collusion without substantive HR and bank-account corroboration, triggering SA 240 fraud and SA 265 significant deficiency reporting.',
        modelEffect:
          'Control reliance revoked; Employee Benefits overstated by ₹62.00 L (> ₹57.00 L OM), requiring full payroll adjustment and Audit Committee escalation.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'sa330-wq-01',
      title: 'SA 330 Overall Response & Dossier-by-Dossier Conclusion Memorandum',
      prompt:
        'Draft your final SA 330 Conclusion Memorandum for Vindhya Precision Forgings Ltd. (FY 2025–26): (1) State Overall Response and Execution Conclusion for each Significant dossier (R-01 Sales Cut-Off, R-02 Inventory & NRV, R-03 Payroll, R-04 Q4 Purchases, and R-05 Sahyadri Alloys RPT MD Override); (2) Summarize the lean Substantive Conclusion for Normal dossiers (R-06 ITGC, R-07 ₹1.80 L Small Tools vs. ₹57.00 L OM, and R-08 Statutory Dues); (3) Explain why Control C-03B passed on paper (EX-03) yet failed in EX-05; and (4) Present the PBT reconciliation (₹1,140.00 L -> ₹315.00 L) and overall SA 240 / SA 265 / SA 705 conclusion.',
      guidanceNote:
        'Address every dossier clearly, keep quantified R-01..R-04 P&L hits distinct from R-05 RPT advance disclosure/recoverability, and mark statutory limits.',
      recommendedWords: '320–450 words',
      modelAnswer: [
        'SA 330 OVERALL RESPONSE & DOSSIER CONCLUSION MEMORANDUM — VINDHYA PRECISION FORGINGS LTD. (FY 2025–26)',
        'Planning Benchmark: Turnover ₹14,280.00 L | Draft PBT ₹1,140.00 L | Overall Materiality (5%) = ₹57.00 Lakhs.',
        '1. Dossier-by-Dossier Executed Response & Conclusions:',
        '• R-01 Sales & Receivables Cut-Off (Significant · Year-End Substantive Only): C-01A informal WhatsApp limits render reliance invalid. Executed March 20–Apr 10 gate/SA 505 tests (EX-02): INV-26-8948 (₹190 L) & INV-26-8955 (₹150 L) shipped April 2–4 and buyers denied March delivery -> Reverse ₹340.00 L Revenue/Debtors.',
        '• R-02 Inventory Existence & Valuation (Significant · Year-End Substantive Only): C-02A storekeeper SoD breach invalidated reliance. Executed Mar 31 count & NRV quotes (EX-03): Provide ₹195.00 L billet shortage + ₹210.00 L Ind AS 2 NRV write-down on ₹280 L OEM castings (NRV ₹70 L) -> −₹405.00 L.',
        '• R-03 Payroll Disbursements & Hidden C-03B Failure (Significant · Substantive Revocation): C-03A lacked maker-checker, while C-03B read-only biometric CSVs tested 25/25 clean on paper (EX-03). Substantive NEFT vs. HR Exit cross-match (EX-05) exposed 14 separated workers paid ₹28.00 L into 2 supervisor accounts (proxy badge punching) + ₹34.00 L unverified overtime -> Reverse ₹62.00 L & revoke C-03B reliance.',
        '• R-04 Q4 Raw Material Purchases (Significant · Substantive Year-End): ERP 3-way match (C-04A) was turned off Q4 + vendor master unsegregated (C-04B). EX-02 vouching found ₹112.00 L duplicate (Koyna) offset by ₹130.00 L unrecorded Mar GRNs (₹85 L + ₹45 L paid in April) -> Net +₹18.00 L Cost of Materials (₹242 L gross error).',
        '• R-05 Related Party MD Override (Significant · Substantive Reperformance): MCA extract & benchmarking (EX-04) proved Sahyadri Alloys LLP (₹685.00 L advance, zero dies) is owned 100% by MD in-laws with ₹75 L excess pricing -> Test recoverability, mandate Ind AS 24 / Sec. 188 Note 38 disclosure & AC review.',
        '• Normal Risk Dossiers (Lean Approach Confirmed): R-06 AD Lockout & 15 off-hour JVs > ₹10 L clean; R-07 ₹1.80 L workshop gauges immaterial (3.16% of ₹57 L OM — log on SUM); R-08 ₹42.00 L GST/TDS clean via April challans.',
        '2. Financial Summary & Reporting Conclusion:',
        'Quantified Adjustments (R-01..R-04) = −₹825.00 L -> Adjusted PBT drops 72.4% from ₹1,140.00 L to ₹315.00 L. Report all control/fraud deficiencies (C-03B proxy abuse, C-01A, C-02A, C-03A, C-04B, C-05A) to Audit Committee under SA 240/265, and issue a Modified Opinion under SA 705 if management refuses adjustments or Note 38 disclosure.',
      ],
      keyTerms: [
        { term: '315.00', aliases: ['825.00', '315', '825'] },
        { term: '340.00', aliases: ['405.00', '195.00', '210.00'] },
        { term: 'C-03B', aliases: ['62.00', '28.00', '14', 'biometric'] },
        { term: '685.00', aliases: ['Sahyadri', 'Ind AS 24', 'R-05'] },
        { term: 'SA 705', aliases: ['SA 265', 'SA 240', '18.00'] },
      ],
      rubric: [
        {
          id: 'sa330-r1',
          criterion: 'Significant Dossier Conclusions & Quantified Bridges (R-01 ₹340 L, R-02 ₹405 L, R-04 +₹18 L -> PBT ₹315 L)',
          detail:
            'States exact year-end substantive responses and financial adjustments bridging Draft PBT ₹1,140 L down by ₹825 L to ₹315 L.',
          maxPoints: 7,
        },
        {
          id: 'sa330-r2',
          criterion: 'R-03 Payroll Fraud & Hidden C-03B Breakdown (EX-03 Paper Pass vs. EX-05 ₹62.00 L Failure)',
          detail:
            'Explains 25/25 paper biometric CSV compliance vs. 14 exited staff paid ₹28 L to 2 supervisor accounts + ₹34 L overtime.',
          maxPoints: 7,
        },
        {
          id: 'sa330-r3',
          criterion: 'R-05 MD RPT Override (₹685 L Sahyadri Alloys) & Lean Conclusions for R-06 / R-07 (₹1.80 L) / R-08 (₹42 L)',
          detail:
            'Mandates Ind AS 24 / Sec. 188 disclosure & recoverability check on R-05 while keeping Normal dossiers proportionate.',
          maxPoints: 6,
        },
        {
          id: 'sa330-r4',
          criterion: 'Overall SA 330 Strategy, SA 240/265 TCWG Escalation & SA 705 Reporting Verdict',
          detail:
            'Revokes C-03B reliance, escalates all SoD/override deficiencies to Audit Committee, and links refusal to SA 705 modification.',
          maxPoints: 5,
        },
      ],
      hints: {
        level1:
          'Organize cleanly across all 8 dossiers (R-01..R-08), highlight why C-03B failed in EX-05 despite passing EX-03, and show the ₹1,140 -> ₹315 L PBT bridge.',
        level2:
          'Include exact amounts: ₹340 L sales cut-off, ₹405 L inventory/NRV, ₹62 L payroll (₹28 L + ₹34 L), +₹18 L net purchases (−₹825 L total), ₹685 L Sahyadri Alloys, and ₹1.80 L immaterial R-07.',
        level3:
          'Link every exception to SA 330 ¶15/¶18/¶22, Ind AS 2/115/24, SA 240, SA 265 TCWG escalation, and SA 705 qualification.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'sa330-iss-01',
      title: 'Quantified Pre-Tax Misstatements Across R-01, R-02 & R-04 (−₹763.00 L + ₹62 L R-03 = −₹825.00 L)',
      summary:
        'Reversal of ₹340.00 L unshipped March invoices (INV-26-8948/8955 in EX-02), ₹405.00 L inventory shortage & OEM castings NRV impairment (EX-03), and +₹18.00 L net unrecorded Q4 purchases (₹130 L March GRNs − ₹112 L duplicate Koyna invoice in EX-02), pulling Adjusted PBT down to ₹315.00 L vs. ₹57.00 L Overall Materiality.',
      provingExhibitIds: ['sa330-ex-01', 'sa330-ex-02', 'sa330-ex-03'],
      standardReference: 'SA 330 ¶15 & ¶22, SA 501 ¶4, SA 505, Ind AS 2 & Ind AS 115 / AS 9',
      detectionCalculationIds: ['sa330-calc-01', 'sa330-calc-02', 'sa330-calc-03', 'sa330-calc-04'],
      detectionSampleIds: ['sa330-smp-02', 'sa330-smp-03', 'sa330-smp-04'],
    },
    {
      id: 'sa330-iss-02',
      title: 'Hidden Control Failure: C-03B Passed Paper TOC (EX-03) Yet Failed in Substantive Data (EX-05)',
      summary:
        'Control C-03B (locked daily biometric turnstile CSV exports) scored 25/25 clean in paper TOC testing (EX-03), yet matching Payroll NEFT advices against HR Exit settlements (EX-05) exposed 14 resigned workers still punched daily via supervisor-held cards receiving ₹28.00 L into 2 supervisor accounts plus ₹34.00 L fabricated overtime (₹62.00 L total).',
      provingExhibitIds: ['sa330-ex-03', 'sa330-ex-05'],
      standardReference: 'SA 330 ¶8, ¶10 & ¶18 · SA 240 · SA 265',
      detectionDecisionIds: ['sa330-dec-02'],
      detectionRequiredExhibitIds: ['sa330-ex-03', 'sa330-ex-05'],
      detectionSampleIds: ['sa330-smp-05'],
    },
    {
      id: 'sa330-iss-03',
      title: 'Undisclosed MD Override RPT (₹685.00 L Sahyadri Alloys) vs. Lean Discipline on R-06/R-07/R-08',
      summary:
        'MCA LLP-3 & benchmarking (EX-04) proved Sahyadri Alloys LLP (₹685.00 L tooling advance, zero dies) is owned 100% by MD relatives with ₹75.00 L above-market quotes and zero Audit Committee approval, whereas R-06 AD/JVs, R-07 ₹1.80 L gauges (3.16% of OM), and R-08 ₹42.00 L statutory dues stayed properly lean.',
      provingExhibitIds: ['sa330-ex-01', 'sa330-ex-03', 'sa330-ex-04'],
      standardReference: 'SA 330 ¶6–7, SA 320, SA 550 ¶18 & Ind AS 24 / Sec. 188',
      detectionDecisionIds: ['sa330-dec-01', 'sa330-dec-03'],
      detectionSampleIds: ['sa330-smp-01', 'sa330-smp-04'],
    },
  ],

  followUpQuestions: [
    {
      id: 'sa330-fu-01',
      question:
        'Why did Control C-03B pass 25/25 sample days in EX-03 yet still fail to prevent ₹28.00 L of ghost-worker payouts uncovered in EX-05, and which SA 330 rule explains this safeguard?',
      standardReference: 'SA 330 ¶8, ¶10 & ¶18 (Substantive Testing Regardless of Control Reliance)',
      suggestedAnswer:
        'EX-03 verified only that turnstile CSV exports were locked read-only and agreed to active payroll headcounts (IT/attribute reliability). It could not detect off-system physical collusion where supervisors held 14 exited workers’ cards and punched them daily. Matching bank NEFT accounts and HR exit dates in EX-05 exposed the fraud—proving why SA 330 ¶18 mandates substantive procedures for every material balance even when controls test well.',
    },
    {
      id: 'sa330-fu-02',
      question:
        'In R-04, why can the auditor NOT ignore Q4 manual purchase errors even though +₹130.00 L unrecorded March GRNs and −₹112.00 L duplicate Koyna billing net to only +₹18.00 L?',
      standardReference: 'SA 330 ¶15, SA 450 & SA 320 (Gross vs. Net Misstatements)',
      suggestedAnswer:
        'Although the net P&L impact is +₹18.00 L, the gross misstatements total ₹242.00 L (over 4× ₹57.00 L Overall Materiality), distort Trade Payables classification across individual vendors, and confirm systemic breakdown following Q4 disabling of the ERP 3-way match (C-04A) and unsegregated vendor onboarding (C-04B). Both gross errors must be corrected individually.',
    },
    {
      id: 'sa330-fu-03',
      question:
        'How should the audit team treat the ₹1.80 L workshop-gauge policy mismatch in R-07 compared to the ₹685.00 L Sahyadri Alloys LLP advance in R-05?',
      standardReference: 'SA 320 (Materiality) vs. SA 550 & SA 240 (Qualitative Materiality & RPTs)',
      suggestedAnswer:
        'At ₹1.80 L (3.16% of ₹57.00 L OM) with zero fraud indicators and 100% verified major capex (₹410.00 L), R-07 is immaterial and logged on the Schedule of Unadjusted Differences without blowing audit tokens. Conversely, R-05 involves ₹685.00 L (12× OM), direct MD management override bypassing the Audit Committee, undisclosed family ownership, and non-arm’s-length pricing—requiring full SA 550/Ind AS 24 disclosure, recoverability testing, and TCWG escalation.',
    },
  ],
};
