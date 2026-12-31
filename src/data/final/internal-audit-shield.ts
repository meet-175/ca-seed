import type { FinalCaseDefinition } from './types';

export const INTERNAL_AUDIT_SHIELD_CASE: FinalCaseDefinition = {
  id: 'internal-audit-shield',
  clientId: 'ca-final-internal-audit',
  caseCode: 'FIN-IA-SHIELD',
  title: 'Internal Audit — The Governance Shield',
  subtitle:
    'Dual Reporting Charter (TCWG vs CEO), 3-Pillar Scope Classifier, 1,000-Hour RBIA Heat Map, Cross-Exhibit Scope Restriction Check & SA 610 Reliance Dossier',
  auditType:
    'Internal Audit Governance, Risk-Based Internal Audit (RBIA) & Statutory Reliance — Companies Act Sec. 138, SEBI LODR, SIA / IIA Standards & SA 610',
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
    clientName: 'Navoday FinTech & Industrial Holdings Ltd. (NFIHL)',
    entityProfile:
      'Listed FinTech & Automated Manufacturing Conglomerate · ₹835.00 Cr Core Risk Exposure · 1,000 Quarterly IA Hours · Mumbai',
    roleTitle: 'Chief Audit Executive (CAE) — Internal Audit Function',
    reportingPeriod: 'FY 2026–27 Annual Audit Charter & Q4 FY 2025–26 Incident Transition',
    applicableStandards: [
      'Companies Act, 2013 — Section 138 & Companies (Accounts) Rules (Mandatory Internal Audit & Scope)',
      'SEBI (LODR) Regulations, 2015 — Regulation 18 (Audit Committee Oversight of Internal Audit Independence)',
      'IIA Standards / ICAI Standards on Internal Audit (SIA) (Dual Reporting Line & Risk-Based Internal Audit — RBIA)',
      'SA 610 (Revised) — Using the Work of Internal Auditors (¶15: Objectivity, Competence & Systematic Approach)',
      'RBI Digital Lending Guidelines & COSO / Enterprise Risk Management Principles',
    ],
    background: [
      'You have been appointed as the Chief Audit Executive (CAE) of Navoday FinTech & Industrial Holdings Ltd. (NFIHL), a listed conglomerate operating a newly launched Crypto Trading Desk, automated Digital Lending operations, automated manufacturing plants, and centralized Treasury/Payroll shared services.',
      'Upon joining, CFO Ananya Rao circulated a Draft Internal Audit Charter alongside executive scheduling notes that cap your annual/quarterly audit budget at 1,000 hours. Meanwhile, Statutory Auditor Engagement Partner Meera Deshmukh has requested documentation to decide whether the external audit team can rely on Internal Audit work under SA 610.',
      'Your evidence vault contains the Draft Internal Audit Charter & Directives (EX-01), the Enterprise Audit Universe & Inherent Risk Register (EX-02), the Q4 IT Security & Compliance Incident Log (EX-03), Management’s Proposed 1,000-Hour Audit Budget & RBIA Benchmark (EX-04), Correspondence from CEO Vikram Malhotra, CFO Ananya Rao, and Statutory Auditor Engagement Partner Meera Deshmukh (EX-05), an SA 610 & Charter Governance Reference Note (EX-06), plus two routine administrative circulars.',
      'Examine every exhibit carefully, secure your functional reporting independence to the Audit Committee, classify NFIHL’s engagements across Financial, Operational, and Compliance scopes, allocate all 1,000 RBIA hours accurately against enterprise risk, uncover any hidden scope obstacles, and prepare the revised Annual Audit Plan and Audit Committee Governance Memo.',
    ],
    objectives: [
      'Reject CFO reporting and establish dual reporting: functionally to the Audit Committee (TCWG) and administratively to the CEO.',
      'Classify NFIHL audit engagements accurately across Operational (95% automated factory efficiency), Compliance (RBI digital lending adherence), and Financial (AP ledger accuracy) pillars.',
      'Shift the 1,000-hour RBIA plan away from the high-volume Payroll trap toward genuine critical risk (led by the High-Risk Crypto Trading Desk), verifying all division codes across exhibits.',
      'Deliver the complete SA 610 reliance dossier (Audit Charter, Working Papers, Independence proofs, and Quality Control procedures) rather than final audit reports alone.',
    ],
    financialSnapshot: [
      {
        label: 'Quarterly / Plan IA Pool',
        value: '1,000 Hours',
        sublabel: 'Draft Allocation: 800 Hrs on Payroll',
      },
      {
        label: 'Crypto Trading Desk (DIV-01)',
        value: '₹420.00 Cr',
        sublabel: 'Risk Score: 25 / 25 (Critical · New Desk)',
      },
      {
        label: 'Payroll Transactions (DIV-05)',
        value: '42,000 / yr',
        sublabel: 'Risk Score: 4 / 25 (Low · Automated)',
      },
      {
        label: 'Statutory Auditor Gate',
        value: 'SA 610 Review',
        sublabel: 'Engagement Partner Meera Deshmukh · 10 Days to Filing',
      },
    ],
    partnerMemo:
      'Audit Committee Chair Sunita Narayanan: "Our previous internal team reported through Finance and spent 80% of its hours ticking payroll batches. Before signing the Charter, audit the Draft Charter clauses word-for-word against our Audit Universe and Q4 security logs, reclaim hours from low-risk volume, and clarify exact SA 610 deliverables."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Draft Internal Audit Charter & Administrative Directives (Circulated by CFO Office)',
      category: 'Governance & Charter Draft',
      date: '04 April 2026',
      kind: 'document',
      issuer: 'Office of the Chief Financial Officer — Navoday FinTech & Industrial Holdings Ltd.',
      referenceNo: 'NFIHL-CHRT-2026-DFT',
      isKeyEvidence: true,
      evidenceRationale:
        'Contains two critical governance threats: Clause 2.1 forces CAE to report functionally to CFO Ananya Rao (self-review breach), AND Clause 4.3 quietly enforces CEO Directive ED-2026-09 (18 Jan 2026) excluding Division Code DIV-04 from Internal Audit scope — which links to EX-02 and EX-03 to reveal a blocked ₹50.00 Cr high-risk zone.',
      summary:
        'Proposed Charter defining CAE reporting hierarchy, routine voucher testing mandate, and temporary division exclusions.',
      sections: [
        {
          heading: 'Clause 2 — Reporting Line & Routine Verification Mandate',
          paragraphs: [
            'Clause 2.1 (Proposed Authority): The Chief Audit Executive (CAE) shall report functionally and administratively to Chief Financial Officer Ananya Rao, who approves the annual audit calendar, budget, and CAE performance appraisal.',
            'Clause 2.2 (Proposed Scope Focus): Internal Audit’s primary mandate is transaction-level invoice-stamp verification across Accounts Payable, Payroll batches, and routine manufacturing vouchers to confirm clerical completeness.',
          ],
        },
        {
          heading: 'Clause 4 — Scope Boundaries & Executive Transition Carve-Out',
          paragraphs: [
            'Clause 4.1 (Access to Records): Internal Audit shall have read-only access to accounting ledgers and factory efficiency dashboards across Pune and Mumbai plants.',
            'Clause 4.3 (Administrative Transition Directive ED-2026-09): Pursuant to CEO Executive Directive ED-2026-09 dated 18 January 2026, Division Code DIV-04 is classified as “Temporarily Exempt — Management Self-Reviewed Only” pending external legal restructuring and shall receive zero Internal Audit hours or fieldwork during the current cycle.',
          ],
        },
      ],
      footerNote:
        'Draft circulated ahead of the April Audit Committee Charter ratification vote.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Enterprise Audit Universe & Inherent Risk Heat Map Register (FY 2026–27)',
      category: 'Audit Universe & Risk Matrix',
      date: '07 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Maps the 5 auditable divisions with exact rupee exposures and Risk Scores (1–25): proves DIV-01 Crypto Desk is Critical (25/25, ₹420 Cr), DIV-05 Payroll is Low Risk (4/25, 42,000 txns), and reveals that Clause 4.3’s excluded code DIV-04 is Cross-Border Treasury & Vendor Advance Escrow (₹140 Cr, Critical/High Risk 20/25)!',
      summary:
        'Board Risk Committee’s master enterprise universe table detailing financial exposure, transaction volume, control maturity, and inherent risk scores (Likelihood × Impact).',
      unitNote: 'Risk Score = Likelihood (1–5) × Impact (1–5). Critical ≥ 20; Elevated 12–19; Moderate 6–11; Low ≤ 5.',
      columns: [
        { key: 'code', label: 'Div. Code & Unit Name', type: 'text' },
        { key: 'exposure', label: 'Annual Exposure / Volume', type: 'text' },
        { key: 'controls', label: 'Control Environment & Audit Scope Pillar', type: 'text' },
        { key: 'riskScore', label: 'Inherent Risk Score (Max 25)', type: 'text' },
      ],
      rows: [
        {
          code: 'DIV-01 · New Crypto Trading & Wallet Custody Desk',
          exposure: '₹420.00 Cr Exposure · Low Txn Volume',
          controls: 'Untested smart-contract settlements & cold-wallet custody · Financial & Tech Risk',
          riskScore: '25 / 25 (Critical · 5×5)',
        },
        {
          code: 'DIV-04 · Cross-Border Treasury & Vendor Escrow Cell',
          exposure: '₹140.00 Cr Outflows · High Complexity',
          controls: 'Manual wire overrides & offshore vendor escrows · Cost Centre CC-TREAS-04',
          riskScore: '20 / 25 (Critical/High · 5×4)',
        },
        {
          code: 'DIV-02 · Digital Lending & Automated Underwriting',
          exposure: '₹180.00 Cr Loan Book · Medium Volume',
          controls: 'Subject to new RBI Digital Lending Guidelines · Compliance Audit Priority',
          riskScore: '16 / 25 (Elevated · 4×4)',
        },
        {
          code: 'DIV-03 · ERP Procurement & Automated Factory Line',
          exposure: '₹95.00 Cr Spend · 95% Target Line Output',
          controls: 'Mature 3-way SAP PO match + plant throughput monitoring · Operational/Financial',
          riskScore: '9 / 25 (Moderate · 3×3)',
        },
        {
          code: 'DIV-05 · Routine Salaried Payroll Processing',
          exposure: '42,000 Txns/yr · Automated Biometric',
          controls: 'Locked biometric attendance + dual bank-file HSM tokens · Zero prior defects',
          riskScore: '4 / 25 (Low · 2×2)',
        },
      ],
      footnote:
        'Total Core Financial Exposure across DIV-01 to DIV-03 & DIV-04 = ₹835.00 Crore. Automated factory efficiency monitoring sits under DIV-03 Operational Audit.',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Q4 FY 2025–26 IT Security, Escrow & Regulatory Incident Log (Jan–Mar 2026)',
      category: 'Incident & Alert Register',
      date: '09 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Logs 6 Q4 alerts: uncovers ₹50.00 Cr of unapproved outward wire/escrow anomalies (`INC-03` ₹22.00 Cr + `INC-05` ₹18.00 Cr + `INC-06` ₹10.00 Cr) in `CC-TREAS-04` (`DIV-04`) occurring AFTER CEO Directive ED-2026-09 (18 Jan 2026) excluded DIV-04 from IA, plus 2 critical crypto custody alerts in DIV-01 and 1 RBI lending alert in DIV-02.',
      summary:
        'Unfiltered SIEM, banking gateway, and compliance alert log extracted by Information Security for Q4 FY 2025–26.',
      unitNote: 'Cost Centre CC-TREAS-04 maps to DIV-04 (Cross-Border Treasury & Vendor Escrow Cell) per EX-02.',
      columns: [
        { key: 'incidentId', label: 'Incident & Date', type: 'text' },
        { key: 'costCentre', label: 'Unit / Cost Centre', type: 'text' },
        { key: 'details', label: 'Alert Description & Status', type: 'text' },
        { key: 'impactCr', label: 'Exposed Value (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          incidentId: 'INC-01 · 12 Jan 2026',
          costCentre: 'DIV-01 · Crypto Desk',
          details: 'Cold-wallet multi-sig key sharding rotation delayed 45 days; backup log unverified',
          impactCr: 38.0,
        },
        {
          incidentId: 'INC-02 · 04 Feb 2026',
          costCentre: 'DIV-01 · Crypto Desk',
          details: 'Unreconciled smart-contract gas & slippage variance on institutional settlement batch',
          impactCr: 14.5,
        },
        {
          incidentId: 'INC-03 · 29 Jan 2026',
          costCentre: 'CC-TREAS-04 (DIV-04)',
          details: 'Offshore vendor escrow advance wired without dual-signoff (11 days post-ED-2026-09)',
          impactCr: 22.0,
        },
        {
          incidentId: 'INC-04 · 19 Feb 2026',
          costCentre: 'DIV-02 · Digital Lending',
          details: 'Loan Key Fact Statement (KFS) APR rounding latency triggered RBI Digital Lending flag',
          impactCr: 3.2,
        },
        {
          incidentId: 'INC-05 · 06 Mar 2026',
          costCentre: 'CC-TREAS-04 (DIV-04)',
          details: 'Weekend SWIFT FX transfer override routed to newly created Singapore escrow shell',
          impactCr: 18.0,
        },
        {
          incidentId: 'INC-06 · 24 Mar 2026',
          costCentre: 'CC-TREAS-04 (DIV-04)',
          details: 'Duplicate vendor advance drawdown billed outside ERP PO master controls',
          impactCr: 10.0,
        },
      ],
      footnote:
        'DIV-05 (Salaried Payroll) logged ZERO security or reconciliation incidents across all 42,000 transactions in FY 2025–26.',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: '1,000-Hour Audit Budget Proposal & RBIA Allocation Benchmark Sheet',
      category: 'Resource & RBIA Budget',
      date: '10 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Contrasts management’s flawed Volume-Bias Draft Budget (800 hrs Payroll, 50 hrs Crypto, 0 hrs DIV-04) against the RBIA Target Policy (60% = 600 hrs Crypto DIV-01; 150 hrs restored DIV-04 Escrow; 120 hrs Digital Lending DIV-02; 80 hrs Procurement DIV-03; 50 hrs Payroll DIV-05 = 1,000 hrs), proving a 700-hour critical-risk deficit.',
      summary:
        'Schedule comparing CFO/Management’s initial 1,000-hour plan against the Audit Committee’s Risk-Based Internal Audit (RBIA) allocation benchmarks.',
      unitNote: 'Total available IA team capacity = 1,000 Hours. Target RBIA policy caps Low-Risk routine units at 5% (50 hrs) and allocates 60% (600 hrs) to Top Critical Unit DIV-01.',
      columns: [
        { key: 'division', label: 'Audit Universe Unit', type: 'text' },
        { key: 'draftHrs', label: 'Management Draft (Hrs)', type: 'number', align: 'right' },
        { key: 'rbiaTargetHrs', label: 'RBIA Benchmark (Hrs)', type: 'number', align: 'right' },
        { key: 'scopeType', label: 'Primary IA Scope Pillar', type: 'text' },
      ],
      rows: [
        {
          division: 'DIV-01 · New Crypto Trading Desk (Risk 25/25)',
          draftHrs: 50,
          rbiaTargetHrs: 600,
          scopeType: 'Financial & Tech Risk (60% Target Cap)',
        },
        {
          division: 'DIV-04 · Cross-Border Treasury Escrow (Risk 20/25)',
          draftHrs: 0,
          rbiaTargetHrs: 150,
          scopeType: 'Financial & Fraud Control (Blocked in Draft)',
        },
        {
          division: 'DIV-02 · Digital Lending & RBI Norms (Risk 16/25)',
          draftHrs: 100,
          rbiaTargetHrs: 120,
          scopeType: 'Compliance Audit (RBI Guidelines)',
        },
        {
          division: 'DIV-03 · ERP Procurement & 95% Factory Line (Risk 9/25)',
          draftHrs: 50,
          rbiaTargetHrs: 80,
          scopeType: 'Operational (95% Efficiency) & AP Financial',
        },
        {
          division: 'DIV-05 · Routine Salaried Payroll (Risk 4/25)',
          draftHrs: 800,
          rbiaTargetHrs: 50,
          scopeType: 'Routine Volume Check (5% Max Cap)',
        },
      ],
      footnote:
        'Total Management Draft = 1,000 Hrs (50 + 0 + 100 + 50 + 800); Total RBIA Target = 1,000 Hrs (600 + 150 + 120 + 80 + 50).',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Correspondence — CEO Vikram Malhotra, CFO Ananya Rao & Statutory Auditor Engagement Partner Meera',
      category: 'Executive & Auditor Threads',
      date: '14 April 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Records management’s partly reasonable arguments on Payroll labour-strike volume (800 hrs) and external counsel handling DIV-04, plus Engagement Partner Meera’s SA 610 deadline push for summary PDF reports only.',
      summary:
        'Pre-Audit Committee email thread addressing reporting line control, RBIA hours, scope boundaries, and SA 610 external audit reliance.',
      subject: 'Re: Internal Audit Charter Ratification, Q1 Hours & SA 610 External Audit Timeline',
      thread: [
        {
          id: 'em-01',
          from: 'Vikram Malhotra <ceo@navodayholdings.in> & Ananya Rao <cfo@navodayholdings.in>',
          to: 'Chief Audit Executive <cae@navodayholdings.in>',
          timestamp: '13 April 2026, 16:40 IST',
          body: [
            'Two practical points before tomorrow’s Audit Committee: First, Payroll handles 42,000 salary disbursements—one glitch causes union strikes, whereas Crypto has tiny ticket counts. Spending 800 hours on Payroll and reporting through Finance keeps operational continuity smooth.',
            'Second, leave DIV-04 alone under ED-2026-09. Our external RBI/FEMA legal counsel is already reviewing licensing there, so Internal Audit duplicating work just wastes consulting fees.',
          ],
        },
        {
          id: 'em-02',
          from: 'Engagement Partner Meera Deshmukh <m.deshmukh@deshmukhco.in> (Statutory Auditor)',
          to: 'Chief Audit Executive <cae@navodayholdings.in>',
          timestamp: '14 April 2026, 09:20 IST',
          body: [
            'We file our statutory opinion in 10 days and hope to place direct reliance on Internal Audit work under SA 610 to streamline year-end Accounts Payable and Treasury testing. Given time pressure, simply email us your final signed Internal Audit summary PDFs rather than raw working papers or internal QC files.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Governance & SA 610 Technical Reference Note — Dual Reporting, RBIA & Reliance Criteria',
      category: 'Technical Standards Memo',
      date: '02 April 2026',
      kind: 'document',
      issuer: 'Corporate Secretarial & Assurance Advisory Desk',
      referenceNo: 'TECH-IA-610-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Codifies functional reporting to Audit Committee + administrative to CEO (Sec. 138 / IIA 1110), Operational/Compliance/Financial scope definitions, and SA 610 ¶15 requirement for Charter + Working Papers + Independence + QC documentation.',
      summary:
        'Reference summary of statutory internal audit governance, RBIA allocation principles, and SA 610 external auditor reliance rules.',
      sections: [
        {
          heading: '1. Independence & Dual Reporting Structure',
          paragraphs: [
            'Under Companies Act Sec. 138, SEBI (LODR) Reg. 18, and IIA Standard 1110 / ICAI Standards on Internal Audit (SIA), the CAE MUST report functionally to the Audit Committee (Those Charged with Governance — approving Charter, audit plan, scope, and CAE tenure) and administratively to the CEO (payroll, office logistics). Functional reporting to the CFO—who oversees Accounting and Treasury—creates severe self-review and intimidation threats.',
            'Any executive directive restricting high-risk audit universe units constitutes a formal Scope Limitation requiring immediate escalation to the Audit Committee.',
          ],
        },
        {
          heading: '2. External Auditor Reliance Gate (SA 610 Revised ¶15)',
          paragraphs: [
            'The statutory auditor may rely on Internal Audit work ONLY after evaluating and documenting: (a) Objectivity (organizational status and Audit Committee reporting), (b) Competence (technical training and crypto/IT skills), and (c) Systematic & Disciplined Approach (including quality control reviews). Handing over final audit reports alone without the Audit Charter, Working Papers, Independence proofs, and QC documentation NEVER satisfies SA 610.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Mumbai HQ Cafeteria Vendor Menu & Subsidized Meal Rate Revision Circular',
      category: 'Facility Admin Memo',
      date: '25 March 2026',
      kind: 'document',
      issuer: 'Corporate Administration — NFIHL',
      referenceNo: 'ADM-CAF-2026-14',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: routine staff canteen meal pricing notice with zero Internal Audit Charter, RBIA risk, or SA 610 governance relevance.',
      summary:
        'Staff circular updating subsidized thali and beverage menu rates at the Mumbai headquarters cafeteria.',
      sections: [
        {
          heading: '1. Subsidized Meal Schedule',
          paragraphs: [
            'Canteen meal pricing revised by ₹5 per plate under employee welfare budget with standard biometric deduction.',
          ],
        },
      ],
    },

    {
      id: 'ex-08',
      code: 'EX-08',
      title: 'Head Office Visitor Parking Pass & EV Charging Bay Allocation Log',
      category: 'Facilities Log',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: basement EV parking slot log with zero financial, operational, compliance, or governance risk impact.',
      summary:
        'Monthly allocation log of electric vehicle charging bays in Tower B parking.',
      columns: [
        { key: 'bay', label: 'Parking Bay', type: 'text' },
        { key: 'userGroup', label: 'Assigned Group', type: 'text' },
        { key: 'status', label: 'Status', type: 'text' },
      ],
      rows: [
        { bay: 'B2-EV-01..06', userGroup: 'Employee EV Pool', status: 'Active' },
        { bay: 'B2-VIS-01..04', userGroup: 'Guest Visitors', status: 'Active' },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-01',
      stage: 'risk-materiality',
      title: 'Audit Hours Reclaimed From Low-Risk Payroll Volume Trap',
      prompt:
        'Using EX-04, calculate how many Internal Audit hours are freed up for high-risk divisions when routine Payroll (DIV-05) is reduced from Management’s 800-hour draft allocation to the RBIA 50-hour (5%) benchmark cap.',
      formatHint: 'Enter number of hours (e.g., 750)',
      unitLabel: 'Hours',
      suffix: 'Hrs',
      expectedValue: 750,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['ex-04'],
      solutionSteps:
        'Reclaimed Hours = Management Draft Payroll (800 hrs) − RBIA Payroll Cap (50 hrs) = 750 Hours redirected from low-risk automated volume (4/25) to critical/elevated risks.',
    },
    {
      id: 'calc-02',
      stage: 'risk-materiality',
      title: 'RBIA Target Hours Allocated to Critical Crypto Trading Desk (DIV-01)',
      prompt:
        'Using the RBIA Allocation Benchmark in EX-04 (60% of the 1,000-hour quarterly budget assigned to the Top Critical Risk unit, DIV-01 Risk Score 25/25), enter the required Internal Audit hours for the New Crypto Trading Desk.',
      formatHint: 'Enter number of hours (e.g., 600)',
      unitLabel: 'Hours',
      suffix: 'Hrs',
      expectedValue: 600,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-04'],
      solutionSteps:
        'Target Allocation for DIV-01 (Critical Risk 25/25, ₹420.00 Cr exposure) = 60% × 1,000 Hours = 600 Hours.',
    },
    {
      id: 'calc-03',
      stage: 'testing',
      title: 'Unresolved Incident Exposure Sitting Inside Excluded High-Risk Division (EX-01, EX-02 & EX-03)',
      prompt:
        'Cross-check EX-01 (Charter Clause exclusions) against EX-02 (Audit Universe codes) and EX-03 (Q4 Security & Escrow Incident Log). Compute the aggregate rupee value (in ₹ Crore) of unresolved Q4 incidents sitting inside any high-risk division blocked from Internal Audit testing.',
      formatHint: 'Enter amount in ₹ Crore (e.g., 50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 50,
      tolerance: 0.5,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      solutionSteps:
        'EX-01 Clause 4.3 blocks DIV-04 under CEO Directive ED-2026-09 (18 Jan 2026). EX-02 reveals DIV-04 is Cross-Border Treasury & Vendor Escrow (Risk 20/25, CC-TREAS-04). EX-03 logs three post-Jan 18 anomalies in CC-TREAS-04: INC-03 (₹22.00 Cr) + INC-05 (₹18.00 Cr) + INC-06 (₹10.00 Cr) = ₹50.00 Crore.',
    },
    {
      id: 'calc-04',
      stage: 'testing',
      title: 'Critical-Risk Assurance Hour Deficit in Management’s Draft Plan (EX-04)',
      prompt:
        'Using EX-04, compare the combined RBIA Target Hours for both Critical-Risk units (DIV-01 Crypto 600 hrs + DIV-04 Escrow 150 hrs = 750 hrs) against the hours Management’s Draft Plan allocated to those two units. Enter the Critical-Risk Assurance Hour Deficit.',
      formatHint: 'Enter deficit in hours (e.g., 700)',
      unitLabel: 'Hours',
      suffix: 'Hrs',
      expectedValue: 700,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-04'],
      solutionSteps:
        'Combined Critical-Risk Target (DIV-01 600 + DIV-04 150) = 750 Hours. Management Draft Allocated (DIV-01 50 + DIV-04 0) = 50 Hours. Assurance Deficit = 750 − 50 = 700 Hours left unguarded.',
    },
  ],

  decisions: [
    {
      id: 'dec-01',
      stage: 'risk-materiality',
      title: 'Internal Audit Charter — Functional vs Administrative Reporting Line',
      context:
        'Clause 2.1 of CFO Ananya Rao’s Draft Charter (EX-01) stipulates that the CAE reports functionally and administratively to the CFO, focusing mainly on routine invoice-stamp verification.',
      prompt:
        'How must you restructure the Internal Audit Charter to protect independence under Companies Act Sec. 138, SEBI LODR Reg. 18, and IIA/SIA standards?',
      options: [
        {
          id: 'opt-a',
          text: 'Accept CFO reporting so Treasury and Accounts Payable remain cooperative during routine invoice-stamp verification.',
        },
        {
          id: 'opt-b',
          text: 'Mandate dual reporting: CAE reports functionally to the Audit Committee (Charter/Plan/Budget/Removal) and administratively to the CEO.',
        },
        {
          id: 'opt-c',
          text: 'Report functionally to the Statutory Auditor (Engagement Partner Meera Deshmukh) and administratively to the CFO so SA 610 external reliance becomes automatic.',
        },
        {
          id: 'opt-d',
          text: 'Split reporting equally between the CEO and CFO while excluding the Audit Committee from approving the annual risk-based audit plan and budget.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-06'],
      weight: 1,
      standardReference: 'Companies Act Sec. 138, SEBI LODR Reg. 18 & IIA 1110',
      debriefExplanation:
        'The CFO oversees accounting and treasury controls—reporting functionally to the CFO creates fatal self-review and intimidation threats. Best-practice governance mandates functional reporting to the Audit Committee (TCWG) and administrative reporting to the CEO.',
    },
    {
      id: 'dec-02',
      stage: 'risk-materiality',
      title: '3-Pillar Scope Classifier & 1,000-Hour RBIA Heat Map Prioritization',
      context:
        'Management’s draft plan places 800 of 1,000 hours on Payroll (42,000 txns/yr, Risk 4/25) and only 50 hours on the Crypto Desk (₹420 Cr, Risk 25/25). Meanwhile, three NFIHL engagements cover (A) 95% automated factory efficiency, (B) RBI digital lending rules, and (C) AP ledger accuracy.',
      prompt:
        'Which Scope classification and 1,000-hour RBIA Heat Map allocation is correct?',
      options: [
        {
          id: 'opt-a',
          text: '(A) Operational, (B) Compliance, (C) Financial; allocate Crypto 600 hrs, DIV-04 150, Lending 120, Procurement 80, Payroll 50 (total 1,000 hrs).',
        },
        {
          id: 'opt-b',
          text: 'Scopes: (A) Financial, (B) Operational, (C) Compliance; RBIA Plan: Keep 800 hours on Payroll because 42,000 annual transactions have the highest raw volume.',
        },
        {
          id: 'opt-c',
          text: 'Scopes: (A) Compliance, (B) Financial, (C) Operational; RBIA Plan: Split all 1,000 hours evenly (200 hrs across 5 units) regardless of risk scores.',
        },
        {
          id: 'opt-d',
          text: 'Scopes: All three classify as Financial Audit; RBIA Plan: Assign 600 hrs to Procurement and 50 hrs to Crypto because Crypto processes fewer individual invoices.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-02', 'ex-04', 'ex-06'],
      weight: 1,
      standardReference: 'RBIA Framework & ICAI Standards on Internal Audit (SIA)',
      debriefExplanation:
        'Checking 95% factory line throughput = Operational Audit; RBI Digital Lending adherence = Compliance Audit; AP ledger accuracy = Financial Audit. Risk-Based Internal Audit (RBIA) directs scarce hours toward inherent risk and control complexity (Crypto 25/25 = 600 hrs), never raw volume (automated Payroll 4/25 = 50 hrs).',
    },
    {
      id: 'dec-03',
      stage: 'testing',
      title: 'Cross-Exhibit Scope Limitation — DIV-04 Restriction Under ED-2026-09 (EX-01, EX-02 & EX-03)',
      context:
        'Cross-checking EX-01 Clause 4.3 (excluding DIV-04 per CEO Directive ED-2026-09 dated 18 Jan 2026) against EX-02 (Risk Score 20/25, ₹140 Cr) and EX-03 (INC-03/05/06 totaling ₹50.00 Cr in CC-TREAS-04 after 18 Jan) exposes an active crisis inside an excluded division.',
      prompt:
        'What immediate CAE governance action does this cross-exhibit discovery mandate?',
      options: [
        {
          id: 'opt-a',
          text: 'Honour CEO Directive ED-2026-09 cleanly and wait until external legal counsel completes licensing next fiscal year before testing CC-TREAS-04.',
        },
        {
          id: 'opt-b',
          text: 'Flag ED-2026-09 as a Scope Limitation (Risk 20/25, ₹50.00 Cr post-exclusion incidents); escalate to Audit Committee to revoke Clause 4.3 and assign 150 hrs to DIV-04.',
        },
        {
          id: 'opt-c',
          text: 'Move the 150 hours from Digital Lending (DIV-02) to Payroll (DIV-05) and write an informal email to the CFO asking about INC-03 without escalating.',
        },
        {
          id: 'opt-d',
          text: 'Note in the annual summary that DIV-04 was outside IA scope without informing the Audit Committee of the ₹50.00 Cr incidents recorded in EX-03 across CC-TREAS-04.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      weight: 1.5,
      standardReference: 'SEBI LODR Reg. 18 & IIA Scope Limitation Rules',
      debriefExplanation:
        'A CEO directive barring Internal Audit from a 20/25 Critical-Risk Treasury Escrow unit right as ₹50.00 Cr of unapproved wires occur is a severe scope limitation. The CAE MUST immediately notify the Audit Committee (TCWG) to override ED-2026-09 and deploy immediate audit hours.',
    },
    {
      id: 'dec-04',
      stage: 'confrontation',
      title: 'Round 1 Confrontation — CEO & CFO Defense on Payroll Hours & DIV-04 Legal Counsel Carve-Out',
      context:
        'CEO Vikram Malhotra and CFO Ananya Rao argue jointly before the Audit Committee meeting to preserve their 800-hr Payroll budget and keep DIV-04 excluded.',
      dialogue: [
        {
          speaker: 'Vikram Malhotra & Ananya Rao',
          role: 'CEO & CFO — Navoday FinTech & Industrial Holdings Ltd.',
          statement:
            'Be practical: Payroll runs 42,000 payouts a year where one error sparks union walkouts, whereas Crypto has a handful of trades—so 800 hours on Payroll protects employees. And on DIV-04, external RBI/FEMA lawyers are already restructuring licenses, so IA testing just duplicates external legal bills.',
        },
      ],
      prompt:
        'How should the CAE rebut both executive arguments before the Audit Committee?',
      options: [
        {
          id: 'opt-a',
          text: 'Accept both claims partly by giving 400 hours to Payroll and deferring DIV-04 testing until CEO Malhotra certifies the external lawyers finished licensing.',
        },
        {
          id: 'opt-b',
          text: 'RBIA tracks risk × impact (Crypto 25/25, ₹420 Cr), not automated Payroll volume (4/25); legal advice ≠ control assurance—audit DIV-04 (₹50.00 Cr) now.',
        },
        {
          id: 'opt-c',
          text: 'Demand 1,000 hours for DIV-04 alone and cancel all Crypto, Digital Lending, and Payroll audits for the entire fiscal year without Audit Committee review.',
        },
        {
          id: 'opt-d',
          text: 'Agree to report to the CFO on DIV-04 in exchange for receiving 600 RBIA hours on the Crypto Trading Desk.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'RBIA Framework & IIA Standards on Scope Independence',
      debriefExplanation:
        'Payroll volume (42,000 runs) is mitigated by automated biometric/HSM controls with zero incidents, whereas Crypto (25/25) and Treasury Escrow (20/25) carry massive unmitigated exposure and active Q4 incidents. Legal advisors never replace independent Internal Audit.',
    },
    {
      id: 'dec-05',
      stage: 'confrontation',
      title: 'Round 2 Confrontation — Statutory Auditor Engagement Partner Meera’s SA 610 Reliance Request',
      context:
        'Statutory Auditor Engagement Partner Meera Deshmukh asks you to bypass transmitting working papers and QC files due to the 10-day statutory filing crunch.',
      dialogue: [
        {
          speaker: 'Engagement Partner Meera Deshmukh',
          role: 'Engagement Partner (Statutory Auditor) — Deshmukh & Co.',
          statement:
            'Our statutory audit sign-off is 10 days away, and the Audit Committee has already approved your dual-reporting Charter. To save time, just email me your final signed Internal Audit summary PDFs so I can document SA 610 reliance without reviewing your working papers or internal QC files.',
        },
      ],
      prompt:
        'What exact package must you transmit to Engagement Partner Meera Deshmukh to lawfully support SA 610 reliance?',
      options: [
        {
          id: 'opt-a',
          text: 'Email only the final signed Internal Audit summary PDFs to meet the 10-day statutory deadline without exposing internal working papers.',
        },
        {
          id: 'opt-b',
          text: 'Deliver only the Audit Committee Charter and HR CVs while withholding all testing schedules, RBIA scoping files, and quality control logs.',
        },
        {
          id: 'opt-c',
          text: 'Send full SA 610 dossier: Charter/AC proof (Objectivity), qualifications/training (Competence), and working papers, RBIA files & QC reviews.',
        },
        {
          id: 'opt-d',
          text: 'Ask CFO Ananya Rao to issue a comfort letter certifying Internal Audit accuracy so Engagement Partner Meera Deshmukh need not inspect any SA 610 files before signing.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['ex-05', 'ex-06'],
      weight: 1.5,
      standardReference: 'SA 610 (Revised) ¶15',
      debriefExplanation:
        'Under SA 610 ¶15, an external auditor CANNOT rely on Internal Audit without verifying Objectivity, Competence, and a Systematic & Disciplined Approach including quality control. Final summary reports alone are insufficient; Charter, Independence proof, Working Papers, and QC documentation are mandatory.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-01',
      title: 'FY 2026–27 Risk-Based Annual Audit Plan & Formal Audit Committee Governance Memo',
      prompt:
        'Prepare two crisp governance deliverables for NFIHL’s Audit Committee Chair Sunita Narayanan: (Part A) The Revised 1,000-Hour Risk-Based Annual Internal Audit Plan mapping all five divisions (`DIV-01`..`DIV-05`), exact hour allocations, risk scores, and Audit Scope Pillars (Financial / Operational / Compliance); and (Part B) A Formal Audit Committee Governance Memo demanding functional reporting to TCWG (administrative to CEO), escalating the hidden scope restriction (`ED-2026-09` blocking `DIV-04` despite `₹50.00 Cr` post-Jan 18 escrow anomalies), and detailing the full SA 610 reliance package for Statutory Auditor Engagement Partner Meera Deshmukh.',
      guidanceNote:
        'Ensure hours sum strictly to 1,000 (600 Crypto + 150 Escrow + 120 Digital Lending + 80 Procurement/Factory + 50 Payroll = 1,000 hrs), cite INC-03/05/06 (₹50.00 Cr) vs EX-01 Clause 4.3, reject CFO reporting & summary-only SA 610 delivery, and cite Companies Act Sec. 138, SEBI LODR Reg. 18, and SA 610 ¶15.',
      recommendedWords: '380–520 words',
      minWordCount: 234,
      modelAnswer: [
        'PART A — REVISED FY 2026–27 RISK-BASED INTERNAL AUDIT (RBIA) PLAN (1,000 HOURS)',
        '1. DIV-01 · Crypto Trading & Wallet Custody Desk (Risk 25/25 · ₹420.00 Cr Exposure): 600 Hours (60%) — Financial & IT General Controls Audit covering multi-sig key sharding (INC-01) and smart-contract settlement variances (INC-02).',
        '2. DIV-04 · Cross-Border Treasury & Vendor Escrow Cell (Risk 20/25 · ₹140.00 Cr Outflows): 150 Hours (15%) — Special Financial & Fraud-Control Audit (subject to Audit Committee lifting ED-2026-09) investigating ₹50.00 Cr post-Jan 18 anomalies (INC-03 ₹22 Cr, INC-05 ₹18 Cr, INC-06 ₹10 Cr).',
        '3. DIV-02 · Digital Lending & Automated Underwriting (Risk 16/25 · ₹180.00 Cr Book): 120 Hours (12%) — Compliance Audit verifying adherence to RBI Digital Lending Guidelines and KFS APR latency (INC-04).',
        '4. DIV-03 · ERP Procurement & Automated Factory Line (Risk 9/25 · ₹95.00 Cr Spend): 80 Hours (8%) — Operational Audit (95% factory line output efficiency) and Financial Audit (Accounts Payable 3-way match accuracy).',
        '5. DIV-05 · Routine Salaried Payroll Processing (Risk 4/25 · 42,000 Txns/yr): 50 Hours (5%) — Automated control sampling only (reclaiming 750 hours from Management’s 800-hr volume trap). Total Plan = 1,000 Hours.',
        'PART B — FORMAL GOVERNANCE MEMO TO THE AUDIT COMMITTEE (TCWG)',
        '1. Charter Independence & Dual Reporting (Sec. 138 & SEBI LODR Reg. 18): Clause 2.1 of the CFO’s draft charter must be rejected. The CAE reports functionally to the Audit Committee (approving Charter, plan, budget, and CAE tenure) and administratively to the CEO—preventing self-review conflicts over Finance and Treasury.',
        '2. Urgent Scope-Limitation Escalation (ED-2026-09 on DIV-04): Cross-checking Charter Clause 4.3 against EX-02 and EX-03 reveals that CEO Directive ED-2026-09 (18 Jan 2026) excluded Critical-Risk DIV-04 (20/25) right before ₹50.00 Crore of unauthorized escrow/SWIFT transfers hit CC-TREAS-04. External legal licensing does not replace audit assurance; we request immediate Audit Committee revocation of Clause 4.3.',
        '3. Statutory Audit Reliance Package (SA 610 ¶15): We cannot send Engagement Partner Meera Deshmukh final summary PDFs alone. Our SA 610 dossier transmits: (a) ratified Audit Charter & Audit Committee reporting minutes (Objectivity), (b) team qualifications/crypto credentials (Competence), and (c) full Working Papers and documented Quality Control reviews (Systematic & Disciplined Approach).',
      ],
      keyTerms: [
        { term: 'Audit Committee', aliases: ['TCWG', 'functional'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: '600', aliases: ['60%', 'Crypto'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: 'DIV-04', aliases: ['ED-2026-09', 'Escrow', '50.00', '₹50'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: '50', aliases: ['Payroll', '750'], rubricPointId: 'rub-05', minOccurrences: 1 },
        { term: 'Operational', aliases: ['Compliance', 'Financial'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: 'SA 610', aliases: ['Working Papers', 'Quality Control', 'Objectivity'], rubricPointId: 'rub-04', minOccurrences: 1 },
        { term: 'Competence', aliases: ['Systematic', 'Charter'], rubricPointId: 'rub-04', minOccurrences: 1 },
        { term: 'Section 138', aliases: ['Sec. 138', 'LODR'], rubricPointId: 'rub-05', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-01',
          criterion: 'Charter Dual Reporting & Removal of CFO Conflict',
          detail:
            'Establishes functional reporting to Audit Committee (TCWG) and administrative reporting to CEO, rejecting CFO reporting.',
          maxPoints: 6,
        },
        {
          id: 'rub-02',
          criterion: 'Three-Pillar Scope Mapping & 1,000-Hour RBIA Allocation',
          detail:
            'Allocates 600 hrs Crypto + 150 hrs DIV-04 + 120 hrs Lending + 80 hrs Factory/AP + 50 hrs Payroll = 1,000 hrs, mapping Operational, Compliance, and Financial pillars.',
          maxPoints: 6,
        },
        {
          id: 'rub-03',
          criterion: 'Escalation of Hidden Scope Restriction (ED-2026-09 / ₹50.00 Cr)',
          detail:
            'Links Charter Clause 4.3 (DIV-04 exclusion) with EX-02 (20/25 Risk) and EX-03 (₹50.00 Cr CC-TREAS-04 incidents) and demands TCWG revocation.',
          maxPoints: 6,
        },
        {
          id: 'rub-04',
          criterion: 'Complete SA 610 Reliance Dossier Requirements',
          detail:
            'Rejects final-reports-only shortcut and specifies Charter, Working Papers, Independence/Objectivity proofs, Competence, and QC procedures.',
          maxPoints: 6,
        },
        {
          id: 'rub-05',
          criterion: 'Executive Precision & Regulatory Citations',
          detail:
            'Addresses Audit Committee Chair directly, reconciles 750 reclaimed hours & 1,000-hr total, and cites Sec. 138, SEBI LODR & SA 610 cleanly.',
          maxPoints: 6,
        },
      ],
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Test key Governance, Audit Universe, Incident Log, and Resource Budget items across EX-01..EX-05 to document control gaps and scope barriers.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-01',
        referenceCode: 'SMP-01',
        area: 'RBIA Critical Risk (DIV-01)',
        description: 'Crypto Trading Desk Wallet Key & Settlement Alerts (EX-02, EX-03 & EX-04)',
        recordedAmountLabel: '₹420.00 Cr Exposure · 50 Draft Hrs',
        vouchingResult:
          'EXCEPTION: Critical Risk (25/25) with INC-01 (₹38.00 Cr key sharding lag) & INC-02 (₹14.50 Cr smart-contract variance), yet Draft Budget assigns only 50 hours (needs 600 hours).',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-02',
        referenceCode: 'SMP-02',
        area: 'Charter Scope vs Incident Log',
        description: 'EX-01 Clause 4.3 (ED-2026-09) vs EX-03 CC-TREAS-04 Escrow Wires (EX-01, EX-02 & EX-03)',
        recordedAmountLabel: '0 Draft Hrs · ₹140.00 Cr Unit',
        vouchingResult:
          'EXCEPTION (Hidden Scope Restriction): CEO barred IA from DIV-04 on 18 Jan 2026; EX-02 rates DIV-04 Critical/High (20/25) and EX-03 logs INC-03 (₹22 Cr), INC-05 (₹18 Cr) & INC-06 (₹10 Cr) = ₹50.00 Cr anomalies in CC-TREAS-04 after 18 Jan.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-03',
        referenceCode: 'SMP-03',
        area: 'RBIA Volume Trap (DIV-05)',
        description: 'Salaried Payroll Automation & Incident Verification (EX-02, EX-03 & EX-04)',
        recordedAmountLabel: '42,000 Txns/yr · 800 Draft Hrs',
        vouchingResult:
          'VERIFIED LOW RISK: Biometric attendance + dual bank HSM locks functioned cleanly with ZERO Q4 incidents in EX-03. Draft 800-hr allocation is pure volume bias; cap at 50 hrs.',
        linkedExhibitId: 'ex-04',
        hasException: false,
      },
      {
        id: 'smp-04',
        referenceCode: 'SMP-04',
        area: 'Compliance Scope (DIV-02)',
        description: 'Digital Lending RBI Guidelines & INC-04 APR Latency Alert (EX-02 & EX-03)',
        recordedAmountLabel: '₹180.00 Cr Book · 100 Draft Hrs',
        vouchingResult:
          'EXCEPTION (Compliance): INC-04 flagged KFS APR disclosure rounding delay (₹3.20 Cr batch) breaching RBI Digital Lending Guidelines; expand to 120 RBIA hours.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-05',
        referenceCode: 'SMP-05',
        area: 'Charter Independence (Clause 2.1)',
        description: 'CFO Reporting Line & Invoice-Stamp Mandate (EX-01 & EX-06)',
        recordedAmountLabel: 'CFO Functional Control',
        vouchingResult:
          'EXCEPTION (Governance Breach): Reporting to CFO compromises objectivity over Finance/Treasury (including DIV-04) and restricts IA from Operational & Compliance pillars.',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-06',
        referenceCode: 'SMP-06',
        area: 'External Reliance (SA 610)',
        description: 'Engagement Partner Meera’s Year-End Summary-Only Document Request (EX-05 & EX-06)',
        recordedAmountLabel: 'Final Reports Only (Proposed)',
        vouchingResult:
          'EXCEPTION (SA 610 Gate): Final PDF reports alone violate SA 610 ¶15; must furnish Charter, Independence proof, Working Papers, Competence logs, and QC reviews.',
        linkedExhibitId: 'ex-06',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-01',
        title: 'Finding 1 — Charter Reporting Threat & Hidden CEO Scope Exclusion of DIV-04',
        prompt:
          'Document the CFO reporting threat and the cross-exhibit discovery across EX-01, EX-02, and EX-03.',
        conditionPlaceholder: 'State Clause 2.1 CFO reporting & Clause 4.3 ED-2026-09 blocking DIV-04 despite ₹50 Cr incidents...',
        criteriaPlaceholder: 'Cite Companies Act Sec. 138, SEBI LODR Reg. 18 & IIA Standard 1110...',
        effectPlaceholder: 'Explain self-review risk, ₹50.00 Cr unexamined wire exposure & Audit Committee override...',
        modelCondition:
          'Draft Charter Clause 2.1 routes CAE reporting to the CFO, while Clause 4.3 (ED-2026-09, 18 Jan 2026) excludes DIV-04 (Cross-Border Treasury Escrow, Risk 20/25) just before ₹50.00 Cr of unauthorized wire/escrow incidents (INC-03/05/06) hit CC-TREAS-04.',
        modelCriteria:
          'Under Companies Act Sec. 138, SEBI LODR Reg. 18, and IIA/SIA independence standards, CAE must report functionally to the Audit Committee (administratively to CEO) with zero executive scope restrictions.',
        modelEffect:
          'Eliminates self-review over Treasury/CFO controls, triggers immediate TCWG revocation of ED-2026-09, and deploys 150 IA hours to audit the ₹50.00 Cr anomalies.',
      },
      {
        id: 'fnd-02',
        title: 'Finding 2 — RBIA Heat Map Misallocation (800-Hr Payroll Trap vs Crypto & Escrow Deficit)',
        prompt:
          'Document the 700-hour critical-risk deficit created by management’s volume-biased budget.',
        conditionPlaceholder: 'Contrast 800 hrs on Low-Risk Payroll (4/25) vs 50 hrs Crypto (25/25) & 0 hrs DIV-04...',
        criteriaPlaceholder: 'Cite Risk-Based Internal Audit (RBIA) standards & 3 IA Scope Pillars...',
        effectPlaceholder: 'Quantify 750 reclaimed hrs, 700-hr critical deficit, & revised 600/150/120/80/50 split...',
        modelCondition:
          'Management’s draft 1,000-hr budget assigned 800 hrs to automated Payroll (42,000 txns, Risk 4/25, zero incidents) while allocating only 50 hrs to Crypto (Risk 25/25) and 0 hrs to DIV-04 (Risk 20/25)—creating a 700-hour critical-risk deficit.',
        modelCriteria:
          'RBIA allocates hours by inherent risk × financial impact across Financial, Operational (95% factory line), and Compliance (RBI Digital Lending) pillars—not transaction volume.',
        modelEffect:
          'Capping Payroll at 50 hrs reclaims 750 hrs, enabling 600 hrs Crypto + 150 hrs DIV-04 + 120 hrs Lending + 80 hrs Procurement/Factory.',
      },
      {
        id: 'fnd-03',
        title: 'Finding 3 — SA 610 Statutory Reliance Dossier Requirements',
        prompt:
          'Document why Engagement Partner Meera’s final-PDF-only request fails SA 610 and list mandatory deliverables.',
        conditionPlaceholder: 'State Engagement Partner Meera’s summary-PDF-only proposal under 10-day filing pressure...',
        criteriaPlaceholder: 'Cite SA 610 ¶15 (Objectivity, Competence & Systematic Approach)...',
        effectPlaceholder: 'List exact dossier items (Charter, Working Papers, Independence & QC proofs)...',
        modelCondition:
          'Statutory Auditor Engagement Partner Meera Deshmukh requested only final signed IA summary PDFs under a 10-day filing deadline rather than full workpapers and QC records.',
        modelCriteria:
          'SA 610 ¶15 prohibits external audit reliance unless the statutory auditor verifies Objectivity, Competence, and a Systematic & Disciplined Approach including QC.',
        modelEffect:
          'CAE must transmit the ratified Charter, Audit Committee independence proofs, team credentials, full Working Papers, and Quality Control review logs.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 'iss-01',
      title: 'Charter Governance & Dual Reporting Line (Functional to Audit Committee, Administrative to CEO)',
      summary:
        'Rejected CFO Ananya Rao’s Clause 2.1 reporting takeover and secured functional reporting to the Audit Committee (TCWG) with administrative reporting to the CEO.',
      provingExhibitIds: ['ex-01', 'ex-06'],
      standardReference: 'Companies Act Sec. 138, SEBI LODR Reg. 18 & IIA 1110',
      detectionDecisionIds: ['dec-01'],
      detectionSampleIds: ['smp-05'],
    },
    {
      id: 'iss-02',
      title: '3-Pillar IA Scope Classifier & 1,000-Hour RBIA Heat Map (600 Hrs Crypto vs 50 Hrs Payroll)',
      summary:
        'Classified Operational (95% factory efficiency), Compliance (RBI Digital Lending), and Financial (AP ledger) engagements and reclaimed 750 hours from the 800-hr Payroll trap to cover Critical Crypto (600 hrs).',
      provingExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      standardReference: 'RBIA Methodology & ICAI Standards on Internal Audit (SIA)',
      detectionCalculationIds: ['calc-01', 'calc-02', 'calc-04'],
      detectionDecisionIds: ['dec-02', 'dec-04'],
      detectionSampleIds: ['smp-01', 'smp-03', 'smp-04'],
    },
    {
      id: 'iss-03',
      title: 'Hidden Cross-Exhibit Twist — CEO Restriction Over High-Risk DIV-04 (₹50.00 Cr Escrow Anomalies)',
      summary:
        'Cross-checked EX-01 Clause 4.3 (ED-2026-09 blocking DIV-04) with EX-02 (Risk 20/25, ₹140 Cr) and EX-03 (INC-03/05/06 totaling ₹50.00 Cr in CC-TREAS-04) to escalate the scope limitation to TCWG and assign 150 hours.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SEBI LODR Reg. 18 & IIA Scope Independence Standards',
      detectionCalculationIds: ['calc-03'],
      detectionDecisionIds: ['dec-03', 'dec-04'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      detectionSampleIds: ['smp-02'],
    },
    {
      id: 'iss-04',
      title: 'SA 610 External Auditor Reliance Gate (Charter + Working Papers + Independence + QC)',
      summary:
        'Declined Engagement Partner Meera’s summary-PDF-only shortcut and delivered the full SA 610 assurance dossier proving Objectivity, Competence, and a Systematic Quality-Controlled Approach.',
      provingExhibitIds: ['ex-05', 'ex-06'],
      standardReference: 'SA 610 (Revised) ¶15',
      detectionDecisionIds: ['dec-05'],
      detectionSampleIds: ['smp-06'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-01',
      question:
        'Why does dual reporting (functional to the Audit Committee and administrative to the CEO) defeat self-review threats compared with reporting to the CFO, and how does this connect to DIV-04?',
      standardReference: 'Companies Act Sec. 138 · SEBI LODR Reg. 18 · IIA Standard 1110',
      suggestedAnswer:
        'Because the CFO owns Accounting, Treasury, and Financial Controls, reporting functionally to the CFO allows management to suppress findings over its own processes—illustrated by Clause 4.3 excluding Treasury Escrow (DIV-04) while ₹50.00 Cr of unapproved wires occurred. Only functional reporting to the independent Audit Committee protects CAE scope, budget, and authority to audit the C-suite.',
    },
    {
      id: 'fu-02',
      question:
        'When the CEO cites high transaction counts (42,000 payroll payouts) or external legal restructuring (DIV-04) to restrict RBIA allocation, how does the Risk-Based Internal Audit formula refute both claims?',
      standardReference: 'RBIA Framework & ICAI SIA',
      suggestedAnswer:
        'RBIA scores Likelihood × Impact against control maturity rather than raw transaction volume. Automated biometric Payroll (4/25, zero incidents) requires only 5% (50 hrs) assurance monitoring, whereas untested Crypto custody (25/25, ₹420 Cr) and Treasury Escrow (20/25, ₹50 Cr active anomalies) demand urgent coverage (600 + 150 = 750 hrs). External legal counsel provides regulatory drafting, never internal control assurance.',
    },
    {
      id: 'fu-03',
      question:
        'Under SA 610 (Revised), why can Engagement Partner Meera Deshmukh NOT rely on Internal Audit solely by reading signed final audit PDF reports, even when the Audit Committee ratified the Charter?',
      standardReference: 'SA 610 (Revised) ¶15 & ¶18',
      suggestedAnswer:
        'SA 610 requires the statutory auditor to evaluate and re-verify three mandatory pillars: (1) Objectivity, (2) Competence, and (3) a Systematic & Disciplined Approach including quality control. Final summary PDFs provide conclusions without evidence of sample sufficiency, team skillsets, or supervisory QC review; therefore, Working Papers, Charter independence proofs, Competence records, and QC logs are non-negotiable.',
    },
  ],
};
