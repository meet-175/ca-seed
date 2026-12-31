import type { FinalCaseDefinition } from './types';

export const SA520_DATA_ANOMALY_CASE: FinalCaseDefinition = {
  id: 'sa520-data-anomaly',
  clientId: 'ca-final-sa520',
  caseCode: 'FIN-SA520-DA',
  title: 'SA 520 — The Data Anomaly',
  subtitle: 'CAATs Precision Limits, 36-Month Store Analytics & Documentary Corroboration',
  auditType: 'SA 520 — Substantive Analytical Procedures & CAATs',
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
    clientName: 'Vindhya Retail Ltd.',
    entityProfile: 'Listed Omni-Channel Apparel & Home-Lifestyle Retailer · 3 Store Clusters · ₹180.00 Cr Revenue',
    roleTitle: 'Audit Manager (CAATs & Substantive Analytics)',
    reportingPeriod: 'FY 2025–26 (36-Month Comparative Window: Apr 2023 – Mar 2026)',
    applicableStandards: [
      'SA 520 (Analytical Procedures — ¶5 Precision, ¶7 Investigation & Corroboration)',
      'SA 240 (Auditor’s Responsibilities Relating to Fraud)',
      'SA 330 (Audit Responses to Assessed Risks)',
      'SA 500 (Audit Evidence — Reliability & External Corroboration)',
      'SA 580 & SA 705 (Revised) (Representations & Modified Opinion)',
      'Ind AS 115, Ind AS 24 & Companies Act Sec. 143(12)',
    ],
    background: [
      'Vindhya Retail Ltd. operates 36 retail stores across three regional clusters (West, South, and North/Central Depot). Over the prior two years (FY 2023–24 and FY 2024–25), annual Revenue held steady at ₹200.00 Cr and Cost of Goods Sold (COGS) held at ₹160.00 Cr (20.0% Gross Margin).',
      'For FY 2025–26, Draft Financial Statements report Revenue down 10.0% at ₹180.00 Cr, Booked COGS down even further to ₹99.00 Cr (45.0% Gross Margin — a +25.0 percentage point jump), Operating Expenses of ₹71.00 Cr, and Draft Profit Before Tax (PBT) of ₹10.00 Cr.',
      'CFO Ananya Rao urges your team to rely solely on analytical comparisons across Office Rent, Electricity, and Complex Bundled Loyalty Revenue, and attributes the margin jump verbally to "switching to a cheaper Q3 supplier and operational improvements."',
      'You have extracted all 36 monthly financial/operational records, regional store-cluster breakdowns, customs/operational schedules, Q3 purchase ledgers, and correspondence. Determine which accounts qualify for Substantive Analytical Procedures under SA 520 ¶5, reconcile every driver behind the FY 2025–26 financial movements, corroborate or refute management claims under SA 520 ¶7, and complete the analytical working paper.',
    ],
    objectives: [
      'Apply SA 520 ¶5 precision and predictability criteria across Office Rent, Store Electricity, and Complex Bundled Revenue Recognition.',
      'Analyze 36 months of store Sales, COGS, Unit Volume, Selling Price, and Headcount across West, South, and North Clusters to isolate legitimate operational drivers from unexplained anomalies.',
      'Enforce SA 520 ¶7 documentary corroboration against management’s verbal explanations by inspecting Q3 supplier invoices, E-Way bills, gate receipts, and MCA/GST registries.',
      'Quantify exact expectation, threshold, difference, and corroborated misstatement amounts, handle closing pushback, and prepare the formal SA 520 Analytical Procedures Working Paper.',
    ],
    financialSnapshot: [
      {
        label: 'FY 2025–26 Revenue',
        value: '₹180.00 Cr',
        sublabel: 'Down 10.0% vs. ₹200.00 Cr',
      },
      {
        label: 'Booked COGS & Margin',
        value: '₹99.00 Cr (45.0%)',
        sublabel: 'Baseline GM was 20.0%',
      },
      {
        label: 'Draft Profit Before Tax',
        value: '₹10.00 Cr',
        sublabel: 'After ₹71.00 Cr Opex',
      },
      {
        label: 'Overall Materiality (5%)',
        value: '₹0.50 Cr',
        sublabel: '₹50.00 Lakhs (PM = ₹37.50L)',
      },
    ],
    partnerMemo:
      'Engagement Partner Siddharth Menon: "A high-level 3-year trend percentage only tells you where to start looking—not why a variance occurred. Disaggregate the 36 monthly rows by region, test whether any operational records genuinely corroborate part of the variance, and never accept a verbal Q3 supplier story without E-Way bills and MCA checks."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: '36-Month Store-Consolidated Sales, COGS, Volume, Price, Headcount & Electricity Series',
      category: 'CAATs Monthly Time Series',
      date: '10 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles all 36 months (FY24 ₹200 Cr / 20% GM; FY25 ₹200 Cr / 20% GM; FY26 ₹180 Cr / 45% GM) and reveals two distinct shifts: a steady 33.9% GM across Apr–Sep 2025 & Jan–Mar 2026 vs. extreme 67.2%–82.5% GM spikes strictly in Oct–Dec 2025 (Q3).',
      summary:
        'Full 36-month POS and General Ledger time series covering Apr 2023 through Mar 2026 for Sales, Booked COGS, Gross Margin %, Unit Volume, Average Selling Price, Store Headcount, and Store Electricity.',
      unitNote: 'Sales, COGS & Electricity in ₹ Crore; Volume in Lakh Units; Avg Price in ₹ per unit; Headcount in FTE.',
      columns: [
        { key: 'month', label: 'Month', type: 'text', filterable: true },
        { key: 'fy', label: 'FY', type: 'text', filterable: true },
        { key: 'salesCr', label: 'Sales (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'cogsCr', label: 'COGS (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'gmPct', label: 'GM %', type: 'percent', align: 'right' },
        { key: 'volLakh', label: 'Vol (Lakh)', type: 'number', align: 'right' },
        { key: 'avgPrice', label: 'ASP (₹)', type: 'number', align: 'right' },
        { key: 'headcount', label: 'Staff', type: 'number', align: 'right' },
        { key: 'elecCr', label: 'Elec (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        { month: 'Apr-23', fy: 'FY24', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'May-23', fy: 'FY24', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Jun-23', fy: 'FY24', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Jul-23', fy: 'FY24', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Aug-23', fy: 'FY24', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Sep-23', fy: 'FY24', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Oct-23', fy: 'FY24', salesCr: 20.0, cogsCr: 16.0, gmPct: 20.0, volLakh: 1.0, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Nov-23', fy: 'FY24', salesCr: 20.0, cogsCr: 16.0, gmPct: 20.0, volLakh: 1.0, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Dec-23', fy: 'FY24', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Jan-24', fy: 'FY24', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Feb-24', fy: 'FY24', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Mar-24', fy: 'FY24', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },

        { month: 'Apr-24', fy: 'FY25', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'May-24', fy: 'FY25', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Jun-24', fy: 'FY25', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Jul-24', fy: 'FY25', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Aug-24', fy: 'FY25', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Sep-24', fy: 'FY25', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Oct-24', fy: 'FY25', salesCr: 20.0, cogsCr: 16.0, gmPct: 20.0, volLakh: 1.0, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Nov-24', fy: 'FY25', salesCr: 20.0, cogsCr: 16.0, gmPct: 20.0, volLakh: 1.0, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Dec-24', fy: 'FY25', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Jan-25', fy: 'FY25', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Feb-25', fy: 'FY25', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },
        { month: 'Mar-25', fy: 'FY25', salesCr: 16.0, cogsCr: 12.8, gmPct: 20.0, volLakh: 0.8, avgPrice: 2000, headcount: 600, elecCr: 0.5 },

        { month: 'Apr-25', fy: 'FY26', salesCr: 14.4, cogsCr: 9.52, gmPct: 33.9, volLakh: 0.72, avgPrice: 2000, headcount: 540, elecCr: 0.5 },
        { month: 'May-25', fy: 'FY26', salesCr: 14.4, cogsCr: 9.52, gmPct: 33.9, volLakh: 0.72, avgPrice: 2000, headcount: 540, elecCr: 0.5 },
        { month: 'Jun-25', fy: 'FY26', salesCr: 14.4, cogsCr: 9.52, gmPct: 33.9, volLakh: 0.72, avgPrice: 2000, headcount: 540, elecCr: 0.5 },
        { month: 'Jul-25', fy: 'FY26', salesCr: 14.4, cogsCr: 9.52, gmPct: 33.9, volLakh: 0.72, avgPrice: 2000, headcount: 540, elecCr: 0.5 },
        { month: 'Aug-25', fy: 'FY26', salesCr: 14.4, cogsCr: 9.52, gmPct: 33.9, volLakh: 0.72, avgPrice: 2000, headcount: 540, elecCr: 0.5 },
        { month: 'Sep-25', fy: 'FY26', salesCr: 14.4, cogsCr: 9.52, gmPct: 33.9, volLakh: 0.72, avgPrice: 2000, headcount: 540, elecCr: 0.5 },
        { month: 'Oct-25', fy: 'FY26', salesCr: 18.0, cogsCr: 5.9, gmPct: 67.2, volLakh: 0.9, avgPrice: 2000, headcount: 540, elecCr: 0.5 },
        { month: 'Nov-25', fy: 'FY26', salesCr: 18.0, cogsCr: 4.9, gmPct: 72.8, volLakh: 0.9, avgPrice: 2000, headcount: 540, elecCr: 0.5 },
        { month: 'Dec-25', fy: 'FY26', salesCr: 14.4, cogsCr: 2.52, gmPct: 82.5, volLakh: 0.72, avgPrice: 2000, headcount: 540, elecCr: 0.5 },
        { month: 'Jan-26', fy: 'FY26', salesCr: 14.4, cogsCr: 9.52, gmPct: 33.9, volLakh: 0.72, avgPrice: 2000, headcount: 540, elecCr: 0.5 },
        { month: 'Feb-26', fy: 'FY26', salesCr: 14.4, cogsCr: 9.52, gmPct: 33.9, volLakh: 0.72, avgPrice: 2000, headcount: 540, elecCr: 0.5 },
        { month: 'Mar-26', fy: 'FY26', salesCr: 14.4, cogsCr: 9.52, gmPct: 33.9, volLakh: 0.72, avgPrice: 2000, headcount: 540, elecCr: 0.5 },
      ],
      footnote:
        'Annual Totals: FY24 = ₹200.00 Cr Sales / ₹160.00 Cr COGS (20.0% GM) / 10.00L units; FY25 = ₹200.00 Cr Sales / ₹160.00 Cr COGS (20.0% GM) / 10.00L units; FY26 = ₹180.00 Cr Sales / ₹99.00 Cr Booked COGS (45.0% GM) / 9.00L units / ₹6.00 Cr Electricity.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Store-Cluster Financial & Headcount Disaggregation (FY 2024–25 vs. FY 2025–26)',
      category: 'Cluster Performance & Opex Bridge',
      date: '10 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Isolates the ₹45.00 Cr COGS variance below the ₹144.00 Cr baseline into exact cluster totals: West (₹35.00 Cr COGS, 41.7% GM), South (₹36.00 Cr COGS, 40.0% GM), and North/Central Depot (₹28.00 Cr Booked COGS, 53.3% GM), plus ₹71.00 Cr Opex yielding ₹10.00 Cr Draft PBT.',
      summary:
        'Disaggregation of FY 2025–26 Sales, COGS, Gross Margin, Headcount, Store Rent, and Electricity across West, South, and North/Central Store Clusters.',
      unitNote: 'Amounts in ₹ Crore; Staff in FTE.',
      columns: [
        { key: 'cluster', label: 'Regional Cluster', type: 'text', filterable: true },
        { key: 'fy25RevCr', label: 'FY25 Rev (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'fy26RevCr', label: 'FY26 Rev (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'fy26ExpCogsCr', label: 'FY26 Base COGS (80%)', type: 'currency', align: 'right' },
        { key: 'fy26BookCogsCr', label: 'FY26 Booked COGS', type: 'currency', align: 'right' },
        { key: 'fy26GmPct', label: 'FY26 GM %', type: 'percent', align: 'right' },
        { key: 'staffCount', label: 'FY26 Staff', type: 'number', align: 'right' },
        { key: 'clusterNote', label: 'Cluster Ledger Note', type: 'text' },
      ],
      rows: [
        {
          cluster: 'West Cluster (12 Stores — Mumbai/Pune)',
          fy25RevCr: 66.67,
          fy26RevCr: 60.0,
          fy26ExpCogsCr: 48.0,
          fy26BookCogsCr: 35.0,
          fy26GmPct: 41.7,
          staffCount: 180,
          clusterNote: 'COGS ₹13.00 Cr below 80% base; ASEAN/Vietnam direct-import depot feed.',
        },
        {
          cluster: 'South Cluster (12 Stores — BLR/Chennai)',
          fy25RevCr: 66.67,
          fy26RevCr: 60.0,
          fy26ExpCogsCr: 48.0,
          fy26BookCogsCr: 36.0,
          fy26GmPct: 40.0,
          staffCount: 180,
          clusterNote: 'COGS ₹12.00 Cr below 80% base; ASEAN/Vietnam direct-import depot feed.',
        },
        {
          cluster: 'North Cluster & Central Depot (12 Stores — NCR)',
          fy25RevCr: 66.66,
          fy26RevCr: 60.0,
          fy26ExpCogsCr: 48.0,
          fy26BookCogsCr: 28.0,
          fy26GmPct: 53.3,
          staffCount: 180,
          clusterNote: 'Domestic sourcing; includes ₹20.00 Cr Q3 closing inventory credit vs. standard 80% run-rate.',
        },
      ],
      footnote:
        'Consolidated FY26 Bridge: Revenue ₹180.00 Cr − Booked COGS ₹99.00 Cr = Booked Gross Profit ₹81.00 Cr (45.0% GM). Less Total Operating Expenses ₹71.00 Cr (Fixed Store Rent ₹24.00 Cr + Store Payroll ₹28.00 Cr + Electricity ₹6.00 Cr + Logistics & Admin ₹13.00 Cr) = Draft PBT ₹10.00 Cr.',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Customs ASEAN/Vietnam FTA Sourcing Pack, Store Opex Models & Loyalty Revenue Note',
      category: 'Substantive Analytics & Customs Evidence',
      date: '08 April 2026',
      kind: 'document',
      issuer: 'Vindhya Retail Merchandising Desk & DGFT / Customs EDI Records',
      referenceNo: 'VRL-FTA-OPEX-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves BOTH the SA 520 ¶5 precision distinctions AND the Hidden Twist: (1) Customs Bills of Entry & DGFT FTA Certificates prove West (₹13.00 Cr) and South (₹12.00 Cr) = ₹25.00 Cr COGS savings are 100% genuine; (2) Office Rent (₹24.00 Cr fixed leases) & Electricity (₹6.00 Cr tariff model) satisfy SAP precision; and (3) Complex Bundled Loyalty Revenue requires mandatory Test of Details.',
      summary:
        'Documentary pack containing Customs Zero-Duty FTA import reconciliations for West & South clusters, fixed-lease Rent & Electricity tariff expectation models, and the Ind AS 115 Bundled Loyalty Revenue policy.',
      sections: [
        {
          heading: '1. ASEAN / Vietnam Zero-Duty FTA Apparel Sourcing (West & South Clusters)',
          paragraphs: [
            'Effective 01 April 2025, Vindhya Retail eliminated third-party domestic wholesale intermediaries across West and South clusters and commenced direct apparel imports under the India–ASEAN Free Trade Agreement (0% Basic Customs Duty via Form AI Certificates of Origin verified on Customs ICEGATE Bills of Entry at Nhava Sheva & Chennai Ports).',
            'Landed unit cost reconciliation signed by Customs Broker & Warehouse Receiving confirms audited cost savings of ₹13.00 Cr in West Cluster (actual COGS ₹35.00 Cr vs. ₹48.00 Cr legacy domestic cost) and ₹12.00 Cr in South Cluster (actual COGS ₹36.00 Cr vs. ₹48.00 Cr legacy domestic cost) — totaling ₹25.00 Cr genuine cost reduction across the year. North Cluster remained 100% domestic-sourced.',
          ],
        },
        {
          heading: '2. Store Lease Rent & Electricity Substantive Analytical Expectation Models (SA 520 ¶5)',
          paragraphs: [
            'Store & Office Rent (₹24.00 Cr): Governed by 36 signed multi-year fixed lease agreements averaging ₹66.67 Lakh/store/year with fixed 5% contract escalations. Auditor’s independent expectation = ₹24.00 Cr vs. Booked = ₹24.00 Cr (Variance = ₹0.00 Cr; well within ₹0.50 Cr OM).',
            'Store Electricity (₹6.00 Cr): Total retail floor area of 4.00 Lakh sq. ft. × 3,000 operating hours × tariff ₹10.00/kWh model (verified to BESCOM/MSEDCL/BSES published bills; R² = 0.99) yields expectation of ₹5.96 Cr vs. Booked = ₹6.00 Cr (Variance = ₹0.04 Cr; clearly below ₹0.50 Cr OM).',
          ],
        },
        {
          heading: '3. Complex Bundled Loyalty Revenue Recognition (Ind AS 115)',
          paragraphs: [
            'Vindhya Club Loyalty Program awards variable redeemable points across omni-channel online/in-store bundles expiring over 18 months. Breakage estimates, e-commerce year-end dispatch cut-off, and gift-card deferrals depend on subjective quarterly assumptions rather than a stable predictable formula.',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Q3 Purchase Ledger Extract, E-Way Bills, Gate GRNs & MCA Supplier Trace',
      category: 'Documentary Corroboration (SA 520 ¶7)',
      date: '14 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Refutes CFO Ananya Rao’s Q3 "cheaper supplier" excuse: INV-RTL-301/309/318 from Rudra Textiles LLP (₹20.00 Cr booked into North/Central closing stock) have ZERO E-Way bills, ZERO Gate GRNs, ₹0 cash paid, and MCA registration dated 18 Sep 2025 listing CFO’s brother-in-law Rohit Mehra as Designated Partner.',
      summary:
        'Vouching summary of major Q3 FY 2025–26 supplier invoices supporting inventory additions against GST E-Way bills, Central Depot Security Gate GRNs, bank payments, and MCA Master Data.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'invNo', label: 'Invoice Ref', type: 'text', filterable: true },
        { key: 'invDate', label: 'Month', type: 'text', filterable: true },
        { key: 'supplier', label: 'Supplier Entity', type: 'text', filterable: true },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'paidCr', label: 'Bank Paid (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'auditTrace', label: 'E-Way Bill / Gate GRN / MCA Registry Check', type: 'text' },
      ],
      rows: [
        {
          invNo: 'INV-RTL-301',
          invDate: 'Oct-25',
          supplier: 'Rudra Textiles LLP',
          amountCr: 6.0,
          paidCr: 0.0,
          auditTrace:
            'NO E-Way Bill; NO Depot Gate GRN; Capitalized directly into North/Central Closing Stock. MCA: Incorporated 18 Sep 2025 (Nagpur flat), Partner Rohit Mehra (CFO Ananya Rao’s brother-in-law).',
        },
        {
          invNo: 'INV-RTL-309',
          invDate: 'Nov-25',
          supplier: 'Rudra Textiles LLP',
          amountCr: 7.0,
          paidCr: 0.0,
          auditTrace:
            'NO E-Way Bill; NO Depot Gate GRN; Booked as Q3 North/Central Inventory Addition. Zero transport lorry receipts.',
        },
        {
          invNo: 'INV-RTL-318',
          invDate: 'Dec-25',
          supplier: 'Rudra Textiles LLP',
          amountCr: 7.0,
          paidCr: 0.0,
          auditTrace:
            'NO E-Way Bill; NO Depot Gate GRN; Booked 29 Dec 2025 into Central Depot Inventory Valuation Sheet.',
        },
        {
          invNo: 'INV-VNM-402',
          invDate: 'Oct-25',
          supplier: 'Mekong Garment Co. (Vietnam FTA)',
          amountCr: 14.2,
          paidCr: 14.2,
          auditTrace:
            'Customs BoE #JNPT-88412 & Form AI verified; West Gate GRN-W-402 signed; settled via Sahyadri Commercial Bank LC.',
        },
        {
          invNo: 'INV-KVR-519',
          invDate: 'Nov-25',
          supplier: 'Kaveri Loom Mills Ltd.',
          amountCr: 11.8,
          paidCr: 11.8,
          auditTrace:
            'Valid GST E-Way #EWB-33910; South Gate GRN-S-519 verified; settled via National Industrial Bank RTGS.',
        },
        {
          invNo: 'INV-DHN-604',
          invDate: 'Dec-25',
          supplier: 'Dhaka Knitwear Exports (FTA)',
          amountCr: 12.5,
          paidCr: 12.5,
          auditTrace:
            'Customs BoE #MAA-99210 & Form SAFTA verified; South Gate GRN-S-604 signed; settled via Deccan Commercial Bank TT.',
        },
      ],
      footnote:
        'All three Rudra Textiles LLP Q3 entries (₹6.00 + ₹7.00 + ₹7.00 = ₹20.00 Cr) lack physical delivery/E-Way proof and remain unpaid.',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'CFO Ananya Rao Variance Response & SA 520 Scope Email',
      category: 'Management Inquiry Thread',
      date: '11 April 2026',
      kind: 'email',
      subject: 'RE: FY 2025–26 Analytical Review Scope & Q3 Gross Margin Query',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures CFO Ananya Rao’s uncorroborated verbal explanation ("cheaper Q3 supplier — great business decision") and her request to skip Test of Details on Complex Bundled Loyalty Revenue.',
      summary:
        'Email correspondence with CFO Ananya Rao regarding substantive analytical scope and management’s explanation for the FY 2025–26 gross margin movement.',
      thread: [
        {
          id: 'msg-ananya-1',
          from: 'Audit Manager <manager@menonca.in>',
          to: 'Ananya Rao <cfo@vindhyaretail.in> (CFO, Vindhya Retail Ltd.)',
          timestamp: '09 Apr 2026, 14:15 IST',
          body: [
            'Hi Ananya,',
            'Our CAATs run on the 36-month retail series shows Revenue down 10% (₹200 Cr → ₹180 Cr) while consolidated Gross Margin rose from 20.0% to 45.0% (Booked COGS ₹99.00 Cr), with extreme margin spikes in Oct–Dec 2025. Also, our team plans Test of Details on Complex Loyalty Revenue alongside SAPs on Rent and Electricity.',
          ],
        },
        {
          id: 'msg-ananya-2',
          from: 'Ananya Rao <cfo@vindhyaretail.in> (CFO, Vindhya Retail Ltd.)',
          to: 'Audit Manager <manager@menonca.in>',
          timestamp: '11 Apr 2026, 10:30 IST',
          body: [
            'Hi,',
            'Why waste budget testing Complex Loyalty Revenue invoices when you can just run a 3-year trend line like Rent and Electricity? As for Gross Margin jumping to 45% in Q3—that is simply a great business decision: apart from our import shifts, we switched to a much cheaper new domestic supplier (Rudra Textiles LLP) in Q3! Take my word on that and close the analytical sheet.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'POS Software License & ISO 27001 Cybersecurity Renewal Certificate',
      category: 'IT Operations (Routine)',
      date: '20 March 2026',
      kind: 'document',
      issuer: 'RetailPulse Tech Solutions & BSI India',
      referenceNo: 'BSI-ISO27001-VRL-26',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine ₹0.42 Cr annual POS software subscription and ISO 27001 surveillance audit certificate reconciled to bank payments with zero inventory/margin/revenue misstatement.',
      summary:
        'Annual renewal invoice and cybersecurity compliance certificate for Vindhya Retail’s POS billing terminals.',
      sections: [
        {
          heading: 'Routine IT Subscription & Compliance',
          paragraphs: [
            'Annual SaaS POS maintenance fee of ₹0.42 Cr paid uniformly across all 36 stores (verified against quarterly bank debits). Zero cybersecurity breaches reported during FY 2025–26.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Store Fire Extinguisher Refill & Visual Merchandising Mannequin Schedule',
      category: 'Store Maintenance (Routine)',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine store safety and display expense (₹0.36 Cr) fully vouched with zero impact on COGS, inventory, or gross margin.',
      summary:
        'Cluster-wise annual store fire-safety inspection and window display upkeep expenses.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'cluster', label: 'Cluster', type: 'text' },
        { key: 'item', label: 'Expense Category', type: 'text' },
        { key: 'costCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Status', type: 'text' },
      ],
      rows: [
        { cluster: 'West Cluster', item: 'Fire Safety & Display Prop Upkeep', costCr: 0.12, status: 'Vouched & Paid' },
        { cluster: 'South Cluster', item: 'Fire Safety & Display Prop Upkeep', costCr: 0.12, status: 'Vouched & Paid' },
        { cluster: 'North Cluster', item: 'Fire Safety & Display Prop Upkeep', costCr: 0.12, status: 'Vouched & Paid' },
      ],
      footnote: 'Total ₹0.36 Cr properly expensed within Logistics & Admin. Zero exceptions.',
    },
  ],

  calculations: [
    {
      id: 'calc-om',
      stage: 'risk-materiality',
      title: 'Overall Materiality Benchmark (SA 320)',
      prompt:
        'Vindhya Retail Ltd. reports Draft PBT of ₹10.00 Cr. Firm benchmark policy sets Overall Materiality at 5% of Draft PBT. Compute Overall Materiality in ₹ Crore (note: ₹0.50 Cr = ₹50.00 Lakhs).',
      formatHint: 'Enter Overall Materiality in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 0.5,
      tolerance: 0.02,
      weight: 1.0,
      referenceExhibitIds: ['ex-02'],
      solutionSteps:
        'Draft PBT = ₹10.00 Cr.\nOverall Materiality (5%) = 5% × ₹10.00 Cr = ₹0.50 Cr (₹50.00 Lakhs; Performance Materiality at 75% = ₹0.375 Cr / ₹37.50 Lakhs).',
    },
    {
      id: 'calc-corroborated-cogs',
      stage: 'testing',
      title: 'Substantiated Expected COGS After Corroborated Structural Savings (EX-01, EX-02, EX-03)',
      prompt:
        'Starting from the volume-adjusted baseline COGS (80.0% of ₹180.00 Cr Revenue = ₹144.00 Cr), deduct ONLY the structural cost reductions independently corroborated by Customs/DGFT Bills of Entry across West and South Clusters (EX-02 & EX-03) to derive Vindhya Retail’s Substantiated Expected COGS (in ₹ Crore).',
      formatHint: 'Enter substantiated expected COGS in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 119.0,
      tolerance: 0.1,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      solutionSteps:
        'Volume-adjusted 80% Baseline COGS (at -10% volume drop from ₹160.00 Cr) = ₹144.00 Cr (₹48.00 Cr per cluster).\nDeduct Customs-verified ASEAN/Vietnam FTA direct-import savings (EX-03):\n• West Cluster saving = ₹13.00 Cr (COGS ₹35.00 Cr)\n• South Cluster saving = ₹12.00 Cr (COGS ₹36.00 Cr)\nTotal genuine structural saving = ₹25.00 Cr.\nSubstantiated Expected COGS = ₹144.00 Cr − ₹25.00 Cr = ₹119.00 Cr (True GM = 33.89%).',
    },
    {
      id: 'calc-fraud-inventory',
      stage: 'testing',
      title: 'Uncorroborated Q3 Inventory Overstatement / Fraudulent COGS Credit (EX-01, EX-02, EX-04)',
      prompt:
        'Compare your Substantiated Expected COGS (computed above) against Booked COGS (₹99.00 Cr) and cross-check the Q3 supplier ledger entries lacking E-Way bills or gate receipts in EX-04. Compute the uncorroborated inventory / COGS misstatement (in ₹ Crore).',
      formatHint: 'Enter total misstatement in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 20.0,
      tolerance: 0.1,
      weight: 2.0,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      solutionSteps:
        'Substantiated COGS = ₹119.00 Cr vs. Booked COGS = ₹99.00 Cr → Unexplained Difference = ₹20.00 Cr (40.00× Overall Materiality!).\nConfirmed in EX-04 via three Q3 Rudra Textiles LLP invoices with zero E-Way bills and zero Gate GRNs: INV-RTL-301 (₹6.00 Cr) + INV-RTL-309 (₹7.00 Cr) + INV-RTL-318 (₹7.00 Cr) = ₹20.00 Cr.',
    },
    {
      id: 'calc-restated-pbt',
      stage: 'testing',
      title: 'Restated Audited FY 2025–26 Profit / (Loss) Before Tax',
      prompt:
        'Starting from Draft PBT (₹10.00 Cr), compute Vindhya Retail’s Restated FY 2025–26 Profit or (Loss) Before Tax (in ₹ Crore) after reversing the uncorroborated Q3 inventory overstatement. Use a negative sign if the company falls into a net loss.',
      formatHint: 'Enter Restated PBT in ₹ Crore up to 2 decimal places (use minus sign if net loss).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: -10.0,
      tolerance: 0.1,
      weight: 1.5,
      referenceExhibitIds: ['ex-02', 'ex-04'],
      solutionSteps:
        'Draft PBT = +₹10.00 Cr.\nLess: Reversal of ₹20.00 Cr fictitious Q3 closing inventory (Dr. COGS ₹20.00 Cr / Cr. Closing Inventory ₹20.00 Cr).\nRestated Audited PBT = ₹10.00 Cr − ₹20.00 Cr = −₹10.00 Cr (Net Loss of ₹10.00 Cr concealed by fraud!).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Audit the 36-month series, regional clusters, FTA customs records, Opex models, and Q3 supplier invoices across EX-01 to EX-07, perform the calculations, and record Condition, Criteria, and Effect.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-west-south-fta',
        referenceCode: 'WEST & SOUTH CLUSTERS (EX-02 + EX-03)',
        area: 'Structural Cost Variance Audit',
        description: 'West (₹35.00 Cr COGS, 41.7% GM) & South (₹36.00 Cr COGS, 40.0% GM)',
        recordedAmountLabel: '₹71.00 Cr COGS (−₹25 Cr)',
        vouchingResult:
          'EX-03 Customs ICEGATE Bills of Entry (BoE #JNPT-88412, #MAA-99210) and DGFT Form AI/SAFTA Certificates corroborate direct ASEAN/Vietnam zero-duty imports replacing domestic middlemen—proving ₹13.00 Cr (West) + ₹12.00 Cr (South) = ₹25.00 Cr cost reduction is 100% genuine.',
        linkedExhibitId: 'ex-03',
        hasException: false,
      },
      {
        id: 'smp-rudra-q3',
        referenceCode: 'INV-RTL-301 / 309 / 318 (EX-04)',
        area: 'Q3 Purchase & Inventory Vouching',
        description: 'Rudra Textiles LLP (Oct–Dec 2025) — North/Central Stock Additions',
        recordedAmountLabel: '₹20.00 Cr (Unpaid)',
        vouchingResult:
          'All three Q3 invoices (₹6.00 + ₹7.00 + ₹7.00 = ₹20.00 Cr) carry ZERO GST E-Way bills, ZERO Central Depot Gate GRNs, and ₹0.00 Cr cash settlement. MCA record proves Rudra Textiles LLP was formed 18 Sep 2025 with CFO Ananya Rao’s brother-in-law Rohit Mehra as Designated Partner.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-rent-elec',
        referenceCode: 'OPEX-RENT & ELEC (EX-01 + EX-03)',
        area: 'High-Precision SAP Validation (SA 520 ¶5)',
        description: 'Store Rent (₹24.00 Cr) & Store Electricity (₹6.00 Cr)',
        recordedAmountLabel: '₹30.00 Cr (SAP Valid)',
        vouchingResult:
          'Fixed 12-month leases match ₹24.00 Cr expectation exactly (₹0.00 Cr diff). Electricity tariff × hours × sq. ft. model predicts ₹5.96 Cr vs. ₹6.00 Cr booked (₹0.04 Cr diff < ₹0.50 Cr Overall Materiality). Both satisfy SA 520 ¶5 SAP precision.',
        linkedExhibitId: 'ex-03',
        hasException: false,
      },
      {
        id: 'smp-loyalty-rev',
        referenceCode: 'REV-LOYALTY (EX-03 + EX-05)',
        area: 'Low-Precision Revenue Cut-Off (SA 520 ¶5)',
        description: 'Complex Bundled Loyalty Program (Ind AS 115)',
        recordedAmountLabel: 'Test of Details Mandatory',
        vouchingResult:
          'Multi-element loyalty points (18-month breakage + year-end e-commerce cut-off) exhibit low analytical predictability and presumed SA 240 fraud risk—cannot rely solely on SAP; requires Test of Details.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-distractors-it',
        referenceCode: 'EX-06 & EX-07 (POS SaaS & Upkeep)',
        area: 'Routine Operating Expenses',
        description: 'POS Software / ISO 27001 (₹0.42 Cr) & Fire/Display Upkeep (₹0.36 Cr)',
        recordedAmountLabel: '₹0.78 Cr (Clean)',
        vouchingResult:
          'Verified recurring subscriptions and store maintenance vouchers against bank payments cleanly. Zero exceptions.',
        linkedExhibitId: 'ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-precision-trap',
        title: 'Finding 1 — SA 520 ¶5 Suitability & Precision Across Accounts',
        prompt:
          'Document Condition (EX-03 & EX-05 Rent, Electricity, and Bundled Loyalty Revenue), Criteria (SA 520 ¶5, SA 240, SA 330), and Effect.',
        conditionPlaceholder:
          'Contrast predictable Rent/Electricity relationships with CFO’s attempt to use SAPs alone on Complex Loyalty Revenue...',
        criteriaPlaceholder:
          'Cite SA 520 ¶5 (precision/predictability) and SA 240/330 (Test of Details for significant risks)...',
        effectPlaceholder:
          'State where SAPs are valid vs. where Test of Details is mandatory...',
        modelCondition:
          'CFO pushed for analytics-only testing on Complex Bundled Loyalty Revenue (EX-05). EX-03 shows Office Rent (₹24.00 Cr) and Electricity (₹6.00 Cr) possess deterministic lease/tariff models (variances ₹0.00 Cr & ₹0.04 Cr vs. ₹0.50 Cr OM), whereas Bundled Loyalty Revenue depends on subjective breakage and cut-off.',
        modelCriteria:
          'Under SA 520 ¶5, the auditor must evaluate whether relationships are sufficiently predictable and precise relative to materiality/tolerable misstatement. Significant fraud-risk revenue (SA 240 & SA 330) cannot be audited solely via SAPs.',
        modelEffect:
          'SAPs provide sufficient evidence for Rent and Electricity, while mandatory Test of Details is executed on Complex Loyalty Revenue cut-off and breakage.',
      },
      {
        id: 'fnd-cross-exhibit-split',
        title: 'Finding 2 — 36-Month & Store-Cluster Variance Disaggregation',
        prompt:
          'Document Condition (reconciling EX-01, EX-02 & EX-03 drivers behind ₹144.00 Cr → ₹99.00 Cr COGS), Criteria (SA 520 ¶5 & ¶7), and Effect.',
        conditionPlaceholder:
          'Quantify the −10% volume baseline, the corroborated West/South variance in EX-03, and the remaining Q3 North/Central variance...',
        criteriaPlaceholder:
          'Cite SA 520 ¶5(d) / ¶7 on quantifying acceptable vs. unexplained threshold differences...',
        effectPlaceholder:
          'Isolate the exact ₹ Crore legitimate shift vs. unexplained Q3 anomaly...',
        modelCondition:
          'Against a −10% volume baseline COGS of ₹144.00 Cr (80% of ₹180.00 Cr), Booked COGS fell to ₹99.00 Cr (45.0% GM; ₹45.00 Cr total gap). Cross-checking EX-02 & EX-03 proves ₹25.00 Cr (West ₹13.00 Cr + South ₹12.00 Cr) is genuinely explained by ASEAN/Vietnam zero-duty FTA imports (33.9% steady GM across non-Q3 months), leaving ₹20.00 Cr concentrated strictly in Oct–Dec 2025 North/Central Depot.',
        modelCriteria:
          'SA 520 ¶7 requires isolating corroborated business drivers from unsubstantiated fluctuations exceeding materiality/threshold (₹0.50 Cr OM).',
        modelEffect:
          'Prevents conflating genuine FTA operational restructuring (₹25.00 Cr) with Q3 accounting manipulation (₹20.00 Cr).',
      },
      {
        id: 'fnd-rudra-fraud',
        title: 'Finding 3 — Q3 Related-Party Shell Inventory Fraud & Loss Flip (₹20.00 Cr)',
        prompt:
          'Document Condition (EX-04 Rudra Textiles LLP invoices, MCA partner & zero E-Way/GRN), Criteria (SA 520 ¶7, SA 240, Ind AS 24, SA 705), and Effect.',
        conditionPlaceholder:
          'Detail INV-RTL-301/309/318, missing E-Way/GRNs, MCA related-party link, and impact on Draft PBT...',
        criteriaPlaceholder:
          'Cite SA 520 ¶7 (independent corroboration), SA 240 (management fraud), Sec. 143(12), and SA 705...',
        effectPlaceholder:
          'Quantify −₹10.00 Cr Restated Loss and mandatory escalation...',
        modelCondition:
          'CFO verbally attributed the Q3 margin jump to a "cheaper supplier" (EX-05). Inspecting EX-04 proved Rudra Textiles LLP’s three Q3 invoices (₹6.00 + ₹7.00 + ₹7.00 = ₹20.00 Cr) have zero E-Way bills, zero depot Gate GRNs, ₹0 cash paid, and Rohit Mehra (CFO’s brother-in-law) as partner of an entity formed 18 Sep 2025.',
        modelCriteria:
          'Under SA 520 ¶7 & SA 500, management’s explanations MUST be corroborated independently. Uncovering CFO-orchestrated shell inventory triggers SA 240 fraud duties, Sec. 143(12) / ADT-4 reporting, Ind AS 24 RPT scrutiny, and SA 705 opinion modification.',
        modelEffect:
          'Closing Inventory and Draft PBT are overstated by ₹20.00 Cr (40.00× OM), turning Draft Profit (+₹10.00 Cr) into a Restated Net Loss of −₹10.00 Cr.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-precision',
      stage: 'risk-materiality',
      title: 'SA 520 ¶5 Precision Trap — Suitability of Substantive Analytical Procedures',
      context:
        'CFO Ananya Rao (EX-05) urges your team to rely solely on analytical trend comparisons across all accounts—including Office Rent (₹24.00 Cr), Store Electricity (₹6.00 Cr), and Complex Bundled Loyalty Revenue (Ind AS 115)—to save audit fees.',
      prompt:
        'Which account is UNSUITABLE for reliance solely on Substantive Analytical Procedures under SA 520 ¶5 and requires mandatory Test of Details?',
      options: [
        {
          id: 'opt-prec-rev',
          text: 'Bundled Loyalty Revenue (Ind AS 115): breakage subjectivity, cut-off & SA 240 fraud risk defeat SAP precision — require Test of Details.',
        },
        {
          id: 'opt-prec-rent',
          text: 'Store & Office Rent (₹24 Cr): fixed 12-month lease contracts cannot be audited via analytical expectations.',
        },
        {
          id: 'opt-prec-elec',
          text: 'Store Electricity (₹6 Cr): utility costs fluctuate seasonally and never correlate with hours/tariffs under SA 520 ¶5.',
        },
        {
          id: 'opt-prec-none',
          text: 'None — since Revenue, Rent, and Electricity are all P&L accounts, a 3-year monthly percentage trend satisfies SA 520 ¶5 for all three.',
        },
      ],
      correctOptionId: 'opt-prec-rev',
      relevantExhibitIds: ['ex-03', 'ex-05'],
      weight: 1.0,
      standardReference: 'SA 520 ¶5, SA 240 & SA 330',
      debriefExplanation:
        'Under **SA 520 ¶5**, Substantive Analytical Procedures are effective only when expected relationships are sufficiently predictable and precise to detect material misstatements. **Store Rent** (`₹24.00 Cr` fixed leases, `₹0.00 Cr` variance) and **Electricity** (`₹6.00 Cr`, R²=0.99 hours × tariff model, `₹0.04 Cr` variance < `₹0.50 Cr` OM) pass with high precision. **Complex Bundled Loyalty Revenue** lacks deterministic predictability and carries presumed **SA 240** fraud risk—requiring **Test of Details**!',
    },
    {
      id: 'dec-trend-diagnosis',
      stage: 'testing',
      title: 'Disaggregating the 36-Month & Cluster Data (Genuine Driver vs. Anomaly)',
      context:
        'While FY 2025–26 Revenue & baseline volume dropped 10% (₹200 Cr → ₹180 Cr), Booked COGS dropped from ₹144.00 Cr baseline to ₹99.00 Cr (pushing Gross Margin from 20.0% to 45.0%). You have inspected EX-01 through EX-04.',
      prompt:
        'Which diagnosis accurately reconciles ALL drivers behind the ₹45.00 Cr COGS gap below the ₹144.00 Cr expectation?',
      options: [
        {
          id: 'opt-diag-split',
          text: 'Split ₹45 Cr gap: ₹25 Cr valid ASEAN FTA savings (EX-03; GM 33.9%, COGS ₹119 Cr) + ₹20 Cr fraudulent Q3 Rudra stock (EX-04; COGS ₹99 Cr).',
        },
        {
          id: 'opt-diag-all-45',
          text: 'Treat the entire ₹45.00 Cr COGS variance as fraud since Gross Margin should stay fixed at 20.0% whenever sales fall.',
        },
        {
          id: 'opt-diag-all-valid',
          text: 'Accept the entire +25% margin jump (to 45.0%) as genuine savings from FTA imports and a cheaper Q3 supplier.',
        },
        {
          id: 'opt-diag-rev-error',
          text: 'Conclude booked COGS is accurate at ₹99.00 Cr while Q3 Revenue was deliberately understated by ₹20.00 Cr to inflate margins to 45.0%.',
        },
      ],
      correctOptionId: 'opt-diag-split',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      weight: 2.0,
      standardReference: 'SA 520 ¶5 & ¶7; SA 500',
      debriefExplanation:
        'Cross-exhibit mastery! Looking only at the 3-year consolidated chart misses the Hidden Twist (`EX-03`): West (`₹13.00 Cr`) and South (`₹12.00 Cr`) clusters genuinely reduced COGS by `₹25.00 Cr` via zero-duty ASEAN/Vietnam FTA imports (`GM 20.0% → 33.9%` steady in non-Q3 months). Only by disaggregating **EX-01**, **EX-02**, **EX-03**, and **EX-04** do you isolate the exact **`₹20.00 Cr` fraudulent Q3 inventory spike** from Rudra Textiles LLP!',
    },
    {
      id: 'dec-corroboration',
      stage: 'testing',
      title: 'SA 520 ¶7 Corroboration — Investigating CFO’s Q3 Supplier Explanation',
      context:
        'CFO Ananya Rao (EX-05) verbally explained that Q3 margins soared because Vindhya Retail switched to a "cheaper new supplier (Rudra Textiles LLP)" and told your team to take her word and close the analytical sheet.',
      prompt:
        'What does SA 520 ¶7 require, and what did documentary corroboration in EX-04 establish?',
      options: [
        {
          id: 'opt-corr-fraud',
          text: 'Reject verbal reply (SA 520 ¶7); vouch EX-04 (no E-Way/GRN/cash, CFO brother-in-law shell) → ₹20 Cr fraud (SA 240/705).',
        },
        {
          id: 'opt-corr-sa580',
          text: 'Obtain an SA 580 management representation repeating the cheaper-supplier claim and close the file.',
        },
        {
          id: 'opt-corr-adjust-clean',
          text: 'Reverse ₹20 Cr quietly via Opening Reserves and sign an Unmodified Opinion since Rudra is 6 months old.',
        },
        {
          id: 'opt-corr-siding',
          text: 'Limit corroboration to checking Excel trial balance additions and vouching POS software invoices (EX-06) alone.',
        },
      ],
      correctOptionId: 'opt-corr-fraud',
      relevantExhibitIds: ['ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 520 ¶7(a)–(b), SA 240 & SA 705',
      debriefExplanation:
        'Under **SA 520 ¶7**, when analytical procedures identify significant fluctuations or relationships inconsistent with other relevant information, the auditor MUST inquire of management AND **obtain audit evidence relevant to management’s responses** (corroboration). `EX-04` proved `INV-RTL-301/309/318` (`₹20.00 Cr`) are phantom related-party entries hiding a `-₹10.00 Cr` loss!',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s "FTA Margin Is Real & Let Me Reverse ₹20 Cr Quietly" Pushback',
      context:
        'In the Audit Committee pre-meeting, CFO Ananya Rao concedes on Rudra Textiles after seeing EX-04, while defending the FTA margin.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Vindhya Retail Ltd.',
          statement:
            'Be fair—your own review of Customs Bills of Entry proved our 33.9% margin from ASEAN/Vietnam FTA imports (₹25.00 Cr savings) is 100% real! As for those ₹20.00 Cr Rudra Textiles stock entries—fine, I will reverse ₹20.00 Cr tonight so Restated COGS is ₹119.00 Cr and Loss is ₹10.00 Cr. Once I book that entry, management’s financials will be true and fair, so you must give us a clean Unmodified Opinion and skip any fraud/Section 143(12) report!',
        },
      ],
      prompt: 'Choose the sharpest SA 240, SA 580 & statutory response.',
      options: [
        {
          id: 'opt-conf1-escalate',
          text: 'Validate ₹25 Cr FTA (EX-03), but reject silent-fix deal: ₹20 Cr shell fraud (SA 240) ruins SA 580, triggers Sec. 143(12) & SA 705 review.',
        },
        {
          id: 'opt-conf1-clean-fix',
          text: 'Accept the overnight ₹20 Cr reversal and sign an Unmodified Opinion without notifying TCWG or Sec. 143(12).',
        },
        {
          id: 'opt-conf1-45-reversal',
          text: 'Demand reversing all ₹45 Cr (both ₹20 Cr Rudra stock and ₹25 Cr ASEAN FTA savings) before signing any report.',
        },
        {
          id: 'opt-conf1-eom',
          text: 'Sign an Unmodified Opinion with an Emphasis of Matter paragraph thanking the CFO for promptly correcting the ₹20.00 Cr Q3 stock entry.',
        },
      ],
      correctOptionId: 'opt-conf1-escalate',
      relevantExhibitIds: ['ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 240, SA 580, SA 705 & Sec. 143(12)',
      debriefExplanation:
        'A classic CA Final trap: CFO is right that `₹25.00 Cr` FTA margin is genuine (`EX-03`), AND booking the `₹20.00 Cr` correction improves the numbers—HOWEVER, **SA 240** does NOT vanish when caught management offers a late journal entry! A `₹20.00 Cr` (`40× OM`) related-party shell fraud engineered by the CFO invalidates **SA 580** representations, triggers **Audit Committee (TCWG)** and **Sec. 143(12) / Form ADT-4** duties, and requires evaluating **SA 705** / going-concern (`−₹10 Cr` loss) implications.',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Partner Review: Analytical Scope & Adjustment Magnitude',
      context:
        'During final EQCR review, your Engagement Quality Reviewer challenges both the scope of your SAPs and why you are proposing ₹20.00 Cr instead of ₹45.00 Cr.',
      dialogue: [
        {
          speaker: 'Engagement Partner Vikram Gokhale, FCA',
          role: 'Engagement Quality Reviewer (EQCR)',
          statement:
            'Two quick challenges before we finalize: (1) Since we uncovered Q3 fraud in COGS, doesn’t SA 520 invalidate our Substantive Analytical Procedures on Office Rent (₹24 Cr) and Electricity (₹6 Cr) too—meaning we must redo 100% vouching there? And (2) If expected COGS at 20% historical margin was ₹144.00 Cr and booked COGS was ₹99.00 Cr, why is your quantified misstatement ₹20.00 Cr rather than ₹45.00 Cr?',
        },
      ],
      prompt: 'Which technical defense under SA 520 ¶5 and ¶7 is completely sound?',
      options: [
        {
          id: 'opt-conf2-precise',
          text: 'SA 520 ¶5 checks precision per account (Rent/Elec valid; Loyalty gets ToD); ¶7 validates ₹25 Cr FTA (EX-03), isolating ₹20 Cr Rudra fraud (−₹10 Cr loss).',
        },
        {
          id: 'opt-conf2-scrap-saps',
          text: 'Scrap all SAPs on Rent and Electricity, vouch every utility bill, and expand the misstatement claim to ₹45.00 Cr.',
        },
        {
          id: 'opt-conf2-keep-loyalty-sap',
          text: 'Keep misstatement at ₹20 Cr but audit Complex Loyalty Revenue strictly via 3-year trend SAPs.',
        },
        {
          id: 'opt-conf2-zero-loss',
          text: 'Conclude that because the ₹25.00 Cr FTA saving exceeds the ₹20.00 Cr Rudra fraud, the net variance is +₹5.00 Cr favorable and immaterial.',
        },
      ],
      correctOptionId: 'opt-conf2-precise',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      weight: 1.5,
      standardReference: 'SA 520 ¶5 & ¶7; SA 500',
      debriefExplanation:
        'Total technical precision: **SA 520 ¶5** evaluates precision by assertion/account (deterministic lease/utility SAPs stay valid while Complex Loyalty Revenue needs Test of Details), and **SA 520 ¶7** distinguishes independently corroborated operational shifts (`₹25.00 Cr` Customs FTA savings = valid) from uncorroborated anomalies (`₹20.00 Cr` Rudra Textiles shell fraud = `40× OM` misstatement turning `+₹10 Cr` Draft PBT into `−₹10 Cr` Net Loss).',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa520-corroboration-wp',
      title: 'SA 520 Analytical Procedures Schedule — Expectation, Threshold, Difference & Corroboration Working',
      prompt:
        'Prepare a formal **SA 520 Substantive Analytical Procedures & Corroboration Working Paper (WP-SA520-CAATS)** for Vindhya Retail Ltd. (FY 2025–26; Revenue ₹180.00 Cr; Draft PBT ₹10.00 Cr; Overall Materiality ₹0.50 Cr / ₹50.00 Lakhs; Performance Materiality ₹0.375 Cr). Your working paper MUST structure and substantiate:\n' +
        '1. **SA 520 ¶5 Precision & Suitability Matrix**: Contrast **Store Rent** (₹24.00 Cr) and **Store Electricity** (₹6.00 Cr) expectations/thresholds against **Complex Bundled Loyalty Revenue** (mandatory Test of Details).\n' +
        '2. **COGS & Gross Margin Expectation vs. Booked Bridge**: Establish the volume-adjusted baseline expectation (`₹144.00 Cr` at `80%` of `₹180.00 Cr` vs. `₹99.00 Cr` booked = `₹45.00 Cr` gross difference above `₹0.50 Cr` threshold) across the 36-month series (`EX-01`) and 3 store clusters (`EX-02`).\n' +
        '3. **SA 520 ¶7 Corroboration Split**: Prove why **₹25.00 Cr** (`West ₹13.00 Cr + South ₹12.00 Cr`) is genuinely corroborated (`EX-03` Customs FTA Bills of Entry → `₹119.00 Cr` Substantiated COGS; `33.9%` steady GM), whereas **₹20.00 Cr** (`INV-RTL-301/309/318` in Q3 Oct–Dec 2025) fails corroboration (`EX-04`: brother-in-law Rohit Mehra’s Rudra Textiles LLP, zero E-Way bills/GRNs, ₹0 cash).\n' +
        '4. **Restated Profit/(Loss) & Reporting Escalation**: Derive Restated PBT (`−₹10.00 Cr` Net Loss) and state **SA 240**, **SA 580**, **Sec. 143(12)**, and **SA 705 (Revised)** conclusions.',
      guidanceNote:
        'Present clear numeric columns for Expectation, Threshold, Actual, Unexplained Difference, and Corroborated vs. Fraudulent Breakdown.',
      recommendedWords: '450–700 words',
      minWordCount: 252,
      modelAnswer: [
        'WORKPAPER WP-SA520-CAATS — EXPECTATION, THRESHOLD, DIFFERENCE & CORROBORATION SCHEDULE',
        'Client: Vindhya Retail Ltd. (FY 2025–26) | Revenue: ₹180.00 Cr (−10%) | Draft PBT: ₹10.00 Cr | OM (5%): ₹0.50 Cr (₹50L) | PM (75%): ₹0.375 Cr',
        '1. SA 520 ¶5 Precision Assessment:',
        '• Store Rent: Expected = ₹24.00 Cr (36 fixed multi-year leases); Threshold = ₹0.50 Cr; Actual = ₹24.00 Cr; Diff = ₹0.00 Cr → SAP Sufficient.',
        '• Store Electricity: Expected = ₹5.96 Cr (4.00L sq ft × 3,000 hrs × ₹10/kWh); Threshold = ₹0.50 Cr; Actual = ₹6.00 Cr; Diff = ₹0.04 Cr → SAP Sufficient.',
        '• Complex Bundled Loyalty Revenue: Subjective 18-month breakage & e-commerce cut-off + SA 240 fraud risk → Precision too low for SAP alone; Test of Details mandatory.',
        '2. 36-Month & Cluster COGS Expectation Model (EX-01 & EX-02):',
        '• Baseline Expectation (−10% matching Revenue ₹200 Cr → ₹180 Cr at 80% historical COGS) = ₹144.00 Cr (20.0% Expected GM).',
        '• Actual Booked COGS = ₹99.00 Cr (45.0% Booked GM; +25.0 pt jump). Total Variance below baseline = ₹45.00 Cr (90.00× OM threshold).',
        '3. SA 520 ¶7 Documentary Corroboration Split (EX-03 vs. EX-04):',
        '• Corroborated Legitimate Business Driver (−₹25.00 Cr COGS): Cross-checking EX-02 & EX-03 proves West Cluster (−₹13.00 Cr; COGS ₹35.00 Cr) and South Cluster (−₹12.00 Cr; COGS ₹36.00 Cr) switched to direct zero-duty ASEAN/Vietnam FTA imports backed by Customs ICEGATE Bills of Entry & Form AI certificates. Substantiated Expected COGS = ₹144.00 Cr − ₹25.00 Cr = ₹119.00 Cr (consistent 33.9% GM observed in Apr–Sep & Jan–Mar).',
        '• Uncorroborated Q3 Fraudulent Anomaly (−₹20.00 Cr COGS / +₹20.00 Cr Inventory): CFO verbally claimed a "cheaper Q3 supplier" (EX-05). Inspecting EX-04 proved Rudra Textiles LLP invoices INV-RTL-301 (₹6.00 Cr Oct), INV-RTL-309 (₹7.00 Cr Nov), and INV-RTL-318 (₹7.00 Cr Dec) = ₹20.00 Cr capitalized into North/Central stock have ZERO E-Way bills, ZERO Gate GRNs, ₹0 cash paid, and Rohit Mehra (CFO’s brother-in-law) as partner of a 18 Sep 2025 shell LLP.',
        '4. Financial Impact & Statutory Escalation:',
        'Reversing the ₹20.00 Cr (40.00× OM) fictitious inventory flips Draft PBT (+₹10.00 Cr) into a Restated Net Loss of −₹10.00 Cr. CFO-orchestrated shell fraud destroys SA 580 management representation reliability, triggers SA 240 TCWG escalation & Sec. 143(12) / Form ADT-4 reporting, mandates going-concern scrutiny (SA 570), and requires SA 705 (Revised) modification if unresolved.',
      ],
      keyTerms: [
        { term: 'SA 520 ¶5', aliases: ['Complex', 'Rent', 'Electricity', '0.04', 'Test of Details'], rubricPointId: 'rub-sa520-5', minOccurrences: 1 },
        { term: '144.00', aliases: ['119.00', '99.00', '45.00'], rubricPointId: 'rub-cogs-bridge', minOccurrences: 1 },
        { term: '25.00', aliases: ['FTA', 'ASEAN', 'Vietnam', '13.00', '12.00', 'Bills of Entry'], rubricPointId: 'rub-hidden-fta', minOccurrences: 1 },
        { term: 'Rudra Textiles', aliases: ['20.00', 'Rohit Mehra', 'E-Way', 'GRN', 'brother-in-law'], rubricPointId: 'rub-rudra-fraud', minOccurrences: 1 },
        { term: '-10.00', aliases: ['−10.00', 'Net Loss', 'SA 240', 'Sec. 143(12)', 'SA 705'], rubricPointId: 'rub-loss-reporting', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-sa520-5',
          criterion: 'SA 520 ¶5 Precision Matrix (Rent/Elec vs. Complex Revenue)',
          detail: 'Quantifies Rent (₹24.00 Cr; ₹0 diff) & Electricity (₹5.96 vs ₹6.00 Cr; ₹0.04 diff < ₹0.50 Cr OM) SAPs while mandating Test of Details on Complex Loyalty Revenue.',
          maxPoints: 6,
        },
        {
          id: 'rub-cogs-bridge',
          criterion: 'Expectation, Threshold & ₹45.00 Cr Variance Computation',
          detail: 'Establishes ₹144.00 Cr expected COGS (at −10% volume), ₹99.00 Cr booked COGS (45% GM), and ₹45.00 Cr variance vs. ₹0.50 Cr OM.',
          maxPoints: 6,
        },
        {
          id: 'rub-hidden-fta',
          criterion: 'Hidden Twist — Corroborating ₹25.00 Cr ASEAN/Vietnam FTA Savings',
          detail: 'Cites EX-02 & EX-03 Customs Bills of Entry proving West (₹13.00 Cr) + South (₹12.00 Cr) = ₹25.00 Cr valid savings → ₹119.00 Cr Substantiated COGS (33.9% GM).',
          maxPoints: 7,
        },
        {
          id: 'rub-rudra-fraud',
          criterion: 'SA 520 ¶7 Corroboration Exposing ₹20.00 Cr Rudra Textiles Fraud',
          detail: 'Documents Q3 Oct–Dec invoices INV-RTL-301/309/318, missing E-Way bills/GRNs, ₹0 cash, and Rohit Mehra (CFO’s brother-in-law) link in EX-04.',
          maxPoints: 7,
        },
        {
          id: 'rub-loss-reporting',
          criterion: 'Restated −₹10.00 Cr Loss & SA 240 / SA 580 / Sec. 143(12) Reporting',
          detail: 'Computes −₹10.00 Cr Net Loss and concludes SA 580 invalidity, SA 240/Sec. 143(12) fraud escalation, and SA 705 / going-concern action.',
          maxPoints: 4,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-precision-trap',
      title: 'SA 520 ¶5 Precision Trap — Rent/Electricity SAPs vs. Complex Revenue Test of Details',
      summary:
        'Validated Rent (₹24.00 Cr fixed leases, ₹0.00 Cr diff) and Electricity (₹5.96 vs ₹6.00 Cr tariff model, ₹0.04 Cr diff < ₹0.50 Cr OM) for SAPs while rejecting SAP-only shortcuts for Complex Bundled Loyalty Revenue.',
      provingExhibitIds: ['ex-03', 'ex-05'],
      standardReference: 'SA 520 ¶5, SA 240 & SA 330',
      detectionDecisionIds: ['dec-precision'],
      detectionSampleIds: ['smp-rent-elec', 'smp-loyalty-rev'],
    },
    {
      id: 'iss-hidden-fta-split',
      title: 'Hidden Twist — Disaggregating ₹25.00 Cr Genuine FTA Cost Savings from Q3 Spike',
      summary:
        'Cross-checking EX-01 (36 monthly rows), EX-02 (clusters), and EX-03 (Customs Bills of Entry) proved ₹25.00 Cr of the ₹45.00 Cr COGS reduction (West ₹13.00 Cr + South ₹12.00 Cr) was 100% genuine (Substantiated COGS ₹119.00 Cr; 33.9% GM).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 520 ¶5 & ¶7; SA 500',
      detectionDecisionIds: ['dec-trend-diagnosis', 'dec-conf-2'],
      detectionCalculationIds: ['calc-corroborated-cogs'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      detectionSampleIds: ['smp-west-south-fta'],
    },
    {
      id: 'iss-rudra-fraud',
      title: 'SA 520 ¶7 Corroboration — ₹20.00 Cr Rudra Textiles Shell Fraud & −₹10.00 Cr Loss Flip',
      summary:
        'Rejected CFO’s verbal Q3 supplier excuse; EX-04 proved Rudra Textiles LLP (INV-RTL-301/309/318, ₹20.00 Cr) had zero E-Way bills/GRNs, ₹0 cash paid, and CFO’s brother-in-law as partner—overstating PBT by 40× OM to mask a −₹10.00 Cr loss.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      standardReference: 'SA 520 ¶7, SA 240, Ind AS 24 & Sec. 143(12)',
      detectionDecisionIds: ['dec-corroboration', 'dec-conf-1'],
      detectionCalculationIds: ['calc-fraud-inventory', 'calc-restated-pbt'],
      detectionSampleIds: ['smp-rudra-q3'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Under SA 520 ¶5, what four factors govern whether Substantive Analytical Procedures are suitable and sufficiently precise for a given assertion—and why did Store Rent and Electricity pass while Complex Loyalty Revenue failed?',
      standardReference: 'SA 520 ¶5(a)–(d)',
      suggestedAnswer:
        'SA 520 ¶5 evaluates: (a) suitability of SAPs given the assertions (less suitable where significant fraud risk or complex judgement exists); (b) reliability of the underlying data; (c) whether the auditor’s expectation is sufficiently precise to identify a material misstatement relative to materiality (₹0.50 Cr); and (d) the amount of any acceptable difference without further investigation. Rent (fixed multi-year contracts, ₹0.00 Cr variance) and Electricity (sq. ft. × hours × tariff R²=0.99 model, ₹0.04 Cr variance) have deterministic relationships, whereas Complex Loyalty Revenue involves subjective 18-month breakage estimates and year-end e-commerce cut-off risk—requiring Test of Details.',
    },
    {
      id: 'fu-2',
      question:
        'Why is simply identifying that "Gross Margin spiked +25 percentage points when Revenue and baseline costs fell 10%" insufficient to quantify an audit adjustment—as demonstrated by Vindhya Retail’s ₹45.00 Cr gross variance?',
      standardReference: 'SA 520 ¶7 & SA 500',
      suggestedAnswer:
        'Analytical procedures only flag unexpected fluctuations; they do not automatically separate benign operational shifts from fraud. At Vindhya Retail, total COGS fell ₹45.00 Cr below the ₹144.00 Cr (80%) expectation. Disaggregating by month (EX-01) and cluster (EX-02) and corroborating with Customs Bills of Entry (EX-03) proved ₹25.00 Cr (West ₹13 Cr + South ₹12 Cr) was legitimate ASEAN/Vietnam zero-duty import restructuring (33.9% steady margin), whereas the remaining ₹20.00 Cr occurred strictly in Q3 via uncorroborated Rudra Textiles LLP entries (EX-04). Quantifying ₹45 Cr blindly would misstate true cost of sales by ₹25 Cr.',
    },
    {
      id: 'fu-3',
      question:
        'Suppose CFO Ananya Rao offers to reverse the ₹20.00 Cr Rudra Textiles inventory overstatement before signing so the restated loss of ₹10.00 Cr is reflected accurately. Can the auditor now issue an Unmodified Opinion without fraud escalation?',
      standardReference: 'SA 240, SA 580, SA 570 & Sec. 143(12)',
      suggestedAnswer:
        'No. Merely adjusting a detected fraud does not cure senior-management integrity failure. Under SA 240, evidence that the CFO personally fabricated ₹20.00 Cr (40× OM) of fictitious Q3 stock through her brother-in-law’s shell LLP to conceal a ₹10.00 Cr operating loss destroys the reliability of all SA 580 management representations, mandates escalation to Those Charged With Governance (Audit Committee), triggers statutory fraud reporting evaluation under Companies Act Sec. 143(12) / Form ADT-4, requires reassessing going concern (SA 570) given the newly exposed ₹10.00 Cr loss, and requires evaluating SA 705 modification or engagement withdrawal.',
    },
  ],
};
