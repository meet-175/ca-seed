import type { FinalCaseDefinition } from './types';

export const SA701_KAM_ARCHITECT_CASE: FinalCaseDefinition = {
  id: 'sa701-kam-architect',
  clientId: 'ca-final-sa701',
  caseCode: 'FIN-SA701-KA',
  title: 'SA 701 — The KAM Architect',
  subtitle:
    'Significance Filtering, Why→How→Outcome Structure, Anti-Boilerplate & TCWG Pre-Issuance Gate',
  auditType: 'SA 701 — Communicating Key Audit Matters in the Independent Auditor’s Report',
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
      'LSE/MSE Listed Textile & Technical Yarn Manufacturer · ₹720.00 Cr Revenue · ₹80.00 Cr Draft PBT · Coimbatore',
    roleTitle: 'Senior Audit Manager (SA 701 Reporting & Governance Sign-Off)',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'SA 701 (Communicating Key Audit Matters — ¶9–10 Selection, ¶11 Order, ¶13 Why & How Structure, ¶14 Exceptions, ¶17 TCWG Communication)',
      'SA 700 (Revised) (Forming an Opinion and Reporting on Financial Statements — ¶30 KAM Placement)',
      'SA 240 (Auditor’s Responsibilities Relating to Fraud — Presumed Revenue Cut-Off Risk)',
      'SA 540 / SA 620 (Accounting Estimates & Using an Auditor’s Expert)',
      'Ind AS 115 (Revenue Recognition), Ind AS 113 (Fair Value Hierarchy) & Ind AS 37 (Contingent Liabilities)',
    ],
    background: [
      'Kaveri Spinning Ltd. is a listed technical yarn and cotton textile manufacturer preparing its Draft Red Herring Prospectus (DRHP) for a ₹250.00 Cr Follow-On Public Offer (FPO) scheduled in Q2 FY 2026–27. For FY 2025–26, the company reports Audited Revenue from Operations of ₹720.00 Cr (including ₹96.00 Cr billed in March 2026), Audited Profit Before Tax (PBT) of ₹80.00 Cr, and Cash & Liquid Equivalents of ₹42.00 Cr.',
      'Fieldwork on the Ind AS financial statements is nearing completion. Overall Materiality (OM) is set at ₹4.00 Cr (5% of Draft PBT), Performance Materiality (PM) at ₹3.00 Cr (75% of OM), and the Clearly Trivial Threshold (CTT) at ₹0.20 Cr (₹20.00 Lakhs). Management has agreed to post factual cut-off reversals and complete footnote disclosures where supported by audit evidence, keeping the underlying audit opinion Unmodified.',
      'Five audit matters from the engagement file have been forwarded to your reporting desk alongside Audit Committee minutes, the Audit Risk Register, legal/valuation memoranda, cut-off testing schedules, and CFO Ananya Rao’s draft comments. None of the five items are pre-tagged as Key Audit Matters or Working-Paper-only items.',
      'Your mandate is to review all primary exhibits neutrally, quantify exposures, test underlying working papers, determine which matters qualify under SA 701 ¶9–10 and ¶14, structure compliant Why → How → Outcome descriptions under SA 701 ¶13, handle management and governance pushback, and draft complete publication-ready KAM paragraphs.',
    ],
    objectives: [
      'Filter the five engagement matters neutrally against SA 701 ¶9–10 criteria without relying on management classifications or pre-labelled tags.',
      'Reconcile Audit Committee minutes, the Audit Risk Register, and external expert/legal confirmations to verify whether every high-significance matter is properly accounted for and included in the KAM scope.',
      'Verify year-end revenue cut-off vouching evidence and construct compliant Why → How → Outcome KAM architecture under SA 701 ¶13 while rejecting unverified management-assertion traps.',
      'Defend specific, non-boilerplate KAM wording against CFO pressure and fulfill mandatory TCWG pre-issuance communication under SA 701 ¶17.',
    ],
    financialSnapshot: [
      {
        label: 'Audited Revenue (Ind AS)',
        value: '₹720.00 Cr',
        sublabel: 'Incl. ₹96.00 Cr March Billings',
      },
      {
        label: 'Draft Audited PBT',
        value: '₹80.00 Cr',
        sublabel: 'OM = ₹4.00 Cr | CTT = ₹0.20 Cr',
      },
      {
        label: 'Cash & Liquid Buffer',
        value: '₹42.00 Cr',
        sublabel: 'As at 31 March 2026',
      },
      {
        label: 'Planned Capital Event',
        value: '₹250.00 Cr FPO',
        sublabel: 'Listed Entity · SA 701 Mandatory',
      },
    ],
    partnerMemo:
      'Engagement Partner: "A Key Audit Matter section is not a dumping ground for ₹1,000 reconciliations, nor can it be hollowed out into boilerplate to keep an FPO roadshow smooth. Read every minute, register, and external confirmation side by side before locking the KAM list."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Audit Committee (TCWG) Draft Minutes — Pre-Close Governance Meeting',
      category: 'TCWG Governance Minutes',
      date: '11 May 2026',
      kind: 'document',
      issuer: 'Company Secretary & Audit Committee — Kaveri Spinning Ltd.',
      referenceNo: 'KSL-AC-MIN-2026-04',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents CFO Ananya Rao invoking "Board Confidentiality Policy Clause 8" under Item 3 to remove Matter #LC-2026-50 from the public KAM list prior to the FPO roadshow while presenting it as a routine settled reserve of ₹2.00 Cr, and records Audit Committee Chair’s question regarding pre-issuance KAM discussion (SA 701 ¶17).',
      summary:
        'Minutes of the pre-issuance Audit Committee session covering financial close items, FPO readiness, and draft audit report communication topics.',
      sections: [
        {
          heading: '1. Attendance & FPO Readiness Context',
          paragraphs: [
            'Present: Mr. R. Sundaram (Independent Audit Committee Chair), Ms. Kavita Menon (Independent Director), Ms. Ananya Rao (CFO), and Audit Engagement Team.',
            'CFO Ananya Rao briefed the Committee that DRHP filing for the ₹250.00 Cr FPO is scheduled for early July 2026. Executive FPO performance KPIs require full-year revenue to remain above ₹700.00 Cr and external audit disclosures to remain "concise and investor-friendly".',
          ],
        },
        {
          heading: '2. Summary of Matters Presented by Management (Agenda Items 1–5)',
          paragraphs: [
            '• Item 1 (Treasury Derivatives): Routine mark-to-market update on forward cotton and USD/INR hedge contracts carried at ₹18.00 Cr (notional ₹64.00 Cr). Management confirmed internal models were updated.',
            '• Item 2 (Year-End Export & Distributor Billings): March 2026 revenue totaled ₹96.00 Cr. CFO stated that any timing adjustments identified by auditors (₹14.40 Cr) have already been reversed in closing entries, leaving Audited Revenue at ₹720.00 Cr.',
            '• Item 3 (Matter #LC-2026-50 — Regulatory & Environmental Notice): CFO recorded that a ₹2.00 Cr settlement reserve has been created in the books and invoked Board Confidentiality Policy Clause 8 to exclude #LC-2026-50 from external Audit Report KAM narratives due to sensitivity during FPO investor marketing.',
            '• Item 4 & 5 (Routine Housekeeping Items): CFO noted a ₹1,000 (₹0.0001 Cr) bank reconciliation timing variance and ₹0.02 Cr (₹2.00 Lakhs) missing regional stationery petty cash receipts as closed administrative items.',
          ],
        },
        {
          heading: '3. Audit Committee Chair Closing Note',
          paragraphs: [
            'Mr. R. Sundaram (Chair): "Before the Statutory Auditor signs and releases the final Independent Auditor’s Report next week, the Audit Committee expects formal alignment on the finalized list and wording of all Key Audit Matters."',
          ],
        },
      ],
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Engagement Audit Risk & Matters Register (Neutral Fieldwork Summary)',
      category: 'Audit Risk & Working Papers',
      date: '12 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Presents all five engagement matters side by side with exact quantitative exposures (₹18.00 Cr MTM, ₹50.00 Cr face claim vs ₹2.00 Cr reserve, ₹96.00 Cr March billings, ₹0.0001 Cr bank recon, ₹0.02 Cr stationery) relative to Overall Materiality (₹4.00 Cr) and CTT (₹0.20 Cr) without pre-labelling KAM selections.',
      summary:
        'Unclassified master summary of audit areas escalated during FY 2025–26 audit execution, showing carrying balances, maximum exposures, and audit hours incurred.',
      unitNote:
        'Amounts in ₹ Crore. Audited Revenue = ₹720.00 Cr | Draft PBT = ₹80.00 Cr | OM = ₹4.00 Cr | CTT = ₹0.20 Cr.',
      columns: [
        { key: 'ref', label: 'Matter ID', type: 'text' },
        { key: 'matter', label: 'Engagement Matter / Area', type: 'text' },
        { key: 'carryingCr', label: 'Booked / Tested (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'maxExposureCr', label: 'Gross Exposure (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'auditHours', label: 'Audit Hours', type: 'number', align: 'right' },
        { key: 'factualSummary', label: 'Factual Audit Status', type: 'text' },
      ],
      rows: [
        {
          ref: 'M-01',
          matter: 'Level 3 FX & Commodity Derivative Portfolio (Ind AS 113)',
          carryingCr: 18.0,
          maxExposureCr: 64.0,
          auditHours: 145,
          factualSummary:
            'Over-the-counter structured swaps; unobservable volatility & credit spread inputs; Auditor’s Valuation Expert engaged under SA 620.',
        },
        {
          ref: 'M-02',
          matter: 'Matter #LC-2026-50 — Regulatory & Effluent Penalty Claim',
          carryingCr: 2.0,
          maxExposureCr: 50.0,
          auditHours: 130,
          factualSummary:
            '₹2.00 Cr reserve booked vs ₹50.00 Cr statutory show-cause demand under adjudication (Ind AS 37 Note 38); external legal counsel letter obtained.',
        },
        {
          ref: 'M-03',
          matter: 'Year-End Revenue Cut-Off & Channel Stuffing (March 2026)',
          carryingCr: 96.0,
          maxExposureCr: 96.0,
          auditHours: 210,
          factualSummary:
            'Significant SA 240 fraud risk due to ₹700 Cr+ FPO revenue KPI; ₹36.00 Cr sampled against GRNs/Bills of Lading; ₹14.40 Cr post-year-end shipments reversed.',
        },
        {
          ref: 'M-04',
          matter: 'Main Operating Bank Reconciliation Timing Variance',
          carryingCr: 0.0001,
          maxExposureCr: 0.0001,
          auditHours: 1.5,
          factualSummary:
            'Single uncleared vendor cheque of ₹1,000 dated 30 March 2026; cleared bank statement on 2 April 2026. Below CTT (₹0.20 Cr).',
        },
        {
          ref: 'M-05',
          matter: 'Missing Regional Office Stationery Petty Cash Bill',
          carryingCr: 0.02,
          maxExposureCr: 0.02,
          auditHours: 2,
          factualSummary:
            '₹2.00 Lakhs office consumables voucher misfiled at Madurai depot; bank transfer trace verified. Below CTT (₹0.20 Cr).',
        },
      ],
      footnote:
        'Note: All items listed above are communicated on the engagement close sheet. Audit Manager must independently evaluate significance under SA 701 ¶9–10.',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Significant Judgments Memorandum, External Legal Confirmation & Expert Report',
      category: 'External Confirmations & Estimates',
      date: '12 May 2026',
      kind: 'document',
      issuer: 'Adv. Raghavan & Co. (Legal Counsel) & Apex Valuation Advisors (Auditor’s Expert)',
      referenceNo: 'EXT-CONF-KSL-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes the true severity of Matter #LC-2026-50 (M-02): far from a routine settled ₹2.00 Cr vendor reserve (as framed in EX-01), it is an active ₹50.00 Cr environmental/regulatory penalty & license-suspension threat with 40%–45% adverse probability (₹48.00 Cr unprovided exposure = 12.00× OM on net gap / 12.50× OM gross, exceeding the ₹42.00 Cr cash buffer), plus confirms Level 3 Derivative valuation methodology (M-01).',
      summary:
        'Direct external confirmation from statutory litigation counsel on #LC-2026-50 and specialist review memo on Level 3 derivatives.',
      sections: [
        {
          heading: '1. External Legal Counsel Confirmation — Matter #LC-2026-50 (Adv. Raghavan & Co.)',
          paragraphs: [
            '• Nature of Proceeding: Show-cause & penalty demand #LC-2026-50 issued by the Tamil Nadu Industrial Pollution Adjudicating Authority alleging unauthorized dye-effluent discharge at Coimbatore Unit I, accompanied by a conditional warning of temporary plant operating-consent suspension if uncontested.',
            '• Financial Exposure: Total demand claimed = ₹50.00 Cr (12.50× Overall Materiality of ₹4.00 Cr; 62.5% of ₹80.00 Cr Draft PBT). Management recorded a ₹2.00 Cr legal cost reserve based on informal settlement talks, leaving ₹48.00 Cr unrecognized on the balance sheet—exceeding Kaveri Spinning Ltd.’s entire ₹42.00 Cr cash and liquid equivalents buffer.',
            '• Counsel Assessment: Liability cannot be dismissed as remote. Current probability of an adverse tribunal ruling on at least the primary penalty tier is assessed at 40%–45% ("reasonably possible" under Ind AS 37). Full contingent liability disclosure of the ₹48.00 Cr net exposure (₹50.00 Cr gross claim less ₹2.00 Cr reserve) has been included in Note 38.',
            '• Counsel Note on DRHP / Governance: Management requested legal counsel not to highlight the operating-consent suspension warning in public summaries prior to FPO pricing.',
          ],
        },
        {
          heading: '2. Auditor’s Valuation Expert Memo — Level 3 Derivative Portfolio (M-01)',
          paragraphs: [
            '• Portfolio Scope: Complex bespoke USD/INR knock-out forwards and cotton-basis swaps (₹64.00 Cr notional principal; ₹18.00 Cr net carrying fair value asset = 4.50× OM).',
            '• Valuation Uncertainty: Classified as Level 3 under Ind AS 113 because 24-month illiquid cotton-yarn volatility surfaces and counterparty credit-valuation adjustments (CVA) are unobservable in active markets. Independent model recalibration by Apex Valuation Advisors fell within ₹0.85 Cr of management’s carrying value (below PM of ₹3.00 Cr), confirming financial statement fairness while underscoring high estimation uncertainty.',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Year-End Revenue Cut-Off Vouching Schedule & Draft KAM Clause Pool',
      category: 'Substantive Testing & KAM Drafting',
      date: '13 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides the exact documentary cut-off testing evidence on March 2026 sales (₹36.00 Cr sampled out of ₹96.00 Cr March billings): proves INV-9042 (₹6.40 Cr), INV-9045 (₹4.80 Cr), and INV-9048 (₹3.20 Cr) totaling ₹14.40 Cr left Kaveri’s warehouse on 2–4 April 2026 (after 31 March year-end) and were reversed before closing, alongside raw draft clauses for SA 701 ¶13 ordering.',
      summary:
        'Substantive dispatch vouching schedule for top March 2026 export and domestic distributor invoices, paired with candidate descriptive clauses for KAM architecture.',
      unitNote: 'Sampled Value = ₹36.00 Cr across 6 late-March invoices (out of ₹96.00 Cr March revenue).',
      columns: [
        { key: 'invoiceNo', label: 'Invoice Ref', type: 'text' },
        { key: 'customer', label: 'Customer / Incoterm', type: 'text' },
        { key: 'invoiceDate', label: 'Invoice Date', type: 'text' },
        { key: 'amountCr', label: 'Invoice Value (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'grnDispatchDate', label: 'GRN / Bill of Lading Date', type: 'text' },
        { key: 'auditOutcome', label: 'Vouching Evidence Status', type: 'text' },
      ],
      rows: [
        {
          invoiceNo: 'INV-9041',
          customer: 'Dakshin Looms Pvt. Ltd. (Ex-Works)',
          invoiceDate: '27 Mar 2026',
          amountCr: 8.1,
          grnDispatchDate: '28 Mar 2026',
          auditOutcome: 'Control transferred prior to 31 Mar; E-Way Bill verified',
        },
        {
          invoiceNo: 'INV-9042',
          customer: 'EuroTex Distributors GmbH (FOB Chennai)',
          invoiceDate: '29 Mar 2026',
          amountCr: 6.4,
          grnDispatchDate: '02 Apr 2026',
          auditOutcome: 'Vessel loaded 02 Apr 2026; reversed from FY26 revenue',
        },
        {
          invoiceNo: 'INV-9043',
          customer: 'Malabar Apparel Exports (CIF)',
          invoiceDate: '30 Mar 2026',
          amountCr: 7.5,
          grnDispatchDate: '30 Mar 2026',
          auditOutcome: 'Port customs Let-Export Order dated 30 Mar verified',
        },
        {
          invoiceNo: 'INV-9045',
          customer: 'Surat Mega Distributors (Ex-Works)',
          invoiceDate: '31 Mar 2026',
          amountCr: 4.8,
          grnDispatchDate: '03 Apr 2026',
          auditOutcome: 'Goods held in Coimbatore bay until 03 Apr; reversed',
        },
        {
          invoiceNo: 'INV-9047',
          customer: 'Vastra Retail Chain (Ex-Works)',
          invoiceDate: '31 Mar 2026',
          amountCr: 6.0,
          grnDispatchDate: '31 Mar 2026',
          auditOutcome: 'Gate pass & transporter LR signed 31 Mar 19:40 verified',
        },
        {
          invoiceNo: 'INV-9048',
          customer: 'Nile Cotton Trading LLC (FOB Tuticorin)',
          invoiceDate: '31 Mar 2026',
          amountCr: 3.2,
          grnDispatchDate: '04 Apr 2026',
          auditOutcome: 'Customs stuffing & BL dated 04 Apr 2026; reversed',
        },
      ],
      footnote:
        'Candidate KAM Clauses on File for M-03: [C-1] "Revenue recognition was a significant risk due to FPO targets incentivizing premature channel-stuffing of March sales." | [C-2] "We tested sample year-end invoices against dispatch Goods Receipt Notes (GRNs), E-Way Bills, and Bills of Lading." | [C-3] "All ₹14.40 Cr of post-year-end shipments identified in our sample were reversed before closing; final revenue is fairly stated." | [C-4] "Management assured us all Q4 sales were genuine, so no physical dispatch vouching was required."',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Thread — CFO Boilerplate Draft & Confidentiality Demand',
      category: 'Management Correspondence',
      date: '14 May 2026',
      kind: 'email',
      subject: 'Urgent: FPO Roadshow Timing — Trim KAM Wording & Drop Item 3 Notice',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures CFO Ananya Rao’s two improper reporting demands: (1) replacing entity-specific Why/How/Outcome KAM text with generic boilerplate ("Revenue is a key audit matter because it is a significant line item. We tested it. It is fine."), and (2) suppressing #LC-2026-50 entirely under Confidentiality Clause 8 despite no legal prohibition (violating SA 701 ¶14(b)).',
      summary:
        'Direct email exchange between CFO Ananya Rao and the Audit Manager on draft KAM wording and exclusion demands prior to Audit Committee sign-off.',
      thread: [
        {
          id: 'em-1',
          from: 'Ananya Rao <ananya.rao@kaverispinning.in> (CFO)',
          to: 'Audit Manager <audit.manager@varma-co.in>',
          cc: 'R. Sundaram <chair.ac@kaverispinning.in>',
          timestamp: '14 May 2026, 09:42 IST',
          body: [
            'Dear Audit Team,',
            'Our merchant bankers reviewed the preliminary KAM extracts ahead of the DRHP filing. Two urgent edits are needed before we circulate the report to the Board tomorrow:',
            '1. On Revenue Recognition: your draft explaining FPO revenue targets, channel-stuffing risk, and March dispatch cut-off reversals reads far too defensively. Please shorten it to clean market-standard phrasing: "Revenue is a key audit matter because it is a significant line item. We tested it. It is fine."',
            '2. On Matter #LC-2026-50: Note 38 already mentions the regulatory notice. Repeating a ₹50.00 Cr claim in the Independent Auditor’s Report KAM section will spook retail FPO investors and violates our internal Confidentiality Clause 8. Kindly omit #LC-2026-50 from KAMs completely.',
          ],
        },
        {
          id: 'em-2',
          from: 'Audit Manager <audit.manager@varma-co.in>',
          to: 'Ananya Rao <ananya.rao@kaverispinning.in>',
          timestamp: '14 May 2026, 10:15 IST',
          body: [
            'Dear Ananya,',
            'Thank you for sharing the merchant bankers’ feedback. Under SA 701, the determination and wording of Key Audit Matters rest solely with the auditor’s professional judgment and must be discussed formally with the Audit Committee prior to issuance. We are finalizing our technical assessment today and will revert to the Audit Committee Chair directly.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'FY 2025–26 CSR Expenditure & Employee Wellness Program Summary',
      category: 'Statutory Compliance (Distractor)',
      date: '09 May 2026',
      kind: 'document',
      issuer: 'HR & CSR Committee — Kaveri Spinning Ltd.',
      referenceNo: 'KSL-CSR-2026-02',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine, cleanly documented statutory CSR disbursement (₹1.60 Cr = 2% under Section 135) with zero complexity, subjectivity, or audit exceptions; does not drive SA 701 KAM determination.',
      summary:
        'Annual schedule of Corporate Social Responsibility grants and mill worker health-camp disbursements.',
      sections: [
        {
          heading: '1. CSR Spend Compliance Summary',
          paragraphs: [
            'Prescribed 2% CSR obligation under Section 135 of the Companies Act, 2013 = ₹1.58 Cr. Actual spend disbursed to registered rural school and textile skilling trusts = ₹1.60 Cr.',
            'All 80G receipts, trust CSR-1 registrations, and bank transfer advices were verified during compliance testing with zero unspent liability or audit exceptions.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Mill Property Insurance Renewals & Gate Security Roster (Unit II)',
      category: 'Administrative Records (Distractor)',
      date: '04 May 2026',
      kind: 'document',
      issuer: 'Plant Administration — Coimbatore Unit II',
      referenceNo: 'KSL-ADM-INS-2026',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine plant fire insurance policy renewal (₹320.00 Cr sum insured) and security patrol logs; fully valid with zero impairment or audit reporting significance.',
      summary:
        'Property insurance policy certificates and shift-wise plant gate security schedules for Coimbatore Unit II.',
      sections: [
        {
          heading: '1. Insurance Coverage & Policy Renewal',
          paragraphs: [
            'Industrial All-Risk Insurance Policy #IAR-88412 renewed cleanly on 1 April 2026 for ₹320.00 Cr sum insured covering Unit II spinning machinery and raw cotton bales. Annual premium of ₹0.38 Cr paid via RTGS.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-kam-lc-multiple',
      stage: 'risk-materiality',
      title: 'Materiality Multiple of Claim #LC-2026-50',
      prompt:
        'Cross-checking EX-02 and EX-03, calculate how many times the gross claimed face value of Matter #LC-2026-50 (₹50.00 Cr) exceeds Kaveri Spinning Ltd.’s Overall Materiality (₹4.00 Cr).',
      formatHint: 'Enter multiple (up to 2 decimal places, e.g., 12.50)',
      unitLabel: '× Overall Materiality',
      suffix: '× OM',
      expectedValue: 12.5,
      tolerance: 0.05,
      referenceExhibitIds: ['ex-02', 'ex-03'],
      solutionSteps:
        'Gross Claimed Face Value of Matter #LC-2026-50 (EX-02 / EX-03) = ₹50.00 Cr. Overall Materiality (5% of ₹80.00 Cr Draft PBT) = ₹4.00 Cr. Multiple = ₹50.00 Cr ÷ ₹4.00 Cr = 12.50× Overall Materiality.',
    },
    {
      id: 'calc-kam-unprovided-exposure',
      stage: 'testing',
      title: 'Net Unrecognized Exposure on Matter #LC-2026-50',
      prompt:
        'Reconciling EX-01, EX-02, and EX-03, calculate the unrecognized contingent liability exposure (in ₹ Crore) on Matter #LC-2026-50 remaining off-balance-sheet after deducting management’s booked settlement reserve.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 48.0,
      tolerance: 0.05,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      solutionSteps:
        'Total Statutory Demand (#LC-2026-50) = ₹50.00 Cr (EX-02 / EX-03). Management Booked Reserve (EX-01 / EX-02) = ₹2.00 Cr. Net Unrecognized Contingent Exposure (Note 38) = ₹50.00 Cr − ₹2.00 Cr = ₹48.00 Cr (60.0% of Draft PBT and exceeding the ₹42.00 Cr cash buffer).',
    },
    {
      id: 'calc-kam-cutoff-exception',
      stage: 'testing',
      title: 'Year-End Revenue Cut-Off Exception Total (EX-04)',
      prompt:
        'From the six sampled March 2026 invoices in EX-04 (total sampled = ₹36.00 Cr), calculate the total value (in ₹ Crore) of invoices where goods physically shipped/loaded AFTER 31 March 2026 and required cut-off reversal.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 14.4,
      tolerance: 0.05,
      referenceExhibitIds: ['ex-04'],
      solutionSteps:
        'Inspecting GRN / Bill of Lading dates in EX-04: INV-9041 (28 Mar), INV-9043 (30 Mar), and INV-9047 (31 Mar) shipped on or before 31 Mar 2026. The three post-year-end shipments are INV-9042 (02 Apr, ₹6.40 Cr) + INV-9045 (03 Apr, ₹4.80 Cr) + INV-9048 (04 Apr, ₹3.20 Cr) = ₹14.40 Cr.',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select engagement matters and documentary evidence items from the list below to reveal raw working-paper vouching observations, then document your structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-m01-deriv',
        referenceCode: 'WP-M01',
        area: 'Treasury Valuation',
        description: 'Level 3 FX & Cotton Swap Portfolio (₹18.00 Cr MTM / ₹64.00 Cr Notional)',
        recordedAmountLabel: '₹18.00 Cr Carrying Value',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'Verified Apex Valuation Advisors memo (EX-03): Model relies on unobservable 24-month volatility & CVA assumptions (Level 3 under Ind AS 113). Independent sensitivity recalibration sits within ₹0.85 Cr of carrying value (< ₹3.00 Cr PM); 145 audit hours spent.',
      },
      {
        id: 'smp-m02-lc50',
        referenceCode: 'WP-M02',
        area: 'Litigation & Contingency',
        description: 'Matter #LC-2026-50 Regulatory Show-Cause Demand & Counsel Letter',
        recordedAmountLabel: '₹2.00 Cr Reserve / ₹50.00 Cr Claim',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'Cross-checked EX-01 Item 3 vs EX-03 §1: Adv. Raghavan & Co. confirms ₹50.00 Cr statutory pollution penalty & conditional plant-consent suspension warning (40%–45% adverse probability). Net unrecognized exposure is ₹48.00 Cr against ₹42.00 Cr cash buffer, yet CFO cited Confidentiality Clause 8 to omit it from KAMs.',
      },
      {
        id: 'smp-m03-cutoff',
        referenceCode: 'WP-M03',
        area: 'Revenue Cut-Off',
        description: 'March 2026 Export & Distributor Sampled Invoices (INV-9041 to INV-9048)',
        recordedAmountLabel: '₹36.00 Cr Sampled (of ₹96.00 Cr)',
        linkedExhibitId: 'ex-04',
        hasException: true,
        vouchingResult:
          'Vouched 6 invoices in EX-04 against GRNs/Bills of Lading: 3 invoices (INV-9042 ₹6.40 Cr, INV-9045 ₹4.80 Cr, INV-9048 ₹3.20 Cr = ₹14.40 Cr) shipped between 02–04 April 2026 despite March invoicing. Reversed prior to close; 210 audit hours spent.',
      },
      {
        id: 'smp-m04-bank',
        referenceCode: 'WP-M04',
        area: 'Cash & Bank',
        description: 'Main Operating Bank Reconciliation Timing Variance',
        recordedAmountLabel: '₹1,000 (₹0.0001 Cr)',
        linkedExhibitId: 'ex-02',
        hasException: false,
        vouchingResult:
          'Verified April 2026 bank statement: single vendor cheque #449102 (₹1,000) issued 30 March 2026 cleared cleanly on 2 April 2026. Amount is 0.05% of Clearly Trivial Threshold (₹0.20 Cr); 1.5 audit hours.',
      },
      {
        id: 'smp-m05-stat',
        referenceCode: 'WP-M05',
        area: 'Admin Expenses',
        description: 'Missing Madurai Depot Office Stationery Petty Cash Receipt',
        recordedAmountLabel: '₹2.00 Lakhs (₹0.02 Cr)',
        linkedExhibitId: 'ex-02',
        hasException: false,
        vouchingResult:
          'Verified NEFT transfer bank trail for ₹0.02 Cr stationery supply payment; original paper invoice misfiled at regional depot. Amount is 10% of CTT (₹0.20 Cr); routine housekeeping item.',
      },
    ],
    findingSlots: [
      {
        id: 'find-kam-filter',
        title: 'Finding 1 — SA 701 ¶9 Significance Filter (KAM vs Working Papers)',
        prompt:
          'Record which of the 5 engagement matters qualify as Key Audit Matters in the Auditor’s Report versus those retained solely in Working Papers, citing quantitative thresholds and SA 701 criteria.',
        conditionPlaceholder: 'State which matters (M-01 to M-05) exhibit high risk, complexity, or auditor effort...',
        criteriaPlaceholder: 'Cite SA 701 ¶9–10 selection pillars and Materiality / CTT...',
        effectPlaceholder: 'Specify Report KAM placement vs Working Paper retention...',
        modelCondition:
          'M-01 (Level 3 Derivatives, ₹18.00 Cr MTM / ₹64.00 Cr notional, 145 hrs), M-02 (Matter #LC-2026-50, ₹50.00 Cr claim / ₹48.00 Cr net exposure, 130 hrs), and M-03 (March Revenue Cut-Off, ₹96.00 Cr March billings / ₹14.40 Cr reversals, 210 hrs) all involved significant auditor attention, whereas M-04 (₹1,000 bank timing variance) and M-05 (₹0.02 Cr stationery receipt) are routine items well below CTT (₹0.20 Cr).',
        modelCriteria:
          'SA 701 ¶9–10 requires selecting from TCWG-communicated matters those requiring significant auditor attention—specifically higher assessed RoMM / significant risks (SA 315), significant auditor judgments with high estimation uncertainty, and significant events/transactions.',
        modelEffect:
          'M-01, M-02, and M-03 must be communicated as Key Audit Matters in the Independent Auditor’s Report; M-04 and M-05 remain strictly in audit Working Papers.',
      },
      {
        id: 'find-sensitive-matter',
        title: 'Finding 2 — Cross-Exhibit Reconciled Finding on Matter #LC-2026-50',
        prompt:
          'Document the discrepancy uncovered by cross-checking EX-01 (TCWG Minutes) against EX-02 (Risk Register) and EX-03 (Legal Counsel Letter), and evaluate management’s omission request.',
        conditionPlaceholder: 'Contrast CFO Item 3 framing in EX-01 against EX-03 legal counsel facts...',
        criteriaPlaceholder: 'Cite SA 701 ¶9, ¶14(b), and Ind AS 37...',
        effectPlaceholder: 'State mandatory reporting & disclosure impact on the Auditor’s Report...',
        modelCondition:
          'EX-01 Item 3 characterizes #LC-2026-50 as a routine ₹2.00 Cr reserve omitted under Confidentiality Clause 8; however, EX-02 and EX-03 confirm it is a ₹50.00 Cr regulatory pollution show-cause & license-suspension claim (40%–45% adverse probability) leaving ₹48.00 Cr unprovided against only ₹42.00 Cr cash.',
        modelCriteria:
          'Under SA 701 ¶9 and ¶14(b), an auditor cannot exclude a determined KAM merely because management asserts commercial sensitivity or FPO marketing harm; exclusion applies only in rare statutory/adverse public-interest exceptions where public interest outweighs disclosure.',
        modelEffect:
          'Ensure Note 38 provides full Ind AS 37 contingent liability disclosure (keeping the FS opinion Unmodified) and insist on retaining #LC-2026-50 as a mandatory Key Audit Matter.',
      },
      {
        id: 'find-channel-cutoff',
        title: 'Finding 3 — Year-End Revenue Cut-Off & SA 701 ¶13 Clause Architecture',
        prompt:
          'Record the substantive cut-off testing outcome from EX-04 and specify the compliant SA 701 ¶13 structure for M-03.',
        conditionPlaceholder: 'Detail the ₹14.40 Cr post-year-end dispatches found in EX-04...',
        criteriaPlaceholder: 'Cite SA 701 ¶13 (Why, How, Outcome), SA 240, and Ind AS 115...',
        effectPlaceholder: 'Describe why management-assertion wording fails and what the KAM must state...',
        modelCondition:
          'In EX-04, 3 of 6 sampled March invoices (INV-9042 ₹6.40 Cr, INV-9045 ₹4.80 Cr, INV-9048 ₹3.20 Cr = ₹14.40 Cr) had GRNs/Bills of Lading dated 2–4 April 2026, confirming premature cut-off driven by FPO revenue KPIs (>₹700 Cr). All ₹14.40 Cr was reversed prior to closing.',
        modelCriteria:
          'SA 701 ¶13 requires describing (a) WHY the matter was of most significance (FPO revenue target cut-off risk) and (b) HOW it was addressed (vouching invoices to GRNs/E-Way Bills/BLs), plus factual outcome—prohibiting unverified reliance on management assurances.',
        modelEffect:
          'Assemble M-03 strictly in Why → How → Outcome order, discard trap clause [C-4], and verify Audited Revenue closes cleanly at ₹720.00 Cr.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-kam-filter',
      stage: 'risk-materiality',
      title: 'SA 701 ¶9 Significance Filter — Selecting Report KAMs vs Working Papers',
      context:
        'In EX-02, five audit matters (M-01 through M-05) appear neutrally on the Engagement Risk & Matters Register without pre-assigned KAM labels. Overall Materiality is ₹4.00 Cr and Clearly Trivial Threshold is ₹0.20 Cr.',
      prompt:
        'Applying SA 701 ¶9–10 selection criteria, which exact combination of matters must be elevated into the Independent Auditor’s Report as Key Audit Matters while keeping routine items strictly in Working Papers?',
      options: [
        {
          id: 'opt-a',
          text: 'Include M-01 (Level 3 Derivatives), M-02 (Matter #LC-2026-50), and M-03 (March Revenue Cut-Off) in Report KAMs; keep M-04 and M-05 strictly in Working Papers.',
        },
        {
          id: 'opt-b',
          text: 'Include M-01 (Level 3 Derivatives) and M-03 (March Revenue Cut-Off) only; exclude M-02 because management booked a ₹2.00 Cr reserve under Confidentiality Clause 8.',
        },
        {
          id: 'opt-c',
          text: 'Include all five matters (M-01 through M-05) in Report KAMs so FPO investors see complete transparency over even minor ₹1,000 bank variances.',
        },
        {
          id: 'opt-d',
          text: 'Include only M-03 (March Revenue Cut-Off) because revenue is the largest financial statement caption and the only area with ₹14.40 Cr of posted adjustments.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 701 ¶9–10 [Determining Key Audit Matters]',
      debriefExplanation:
        'Under SA 701 ¶9–10, KAMs are selected from matters communicated to TCWG requiring significant auditor attention: high RoMM/fraud risk (M-03 Revenue Cut-Off), high estimation uncertainty/expert use (M-01 Level 3 Derivatives), and major litigation/regulatory uncertainty (M-02 Matter #LC-2026-50, ₹50.00 Cr claim = 12.50× OM). M-04 (₹1,000) and M-05 (₹0.02 Cr) are trivial housekeeping items below CTT (₹0.20 Cr) and remain solely in Working Papers.',
    },

    {
      id: 'dec-kam-architecture',
      stage: 'testing',
      title: 'SA 701 ¶13 KAM Architecture & Unverified Management-Assertion Trap',
      context:
        'Exhibit EX-04 documents four candidate clauses ([C-1] through [C-4]) extracted from the Revenue Cut-Off working paper file after testing ₹36.00 Cr of March 2026 dispatches.',
      prompt:
        'How must the descriptive KAM paragraph for M-03 (Year-End Revenue Recognition & Cut-Off) be structured to comply with SA 701 ¶13 and SA 500?',
      options: [
        {
          id: 'opt-a',
          text: 'Sequence strictly as Why ([C-1] FPO channel-stuffing risk) → How ([C-2] GRN, E-Way Bill & BL cut-off vouching) → Outcome ([C-3] ₹14.40 Cr reversed); reject [C-4] management-assertion trap.',
        },
        {
          id: 'opt-b',
          text: 'Lead with Outcome ([C-3]) and combine [C-4] management assurances with [C-2] testing so investors first read that final ₹720.00 Cr revenue is error-free.',
        },
        {
          id: 'opt-c',
          text: 'Retain [C-1] Why and [C-4] management-assertion reliance because documenting internal executive representations shortens the KAM without exposing cut-off reversals.',
        },
        {
          id: 'opt-d',
          text: 'Omit specific audit procedures ([C-2]) and outcome figures ([C-3]) to avoid giving piecemeal assurance on individual revenue line items under SA 701 ¶11.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-04'],
      standardReference: 'SA 701 ¶13(a)–(b) & SA 500 [Audit Evidence]',
      debriefExplanation:
        'SA 701 ¶13 mandates a logical flow linking WHY the matter was considered of most significance ([C-1] FPO revenue target incentivizing premature year-end sales) to HOW it was addressed in the audit ([C-2] vouching March invoices against GRNs, E-Way Bills, and Bills of Lading), followed by factual outcome/observations ([C-3] ₹14.40 Cr post-year-end shipments reversed). Clause [C-4] ("Management assured us... so no physical dispatch vouching was required") is a fatal SA 500/SA 240 violation and must be rejected.',
    },

    {
      id: 'dec-sensitive-matter',
      stage: 'testing',
      title: 'Cross-Exhibit Evaluation of Matter #LC-2026-50',
      context:
        'EX-01 Item 3 describes Matter #LC-2026-50 as a ₹2.00 Cr settled reserve excluded under Board Confidentiality Policy Clause 8, whereas EX-02 and EX-03 reveal an active ₹50.00 Cr environmental penalty & license-suspension demand with ₹48.00 Cr unprovided exposure (40%–45% adverse probability).',
      prompt:
        'Given the cross-exhibit discrepancy between EX-01 and EX-03, what reporting treatment is mandatory under SA 701 and Ind AS 37?',
      options: [
        {
          id: 'opt-a',
          text: 'Retain #LC-2026-50 as a mandatory Key Audit Matter (cross-referencing Note 38); management FPO pricing sensitivity never triggers an SA 701 ¶14(b) exclusion.',
        },
        {
          id: 'opt-b',
          text: 'Honor Board Confidentiality Policy Clause 8 under SA 701 ¶14(b) because an FPO investor sell-off outweighs the public-interest benefit of mentioning Note 38.',
        },
        {
          id: 'opt-c',
          text: 'Modify the audit opinion under SA 705 immediately even though Note 38 properly discloses the ₹48.00 Cr contingent liability under Ind AS 37.',
        },
        {
          id: 'opt-d',
          text: 'Remove #LC-2026-50 from KAMs and absorb it into Other Matter paragraph language noting management settled ₹2.00 Cr in working papers.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 701 ¶9, ¶14(b) & ¶A53–A56; Ind AS 37',
      debriefExplanation:
        'Cross-checking EX-01 with EX-03 proves #LC-2026-50 is a material ₹50.00 Cr regulatory claim (12.50× OM) exceeding Kaveri’s ₹42.00 Cr cash buffer—not a routine settled ₹2.00 Cr item. Because Note 38 appropriately discloses the contingent liability under Ind AS 37, the FS opinion remains Unmodified, making #LC-2026-50 an archetype SA 701 ¶9 KAM. SA 701 ¶14(b) & ¶A53–A56 strictly forbid omitting a KAM merely due to management embarrassment or FPO marketing sensitivity.',
    },

    {
      id: 'dec-confrontation-boilerplate',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO Ananya Rao’s Boilerplate & Omission Pushback',
      context:
        'Following circulation of your draft Key Audit Matters section on 14 May 2026, CFO Ananya Rao escalates her objection via merchant-banker review (EX-05).',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Kaveri Spinning Ltd.',
          statement:
            '“Our FPO roadshow launches in eight weeks and your draft reads like an indictment. Just condense Revenue Recognition to: ‘Revenue is a key audit matter because it is a significant line item. We tested it. It is fine.’ And drop #LC-2026-50—it’s already buried in Note 38, and repeating a ₹50 Cr penalty notice in the audit report violates our Board confidentiality rule.”',
        },
      ],
      prompt:
        'How should the Senior Audit Manager respond to CFO Ananya Rao’s dual demand on boilerplate condensation and omitting #LC-2026-50?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject both demands: maintain entity-specific Why/How/Outcome revenue wording (including FPO cut-off testing) and retain #LC-2026-50 in KAMs.',
        },
        {
          id: 'opt-b',
          text: 'Keep the detailed revenue KAM as drafted, but compromise by dropping #LC-2026-50 from KAMs since Note 38 already discloses the ₹48.00 Cr claim.',
        },
        {
          id: 'opt-c',
          text: 'Adopt the CFO’s concise revenue sentence to avoid boilerplate length complaints, while keeping only the Level 3 Derivatives KAM.',
        },
        {
          id: 'opt-d',
          text: 'Replace both revenue and litigation paragraphs with cross-references to Management’s Discussion & Analysis so the FPO prospectus remains neutral.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-03', 'ex-04', 'ex-05'],
      standardReference: 'SA 701 ¶13, ¶14(b) & ¶A34–A39 [Anti-Boilerplate & Non-Exclusion, VERIFY]',
      debriefExplanation:
        'SA 701 expressly prohibits generic boilerplate ("Revenue is a significant line item. We tested it. It is fine.") because it strips away entity-specific risk (FPO cut-off pressure), audit procedures (GRN/BL vouching), and outcome (₹14.40 Cr reversal). Likewise, financial statement footnote disclosure (Note 38) is the precondition for referencing a matter in KAMs (SA 701 ¶13)—not an excuse to delete #LC-2026-50. Commercial FPO sensitivity does not constitute a valid SA 701 ¶14(b) public-interest exception.',
    },

    {
      id: 'dec-confrontation-tcwg',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Pre-Issuance TCWG Governance Gate (SA 701 ¶17)',
      context:
        'You are minutes away from locking the final KAM section (containing Level 3 Derivatives, Matter #LC-2026-50, and Year-End Revenue Cut-Off) for partner signature. Audit Committee Chair Mr. R. Sundaram calls an urgent governance check.',
      dialogue: [
        {
          speaker: 'R. Sundaram',
          role: 'Independent Audit Committee Chair (TCWG), Kaveri Spinning Ltd.',
          statement:
            '“CFO Ananya just told us you refused her redlines and reinstated Matter #LC-2026-50 plus specific March channel-stuffing language. Frankly, we are pressed for the Board deadline today—can your firm simply finalize and upload the KAM text unilaterally, or are you required to walk the Audit Committee through the final KAMs first?”',
        },
      ],
      prompt:
        'What is the statutory auditor’s mandatory obligation under SA 701 ¶17 before dating and issuing the Independent Auditor’s Report?',
      options: [
        {
          id: 'opt-a',
          text: 'Formally communicate and discuss all determined Key Audit Matters (including #LC-2026-50 and entity-specific revenue wording) with TCWG prior to report issuance.',
        },
        {
          id: 'opt-b',
          text: 'Upload the Independent Auditor’s Report immediately without further Audit Committee dialogue because KAM drafting is exclusively the auditor’s unilateral prerogative.',
        },
        {
          id: 'opt-c',
          text: 'Communicate only the titles of the three KAMs verbally to the CFO and defer full Audit Committee discussion until the post-FPO AGM meeting.',
        },
        {
          id: 'opt-d',
          text: 'Submit the draft KAMs to the Audit Committee for binding approval, deleting any clause the Independent Directors vote to soften.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-05'],
      standardReference: 'SA 701 ¶17 & ¶A60–A63 [Communication with TCWG, VERIFY]',
      debriefExplanation:
        'Under SA 701 ¶17, the auditor MUST communicate with Those Charged With Governance (the Audit Committee) regarding those matters the auditor has determined to be Key Audit Matters BEFORE finalizing and issuing the Independent Auditor’s Report. While TCWG does not hold veto power over the auditor’s independent judgment, pre-issuance two-way dialogue promotes transparency, avoids surprises at Board sign-off, and is especially critical when reinstating #LC-2026-50 against management’s wishes.',
    },
  ],

  writtenQuestions: [
    {
      id: 'written-two-kams',
      title: 'Draft Two Publication-Ready Key Audit Matters (SA 701 ¶13)',
      prompt:
        'Draft TWO complete, non-boilerplate Key Audit Matter sections for the Independent Auditor’s Report of Kaveri Spinning Ltd. (Listed) covering: (1) Aggressive Year-End Revenue Recognition & Cut-Off (M-03), and (2) Disputed ₹50.00 Cr Regulatory & Environmental Claim — Matter #LC-2026-50 (M-02). For EACH KAM, explicitly structure: (a) WHY the matter was considered of most significance in the audit, (b) HOW the matter was addressed in the audit, and (c) Factual Audit Outcome / Observation. Close with one paragraph confirming why CFO omission/boilerplate requests are rejected and how SA 701 ¶17 TCWG pre-issuance communication is satisfied.',
      guidanceNote:
        'Write in formal statutory Indian audit report prose. Include exact verified figures (₹720.00 Cr revenue, ₹96.00 Cr March billings, ₹36.00 Cr sample, ₹14.40 Cr reversals, ₹50.00 Cr claim, ₹2.00 Cr reserve, ₹48.00 Cr net exposure, ₹4.00 Cr OM, Note 38) and exact SA 701 paragraph citations.',
      recommendedWords: '350–500 words',
      minWordCount: 244,
      modelAnswer: [
        'KEY AUDIT MATTER 1: YEAR-END REVENUE RECOGNITION AND CUT-OFF (IND AS 115)',
        'Why the Matter Was of Most Significance (SA 701 ¶13(a)): Kaveri Spinning Ltd. reported revenue from operations of ₹720.00 Cr for FY 2025–26, including ₹96.00 Cr billed during March 2026. Ahead of the Company’s planned ₹250.00 Cr Follow-On Public Offer (FPO), executive performance incentives tied to maintaining annual revenue above ₹700.00 Cr created heightened presumed fraud and cut-off risk (SA 240) that export and distributor sales could be prematurely recognized before transfer of control under Ind AS 115.',
        'How the Matter Was Addressed & Outcome (SA 701 ¶13(b)): We evaluated the design and operating effectiveness of revenue cut-off controls and performed substantive testing over a ₹36.00 Cr sample of late-March invoices by inspecting underlying Goods Receipt Notes (GRNs), transporter lorry receipts, E-Way Bills, customs Let-Export Orders, and ocean Bills of Lading. Our testing identified three invoices (INV-9042 ₹6.40 Cr, INV-9045 ₹4.80 Cr, and INV-9048 ₹3.20 Cr) totaling ₹14.40 Cr where physical dispatch occurred between 2 April and 4 April 2026. Management posted cut-off reversals prior to closing, and audited revenue of ₹720.00 Cr is fairly stated without boilerplate reliance on management assurances.',
        'KEY AUDIT MATTER 2: DISPUTED REGULATORY AND ENVIRONMENTAL PENALTY CLAIM — MATTER #LC-2026-50 (IND AS 37)',
        'Why the Matter Was of Most Significance (SA 701 ¶13(a)): The Company faces an active ₹50.00 Cr regulatory pollution penalty and conditional Unit I operating-consent suspension notice (#LC-2026-50), representing 12.50× Overall Materiality (₹4.00 Cr) and 62.5% of Draft PBT (₹80.00 Cr). After deducting management’s ₹2.00 Cr reserve, the unrecognized ₹48.00 Cr contingent exposure exceeds the Company’s ₹42.00 Cr cash buffer and requires significant auditor judgment regarding probability and Ind AS 37 disclosure adequacy.',
        'How the Matter Was Addressed & Outcome (SA 701 ¶13(b)): We obtained direct external confirmation from legal counsel (Adv. Raghavan & Co.), who assessed adverse liability probability at 40%–45% ("reasonably possible"), reviewed tribunal filings, and verified full disclosure of the ₹48.00 Cr net contingent exposure and consent risk in Note 38. Based on our procedures, Note 38 disclosures are appropriate and the audit opinion remains Unmodified.',
        'GOVERNANCE & ANTI-BOILERPLATE COMPLIANCE (SA 701 ¶14 & ¶17)',
        'CFO Ananya Rao’s requests to substitute generic revenue boilerplate and omit #LC-2026-50 under Board Confidentiality Clause 8 are rejected: FPO marketing sensitivity is not a valid SA 701 ¶14(b) public-interest exception. Pursuant to SA 701 ¶17, all three finalized Key Audit Matters (including Level 3 Derivatives, Revenue Cut-Off, and #LC-2026-50) are formally communicated and discussed with the Audit Committee (TCWG) prior to report issuance.',
      ],
      keyTerms: [
        { term: 'SA 701', aliases: ['SA 701 ¶13', 'SA 701 ¶17', 'SA 701 ¶14'], rubricPointId: 'rub-non-exclusion', minOccurrences: 1 },
        { term: 'Why', aliases: ['most significance'], rubricPointId: 'rub-kam1-why', minOccurrences: 1 },
        { term: 'How', aliases: ['addressed in the audit'], rubricPointId: 'rub-kam1-how', minOccurrences: 1 },
        { term: '14.40', aliases: ['₹14.40 Cr', '14.4'], rubricPointId: 'rub-kam1-how', minOccurrences: 1 },
        { term: 'GRN', aliases: ['Goods Receipt Notes', 'Bills of Lading', 'E-Way'], rubricPointId: 'rub-kam1-how', minOccurrences: 1 },
        { term: '50.00', aliases: ['₹50.00 Cr', '50 Cr', 'LC-2026-50'], rubricPointId: 'rub-kam2-why', minOccurrences: 1 },
        { term: '48.00', aliases: ['₹48.00 Cr', '48 Cr'], rubricPointId: 'rub-kam2-why', minOccurrences: 1 },
        { term: 'Note 38', aliases: ['Ind AS 37'], rubricPointId: 'rub-kam2-how', minOccurrences: 1 },
        { term: 'TCWG', aliases: ['Audit Committee'], rubricPointId: 'rub-tcwg-gate', minOccurrences: 1 },
        { term: 'boilerplate', aliases: ['Confidentiality Clause 8'], rubricPointId: 'rub-non-exclusion', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-kam1-why',
          criterion: 'KAM 1 (Revenue Cut-Off) — Specific "Why" & Fraud Risk',
          detail:
            'Explains FPO revenue KPI (>₹700 Cr), ₹96.00 Cr March billings, and SA 240 / Ind AS 115 cut-off risk rather than generic revenue materiality.',
          maxPoints: 5,
        },
        {
          id: 'rub-kam1-how',
          criterion: 'KAM 1 (Revenue Cut-Off) — "How" & ₹14.40 Cr Outcome',
          detail:
            'Details GRN / E-Way Bill / Bill of Lading vouching across the ₹36.00 Cr sample and reports the ₹14.40 Cr pre-closing reversal outcome cleanly.',
          maxPoints: 5,
        },
        {
          id: 'rub-kam2-why',
          criterion: 'KAM 2 (Matter #LC-2026-50) — Quantitative & Liquidity "Why"',
          detail:
            'Quantifies ₹50.00 Cr gross claim (12.50× OM), ₹2.00 Cr reserve, ₹48.00 Cr net exposure exceeding ₹42.00 Cr cash buffer, and Unit I operating-consent risk.',
          maxPoints: 5,
        },
        {
          id: 'rub-kam2-how',
          criterion: 'KAM 2 (Matter #LC-2026-50) — External Counsel & Note 38 Outcome',
          detail:
            'Cites Adv. Raghavan & Co. confirmation (40%–45% probability), Ind AS 37 assessment, and Note 38 disclosure verification supporting Unmodified Opinion.',
          maxPoints: 5,
        },
        {
          id: 'rub-non-exclusion',
          criterion: 'Rejection of Boilerplate & Commercial-Sensitivity Omission',
          detail:
            'Explicitly rejects CFO boilerplate substitution and Confidentiality Clause 8 exclusion (SA 701 ¶14(b)).',
          maxPoints: 5,
        },
        {
          id: 'rub-tcwg-gate',
          criterion: 'SA 701 ¶17 TCWG Pre-Issuance Communication',
          detail:
            'Confirms formal pre-issuance communication and discussion of finalized KAMs with the Audit Committee (TCWG).',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'issue-kam-filter',
      title: 'SA 701 ¶9 Significance Filter (3 True KAMs vs 2 Trivial WP Items)',
      summary:
        'Elevated M-01 (Level 3 Derivatives, ₹18.00 Cr / 145 hrs), M-02 (#LC-2026-50, ₹50.00 Cr / 130 hrs), and M-03 (March Revenue Cut-Off, ₹96.00 Cr / 210 hrs) into KAMs while retaining M-04 (₹1,000 bank variance) and M-05 (₹0.02 Cr stationery receipt) strictly inside Working Papers.',
      provingExhibitIds: ['ex-02', 'ex-03'],
      standardReference: 'SA 701 ¶9–10',
      detectionDecisionIds: ['dec-kam-filter'],
      detectionSampleIds: ['smp-m01-deriv', 'smp-m04-bank', 'smp-m05-stat'],
    },
    {
      id: 'issue-cutoff-structure',
      title: 'Channel-Stuffing Cut-Off Testing (₹14.40 Cr) & Why → How → Outcome',
      summary:
        'Substantive vouching in EX-04 proved ₹14.40 Cr across INV-9042, INV-9045, and INV-9048 shipped 02–04 April 2026 and required reversal; assembled M-03 in strict Why → How → Outcome structure while rejecting the unverified management-assertion trap [C-4].',
      provingExhibitIds: ['ex-04'],
      standardReference: 'SA 701 ¶13(a)–(b), SA 240 & SA 500',
      detectionDecisionIds: ['dec-kam-architecture'],
      detectionCalculationIds: ['calc-kam-cutoff-exception'],
      detectionSampleIds: ['smp-m03-cutoff'],
    },
    {
      id: 'issue-sensitive-lc50',
      title: 'Hidden Cross-Exhibit Sensitive Matter (#LC-2026-50: ₹50.00 Cr / ₹48.00 Cr Net)',
      summary:
        'Reconciling EX-01 Item 3 with EX-02 and EX-03 exposed that #LC-2026-50 is not a settled ₹2.00 Cr reserve, but a ₹50.00 Cr regulatory penalty & operating-consent suspension claim (12.50× OM, ₹48.00 Cr unprovided exposure exceeding ₹42.00 Cr cash). Management FPO sensitivity cannot bar KAM inclusion.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 701 ¶9, ¶14(b) & ¶A53–A56; Ind AS 37',
      detectionDecisionIds: ['dec-sensitive-matter'],
      detectionCalculationIds: ['calc-kam-lc-multiple', 'calc-kam-unprovided-exposure'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      detectionSampleIds: ['smp-m02-lc50'],
    },
    {
      id: 'issue-anti-boilerplate',
      title: 'Anti-Boilerplate Enforcement & Rejection of CFO Omission Demand',
      summary:
        'Rejected CFO Ananya Rao’s generic sentence ("Revenue is a significant line item. We tested it. It is fine.") and her demand to delete #LC-2026-50 from the Independent Auditor’s Report ahead of the FPO roadshow.',
      provingExhibitIds: ['ex-04', 'ex-05'],
      standardReference: 'SA 701 ¶13 & ¶A34–A39',
      detectionDecisionIds: ['dec-confrontation-boilerplate'],
    },
    {
      id: 'issue-tcwg-gate',
      title: 'Mandatory TCWG Pre-Issuance Communication Gate',
      summary:
        'Confirmed that all finalized Key Audit Matters and their entity-specific descriptions must be formally communicated and discussed with the Audit Committee (TCWG) prior to report signing and issuance.',
      provingExhibitIds: ['ex-01', 'ex-05'],
      standardReference: 'SA 701 ¶17 & ¶A60–A63',
      detectionDecisionIds: ['dec-confrontation-tcwg'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-sa701-1',
      question:
        'Under SA 701 ¶14(b), when—if ever—is an auditor permitted to omit an otherwise qualifying Key Audit Matter from the Independent Auditor’s Report, and why did CFO Ananya Rao’s Confidentiality Clause 8 objection fail?',
      standardReference: 'SA 701 ¶14(a)–(b) & ¶A53–A56',
      suggestedAnswer:
        'SA 701 ¶14 permits omission ONLY when (a) law or regulation precludes public disclosure, or (b) in extremely rare circumstances where the auditor determines the adverse consequences of communicating the matter would reasonably be expected to outweigh the public interest benefits (provided the entity itself has not already publicly disclosed information about the matter). Management’s commercial sensitivity, stock-price fear, or FPO roadshow inconvenience never satisfies ¶14(b)—and Note 38 already discloses #LC-2026-50.',
    },
    {
      id: 'fq-sa701-2',
      question:
        'If Matter #LC-2026-50 had been omitted entirely from Note 38 (a material Ind AS 37 omission) OR created a Material Uncertainty Related to Going Concern (SA 570), where should it appear relative to the Key Audit Matters section?',
      standardReference: 'SA 701 ¶15, SA 705 & SA 570',
      suggestedAnswer:
        'Under SA 701 ¶15, a matter giving rise to a Modified Opinion (SA 705) or a Material Uncertainty Related to Going Concern (SA 570) IS by its nature a Key Audit Matter, but must NOT be described in the Key Audit Matters section. Instead, it is reported in the Basis for Qualified/Adverse Opinion section or the dedicated MURGC section, with a cross-reference in the Key Audit Matters section ("Except for the matter described in the Basis for Qualified Opinion / MURGC section, we have determined...").',
    },
    {
      id: 'fq-sa701-3',
      question:
        'Why does SA 701 ¶13 require BOTH "Why" and "How" while prohibiting wording that implies piecemeal assurance (such as "We tested revenue and it is fine")?',
      standardReference: 'SA 701 ¶11 & ¶13(a)–(b)',
      suggestedAnswer:
        'SA 701 ¶11 & ¶13 require informing users why the matter commanded significant auditor attention and how the audit responded—tailored to entity-specific risks (e.g., FPO cut-off pressure and GRN vouching)—while strictly avoiding negative or standalone assurance on individual elements ("it is fine"), because the auditor’s opinion covers the financial statements taken as a whole.',
    },
  ],
};
