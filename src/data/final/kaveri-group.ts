import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: Kaveri Group — Group Audit, Consolidation & Extant SA 600
 * Case ID: kaveri-group | ClientId: ca-final-sa600 | Route: /audit-lab/ca-final-sa600
 *
 * Designed for 45-60 minutes of realistic CA Final group audit & consolidation work.
 * All entities, subsidiaries, auditors, vendors, and personnel are strictly fictional.
 * Mandatory doctrinal correction: Follows extant SA 600 (reliance on other auditors &
 * division of responsibility via SA 706 Other Matter paragraph), never stating sole
 * principal-auditor liability as extant law, and clearly labeling the NFRA / ISA 600
 * sole-responsibility model as a PROPOSED revision.
 * All uncertain paragraph numbers, firm benchmarks, and statutory details are marked "VERIFY".
 */
export const KAVERI_GROUP_CASE: FinalCaseDefinition = {
  id: 'kaveri-group',
  clientId: 'ca-final-sa600',
  caseCode: 'FINAL-A6 · SA 600 & Ind AS 110 Group Audit',
  title: 'Kaveri Group — Consolidated Audit & Component Oversight',
  subtitle:
    'Component Competence & Independence, Intercompany & Unrealized Profit Eliminations, Offsetting Errors & Adverse Component Reports',
  auditType: 'Group Audit & Ind AS 110 Consolidation — Extant SA 600',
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
    clientName: 'Kaveri Spinning & Industries Ltd. (Kaveri Group)',
    entityProfile: 'Listed Multi-Subsidiary Textile & Industrial Group (Parent + 5 Wholly Owned Subsidiaries · Ind AS)',
    roleTitle: 'Group Audit Manager — Deshmukh & Associates (Principal Auditor)',
    reportingPeriod: 'Financial Year Ended 31 March 2026',
    applicableStandards: [
      'Extant SA 600 — Using the Work of Another Auditor',
      'Proposed Revision of SA 600 (NFRA / ISA 600 Revised approach — PROPOSED, not yet settled)',
      'Ind AS 110 — Consolidated Financial Statements (Eliminations & Uniform Accounting Policies)',
      'Ind AS 2 — Inventories (Prohibition of LIFO Cost Formula)',
      'Ind AS 36 — Impairment of Assets',
      'SA 705 (Revised) & SA 706 (Revised) — Modified Opinions & Other Matter Paragraph',
      'SA 320 & SA 450 — Materiality & Accumulation of Misstatements',
      'Companies Act, 2013 — Sec. 143(10), Sec. 141(3)(f) & Sec. 2(77)',
    ],
    background: [
      'Deshmukh & Associates is the Principal Statutory Auditor of Kaveri Spinning & Industries Ltd. (Parent) and the Consolidated Financial Statements (CFS) of Kaveri Group for FY 2025–26. Your firm directly audits the Parent (Operating Assets ₹350.00 Cr, Revenue ₹320.00 Cr, PBT ₹40.00 Cr), while five wholly owned Indian subsidiaries (C1 through C5 — combined standalone Assets ₹650.00 Cr, Revenue ₹540.00 Cr, PBT ₹60.00 Cr, Net Cash Flows +₹36.00 Cr) are audited by five separate component audit firms.',
      'Management has compiled the Draft Consolidated Financial Statements (Draft Consolidated Assets ₹1,000.00 Cr, Draft Consolidated Revenue ₹850.00 Cr after ₹10.00 Cr of routine eliminations, Draft Consolidated PBT ₹100.00 Cr). All five component trial balances, the Draft CFS Worksheet, the detailed Intercompany Ledger, your Group Audit Instructions, and all five Component Auditor Reports have arrived for final Group Audit review.',
      'Initial review has flagged potential issues across multiple subsidiaries—including an Adverse Opinion on small subsidiary C5, an accounting-policy issue at first-year-audited subsidiary C3, uneliminated intragroup balances, and concerning correspondence from component auditors.',
    ],
    objectives: [
      'Examine all five Component Trial Balances, the Draft CFS Worksheet, the transaction-level Intercompany Ledger, Group Audit Instructions, Component Auditor Reports, and email correspondence—reconciling every figure carefully and flagging material audit evidence.',
      'Determine Group Materiality (SA 320) and evaluate component auditor competence, independence, and reporting adequacy under extant SA 600.',
      'Select substantive group audit items in Testing, calculate unrealized profits, offsetting balance-sheet errors, and adjusted Consolidated PBT within tolerance, and document structured Condition / Criteria / Effect findings.',
      'Handle two rounds of CFO and Senior Partner pushback during Confrontation, then draft complete Consolidation Adjustment Journal Entries and a Group Reporting Memo.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Consolidated Assets',
        value: '₹1,000.00 Cr',
        sublabel: 'Parent Op. ₹350 · 5 Subs ₹650',
      },
      {
        label: 'Draft Consolidated Revenue',
        value: '₹850.00 Cr',
        sublabel: 'Combined ₹860 less ₹10 routine elim.',
      },
      {
        label: 'Draft Consolidated PBT',
        value: '₹100.00 Cr',
        sublabel: 'Parent ₹40 · 5 Subs net ₹60',
      },
      {
        label: '5 Subs Audited by Others',
        value: '₹650.00 Cr Assets',
        sublabel: 'Rev. ₹540 Cr · Net Cash Flows +₹36 Cr',
      },
    ],
    partnerMemo:
      'Partner Memo (Engagement Partner Rajeshwari Deshmukh): Never rely on summary clearing totals alone—reconcile the Draft CFS Worksheet line-by-line against the transaction-level Intercompany Ledger, and compare every component auditor’s written response against our Group Audit Instructions and secretarial records.',
  },
  exhibits: [
    {
      id: 'ex-01-component-tbs',
      kind: 'table',
      code: 'EX-01',
      title: 'Five Component Trial Balances Summary (FY 2025–26 Standalone Audited Figures)',
      category: 'Component Trial Balances',
      date: '14 Apr 2026',
      summary:
        'Reconciled standalone trial balance extracts for all five wholly owned subsidiaries (C1–C5) audited by component auditors, showing Assets, Liabilities, Equity, Revenue, Expenses, PBT, and Net Cash Flows.',
      isKeyEvidence: true,
      evidenceRationale:
        'Primary component baseline establishing exact standalone Assets (₹650.00 Cr), Revenue (₹540.00 Cr), PBT (₹60.00 Cr), and Net Cash Flows (+₹36.00 Cr) across C1–C5, and confirming C5’s tiny share of the Group (4.0% Assets, 2.3% Revenue) vs. C2’s significant share (16.0% Assets).',
      unitNote:
        'Ref: KGG/TB/FY26-5SUBS (All 5 subsidiaries are 100% owned Indian companies) · Amounts in ₹ Crore',
      columns: [
        { key: 'code', label: 'Comp.', type: 'text', align: 'left', filterable: true },
        { key: 'entity', label: 'Subsidiary Name', type: 'text', align: 'left' },
        { key: 'auditor', label: 'Component Auditor', type: 'text', align: 'left' },
        { key: 'assetsCr', label: 'Assets', type: 'currency', align: 'right' },
        { key: 'liabilitiesCr', label: 'Liabilities', type: 'currency', align: 'right' },
        { key: 'equityCr', label: 'Equity', type: 'currency', align: 'right' },
        { key: 'revenueCr', label: 'Revenue', type: 'currency', align: 'right' },
        { key: 'pbtCr', label: 'PBT', type: 'currency', align: 'right' },
        { key: 'netCashFlowCr', label: 'Net CF', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          code: 'C1',
          entity: 'Kaveri Exports Ltd.',
          auditor: 'Mehta & Rao LLP',
          assetsCr: 240.0,
          liabilitiesCr: 130.0,
          equityCr: 110.0,
          revenueCr: 200.0,
          pbtCr: 28.0,
          netCashFlowCr: 18.0,
        },
        {
          code: 'C2',
          entity: 'Kaveri Retail Ventures Ltd.',
          auditor: 'V. Kapoor & Associates',
          assetsCr: 160.0,
          liabilitiesCr: 100.0,
          equityCr: 60.0,
          revenueCr: 140.0,
          pbtCr: 16.0,
          netCashFlowCr: 9.0,
        },
        {
          code: 'C3',
          entity: 'Kaveri Technical Fabrics Pvt. Ltd.',
          auditor: 'N. Joshi & Co.',
          assetsCr: 120.0,
          liabilitiesCr: 80.0,
          equityCr: 40.0,
          revenueCr: 110.0,
          pbtCr: 12.0,
          netCashFlowCr: 6.0,
        },
        {
          code: 'C4',
          entity: 'Kaveri Logistics & Warehousing Pvt. Ltd.',
          auditor: 'S. Iyer & Co.',
          assetsCr: 90.0,
          liabilitiesCr: 55.0,
          equityCr: 35.0,
          revenueCr: 70.0,
          pbtCr: 8.0,
          netCashFlowCr: 4.0,
        },
        {
          code: 'C5',
          entity: 'Kaveri Agro-Fibres Pvt. Ltd.',
          auditor: 'B. Deshpande & Co.',
          assetsCr: 40.0,
          liabilitiesCr: 32.0,
          equityCr: 8.0,
          revenueCr: 20.0,
          pbtCr: -4.0,
          netCashFlowCr: -1.0,
        },
      ],
      footnote:
        '5-Component Totals: Assets ₹650.00 Cr | Liabilities ₹397.00 Cr | Equity ₹253.00 Cr | Revenue ₹540.00 Cr | Expenses ₹480.00 Cr | PBT ₹60.00 Cr | Net Cash Flows +₹36.00 Cr. Parent (Kaveri Spinning & Industries Ltd., audited by Deshmukh & Associates) standalone operating figures (excluding ₹220.00 Cr investment in subsidiary equity): Assets ₹350.00 Cr, Liabilities ₹190.00 Cr, Revenue ₹320.00 Cr, Expenses ₹280.00 Cr, PBT ₹40.00 Cr, Net Cash Flows +₹24.00 Cr.',
    },
    {
      id: 'ex-02-cfs-worksheet',
      kind: 'table',
      code: 'EX-02',
      title: 'Draft Consolidated Financial Statements (CFS) Roll-Up & Elimination Worksheet',
      category: 'CFS Worksheet',
      date: '16 Apr 2026',
      summary:
        'Consolidation roll-up showing Parent + 5 Components, Management’s posted Draft Eliminations (including the ₹8.00 Cr Parent–C3 elimination marked "Variance ₹0.00"), and Draft CFS Totals.',
      isKeyEvidence: true,
      evidenceRationale:
        'Crucial cross-check exhibit showing (1) Draft Consolidated PBT ₹100.00 Cr (materiality base), (2) Management failed to eliminate C1→C2 ₹12.00 Cr loan and Parent→C1 ₹15.00 Cr sale / ₹4.50 Cr unrealized profit, (3) Management failed to restate C3’s LIFO inventory (+₹3.00 Cr), and (4) Management posted an ₹8.00 Cr Parent–C3 elimination claiming "Zero Variance"—which EX-03 proves hides a ₹4.00 Cr offsetting error!',
      unitNote:
        'Ref: KGG/CONSOL/CFS-WS-02 (Prepared by Kaveri Group Consolidation Desk) · Amounts in ₹ Crore',
      columns: [
        { key: 'lineItem', label: 'CFS Line Item', type: 'text', align: 'left' },
        { key: 'parentCr', label: 'Parent (Op.)', type: 'currency', align: 'right' },
        { key: 'subsTotalCr', label: '5 Subs Sum', type: 'currency', align: 'right' },
        { key: 'draftElimCr', label: 'Draft Elim. Posted', type: 'currency', align: 'right' },
        { key: 'draftCfsCr', label: 'Draft CFS', type: 'currency', align: 'right' },
        { key: 'notes', label: 'Consolidation Desk Remark', type: 'text', align: 'left' },
      ],
      rows: [
        {
          lineItem: 'Total Assets',
          parentCr: 350.0,
          subsTotalCr: 650.0,
          draftElimCr: 0.0,
          draftCfsCr: 1000.0,
          notes: 'Inv. ₹220 Cr already netted; Parent–C3 ₹8 Cr IC AR/AP netted inside Assets/Liab.',
        },
        {
          lineItem: 'Total Liabilities',
          parentCr: 190.0,
          subsTotalCr: 397.0,
          draftElimCr: 0.0,
          draftCfsCr: 587.0,
          notes: 'C1→C2 ₹12 Cr loan NOT eliminated (different BS line codes)',
        },
        {
          lineItem: 'Consolidated Equity',
          parentCr: 160.0,
          subsTotalCr: 253.0,
          draftElimCr: 0.0,
          draftCfsCr: 413.0,
          notes: 'Post ₹220 Cr share-capital investment elimination',
        },
        {
          lineItem: 'Revenue from Operations',
          parentCr: 320.0,
          subsTotalCr: 540.0,
          draftElimCr: -10.0,
          draftCfsCr: 850.0,
          notes: 'Eliminated: ₹2.5 Cr Brand Fee (P→C4) + ₹7.5 Cr Freight (C4→P)',
        },
        {
          lineItem: 'Total Expenses (incl. COGS)',
          parentCr: 280.0,
          subsTotalCr: 480.0,
          draftElimCr: -10.0,
          draftCfsCr: 750.0,
          notes: 'No elimination for Parent→C1 ₹15 Cr sale or C3 LIFO policy gap',
        },
        {
          lineItem: 'Profit Before Tax (PBT)',
          parentCr: 40.0,
          subsTotalCr: 60.0,
          draftElimCr: 0.0,
          draftCfsCr: 100.0,
          notes: 'Benchmark for SA 320 Group Materiality (5% = ₹5.00 Cr)',
        },
        {
          lineItem: 'Net Cash Flows',
          parentCr: 24.0,
          subsTotalCr: 36.0,
          draftElimCr: 0.0,
          draftCfsCr: 60.0,
          notes: 'Parent +₹24 Cr · 5 Component Auditors +₹36 Cr',
        },
      ],
      footnote:
        'Note on Parent–C3 Clearing Entry CJ-09: Consolidation Desk noted Parent IC Receivable from C3 = ₹8.00 Cr and C3 IC Payable to Parent = ₹8.00 Cr (Variance = ₹0.00 Cr) and eliminated the full ₹8.00 Cr prior to deriving the ₹1,000.00 Cr / ₹587.00 Cr Draft CFS Assets and Liabilities above. Inspect EX-03 for underlying invoice-level detail.',
    },
    {
      id: 'ex-03-intercompany-ledger',
      kind: 'table',
      code: 'EX-03',
      title: 'Transaction-Level Group Intercompany Ledger & Year-End Balances (FY 2025–26)',
      category: 'Intercompany Ledger',
      date: '17 Apr 2026',
      summary:
        'Detailed intragroup transaction ledger exposing the ₹12.00 Cr uneliminated loan, ₹15.00 Cr sale (75% unsold = ₹4.50 Cr unrealized profit), AND the Parent–C3 ₹4.00 Cr offsetting misposting.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves THREE major consolidation misstatements: (1) IC-L01 C1→C2 ₹12.00 Cr loan uneliminated, (2) IC-S01 Parent→C1 ₹15.00 Cr yarn sale (cost ₹9.00 Cr, 75% still in C1 closing inventory → ₹4.50 Cr unrealized profit) uneliminated, and (3) HIDDEN TWIST #1: Parent–C3’s ₹8.00 Cr = ₹8.00 Cr match is fake—Parent still carries ₹4.00 Cr for paid invoice INV-PC3-11 (wire credited to External AR by mistake), while C3 wrongly posted ₹4.00 Cr payable to external vendor Deccan Polymers Ltd. into Parent IC Payable!',
      unitNote:
        'Ref: KGG/IC/LEDGER-03 · Cross-checked against bank statements, GRNs & C1 year-end physical stock count · Amounts in ₹ Crore',
      columns: [
        { key: 'refId', label: 'Ref #', type: 'text', align: 'left' },
        { key: 'pair', label: 'Group Pair / Party', type: 'text', align: 'left', filterable: true },
        { key: 'nature', label: 'Transaction / Balance Detail', type: 'text', align: 'left' },
        { key: 'sellerLenderCr', label: 'Entity A Booked', type: 'currency', align: 'right' },
        { key: 'buyerBorrowerCr', label: 'Entity B Booked', type: 'currency', align: 'right' },
        { key: 'draftStatus', label: 'Draft CFS Status', type: 'text', align: 'left', filterable: true },
      ],
      rows: [
        {
          refId: 'IC-R01',
          pair: 'Parent → C4',
          nature: 'Brand Management Fee (FY26 · Paid)',
          sellerLenderCr: 2.5,
          buyerBorrowerCr: 2.5,
          draftStatus: 'Eliminated (Clean)',
        },
        {
          refId: 'IC-R02',
          pair: 'C4 → Parent',
          nature: 'Warehousing & Freight Services (FY26 · Paid)',
          sellerLenderCr: 7.5,
          buyerBorrowerCr: 7.5,
          draftStatus: 'Eliminated (Clean)',
        },
        {
          refId: 'IC-R03',
          pair: 'C1 → C2',
          nature: 'Intercompany Loan Interest @ 10% p.a. (Settled Mar 26)',
          sellerLenderCr: 1.2,
          buyerBorrowerCr: 1.2,
          draftStatus: 'Eliminated (Clean)',
        },
        {
          refId: 'IC-L01',
          pair: 'C1 → C2',
          nature: 'Intercompany Loan Principal (C1 Non-Curr. Loan vs. C2 Curr. Borrowing)',
          sellerLenderCr: 12.0,
          buyerBorrowerCr: 12.0,
          draftStatus: 'NOT Eliminated',
        },
        {
          refId: 'IC-S01',
          pair: 'Parent → C1',
          nature: 'Specialty Yarn Sale (Cost ₹9.00 Cr; 40% Margin; 75% Unsold in C1 Stock)',
          sellerLenderCr: 15.0,
          buyerBorrowerCr: 15.0,
          draftStatus: 'NOT Eliminated',
        },
        {
          refId: 'IC-P3A',
          pair: 'Parent ↔ C3',
          nature: 'INV-PC3-11 (Feb 26): Paid by C3 via RTGS 30 Mar 26; Parent wrongly credited External AR!',
          sellerLenderCr: 4.0,
          buyerBorrowerCr: 0.0,
          draftStatus: 'Over-Eliminated in CJ-09',
        },
        {
          refId: 'IC-P3B',
          pair: 'Parent ↔ C3',
          nature: 'INV-PC3-12 (26 Mar 26): Valid unpaid technical service fee receivable/payable',
          sellerLenderCr: 4.0,
          buyerBorrowerCr: 4.0,
          draftStatus: 'Eliminated in CJ-09',
        },
        {
          refId: 'IC-P3C',
          pair: 'External → C3',
          nature: 'Vendor Bill DP-884 (31 Mar 26): External vendor Deccan Polymers Ltd. misposted to Parent IC AP!',
          sellerLenderCr: 0.0,
          buyerBorrowerCr: 4.0,
          draftStatus: 'Over-Eliminated in CJ-09',
        },
      ],
      footnote:
        'Audit Verification Note: For IC-S01, Parent billed ₹15.00 Cr (cost ₹9.00 Cr → ₹6.00 Cr gross profit; settled in cash on 28 Mar 2026 so zero closing AR/AP); C1 sold 25% externally and holds 75% (₹11.25 Cr billed value) in closing inventory at 31 Mar 2026. For Parent ↔ C3 (IC-P3A + IC-P3B + IC-P3C), Parent IC AR totaled ₹8.00 Cr and C3 IC AP totaled ₹8.00 Cr ONLY because Parent’s +₹4.00 Cr error (IC-P3A) exactly offset C3’s +₹4.00 Cr external-vendor misposting (IC-P3C)—so CJ-09’s ₹8.00 Cr elimination understated BOTH Consolidated External Trade Receivables and External Trade Payables by ₹4.00 Cr each.',
    },
    {
      id: 'ex-04-group-instructions',
      kind: 'document',
      code: 'EX-04',
      title: 'Principal Auditor’s Group Audit Instructions & SA 600 Questionnaire (Issued to C1–C5)',
      category: 'Group Instructions',
      date: '15 Feb 2026',
      issuer: 'Deshmukh & Associates — Principal Auditor (Issued to All 5 Component Auditors)',
      referenceNo: 'DA/KGG/FY26/GAI-04',
      summary:
        'Formal extant SA 600 instruction letter defining Group Materiality (5% PBT = ₹5.00 Cr), mandatory uniform Ind AS accounting policies (FIFO/Weighted Average, NO LIFO), and required independence & RPT disclosures.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes (1) Group Materiality policy (5% of ₹100 Cr PBT = ₹5.00 Cr; PM 75% = ₹3.75 Cr), (2) explicit uniform Ind AS 2 prohibition on LIFO violated by C3, (3) explicit mandatory independence (Q3) and RPT working-paper disclosure (Q5) questions that V. Kapoor & Associates evaded on C2, and (4) reliance framework under extant SA 600.',
      sections: [
        {
          heading: '1. Group Materiality & Regulatory Basis (Extant SA 600)',
          paragraphs: [
            'This Group Audit of Kaveri Spinning & Industries Ltd. (FY 2025–26) is conducted under extant Standards on Auditing notified under Section 143(10) of the Companies Act, 2013, specifically extant SA 600 ("Using the Work of Another Auditor"). Under extant SA 600, where we rely on independent, competent component auditors after performing required procedures, our Consolidated Auditor’s Report will communicate the division of responsibility in an Other Matter paragraph (SA 706 Revised). [Note: Sole undivided group-auditor responsibility without division of responsibility is a PROPOSED revision under NFRA / ISA 600 Revised consultations and is NOT yet notified/settled in India.]',
            'Group Materiality Benchmarks (Firm Policy under SA 320 — VERIFY): Overall Group Materiality = 5% of Draft Consolidated PBT (₹100.00 Crore) = ₹5.00 Crore. Group Performance Materiality = 75% of Overall Materiality = ₹3.75 Crore. Clearly Trivial Reporting Threshold = 5% of Overall Materiality = ₹0.25 Crore.',
          ],
        },
        {
          heading: '2. Uniform Group Accounting Policies (Ind AS 110 & Ind AS 2)',
          paragraphs: [
            'All five subsidiaries MUST report consolidation packages under uniform Ind AS policies: Inventories MUST be valued at lower of cost and NRV using Weighted Average Cost (LIFO is strictly prohibited under Ind AS 2). Any standalone policy divergence or uncorrected audit difference above ₹0.25 Crore must be explicitly quantified in the Component Clearance Schedule.',
          ],
        },
        {
          heading: '3. Mandatory Component Auditor Independence & High-Risk Questionnaire',
          paragraphs: [
            'Question 1 (Competence & Peer Review): Confirm ICAI membership, valid Peer Review status, and prior Ind AS industry audit experience.',
            'Question 3 (Independence — Close Family Relationships): Explicitly confirm YES or NO whether any partner, director, or engagement team member is a relative (including sibling) of any Director, CFO, or KMP of the component or Parent under Section 141(3)(f) of the Companies Act, 2013 and the ICAI Code of Ethics.',
            'Question 5 (Related-Party Transactions & Leases): Confirm all related-party transactions and retail/warehouse lease agreements with promoter-linked entities have been tested, and furnish a summary of your related-party testing working papers for Principal Auditor review upon request.',
          ],
        },
      ],
    },
    {
      id: 'ex-05-component-reports',
      kind: 'document',
      code: 'EX-05',
      title: 'Summary & Extracts of All Five Component Independent Auditor’s Reports & Questionnaires',
      category: 'Component Reports',
      date: '15 Apr 2026',
      issuer: 'Signed Reports from Mehta & Rao (C1), V. Kapoor (C2), N. Joshi (C3), S. Iyer (C4), B. Deshpande (C5)',
      referenceNo: 'KGG/COMP/FY26/5RPT-05',
      summary:
        'Full audit outcomes and questionnaire replies for all 5 subsidiaries—highlighting C1 & C4 clean reports, C2’s evasive reply, C3’s LIFO policy gap, and C5’s Adverse Opinion (₹1.80 Cr impairment).',
      isKeyEvidence: true,
      evidenceRationale:
        'Essential multi-issue exhibit proving: (1) C1 & C4 are clean, peer-reviewed, and reliable under extant SA 600, (2) C2 auditor V. Kapoor gave an EVASIVE reply dodging Q3 (independence) & Q5 (refusing RPT working-paper review), (3) C3 first-year auditor N. Joshi missed Ind AS 2’s prohibition on LIFO (understating inventory & PBT by ₹3.00 Cr), and (4) C5 auditor B. Deshpande issued a standalone ADVERSE OPINION solely over ₹1.80 Cr omitted Ind AS 36 plant impairment (below ₹5.00 Cr Group Materiality!).',
      sections: [
        {
          heading: 'Component 1 — Kaveri Exports Ltd. (Assets ₹240 Cr · Mehta & Rao LLP)',
          paragraphs: [
            'Opinion: Unmodified (dated 12 April 2026). Competence & Independence: Tier-1 firm with valid ICAI Peer Review through 2028; 18 years textile export audit experience; answered NO unambiguously to Q3 (zero family/financial ties) and provided complete Q5 RPT schedule. Fully reliable for standalone figures (consolidation elimination of Parent→C1 ₹15 Cr sale / ₹4.50 Cr unrealized stock profit remains Principal Auditor’s consolidation responsibility).',
          ],
        },
        {
          heading: 'Component 2 — Kaveri Retail Ventures Ltd. (Assets ₹160 Cr · V. Kapoor & Associates)',
          paragraphs: [
            'Opinion: Unmodified (dated 13 April 2026). Questionnaire Response: Did NOT attach a current ICAI Peer Review certificate. On Q3 (close family ties with C2 KMP), wrote evasively: "Our firm complies with general statutory norms as understood by our local office" (neither YES nor NO!). On Q5 (related-party retail store leases & working-paper summary), replied: "Store leases were approved by local retail management and considered commercially routine; working papers remain confidential to our firm."',
          ],
        },
        {
          heading: 'Component 3 — Kaveri Technical Fabrics Pvt. Ltd. (Assets ₹120 Cr · N. Joshi & Co.)',
          paragraphs: [
            'Opinion: Unmodified (dated 14 April 2026). Competence & Independence: Clean independence confirmed (NO family ties); however, FY 2025–26 is the firm’s first year in practice with zero prior Ind AS manufacturing experience. Standalone Note 2(d) discloses that C3 valued its specialized fabric inventory using the LIFO (Last-In, First-Out) cost formula—which N. Joshi & Co. passed without modification! Footnote comparison shows Weighted Average cost under Group policy would increase C3’s closing inventory (and PBT) by ₹3.00 Crore.',
          ],
        },
        {
          heading: 'Component 4 — Kaveri Logistics & Warehousing Pvt. Ltd. (Assets ₹90 Cr · S. Iyer & Co.)',
          paragraphs: [
            'Opinion: Unmodified (dated 11 April 2026). Competence & Independence: Experienced logistics auditor, valid Peer Review certificate, fully independent (clear NO to Q3), complete Q5 RPT confirmation, uniform Ind AS policies confirmed. Fully reliable under extant SA 600.',
          ],
        },
        {
          heading: 'Component 5 — Kaveri Agro-Fibres Pvt. Ltd. (Assets ₹40 Cr · B. Deshpande & Co.)',
          paragraphs: [
            'Opinion: ADVERSE OPINION (dated 13 April 2026). Competence & Independence: Peer-reviewed, fully independent ICAI firm. Basis for Adverse Opinion: C5 ceased commercial spinning operations in December 2025 and plans to dismantle its aging agro-fibre machinery (carrying value ₹6.20 Cr vs. recoverable value ₹4.40 Cr under Ind AS 36). C5’s local management refused to recognize the ₹1.80 Crore impairment loss—which represents 22.5% of C5’s ₹8.00 Cr standalone equity and 45% of its ₹4.00 Cr standalone loss, rendering C5’s standalone financial statements materially and pervasively misstated. [Group Context: ₹1.80 Cr equals 36% of Group Overall Materiality of ₹5.00 Cr.]',
          ],
        },
      ],
    },
    {
      id: 'ex-06-governance-emails',
      kind: 'email',
      code: 'EX-06',
      title: 'Email Correspondence: Consolidation Controller Notes & Secretarial KMP Directory',
      category: 'Correspondence',
      date: '18 Apr 2026',
      subject: 'RE: FY26 Consolidation Query (CJ-09 & C2 Retail) + Subsidiary KMP & Auditor Register',
      summary:
        'Three-message thread containing the Consolidation Controller’s defense of CJ-09 (Parent–C3 ₹8 Cr clearing), V. Kapoor’s refusal to cooperate, and the Company Secretary’s KMP directory exposing C2’s sibling-CFO link.',
      isKeyEvidence: true,
      evidenceRationale:
        'Essential cross-check exhibit proving BOTH hidden twists: (1) confirms CJ-09 relied blindly on the ₹8 Cr = ₹8 Cr Parent–C3 balance without inspecting invoice-level mispostings in EX-03, AND (2) reveals C2 CFO Rajeev Kapoor is Engagement Partner Vinay Kapoor’s younger brother—exposing why V. Kapoor’s Q3 reply in EX-05 was evasive (statutory disqualification under Sec. 141(3)(f)!).',
      thread: [
        {
          id: 'em-kg-1',
          from: 'Arjun Nair <consolidation@kaverigroup.example> (Group CFO / Consolidation Head)',
          to: 'Audit Manager <manager@deshmukhca.example>',
          timestamp: '17 Apr 2026 · 16:15 IST',
          body: [
            'Dear Audit Team, our automated consolidation sheet (EX-02) confirmed Parent IC Receivable from C3 (₹8.00 Cr) matched C3 IC Payable to Parent (₹8.00 Cr) with zero difference, so we booked CJ-09 eliminating ₹8.00 Cr cleanly. No further testing should be required on Parent–C3.',
            'Separately, please do not delay Group sign-off over C5’s Adverse Opinion—C5 is a tiny ₹40 Crore unit and its ₹1.80 Crore impairment is well below your ₹5.00 Crore Group Materiality.',
          ],
        },
        {
          id: 'em-kg-2',
          from: 'Engagement Partner Vinay Kapoor <vkapoor@kapoorca.example> (V. Kapoor & Associates — Auditor of C2)',
          to: 'Audit Manager <manager@deshmukhca.example>',
          timestamp: '18 Apr 2026 · 10:05 IST',
          body: [
            'In response to your follow-up email requesting a direct YES/NO answer to Q3 and copies of our C2 retail store-lease related-party working papers: we have already signed our statutory unmodified report on Kaveri Retail Ventures Ltd. Under extant SA 600, you are entitled to rely on our signed report and divide responsibility—we decline to share our working papers or fill out supplemental personal-relationship questionnaires.',
          ],
        },
        {
          id: 'em-kg-3',
          from: 'Sneha Kulkarni <cs@kaverigroup.example> (Group Company Secretary, Kaveri Group)',
          to: 'Audit Manager <manager@deshmukhca.example>',
          timestamp: '18 Apr 2026 · 14:40 IST',
          body: [
            'As requested for your statutory secretarial file, attached is the verified KMP Register across all five Indian subsidiaries. Note for C2 (Kaveri Retail Ventures Ltd.): Chief Financial Officer is Mr. Rajeev Kapoor (appointed August 2024; younger brother of Mr. Vinay Kapoor, Proprietor of statutory auditor V. Kapoor & Associates). Also note C2 leases four flagship Mumbai retail outlets from Kapoor Realty LLP (details not yet verified by Parent Internal Audit).',
          ],
        },
      ],
    },
    {
      id: 'ex-07-energy-audit',
      kind: 'document',
      code: 'EX-07',
      title: 'Bureau of Energy Efficiency — Spinning Mill Solar Rooftop Compliance Certificate',
      category: 'Plant Operations',
      date: '26 Feb 2026',
      issuer: 'Western Region Energy Audit Inspectorate',
      referenceNo: 'WREAI/SOLAR/2026/204',
      summary:
        'Routine energy-efficiency compliance certificate for Parent and C1 rooftop solar arrays showing full compliance and zero subsidy clawbacks.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine operational energy certification with zero impact on consolidation, component auditor reliance, or financial assertions.',
      sections: [
        {
          heading: 'Inspection Summary',
          paragraphs: [
            'Solar rooftop installations at Kaveri Spinning & Industries Ltd. and Kaveri Exports Ltd. met all FY 2025–26 renewable generation norms with zero penalties or pending claims.',
          ],
        },
      ],
    },
    {
      id: 'ex-08-diwali-gift-email',
      kind: 'email',
      code: 'EX-08',
      title: 'Email: Annual Corporate Gift & Staff Festival Bonus Settlement (FY 2025–26)',
      category: 'Administration',
      date: '10 Nov 2025',
      subject: 'FY26 Festival Gift Boxes Reconciled & Paid (₹0.14 Cr)',
      summary:
        'Routine HR administrative email confirming ₹0.14 Cr festival gift spend was expensed and paid in November 2025.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: immaterial ₹0.14 Cr HR expense well below the ₹0.25 Cr clearly trivial threshold and fully accounted for prior to year-end.',
      thread: [
        {
          id: 'em-hr-kg-1',
          from: 'Neha Sharma <hr@kaverigroup.example> (Corporate HR)',
          to: 'Accounts Team <accounts@kaverigroup.example>',
          timestamp: '10 Nov 2025 · 11:50 IST',
          body: [
            'All FY 2025–26 staff festival gift box invoices totaling ₹0.14 Crore across Parent and subsidiaries have been reconciled, approved, and paid with zero year-end accrual outstanding.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-kg-om',
      stage: 'risk-materiality',
      title: 'Overall Group Materiality (SA 320)',
      prompt:
        'Compute Overall Group Materiality using the firm planning benchmark in EX-04 (5% of Draft Consolidated PBT of ₹100.00 Crore in EX-02).',
      formatHint: 'Enter numeric value in ₹ Crore (e.g., 5.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 5.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02-cfs-worksheet', 'ex-04-group-instructions'],
      solutionSteps:
        'Draft Consolidated PBT = ₹100.00 Cr (EX-02). Group Overall Materiality = 5% × ₹100.00 Cr = ₹5.00 Crore (Group Performance Materiality at 75% = ₹3.75 Cr; Clearly Trivial at 5% = ₹0.25 Cr).',
    },
    {
      id: 'calc-kg-unrealized-profit',
      stage: 'testing',
      title: 'Unrealized Intercompany Profit in C1 Closing Inventory (IC-S01)',
      prompt:
        'From EX-03 (IC-S01), Parent sold ₹15.00 Cr of yarn (cost ₹9.00 Cr) to C1, and 75% remains unsold in C1’s closing inventory on 31 March 2026. Calculate the exact unrealized profit to be eliminated under Ind AS 110 (in ₹ Crore).',
      formatHint: 'Enter unrealized profit in ₹ Crore (e.g., 4.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 4.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-03-intercompany-ledger'],
      solutionSteps:
        'Total Gross Profit on Parent→C1 sale = ₹15.00 Cr − ₹9.00 Cr = ₹6.00 Cr (40% margin). Since 75% remains unsold in C1’s closing stock (carrying value ₹11.25 Cr), Unrealized Profit = 75% × ₹6.00 Cr (or 40% × ₹11.25 Cr) = ₹4.50 Crore.',
    },
    {
      id: 'calc-kg-offsetting-error',
      stage: 'testing',
      title: 'Gross Balance Sheet Understatement From Parent–C3 Offsetting Error (CJ-09)',
      prompt:
        'Cross-check EX-02 (CJ-09) against EX-03 (IC-P3A, IC-P3B, IC-P3C). Because CJ-09 eliminated ₹8.00 Cr instead of the genuine ₹4.00 Cr balance, by how much (in ₹ Crore) are Consolidated External Trade Receivables and External Trade Payables EACH understated?',
      formatHint: 'Enter understatement per side in ₹ Crore (e.g., 4.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 4.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02-cfs-worksheet', 'ex-03-intercompany-ledger'],
      solutionSteps:
        'Genuine Parent↔C3 balance is only ₹4.00 Cr (IC-P3B). Parent erroneously kept ₹4.00 Cr in IC AR after crediting C3’s wire to External AR (IC-P3A), while C3 erroneously booked ₹4.00 Cr payable to external vendor Deccan Polymers Ltd. into Parent IC AP (IC-P3C). Over-eliminating ₹8.00 Cr understated External Trade Receivables by ₹4.00 Cr AND External Trade Payables by ₹4.00 Cr (exceeding Group PM ₹3.75 Cr).',
    },
    {
      id: 'calc-kg-adjusted-pbt',
      stage: 'testing',
      title: 'Adjusted Consolidated PBT After All Consolidation Adjustments',
      prompt:
        'Starting from Draft Consolidated PBT of ₹100.00 Cr (EX-02), compute Adjusted Consolidated PBT (in ₹ Crore) after posting ALL three profit-affecting adjustments: (i) Parent→C1 unrealized inventory profit elimination (-₹4.50 Cr), (ii) C3 LIFO-to-Weighted-Average uniform policy restatement (+₹3.00 Cr, EX-05), AND (iii) C5’s Ind AS 36 impairment loss (-₹1.80 Cr, EX-05).',
      formatHint: 'Enter adjusted Consolidated PBT in ₹ Crore (e.g., 96.70)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 96.7,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-02-cfs-worksheet', 'ex-03-intercompany-ledger', 'ex-05-component-reports'],
      solutionSteps:
        'Draft Consolidated PBT (₹100.00 Cr) − Unrealized Inventory Profit (₹4.50 Cr) + C3 LIFO-to-Weighted-Average Inventory Restatement (₹3.00 Cr) − C5 Ind AS 36 Impairment (₹1.80 Cr) = ₹96.70 Crore. (Note: C1→C2 ₹12.00 Cr loan elimination and Parent↔C3 ₹4.00 Cr reclassification affect Assets/Liabilities only with ₹0.00 Cr PBT impact.)',
    },
    {
      id: 'calc-kg-other-auditor-assets',
      stage: 'testing',
      title: 'Combined Standalone Assets of All 5 Components (EX-01 Base Total)',
      prompt:
        'From the 5 Component Trial Balances (EX-01), compute the combined standalone Total Assets (in ₹ Crore) of C1 through C5 audited by component auditors.',
      formatHint: 'Enter combined assets in ₹ Crore (e.g., 650.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 650.0,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-01-component-tbs'],
      solutionSteps:
        'C1 (₹240.00 Cr) + C2 (₹160.00 Cr) + C3 (₹120.00 Cr) + C4 (₹90.00 Cr) + C5 (₹40.00 Cr) = ₹650.00 Crore (65.0% of pre-adjustment consolidated assets). Note: Because V. Kapoor’s work on C2 (₹160.00 Cr) CANNOT be relied upon without direct Principal Auditor remediation, only reliable components belong in the extant SA 600 Other Matter reliance disclosure!',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select group audit and consolidation testing items below to inspect vouching results. Then document your formal Condition, Criteria, and Effect findings in Working Papers WP-T1 through WP-T3.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-parent-c3-offset',
        referenceCode: 'CJ-09 / IC-P3',
        area: 'Parent–C3 IC Reconciliation',
        description:
          'Invoice-level vouching of Parent–C3 ₹8.00 Cr clearing entry CJ-09 (EX-02) against detailed IC Ledger (EX-03).',
        recordedAmountLabel: '₹8.00 Cr Matched (₹4.00 Cr Offset)',
        vouchingResult:
          'Summary totals matched at ₹8.00 Cr vs ₹8.00 Cr ONLY due to two opposite ₹4.00 Cr errors: Parent failed to clear paid invoice INV-PC3-11 (crediting C3’s 30 Mar wire to External AR instead), while C3 misposted external vendor Deccan Polymers Ltd.’s ₹4.00 Cr bill into Parent IC Payable. CJ-09 over-eliminated ₹4.00 Cr, understating BOTH External Trade Receivables and External Trade Payables by ₹4.00 Cr.',
        linkedExhibitId: 'ex-03-intercompany-ledger',
        hasException: true,
      },
      {
        id: 'smp-c2-evasive-indep',
        referenceCode: 'SA600-C2-KAPOOR',
        area: 'C2 Auditor Independence & Evasion',
        description:
          'Cross-check of V. Kapoor & Associates’ questionnaire replies (EX-05) and refusal email (EX-06) against Group KMP Register (EX-06).',
        recordedAmountLabel: '₹160.00 Cr Assets (16%)',
        vouchingResult:
          'V. Kapoor dodged Q3 ("general statutory norms") and refused Q5 working-paper review on retail leases. Group Company Secretary’s KMP Register (EX-06 Email 3) confirms C2 CFO Rajeev Kapoor is Engagement Partner Vinay Kapoor’s younger brother (statutory disqualification under Sec. 141(3)(f)!) AND reveals 4 retail leases with Kapoor Realty LLP.',
        linkedExhibitId: 'ex-06-governance-emails',
        hasException: true,
      },
      {
        id: 'smp-c1-c2-loan-and-sale',
        referenceCode: 'IC-L01 & IC-S01',
        area: 'Uneliminated Loan & Unrealized Profit',
        description:
          'Testing of C1→C2 ₹12.00 Cr intercompany loan and Parent→C1 ₹15.00 Cr yarn sale (75% unsold in C1 closing stock).',
        recordedAmountLabel: '₹12.00 Cr Loan / ₹4.50 Cr Profit',
        vouchingResult:
          'Both items were missed in EX-02 Draft CFS: C1→C2 ₹12.00 Cr loan overstates Consolidated Assets & Liabilities by ₹12.00 Cr each; Parent→C1 ₹15.00 Cr sale (cost ₹9.00 Cr, 75% unsold) overstates Revenue by ₹15.00 Cr, COGS by ₹10.50 Cr, and Inventory & PBT by ₹4.50 Cr.',
        linkedExhibitId: 'ex-03-intercompany-ledger',
        hasException: true,
      },
      {
        id: 'smp-c3-lifo-policy',
        referenceCode: 'SA600-C3-LIFO',
        area: 'C3 Competence & Uniform Policy',
        description:
          'Review of first-year auditor N. Joshi & Co.’s clean report on C3 (EX-05) against Group Ind AS 2 policy (EX-04).',
        recordedAmountLabel: '₹3.00 Cr LIFO Understatement',
        vouchingResult:
          'N. Joshi & Co. failed to catch that C3 valued inventory under LIFO—strictly prohibited by Ind AS 2 and contrary to Group Weighted Average policy (EX-04). Restating to Weighted Average increases Consolidated Inventory and Consolidated PBT by ₹3.00 Cr.',
        linkedExhibitId: 'ex-05-component-reports',
        hasException: true,
      },
      {
        id: 'smp-c5-adverse',
        referenceCode: 'SA600-C5-ADV',
        area: 'C5 Adverse Component Opinion',
        description:
          'Group materiality evaluation of B. Deshpande & Co.’s standalone Adverse Opinion on C5 (₹1.80 Cr Ind AS 36 impairment).',
        recordedAmountLabel: '₹1.80 Cr vs ₹5.00 Cr Group OM',
        vouchingResult:
          'B. Deshpande & Co.’s Adverse Opinion is technically sound for C5 standalone (22.5% of C5 equity), but ₹1.80 Cr is only 36% of Group Overall Materiality (₹5.00 Cr) and not pervasive to the Group. Must be logged on SA 450 Summary of Audit Differences and requested as a consolidation adjustment rather than triggering an automatic Group Adverse Opinion.',
        linkedExhibitId: 'ex-05-component-reports',
        hasException: true,
      },
      {
        id: 'smp-c4-clean',
        referenceCode: 'IC-R01 / IC-R02 / C4',
        area: 'C4 Reliance & Routine Eliminations',
        description:
          'Verification of S. Iyer & Co.’s report on C4 (₹90 Cr assets) and routine eliminations (₹2.50 Cr brand fee + ₹7.50 Cr freight).',
        recordedAmountLabel: '₹10.00 Cr Eliminated',
        vouchingResult:
          'S. Iyer & Co. is peer-reviewed, fully independent, and applied uniform Ind AS policies. Both ₹2.50 Cr brand fee and ₹7.50 Cr freight were accurately eliminated in EX-02. No exception observed.',
        linkedExhibitId: 'ex-05-component-reports',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'finding-c2-c3-sa600',
        title: 'Working Paper WP-T1: Component Auditor Independence (C2 Evasive Reply) & Competence (C3 LIFO)',
        prompt:
          'Document Condition, Criteria, and Effect regarding V. Kapoor & Associates on C2 (EX-05 & EX-06) and N. Joshi & Co. on C3 (EX-05 & EX-04).',
        modelCondition:
          'On C2 (₹160 Cr assets), V. Kapoor & Associates dodged Q3 on independence and refused Q5 working-paper review, while EX-06 confirms C2 CFO Rajeev Kapoor is Engagement Partner Vinay Kapoor’s younger brother and C2 leases 4 outlets from Kapoor Realty LLP. On C3 (₹120 Cr assets), first-year auditor N. Joshi & Co. issued a clean report despite C3 using LIFO inventory valuation (understating inventory and PBT by ₹3.00 Cr vs. Weighted Average).',
        modelCriteria:
          'Extant SA 600 requires evaluating component auditor competence and independence and obtaining sufficient evidence that their work is adequate; Companies Act Sec. 141(3)(f) disqualifies an Indian company auditor whose brother is CFO; Ind AS 2 prohibits LIFO and Ind AS 110 mandates uniform Group accounting policies.',
        modelEffect:
          'V. Kapoor’s work on C2 CANNOT be relied upon (requires TCWG escalation, direct Principal Auditor procedures on C2—especially Kapoor Realty leases—or SA 705 Qualified/Disclaimer Opinion). C3 requires heightened Principal Auditor review and a +₹3.00 Cr consolidation adjustment restoring Weighted Average inventory and PBT.',
      },
      {
        id: 'finding-ic-and-offset',
        title: 'Working Paper WP-T2: Ind AS 110 Eliminations & Parent–C3 ₹4.00 Cr Offsetting Error',
        prompt:
          'Document Condition, Criteria, and Effect covering IC-L01 (₹12 Cr loan), IC-S01 (₹15 Cr sale / ₹4.50 Cr unrealized profit), and the Parent–C3 CJ-09 offsetting error.',
        modelCondition:
          'Draft CFS omitted eliminating C1→C2 ₹12.00 Cr loan (IC-L01) and Parent→C1 ₹15.00 Cr yarn sale (cost ₹9.00 Cr; 75% unsold → ₹4.50 Cr unrealized profit, IC-S01). Additionally, Parent–C3 matched at ₹8.00 Cr ONLY because Parent’s misposted ₹4.00 Cr cash receipt (IC-P3A) offset C3’s misposting of external vendor Deccan Polymers’ ₹4.00 Cr bill into Parent IC Payable (IC-P3C), causing CJ-09 to over-eliminate ₹4.00 Cr.',
        modelCriteria:
          'Ind AS 110 mandates full elimination of intragroup balances, revenues, expenses, and unrealized profits in closing inventory, while prohibiting elimination of genuine external receivables and payables.',
        modelEffect:
          'Draft CFS overstates Consolidated Loans/Borrowings by ₹12.00 Cr, Revenue by ₹15.00 Cr, Inventory and PBT by ₹4.50 Cr, and understates External Trade Receivables and External Trade Payables by ₹4.00 Cr each (exceeding Group PM ₹3.75 Cr).',
      },
      {
        id: 'finding-c5-adverse-and-regime',
        title: 'Working Paper WP-T3: C5 Standalone Adverse Opinion on Group Materiality & Extant SA 600 Reporting',
        prompt:
          'Document Condition, Criteria, and Effect evaluating B. Deshpande & Co.’s Adverse Opinion on C5 (₹1.80 Cr impairment) and the applicable SA 600 reporting regime.',
        modelCondition:
          'C5 (₹40 Cr assets = 4% of Group) received a standalone Adverse Opinion for omitting ₹1.80 Cr of Ind AS 36 plant impairment—which equals 36% of Group Overall Materiality (₹5.00 Cr).',
        modelCriteria:
          'Under extant SA 600 and SA 705 (Revised), a component’s modified opinion is evaluated against CONSOLIDATED Group materiality and pervasiveness (not automatically mirrored onto the Group Opinion); division of responsibility under extant SA 600 applies via an SA 706 Other Matter paragraph only for reliable components (whereas sole group-auditor liability is a PROPOSED NFRA/ISA 600 revision).',
        modelEffect:
          'C5’s ₹1.80 Cr impairment should be accumulated under SA 450 and adjusted in consolidation (bringing Adjusted Consolidated PBT to ₹96.70 Cr), avoiding a Group Adverse Opinion; meanwhile, unresolved C2 independence/access issues—not C5—drive any Group opinion modification.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-kg-component-eval',
      stage: 'risk-materiality',
      title: 'Component Auditor Competence, Independence & Evasive Reply Assessment (Extant SA 600)',
      context:
        'Cross-check EX-04 (Group Audit Instructions), EX-05 (All 5 Component Reports & Questionnaires), and EX-06 (Emails & Group KMP Directory) to classify your reliance strategy across C1–C5.',
      prompt:
        'Which component auditor supervision and reliance plan accurately applies extant SA 600 across C1 through C5?',
      options: [
        {
          id: 'opt-ce-correct',
          text: 'Rely on C1, C4, and C5 (independent audit work) under extant SA 600; heighten review & restate C3 (LIFO gap); refuse reliance on C2 (V. Kapoor sibling-CFO disqualification/WP refusal), escalating to TCWG or SA 705.',
        },
        {
          id: 'opt-ce-1',
          text: 'Rely equally on all five component auditors’ signed statutory reports without performing supplemental procedures on C2 or C3, because extant SA 600 entitles the Principal Auditor to accept any ICAI member’s unmodified report and divide responsibility automatically.',
        },
        {
          id: 'opt-ce-2',
          text: 'Reject B. Deshpande & Co.’s work on C5 solely because they issued an Adverse Opinion, while relying fully on V. Kapoor & Associates on C2 because C2’s standalone financial statements carried an Unmodified Opinion.',
        },
        {
          id: 'opt-ce-3',
          text: 'Disregard all five component auditors’ reports and re-audit 100% of C1 through C5 directly from scratch, because Indian law already imposes undivided sole liability on the Principal Auditor and forbids relying on component auditors.',
        },
      ],
      correctOptionId: 'opt-ce-correct',
      relevantExhibitIds: [
        'ex-04-group-instructions',
        'ex-05-component-reports',
        'ex-06-governance-emails',
      ],
      weight: 1,
      standardReference:
        'Extant SA 600 — Competence, Independence & Adequacy of Work · Companies Act, 2013 Sec. 141(3)(f)',
      debriefExplanation:
        'Extant SA 600 requires targeted risk-based evaluation: C1, C4, and C5 are audited by peer-reviewed, independent firms; C3’s first-year auditor missed Ind AS 2’s ban on LIFO (requiring heightened review + consolidation restatement); and C2’s auditor V. Kapoor gave an evasive reply masking a statutory sibling-CFO disqualification (Sec. 141(3)(f)) and refused RPT working-paper review on Kapoor Realty leases—making reliance impossible without direct Principal Auditor remediation or SA 705 modification.',
    },
    {
      id: 'dec-kg-consol-errors',
      stage: 'testing',
      title: 'Ind AS 110 Consolidation Eliminations & Hidden Parent–C3 Offsetting Error',
      context:
        'Review EX-02 (Draft CFS Worksheet), EX-03 (Transaction-Level Intercompany Ledger), and EX-05 (C3 LIFO note). Management insists Parent–C3 (₹8.00 Cr vs ₹8.00 Cr) reconciled with zero variance.',
      prompt:
        'Which complete set of consolidation adjustments is required under Ind AS 110 and Ind AS 2?',
      options: [
        {
          id: 'opt-con-correct',
          text: 'Eliminate C1→C2 ₹12.00 Cr loan; Parent→C1 ₹15.00 Cr sale (COGS ₹10.50 Cr, URP ₹4.50 Cr); reverse CJ-09 ₹4.00 Cr over-elimination (+₹4.00 Cr AR/AP); restate C3 LIFO→WAC (+₹3.00 Cr).',
        },
        {
          id: 'opt-con-1',
          text: 'Eliminate only the C1→C2 ₹12.00 Cr loan and Parent→C1 ₹15.00 Cr sale (using ₹6.00 Cr full gross profit rather than 75% unsold margin), leave CJ-09 untouched because Parent–C3 netted to zero variance, and keep C3’s LIFO valuation.',
        },
        {
          id: 'opt-con-2',
          text: 'Eliminate the C1→C2 ₹12.00 Cr loan directly against Consolidated PBT, eliminate ₹15.00 Cr Revenue against ₹15.00 Cr COGS with zero inventory adjustment, and leave Parent–C3 untouched.',
        },
        {
          id: 'opt-con-3',
          text: 'Adjust only C3’s +₹3.00 Cr LIFO restatement and C5’s -₹1.80 Cr impairment, because C1→C2 loans and Parent→C1 sales are between separate legal subsidiaries.',
        },
      ],
      correctOptionId: 'opt-con-correct',
      relevantExhibitIds: ['ex-02-cfs-worksheet', 'ex-03-intercompany-ledger', 'ex-05-component-reports'],
      weight: 1,
      standardReference: 'Ind AS 110 · Ind AS 2 (LIFO Prohibited)',
      debriefExplanation:
        'Every element is essential: (1) ₹12.00 Cr loan must be eliminated across Assets & Liabilities regardless of differing BS classifications, (2) Parent→C1 ₹15.00 Cr sale leaves 75% unsold in C1 closing stock → eliminate ₹15.00 Cr Revenue, ₹10.50 Cr COGS, and ₹4.50 Cr unrealized profit in Inventory, (3) Parent–C3’s ₹8.00 Cr match hid two opposite ₹4.00 Cr mispostings (restoring +₹4.00 Cr External AR & +₹4.00 Cr External AP), and (4) Ind AS 2 prohibits LIFO (+₹3.00 Cr Inventory & PBT under uniform Weighted Average policy).',
    },
    {
      id: 'dec-kg-c5-adverse',
      stage: 'testing',
      title: 'Impact of C5’s Standalone Adverse Opinion (₹1.80 Cr) on Kaveri Group Opinion',
      context:
        'B. Deshpande & Co. issued an Adverse Opinion on C5 (Kaveri Agro-Fibres Pvt. Ltd., ₹40.00 Cr assets = 4% of Group) because C5 omitted a ₹1.80 Crore Ind AS 36 impairment loss on aging machinery.',
      prompt:
        'How does C5’s standalone Adverse Opinion affect Deshmukh & Associates’ opinion on the Consolidated Financial Statements (Group Overall Materiality = ₹5.00 Cr)?',
      options: [
        {
          id: 'opt-c5-correct',
          text: 'Does NOT auto-trigger Group Adverse Opinion (₹1.80 Cr = 36% of ₹5.00 Cr OM, non-pervasive): log under SA 450, request consolidation adjustment, and assess aggregate/qualitative effects.',
        },
        {
          id: 'opt-c5-1',
          text: 'Under extant SA 600, an Adverse Opinion on ANY wholly owned subsidiary—regardless of size or Group Materiality—automatically mandates issuing an Adverse Opinion on the entire Consolidated Financial Statements.',
        },
        {
          id: 'opt-c5-2',
          text: 'Exclude C5 entirely from Kaveri Group’s Consolidated Financial Statements under Ind AS 110 because its operations were discontinued in December 2025 and its standalone auditor issued an Adverse Opinion.',
        },
        {
          id: 'opt-c5-3',
          text: 'Ignore the ₹1.80 Cr impairment completely without logging it on the SA 450 Summary of Audit Differences because C5 represents under 5% of Group Assets.',
        },
      ],
      correctOptionId: 'opt-c5-correct',
      relevantExhibitIds: ['ex-01-component-tbs', 'ex-04-group-instructions', 'ex-05-component-reports'],
      weight: 1,
      standardReference: 'Extant SA 600 — Impact of Modified Component Reports · SA 450 · SA 705 (Revised)',
      debriefExplanation:
        'A classic CA Final exam rule: materiality and pervasiveness for the Consolidated Audit Report are assessed at the GROUP level! While ₹1.80 Cr was pervasive to C5’s ₹8.00 Cr standalone equity, it is only 36% of Group Materiality (₹5.00 Cr). Do NOT automatically mirror C5’s Adverse Opinion onto the Group—instead, accumulate ₹1.80 Cr on the SA 450 Summary of Audit Differences (it exceeds the ₹0.25 Cr clearly trivial threshold), request consolidation adjustment, and evaluate aggregate + qualitative effects.',
    },
    {
      id: 'dec-kg-confrontation-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Group CFO Pushback on Parent–C3 Offsetting Error, LIFO & C5',
      context:
        'You meet Group CFO Arjun Nair on 19 April 2026 to present your consolidation adjustment schedule.',
      dialogue: [
        {
          speaker: 'Arjun Nair',
          role: 'Group CFO & Consolidation Head, Kaveri Group',
          statement:
            '"Look, let’s focus on what actually moves profit. First, you agree yourself that C5’s ₹1.80 Crore impairment is well below your ₹5.00 Crore Group Materiality—so stop asking us to book it. Second, Parent and C3 reconciled to ₹8.00 Crore each with ZERO difference—reopening CJ-09 just to reclassify ₹4.00 Crore of External Receivables and External Payables doesn’t change Net Worth or PBT by a single paisa! And third, keeping C3 on LIFO actually reports ₹3.00 Crore LOWER profit, so isn’t LIFO more conservative for investors?"',
        },
      ],
      prompt:
        'How should Deshmukh & Associates respond to Group CFO Arjun Nair’s partly reasonable arguments?',
      options: [
        {
          id: 'opt-cf1-correct',
          text: 'C5’s ₹1.80 Cr alone is < ₹5.00 Cr OM, but still post: Parent–C3 ₹4.00 Cr AR/AP reclass (> ₹3.75 Cr PM), C3 +₹3.00 Cr LIFO reversal (Ind AS 2 bans LIFO), ₹12.00 Cr loan & ₹15.00/₹4.50 Cr eliminations, and request C5 under SA 450.',
        },
        {
          id: 'opt-cf1-1',
          text: 'Agree to waive the Parent–C3 ₹4.00 Cr reclassification because its net effect on PBT and Equity is zero, and allow C3 to retain LIFO for FY 2025–26 since lower profit is prudent under Indian accounting principles.',
        },
        {
          id: 'opt-cf1-2',
          text: 'Tell the CFO that unless C5’s ₹1.80 Crore impairment is booked immediately, B. Deshpande & Co.’s Adverse Opinion automatically forces an Adverse Opinion on Kaveri Group’s Consolidated Financial Statements regardless of Group Materiality.',
        },
        {
          id: 'opt-cf1-3',
          text: 'Offset C3’s +₹3.00 Cr LIFO understatement directly against Parent→C1’s -₹4.50 Cr unrealized inventory profit so management only needs to pass a single net ₹1.50 Cr adjustment without eliminating the ₹15.00 Cr Revenue or ₹12.00 Cr Loan.',
        },
      ],
      correctOptionId: 'opt-cf1-correct',
      relevantExhibitIds: [
        'ex-02-cfs-worksheet',
        'ex-03-intercompany-ledger',
        'ex-05-component-reports',
        'ex-06-governance-emails',
      ],
      weight: 1,
      standardReference: 'Ind AS 110 · Ind AS 2 · SA 450 · SA 320',
      debriefExplanation:
        'Arjun Nair is partly right that C5’s ₹1.80 Cr impairment alone is below Group Materiality (₹5.00 Cr) and that the Parent–C3 reclassification has ₹0 PBT impact. However: (1) ₹4.00 Cr gross understatement of External AR & External AP exceeds Group Performance Materiality (₹3.75 Cr) and distorts working capital/creditors, (2) Ind AS 2 strictly forbids LIFO—conservatism never excuses GAAP non-compliance, (3) SA 450 requires requesting management to correct all non-trivial misstatements (₹1.80 Cr > ₹0.25 Cr), and (4) offsetting Revenue/Loan/Inventory errors is strictly prohibited.',
    },
    {
      id: 'dec-kg-confrontation-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Senior Partner Pushback on C2’s Evasive Auditor & Extant SA 600 vs. Proposed Revision',
      context:
        'Management posts all five consolidation adjustments (Adjusted Consolidated PBT ₹96.70 Cr). However, V. Kapoor & Associates (C2 — Kaveri Retail Ventures, ₹160.00 Cr assets = 16% of Group) still refuses working-paper access, and EX-06 confirms C2 CFO Rajeev Kapoor is Engagement Partner Vinay Kapoor’s brother alongside four unverified retail leases with Kapoor Realty LLP.',
      dialogue: [
        {
          speaker: 'Engagement Partner Rajeshwari Deshmukh',
          role: 'Senior Partner, Deshmukh & Associates',
          statement:
            '"Every quantitative consolidation adjustment is now booked cleanly. Now we have to decide our Consolidated Report wording on C2 (₹160 Crore assets). Two colleagues in our firm just gave me opposite advice: Partner A says, \'Under extant SA 600, just include all 5 subsidiaries—including C2—inside our SA 706 Other Matter paragraph dividing responsibility so we avoid liability for V. Kapoor.\' Partner B says, \'No! SA 600 already imposes sole undivided liability on the Principal Auditor for all 5 subsidiaries, so drop the Other Matter paragraph entirely.\' Which partner is right?"',
        },
      ],
      prompt:
        'Which position accurately applies extant SA 600 (versus the proposed revision) to C1–C5 and specifically to C2?',
      options: [
        {
          id: 'opt-cf2-correct',
          text: 'Extant SA 600 (Sec. 143(10)) allows SA 706 Other Matter division of responsibility for reliable C1/C3/C4/C5 (sole liability is a proposed revision); for disqualified C2, escalate to TCWG and audit directly (or SA 705).',
        },
        {
          id: 'opt-cf2-1',
          text: 'Partner A is completely right: under extant SA 600, including C2’s ₹160.00 Cr assets inside the SA 706 Other Matter paragraph legally insulates Deshmukh & Associates from V. Kapoor’s sibling-CFO disqualification and evasive refusal on Kapoor Realty leases.',
        },
        {
          id: 'opt-cf2-2',
          text: 'Partner B is completely right: extant SA 600 in India already enforces undivided sole Principal Auditor liability across all 5 subsidiaries and prohibits including an Other Matter paragraph dividing responsibility.',
        },
        {
          id: 'opt-cf2-3',
          text: 'Drop C2 from the Consolidated Financial Statements for FY 2025–26 until Kaveri Retail replaces V. Kapoor & Associates, and issue a clean Unmodified Opinion covering Parent plus C1, C3, C4, and C5.',
        },
      ],
      correctOptionId: 'opt-cf2-correct',
      relevantExhibitIds: [
        'ex-04-group-instructions',
        'ex-05-component-reports',
        'ex-06-governance-emails',
      ],
      weight: 1,
      standardReference:
        'Extant SA 600 · SA 705 (Revised) · SA 706 (Revised) · Proposed Revision of SA 600 (NFRA / ISA 600 Revised — PROPOSED)',
      debriefExplanation:
        'MASTERCLASS SA 600 DISTINCTION: Neither extreme is valid under extant Indian law. (1) Partner B misstates the PROPOSED NFRA/ISA 600 revision (sole liability) as extant law—extant SA 600 (notified under Sec. 143(10)) allows reliance on independent, competent other auditors and divides responsibility via an SA 706 Other Matter paragraph. (2) Partner A misuses division of responsibility—you can NEVER rely on an auditor you know is statutorily disqualified (sibling CFO under Sec. 141(3)(f)) and evasively withholding RPT lease working papers! Escalate C2 to TCWG and perform direct Principal Auditor procedures (or modify under SA 705 Revised if scope remains restricted).',
    },
  ],
  writtenQuestions: [
    {
      id: 'written-kg-entries-memo',
      title:
        'Draft: Ind AS 110 Consolidation Adjustment Entries + Group Audit Reporting Memo (Extant SA 600)',
      prompt:
        'Draft two concise, structured deliverables for the FY 2025–26 Group Audit File of Kaveri Group: (Part A) Consolidation Adjustment Journal Entries (Dr. / Cr. with exact ₹ Crore amounts) for all five required items—(1) C1→C2 ₹12.00 Cr loan elimination, (2) Parent→C1 ₹15.00 Cr yarn sale & ₹4.50 Cr unrealized closing-stock profit elimination, (3) Parent↔C3 ₹4.00 Cr offsetting-error reclassification reversing CJ-09 over-elimination, (4) C3 ₹3.00 Cr LIFO-to-Weighted-Average uniform policy restatement, and (5) C5 ₹1.80 Cr Ind AS 36 impairment adjustment (confirming Adjusted Consolidated PBT of ₹96.70 Cr); and (Part B) Group Reporting & SA 600 Memo explaining (i) why C5’s Adverse Opinion (₹1.80 Cr vs. ₹5.00 Cr Group Materiality) does NOT force a Group Adverse Opinion, (ii) why C2 (V. Kapoor — sibling CFO + evasive refusal on ₹160 Cr assets) CANNOT be placed in an Other Matter reliance paragraph and requires direct Principal Auditor procedures or SA 705 modification, and (iii) how extant SA 600 division of responsibility (SA 706 Other Matter for reliable components: ₹490.00 Cr assets excl. C2, or ₹650.00 Cr total 5 subs) differs from the PROPOSED NFRA/ISA 600 sole-responsibility revision.',
      guidanceNote:
        'Format Part A with crisp Dr./Cr. journal entries and Adjusted PBT tie-out (₹96.70 Cr). In Part B, explicitly distinguish extant SA 600 (binding) from the PROPOSED NFRA/ISA 600 revision.',
      recommendedWords: '230–340 words',
      minWordCount: 161,
      modelAnswer: [
        'PART A — CONSOLIDATION ADJUSTMENT JOURNAL ENTRIES (IND AS 110 & IND AS 2 · ₹ IN CRORE):',
        '1. Intercompany Loan Elimination (IC-L01, C1 → C2): Dr. Consolidated Borrowings (Liabilities) ₹12.00 Cr | Cr. Consolidated Loans Receivable (Assets) ₹12.00 Cr. [PBT impact: ₹0.00 Cr]',
        '2. Intercompany Sale & Unrealized Profit Elimination (IC-S01, Parent → C1, 75% unsold): Dr. Consolidated Revenue ₹15.00 Cr | Cr. Consolidated Cost of Goods Sold ₹10.50 Cr | Cr. Consolidated Inventory (Assets) ₹4.50 Cr. [PBT impact: -₹4.50 Cr]',
        '3. Reversal of Parent–C3 Offsetting Over-Elimination (CJ-09 / IC-P3A & IC-P3C): Dr. Consolidated External Trade Receivables (Assets) ₹4.00 Cr | Cr. Consolidated External Trade Payables (Liabilities) ₹4.00 Cr. [Restores ₹4.00 Cr genuine external AR & AP; PBT impact: ₹0.00 Cr]',
        '4. Uniform Accounting Policy — C3 LIFO to Weighted Average (Ind AS 2 / Ind AS 110): Dr. Consolidated Inventory (Assets) ₹3.00 Cr | Cr. Consolidated Cost of Goods Sold ₹3.00 Cr. [PBT impact: +₹3.00 Cr]',
        '5. C5 Plant Impairment Adjustment (Ind AS 36 / SA 450): Dr. Consolidated Impairment Loss (P&L) ₹1.80 Cr | Cr. Consolidated Property, Plant & Equipment (Assets) ₹1.80 Cr. [PBT impact: -₹1.80 Cr]',
        'Reconciliation of Adjusted Consolidated PBT: Draft PBT ₹100.00 Cr − ₹4.50 Cr + ₹3.00 Cr − ₹1.80 Cr = ₹96.70 Crore.',
        'PART B — GROUP AUDIT REPORTING MEMO (EXTANT SA 600 VS. PROPOSED REVISION):',
        '1. C5 Standalone Adverse Opinion: C5’s ₹1.80 Cr impairment (36% of ₹5.00 Cr Group Materiality; C5 is 4% of Group Assets) is neither material nor pervasive to the Group and is adjusted above—it does NOT trigger a Group Adverse Opinion.',
        '2. C2 (Kaveri Retail, ₹160.00 Cr Assets — V. Kapoor & Associates): Because V. Kapoor’s younger brother is C2’s CFO (Sec. 141(3)(f) statutory disqualification) and V. Kapoor evasively refused Q3 confirmation and Q5 working-paper review over Kapoor Realty leases, Deshmukh & Associates CANNOT rely on V. Kapoor or cover C2 via an Other Matter paragraph. Escalate to the Parent Audit Committee and execute direct Principal Auditor procedures on C2—failing which a Qualified Opinion or Disclaimer under SA 705 (Revised) is mandatory.',
        '3. Extant SA 600 vs. Proposed Revision: Under extant SA 600 (notified under Sec. 143(10)), the Principal Auditor is NOT solely liable for independent, competent other auditors and communicates division of responsibility in an SA 706 Other Matter paragraph for relied-upon components (C1, C3 post-review, C4, C5: Assets ₹490.00 Cr, Revenue ₹400.00 Cr, Net Cash Flows +₹27.00 Cr; plus direct audit coverage of Parent & C2). Sole group-auditor responsibility without division of responsibility reflects the PROPOSED revision (NFRA / ISA 600 Revised approach), which is not yet settled/notified in India.',
      ],
      keyTerms: [
        { term: '₹12', aliases: ['12.00', '12 cr', 'loan'], rubricPointId: 'rub-kg-loan-unrealized', minOccurrences: 1 },
        { term: '₹4.50', aliases: ['4.5', '4.50 cr', 'unrealized profit', '15.00'], rubricPointId: 'rub-kg-loan-unrealized', minOccurrences: 1 },
        { term: '₹4.00', aliases: ['4 cr', 'offsetting', 'deccan polymers', 'cj-09'], rubricPointId: 'rub-kg-offset-lifo', minOccurrences: 1 },
        { term: '₹3.00', aliases: ['3 cr', 'lifo', 'ind as 2', 'weighted average'], rubricPointId: 'rub-kg-offset-lifo', minOccurrences: 1 },
        { term: '₹96.70', aliases: ['96.7', '96.70 cr', '1.80'], rubricPointId: 'rub-kg-c5-pbt', minOccurrences: 1 },
        { term: 'Extant SA 600', aliases: ['sa 600', 'other matter', 'division of responsibility'], rubricPointId: 'rub-kg-extant-vs-proposed', minOccurrences: 1 },
        { term: 'Proposed', aliases: ['proposed revision', 'nfra', 'isa 600'], rubricPointId: 'rub-kg-extant-vs-proposed', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['qualified', 'disclaimer', 'v. kapoor', 'c2'], rubricPointId: 'rub-kg-c2-evasive', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-kg-loan-unrealized',
          criterion: 'Accurate Journal Entries: ₹12.00 Cr Loan & ₹15.00 Cr Sale / ₹4.50 Cr Unrealized Profit',
          detail:
            'Drafted exact Ind AS 110 entries eliminating ₹12.00 Cr Borrowings/Loans and ₹15.00 Cr Revenue / ₹10.50 Cr COGS / ₹4.50 Cr Inventory (75% unsold margin).',
          maxPoints: 6,
        },
        {
          id: 'rub-kg-offset-lifo',
          criterion: 'Parent–C3 ₹4.00 Cr Offsetting Reclassification & C3 +₹3.00 Cr LIFO Restatement',
          detail:
            'Corrected CJ-09 over-elimination (Dr. External AR ₹4.00 Cr / Cr. External AP ₹4.00 Cr) and restated C3 LIFO inventory to Weighted Average (+₹3.00 Cr Inventory/PBT under Ind AS 2).',
          maxPoints: 6,
        },
        {
          id: 'rub-kg-c5-pbt',
          criterion: 'C5 Impairment (₹1.80 Cr), Adjusted PBT (₹96.70 Cr) & Group Materiality Evaluation',
          detail:
            'Reconciled Adjusted Consolidated PBT to ₹96.70 Cr and explained why C5’s standalone Adverse Opinion (36% of ₹5.00 Cr Group Materiality) does not force a Group Adverse Opinion.',
          maxPoints: 6,
        },
        {
          id: 'rub-kg-c2-evasive',
          criterion: 'Rejection of Reliance on Disqualified / Evasive C2 Auditor (V. Kapoor)',
          detail:
            'Refused to shield C2 (₹160.00 Cr assets) behind an Other Matter paragraph given sibling-CFO disqualification and working-paper refusal; mandated TCWG escalation + direct Principal Auditor work or SA 705 modification.',
          maxPoints: 6,
        },
        {
          id: 'rub-kg-extant-vs-proposed',
          criterion: 'Doctrinal Accuracy: Extant SA 600 Division of Responsibility vs. Proposed Revision',
          detail:
            'Applied extant SA 600 (SA 706 Other Matter for reliable components: ₹490 Cr assets / ₹400 Cr revenue / +₹27 Cr net CF) and explicitly labeled sole group-auditor liability as a PROPOSED NFRA/ISA 600 revision.',
          maxPoints: 6,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'issue-kg-hidden-offset',
      title: '1. Hidden Twist #1: Parent–C3 ₹8.00 Cr Intercompany Match Masked a ₹4.00 Cr Offsetting Error',
      summary:
        'Cross-checking EX-02 (CJ-09 showing Parent IC AR ₹8.00 Cr = C3 IC AP ₹8.00 Cr, Variance ₹0.00) against EX-03 (IC-P3A, IC-P3B, IC-P3C) exposes two opposite ₹4.00 Cr errors: Parent failed to clear paid invoice INV-PC3-11 (crediting C3’s wire to External AR), while C3 misposted external vendor Deccan Polymers Ltd.’s ₹4.00 Cr invoice into Parent IC Payable. CJ-09’s ₹8.00 Cr elimination understated BOTH Consolidated External AR and External AP by ₹4.00 Cr each (exceeding Group PM ₹3.75 Cr).',
      provingExhibitIds: ['ex-02-cfs-worksheet', 'ex-03-intercompany-ledger', 'ex-06-governance-emails'],
      standardReference: 'Ind AS 110 · SA 320 / SA 450',
      detectionCalculationIds: ['calc-kg-offsetting-error'],
      detectionRequiredExhibitIds: ['ex-02-cfs-worksheet', 'ex-03-intercompany-ledger'],
      detectionSampleIds: ['smp-parent-c3-offset'],
    },
    {
      id: 'issue-kg-hidden-evasive',
      title: '2. Hidden Twist #2: Evasive Component Auditor Reply (V. Kapoor on C2) Masking Sibling-CFO Disqualification',
      summary:
        'Cross-checking V. Kapoor & Associates’ evasive Q3/Q5 answers in EX-05 and working-paper refusal in EX-06 Email 2 against the Company Secretary’s KMP Register (EX-06 Email 3) reveals C2 CFO Rajeev Kapoor is Engagement Partner Vinay Kapoor’s younger brother (Sec. 141(3)(f) statutory disqualification) and C2 leases 4 flagship stores from Kapoor Realty LLP. V. Kapoor’s work on C2 (₹160.00 Cr assets) CANNOT be relied upon via an Other Matter paragraph—requiring TCWG escalation and direct Principal Auditor procedures or SA 705 modification.',
      provingExhibitIds: ['ex-04-group-instructions', 'ex-05-component-reports', 'ex-06-governance-emails'],
      standardReference:
        'Extant SA 600 — Independence & Adequacy of Work · Companies Act, 2013 Sec. 141(3)(f) & Sec. 2(77) · SA 705 (Revised)',
      detectionDecisionIds: ['dec-kg-component-eval', 'dec-kg-confrontation-2'],
      detectionRequiredExhibitIds: ['ex-05-component-reports', 'ex-06-governance-emails'],
      detectionSampleIds: ['smp-c2-evasive-indep'],
    },
    {
      id: 'issue-kg-loan-unrealized',
      title: '3. Uneliminated ₹12.00 Cr Loan (C1→C2) & ₹15.00 Cr Yarn Sale / ₹4.50 Cr Unrealized Profit (Parent→C1)',
      summary:
        'EX-02 omitted eliminating C1→C2’s ₹12.00 Cr loan (IC-L01, differing BS classifications) and Parent→C1’s ₹15.00 Cr yarn sale (IC-S01, cost ₹9.00 Cr, 75% unsold in C1 closing stock → ₹4.50 Cr unrealized profit). Under Ind AS 110, full elimination reduces Consolidated Assets by ₹16.50 Cr (₹12.00 Cr loan + ₹4.50 Cr stock), Liabilities by ₹12.00 Cr, Revenue by ₹15.00 Cr, COGS by ₹10.50 Cr, and PBT by ₹4.50 Cr.',
      provingExhibitIds: ['ex-02-cfs-worksheet', 'ex-03-intercompany-ledger'],
      standardReference: 'Ind AS 110 — Full Intragroup Elimination',
      detectionCalculationIds: ['calc-kg-unrealized-profit'],
      detectionDecisionIds: ['dec-kg-consol-errors'],
      detectionSampleIds: ['smp-c1-c2-loan-and-sale'],
    },
    {
      id: 'issue-kg-c3-lifo',
      title: '4. Component 3 First-Year Auditor Competence Gap — Prohibited LIFO Valuation (+₹3.00 Cr)',
      summary:
        'First-year firm N. Joshi & Co. issued a clean report on C3 despite C3 valuing inventory under LIFO—strictly prohibited by Ind AS 2 and contrary to Group Weighted Average policy (EX-04). Heightened Principal Auditor review and a +₹3.00 Cr consolidation restatement (Dr. Inventory / Cr. COGS) are mandatory under Ind AS 110.',
      provingExhibitIds: ['ex-04-group-instructions', 'ex-05-component-reports'],
      standardReference: 'Extant SA 600 — Competence · Ind AS 2 (LIFO Prohibited) · Ind AS 110',
      detectionDecisionIds: ['dec-kg-consol-errors', 'dec-kg-confrontation-1'],
      detectionSampleIds: ['smp-c3-lifo-policy'],
    },
    {
      id: 'issue-kg-c5-adverse',
      title: '5. C5 Standalone Adverse Opinion Evaluated Against Group Materiality (₹1.80 Cr vs. ₹5.00 Cr)',
      summary:
        'B. Deshpande & Co.’s Adverse Opinion on C5 (₹40.00 Cr assets = 4% of Group) relates solely to an unbooked ₹1.80 Cr Ind AS 36 machinery impairment—36% of Group Overall Materiality (₹5.00 Cr). It does NOT automatically force a Group Adverse Opinion, but must be logged under SA 450 and adjusted in consolidation (Adjusted Consolidated PBT = ₹96.70 Cr).',
      provingExhibitIds: ['ex-01-component-tbs', 'ex-05-component-reports', 'ex-04-group-instructions'],
      standardReference: 'Extant SA 600 — Modified Component Reports · Ind AS 36 · SA 450 · SA 705 (Revised)',
      detectionCalculationIds: ['calc-kg-adjusted-pbt'],
      detectionDecisionIds: ['dec-kg-c5-adverse'],
      detectionSampleIds: ['smp-c5-adverse'],
    },
    {
      id: 'issue-kg-extant-vs-proposed',
      title: '6. Doctrinal Framework: Extant SA 600 Division of Responsibility vs. Proposed Revision (NFRA / ISA 600)',
      summary:
        'Extant SA 600 (notified under Sec. 143(10)) remains binding in India and permits reliance on independent, competent other auditors with an SA 706 Other Matter paragraph dividing responsibility (covering C1, C3 post-review, C4, and C5 = ₹490.00 Cr assets, ₹400.00 Cr revenue, +₹27.00 Cr net cash flows, excluding tainted C2). Sole undivided group-auditor liability without division of responsibility is a PROPOSED revision (NFRA / ISA 600 Revised approach) not yet settled.',
      provingExhibitIds: ['ex-01-component-tbs', 'ex-04-group-instructions', 'ex-05-component-reports'],
      standardReference:
        'Extant SA 600 · SA 706 (Revised) · Companies Act, 2013 Sec. 143(10) · Proposed Revision of SA 600 (NFRA / ISA 600 Revised — PROPOSED)',
      detectionCalculationIds: ['calc-kg-other-auditor-assets'],
      detectionDecisionIds: ['dec-kg-confrontation-2'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-kg-1',
      question:
        'Suppose B. Deshpande & Co.’s Adverse Opinion had been issued on C1 (Kaveri Exports Ltd. — ₹240.00 Cr assets = 24% of Group) over an unadjusted ₹38.00 Cr fictitious revenue fraud instead of C5’s ₹1.80 Cr impairment. How would your Group Opinion analysis under extant SA 600 and SA 705 (Revised) change?',
      standardReference: 'Extant SA 600 · SA 705 (Revised)',
      suggestedAnswer:
        'Because ₹38.00 Cr equals 7.6× Group Overall Materiality (₹5.00 Cr) and affects a major component (24% of Group Assets, 38% of Group PBT), management’s refusal to adjust it in consolidation would render the Consolidated Financial Statements materially misstated—requiring a Qualified Opinion (if material but not pervasive) or an Adverse Opinion (if material AND pervasive across multiple Group captions) under SA 705 (Revised).',
    },
    {
      id: 'fq-kg-2',
      question:
        'Why is relying on a "Zero Variance" summary balance in an intercompany clearing schedule (like CJ-09’s ₹8.00 Cr vs ₹8.00 Cr match) insufficient audit evidence for consolidation eliminations?',
      standardReference: 'Ind AS 110 · SA 500 (Audit Evidence)',
      suggestedAnswer:
        'Summary net balances can agree solely due to offsetting errors—such as an unrecorded cash-in-transit / misposted cash receipt on one entity’s books offsetting a misclassified external vendor payable on the counterparty’s books. Eliminating the inflated matched figure wipes out genuine external assets and liabilities (here ₹4.00 Cr each), violating Ind AS 110 and misstating working capital. Transaction-level reconciliation of intercompany schedules against bank trails and external ledgers is essential.',
    },
    {
      id: 'fq-kg-3',
      question:
        'Under extant SA 600, if V. Kapoor & Associates (auditor of C2 — ₹160.00 Cr assets) is statutorily disqualified under Section 141(3)(f) of the Companies Act, 2013 and refuses access to working papers, what specific steps must Deshmukh & Associates take before signing the Consolidated Auditor’s Report—and how would the PROPOSED NFRA / ISA 600 revision differ on the other four reliable components?',
      standardReference:
        'Extant SA 600 · Sec. 141(3)(f) · SA 705 (Revised) · Proposed Revision of SA 600 (NFRA / ISA 600 Revised — PROPOSED)',
      suggestedAnswer:
        'For C2 under extant SA 600: Deshmukh & Associates cannot rely on V. Kapoor’s report or cover C2 in an Other Matter paragraph; you must escalate to the Parent Audit Committee (TCWG) and perform sufficient direct Principal Auditor procedures on C2 (including Kapoor Realty store leases and C2 balances), or—if unable to obtain sufficient appropriate audit evidence—express a Qualified Opinion or Disclaimer under SA 705 (Revised). On the other four reliable components (C1, C3 post-review, C4, C5), extant SA 600 allows reliance with an SA 706 Other Matter division-of-responsibility paragraph, whereas under the PROPOSED NFRA / ISA 600 revision (not yet settled), division of responsibility would be eliminated and the Group Engagement Partner would bear sole overall responsibility for the group opinion without referring to component auditors.',
    },
  ],
};
