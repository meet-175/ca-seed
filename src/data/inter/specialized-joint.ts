import type { InterCaseDefinition } from './types';

export const SPECIALIZED_JOINT_EXTENSION: InterCaseDefinition = {
  id: 'specialized-joint',
  clientId: 'joint',
  caseCode: 'INT-JNT-EXT',
  mode: 'inter',
  title: 'Bharat Steel Ltd. — SA 299 Joint Audit & Shared Liability',
  subtitle:
    'Beyond Inter syllabus (enrichment) · Work Allocation, Joint Audit Plan, Branch Ledgers & Common Responsibility',
  auditType: 'Beyond Inter syllabus (enrichment) · SA 299 Joint Audit (FY 2025–26)',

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
      title: 'SA 299 Enrichment Recap — Division of Work, Common Responsibility & Joint Reporting',
      penaltyPoints: 3,
      summary:
        'Beyond Inter syllabus (enrichment): A focused primer on how SA 299 (Joint Audit of Financial Statements) divides branch work, preserves joint & several liability on common/communicated matters, and governs joint vs. separate audit reports.',
      keyPoints: [
        'Division of Work & Documentation (SA 299): Joint auditors should divide audit work equitably (by plant/division or area), document the allocation in a signed Joint Audit Plan, and communicate it to Those Charged with Governance (TCWG).',
        'Separate vs. Joint & Several Responsibility: Each joint auditor is separately responsible only for work specifically allocated to them. However, ALL joint auditors remain jointly and severally liable for: (i) undivided/common work, (ii) common audit decisions, (iii) matters brought to notice by any co-auditor, and (iv) overall statutory & Schedule III compliance of the financial statements.',
        'Cross-Division Fraud Brought to Notice: Even if a ₹50.00 Cr fake dispatch originates in a division audited by Agarwal & Co., once it comes to Deshmukh & Associates’ notice during testing, staying silent triggers joint liability—and requires TCWG escalation plus Sec. 143(12) evaluation.',
        'Reporting Protocol (SA 299 & SA 706): When joint auditors agree on the opinion, issue ONE common Joint Audit Report ("We jointly report..."). If disagreement persists, each joint auditor issues a separate Independent Auditor’s Report referencing the other firm’s report in an Other Matter paragraph under SA 706 (never an Emphasis of Matter).',
      ],
      references: [
        'SA 299 (Revised) — Joint Audit of Financial Statements',
        'SA 706 (Revised) — Emphasis of Matter Paragraphs and Other Matter Paragraphs in the Independent Auditor’s Report',
        'SA 705 (Revised) — Modifications to the Opinion in the Independent Auditor’s Report',
        'SA 240 — The Auditor’s Responsibilities Relating to Fraud & SA 320 — Materiality',
        'Sec. 143(12), Companies Act, 2013 — Reporting of Fraud to Central Government',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate operational canteen/furnace safety records from the Division Matrix (EX-01), Joint Audit Plan (EX-02), Branch Inventory Ledger (EX-03), Bank Confirmation (EX-04), Draft Notes (EX-05), and Partner Email (EX-06).',
        level2:
          'Compare Section 2 of the Joint Audit Plan (EX-02) with Bank Confirmation Section B (EX-04) and Draft Note 28 (EX-05) alongside the Yard 6 dispatch variance in EX-03.',
        level3:
          'Flag EX-01 through EX-06. Leave EX-07 (Canteen & Bus Log) and EX-08 (ISO Safety Certificate) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Materiality at 5% of Draft PBT in EX-01, and trace who holds responsibility for Head Office Schedule III Note disclosures under EX-02.',
        level2:
          'Draft PBT is ₹400.00 Cr (EX-01). Check EX-04 Section B vs. EX-05 Note 28, then apply EX-02 Section 2 on undivided common areas.',
        level3:
          'Overall Materiality = 5% × ₹400.00 Cr = ₹20.00 Cr. The ₹35.00 Cr omitted Bank Guarantees/LCs in Note 28 sit under Undivided Common Responsibility of BOTH joint auditors.',
      },
      testing: {
        level1:
          'Adjust Draft PBT (₹400.00 Cr) for the ₹50.00 Cr unsubstantiated inventory (#IBD-904 in EX-03), update Note 28 contingent liabilities (EX-04 + EX-05), and sum total misstatements.',
        level2:
          'Adjusted PBT = ₹400.00 Cr − ₹50.00 Cr. Corrected Note 28 = ₹12.00 Cr (draft) + ₹35.00 Cr (BG-401 + LC-409). Combined misstatement = ₹50.00 Cr + ₹35.00 Cr.',
        level3:
          'Adjusted PBT = ₹350.00 Cr; Corrected Note 28 = ₹47.00 Cr; Combined Inventory + Disclosure Exposure = ₹85.00 Cr.',
      },
      confrontation: {
        level1:
          'Check EX-06: Can Partner Agarwal treat either the ₹50.00 Cr brought-to-notice fraud or the ₹35.00 Cr Note 28 omission as an isolated branch issue?',
        level2:
          'Recall SA 299 reporting rules: agree -> single common Joint Audit Report; disagree -> separate reports with an SA 706 Other Matter paragraph.',
        level3:
          'Reject clean/solo wording: pursue a common Qualified Joint Report for both ₹50.00 Cr & ₹35.00 Cr, or issue a separate Qualified Report with an SA 706 Other Matter paragraph if Agarwal refuses.',
      },
      'written-report': {
        level1:
          'Structure your note around: (1) SA 299 responsibility split (branch vs. common Note 28 + brought-to-notice #IBD-904), (2) materiality vs. ₹20.00 Cr OM, and (3) exact Joint vs. Separate wording.',
        level2:
          'Include Adjusted PBT (₹350.00 Cr), Corrected Note 28 (₹47.00 Cr / ₹35.00 Cr omission), and cite SA 706 Other Matter (not Emphasis of Matter) for separate reports.',
        level3:
          'Quote ₹20.00 Cr OM, ₹50.00 Cr #IBD-904, ₹35.00 Cr Note 28 omission (₹47.00 Cr total), Joint & Several Liability, SA 299, and SA 706 Other Matter.',
      },
    },
  },

  briefing: {
    clientName: 'Bharat Steel Ltd.',
    entityProfile:
      'Fictional Listed Steel Manufacturer · ₹3,870.00 Crore Revenue · ₹400.00 Crore Draft PBT · 4 Regional Divisions',
    roleTitle: 'Engagement Partner — Deshmukh & Associates (Joint Auditor with Agarwal & Co.)',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Beyond Inter syllabus (enrichment) — SA 299 (Revised): Joint Audit of Financial Statements',
      'SA 705 (Revised) — Modifications to the Opinion & SA 706 (Revised) — Other Matter Paragraphs',
      'SA 240 — Auditor’s Responsibilities Relating to Fraud & SA 320 — Materiality',
      'Sec. 143(12), Companies Act, 2013 — Fraud Reporting to Central Government',
    ],
    background: [
      'Beyond Inter syllabus (enrichment): Deshmukh & Associates and Agarwal & Co. are appointed joint statutory auditors of listed Bharat Steel Ltd. across four plants (North, South, East, West) generating ₹3,870.00 Crore total revenue.',
      'Alongside the interactive Division of Work Matrix, Fraud Conflict, and Joint Report selector, your working binder contains the full Division Revenue & PBT Allocation Schedule (EX-01), Signed SA 299 Joint Audit Plan (EX-02), Branch Inventory & Dispatch Reconciliation Ledger (EX-03), Consortium Bank Confirmation (EX-04), Head Office Borrowings & Draft Notes Extract (EX-05), Partner Agarwal’s Email (EX-06), and two routine plant logs.',
      'Cross-verify all branch ledgers, Head Office statutory disclosures, and Joint Audit Plan clauses to ensure no common responsibility or cross-division misstatement is missed before signing.',
    ],
    objectives: [
      'Distinguish audit-relevant allocation, bank confirmation, and branch ledger exhibits from routine plant facility logs.',
      'Calculate Overall Materiality (5% of Draft PBT [Engagement Benchmark]) and determine which areas carry separate vs. joint & several responsibility under EX-02.',
      'Quantify the Adjusted PBT after the ₹50.00 Cr fake inter-branch inventory adjustment (#IBD-904) and reconcile Head Office Note 28 commitments.',
      'Draft an SA 299 Responsibility Note & compliant Joint / Separate Audit Report wording (including SA 706 Other Matter protocol on disagreement).',
    ],
    financialSnapshot: [
      {
        label: 'Total Division Revenue',
        value: '₹3,870.00 Cr',
        sublabel: 'North + South + East + West (EX-01)',
      },
      {
        label: 'Draft PBT / Benchmark OM',
        value: '₹400.00 Cr / 5%',
        sublabel: 'Overall Materiality = 5% of Draft PBT',
      },
      {
        label: 'Head Office Borrowings',
        value: '₹420.00 Cr',
        sublabel: 'Term Loan ₹280 Cr + CC ₹140 Cr',
      },
      {
        label: 'Joint Audit Structure',
        value: '2 Joint Firms',
        sublabel: 'Deshmukh & Associates + Agarwal & Co.',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Deshmukh: "Dividing four plants on paper never absolves you of Head Office common-area disclosures or cross-branch fraud brought to your attention. Verify every bank schedule against the draft notes before agreeing on report wording."',
  },

  exhibits: [
    {
      id: 'jnt-ex-01',
      code: 'EX-01',
      title: 'Bharat Steel Ltd. — Division Revenue, Cost, Draft PBT & Risk Profile Schedule',
      category: 'Work Allocation',
      date: '02 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles all 4 divisions totaling ₹3,870.00 Cr revenue, ₹3,470.00 Cr costs, and ₹400.00 Cr Draft PBT (establishing 5% Overall Materiality = ₹20.00 Cr) alongside the risk ratings guiding balanced SA 299 allocation.',
      summary:
        'Division-level draft financial metrics and risk drivers used for SA 299 work allocation across North, South, East, and West plants.',
      unitNote: 'Amounts in ₹ Crore. Total Revenue = ₹3,870.00 Cr | Costs = ₹3,470.00 Cr | Draft PBT = ₹400.00 Cr.',
      columns: [
        { key: 'divCode', label: 'Division', type: 'text', filterable: true },
        { key: 'riskTier', label: 'Risk Tier & Driver', type: 'text', filterable: true },
        { key: 'revenueCr', label: 'Revenue (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'costCr', label: 'Operating Cost (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'pbtCr', label: 'Draft PBT (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          divCode: 'North Division',
          riskTier: 'High — ₹410 Cr raw steel & coils across 6 yards',
          revenueCr: 1240,
          costCr: 1110,
          pbtCr: 130,
        },
        {
          divCode: 'South Division',
          riskTier: 'Low — Steady PSU RTGS collections',
          revenueCr: 620,
          costCr: 555,
          pbtCr: 65,
        },
        {
          divCode: 'East Division',
          riskTier: 'Medium — Mid-year Cloud ERP cutover & stock transfers',
          revenueCr: 890,
          costCr: 805,
          pbtCr: 85,
        },
        {
          divCode: 'West Division',
          riskTier: 'High — ₹310 Cr Related-Party & export sales',
          revenueCr: 1120,
          costCr: 1000,
          pbtCr: 120,
        },
      ],
      footnote:
        'Engagement Planning Benchmark (SA 320): Overall Materiality = 5% of Total Draft PBT (₹400.00 Cr). Performance Materiality = 75% of OM.',
    },
    {
      id: 'jnt-ex-02',
      code: 'EX-02',
      title: 'Signed SA 299 Joint Audit Plan & Responsibility Allocation Protocol',
      category: 'Joint Audit Plan',
      date: '10 November 2025',
      kind: 'document',
      issuer: 'Deshmukh & Associates × Agarwal & Co. (Signed by Both Partners)',
      referenceNo: 'BSL-JAP-2025-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the contractual and SA 299 split: while branch-level testing follows plant allocation, Section 2 explicitly retains Head Office Schedule III Note disclosures (including Contingent Liabilities & Bank Guarantees), cross-division transfers, and brought-to-notice misstatements as Undivided Common Responsibility.',
      summary:
        'Executed Joint Audit Plan filed with the Audit Committee defining allocated division procedures, undivided common areas, and materiality.',
      sections: [
        {
          heading: '1. Allocated Division Testing & Materiality Thresholds',
          paragraphs: [
            '• Division-Specific Work: Routine sales vouching, plant payroll, and physical stock observation at assigned divisions are audited separately by the respective allocated joint auditor under SA 299.',
            '• Planning Materiality [Engagement Benchmark]: Overall Materiality = 5% of Consolidated/Standalone Draft PBT (₹400.00 Cr); Performance Materiality = 75% of Overall Materiality.',
          ],
        },
        {
          heading: '2. Undivided Common Areas & Joint Responsibility Protocol (SA 299)',
          paragraphs: [
            '• Statutory Financial Statement Presentation & Schedule III Notes: Both firms remain jointly responsible for overall statutory compliance, Head Office borrowing covenants, and completeness of Schedule III Notes (specifically Note 14 Borrowings and Note 28 Contingent Liabilities & Corporate Guarantees), irrespective of which regional plant utilizes the underlying credit sub-limit.',
            '• Cross-Division Transfers & Matters Brought to Notice: Any discrepancy in inter-branch dispatches or any suspected fraud identified by either firm and communicated in writing becomes a joint audit responsibility requiring coordinated Audit Committee escalation and unified or SA 706-cross-referenced reporting.',
          ],
        },
      ],
    },
    {
      id: 'jnt-ex-03',
      code: 'EX-03',
      title: 'Branch Inventory & Inter-Division Stock Dispatch Ledger (As at 31 March 2026)',
      category: 'Branch Ledgers',
      date: '04 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents all ₹935.00 Cr of book inventory across the 4 plants and isolates ₹50.00 Cr falsified in-transit voucher #IBD-904 in North Yard 6 (originating from co-auditor branch management with zero physical stock or e-way bill).',
      summary:
        'Year-end physical count vs. ERP inventory ledger across North, South, East, and West steel yards.',
      unitNote: 'Amounts in ₹ Crore. Total Book Inventory = ₹935.00 Cr | Verified = ₹885.00 Cr | Variance = ₹50.00 Cr.',
      columns: [
        { key: 'yardRef', label: 'Division / Yard', type: 'text', filterable: true },
        { key: 'bookCr', label: 'Book Stock (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'verifiedCr', label: 'Verified Physical (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'varianceCr', label: 'Shortfall (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'auditNote', label: 'ERP & Gate Verification Note', type: 'text' },
      ],
      rows: [
        {
          yardRef: 'North Division — Yards 1–5',
          bookCr: 360,
          verifiedCr: 360,
          varianceCr: 0,
          auditNote: 'Coils & billets physically weighed and reconciled cleanly',
        },
        {
          yardRef: 'North Division — Yard 6 (Inter-Branch #IBD-904)',
          bookCr: 50,
          verifiedCr: 0,
          varianceCr: 50,
          auditNote: 'Booked as Stock-in-Transit from Co-Auditor Branch; zero gate entry, forged weighbridge slip & missing e-way bill',
        },
        {
          yardRef: 'South Division — PSU Finished Yard',
          bookCr: 125,
          verifiedCr: 125,
          varianceCr: 0,
          auditNote: 'Verified physical yard count matches ERP stock ledger',
        },
        {
          yardRef: 'East Division — Mill & Scrap Yard',
          bookCr: 180,
          verifiedCr: 180,
          varianceCr: 0,
          auditNote: 'Physical yard intact; ERP log reveals Co-Auditor branch management fabricated #IBD-904 credit transfer',
        },
        {
          yardRef: 'West Division — Export & RPT Hub',
          bookCr: 220,
          verifiedCr: 220,
          varianceCr: 0,
          auditNote: 'Export port bonded stock and coil inventory confirmed clean',
        },
      ],
      footnote:
        'North Total Inventory in EX-01/BHARAT STEEL = ₹360.00 Cr + ₹50.00 Cr = ₹410.00 Cr. Removing fake #IBD-904 inventory reduces closing stock & Draft PBT by ₹50.00 Cr.',
    },
    {
      id: 'jnt-ex-04',
      code: 'EX-04',
      title: 'Consortium Bank Direct Confirmation — Borrowings & Off-Balance-Sheet Guarantees',
      category: 'Bank & Head Office',
      date: '05 April 2026',
      kind: 'document',
      issuer: 'National Steel Consortium Bank — Corporate Branch, Mumbai',
      referenceNo: 'NSCB-CONF-2026-BSL',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles Head Office fund-based borrowings (₹420.00 Cr) cleanly, while Section B exposes ₹35.00 Cr of active Bank Guarantees (BG-401 ₹20.00 Cr) & Letters of Credit (LC-409 ₹15.00 Cr) omitted from Draft Note 28 (EX-05).',
      summary:
        'Independent third-party bank confirmation received directly by the Head Office audit desk covering loans and contingent guarantees.',
      sections: [
        {
          heading: 'Section A — Fund-Based Credit Facilities Outstanding (31 March 2026)',
          paragraphs: [
            '• Senior Term Loan Facility (Ref: TL-701): ₹280.00 Crore principal balance confirmed.',
            '• Working Capital Cash Credit (Ref: CC-118): ₹140.00 Crore drawn balance confirmed. Total Fund-Based Debt = ₹420.00 Crore.',
          ],
        },
        {
          heading: 'Section B — Non-Fund Corporate Guarantees & Letters of Credit Outstanding',
          paragraphs: [
            '• Bank Guarantee BG-401 (Performance & Associate Mill Collateral): ₹20.00 Crore active as at 31 March 2026.',
            '• Irrevocable Letter of Credit LC-409 (Imported Refractory & Plant Vendor): ₹15.00 Crore outstanding as at 31 March 2026.',
            '• Total Unexpired Off-Balance-Sheet Guarantees / LCs = ₹35.00 Crore.',
          ],
        },
      ],
    },
    {
      id: 'jnt-ex-05',
      code: 'EX-05',
      title: 'Head Office General Ledger & Draft Schedule III Notes Extract (Notes 14 & 28)',
      category: 'Head Office Ledger',
      date: '06 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles Note 14 Borrowings (₹420.00 Cr) to EX-04 Section A, but Draft Note 28 discloses only ₹12.00 Cr (Tax/Excise Appeals)—omitting the ₹35.00 Cr Bank Guarantees & LCs in EX-04 Section B. Cross-checking EX-02 + EX-04 + EX-05 reveals a common-responsibility misstatement of ₹35.00 Cr (corrected total ₹47.00 Cr).',
      summary:
        'Head Office Schedule III Draft Notes comparing booked borrowings and contingent disclosures against bank confirmations.',
      unitNote: 'Amounts in ₹ Crore. Note 14 matches ₹420.00 Cr; Note 28 omits ₹35.00 Cr Guarantees/LCs.',
      columns: [
        { key: 'noteRef', label: 'Schedule III Note', type: 'text', filterable: true },
        { key: 'particulars', label: 'Disclosure Item', type: 'text', filterable: true },
        { key: 'draftCr', label: 'Draft FS (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'hoNote', label: 'Head Office Controller Note', type: 'text' },
      ],
      rows: [
        {
          noteRef: 'Note 14',
          particulars: 'Long-Term Term Loan (TL-701)',
          draftCr: 280,
          hoNote: 'Matches Consortium Bank Confirmation Section A cleanly',
        },
        {
          noteRef: 'Note 14',
          particulars: 'Cash Credit Facility (CC-118)',
          draftCr: 140,
          hoNote: 'Matches Consortium Bank Confirmation Section A cleanly',
        },
        {
          noteRef: 'Note 28',
          particulars: 'Disputed Excise & GST Appeals',
          draftCr: 12,
          hoNote: 'Supported by legal counsel letter; ₹12.00 Cr properly disclosed',
        },
        {
          noteRef: 'Note 28',
          particulars: 'Bank Guarantees (BG-401) & LCs (LC-409)',
          draftCr: 0,
          hoNote: 'Excluded from Draft Note 28 ("Issued for branch vendor imports; deferred from HO schedule")',
        },
      ],
      footnote:
        'Draft Note 28 Total = ₹12.00 Cr vs. Verified Contingent Obligations = ₹12.00 Cr + ₹35.00 Cr (EX-04 Section B).',
    },
    {
      id: 'jnt-ex-06',
      code: 'EX-06',
      title: 'Email Thread — Partner Agarwal on Branch Fraud & Note 28 Pushback',
      category: 'Co-Auditor Correspondence',
      date: '07 April 2026',
      kind: 'email',
      summary:
        'Mr. Agarwal argues that #IBD-904 belongs strictly to his branch file and that Note 28 guarantees were branch vendor sub-limits outside Deshmukh’s scope.',
      isKeyEvidence: true,
      evidenceRationale:
        'Tests SA 299 joint responsibility and reporting protocol: Mr. Agarwal pressures Deshmukh to either stay quiet or issue a clean solo report ("We Deshmukh & Associates report...") rather than modifying/referencing under SA 299 & SA 706.',
      subject: 'Bharat Steel Ltd. — Audit Sign-Off & Division Boundaries',
      thread: [
        {
          id: 'jnt-em-01',
          from: 'CA R. Agarwal <agarwal@agarwalco.in>',
          to: 'Engagement Partner, Deshmukh & Associates',
          timestamp: '07 April 2026, 17:40 IST',
          body: [
            'Colleagues,',
            'Let us not derail the Board filing over two items that fall outside your branch testing. First, the ₹50.00 Cr #IBD-904 stock entry traces back to my allocated branch—leave me to handle management quietly without an Audit Committee fraud memo.',
            'Second, the ₹35.00 Cr Bank Guarantees/LCs omitted from Note 28 relate to regional plant vendor sub-limits, not your direct division ledger. If your firm still insists on a Qualified Opinion, please do not drag Agarwal & Co. into it—just write "We (Deshmukh & Associates) report..." and sign separately without mentioning our clean report.',
            'Regards, R. Agarwal',
          ],
        },
      ],
    },
    {
      id: 'jnt-ex-07',
      code: 'EX-07',
      title: 'Plant Canteen & Employee Bus Transport Subsidy Register (FY 2025–26)',
      category: 'Routine Plant Welfare Log',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine employee welfare expense register (₹1.80 Cr cleanly vouched against contractor invoices and TDS challans) irrelevant to SA 299 inventory fraud or Schedule III Note 28 omissions.',
      summary:
        'Summary of subsidized worker meals and shift-bus contracts across Bharat Steel plants.',
      unitNote: 'Amounts in ₹ Crore. Fully reconciled to Payroll & Welfare GL.',
      columns: [
        { key: 'item', label: 'Welfare Expense', type: 'text', filterable: true },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Vouching Status', type: 'text' },
      ],
      rows: [
        { item: 'Industrial Canteen Contractor Bills (4 Plants)', amountCr: 1.15, status: 'Matched to signed coupons & TDS deducted' },
        { item: 'Shift Staff Bus Fleet Contracts', amountCr: 0.65, status: 'Matched to vendor invoices & bank NEFT' },
      ],
      footnote: 'Cleanly vouched routine expense; non-material to SA 299 dispute.',
    },
    {
      id: 'jnt-ex-08',
      code: 'EX-08',
      title: 'Annual ISO-9001 Quality & Blast Furnace Safety Calibration Certificate',
      category: 'Routine Engineering Compliance',
      date: '15 February 2026',
      kind: 'document',
      issuer: 'National Metallurgical Safety Board',
      referenceNo: 'NMSB-ISO-2026-44',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine plant engineering safety & ISO certification with zero bearing on financial statements, SA 299 division responsibility, or contingent liabilities.',
      summary:
        'Annual furnace thermometer and crane calibration compliance certificate.',
      sections: [
        {
          heading: 'Inspection Outcome',
          paragraphs: [
            'All rolling mill cranes, pressure gauges, and blast furnace sensors passed annual ISO-9001 safety calibration cleanly with zero operational non-conformities.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'jnt-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Materiality (5% of Total Draft PBT, ₹ Crore)',
      prompt:
        'Using Total Draft Profit Before Tax across all 4 divisions in EX-01 and the engagement planning benchmark in EX-01/EX-02, calculate Overall Materiality.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 20.00).',
      unitLabel: '₹ Cr',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 20,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['jnt-ex-01', 'jnt-ex-02'],
      solutionSteps:
        'Draft PBT across North (₹130 Cr) + South (₹65 Cr) + East (₹85 Cr) + West (₹120 Cr) = ₹400.00 Cr. Applying 5% × ₹400.00 Cr = ₹20.00 Cr Overall Materiality.',
      hints: {
        level1: 'Sum the Draft PBT column across all 4 divisions in EX-01.',
        level2: 'Overall Materiality = 5% × Total Draft PBT (₹400.00 Cr).',
        level3: '0.05 × 400 = ₹20.00 Cr.',
      },
    },
    {
      id: 'jnt-calc-02',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax After Writing Off #IBD-904 Fraud (₹ Crore)',
      prompt:
        'Subtract the unsubstantiated ₹50.00 Cr inter-branch inventory (#IBD-904 in EX-03) from Bharat Steel Ltd.’s ₹400.00 Cr Draft PBT to compute Adjusted PBT.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 350.00).',
      unitLabel: '₹ Cr',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 350,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['jnt-ex-01', 'jnt-ex-03'],
      solutionSteps:
        'Draft PBT (EX-01) = ₹400.00 Cr. Removing ₹50.00 Cr fake closing inventory (#IBD-904 in EX-03) reduces profit by ₹50.00 Cr -> Adjusted PBT = ₹350.00 Cr.',
      hints: {
        level1: 'Check how fake closing inventory inflates profit before tax.',
        level2: 'Adjusted PBT = Draft PBT (₹400.00 Cr) − Fake #IBD-904 Inventory (₹50.00 Cr).',
        level3: '400.00 − 50.00 = ₹350.00 Cr.',
      },
    },
    {
      id: 'jnt-calc-03',
      stage: 'testing',
      title: 'Corrected Total Contingent Liabilities for Schedule III Note 28 (₹ Crore)',
      prompt:
        'Reconcile Draft Note 28 (EX-05) with the off-balance-sheet Corporate Guarantees and Letters of Credit confirmed in EX-04 Section B to compute the corrected total Note 28 figure.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 47.00).',
      unitLabel: '₹ Cr',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 47,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['jnt-ex-04', 'jnt-ex-05'],
      solutionSteps:
        'Draft Note 28 (EX-05) discloses ₹12.00 Cr Excise/GST appeals. Adding active Bank Guarantee BG-401 (₹20.00 Cr) + LC-409 (₹15.00 Cr) from EX-04 Section B (= ₹35.00 Cr omitted) yields ₹12.00 Cr + ₹35.00 Cr = ₹47.00 Cr.',
      hints: {
        level1: 'Add EX-05 Draft Note 28 to EX-04 Section B non-fund guarantees/LCs.',
        level2: 'Total Note 28 = ₹12.00 Cr + (₹20.00 Cr + ₹15.00 Cr).',
        level3: '12.00 + 35.00 = ₹47.00 Cr.',
      },
    },
    {
      id: 'jnt-calc-04',
      stage: 'testing',
      title: 'Combined Quantified Inventory Misstatement & Disclosure Omission (₹ Crore)',
      prompt:
        'Sum the ₹50.00 Cr inventory overstatement (EX-03) and the ₹35.00 Cr omitted Bank Guarantees/LCs (EX-04 vs. EX-05) to measure total quantified reporting exposure.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 85.00).',
      unitLabel: '₹ Cr',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 85,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['jnt-ex-03', 'jnt-ex-04', 'jnt-ex-05'],
      solutionSteps:
        'Falsified Inventory #IBD-904 (₹50.00 Cr) + Omitted Bank Guarantees & LCs in Note 28 (₹35.00 Cr) = ₹85.00 Cr combined misstatement/disclosure omission (both individually above ₹20.00 Cr OM).',
      hints: {
        level1: 'Combine the two material errors across EX-03 and EX-04/EX-05.',
        level2: 'Combined Exposure = ₹50.00 Cr Inventory Fraud + ₹35.00 Cr Omitted Guarantees/LCs.',
        level3: '50.00 + 35.00 = ₹85.00 Cr.',
      },
    },
  ],

  decisions: [
    {
      id: 'jnt-dec-01',
      stage: 'risk-materiality',
      title: 'Determining Responsibility for Head Office Note 28 (EX-02, EX-04 & EX-05)',
      context:
        'EX-04 Section B confirms ₹35.00 Cr of Bank Guarantees/LCs omitted from Draft Note 28 (EX-05). Management notes these credit limits were used by regional plant vendors rather than Deshmukh’s assigned branch.',
      prompt:
        'Cross-referencing EX-02, EX-04, and EX-05, how is audit responsibility assigned for the omitted ₹35.00 Cr Note 28 disclosure?',
      options: [
        {
          id: 'opt-a',
          text: 'Undivided Common Responsibility: EX-02 Sec. 2 retains Schedule III Note 28 & statutory compliance jointly for BOTH firms, regardless of branch.',
        },
        {
          id: 'opt-b',
          text: 'Exclusive Branch Responsibility: because BG-401 and LC-409 relate to regional plant vendors, Deshmukh & Associates holds zero SA 299 responsibility for verifying Note 28 completeness.',
        },
        {
          id: 'opt-c',
          text: 'Immaterial Non-Cash Footnote: because Bank Guarantees are off-balance-sheet items with zero cash outflow, ₹35.00 Cr sits outside Overall Materiality (₹20.00 Cr) and requires no Schedule III disclosure adjustment or bank reconciliation.',
        },
        {
          id: 'opt-d',
          text: 'Head Office Prerogative: joint auditors rely solely on the Controller’s Note 28 schedule without bank checks.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['jnt-ex-02', 'jnt-ex-04', 'jnt-ex-05'],
      weight: 1.5,
      standardReference: 'SA 299 (Revised) — Undivided Common Work & Schedule III Compliance',
      debriefExplanation:
        'Cross-reading EX-02 Section 2, EX-04 Section B, and EX-05 proves that Schedule III Note 28 completeness (₹35.00 Cr Bank Guarantees & LCs, exceeding ₹20.00 Cr OM) is an Undivided Common Responsibility of BOTH joint auditors—not a siloed branch item.',
      hints: {
        level1: 'Read EX-02 Section 2 carefully before accepting the Controller’s remark in EX-05.',
        level2: 'Check whether Schedule III Notes (Note 28) are allocated to one branch or retained as Undivided Common Work.',
        level3: 'EX-02 makes Note 28 & statutory compliance joint and several responsibility for both firms.',
      },
    },
    {
      id: 'jnt-dec-02',
      stage: 'testing',
      title: 'Handling Cross-Division Stock Fraud #IBD-904 (₹50.00 Cr) Brought to Notice',
      context:
        'During Yard 6 testing (EX-03), your team uncovers ₹50.00 Cr fake in-transit stock (#IBD-904) originating from a branch audited by Agarwal & Co. Mr. Agarwal asks you (EX-06) to stay quiet and let him handle it privately.',
      prompt: 'What action is mandatory under SA 299 and statutory fraud duties?',
      options: [
        {
          id: 'opt-a',
          text: 'Notify Agarwal & Co. & AC in writing; reverse ₹50 Cr (#IBD-904, PBT ₹350 Cr); assess Sec. 143(12) fraud reporting.',
        },
        {
          id: 'opt-b',
          text: 'Keep #IBD-904 out of Deshmukh’s working papers because it originated inside Agarwal & Co.’s allocated branch under the signed division memo.',
        },
        {
          id: 'opt-c',
          text: 'Accept a post-year-end management representation promise to reverse ₹50.00 Cr during Q1 of FY 2026–27 while co-signing an unmodified FY 2025–26 joint statutory audit report.',
        },
        {
          id: 'opt-d',
          text: 'Offset ₹50 Cr stock against ₹35 Cr guarantees so ₹15 Cr falls under ₹20 Cr OM.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['jnt-ex-02', 'jnt-ex-03', 'jnt-ex-06'],
      weight: 1,
      standardReference: 'SA 299 (Matters Brought to Notice) & Sec. 143(12)',
      debriefExplanation:
        'Under SA 299, once a ₹50.00 Cr fraud in a co-auditor’s division comes to your notice, both joint auditors share joint & several responsibility. You must communicate formally to the co-auditor and TCWG, require reversal (reducing PBT to ₹350.00 Cr), and evaluate statutory fraud reporting under Sec. 143(12).',
      hints: {
        level1: 'Does branch allocation shield Deshmukh once #IBD-904 fraud is discovered?',
        level2: 'Check EX-02 Section 2 on matters brought to notice and SA 240 / Sec. 143(12).',
        level3: 'Communicate formally to Agarwal & Co. and the Audit Committee, reverse ₹50.00 Cr, and assess Sec. 143(12).',
      },
    },
    {
      id: 'jnt-dec-03',
      stage: 'confrontation',
      title: 'Responding to Partner Agarwal on Audit Report Wording (SA 299 & SA 706)',
      context:
        'In EX-06, Mr. Agarwal refuses to co-sign a Qualified Opinion and demands that if Deshmukh insists on modifying, Deshmukh should omit any reference to Agarwal & Co. and drop the Note 28 guarantee objection.',
      dialogue: [
        {
          speaker: 'CA R. Agarwal',
          role: 'Partner, Agarwal & Co. (Joint Auditor)',
          statement:
            'If you insist on qualifying over #IBD-904 and Note 28, just sign "We (Deshmukh & Associates) report..." separately and leave Agarwal & Co.’s clean report completely unmentioned!',
        },
      ],
      prompt: 'Which reporting protocol complies with SA 299 (Revised) and SA 706 (Revised)?',
      options: [
        {
          id: 'opt-a',
          text: 'Seek common Qualified Joint Report (₹50 Cr + ₹35 Cr Note 28); if refused, issue separate Qualified Report with SA 706 Other Matter referencing Agarwal & Co.',
        },
        {
          id: 'opt-b',
          text: 'Sign a separate report stating "We (Deshmukh & Associates) report..." omitting any cross-reference to Agarwal & Co., so shareholders review only your firm’s conclusion.',
        },
        {
          id: 'opt-c',
          text: 'Sign a common Unmodified (Clean) Joint Report under SA 700 and move both the ₹50.00 Cr inventory fraud and the ₹35.00 Cr Note 28 omission into an Emphasis of Matter paragraph instead of modifying the audit opinion.',
        },
        {
          id: 'opt-d',
          text: 'Drop Note 28 (₹35 Cr) in exchange for modifying only ₹25 Cr of #IBD-904.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['jnt-ex-02', 'jnt-ex-05', 'jnt-ex-06'],
      weight: 1.5,
      standardReference: 'SA 299 (Joint vs. Separate Report) & SA 706 (Other Matter Paragraph)',
      debriefExplanation:
        'Under SA 299, agreeing joint auditors issue ONE common report ("We jointly report..."). If disagreement persists, each joint auditor issues a separate report expressing its own opinion (Qualified/Adverse under SA 705) and MUST add an Other Matter paragraph under SA 706 cross-referencing the separate report issued by the other joint auditor.',
      hints: {
        level1: 'What happens under SA 299 when joint auditors agree vs. when they cannot agree on the opinion?',
        level2: 'On disagreement, can a separate report omit mentioning the co-auditor, or which SA 706 paragraph is required?',
        level3: 'Agree = common Joint Report; Disagree = separate Qualified Report + SA 706 Other Matter paragraph referencing Agarwal & Co.’s separate report.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Audit all 4 branch/Head Office sample items across EX-03, EX-04, and EX-05, flag the two material exceptions, and record Condition/Criteria/Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'jnt-smp-01',
        referenceCode: 'Yard 6 / #IBD-904',
        area: 'Branch Inventory',
        description: 'North Yard 6 Inter-Branch Stock-in-Transit (₹50.00 Cr)',
        recordedAmountLabel: '₹50.00 Cr Booked',
        vouchingResult:
          'EXCEPTION (FRAUD): Physical stock = ₹0.00 Cr; forged weighbridge slip, zero e-way bill, and ERP logs prove #IBD-904 fabricated by co-auditor branch management.',
        linkedExhibitId: 'jnt-ex-03',
        hasException: true,
      },
      {
        id: 'jnt-smp-02',
        referenceCode: 'South PSU Yard',
        area: 'Branch Inventory',
        description: 'South Division PSU Finished Steel Yard (₹125.00 Cr)',
        recordedAmountLabel: '₹125.00 Cr Booked',
        vouchingResult:
          'VERIFIED CLEAN: Physical yard count matches ERP stock ledger (₹125.00 Cr) with zero variance.',
        linkedExhibitId: 'jnt-ex-03',
        hasException: false,
      },
      {
        id: 'jnt-smp-03',
        referenceCode: 'HO Note 14',
        area: 'Head Office Debt',
        description: 'Consortium Term Loan (₹280 Cr) & Cash Credit (₹140 Cr)',
        recordedAmountLabel: '₹420.00 Cr Booked',
        vouchingResult:
          'VERIFIED CLEAN: Reconciles 100% to Consortium Bank Direct Confirmation Section A (EX-04).',
        linkedExhibitId: 'jnt-ex-04',
        hasException: false,
      },
      {
        id: 'jnt-smp-04',
        referenceCode: 'HO Note 28',
        area: 'Common Area Disclosure',
        description: 'Bank Guarantees (BG-401 ₹20 Cr) & LCs (LC-409 ₹15 Cr)',
        recordedAmountLabel: '₹0.00 Cr in Draft Note 28',
        vouchingResult:
          'EXCEPTION (OMISSION): EX-04 Section B confirms ₹35.00 Cr active guarantees/LCs omitted from EX-05 Note 28 (₹12.00 Cr vs. ₹47.00 Cr correct) under EX-02 Common Responsibility.',
        linkedExhibitId: 'jnt-ex-05',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'jnt-fnd-01',
        title: 'Finding 1 — ₹50.00 Cr Cross-Division Inventory Fraud (#IBD-904) & Joint Liability',
        prompt:
          'Document the falsified #IBD-904 stock-in-transit finding and explain why branch allocation does not shield Deshmukh & Associates.',
        conditionPlaceholder: 'State ₹50.00 Cr fake #IBD-904 inventory vs. ₹0.00 Cr physical & Adjusted PBT...',
        criteriaPlaceholder: 'Cite SA 299 (matters brought to notice), SA 240 & Sec. 143(12)...',
        effectPlaceholder: 'State PBT impact (₹400 Cr -> ₹350 Cr), TCWG escalation & modified opinion...',
        modelCondition:
          'North Yard 6 carries ₹50.00 Cr bogus stock-in-transit (#IBD-904) originating from co-auditor branch management with zero gate entry or e-way bill (EX-03), inflating Draft PBT from ₹350.00 Cr to ₹400.00 Cr.',
        modelCriteria:
          'Under SA 299, all joint auditors share joint & several responsibility for any matter/fraud brought to their notice; exceeds ₹20.00 Cr OM and triggers SA 240 / Sec. 143(12) evaluation.',
        modelEffect:
          'Reject silent deferral (EX-06); demand ₹50.00 Cr reversal, escalate formally to the Audit Committee, and modify the audit opinion if unadjusted.',
      },
      {
        id: 'jnt-fnd-02',
        title: 'Finding 2 — Undivided Common Responsibility: ₹35.00 Cr Omitted Guarantees (Note 28)',
        prompt:
          'Cross-reference EX-02, EX-04, and EX-05 to document why Note 28 omission binds both joint auditors.',
        conditionPlaceholder: 'Bridge Draft Note 28 (₹12.00 Cr) vs. EX-04 Section B (₹35.00 Cr BG/LC omitted)...',
        criteriaPlaceholder: 'Cite EX-02 Section 2 Common Work, SA 299 & Schedule III disclosure duty...',
        effectPlaceholder: 'Require Note 28 correction to ₹47.00 Cr & SA 705/SA 706 reporting action...',
        modelCondition:
          'EX-04 Section B confirms ₹35.00 Cr active Guarantees/LCs (BG-401 ₹20 Cr + LC-409 ₹15 Cr) omitted from Draft Note 28 (showing only ₹12.00 Cr; EX-05), creating a ₹35.00 Cr omission (> ₹20.00 Cr OM).',
        modelCriteria:
          'EX-02 Section 2 retains Schedule III Notes (Note 28) and statutory compliance as Undivided Common Responsibility of BOTH joint auditors under SA 299.',
        modelEffect:
          'Mandate correction of Note 28 from ₹12.00 Cr to ₹47.00 Cr; combined exposure = ₹85.00 Cr (₹50 Cr + ₹35 Cr); qualify opinion and include SA 706 Other Matter if issuing separate report.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'jnt-wq-01',
      title: 'SA 299 Responsibility Note & Audit Report Wording Memorandum — Bharat Steel Ltd.',
      prompt:
        'Prepare an Audit Partner Memorandum for the Engagement File of Bharat Steel Ltd. (FY 2025–26): (1) Explain the SA 299 split between Separate vs. Joint & Several Responsibility, specifically proving why BOTH the ₹50.00 Cr inventory fraud (#IBD-904) and the ₹35.00 Cr Note 28 Bank Guarantee omission (EX-02 + EX-04 + EX-05) are joint responsibilities; (2) Reconcile the materiality impact against ₹20.00 Cr Overall Materiality (Adjusted PBT ₹350.00 Cr; Note 28 ₹47.00 Cr); and (3) Draft compliant opening & reporting wording for BOTH outcomes—(a) a common Joint Audit Report if Agarwal & Co. concurs, and (b) a separate Independent Auditor’s Report with an SA 706 Other Matter paragraph if disagreement persists.',
      guidanceNote:
        'Include exact figures: ₹20.00 Cr OM (5% of ₹400.00 Cr PBT), ₹50.00 Cr #IBD-904 (Adjusted PBT ₹350.00 Cr), ₹35.00 Cr omitted BG/LC (Note 28 corrected to ₹47.00 Cr), ₹85.00 Cr combined exposure, SA 299, SA 705, SA 706 Other Matter (not Emphasis of Matter), and Sec. 143(12).',
      recommendedWords: '230–340 words',
      modelAnswer: [
        'SA 299 JOINT RESPONSIBILITY & AUDIT REPORT WORDING MEMORANDUM — BHARAT STEEL LTD. (FY 2025–26)',
        'Overall Materiality: ₹20.00 Crore (5% of ₹400.00 Crore Draft PBT across 4 divisions totaling ₹3,870.00 Crore revenue).',
        '1. Separate vs. Joint & Several Responsibility (EX-02, EX-03, EX-04, EX-05):',
        'Under SA 299 (Revised), each firm is separately responsible only for routine procedures in its allocated divisions. However, BOTH firms carry Joint & Several Liability for two material misstatements totaling ₹85.00 Crore:',
        '(a) ₹50.00 Crore Cross-Division Inventory Fraud (#IBD-904): Although fabricated in co-auditor Agarwal & Co.’s branch, once discovered in North Yard 6 (EX-03), it is a matter brought to notice—requiring Audit Committee escalation, reversal (Adjusted PBT = ₹350.00 Crore), and Sec. 143(12) fraud evaluation.',
        '(b) ₹35.00 Crore Omitted Contingent Liabilities (Hidden Common Area): Cross-reading EX-02 Section 2 with EX-04 Section B (BG-401 ₹20.00 Cr + LC-409 ₹15.00 Cr) and EX-05 proves Note 28 (currently ₹12.00 Cr; corrected total ₹47.00 Cr) is an Undivided Common Responsibility.',
        '2. Compliant Audit Report Wording (SA 299 / SA 705 / SA 706):',
        '• Scenario A — Common Joint Report (If Agarwal & Co. Agrees): "We (Deshmukh & Associates and Agarwal & Co.) jointly report that, except for the effects of the ₹50.00 Crore inventory misstatement and the ₹35.00 Crore non-disclosure in Note 28 described in the Basis for Qualified Opinion section, the financial statements give a true and fair view." Signed jointly by both firms.',
        '• Scenario B — Separate Report (If Disagreement Persists): Issue Deshmukh & Associates’ separate Qualified Opinion (SA 705) and insert an SA 706 Other Matter paragraph stating that Bharat Steel Ltd. was jointly audited with Agarwal & Co., who have issued a separate Independent Auditor’s Report dated [Report Date] expressing a differing opinion on the same financial statements.',
      ],
      keyTerms: [
        { term: '50.00', aliases: ['350.00', 'IBD-904'] },
        { term: '35.00', aliases: ['47.00', 'Note 28'] },
        { term: 'common responsibility', aliases: ['joint and several', 'undivided'] },
        { term: 'SA 299', aliases: ['jointly report'] },
        { term: 'Other Matter', aliases: ['SA 706', 'separate'] },
      ],
      rubric: [
        {
          id: 'jnt-r1',
          criterion: 'Separate vs. Joint & Several Responsibility Analysis (SA 299)',
          detail:
            'Explains why allocated branch testing is separate, while #IBD-904 (brought to notice) and Note 28 (EX-02 Undivided Common Responsibility) bind both firms.',
          maxPoints: 7,
        },
        {
          id: 'jnt-r2',
          criterion: 'Accurate Materiality & Financial Quantification',
          detail:
            'Quotes ₹20.00 Cr OM, ₹50.00 Cr inventory fraud (Adjusted PBT ₹350.00 Cr), ₹35.00 Cr omitted guarantees (Note 28 = ₹47.00 Cr), and ₹85.00 Cr total exposure.',
          maxPoints: 6,
        },
        {
          id: 'jnt-r3',
          criterion: 'Compliant Common Joint Audit Report Wording (SA 299 / SA 705)',
          detail:
            'Drafts "We (Deshmukh & Associates and Agarwal & Co.) jointly report..." with Qualified Opinion basis for unadjusted fraud/omission.',
          maxPoints: 6,
        },
        {
          id: 'jnt-r4',
          criterion: 'Separate Report & SA 706 Other Matter Protocol on Disagreement',
          detail:
            'Specifies separate Qualified Report plus an SA 706 Other Matter paragraph referencing Agarwal & Co.’s separate report (never silent omission or EoM).',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Address both ₹50.00 Cr #IBD-904 and the ₹35.00 Cr Note 28 common-area omission, then give exact wording for Agreement vs. Disagreement.',
        level2:
          'Show Adjusted PBT (₹350.00 Cr), Note 28 corrected total (₹47.00 Cr), "We jointly report...", and the SA 706 Other Matter cross-reference.',
        level3:
          'Include ₹20.00 Cr OM, ₹50.00 Cr fraud, ₹35.00 Cr omitted BG/LC (₹47.00 Cr), Common Responsibility (EX-02), SA 299, SA 705, and SA 706 Other Matter.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'jnt-iss-01',
      title: 'Cross-Exhibit Twist — Undivided Common Responsibility for ₹35.00 Cr Note 28 Omission',
      summary:
        'Cross-checked EX-02 Section 2 (Signed Joint Audit Plan) with EX-04 Section B (₹35.00 Cr Bank Guarantees & LCs) and EX-05 (Draft Note 28 showing only ₹12.00 Cr) to prove that Head Office Schedule III disclosures (corrected total ₹47.00 Cr) carry Joint & Several Liability for both auditors.',
      provingExhibitIds: ['jnt-ex-02', 'jnt-ex-04', 'jnt-ex-05'],
      standardReference: 'SA 299 (Revised) — Undivided Common Work & Statutory Disclosures',
      detectionCalculationIds: ['jnt-calc-03', 'jnt-calc-04'],
      detectionDecisionIds: ['jnt-dec-01'],
      detectionRequiredExhibitIds: ['jnt-ex-02', 'jnt-ex-04', 'jnt-ex-05'],
    },
    {
      id: 'jnt-iss-02',
      title: '₹50.00 Cr Cross-Division Inventory Fraud (#IBD-904) Brought to Notice',
      summary:
        'Identified ₹50.00 Cr fake in-transit stock (#IBD-904 in EX-03), quantified Adjusted PBT at ₹350.00 Cr against ₹20.00 Cr Overall Materiality, and rejected Agarwal’s request for silent deferral under SA 299 & Sec. 143(12).',
      provingExhibitIds: ['jnt-ex-02', 'jnt-ex-03'],
      standardReference: 'SA 299 (Matters Brought to Notice) & Sec. 143(12)',
      detectionCalculationIds: ['jnt-calc-01', 'jnt-calc-02'],
      detectionDecisionIds: ['jnt-dec-02'],
    },
    {
      id: 'jnt-iss-03',
      title: 'Compliant Joint vs. Separate Audit Report Protocol (SA 299 & SA 706)',
      summary:
        'Refused silent solo wording ("We Deshmukh & Associates report...") in EX-06; enforced common Qualified Joint Report wording when agreeing, or separate Qualified Report with an SA 706 Other Matter paragraph referencing the co-auditor’s separate report on disagreement.',
      provingExhibitIds: ['jnt-ex-02', 'jnt-ex-06'],
      standardReference: 'SA 299 (Revised), SA 705 & SA 706 (Other Matter Paragraph)',
      detectionDecisionIds: ['jnt-dec-03'],
    },
  ],

  followUpQuestions: [
    {
      id: 'jnt-fu-01',
      question:
        'Under SA 299 (Revised), in which specific situations do joint auditors carry joint and several responsibility despite having a signed Division of Work plan?',
      standardReference: 'SA 299 (Revised) — Joint & Several Responsibility Areas',
      suggestedAnswer:
        'All joint auditors are jointly and severally responsible for: (1) audit work not divided among them (undivided/common areas such as Head Office Schedule III Note 28 disclosures in EX-02), (2) decisions taken by all joint auditors under common agreement regarding nature, timing, and extent of procedures, (3) matters brought to the notice of the joint auditors by any one of them and on which there is agreement, and (4) examining that the financial statements comply with statutory and disclosure requirements.',
    },
    {
      id: 'jnt-fu-02',
      question:
        'While auditing North Division, your team discovers a ₹50.00 Cr falsified inter-branch voucher (#IBD-904) perpetrated by management of a branch allocated to Agarwal & Co. Can you rely on the signed division memo to stay silent?',
      standardReference: 'SA 299 (Matters Brought to Notice), SA 240 & Sec. 143(12)',
      suggestedAnswer:
        'No. Once a material misstatement or fraud comes to your knowledge during the audit—even if it originates in the co-auditor’s allocated branch—it becomes a matter brought to notice under SA 299. You must communicate it formally in writing to the co-auditor and Those Charged with Governance (Audit Committee), require adjustment (reducing PBT from ₹400.00 Cr to ₹350.00 Cr), and evaluate statutory fraud reporting under Sec. 143(12) of the Companies Act, 2013.',
    },
    {
      id: 'jnt-fu-03',
      question:
        'How should Bharat Steel Ltd.’s joint auditors format their Independent Auditors’ Report if they disagree on whether to qualify the financial statements for the ₹50.00 Cr fraud and ₹35.00 Cr omitted guarantees?',
      standardReference: 'SA 299 (Revised), SA 705 & SA 706 (Other Matter Paragraph)',
      suggestedAnswer:
        'When joint auditors reach agreement, they issue a single common Joint Audit Report ("We jointly report..."). However, when disagreement persists, SA 299 states that a joint auditor is not bound by the majority view and each firm must issue a separate Independent Auditor’s Report expressing its own opinion (Qualified/Adverse under SA 705), accompanied by an Other Matter paragraph under SA 706 (Revised) specifically referring to the separate audit report issued by the other joint auditor.',
    },
  ],
};
