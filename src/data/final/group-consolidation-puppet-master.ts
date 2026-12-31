import type { FinalCaseDefinition } from './types';

export const GROUP_CONSOLIDATION_PUPPET_MASTER_CASE: FinalCaseDefinition = {
  id: 'group-consolidation-puppet-master',
  clientId: 'ca-final-group-consolidation',
  caseCode: 'FIN-GRP-CFS',
  title: 'Group Audit & Consolidation — The Puppet Master',
  subtitle:
    'SA 600 Component Materiality Cushion, Ind AS 110 vs Ind AS 28 Eliminations, Hidden Control Reassessment, Extant SA 600 Division of Responsibility & SA 705 Group Opinion',
  auditType:
    'Group Audit & Ind AS Consolidation — SA 600 (Extant), SA 320, SA 705, SA 706, Ind AS 110, Ind AS 28 & Ind AS 24',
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
    clientName: 'Sahyadri Consolidated Engineering Ltd. (Group)',
    entityProfile:
      'Listed Industrial Conglomerate · Draft Consolidated Assets: ₹5,000.00 Cr · Revenue: ₹3,200.00 Cr · Draft Group PBT: ₹160.00 Cr · Pune',
    roleTitle: 'Group Engagement Manager — Deshmukh & Associates LLP (Principal Auditor)',
    reportingPeriod: 'FY 2025–26 (Consolidated Financial Statements as at 31 March 2026)',
    applicableStandards: [
      'Extant SA 600 — Using the Work of Another Auditor (Division of Responsibility via Other Matter, ¶11–21; distinct from PROPOSED sole-liability revision)',
      'SA 320 (Materiality in Planning and Performing an Audit — Component Materiality Cushion below Group Materiality)',
      'SA 705 (Modifications to the Opinion — Qualified / Adverse Group Opinion) & SA 706 (Other Matter Paragraph)',
      'Ind AS 110 — Consolidated Financial Statements (Control Assessment ¶7, ¶B15, ¶B47; 100% Line-by-Line Eliminations & NCI)',
      'Ind AS 28 (Investments in Associates — Equity Method & Proportionate URP) & Ind AS 24 (Related Party Disclosures)',
    ],
    background: [
      'Deshmukh & Associates LLP serves as Principal Auditor of Sahyadri Consolidated Engineering Ltd. (“Parent”) for FY 2025–26. Planning Group Overall Materiality has been set at ₹100.00 Crore (based on ~2% of Draft Consolidated Assets of ₹5,000.00 Crore, alongside ₹3,200.00 Crore Consolidated Revenue and ₹160.00 Crore Draft Group PBT).',
      'Your firm directly audits Parent, Sub A — Sahyadri Precision Castings Ltd. (100% owned), and Sub B — Vindhya Industrial Systems Ltd. (80% owned, 20% NCI). Sub C — Deccan Heavy Logistics Pvt. Ltd. (75% owned, 25% NCI) is audited by component auditor Engagement Partner Ramesh Verma & Co., who issued a clearance package. The group also holds equity stakes in Assoc D — Godavari Robotics Pvt. Ltd. (30%) and Investee E — Narmada Automation Pvt. Ltd. (42%).',
      'Your workpaper vault holds the Group Ownership & Draft Financial Table (EX-01), the Consolidation Eliminations, URP & NCI Schedule (EX-02), the Component Materiality & SA 600 Policy Memo (EX-03), the Executed Shareholders’ Agreements Compendium (EX-04), Engagement Partner Ramesh Verma’s Clearance Report on Sub C (EX-05), Group CFO correspondence (EX-06), plus two routine administrative logs.',
      'Reconcile component materiality allocations, execute Ind AS 110 vs Ind AS 28 consolidation entries, verify investee control assessments across legal agreements, evaluate Engagement Partner Ramesh Verma’s exceptions under extant SA 600, and prepare the consolidation journal entries and Group Independent Auditor’s Report.',
    ],
    objectives: [
      'Enforce SA 600 + SA 320 materiality aggregation discipline by lowering combined subsidiary allocations to 75–80% (₹75.00 Crore) below the ₹100.00 Crore group ceiling.',
      'Separate Ind AS 110 line-by-line eliminations (100% of Parent → Sub A ₹50.00 Cr goods + ₹5.00 Cr URP and Sub B ₹2.00 Cr intra-group dividend) from Ind AS 28 proportionate equity accounting (30% share of URP on Parent → Assoc D ₹10.00 Cr sales).',
      'Inspect legal agreements carefully to verify whether every investee’s Ind AS 110 vs Ind AS 28 classification matches substantive control rather than simple % shareholding.',
      'Apply extant SA 600 accurately (Other Matter division-of-responsibility rules vs unresolved component misstatements — never falsely claiming sole principal-auditor liability for properly relied-upon work) and modify the Group Opinion under SA 705 for Sub C’s ₹50.00 Cr inventory error and ₹15.00 Cr RPT omission.',
    ],
    financialSnapshot: [
      {
        label: 'Group Overall Materiality',
        value: '₹100.00 Cr',
        sublabel: 'Target Component Sum: ₹75.00 Cr (75%)',
      },
      {
        label: 'Draft Group Assets / PBT',
        value: '₹5,000 / ₹160 Cr',
        sublabel: 'Sub A + Sub B + Sub C Consolidated',
      },
      {
        label: 'Sub C Unresolved Issues',
        value: '₹50 Cr Inv. + ₹15 Cr RPT',
        sublabel: 'Audited by Engagement Partner Ramesh Verma & Co.',
      },
      {
        label: 'Equity-Staked Investees',
        value: 'Assoc D (30%) · Inv E (42%)',
        sublabel: 'Verify Legal Agreements in EX-04',
      },
    ],
    partnerMemo:
      'Engagement Partner: "Never allocate 100% of Group Materiality across components with zero aggregation cushion. Check every Shareholders’ Agreement in EX-04 before accepting management’s equity-method labels, distinguish extant SA 600 division-of-responsibility clearly from the proposed sole-liability standard, and refuse to pass Engagement Partner Ramesh’s unresolved ₹50 Crore inventory misstatement."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Group Corporate Structure, Shareholding & Draft Component Financials (31 March 2026)',
      category: 'Group Entity Register',
      date: '15 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes baseline subsidiary sizes (Sub A ₹2,200 Cr, Sub B ₹1,600 Cr, Sub C ₹1,200 Cr = ₹5,000 Cr Assets; ₹160 Cr Draft PBT) and lists Investee E (Narmada Automation Pvt. Ltd.) at 42% equity under Ind AS 28 Equity Method (₹8.40 Cr profit pickup), setting up the control-flip cross-check with EX-04.',
      summary:
        'Group consolidation hierarchy showing direct equity ownership %, auditor assignments, and standalone financial metrics prior to audit adjustments.',
      unitNote: 'Amounts in ₹ Crore. Draft Consolidated Assets = ₹5,000.00 Cr; Draft Revenue = ₹3,200.00 Cr; Draft Consolidated PAT = ₹151.00 Cr (excl. Assoc/Inv pickups).',
      columns: [
        { key: 'entity', label: 'Group Entity & Auditor', type: 'text' },
        { key: 'equityPct', label: 'Parent Voting %', type: 'percent', align: 'right' },
        { key: 'draftTreatment', label: 'Management Draft Accounting', type: 'text' },
        { key: 'assetsCr', label: 'Total Assets (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'revenueCr', label: 'Revenue (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'patCr', label: 'Standalone PAT (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          entity: 'Sub A · Sahyadri Precision Castings Ltd. (Principal Auditor)',
          equityPct: 100.0,
          draftTreatment: 'Ind AS 110 Subsidiary (0% NCI)',
          assetsCr: 2200.0,
          revenueCr: 1500.0,
          patCr: 70.0,
        },
        {
          entity: 'Sub B · Vindhya Industrial Systems Ltd. (Principal Auditor)',
          equityPct: 80.0,
          draftTreatment: 'Ind AS 110 Subsidiary (20% NCI)',
          assetsCr: 1600.0,
          revenueCr: 1000.0,
          patCr: 45.0,
        },
        {
          entity: 'Sub C · Deccan Heavy Logistics Pvt. Ltd. (Engagement Partner Ramesh Verma)',
          equityPct: 75.0,
          draftTreatment: 'Ind AS 110 Subsidiary (25% NCI)',
          assetsCr: 1200.0,
          revenueCr: 700.0,
          patCr: 36.0,
        },
        {
          entity: 'Assoc D · Godavari Robotics Pvt. Ltd. (Other Auditor)',
          equityPct: 30.0,
          draftTreatment: 'Ind AS 28 Associate (30% Equity Pickup = ₹4.50 Cr)',
          assetsCr: 180.0,
          revenueCr: 140.0,
          patCr: 15.0,
        },
        {
          entity: 'Investee E · Narmada Automation Pvt. Ltd. (Other Auditor)',
          equityPct: 42.0,
          draftTreatment: 'Ind AS 28 Associate (42% Equity Pickup = ₹8.40 Cr)',
          assetsCr: 120.0,
          revenueCr: 90.0,
          patCr: 20.0,
        },
      ],
      footnote:
        'Parent Standalone holds investments in subsidiaries/associates; external operating balances sit in Sub A–C (Total Assets = ₹5,000.00 Cr, Revenue = ₹3,200.00 Cr, Draft Group PBT = ₹160.00 Cr). Investee E Net Assets (Equity) = ₹60.00 Cr (Assets ₹120.00 Cr − Liabilities ₹60.00 Cr).',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'CFS Workings — Intra-Group Sales, Unrealised Profit (URP), Dividends & NCI Rollforward',
      category: 'Consolidation Workpapers',
      date: '18 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Details exact consolidation data: Parent → Sub A ₹50.00 Cr goods (20% margin, ₹25.00 Cr unsold → ₹5.00 Cr URP); Parent → Assoc D ₹10.00 Cr goods (20% margin, ₹5.00 Cr unsold → ₹0.30 Cr 30% proportionate URP); Sub B ₹2.50 Cr dividend (₹2.00 Cr to Parent eliminated, ₹0.50 Cr to NCI); plus Sub B (20%) & Sub C (25%) NCI shares.',
      summary:
        'Schedule of inter-company transactions, closing inventory margins, intra-group dividends, and Non-Controlling Interest movements prepared by Group Consolidation Desk.',
      unitNote: 'Amounts in ₹ Crore. Gross Margin = 20% on Selling Price across both inter-company supply streams.',
      columns: [
        { key: 'ref', label: 'CFS Workpaper Line', type: 'text' },
        { key: 'parties', label: 'Counterparties & Ownership', type: 'text' },
        { key: 'grossCr', label: 'Transaction Value (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'terms', label: 'Margin, Unsold Stock & NCI Parameters', type: 'text' },
      ],
      rows: [
        {
          ref: 'CFS-TXN-01 · Subsidiary Goods Sale',
          parties: 'Parent → Sub A (100% Subsidiary)',
          grossCr: 50.0,
          terms: 'Sold at 20% margin on sales; 50% (₹25.00 Cr) remains in Sub A closing stock',
        },
        {
          ref: 'CFS-TXN-02 · Associate Goods Sale',
          parties: 'Parent → Assoc D (30% Associate)',
          grossCr: 10.0,
          terms: 'Sold at 20% margin on sales; 50% (₹5.00 Cr) remains in Assoc D closing stock',
        },
        {
          ref: 'CFS-TXN-03 · Subsidiary Dividend',
          parties: 'Sub B (80% Owned, 20% NCI) → Parent & NCI',
          grossCr: 2.5,
          terms: 'Total Dividend ₹2.50 Cr: ₹2.00 Cr (80%) received by Parent; ₹0.50 Cr (20%) paid to NCI',
        },
        {
          ref: 'CFS-NCI-01 · Sub B & Sub C NCI Profit',
          parties: 'Sub B (20% NCI) & Sub C (25% NCI)',
          grossCr: 18.0,
          terms: 'Draft NCI PAT: Sub B (20% × ₹45 Cr = ₹9.00 Cr) + Sub C draft (25% × ₹36 Cr = ₹9.00 Cr)',
        },
      ],
      footnote:
        'Management’s draft CFS erroneously eliminated 100% of CFS-TXN-02 (₹10.00 Cr Revenue/COGS with Assoc D) while omitting the ₹5.00 Cr URP elimination on Sub A stock and treating Sub B’s ₹2.00 Cr dividend as external Other Income.',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Group Audit Scoping & Component Materiality Allocation Memo (SA 600 & SA 320)',
      category: 'Planning & SA 600 Policy',
      date: '08 November 2025',
      kind: 'document',
      issuer: 'National Assurance Technical Desk — Deshmukh & Associates LLP',
      referenceNo: 'TECH-SA600-CFS-2026-01',
      isKeyEvidence: true,
      evidenceRationale:
        'Contrasts management/senior’s flawed ₹100.00 Cr zero-cushion allocation (₹60 + ₹30 + ₹10 Cr) against SA 600/SA 320’s prudent 75–80% ceiling (₹75.00 Cr leaving ₹25.00 Cr cushion), and clarifies extant SA 600 division-of-responsibility rules vs the PROPOSED sole-liability model.',
      summary:
        'Approved group audit planning memorandum setting Group Overall Materiality, component allocation rules, and extant SA 600 reporting standards.',
      sections: [
        {
          heading: '1. Component Materiality Aggregation Trap (SA 320 & SA 600)',
          paragraphs: [
            'Group Overall Materiality for Sahyadri Consolidated Engineering Ltd. is established at ₹100.00 Crore. An initial junior worksheet proposed allocating Sub A = ₹60.00 Cr, Sub B = ₹30.00 Cr, and Sub C = ₹10.00 Cr (Sum = ₹100.00 Cr — zero buffer for undetected misstatements).',
            'Technical Desk Directive: To reduce aggregation risk to an acceptably low level, total combined component materiality across subsidiaries must be maintained in the 75–80% band (Target Aggregate = ₹75.00 Crore, e.g., Sub A ₹40.00 Cr, Sub B ₹22.00 Cr, Sub C ₹13.00 Cr), preserving a ₹25.00 Crore unallocated cushion.',
          ],
        },
        {
          heading: '2. Extant ICAI SA 600 Governance Standard (Division of Responsibility)',
          paragraphs: [
            'Under extant ICAI SA 600 (“Using the Work of Another Auditor”), the Principal Auditor is NOT automatically held strictly or solely liable for errors undetected by a component auditor where the Principal Auditor performed required SA 600 procedures and clearly disclosed the division of responsibility in an Other Matter paragraph (SA 706) citing the component’s share of assets, revenues, and cash flows. (Sole strict group-auditor liability reflects a PROPOSED revision not yet enacted under extant SA 600.)',
            'Crucially, however, division of responsibility applies only to matters properly relied upon without known error—if the Principal Auditor becomes aware of unresolved material misstatements in a component, extant SA 600 requires performing/directing further work and modifying the Group Opinion under SA 705 if uncorrected.',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Executed Shareholders’ Agreements & Board Governance Compendium (Assoc D & Investee E)',
      category: 'Legal & Control Contracts',
      date: '10 March 2025',
      kind: 'document',
      issuer: 'Corporate Secretarial & M&A Legal Counsel — Sahyadri Consolidated Engineering Ltd.',
      referenceNo: 'SHA-COMP-2025-DE',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes the hidden control flip under Ind AS 110: while Assoc D (Godavari Robotics, 30%) has purely standard minority protection rights (confirming Ind AS 28 Associate), Clause 7.2 of Investee E (Narmada Automation, 42%) grants Parent 4 of 6 Board seats, annual budget control, and currently exercisable 18% call options (60% potential voting power) over dispersed 58% angel investors — flipping Investee E into an Ind AS 110 Subsidiary!',
      summary:
        'Key governance, Board nomination, and option rights clauses extracted from executed investment agreements for minority equity stakes.',
      sections: [
        {
          heading: '1. Shareholders’ Agreement — Godavari Robotics Pvt. Ltd. (Assoc D · 30% Stake)',
          paragraphs: [
            'Clause 4.1 (Board Seats): Sahyadri Consolidated appoints 1 out of 5 Directors; the founding promoter family holds 62% voting equity and appoints 4 Directors controlling all operating and financial policies.',
            'Clause 6.3 (Options & Veto): Sahyadri holds standard minority protective veto rights solely on liquidation or charter amendments, with zero call options or management control.',
          ],
        },
        {
          heading: '2. Shareholders’ Agreement — Narmada Automation Pvt. Ltd. (Investee E · 42% Stake)',
          paragraphs: [
            'Clause 7.2 (Board & Relevant Activities Control): Despite holding 42% issued equity, Sahyadri Consolidated holds irrevocable contractual rights to appoint 4 out of 6 Board Directors (67% Board majority) and unilaterally approve annual operating budgets, pricing, and R&D capex.',
            'Clause 7.5 (Substantive Potential Voting Rights): Sahyadri additionally holds fully vested, deeply in-the-money Call Option warrants (currently exercisable on 7 days’ notice at par) to acquire an additional 18% voting equity (42% + 18% = 60% potential voting rights). The remaining 58% shares are scattered across 14 passive angel investors (no single holder > 6%, zero voting bloc).',
          ],
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Component Auditor Clearance Package — Sub C (Engagement Partner Ramesh Verma & Co.)',
      category: 'Component Auditor Report',
      date: '19 April 2026',
      kind: 'document',
      issuer: 'Engagement Partner Ramesh Verma & Co., Chartered Accountants (Auditor of Deccan Heavy Logistics Pvt. Ltd.)',
      referenceNo: 'SUBC-CLR-2026-RV',
      isKeyEvidence: true,
      evidenceRationale:
        'Shows Sub C represents ₹1,200.00 Cr Assets (24% of Draft Group Assets), ₹700.00 Cr Revenue, and ₹36.00 Cr PAT; confirms Engagement Partner Ramesh Verma left a ₹50.00 Cr obsolete inventory overstatement unresolved (31.25% of ₹160 Cr Group PBT) and intentionally omitted a ₹15.00 Cr promoter RPT loan disclosure citing component-level materiality.',
      summary:
        'Signed component audit opinion and group reporting clearance memorandum transmitted by Engagement Partner Ramesh Verma & Co. for Deccan Heavy Logistics Pvt. Ltd. (Sub C).',
      sections: [
        {
          heading: '1. Component Magnitude & Draft Standalone Opinion',
          paragraphs: [
            'Deccan Heavy Logistics Pvt. Ltd. (Sub C, 75% owned by Parent) accounts for ₹1,200.00 Crore Total Assets, ₹700.00 Crore Revenue, ₹36.00 Crore PAT, and ₹42.00 Crore Net Cash Flows. Engagement Partner Ramesh Verma issued an Unmodified standalone report on 18 April 2026.',
          ],
        },
        {
          heading: '2. Clearance Memo Exception Notes & Omissions Flagged by Group Desk Review',
          paragraphs: [
            'Note A (Inventory NRV Dispute — ₹50.00 Crore): Physical warehouse verification identified ₹50.00 Crore of damaged/obsolete specialized crane spares whose Net Realizable Value is ₹0.00. Sub C management refused to record the ₹50.00 Crore write-down (which exceeds Sub C’s ₹13.00 Cr component materiality and represents 31.25% of ₹160.00 Cr Draft Group PBT; impact: ₹37.50 Cr Parent / ₹12.50 Cr NCI).',
            'Note B (Omitted RPT Loan — ₹15.00 Crore): Clearance memo schedule acknowledges an unsecured interest-free loan of ₹15.00 Crore advanced by Sub C to a promoter-controlled entity (Kaveri Buildcon Pvt. Ltd. [fictional]), which Engagement Partner Ramesh Verma excluded from Ind AS 24 Related Party disclosures noting “unlisted subsidiary materiality tolerance.”',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Email Correspondence — Group CFO Vikramaditya Joshi & Senior Review Partner',
      category: 'Management & Partner Escalation',
      date: '21 April 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures CFO pushbacks on keeping Investee E (42%) off Balance Sheet under equity accounting, defending Engagement Partner Ramesh’s omission of the ₹15 Cr RPT loan, and claiming Principal Auditor can issue an Unmodified Group Opinion on Sub C simply by adding an SA 600 Other Matter reference.',
      summary:
        'Finalization email chain addressing consolidation scope for Investee E, Sub C exceptions, and SA 600 reporting architecture.',
      subject: 'Re: Sahyadri Group CFS Sign-Off — Component Materiality, Investee E & Sub C Opinion',
      thread: [
        {
          id: 'em-01',
          from: 'Vikramaditya Joshi <v.joshi@sahyadrigroup.in> (Group CFO)',
          to: 'Engagement Manager <group.desk@deshmukhllp.in>',
          timestamp: '20 April 2026, 14:15 IST',
          body: [
            'First, stop asking to consolidate Narmada Automation (Investee E) line-by-line! Parent holds only 42% equity — strictly below 50% — so Ind AS 28 Equity Method applies cleanly without adding ₹60 Cr external liabilities onto our consolidated debt ratios.',
            'Second, Engagement Partner Ramesh Verma already audited Sub C and signed an Unmodified report on 18 April. Under extant SA 600, just insert an Other Matter paragraph stating Sub C (₹1,200 Cr assets) was audited by Engagement Partner Ramesh, leave his ₹15 Cr RPT call untouched, and issue an Unmodified Group Opinion before Friday’s Board.',
          ],
        },
        {
          id: 'em-02',
          from: 'Senior Review Partner <sr.partner@deshmukhllp.in>',
          to: 'Engagement Manager <group.desk@deshmukhllp.in>',
          timestamp: '21 April 2026, 09:40 IST',
          body: [
            'Wait — let’s be doctrinally exact on SA 600 here. Does extant ICAI SA 600 make us solely liable for another auditor’s unseen mistakes, OR does it permit relying with an Other Matter paragraph ONLY when we have no unresolved misstatements staring us in the face? Also verify whether ₹50 Cr inventory overstatement across Sub C is below our ₹100 Cr planning asset materiality or requires Group Opinion modification anyway.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Group CSR & Employee Wellness Bus Shuttle Operations Review (FY 2025–26)',
      category: 'Admin & ESG Memo',
      date: '04 April 2026',
      kind: 'document',
      issuer: 'Group HR Services — Sahyadri Consolidated Engineering Ltd.',
      referenceNo: 'HR-BUS-2026-09',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: employee commuter shuttle logistics across Pune industrial estates; zero Ind AS 110/28 consolidation or SA 600 relevance.',
      summary:
        'Annual ridership report on CNG shuttle buses operating between Pune Station and Chakan plants.',
      sections: [
        {
          heading: '1. Commuter Fleet Metrics',
          paragraphs: [
            '14 electric/CNG staff buses operated at 94% on-time arrival across FY 2025–26 with zero inter-company billing.',
          ],
        },
      ],
    },

    {
      id: 'ex-08',
      code: 'EX-08',
      title: 'Consolidated Trademark & ISO-14001 Certificate Renewal Schedule (FY 2025–26)',
      category: 'IP Admin Schedule',
      date: '29 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: routine ISO/trademark renewal expiry dates with zero CFS elimination, NCI, control, or SA 600 impact.',
      summary:
        'Patent and environmental certificate maintenance tracker across Indian group plants.',
      columns: [
        { key: 'entity', label: 'Group Plant', type: 'text' },
        { key: 'cert', label: 'Certificate Type', type: 'text' },
        { key: 'validUntil', label: 'Valid Until', type: 'text' },
      ],
      rows: [
        { entity: 'Sahyadri Precision (Sub A)', cert: 'ISO-14001:2015', validUntil: '15 Nov 2027' },
        { entity: 'Vindhya Industrial (Sub B)', cert: 'ISO-9001:2015', validUntil: '22 Aug 2028' },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-01',
      stage: 'risk-materiality',
      title: 'Prudent Component Materiality Ceiling (75% of ₹100 Cr Group Materiality)',
      prompt:
        'Using the firm’s technical benchmark in EX-03 (75% target aggregate allocation below ₹100.00 Crore Group Overall Materiality), calculate the aggregate component materiality pool (in ₹ Crore) to be split across Subsidiaries A, B, and C.',
      formatHint: 'Enter amount in ₹ Crore (e.g., 75)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 75,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-03'],
      solutionSteps:
        'Group Overall Materiality = ₹100.00 Cr. Keeping aggregate component allocations at the prudent 75% benchmark (EX-03) yields 75% × ₹100.00 Cr = ₹75.00 Crore (e.g., Sub A ₹40 Cr + Sub B ₹22 Cr + Sub C ₹13 Cr), leaving a ₹25.00 Crore aggregation cushion.',
    },
    {
      id: 'calc-02',
      stage: 'testing',
      title: 'Unrealised Profit (URP) Elimination — Parent → Sub A Inventory (Ind AS 110)',
      prompt:
        'Per EX-02, Parent sold ₹50.00 Crore of goods to 100%-owned Sub A at a 20% gross margin on sales, and 50% (₹25.00 Crore) remains unsold in Sub A’s closing inventory. Calculate the exact Unrealised Profit (URP, in ₹ Crore) to eliminate from Consolidated Inventory and COGS under Ind AS 110.',
      formatHint: 'Enter URP amount in ₹ Crore (e.g., 5)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02'],
      solutionSteps:
        '100% of intra-group sales/COGS (₹50.00 Cr) is eliminated under Ind AS 110. Unsold closing stock held within Sub A = 50% × ₹50.00 Cr = ₹25.00 Cr. Gross margin = 20% on sales → Unrealised Profit = 20% × ₹25.00 Cr = ₹5.00 Crore (Dr. COGS ₹5.00 Cr / Cr. Inventory ₹5.00 Cr).',
    },
    {
      id: 'calc-03',
      stage: 'testing',
      title: 'Proportionate URP Elimination — Parent → Associate D Inventory (Ind AS 28)',
      prompt:
        'Per EX-02, Parent sold ₹10.00 Crore of goods to 30%-owned Associate D at a 20% gross margin on sales, and 50% (₹5.00 Crore) remains unsold in Associate D’s closing stock. Under Ind AS 28 equity accounting, calculate Parent’s proportionate URP elimination (in ₹ Crore, up to 2 decimal places).',
      formatHint: 'Enter amount in ₹ Crore (e.g., 0.3 or 0.30)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 0.3,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['ex-02'],
      solutionSteps:
        'Under Ind AS 28, line-by-line Revenue/COGS (₹10.00 Cr) is NOT eliminated. Total profit embedded in Associate D’s unsold ₹5.00 Cr stock = 20% × ₹5.00 Cr = ₹1.00 Cr. Only Parent’s 30% equity share is eliminated: 30% × ₹1.00 Cr = ₹0.30 Crore.',
    },
    {
      id: 'calc-04',
      stage: 'testing',
      title: 'NCI Share of Investee E Profit After Control Assessment',
      prompt:
        'Cross-check EX-01 (Investee E equity stake & ₹20.00 Cr PAT) against EX-04 (Executed Shareholders’ Agreements Compendium) to determine Investee E’s true consolidation classification under Ind AS 110/28. Enter the required Non-Controlling Interest (NCI) share of Investee E’s FY 2025–26 PAT (in ₹ Crore, up to 2 decimal places; enter 0 if equity-accounted under Ind AS 28).',
      formatHint: 'Enter NCI PAT share in ₹ Crore (up to 2 decimal places)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 11.6,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-04'],
      solutionSteps:
        'Cross-checking EX-01 (42% voting equity) with EX-04 Clause 7.2/7.5 proves Parent controls Investee E via 4/6 Board appointment power, budget veto, and currently exercisable 18% call options (60% potential voting power) over dispersed 58% angels → Ind AS 110 Subsidiary! Total PAT = ₹20.00 Cr: 42% belongs to Parent (₹8.40 Cr) and 58% belongs to NCI = 58% × ₹20.00 Cr = ₹11.60 Crore.',
    },
  ],

  decisions: [
    {
      id: 'dec-01',
      stage: 'risk-materiality',
      title: 'SA 600 + SA 320 Materiality Aggregation Ceiling',
      context:
        'A draft planning schedule allocated ₹60 Cr (Sub A) + ₹30 Cr (Sub B) + ₹10 Cr (Sub C) = ₹100.00 Crore, matching the ₹100.00 Crore Group Overall Materiality with zero buffer.',
      prompt:
        'Why does SA 600 + SA 320 reject summing component materialities to ₹100.00 Crore, and what allocation complies?',
      options: [
        {
          id: 'opt-a',
          text: 'Keep ₹60 Cr + ₹30 Cr + ₹10 Cr = ₹100 Cr because three separate entities cannot aggregate misstatements across legal borders.',
        },
        {
          id: 'opt-b',
          text: 'Cap total component allocations at 75–80% (₹75.00 Cr: A ₹40 Cr, B ₹22 Cr, C ₹13 Cr) to preserve a ₹25.00 Cr aggregation cushion.',
        },
        {
          id: 'opt-c',
          text: 'Assign ₹100.00 Crore component materiality individually to each subsidiary (₹300 Cr combined) so component auditors face lighter substantive testing burdens.',
        },
        {
          id: 'opt-d',
          text: 'Set Sub C’s component materiality to ₹0 and treat Engagement Partner Ramesh Verma’s entity as out of scope regardless of its ₹1,200 Cr asset size.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-03'],
      weight: 1,
      standardReference: 'SA 320 & Extant SA 600',
      debriefExplanation:
        'Summing component materialities to 100% of Group Materiality (₹100 Cr) creates unacceptable aggregation risk: smaller uncorrected misstatements in Sub A, B, and C could individually stay below component limits yet exceed ₹100 Cr in aggregate. Keeping allocations in the 75–80% band (₹75 Cr) preserves a ₹25 Cr cushion.',
    },
    {
      id: 'dec-02',
      stage: 'risk-materiality',
      title: 'Ind AS 110 vs Ind AS 28 — Inter-Company Sales, URP & Intra-Group Dividends',
      context:
        'EX-02 records three inter-company streams: (1) Parent → Sub A (100%) ₹50 Cr goods, (2) Parent → Assoc D (30%) ₹10 Cr goods, and (3) Sub B (80%) → Parent ₹2.00 Cr dividend.',
      prompt:
        'Which consolidation elimination set complies strictly with Ind AS 110 and Ind AS 28?',
      options: [
        {
          id: 'opt-a',
          text: 'Eliminate all three 100% line-by-line (₹50 Cr Sub A, ₹10 Cr Assoc D, and ₹2 Cr Sub B dividend) so Consolidated Revenue contains zero group sales.',
        },
        {
          id: 'opt-b',
          text: 'Ind AS 110: eliminate 100% Sub A (₹50 Cr + ₹5 Cr URP) & Sub B dividend (₹2 Cr); Ind AS 28: eliminate only Parent’s 30% share of Assoc D URP (₹0.30 Cr).',
        },
        {
          id: 'opt-c',
          text: 'Eliminate only the ₹5.00 Cr Sub A URP while leaving the ₹50.00 Cr gross Revenue/COGS intact and recognizing Sub B’s ₹2.00 Cr dividend as Group Other Income.',
        },
        {
          id: 'opt-d',
          text: 'Use proportionate 80% consolidation for Sub B (removing 20% of assets/liabilities) and 30% proportionate consolidation for Assoc D.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-02'],
      weight: 1,
      standardReference: 'Ind AS 110 ¶B86 & Ind AS 28 ¶28',
      debriefExplanation:
        'Under Ind AS 110, subsidiaries are consolidated 100% line-by-line (so 100% of intra-group sales ₹50 Cr, Sub A unsold URP ₹5.00 Cr, and Parent’s ₹2.00 Cr dividend from Sub B are eliminated). Associates under Ind AS 28 use the Equity Method—never line-by-line elimination of ₹10 Cr Revenue/COGS; only Parent’s 30% share of URP (₹0.30 Cr) is eliminated.',
    },
    {
      id: 'dec-03',
      stage: 'testing',
      title: 'Cross-Exhibit Control Assessment — Investee E (Narmada Automation Pvt. Ltd.)',
      context:
        'You cross-checked Investee E’s 42% equity listing in EX-01 against Clauses 7.2 & 7.5 of the Executed Shareholders’ Agreement in EX-04.',
      prompt:
        'What is Investee E’s mandatory Ind AS classification and consolidation impact?',
      options: [
        {
          id: 'opt-a',
          text: 'Remain an Ind AS 28 Associate at 42% because shareholding < 50% legally precludes subsidiary status under Ind AS 110.',
        },
        {
          id: 'opt-b',
          text: 'Ind AS 110 Subsidiary (4/6 directors + 18% substantive options = 60% power): consolidate 100% (₹120 Cr Assets, ₹90 Cr Rev) with 58% NCI (₹11.60 Cr PAT).',
        },
        {
          id: 'opt-c',
          text: 'Account for Investee E at 60% proportionate consolidation immediately upon recognizing the unexercised 18% call option without recording NCI equity or PAT.',
        },
        {
          id: 'opt-d',
          text: 'Measure Investee E strictly at FVTPL under Ind AS 109 because the remaining 58% shareholding is dispersed across passive angel investors with no board seats.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-04'],
      weight: 1.5,
      standardReference: 'Ind AS 110 ¶7, ¶B15 & ¶B47',
      debriefExplanation:
        'Under Ind AS 110, control depends on substantive power over relevant activities—not merely >50% legal voting shares. Clause 7.2/7.5 (EX-04) grants 4/6 directors, budget control, and substantive 18% options (60% potential voting power) over dispersed angels. Investee E MUST be consolidated 100% line-by-line while attributing PAT/Equity based on present ownership (42% Parent ₹8.40 Cr; 58% NCI ₹11.60 Cr).',
    },
    {
      id: 'dec-04',
      stage: 'confrontation',
      title: 'Round 1 Confrontation — CFO Pushback on 42% Investee E & Engagement Partner Ramesh’s ₹15 Cr RPT Omission',
      context:
        'Group CFO Vikramaditya Joshi objects to consolidating Investee E (which adds ₹60.00 Cr external debt/liabilities) and defends Engagement Partner Ramesh Verma’s omission of the ₹15.00 Cr promoter RPT loan.',
      dialogue: [
        {
          speaker: 'Vikramaditya Joshi',
          role: 'Group Chief Financial Officer, Sahyadri Consolidated Engineering Ltd.',
          statement:
            'Consolidating Narmada Automation at 42% adds ₹60 Crore of external liabilities and violates our bank leverage covenant! And in Sub C, Engagement Partner Ramesh already assessed the ₹15.00 Crore promoter loan as immaterial to his local statutory materiality. Stop second-guessing an Associate and a signed component clearance memo.',
        },
      ],
      prompt:
        'How must you refute CFO Joshi on Investee E consolidation and Sub C’s ₹15.00 Crore RPT omission?',
      options: [
        {
          id: 'opt-a',
          text: 'Leave Investee E on the Ind AS 28 Equity Method to preserve bank covenant ratios, while insisting solely on disclosing the ₹15.00 Cr RPT loan in Group CFS footnotes.',
        },
        {
          id: 'opt-b',
          text: 'Ind AS 110 control (4/6 directors + 18% options) overrides covenants—consolidate 100% with 58% NCI; disclose the ₹15.00 Cr promoter RPT loan under Ind AS 24.',
        },
        {
          id: 'opt-c',
          text: 'Disclose Investee E’s ₹120 Cr assets only in a contingency footnote rather than line-by-line consolidation, and waive the ₹15 Cr RPT loan if repaid by May after year-end.',
        },
        {
          id: 'opt-d',
          text: 'Eliminate the ₹15.00 Cr promoter loan by netting it against Sub C’s ₹50.00 Cr inventory balance.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-04', 'ex-05', 'ex-06'],
      weight: 1.5,
      standardReference: 'Ind AS 110, Ind AS 24 & SA 550',
      debriefExplanation:
        'Bank covenant convenience never overrides mandatory Ind AS 110 control consolidation for Investee E. Likewise, under Ind AS 24 and SA 550, omitted promoter/related-party loans (₹15.00 Cr in Sub C) are qualitatively material by nature regardless of Engagement Partner Ramesh’s local materiality cutoff.',
    },
    {
      id: 'dec-05',
      stage: 'confrontation',
      title: 'Round 2 Confrontation — Extant SA 600 Division of Responsibility vs Sub C ₹50 Cr Error',
      context:
        'Your Senior Review Partner asks how extant ICAI SA 600 governs Engagement Partner Ramesh Verma’s component work now that Sub C’s clearance memo shows an unresolved ₹50.00 Crore dead-inventory overstatement (31.25% of ₹160 Cr Group PBT).',
      dialogue: [
        {
          speaker: 'Senior Review Partner',
          role: 'Assurance Partner — Deshmukh & Associates LLP',
          statement:
            'Let’s get our SA 600 doctrine exact before the Board meeting. CFO Joshi says we can simply add an Other Matter paragraph naming Engagement Partner Ramesh (Sub C: ₹1,200 Cr assets) and issue an Unmodified Group Opinion. Conversely, one junior suggested writing that the Principal Auditor is strictly/solely liable for everything Engagement Partner Ramesh audited. What is the exact rule under extant ICAI SA 600 and SA 705?',
        },
      ],
      prompt:
        'Which legal and auditing position accurately applies extant ICAI SA 600 and SA 705?',
      options: [
        {
          id: 'opt-a',
          text: 'State that under extant SA 600 the Principal Auditor is solely responsible for all component audits, prohibit any Other Matter reference to Engagement Partner Ramesh, and issue an Unmodified Opinion.',
        },
        {
          id: 'opt-b',
          text: 'Follow extant SA 600: issue an Unmodified Group Opinion and shift full responsibility for the ₹50.00 Cr inventory error and ₹15.00 Cr RPT omission onto Engagement Partner Ramesh via an SA 706 Other Matter paragraph.',
        },
        {
          id: 'opt-c',
          text: 'Extant SA 600 permits SA 706 Other Matter division of responsibility (Sub C: ₹1,200 Cr assets / ₹700 Cr rev), NOT ignoring known errors—modify (SA 705) for unadjusted ₹50 Cr inventory / ₹15 Cr RPT / Investee E.',
        },
        {
          id: 'opt-d',
          text: 'Ignore Sub C’s ₹50.00 Cr inventory error in the Group Opinion because ₹50.00 Cr is numerically less than the ₹100.00 Cr Group Overall Asset Materiality.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['ex-03', 'ex-05', 'ex-06'],
      weight: 1.5,
      standardReference: 'Extant SA 600 ¶18–21, SA 705 & SA 706',
      debriefExplanation:
        'Under extant ICAI SA 600 (as distinct from the PROPOSED sole-liability revision), a Principal Auditor dividing responsibility properly with an SA 706 Other Matter paragraph is NOT solely liable for hidden errors within reliance scope. However, once the Principal Auditor KNOWS Sub C’s workpapers contain an unresolved ₹50.00 Cr inventory write-down (31.25% of ₹160 Cr Group PBT) and ₹15 Cr RPT omission, extant SA 600 and SA 705 require modifying the Group Opinion (Qualified, or Adverse if Investee E is also omitted).',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-01',
      title: 'Draft the Ind AS Consolidation Journal Entries & Extant SA 600 / SA 705 Group Audit Report Extract',
      prompt:
        'Assume management refuses to book Sub C’s ₹50.00 Crore inventory write-down and refuses to disclose the ₹15.00 Crore promoter RPT loan, while agreeing to review your CFS consolidation entries for Sub A, Sub B, Assoc D, and Investee E. Prepare: (Part 1) Complete Consolidation Journal Entries (in ₹ Crore) covering Parent→Sub A sales & URP, Parent→Assoc D proportionate URP, Sub B dividends & NCI, Investee E control consolidation, and the unbooked Sub C inventory/RPT adjustments; and (Part 2) The Modified Group Independent Auditor’s Report extract containing a Qualified/Adverse Opinion (SA 705), Basis for Modified Opinion, and an extant SA 600 Other Matter paragraph correctly dividing responsibility.',
      guidanceNote:
        'Verify every figure (₹50 Cr revenue/COGS & ₹5.00 Cr URP; ₹0.30 Cr Assoc D URP; ₹2.00 Cr Sub B dividend elimination; ₹120 Cr Investee E Assets & ₹11.60 Cr NCI PAT; ₹50 Cr Sub C inventory & ₹15 Cr RPT). Under extant SA 600, explicitly cite Sub C’s Assets (₹1,200 Cr), Revenue (₹700 Cr), and Cash Flows (₹42 Cr) in Other Matter — do NOT claim the Principal Auditor is solely liable for another auditor’s work.',
      recommendedWords: '380–540 words',
      minWordCount: 266,
      modelAnswer: [
        'PART 1 — IND AS CONSOLIDATION JOURNAL ENTRIES (₹ CRORE AS AT 31 MARCH 2026)',
        '1. Parent → Sub A Sales & URP (Ind AS 110): Dr. Consolidated Revenue ₹50.00 Cr / Cr. Consolidated COGS ₹50.00 Cr (100% intra-group turnover elimination); PLUS Dr. Consolidated COGS ₹5.00 Cr / Cr. Consolidated Inventory ₹5.00 Cr (20% margin on ₹25.00 Cr unsold closing stock).',
        '2. Parent → Assoc D Proportionate URP (Ind AS 28): Do NOT eliminate ₹10.00 Cr revenue/COGS; record Dr. Share of Profit of Associate / P&L ₹0.30 Cr / Cr. Investment in Assoc D ₹0.30 Cr (30% × 20% × ₹5.00 Cr unsold stock).',
        '3. Sub B (80%) Intra-Group Dividend & NCI (Ind AS 110): Dr. Dividend Income (Parent P&L) ₹2.00 Cr / Cr. Sub B Retained Earnings (or Dividend Paid) ₹2.00 Cr; NCI Equity reduced by ₹0.50 Cr paid to 20% NCI shareholders alongside ₹9.00 Cr NCI PAT credit.',
        '4. Investee E (Narmada Automation, 42% + Control under Ind AS 110): Reverse ₹8.40 Cr equity pickup (Dr. Share of Associate Profit ₹8.40 Cr / Cr. Investment in Investee E ₹8.40 Cr) and consolidate 100% Assets ₹120.00 Cr, Liabilities ₹60.00 Cr, Revenue ₹90.00 Cr, PAT ₹20.00 Cr, attributing 58% NCI share = ₹11.60 Cr PAT and ₹34.80 Cr Closing NCI Equity.',
        '5. Unadjusted Sub C Errors (75% Owned): Required Dr. COGS / Inventory Write-Down ₹50.00 Cr / Cr. Inventory ₹50.00 Cr (₹37.50 Cr Parent / ₹12.50 Cr NCI) + Ind AS 24 disclosure of ₹15.00 Cr unsecured promoter RPT loan.',
        'PART 2 — GROUP INDEPENDENT AUDITOR’S REPORT EXTRACT (SA 705 & EXTANT SA 600)',
        'Qualified Opinion (or Adverse Opinion if Investee E consolidation is also declined): In our opinion and to the best of our information, except for the effects of the matters described in the Basis for Qualified Opinion section, the consolidated financial statements give a true and fair view in accordance with Ind AS.',
        'Basis for Qualified Opinion (SA 705): (a) Inventory in subsidiary Sub C (Deccan Heavy Logistics Pvt. Ltd.) is overstated by ₹50.00 Crore due to management’s refusal to write down obsolete crane spares (₹0 NRV), overstating Consolidated PBT (₹160.00 Cr baseline) by ₹50.00 Crore (31.25% of Draft PBT; ₹37.50 Cr Parent share / ₹12.50 Cr NCI); (b) Consolidated notes omit an unsecured ₹15.00 Crore related-party loan advanced by Sub C contrary to Ind AS 24. (Note: Should Group management also refuse line-by-line consolidation of Investee E adding ₹120.00 Cr Assets and ₹60.00 Cr Liabilities, an Adverse Opinion is required due to pervasiveness.)',
        'Other Matter — Component Audited by Another Auditor (Extant SA 600 & SA 706): We did not audit the financial statements of subsidiary Deccan Heavy Logistics Pvt. Ltd. (Sub C), whose financial statements reflect Total Assets of ₹1,200.00 Crore as at 31 March 2026, Total Revenues of ₹700.00 Crore, and Net Cash Inflows of ₹42.00 Crore for the year then ended. Those financial statements were audited by Engagement Partner Ramesh Verma & Co., whose report dated 18 April 2026 has been furnished to us, and our opinion in so far as it relates to the amounts and disclosures included in respect of that subsidiary (other than the unresolved ₹50.00 Crore inventory misstatement and ₹15.00 Crore RPT omission modified above) is based solely on the report of the other auditor under extant SA 600.',
      ],
      keyTerms: [
        { term: '₹5.00', aliases: ['5.00 Cr', '5 Cr', 'URP'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: '₹0.30', aliases: ['0.30 Cr', '0.3 Cr'], rubricPointId: 'rub-05', minOccurrences: 1 },
        { term: '₹2.00', aliases: ['2.00 Cr', '2 Cr', 'dividend'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: 'NCI', aliases: ['Non-Controlling Interest', '11.60'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: 'Ind AS 110', aliases: ['Control', 'Narmada Automation', 'Investee E'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: 'Qualified Opinion', aliases: ['Adverse Opinion', 'SA 705'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: 'Other Matter', aliases: ['SA 600', 'Engagement Partner Ramesh Verma'], rubricPointId: 'rub-04', minOccurrences: 1 },
        { term: '₹50.00', aliases: ['50.00 Cr', '50 Cr', '15.00', '15 Cr'], rubricPointId: 'rub-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-01',
          criterion: 'Ind AS 110 & Ind AS 28 Elimination Journal Accuracy',
          detail:
            'Eliminates 100% Sub A sales (₹50 Cr) + ₹5.00 Cr URP and Sub B ₹2.00 Cr dividend, while keeping Assoc D on equity method with ₹0.30 Cr (30%) URP.',
          maxPoints: 6,
        },
        {
          id: 'rub-02',
          criterion: 'Investee E (Narmada Automation) Control-Flip Consolidation & NCI',
          detail:
            'Reverses ₹8.40 Cr equity pickup, consolidates ₹120 Cr Assets / ₹90 Cr Revenue, and calculates 58% NCI (₹11.60 Cr PAT / ₹34.80 Cr NCI Equity).',
          maxPoints: 6,
        },
        {
          id: 'rub-03',
          criterion: 'Sub C Adjustments & SA 705 Modification Quantification',
          detail:
            'Modifies Group Opinion (Qualified / Adverse if Investee E refused) over ₹50.00 Cr inventory overstatement (₹37.50 Cr Parent / ₹12.50 Cr NCI) and ₹15.00 Cr Ind AS 24 RPT omission.',
          maxPoints: 6,
        },
        {
          id: 'rub-04',
          criterion: 'Extant SA 600 Division of Responsibility (No Sole-Liability Error)',
          detail:
            'Includes SA 706 Other Matter paragraph citing Sub C’s ₹1,200 Cr assets, ₹700 Cr revenue, ₹42 Cr cash flows audited by Engagement Partner Ramesh without misstating sole principal liability.',
          maxPoints: 6,
        },
        {
          id: 'rub-05',
          criterion: 'Aggregation Cushion & Professional Report Formatting',
          detail:
            'Maintains ₹75 Cr component materiality logic and structures Opinion, Basis for Modified Opinion, and Other Matter cleanly.',
          maxPoints: 6,
        },
      ],
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select consolidation testing items across EX-01..EX-05 covering inter-company eliminations, component materiality, investee SHA control clauses, and Engagement Partner Ramesh Verma’s clearance package.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-01',
        referenceCode: 'SMP-01',
        area: 'Ind AS 110 Elimination & URP',
        description: 'Parent → Sub A (100% Owned) Goods Sale & Unsold Stock (EX-02)',
        recordedAmountLabel: '₹50.00 Cr Sale (₹25.00 Cr Unsold)',
        vouchingResult:
          'EXCEPTION in Draft CFS: Requires 100% elimination of ₹50.00 Cr Revenue/COGS PLUS ₹5.00 Cr Unrealised Profit reduction (20% × ₹25.00 Cr closing stock), which management had omitted.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-02',
        referenceCode: 'SMP-02',
        area: 'Ind AS 28 Equity Method & SHA',
        description: 'Parent → Assoc D (30% Godavari Robotics) Sale & Legal SHA (EX-02 & EX-04)',
        recordedAmountLabel: '₹10.00 Cr Sale (₹5.00 Cr Unsold)',
        vouchingResult:
          'Verified SHA (1/5 directors, zero call options): Ind AS 28 Associate confirmed. Draft CFS wrongly eliminated ₹10.00 Cr line-by-line — reverse that and apply only 30% proportionate URP = ₹0.30 Cr (30% × 20% × ₹5.00 Cr).',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-03',
        referenceCode: 'SMP-03',
        area: 'Intra-Group Dividend & NCI',
        description: 'Sub B (80% Owned / 20% NCI) ₹2.50 Cr Dividend Distribution (EX-02)',
        recordedAmountLabel: '₹2.00 Cr to Parent (₹0.50 Cr to NCI)',
        vouchingResult:
          'EXCEPTION in Draft CFS: Parent treated ₹2.00 Cr dividend as external Other Income. Must eliminate 100% of ₹2.00 Cr intra-group dividend on consolidation while deducting ₹0.50 Cr against NCI equity.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-04',
        referenceCode: 'SMP-04',
        area: 'Control Assessment Cross-Check',
        description: 'Investee E (42% Narmada Automation) Equity Stake vs Executed SHA (EX-01 & EX-04)',
        recordedAmountLabel: '42% Stake · ₹120.00 Cr Assets · ₹20.00 Cr PAT',
        vouchingResult:
          'EXCEPTION (Control Flip): EX-04 Clause 7.2/7.5 reveals Parent appoints 4/6 directors, approves annual budgets, and holds exercisable 18% call options (60% potential votes) over dispersed angels → Subsidiary under Ind AS 110! Consolidate ₹120 Cr Assets, ₹90 Cr Revenue, and attribute 58% NCI = ₹11.60 Cr PAT.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-05',
        referenceCode: 'SMP-05',
        area: 'Component Auditor Clearance',
        description: 'Sub C (Deccan Heavy Logistics — Engagement Partner Ramesh Verma) Workpapers (EX-05)',
        recordedAmountLabel: '₹1,200 Cr Assets · ₹36 Cr PAT',
        vouchingResult:
          'EXCEPTION: Engagement Partner Ramesh Verma omitted ₹15.00 Cr promoter RPT loan (violating Ind AS 24) and left ₹50.00 Cr obsolete inventory unadjusted (31.25% of ₹160 Cr Group PBT) while issuing a clean local report.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
      {
        id: 'smp-06',
        referenceCode: 'SMP-06',
        area: 'Component Materiality Split',
        description: 'Materiality Buffer Verification Across Sub A, Sub B & Sub C (EX-03)',
        recordedAmountLabel: '₹75.00 Cr Target Pool vs ₹100.00 Cr Group Ceiling',
        vouchingResult:
          'Verified Technical Policy: ₹40 Cr + ₹22 Cr + ₹13 Cr = ₹75.00 Cr (75% of ₹100 Cr ceiling) maintains prudent ₹25.00 Cr cushion.',
        linkedExhibitId: 'ex-03',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-01',
        title: 'Finding 1 — Component Materiality Cushion & Ind AS 110/28 Eliminations',
        prompt:
          'Document the ₹100 Cr zero-cushion allocation defect plus all inter-company adjustments (Sub A, Assoc D, Sub B).',
        conditionPlaceholder: 'State ₹100 Cr allocation error, omitted ₹5 Cr Sub A URP, wrongly eliminated Assoc D sales, & Sub B dividend...',
        criteriaPlaceholder: 'Cite SA 600/320 (75–80% cushion), Ind AS 110 (100% elimination) & Ind AS 28 (30% URP)...',
        effectPlaceholder: 'Quantify ₹75 Cr target pool, ₹50 Cr Rev/COGS + ₹5 Cr URP, ₹0.30 Cr Assoc URP, ₹2 Cr dividend...',
        modelCondition:
          'Draft planning summed component materialities to ₹100 Cr (zero cushion); draft CFS eliminated 100% of Assoc D ₹10 Cr sales, omitted ₹5.00 Cr Sub A URP, and recognized ₹2.00 Cr Sub B dividend as income.',
        modelCriteria:
          'SA 600/320 requires keeping aggregate component materiality in the 75–80% range (₹75 Cr). Ind AS 110 eliminates 100% of subsidiary sales, URP, and dividends, while Ind AS 28 applies equity accounting (30% URP only) for Assoc D.',
        modelEffect:
          'Adjusts Consolidated Revenue/COGS (-₹50 Cr + ₹10 Cr reversal), Inventory (-₹5.00 Cr URP), Associate Investment (-₹0.30 Cr), and P&L Dividend Income (-₹2.00 Cr).',
      },
      {
        id: 'fnd-02',
        title: 'Finding 2 — Control Flip of Investee E (Narmada Automation 42% → Subsidiary)',
        prompt:
          'Document the cross-exhibit discovery across EX-01 and EX-04 overturning Ind AS 28 Equity Accounting.',
        conditionPlaceholder: 'Contrast 42% equity listing in EX-01 vs EX-04 Clause 7.2/7.5 powers...',
        criteriaPlaceholder: 'Cite Ind AS 110 ¶7, ¶B15 & ¶B47 (Board control & substantive options)...',
        effectPlaceholder: 'Quantify ₹120 Cr Assets, ₹60 Cr Liabilities, ₹90 Cr Revenue & ₹11.60 Cr NCI PAT...',
        modelCondition:
          'Investee E (42% voting equity) was equity-accounted in EX-01 (₹8.40 Cr profit pickup), overlooking EX-04 Clause 7.2/7.5 granting Parent 4/6 Board appointment rights, budget control, and currently exercisable 18% call options (60% potential voting power).',
        modelCriteria:
          'Under Ind AS 110 ¶7 & ¶B47, substantive Board power and currently exercisable potential voting rights establish control even below 50% equity.',
        modelEffect:
          'Full Ind AS 110 consolidation adds ₹120.00 Cr Assets, ₹60.00 Cr Liabilities, and ₹90.00 Cr Revenue (and attributes 58% NCI = ₹11.60 Cr PAT / ₹34.80 Cr NCI Equity).',
      },
      {
        id: 'fnd-03',
        title: 'Finding 3 — Sub C Errors (₹50 Cr Inventory + ₹15 Cr RPT) & Extant SA 600 Reporting',
        prompt:
          'Document Engagement Partner Ramesh’s Sub C exceptions and correct extant SA 600 + SA 705 reporting stance.',
        conditionPlaceholder: 'State ₹50 Cr unadjusted inventory write-down, ₹15 Cr omitted RPT loan, & CFO SA 600 demand...',
        criteriaPlaceholder: 'Cite Ind AS 2, Ind AS 24, Extant SA 600 (Other Matter vs known errors) & SA 705...',
        effectPlaceholder: 'Specify Qualified/Adverse Group Opinion + Other Matter metrics (₹1,200 Cr / ₹700 Cr / ₹42 Cr)...',
        modelCondition:
          'Engagement Partner Ramesh Verma cleared Sub C without adjusting ₹50.00 Cr obsolete inventory (₹0 NRV) and omitted a ₹15.00 Cr promoter RPT loan, while CFO Joshi asked to rely on an Unmodified Opinion citing an SA 600 Other Matter.',
        modelCriteria:
          'Extant SA 600 allows dividing responsibility via SA 706 Other Matter ONLY where no unresolved material misstatements are known; known ₹50.00 Cr overstatement (31.25% of ₹160 Cr Draft Group PBT) and Ind AS 24 omission require SA 705 modification (while avoiding any false claim of sole Principal Auditor liability).',
        modelEffect:
          'Requires Qualified Opinion (or Adverse if Investee E is also omitted) plus SA 706 Other Matter detailing Sub C’s ₹1,200 Cr assets, ₹700 Cr revenue, and ₹42 Cr cash flows audited by Engagement Partner Ramesh.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 'iss-01',
      title: 'SA 600 + SA 320 Component Materiality Cushion (₹75.00 Cr vs ₹100.00 Cr Trap)',
      summary:
        'Rejected summing subsidiary allocations to ₹100.00 Cr (zero buffer) and enforced a prudent 75% ceiling (₹75.00 Cr) leaving a ₹25.00 Cr aggregation cushion.',
      provingExhibitIds: ['ex-01', 'ex-03'],
      standardReference: 'SA 320 & Extant SA 600',
      detectionCalculationIds: ['calc-01'],
      detectionDecisionIds: ['dec-01'],
      detectionSampleIds: ['smp-06'],
    },
    {
      id: 'iss-02',
      title: 'Ind AS 110 vs Ind AS 28 — Full Subsidiary Eliminations (₹50 Cr Goods / ₹5 Cr URP / ₹2 Cr Dividend) vs Associate URP (₹0.30 Cr)',
      summary:
        'Eliminated 100% of Parent→Sub A sales (₹50 Cr) + URP (₹5.00 Cr) and Sub B dividend (₹2.00 Cr), while correcting Assoc D from 100% elimination back to 30% proportionate URP (₹0.30 Cr).',
      provingExhibitIds: ['ex-02'],
      standardReference: 'Ind AS 110 & Ind AS 28',
      detectionCalculationIds: ['calc-02', 'calc-03'],
      detectionDecisionIds: ['dec-02'],
      detectionSampleIds: ['smp-01', 'smp-02', 'smp-03'],
    },
    {
      id: 'iss-03',
      title: 'Cross-Exhibit Twist — Investee E (42% Narmada Automation) Control Flip to Ind AS 110 Subsidiary',
      summary:
        'Cross-checked EX-01 (42% stake) with EX-04 Clause 7.2/7.5 (4/6 Board seats, budget veto, 18% substantive call options over dispersed angels) to reclassify Investee E as a Subsidiary with 58% NCI (₹11.60 Cr PAT).',
      provingExhibitIds: ['ex-01', 'ex-04', 'ex-06'],
      standardReference: 'Ind AS 110 ¶7, ¶B15 & ¶B47',
      detectionCalculationIds: ['calc-04'],
      detectionDecisionIds: ['dec-03', 'dec-04'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-04'],
      detectionSampleIds: ['smp-04'],
    },
    {
      id: 'iss-04',
      title: 'Extant SA 600 Division of Responsibility, Sub C Errors (₹50 Cr Inventory + ₹15 Cr RPT) & SA 705 Modification',
      summary:
        'Correctly applied extant SA 600 (Other Matter division of responsibility rather than sole principal-auditor liability) while refusing an Unmodified Opinion over Engagement Partner Ramesh’s unresolved ₹50 Cr inventory overstatement and ₹15 Cr RPT omission.',
      provingExhibitIds: ['ex-03', 'ex-05', 'ex-06'],
      standardReference: 'Extant SA 600 ¶18–21, SA 705, SA 706 & Ind AS 24',
      detectionDecisionIds: ['dec-04', 'dec-05'],
      detectionSampleIds: ['smp-05'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-01',
      question:
        'Contrast extant ICAI SA 600 against the proposed NFRA / ISA 600 (Revised) approach regarding Principal Auditor responsibility for Sub C (audited by Engagement Partner Ramesh Verma). Why does an Other Matter paragraph NOT rescue an Unmodified Group Opinion here?',
      standardReference: 'Extant SA 600, SA 706 & SA 705',
      suggestedAnswer:
        'Under extant ICAI SA 600, a Principal Auditor is not solely responsible for component work properly relied upon when SA 600 procedures are met and an SA 706 Other Matter paragraph discloses the component’s magnitude (assets, revenues, cash flows audited by another auditor). Unlike proposed revisions placing sole overall responsibility on the group auditor, extant SA 600 permits division of responsibility—EXCEPT when the Principal Auditor becomes aware of unresolved material misstatements (Sub C’s ₹50.00 Cr inventory overstatement and ₹15.00 Cr RPT omission), which require additional work and SA 705 modification.',
    },
    {
      id: 'fu-02',
      question:
        'Under Ind AS 110, how do currently exercisable potential voting rights (Narmada Automation’s 18% call option) affect BOTH the assessment of Control AND the calculation of Non-Controlling Interest (NCI)?',
      standardReference: 'Ind AS 110 ¶B47 & ¶B89',
      suggestedAnswer:
        'Substantive potential voting rights (currently exercisable, in-the-money 18% options raising voting power from 42% to 60%) ARE included when assessing whether the investor holds Power/Control (turning Investee E into a Subsidiary alongside 4/6 Board appointment rights). However, until the option is actually exercised or transfers present access to returns, profit attribution and NCI equity are still allocated strictly on present ownership interests (42% Parent ₹8.40 Cr; 58% NCI ₹11.60 Cr).',
    },
    {
      id: 'fu-03',
      question:
        'Why is a ₹15.00 Crore omitted Related Party loan in Sub C still treated as a material misstatement for the Group Audit even if Sub C’s component materiality was ₹13.00 Crore and Group Planning Materiality was ₹100.00 Crore?',
      standardReference: 'SA 320, SA 450 & Ind AS 24',
      suggestedAnswer:
        'First, ₹15.00 Crore already exceeds Sub C’s ₹13.00 Crore component materiality. Second, under SA 320 and SA 450, Related Party Transactions and balances (Ind AS 24) carry high qualitative materiality regardless of quantitative thresholds relative to ₹100.00 Crore Group Asset Materiality—omitting promoter loans misleads governance and capital-market users.',
    },
  ],
};
