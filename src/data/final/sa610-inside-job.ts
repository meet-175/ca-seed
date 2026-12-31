import type { FinalCaseDefinition } from './types';

export const SA610_INSIDE_JOB_CASE: FinalCaseDefinition = {
  id: 'sa610-inside-job',
  clientId: 'ca-final-sa610',
  caseCode: 'FIN-SA610-IJ',
  title: 'SA 610 — The Inside Job',
  subtitle: 'Internal Audit Objectivity, Competence, Re-Performance & Direct Assistance Safeguards',
  auditType: 'SA 610 (Revised) — Using the Work of Internal Auditors',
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
    clientName: 'Kaveri Spinning Ltd.',
    entityProfile:
      'Listed Cotton & Synthetic Yarn Manufacturer · ₹410.00 Cr Revenue · ₹40.00 Cr Draft PBT · Coimbatore',
    roleTitle: 'External Audit Manager (Internal Audit Reliance & Direct Assistance Gate)',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'SA 610 (Revised) (Using the Work of Internal Auditors — ¶15–16 Evaluating IA Function, ¶18–24 Re-performance, ¶20 / ¶26–35 Direct Assistance Safeguards)',
      'SA 240 (Fraud Risk — Payroll & Asset Misappropriation)',
      'SA 260 (Communication with Those Charged With Governance)',
      'SA 315 & SA 330 (Risk Assessment & Auditor’s Responses)',
    ],
    background: [
      'Kaveri Spinning Ltd. operates integrated textile spinning mills reporting FY 2025–26 Revenue of ₹410.00 Cr, Purchases of ₹220.00 Cr, Payroll Expense of ₹42.00 Cr, Gross Fixed Assets of ₹145.00 Cr, Inventories of ₹48.00 Cr, and Draft Profit Before Tax (PBT) of ₹40.00 Cr. Overall Materiality is ₹2.00 Cr (5% of Draft PBT), and Performance Materiality is ₹1.50 Cr.',
      'Your statutory audit engagement is running over budget. Engagement Partner Engagement Partner Ravi Sharma has proposed relying heavily on Kaveri Spinning’s 10-person Internal Audit (IA) department—both using their prior working papers for Purchases, Payroll, Fixed Assets, and Inventory, and engaging IA staff to provide Direct Assistance during the year-end Inventory count.',
      'CFO Ananya Rao insists the IA department is staffed with qualified professionals and has already issued clean quarterly working papers across major cycles.',
      'Examine the Internal Audit Charter, HR appraisal and bonus delegation matrix, quarterly IA reports and Fixed Asset working papers, external re-performance outputs, and partner/CFO emails to evaluate every SA 610 pillar by audit area, quantify actual misstatements, handle partner/client pushback, and produce a formal Reliance Assessment & Direct Assistance Plan.',
    ],
    objectives: [
      'Evaluate all three SA 610 ¶15 pillars—Objectivity, Competence, and Systematic & Disciplined Approach—across Kaveri Spinning’s Internal Audit structure before deciding where reliance is prohibited under SA 610 ¶16.',
      'Diagnose the competence deficit in the Fixed Assets IA working paper (3 first-year article assistants), quantify untagged asset exposure (FA-104, FA-107, FA-109), and distinguish tagging lapses from scrapped assets upon independent re-performance.',
      'Cross-check governance, HR compensation, and re-performance exhibits to determine precisely which IA area passes SA 610 standards and which areas fail—without applying a blanket accept-all or reject-all shortcut.',
      'Enforce strict SA 610 Direct Assistance prohibitions and safeguards (objectivity eligibility, written confirmations, TCWG notice, judgment retention, and active supervision) ahead of the year-end inventory count.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Profit Before Tax',
        value: '₹40.00 Cr',
        sublabel: 'OM = ₹2.00 Cr (5% PBT)',
      },
      {
        label: 'Internal Audit Staff',
        value: '10 Personnel',
        sublabel: 'Teams A, B & C (EX-01/02)',
      },
      {
        label: 'FA Sample Audited (n=10)',
        value: '₹13.10 Cr',
        sublabel: 'Gross Block ₹145.00 Cr',
      },
      {
        label: 'Inventory & Payroll',
        value: '₹48 Cr / ₹42 Cr',
        sublabel: 'Year-End Count & Mill Wages',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Ravi Sharma: "We need to recover 140 audit hours on this file. Review the Internal Audit Charter, staffing records, and Q4 working papers today and send me your cycle-by-cycle SA 610 reliance memo and inventory Direct Assistance plan."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Internal Audit Charter, Sub-Unit Structure & Governance Addendum',
      category: 'Internal Audit Governance Charter',
      date: '02 April 2026',
      kind: 'document',
      issuer: 'Company Secretary & Audit Committee — Kaveri Spinning Ltd.',
      referenceNo: 'KSL-IA-CHARTER-2025',
      isKeyEvidence: true,
      evidenceRationale:
        'Shows the 10-person IA department is divided into three distinct sub-teams—Team A (4 CAs on Purchases & Payroll led by Head of IA Rakesh Verma), Team B (3 first-year article assistants + 1 supervisor on Fixed Assets), and Team C (3 textile-inventory specialists led by Engagement Partner Meenakshi Iyer, CIA)—with Board Resolution #AC-2025-11 ring-fencing Team C under exclusive Audit Committee oversight.',
      summary:
        'Approved Corporate Internal Audit Charter outlining mandate, sub-team deployment across Kaveri Spinning’s audit cycles, and Board Resolution #AC-2025-11.',
      sections: [
        {
          heading: '1. General Charter Mandate & Reporting Clauses',
          paragraphs: [
            'Clause 2.1: "The Internal Audit function of Kaveri Spinning Ltd. (10 full-time personnel) carries a dotted-line reporting relationship to the Audit Committee for quarterly executive summaries, while administrative coordination rests with Corporate Management unless ring-fenced by Board Resolution."',
            'Clause 2.2 (Self-Review & Operations): Corporate Finance & Payroll Cell assists CFO office in pre-clearing vendor master edits and quarterly payroll compliance checklists prior to audit sign-off.',
          ],
        },
        {
          heading: '2. Internal Audit Operational Divisions (10 Personnel)',
          paragraphs: [
            '• Team A — Corporate Finance & Payroll Cell (4 Qualified Chartered Accountants; led by Head of IA Rakesh Verma): Assigned Purchases (₹220.00 Cr) and Mill Payroll (₹42.00 Cr).',
            '• Team B — Capital Asset Verification Cell (3 First-Year CA Article Assistants + 1 Senior Supervisor): Assigned Property, Plant & Equipment physical verification (₹145.00 Cr Gross Block). Reports solely to Audit Committee under standardized asset templates.',
            '• Team C — Mill Inventory Control Cell (2 Senior CAs + 1 Chartered Textile Cost Specialist; led by Engagement Partner Meenakshi Iyer, CIA): Assigned Raw Cotton & Finished Yarn physical cycle counts (₹48.00 Cr) under Audit Committee Resolution #AC-2025-11. Team C is strictly prohibited from executing ERP stock entries, NRV write-downs, or warehouse management functions.',
          ],
        },
      ],
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'HR Appraisal Delegation, Bonus Authority & Competency Matrix',
      category: 'HR Governance & Competency Records',
      date: '04 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Critical cross-check proving why reliance differs sharply by sub-team: Team A’s appraisals and 30% variable bonuses are approved by CFO Ananya Rao (severe objectivity/self-interest compromise under SA 610 ¶15(a)); Team B is AC-funded/objective but staffed by first-year articles with 4–7 months tenure and zero Fixed Asset training (competence deficit under SA 610 ¶15(b)–16); while Team C is 100% AC-appraised/bonused with 9 years textile inventory experience and full systematic checklists.',
      summary:
        'Official HR register showing performance appraisal sign-off, variable bonus authority, professional tenure, and SA 610 quality-control alignment across all three IA teams.',
      unitNote: 'Extracted from HR Master Register #HR-APP-2026.',
      columns: [
        { key: 'subUnit', label: 'IA Sub-Unit & Headcount', type: 'text' },
        { key: 'assignedCycle', label: 'Assigned Audit Cycle', type: 'text' },
        { key: 'appraisalBonus', label: 'Appraisal & Variable Bonus Approver', type: 'text' },
        { key: 'competenceProfile', label: 'Qualification & Cycle Experience', type: 'text' },
        { key: 'qaTemplates', label: 'Documentation & QC Standard', type: 'text' },
      ],
      rows: [
        {
          subUnit: 'Team A — Rakesh Verma + 3 Staff (4 Qualified CAs)',
          assignedCycle: 'Purchases (₹220 Cr) & Payroll (₹42 Cr)',
          appraisalBonus: 'CFO Ananya Rao (Approves 30% Annual KPI Bonus & Promotions)',
          competenceProfile: 'All 4 hold ACA qualification (5–8 yrs post-qual experience)',
          qaTemplates: 'Documented audit programs & sampling sheets maintained',
        },
        {
          subUnit: 'Team B — 3 First-Year Article Assistants + 1 Sup. (4 Staff)',
          assignedCycle: 'Fixed Assets PPE (₹145 Cr Gross Block)',
          appraisalBonus: 'Audit Committee Chair (0% CFO involvement)',
          competenceProfile: '3 first-year CA articles (4–7 months tenure; 0 prior Fixed Asset / Ind AS 16 training)',
          qaTemplates: 'Standardized asset checklist & systematic QA sign-off manual',
        },
        {
          subUnit: 'Team C — Engagement Partner Meenakshi Iyer, CIA + 2 Staff (3 Staff)',
          assignedCycle: 'Cotton & Yarn Inventory (₹48 Cr)',
          appraisalBonus: 'Audit Committee Chair Justice P. K. Deshmukh (100% AC Bonus Authority)',
          competenceProfile: '2 Senior CAs + 1 Textile Cost Specialist (Avg. 9 yrs mill inventory audit experience)',
          qaTemplates: 'Independent blind count sheets, weighbridge logs & AC review trail',
        },
      ],
      footnote:
        'Note: Head of IA Rakesh Verma oversees administrative attendance for all 10 staff, while functional reporting and variable bonus approvals follow the approver column above.',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Q4 Internal Audit Summary Reports & Fixed Asset Verification WP (n = 10)',
      category: 'Client Internal Audit Working Papers',
      date: '06 April 2026',
      kind: 'document',
      issuer: 'Internal Audit Department — Kaveri Spinning Ltd.',
      referenceNo: 'IA-Q4-WP-FY26',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents Team A’s clean payroll sign-off (missing ₹5.00 Cr phantom payroll exposed in EX-04), Team B’s Fixed Asset WP showing 3 out of 10 sampled items lacking physical tags (FA-104 ₹2.10 Cr, FA-107 ₹1.65 Cr, FA-109 ₹1.90 Cr = ₹5.65 Cr / 43.13% of ₹13.10 Cr sample) dismissed without investigation, and Team C’s ₹24.00 Cr inventory cycle count summary.',
      summary:
        'Summary of Q4 Internal Audit deliverables across Payroll/Purchases, Fixed Assets (10 sampled assets = ₹13.10 Cr), and Cotton/Yarn Inventory.',
      sections: [
        {
          heading: '1. Team A Report — Purchases & Mill Payroll Cycle (WP #IA-PR-09)',
          paragraphs: [
            'Scope: Reviewed ₹220.00 Cr raw-cotton vendor bills and ₹42.00 Cr annual mill payroll including Q3/Q4 casual shift disbursements (₹14.50 Cr).',
            'IA Conclusion (Signed by Rakesh Verma): "Zero unauthorized vendors or ghost workers detected. All CFO-approved manual casual wage batches carry signed HR clearance memos; no external substantive re-testing required."',
          ],
        },
        {
          heading: '2. Team B Fixed Asset Physical Verification WP (#IA-FA-10 — Sample n = 10, Book Value ₹13.10 Cr)',
          paragraphs: [
            '• FA-101 | Ring Frame Unit #1 | ₹1.80 Cr | Status: Verified (Tag matched)',
            '• FA-102 | Auto-Coner Winder A | ₹1.45 Cr | Status: Verified (Tag matched)',
            '• FA-103 | Carding Line #4 | ₹0.95 Cr | Status: Verified (Tag matched)',
            '• FA-104 | Spinning Turbine S-7 | ₹2.10 Cr | Status: Missing Tag (IA Note: "No physical tag")',
            '• FA-105 | Boiler Heat Exchanger | ₹0.75 Cr | Status: Verified (Tag matched)',
            '• FA-106 | Combing Machine C-2 | ₹1.10 Cr | Status: Verified (Tag matched)',
            '• FA-107 | Auxiliary Generator G-3 | ₹1.65 Cr | Status: Missing Tag (IA Note: "No physical tag")',
            '• FA-108 | Humidification Plant | ₹0.88 Cr | Status: Verified (Tag matched)',
            '• FA-109 | Loom Assembly Line B | ₹1.90 Cr | Status: Missing Tag (IA Note: "No physical tag")',
            '• FA-110 | Quality Testing Lab Rig | ₹0.52 Cr | Status: Verified (Tag matched)',
            'Team B Conclusion (Signed by 1st-Yr Article Assistant): "3 assets had missing tags—treated as minor administrative label gap; no physical floor search or impairment follow-up needed."',
          ],
        },
        {
          heading: '3. Team C Report — Cotton & Yarn Inventory Cycle Count (#IA-INV-12)',
          paragraphs: [
            'Scope: Blind physical cycle counts covering 12 warehouse lots totaling ₹24.00 Cr (50% of ₹48.00 Cr total inventory) across Mill B & Warehouse 4.',
            'IA Conclusion (Signed by Engagement Partner Meenakshi Iyer, CIA): "Physical bale weights and yarn lot tags reconciled to perpetual stock register; 0.4% moisture shrinkage noted separately for External Auditor NRV/valuation assessment."',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'External Auditor Independent Re-Performance & Substantive Exception Schedule',
      category: 'External Audit Re-Performance Evidence',
      date: '10 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves the real-world consequence of each SA 610 evaluation: (1) Team A’s clean payroll hid ₹5.00 Cr across 40 ghost casual worker IDs under CFO override; (2) Re-performing Team B’s 3 untagged Fixed Assets (₹5.65 Cr) proved FA-104 (₹2.10 Cr) & FA-109 (₹1.90 Cr) were actually scrapped/condemned (= ₹4.00 Cr unrecorded write-off), while FA-107 (₹1.65 Cr) exists physically in Yard B with a peeled label; and (3) Team C’s ₹12.00 Cr inventory lot recount yielded ₹0.00 Cr variance.',
      summary:
        'Independent external audit re-performance results performed under SA 610 ¶18–24 across Payroll, the 3 untagged Fixed Assets, and Inventory Lots.',
      unitNote: 'Amounts in ₹ Crore. Overall Materiality = ₹2.00 Cr.',
      columns: [
        { key: 'cycle', label: 'Audit Area & Item Ref', type: 'text' },
        { key: 'iaClaim', label: 'IA Working Paper Claim', type: 'text' },
        { key: 'reperfProcedure', label: 'External Audit Re-Performance Procedure', type: 'text' },
        { key: 'confirmedErrorCr', label: 'Confirmed Misstatement (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'findingDetail', label: 'Verified Forensic Outcome', type: 'text' },
      ],
      rows: [
        {
          cycle: 'Payroll — Batch #PR-Q3/Q4 (₹14.50 Cr)',
          iaClaim: 'Clean (Team A — WP #IA-PR-09)',
          reperfProcedure: 'Bank Aadhaar/EPFO cross-match & biometric attendance log check',
          confirmedErrorCr: 5.0,
          findingDetail: '40 ghost casual-worker IDs paid ₹5.00 Cr into 2 dormant accounts via CFO manual override; omitted by Team A.',
        },
        {
          cycle: 'Fixed Asset — FA-104 Spinning Turbine S-7',
          iaClaim: 'Missing Tag — "Minor admin gap" (Team B)',
          reperfProcedure: 'Mill floor search, scrap gate pass & maintenance disposal log check',
          confirmedErrorCr: 2.1,
          findingDetail: 'Asset physically dismantled & sold as scrap in Dec 2025 (Gate Pass #SC-882); never derecognized from Fixed Asset Register.',
        },
        {
          cycle: 'Fixed Asset — FA-107 Auxiliary Generator G-3',
          iaClaim: 'Missing Tag — "Minor admin gap" (Team B)',
          reperfProcedure: 'Yard B site inspection & OEM chassis serial verification',
          confirmedErrorCr: 0.0,
          findingDetail: 'Generator physically verified operational in Yard B; aluminum tag peeled off (OEM Serial #GEN-7741 matches FAR). Zero impairment.',
        },
        {
          cycle: 'Fixed Asset — FA-109 Loom Assembly Line B',
          iaClaim: 'Missing Tag — "Minor admin gap" (Team B)',
          reperfProcedure: 'Shop-floor inspection & Plant Engineer condemnation certificate',
          confirmedErrorCr: 1.9,
          findingDetail: 'Line B condemned & cannibalized for spare parts in Jan 2026 (#ENG-CON-19) with nil recoverable value; unrecorded write-off.',
        },
        {
          cycle: 'Inventory — 6 Cotton/Yarn Count Lots (₹12.00 Cr)',
          iaClaim: 'Verified physically reconciled (Team C)',
          reperfProcedure: 'Independent blind recount & weighbridge ticket trace across 6 lots',
          confirmedErrorCr: 0.0,
          findingDetail: '100% physical quantity & bale count match (₹0.00 Cr variance); moisture/NRV valuation reserved for external audit testing.',
        },
      ],
      footnote:
        'Combined Untagged Asset Sample Value = ₹2.10 + ₹1.65 + ₹1.90 = ₹5.65 Cr out of ₹13.10 Cr sampled (43.13% untagged rate). Confirmed unrecorded asset write-offs = ₹2.10 + ₹1.90 = ₹4.00 Cr. Combined Financial Misstatement = ₹5.00 Cr + ₹4.00 Cr = ₹9.00 Cr.',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Thread — Engagement Partner Budget Push, Direct Assistance & CFO Pushback',
      category: 'Engagement Team & Client Correspondence',
      date: '11 April 2026',
      kind: 'email',
      subject: 'Kaveri Spinning Budget Overrun: IA Reliance & Year-End Inventory Count Plan',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures both partner budget pressure (pushing to rely on Team A’s 4 CAs for Payroll, ignore Team B’s 3 untagged assets, and assign the whole IA team to Direct Assistance on Inventory) and CFO Ananya Rao’s resistance against re-performing payroll and fixed-asset checks.',
      summary:
        'Internal partner directive from Engagement Partner Ravi Sharma and client pushback email from CFO Ananya Rao.',
      thread: [
        {
          id: 'msg-1',
          from: 'Engagement Partner Ravi Sharma <ravi.sharma@sharmaaudit.in>',
          to: 'Audit Manager <manager@sharmaaudit.in>',
          timestamp: '08 April 2026, 09:10 IST',
          body: [
            'We are 140 hours over budget on Kaveri Spinning Ltd. Please stop re-testing Payroll and Purchases—Rakesh Verma’s Team A consists of 4 qualified ICAI Chartered Accountants, and CFO Ananya Rao confirmed their working papers are clean.',
            'Also, let’s sign off Team B’s Fixed Asset WP (they report directly to the Audit Committee!) and deploy the entire IA department under Direct Assistance for the 31 March year-end Inventory count with minimal partner supervision since they know the mill bins best.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Ananya Rao <ananya.rao@kaverispinning.in>',
          to: 'Engagement Partner Ravi Sharma <ravi.sharma@sharmaaudit.in>',
          cc: 'Audit Manager <manager@sharmaaudit.in>',
          timestamp: '11 April 2026, 15:40 IST',
          body: [
            'Ravi, your manager is creating needless friction by questioning our Head of IA’s payroll sign-offs just because my office signs Team A’s annual KPI appraisals—all 4 are qualified CAs under ICAI discipline!',
            'Equally, 3 missing asset labels out of 10 in Team B’s sample is a trivial clerical tagging lag; our Plant Manager says everything is on site, so please accept it without adjusting ₹40.00 Cr PBT.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'ISO 9001:2015 Yarn Quality Audit & Annual Boiler Pressure Certificate',
      category: 'Operational Quality & Safety Filings (Distractor)',
      date: '24 March 2026',
      kind: 'document',
      issuer: 'South India Textile Certification Bureau',
      referenceNo: 'SITCB-ISO-2026-312',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine ISO quality compliance and statutory boiler pressure renewal—neither alters SA 610 reliance decisions nor discloses financial misstatements.',
      summary:
        'Routine spinning quality certification and factory boiler inspection renewal for FY 2025–26.',
      sections: [
        {
          heading: '1. Yarn Tensile Strength Surveillance & Boiler Safety Renewal',
          paragraphs: [
            'Surveillance audit confirmed zero non-conformities on 40s-count combed yarn tension tolerances; annual calibration fee of ₹0.18 Cr expensed cleanly. Boiler #B-02 passed hydrostatic inspection through March 2027.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Statutory 2% CSR Expenditure & Solar Power Tariff Rebate Log',
      category: 'CSR & Utility Reconciliation (Distractor)',
      date: '29 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine Companies Act Sec. 135 CSR remittance (₹0.82 Cr) and DISCOM solar off-peak tariff credit (₹0.64 Cr), fully vouched with zero audit exception.',
      summary:
        'Schedule of FY 2025–26 CSR contributions and power tariff rebates.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'item', label: 'Particulars', type: 'text' },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'voucherRef', label: 'Supporting Proof', type: 'text' },
      ],
      rows: [
        {
          item: 'CSR Grant — Coimbatore Textile Skill Trust (Sec. 135)',
          amountCr: 0.82,
          voucherRef: 'CSR-2 Receipt & RTGS #449180 cleared',
        },
        {
          item: 'TANGEDCO Captive Solar Off-Peak Tariff Rebate',
          amountCr: 0.64,
          voucherRef: 'Monthly utility credit memos reconciled',
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-untagged-asset-total',
      stage: 'risk-materiality',
      title: 'Total Book Value of Untagged Fixed Assets in Team B Sample (n = 10)',
      prompt:
        'Sum the recorded book values of the 3 Fixed Assets flagged as "Missing Tag" in Team B’s Working Paper (EX-03 / EX-04: FA-104, FA-107, and FA-109).',
      formatHint: 'Enter total book value in ₹ Crore up to 2 decimal places (e.g., 5.65)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 5.65,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-03', 'ex-04'],
      solutionSteps:
        'From EX-03 & EX-04: FA-104 Spinning Turbine S-7 (₹2.10 Cr) + FA-107 Auxiliary Generator G-3 (₹1.65 Cr) + FA-109 Loom Assembly Line B (₹1.90 Cr) = ₹5.65 Cr total book value of untagged sampled assets (2.83× Overall Materiality of ₹2.00 Cr).',
    },
    {
      id: 'calc-untagged-asset-rate',
      stage: 'testing',
      title: 'Untagged Fixed Asset Exception Rate (% of Sampled Book Value)',
      prompt:
        'Calculate the percentage of Team B’s ₹13.10 Cr Fixed Asset sample (EX-03) that lacked physical verification tags (₹5.65 Cr ÷ ₹13.10 Cr × 100).',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 43.13)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 43.13,
      tolerance: 0.15,
      weight: 1.0,
      referenceExhibitIds: ['ex-03', 'ex-04'],
      solutionSteps:
        'Total book value of the 10 sampled Fixed Assets (FA-101 to FA-110 in EX-03) = ₹13.10 Cr. Untagged subset = ₹5.65 Cr. Exception rate by book value = (₹5.65 Cr ÷ ₹13.10 Cr) × 100 = 43.13% (30.0% by item count, 3/10 assets)—far from a "minor administrative issue".',
    },
    {
      id: 'calc-total-misstatement-exposed',
      stage: 'testing',
      title: 'Combined Confirmed Misstatement Exposed by Independent Re-Performance',
      prompt:
        'Using EX-04 (External Audit Re-Performance Schedule), compute the TOTAL confirmed financial misstatement (in ₹ Crore) requiring adjustment to Draft PBT across Payroll (ghost workers) and Fixed Assets (scrapped/condemned assets only—exclude assets physically verified in Yard B).',
      formatHint: 'Enter total misstatement in ₹ Crore up to 2 decimal places (e.g., 9.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 9.0,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-03', 'ex-04'],
      solutionSteps:
        'From EX-04: (1) Payroll Batch #PR-Q3/Q4 unrecorded ghost casual wages = ₹5.00 Cr; (2) Fixed Assets unrecorded write-offs: FA-104 dismantled/sold as scrap = ₹2.10 Cr + FA-109 condemned/cannibalized = ₹1.90 Cr = ₹4.00 Cr (FA-107 ₹1.65 Cr was verified operational in Yard B with peeled label, so ₹0 impairment). Total Confirmed Misstatement = ₹5.00 Cr + ₹4.00 Cr = ₹9.00 Cr (4.50× OM; reducing Draft PBT from ₹40.00 Cr to ₹31.00 Cr).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select IA sub-team records, Payroll samples, Fixed Asset items, and Inventory count lots across EX-01 through EX-07 to inspect audit evidence before recording Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-team-a-payroll',
        referenceCode: 'IA-PR-09 / HR-APP',
        area: 'Team A — Purchases & Payroll Objectivity',
        description:
          'Vouch Team A reporting lines & bonus authority (EX-01, EX-02) against Q4 Payroll Batch #PR-Q3/Q4 re-performance (EX-04)',
        recordedAmountLabel: '₹42.00 Cr Payroll (Claimed Clean)',
        linkedExhibitId: 'ex-04',
        hasException: true,
        vouchingResult:
          'EX-02 proves CFO Ananya Rao approves Team A’s 30% annual KPI bonus and promotions (plus self-review of vendor/payroll checklists in EX-01). EX-04 re-performance exposes ₹5.00 Cr paid to 40 ghost casual-worker IDs via CFO override.',
      },
      {
        id: 'smp-team-b-fixed-assets',
        referenceCode: 'IA-FA-10 (FA-104/107/109)',
        area: 'Team B — Fixed Asset Competence & Tags',
        description:
          'Inspect Team B skill records (EX-02) and re-perform the 3 missing-tag assets out of 10 sampled items (₹13.10 Cr)',
        recordedAmountLabel: '₹5.65 Cr Untagged (₹13.10 Cr Sample)',
        linkedExhibitId: 'ex-04',
        hasException: true,
        vouchingResult:
          'EX-02 reveals 3 first-year CA articles (4–7 months tenure, zero FA/Ind AS 16 training). Re-performing the 3 untagged items (EX-04): FA-104 (₹2.10 Cr) scrapped Dec 2025; FA-109 (₹1.90 Cr) condemned Jan 2026 (= ₹4.00 Cr unrecorded loss); FA-107 (₹1.65 Cr) verified running in Yard B.',
      },
      {
        id: 'smp-team-c-inventory',
        referenceCode: 'IA-INV-12 / AC-2025-11',
        area: 'Team C — Cotton & Yarn Inventory Cell',
        description:
          'Cross-check Team C charter ring-fencing (EX-01, EX-02) and independent blind recount of 6 lots (₹12.00 Cr)',
        recordedAmountLabel: '₹24.00 Cr Cycle Count (₹48 Cr Inv.)',
        linkedExhibitId: 'ex-02',
        hasException: false,
        vouchingResult:
          'EX-01 & EX-02 confirm Team C (Engagement Partner Meenakshi Iyer, CIA + 2 specialists; 9 yrs experience) is 100% Audit Committee-appraised/bonused with zero ERP entry duties. EX-04 recount across 6 lots (₹12.00 Cr) yielded ₹0.00 Cr physical variance.',
      },
      {
        id: 'smp-direct-assistance-gate',
        referenceCode: 'DIR-ASST-INV',
        area: 'Direct Assistance Governance Check',
        description:
          'Test Partner’s proposal (EX-05) to assign the entire IA team to Direct Assistance on year-end Inventory counts',
        recordedAmountLabel: 'Year-End Inventory (₹48.00 Cr)',
        linkedExhibitId: 'ex-05',
        hasException: true,
        vouchingResult:
          'Partner proposed deploying all 10 IA staff with minimal supervision. Only Team C satisfies SA 610 objectivity & competence prerequisites; Team A must be excluded due to CFO bonus dependence, and significant judgments (NRV/obsolescence) must remain with the external auditor.',
      },
      {
        id: 'smp-csr-solar-distractor',
        referenceCode: 'CSR-SEC135-07',
        area: 'CSR & Solar Utility Rebate',
        description:
          'Inspect Sec. 135 CSR grant (₹0.82 Cr) and DISCOM solar rebate schedule (₹0.64 Cr)',
        recordedAmountLabel: '₹1.46 Cr Routine Items',
        linkedExhibitId: 'ex-07',
        hasException: false,
        vouchingResult:
          'CSR-2 form, RTGS confirmation, and utility credit memos match books cleanly; zero SA 610 or misstatement issue.',
      },
    ],
    findingSlots: [
      {
        id: 'fnd-objectivity-team-a',
        title: 'Finding 1 — SA 610 ¶15(a) Objectivity Trap (Team A Payroll & Purchases)',
        prompt:
          'Document Condition (EX-01, EX-02, EX-04 findings on Team A & ₹5.00 Cr payroll), Criteria (SA 610 ¶15(a) & ¶16), and Effect.',
        conditionPlaceholder:
          'Cite Team A’s 4 CAs reporting to CFO Ananya Rao for 30% bonus/promotions + ₹5.00 Cr ghost payroll in EX-04...',
        criteriaPlaceholder:
          'Cite SA 610 ¶15(a) organizational status/objectivity & ¶16 mandatory non-reliance...',
        effectPlaceholder:
          'State full rejection of IA reliance for Purchases & Payroll and ₹5.00 Cr substantive audit adjustment...',
        modelCondition:
          'Although Team A comprises 4 qualified CAs with documented programs, EX-02 confirms CFO Ananya Rao approves their promotions and 30% annual KPI bonuses, and EX-01 reveals Team A pre-clears vendor/payroll checklists (self-interest & self-review threats). Independent re-performance (EX-04) exposed ₹5.00 Cr paid to 40 ghost casual workers under CFO override despite Team A’s "clean" report (EX-03).',
        modelCriteria:
          'Under SA 610 ¶15(a) & ¶16, the external auditor shall NOT use the work of internal auditors when organizational status and compensation policies fail to adequately support objectivity—especially in high-risk/fraud-prone cycles like Purchases & Payroll.',
        modelEffect:
          'Reliance on Team A for Purchases and Payroll is strictly prohibited; full substantive external audit testing is required, exposing a ₹5.00 Cr (2.50× OM) payroll fraud adjustment and SA 240/TCWG escalation.',
      },
      {
        id: 'fnd-competence-reperf-team-b',
        title: 'Finding 2 — SA 610 ¶15(b)–16 Competence Deficit & Fixed Asset Re-Performance (Team B)',
        prompt:
          'Document Condition (EX-02 1st-yr articles + EX-03/04 ₹5.65 Cr untagged sample → ₹4.00 Cr scrapped), Criteria (SA 610 ¶15(b), ¶16 & ¶18–24), and Effect.',
        conditionPlaceholder:
          'Contrast Audit Committee reporting with 3 1st-yr articles lacking FA training; detail FA-104/107/109 re-performance...',
        criteriaPlaceholder:
          'Cite SA 610 ¶15(b) competence prerequisite & ¶18–24 mandatory re-performance...',
        effectPlaceholder:
          'Quantify 43.13% untagged rate (₹5.65 Cr / ₹13.10 Cr) and ₹4.00 Cr confirmed write-off (FA-104 + FA-109)...',
        modelCondition:
          'Team B reports to the Audit Committee and uses systematic templates (EX-02), yet relies on 3 first-year CA articles (4–7 months tenure, zero Fixed Asset/Ind AS 16 training). Their sample (n=10, ₹13.10 Cr) dismissed 3 missing-tag assets totaling ₹5.65 Cr (43.13% of sampled book value) as a minor label gap (EX-03). Independent re-performance (EX-04) proved FA-104 (₹2.10 Cr) and FA-109 (₹1.90 Cr) were physically scrapped/condemned, while FA-107 (₹1.65 Cr) runs in Yard B.',
        modelCriteria:
          'Under SA 610 ¶15(b) & ¶16, objectivity and templates never cure a lack of technical competence; under SA 610 ¶18–24, external auditors must evaluate adequacy through independent re-performance.',
        modelEffect:
          'Team B’s Fixed Asset conclusions cannot be relied upon; external testing confirms ₹4.00 Cr (2.00× OM) unrecorded asset write-offs (bringing total confirmed PBT misstatement to ₹9.00 Cr) and requires extending Fixed Asset verification.',
      },
      {
        id: 'fnd-selective-reliance-da-team-c',
        title: 'Finding 3 — Selective Reliance & Direct Assistance Safeguards (Team C Inventory Only)',
        prompt:
          'Document Condition (EX-01/EX-02 Team C ring-fencing + EX-04 ₹0.00 Cr variance vs. Partner’s blanket DA proposal), Criteria (SA 610 ¶15 & ¶20/¶26–35), and Effect.',
        conditionPlaceholder:
          'Identify Team C (Engagement Partner Meenakshi Iyer, AC-only bonus, 9 yrs experience, ₹0 variance on ₹12 Cr recount) vs Team A/B exclusions...',
        criteriaPlaceholder:
          'Cite SA 610 ¶15 three pillars and Direct Assistance safeguards (written confirmations, TCWG, supervision, no judgment outsourcing)...',
        effectPlaceholder:
          'Allow limited physical count reliance/DA strictly via Team C under external supervision while retaining NRV/valuation judgments...',
        modelCondition:
          'Cross-checking EX-01, EX-02, and EX-04 reveals that Team C (Cotton & Yarn Inventory Cell, led by Engagement Partner Meenakshi Iyer, CIA) is ring-fenced under Board Resolution #AC-2025-11: 100% Audit Committee appraisal/bonus, 9 years textile inventory experience, zero ERP posting role, and 0% error across ₹12.00 Cr independent recount.',
        modelCriteria:
          'Under SA 610 ¶15, Team C satisfies Objectivity, Competence, and Systematic Approach for physical existence testing. Under SA 610 ¶20 / ¶26–35, Direct Assistance on year-end Inventory counts is permitted ONLY using objective Team C staff after written confidentiality/objectivity confirmations, TCWG notification (SA 260), retention of all significant valuation/NRV judgments, and active direction, supervision, and review.',
        modelEffect:
          'Avoids both unsafe blanket reliance (blocking Team A & unverified Team B work) and inefficient blanket rejection, enabling compliant physical-count support via Team C while preserving sole external audit responsibility.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-objectivity-trap',
      stage: 'risk-materiality',
      title: 'SA 610 ¶15(a) Objectivity Trap — Evaluating Team A for Purchases & Payroll',
      context:
        'Engagement Partner Engagement Partner Ravi Sharma (EX-05) directs you to rely on Team A’s working papers for Purchases (₹220.00 Cr) and Payroll (₹42.00 Cr) because all 4 staff are qualified CAs with documented audit programs. However, EX-01 and EX-02 show Head of IA Rakesh Verma depends on CFO Ananya Rao for appraisals and 30% KPI bonuses, and pre-clears vendor/payroll checklists.',
      prompt:
        'Under SA 610 ¶15(a) and ¶16, how must you respond to relying on Team A for Purchases and Payroll?',
      options: [
        {
          id: 'opt-obj-refuse',
          text: 'Refuse reliance on Team A for Purchases and Payroll: CFO bonus/promotion control creates self-interest and self-review threats violating SA 610 ¶15(a)—perform independent external testing.',
        },
        {
          id: 'opt-obj-accept-ca',
          text: 'Rely on Team A’s Purchases and Payroll working papers because all 4 staff are qualified ICAI Chartered Accountants governed by the Code of Ethics and standardised audit checklists.',
        },
        {
          id: 'opt-obj-rep-letter',
          text: 'Accept Team A’s Payroll sign-off after taking an SA 580 representation from CFO Ananya Rao confirming she never influenced their bonus reviews.',
        },
        {
          id: 'opt-obj-rely-purchases-only',
          text: 'Reject Team A solely for Payroll (₹42.00 Cr) where CFO bias is visible, while continuing to rely on their Purchases testing (₹220.00 Cr) supported by documented audit programs without performing independent vendor-master checks.',
        },
      ],
      correctOptionId: 'opt-obj-refuse',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 610 ¶15(a) & ¶16',
      debriefExplanation:
        'Under **SA 610 ¶15(a) & ¶16**, personal qualification (`ACA`) never cures organizational dependence. Because CFO Ananya Rao approves Team A’s `30%` KPI bonuses and promotions (`EX-02`) over cycles she controls (`Payroll ₹42.00 Cr` & `Purchases ₹220.00 Cr`), objectivity fails—and `EX-04` proves this lapse concealed `₹5.00 Cr` in ghost payroll.',
    },
    {
      id: 'dec-competence-pillar',
      stage: 'risk-materiality',
      title: 'SA 610 ¶15(b)–16 Competence Pillar — Evaluating Team B on Fixed Assets',
      context:
        'Team B reports 100% to the Audit Committee (zero CFO bonus influence) and uses standardized asset checklists (EX-02). Yet EX-02 shows the 3 field verifiers are first-year CA article assistants (4–7 months tenure, zero Fixed Asset / Ind AS 16 experience), and EX-03 shows they left 3 missing-tag assets (₹5.65 Cr out of ₹13.10 Cr) unresolved.',
      prompt:
        'Which decision properly applies SA 610 ¶15–16 and ¶18–24 to Team B’s Fixed Asset work?',
      options: [
        {
          id: 'opt-comp-reperform',
          text: 'Reject Team B’s unverified Fixed Asset conclusion under SA 610 ¶15(b)–16: AC objectivity cannot cure competence gaps—re-perform checks on the 3 untagged assets (₹5.65 Cr).',
        },
        {
          id: 'opt-comp-accept-ac',
          text: 'Rely fully on Team B’s Fixed Asset working papers because Audit Committee reporting and standardised templates satisfy the dominant SA 610 pillars even with junior verifiers.',
        },
        {
          id: 'opt-comp-accept-verbal',
          text: 'Accept Team B’s conclusion that missing tags are clerical lags after taking the Plant Manager’s verbal assurance that all 10 machines remain on site.',
        },
        {
          id: 'opt-comp-rely-50pct',
          text: 'Treat Team B as 50% reliable given their independent Audit Committee reporting line, and record a generic impairment provision for half of the ₹5.65 Cr untagged balance without conducting physical yard inspection or scrap-pass vouching.',
        },
      ],
      correctOptionId: 'opt-comp-reperform',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      weight: 1.5,
      standardReference: 'SA 610 ¶15(b), ¶16 & ¶18–24',
      debriefExplanation:
        'SA 610 ¶15–16 requires **all three pillars**—Objectivity, Competence, AND Systematic Approach—simultaneously. Team B’s 3 first-year article assistants lacked Fixed Asset competence and overlooked `₹4.00 Cr` of physically scrapped machinery (`FA-104` `₹2.10 Cr` + `FA-109` `₹1.90 Cr`) inside the `₹5.65 Cr` (`43.13%`) untagged subset (`EX-04`).',
    },
    {
      id: 'dec-selective-reliance-twist',
      stage: 'testing',
      title: 'Cross-Exhibit Reliance Map — Distinguishing Reliable vs. Unreliable IA Cycles',
      context:
        'Now integrate all four governance and re-performance exhibits (EX-01, EX-02, EX-03, EX-04) across all three Internal Audit teams (Team A Payroll/Purchases, Team B Fixed Assets, and Team C Cotton/Yarn Inventory).',
      prompt:
        'Based strictly on cross-checking EX-01 through EX-04, which reliance mapping accurately reflects SA 610 ¶15–18?',
      options: [
        {
          id: 'opt-sel-team-c-only',
          text: 'Apply selective reliance: bar Team A (CFO bonus + ₹5.00 Cr payroll) and Team B (competence gap + ₹4.00 Cr scrap in FA-104/109); permit partial reliance only on Team C’s physical count existence (₹12.00 Cr, 0% variance), retaining NRV judgment.',
        },
        {
          id: 'opt-sel-reject-all-10',
          text: 'Reject the entire 10-person Internal Audit department across all cycles (including Team C’s Inventory count evidence) because Head of IA Rakesh Verma’s Payroll team reports to CFO Ananya Rao, disregarding cycle-level independence.',
        },
        {
          id: 'opt-sel-accept-team-b-and-c',
          text: 'Rely equally on both Team B (Fixed Assets) and Team C (Inventory) since both groups receive their appraisals and KPI bonuses directly from the Audit Committee rather than from the CFO.',
        },
        {
          id: 'opt-sel-team-a-low-risk',
          text: 'Use Team A solely for Fixed Asset and Inventory cut-off sign-offs while rotating Team B’s first-year article assistants onto Payroll reconciliation and vendor-master exception clearance across all manufacturing units.',
        },
      ],
      correctOptionId: 'opt-sel-team-c-only',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      weight: 2.0,
      standardReference: 'SA 610 ¶15–18 & ¶23–24',
      debriefExplanation:
        'Cross-checking `EX-01` (Board Res. `#AC-2025-11`), `EX-02` (`100%` AC appraisal/bonus + `9 yrs` textile inventory competence), and `EX-04` (`₹0.00 Cr` variance on `₹12.00 Cr` independent recount) proves **Team C (`Engagement Partner Meenakshi Iyer, CIA`) IS reliable for physical inventory existence**—unlike Team A (`objectivity failure`) and Team B (`competence failure`)!',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Partner & CFO Pushback on Qualified CAs & "Minor" Asset Tags',
      context:
        'Following CFO Ananya Rao’s 11 April email (EX-05), Partner Engagement Partner Ravi Sharma joins the call to challenge your rejection of Team A’s Payroll work and your demand to adjust Fixed Assets.',
      dialogue: [
        {
          speaker: 'Ananya Rao & Engagement Partner Ravi Sharma',
          role: 'Client CFO & Engagement Partner',
          statement:
            'Look at the two sides sensibly: (1) Team A’s 4 CAs hold valid ICAI memberships and signed clean WPs—insinuating CFO bias insults qualified professionals and blows our budget by 140 hours; and (2) even on Team B’s Fixed Asset sample, 3 missing metal plates out of 10 assets is just a plant-floor labeling delay—all machines exist on site, so zero PBT adjustment is warranted!',
        },
      ],
      prompt: 'How do you refute BOTH arguments conclusively using EX-02 and EX-04?',
      options: [
        {
          id: 'opt-c1-refute-9cr',
          text: 'Refute both claims: ICAI membership cannot cure CFO bonus bias (SA 610 ¶15(a)), EX-04 exposed ₹5.00 Cr ghost payroll, and FA-104 (₹2.10 Cr) & FA-109 (₹1.90 Cr) were scrapped—₹9.00 Cr total (4.50× OM), with only FA-107 (₹1.65 Cr) intact.',
        },
        {
          id: 'opt-c1-compromise-5cr',
          text: 'Agree to adjust ₹5.00 Cr for the ghost payroll found in EX-04, while conceding Team B’s Fixed Assets since missing metal plates never prove physical asset disposal across the plant.',
        },
        {
          id: 'opt-c1-adjust-565cr',
          text: 'Demand an immediate ₹5.65 Cr Fixed Asset write-off covering all 3 untagged assets (FA-104, FA-107, and FA-109) regardless of EX-04 inspection, while leaving Team A’s Payroll sign-off unadjusted and closing the engagement within the original 140-hour budget.',
        },
        {
          id: 'opt-c1-audit-budget',
          text: 'Drop both adjustments to preserve the 140-hour budget and issue an Unmodified Opinion with an SA 706 Emphasis of Matter noting Fixed Asset re-tagging is pending.',
        },
      ],
      correctOptionId: 'opt-c1-refute-9cr',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 610 ¶15–18 & ¶24, SA 240 & SA 705',
      debriefExplanation:
        'Re-performance settles both disputes empirically: **Team A missed `₹5.00 Cr` ghost payroll** (`EX-04`), and **Team B’s "minor tagging lag" (`43.13%` of sampled value = `₹5.65 Cr`) hid `₹4.00 Cr` of scrapped/condemned machinery** (`FA-104` `₹2.10 Cr` + `FA-109` `₹1.90 Cr`), while `FA-107` (`₹1.65 Cr`) was verified intact (`₹9.00 Cr` net PBT adjustment = `4.50× OM`).',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Partner’s Year-End Inventory Direct Assistance Pushback',
      context:
        'Having conceded the Payroll and Fixed Asset adjustments, Partner Engagement Partner Ravi Sharma tries one final time to recover hours on the ₹48.00 Cr year-end Inventory physical count.',
      dialogue: [
        {
          speaker: 'Engagement Partner Ravi Sharma, FCA',
          role: 'Engagement Partner',
          statement:
            'Fine, we’ll book the ₹9.00 Cr adjustments. But for the 31 March year-end Inventory count (₹48.00 Cr), Team C did a spotless cycle count and the IA staff know Kaveri’s godowns better than our juniors! Let’s use Rakesh Verma’s whole IA team under Direct Assistance to count, reconcile, and evaluate obsolete yarn provisions with light review so we finish on time.',
        },
      ],
      prompt: 'Which Direct Assistance plan strictly complies with SA 610 ¶20 / ¶26–35?',
      options: [
        {
          id: 'opt-c2-da-safeguards',
          text: 'Apply SA 610 ¶26–35: bar Team A; restrict Direct Assistance to Team C on routine counts only; obtain written confirmations; inform the Audit Committee (SA 260); keep NRV/sampling judgments external.',
        },
        {
          id: 'opt-c2-da-all-ia',
          text: 'Allow all 10 IA personnel (including Rakesh Verma’s Team A) to perform Direct Assistance inventory counts and draft the final NRV obsolescence provision schedule, subject solely to high-level Engagement Partner sign-off after year-end.',
        },
        {
          id: 'opt-c2-da-ban-all',
          text: 'Prohibit even Team C from providing Direct Assistance under SA 610 because external auditors are legally barred from using internal auditors for physical stock counts.',
        },
        {
          id: 'opt-c2-da-verbal',
          text: 'Deploy Team C on Direct Assistance for both physical counts and obsolete-yarn valuation after taking verbal confirmation from CFO Ananya Rao and without formal SA 260 notice to the Audit Committee.',
        },
      ],
      correctOptionId: 'opt-c2-da-safeguards',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 610 ¶20 & ¶26–35 & SA 260',
      debriefExplanation:
        'Under **SA 610 ¶26–35** (often referenced alongside legacy `¶20`), Direct Assistance IS permitted ONLY where objectivity & competence threats are low/safeguarded (**excluding Team A**, permitting **Team C** strictly on routine count observation), significant judgments (**NRV / obsolescence / sampling**) remain solely with the external auditor, written entity + IA confirmations are secured, TCWG is informed, and active direction/supervision/review (`¶33`) is documented.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa610-reliance-da-plan',
      title: 'Cycle-by-Cycle SA 610 Reliance Assessment & Year-End Direct Assistance Plan',
      prompt:
        'Prepare a formal two-part working-paper deliverable for Engagement Partner Engagement Partner Ravi Sharma and the Audit Committee of Kaveri Spinning Ltd. (FY 2025–26; Draft PBT ₹40.00 Cr; Overall Materiality ₹2.00 Cr):\n' +
        '1. **Part A — Cycle-by-Cycle SA 610 Reliance & Re-Performance Assessment**: Evaluate **Team A** (Purchases & Payroll), **Team B** (Fixed Assets `n = 10` / `₹13.10 Cr`), and **Team C** (Cotton & Yarn Inventory `₹48.00 Cr`) against all three **SA 610 ¶15** pillars (Objectivity, Competence, Systematic Approach) using **EX-01–EX-04**. Explain why reliance differs by sub-team, quantify the **`₹5.65 Cr` (`43.13%`)** untagged Fixed Asset subset, distinguish **`FA-104`/`FA-109` (`₹4.00 Cr` write-off)** from **`FA-107` (`₹1.65 Cr` physically verified)**, and reconcile the **`₹9.00 Cr` (`4.50× OM`)** total adjustment (`₹40.00 Cr → ₹31.00 Cr` PBT).\n' +
        '2. **Part B — Year-End Inventory Direct Assistance Plan (`SA 610 ¶20 / ¶26–35`)**: Specify exactly which IA staff are **excluded vs. eligible**, list mandatory **pre-conditions** (written entity non-interference & IA confidentiality/objectivity confirmations; Audit Committee `SA 260` communication), define **judgment boundaries** (NRV/obsolescence/sampling retained by external auditor), and detail **direction, supervision & re-performance** protocols.',
      guidanceNote:
        'Separate Part A (Reliance Matrix & Re-Performance Quantification) and Part B (Direct Assistance Governance Plan), citing exact exhibit IDs, asset tags, ₹ Crore figures, and SA 610 references.',
      recommendedWords: '500–750 words',
      minWordCount: 313,
      modelAnswer: [
        'PART A — CYCLE-BY-CYCLE SA 610 RELIANCE & RE-PERFORMANCE ASSESSMENT (KAVERI SPINNING LTD., FY 2025–26)',
        '1. Purchases (₹220.00 Cr) & Mill Payroll (₹42.00 Cr) — Team A (4 Qualified CAs): RELIANCE PROHIBITED (SA 610 ¶15(a) & ¶16). Although Team A holds ACA qualifications and templates, EX-02 confirms CFO Ananya Rao approves Team A’s promotions and 30% annual KPI bonuses, and EX-01 reveals Team A pre-clears vendor/payroll checklists (self-interest & self-review threats). Independent external testing (EX-04) exposed ₹5.00 Cr (2.50× OM) paid to 40 ghost casual workers under CFO manual override despite Team A’s clean WP (#IA-PR-09). Full external substantive testing & SA 240 escalation required.',
        '2. Fixed Assets PPE (₹145.00 Cr Block; Sample ₹13.10 Cr) — Team B (3 First-Year Articles + 1 Sup.): RELIANCE PROHIBITED WITHOUT RE-PERFORMANCE (SA 610 ¶15(b)–16 & ¶18–24). Despite Audit Committee reporting and checklists, EX-02 proves 3 first-year CA articles (4–7 months tenure) lacked Fixed Asset/Ind AS 16 competence. Team B dismissed 3 missing-tag assets totaling ₹5.65 Cr (43.13% of ₹13.10 Cr sample; 30% item rate) as a minor gap (EX-03). External re-performance (EX-04) proved FA-104 (₹2.10 Cr scrapped Dec 2025) and FA-109 (₹1.90 Cr condemned Jan 2026) represent ₹4.00 Cr unrecorded write-offs, while FA-107 (₹1.65 Cr) runs in Yard B with a peeled label. Combined PBT Misstatement = ₹5.00 Cr + ₹4.00 Cr = ₹9.00 Cr (4.50× OM; Restated PBT = ₹31.00 Cr).',
        '3. Raw Cotton & Finished Yarn Inventory (₹48.00 Cr) — Team C (Engagement Partner Meenakshi Iyer, CIA + 2 Specialists): SELECTIVE RELIANCE PERMITTED FOR PHYSICAL EXISTENCE ONLY. Cross-checking EX-01 (Board Res. #AC-2025-11), EX-02 (100% Audit Committee appraisal/bonus, 9 yrs textile inventory experience, zero ERP posting duties), and EX-04 (₹0.00 Cr variance across ₹12.00 Cr independent recount) verifies Team C meets all three SA 610 ¶15 pillars for physical quantity existence; NRV, moisture shrinkage, and obsolescence remain solely with external auditors.',
        'PART B — SA 610 DIRECT ASSISTANCE PLAN FOR 31 MARCH INVENTORY COUNT',
        '1. Staff Eligibility & Exclusions: Strictly EXCLUDE Rakesh Verma and Team A (disqualified under SA 610 ¶27 due to CFO bonus dependence) and untrained first-year articles on judgment tasks. Permit ONLY objective, competent Team C personnel for physical count sheet execution under external audit assignment.',
        '2. Mandatory Governance & Written Confirmations (SA 610 ¶29–32): Obtain (a) written entity agreement that management/CFO will NOT intervene in Team C’s work for the external auditor; (b) written IA confirmations regarding confidentiality and disclosure of any objectivity threats; and (c) formal SA 260 Audit Committee communication detailing the nature and extent of planned Direct Assistance.',
        '3. Judgment Boundaries & Active Supervision (SA 610 ¶30, ¶33): External audit team retains 100% responsibility for sampling selection, cutoff determination, NRV/obsolescence provisions, and risk of fraud. External seniors must actively direct Team C counters, perform blind double-recounts across high-value lots, review every count sheet, and retain sole responsibility for the audit opinion (SA 610 ¶11).',
      ],
      keyTerms: [
        { term: 'SA 610 ¶15', aliases: ['objectivity', 'competence', '30% bonus', 'Team A'], rubricPointId: 'rub-obj-team-a', minOccurrences: 1 },
        { term: '5.65', aliases: ['43.13', 'FA-104', 'FA-107', 'FA-109'], rubricPointId: 'rub-comp-fa-reperf', minOccurrences: 1 },
        { term: '9.00', aliases: ['5.00', '4.00', '31.00', 'ghost'], rubricPointId: 'rub-supervision-judgment', minOccurrences: 1 },
        { term: 'Team C', aliases: ['Meenakshi Iyer', 'AC-2025-11', 'Inventory', '0.00'], rubricPointId: 'rub-selective-team-c', minOccurrences: 1 },
        { term: 'Direct Assistance', aliases: ['written confirmation', 'supervision', 'NRV', 'Audit Committee'], rubricPointId: 'rub-da-safeguards', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-obj-team-a',
          criterion: 'Team A Objectivity Trap & ₹5.00 Cr Ghost Payroll (SA 610 ¶15(a) & ¶16)',
          detail: 'Refutes ICAI-qualification excuse using CFO 30% bonus/self-review dependency (EX-01/02) and links to ₹5.00 Cr ghost payroll (EX-04).',
          maxPoints: 6,
        },
        {
          id: 'rub-comp-fa-reperf',
          criterion: 'Team B Competence Deficit, 43.13% Untagged Rate & ₹4.00 Cr Asset Write-Off',
          detail: 'Quantifies ₹5.65 Cr (43.13% of ₹13.10 Cr), distinguishes scrapped FA-104/109 (₹4.00 Cr) from intact FA-107 (₹1.65 Cr), and sums ₹9.00 Cr total.',
          maxPoints: 7,
        },
        {
          id: 'rub-selective-team-c',
          criterion: 'Hidden Twist — Selective Reliance on Team C (Inventory Existence Only)',
          detail: 'Cross-checks EX-01/02/04 to prove Team C (AC-only bonus, 9 yrs competence, 0% variance) is reliable for count existence while keeping NRV external.',
          maxPoints: 7,
        },
        {
          id: 'rub-da-safeguards',
          criterion: 'Direct Assistance Exclusions, Written Confirmations & TCWG Notice',
          detail: 'Bars Team A, limits DA to Team C physical counts, requires written non-interference/confidentiality confirmations, and schedules SA 260 notice.',
          maxPoints: 5,
        },
        {
          id: 'rub-supervision-judgment',
          criterion: 'Active Supervision, Re-Performance & Retention of Sole Responsibility',
          detail: 'Retains NRV/obsolescence/sampling judgments externally and specifies blind recounts, review, and SA 610 sole audit responsibility.',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-objectivity-team-a',
      title: 'SA 610 ¶15(a) Objectivity Trap — Rejecting CFO-Dependent Team A & Exposing ₹5.00 Cr Payroll Fraud',
      summary:
        'Rejected reliance on Team A’s 4 qualified CAs for Purchases & Payroll because CFO Ananya Rao approves their promotions and 30% annual KPI bonuses (EX-02) alongside self-review of pre-cleared checklists (EX-01). Independent substantive testing exposed ₹5.00 Cr paid to 40 ghost casual workers (EX-04).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      standardReference: 'SA 610 ¶15(a) & ¶16, SA 240',
      detectionDecisionIds: ['dec-objectivity-trap', 'dec-conf-1'],
      detectionSampleIds: ['smp-team-a-payroll'],
    },
    {
      id: 'iss-competence-team-b',
      title: 'SA 610 ¶15(b)–16 Competence Deficit & Re-Performance of 3 Untagged Fixed Assets (₹5.65 Cr / ₹4.00 Cr Write-Off)',
      summary:
        'Identified that Team B’s 3 first-year article assistants lacked Fixed Asset competence despite Audit Committee reporting (EX-02), quantified the ₹5.65 Cr (43.13%) untagged subset in EX-03, and re-performed EX-04 to prove FA-104 (₹2.10 Cr) & FA-109 (₹1.90 Cr) were scrapped (= ₹4.00 Cr write-off, ₹9.00 Cr combined PBT misstatement), while FA-107 (₹1.65 Cr) runs in Yard B.',
      provingExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      standardReference: 'SA 610 ¶15(b), ¶16 & ¶18–24',
      detectionDecisionIds: ['dec-competence-pillar', 'dec-conf-1'],
      detectionCalculationIds: ['calc-untagged-asset-total', 'calc-untagged-asset-rate', 'calc-total-misstatement-exposed'],
      detectionSampleIds: ['smp-team-b-fixed-assets'],
    },
    {
      id: 'iss-selective-team-c-twist',
      title: 'Hidden Cross-Exhibit Twist — Team C Passes SA 610 Pillars for Cotton & Yarn Inventory Existence',
      summary:
        'Cross-checking EX-01 (Board Resolution #AC-2025-11), EX-02 (100% Audit Committee bonus authority, 9 yrs textile inventory experience, zero ERP entries), and EX-04 (₹0.00 Cr recount variance across ₹12.00 Cr) proved Team C (Engagement Partner Meenakshi Iyer, CIA) IS reliable for physical count existence—preventing an inaccurate blanket rejection of the entire IA function.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      standardReference: 'SA 610 ¶15–18',
      detectionDecisionIds: ['dec-selective-reliance-twist'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      detectionSampleIds: ['smp-team-c-inventory'],
    },
    {
      id: 'iss-direct-assistance-plan',
      title: 'SA 610 Direct Assistance Safeguards — Restricting Scope to Team C Under Active External Supervision',
      summary:
        'Blocked Partner Engagement Partner Ravi Sharma’s plan to deploy Team A and outsource NRV obsolescence judgments on the ₹48.00 Cr year-end Inventory count (EX-05), restricting Direct Assistance solely to Team C physical counting with written confirmations, SA 260 TCWG notice, and active supervision/re-performance.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      standardReference: 'SA 610 ¶20 & ¶26–35 & SA 260',
      detectionDecisionIds: ['dec-conf-2'],
      detectionSampleIds: ['smp-direct-assistance-gate'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Why is professional qualification (4 qualified CAs in Team A) insufficient to rely on Internal Audit under SA 610 ¶15–16, and how can an IA department be reliable for one cycle (Team C) yet unusable for another (Team A)?',
      standardReference: 'SA 610 ¶15–16',
      suggestedAnswer:
        'SA 610 ¶15 evaluates Competence separately from Objectivity. Even highly qualified CAs fail SA 610 ¶15(a) when CFO Ananya Rao approves their promotions and 30% annual KPI bonuses and they pre-clear vendor/payroll checklists (self-interest & self-review threats). Conversely, where Board Resolution #AC-2025-11 insulates Team C (Engagement Partner Meenakshi Iyer, CIA) under 100% Audit Committee appraisal/bonus, prohibits ERP accounting duties, and is backed by 9 years competence and 0% recount variance (EX-04), Team C passes all three SA 610 ¶15 pillars for physical count existence.',
    },
    {
      id: 'fu-2',
      question:
        'Why did re-performing the 3 untagged Fixed Assets (₹5.65 Cr out of ₹13.10 Cr = 43.13%) produce a ₹4.00 Cr adjustment rather than a ₹5.65 Cr adjustment or zero adjustment?',
      standardReference: 'SA 610 ¶18–24 & Ind AS 16',
      suggestedAnswer:
        'Missing physical identification tags are an audit red flag requiring physical re-performance under SA 610, not automatic proof of disposal nor an ignorable clerical error. Inspecting the mill floor, scrap gate passes (#SC-882), and condemnation records (#ENG-CON-19) in EX-04 proved FA-104 (₹2.10 Cr) was sold as scrap and FA-109 (₹1.90 Cr) was cannibalized—requiring ₹4.00 Cr derecognition—whereas FA-107 (₹1.65 Cr) was verified operating in Yard B with a peeled aluminum tag (requiring re-tagging, zero write-off).',
    },
    {
      id: 'fu-3',
      question:
        'What four mandatory conditions must be satisfied before external auditors may use internal auditors to provide Direct Assistance during Kaveri Spinning’s year-end inventory count?',
      standardReference: 'SA 610 ¶26–35 & SA 260',
      suggestedAnswer:
        '(1) Evaluate threats to objectivity and competence—barring Team A due to CFO bonus dependence and using only Team C; (2) Limit tasks strictly to non-judgmental execution (routine physical counting), prohibiting IA from making materiality, sampling, fraud-risk, or NRV/obsolescence valuation judgments; (3) Obtain written entity confirmation of non-interference, written IA confirmations of confidentiality and objectivity, and communicate planned nature/extent to the Audit Committee (SA 260); and (4) Actively direct, supervise, and review their work, including independent blind recounts.',
    },
  ],
};
