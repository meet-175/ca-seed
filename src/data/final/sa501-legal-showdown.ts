import type { FinalCaseDefinition } from './types';

export const SA501_LEGAL_SHOWDOWN_CASE: FinalCaseDefinition = {
  id: 'sa501-legal-showdown',
  clientId: 'ca-final-sa501',
  caseCode: 'FIN-SA501-LEG',
  title: 'SA 501 — The Legal Showdown',
  subtitle: 'Litigation Inquiry, Attorney-Client Privilege Refusal & Segment Allocation Audit',
  auditType: 'SA 501 — Audit Evidence: Specific Considerations for Selected Items',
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
    clientName: 'Vindhya Pharma Ltd.',
    entityProfile: 'Listed Oncology & Specialty Formulations Manufacturer · Hyderabad · ₹800.00 Cr Revenue',
    roleTitle: 'Engagement Manager (Statutory Audit)',
    reportingPeriod: 'FY 2025–26 (Year Ended 31 March 2026)',
    applicableStandards: [
      'SA 501 (Specific Considerations — ¶4, ¶9, ¶10, ¶11, ¶14)',
      'Ind AS 37 (Provisions, Contingent Liabilities and Contingent Assets)',
      'Ind AS 108 (Operating Segments)',
      'SA 705 (Revised) (Modifications to the Opinion)',
      'SA 706 (Emphasis of Matter Paragraphs)',
      'SA 260 (Communication with TCWG)',
    ],
    background: [
      'Vindhya Pharma Ltd. operates three business segments from Hyderabad Genome Valley—Oncology Formulations (ONC), Chronic & Generics (GEN), and Specialty API & Synthesis (API)—reporting FY 2025–26 Consolidated Revenue of ₹800.00 Cr and Draft Profit Before Tax (PBT) of ₹100.00 Cr. Overall Materiality is fixed at 5% of Draft PBT (₹5.00 Cr), with Performance Materiality at 75% (₹3.75 Cr).',
      'Your inventory observation team already verified physical stock across all warehouses (₹95.00 Cr) under SA 501 ¶4 with zero discrepancies. However, two high-risk SA 501 workstreams remain open: (1) Litigation & Claims (a ₹100.00 Cr defective-drug class-action lawsuit involving OncoVax Batch #OV-409 plus legal fee ledgers), and (2) Segment Information ahead of a planned minority stake sale in the Oncology division.',
      'Management has invoked attorney-client privilege blocking Deshmukh & Associates from responding to your litigation inquiry, forwarded an informal draft inquiry email omitting key SA 501 ¶10 clauses, and submitted a Segment Working where Oncology, Generics, and API profits sum cleanly to ₹100.00 Cr.',
      'You must audit all exhibits—legal bills, board minutes, external counsel communications, segment schedules, and physical count instructions—calibrate your SA 501 ¶10 inquiry, quantify every undisclosed exposure and segment distortion, confront management and partner pushbacks, and draft the formal Letter of Inquiry & Segment Audit Conclusion Memorandum.',
    ],
    objectives: [
      'Verify completeness of external legal counsel and litigation exposures under SA 501 ¶9 by cross-checking Legal Expense Invoices (EX-01) against Board Minutes / Management’s Litigation Schedule (EX-02) and Counsel Correspondence (EX-03).',
      'Design a compliant SA 501 ¶10 Letter of Specific Inquiry (outcome/assessment, potential financial loss range, and unasserted claims) and determine the SA 501 ¶11 & SA 705 consequences of an unresolved attorney-client privilege refusal.',
      'Audit Segment Information under SA 501 ¶14 and Ind AS 108 beyond arithmetic totals—evaluating consistency of shared R&D overhead allocations and inter-segment API transfer pricing into Oncology.',
      'Draft a formal SA 501 Letter of Specific Inquiry and Segment Audit Conclusion Memorandum quantifying all financial statement and reporting impacts.',
    ],
    financialSnapshot: [
      {
        label: 'Consolidated Revenue',
        value: '₹800.00 Cr',
        sublabel: 'ONC ₹420 · GEN ₹260 · API ₹120 Cr',
      },
      {
        label: 'Draft Consolidated PBT',
        value: '₹100.00 Cr',
        sublabel: 'Unaudited pre-adjustment PBT',
      },
      {
        label: 'Overall Materiality (5%)',
        value: '₹5.00 Cr',
        sublabel: 'PM benchmark = 75% of OM',
      },
      {
        label: 'Observed Inventory',
        value: '₹95.00 Cr',
        sublabel: 'Physical count clean (0/35 errors)',
      },
    ],
    partnerMemo:
      'Engagement Partner Kavita Rao: "Clean physical stock counts do not close an SA 501 file. Read the itemized legal invoices alongside the Board minutes, check every counsel response, and never stop at checking whether segment columns add up to Consolidated PBT—dig into how Oncology profit was engineered."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Legal & Professional Fees Ledger and External Counsel Invoices (GL 65100)',
      category: 'Legal Expense Accounts (SA 501 ¶9(c))',
      date: '03 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves the Hidden Twist when cross-checked against EX-02 and EX-03: GL 65100 (₹3.60 Cr total) reveals payments to a SECOND external firm—Iyer & Sen Patent & Regulatory Chambers (INV-IS-2026-09, ₹1.20 Cr)—detailing a pending unasserted patient adverse-event demand on CardioShield Batch #CS-118 (range ₹22.00–₹28.00 Cr; counsel estimate probable outflow ~₹25.00 Cr) that was completely omitted from EX-02 and EX-03.',
      summary:
        'Complete FY 2025–26 extract of GL 65100 Legal & Professional Fees showing all external law-firm invoices, service descriptions, and amounts paid/accrued.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'invNo', label: 'Invoice Ref', type: 'text', filterable: true },
        { key: 'invDate', label: 'Invoice Date', type: 'date' },
        { key: 'counsel', label: 'External Law Firm', type: 'text', filterable: true },
        { key: 'matter', label: 'Detailed Billing Narration', type: 'text' },
        { key: 'amountCr', label: 'Fee (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          invNo: 'INV-DA-2025-11',
          invDate: '2025-08-19',
          counsel: 'Deshmukh & Associates',
          matter: 'Annual corporate trademark renewals and CDSCO GMP plant licence advisory.',
          amountCr: 0.6,
        },
        {
          invNo: 'INV-DA-2026-04',
          invDate: '2026-02-15',
          counsel: 'Deshmukh & Associates',
          matter:
            'Litigation defence counsel & pharmacovigilance expert brief — OncoVax Batch #OV-409 Class-Action Lawsuit (asserted claim ₹100.00 Cr).',
          amountCr: 1.8,
        },
        {
          invNo: 'INV-IS-2026-09',
          invDate: '2026-03-19',
          counsel: 'Iyer & Sen Patent & Regulatory Chambers',
          matter:
            'Patent filings IN-PAT-2026-441 (₹0.30 Cr) + Pre-claim regulatory notice response, toxicology review & confidential settlement reserve opinion re: Pending Unasserted Patient Adverse-Event Demand — CardioShield Batch #CS-118 (Exposure Range ₹22.00–₹28.00 Cr; Probable Outflow ~₹25.00 Cr; formal demand expected Q1 FY27) (₹0.90 Cr).',
          amountCr: 1.2,
        },
      ],
      footnote: 'Total FY 2025–26 GL 65100 Legal & Professional Fees = ₹3.60 Cr.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Board Minutes Extract (Q4 FY 2025–26) & Management Litigation Schedule',
      category: 'Governance Minutes & Litigation Register',
      date: '22 March 2026',
      kind: 'document',
      issuer: 'Company Secretary & General Counsel, Vindhya Pharma Ltd.',
      referenceNo: 'VPL-BM-LIT-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-check exhibit proving THREE critical points: (1) Resolution BM-2026-02 shows the Board deliberately invoked attorney-client privilege to block auditor inquiry into the ₹100.00 Cr OncoVax class-action; (2) Management’s Litigation Schedule WP-LIT-MGMT lists ONLY OncoVax and completely omits Iyer & Sen and the ₹25.00 Cr CardioShield unasserted claim visible in EX-01; and (3) Resolution BM-2026-03 explicitly records management’s mid-year shift of R&D overhead and ONC-K7 transfer pricing to inflate Oncology profit ahead of investor due diligence.',
      summary:
        'Extracts from Board of Directors meeting minutes dated 18 February and 10 March 2026 alongside management’s signed Litigation & Claims Schedule.',
      sections: [
        {
          heading: 'Board Resolution BM-2026-02 (18 February 2026) — OncoVax Litigation Privilege',
          paragraphs: [
            'The General Counsel briefed the Board on the consumer/civil class-action suit filed in December 2025 alleging toxicity defects in OncoVax Batch #OV-409 (aggregate damages claimed: ₹100.00 Cr).',
            'Resolved: "To protect litigation strategy against plaintiffs’ discovery requests, the Company invokes attorney-client privilege and instructs external counsel Deshmukh & Associates NOT to disclose any legal assessment of likely outcome or loss range to the statutory auditors. Pending trial discovery, ₹0.00 Cr provision or contingent disclosure shall be recorded."',
          ],
        },
        {
          heading: 'Board Resolution BM-2026-03 (10 March 2026) — Oncology Segment Cost & Transfer Policy',
          paragraphs: [
            'Ahead of Phase-1 private-equity due diligence for a proposed minority stake sale in the Oncology division, the CFO presented two FY 2025–26 segment reporting changes:',
            '(a) Re-allocate the ₹45.00 Cr Shared Corporate & Drug-Discovery R&D Pool from the historical R&D Effort / Revenue Usage basis (60% Oncology / 20% Generics / 20% API) to an equal headcount split (33.33% each = ₹15.00 Cr per segment); and',
            '(b) Reduce the internal billing rate for Oncology API intermediate ONC-K7 (50 MT transferred from API division to Oncology) from the CODM / arm’s-length benchmark of ₹60.00 Cr down to ₹40.00 Cr.',
          ],
        },
        {
          heading: 'Management Schedule WP-LIT-MGMT (As of 31 March 2026)',
          paragraphs: [
            'Matter 1: OncoVax Batch #OV-409 Class-Action Suit | Asserted Claim: ₹100.00 Cr | External Counsel: Deshmukh & Associates | Provision Booked: ₹0.00 Cr | Status: Privileged / Defended.',
            'Certification by General Counsel: "There are no other asserted or unasserted claims, regulatory demands, or litigation counsel engaged during FY 2025–26."',
          ],
        },
      ],
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'SA 501 External Counsel Correspondence & Privilege Refusal File',
      category: 'Counsel Replies & Draft Inquiry',
      date: '08 April 2026',
      kind: 'email',
      subject: 'RE: FY 2025–26 Audit Litigation Inquiry & Privilege Determination',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents (1) CFO’s defective draft inquiry email omitting outcome/loss range and unasserted claims and barring contact with Iyer & Sen ("routine patents only"), and (2) Deshmukh & Associates’ formal refusal to respond on the ₹100.00 Cr OncoVax suit citing attorney-client privilege—triggering SA 501 ¶11 & SA 705 scope limitation analysis.',
      summary:
        'Audit correspondence containing CFO’s proposed inquiry wording, Deshmukh & Associates’ formal privilege refusal, and an internal audit team note on Iyer & Sen.',
      thread: [
        {
          id: 'msg-cfo',
          from: 'Suresh Menon <cfo@vindhyapharma.in> (CFO, Vindhya Pharma Ltd.)',
          to: 'Audit Manager <manager@dasgupta-ca.in>',
          timestamp: '02 Apr 2026, 11:15 IST',
          body: [
            'Dear Audit Manager,',
            'Here is the draft inquiry email we are willing to authorize for Deshmukh & Associates: "1. How much is your legal fee for FY 2025–26? 2. Do you think our General Counsel is hiding anything from the auditors?" Please delete your draft questions asking for litigation outcome probabilities, potential financial loss ranges, and unasserted claims—counsel will not answer those.',
            'Also, do NOT send any SA 501 letter to Iyer & Sen Patent Chambers; they only file routine patent forms.',
          ],
        },
        {
          id: 'msg-deshmukh',
          from: 'Adv. Rajesh Deshmukh <r.deshmukh@deshmukhlaw.in> (Deshmukh & Associates)',
          to: 'Audit Manager <manager@dasgupta-ca.in>',
          cc: 'General Counsel <gc@vindhyapharma.in>',
          timestamp: '08 Apr 2026, 15:40 IST',
          body: [
            'Dear Statutory Auditors,',
            'We acknowledge receipt of your direct inquiry under SA 501 ¶10 regarding the ₹100.00 Cr OncoVax Batch #OV-409 Class-Action litigation.',
            'Pursuant to explicit instructions from Vindhya Pharma’s Board of Directors invoking attorney-client privilege (Resolution BM-2026-02), we hereby REFUSE to provide any assessment of the outcome of the litigation, the probability of an adverse judgment, the range of potential financial loss, or any information regarding unasserted claims.',
          ],
        },
        {
          id: 'msg-senior',
          from: 'Audit Senior <senior@dasgupta-ca.in>',
          to: 'Audit Manager <manager@dasgupta-ca.in>',
          timestamp: '09 Apr 2026, 09:30 IST',
          body: [
            'Hi Manager — Confirming that per CFO’s instruction we have NOT yet dispatched an SA 501 inquiry to Iyer & Sen Chambers. Management says verbal assurances from the CFO ("we will win OncoVax") plus the ₹3.60 Cr legal expense tie-out should be enough.',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'FY 2025–26 Operating Segment Working & CODM Policy Reconciliation',
      category: 'Segment Reporting (SA 501 ¶14 / Ind AS 108)',
      date: '06 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves that although management’s Draft Segment Profits sum exactly to Consolidated Draft PBT (₹80.00 + ₹14.00 + ₹6.00 = ₹100.00 Cr), changing the shared R&D allocation basis (₹12.00 Cr shift) and underpricing API→ONC intermediate transfers (₹20.00 Cr shift) artificially inflated Oncology Segment Profit by ₹32.00 Cr (66.7% above consistent ₹48.00 Cr).',
      summary:
        'Side-by-side comparison of Management’s FY 2025–26 Draft Segment Working against the consistent Prior-Year / CODM Ind AS 108 allocation and transfer-pricing policy.',
      unitNote: 'Amounts in ₹ Crore. Shared R&D & Corporate Pool = ₹45.00 Cr in both columns.',
      columns: [
        { key: 'metric', label: 'Segment / Line Item', type: 'text', filterable: true },
        { key: 'oncDraft', label: 'ONC Draft (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'genDraft', label: 'GEN Draft (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'apiDraft', label: 'API Draft (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'totalDraft', label: 'Total Draft (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'consistentNote', label: 'Consistent PY / CODM Policy Benchmark', type: 'text' },
      ],
      rows: [
        {
          metric: 'External Segment Revenue',
          oncDraft: 420.0,
          genDraft: 260.0,
          apiDraft: 120.0,
          totalDraft: 800.0,
          consistentNote: 'Matches Consolidated Draft Revenue (₹800.00 Cr).',
        },
        {
          metric: 'Inter-Segment ONC-K7 Transfer (50 MT)',
          oncDraft: -40.0,
          genDraft: 0.0,
          apiDraft: 40.0,
          totalDraft: 0.0,
          consistentNote:
            'Consistent CODM / arm’s-length transfer price = ₹60.00 Cr (ONC −₹60.00 Cr / API +₹60.00 Cr) → ₹20.00 Cr profit shifted into ONC!',
        },
        {
          metric: 'Pre-Overhead Segment Contribution',
          oncDraft: 95.0,
          genDraft: 29.0,
          apiDraft: 21.0,
          totalDraft: 145.0,
          consistentNote:
            'Under ₹60.00 Cr consistent transfer price: ONC = ₹75.00 Cr; GEN = ₹29.00 Cr; API = ₹41.00 Cr (Total = ₹145.00 Cr).',
        },
        {
          metric: 'Shared R&D & Corporate Pool (₹45.00 Cr)',
          oncDraft: -15.0,
          genDraft: -15.0,
          apiDraft: -15.0,
          totalDraft: -45.0,
          consistentNote:
            'Consistent 60/20/20 R&D usage key: ONC −₹27.00 Cr; GEN −₹9.00 Cr; API −₹9.00 Cr → ₹12.00 Cr overhead shifted away from ONC!',
        },
        {
          metric: 'Reported Segment Profit Before Tax',
          oncDraft: 80.0,
          genDraft: 14.0,
          apiDraft: 6.0,
          totalDraft: 100.0,
          consistentNote:
            'Consistent Segment PBT = ONC ₹48.00 Cr | GEN ₹20.00 Cr | API ₹32.00 Cr (Total still = ₹100.00 Cr!).',
        },
      ],
      footnote:
        'Total Draft Segment Profit (₹80.00 + ₹14.00 + ₹6.00 = ₹100.00 Cr) reconciles 100% to Consolidated Draft PBT, yet Oncology Segment Profit is artificially overstated by ₹32.00 Cr (₹80.00 Cr vs. ₹48.00 Cr consistent baseline).',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Year-End Physical Inventory Count Instructions & Observation Summary (31 Mar 2026)',
      category: 'Inventory Observation (SA 501 ¶4)',
      date: '31 March 2026',
      kind: 'document',
      issuer: 'Supply Chain Operations & Statutory Audit Count Team',
      referenceNo: 'SOP-INV-COUNT-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Confirms SA 501 ¶4 physical inventory existence & condition across ₹95.00 Cr of warehouse stock (0/35 test-count discrepancies), proving that clean physical inventory NEVER closes the remaining SA 501 ¶9–11 (Litigation) and SA 501 ¶14 (Segments) audit risks.',
      summary:
        'Formal stock-count instructions and statutory auditor observation summary covering Vindhya Pharma’s ₹95.00 Cr Hyderabad raw-material, WIP, and finished-goods inventory.',
      sections: [
        {
          heading: '1. Count Governance & Cutoff Controls (30–31 March 2026)',
          paragraphs: [
            'All warehouse receipts and dispatches across Hyderabad Genome Valley Plant 1 & Cold-Chain Vault were halted from 18:00 IST on 30 March 2026 through 20:00 IST on 31 March 2026. Pre-numbered dual-stub bin tags were issued by independent stores control.',
            'Third-party consignment stock and expired/damaged quarantine lots were physically segregated in Bay Q-04 and excluded from inventory valuation.',
          ],
        },
        {
          heading: '2. Statutory Auditor Independent Test Counts (SA 501 ¶4)',
          paragraphs: [
            'Total Book Inventory as at 31 March 2026: ₹95.00 Cr (Raw APIs ₹38.00 Cr; Oncology WIP ₹24.00 Cr; Finished Formulations ₹33.00 Cr).',
            'Audit team executed 20 floor-to-sheet and 15 sheet-to-floor test counts covering ₹46.50 Cr (48.9% of total value) plus NRV/expiry inspection. Result: 0 / 35 count variances; condition & cut-off verified clean.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Hyderabad Genome Valley ETP & Pollution Consent Fee Schedule (FY 2025–26)',
      category: 'Environmental Utilities (Routine)',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine monthly effluent treatment plant (ETP) and TSPCB statutory consent charges totaling ₹0.36 Cr reconcile cleanly with zero litigation or segment implications.',
      summary:
        'Schedule of routine Telangana Pollution Control Board consent fees and zero-liquid-discharge ETP operating charges.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'quarter', label: 'Period', type: 'text' },
        { key: 'authority', label: 'Payee / Contractor', type: 'text' },
        { key: 'feeCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Audit Status', type: 'text' },
      ],
      rows: [
        { quarter: 'Q1 (Apr–Jun 2025)', authority: 'TSPCB / GreenEnviro ETP', feeCr: 0.09, status: 'Clean & Paid' },
        { quarter: 'Q2 (Jul–Sep 2025)', authority: 'TSPCB / GreenEnviro ETP', feeCr: 0.09, status: 'Clean & Paid' },
        { quarter: 'Q3 (Oct–Dec 2025)', authority: 'TSPCB / GreenEnviro ETP', feeCr: 0.09, status: 'Clean & Paid' },
        { quarter: 'Q4 (Jan–Mar 2026)', authority: 'TSPCB / GreenEnviro ETP', feeCr: 0.09, status: 'Clean & Paid' },
      ],
      footnote: 'Total Annual ETP & Consent Spend = ₹0.36 Cr (12 × ₹0.03 Cr/month). Zero non-compliance notices.',
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Corporate Social Responsibility (CSR) Rural Screening Report (FY 2025–26)',
      category: 'CSR Compliance (Routine)',
      date: '01 April 2026',
      kind: 'document',
      issuer: 'CSR Committee, Vindhya Pharma Ltd.',
      referenceNo: 'VPL-CSR-2026-01',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Statutory 2% CSR spend (₹2.00 Cr) on rural oncology diagnostic camps is fully utilized and unrelated to SA 501 litigation or segment manipulation.',
      summary:
        'Annual CSR utilization report confirming full disbursement of FY 2025–26 statutory CSR budget across Telangana primary health centers.',
      sections: [
        {
          heading: 'CSR Spend & Utilization Clearance',
          paragraphs: [
            'Statutory 2% CSR obligation under Section 135 of the Companies Act, 2013: ₹1.98 Cr. Actual disbursed spend across 32 rural diagnostic camps: ₹2.00 Cr (zero unspent carry-forward). Utilization certificates verified cleanly.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-pm',
      stage: 'risk-materiality',
      title: 'Performance Materiality Benchmark (SA 320)',
      prompt:
        'Vindhya Pharma Ltd. reports Consolidated Draft PBT of ₹100.00 Cr. Overall Materiality is set at 5% of Draft PBT (₹5.00 Cr), and Performance Materiality is 75% of Overall Materiality. Compute Performance Materiality (in ₹ Crore).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 3.75).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 3.75,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-04'],
      solutionSteps:
        'Draft Consolidated PBT = ₹100.00 Cr.\nOverall Materiality (5%) = ₹5.00 Cr.\nPerformance Materiality (75%) = 75% × ₹5.00 Cr = ₹3.75 Cr.',
    },
    {
      id: 'calc-unasserted',
      stage: 'testing',
      title: 'Omitted Unasserted Claim Best-Estimate Liability (Ind AS 37)',
      prompt:
        'Cross-check the itemized Legal Expense invoices (EX-01) against Management’s Litigation Schedule (EX-02) and Counsel Correspondence (EX-03). Compute the probable outflow best-estimate liability (in ₹ Crore) for the omitted unasserted claim.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 25.00).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 25.0,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      solutionSteps:
        'EX-01 Invoice INV-IS-2026-09 (Iyer & Sen Chambers) reveals a pending unasserted patient demand on CardioShield Batch #CS-118 (exposure range ₹22.00–₹28.00 Cr) with counsel’s assessment of Probable Outflow ~₹25.00 Cr—completely omitted from EX-02 WP-LIT-MGMT and EX-03. Best-estimate provision required = ₹25.00 Cr (5.0× Overall Materiality).',
    },
    {
      id: 'calc-adjusted-pbt',
      stage: 'testing',
      title: 'Adjusted Consolidated PBT After CardioShield Provision',
      prompt:
        'Starting from Consolidated Draft PBT (₹100.00 Cr), compute Vindhya Pharma’s Adjusted Consolidated PBT (in ₹ Crore) after recognizing the probable liability for the omitted CardioShield unasserted claim (excluding the unquantified OncoVax privilege scope limitation).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 75.00).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 75.0,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      solutionSteps:
        'Draft Consolidated PBT = ₹100.00 Cr.\nLess: Ind AS 37 probable provision for omitted CardioShield Batch #CS-118 unasserted claim = ₹25.00 Cr.\nAdjusted Consolidated PBT = ₹100.00 Cr − ₹25.00 Cr = ₹75.00 Cr (while the ₹100.00 Cr OncoVax lawsuit remains an unresolved SA 501 ¶11 scope limitation).',
    },
    {
      id: 'calc-onc-distortion',
      stage: 'testing',
      title: 'Total Artificial Boost to Oncology Segment Profit (SA 501 ¶14)',
      prompt:
        'Cross-check Board Resolution BM-2026-03 (EX-02) against the Segment Working (EX-04). Compute the TOTAL Rupee inflation (in ₹ Crore) embedded in Draft Oncology Segment Profit (₹80.00 Cr) relative to the consistent Prior-Year / CODM benchmark policy.',
      formatHint: 'Enter total Oncology profit inflation in ₹ Crore (e.g., 32.00).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 32.0,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-02', 'ex-04'],
      solutionSteps:
        'Two artificial shifts boosted Oncology Segment Profit in EX-04:\n' +
        '1. Inter-segment ONC-K7 API transfer price cut from ₹60.00 Cr (CODM benchmark) to ₹40.00 Cr = +₹20.00 Cr boost to ONC.\n' +
        '2. Shared R&D & Corporate Pool (₹45.00 Cr) switched from 60% usage (₹27.00 Cr) to 33.33% headcount (₹15.00 Cr) = +₹12.00 Cr boost to ONC.\n' +
        'Total Oncology Profit Inflation = ₹20.00 Cr + ₹12.00 Cr = ₹32.00 Cr (Draft ₹80.00 Cr vs. Consistent ₹48.00 Cr; 6.4× Overall Materiality!).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select audit evidence across legal invoices, board minutes, counsel correspondence, segment schedules, and stock count files to inspect raw audit results, complete calculations, and document Condition, Criteria, and Effect.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-legal-da',
        referenceCode: 'INV-DA-2026-04 / EX-03',
        area: 'Litigation Privilege (SA 501 ¶11)',
        description: 'Deshmukh & Associates — OncoVax Batch #OV-409 Class Action (₹100.00 Cr)',
        recordedAmountLabel: '₹0.00 Cr Provisioned',
        vouchingResult:
          'Legal invoice (₹1.80 Cr) and Board Resolution BM-2026-02 confirm active ₹100.00 Cr class-action litigation. Deshmukh & Associates replied in EX-03 refusing to provide outcome probability or potential loss range on Board attorney-client privilege instructions. Alternative board/legal records contain no loss quantification.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-legal-is',
        referenceCode: 'INV-IS-2026-09 (EX-01)',
        area: 'Legal Fee Completeness (SA 501 ¶9(c))',
        description: 'Iyer & Sen Chambers — Patent & Regulatory Reserve Billing',
        recordedAmountLabel: '₹1.20 Cr Fee (Omitted Counsel)',
        vouchingResult:
          'Inspected itemized invoice INV-IS-2026-09 (₹1.20 Cr total): includes ₹0.90 Cr billed on 19 Mar 2026 for a pending unasserted patient adverse-event demand on CardioShield Batch #CS-118 (exposure range ₹22.00–₹28.00 Cr; counsel assesses Probable Outflow ~₹25.00 Cr). Iyer & Sen was excluded from EX-02 Management Litigation Schedule and EX-03 inquiry list.',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-seg-rnd',
        referenceCode: 'ONC Shared R&D (EX-04)',
        area: 'Segment Allocation (SA 501 ¶14)',
        description: 'Shared Corporate & R&D Pool (₹45.00 Cr) Allocation Basis Check',
        recordedAmountLabel: '₹15.00 Cr Charged to ONC',
        vouchingResult:
          'Cross-checked EX-02 (BM-2026-03) and EX-04: Historical Ind AS 108 policy allocated the ₹45.00 Cr R&D pool 60% ONC / 20% GEN / 20% API (ONC = ₹27.00 Cr). Ahead of Oncology stake due diligence, management switched FY 2025–26 to equal 33.33% headcount (ONC = ₹15.00 Cr), shifting ₹12.00 Cr of overhead out of Oncology.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-seg-xfer',
        referenceCode: 'ONC-K7 Transfer (EX-04)',
        area: 'Inter-Segment Transfers (SA 501 ¶14)',
        description: 'API-to-Oncology Transfer Pricing of 50 MT ONC-K7 Intermediate',
        recordedAmountLabel: '₹40.00 Cr Internal Price',
        vouchingResult:
          'Verified CODM benchmark schedules in EX-04 and BM-2026-03: API transferred 50 MT of ONC-K7 to Oncology at ₹40.00 Cr vs. the established ₹60.00 Cr CODM / arm’s-length rate—suppressing API profit from ₹32.00 Cr to ₹6.00 Cr and boosting Oncology profit by ₹20.00 Cr while leaving total Draft Segment PBT equal to ₹100.00 Cr.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-inv-count',
        referenceCode: 'SOP-INV-2026 (EX-05)',
        area: 'Physical Inventory (SA 501 ¶4)',
        description: '35 Independent Floor/Sheet Test Counts Across Hyderabad Warehouses',
        recordedAmountLabel: '₹95.00 Cr Inventory',
        vouchingResult:
          'Observed 31 Mar 2026 stock count across ₹46.50 Cr (48.9% sample) of ₹95.00 Cr total inventory; verified movement halt, dual tags, and quarantine segregation. 0 / 35 exceptions noted.',
        linkedExhibitId: 'ex-05',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-privilege-scope',
        title: 'Finding 1 — Attorney-Client Privilege Refusal on ₹100 Cr OncoVax Lawsuit',
        prompt:
          'Document Condition (EX-02 BM-2026-02 & EX-03 reply), Criteria (SA 501 ¶10–11 & SA 705), and Effect (scope limitation).',
        conditionPlaceholder:
          'Describe Board instruction invoking privilege and Deshmukh & Associates’ refusal to confirm outcome/loss range...',
        criteriaPlaceholder:
          'Cite SA 501 ¶10 (direct inquiry items), SA 501 ¶11 (refusal/modification), and SA 705 (Revised)...',
        effectPlaceholder:
          'Explain why verbal CFO assurances & ₹95 Cr clean stock do not cure the ₹100 Cr scope limitation...',
        modelCondition:
          'Vindhya Pharma faces an asserted ₹100.00 Cr class-action lawsuit over OncoVax Batch #OV-409 with ₹0.00 Cr provisioned or disclosed (EX-01, EX-02). Under Board Resolution BM-2026-02, management invoked attorney-client privilege and instructed Deshmukh & Associates to refuse answering our SA 501 ¶10 inquiry regarding outcome probability and potential loss range (EX-03). Reviewing board minutes and legal fee bills confirmed the suit exists but yielded zero reliable loss quantification.',
        modelCriteria:
          'Under SA 501 ¶10, the auditor must request direct legal assessment of litigation outcome, range of potential financial loss, and unasserted claims. Under SA 501 ¶11, if management refuses permission or legal counsel refuses to respond appropriately and alternative procedures cannot obtain sufficient appropriate evidence, the auditor MUST modify the opinion under SA 705 (Revised).',
        modelEffect:
          'An unresolved scope limitation exists over a ₹100.00 Cr claim (20× Overall Materiality of ₹5.00 Cr). Clean physical inventory counts (₹95.00 Cr, EX-05) and CFO verbal assurances cannot cure it—forcing a Qualified Opinion or Disclaimer of Opinion under SA 705 (Revised).',
      },
      {
        id: 'fnd-unasserted-hidden',
        title: 'Finding 2 — Hidden Twist: Unasserted ₹25 Cr CardioShield Claim in Legal Bills',
        prompt:
          'Document the cross-check between EX-01 (INV-IS-2026-09), EX-02 (WP-LIT-MGMT), and EX-03 (CFO email).',
        conditionPlaceholder:
          'Describe the CardioShield Batch #CS-118 billing narrative found in EX-01 vs. its omission from EX-02 & EX-03...',
        criteriaPlaceholder:
          'Cite SA 501 ¶9(c) (reviewing legal expense accounts), SA 501 ¶10 (unasserted claims), and Ind AS 37...',
        effectPlaceholder:
          'Quantify the ₹25.00 Cr probable outflow (₹22–28 Cr range), Adjusted PBT ₹75.00 Cr, and management integrity alert...',
        modelCondition:
          'Cross-checking GL 65100 Legal Invoices (EX-01) against Management’s Litigation Schedule (EX-02) and Counsel Emails (EX-03) exposed INV-IS-2026-09 from omitted firm Iyer & Sen Chambers (₹1.20 Cr). Its narration reveals a pending unasserted patient adverse-event demand on CardioShield Batch #CS-118 (exposure range ₹22.00–₹28.00 Cr; counsel-assessed probable outflow ~₹25.00 Cr) despite management certifying "zero other claims" and banning auditor contact with Iyer & Sen ("routine patents only").',
        modelCriteria:
          'SA 501 ¶9(c) requires reviewing legal expense accounts precisely to identify all external legal counsel and unasserted claims; SA 501 ¶10 mandates inquiring directly of external counsel regarding unasserted claims. Ind AS 37 requires recognizing a provision when a present obligation has a probable outflow that can be reliably estimated.',
        modelEffect:
          'An unrecorded ₹25.00 Cr liability (5× Overall Materiality) overstates Draft PBT (₹100.00 Cr → Adjusted PBT ₹75.00 Cr), while CFO’s concealment of Iyer & Sen raises serious SA 240 / management-integrity concerns requiring immediate direct SA 501 inquiry to Iyer & Sen and Audit Committee escalation.',
      },
      {
        id: 'fnd-segment-onc',
        title: 'Finding 3 — Oncology Segment Profit Distortion (₹32.00 Cr) Despite Matching Totals',
        prompt:
          'Document the SA 501 ¶14 & Ind AS 108 findings across EX-02 (BM-2026-03) and EX-04 Segment Working.',
        conditionPlaceholder:
          'Contrast matching consolidated totals (₹100.00 Cr) with the R&D key change (₹12.00 Cr) and ONC-K7 transfer cut (₹20.00 Cr)...',
        criteriaPlaceholder:
          'Cite SA 501 ¶14 (evaluating allocation methods, inter-segment transfers & consistency) and Ind AS 108...',
        effectPlaceholder:
          'Quantify the ₹32.00 Cr Oncology overstatement (₹80.00 Cr vs. ₹48.00 Cr) and required restatement/modification...',
        modelCondition:
          'Although Draft Segment Profits sum exactly to Consolidated Draft PBT (₹80.00 + ₹14.00 + ₹6.00 = ₹100.00 Cr, EX-04), Board Minute BM-2026-03 (EX-02) shows management altered two segment policies ahead of an Oncology stake sale: (1) switching the ₹45.00 Cr R&D pool from 60/20/20 usage (₹27.00 Cr ONC) to 33.33% headcount (₹15.00 Cr ONC = +₹12.00 Cr ONC boost), and (2) cutting API→ONC intermediate ONC-K7 transfer pricing from ₹60.00 Cr to ₹40.00 Cr (+₹20.00 Cr ONC boost).',
        modelCriteria:
          'Under SA 501 ¶14, auditing segment information requires obtaining an understanding of management’s methods (allocation of shared overheads, inter-segment transfer pricing, and year-on-year consistency) and performing analytical/substantive checks—merely tying segment totals to consolidated totals is non-compliant. Ind AS 108 requires consistent CODM measurement and full disclosure of changes in measurement bases.',
        modelEffect:
          'Oncology Segment Profit is materially overstated by ₹32.00 Cr (66.7% above its ₹48.00 Cr consistent baseline; 6.4× Overall Materiality), misleading prospective Oncology investors. Ind AS 108 requires restatement/comparable disclosure or a SA 705 Qualified/Adverse modification.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-query-builder',
      stage: 'risk-materiality',
      title: 'SA 501 ¶10 Letter of Specific Inquiry Builder',
      context:
        'CFO Suresh Menon (EX-03) sent a draft litigation inquiry asking Deshmukh & Associates "How much is your legal fee?" and "Is General Counsel hiding anything?" while deleting loss-range/unasserted-claim questions and barring any letter to Iyer & Sen (listed in EX-01).',
      prompt:
        'Which Letter of Specific Inquiry strategy strictly satisfies SA 501 ¶9 and ¶10?',
      options: [
        {
          id: 'opt-query-valid',
          text: 'Send SA 501 ¶10 specific inquiry letters to BOTH Deshmukh & Associates and Iyer & Sen seeking loss-range assessments and unasserted claims, rejecting CFO edits.',
        },
        {
          id: 'opt-query-cfo-draft',
          text: 'Send the CFO’s edited letter to Deshmukh & Associates asking for their total legal fee and whether General Counsel is hiding anything, while omitting Iyer & Sen to protect management’s patent confidentiality.',
        },
        {
          id: 'opt-query-general-only',
          text: 'Send a general inquiry letter solely to Deshmukh & Associates for litigation probabilities, omitting unasserted claims since SA 501 ¶10 covers filed suits only.',
        },
        {
          id: 'opt-query-skip-all',
          text: 'Skip external counsel inquiry letters altogether because GL 65100 legal expense invoices (₹3.60 Cr) and Board Resolution BM-2026-02 already satisfy SA 501 ¶9.',
        },
      ],
      correctOptionId: 'opt-query-valid',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      weight: 1.0,
      standardReference: 'SA 501 ¶9(c) & ¶10',
      debriefExplanation:
        'Under **SA 501 ¶9(c)**, reviewing legal expense accounts (`EX-01`) is mandatory precisely to catch omitted firms like **Iyer & Sen Chambers**. Under **SA 501 ¶10**, when an RMM regarding litigation/claims exists (or audit procedures indicate other claims may exist), the auditor MUST seek direct communication via a **Letter of Specific Inquiry** requesting: (a) management’s assessment vs. counsel’s reasonableness assessment of outcomes and **range of potential financial loss**, and (b) confirmation of **completeness / unasserted claims**. Informal accusations and legal fee queries belong nowhere in a formal inquiry letter.',
    },
    {
      id: 'dec-privilege',
      stage: 'testing',
      title: 'Attorney-Client Privilege Refusal & Hidden Unasserted Claim (SA 501 ¶11)',
      context:
        'Deshmukh & Associates formally refused to answer your SA 501 ¶10 inquiry on the ₹100.00 Cr OncoVax lawsuit citing Board-invoked attorney-client privilege (EX-02, EX-03), while EX-01 INV-IS-2026-09 simultaneously revealed the omitted ₹25.00 Cr (₹22–28 Cr range) CardioShield unasserted claim with Iyer & Sen.',
      prompt:
        'What is the mandatory SA 501 ¶11, Ind AS 37, and SA 705 response to BOTH litigation exposures?',
      options: [
        {
          id: 'opt-priv-modify',
          text: 'Alternative procedures fail on OncoVax (₹100.00 Cr): modify the opinion (SA 501 ¶11 & SA 705), send SA 501 ¶10 inquiry to Iyer & Sen, and accrue ₹25.00 Cr CardioShield claim (PBT ₹75.00 Cr).',
        },
        {
          id: 'opt-priv-accept',
          text: 'Accept Deshmukh & Associates’ attorney-client privilege refusal as a valid legal exemption under SA 501, rely on CFO’s verbal assurance and clean ₹95.00 Cr inventory counts, and issue an Unmodified Opinion.',
        },
        {
          id: 'opt-priv-disclose-only',
          text: 'Ignore CardioShield Batch #CS-118 as unasserted on 31 March 2026, and disclose OncoVax as a contingent liability in Notes without modifying the opinion.',
        },
        {
          id: 'opt-priv-book-100',
          text: 'Force management to record the full ₹100.00 Cr OncoVax maximum claim as a Balance Sheet liability (driving PBT to ₹0.00 Cr) even without counsel’s outcome assessment, while omitting the probable CardioShield claim completely from the notes.',
        },
      ],
      correctOptionId: 'opt-priv-modify',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 501 ¶9–11, Ind AS 37 & SA 705 (Revised)',
      debriefExplanation:
        'Under **SA 501 ¶11**, when counsel refuses to respond appropriately (even citing attorney-client privilege) and alternative procedures (minutes, bills) fail to supply sufficient appropriate evidence on outcome/loss range for a **₹100.00 Cr** claim (`20× OM`), the auditor MUST modify the opinion under **SA 705 (Revised)** (`Qualified` or `Disclaimer`). Meanwhile, **EX-01 INV-IS-2026-09** proves the `₹25.00 Cr` (`₹22–28 Cr` range) CardioShield unasserted claim already meets probable outflow criteria requiring **Ind AS 37** provisioning (`Adjusted PBT ₹75.00 Cr`) and direct inquiry to Iyer & Sen!',
    },
    {
      id: 'dec-segments',
      stage: 'testing',
      title: 'SA 501 ¶14 Segment Information — Oncology Profit Manipulation',
      context:
        'Management argues EX-04’s Segment Working is audit-clean because Reported Segment PBT totals exactly ₹100.00 Cr (₹80.00 ONC + ₹14.00 GEN + ₹6.00 API), reconciling to Consolidated Draft PBT. Cross-checking BM-2026-03 (EX-02) and EX-04 reveals the ₹12.00 Cr R&D allocation switch and ₹20.00 Cr API→ONC transfer discount.',
      prompt:
        'How must you conclude on Segment Information under SA 501 ¶14 and Ind AS 108?',
      options: [
        {
          id: 'opt-seg-audit-methods',
          text: 'Under SA 501 ¶14, audit R&D allocations (₹45.00 Cr) and transfer pricing (ONC-K7): Oncology profit is overstated by ₹32.00 Cr (vs. ₹48.00 Cr)—restate under Ind AS 108 or modify (SA 705).',
        },
        {
          id: 'opt-seg-totals-ok',
          text: 'Accept the Segment Working without adjustment because SA 501 ¶14 only requires verifying that individual segment profits sum cleanly to Consolidated PBT (₹100.00 Cr).',
        },
        {
          id: 'opt-seg-rnd-only',
          text: 'Restate only the ₹12.00 Cr R&D overhead change while accepting the ₹40.00 Cr internal API→ONC transfer price because inter-segment pricing is purely at management’s internal discretion.',
        },
        {
          id: 'opt-seg-drop-note',
          text: 'Recommend deleting Segment Information disclosures from Note 38 altogether for FY 2025–26 so the pending Oncology stake sale is not prejudiced by comparative restatements or transfer-pricing explanations.',
        },
      ],
      correctOptionId: 'opt-seg-audit-methods',
      relevantExhibitIds: ['ex-02', 'ex-04'],
      weight: 1.5,
      standardReference: 'SA 501 ¶14 & ¶A27; Ind AS 108',
      debriefExplanation:
        'Under **SA 501 ¶14**, auditing segment information goes far beyond verifying arithmetic totals! The auditor MUST evaluate **management’s methods** for determining segment information (including **allocation of shared revenues/expenses**, **accounting for inter-segment transfers**, and **consistency with prior periods**). Here, despite total segment profit equaling `₹100.00 Cr`, Oncology’s standalone profit was inflated by **₹32.00 Cr** (`66.7%` distortion) to dress up a stake sale—a material misstatement of segment disclosures under **Ind AS 108**.',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s "Privilege Right, Clean Stock & Zero Consolidated PBT Impact" Pushback',
      context:
        'In the closing audit meeting, CFO Suresh Menon pushes back with a mix of corporate law, clean stock counts, and consolidated arithmetic.',
      dialogue: [
        {
          speaker: 'Suresh Menon',
          role: 'Chief Financial Officer, Vindhya Pharma Ltd.',
          statement:
            'Wait a minute! First, your own count team confirmed all ₹95.00 Cr of our warehouse inventory had zero errors—so SA 501 inventory is spotless! Second, invoking attorney-client privilege on the OncoVax lawsuit is our fundamental legal right so plaintiffs cannot subpoena our audit file, and I have verbally assured you we will win. Third, changing R&D overhead to headcount and discounting internal API transfers to Oncology changes ZERO rupees of Consolidated PBT—it stays ₹100.00 Cr! You cannot hold up a clean opinion over legal privilege or zero-sum segment lines!',
        },
      ],
      prompt: 'Select the strongest SA 501, Ind AS 108, and SA 705 refutation.',
      options: [
        {
          id: 'opt-conf1-refute',
          text: 'Clean ₹95.00 Cr stock (SA 501 ¶4) cannot cure ¶11/¶14 gaps; privilege still forces SA 705 modification on the ₹100.00 Cr suit; ₹32.00 Cr Oncology distortion breaches Ind AS 108 segment materiality.',
        },
        {
          id: 'opt-conf1-accept-seg',
          text: 'Concede the Segment Information point because Consolidated PBT is unaffected (₹100.00 Cr), and focus solely on requesting a signed CFO management representation covering OncoVax.',
        },
        {
          id: 'opt-conf1-tradeoff',
          text: 'Accept attorney-client privilege on OncoVax without modifying the opinion in exchange for management restoring the ₹32.00 Cr segment allocations in Note 38 for prior-year comparability.',
        },
        {
          id: 'opt-conf1-recount',
          text: 'Order a full 100% re-count of the ₹95.00 Cr warehouse inventory across all locations as negotiation leverage until the Board agrees to waive attorney-client privilege for external counsel responses.',
        },
      ],
      correctOptionId: 'opt-conf1-refute',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 501 ¶4, ¶11, ¶14; Ind AS 108; SA 705 (Revised)',
      debriefExplanation:
        'Each part of the CFO’s argument sounds plausible in isolation yet fails under SA 501: (1) **Three independent limbs of SA 501** (Inventory ¶4, Litigation ¶9–11, Segments ¶14)—passing stock counts never compensates for missing litigation or distorted segment evidence; (2) **Legal privilege vs. audit opinion**: management has the right to keep communications privileged, *and the auditor has the corresponding duty under SA 501 ¶11 to modify the opinion* when deprived of evidence on a `20× OM` lawsuit; and (3) **Segment materiality (`Ind AS 108`)**: investors valuing the Oncology division rely directly on segment profit (`₹80 Cr` vs. `₹48 Cr`).',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Partner Query on "Unasserted" CardioShield & Emphasis of Matter',
      context:
        'CFO now offers to restate Segment Note 38 (`₹32.00 Cr`), yet STILL refuses both booking the `₹25.00 Cr` CardioShield unasserted claim (saying no court suit has been filed yet) and letting Deshmukh answer on OncoVax. Partner Kavita Rao tests your final sign-off judgment.',
      dialogue: [
        {
          speaker: 'Kavita Rao, FCA',
          role: 'Engagement Partner (Closing Review)',
          statement:
            'Great—management agreed to restore the ₹32.00 Cr Oncology segment disclosures. Now, for litigation: management argues CardioShield Batch #CS-118 is strictly an "unasserted" potential demand with no court notice filed as of 31 March, so shouldn’t we omit the ₹25.00 Cr accrual? And for the ₹100.00 Cr OncoVax privilege refusal, can we just insert an Emphasis of Matter paragraph drawing readers’ attention to Note 42 instead of issuing a Modified Opinion?',
        },
      ],
      prompt: 'What is the ONLY SA 501, Ind AS 37, SA 705, and SA 706 compliant sign-off advice?',
      options: [
        {
          id: 'opt-conf2-holdline',
          text: 'Accrue ₹25.00 Cr probable CardioShield claim (SA 501 ¶9–10, Ind AS 37; PBT ₹75.00 Cr) with Iyer & Sen inquiry + SA 240/260 escalation; SA 706 EoM cannot replace SA 705 modification on OncoVax (₹100.00 Cr).',
        },
        {
          id: 'opt-conf2-eom-ok',
          text: 'Issue an Unmodified Opinion with an Emphasis of Matter paragraph drawing attention to Note 42 for both the ₹100.00 Cr OncoVax privilege refusal and the ₹25.00 Cr CardioShield unasserted exposure.',
        },
        {
          id: 'opt-conf2-skip-cs118',
          text: 'Omit the ₹25.00 Cr CardioShield accrual since no lawsuit was served before 31 March 2026, and issue a Qualified Opinion solely for OncoVax.',
        },
        {
          id: 'opt-conf2-unmod-seg',
          text: 'Issue an Unmodified Opinion once segments are corrected because resolving the ₹32.00 Cr Oncology distortion eliminates all quantitative Balance Sheet misstatements and resolves investor concerns.',
        },
      ],
      correctOptionId: 'opt-conf2-holdline',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      weight: 1.5,
      standardReference: 'SA 501 ¶9–11; Ind AS 37; SA 705 (Revised); SA 706',
      debriefExplanation:
        'A classic CA Final sign-off trap: (1) **"Unasserted" ≠ non-existent**: when `INV-IS-2026-09` (`EX-01`) reveals a pending regulatory/patient adverse-event demand where counsel already prepared a settlement reserve opinion (`probable outflow ~₹25.00 Cr`), omitting it understates liabilities by `5×` Overall Materiality and conceals an unasserted claim (`SA 501 ¶10`); and (2) **SA 706 ¶8**: an Emphasis of Matter paragraph is strictly forbidden when the matter requires modification under **SA 705 (Revised)** (`₹100.00 Cr` OncoVax scope limitation + any unadjusted `₹25.00 Cr` CardioShield provision)!',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa501-letter-memo',
      title: 'SA 501 Letter of Specific Inquiry & Segment / Litigation Audit Conclusion (WP-SA501-LEG-SEG)',
      prompt:
        'Draft a formal **SA 501 Letter of Specific Inquiry (Part A)** and **Litigation & Segment Audit Conclusion Memorandum (Part B)** for Vindhya Pharma Ltd. (FY 2025–26; Revenue ₹800.00 Cr; Draft PBT ₹100.00 Cr; Overall Materiality ₹5.00 Cr; Performance Materiality ₹3.75 Cr). Your deliverable MUST include:\n' +
        '1. **Part A — Formal SA 501 ¶10 Letter of Specific Inquiry**: Addressed jointly/individually to BOTH Deshmukh & Associates AND omitted firm Iyer & Sen Chambers (`EX-01`), specifying litigation outcome assessments, range of potential financial loss, and completeness of unasserted claims (explicitly excluding CFO’s fee/accusation prompts).\n' +
        '2. **Part B1 — Privilege Refusal & Hidden Unasserted Claim**: Address Deshmukh’s privilege refusal on `OncoVax` (`₹100.00 Cr`, `SA 501 ¶11` & `SA 705` scope limitation), expose `INV-IS-2026-09` (`CardioShield Batch #CS-118`: ₹22–28 Cr range, probable `₹25.00 Cr`, Adjusted PBT `₹75.00 Cr`), and escalate CFO’s concealment to TCWG (`SA 260`/`SA 240`).\n' +
        '3. **Part B2 — SA 501 ¶14 Segment Audit Conclusion**: Demonstrate why matching totals (`₹100.00 Cr`) fail, quantify the `₹32.00 Cr` artificial inflation of Oncology Segment Profit (`₹12.00 Cr` R&D allocation switch + `₹20.00 Cr` `ONC-K7` transfer underpricing; consistent `₹48.00 Cr` vs. draft `₹80.00 Cr`), confirm clean `₹95.00 Cr` physical inventory (`SA 501 ¶4`), and state why SA 706 EoM cannot replace SA 705 modification.',
      guidanceNote:
        'Structure clearly into Part A (Letter of Inquiry) and Part B (Audit Conclusion Memorandum) with exact exhibit codes, ₹ Crore figures, and SA / Ind AS references.',
      recommendedWords: '450–700 words',
      minWordCount: 315,
      modelAnswer: [
        'PART A — FORMAL SA 501 ¶10 LETTER OF SPECIFIC INQUIRY TO EXTERNAL LEGAL COUNSEL',
        'To: (1) Deshmukh & Associates & (2) Iyer & Sen Patent & Regulatory Chambers | Date: 09 April 2026',
        'Re: Statutory Audit of Vindhya Pharma Ltd. for FY Ended 31 March 2026 — Specific Inquiry Under SA 501 ¶10',
        'Dear Counsel, In connection with our statutory audit of Vindhya Pharma Ltd., management has prepared its litigation evaluation (including OncoVax Batch #OV-409 class-action claim of ₹100.00 Cr and regulatory matters involving CardioShield Batch #CS-118). Pursuant to SA 501 ¶10, please reply directly to us confirming: (1) the reasonableness of management’s assessments and your independent evaluation of the likely outcome of all pending or threatened litigation and regulatory proceedings; (2) an estimate of the range of potential financial loss (including probable/possible Ind AS 37 outflows); and (3) whether you are aware of any unasserted claims, potential patient/regulatory demands, or settlement reserve opinions not yet disclosed by management (or confirm completeness).',
        'PART B — LITIGATION & SEGMENT AUDIT CONCLUSION MEMORANDUM (WP-SA501-LEG-SEG)',
        '1. Physical Inventory Baseline (SA 501 ¶4): Independent year-end physical counts across Vindhya Pharma’s ₹95.00 Cr Hyderabad warehouses (EX-05) passed 35/35 checks with zero variances. However, clean stock counts do not resolve open litigation or segment misstatements.',
        '2. Attorney-Client Privilege Refusal — OncoVax Class-Action (₹100.00 Cr; SA 501 ¶11): Pursuant to Board Resolution BM-2026-02 (EX-02), Deshmukh & Associates formally refused to disclose outcome probabilities or potential loss ranges citing attorney-client privilege (EX-03). Alternative review of board minutes and INV-DA-2026-04 (EX-01) confirms the ₹100.00 Cr claim (20× Overall Materiality of ₹5.00 Cr) yet provides no reliable loss quantification. Under SA 501 ¶11, because sufficient appropriate evidence cannot be obtained, a Qualified Opinion or Disclaimer of Opinion under SA 705 (Revised) is mandatory; a SA 706 Emphasis of Matter cannot substitute for a modified opinion.',
        '3. Hidden Twist — Unasserted Claim Exposed via Legal Bills (CardioShield ₹25.00 Cr; SA 501 ¶9(c)): Cross-checking EX-01 (INV-IS-2026-09, ₹1.20 Cr) against EX-02 (WP-LIT-MGMT) and EX-03 (CFO email banning contact with Iyer & Sen) uncovered an omitted unasserted patient adverse-event demand on CardioShield Batch #CS-118 (exposure range ₹22.00–₹28.00 Cr; counsel-assessed probable outflow ~₹25.00 Cr = 5× Overall Materiality). Management must permit immediate SA 501 ¶10 direct inquiry to Iyer & Sen and recognize the ₹25.00 Cr Ind AS 37 provision, reducing Consolidated Draft PBT from ₹100.00 Cr to Adjusted PBT of ₹75.00 Cr. CFO’s omission/concealment must be escalated to the Audit Committee (TCWG) under SA 260 and SA 240.',
        '4. Segment Information Audit — Oncology Overstatement (₹32.00 Cr; SA 501 ¶14 & Ind AS 108): Although Draft Segment Profits total ₹100.00 Cr (₹80.00 ONC + ₹14.00 GEN + ₹6.00 API = Draft Consolidated PBT, EX-04), Board Minute BM-2026-03 reveals management dressed up Oncology ahead of a stake sale via: (a) switching the ₹45.00 Cr shared R&D pool from 60/20/20 usage (₹27.00 Cr ONC) to 33.33% headcount (₹15.00 Cr ONC = +₹12.00 Cr boost), and (b) cutting API→ONC intermediate ONC-K7 transfer rates from ₹60.00 Cr to ₹40.00 Cr (+₹20.00 Cr boost). Oncology Segment Profit is materially overstated by ₹32.00 Cr (₹80.00 Cr vs. ₹48.00 Cr consistent baseline; 6.4× OM) and requires full Ind AS 108 restatement/disclosure or SA 705 modification.',
      ],
      keyTerms: [
        { term: 'outcome', aliases: ['range of potential loss', 'loss range'], rubricPointId: 'rub-inquiry', minOccurrences: 1 },
        { term: 'unasserted claims', aliases: ['unasserted'], rubricPointId: 'rub-structure-inv', minOccurrences: 1 },
        { term: 'Iyer & Sen', aliases: ['CardioShield', 'INV-IS-2026-09'], rubricPointId: 'rub-unasserted', minOccurrences: 1 },
        { term: 'privilege', aliases: ['Deshmukh', 'OncoVax', '100.00'], rubricPointId: 'rub-privilege', minOccurrences: 1 },
        { term: '25.00', aliases: ['75.00', 'Ind AS 37'], rubricPointId: 'rub-unasserted', minOccurrences: 1 },
        { term: 'SA 501 ¶14', aliases: ['Ind AS 108', 'Oncology', 'allocation', 'transfer'], rubricPointId: 'rub-segments', minOccurrences: 1 },
        { term: '32.00', aliases: ['12.00', '20.00', '48.00', '80.00'], rubricPointId: 'rub-segments', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['Qualified', 'Disclaimer', 'Modified', 'SA 706'], rubricPointId: 'rub-privilege', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-inquiry',
          criterion: 'SA 501 ¶10 Inquiry Design & Complete Counsel Coverage',
          detail: 'Drafts formal specific inquiry requesting outcome/loss range and unasserted claims, rejects CFO’s fee/accusation questions, and includes omitted counsel Iyer & Sen (SA 501 ¶9(c)).',
          maxPoints: 6,
        },
        {
          id: 'rub-privilege',
          criterion: 'Privilege Refusal & SA 705 Scope Modification (OncoVax ₹100 Cr)',
          detail: 'Addresses Board privilege refusal, evaluates EX-01/EX-02 alternative procedures, and mandates SA 705 Qualified/Disclaimer Opinion (rejecting SA 706 EoM and verbal assurances).',
          maxPoints: 6,
        },
        {
          id: 'rub-unasserted',
          criterion: 'Hidden Twist — CardioShield Unasserted Claim (₹25 Cr) & TCWG Alert',
          detail: 'Exposes INV-IS-2026-09 (₹22–28 Cr range; probable ₹25.00 Cr → Adjusted PBT ₹75.00 Cr) omitted from EX-02/EX-03 and escalates CFO concealment under SA 260 / SA 240.',
          maxPoints: 7,
        },
        {
          id: 'rub-segments',
          criterion: 'SA 501 ¶14 Segment Audit & ₹32.00 Cr Oncology Quantification',
          detail: 'Rejects totals-only check (₹100.00 Cr), quantifies ₹12.00 Cr R&D allocation shift + ₹20.00 Cr ONC-K7 transfer discount = ₹32.00 Cr distortion (₹80 Cr vs. ₹48 Cr consistent), requiring Ind AS 108 correction.',
          maxPoints: 7,
        },
        {
          id: 'rub-structure-inv',
          criterion: 'Inventory Baseline (₹95 Cr Clean) & Reporting Synthesis',
          detail: 'Notes clean physical stock count does not waive SA 501 ¶11/¶14 duties and synthesizes final modified opinion and TCWG governance steps clearly.',
          maxPoints: 4,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-query-builder',
      title: 'SA 501 ¶10 Specific Inquiry Letter & Omitted Counsel Coverage',
      summary:
        'Rejected CFO’s informal questions ("legal fee?" / "hiding anything?") and mandated direct SA 501 ¶10 letters requesting litigation outcome/loss range and unasserted claims from BOTH Deshmukh & Associates and Iyer & Sen Chambers.',
      provingExhibitIds: ['ex-01', 'ex-03'],
      standardReference: 'SA 501 ¶9(c) & ¶10',
      detectionDecisionIds: ['dec-query-builder'],
    },
    {
      id: 'iss-privilege-sa705',
      title: 'Attorney-Client Privilege Refusal on ₹100.00 Cr OncoVax Lawsuit',
      summary:
        'Reviewed Board Resolution BM-2026-02 and legal bills after Deshmukh & Associates refused to respond; concluded neither verbal CFO assurances nor clean ₹95.00 Cr stock counts cure the scope limitation, forcing SA 705 modification (and rejecting SA 706 EoM).',
      provingExhibitIds: ['ex-02', 'ex-03', 'ex-05'],
      standardReference: 'SA 501 ¶11 & SA 705 (Revised)',
      detectionDecisionIds: ['dec-privilege', 'dec-conf-1', 'dec-conf-2'],
      detectionSampleIds: ['smp-legal-da', 'smp-inv-count'],
    },
    {
      id: 'iss-hidden-unasserted',
      title: 'Hidden Twist — Unasserted ₹25.00 Cr CardioShield Claim Found Only in Legal Bills',
      summary:
        'Cross-checking EX-01 (INV-IS-2026-09) against EX-02 (WP-LIT-MGMT) and EX-03 (CFO’s Iyer & Sen contact ban) exposed an unasserted patient demand on CardioShield Batch #CS-118 (range ₹22–28 Cr; probable ₹25.00 Cr → Adjusted PBT ₹75.00 Cr).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 501 ¶9(c)–10, Ind AS 37 & SA 240',
      detectionDecisionIds: ['dec-privilege', 'dec-conf-2'],
      detectionCalculationIds: ['calc-unasserted', 'calc-adjusted-pbt'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      detectionSampleIds: ['smp-legal-is'],
    },
    {
      id: 'iss-segments-32cr',
      title: 'SA 501 ¶14 Segment Audit — ₹32.00 Cr Oncology Profit Inflation',
      summary:
        'Looked past matching consolidated totals (₹80 + ₹14 + ₹6 = ₹100.00 Cr) and proved via BM-2026-03 and EX-04 that switching shared R&D keys (₹12.00 Cr) and underpricing API→ONC ONC-K7 transfers (₹20.00 Cr) inflated Oncology profit by ₹32.00 Cr (₹80 Cr vs. ₹48 Cr consistent).',
      provingExhibitIds: ['ex-02', 'ex-04'],
      standardReference: 'SA 501 ¶14 & ¶A27; Ind AS 108',
      detectionDecisionIds: ['dec-segments', 'dec-conf-1'],
      detectionCalculationIds: ['calc-onc-distortion'],
      detectionSampleIds: ['smp-seg-rnd', 'smp-seg-xfer'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Under SA 501 ¶10–11, what specific items must an auditor request in a Letter of Specific Inquiry to external legal counsel, and what is the mandatory audit report outcome if management or counsel invokes attorney-client privilege to block a response?',
      standardReference: 'SA 501 ¶10–11 & SA 705 (Revised)',
      suggestedAnswer:
        'Under SA 501 ¶10, a Letter of Specific Inquiry must request counsel to communicate directly with the auditor regarding: (1) a list of litigation and claims; (2) management’s assessment of the outcome and estimate of financial implications, asking counsel to evaluate reasonableness; (3) counsel’s own evaluation of the expected outcome and range of potential financial loss; and (4) confirmation of completeness / unasserted claims. Under SA 501 ¶11, if management refuses permission or counsel refuses to respond (even citing legal privilege) and alternative procedures (minutes, legal bills) fail to yield sufficient appropriate evidence, the auditor MUST modify the opinion (Qualified or Disclaimer) under SA 705 (Revised).',
    },
    {
      id: 'fu-2',
      question:
        'Why does SA 501 ¶9(c) require the auditor to inspect legal expense accounts and itemized legal bills even when management certifies a complete litigation register and written representation?',
      standardReference: 'SA 501 ¶9(c), ¶10 & Ind AS 37',
      suggestedAnswer:
        'Because management’s litigation register and representations may intentionally or inadvertently omit counsel engaged on sensitive pre-suit regulatory notices, settlement reserve opinions, or unasserted claims (such as Iyer & Sen’s INV-IS-2026-09 for CardioShield Batch #CS-118). Inspecting legal expense accounts and itemized invoices independently identifies ALL engaged law firms and reveals unasserted exposures requiring direct SA 501 ¶10 confirmation and Ind AS 37 provisioning.',
    },
    {
      id: 'fu-3',
      question:
        'When auditing Segment Information under SA 501 ¶14, why is verifying that segment profits add up to consolidated PBT insufficient, and what specific procedures are required for Oncology-style segment disclosures?',
      standardReference: 'SA 501 ¶14 & ¶A27; Ind AS 108',
      suggestedAnswer:
        'Arithmetic reconciliation to consolidated profit fails to catch compensating distortions between segments (such as boosting Oncology by ₹32.00 Cr while depressing API by ₹26.00 Cr and Generics by ₹6.00 Cr). Under SA 501 ¶14, the auditor must obtain an understanding of management’s methods used in determining segment information—evaluating whether those methods adhere to Ind AS 108 (CODM measurement), testing the allocation of shared revenues and expenses (e.g., R&D pools), verifying accounting for inter-segment transfers, checking consistency with prior periods, and performing analytical procedures.',
    },
  ],
};
