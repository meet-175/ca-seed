import type { FinalCaseDefinition } from './types';

export const SA705_TRIAGE_MATRIX_CASE: FinalCaseDefinition = {
  id: 'sa705-triage-matrix',
  clientId: 'ca-final-sa705',
  caseCode: 'FIN-SA705-TM',
  title: 'SA 705 — The Triage Matrix',
  subtitle:
    '2×2 Modification Triage, Pervasiveness Thresholds, Basis Quantification & Opinion Drafting',
  auditType: 'SA 705 (Revised) — Modifications to the Opinion in the Independent Auditor’s Report',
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
    clientName: 'Vindhya Group & Affiliate Close Desk',
    entityProfile:
      'Multi-Entity Statutory Audit Close Desk · 6 Client Close Files Under Final Review · Bengaluru',
    roleTitle: 'Reporting Quality Partner-Designate (Final Opinion Modification Desk)',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'SA 705 (Revised) (¶5(a) Definition of Pervasive, ¶7–9 Modification Matrix, ¶17–19 Opinion Wording, ¶20–23 Basis for Modification, ¶28 TCWG Communication)',
      'SA 700 (Revised) (Forming an Opinion & Reporting on Financial Statements)',
      'SA 450 (Evaluation of Misstatements Identified during the Audit)',
      'SA 500 & SA 501 (Audit Evidence & Physical Inventory Verification)',
      'SA 570 (Revised) (Going Concern Covenant Triggers)',
    ],
    background: [
      'It is 15 May 2026 at the Bengaluru headquarters of Varma & Associates, Chartered Accountants. Six corporate audit files from the FY 2025–26 statutory close cycle have been escalated to your Reporting Quality Desk because management declined to adjust verified misstatements or could not resolve missing primary audit evidence.',
      'Your review file spans eight core working-paper exhibits across these engagements alongside two administrative compliance records: Narmada Textiles Ltd. (unrecorded ₹10.00 Lakhs electricity bill), Vindhya Pharma Ltd. (₹500.00 Cr fictitious closing inventory in Note 12), Kaveri Digital Logistics Pvt. Ltd. (missing ₹5.00 Lakhs executive laptop purchase invoice), Coromandel Heavy Engineering Ltd. (80.0% war-zone factory records destruction), Vindhya Bio-Holdings Ltd. (₹50.00 Cr single intercompany loan lost in a server crash), and Satpura Precision Works Ltd. (four unadjusted operating misstatements alongside bank covenant terms).',
      'Management teams across these companies are pressing to confine modifications to Qualified (“Except for”) wording or blend scope-limitation disclaimers into misstatement reports.',
      'Inspect all ten exhibits neutrally, reconcile asset shares and profit reversals, record working-paper Condition / Criteria / Effect findings, withstand two rounds of CFO and partner pushback, and draft complete Opinion and Basis paragraphs for three modified audit reports.',
    ],
    objectives: [
      'Classify audit issues accurately across the SA 705 2×2 Nature (Misstatement vs Inability to Obtain Evidence) × Pervasiveness (Not Pervasive vs Pervasive) matrix.',
      'Evaluate pervasiveness rigorously under SA 705 ¶5(a)—testing both single-line substantial asset proportions and cross-statement profit-reversal / covenant impacts.',
      'Enforce exact SA 705 ¶17–19 Opinion phrasing and SA 705 ¶20–21 Basis quantification while rejecting scope-limitation wording inside proven misstatement reports.',
      'Draft formal, publication-ready Opinion and Basis for Modification sections across Adverse, Disclaimer, and Qualified audit scenarios.',
    ],
    financialSnapshot: [
      {
        label: 'Fictitious Inventory (Vindhya Pharma)',
        value: '₹500.00 Cr',
        sublabel: 'vs ₹340.00 Cr Draft PBT',
      },
      {
        label: 'Single-Loan Exposure (Bio-Holdings)',
        value: '₹50.00 Cr',
        sublabel: 'Total Assets = ₹125.00 Cr',
      },
      {
        label: 'War-Zone Asset Loss (Coromandel)',
        value: '80.0%',
        sublabel: '₹400.00 Cr / ₹500.00 Cr',
      },
      {
        label: 'Isolated Items (Narmada / Kaveri)',
        value: '₹10L / ₹5L',
        sublabel: 'Power Bill / Laptop Invoice',
      },
    ],
    partnerMemo:
      'Senior Partner: "Issuing a Qualified Opinion when the evidence demands an Adverse Opinion or Disclaimer misleads lenders and investors into thinking the accounts are mostly reliable. Check every asset ratio, profit swing, and debt covenant across exhibits before signing off."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Mini Case File #1 — Narmada Textiles Ltd.: Unrecorded Utility Bill Schedule',
      category: 'Client File: Narmada Textiles Ltd.',
      date: '10 May 2026',
      kind: 'document',
      issuer: 'Audit Senior — Narmada Textiles Engagement Team',
      referenceNo: 'WP-NTL-2026-E1',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents a verified ₹10.00 Lakhs (₹0.10 Cr) unrecorded March 2026 electricity liability on Narmada Textiles Ltd. (OM = ₹6.00 Lakhs / ₹0.06 Cr; Total Assets = ₹18.00 Cr; Draft PBT = ₹1.20 Cr). Exceeds materiality (1.67× OM) but is confined strictly to Power Expense and Accrued Utilities → Qualified Opinion ("Except for").',
      summary:
        'Audit working paper summarizing post-year-end utility bill search and materiality check for Narmada Textiles Ltd.',
      sections: [
        {
          heading: '1. Financial Statement Baseline & Materiality',
          paragraphs: [
            '• Entity: Narmada Textiles Ltd. | Draft Revenue: ₹24.00 Cr | Draft Profit Before Tax (PBT): ₹1.20 Cr (₹120.00 Lakhs) | Total Assets: ₹18.00 Cr | Net Equity: ₹9.40 Cr.',
            '• Overall Materiality (5% of Draft PBT): ₹6.00 Lakhs (₹0.06 Cr) | Performance Materiality: ₹4.50 Lakhs.',
          ],
        },
        {
          heading: '2. Post-Year-End Unrecorded Liability Discovery',
          paragraphs: [
            '• Subsequent payments inspection revealed state electricity utility invoice #MSEB-892 dated 4 April 2026 for March 2026 factory power consumption amounting to ₹10.00 Lakhs (₹0.10 Cr), which management omitted from FY 2025–26 year-end accruals.',
            '• Financial Impact: Recording the liability reduces PBT from ₹120.00 Lakhs to ₹110.00 Lakhs (8.33% PBT impact; 0.56% of Total Assets). All other expenses, inventory, receivables, and bank balances verified cleanly. Management declined to adjust the closed trial balance.',
          ],
        },
      ],
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Mini Case File #2 — Vindhya Pharma Ltd.: Note 12 Fictitious Inventory Ledger',
      category: 'Client File: Vindhya Pharma Ltd.',
      date: '11 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves Vindhya Pharma Ltd.’s entire ₹500.00 Cr inventory balance in Note 12 is physically nonexistent and fabricated in closing stock registers. Derecognizing ₹500.00 Cr reduces Total Assets by 55.56% (₹900 Cr → ₹400 Cr), flips Reported PBT (+₹340.00 Cr) into a -₹160.00 Cr Pre-Tax Net Loss, and wipes out 108.70% of Net Equity (₹460 Cr → -₹40 Cr) → Adverse Opinion.',
      summary:
        'Reconciliation of Vindhya Pharma Ltd.’s reported FY 2025–26 balance sheet and P&L against verified physical stock audit findings.',
      unitNote: 'Amounts in ₹ Crore. Vindhya Pharma Overall Materiality = ₹17.00 Cr (5% of Reported PBT).',
      columns: [
        { key: 'lineItem', label: 'Financial Statement Caption', type: 'text' },
        { key: 'reportedCr', label: 'Reported FS (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'verifiedCr', label: 'Audited Physical (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'varianceCr', label: 'Overstatement (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          lineItem: 'Revenue from Operations',
          reportedCr: 1120.0,
          verifiedCr: 1120.0,
          varianceCr: 0.0,
        },
        {
          lineItem: 'Closing Inventory (Note 12)',
          reportedCr: 500.0,
          verifiedCr: 0.0,
          varianceCr: 500.0,
        },
        {
          lineItem: 'Other Assets (PPE, Cash & Receivables)',
          reportedCr: 400.0,
          verifiedCr: 400.0,
          varianceCr: 0.0,
        },
        {
          lineItem: 'Total Assets',
          reportedCr: 900.0,
          verifiedCr: 400.0,
          varianceCr: 500.0,
        },
        {
          lineItem: 'Profit / (Loss) Before Tax (PBT)',
          reportedCr: 340.0,
          verifiedCr: -160.0,
          varianceCr: 500.0,
        },
        {
          lineItem: 'Shareholders’ Equity (Net Worth)',
          reportedCr: 460.0,
          verifiedCr: -40.0,
          varianceCr: 500.0,
        },
      ],
      footnote:
        'Physical verification across all 4 API depots confirmed zero stock backing Note 12 (₹500.00 Cr); fabricated batch sheets were traced in ERP audit logs. Audit access to warehouses and records was NOT restricted—misstatement is conclusively proven.',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Mini Case File #3 — Kaveri Digital Logistics Pvt. Ltd.: Fixed Asset Register Exception',
      category: 'Client File: Kaveri Digital Logistics Pvt. Ltd.',
      date: '11 May 2026',
      kind: 'document',
      issuer: 'Fixed Asset Audit Lead — Kaveri Digital Logistics Engagement',
      referenceNo: 'WP-KDL-2026-FA9',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents an isolated inability to obtain evidence (client refused purchase invoice for one ₹5.00 Lakhs / ₹0.05 Cr executive laptop) where OM = ₹3.00 Lakhs (₹0.03 Cr) and Total Assets = ₹30.00 Cr. Material (1.67× OM) yet confined to 0.17% of Total Assets → Qualified Opinion ("Except for").',
      summary:
        'Summary of fixed-asset additions vouching and management documentation refusal for Kaveri Digital Logistics Pvt. Ltd.',
      sections: [
        {
          heading: '1. Financial Profile & Scope Exception',
          paragraphs: [
            '• Entity: Kaveri Digital Logistics Pvt. Ltd. | Reported Revenue: ₹16.00 Cr | Reported PBT: ₹0.60 Cr (₹60.00 Lakhs) | Total Assets: ₹30.00 Cr (including Net PPE of ₹24.00 Cr).',
            '• Overall Materiality (5% of Reported PBT): ₹3.00 Lakhs (₹0.03 Cr).',
            '• Vouching Finding: All fleet vehicles, warehouse racking, and server additions totaling ₹23.95 Cr were vouched cleanly to vendor tax invoices and RC books. However, management refused to provide the original purchase invoice or payment receipt for Asset #FA-L09 (an executive workstation laptop capitalized at ₹5.00 Lakhs / ₹0.05 Cr).',
            '• Impact Assessment: Exposure is 1.67× OM and represents 0.17% of Total Assets; no other fixed asset or expense ledger shows missing documentation.',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Mini Case File #4 — Coromandel Heavy Engineering Ltd.: Overseas Plant Loss Memo',
      category: 'Client File: Coromandel Heavy Engineering Ltd.',
      date: '12 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes an inability to obtain sufficient appropriate audit evidence across 80.0% of Coromandel Heavy Engineering Ltd.’s Total Assets (₹400.00 Cr out of ₹500.00 Cr) due to war-zone factory and accounting record destruction → Material AND Pervasive Scope Limitation → Disclaimer of Opinion ("We do not express an opinion").',
      summary:
        'Consolidation asset-verification breakdown following destruction of Coromandel Heavy Engineering Ltd.’s overseas manufacturing complex.',
      unitNote: 'Amounts in ₹ Crore. Reported Draft PBT = ₹65.00 Cr; Overall Materiality = ₹3.25 Cr.',
      columns: [
        { key: 'division', label: 'Reporting Division / Location', type: 'text' },
        { key: 'grossAssetsCr', label: 'Carrying Assets (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'sharePct', label: 'Share of Total Assets (%)', type: 'percent', align: 'right' },
        { key: 'auditStatus', label: 'Evidence Availability Status', type: 'text' },
      ],
      rows: [
        {
          division: 'Domestic Foundry & Corporate Cash (Chennai)',
          grossAssetsCr: 100.0,
          sharePct: 20.0,
          auditStatus: 'Verified via physical inspection & bank confirmations',
        },
        {
          division: 'Overseas Turbine Plant & Warehouse (War-Zone)',
          grossAssetsCr: 400.0,
          sharePct: 80.0,
          auditStatus: 'Plant destroyed; local ERP & paper records lost; 0% evidence obtained',
        },
      ],
      footnote:
        'Total Carrying Assets = ₹500.00 Cr, of which ₹400.00 Cr (80.0%) plus corresponding overseas revenue and cost records cannot be verified by alternative audit procedures.',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Mini Case File #5 — Vindhya Bio-Holdings Ltd.: Intercompany Loan File & CFO Email',
      category: 'Client File: Vindhya Bio-Holdings Ltd.',
      date: '14 May 2026',
      kind: 'email',
      subject: 'Urgent: Server Crash on ₹50 Cr Loan Note — Confirm Qualified Opinion Only',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the SA 705 ¶5(a) Pervasiveness Trap on Vindhya Bio-Holdings Ltd.: one single unverified intercompany loan of ₹50.00 Cr equals 40.0% of ₹125.00 Cr Total Assets (Draft PBT = ₹22.00 Cr; OM = ₹1.10 Cr). Even though confined to a single line item, 40.0% represents a substantial proportion of the financial statements → Disclaimer of Opinion, rejecting CFO Ananya Rao’s Qualified plea.',
      summary:
        'Correspondence and asset summary regarding the unverified ₹50.00 Cr intercompany loan at Vindhya Bio-Holdings Ltd.',
      thread: [
        {
          id: 'em-bh-1',
          from: 'Ananya Rao <ananya.rao@vindhyagroup.in> (Group CFO)',
          to: 'Reporting Partner <partner@varma-co.in>',
          timestamp: '14 May 2026, 11:20 IST',
          body: [
            'Dear Engagement Team,',
            'Following the ransomware/hardware server crash at our Bio-Holdings subsidiary, we cannot recover the loan agreements, board sanctions, or bank remittance trails for the ₹50.00 Cr intercompany loan receivable. Note that Total Assets of Vindhya Bio-Holdings Ltd. stand at ₹125.00 Cr (with the remaining ₹75.00 Cr in marketable securities and cash verified cleanly; Reported PBT = ₹22.00 Cr, OM = ₹1.10 Cr).',
            'Since 60.0% of Total Assets and the entire operating expense ledger are verified, and the missing evidence affects only ONE loan note, you only need to issue a Qualified Opinion (“Except for the ₹50.00 Cr loan”)—correct? Issuing a Disclaimer would freeze our credit lines.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Mini Case File #6 — Satpura Precision Works Ltd.: Fieldwork Unadjusted Error Schedule',
      category: 'Client File: Satpura Precision Works Ltd.',
      date: '13 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Must be cross-checked with EX-07: presents four individual unadjusted misstatements (S-1 Freight ₹0.90 Cr, S-2 Tooling Inventory ₹1.60 Cr, S-3 Doubtful Receivables ₹1.50 Cr, S-4 Capitalized CWIP Repairs ₹1.80 Cr) totaling ₹5.80 Cr across P&L and Balance Sheet captions on Satpura Precision Works Ltd.',
      summary:
        'Schedule of unadjusted audit differences flagged during FY 2025–26 fieldwork for Satpura Precision Works Ltd.',
      unitNote:
        'Amounts in ₹ Crore. Reported Revenue = ₹180.00 Cr | Reported PBT = ₹5.00 Cr | Total Assets = ₹90.00 Cr | OM = ₹0.25 Cr.',
      columns: [
        { key: 'errorId', label: 'Ref', type: 'text' },
        { key: 'account', label: 'Affected Account / Assertion', type: 'text' },
        { key: 'amountCr', label: 'Overstatement / Error (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'assetPct', label: '% of Total Assets', type: 'percent', align: 'right' },
        { key: 'managementStance', label: 'Management Response', type: 'text' },
      ],
      rows: [
        {
          errorId: 'S-1',
          account: 'Freight & Logistics Expense (Understated Accrual)',
          amountCr: 0.9,
          assetPct: 1.0,
          managementStance: 'Isolated vendor timing cutoff; declined adjustment',
        },
        {
          errorId: 'S-2',
          account: 'Obsolete Die-Tooling Inventory (NRV Write-Down Omitted)',
          amountCr: 1.6,
          assetPct: 1.78,
          managementStance: 'Argues single inventory sub-batch (~1.8% of assets)',
        },
        {
          errorId: 'S-3',
          account: 'Insolvent Distributor Receivable (ECL Provision Omitted)',
          amountCr: 1.5,
          assetPct: 1.67,
          managementStance: 'Argues single customer dispute (~1.7% of assets)',
        },
        {
          errorId: 'S-4',
          account: 'Routine Mill Repairs Improperly Capitalized in CWIP',
          amountCr: 1.8,
          assetPct: 2.0,
          managementStance: 'Argues minor PPE classification item (2.0% of assets)',
        },
      ],
      footnote:
        'Management note: "Individually each of S-1 to S-4 represents 1.0%–2.0% of Total Assets (₹90.00 Cr); none individually impairs overall balance sheet structure."',
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Mini Case File #7 — Satpura Precision Works Ltd.: Close Summary & Term-Loan Covenants',
      category: 'Client File: Satpura Precision Works Ltd.',
      date: '14 May 2026',
      kind: 'document',
      issuer: 'Credit Monitoring & Finance — Satpura Precision Works Ltd.',
      referenceNo: 'SPW-FIN-COV-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'When read alongside EX-06, proves that aggregating S-1 to S-4 (₹5.80 Cr = 23.20× OM) wipes out Satpura’s ₹5.00 Cr Reported PBT into a -₹0.80 Cr Net Loss and triggers a mandatory ₹35.00 Cr Term Loan recall covenant breach (minimum PBT ≥ ₹3.50 Cr). Thus, multiple modest items interact to become Pervasive → Adverse Opinion.',
      summary:
        'Treasury summary of senior banking covenants and FY 2025–26 draft earnings metrics for Satpura Precision Works Ltd.',
      sections: [
        {
          heading: '1. FY 2025–26 Draft Earnings & Balance Sheet Position',
          paragraphs: [
            '• Reported Revenue: ₹180.00 Cr | Reported Profit Before Tax (PBT): ₹5.00 Cr | Reported Net Worth: ₹28.00 Cr | Total Assets: ₹90.00 Cr.',
            '• Unadjusted Error Ledger: Total uncorrected items across Operating Expenses, Inventory, Trade Receivables, and CWIP remain unposted per EX-06.',
          ],
        },
        {
          heading: '2. Indus Commercial Bank Senior Term Loan Facility (₹35.00 Cr)',
          paragraphs: [
            '• Principal Outstanding as at 31 March 2026: ₹35.00 Cr (classified entirely as Long-Term Non-Current Borrowings based on covenant compliance).',
            '• Clause 14.2 Financial Maintenance Covenant: Borrower must report Audited Profit Before Tax (PBT) of at least ₹3.50 Cr and positive Net Profit annually. Failure constitutes an Event of Default entitling Indus Commercial Bank to accelerate the entire ₹35.00 Cr facility to immediate Current Payable upon report issuance.',
            '• Liquidity Note: Satpura’s unrestricted cash balance as at 31 March 2026 stands at ₹2.40 Cr.',
          ],
        },
      ],
    },

    {
      id: 'ex-08',
      code: 'EX-08',
      title: 'Mini Case File #8 — Vindhya Pharma Ltd.: Draft Opinion & Basis Wording Clauses',
      category: 'Client File: Vindhya Pharma Ltd.',
      date: '15 May 2026',
      kind: 'document',
      issuer: 'Drafting Desk — Varma & Associates, Chartered Accountants',
      referenceNo: 'DRAFT-SA705-VP-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides the exact candidate Opinion opening phrases (SA 705 ¶17/¶18/¶19) and Basis for Adverse Opinion blocks (SA 705 ¶20–21), including the trap statement ("Management refused to cooperate and denied us access to warehouse records") that improperly mixes a scope limitation into a proven misstatement report.',
      summary:
        'Competing wording clauses proposed during final report assembly for Vindhya Pharma Ltd. (₹500.00 Cr fictitious inventory).',
      sections: [
        {
          heading: '1. Candidate Opinion Opening Phrases',
          paragraphs: [
            '• Phrase A: "In our opinion, except for the possible effects of the matter described in the Basis for Qualified Opinion section..."',
            '• Phrase B: "In our opinion, because of the significance of the matter discussed in the Basis for Adverse Opinion section, the accompanying financial statements do not give a true and fair view..."',
            '• Phrase C: "We do not express an opinion on the accompanying financial statements of the Company. Because of the significance of the matter..."',
          ],
        },
        {
          heading: '2. Candidate Basis for Opinion Elements (Mix Includes Redlined Trap)',
          paragraphs: [
            '• Clause B-1: "As disclosed in Note 12, the Company recorded fictitious inventory of ₹500.00 Cr that does not physically exist and was fabricated in the closing stock register."',
            '• Clause B-2 (Partner Redline Warning — Check SA 705 Consistency): "Management refused to cooperate and denied us access to warehouse records."',
            '• Clause B-3: "Had the fictitious inventory been derecognized, Closing Inventory and Total Assets would decrease by ₹500.00 Cr (to ₹400.00 Cr), and Reported Profit Before Tax of ₹340.00 Cr would reverse to a Pre-Tax Loss of ₹160.00 Cr, erasing Shareholders’ Equity to negative ₹40.00 Cr (SA 705 ¶21)."',
            '• Clause B-4: "We conducted our audit in accordance with the Standards on Auditing (SAs) issued by ICAI... We believe that the audit evidence we have obtained is sufficient and appropriate to provide a basis for our adverse opinion."',
          ],
        },
      ],
    },

    {
      id: 'ex-09',
      code: 'EX-09',
      title: 'Vindhya Pharma Ltd. — Annual ESG & Effluent Zero-Liquid-Discharge Certificate',
      category: 'Regulatory Routine (Distractor)',
      date: '02 May 2026',
      kind: 'document',
      issuer: 'Karnataka State Pollution Control Board Compliance Cell',
      referenceNo: 'KSPCB-ZLD-2026-411',
      isKeyEvidence: false,
      evidenceRationale:
        'Clean statutory Zero-Liquid-Discharge environmental compliance renewal at Vindhya Pharma’s API units; completely unrelated to the ₹500.00 Cr fictitious inventory misstatement.',
      summary:
        'Annual environmental compliance inspection certificate confirming valid effluent-treatment operation across Vindhya Pharma plants.',
      sections: [
        {
          heading: '1. Compliance Status',
          paragraphs: [
            'Annual wastewater telemetry and Zero-Liquid-Discharge (ZLD) inspection completed cleanly on 28 April 2026. Consent-to-Operate renewed through 31 March 2028 with zero penalties or pending notices.',
          ],
        },
      ],
    },

    {
      id: 'ex-10',
      code: 'EX-10',
      title: 'Narmada Textiles Ltd. — Corporate Guest House Lease & Staff Canteen Memo',
      category: 'Administrative Records (Distractor)',
      date: '05 May 2026',
      kind: 'document',
      issuer: 'Facilities Administration — Narmada Textiles Ltd.',
      referenceNo: 'NTL-FAC-2026-08',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine administrative canteen and guest house renewal under ₹0.45 Lakhs/year; trivial and irrelevant to SA 705 opinion modification.',
      summary:
        'Internal administrative memo renewing Coimbatore guest house lease and staff canteen catering rates.',
      sections: [
        {
          heading: '1. Catering & Lease Summary',
          paragraphs: [
            'Monthly guest house rent remains ₹32,000 (annual ₹3.84 Lakhs, accurately expensed and reconciled to bank payments). Staff subsidized tea/snack rate adjusted by ₹4/plate effective 1 April 2026.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-sa705-loan-share',
      stage: 'risk-materiality',
      title: 'Unverified Single-Loan Asset Share (Vindhya Bio-Holdings Ltd.)',
      prompt:
        'Using EX-05, calculate what percentage (%) of Vindhya Bio-Holdings Ltd.’s Total Assets (₹125.00 Cr) is represented by the single unverified ₹50.00 Cr intercompany loan.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 40.00)',
      unitLabel: '% of Total Assets',
      suffix: '%',
      expectedValue: 40.0,
      tolerance: 0.1,
      referenceExhibitIds: ['ex-05'],
      solutionSteps:
        'Unverified Intercompany Loan = ₹50.00 Cr; Total Assets = ₹125.00 Cr (EX-05). Asset Share = (₹50.00 Cr ÷ ₹125.00 Cr) × 100 = 40.00% of Total Assets.',
    },
    {
      id: 'calc-sa705-vindhya-loss',
      stage: 'testing',
      title: 'Pre-Tax Loss Magnitude After ₹500.00 Cr Inventory Derecognition (Vindhya Pharma)',
      prompt:
        'Using EX-02, if Vindhya Pharma Ltd.’s ₹500.00 Cr fictitious closing inventory is derecognized from Reported Profit Before Tax of ₹340.00 Cr, enter the magnitude of the resulting Pre-Tax Net Loss (as a positive figure in ₹ Crore).',
      formatHint: 'Enter positive loss magnitude in ₹ Crore up to 2 decimal places',
      unitLabel: '₹ Crore Pre-Tax Loss',
      prefix: '₹',
      suffix: 'Cr Loss',
      expectedValue: 160.0,
      tolerance: 0.1,
      referenceExhibitIds: ['ex-02', 'ex-08'],
      solutionSteps:
        'Reported PBT = +₹340.00 Cr minus Fictitious Closing Inventory Adjustment = ₹500.00 Cr → Adjusted PBT = -₹160.00 Cr (a Pre-Tax Net Loss of ₹160.00 Cr, also turning Net Worth from +₹460.00 Cr to -₹40.00 Cr).',
    },
    {
      id: 'calc-sa705-satpura-total',
      stage: 'testing',
      title: 'Aggregate Uncorrected Misstatements (Satpura Precision Works Ltd.)',
      prompt:
        'Cross-checking EX-06 and EX-07, calculate the aggregate total (in ₹ Crore) of the four unadjusted misstatements (S-1 through S-4) for Satpura Precision Works Ltd.',
      formatHint: 'Enter aggregate figure in ₹ Crore up to 2 decimal places',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 5.8,
      tolerance: 0.05,
      referenceExhibitIds: ['ex-06', 'ex-07'],
      solutionSteps:
        'Summing EX-06 items: S-1 Freight (₹0.90 Cr) + S-2 Obsolete Tooling (₹1.60 Cr) + S-3 Doubtful Receivables (₹1.50 Cr) + S-4 Capitalized CWIP Repairs (₹1.80 Cr) = ₹5.80 Cr (23.20× OM of ₹0.25 Cr), turning ₹5.00 Cr Reported PBT into a -₹0.80 Cr Net Loss and breaching the ₹3.50 Cr bank loan covenant.',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select each escalated audit file below to inspect verified physical/documentary evidence, then record structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-ntl-power',
        referenceCode: 'FILE-01',
        area: 'Narmada Textiles',
        description: 'Unrecorded March 2026 Electricity Bill (#MSEB-892)',
        recordedAmountLabel: '₹10.00 Lakhs (OM ₹6.00L)',
        linkedExhibitId: 'ex-01',
        hasException: true,
        vouchingResult:
          'Verified post-year-end invoice #MSEB-892 dated 4 April 2026 for March power usage (₹10.00 Lakhs = 1.67× OM, 0.56% of ₹18.00 Cr Total Assets). Isolated strictly to Accrued Utilities & Power Expense; management refused adjustment.',
      },
      {
        id: 'smp-vp-inv500',
        referenceCode: 'FILE-02',
        area: 'Vindhya Pharma',
        description: 'Note 12 Physical Inventory Count & ERP Stock Log Audit',
        recordedAmountLabel: '₹500.00 Cr (100% Fictitious)',
        linkedExhibitId: 'ex-02',
        hasException: true,
        vouchingResult:
          'Full physical inspection across all 4 API depots confirmed ₹0.00 real stock backing Note 12 (₹500.00 Cr fabricated). Auditors had full warehouse access; adjustment turns ₹340.00 Cr PBT into -₹160.00 Cr loss and wipes out Net Equity (+₹460 Cr → -₹40 Cr).',
      },
      {
        id: 'smp-kdl-laptop',
        referenceCode: 'FILE-03',
        area: 'Kaveri Digital Logistics',
        description: 'Asset #FA-L09 Executive Workstation Purchase Documentation',
        recordedAmountLabel: '₹5.00 Lakhs (OM ₹3.00L)',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'Remaining ₹23.95 Cr of ₹24.00 Cr PPE vouched cleanly; client refused purchase invoice for single ₹5.00 Lakhs laptop (1.67× OM, 0.17% of ₹30.00 Cr Total Assets). Isolated scope limitation.',
      },
      {
        id: 'smp-vbh-loan50',
        referenceCode: 'FILE-05',
        area: 'Vindhya Bio-Holdings',
        description: 'Server-Crash Unverified Intercompany Loan Receivable & Asset Base',
        recordedAmountLabel: '₹50.00 Cr / ₹125.00 Cr Assets',
        linkedExhibitId: 'ex-05',
        hasException: true,
        vouchingResult:
          'Ransomware crash destroyed 100% of supporting loan contracts, board sanctions, and remittance trails for ₹50.00 Cr intercompany loan (40.00% of ₹125.00 Cr Total Assets; 45.45× OM of ₹1.10 Cr). Alternative procedures failed.',
      },
      {
        id: 'smp-spw-agg',
        referenceCode: 'FILE-06/07',
        area: 'Satpura Precision Works',
        description: 'Aggregate Misstatements S-1 to S-4 vs Term Loan Covenant Check',
        recordedAmountLabel: '₹5.80 Cr Total vs ₹5.00 Cr PBT',
        linkedExhibitId: 'ex-07',
        hasException: true,
        vouchingResult:
          'Cross-checked EX-06 + EX-07: S-1 (₹0.90 Cr) + S-2 (₹1.60 Cr) + S-3 (₹1.50 Cr) + S-4 (₹1.80 Cr) = ₹5.80 Cr total overstatement across 4 captions. Posting adjustments flips ₹5.00 Cr PBT to -₹0.80 Cr Net Loss and breaches Clause 14.2 bank covenant (min PBT ₹3.50 Cr), accelerating ₹35.00 Cr term loan.',
      },
    ],
    findingSlots: [
      {
        id: 'find-2x2-matrix',
        title: 'Finding 1 — SA 705 2×2 Triage Classification (Files 1–4)',
        prompt:
          'Document the Nature (Misstatement vs Scope Limitation) and Pervasiveness assessment across Narmada Textiles (₹10L), Vindhya Pharma (₹500 Cr), Kaveri Digital (₹5L), and Coromandel Heavy (80% war-zone loss).',
        conditionPlaceholder: 'State the proven error or missing evidence in each of the 4 files...',
        criteriaPlaceholder: 'Cite SA 705 ¶7–9 Nature × Pervasiveness rules...',
        effectPlaceholder: 'Assign exact opinion: Qualified, Adverse, or Disclaimer...',
        modelCondition:
          'Narmada Textiles (₹10L power bill) and Vindhya Pharma (₹500 Cr fictitious inventory) are proven material misstatements, whereas Kaveri Digital (₹5L missing laptop invoice) and Coromandel Heavy (80% / ₹400 Cr war-zone asset loss) are inabilities to obtain sufficient appropriate audit evidence.',
        modelCriteria:
          'Under SA 705 ¶7–9, material non-pervasive issues receive a Qualified Opinion ("Except for..."), pervasive misstatements require an Adverse Opinion ("Because of the significance..."), and pervasive scope limitations require a Disclaimer of Opinion ("We do not express an opinion...").',
        modelEffect:
          'Narmada Textiles → Qualified (Misstatement); Kaveri Digital → Qualified (Scope Limitation); Vindhya Pharma → Adverse; Coromandel Heavy → Disclaimer.',
      },
      {
        id: 'find-basis-wording',
        title: 'Finding 2 — Vindhya Pharma Adverse Phrase & Basis Scope Trap (EX-08)',
        prompt:
          'Record the exact SA 705 ¶18 opening wording and explain why Clause B-2 ("Management refused to cooperate") must be excluded from Vindhya Pharma’s Basis for Adverse Opinion.',
        conditionPlaceholder: 'Contrast proven physical stock fabrication (EX-02) against Clause B-2...',
        criteriaPlaceholder: 'Cite SA 705 ¶18 and SA 705 ¶20–21...',
        effectPlaceholder: 'State the exact Basis quantification and wording required...',
        modelCondition:
          'Vindhya Pharma’s ₹500.00 Cr inventory fabrication was conclusively verified by physical inspection with unrestricted access; Clause B-2 in EX-08 erroneously inserts scope-limitation wording ("Management refused to cooperate").',
        modelCriteria:
          'SA 705 ¶18 requires "because of the significance of the matter..." for an Adverse Opinion, and SA 705 ¶21 requires describing and quantifying the known misstatement rather than asserting inability to obtain evidence.',
        modelEffect:
          'Lock Phrase B, quantify the ₹500.00 Cr asset overstatement and reversal of +₹340.00 Cr PBT into a -₹160.00 Cr loss (-₹40.00 Cr Equity), retain SA compliance wording (Clause B-4), and discard Clause B-2.',
      },
      {
        id: 'find-satpura-cross',
        title: 'Finding 3 — Cross-Exhibit Pervasiveness on Satpura Precision Works (EX-06 + EX-07)',
        prompt:
          'Document how the four individually modest misstatements in EX-06 interact with the bank loan covenant terms in EX-07 to alter the SA 705 opinion.',
        conditionPlaceholder: 'Sum S-1 to S-4 (₹5.80 Cr) and compare against ₹5.00 Cr PBT and Clause 14.2...',
        criteriaPlaceholder: 'Cite SA 705 ¶5(a) (substantial proportion / fundamental understanding) & ¶8...',
        effectPlaceholder: 'Specify why Qualified is insufficient and Adverse is mandatory...',
        modelCondition:
          'Although S-1 through S-4 individually represent only 1.0%–2.0% of Satpura’s ₹90.00 Cr Total Assets, together they aggregate ₹5.80 Cr (23.20× OM), reversing ₹5.00 Cr Reported PBT into a -₹0.80 Cr Net Loss and breaching Clause 14.2 of the ₹35.00 Cr Indus Commercial Bank Term Loan (min PBT ₹3.50 Cr).',
        modelCriteria:
          'Under SA 705 ¶5(a), effects are pervasive when they affect multiple elements, represent a substantial proportion, or are fundamental to users’ understanding (profit-to-loss swing and immediate ₹35.00 Cr debt acceleration against ₹2.40 Cr cash).',
        modelEffect:
          'Aggregate effects are Material AND Pervasive, requiring an Adverse Opinion rather than a Qualified Opinion.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-2x2-matrix',
      stage: 'risk-materiality',
      title: 'SA 705 2×2 Matrix Triage — Nature × Pervasiveness Mapping',
      context:
        'Exhibits EX-01 through EX-04 present four classic statutory close files: (1) Narmada ₹10.00L unrecorded electricity liability, (2) Vindhya Pharma ₹500.00 Cr fictitious inventory, (3) Kaveri Digital ₹5.00L missing laptop invoice, and (4) Coromandel 80.0% war-zone asset loss.',
      prompt:
        'Which exact mapping assigns every one of the four files into its compliant SA 705 ¶7–9 Nature × Pervasiveness quadrant?',
      options: [
        {
          id: 'opt-a',
          text: 'Narmada → Qualified (Misstatement); Vindhya Pharma → Adverse (Misstatement); Kaveri Digital → Qualified (Scope Limitation); Coromandel → Disclaimer (Scope Limitation).',
        },
        {
          id: 'opt-b',
          text: 'Narmada → Qualified (Scope Limitation); Vindhya Pharma → Disclaimer (Scope Limitation); Kaveri Digital → Qualified (Misstatement); Coromandel → Adverse (Misstatement).',
        },
        {
          id: 'opt-c',
          text: 'Narmada → Unmodified (Immaterial); Vindhya Pharma → Qualified (Misstatement); Kaveri Digital → Unmodified (Minor); Coromandel → Disclaimer (Scope Limitation).',
        },
        {
          id: 'opt-d',
          text: 'Narmada → Qualified (Misstatement); Vindhya Pharma → Qualified (Misstatement); Kaveri Digital → Qualified (Scope Limitation); Coromandel → Adverse (Misstatement).',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      standardReference: 'SA 705 ¶7–9 [Types of Modified Opinions]',
      debriefExplanation:
        'Both Narmada (₹10.00L = 1.67× OM) and Kaveri Digital (₹5.00L = 1.67× OM) are material but isolated (Not Pervasive), differing only by Nature: known unrecorded expense (Misstatement → Qualified) vs refused invoice (Scope Limitation → Qualified). Vindhya Pharma’s ₹500.00 Cr fabricated stock reverses profit to loss and wipes out equity (Pervasive Misstatement → Adverse), while Coromandel’s 80.0% unverified war-zone assets represent a Pervasive Scope Limitation → Disclaimer.',
    },

    {
      id: 'dec-wording-builder',
      stage: 'testing',
      title: 'SA 705 ¶18 & ¶20–21 Wording & Basis Trap (Vindhya Pharma Ltd.)',
      context:
        'In EX-08, the drafting desk presents competing Opinion opening phrases and Basis clauses for Vindhya Pharma Ltd.’s ₹500.00 Cr fictitious inventory misstatement.',
      prompt:
        'Which exact Opinion introductory wording and Basis composition complies with SA 705 ¶18 and ¶20–21?',
      options: [
        {
          id: 'opt-a',
          text: 'Use “In our opinion, because of the significance of the matter...”, include Note 12 reference, ₹500.00 Cr (-₹160.00 Cr PBT) quantification & SA compliance; reject Clause B-2 (“Management refused to cooperate”).',
        },
        {
          id: 'opt-b',
          text: 'Use “In our opinion, because of the significance of the matter...” AND retain Clause B-2 (“Management refused to cooperate”) to explain why fictitious inventory escaped adjustment.',
        },
        {
          id: 'opt-c',
          text: 'Use “We do not express an opinion...” alongside ₹500.00 Cr quantification because fabricated inventory renders the closing balance sheet unverifiable.',
        },
        {
          id: 'opt-d',
          text: 'Use “In our opinion, except for the ₹500.00 Cr Note 12 adjustment...” and omit quantitative profit-to-loss numbers to keep the Basis paragraph concise.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-02', 'ex-08'],
      standardReference: 'SA 705 ¶18, ¶20–21 [Form and Content of Modified Reports]',
      debriefExplanation:
        'SA 705 ¶18 mandates “because of the significance of the matter discussed in the Basis for Adverse Opinion section, the accompanying financial statements do not give a true and fair view.” Under SA 705 ¶21, the Basis must describe and quantify the financial effects (₹500.00 Cr inventory/asset overstatement reversing +₹340.00 Cr PBT into -₹160.00 Cr loss). Clause B-2 (“Management refused to cooperate”) describes a scope limitation and is factually false when physical inspection already proved the misstatement.',
    },

    {
      id: 'dec-satpura-aggregate',
      stage: 'testing',
      title: 'Cross-Exhibit Evaluation — Satpura Precision Works Ltd. (EX-06 + EX-07)',
      context:
        'EX-06 shows four uncorrected items (S-1 ₹0.90 Cr, S-2 ₹1.60 Cr, S-3 ₹1.50 Cr, S-4 ₹1.80 Cr) each equal to only 1%–2% of Satpura’s ₹90.00 Cr Total Assets. EX-07 documents Satpura’s ₹5.00 Cr Reported PBT and Clause 14.2 covenant requiring Audited PBT ≥ ₹3.50 Cr on a ₹35.00 Cr Term Loan.',
      prompt:
        'After cross-checking EX-06 and EX-07, what audit opinion is required for Satpura Precision Works Ltd. under SA 705 ¶5(a) & ¶8?',
      options: [
        {
          id: 'opt-a',
          text: 'Adverse Opinion: the ₹5.80 Cr aggregate across four captions flips +₹5.00 Cr PBT to a -₹0.80 Cr loss and triggers immediate ₹35.00 Cr loan acceleration, making the combined impact pervasive.',
        },
        {
          id: 'opt-b',
          text: 'Qualified Opinion: each individual error is below 2.5% of Total Assets and ₹35.00 Cr debt reclassification is merely a footnote issue.',
        },
        {
          id: 'opt-c',
          text: 'Unmodified Opinion with an Emphasis of Matter paragraph flagging Clause 14.2 bank covenant risk while keeping S-1 through S-4 unadjusted.',
        },
        {
          id: 'opt-d',
          text: 'Disclaimer of Opinion: summing four distinct accounting estimates creates excessive uncertainty across Expenses, Inventory, Debtors, and CWIP.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-06', 'ex-07'],
      standardReference: 'SA 705 ¶5(a), ¶8 & SA 450 [Aggregate Misstatements]',
      debriefExplanation:
        'While individually S-1 to S-4 appear small relative to ₹90.00 Cr assets, SA 450 requires evaluating uncorrected misstatements in aggregate. Together, ₹5.80 Cr (23.20× OM) infects multiple captions, reverses Reported Profit (+₹5.00 Cr) into a Net Loss (-₹0.80 Cr), and breaches Clause 14.2 of the ₹35.00 Cr Term Loan—accelerating ₹35.00 Cr into immediate Current Liabilities against only ₹2.40 Cr cash. Under SA 705 ¶5(a), this is fundamental to users’ understanding → Pervasive → Adverse Opinion.',
    },

    {
      id: 'dec-confrontation-loan50',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO Ananya Rao’s Single-Line Pervasiveness Argument',
      context:
        'In EX-05, Group CFO Ananya Rao pushes back on Vindhya Bio-Holdings Ltd.’s ₹50.00 Cr unverified intercompany loan lost in a server crash.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Group Chief Financial Officer',
          statement:
            '“Be reasonable—₹75.00 Cr out of ₹125.00 Cr (60.0% of Total Assets) and every rupee of our operating P&L verified cleanly. This ransomware crash only erased documents for ONE single intercompany loan note of ₹50.00 Cr. A Qualified (‘Except for’) opinion isolates that one note cleanly without triggering a bank credit freeze via a Disclaimer.”',
        },
      ],
      prompt:
        'How must the Reporting Partner-Designate respond to CFO Ananya Rao’s argument under SA 705 ¶5(a) & ¶9?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse Qualified and issue a Disclaimer of Opinion: under SA 705 ¶5(a), even a single confined item representing a substantial proportion (40.0%) of Total Assets is pervasive.',
        },
        {
          id: 'opt-b',
          text: 'Accept a Qualified Opinion (“Except for the ₹50.00 Cr loan”) because pervasiveness under SA 705 ¶5(a) requires inability to verify at least two separate financial statement lines.',
        },
        {
          id: 'opt-c',
          text: 'Issue an Adverse Opinion on Vindhya Bio-Holdings Ltd. because losing server evidence on 40.0% of Total Assets proves the loan is fictitious.',
        },
        {
          id: 'opt-d',
          text: 'Issue an Unmodified Opinion with a SA 706 Emphasis of Matter paragraph explaining the server crash so lenders are warned without altering the opinion.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-05'],
      standardReference: 'SA 705 ¶5(a) & ¶9 [Substantial Proportion Criterion]',
      debriefExplanation:
        'SA 705 ¶5(a) explicitly defines three independent prongs of pervasiveness: (i) not confined to specific elements; (ii) EVEN IF CONFINED to a specific element, represents or could represent a SUBSTANTIAL PROPORTION of the financial statements; or (iii) disclosures fundamental to users’ understanding. One single loan equaling 40.0% of Total Assets (₹50.00 Cr / ₹125.00 Cr) clearly triggers prong (ii) → Disclaimer of Opinion (and never Adverse, because missing server records are a scope limitation, not a proven misstatement).',
    },

    {
      id: 'dec-confrontation-partner',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Managing Partner’s Compromise on Basis & Covenant Wording',
      context:
        'Just prior to report sign-off, an Audit Committee liaison relays a commercial compromise proposal asking to soften language across Vindhya Pharma and Satpura Precision Works.',
      dialogue: [
        {
          speaker: 'Audit Committee Liaison & Engagement Partner',
          role: 'Closing Review Call',
          statement:
            '“Two final asks from legal & management: First, on Vindhya Pharma’s Adverse Basis section, can we retain ‘Management refused warehouse record access’ alongside the ₹500.00 Cr note so the wording reads softer than ‘fabricated’? Second, on Satpura Precision Works, since S-1 to S-4 are each only 1%–2% of assets, why not let Satpura off with a Qualified Opinion to avoid triggering the ₹35.00 Cr bank call?”',
        },
      ],
      prompt:
        'Which response enforces SA 705 statutory discipline on both requests prior to report issuance?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject both compromises: keep proven ₹500.00 Cr misstatement wording pure (no scope-limitation excuse) on Vindhya Pharma, and enforce Adverse on Satpura due to profit reversal & covenant breach.',
        },
        {
          id: 'opt-b',
          text: 'Accept adding “denied warehouse access” on Vindhya Pharma as additional context while insisting on an Adverse Opinion for Satpura Precision Works.',
        },
        {
          id: 'opt-c',
          text: 'Maintain pure Adverse wording on Vindhya Pharma, but downgrade Satpura to Qualified since bank debt acceleration occurs only after the report is dated.',
        },
        {
          id: 'opt-d',
          text: 'Replace Vindhya Pharma’s Adverse Opinion with a Disclaimer of Opinion if warehouse access wording is left in the Basis paragraph.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-02', 'ex-06', 'ex-07', 'ex-08'],
      standardReference: 'SA 705 ¶5(a), ¶8, ¶20–21 & ¶28',
      debriefExplanation:
        'Compromising on either point violates SA 705: (1) Under SA 705 ¶20–21, an auditor who has conclusive evidence of fabrication cannot insert false scope-limitation language ("denied access") that blurs responsibility; and (2) under SA 705 ¶5(a) & ¶8, Satpura’s ₹5.80 Cr aggregate error transforms profit into loss and breaches the ₹35.00 Cr debt covenant—protecting a borrower from valid lender covenants is never grounds to downgrade an Adverse Opinion. Communicate all planned modifications cleanly to TCWG (SA 705 ¶28).',
    },
  ],

  writtenQuestions: [
    {
      id: 'written-three-opinions',
      title: 'Draft Opinion & Basis Paragraphs for Three Modified Audit Files',
      prompt:
        'Draft formal Opinion and Basis for Modification sections (strictly aligned with SA 705 ¶17–21) for THREE client files: (1) Vindhya Pharma Ltd. — Adverse Opinion (₹500.00 Cr fictitious inventory reversing +₹340.00 Cr PBT to -₹160.00 Cr loss; exclude scope-limitation traps); (2) Vindhya Bio-Holdings Ltd. — Disclaimer of Opinion (single ₹50.00 Cr intercompany loan = 40.0% of ₹125.00 Cr Total Assets lost in server crash); and (3) Narmada Textiles Ltd. — Qualified Opinion (unrecorded ₹10.00 Lakhs electricity liability vs ₹6.00 Lakhs OM). Conclude with a brief technical note explaining why Satpura Precision Works Ltd. (₹5.80 Cr aggregate errors) also demands an Adverse Opinion.',
      guidanceNote:
        'Use exact SA 705 statutory opening phrases for each opinion type, include quantitative balance sheet and profit effects in each Basis section, and ensure proven misstatements never use scope-limitation wording.',
      recommendedWords: '400–600 words',
      minWordCount: 280,
      modelAnswer: [
        'FILE 1 — VINDHYA PHARMA LTD. (ADVERSE OPINION · SA 705 ¶18 & ¶21)',
        'Adverse Opinion: In our opinion, because of the significance of the matter discussed in the Basis for Adverse Opinion section of our report, the accompanying financial statements do not give a true and fair view in conformity with the accounting principles generally accepted in India (Ind AS) of the state of affairs of Vindhya Pharma Ltd. as at 31 March 2026, and of its loss and cash flows for the year then ended.',
        'Basis for Adverse Opinion: As disclosed in Note 12 to the financial statements, the Company has recorded closing inventory of ₹500.00 Cr that does not physically exist and was fabricated in the closing stock registers. Had this fictitious inventory been derecognized, Closing Inventory and Total Assets would decrease by ₹500.00 Cr (from ₹900.00 Cr to ₹400.00 Cr), Reported Profit Before Tax of ₹340.00 Cr would reverse to a Pre-Tax Net Loss of ₹160.00 Cr, and Shareholders’ Equity would reduce from ₹460.00 Cr to negative ₹40.00 Cr (SA 705 ¶21). We conducted our audit in accordance with the Standards on Auditing (SAs) issued by ICAI, and we believe that the audit evidence we have obtained is sufficient and appropriate to provide a basis for our adverse opinion.',
        'FILE 2 — VINDHYA BIO-HOLDINGS LTD. (DISCLAIMER OF OPINION · SA 705 ¶19 & ¶23)',
        'Disclaimer of Opinion: We do not express an opinion on the accompanying financial statements of Vindhya Bio-Holdings Ltd. Because of the significance of the matter described in the Basis for Disclaimer of Opinion section of our report, we have not been able to obtain sufficient appropriate audit evidence to provide a basis for an audit opinion on these financial statements.',
        'Basis for Disclaimer of Opinion: Due to a server crash at the Company’s subsidiary, underlying loan agreements, board approvals, and bank remittance records supporting an intercompany loan receivable of ₹50.00 Cr (representing 40.00% of Total Assets of ₹125.00 Cr, and 45.45× Overall Materiality of ₹1.10 Cr) were destroyed, and we were unable to verify recoverability or existence through alternative audit procedures. Under SA 705 ¶5(a), even though confined to a single financial statement element, this unverified balance represents a substantial proportion of the financial statements.',
        'FILE 3 — NARMADA TEXTILES LTD. (QUALIFIED OPINION · SA 705 ¶17 & ¶20)',
        'Qualified Opinion: In our opinion, except for the effects of the matter described in the Basis for Qualified Opinion section of our report, the accompanying financial statements give a true and fair view of the state of affairs of Narmada Textiles Ltd. as at 31 March 2026 and its profit for the year then ended.',
        'Basis for Qualified Opinion: The Company omitted accrued electricity expenses of ₹10.00 Lakhs (invoice #MSEB-892 for March 2026 power consumption, exceeding Overall Materiality of ₹6.00 Lakhs). Had management recorded this liability, Accrued Expenses would increase by ₹10.00 Lakhs and Profit Before Tax would decrease from ₹120.00 Lakhs to ₹110.00 Lakhs. Because the misstatement is confined solely to utility accruals and expenses (0.56% of ₹18.00 Cr Total Assets), the effects are material but not pervasive.',
        'TECHNICAL NOTE — SATPURA PRECISION WORKS LTD. (CROSS-EXHIBIT PERVASIVENESS)',
        'On Satpura Precision Works Ltd., aggregating S-1 through S-4 (₹5.80 Cr) eliminates Reported PBT of ₹5.00 Cr into a -₹0.80 Cr Net Loss and breaches Clause 14.2 (min PBT ₹3.50 Cr), accelerating the ₹35.00 Cr bank term loan; thus an Adverse Opinion (not Qualified) is mandatory.',
      ],
      keyTerms: [
        { term: 'because of the significance of the matter', aliases: ['Adverse Opinion'], rubricPointId: 'rub-vp-opinion', minOccurrences: 1 },
        { term: '500.00', aliases: ['₹500 Cr', '₹500.00 Cr', '160.00', '-₹160'], rubricPointId: 'rub-vp-basis', minOccurrences: 1 },
        { term: 'We do not express an opinion', aliases: ['Disclaimer of Opinion'], rubricPointId: 'rub-vbh-opinion', minOccurrences: 1 },
        { term: '40.0%', aliases: ['40%', '50.00 Cr', 'substantial proportion'], rubricPointId: 'rub-vbh-basis', minOccurrences: 1 },
        { term: 'except for the effects', aliases: ['except for', 'Qualified Opinion'], rubricPointId: 'rub-ntl-qual', minOccurrences: 1 },
        { term: '10.00 Lakhs', aliases: ['₹10 Lakhs', '₹10L'], rubricPointId: 'rub-ntl-qual', minOccurrences: 1 },
        { term: 'Satpura', aliases: ['5.80', 'covenant', '35.00'], rubricPointId: 'rub-satpura-note', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['SA 705 ¶5(a)', 'SA 705 ¶18', 'SA 705 ¶21'], rubricPointId: 'rub-vbh-basis', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-vp-opinion',
          criterion: 'File 1 (Vindhya Pharma) — SA 705 ¶18 Adverse Opinion Phrase',
          detail:
            'Uses exact “because of the significance of the matter... do not give a true and fair view” phrasing (never “except for” or “do not express”).',
          maxPoints: 5,
        },
        {
          id: 'rub-vp-basis',
          criterion: 'File 1 (Vindhya Pharma) — SA 705 ¶21 Basis & Trap Exclusion',
          detail:
            'Quantifies ₹500.00 Cr stock overstatement (-₹160.00 Cr PBT / -₹40.00 Cr Equity), cites Note 12 & SA compliance, and omits scope-limitation phrasing.',
          maxPoints: 5,
        },
        {
          id: 'rub-vbh-opinion',
          criterion: 'File 2 (Vindhya Bio-Holdings) — SA 705 ¶19 Disclaimer Phrase',
          detail:
            'Uses exact “We do not express an opinion...” and states inability to obtain sufficient appropriate audit evidence.',
          maxPoints: 5,
        },
        {
          id: 'rub-vbh-basis',
          criterion: 'File 2 (Vindhya Bio-Holdings) — SA 705 ¶5(a) Substantial Proportion Basis',
          detail:
            'Quantifies the ₹50.00 Cr unverified loan as 40.00% of ₹125.00 Cr Total Assets due to server crash, proving pervasiveness despite single-line nature.',
          maxPoints: 5,
        },
        {
          id: 'rub-ntl-qual',
          criterion: 'File 3 (Narmada Textiles) — SA 705 ¶17 & ¶20 Qualified Opinion & Basis',
          detail:
            'Uses “except for the effects of the matter...” and quantifies the ₹10.00 Lakhs unrecorded electricity bill reducing PBT from ₹120.00L to ₹110.00L.',
          maxPoints: 5,
        },
        {
          id: 'rub-satpura-note',
          criterion: 'Satpura Precision Works Cross-Exhibit Pervasiveness Note',
          detail:
            'Explains why ₹5.80 Cr aggregate errors flip ₹5.00 Cr PBT into a -₹0.80 Cr loss and breach the ₹35.00 Cr loan covenant, requiring Adverse.',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'issue-2x2-triage',
      title: 'SA 705 2×2 Nature × Pervasiveness Triage (Files 1–4)',
      summary:
        'Mapped Narmada ₹10.00L power bill → Qualified (Misstatement), Vindhya Pharma ₹500.00 Cr fictitious stock → Adverse (Misstatement), Kaveri Digital ₹5.00L missing laptop invoice → Qualified (Scope Limitation), and Coromandel 80.0% war-zone asset loss → Disclaimer (Scope Limitation).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      standardReference: 'SA 705 ¶7–9',
      detectionDecisionIds: ['dec-2x2-matrix'],
      detectionSampleIds: ['smp-ntl-power', 'smp-kdl-laptop'],
    },
    {
      id: 'issue-single-loan-50cr',
      title: 'SA 705 ¶5(a) Single-Line Pervasiveness Trap (₹50.00 Cr = 40.0% Assets)',
      summary:
        'Proved that a single unverified ₹50.00 Cr intercompany loan representing 40.00% of Vindhya Bio-Holdings Ltd.’s ₹125.00 Cr Total Assets triggers SA 705 ¶5(a) “substantial proportion” pervasiveness, demanding a Disclaimer of Opinion rather than Qualified.',
      provingExhibitIds: ['ex-05'],
      standardReference: 'SA 705 ¶5(a) & ¶9',
      detectionDecisionIds: ['dec-confrontation-loan50'],
      detectionCalculationIds: ['calc-sa705-loan-share'],
      detectionSampleIds: ['smp-vbh-loan50'],
    },
    {
      id: 'issue-adverse-wording',
      title: 'SA 705 ¶18 & ¶20–21 Adverse Wording & Scope-Limitation Trap',
      summary:
        'Locked “because of the significance of the matter...”, quantified the ₹500.00 Cr fictitious inventory impact (-₹160.00 Cr PBT / -₹40.00 Cr Equity), and rejected the false scope-limitation clause (“Management refused to cooperate”).',
      provingExhibitIds: ['ex-02', 'ex-08'],
      standardReference: 'SA 705 ¶18 & ¶20–21',
      detectionDecisionIds: ['dec-wording-builder', 'dec-confrontation-partner'],
      detectionCalculationIds: ['calc-sa705-vindhya-loss'],
      detectionSampleIds: ['smp-vp-inv500'],
    },
    {
      id: 'issue-satpura-twist',
      title: 'Cross-Exhibit Pervasiveness Twist — Satpura Precision Works (EX-06 + EX-07)',
      summary:
        'Aggregating four seemingly small errors (S-1 to S-4 = ₹5.80 Cr) across EX-06 and cross-checking EX-07 proved a reversal from +₹5.00 Cr PBT to a -₹0.80 Cr Net Loss and a Clause 14.2 breach accelerating a ₹35.00 Cr Term Loan → Adverse Opinion.',
      provingExhibitIds: ['ex-06', 'ex-07'],
      standardReference: 'SA 705 ¶5(a), ¶8 & SA 450',
      detectionDecisionIds: ['dec-satpura-aggregate', 'dec-confrontation-partner'],
      detectionCalculationIds: ['calc-sa705-satpura-total'],
      detectionRequiredExhibitIds: ['ex-06', 'ex-07'],
      detectionSampleIds: ['smp-spw-agg'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-sa705-1',
      question:
        'Under SA 705 ¶5(a), explain the three independent criteria for "pervasiveness" and why an isolated item on a single balance sheet line can still compel an Adverse or Disclaimer of Opinion.',
      standardReference: 'SA 705 ¶5(a)',
      suggestedAnswer:
        'Pervasiveness describes effects that, in the auditor’s judgment: (i) are not confined to specific elements, accounts, or items of the financial statements; (ii) if so confined, represent or could represent a substantial proportion of the financial statements (such as Vindhya Bio-Holdings’ ₹50.00 Cr loan equaling 40.0% of Total Assets); or (iii) in relation to disclosures, are fundamental to users’ understanding of the financial statements (such as Satpura’s ₹5.80 Cr aggregate errors triggering a profit-to-loss swing and ₹35.00 Cr debt covenant default).',
    },
    {
      id: 'fq-sa705-2',
      question:
        'Why is mixing scope-limitation phrasing ("management denied us access") into a Basis for Adverse Opinion section defective under SA 705 ¶20–21 and SA 705 ¶17–19?',
      standardReference: 'SA 705 ¶17–21',
      suggestedAnswer:
        'Qualified (“except for the effects” vs “except for the possible effects”), Adverse (“because of the significance... do not give a true and fair view”), and Disclaimer (“We do not express an opinion”) strictly separate proven misstatements from inability to obtain evidence. Where physical counts already proved fictitious stock (₹500.00 Cr), citing denial of access misleads users by implying uncertainty rather than quantified misstatement (SA 705 ¶21).',
    },
    {
      id: 'fq-sa705-3',
      question:
        'Under SA 705 ¶22–25 and ¶28, how does expressing an Adverse Opinion or Disclaimer of Opinion affect (a) the Auditor’s Responsibilities section, (b) the Key Audit Matters section (SA 701), and (c) TCWG communication?',
      standardReference: 'SA 705 ¶22–25, ¶28 & ¶29',
      suggestedAnswer:
        'For a Disclaimer of Opinion (SA 705 ¶24–25 & ¶29), the Auditor’s Responsibilities section is severely curtailed (stating only that the audit was conducted under SAs, independence was maintained, and sufficient evidence was not obtained), AND the Key Audit Matters (SA 701) and Other Information (SA 720) sections are omitted unless required by law/regulation. Under SA 705 ¶28, the auditor must communicate the circumstances and exact proposed wording of every expected modification with Those Charged With Governance prior to report issuance.',
    },
  ],
};
