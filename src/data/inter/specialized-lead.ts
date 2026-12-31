import type { InterCaseDefinition } from './types';

export const SPECIALIZED_LEAD_EXTENSION: InterCaseDefinition = {
  id: 'specialized-lead',
  clientId: 'lead',
  caseCode: 'INT-LEAD-EXT',
  mode: 'inter',
  title: 'Kaveri Group — SA 600 Lead Auditor & Consolidation File',
  subtitle:
    'Beyond Inter syllabus (enrichment) · Group Audit Instructions, Component Memos, Intercompany Ledger & SA 600 Oversight',
  auditType: 'Beyond Inter syllabus (enrichment) · SA 600 Group Consolidation Audit (FY 2025–26)',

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
      title: 'SA 600 Group Audit Recap — Principal Auditor, Policy Alignment & Consolidation',
      penaltyPoints: 3,
      summary:
        'Beyond Inter syllabus (enrichment): Core principles governing how the Principal Auditor directs Component Auditors, aligns Group accounting policies, verifies intercompany eliminations, and tests subsequent-event completeness.',
      keyPoints: [
        'Group Accounting Policy Alignment (SA 600 & Ind AS 110 / AS 21): All subsidiaries consolidated into Group financial statements must apply uniform Group policies. Prohibited methods such as LIFO (`Ind AS 2 / AS 2`) or pre-dispatch PO revenue (`Ind AS 115 / AS 9`) cannot be accepted even if local management approves them.',
        'Intercompany Eliminations & Unrealised Profit: Intra-group sales/purchases and reciprocal balances must be eliminated in full, and unrealised profit embedded in closing group inventory must be removed from Consolidated PBT and Inventory.',
        'Independent Corroboration of "Clean" Clearance Memos: A Principal Auditor cannot blindly accept a component auditor’s representation of "NIL contingencies or subsequent events" when Group intercompany cash transfers or legal registers indicate post-year-end events.',
        'Non-Adjusting Subsequent Events & Going Concern Terminology: Material events arising after 31 March require transparent Note disclosure (`Ind AS 10 / AS 4` & `Ind AS 37 / AS 29`). If a separate going-concern uncertainty ever arises, it is reported under Material Uncertainty Related to Going Concern (`SA 570`)—never as an Emphasis of Matter (`SA 706`).',
      ],
      references: [
        'SA 600 — Using the Work of Another Auditor',
        'SA 560 — Subsequent Events & SA 705 — Modifications to the Opinion',
        'SA 706 — Emphasis of Matter and Other Matter Paragraphs (Other Matter for component split)',
        'Ind AS 2 / AS 2 (Inventory Cost Formulas) & Ind AS 115 / AS 9 (Revenue Recognition)',
        'Ind AS 110 / AS 21 (Consolidation Eliminations) & Ind AS 10 / AS 4, Ind AS 37 / AS 29',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate group-wide CSR and staff PF/Fire-NOC compliance registers from the Group Audit Instructions (EX-01), Component Clearance Memos (EX-02), Intercompany Ledger (EX-03), Legal Summary (EX-04), Costing/Dispatch Logs (EX-05), and CFO/Component Emails (EX-06).',
        level2:
          'Check EX-02 carefully alongside EX-03 and EX-04—especially whether every subsidiary’s clearance memo aligns with early-April Group cash movements and legal notices.',
        level3:
          'Flag EX-01 through EX-06. Leave EX-07 (CSR Compliance Report) and EX-08 (Staff PF & Fire-NOC Register) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Sum Standalone Draft PBT across Parent and all 3 subsidiaries in EX-01, and apply the Group Overall Materiality percentage benchmark stated in EX-01.',
        level2:
          'Draft Group PBT = ₹23.00 + ₹7.80 + ₹5.00 + ₹4.20 = ₹40.00 Cr. Group OM benchmark = 5% of Draft PBT.',
        level3:
          'Group Overall Materiality = 5% × ₹40.00 Cr = ₹2.00 Crore.',
      },
      testing: {
        level1:
          'Check three items across EX-02, EX-03, and EX-05: (1) Sub A LIFO-to-Weighted-Average inventory difference, (2) Sub B pre-dispatch PO revenue reversal, and (3) unrealised profit on Parent’s unsold intercompany yarn stock (20% margin on ₹1.50 Cr).',
        level2:
          'Sub A stock uplift = ₹12.60 − ₹11.40 = +₹1.20 Cr. Sub B reversal = −₹4.80 Cr. Unrealised profit = 20% × ₹1.50 Cr = −₹0.30 Cr.',
        level3:
          'Total Eliminated Intercompany Revenue = ₹6.50 + ₹3.20 = ₹9.70 Cr; Unrealised Stock Profit = ₹0.30 Cr; Adjusted Consolidated PBT = ₹40.00 + ₹1.20 − ₹4.80 − ₹0.30 = ₹36.10 Crore.',
      },
      confrontation: {
        level1:
          'Evaluate CFO Nair’s "net-off" suggestion AND Component Partner Iyer’s claim that a 31 March audit cut-off excuses ignoring a 06 April ₹9.60 Cr notice before signing on 18 April.',
        level2:
          'Sub A (+₹1.20 Cr) and Sub B (−₹4.80 Cr) violate mandatory accounting standards separately and cannot be netted; under SA 560, subsequent events up to the audit report/clearance date (18 April) must be evaluated and disclosed.',
        level3:
          'Reject both excuses: issue formal SA 600 restatement instructions to Sub A & Sub B, demand updated SA 560 / Ind AS 37 review & disclosure from Iyer & Menon (Sub C), and include an Other Matter paragraph / qualification if unresolved.',
      },
      'written-report': {
        level1:
          'Structure into (1) Component Audit Instructions under SA 600 (Sub A, Sub B, Sub C), (2) Consolidated Revenue & PBT Bridge (₹295.00 Cr → ₹280.50 Cr; ₹40.00 Cr → ₹36.10 Cr), and (3) Group Reporting Conclusion.',
        level2:
          'Cite exact figures: +₹1.20 Cr (Sub A), −₹4.80 Cr & ₹0.48 Cr advance (Sub B), ₹9.70 Cr eliminations + ₹0.30 Cr unrealised profit, and ₹9.60 Cr / ₹2.40 Cr Sub C customs notice.',
        level3:
          'Ensure Sub A (LIFO ban), Sub B (PO revenue & contract liability), Sub C (omitted ₹9.60 Cr contingency / KH-IC-904 ₹2.40 Cr), ₹36.10 Cr Adjusted PBT, and SA 600 / SA 560 / SA 705 / SA 706 Other Matter are explicitly addressed.',
      },
    },
  },

  briefing: {
    clientName: 'Kaveri Holdings Ltd. & Subsidiaries (Kaveri Group)',
    entityProfile:
      'Fictional Textile, Retail & Warehousing Conglomerate · ₹295.00 Cr Combined Standalone Revenue · ₹40.00 Cr Draft Group PBT',
    roleTitle: 'Lead Audit Partner (Principal Auditor) — Deshmukh & Associates',
    reportingPeriod: 'FY 2025–26 Consolidated Financial Statements (Year Ended 31 March 2026)',
    applicableStandards: [
      'Beyond Inter syllabus (enrichment) — SA 600: Using the Work of Another Auditor',
      'SA 560 — Subsequent Events, SA 705 — Modifications & SA 706 — Other Matter Paragraph',
      'Ind AS 2 / AS 2 (Inventory), Ind AS 115 / AS 9 (Revenue) & Ind AS 110 / AS 21 (Consolidation)',
      'Ind AS 10 / AS 4 (Events After Reporting Period) & Ind AS 37 / AS 29 (Contingencies)',
    ],
    background: [
      'Beyond Inter syllabus (enrichment): Deshmukh & Associates serves as Principal Auditor of Kaveri Holdings Ltd. (Parent), while three independent CA firms audit the subsidiaries: Patel & Joshi (Kaveri Fabrics South Ltd. — Sub A), Deshpande & Verma (Kaveri Retail Outlets Ltd. — Sub B), and Iyer & Menon (Kaveri Logistics & Warehousing Ltd. — Sub C).',
      'Your consolidation file contains the Principal Auditor’s Group Audit Instructions (EX-01), all Component Auditors’ Clearance Memos (EX-02), the Group Intercompany Ledger & Consolidation Reconciliation Schedule (EX-03), the Legal Counsel & Regulatory Compliance Summary (EX-04), ERP Stock Costing & Dispatch Gate Logs (EX-05), Management & Partner Emails (EX-06), plus two routine group compliance schedules.',
      'Cross-verify all component clearance memos against intercompany schedules, costing/dispatch records, and legal notices before approving Group consolidation entries or signing the Principal Auditor’s Report.',
    ],
    objectives: [
      'Establish Group Overall Materiality (`5%` benchmark) and isolate component policy departures across EX-01, EX-02, and EX-05.',
      'Reconcile intercompany sales, freight, reciprocal balances, and unrealised inventory profit in EX-03.',
      'Cross-reference component clearance declarations in EX-02 against EX-03 and EX-04 to confirm completeness of subsequent-event and contingency reporting.',
      'Draft formal SA 600 Instructions to Component Auditors and a Consolidated Adjustment Summary reconciling Draft PBT to Adjusted Group PBT.',
    ],
    financialSnapshot: [
      {
        label: 'Combined Standalone Revenue',
        value: '₹295.00 Cr',
        sublabel: 'Parent ₹140 + Sub A ₹64 + Sub B ₹52 + Sub C ₹39',
      },
      {
        label: 'Draft Group PBT',
        value: '₹40.00 Cr',
        sublabel: 'Parent ₹23.0 + Sub A ₹7.8 + Sub B ₹5.0 + Sub C ₹4.2',
      },
      {
        label: 'Group OM Benchmark',
        value: '5% of Draft PBT',
        sublabel: 'Component Materiality: Sub A ₹1.20 · B ₹1.00 · C ₹0.80 Cr',
      },
      {
        label: 'Clearance Cut-Off Date',
        value: '18 April 2026',
        sublabel: 'SA 560 subsequent-event window through sign-off',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Deshmukh: "Do not treat Component Clearance Memos as rubber stamps. Reconcile every intercompany balance, check every policy departure against Group Instructions, and compare what each component auditor claims with what Group cash and legal ledgers actually show."',
  },

  exhibits: [
    {
      id: 'lead-ex-01',
      code: 'EX-01',
      title: 'Principal Auditor’s Group Audit Instructions & Standalone Financial Summary',
      category: 'Group Audit Instructions',
      date: '20 March 2026',
      kind: 'document',
      issuer: 'Deshmukh & Associates — Group Engagement Team (Principal Auditor)',
      referenceNo: 'SA600-KHL-INST-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Sets Group Overall Materiality at 5% of Draft Group PBT (`5% × ₹40.00 Cr = ₹2.00 Cr`), Component Materiality limits (`₹1.20 Cr`, `₹1.00 Cr`, `₹0.80 Cr`), mandatory FIFO/Weighted Average inventory policy (`Ind AS 2`), dispatch-based revenue cut-off (`Ind AS 115`), full intercompany elimination (`Ind AS 110`), and mandatory reporting of all subsequent events/contingencies through `18 April 2026`.',
      summary:
        'Formal SA 600 Group Audit Instructions issued to Patel & Joshi, Deshpande & Verma, and Iyer & Menon covering materiality, uniform Group policies, and reporting timelines.',
      sections: [
        {
          heading: '1. Group Composition & Standalone Draft Figures (FY 2025–26)',
          paragraphs: [
            '• Kaveri Holdings Ltd. (Parent — Deshmukh & Associates): Revenue ₹140.00 Cr | Draft PBT ₹23.00 Cr | Assets ₹110.00 Cr.',
            '• Kaveri Fabrics South Ltd. (Sub A — Patel & Joshi, CAs): Revenue ₹64.00 Cr | Draft PBT ₹7.80 Cr | Assets ₹38.00 Cr.',
            '• Kaveri Retail Outlets Ltd. (Sub B — Deshpande & Verma, CAs): Revenue ₹52.00 Cr | Draft PBT ₹5.00 Cr | Assets ₹29.00 Cr.',
            '• Kaveri Logistics & Warehousing Ltd. (Sub C — Iyer & Menon, CAs): Revenue ₹39.00 Cr | Draft PBT ₹4.20 Cr | Assets ₹24.00 Cr.',
            '• Combined Standalone Totals (Pre-Elimination): Revenue ₹295.00 Cr | Draft PBT ₹40.00 Cr | Assets ₹201.00 Cr.',
          ],
        },
        {
          heading: '2. Materiality & Mandatory Group Accounting Policies (SA 600)',
          paragraphs: [
            '• Group Materiality: Group Overall Materiality is set at 5% of Consolidated Draft PBT (Engagement Benchmark). Component Materiality ceilings assigned: Sub A ₹1.20 Cr, Sub B ₹1.00 Cr, Sub C ₹0.80 Cr.',
            '• Mandatory Uniform Policies: (a) Inventories must be valued on FIFO or Weighted Average Cost (`Ind AS 2 / AS 2`—LIFO strictly prohibited); (b) Revenue from sale of goods is recognized only upon transfer of control / physical dispatch (`Ind AS 115 / AS 9`), never on PO receipt; (c) Intercompany sales, balances, and unrealised inventory profits eliminate under `Ind AS 110 / AS 21`; (d) All subsequent events, legal notices, and contingent liabilities arising through 18 April 2026 must be reported to the Principal Auditor (`SA 560`).',
          ],
        },
      ],
    },
    {
      id: 'lead-ex-02',
      code: 'EX-02',
      title: 'Component Auditors’ Signed Clearance Memos (Sub A, Sub B & Sub C)',
      category: 'Component Memos',
      date: '16–18 April 2026',
      kind: 'document',
      issuer: 'Patel & Joshi · Deshpande & Verma · Iyer & Menon',
      referenceNo: 'COMP-MEMO-PACK-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes Sub A’s prohibited LIFO inventory policy (`₹11.40 Cr`), Sub B’s premature PO revenue recognition (`₹4.80 Cr`), AND records Sub C’s explicit 18 April 2026 declaration of "NIL pending litigation, contingent liabilities, or material subsequent events"—which contradicts EX-03 & EX-04.',
      summary:
        'Clearance memoranda submitted by all three subsidiary component audit firms declaring standalone compliance and subsequent-event status.',
      sections: [
        {
          heading: 'Component Memo A — Kaveri Fabrics South Ltd. (Patel & Joshi, CAs · 16 April 2026)',
          paragraphs: [
            '• Standalone Audited Summary: Revenue ₹64.00 Cr | PBT ₹7.80 Cr | Total Assets ₹38.00 Cr.',
            '• Key Accounting Policy Note: Finished cotton fabric inventory (`₹11.40 Cr`) has been valued using the LIFO (Last-In, First-Out) cost formula due to rising raw cotton prices during Q4. Intercompany fabric sales to Kaveri Holdings Ltd. total ₹6.50 Cr (reconciled).',
            '• Clearance Assertion: "Unmodified component clearance issued; NIL pending litigation or post-year-end contingencies."',
          ],
        },
        {
          heading: 'Component Memo B — Kaveri Retail Outlets Ltd. (Deshpande & Verma, CAs · 17 April 2026)',
          paragraphs: [
            '• Standalone Audited Summary: Revenue ₹52.00 Cr | PBT ₹5.00 Cr | Total Assets ₹29.00 Cr.',
            '• Key Accounting Policy Note: Revenue of ₹4.80 Cr was recognized on 30 March 2026 upon receipt of firm corporate Purchase Orders and 10% customer cash advance (`₹0.48 Cr`), though packed goods remain in our warehouse pending dispatch in mid-April (goods included in physical count; zero COGS charged).',
            '• Clearance Assertion: "Unmodified component clearance issued; mall CAM dispute ₹0.06 Cr adequately provided."',
          ],
        },
        {
          heading: 'Component Memo C — Kaveri Logistics & Warehousing Ltd. (Iyer & Menon, CAs · 18 April 2026)',
          paragraphs: [
            '• Standalone Audited Summary: Revenue ₹39.00 Cr | PBT ₹4.20 Cr | Total Assets ₹24.00 Cr.',
            '• Key Accounting Policy Note: Consumables valued on Weighted Average Cost (`Ind AS 2`); ROU warehouse leases capitalized (`Ind AS 116`); intercompany freight and warehousing of ₹3.20 Cr billed to Kaveri Holdings Ltd. confirmed in full.',
            '• Clearance Assertion: "Clean Unmodified Clearance Memo submitted. Bank confirmations 100% agreed as of 31 March 2026. We confirm NIL pending litigation, contingent liabilities, regulatory disputes, or material subsequent events up to 18 April 2026."',
          ],
        },
      ],
    },
    {
      id: 'lead-ex-03',
      code: 'EX-03',
      title: 'Group Intercompany Ledger, Profit-in-Stock & April Transfer Schedule',
      category: 'Intercompany Ledger',
      date: '20 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles intercompany revenue eliminations (`₹6.50 Cr + ₹3.20 Cr = ₹9.70 Cr`), reciprocal payables (`₹2.50 Cr`), unrealised profit in Parent’s unsold closing fabric stock (`20% × ₹1.50 Cr = ₹0.30 Cr`), AND records Voucher `KH-IC-904` on 08 April 2026 (`₹2.40 Cr` emergency transfer from Parent to Sub C for "Provisional Security Deposit — Bonded Unit #3").',
      summary:
        'Complete reconciliation of intra-group revenue, closing inventory margins, year-end receivables/payables, and early-April cash advances.',
      unitNote: 'All figures in ₹ Crore. Parent and subsidiary books reconciled.',
      columns: [
        { key: 'ref', label: 'Ref / Date', type: 'text', filterable: true },
        { key: 'parties', label: 'Group Entities', type: 'text', filterable: true },
        { key: 'nature', label: 'Transaction & Margin / Stock Detail', type: 'text' },
        { key: 'amtCr', label: 'Value (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          ref: 'IC-TRD-01 (FY26)',
          parties: 'Sub A (Kaveri Fabrics) → Parent',
          nature: 'Intra-group grey fabric sales billed at 20% profit margin on selling price; ₹1.50 Cr remains unsold in Parent closing stock',
          amtCr: 6.5,
        },
        {
          ref: 'IC-LOG-02 (FY26)',
          parties: 'Sub C (Kaveri Logistics) → Parent',
          nature: 'Intra-group warehousing & coastal freight billed (100% expensed by Parent; zero inventory capitalization)',
          amtCr: 3.2,
        },
        {
          ref: 'IC-BAL-A (31 Mar)',
          parties: 'Parent Payable ↔ Sub A Receivable',
          nature: 'Year-end intercompany trade balance agreed without difference',
          amtCr: 1.8,
        },
        {
          ref: 'IC-BAL-C (31 Mar)',
          parties: 'Parent Payable ↔ Sub C Receivable',
          nature: 'Year-end intercompany freight balance agreed without difference',
          amtCr: 0.7,
        },
        {
          ref: 'KH-IC-904 (08 Apr)',
          parties: 'Parent → Sub C (Kaveri Logistics)',
          nature: 'Post-year-end emergency advance wired to Sub C: "Provisional Security Deposit — Bonded Unit #3"',
          amtCr: 2.4,
        },
      ],
      footnote:
        'Total Intra-Group Revenue = ₹6.50 + ₹3.20 = ₹9.70 Cr. Total 31 March Reciprocal Balances = ₹1.80 + ₹0.70 = ₹2.50 Cr.',
    },
    {
      id: 'lead-ex-04',
      code: 'EX-04',
      title: 'Company Secretary & Legal Counsel Litigation & Regulatory Summary',
      category: 'Legal & Regulatory Register',
      date: '22 April 2026',
      kind: 'document',
      issuer: 'Office of the Group Company Secretary & Legal Counsel',
      referenceNo: 'CS-LGL-2026-Q4',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking this 22 April Legal Register against EX-02 & EX-03 uncovers the hidden omission: Sub C received a ₹9.60 Cr Customs/DRI attachment & penalty notice on 06 April 2026 shutting Bonded Warehouse #3 (42% of Sub C revenue) and paid ₹2.40 Cr deposit via KH-IC-904, yet Iyer & Menon’s 18 April memo declared NIL litigation or subsequent events.',
      summary:
        'Consolidated Group legal notice tracker and regulatory compliance summary prepared for the Audit Committee up to 22 April 2026.',
      sections: [
        {
          heading: 'Active Notices Across Group Entities (Status as on 22 April 2026)',
          paragraphs: [
            '• Kaveri Holdings Ltd. (Parent): Two minor labour tribunal wage claims totalling ₹0.04 Cr; full provision carried in Parent books.',
            '• Kaveri Fabrics South Ltd. (Sub A): Zero regulatory or tax litigation notices on file.',
            '• Kaveri Retail Outlets Ltd. (Sub B): One mall Common Area Maintenance reconciliation dispute of ₹0.06 Cr; accrued in Sub B books.',
            '• Kaveri Logistics & Warehousing Ltd. (Sub C) — Notice DRI/CUS/MUM/2026/418 (Dated 06 April 2026): Directorate of Revenue Intelligence / Customs issued a ₹9.60 Cr customs duty & penalty order over misdeclared third-party cargo and sealed Bonded Warehouse #3 (`42%` of Sub C’s annual revenue) pending adjudication. Sub C paid a ₹2.40 Cr provisional security deposit on 08 April 2026 (`KH-IC-904`). Note: Sub C local management instructed legal staff not to circulate the file before appellate stay filing.',
          ],
        },
      ],
    },
    {
      id: 'lead-ex-05',
      code: 'EX-05',
      title: 'ERP Costing Bridge (Sub A), Dispatch Gate Register (Sub B) & SA 600 Checklist',
      category: 'Subsidiary Working Papers',
      date: '19 April 2026',
      kind: 'document',
      issuer: 'Group Financial Controller & Lead Audit Senior',
      referenceNo: 'WP-CONSOL-SUB-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides exact adjustment figures: Sub A Weighted Average Cost valuation is ₹12.60 Cr vs. ₹11.40 Cr LIFO (`+₹1.20 Cr`), and Sub B’s 30 March PO invoices (`₹4.80 Cr`) had zero outbound gate passes (`₹0.48 Cr` advance to reclassify as Contract Liability).',
      summary:
        'Supporting inventory costing bridge, factory warehouse gate-dispatch logs, and Principal Auditor quality-review notes.',
      sections: [
        {
          heading: '1. Kaveri Fabrics South Ltd. (Sub A) — Cotton Yarn & Cloth ERP Costing',
          paragraphs: [
            '• Physical Closing Quantity: 92,000 kg finished textile bales (verified cleanly at 31 March count).',
            '• Valuation under LIFO (booked in Draft FS): ₹11.40 Cr | Valuation under Weighted Average Cost (Group Policy `Ind AS 2`): ₹12.60 Cr | NRV: ₹14.10 Cr. Difference = +₹1.20 Cr understatement of Inventory and PBT under LIFO.',
          ],
        },
        {
          heading: '2. Kaveri Retail Outlets Ltd. (Sub B) — 30 March Dispatch Gate Log',
          paragraphs: [
            '• Invoices `KRO/25-26/8810–8814` (`₹4.80 Cr`): Billed solely against signed POs and 10% cash advance (`₹0.48 Cr`, leaving ₹4.32 Cr booked in Trade Receivables). Security gate log confirms goods left the warehouse only on 09–11 April 2026. Because physical stock remained inside closing inventory (zero COGS booked), reversing the ₹4.80 Cr premature sale reduces both Consolidated Revenue and PBT by ₹4.80 Cr and reclassifies ₹0.48 Cr cash to Contract Liability.',
          ],
        },
        {
          heading: '3. Component Auditor Review Notes (SA 600 Oversight)',
          paragraphs: [
            '• Patel & Joshi (Sub A) & Deshpande & Verma (Sub B) verified arithmetic schedules accurately but failed to flag deviations from Group Audit Instructions (`EX-01`).',
            '• Iyer & Menon (Sub C) completed 31 March bank confirmations, lease verification, and standard year-end clearance checklists on file before 18 April sign-off.',
          ],
        },
      ],
    },
    {
      id: 'lead-ex-06',
      code: 'EX-06',
      title: 'Email Correspondence — Group CFO Rajesh Nair & Component Partner CA Iyer',
      category: 'Audit Correspondence',
      date: '23 April 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures CFO Nair’s improper net-off plea (`+₹1.20 Cr` vs `-₹4.80 Cr`) and CA Iyer’s mistaken 31 March cut-off defence for omitting the 06 April ₹9.60 Cr customs order before his 18 April clearance signature.',
      summary:
        'Written exchanges with Group CFO and Sub C Component Auditor contesting SA 600 restatement and subsequent-event obligations.',
      subject: 'Re: Kaveri Group FY26 Consolidation — Component Memos & April Notices',
      thread: [
        {
          id: 'lead-em-01',
          from: 'Rajesh Nair, Group CFO <r.nair@kaverigroup.in>',
          to: 'Lead Audit Partner, Deshmukh & Associates',
          cc: 'CA Iyer (Iyer & Menon)',
          timestamp: '23 April 2026, 10:15 IST',
          body: [
            'Dear Team,',
            'Patel & Joshi say Sub A’s ₹1.20 Cr LIFO difference equals Component Materiality, and Deshpande & Verma’s ₹4.80 Cr March invoices were backed by binding POs anyway—can we net the adjustments or leave standalone subsidiary accounts untouched and keep our ₹40.00 Cr Draft PBT intact?',
            'Also, Sub C’s ₹9.60 Cr customs order happened on 06 April 2026—after 31 March—so it has nothing to do with FY 2025–26 financial statements or Iyer & Menon’s clean memo.',
          ],
        },
        {
          id: 'lead-em-02',
          from: 'CA Iyer, Partner <iyer@iyermenonca.in>',
          to: 'Lead Audit Partner, Deshmukh & Associates',
          timestamp: '23 April 2026, 11:05 IST',
          body: [
            'Yes—we finished our 31 March bank confirmations and relied on management’s representation letter when we signed our clearance memo on 18 April. Since 06 April falls in FY 2026–27, we did not audit April legal notices or the ₹2.40 Cr transfer from Parent.',
          ],
        },
      ],
    },
    {
      id: 'lead-ex-07',
      code: 'EX-07',
      title: 'Consolidated Group CSR & Skill-Development Compliance Report (FY 2025–26)',
      category: 'Routine Statutory Compliance',
      date: '15 April 2026',
      kind: 'document',
      issuer: 'Kaveri Group CSR Committee',
      referenceNo: 'CSR-KHL-2026',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine CSR compliance note (₹0.82 Cr disbursed vs. ₹0.80 Cr statutory target across verified skill centres) with zero consolidation or SA 600 error.',
      summary:
        'Annual CSR expenditure compliance certificate across Kaveri Holdings and textiles units.',
      sections: [
        {
          heading: 'CSR Spend Summary',
          paragraphs: [
            'Statutory 2% average net-profit CSR obligation (`₹0.80 Cr`) was exceeded cleanly with ₹0.82 Cr disbursed directly to registered weaving-skill institutes (`Form CSR-2` filing ready).',
          ],
        },
      ],
    },
    {
      id: 'lead-ex-08',
      code: 'EX-08',
      title: 'Group Employee Provident Fund (EPFO) & Fire-Safety NOC Renewal Schedule',
      category: 'Routine Admin Compliance',
      date: '14 April 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine HR/safety register confirming timely monthly EPFO challan deposits and valid factory Fire NOCs across all four Group units; unrelated to SA 600 consolidation misstatements.',
      summary:
        'Monthly EPFO remittance compliance and municipal fire-safety renewal log.',
      unitNote: 'All units compliant within statutory due dates.',
      columns: [
        { key: 'entity', label: 'Group Unit', type: 'text', filterable: true },
        { key: 'epf', label: 'EPFO Remittance Status', type: 'text' },
        { key: 'noc', label: 'Fire NOC Validity', type: 'text' },
      ],
      rows: [
        { entity: 'Kaveri Holdings Ltd. (Parent)', epf: '12/12 months paid by 15th', noc: 'Valid till Dec 2027' },
        { entity: 'Kaveri Fabrics South Ltd.', epf: '12/12 months paid by 15th', noc: 'Valid till Oct 2027' },
        { entity: 'Kaveri Retail Outlets Ltd.', epf: '12/12 months paid by 15th', noc: 'Valid till Jan 2028' },
        { entity: 'Kaveri Logistics & Warehousing Ltd.', epf: '12/12 months paid by 15th', noc: 'Valid till Nov 2027' },
      ],
      footnote: 'Zero statutory labour or fire-safety defaults noted.',
    },
  ],

  calculations: [
    {
      id: 'lead-calc-01',
      stage: 'risk-materiality',
      title: 'Group Overall Materiality (5% of Consolidated Draft PBT, ₹ Crore)',
      prompt:
        'From EX-01, sum Standalone Draft PBT across Parent and all 3 subsidiaries, and apply the 5% Group Overall Materiality benchmark.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 2.00).',
      unitLabel: '₹ Cr',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 2.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['lead-ex-01'],
      solutionSteps:
        'Combined Draft PBT (EX-01) = ₹23.00 Cr (Parent) + ₹7.80 Cr (Sub A) + ₹5.00 Cr (Sub B) + ₹4.20 Cr (Sub C) = ₹40.00 Cr. Group Overall Materiality = 5% × ₹40.00 Cr = ₹2.00 Crore.',
      hints: {
        level1: 'Add all four standalone Draft PBT numbers in EX-01, then multiply by 5%.',
        level2: 'Draft Group PBT = ₹40.00 Cr; OM = 0.05 × 40.00.',
        level3: '5% × ₹40.00 Cr = ₹2.00 Crore.',
      },
    },
    {
      id: 'lead-calc-02',
      stage: 'testing',
      title: 'Unrealised Intercompany Profit in Parent Closing Inventory (₹ Crore)',
      prompt:
        'From EX-03 (`IC-TRD-01`), calculate the unrealised intercompany profit embedded in Parent’s unsold closing fabric stock purchased from Kaveri Fabrics South Ltd.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 0.30).',
      unitLabel: '₹ Cr',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 0.3,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['lead-ex-03'],
      solutionSteps:
        'Parent holds ₹1.50 Cr of closing stock purchased from Sub A at a 20% profit margin on selling price (`IC-TRD-01`). Unrealised Profit = 20% × ₹1.50 Cr = ₹0.30 Crore (eliminated from Consolidated Inventory and Consolidated PBT).',
      hints: {
        level1: 'Multiply Parent’s unsold intercompany stock in EX-03 (`₹1.50 Cr`) by Sub A’s profit margin on selling price (`20%`).',
        level2: 'Unrealised Profit = ₹1.50 Cr × 20%.',
        level3: '0.20 × 1.50 = ₹0.30 Crore.',
      },
    },
    {
      id: 'lead-calc-03',
      stage: 'testing',
      title: 'Adjusted Consolidated Revenue After Eliminations & Cut-Off Reversal (₹ Crore)',
      prompt:
        'Starting from Combined Standalone Revenue in EX-01 (`₹295.00 Cr`), subtract intra-group revenue eliminations from EX-03 and the unshipped PO revenue reversal from EX-02/EX-05.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 280.50).',
      unitLabel: '₹ Cr',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 280.5,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['lead-ex-01', 'lead-ex-02', 'lead-ex-03', 'lead-ex-05'],
      solutionSteps:
        'Combined Standalone Revenue = ₹295.00 Cr. Less Intra-Group Revenue Eliminations = ₹6.50 Cr (Sub A fabric) + ₹3.20 Cr (Sub C freight) = ₹9.70 Cr. Less Sub B Premature PO Revenue Reversal = ₹4.80 Cr. Adjusted Consolidated Revenue = ₹295.00 − ₹9.70 − ₹4.80 = ₹280.50 Crore.',
      hints: {
        level1: 'Subtract both intercompany revenues in EX-03 (`₹6.50 + ₹3.20 Cr`) and Sub B’s pre-dispatch PO billing (`₹4.80 Cr`) from ₹295.00 Cr.',
        level2: '295.00 − 9.70 − 4.80.',
        level3: '₹280.50 Crore.',
      },
    },
    {
      id: 'lead-calc-04',
      stage: 'testing',
      title: 'Adjusted Consolidated Profit Before Tax After All Adjustments (₹ Crore)',
      prompt:
        'Starting from Draft Group PBT (`₹40.00 Cr`), apply Sub A’s LIFO-to-Weighted-Average inventory restatement (EX-05), Sub B’s premature PO revenue reversal (EX-02/EX-05), and the unrealised intercompany stock profit elimination (EX-03).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 36.10).',
      unitLabel: '₹ Cr',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 36.1,
      tolerance: 0.2,
      weight: 1,
      referenceExhibitIds: ['lead-ex-01', 'lead-ex-02', 'lead-ex-03', 'lead-ex-05'],
      solutionSteps:
        'Draft Group PBT = ₹40.00 Cr. Add Sub A inventory uplift (`₹12.60 − ₹11.40 = +₹1.20 Cr`); deduct Sub B unshipped PO sales (`−₹4.80 Cr`, zero COGS charged); deduct unrealised intercompany stock profit (`−₹0.30 Cr`). Adjusted Consolidated PBT = 40.00 + 1.20 − 4.80 − 0.30 = ₹36.10 Crore.',
      hints: {
        level1: 'Apply +₹1.20 Cr (Sub A stock uplift), −₹4.80 Cr (Sub B premature revenue), and −₹0.30 Cr (unrealised stock profit) to ₹40.00 Cr.',
        level2: '40.00 + 1.20 − 4.80 − 0.30.',
        level3: '₹36.10 Crore.',
      },
    },
  ],

  decisions: [
    {
      id: 'lead-dec-01',
      stage: 'risk-materiality',
      title: 'Evaluating Component Policy Deviations Against Group Instructions (EX-01, EX-02 & EX-05)',
      context:
        'Sub A valued ₹11.40 Cr stock on LIFO (`₹12.60 Cr` on Weighted Average) and Sub B booked ₹4.80 Cr revenue on 30 March POs before April dispatch.',
      prompt:
        'Which Principal Auditor determination is required under SA 600 and Group Accounting Instructions?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject both memos: LIFO violates Ind AS 2/AS 2 (+₹1.20 Cr stock); pre-dispatch PO billing breaches Ind AS 115/AS 9 (−₹4.80 Cr rev, ₹0.48 Cr liability).',
        },
        {
          id: 'opt-b',
          text: 'Accept both Component Clearance Memos because local statutory auditors signed Unmodified opinions and Sub A’s LIFO difference (₹1.20 Cr) sits below Group Overall Materiality (₹2.00 Cr).',
        },
        {
          id: 'opt-c',
          text: 'Accept Sub B’s ₹4.80 Cr pre-dispatch revenue because signing a binding Purchase Order with a 10% cash deposit automatically transfers full legal title and control of manufactured goods under Group commercial policy.',
        },
        {
          id: 'opt-d',
          text: 'Keep both standalone numbers and add only a footnote about divergent policies.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['lead-ex-01', 'lead-ex-02', 'lead-ex-05'],
      weight: 1,
      standardReference: 'SA 600, Ind AS 2 / AS 2, Ind AS 115 / AS 9 & Ind AS 110 / AS 21',
      debriefExplanation:
        'Under SA 600 and consolidation rules (`Ind AS 110 / AS 21`), all components must align to uniform Group policies (`FIFO/Weighted Average`, control transfer on dispatch) and deviations reaching Component Materiality (`₹1.20 Cr` in Sub A; `₹4.80 Cr` in Sub B) must be restated.',
      hints: {
        level1: 'Check EX-01 mandatory Group policy rules and compare each misstatement against Component Materiality (Sub A `₹1.20 Cr`, Sub B `₹1.00 Cr`).',
        level2: 'Is LIFO ever permitted under Ind AS 2 / AS 2, or PO billing without delivery under Ind AS 115 / AS 9?',
        level3: 'Both Sub A (`+₹1.20 Cr`) and Sub B (`−₹4.80 Cr`, `₹0.48 Cr` Contract Liability) require mandatory SA 600 restatement instructions.',
      },
    },
    {
      id: 'lead-dec-02',
      stage: 'testing',
      title: 'Cross-Exhibit Review — Kaveri Logistics & Warehousing Ltd. (EX-02, EX-03 & EX-04)',
      context:
        'Iyer & Menon’s signed 18 April 2026 Clearance Memo (`EX-02`) appears clean and confirms NIL pending litigation, regulatory disputes, or subsequent events.',
      prompt:
        'What critical gap emerges when you cross-check EX-02 against EX-03 and EX-04?',
      options: [
        {
          id: 'opt-a',
          text: 'Omission in Sub C memo: 06 Apr DRI ₹9.60 Cr order sealed Unit #3 (42% rev) & ₹2.40 Cr transfer (KH-IC-904); needs SA 560/Ind AS 10/37 disclosure.',
        },
        {
          id: 'opt-b',
          text: 'Sub C’s ₹3.20 Cr intercompany freight bill to Parent was missing from Parent’s books, causing an unresolved ₹3.20 Cr consolidation elimination mismatch across Group receivables.',
        },
        {
          id: 'opt-c',
          text: 'Sub C wrongly amortized ₹8.00 Cr of acquisition goodwill over 20 years instead of performing an annual impairment review under Ind AS 36 and adjusting Consolidated Other Equity accordingly.',
        },
        {
          id: 'opt-d',
          text: 'No omission exists since 06 April 2026 falls after 31 March bank tie-out.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['lead-ex-02', 'lead-ex-03', 'lead-ex-04'],
      weight: 1.5,
      standardReference: 'SA 600, SA 560 (Subsequent Events), Ind AS 10 / AS 4 & Ind AS 37 / AS 29',
      debriefExplanation:
        'Cross-checking EX-02 (clean 18 April memo) with EX-03 (`KH-IC-904` ₹2.40 Cr transfer on 08 April) and EX-04 (`06 April` ₹9.60 Cr DRI/Customs order sealing Bonded Unit #3) proves Sub C’s clearance memo omitted a material subsequent event and contingent liability.',
      hints: {
        level1: 'Compare Iyer & Menon’s 18 April declaration in EX-02 with Voucher `KH-IC-904` in EX-03 and the Sub C entry in EX-04.',
        level2: 'Check the dates: Notice `DRI/CUS/MUM/2026/418` (`₹9.60 Cr`) is dated 06 April, security deposit `₹2.40 Cr` paid 08 April, and memo signed 18 April.',
        level3: 'Sub C’s clean memo omitted the ₹9.60 Cr customs order / Bonded Unit #3 sealing and ₹2.40 Cr deposit requiring SA 560 / Ind AS 10 & 37 disclosure.',
      },
    },
    {
      id: 'lead-dec-03',
      stage: 'confrontation',
      title: 'Responding to CFO Nair’s Net-Off Request & CA Iyer’s Cut-Off Defence (EX-06)',
      context:
        'Group CFO Nair proposes leaving standalone policies untouched or netting Sub A (+₹1.20 Cr) against Sub B (−₹4.80 Cr), while CA Iyer argues 06 April falls in the next year.',
      dialogue: [
        {
          speaker: 'Rajesh Nair',
          role: 'Group CFO, Kaveri Holdings Ltd.',
          statement:
            'Just net Sub A’s ₹1.20 Cr stock gain against Sub B’s ₹4.80 Cr sales issue or keep ₹40.00 Cr PBT untouched—and Sub C’s 06 April customs order is next year’s problem!',
        },
        {
          speaker: 'CA Iyer',
          role: 'Component Partner, Iyer & Menon',
          statement:
            'Our audit cut-off was 31 March, so we signed our 18 April clearance memo based purely on management’s letter without checking April transfers or legal files.',
        },
      ],
      prompt: 'What SA 600 & SA 560 audit stance must Deshmukh & Associates enforce?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject both: restate Sub A (+₹1.20 Cr), Sub B (−₹4.80 Cr) & ₹0.30 Cr URP (PBT ₹36.10 Cr); run SA 560 & disclose ₹9.60 Cr (Ind AS 10/SA 705/706).',
        },
        {
          id: 'opt-b',
          text: 'Accept CFO Nair’s proposal to net +₹1.20 Cr against −₹4.80 Cr directly inside Consolidated Other Income without issuing restatement instructions to component auditors Patel & Joshi or Deshpande & Verma.',
        },
        {
          id: 'opt-c',
          text: 'Allow Sub C’s ₹9.60 Cr customs order and sealing of Bonded Warehouse #3 to remain unmentioned in FY 2025–26 Notes since 06 April 2026 occurred after the 31 March statutory balance sheet date.',
        },
        {
          id: 'opt-d',
          text: 'Mention ₹9.60 Cr only in the Directors’ Report and omit component auditor references.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['lead-ex-04', 'lead-ex-05', 'lead-ex-06'],
      weight: 1.5,
      standardReference: 'SA 600, SA 560, SA 705 & SA 706',
      debriefExplanation:
        'Separate Ind AS policy violations cannot be netted, `₹3.90 Cr` total net PBT reduction exceeds Group OM (`₹2.00 Cr`), and `SA 560` extends the auditor’s active review up to the report/clearance date (18 April). Refusal by management/components requires SA 705 modification, and component reliance splits use an Other Matter paragraph under SA 706.',
      hints: {
        level1: 'Test two principles: can distinct revenue and inventory misstatements be netted, and when does the SA 560 subsequent-event period end?',
        level2: 'SA 560 runs through the auditor’s report/clearance date (18 April), NOT 31 March; netting different standards breaches materiality & presentation rules.',
        level3: 'Enforce full restatements (`Adjusted PBT ₹36.10 Cr`), require Sub C SA 560 / Ind AS 10 & 37 disclosure, and apply SA 705 modification if unresolved.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Vouch all 5 Group consolidation items across EX-01..EX-05, distinguish clean eliminations from policy/omission exceptions, and document Condition/Criteria/Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'lead-smp-01',
        referenceCode: 'IC-LOG-02',
        area: 'Intercompany Freight',
        description: 'Kaveri Logistics → Parent Freight & Warehousing (`₹3.20 Cr`)',
        recordedAmountLabel: '₹3.20 Cr',
        vouchingResult:
          'VERIFIED CLEAN ELIMINATION: Billed amount (`₹3.20 Cr`) agrees identically on both ledgers (`IC-LOG-02` & `IC-BAL-C ₹0.70 Cr`); fully expensed by Parent with zero unrealised stock impact.',
        linkedExhibitId: 'lead-ex-03',
        hasException: false,
      },
      {
        id: 'lead-smp-02',
        referenceCode: 'IC-TRD-01',
        area: 'Profit-in-Stock Elimination',
        description: 'Sub A → Parent Fabric Sales (`₹6.50 Cr`) & Closing Stock (`₹1.50 Cr`)',
        recordedAmountLabel: '₹0.30 Cr URP',
        vouchingResult:
          'CONSOLIDATION ELIMINATION: Eliminate `₹6.50 Cr` intra-group sales/purchases, `₹1.80 Cr` reciprocal balance, and `₹0.30 Cr` unrealised profit (`20% × ₹1.50 Cr`) from Consolidated Inventory and PBT (EX-03).',
        linkedExhibitId: 'lead-ex-03',
        hasException: true,
      },
      {
        id: 'lead-smp-03',
        referenceCode: 'MEMO-A',
        area: 'Component Policy Audit',
        description: 'Kaveri Fabrics South Ltd. (Sub A) — Finished Textile Inventory (`₹11.40 Cr`)',
        recordedAmountLabel: '+₹1.20 Cr Diff',
        vouchingResult:
          'EXCEPTION (PROHIBITED POLICY): LIFO (`₹11.40 Cr`) breaches Ind AS 2 / AS 2 and Group Instructions (`EX-01`). Weighted Average Cost in ERP (`EX-05`) is `₹12.60 Cr` (`+₹1.20 Cr` = Sub A Component Materiality).',
        linkedExhibitId: 'lead-ex-05',
        hasException: true,
      },
      {
        id: 'lead-smp-04',
        referenceCode: 'MEMO-B',
        area: 'Revenue Cut-Off Audit',
        description: 'Kaveri Retail Outlets Ltd. (Sub B) — 30 March PO Invoices (`₹4.80 Cr`)',
        recordedAmountLabel: '−₹4.80 Cr Rev',
        vouchingResult:
          'EXCEPTION (PREMATURE REVENUE): Gate logs (`EX-05`) show April dispatch (zero COGS charged; goods in closing stock). Reverse `₹4.80 Cr` sales & PBT (`Ind AS 115 / AS 9`) and reclassify `₹0.48 Cr` cash advance to Contract Liability.',
        linkedExhibitId: 'lead-ex-05',
        hasException: true,
      },
      {
        id: 'lead-smp-05',
        referenceCode: 'MEMO-C / KH-904',
        area: 'Post-Year-End Event Check',
        description: 'Kaveri Logistics (Sub C) — 18 April Clearance Memo vs. Legal/Transfer Logs',
        recordedAmountLabel: '₹2.40 Cr / ₹9.60 Cr',
        vouchingResult:
          'EXCEPTION (OMITTED MATERIAL MATTER): `EX-02` (18 Apr) claimed NIL litigation/subsequent events, yet `EX-04` (`06 Apr`) & `EX-03` (`KH-IC-904 ₹2.40 Cr` on `08 Apr`) show a `₹9.60 Cr` DRI/Customs order sealing Bonded Unit #3 (`42%` revenue).',
        linkedExhibitId: 'lead-ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'lead-fnd-01',
        title: 'Finding 1 — Component Accounting Policy Departures & Consolidation Eliminations',
        prompt:
          'Document the policy misstatements in Sub A and Sub B alongside the mandatory intra-group eliminations from EX-03 and EX-05.',
        conditionPlaceholder: 'Detail Sub A LIFO (`₹11.40 vs ₹12.60 Cr`), Sub B unshipped PO billing (`₹4.80 Cr`) & EX-03 URP (`₹0.30 Cr`)...',
        criteriaPlaceholder: 'Cite SA 600, Ind AS 2 / AS 2, Ind AS 115 / AS 9 & Ind AS 110 / AS 21...',
        effectPlaceholder: 'Show Consolidated Revenue (`₹280.50 Cr`) & Adjusted Consolidated PBT (`₹36.10 Cr`)...',
        modelCondition:
          'Sub A valued closing inventory at `₹11.40 Cr` using LIFO (`₹12.60 Cr` on Weighted Average); Sub B recognized `₹4.80 Cr` revenue on 30 March POs before April dispatch; Parent holds `₹1.50 Cr` unsold Sub A fabric carrying `20%` margin (`₹0.30 Cr` URP) plus `₹9.70 Cr` intra-group revenue.',
        modelCriteria:
          'SA 600 requires uniform Group accounting policies: `Ind AS 2 / AS 2` prohibits LIFO, `Ind AS 115 / AS 9` defers revenue until control transfer (`₹0.48 Cr` Contract Liability), and `Ind AS 110 / AS 21` eliminates intra-group sales/balances and `₹0.30 Cr` unrealised profit.',
        modelEffect:
          'Adjusted Consolidated Revenue falls from `₹295.00 Cr` to `₹280.50 Cr`, and Adjusted Consolidated PBT falls by `₹3.90 Cr` (exceeding `₹2.00 Cr` Group OM) from `₹40.00 Cr` to `₹36.10 Cr`.',
      },
      {
        id: 'lead-fnd-02',
        title: 'Finding 2 — Material Subsequent Event & Contingency Verification on Sub C (EX-02..EX-04)',
        prompt:
          'Cross-reference Sub C’s Clearance Memo (EX-02) with EX-03 and EX-04 to document the factual Condition, Criteria, and Group Reporting Effect.',
        conditionPlaceholder: 'Compare Iyer & Menon’s 18 April "NIL litigation" memo against 06 April notice & 08 April `KH-IC-904`...',
        criteriaPlaceholder: 'Cite SA 600, SA 560, Ind AS 10 / AS 4 & Ind AS 37 / AS 29...',
        effectPlaceholder: 'Require updated SA 560 procedures, Note disclosure (`₹9.60 Cr` / Bonded Unit #3) & SA 705/706 impact...',
        modelCondition:
          'Iyer & Menon’s 18 April 2026 memo (`EX-02`) certified NIL litigation or subsequent events for Sub C, whereas `EX-04` (`DRI/CUS/MUM/2026/418`, `06 April 2026`) and `EX-03` (`KH-IC-904`, `₹2.40 Cr` on `08 April`) reveal a `₹9.60 Cr` customs order sealing Bonded Warehouse #3 (`42%` of Sub C revenue).',
        modelCriteria:
          'Under `SA 600` and `SA 560`, component auditors must cover subsequent events up to their sign-off date (`18 April`), and `Ind AS 10 / AS 4` & `Ind AS 37 / AS 29` mandate disclosure of material post-reporting contingencies and operational restrictions.',
        modelEffect:
          'Cannot rely on Sub C’s clearance memo as issued; instruct Iyer & Menon to perform SA 560 subsequent-event procedures, enforce Group Note disclosure (and evaluate any going-concern uncertainty under `SA 570` if prolonged), or modify Group Opinion under `SA 705`.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'lead-wq-01',
      title: 'SA 600 Instructions to Component Auditors & Group Consolidation Summary',
      prompt:
        'Draft formal SA 600 Instructions to Component Auditors and a Group Consolidation Adjustment Summary for Kaveri Holdings Ltd. (FY 2025–26): (1) Issue specific restatement / additional-procedure instructions to Patel & Joshi (Sub A), Deshpande & Verma (Sub B), and Iyer & Menon (Sub C), addressing CFO Nair’s net-off request and CA Iyer’s 31 March cut-off argument; (2) Present a complete reconciliation bridging Combined Revenue (`₹295.00 Cr`) to Adjusted Consolidated Revenue and Draft Group PBT (`₹40.00 Cr`) to Adjusted Consolidated PBT (including intercompany eliminations and unrealised profit); and (3) State the Group audit reporting impact (`SA 705` / `SA 706` Other Matter).',
      guidanceNote:
        'Include exact figures from EX-01..EX-05 (`₹2.00 Cr` Group OM, Sub A `+₹1.20 Cr`, Sub B `−₹4.80 Cr` & `₹0.48 Cr` Contract Liability, `₹9.70 Cr` intercompany sales, `₹0.30 Cr` URP, `₹2.50 Cr` reciprocal balances, Sub C `₹9.60 Cr` notice & `₹2.40 Cr` `KH-IC-904`).',
      recommendedWords: '260–380 words',
      modelAnswer: [
        'SA 600 COMPONENT AUDITOR INSTRUCTIONS & GROUP CONSOLIDATION SUMMARY — KAVERI GROUP (FY 2025–26)',
        '1. Formal SA 600 Instructions to Component Auditors:',
        '• Kaveri Fabrics South Ltd. (Patel & Joshi, CAs): Reject the 16 April clearance memo. LIFO inventory valuation (`₹11.40 Cr`) is prohibited under Ind AS 2 / AS 2 and Group Instructions (`EX-01`). Restate closing inventory to Weighted Average Cost (`₹12.60 Cr`, `+₹1.20 Cr` uplift to Inventory and PBT—matching Sub A Component Materiality of `₹1.20 Cr`).',
        '• Kaveri Retail Outlets Ltd. (Deshpande & Verma, CAs): Reject the 17 April clearance memo. Reversing `₹4.80 Cr` billed solely on 30 March POs prior to April warehouse dispatch (`EX-05`) is mandatory under Ind AS 115 / AS 9 (reduces Revenue and PBT by `₹4.80 Cr`, reverses `₹4.32 Cr` receivables, and reclassifies the `₹0.48 Cr` 10% cash deposit to Contract Liability). CFO Nair’s proposal to net Sub A (`+₹1.20 Cr`) against Sub B (`−₹4.80 Cr`) is rejected.',
        '• Kaveri Logistics & Warehousing Ltd. (Iyer & Menon, CAs): Withdraw acceptance of the 18 April "NIL litigation" clearance memo. Under SA 560, audit procedures must cover subsequent events through 18 April—NOT stop at 31 March. Inspect Notice `DRI/CUS/MUM/2026/418` (`06 April 2026`, `₹9.60 Cr` customs duty & penalty sealing Bonded Warehouse #3 = `42%` of Sub C revenue) and Voucher `KH-IC-904` (`₹2.40 Cr` security deposit funded by Parent on `08 April`), and assess Ind AS 10 / AS 4 & Ind AS 37 / AS 29 disclosure plus SA 570 cash-flow impact.',
        '2. Consolidated Financial Statement Reconciliation:',
        '• Revenue Bridge: Combined Standalone Revenue `₹295.00 Cr` − Intra-Group Eliminations (`₹6.50 Cr` Sub A fabric + `₹3.20 Cr` Sub C freight = `₹9.70 Cr`) − Sub B Premature PO Reversal (`₹4.80 Cr`) = Adjusted Consolidated Revenue `₹280.50 Cr`. (Also eliminate `₹2.50 Cr` reciprocal receivables/payables: `₹1.80 Cr` Sub A + `₹0.70 Cr` Sub C.)',
        '• PBT Bridge: Draft Group PBT `₹40.00 Cr` (Group OM = `5%` = `₹2.00 Cr`) + Sub A Stock Restatement (`+₹1.20 Cr`) − Sub B Revenue Reversal (`−₹4.80 Cr`) − Unrealised Intercompany Profit in Parent Stock (`20% × ₹1.50 Cr = −₹0.30 Cr`) = Adjusted Consolidated PBT `₹36.10 Cr` (net reduction `₹3.90 Cr` > `₹2.00 Cr` Group OM).',
        '3. Group Audit Reporting Conclusion:',
        '• Issue Group Unmodified Opinion only after Sub A & Sub B restatements, intercompany eliminations, and Sub C’s `₹9.60 Cr` contingency/operational note are incorporated (disclosing component auditors’ share via an Other Matter paragraph under SA 706). If management or component auditors refuse, issue a Modified Opinion under SA 705 (and report any unaddressed going-concern uncertainty under SA 570 Material Uncertainty Related to Going Concern, never Emphasis of Matter).',
      ],
      keyTerms: [
        { term: '1.20', aliases: ['LIFO', 'Weighted Average', 'Patel'] },
        { term: '4.80', aliases: ['Contract Liability', '0.48', 'Deshpande'] },
        { term: '0.30', aliases: ['9.70', '280.50', 'unrealised'] },
        { term: '9.60', aliases: ['Bonded', 'KH-IC-904', '2.40'] },
        { term: '36.10', aliases: ['SA 600', 'SA 560', 'SA 705'] },
      ],
      rubric: [
        {
          id: 'lead-r1',
          criterion: 'SA 600 Restatement Instructions to Sub A & Sub B (Refuting Net-Off)',
          detail:
            'Rejects LIFO (`+₹1.20 Cr` per Ind AS 2) and pre-dispatch PO revenue (`−₹4.80 Cr` + `₹0.48 Cr` Contract Liability per Ind AS 115), rejecting CFO Nair’s net-off request.',
          maxPoints: 7,
        },
        {
          id: 'lead-r2',
          criterion: 'Sub C Subsequent-Event Omission & SA 560 Directive to Iyer & Menon',
          detail:
            'Cites `06 April` `₹9.60 Cr` DRI/Customs notice, Bonded Unit #3 suspension (`42%` revenue), `₹2.40 Cr` `KH-IC-904` deposit, and rejects the 31 March cut-off excuse.',
          maxPoints: 6,
        },
        {
          id: 'lead-r3',
          criterion: 'Complete Revenue (`₹280.50 Cr`) & PBT (`₹36.10 Cr`) Consolidation Bridge',
          detail:
            'Reconciles `₹9.70 Cr` intercompany sales, `₹2.50 Cr` reciprocal balances, `₹0.30 Cr` unrealised stock profit (`20% × ₹1.50 Cr`), and compares net `₹3.90 Cr` change to `₹2.00 Cr` Group OM.',
          maxPoints: 7,
        },
        {
          id: 'lead-r4',
          criterion: 'Group Reporting Conclusion (SA 705 / SA 706 Other Matter)',
          detail:
            'Conditions Group Opinion on restatements + Note disclosure, specifies SA 705 modification if refused, and notes SA 706 Other Matter for component work.',
          maxPoints: 5,
        },
      ],
      hints: {
        level1:
          'Address each of the 3 component auditors separately first, then show the ₹295.00 → ₹280.50 Cr Revenue and ₹40.00 → ₹36.10 Cr PBT bridges, and finish with SA 705/706 reporting.',
        level2:
          'Double-check unrealised stock profit (`20% × ₹1.50 Cr = ₹0.30 Cr`) and Contract Liability (`₹0.48 Cr`) alongside Sub C’s `₹9.60 Cr` / `₹2.40 Cr` notice.',
        level3:
          'Quote `+₹1.20 Cr`, `−₹4.80 Cr`, `₹9.70 Cr`, `₹0.30 Cr`, `₹280.50 Cr`, `₹36.10 Cr`, `₹9.60 Cr` customs notice, `SA 600`, `SA 560`, and `SA 705 / SA 706`.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'lead-iss-01',
      title: 'Prohibited Component Policies — LIFO Inventory (Sub A) & Pre-Dispatch Revenue (Sub B)',
      summary:
        'Identified Sub A’s prohibited LIFO valuation (`₹11.40 Cr` vs. `₹12.60 Cr` Weighted Average = `+₹1.20 Cr`) and Sub B’s premature 30 March PO billing (`₹4.80 Cr` reversal + `₹0.48 Cr` Contract Liability) across EX-01, EX-02, and EX-05, rejecting CFO Nair’s net-off request.',
      provingExhibitIds: ['lead-ex-01', 'lead-ex-02', 'lead-ex-05'],
      standardReference: 'SA 600, Ind AS 2 / AS 2 & Ind AS 115 / AS 9',
      detectionCalculationIds: ['lead-calc-01', 'lead-calc-04'],
      detectionDecisionIds: ['lead-dec-01', 'lead-dec-03'],
      detectionSampleIds: ['lead-smp-03', 'lead-smp-04'],
    },
    {
      id: 'lead-iss-02',
      title: 'Intercompany Eliminations & Unrealised Profit in Closing Inventory (`₹0.30 Cr`)',
      summary:
        'Reconciled `₹9.70 Cr` intra-group sales/freight (`₹6.50 Cr + ₹3.20 Cr`), `₹2.50 Cr` reciprocal year-end balances (`₹1.80 Cr + ₹0.70 Cr`), and eliminated `₹0.30 Cr` unrealised profit (`20% × ₹1.50 Cr` Parent closing fabric stock), bridging Revenue to `₹280.50 Cr` and PBT to `₹36.10 Cr`.',
      provingExhibitIds: ['lead-ex-01', 'lead-ex-03'],
      standardReference: 'Ind AS 110 / AS 21 (Consolidated Financial Statements)',
      detectionCalculationIds: ['lead-calc-02', 'lead-calc-03', 'lead-calc-04'],
      detectionSampleIds: ['lead-smp-01', 'lead-smp-02'],
    },
    {
      id: 'lead-iss-03',
      title: 'Hidden Twist — Sub C’s Clean Clearance Memo Omitted a ₹9.60 Cr Post-Year-End Customs Order',
      summary:
        'Cross-referenced EX-02 (`18 April` "NIL litigation / NIL subsequent events" memo by Iyer & Menon) against EX-03 (`KH-IC-904` `₹2.40 Cr` Parent transfer on `08 April`) and EX-04 (`06 April` `₹9.60 Cr` DRI/Customs order sealing Bonded Unit #3 = `42%` of Sub C revenue), enforcing SA 560 review and Note disclosure.',
      provingExhibitIds: ['lead-ex-02', 'lead-ex-03', 'lead-ex-04', 'lead-ex-06'],
      standardReference: 'SA 600, SA 560, Ind AS 10 / AS 4 & Ind AS 37 / AS 29',
      detectionDecisionIds: ['lead-dec-02', 'lead-dec-03'],
      detectionRequiredExhibitIds: ['lead-ex-02', 'lead-ex-03', 'lead-ex-04'],
      detectionSampleIds: ['lead-smp-05'],
    },
  ],

  followUpQuestions: [
    {
      id: 'lead-fu-01',
      question:
        'Iyer & Menon argue that because their audit work covered transactions up to 31 March 2026 and they obtained a management representation letter, they had no duty to review Kaveri Logistics’ 06 April ₹9.60 Crore customs order or 08 April ₹2.40 Crore Parent advance before signing on 18 April. Evaluate under SA 560 and SA 600.',
      standardReference: 'SA 560 (Subsequent Events) & SA 600 (Using the Work of Another Auditor)',
      suggestedAnswer:
        'The argument is invalid. Under SA 560, the auditor’s active responsibility to perform subsequent-event procedures—including inquiring of legal counsel and reviewing post-year-end cash/bank entries—runs up to the date of the auditor’s report/clearance memo (18 April 2026), not merely 31 March. A management representation letter is never a substitute for corroborating audit evidence (`EX-03` & `EX-04`). Under SA 600, the Principal Auditor cannot rely on an incomplete clearance memo and must instruct supplementary SA 560 work plus Note disclosure (`Ind AS 10 / AS 4` & `Ind AS 37 / AS 29`).',
    },
    {
      id: 'lead-fu-02',
      question:
        'Group CFO Rajesh Nair proposes "netting off" Kaveri Fabrics South’s +₹1.20 Crore inventory adjustment against Kaveri Retail’s −₹4.80 Crore revenue reversal or leaving standalone component policies untouched. Why must the Principal Auditor reject this under SA 600 and consolidation rules?',
      standardReference: 'SA 600, Ind AS 2 / AS 2, Ind AS 115 / AS 9 & Ind AS 110 / AS 21',
      suggestedAnswer:
        'First, Ind AS 110 / AS 21 mandate uniform Group accounting policies across all consolidated entities—prohibited LIFO inventory (`Ind AS 2 / AS 2`) and pre-dispatch PO billing (`Ind AS 115 / AS 9`) must each be restated at component level (`+₹1.20 Cr` Inventory; `−₹4.80 Cr` Revenue & `₹0.48 Cr` Contract Liability). Second, distinct line-item misstatements across Inventory and Revenue cannot be netted away (`₹3.90 Cr` net PBT reduction also exceeds `₹2.00 Cr` Group OM).',
    },
    {
      id: 'lead-fu-03',
      question:
        'Suppose Kaveri Logistics’ Bonded Warehouse #3 remains sealed without relief, casting significant doubt on Sub C’s ability to continue operations, and management agrees to disclose the risk properly in Notes. What paragraph type is used in the Group Audit Report—and how does that differ from referencing Component Auditors’ share of assets/revenues?',
      standardReference: 'SA 570 (Going Concern), SA 706 (Other Matter Paragraph) & SA 600',
      suggestedAnswer:
        'Any adequately disclosed significant doubt on going concern is highlighted in a dedicated section titled "Material Uncertainty Related to Going Concern" under SA 570—never inside an Emphasis of Matter paragraph. By contrast, when the Principal Auditor clarifies the division of responsibility and monetary share audited by Component Auditors (`Patel & Joshi`, `Deshpande & Verma`, `Iyer & Menon`), that disclosure is placed in an "Other Matter" paragraph under SA 706 & SA 600.',
    },
  ],
};
