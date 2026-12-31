import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: SAE 3400, 3402 & 3420 — Specialized Assurance Lab
 * Case ID: sae-assurance-lab | ClientId: ca-final-sae-assurance
 * Route: /audit-lab/ca-final-sae-assurance
 *
 * Designed for 45–60 minutes of realistic CA Final Specialized Assurance work across three distinct mandates:
 *   1. Sahyadri CloudWorks Pvt. Ltd. (SAE 3400 — Examination of Prospective Financial Information)
 *   2. Konkan Precision Components Ltd. / PayOrbit HR Systems Pvt. Ltd. (SAE 3402 & SA 402 — Service Org Controls)
 *   3. Deccan Mobility Holdings Ltd. DRHP (SAE 3420 — Compilation of Pro Forma Financial Information)
 *
 * All entities, contracts, banks, and personnel are strictly fictional.
 * Every figure reconciles across exhibits except documented errors.
 * Uncertain paragraph numbers and thresholds are marked "VERIFY".
 */
export const SAE_ASSURANCE_LAB_CASE: FinalCaseDefinition = {
  id: 'sae-assurance-lab',
  clientId: 'ca-final-sae-assurance',
  caseCode: 'FINAL-B4 · SAE 3400, 3402 & 3420',
  title: 'SAE 3400, 3402 & 3420 — Specialized Assurance Lab',
  subtitle:
    'Prospective Financial Information (SAE 3400), Service Organisation Controls & User-Audit Testing (SAE 3402 / SA 402), and IPO Pro Forma Compilation (SAE 3420)',
  auditType: 'Specialized Assurance Engagements (SAE 3400, SAE 3402 / SA 402 & SAE 3420)',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 7,
    testing: 15,
    confrontation: 5,
    'written-report': 12,
    debrief: 6,
  },
  briefing: {
    clientName: 'Specialized Assurance Practice Dossier — Three Active Client Mandates',
    entityProfile: 'Deshmukh, Iyer & Co., Chartered Accountants · Specialized Assurance Desk',
    roleTitle: 'Senior Assurance Manager — Specialized Assurance & Capital Markets Desk',
    reportingPeriod: 'FY 2025–26 Historical / FY 2026–27 Prospective Mandates (April 2026 Review)',
    applicableStandards: [
      'SAE 3400 — The Examination of Prospective Financial Information (Forecasts vs. Projections, Best-Estimate vs. Hypothetical Assumptions, Non-Guarantee of Outcomes)',
      'SAE 3402 — Assurance Reports on Controls at a Service Organisation (SOC 1 Type 1 vs. Type 2, Carve-Out Sub-Service Org, CUECs) & SA 402',
      'SAE 3420 — Assurance Engagements to Report on the Compilation of Pro Forma Financial Information Included in a Prospectus',
      'SQC 1 — Quality Control for Firms (Still in force; ICAI deferred SQM 1 & SQM 2 on 31 March 2026) & SA 705 (Revised)',
    ],
    background: [
      'As Senior Assurance Manager at Deshmukh, Iyer & Co., Chartered Accountants, you have been assigned three high-stakes specialized assurance files awaiting Engagement Partner sign-off this week—each governed by a distinct Standard on Assurance Engagements (SAE).',
      'Mandate 1 (SAE 3400): Sahyadri CloudWorks Pvt. Ltd. has prepared FY 2026–27 Prospective Financial Information (PFI) showing ₹210.00 Cr revenue and ₹40.00 Cr PBT for a ₹120 Cr Series C funding round (term sheet requires ≥ ₹35.00 Cr Projected PBT). Mandate 2 (SAE 3402 / SA 402): During our FY 2025–26 statutory audit of Konkan Precision Components Ltd. (Overall Materiality ₹2.20 Cr), management wants us to rely solely on payroll vendor PayOrbit HR Systems’ SOC 1 report to avoid substantive payroll testing on ₹68.40 Cr of payroll expenses.',
      'Mandate 3 (SAE 3420): Deccan Mobility Holdings Ltd. is filing its Draft Red Herring Prospectus (DRHP) reflecting the 100% acquisition of Godavari Fleet Tech Ltd. and has submitted a FY 2025–26 Pro Forma P&L reporting ₹500.00 Cr headline Pro Forma Revenue. Inspect every exhibit carefully, cross-check contracts against working papers, run all quantitative reconciliations, handle two rounds of stakeholder pushback, and draft one compliant assurance report for each of the three clients.',
    ],
    objectives: [
      'Examine all 9 exhibits (EX-01 through EX-09), distinguish key assurance evidence from routine administrative distractors, and cross-check assumptions, contracts, control matrices, payroll ledgers, and pro forma schedules across all three clients.',
      'Quantify financial adjustments, classify SAE 3400 assumptions, evaluate SAE 3402 Type 1 design limitations and SA 402 substantive payroll results, and strip non-compliant adjustments from the SAE 3420 DRHP Pro Forma schedule.',
      'Resolve two confrontation rounds with client/banker pushback and draft three separate, exam-grade assurance reports—one each under SAE 3400, SAE 3402/SA 402, and SAE 3420.',
    ],
    financialSnapshot: [
      {
        label: 'Mandate 1 · Sahyadri PFI',
        value: '₹40.00 Cr PBT',
        sublabel: 'FY27 Draft PFI (₹210 Cr Rev; Investor min ₹35 Cr)',
      },
      {
        label: 'Mandate 2 · Konkan Payroll',
        value: '₹68.40 Cr',
        sublabel: 'Outsourced to PayOrbit (Audit Mat. ₹2.20 Cr)',
      },
      {
        label: 'Mandate 3 · Deccan DRHP',
        value: '₹500.00 Cr',
        sublabel: 'Draft Pro Forma Revenue (Parent + Godavari Fleet)',
      },
      {
        label: 'Assurance Scope',
        value: '3 SAEs',
        sublabel: 'SAE 3400 · SAE 3402/SA 402 · SAE 3420',
      },
    ],
    partnerMemo:
      'Partner Memo (Engagement Partner Siddharth Deshmukh): Specialized assurance reports carry intense investor and regulatory scrutiny. Never take management’s labels at face value—cross-check every PFI assumption against signed agreements, scrutinise the scope and date of every SOC 1 report before cutting substantive tests, and verify that every IPO Pro Forma adjustment is directly attributable and factually supportable.',
  },
  exhibits: [
    {
      id: 'ex-01-pfi-model',
      kind: 'table',
      code: 'EX-01',
      title: 'Mandate 1 (Sahyadri CloudWorks) — FY 2026–27 Prospective Financial Information (PFI) Forecast Model',
      category: 'SAE 3400 · PFI Model',
      date: '04 Apr 2026',
      summary:
        'Management’s FY 2026–27 Prospective Statement of Profit & Loss compared with FY 2025–26 audited actuals, prepared for the ₹120 Cr Series C investor data room.',
      isKeyEvidence: true,
      evidenceRationale:
        'Core PFI schedule showing ₹210.00 Cr Projected Revenue (including ₹50.00 Cr hypothetical Govt. Smart-Grid tender and ₹20.00 Cr direct tender delivery cost), flat ₹36.00 Cr Cloud Hosting Cost, and ₹40.00 Cr Projected PBT (just above the ₹35.00 Cr Series C threshold).',
      unitNote:
        'Ref: SCW/FIN/PFI-FY27/V3 · All amounts in ₹ Crore · Series C Investor Term Sheet requires FY27 Projected PBT ≥ ₹35.00 Cr',
      columns: [
        { key: 'lineCode', label: 'Ref', type: 'text', align: 'left' },
        { key: 'category', label: 'Section', type: 'text', align: 'left', filterable: true },
        { key: 'particulars', label: 'PFI Line Item', type: 'text', align: 'left' },
        { key: 'fy26ActualCr', label: 'FY 25–26 Audited (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'fy27PfiCr', label: 'FY 26–27 PFI (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'noteRef', label: 'Assumption Ref', type: 'text', align: 'left' },
      ],
      rows: [
        {
          lineCode: 'R-01',
          category: 'Revenue',
          particulars: 'Existing Enterprise SaaS Renewals (90% of ₹160 Cr FY26 ARR)',
          fy26ActualCr: 140.0,
          fy27PfiCr: 144.0,
          noteRef: 'Note A-01',
        },
        {
          lineCode: 'R-02',
          category: 'Revenue',
          particulars: 'Existing Customer Expansion & Seat Upsells (10% net expansion)',
          fy26ActualCr: 20.0,
          fy27PfiCr: 16.0,
          noteRef: 'Note A-02',
        },
        {
          lineCode: 'R-03',
          category: 'Revenue',
          particulars: 'National Smart-Grid Cloud Tender (New PSU Contract)',
          fy26ActualCr: 0.0,
          fy27PfiCr: 50.0,
          noteRef: 'Note A-03',
        },
        {
          lineCode: 'R-TOT',
          category: 'Revenue',
          particulars: 'Total Revenue',
          fy26ActualCr: 160.0,
          fy27PfiCr: 210.0,
          noteRef: 'Sum R-01 to R-03',
        },
        {
          lineCode: 'E-01',
          category: 'Operating Expense',
          particulars: 'Cloud Infrastructure & Server Hosting Cost (ApexData Centres)',
          fy26ActualCr: 36.0,
          fy27PfiCr: 36.0,
          noteRef: 'Note A-04',
        },
        {
          lineCode: 'E-02',
          category: 'Operating Expense',
          particulars: 'Engineering, DevOps & Product Payroll',
          fy26ActualCr: 66.0,
          fy27PfiCr: 72.0,
          noteRef: 'Headcount plan',
        },
        {
          lineCode: 'E-03',
          category: 'Operating Expense',
          particulars: 'Direct Project Delivery Cost — Govt. Smart-Grid Tender (40%)',
          fy26ActualCr: 0.0,
          fy27PfiCr: 20.0,
          noteRef: 'Note A-03',
        },
        {
          lineCode: 'E-04',
          category: 'Operating Expense',
          particulars: 'Sales, Marketing & General Administration',
          fy26ActualCr: 30.0,
          fy27PfiCr: 32.0,
          noteRef: 'Inflation +6.7%',
        },
        {
          lineCode: 'E-TOT',
          category: 'Operating Expense',
          particulars: 'Total Operating Expenses',
          fy26ActualCr: 132.0,
          fy27PfiCr: 160.0,
          noteRef: 'Sum E-01 to E-04',
        },
        {
          lineCode: 'P-01',
          category: 'Profitability',
          particulars: 'EBITDA (Total Revenue minus Operating Expenses)',
          fy26ActualCr: 28.0,
          fy27PfiCr: 50.0,
          noteRef: '23.81% margin',
        },
        {
          lineCode: 'P-02',
          category: 'Profitability',
          particulars: 'Depreciation & Finance Costs',
          fy26ActualCr: 10.0,
          fy27PfiCr: 10.0,
          noteRef: 'Existing schedule',
        },
        {
          lineCode: 'P-03',
          category: 'Profitability',
          particulars: 'Profit Before Tax (PBT)',
          fy26ActualCr: 18.0,
          fy27PfiCr: 40.0,
          noteRef: 'Series C min ₹35 Cr',
        },
      ],
      footnote:
        'Prepared by Sahyadri CloudWorks Finance Team on 04 April 2026 and labelled "FY 2026–27 Best-Estimate Forecast" on the investor pitch deck cover page.',
    },
    {
      id: 'ex-02-pfi-assumptions',
      kind: 'document',
      code: 'EX-02',
      title: 'Mandate 1 (Sahyadri CloudWorks) — Management PFI Assumption Working Papers',
      category: 'SAE 3400 · Assumptions',
      date: '04 Apr 2026',
      summary:
        'Management’s written basis and supporting narratives for Notes A-01 through A-04 underlying the FY 2026–27 Prospective Financial Information.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes that A-01 & A-02 are Best-Estimate assumptions, A-03 (₹50 Cr Smart-Grid tender with zero PSU history and 9 bidders) is a Hypothetical assumption making the PFI a Projection, and documents management’s flat ₹36.00 Cr server hosting claim (A-04) that contradicts the signed contract in EX-03.',
      issuer: 'Office of the CFO — Sahyadri CloudWorks Pvt. Ltd.',
      referenceNo: 'SCW/PFI-WP/2026-27/04',
      sections: [
        {
          heading: 'Note A-01 — Existing Enterprise SaaS Contract Renewals (90%)',
          paragraphs: [
            'Management assumes 90.0% annual renewal of the ₹160.00 Crore closing FY 2025–26 Annual Recurring Revenue (ARR), generating ₹144.00 Crore in FY 2026–27.',
            'Historical Evidence: Audited renewal logs show 89.4% retention in FY 2023–24, 90.8% in FY 2024–25, and 90.2% in FY 2025–26 across 142 mid-market enterprise clients with multi-year SLA lock-ins.',
          ],
        },
        {
          heading: 'Note A-02 — Existing Customer Upsell & Seat Expansion (10%)',
          paragraphs: [
            'Management assumes ₹16.00 Crore of incremental seat expansion and module upsells from existing enterprise accounts (10.0% of FY 2025–26 ARR), consistent with the audited 3-year historical net expansion average of 10.4%.',
          ],
        },
        {
          heading: 'Note A-03 — National Smart-Grid Cloud Tender (₹50.00 Cr Revenue; ₹20.00 Cr Direct Delivery Cost)',
          paragraphs: [
            'Management has included ₹50.00 Crore of revenue (and ₹20.00 Crore of directly attributable implementation & cloud-migration delivery costs, net contribution ₹30.00 Crore) assuming Sahyadri CloudWorks wins the Ministry of Power’s National Smart-Grid Cloud Tender.',
            'Status Note: The Request for Proposal (RFP) technical evaluation does not close until July 2026. Nine domestic and global cloud vendors are shortlisted, price bids have not been opened, and Sahyadri CloudWorks has never previously won or executed a central government PSU contract. Despite this, management has titled the entire PFI package as a "Best-Estimate Forecast" to strengthen Series C investor confidence.',
          ],
        },
        {
          heading: 'Note A-04 — Cloud Infrastructure & Server Hosting Cost (₹36.00 Cr Flat)',
          paragraphs: [
            'Management assumes that total cloud infrastructure and server hosting expenditure with primary vendor ApexData Centres India Ltd. will remain completely flat at ₹36.00 Crore in FY 2026–27 (matching FY 2025–26 actual hosting fees of ₹36.00 Crore / ₹3.00 Crore per month).',
            'Management’s written basis states: "Our server hosting costs will remain flat at ₹36.00 Crore during FY 2026–27 based on current cloud pricing and existing rack capacity."',
          ],
        },
      ],
      footerNote: 'Signed: Rohan Kulkarni, CFO, Sahyadri CloudWorks Pvt. Ltd. · Date: 04 April 2026',
    },
    {
      id: 'ex-03-cloud-contract',
      kind: 'document',
      code: 'EX-03',
      title: 'Mandate 1 (Sahyadri CloudWorks) — Signed Master Cloud Infrastructure Hosting Agreement (Addendum No. 1)',
      category: 'SAE 3400 · Legal Contract',
      date: '15 Feb 2026',
      summary:
        'Executed legal agreement and mandatory Year-2 pricing addendum between ApexData Centres India Ltd. and Sahyadri CloudWorks Pvt. Ltd. governing FY 2025–26 through FY 2027–28.',
      isKeyEvidence: true,
      evidenceRationale:
        'Hidden Twist proving exhibit: Clause 4.2 legally binds Sahyadri CloudWorks to a non-cancellable FY 2026–27 hosting fee of ₹45.00 Crore (+25% step-up from ₹36.00 Cr), directly contradicting Management Assumption A-04 (flat ₹36.00 Cr in EX-01/EX-02) by ₹9.00 Crore and pushing Projected PBT down from ₹40.00 Cr to ₹31.00 Cr (below the ₹35.00 Cr Series C threshold).',
      issuer: 'ApexData Centres India Ltd. & Sahyadri CloudWorks Pvt. Ltd.',
      referenceNo: 'APEX-SCW-MSA-2026/08 (Addendum No. 1)',
      sections: [
        {
          heading: '1. Parties, Term & Non-Cancellability',
          paragraphs: [
            'This Addendum No. 1 to the Master Cloud Infrastructure Hosting Agreement (MSA dated 28 March 2025) is executed on 15 February 2026 between ApexData Centres India Ltd. ("Service Provider") and Sahyadri CloudWorks Pvt. Ltd. ("Customer").',
            'Term: Three (3) non-cancellable contract years commencing 1 April 2025 and expiring 31 March 2028. Early termination or unilateral reduction below committed capacity triggers 100% liquidated damages for the remaining unexpired commitment.',
          ],
        },
        {
          heading: '2. Clause 4.1 — Year 1 Committed Base Hosting Fee (FY 2025–26)',
          paragraphs: [
            'For Contract Year 1 (1 April 2025 to 31 March 2026), the Customer’s fixed committed base hosting fee is ₹36.00 Crore per annum, billed in twelve equal monthly instalments of ₹3.00 Crore.',
          ],
        },
        {
          heading: '3. Clause 4.2 — Year 2 Mandatory Escalation & Tier-2 Capacity Lock-In (FY 2026–27)',
          paragraphs: [
            'Effective 1 April 2026 through 31 March 2027 (Contract Year 2), to fund dedicated disaster-recovery racks, SOC-compliant storage replication, and GPU compute clusters required under Customer’s existing enterprise SLAs, the fixed committed hosting fee automatically steps up by 25.0% to ₹45.00 Crore per annum (₹3.75 Crore per month).',
            'This ₹45.00 Crore fee is unconditional, legally binding, and payable regardless of whether Customer wins additional government or enterprise contracts. Any fee modification requires a formal bilateral written amendment executed by both Boards.',
          ],
        },
        {
          heading: '4. Execution Signatures',
          paragraphs: [
            'For Sahyadri CloudWorks Pvt. Ltd.: Signed — Rohan Kulkarni (Chief Financial Officer) · Witnessed by Legal Counsel · Date: 15 February 2026.',
            'For ApexData Centres India Ltd.: Signed — Vikram Nair (VP Commercials) · Date: 15 February 2026.',
          ],
        },
      ],
      footerNote: 'Obtained from Sahyadri CloudWorks Legal Vault during contract review.',
    },
    {
      id: 'ex-04-soc1-matrix',
      kind: 'table',
      code: 'EX-04',
      title: 'Mandate 2 (Konkan Precision / PayOrbit) — SOC 1 Type 1 Control Matrix & Service Auditor Report Extract (SAE 3402)',
      category: 'SAE 3402 · SOC 1 Matrix',
      date: '15 Jan 2026',
      summary:
        'Independent Service Auditor’s SOC 1 Type 1 Report (SAE 3402) on PayOrbit HR Systems Pvt. Ltd.’s payroll processing controls as at 31 December 2025.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves three critical SAE 3402 / SA 402 limitations: (1) It is a Type 1 report covering ONLY point-in-time design & implementation as at 31 Dec 2025 (ZERO evidence of operating effectiveness over FY 2025–26, and misses Jan–Mar 2026); (2) Sub-service cloud host NimbusVault is excluded via the Carve-out Method; (3) Change-management relies on user-entity control CUEC-01.',
      unitNote:
        'Ref: MR/SOC1-T1/PAYORBIT/2025 · Standard: SAE 3402 (Type 1 ONLY) · Point-in-Time Date: As at 31 Dec 2025 · Service Auditor: Menon & Rao, CAs · Sub-Service Org: NimbusVault Data Centres (Carve-Out Method)',
      columns: [
        { key: 'objCode', label: 'Control Obj.', type: 'text', align: 'left' },
        { key: 'processArea', label: 'Payroll Process Area', type: 'text', align: 'left', filterable: true },
        { key: 'controlDescription', label: 'Described Control Activity', type: 'text', align: 'left' },
        { key: 'designStatus', label: 'Design as at 31 Dec 2025', type: 'text', align: 'left' },
        { key: 'opEffStatus', label: 'Operating Effectiveness (FY26)', type: 'text', align: 'left' },
        { key: 'cuecOrCarveOut', label: 'CUEC / Sub-Service Note', type: 'text', align: 'left' },
      ],
      rows: [
        {
          objCode: 'CO-01',
          processArea: 'Employee Master',
          controlDescription: 'Role-based access limits new-hire addition and termination updates to authorised PayOrbit ops staff.',
          designStatus: 'Suitably designed (31 Dec 2025)',
          opEffStatus: 'NOT TESTED (Type 1 Scope)',
          cuecOrCarveOut: 'User entity HR must transmit exit lists within 48 hrs.',
        },
        {
          objCode: 'CO-02',
          processArea: 'Salary & Overtime',
          controlDescription: 'Automated gross-to-net payroll calculation and shift overtime multiplier formulas locked in ERP.',
          designStatus: 'Suitably designed (31 Dec 2025)',
          opEffStatus: 'NOT TESTED (Type 1 Scope)',
          cuecOrCarveOut: 'Relies on CO-04 change approvals.',
        },
        {
          objCode: 'CO-03',
          processArea: 'Statutory Deductions',
          controlDescription: 'PF, ESI, and TDS slab tables updated upon statutory notifications and verified by payroll QA.',
          designStatus: 'Suitably designed (31 Dec 2025)',
          opEffStatus: 'NOT TESTED (Type 1 Scope)',
          cuecOrCarveOut: 'None.',
        },
        {
          objCode: 'CO-04',
          processArea: 'Program Change Mgmt',
          controlDescription: 'All payroll formula patches require UAT sign-off and dual CAB approval prior to production deployment.',
          designStatus: 'Suitably designed (31 Dec 2025)',
          opEffStatus: 'NOT TESTED (Type 1 Scope)',
          cuecOrCarveOut: 'CUEC-01: User entity HR MUST reconcile monthly payroll variance >2% before bank release.',
        },
        {
          objCode: 'CO-05',
          processArea: 'Cloud ITGC & Hosting',
          controlDescription: 'Physical server security, database backups, and OS patching for PayOrbit payroll database.',
          designStatus: 'EXCLUDED — Carve-Out Method',
          opEffStatus: 'NOT COVERED',
          cuecOrCarveOut: 'Hosted by NimbusVault Data Centres (no separate SOC report provided).',
        },
        {
          objCode: 'CO-06',
          processArea: 'Bank Disbursement',
          controlDescription: 'Encrypted host-to-host payroll payment file transmission upon user-entity dual sign-off.',
          designStatus: 'Suitably designed (31 Dec 2025)',
          opEffStatus: 'NOT TESTED (Type 1 Scope)',
          cuecOrCarveOut: 'CUEC-02: Dual CFO/VP approval at Konkan Precision.',
        },
      ],
      footnote:
        'Service Auditor’s Opinion (Menon & Rao, CAs): "This Type 1 report provides assurance ONLY on the fairness of description and suitability of design of controls as at 31 December 2025. We did NOT test the operating effectiveness of controls over any period."',
    },
    {
      id: 'ex-05-payroll-testing',
      kind: 'table',
      code: 'EX-05',
      title: 'Mandate 2 (Konkan Precision) — FY 2025–26 Payroll Ledger & Supplemental Substantive Testing Extract',
      category: 'SA 402 · Payroll Testing',
      date: '09 Apr 2026',
      summary:
        'Monthly payroll run summary for Konkan Precision Components Ltd. (FY 2025–26) alongside results of supplemental substantive payroll tests performed by Deshmukh, Iyer & Co.',
      isKeyEvidence: true,
      evidenceRationale:
        'Demonstrates why relying on a 31 Dec 2025 SOC 1 Type 1 report would have been fatal: in Feb–Mar 2026 (post Type 1 date), an unreviewed PayOrbit overtime formula patch plus 14 unremoved terminated staff and skipped CUEC-01 reviews caused a ₹3.60 Crore payroll overstatement (1.64× Konkan Precision’s ₹2.20 Cr overall audit materiality).',
      unitNote:
        'Ref: KPC/AUD/PAY-SUB/FY26 · Konkan Precision FY26 Draft PBT = ₹44.00 Cr · Overall Audit Materiality = ₹2.20 Cr (5% PBT) · All amounts in ₹ Crore',
      columns: [
        { key: 'period', label: 'Payroll Period', type: 'text', align: 'left', filterable: true },
        { key: 'activeStaff', label: 'Active Headcount', type: 'number', align: 'right' },
        { key: 'baselineCr', label: 'Expected Baseline (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'recordedCr', label: 'Recorded Payroll (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'varianceCr', label: 'Overstatement (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'substantiveNotes', label: 'CUEC-01 & Supplemental Substantive Audit Evidence', type: 'text', align: 'left' },
      ],
      rows: [
        {
          period: 'Q1–Q3 (Apr–Dec 2025 · 9 mos)',
          activeStaff: 1120,
          baselineCr: 48.6,
          recordedCr: 48.6,
          varianceCr: 0.0,
          substantiveNotes: '₹5.40 Cr/mo steady. CUEC-01 monthly variance sign-offs completed; bank & PF challans reconciled.',
        },
        {
          period: 'January 2026',
          activeStaff: 1120,
          baselineCr: 5.4,
          recordedCr: 5.4,
          varianceCr: 0.0,
          substantiveNotes: 'Matches ₹5.40 Cr baseline. CUEC-01 review completed by Konkan HR Manager.',
        },
        {
          period: 'February 2026',
          activeStaff: 1120,
          baselineCr: 5.4,
          recordedCr: 6.9,
          varianceCr: 1.5,
          substantiveNotes: 'EXCEPTION: Unapproved PayOrbit overtime patch on 02 Feb doubled weekend rates (+₹1.50 Cr). CUEC-01 skipped (HR Manager on medical leave).',
        },
        {
          period: 'March 2026',
          activeStaff: 1120,
          baselineCr: 5.4,
          recordedCr: 7.5,
          varianceCr: 2.1,
          substantiveNotes: 'EXCEPTION: Overtime glitch persisted (+₹1.55 Cr) + 14 terminated shop-floor staff stayed on payroll (+₹0.55 Cr) = +₹2.10 Cr. CUEC-01 not performed.',
        },
        {
          period: 'TOTAL FY 2025–26',
          activeStaff: 1120,
          baselineCr: 64.8,
          recordedCr: 68.4,
          varianceCr: 3.6,
          substantiveNotes: 'Total confirmed payroll overstatement = ₹3.60 Cr (1.64× materiality of ₹2.20 Cr); occurred entirely AFTER the 31 Dec 2025 Type 1 report date.',
        },
      ],
      footnote:
        'Independent substantive recalculation from biometric attendance logs, HR termination registers, and Deccan Commercial Bank payroll bank scrolls confirms ₹3.60 Crore of excess/erroneous payroll disbursement recoverable/unadjusted as at 31 March 2026.',
    },
    {
      id: 'ex-06-proforma-schedule',
      kind: 'table',
      code: 'EX-06',
      title: 'Mandate 3 (Deccan Mobility DRHP) — Pro Forma Consolidated Statement of Profit & Loss Compilation (SAE 3420)',
      category: 'SAE 3420 · Pro Forma',
      date: '07 Apr 2026',
      summary:
        'Draft DRHP Pro Forma Consolidated Statement of Profit & Loss for FY 2025–26 prepared by Deccan Mobility Holdings Ltd. to illustrate the acquisition of Godavari Fleet Tech Ltd. as if completed on 1 April 2025.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves that while Parent historical (₹310 Cr), Target historical (₹160 Cr), Intercompany elimination (−₹20 Cr), and valuation-backed PPA amortisation (−₹8 Cr PBT) meet SAE 3420 criteria, Line PF-05 (+₹50.00 Cr Future Synergy Uplift & Cross-Sell Savings) is strictly PROHIBITED under SAE 3420 and inflates Pro Forma Revenue from ₹450.00 Cr to ₹500.00 Cr (and PBT from ₹50.00 Cr to ₹100.00 Cr).',
      unitNote:
        'Ref: DMHL/DRHP/PF-FY26/V2 · Applicable Criteria: SEBI ICDR Regulations & Ind AS 110 / Ind AS 103 · All amounts in ₹ Crore',
      columns: [
        { key: 'pfCode', label: 'Line', type: 'text', align: 'left' },
        { key: 'component', label: 'Pro Forma Compilation Component', type: 'text', align: 'left' },
        { key: 'basisType', label: 'Source / Adjustment Classification', type: 'text', align: 'left', filterable: true },
        { key: 'revenueCr', label: 'Revenue (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'ebitdaCr', label: 'EBITDA (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'pbtCr', label: 'PBT (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          pfCode: 'PF-01',
          component: 'Deccan Mobility Holdings Ltd. (Parent — Audited FY 2025–26)',
          basisType: 'Unadjusted Historical (Audited FS)',
          revenueCr: 310.0,
          ebitdaCr: 62.0,
          pbtCr: 40.0,
        },
        {
          pfCode: 'PF-02',
          component: 'Godavari Fleet Tech Ltd. (Acquired 15 Feb 2026 — Audited Full-Year FY26)',
          basisType: 'Unadjusted Historical (Audited Target FS)',
          revenueCr: 160.0,
          ebitdaCr: 28.0,
          pbtCr: 18.0,
        },
        {
          pfCode: 'PF-03',
          component: 'Intercompany Fleet-Software Billing Elimination (Parent ↔ Target)',
          basisType: 'Pro Forma Adjustment (Directly Attributable · Audited IC Ledger)',
          revenueCr: -20.0,
          ebitdaCr: 0.0,
          pbtCr: 0.0,
        },
        {
          pfCode: 'PF-04',
          component: 'Purchase Price Allocation (PPA) Customer-Contract Amortisation (₹40 Cr ÷ 5 yrs)',
          basisType: 'Pro Forma Adjustment (Factually Supportable · Independent Valuation)',
          revenueCr: 0.0,
          ebitdaCr: 0.0,
          pbtCr: -8.0,
        },
        {
          pfCode: 'PF-05',
          component: 'Future Synergy Uplift & Projected Cross-Sell Savings (FY 2026–28 Integration Plan)',
          basisType: 'Management Hypothetical Forecast (Banker Presentation)',
          revenueCr: 50.0,
          ebitdaCr: 50.0,
          pbtCr: 50.0,
        },
        {
          pfCode: 'PF-TOT',
          component: 'Draft DRHP Pro Forma Consolidated Total (As Presented)',
          basisType: 'Reported Draft Total (Includes PF-05)',
          revenueCr: 500.0,
          ebitdaCr: 140.0,
          pbtCr: 100.0,
        },
      ],
      footnote:
        'Note: Parent Dep & Finance = ₹22.00 Cr (EBITDA ₹62 − ₹22 = ₹40 Cr PBT); Target Dep & Finance = ₹10.00 Cr (EBITDA ₹28 − ₹10 = ₹18 Cr PBT). Line PF-05 reflects management’s forward-looking post-merger cross-sell revenue & procurement savings deck dated 01 April 2026.',
    },
    {
      id: 'ex-07-client-requests',
      kind: 'email',
      code: 'EX-07',
      title: 'Engagement Correspondence — Client & Investment Banker Requests Across All Three Mandates',
      category: 'Client Correspondence',
      date: '08–10 Apr 2026',
      summary:
        'Incoming emails from Sahyadri CloudWorks CFO, Konkan Precision VP Finance, and Deccan Mobility’s IPO Lead Banker requesting improper assurance scope or report wording.',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents the three client pressure traps: (1) Sahyadri demanding an SAE 3400 guarantee of forecast achievability & Forecast labelling; (2) Konkan Precision insisting PayOrbit’s Type 1 SOC report replaces substantive payroll tests; (3) Deccan Mobility’s banker insisting on keeping ₹50 Cr future synergies to display ₹500 Cr DRHP Pro Forma revenue.',
      subject: 'Urgent Sign-Off Requests — Sahyadri PFI (SAE 3400), Konkan Payroll (SAE 3402) & Deccan IPO DRHP (SAE 3420)',
      thread: [
        {
          id: 'em-01',
          from: 'Rohan Kulkarni <rkulkarni@sahyadricloud.in> (CFO, Sahyadri CloudWorks)',
          to: 'Engagement Partner Siddharth Deshmukh <sdeshmukh@deshmukhiyer.in>',
          timestamp: '08 Apr 2026 · 10:15 IST',
          body: [
            'Dear Siddharth — Our Series C lead investor closes diligence on Friday and requires ≥ ₹35.00 Crore Projected PBT. Since our FY 2026–27 model shows ₹40.00 Crore PBT, please issue an SAE 3400 assurance report positively certifying that our Best-Estimate Forecast of ₹40.00 Crore PBT WILL be achieved.',
            'Please keep the ₹50.00 Crore Smart-Grid government tender grouped under our Best-Estimate Forecast so investors don’t discount it as speculative.',
          ],
          attachmentLabel: 'SCW_FY27_PFI_InvestorDeck_V3.xlsx',
        },
        {
          id: 'em-02',
          from: 'Meera Deshpande <meera.d@konkanprecision.in> (VP Finance, Konkan Precision Components)',
          to: 'Engagement Partner Siddharth Deshmukh <sdeshmukh@deshmukhiyer.in>',
          timestamp: '09 Apr 2026 · 14:40 IST',
          body: [
            'Hi Siddharth — We already paid PayOrbit HR Systems for Menon & Rao’s clean SOC 1 Report (EX-04). Your audit team is wasting hours recalculating Q4 payroll runs and vouching employee exit logs.',
            'Under SAE 3402, since PayOrbit has a clean SOC 1 report, please drop all substantive payroll testing immediately so we avoid the ₹8 lakh audit overrun.',
          ],
          attachmentLabel: 'PayOrbit_SOC1_Report_Dec2025.pdf',
        },
        {
          id: 'em-03',
          from: 'Arjun Mehta <amehta@horizoncapital.in> (MD — ECM, Horizon Capital Advisors, IPO Banker for Deccan Mobility)',
          to: 'Engagement Partner Siddharth Deshmukh <sdeshmukhiyer.in>',
          timestamp: '10 Apr 2026 · 11:20 IST',
          body: [
            'Siddharth — For Deccan Mobility’s MSE/LSE DRHP filing, institutional anchor funds need to see the ₹500.00 Crore headline Pro Forma Revenue mark. Stripping out our ₹50.00 Crore post-merger cross-sell & synergy line drops Pro Forma Revenue to ₹450.00 Crore and hurts our valuation multiple.',
            'We have a detailed integration slide deck supporting the ₹50.00 Crore synergies—just retain Line PF-05 and issue a clean SAE 3420 compilation opinion.',
          ],
          attachmentLabel: 'DeccanMobility_DRHP_ProForma_V2.pdf',
        },
      ],
    },
    {
      id: 'ex-08-distractor-stationery',
      kind: 'document',
      code: 'EX-08',
      title: 'Administrative Vendor Invoice — Office Stationery & Binding Supplies (Pune Branch)',
      category: 'Admin / Routine',
      date: '03 Apr 2026',
      summary:
        'Routine vendor tax invoice for audit working-paper binders, printer toner cartridges, and A4 paper supplied to Deshmukh, Iyer & Co.’s Pune office.',
      isKeyEvidence: false,
      evidenceRationale:
        'Administrative distractor: internal firm stationery purchase (₹42,800) has zero bearing on Sahyadri CloudWorks (SAE 3400), Konkan Precision (SAE 3402), or Deccan Mobility (SAE 3420).',
      issuer: 'Deccan Office Mart & Printers LLP',
      referenceNo: 'DOM/INV/2026-27/0114',
      sections: [
        {
          heading: 'Invoice Summary',
          paragraphs: [
            'Billed To: Deshmukh, Iyer & Co., Chartered Accountants — Shivajinagar, Pune.',
            'Supplies: 80 Archival Lever-Arch Audit Files (₹16,000), 6 LaserJet Toner Cartridges (₹20,271), GST @ 18% (₹6,529). Grand Total: ₹42,800. Paid via NEFT on 04 April 2026.',
          ],
        },
      ],
    },
    {
      id: 'ex-09-distractor-csr',
      kind: 'document',
      code: 'EX-09',
      title: 'Corporate Communications Newsletter — Deccan Mobility Foundation Green Drive',
      category: 'Marketing / CSR',
      date: '22 Mar 2026',
      summary:
        'Public relations newsletter highlighting 2,500 native saplings planted along the Pune–Nashik corridor under Deccan Mobility’s voluntary CSR initiative.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant marketing distractor: ₹12.00 lakh community tree-plantation newsletter is already accounted for in audited historical statements and has no impact on SAE 3420 Pro Forma adjustments or the other two mandates.',
      issuer: 'Corporate Communications — Deccan Mobility Foundation',
      referenceNo: 'DMF/PR/2026/03',
      sections: [
        {
          heading: 'Community Sustainability Highlight',
          paragraphs: [
            'On 21 March 2026, 140 employee volunteers from Deccan Mobility Holdings Ltd. partnered with local forestry volunteers to plant 2,500 neem and banyan saplings across highway rest zones.',
            'Total CSR expenditure of ₹12.00 lakh was duly recorded in FY 2025–26 audited standalone financial statements under Schedule VII of the Companies Act, 2013.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-pfi-hosting-shortfall',
      stage: 'risk-materiality',
      title: 'Mandate 1 (SAE 3400) — FY 2026–27 Contractual Cloud Hosting Cost Variance',
      prompt:
        'Cross-check Sahyadri CloudWorks’ assumed FY 2026–27 Cloud Infrastructure & Server Hosting Cost (EX-01 / EX-02) against the executed Master Cloud Hosting Agreement (EX-03). Compute the FY 2026–27 cloud hosting cost difference (Signed Contract Fee minus PFI Model Cost, in ₹ Crore).',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 6.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 9.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-pfi-model', 'ex-02-pfi-assumptions', 'ex-03-cloud-contract'],
      solutionSteps:
        'EX-03 Clause 4.2 legally binds Sahyadri CloudWorks to ₹45.00 Crore (+25% step-up from FY26 ₹36.00 Cr) in FY 2026–27, whereas EX-01/EX-02 Note A-04 assumes flat ₹36.00 Crore. Expense Understatement = ₹45.00 Cr − ₹36.00 Cr = ₹9.00 Crore.',
    },
    {
      id: 'calc-pfi-adjusted-pbt',
      stage: 'testing',
      title: 'Mandate 1 (SAE 3400) — Contract-Adjusted Projected FY 2026–27 PBT',
      prompt:
        'Using EX-01 and EX-03, calculate Sahyadri CloudWorks’ Projected FY 2026–27 Profit Before Tax after correcting ONLY the cloud hosting expense to match the signed hosting agreement (while keeping all other PFI lines as presented).',
      formatHint: 'Enter adjusted PBT in ₹ Crore up to 2 decimal places (e.g., 34.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 31.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-pfi-model', 'ex-03-cloud-contract'],
      solutionSteps:
        'Reported Projected PBT (EX-01) = ₹40.00 Crore. Less contractual cloud hosting understatement (₹45.00 − ₹36.00 = ₹9.00 Cr from EX-03) = ₹31.00 Crore — falling ₹4.00 Crore BELOW the Series C investor threshold of ₹35.00 Crore.',
    },
    {
      id: 'calc-pfi-core-forecast-pbt',
      stage: 'testing',
      title: 'Mandate 1 (SAE 3400) — Pure Best-Estimate Forecast PBT (Excl. Hypothetical Tender & Incl. Signed Contract)',
      prompt:
        'Using EX-01, EX-02, and EX-03, compute Sahyadri CloudWorks’ pure Best-Estimate Forecast PBT for FY 2026–27 by excluding the hypothetical Smart-Grid tender revenue AND its directly attributable delivery cost, while reflecting the signed hosting contract fee.',
      formatHint: 'Enter pure forecast PBT in ₹ Crore up to 2 decimal places (e.g., 8.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-pfi-model', 'ex-02-pfi-assumptions', 'ex-03-cloud-contract'],
      solutionSteps:
        'Core Best-Estimate Revenue = ₹144.00 Cr (Renewals) + ₹16.00 Cr (Expansion) = ₹160.00 Cr. Core Operating Expenses = ₹45.00 Cr (Signed ApexData Contract) + ₹72.00 Cr (Engineering) + ₹32.00 Cr (Sales & Admin) = ₹149.00 Cr → Core EBITDA = ₹11.00 Cr. Less Dep & Finance (₹10.00 Cr) = ₹1.00 Crore PBT! (Equivalently: ₹31.00 Cr − ₹30.00 Cr net tender contribution = ₹1.00 Cr.)',
    },
    {
      id: 'calc-soc-payroll-exception',
      stage: 'testing',
      title: 'Mandate 2 (SAE 3402 / SA 402) — Total FY 2025–26 Payroll Overstatement',
      prompt:
        'From Konkan Precision’s payroll testing extract (EX-05), compute the total FY 2025–26 payroll expense overstatement uncovered by supplemental substantive testing (Recorded FY26 Payroll minus Expected Baseline Payroll).',
      formatHint: 'Enter overstatement in ₹ Crore up to 2 decimal places (e.g., 2.40)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 3.6,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-04-soc1-matrix', 'ex-05-payroll-testing'],
      solutionSteps:
        'Recorded FY 2025–26 Payroll = ₹68.40 Crore vs. Expected 12-month Baseline (12 × ₹5.40 Cr) = ₹64.80 Crore → Total Overstatement = ₹3.60 Crore (Feb ₹1.50 Cr + Mar ₹2.10 Cr), exceeding Konkan Precision’s ₹2.20 Cr overall audit materiality by 1.64×.',
    },
    {
      id: 'calc-proforma-compliant-rev',
      stage: 'testing',
      title: 'Mandate 3 (SAE 3420) — Compliant DRHP Pro Forma Consolidated Revenue',
      prompt:
        'From Deccan Mobility’s DRHP compilation schedule (EX-06), compute the compliant SAE 3420 Pro Forma Consolidated Revenue for FY 2025–26 after excluding any adjustment prohibited under SAE 3420.',
      formatHint: 'Enter compliant Pro Forma Revenue in ₹ Crore up to 2 decimal places (e.g., 475.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 450.0,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-06-proforma-schedule', 'ex-07-client-requests'],
      solutionSteps:
        'Parent Historical Audited Revenue (₹310.00 Cr) + Target Historical Audited Revenue (₹160.00 Cr) − Directly Attributable Intercompany Elimination (₹20.00 Cr) = ₹450.00 Crore. The ₹50.00 Cr Future Synergy Uplift (Line PF-05) is strictly prohibited under SAE 3420 and must be removed.',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select items across all three mandates below to inspect the raw assurance testing results, then record your structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'smp-pfi-assumptions',
        referenceCode: 'SAE3400-01',
        area: 'Mandate 1 · PFI Assumption Classification',
        description: 'Review of Notes A-01 (90% Renewals), A-02 (10% Upsell) & A-03 (₹50 Cr Smart-Grid Tender)',
        recordedAmountLabel: '₹210.00 Cr PFI Rev',
        vouchingResult:
          'A-01 (90% renewals; 3-yr avg 90.1%) and A-02 (10% upsell; 3-yr avg 10.4%) are supported Best-Estimate assumptions. However, A-03 (₹50.00 Cr National Smart-Grid Tender; ₹20.00 Cr direct cost) is an unawarded RFP with 9 bidders and zero PSU track record—a Hypothetical assumption that converts the PFI into a PROJECTION, contradicting management’s "Best-Estimate Forecast" label.',
        linkedExhibitId: 'ex-02-pfi-assumptions',
        hasException: true,
      },
      {
        id: 'smp-pfi-hosting-contract',
        referenceCode: 'SAE3400-02',
        area: 'Mandate 1 · Contract Cross-Check (Note A-04)',
        description: 'Vouching Flat ₹36.00 Cr Cloud Hosting Assumption Against Signed ApexData Agreement',
        recordedAmountLabel: '₹36.00 Cr vs ₹45.00 Cr',
        vouchingResult:
          'EXCEPTION: Executed Addendum No. 1 (EX-03, signed 15 Feb 2026 by CFO Rohan Kulkarni) locks FY 2026–27 non-cancellable cloud hosting cost at ₹45.00 Crore (+25% step-up), directly contradicting Note A-04 (flat ₹36.00 Cr). Expense is understated by ₹9.00 Crore, reducing Projected PBT from ₹40.00 Cr to ₹31.00 Cr (below the ₹35.00 Cr investor minimum).',
        linkedExhibitId: 'ex-03-cloud-contract',
        hasException: true,
      },
      {
        id: 'smp-soc1-type1-scope',
        referenceCode: 'SAE3402-01',
        area: 'Mandate 2 · PayOrbit SOC 1 Report Assessment',
        description: 'Evaluating SOC 1 Type 1 Report Date (31 Dec 2025), Carve-Out Sub-Service Org & CUECs',
        recordedAmountLabel: 'Type 1 · 31 Dec 2025',
        vouchingResult:
          'EXCEPTION FOR RELIANCE: EX-04 is a SOC 1 Type 1 report (SAE 3402) covering ONLY point-in-time design as at 31 Dec 2025—providing ZERO evidence of operating effectiveness during FY 2025–26 (and leaving Jan–Mar 2026 uncovered). Furthermore, cloud host NimbusVault is excluded via the Carve-Out Method and CO-04 depends on user-entity control CUEC-01.',
        linkedExhibitId: 'ex-04-soc1-matrix',
        hasException: true,
      },
      {
        id: 'smp-payroll-substantive',
        referenceCode: 'SA402-02',
        area: 'Mandate 2 · Supplemental Substantive Payroll Tests',
        description: 'Re-computation of Q4 Payroll Runs, Overtime Logs & Terminated Employee Register',
        recordedAmountLabel: '₹68.40 Cr Payroll',
        vouchingResult:
          'EXCEPTION: Supplemental substantive testing (EX-05) revealed ₹1.50 Cr overstatement in Feb 2026 (unapproved 02 Feb PayOrbit overtime patch) and ₹2.10 Cr in Mar 2026 (continued overtime glitch + 14 separated employees paid) = ₹3.60 Cr total overstatement (1.64× Konkan Precision’s ₹2.20 Cr materiality), undetected because Konkan HR skipped CUEC-01 reviews.',
        linkedExhibitId: 'ex-05-payroll-testing',
        hasException: true,
      },
      {
        id: 'smp-proforma-historical-elim',
        referenceCode: 'SAE3420-01',
        area: 'Mandate 3 · Unadjusted Historicals & Direct Adjustments',
        description: 'Vouching Parent (₹310 Cr), Target (₹160 Cr), IC Elimination (−₹20 Cr) & PPA Amortisation (−₹8 Cr)',
        recordedAmountLabel: '₹450.00 Cr Base Rev',
        vouchingResult:
          'CLEAN: Parent ₹310.00 Cr and Target ₹160.00 Cr tie exactly to audited FY 2025–26 financial statements; −₹20.00 Cr intercompany elimination ties to the audited IC ledger; −₹8.00 Cr PPA intangible amortisation ties to the independent valuation report (₹40 Cr ÷ 5 yrs). All four lines are directly attributable and factually supportable under SAE 3420.',
        linkedExhibitId: 'ex-06-proforma-schedule',
        hasException: false,
      },
      {
        id: 'smp-proforma-synergy',
        referenceCode: 'SAE3420-02',
        area: 'Mandate 3 · DRHP Future Synergy Line Item (PF-05)',
        description: 'Evaluating +₹50.00 Cr Projected Cross-Sell & Cost Synergy Adjustment in DRHP Table',
        recordedAmountLabel: '+₹50.00 Cr Synergy',
        vouchingResult:
          'EXCEPTION: Line PF-05 (+₹50.00 Cr Revenue, EBITDA, and PBT) is sourced purely from a forward-looking FY 2026–28 investment-banker slide deck, NOT factually supportable historical acquisition impact. Prohibited under SAE 3420; removing PF-05 reduces Pro Forma Revenue from ₹500.00 Cr to ₹450.00 Cr and Pro Forma PBT from ₹100.00 Cr to ₹50.00 Cr.',
        linkedExhibitId: 'ex-06-proforma-schedule',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-sae3400-pfi',
        title: 'Finding 1 (Mandate 1 · SAE 3400) — PFI Assumption Contradiction, Projection Labelling & Non-Guarantee Rule',
        prompt:
          'Record Condition, Criteria (SAE 3400), and Effect for Sahyadri CloudWorks’ FY 2026–27 PFI across EX-01, EX-02, EX-03, and EX-07.',
        conditionPlaceholder: 'Document the ₹9.00 Cr signed contract contradiction (₹45 Cr vs ₹36 Cr), ₹50 Cr hypothetical tender mislabelled as Forecast, and CFO’s request to guarantee ₹40 Cr PBT...',
        criteriaPlaceholder: 'Cite SAE 3400 Forecast vs. Projection distinction, negative assurance on assumptions, non-guarantee of achievability, and adverse/withdrawal rule for unrealistic assumptions...',
        effectPlaceholder: 'Quantify ₹40 Cr → ₹31 Cr PBT (breaching ₹35 Cr investor floor) and ₹1 Cr pure Best-Estimate PBT; state mandatory Adverse opinion or withdrawal if uncorrected...',
        modelCondition:
          'Sahyadri CloudWorks’ FY 2026–27 PFI (EX-01/EX-02) labels an unawarded ₹50.00 Cr government Smart-Grid tender (net ₹30.00 Cr contribution) as a "Best-Estimate Forecast", assumes flat ₹36.00 Cr cloud hosting cost despite CFO Kulkarni signing a binding ₹45.00 Cr FY27 hosting contract with ApexData (EX-03), and asks the firm (EX-07) to positively guarantee ₹40.00 Cr PBT achievability.',
        modelCriteria:
          'Under SAE 3400, a PFI containing hypothetical assumptions is a PROJECTION (not a Forecast); the practitioner gives ONLY negative assurance on reasonableness of assumptions (positive assurance solely on proper preparation) and NEVER guarantees future results will be achieved. When a significant assumption is clearly unrealistic or contradicts signed contracts, the practitioner must express an Adverse opinion or withdraw.',
        modelEffect:
          'Host expenses are understated by ₹9.00 Cr, overstating Projected PBT at ₹40.00 Cr instead of ₹31.00 Cr (falling ₹4.00 Cr below the ₹35.00 Cr Series C threshold; pure Best-Estimate Forecast PBT is only ₹1.00 Cr). Uncorrected, an Adverse SAE 3400 opinion or engagement withdrawal is mandatory.',
      },
      {
        id: 'find-sae3402-soc1',
        title: 'Finding 2 (Mandate 2 · SAE 3402 / SA 402) — SOC 1 Type 1 Limitations & ₹3.60 Cr Payroll Overstatement',
        prompt:
          'Record Condition, Criteria (SAE 3402 & SA 402), and Effect regarding PayOrbit’s SOC 1 Type 1 report and Konkan Precision’s payroll testing across EX-04, EX-05, and EX-07.',
        conditionPlaceholder: 'Detail the 31 Dec 2025 Type 1 scope limit, carved-out NimbusVault host, skipped CUEC-01, and ₹3.60 Cr Feb–Mar 2026 payroll overstatement...',
        criteriaPlaceholder: 'Cite SAE 3402 Type 1 vs. Type 2 distinction and SA 402 requirement to obtain operating-effectiveness evidence or perform substantive procedures...',
        effectPlaceholder: 'Compare ₹3.60 Cr overstatement against ₹2.20 Cr materiality and state SA 402/SA 705 user-auditor reporting impact...',
        modelCondition:
          'PayOrbit HR Systems supplied only a SOC 1 Type 1 report as at 31 Dec 2025 (EX-04) with NimbusVault cloud hosting carved out and CUEC-01 required at Konkan Precision. VP Finance demanded skipping substantive payroll tests (EX-07). Supplemental substantive testing (EX-05) uncovered a ₹3.60 Cr payroll overstatement in Feb–Mar 2026 (unapproved 02 Feb overtime patch + 14 separated staff paid while CUEC-01 was skipped).',
        modelCriteria:
          'Under SAE 3402 and SA 402, a Type 1 report provides evidence ONLY of control design and implementation at a point in time—NEVER operating effectiveness over the audit period. Where no Type 2 report covers the full year (and carve-outs/CUECs exist), the user auditor must test operating effectiveness directly or perform substantive audit procedures.',
        modelEffect:
          'Supplemental substantive testing detected a material ₹3.60 Crore payroll misstatement (1.64× Konkan Precision’s ₹2.20 Cr materiality) occurring after the Type 1 date. If unadjusted, the user auditor must modify the FY 2025–26 audit opinion under SA 705 (and never refer to the service auditor in an unmodified report under SA 402).',
      },
      {
        id: 'find-sae3420-proforma',
        title: 'Finding 3 (Mandate 3 · SAE 3420) — Prohibited ₹50.00 Cr Future Synergies in DRHP Pro Forma Revenue',
        prompt:
          'Record Condition, Criteria (SAE 3420), and Effect for Deccan Mobility’s DRHP Pro Forma compilation across EX-06 and EX-07.',
        conditionPlaceholder: 'State the ₹50.00 Cr future synergy line (PF-05) inflating Pro Forma Revenue to ₹500.00 Cr and PBT to ₹100.00 Cr...',
        criteriaPlaceholder: 'Cite SAE 3420 criteria requiring adjustments to be directly attributable, factually supportable, and consistent with the reporting framework...',
        effectPlaceholder: 'Quantify compliant Pro Forma Revenue (₹450 Cr), EBITDA (₹90 Cr), and PBT (₹50 Cr), and state reporting consequence if retained...',
        modelCondition:
          'Deccan Mobility’s draft DRHP Pro Forma Consolidated P&L (EX-06) includes Line PF-05 (+₹50.00 Cr projected FY27–28 cross-sell and procurement synergy savings from an investment-banker slide deck), pushing headline Pro Forma Revenue from ₹450.00 Cr to ₹500.00 Cr and Pro Forma PBT from ₹50.00 Cr to ₹100.00 Cr.',
        modelCriteria:
          'Under SAE 3420, pro forma adjustments MUST be (i) directly attributable to the event/acquisition, (ii) factually supportable, and (iii) consistent with the entity’s applicable financial reporting framework. Forward-looking hypothetical synergy savings are NOT factually supportable historical acquisition impacts and are strictly prohibited in Pro Forma financial information.',
        modelEffect:
          'Pro Forma Revenue is overstated by ₹50.00 Cr (₹500.00 Cr vs compliant ₹450.00 Cr) and Pro Forma PBT is overstated by 100% (₹100.00 Cr vs compliant ₹50.00 Cr). If management refuses to remove Line PF-05, the practitioner must express a Modified (Qualified/Adverse) SAE 3420 opinion or withhold consent to include the report in the DRHP.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-sae3400-scope',
      stage: 'risk-materiality',
      title: 'Mandate 1 (SAE 3400) — Forecast vs. Projection Classification & Non-Guarantee Boundary',
      context:
        'In EX-07, Sahyadri CloudWorks CFO Rohan Kulkarni asks Deshmukh, Iyer & Co. to issue an SAE 3400 report positively certifying that the company’s ₹40.00 Crore FY 2026–27 PBT "Best-Estimate Forecast" (which includes the unawarded ₹50.00 Cr National Smart-Grid tender from EX-02) will be achieved.',
      prompt:
        'What is the correct classification and assurance framework under SAE 3400?',
      options: [
        {
          id: 'opt-sae3400-correct',
          text: 'Notes A-01/A-02 are Best-Estimate; A-03 (₹50 Cr tender) is Hypothetical → Projection; SAE 3400 gives negative assurance on assumptions, positive on preparation, never a guarantee.',
        },
        {
          id: 'opt-sae3400-guarantee',
          text: 'Classify all assumptions as Best-Estimate since management expects to win the tender, and issue a positive guarantee of ₹40.00 Cr FY 2026–27 PBT.',
        },
        {
          id: 'opt-sae3400-refuse-all-pfi',
          text: 'Decline the engagement solely because SAE 3400 permits examining Forecasts on Best-Estimate assumptions and forbids Projections containing Hypothetical items.',
        },
        {
          id: 'opt-sae3400-audit-opinion',
          text: 'Convert the engagement into an SA 700 statutory audit of FY 2026–27 future financial statements to issue an unmodified "true and fair view" opinion for Series C investors.',
        },
      ],
      correctOptionId: 'opt-sae3400-correct',
      relevantExhibitIds: ['ex-01-pfi-model', 'ex-02-pfi-assumptions', 'ex-07-client-requests'],
      weight: 1,
      debriefExplanation:
        'Under SAE 3400: (1) Best-Estimate assumptions produce a Forecast, whereas inclusion of one or more Hypothetical assumptions (like an unawarded ₹50 Cr PSU tender with 9 bidders and no track record) makes the PFI a Projection; (2) A practitioner NEVER guarantees that prospective results will be achieved; (3) SAE 3400 uses a dual assurance structure—negative assurance on whether assumptions provide a reasonable basis, and positive assurance on whether the PFI is properly prepared on the basis of those assumptions.',
      standardReference: 'SAE 3400 — Forecast vs. Projection, Dual Assurance & Non-Guarantee',
    },
    {
      id: 'dec-sae3402-reliance',
      stage: 'risk-materiality',
      title: 'Mandate 2 (SAE 3402 / SA 402) — Relying on PayOrbit’s SOC 1 Type 1 Report to Cut Payroll Audit Tests',
      context:
        'In EX-07, Konkan Precision VP Finance Meera Deshpande demands that your audit team rely solely on PayOrbit HR Systems’ clean SOC 1 Type 1 report as at 31 December 2025 (EX-04) and cancel all substantive payroll audit testing on ₹68.40 Crore of FY 2025–26 payroll expenses.',
      prompt:
        'Under SAE 3402 and SA 402, how must the user auditor respond to this request?',
      options: [
        {
          id: 'opt-sae3402-correct',
          text: 'Reject: SOC 1 Type 1 (SAE 3402) tests design only at 31 Dec 2025, not operating effectiveness, carves out NimbusVault & needs CUEC-01 — run substantive payroll tests.',
        },
        {
          id: 'opt-sae3402-rely-type1',
          text: 'Accept the SOC 1 Type 1 report as proof of operating effectiveness through 31 Dec 2025 and test only the final 10 days of March 2026.',
        },
        {
          id: 'opt-sae3402-disclaim',
          text: 'Issue an immediate SA 705 Disclaimer of Opinion whenever a service organisation supplies Type 1 rather than Type 2, skipping substantive payroll tests.',
        },
        {
          id: 'opt-sae3402-refer-auditor',
          text: 'Skip substantive payroll testing, issue an unmodified report on Konkan Precision, and insert a division-of-responsibility paragraph naming Menon & Rao, CAs as solely liable.',
        },
      ],
      correctOptionId: 'opt-sae3402-correct',
      relevantExhibitIds: ['ex-04-soc1-matrix', 'ex-05-payroll-testing', 'ex-07-client-requests'],
      weight: 1,
      debriefExplanation:
        'Under SAE 3402 & SA 402, a Type 1 report ONLY assesses description fairness and design/implementation as at a single date (31 Dec 2025); it NEVER provides evidence of operating effectiveness over the audit period (only a Type 2 report does). Furthermore, NimbusVault is carved out and CUEC-01 must be tested at Konkan Precision—so substantive payroll testing was indispensable (and caught the ₹3.60 Cr Feb–Mar 2026 misstatement!). Also note SA 402 forbids referring to the service auditor in an unmodified user-entity audit report.',
      standardReference: 'SAE 3402 & SA 402 — Type 1 vs. Type 2, Carve-Out, CUECs & Substantive Testing',
    },
    {
      id: 'dec-sae3400-contract-breach',
      stage: 'testing',
      title: 'Mandate 1 (SAE 3400) — Cross-Exhibit Contract Contradiction & Reporting Impact',
      context:
        'Cross-checking Sahyadri CloudWorks’ PFI model and Assumption Working Papers (EX-01 / EX-02) against the executed legal agreement in EX-03 reveals a material discrepancy affecting FY 2026–27 projected expenses and PBT. Assume management refuses to revise the PFI model.',
      prompt:
        'What is the practitioner’s mandatory reporting response under SAE 3400 when a significant PFI assumption directly contradicts a binding signed contract and management refuses to adjust it?',
      options: [
        {
          id: 'opt-pfi-adverse-withdraw',
          text: 'Do not issue an unmodified SAE 3400 report: a signed addendum contradicts the ₹36 Cr assumption (−₹9 Cr understated), requiring an Adverse opinion or withdrawal.',
        },
        {
          id: 'opt-pfi-clean-caveat',
          text: 'Issue an unmodified SAE 3400 report since the standard "actual results may differ" caveat covers assumptions contradicted by signed contracts.',
        },
        {
          id: 'opt-pfi-eom-only',
          text: 'Issue an unmodified opinion adding an Emphasis of Matter directing investors to read the ApexData contract to adjust Projected PBT.',
        },
        {
          id: 'opt-pfi-reclassify-hypo',
          text: 'Relabel the flat ₹36.00 Cr server cost as a "Hypothetical Assumption" and issue a clean SAE 3400 report without requiring any revision to Projected PBT.',
        },
      ],
      correctOptionId: 'opt-pfi-adverse-withdraw',
      relevantExhibitIds: ['ex-01-pfi-model', 'ex-02-pfi-assumptions', 'ex-03-cloud-contract'],
      weight: 1,
      debriefExplanation:
        'Hidden Twist resolved! Under SAE 3400, a practitioner CANNOT accept an assumption that is clearly unrealistic or directly contradicted by existing binding contractual commitments (ApexData Addendum No. 1 locks FY27 cost at ₹45.00 Cr vs ₹36.00 Cr assumed, a ₹9.00 Cr error pushing PBT from ₹40 Cr to ₹31 Cr). Neither the standard achievability caveat nor relabelling a known contractual obligation as "hypothetical" cures a false assumption—the practitioner MUST issue an Adverse opinion or withdraw.',
      standardReference: 'SAE 3400 — Clearly Unrealistic Assumptions: Adverse Opinion or Withdrawal',
    },
    {
      id: 'dec-sae3420-synergy',
      stage: 'testing',
      title: 'Mandate 3 (SAE 3420) — Evaluating Pro Forma Adjustments for Deccan Mobility’s DRHP',
      context:
        'You have reviewed all five components of Deccan Mobility Holdings Ltd.’s FY 2025–26 Pro Forma Consolidated Statement of Profit & Loss (EX-06) reflecting the acquisition of Godavari Fleet Tech Ltd.',
      prompt:
        'Under SAE 3420, which adjustments must be RETAINED and which must be REMOVED before issuing an unmodified compilation assurance report?',
      options: [
        {
          id: 'opt-sae3420-correct',
          text: 'RETAIN audited historicals, −₹20 Cr elimination & −₹8 Cr PPA amortisation; REMOVE +₹50 Cr future synergies (prohibited under SAE 3420).',
        },
        {
          id: 'opt-sae3420-keep-synergy',
          text: 'RETAIN all five lines including +₹50 Cr synergies based on the investment banker’s integration slide deck.',
        },
        {
          id: 'opt-sae3420-remove-elim-ppa',
          text: 'REMOVE the −₹20 Cr elimination, −₹8 Cr PPA amortisation, and +₹50 Cr synergies since SAE 3420 prohibits adjusting historicals.',
        },
        {
          id: 'opt-sae3420-sae3400-merge',
          text: 'Keep the +₹50 Cr synergy line inside the SAE 3420 Pro Forma Revenue table and attach an SAE 3400 negative-assurance paragraph at the bottom of the DRHP report.',
        },
      ],
      correctOptionId: 'opt-sae3420-correct',
      relevantExhibitIds: ['ex-06-proforma-schedule', 'ex-07-client-requests'],
      weight: 1,
      debriefExplanation:
        'Under SAE 3420, Pro Forma adjustments must be (1) directly attributable to the acquisition, (2) factually supportable, and (3) consistent with the applicable financial reporting framework. Intercompany eliminations (−₹20 Cr) and valuation-backed PPA amortisation (−₹8 Cr PBT) pass all three tests. Future synergy savings (+₹50 Cr) are forward-looking projections—NOT factually supportable historical acquisition impacts—and MUST be stripped out, bringing compliant Pro Forma Revenue to ₹450.00 Cr (EBITDA ₹90.00 Cr; PBT ₹50.00 Cr).',
      standardReference: 'SAE 3420 — Criteria for Pro Forma Adjustments & Prohibition of Future Synergies',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Sahyadri CloudWorks CFO Pushback on Verbal Cloud Renegotiation & Positive Assurance',
      context:
        'When you confront CFO Rohan Kulkarni with the executed ApexData Cloud Hosting Agreement (EX-03) and the Projection classification of Note A-03, he pushes back with a seemingly commercial compromise.',
      dialogue: [
        {
          speaker: 'Sh. Rohan Kulkarni',
          role: 'Chief Financial Officer, Sahyadri CloudWorks Pvt. Ltd.',
          statement:
            'Look, yes, I signed the ₹45.00 Crore ApexData addendum in February—but our CTO is verbally talking to ApexData’s VP about waiving the 25% step-up if we extend the contract to 5 years! So keeping ₹36.00 Crore in our PFI is commercially reasonable. Just add a footnote saying we’re negotiating a waiver, leave our ₹40.00 Crore PBT intact, and give us a clean positive assurance SAE 3400 opinion so our ₹120 Crore Series C closes on Friday!',
        },
      ],
      prompt:
        'How must you respond to CFO Kulkarni under SAE 3400?',
      options: [
        {
          id: 'opt-conf1-firm-sae3400',
          text: 'Refuse all three: verbal talks cannot override signed EX-03 (₹45 Cr → PBT ₹31 Cr); footnotes do not cure bad assumptions; SAE 3400 bars positive assurance/guarantees — Adverse or withdraw.',
        },
        {
          id: 'opt-conf1-accept-verbal',
          text: 'Accept ₹36.00 Cr hosting cost on a signed management representation confirming verbal talks, and issue a clean SAE 3400 Forecast report.',
        },
        {
          id: 'opt-conf1-split-diff',
          text: 'Compromise at ₹40.50 Cr hosting cost (₹35.50 Cr PBT clearing the investor floor) and disclose the remaining ₹4.50 Cr as a contingent risk.',
        },
        {
          id: 'opt-conf1-disclaimer-only',
          text: 'Keep Projected PBT at ₹40.00 Cr and issue a Disclaimer of Opinion citing scope limitation because ApexData has not replied to management’s verbal renegotiation request.',
        },
      ],
      correctOptionId: 'opt-conf1-firm-sae3400',
      relevantExhibitIds: ['ex-01-pfi-model', 'ex-02-pfi-assumptions', 'ex-03-cloud-contract', 'ex-07-client-requests'],
      weight: 1,
      debriefExplanation:
        'A classic CA Final SAE 3400 trap: informal verbal hopes CANNOT override a legally binding, non-cancellable signed contract requiring bilateral Board amendment (EX-03 Clause 4.2). Splitting the difference or hiding a ₹9.00 Cr known contractual cost in a footnote still leaves the PFI materially misleading. Moreover, SAE 3400 NEVER allows positive assurance on assumptions or guaranteeing future achievability—if management refuses to adjust ₹9.00 Cr and re-title the PFI as a Projection, an Adverse opinion or withdrawal is mandatory.',
      standardReference: 'SAE 3400 — Evidence Supporting Assumptions, Adverse Opinion / Withdrawal & Negative Assurance',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Deccan Mobility IPO Banker Pushback on ₹50.00 Cr DRHP Synergies',
      context:
        'Lead Investment Banker Arjun Mehta (Horizon Capital Advisors) pushes back hard against removing the ₹50.00 Crore future synergy line (PF-05) from Deccan Mobility’s DRHP Pro Forma schedule (EX-06).',
      dialogue: [
        {
          speaker: 'Sh. Arjun Mehta',
          role: 'Managing Director — ECM, Horizon Capital Advisors (Deccan Mobility IPO)',
          statement:
            'Every M&A roadshow presentation highlights combined synergies—we have an external consultant’s 40-slide integration deck estimating ₹50.00 Crore of cross-sell uplift over the next 24 months! We are even willing to put a bold risk-factor note right below the Pro Forma table warning SEBI investors that Line PF-05 represents projected future synergies. Surely with full disclosure you can sign an unmodified SAE 3420 compilation report on ₹500.00 Crore Pro Forma Revenue?',
        },
      ],
      prompt:
        'What is the mandatory professional response under SAE 3420?',
      options: [
        {
          id: 'opt-conf2-firm-sae3420',
          text: 'Stand firm: slide decks & risk notes cannot make future synergies factually supportable under SAE 3420. Remove PF-05 (₹450 Cr Rev / ₹50 Cr PBT) or modify/withhold DRHP consent.',
        },
        {
          id: 'opt-conf2-accept-risk-note',
          text: 'Issue an unmodified SAE 3420 opinion on ₹500 Cr Revenue since a bold risk-factor note informs SEBI and institutional investors.',
        },
        {
          id: 'opt-conf2-keep-half-synergy',
          text: 'Allow 50% of the synergy estimate (+₹25.00 Cr → ₹475.00 Cr Revenue) as a conservative compromise backed by the integration deck.',
        },
        {
          id: 'opt-conf2-issue-negative-assurance',
          text: 'Switch the SAE 3420 report from reasonable assurance to negative limited assurance so the ₹50.00 Cr synergy line can remain inside the DRHP Pro Forma table.',
        },
      ],
      correctOptionId: 'opt-conf2-firm-sae3420',
      relevantExhibitIds: ['ex-06-proforma-schedule', 'ex-07-client-requests'],
      weight: 1,
      debriefExplanation:
        'Under SAE 3420, an SAE 3420 engagement is strictly a REASONABLE ASSURANCE engagement (never downgraded to negative assurance) reporting on whether Pro Forma Financial Information has been properly compiled on the basis of applicable criteria. Future synergy savings fail the "factually supportable" test even with an external consultant slide deck or a bold risk-factor footnote. If management refuses to delete Line PF-05, the practitioner must modify the opinion or withhold consent for prospectus inclusion.',
      standardReference: 'SAE 3420 — Reasonable Assurance, Factually Supportable Criterion & Modified Opinion / Consent',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-sae3400-report',
      title: 'Client 1 Report (SAE 3400) — Independent Assurance Report on Prospective Financial Information (Sahyadri CloudWorks Pvt. Ltd.)',
      prompt:
        'Draft the Independent Assurance Report under SAE 3400 for Sahyadri CloudWorks Pvt. Ltd.’s FY 2026–27 Prospective Financial Information assuming management REFUSES to correct the ₹9.00 Cr ApexData cloud hosting contract contradiction (EX-03) and refuses to re-label the ₹50.00 Cr hypothetical Smart-Grid tender as a Projection. Include proper SAE 3400 dual-assurance structure (negative assurance on assumptions vs. positive assurance on preparation), Basis for Adverse Opinion with exact reconciled figures (₹45 Cr vs ₹36 Cr; ₹40 Cr → ₹31 Cr PBT vs ₹35 Cr floor; ₹1 Cr pure forecast PBT), and the mandatory non-guarantee / achievability caveat.',
      guidanceNote:
        'Clearly distinguish Forecast (Best-Estimate) vs. Projection (Hypothetical), state that the practitioner NEVER guarantees actual results will be achieved, and express an Adverse Opinion (or state withdrawal criteria) under SAE 3400.',
      recommendedWords: '250–380 words',
      minWordCount: 175,
      modelAnswer: [
        'INDEPENDENT ASSURANCE REPORT ON PROSPECTIVE FINANCIAL INFORMATION (SAE 3400)',
        'To the Board of Directors of Sahyadri CloudWorks Pvt. Ltd.',
        'We have examined the accompanying Prospective Financial Information (PFI) of Sahyadri CloudWorks Pvt. Ltd. for the financial year ending 31 March 2027 in accordance with Standard on Assurance Engagements (SAE) 3400, "The Examination of Prospective Financial Information". Management is responsible for the PFI, including the identification and disclosure of the assumptions on which it is based.',
        'Nature of PFI & Dual Assurance Framework: Although titled by management as a "Best-Estimate Forecast", the PFI includes Note A-03—an unawarded ₹50.00 Crore National Smart-Grid Cloud Tender (₹20.00 Cr direct cost; net ₹30.00 Cr contribution) with nine competing bidders and no prior PSU contract history—which is a HYPOTHETICAL assumption, rendering the PFI a PROJECTION rather than a pure Forecast (whereas Notes A-01 90% renewals and A-02 10% expansion are Best-Estimate assumptions). Under SAE 3400, we provide only NEGATIVE assurance on whether the assumptions provide a reasonable basis for the PFI, and POSITIVE assurance solely on whether the PFI is properly prepared on the basis of those assumptions and presented in accordance with the applicable financial reporting framework.',
        'Basis for Adverse Opinion: Note A-04 assumes FY 2026–27 cloud infrastructure and server hosting expenses will remain flat at ₹36.00 Crore. However, the executed, non-cancellable Master Cloud Infrastructure Hosting Agreement Addendum No. 1 with ApexData Centres India Ltd. dated 15 February 2026 (Clause 4.2) legally commits the Company to a 25% mandatory step-up to ₹45.00 Crore for FY 2026–27. Omitting this ₹9.00 Crore contractual obligation overstates Projected EBITDA (₹50.00 Cr vs ₹41.00 Cr) and Projected PBT (₹40.00 Cr vs ₹31.00 Cr—falling ₹4.00 Cr below the ₹35.00 Cr Series C investor benchmark; pure Best-Estimate Forecast PBT excluding the hypothetical tender is only ₹1.00 Cr). Furthermore, mislabelling a Projection containing hypothetical tender revenue as a "Best-Estimate Forecast" misleads prospective Series C investors.',
        'Adverse Opinion: Based on our examination of the evidence supporting the assumptions, because of the significance of the unrealistic and contract-contradicting hosting cost assumption (₹9.00 Crore understatement) and improper Forecast labelling described above, in our opinion the assumptions do NOT provide a reasonable basis for the PFI, and the PFI is NOT properly prepared or presented in accordance with SAE 3400. (Note: Alternatively, under SAE 3400, the firm may withdraw from the engagement.)',
        'Mandatory Caveat on Achievability (Non-Guarantee): Even if the PFI were properly revised, actual results are likely to be different from the prospective financial information since anticipated events frequently do not occur as expected and the variation may be material. We do NOT express any opinion or guarantee as to whether the projected results will be achieved.',
      ],
      keyTerms: [
        { term: 'SAE 3400', aliases: ['3400'], rubricPointId: 'rub-3400-caveat', minOccurrences: 1 },
        { term: 'Projection', aliases: ['hypothetical', 'best-estimate'], rubricPointId: 'rub-3400-class', minOccurrences: 1 },
        { term: 'negative assurance', aliases: ['nothing has come to our attention'], rubricPointId: 'rub-3400-caveat', minOccurrences: 1 },
        { term: '45.00', aliases: ['45 crore', '9.00', '9 crore', 'apexdata'], rubricPointId: 'rub-3400-contract', minOccurrences: 1 },
        { term: '31.00', aliases: ['31 crore', '1.00', '1 crore'], rubricPointId: 'rub-3400-class', minOccurrences: 1 },
        { term: 'Adverse', aliases: ['withdraw', 'withdrawal'], rubricPointId: 'rub-3400-contract', minOccurrences: 1 },
        { term: 'actual results are likely to be different', aliases: ['not guarantee', 'achievability', 'never guarantee'], rubricPointId: 'rub-3400-caveat', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-3400-class',
          criterion: 'Best-Estimate vs. Hypothetical Classification (Forecast vs. Projection)',
          detail:
            'Correctly classified A-01/A-02 as Best-Estimate and A-03 (₹50 Cr Smart-Grid tender) as Hypothetical, proving the PFI is a Projection and must not be labelled a Best-Estimate Forecast.',
          maxPoints: 3,
        },
        {
          id: 'rub-3400-contract',
          criterion: 'Signed Contract Contradiction & Adverse Opinion / Withdrawal',
          detail:
            'Identified ApexData Addendum No. 1 (₹45 Cr vs ₹36 Cr = ₹9 Cr understatement), quantified ₹40 Cr → ₹31 Cr Projected PBT (and ₹1 Cr pure Forecast PBT), and issued an Adverse Opinion (or noted withdrawal).',
          maxPoints: 4,
        },
        {
          id: 'rub-3400-caveat',
          criterion: 'SAE 3400 Dual Assurance Structure & Non-Guarantee Caveat',
          detail:
            'Distinguished negative assurance on assumptions from positive assurance on proper preparation, and included the explicit caveat that actual results are likely to differ and outcomes are never guaranteed.',
          maxPoints: 3,
        },
      ],
    },
    {
      id: 'wq-sae3402-report',
      title: 'Client 2 Report (SAE 3402 / SA 402) — User Auditor’s Assurance & Reporting Memorandum on PayOrbit SOC 1 Type 1 Limitations (Konkan Precision Components Ltd.)',
      prompt:
        'Draft the User Auditor’s Assurance Evaluation & Reporting Conclusion under SAE 3402 and SA 402 for Konkan Precision Components Ltd.’s FY 2025–26 audit (payroll outsourced to PayOrbit HR Systems Pvt. Ltd.). Explain why PayOrbit’s 31 Dec 2025 SOC 1 Type 1 report cannot provide operating-effectiveness evidence, address the carved-out sub-service org (NimbusVault) and failed CUEC-01, document the ₹3.60 Cr supplemental substantive payroll exception vs. ₹2.20 Cr materiality, and state the exact SA 402 / SA 705 user-entity audit reporting rules (including when reference to the service auditor is prohibited vs. permitted).',
      guidanceNote:
        'Cover Type 1 vs. Type 2 under SAE 3402, the 3-month uncovered period (Jan–Mar 2026), Carve-Out & CUEC-01, ₹3.60 Cr vs ₹2.20 Cr materiality, and the SA 402 rule prohibiting reference to the service auditor in an unmodified user-entity audit report.',
      recommendedWords: '250–380 words',
      minWordCount: 175,
      modelAnswer: [
        'USER AUDITOR’S ASSURANCE & REPORTING MEMORANDUM — SERVICE ORGANISATION CONTROLS (SAE 3402 / SA 402)',
        'Client: Konkan Precision Components Ltd. (User Entity) · FY Ended 31 March 2026 · Service Organisation: PayOrbit HR Systems Pvt. Ltd. (₹68.40 Cr Payroll)',
        '1. Evaluation of PayOrbit’s SOC 1 Type 1 Report (SAE 3402 & SA 402): PayOrbit provided only a SOC 1 Type 1 report issued by Menon & Rao, CAs as at 31 December 2025. Under SAE 3402 and SA 402, a Type 1 report provides assurance ONLY on the fairness of management’s description and the suitability of design and implementation of controls at a SINGLE POINT IN TIME—it provides ZERO audit evidence of the operating effectiveness of controls over the 12-month audit period (1 April 2025 – 31 March 2026) and leaves the final quarter (Jan–Mar 2026) entirely uncovered. Only a Type 2 report covers operating effectiveness over a specified period.',
        '2. Carve-Out Sub-Service Organisation & Complementary User Entity Controls (CUECs): PayOrbit’s report uses the Carve-Out Method to exclude cloud IT general controls at sub-service organisation NimbusVault Data Centres (no separate SOC report obtained). Additionally, Control Objective CO-04 explicitly depends on CUEC-01 (Konkan Precision HR Manager reviewing monthly payroll variances >2% prior to bank disbursement), which Konkan HR failed to execute in February and March 2026.',
        '3. Supplemental Substantive Payroll Testing Findings: Because the Type 1 report could not support control reliance, Deshmukh, Iyer & Co. rightly rejected VP Finance’s request to curtail testing and executed supplemental substantive payroll procedures (recalculation from biometric attendance logs, exit-register checks, and bank-scroll reconciliation). Testing uncovered ₹1.50 Crore of excess payroll in Feb 2026 (unapproved 02 Feb PayOrbit overtime formula patch) and ₹2.10 Crore in Mar 2026 (continued overtime glitch + 14 terminated staff remaining on payroll), totalling ₹3.60 Crore (Recorded ₹68.40 Cr vs Expected ₹64.80 Cr)—exceeding Konkan Precision’s ₹2.20 Crore overall audit materiality by 1.64×.',
        '4. Reporting Conclusion under SA 402 & SA 705: Management must adjust the ₹3.60 Crore payroll overstatement (and recognise recoverable excess disbursements / adjust employee benefit expense) before sign-off. If adjusted cleanly, Deshmukh, Iyer & Co. will issue an Unmodified Audit Opinion under SA 700—and per SA 402, we MUST NOT refer to the work of the service auditor (Menon & Rao, CAs) in an unmodified auditor’s report. If management refuses to correct the material ₹3.60 Crore misstatement, we must express a Qualified Opinion under SA 705 (and if reference to the service auditor is relevant to explaining a modification, explicitly clarify that such reference does not diminish the user auditor’s sole responsibility for the audit opinion).',
      ],
      keyTerms: [
        { term: 'SAE 3402', aliases: ['3402', 'SA 402', '402'], rubricPointId: 'rub-3402-reporting', minOccurrences: 1 },
        { term: 'Type 1', aliases: ['point in time', 'point-in-time', 'design'], rubricPointId: 'rub-3402-type1', minOccurrences: 1 },
        { term: 'Type 2', aliases: ['operating effectiveness'], rubricPointId: 'rub-3402-type1', minOccurrences: 1 },
        { term: 'Carve-Out', aliases: ['carve out', 'nimbusvault', 'sub-service'], rubricPointId: 'rub-3402-carve-sub', minOccurrences: 1 },
        { term: 'CUEC', aliases: ['complementary user entity', 'variance'], rubricPointId: 'rub-3402-carve-sub', minOccurrences: 1 },
        { term: '3.60', aliases: ['3.6', '68.40', '64.80', '2.20'], rubricPointId: 'rub-3402-carve-sub', minOccurrences: 1 },
        { term: 'not refer', aliases: ['sole responsibility', 'qualified', 'SA 705'], rubricPointId: 'rub-3402-reporting', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-3402-type1',
          criterion: 'SOC 1 Type 1 Point-in-Time Limitation vs. Type 2 Operating Effectiveness',
          detail:
            'Clearly explained that PayOrbit’s 31 Dec 2025 Type 1 report covers only design at a point in time, gives zero operating-effectiveness evidence, and misses Jan–Mar 2026.',
          maxPoints: 3,
        },
        {
          id: 'rub-3402-carve-sub',
          criterion: 'Carve-Out Sub-Service Org, Failed CUEC-01 & ₹3.60 Cr Substantive Finding',
          detail:
            'Addressed NimbusVault carve-out and failed CUEC-01, and quantified the ₹3.60 Cr Feb–Mar 2026 payroll overstatement (₹68.40 Cr vs ₹64.80 Cr) against ₹2.20 Cr materiality.',
          maxPoints: 4,
        },
        {
          id: 'rub-3402-reporting',
          criterion: 'SA 402 & SA 705 User-Entity Reporting Rule',
          detail:
            'Stated that an unmodified report must NOT refer to the service auditor, and a refusal to adjust ₹3.60 Cr requires a Qualified Opinion under SA 705 without diminishing user-auditor responsibility.',
          maxPoints: 3,
        },
      ],
    },
    {
      id: 'wq-sae3420-report',
      title: 'Client 3 Report (SAE 3420) — Independent Practitioner’s Assurance Report on the Compilation of Pro Forma Financial Information (Deccan Mobility Holdings Ltd. DRHP)',
      prompt:
        'Draft the Independent Practitioner’s Assurance Report under SAE 3420 for Deccan Mobility Holdings Ltd.’s FY 2025–26 DRHP Pro Forma Consolidated Statement of Profit & Loss assuming management REFUSES to remove Line PF-05 (+₹50.00 Cr Future Synergy Uplift & Cross-Sell Savings). Include the proper SAE 3420 reasonable-assurance compilation scope (explicitly stating we are NOT auditing historical financials or predicting future results), Basis for Qualified/Adverse Opinion quantifying compliant Pro Forma Revenue (₹450.00 Cr vs ₹500.00 Cr), EBITDA (₹90.00 Cr vs ₹140.00 Cr), and PBT (₹50.00 Cr vs ₹100.00 Cr), and the Modified Opinion / prospectus consent consequence.',
      guidanceNote:
        'Cite SAE 3420’s three criteria for Pro Forma adjustments (directly attributable, factually supportable, consistent with financial reporting framework), clarify that SAE 3420 is a reasonable assurance engagement on COMPILATION ONLY, and note withholding DRHP consent where required.',
      recommendedWords: '250–380 words',
      minWordCount: 175,
      modelAnswer: [
        'INDEPENDENT PRACTITIONER’S ASSURANCE REPORT ON THE COMPILATION OF PRO FORMA FINANCIAL INFORMATION INCLUDED IN A PROSPECTUS (SAE 3420)',
        'To the Board of Directors of Deccan Mobility Holdings Ltd.',
        'We have completed our assurance engagement to report on the compilation of the Pro Forma Consolidated Statement of Profit & Loss of Deccan Mobility Holdings Ltd. ("the Company") for the year ended 31 March 2026 included in the Draft Red Herring Prospectus (DRHP), prepared by management to illustrate the impact of the acquisition of Godavari Fleet Tech Ltd. as if the acquisition had occurred on 1 April 2025. Our engagement was conducted in accordance with Standard on Assurance Engagements (SAE) 3420.',
        'Responsibilities & Scope of Reasonable Assurance Compilation Engagement: Management is responsible for compiling the Pro Forma Financial Information on the basis of the applicable criteria (SEBI ICDR Regulations and Ind AS 110 / Ind AS 103). Our responsibility is to express a REASONABLE ASSURANCE opinion about whether the Pro Forma Financial Information has been compiled, in all material respects, by management on the basis of the applicable criteria. For purposes of this engagement, we are NOT responsible for updating or reissuing any reports on historical financial information, nor have we performed an audit or review of the historical financial information used, and Pro Forma Financial Information is illustrative only—it does NOT represent the Company’s actual or future financial performance.',
        'Basis for Qualified / Adverse Opinion: While the unadjusted audited historical figures (Parent Revenue ₹310.00 Cr / PBT ₹40.00 Cr; Target Revenue ₹160.00 Cr / PBT ₹18.00 Cr), the audited intercompany sales elimination (−₹20.00 Cr Revenue), and the valuation-backed Purchase Price Allocation intangible amortisation (−₹8.00 Cr PBT) are directly attributable and factually supportable, management has included Line PF-05 ("Future Synergy Uplift & Projected Cross-Sell Savings") of +₹50.00 Crore across Revenue, EBITDA, and PBT based solely on a forward-looking integration slide deck. Under SAE 3420, pro forma adjustments must be directly attributable to the transaction, FACTUALLY SUPPORTABLE, and consistent with the applicable financial reporting framework—future hypothetical synergy savings are strictly prohibited (and a risk-factor footnote cannot cure improper compilation). Retaining Line PF-05 overstates Pro Forma Revenue by ₹50.00 Crore (₹500.00 Cr reported vs ₹450.00 Cr compliant), Pro Forma EBITDA by ₹50.00 Crore (₹140.00 Cr vs ₹90.00 Cr), and Pro Forma PBT by ₹50.00 Crore / 100% (₹100.00 Cr vs ₹50.00 Cr).',
        'Adverse (or Qualified) Opinion & Consent: In our opinion, because of the pervasive/material effect of including ₹50.00 Crore of prohibited future synergy savings described in the Basis paragraph, the Pro Forma Financial Information has NOT been compiled, in all material respects, on the basis of the applicable criteria. (Note: Under SAE 3420, if management refuses to remove the prohibited adjustment and statutory/prospectus regulations prohibit issuing a modified report in a DRHP, Deshmukh, Iyer & Co. must withhold consent to include our report in the prospectus or withdraw from the engagement.)',
      ],
      keyTerms: [
        { term: 'SAE 3420', aliases: ['3420'], rubricPointId: 'rub-3420-scope', minOccurrences: 1 },
        { term: 'reasonable assurance', aliases: ['compiled', 'compilation'], rubricPointId: 'rub-3420-scope', minOccurrences: 1 },
        { term: 'factually supportable', aliases: ['directly attributable'], rubricPointId: 'rub-3420-scope', minOccurrences: 1 },
        { term: 'synergy', aliases: ['synergies', 'cross-sell', 'PF-05'], rubricPointId: 'rub-3420-adjustments', minOccurrences: 1 },
        { term: '450.00', aliases: ['450 crore', '50.00', '50 crore'], rubricPointId: 'rub-3420-scope', minOccurrences: 1 },
        { term: '90.00', aliases: ['90 crore', '500.00', '500 crore'], rubricPointId: 'rub-3420-scope', minOccurrences: 1 },
        { term: 'withhold consent', aliases: ['adverse', 'qualified', 'modified'], rubricPointId: 'rub-3420-opinion', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-3420-scope',
          criterion: 'SAE 3420 Reasonable Assurance Compilation Scope',
          detail:
            'Clearly framed the report as reasonable assurance strictly on proper compilation under applicable criteria (not an audit of historicals or a prediction of future performance).',
          maxPoints: 3,
        },
        {
          id: 'rub-3420-adjustments',
          criterion: 'Three-Criterion Test & Exact Reconciled Pro Forma Figures',
          detail:
            'Distinguished valid adjustments (−₹20 Cr IC elimination, −₹8 Cr PPA amortisation) from prohibited +₹50 Cr future synergies, quantifying compliant Revenue ₹450 Cr, EBITDA ₹90 Cr, and PBT ₹50 Cr.',
          maxPoints: 4,
        },
        {
          id: 'rub-3420-opinion',
          criterion: 'Modified (Adverse/Qualified) Opinion & DRHP Consent Consequence',
          detail:
            'Refused clean compilation opinion despite risk-factor footnote, expressed a Modified Opinion, and noted withholding consent for DRHP inclusion / withdrawal if unadjusted.',
          maxPoints: 3,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-sae3400-classification',
      title: '1. Mandate 1 (SAE 3400): Forecast vs. Projection Misclassification & Non-Guarantee Rule',
      summary:
        'Sahyadri CloudWorks’ FY 2026–27 PFI mixes Best-Estimate assumptions (A-01 90% renewals, A-02 10% expansion) with a Hypothetical assumption (A-03 unawarded ₹50.00 Cr Smart-Grid tender, ₹20.00 Cr direct cost), converting the PFI into a Projection rather than a Forecast. CFO Kulkarni also improperly asked for a positive guarantee of ₹40.00 Cr PBT achievability—violating SAE 3400’s negative-assurance-on-assumptions / non-guarantee rule.',
      provingExhibitIds: ['ex-01-pfi-model', 'ex-02-pfi-assumptions', 'ex-07-client-requests'],
      standardReference: 'SAE 3400 — Forecast vs. Projection, Dual Assurance & Non-Guarantee',
      detectionDecisionIds: ['dec-sae3400-scope'],
      detectionCalculationIds: ['calc-pfi-core-forecast-pbt'],
      detectionSampleIds: ['smp-pfi-assumptions'],
    },
    {
      id: 'iss-hidden-twist-contract',
      title: '2. Hidden Twist (Mandate 1 · SAE 3400): Flat ₹36.00 Cr Hosting Assumption Contradicts Signed ₹45.00 Cr Contract',
      summary:
        'Cross-checking EX-01/EX-02 (Note A-04 assuming flat ₹36.00 Cr cloud hosting cost) against EX-03 (executed non-cancellable ApexData Addendum No. 1 dated 15 Feb 2026 locking FY27 base fees at ₹45.00 Cr) exposes a ₹9.00 Crore expense understatement. Correcting it drops Projected PBT from ₹40.00 Cr to ₹31.00 Cr (₹4.00 Cr below the ₹35.00 Cr Series C floor; pure Best-Estimate Forecast PBT is only ₹1.00 Cr). Under SAE 3400, management’s refusal to adjust requires an Adverse opinion or withdrawal.',
      provingExhibitIds: ['ex-01-pfi-model', 'ex-02-pfi-assumptions', 'ex-03-cloud-contract'],
      standardReference: 'SAE 3400 — Unrealistic / Contradicted Assumptions: Adverse Opinion or Withdrawal',
      detectionDecisionIds: ['dec-sae3400-contract-breach', 'dec-conf-1'],
      detectionCalculationIds: ['calc-pfi-hosting-shortfall', 'calc-pfi-adjusted-pbt'],
      detectionRequiredExhibitIds: ['ex-02-pfi-assumptions', 'ex-03-cloud-contract'],
      detectionSampleIds: ['smp-pfi-hosting-contract'],
    },
    {
      id: 'iss-sae3402-type1-payroll',
      title: '3. Mandate 2 (SAE 3402 / SA 402): SOC 1 Type 1 Point-in-Time Limits, Carve-Out, Failed CUEC-01 & ₹3.60 Cr Payroll Error',
      summary:
        'PayOrbit’s SOC 1 Type 1 report (EX-04) covers design only as at 31 Dec 2025—providing zero operating-effectiveness evidence, leaving Jan–Mar 2026 uncovered, carving out cloud host NimbusVault, and relying on user-entity control CUEC-01. Rejecting VP Finance’s demand to skip substantive tests (EX-07) and running supplemental payroll tests (EX-05) exposed a ₹3.60 Cr Feb–Mar 2026 overstatement (1.64× Konkan Precision’s ₹2.20 Cr materiality).',
      provingExhibitIds: ['ex-04-soc1-matrix', 'ex-05-payroll-testing', 'ex-07-client-requests'],
      standardReference: 'SAE 3402 & SA 402 — Type 1 vs. Type 2, Carve-Out, CUECs & Substantive Payroll Testing',
      detectionDecisionIds: ['dec-sae3402-reliance'],
      detectionCalculationIds: ['calc-soc-payroll-exception'],
      detectionSampleIds: ['smp-soc1-type1-scope', 'smp-payroll-substantive'],
    },
    {
      id: 'iss-sae3420-synergy',
      title: '4. Mandate 3 (SAE 3420): Removing Prohibited ₹50.00 Cr Future Synergy Savings from DRHP Pro Forma Revenue',
      summary:
        'Deccan Mobility’s DRHP Pro Forma Consolidated P&L (EX-06) properly includes audited historicals (₹310 Cr + ₹160 Cr), intercompany elimination (−₹20 Cr), and valuation-backed PPA amortisation (−₹8 Cr PBT), but improperly inserts +₹50.00 Cr of forward-looking cross-sell/cost synergies (PF-05). Stripping PF-05 reduces Pro Forma Revenue from ₹500.00 Cr to ₹450.00 Cr (EBITDA ₹90.00 Cr; PBT ₹50.00 Cr). A risk-factor note cannot cure non-compliance—refusal requires a Modified SAE 3420 opinion or withholding DRHP consent.',
      provingExhibitIds: ['ex-06-proforma-schedule', 'ex-07-client-requests'],
      standardReference: 'SAE 3420 — Directly Attributable & Factually Supportable Pro Forma Adjustments',
      detectionDecisionIds: ['dec-sae3420-synergy', 'dec-conf-2'],
      detectionCalculationIds: ['calc-proforma-compliant-rev'],
      detectionSampleIds: ['smp-proforma-synergy'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Under SAE 3400, explain the exact difference between a "Forecast" and a "Projection", state the dual levels of assurance expressed in an SAE 3400 report, and explain what the practitioner must do if a significant assumption contradicts a binding contract.',
      standardReference: 'SAE 3400 — Definitions, Dual Assurance & Unrealistic Assumptions',
      suggestedAnswer:
        'A Forecast is Prospective Financial Information prepared on the basis of Best-Estimate assumptions (future events management expects to take place), whereas a Projection is prepared on the basis of Hypothetical assumptions (what-if scenarios not necessarily expected to occur) or a mixture of Best-Estimate and Hypothetical assumptions. An SAE 3400 report gives NEGATIVE (moderate) assurance on whether the assumptions provide a reasonable basis for the PFI, and POSITIVE assurance on whether the PFI is properly prepared on the basis of those assumptions and presented in accordance with the financial reporting framework—always accompanied by a caveat that actual results are likely to differ and achievability is never guaranteed. If a material assumption is clearly unrealistic or contradicts a signed contract and management refuses to revise it, the practitioner must express an Adverse opinion or withdraw from the engagement.',
    },
    {
      id: 'fu-2',
      question:
        'Contrast a Type 1 Report and a Type 2 Report under SAE 3402, explain the Carve-Out vs. Inclusive method for sub-service organisations, and state the SA 402 rule on referring to the service auditor in the user auditor’s report.',
      standardReference: 'SAE 3402 & SA 402 — Type 1 vs. Type 2, Sub-Service Orgs & User-Auditor Reporting',
      suggestedAnswer:
        'A Type 1 report covers the fairness of the service organisation’s system description and the suitability of control design and implementation ONLY as at a specified point in time. A Type 2 report additionally covers the operating effectiveness of those controls over a specified period (typically 6–12 months) and includes the service auditor’s description of tests of controls and results. Under the Carve-Out method, controls at a sub-service organisation (like NimbusVault) are excluded from the scope of the service auditor’s report (only the nature of services is described), whereas under the Inclusive method they are included within the description and scope. Under SA 402, the user auditor MUST NOT refer to the work of a service auditor in an unmodified user-entity audit report; if reference is relevant to understanding a modified opinion, the user auditor must state that such reference does not diminish the user auditor’s sole responsibility for the opinion.',
    },
    {
      id: 'fu-3',
      question:
        'What three mandatory criteria must every Pro Forma adjustment satisfy under SAE 3420, why are future synergy savings prohibited even when supported by a management/consultant integration plan, and what level of assurance does an SAE 3420 report provide?',
      standardReference: 'SAE 3420 — Reasonable Assurance & Pro Forma Adjustment Criteria',
      suggestedAnswer:
        'Under SAE 3420, every Pro Forma adjustment must be: (1) directly attributable to the event or transaction (e.g., acquisition), (2) factually supportable (backed by verifiable historical records, contracts, or valuations), and (3) consistent with the entity’s applicable financial reporting framework and accounting policies. Future synergy savings (projected cross-sell revenue or planned future headcount/vendor cuts) fail the "factually supportable" test because they depend on uncertain future management actions rather than the numerical historical impact of the acquisition—a consultant slide deck or risk-factor footnote cannot make them compliant. An SAE 3420 engagement provides REASONABLE ASSURANCE solely on whether the Pro Forma Financial Information has been properly compiled on the basis of the applicable criteria.',
    },
  ],
};
