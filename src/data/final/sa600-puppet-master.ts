import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: SA 600 — The Puppet Master (Group Audits & Reliance on Other Auditors)
 * Case ID: sa600-puppet-master | ClientId: ca-final-sa600-puppet-master
 * Route: /audit-lab/ca-final-sa600-puppet-master
 *
 * Designed for 30-40 minutes of realistic CA Final group audit work.
 * All entities, subsidiaries, auditors, and personnel are strictly fictional.
 * Mandatory doctrinal correction: Teaches extant SA 600 (reliance on other auditors &
 * division of responsibility via SA 706 Other Matter paragraph), while clearly labeling
 * sole group-auditor responsibility (NFRA / ISA 600 Revised approach) as a PROPOSED revision.
 * All uncertain paragraph numbers, practice benchmarks, and statutory details are marked "VERIFY".
 */
export const SA600_PUPPET_MASTER_CASE: FinalCaseDefinition = {
  id: 'sa600-puppet-master',
  clientId: 'ca-final-sa600-puppet-master',
  caseCode: 'FINAL-A3 · SA 600 Group Audits',
  title: 'SA 600 — The Puppet Master',
  subtitle:
    'Component Scoping, Independence Threats, Clearance Memo Verification, Consolidation Eliminations & Division of Responsibility',
  auditType: 'Group Audit & Using the Work of Another Auditor — Extant SA 600',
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
    clientName: 'Kaveri Global Holdings Ltd. (Group)',
    entityProfile: 'Listed Industrial Holding Group (Ind AS Consolidated Financial Statements · Schedule III)',
    roleTitle: 'Engagement Manager — Mehta & Kulkarni LLP (Principal Auditor)',
    reportingPeriod: 'Financial Year Ended 31 March 2026',
    applicableStandards: [
      'Extant SA 600 — Using the Work of Another Auditor',
      'Proposed Revision of SA 600 (NFRA / ISA 600 Revised approach — PROPOSED, not yet settled)',
      'SA 706 (Revised) — Emphasis of Matter & Other Matter Paragraphs',
      'SA 705 (Revised) — Modifications to the Opinion',
      'SA 320 & SA 450 — Materiality & Evaluation of Misstatements',
      'Ind AS 110 — Consolidated Financial Statements (Intragroup Eliminations)',
      'Companies Act, 2013 — Sec. 143(10), Sec. 141(3)(f) & Sec. 2(77)',
      'ICAI Code of Ethics — Familiarity & Self-Interest Threats',
    ],
    background: [
      'Mehta & Kulkarni LLP is the Principal Statutory Auditor of Kaveri Global Holdings Ltd., a listed pure-holding parent company whose standalone balance sheet holds equity investments in three operating subsidiaries (eliminated in full on consolidation, leaving ₹0.00 Crore of standalone external operating assets).',
      'Pre-adjustment Consolidated Financial Statements for FY 2025–26 report Total Assets of ₹1,000.00 Crore, Total Revenue of ₹800.00 Crore, Profit Before Tax (PBT) of ₹60.00 Crore, and Net Cash Flows of ₹65.00 Crore across three subsidiaries: Sub A — Kaveri Industrial India Ltd. (₹600.00 Cr assets, audited by your firm), Sub B — Kaveri Euro-Pacific Holdings Pte. Ltd. in Singapore (₹300.00 Cr assets, audited by overseas component auditor Engagement Partner Ramesh Nair), and Sub C — Kaveri Precision Components Pvt. Ltd. in Bengaluru (₹100.00 Cr assets, audited by first-year firm Engagement Partner Priya Menon & Co.).',
      'During finalization in April 2026, your team has received the signed component audit reports, component auditor questionnaires, Sub B’s group clearance memo, and the Group Intercompany Matrix. Management wants the Consolidated Independent Auditor’s Report signed ahead of the 27 April Board meeting.',
    ],
    objectives: [
      'Review every exhibit carefully in the Exhibit Room, reconcile figures across component reports, clearance memos, questionnaires, and the intercompany matrix, flag key audit evidence, and keep private working notes.',
      'Determine planning materiality, classify significant vs. non-significant components, and decide the required supervisory response for overseas component auditor Engagement Partner Ramesh Nair.',
      'Select substantive audit items in Testing, calculate exact consolidation adjustments and reporting figures within tolerance, and record structured Condition / Criteria / Effect findings.',
      'Respond to two rounds of pushback from the Group CFO and Senior Review Partner during Confrontation, then draft the Principal Auditor’s Consolidated Report extract.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Consolidated Assets',
        value: '₹1,000.00 Cr',
        sublabel: 'Sub A ₹600 · Sub B ₹300 · Sub C ₹100',
      },
      {
        label: 'Draft Consolidated Revenue',
        value: '₹800.00 Cr',
        sublabel: 'Sub A ₹480 · Sub B ₹240 · Sub C ₹80',
      },
      {
        label: 'Draft Consolidated PBT',
        value: '₹60.00 Cr',
        sublabel: 'Sub A ₹36 · Sub B ₹18 · Sub C ₹6',
      },
      {
        label: 'Draft Net Cash Flows',
        value: '₹65.00 Cr',
        sublabel: 'Sub A ₹42 · Sub B ₹18 · Sub C ₹5',
      },
    ],
    partnerMemo:
      'Partner Memo (Engagement Partner Siddharth Kulkarni): Cross-check every component submission against the signed standalone reports, the Intercompany Matrix, and our Technical Desk correspondence. Do not take any clearance memo or internal draft position at face value.',
  },
  exhibits: [
    {
      id: 'ex-01-group-scoping',
      kind: 'document',
      code: 'EX-01',
      title: 'Group Audit Scoping Memorandum, Materiality Policy & Draft Reporting Position',
      category: 'Planning & Scoping',
      date: '06 Apr 2026',
      issuer: 'Mehta & Kulkarni LLP — Group Audit Engagement File (Prepared by Senior Ananya Deshpande)',
      referenceNo: 'KGG/GA/2025-26/PLAN-01',
      summary:
        'Summarizes the 3-subsidiary group structure (₹1,000.00 Cr consolidated assets), SA 320 materiality benchmarks, and the Audit Senior’s draft reporting note on principal auditor responsibility.',
      isKeyEvidence: true,
      evidenceRationale:
        'Key evidence establishing (1) the group asset/revenue/PBT split across Sub A (60%), Sub B (30%), and Sub C (10%), (2) the SA 320 materiality policy (5% of Consolidated PBT = ₹3.00 Cr; PM 75% = ₹2.25 Cr), and (3) Section 4’s flawed draft reporting position claiming sole liability under "SA 600 para 7" and omitting an Other Matter paragraph—which directly contradicts EX-02 and EX-06.',
      sections: [
        {
          heading: '1. Group Legal Structure & Pre-Adjustment Consolidation Roll-Up (FY 2025–26)',
          paragraphs: [
            'Parent: Kaveri Global Holdings Ltd. (Mumbai, Listed) — Pure holding company. Standalone investments of ₹420.00 Crore in subsidiaries eliminate 100% against subsidiary equity on consolidation; standalone external operating assets, revenue, PBT, and net cash flows are ₹0.00 Crore as at 31 March 2026.',
            'Sub A — Kaveri Industrial India Ltd. (Mumbai / Pune, 100% owned): Audited by Mehta & Kulkarni LLP (Principal Auditor). Standalone Assets ₹600.00 Crore (60.0%), Revenue ₹480.00 Crore, PBT ₹36.00 Crore, Net Cash Flows +₹42.00 Crore.',
            'Sub B — Kaveri Euro-Pacific Holdings Pte. Ltd. (Singapore, 100% owned): Audited by Ramesh Nair & Co. (Overseas Statutory Component Auditor, Singapore). Standalone Assets ₹300.00 Crore (30.0%), Revenue ₹240.00 Crore, PBT ₹18.00 Crore, Net Cash Flows +₹18.00 Crore.',
            'Sub C — Kaveri Precision Components Pvt. Ltd. (Bengaluru, 100% owned): Audited by Priya Menon & Co., Chartered Accountants (First-year local component auditor). Standalone Assets ₹100.00 Crore (10.0%), Revenue ₹80.00 Crore, PBT ₹6.00 Crore, Net Cash Flows +₹5.00 Crore.',
          ],
        },
        {
          heading: '2. Group Materiality Benchmarks (Firm Policy under SA 320)',
          paragraphs: [
            'Overall Consolidated Materiality: 5% of Draft Consolidated Profit Before Tax (₹60.00 Crore) [Firm benchmark — VERIFY per engagement judgement].',
            'Performance Materiality: 75% of Overall Consolidated Materiality to address multi-component aggregation risk across domestic and overseas entities.',
            'Clearly Trivial Threshold (SA 450): 5% of Overall Consolidated Materiality (₹0.15 Crore). Any misstatement above this threshold must be accumulated on the Summary of Audit Differences.',
          ],
        },
        {
          heading: '3. Component Significance Assessment Guidelines',
          paragraphs: [
            'Per firm group-audit scoping guidance [illustrative 15% practice benchmark — VERIFY; extant SA 600 does not fix a rigid statutory percentage], a component is classified as a Significant Component if it either (a) is of individual financial significance (e.g., ≥ 15% of consolidated assets or revenue) or (b) is likely to include significant risks of material misstatement due to its specific nature, cross-border complexity, or auditor independence threats.',
          ],
        },
        {
          heading: '4. Audit Senior’s Draft Reporting & Responsibility Position (For Partner Sign-Off)',
          paragraphs: [
            'Draft Note (Prepared by Ananya Deshpande): "Based on recent international group audit briefings and SA 600 para 7, the Principal Auditor bears sole and undivided responsibility for the entire consolidated audit opinion and can never divide responsibility with other auditors. Accordingly, our Consolidated Independent Auditor’s Report for FY 2025–26 must NOT include an Other Matter paragraph referring to Ramesh Nair & Co. or Priya Menon & Co., and should omit disclosure of the assets, revenues, and cash flows audited by them."',
          ],
        },
      ],
    },
    {
      id: 'ex-02-component-reports',
      kind: 'document',
      code: 'EX-02',
      title: 'Signed Component Independent Auditor’s Reports & Standalone Extracts (Sub B & Sub C)',
      category: 'Component Reports',
      date: '11 Apr 2026',
      issuer: 'Ramesh Nair & Co. (Sub B) and Priya Menon & Co. (Sub C)',
      referenceNo: 'KGG/COMP/FY26/RPT-02',
      summary:
        'Full extracts of the unmodified standalone audit reports for Sub B (₹300 Cr assets) and Sub C (₹100 Cr assets), including Sub B’s Note 14 loan disclosure, Sub B’s CFO signature block, and Sub C’s extant SA 600 reliance note.',
      isKeyEvidence: true,
      evidenceRationale:
        'Critical multi-purpose evidence: (1) proves Sub B & Sub C standalone figures for the Other Matter paragraph (Total Assets ₹400.00 Cr, Revenue ₹320.00 Cr, Net Cash Flows ₹23.00 Cr), (2) reveals Sub B’s Note 14 ₹20.00 Cr loan from Sub A that Engagement Partner Ramesh omitted from his Clearance Memo (EX-04), (3) shows Sub B’s CFO is Vikram Nair, and (4) confirms audits were performed under extant notified Standards on Auditing for principal-auditor reliance under extant SA 600.',
      sections: [
        {
          heading: 'Part A — Sub B: Kaveri Euro-Pacific Holdings Pte. Ltd. (Singapore) — Component Audit Report Extract',
          paragraphs: [
            'Auditor: Ramesh Nair & Co., Public Accountants & Chartered Accountants (Singapore). Opinion Date: 10 April 2026. Opinion: Unmodified on the standalone financial statements prepared for consolidation under Ind AS reporting package.',
            'Standalone Key Figures: Total Assets ₹300.00 Crore | Total Revenue ₹240.00 Crore | Profit Before Tax ₹18.00 Crore | Net Cash Flows +₹18.00 Crore.',
            'Extract from Sub B Standalone Note 14 (Short-Term Borrowings): "Includes ₹20.00 Crore unsecured intercompany bridge loan (Ref. ICL-2026-AB-01) received on 14 February 2026 from fellow subsidiary Kaveri Industrial India Ltd. (Sub A) carrying 8% p.a. interest. Accrued interest of ₹0.20 Crore up to 31 March 2026 was settled via wire transfer on 30 March 2026; principal of ₹20.00 Crore remains outstanding as at 31 March 2026."',
            'Financial Statement Approval Signatories for Sub B: Signed for and on behalf of the Board of Kaveri Euro-Pacific Holdings Pte. Ltd. by Lim Wei Ming (Managing Director) and Vikram Nair (Chief Financial Officer).',
          ],
        },
        {
          heading: 'Part B — Sub C: Kaveri Precision Components Pvt. Ltd. (Bengaluru) — Component Audit Report Extract',
          paragraphs: [
            'Auditor: Priya Menon & Co., Chartered Accountants (ICAI Firm Registration No. 018492S). Opinion Date: 11 April 2026. Opinion: Unmodified.',
            'Standalone Key Figures: Total Assets ₹100.00 Crore | Total Revenue ₹80.00 Crore | Profit Before Tax ₹6.00 Crore | Net Cash Flows +₹5.00 Crore.',
            'Statutory Standards & Reliance Basis Note: "We conducted our audit of the standalone financial statements of Kaveri Precision Components Pvt. Ltd. in accordance with the extant Standards on Auditing specified under Section 143(10) of the Companies Act, 2013. This signed Independent Auditor’s Report is furnished to Mehta & Kulkarni LLP, Principal Auditor of Kaveri Global Holdings Ltd., for their consideration and reliance in accordance with extant SA 600 (Using the Work of Another Auditor)."',
            'Standalone Revenue Note 19 Extract: Total Revenue of ₹80.00 Crore includes ₹5.00 Crore from sale of proprietary precision CNC tooling (Invoice INV-CA-8821 dated 27 March 2026, direct manufacturing cost ₹2.50 Crore) to industrial customer code KII-PUNE-UNIT2, collected in full via RTGS on 29 March 2026.',
          ],
        },
      ],
    },
    {
      id: 'ex-03-questionnaires',
      kind: 'document',
      code: 'EX-03',
      title: 'Component Auditor Competence & Independence Questionnaires (Sub B & Sub C)',
      category: 'Questionnaires',
      date: '08 Apr 2026',
      issuer: 'Returned by Ramesh Nair & Co. and Priya Menon & Co. to Principal Auditor',
      referenceNo: 'KGG/GA/2025-26/CAQ-03',
      summary:
        'Standard SA 600 component questionnaires covering professional qualifications, independence declarations, ethical threats, and ERP related-party mapping.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves Engagement Partner Ramesh Nair submitted a misleading independence declaration answering "No" to Question 4 (close family relationship with Sub B’s CFO) despite EX-06 confirming CFO Vikram Nair is his brother, and explains why Engagement Partner Priya missed tagging KII-PUNE-UNIT2 as a group entity in Sub C’s ERP.',
      sections: [
        {
          heading: 'Part A — Questionnaire Response: Engagement Partner Ramesh Nair (Ramesh Nair & Co. — Sub B)',
          paragraphs: [
            'Q1. Professional Qualification & Peer Review: Licensed public accountant in Singapore (not an ICAI member). Last local practice monitoring review completed in 2023.',
            'Q2. Familiarity with Ind AS Consolidation Reporting: Limited — firm primarily audits local Singapore SMEs under SFRS; relied on Sub B CFO’s reconciliation pack for Ind AS conversion.',
            'Q3. Significant Risks Identified at Sub B: Marked "None — routine trading and treasury operations."',
            'Q4. Independence Declaration — Close Family Relationships: "Do you, any partner, or engagement team member have any close family or financial relationship with any Director, CFO, or KMP of Sub B?" — Response checked: "NO. No independence threats exist under local appointment rules."',
          ],
        },
        {
          heading: 'Part B — Questionnaire Response: Engagement Partner Priya Menon (Priya Menon & Co. — Sub C)',
          paragraphs: [
            'Q1. Professional Qualification & Peer Review: Fellow Member of ICAI (FCA); firm holds a valid ICAI Peer Review Certificate through 2028. FY 2025–26 is the firm’s first year auditing Sub C.',
            'Q2. Independence Declaration: Confirmed fully independent of Kaveri Global Holdings Ltd. and all group subsidiaries under Section 141 of the Companies Act, 2013 and the ICAI Code of Ethics. No family or financial ties to management.',
            'Q3. Intercompany Identification Process: "We extracted related-party sales using Sub C’s Tally/ERP Related-Party Flag. Note that Sub C’s legacy customer master classifies buyer code KII-PUNE-UNIT2 (₹5.00 Crore March billing) under Domestic External OEM Customers, so it did not populate in our automated related-party export."',
          ],
        },
      ],
    },
    {
      id: 'ex-04-clearance-memo',
      kind: 'document',
      code: 'EX-04',
      title: 'Sub B Group Audit Clearance Memorandum (From Engagement Partner Ramesh Nair)',
      category: 'Clearance Memo',
      date: '12 Apr 2026',
      issuer: 'Ramesh Nair & Co. — Addressed to Mehta & Kulkarni LLP (Principal Auditor)',
      referenceNo: 'RNCO/KGG-SUBB/CLR-2026',
      summary:
        'Engagement Partner Ramesh Nair’s formal clearance sign-off certifying Sub B’s reporting pack is clean and reporting "Nil" uneliminated intercompany borrowings—while footnoting the exclusion of a ₹20.00 Cr loan.',
      isKeyEvidence: true,
      evidenceRationale:
        'Direct proof of the Clearance Memo Trap: Engagement Partner Ramesh omitted the ₹20.00 Cr intercompany loan (ICL-2026-AB-01) from Sub B’s Group Clearance Schedule solely on his brother CFO Vikram Nair’s oral assurance of April repayment, violating Ind AS 110 elimination rules and demonstrating inadequate component audit execution.',
      sections: [
        {
          heading: '1. Clearance Sign-Off Statement',
          paragraphs: [
            'We have completed our audit of the reporting package of Kaveri Euro-Pacific Holdings Pte. Ltd. (Sub B) for the year ended 31 March 2026. No uncorrected misstatements exceeding group reporting thresholds were identified, and Sub B is cleared for consolidation.',
          ],
        },
        {
          heading: '2. Intercompany Balances Confirmed for Group Elimination',
          paragraphs: [
            'Management Fee Payable to Sub A (settled during year): ₹4.00 Crore (expense confirmed).',
            'Intercompany Interest Expense paid to Sub A (settled 30 March 2026): ₹0.20 Crore (confirmed).',
            'Closing Intercompany Borrowings / Loans Payable to Group Entities as at 31 March 2026: NIL.*',
          ],
        },
        {
          heading: '3. Explanatory Footnote (*) — Basis for Exclusion',
          paragraphs: [
            '*Note: Sub B received a ₹20.00 Crore unsecured bridge advance (Ref. ICL-2026-AB-01) from Kaveri Industrial India Ltd. (Sub A) on 14 February 2026. Although disclosed in Sub B’s local statutory Note 14, we have excluded it from this Group Intercompany Clearance Schedule and performed no external loan-agreement or bank-trail vouching because CFO Vikram Nair orally assured us the advance is temporary working-capital funding scheduled for repayment in late April 2026 and has zero impact on Group Profit Before Tax.',
          ],
        },
      ],
    },
    {
      id: 'ex-05-intercompany-matrix',
      kind: 'table',
      code: 'EX-05',
      title: 'Group Intercompany Transactions & Balances Reconciliation Matrix (FY 2025–26)',
      category: 'Intercompany Matrix',
      date: '14 Apr 2026',
      summary:
        'Sortable and filterable consolidation matrix reconciling every intragroup transaction and balance across Sub A, Sub B, and Sub C against Draft CFS elimination entries.',
      isKeyEvidence: true,
      evidenceRationale:
        'Primary quantitative schedule proving TWO material Ind AS 110 consolidation failures: (1) IC-05 ₹20.00 Cr loan from Sub A to Sub B left uneliminated because Sub B’s clearance memo reported ₹0.00 Cr, and (2) IC-06 ₹5.00 Cr precision tooling sale from Sub C to Sub A Pune Plant (KII-PUNE-UNIT2, cost ₹2.50 Cr, 100% still in Sub A closing inventory) left uneliminated in Draft CFS.',
      unitNote:
        'Ref: KGG/CONSOL/IC-MAT-05 (Kaveri Global Consolidation Team) · All amounts in ₹ Crore · Cross-referenced to Sub A physical stock count & Draft CFS workbook',
      columns: [
        { key: 'refId', label: 'Ref #', type: 'text', align: 'left' },
        { key: 'txnType', label: 'Nature', type: 'text', align: 'left', filterable: true },
        { key: 'fromEntity', label: 'Seller / Lender', type: 'text', align: 'left', filterable: true },
        { key: 'toEntity', label: 'Buyer / Borrower', type: 'text', align: 'left', filterable: true },
        { key: 'bookedCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'unrealizedProfitCr', label: 'Unrealized Profit (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'eliminatedInDraft', label: 'Eliminated in Draft CFS?', type: 'text', align: 'left', filterable: true },
        { key: 'varianceCr', label: 'Uneliminated (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          refId: 'IC-01',
          txnType: 'Management Fee',
          fromEntity: 'Sub A (India)',
          toEntity: 'Sub B (Singapore)',
          bookedCr: 4.0,
          unrealizedProfitCr: 0.0,
          eliminatedInDraft: 'Yes',
          varianceCr: 0.0,
        },
        {
          refId: 'IC-02',
          txnType: 'IT License Recovery',
          fromEntity: 'Sub A (India)',
          toEntity: 'Sub C (Bengaluru)',
          bookedCr: 1.2,
          unrealizedProfitCr: 0.0,
          eliminatedInDraft: 'Yes',
          varianceCr: 0.0,
        },
        {
          refId: 'IC-03',
          txnType: 'Raw Steel Transfer',
          fromEntity: 'Sub A (India)',
          toEntity: 'Sub C (Bengaluru)',
          bookedCr: 6.5,
          unrealizedProfitCr: 0.0,
          eliminatedInDraft: 'Yes',
          varianceCr: 0.0,
        },
        {
          refId: 'IC-04',
          txnType: 'Loan Interest (Settled)',
          fromEntity: 'Sub A (India)',
          toEntity: 'Sub B (Singapore)',
          bookedCr: 0.2,
          unrealizedProfitCr: 0.0,
          eliminatedInDraft: 'Yes',
          varianceCr: 0.0,
        },
        {
          refId: 'IC-05',
          txnType: 'Intercompany Loan',
          fromEntity: 'Sub A (India)',
          toEntity: 'Sub B (Singapore)',
          bookedCr: 20.0,
          unrealizedProfitCr: 0.0,
          eliminatedInDraft: 'No',
          varianceCr: 20.0,
        },
        {
          refId: 'IC-06',
          txnType: 'Precision Tooling Sale',
          fromEntity: 'Sub C (Bengaluru)',
          toEntity: 'Sub A (Pune Plant · KII-PUNE-UNIT2)',
          bookedCr: 5.0,
          unrealizedProfitCr: 2.5,
          eliminatedInDraft: 'No',
          varianceCr: 5.0,
        },
      ],
      footnote:
        'Audit Observation on IC-06: Invoice INV-CA-8821 (27 Mar 2026) billed ₹5.00 Cr to code KII-PUNE-UNIT2 (verified as Sub A’s Pune Plant GSTIN), settled via RTGS on 29 Mar 2026 (zero closing AR/AP). Sub C cost = ₹2.50 Cr (50% margin); Sub A year-end physical inventory observation confirmed 100% of these precision dies remained unsold in Pune Yard at ₹5.00 Cr carrying value. IC-03 steel was 100% sold externally by Sub C prior to 31 Mar 2026.',
    },
    {
      id: 'ex-06-technical-email',
      kind: 'email',
      code: 'EX-06',
      title: 'Email Correspondence: National Technical Desk Regulatory Update & Sub B KMP Registry',
      category: 'Technical & Governance',
      date: '15 Apr 2026',
      subject: 'RE: Query on SA 600 Responsibility Wording (FY26 CFS) + Sub B Governance Filing',
      summary:
        'Three-message thread clarifying the operative Indian regulatory status of extant SA 600 vs. the proposed NFRA/ISA 600 revision, plus Sub B’s corporate secretarial KMP filing.',
      isKeyEvidence: true,
      evidenceRationale:
        'Key cross-check exhibit proving BOTH (1) the hidden twist—extant SA 600 notified under Sec. 143(10) governs FY 2025–26 and permits reliance/division of responsibility via an SA 706 Other Matter paragraph, while sole responsibility is a PROPOSED revision (NFRA/ISA 600 approach) not yet settled (refuting EX-01 Section 4)—and (2) that Sub B CFO Vikram Nair is Engagement Partner Ramesh Nair’s elder brother (refuting EX-03 Part A Q4).',
      thread: [
        {
          id: 'em-sa600-1',
          from: 'Ananya Deshpande <a.deshpande@mehtakulkarni.example> (Audit Senior)',
          to: 'CA Devendra Rao <technical@mehtakulkarni.example> (National Technical Desk)',
          timestamp: '14 Apr 2026 · 11:10 IST',
          body: [
            'Hi Devendra, while drafting Section 4 of the Kaveri Global Group scoping memo (EX-01), I used a training slide stating that under "SA 600 para 7" the principal auditor bears sole responsibility and must NOT divide responsibility or mention component auditors in an Other Matter paragraph. Before Engagement Partner Siddharth signs off, could you confirm whether that sole-responsibility rule is currently binding in India for FY 2025–26?',
          ],
        },
        {
          id: 'em-sa600-2',
          from: 'CA Devendra Rao <technical@mehtakulkarni.example> (National Technical Desk)',
          to: 'Ananya Deshpande <a.deshpande@mehtakulkarni.example>',
          cc: 'Audit Manager <manager@mehtakulkarni.example>',
          timestamp: '14 Apr 2026 · 17:45 IST',
          body: [
            'Ananya — important correction. That slide conflates the PROPOSED revision with extant Indian law. As of FY 2025–26, extant SA 600 ("Using the Work of Another Auditor"), notified under Section 143(10) of the Companies Act, 2013, remains the legally operative standard in India.',
            'Under EXTANT SA 600, the principal auditor is NOT barred from relying on another auditor and does NOT automatically carry undivided sole liability for component audits properly performed by independent, competent component auditors. Instead, extant SA 600 permits reliance after performing required procedures (evaluating competence, advising on independence & inter-component matters, reviewing findings) and requires expressing the DIVISION OF RESPONSIBILITY in an "Other Matter" paragraph (SA 706 Revised) stating the exact Total Assets, Total Revenues, and Net Cash Flows of components audited by other auditors.',
            'By contrast, the sole-responsibility model (aligned with ISA 600 Revised, removing division of responsibility) is a PROPOSED revision advanced in NFRA consultations and is NOT yet settled/notified. Do NOT misstate the proposed revision as extant law.',
            'One critical caveat even under extant SA 600: division of responsibility NEVER covers (a) a component auditor whose independence or work adequacy is impaired and left unresolved, or (b) consolidation adjustments and intercompany eliminations under Ind AS 110—those consolidation workings are ALWAYS the Principal Auditor’s direct responsibility.',
          ],
        },
        {
          id: 'em-sa600-3',
          from: 'Meera Iyer <cs@kaveriglobal.example> (Company Secretary, Kaveri Global Holdings Ltd.)',
          to: 'Audit Manager <manager@mehtakulkarni.example>',
          timestamp: '15 Apr 2026 · 09:30 IST',
          body: [
            'Dear Audit Team, as requested for your statutory governance file, please find below the updated Key Managerial Personnel & Statutory Auditor Register for our Singapore subsidiary (Kaveri Euro-Pacific Holdings Pte. Ltd.):',
            '• Chief Financial Officer: Mr. Vikram Nair (appointed July 2023). Note from HR/Board Related-Party Register: Mr. Vikram Nair is the elder brother of Mr. Ramesh Nair (Managing Partner, Ramesh Nair & Co., Singapore statutory auditor of Sub B). Local Singapore legal counsel noted the appointment occurred prior to Kaveri Global’s acquisition of Sub B and was never escalated to the Parent Audit Committee.',
          ],
        },
      ],
    },
    {
      id: 'ex-07-fire-noc',
      kind: 'document',
      code: 'EX-07',
      title: 'Pune Industrial Plant — Municipal Fire Safety NOC & Boiler Inspection Certificate',
      category: 'Plant Operations',
      date: '18 Feb 2026',
      issuer: 'Maharashtra Industrial Safety & Fire Directorate',
      referenceNo: 'MISFD/PUNE/NOC/2026/774',
      summary:
        'Routine statutory fire-safety and boiler pressure renewal certificate for Sub A’s Pune facility showing full compliance and zero penalties.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine operational safety renewal with zero financial misstatement, going-concern, or group-audit implication.',
      sections: [
        {
          heading: 'Inspection Outcome',
          paragraphs: [
            'Fire suppression systems, sprinkler manifolds, and high-pressure boilers at Kaveri Industrial India Ltd. (Pune Unit 2) passed annual inspection on 16 February 2026 with zero observations. Certificate remains valid until February 2028 with no pending statutory demands or contingent penalties.',
          ],
        },
      ],
    },
    {
      id: 'ex-08-hr-sports-email',
      kind: 'email',
      code: 'EX-08',
      title: 'Email: Kaveri Global Annual Employee Sports Meet & Cafeteria Vendor Renewal',
      category: 'Administration',
      date: '22 Mar 2026',
      subject: 'FY26 Annual Sports Meet Settlement & FY27 Cafeteria Menu Schedule',
      summary:
        'Routine HR administrative email confirming ₹0.08 Cr annual employee event budget was settled in full before year-end.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine ₹0.08 Cr HR event expense well below the ₹0.15 Cr clearly trivial threshold and unrelated to consolidation or SA 600 audit assertions.',
      thread: [
        {
          id: 'em-hr-1',
          from: 'Rohan Deshmukh <hr.admin@kaveriglobal.example> (HR Operations)',
          to: 'All India Plant Coordinators <plants@kaveriglobal.example>',
          timestamp: '22 Mar 2026 · 16:05 IST',
          body: [
            'Thank you all for participating in the Kaveri Global Annual Sports Meet held in Bengaluru. Total event spend across Mumbai, Pune, and Bengaluru was ₹0.08 Crore (within budget), fully invoiced and paid by 20 March 2026. The FY 2026–27 cafeteria vendor menu contract takes effect on 1 April 2026.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-sa600-om',
      stage: 'risk-materiality',
      title: 'Overall Consolidated Materiality (SA 320)',
      prompt:
        'Compute Overall Consolidated Materiality using the firm planning benchmark in EX-01 (5% of Draft Consolidated Profit Before Tax of ₹60.00 Crore).',
      formatHint: 'Enter numeric value in ₹ Crore (e.g., 3.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 3.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-group-scoping'],
      solutionSteps:
        'Draft Consolidated PBT = ₹60.00 Cr (Sub A ₹36.00 + Sub B ₹18.00 + Sub C ₹6.00 Cr, EX-01). Overall Materiality = 5% × ₹60.00 Cr = ₹3.00 Crore.',
    },
    {
      id: 'calc-sa600-pm',
      stage: 'risk-materiality',
      title: 'Consolidated Performance Materiality (SA 320)',
      prompt:
        'Compute Consolidated Performance Materiality at 75% of Overall Consolidated Materiality per Section 2 of EX-01.',
      formatHint: 'Enter numeric value in ₹ Crore (e.g., 2.25)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 2.25,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-group-scoping'],
      solutionSteps:
        'Performance Materiality = 75% × Overall Materiality (₹3.00 Cr) = ₹2.25 Crore.',
    },
    {
      id: 'calc-sa600-assets-overstatement',
      stage: 'testing',
      title: 'Total Consolidated Assets Overstatement (Ind AS 110 Eliminations)',
      prompt:
        'From EX-02, EX-04, and EX-05, calculate the TOTAL overstatement of Consolidated Assets (in ₹ Crore) resulting from ALL uneliminated intragroup balances and unrealized profits in closing inventory.',
      formatHint: 'Enter total asset overstatement in ₹ Crore (e.g., 22.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 22.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-02-component-reports', 'ex-04-clearance-memo', 'ex-05-intercompany-matrix'],
      solutionSteps:
        'Combine (1) ₹20.00 Cr uneliminated Intercompany Loan Receivable (ICL-2026-AB-01, Sub A → Sub B, omitted from EX-04 and uneliminated in EX-05) + (2) ₹2.50 Cr unrealized intercompany profit embedded in Sub A’s closing inventory on Sub C’s ₹5.00 Cr precision tooling sale (cost ₹2.50 Cr, 100% unsold at year-end, EX-02 & EX-05) = ₹22.50 Crore total Consolidated Assets overstatement (reducing Assets from ₹1,000.00 Cr to ₹977.50 Cr).',
    },
    {
      id: 'calc-sa600-adjusted-pbt',
      stage: 'testing',
      title: 'Adjusted Consolidated Profit Before Tax (Post-Elimination)',
      prompt:
        'Compute Adjusted Consolidated Profit Before Tax (in ₹ Crore) after posting all required Ind AS 110 consolidation adjustments to Draft Consolidated PBT of ₹60.00 Crore.',
      formatHint: 'Enter adjusted PBT in ₹ Crore (e.g., 57.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 57.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-01-group-scoping', 'ex-02-component-reports', 'ex-05-intercompany-matrix'],
      solutionSteps:
        'Draft Consolidated PBT = ₹60.00 Cr. The ₹20.00 Cr intercompany loan elimination affects only Assets (Loans) and Liabilities (Borrowings) with ₹0.00 Cr PBT impact (interest of ₹0.20 Cr was already eliminated in IC-04). Eliminating Sub C’s ₹5.00 Cr sale removes ₹5.00 Cr Revenue and ₹2.50 Cr COGS, reducing Inventory and PBT by the ₹2.50 Cr unrealized profit → Adjusted Consolidated PBT = ₹60.00 − ₹2.50 = ₹57.50 Crore.',
    },
    {
      id: 'calc-sa600-other-auditor-assets',
      stage: 'testing',
      title: 'Total Component Assets Audited by Other Auditors (Extant SA 600 Disclosure)',
      prompt:
        'Compute the combined standalone Total Assets (in ₹ Crore) of the subsidiaries audited by other auditors (Sub B and Sub C) per their signed component reports (EX-02) for the extant SA 600 / SA 706 Other Matter disclosure.',
      formatHint: 'Enter combined assets in ₹ Crore (e.g., 400.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 400.0,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-01-group-scoping', 'ex-02-component-reports'],
      solutionSteps:
        'Sub B (audited by Ramesh Nair & Co.) Total Assets = ₹300.00 Cr + Sub C (audited by Priya Menon & Co.) Total Assets = ₹100.00 Cr = ₹400.00 Crore (40.0% of pre-elimination consolidated assets). Corresponding standalone Revenue = ₹320.00 Cr and Net Cash Flows = ₹23.00 Cr.',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select group audit items below to inspect raw vouching and reconciliation results. Then document your formal Condition, Criteria, and Effect audit findings in Working Papers WP-T1 through WP-T3.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-sub-b-loan',
        referenceCode: 'ICL-2026-AB-01',
        area: 'Sub B Intercompany Loan',
        description:
          'Vouching of ₹20.00 Cr intercompany loan from Sub A to Sub B against Sub B’s Clearance Memo (EX-04) and standalone Note 14 (EX-02).',
        recordedAmountLabel: '₹20.00 Cr',
        vouchingResult:
          'Sub A bank remittance advice (14 Feb 2026) and Sub B standalone Note 14 both confirm ₹20.00 Cr unsecured principal outstanding at 31 March 2026. However, Engagement Partner Ramesh’s Clearance Memo (EX-04) reported closing intercompany borrowings as "NIL" citing CFO Vikram Nair’s oral repayment assurance, and Draft CFS did not eliminate the ₹20.00 Cr receivable/payable.',
        linkedExhibitId: 'ex-04-clearance-memo',
        hasException: true,
      },
      {
        id: 'smp-sub-b-indep',
        referenceCode: 'CAQ-SUB-B-04',
        area: 'Component Auditor Independence',
        description:
          'Cross-check of Engagement Partner Ramesh Nair’s signed independence declaration (EX-03) against Sub B’s Corporate Secretarial KMP Register (EX-06).',
        recordedAmountLabel: '30% Group Assets',
        vouchingResult:
          'EX-03 Part A Question 4 is checked "NO" for close family relationships with Sub B KMP. Sub B’s signed financial statements (EX-02) list CFO Vikram Nair, and Company Secretary Meera Iyer’s KMP Register extract (EX-06) confirms Vikram Nair is Engagement Partner Ramesh Nair’s elder brother—never escalated to the Parent Audit Committee.',
        linkedExhibitId: 'ex-03-questionnaires',
        hasException: true,
      },
      {
        id: 'smp-sub-c-sale',
        referenceCode: 'INV-CA-8821',
        area: 'Sub C Intercompany Sale & Stock',
        description:
          'Vouching of Sub C’s 27 March 2026 tooling invoice (₹5.00 Cr) billed to customer code KII-PUNE-UNIT2 against Sub A closing inventory.',
        recordedAmountLabel: '₹5.00 Cr / ₹2.50 Cr Margin',
        vouchingResult:
          'GSTIN lookup confirms customer code KII-PUNE-UNIT2 is Sub A’s Pune Plant (Kaveri Industrial India Ltd.). Sub C’s manufacturing cost sheet confirms cost of ₹2.50 Cr (unrealized profit ₹2.50 Cr). Sub A physical stock count on 31 March 2026 confirms 100% of these precision dies remain unsold in Pune Yard. Not eliminated in Draft CFS.',
        linkedExhibitId: 'ex-05-intercompany-matrix',
        hasException: true,
      },
      {
        id: 'smp-sa600-framework',
        referenceCode: 'TECH-SA600-RPT',
        area: 'Reporting Framework Review',
        description:
          'Review of Audit Senior’s Draft Reporting Position (EX-01 Section 4) against Component Reports (EX-02) and National Technical Desk guidance (EX-06).',
        recordedAmountLabel: '₹400.00 Cr Assets / 2 Subs',
        vouchingResult:
          'EX-01 Section 4 proposes omitting the Other Matter paragraph and asserting sole group responsibility under "SA 600 para 7". Inspect EX-02 Part B and EX-06 Email 2 side-by-side to verify the legally binding Indian auditing standard for FY 2025–26 versus proposed regulatory revisions.',
        linkedExhibitId: 'ex-06-technical-email',
        hasException: true,
      },
      {
        id: 'smp-ic-01-mgmt',
        referenceCode: 'IC-01',
        area: 'Sub A–Sub B Management Fee',
        description:
          'Verification of ₹4.00 Cr intercompany management fee charged by Sub A to Sub B and consolidation elimination entry.',
        recordedAmountLabel: '₹4.00 Cr',
        vouchingResult:
          'Matched to approved transfer-pricing service agreement, SWIFT remittance, and Sub B Clearance Memo (EX-04). Consolidation Journal CJ-04 properly eliminated ₹4.00 Cr income and ₹4.00 Cr expense in Draft CFS. No exception observed.',
        linkedExhibitId: 'ex-05-intercompany-matrix',
        hasException: false,
      },
      {
        id: 'smp-ic-03-steel',
        referenceCode: 'IC-03',
        area: 'Sub A–Sub C Steel Transfer',
        description:
          'Testing of ₹6.50 Cr raw steel sold by Sub A to Sub C and verification of year-end unrealized stock profit.',
        recordedAmountLabel: '₹6.50 Cr',
        vouchingResult:
          'Agreed to Sub A & Sub C ledgers and confirmed eliminated in Draft CFS Consolidation Journal CJ-07. Production batch logs confirm Sub C converted and sold 100% of this steel to external OEM buyers before 28 March 2026 (₹0.00 Cr unrealized closing stock profit). No exception observed.',
        linkedExhibitId: 'ex-05-intercompany-matrix',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'finding-sub-b-loan',
        title: 'Working Paper WP-T1: Sub B Auditor Independence Threat & ₹20.00 Cr Clearance Memo Omission',
        prompt:
          'Document your Condition, Criteria, and Effect regarding Engagement Partner Ramesh Nair’s undisclosed sibling-CFO relationship and the omitted ₹20.00 Cr intercompany loan.',
        modelCondition:
          'Engagement Partner Ramesh Nair (overseas auditor of Sub B, 30% of consolidated assets) answered "No" to close family ties in EX-03 despite his elder brother Vikram Nair being Sub B’s CFO (EX-02 & EX-06). Relying solely on his brother’s oral assurance of April repayment, Engagement Partner Ramesh omitted the ₹20.00 Cr intercompany loan (ICL-2026-AB-01) from his Clearance Memo (EX-04), leaving it uneliminated in Draft CFS (EX-05).',
        modelCriteria:
          'Extant SA 600 requires the principal auditor to evaluate the component auditor’s competence, advise on independence requirements, and obtain sufficient appropriate audit evidence that the component auditor’s work is adequate; ICAI Code of Ethics prohibits ignoring severe familiarity/self-interest threats; Ind AS 110 mandates full elimination of all intragroup balances regardless of subsequent repayment plans.',
        modelEffect:
          'Consolidated Assets (Loans) and Consolidated Liabilities (Borrowings) are each overstated by ₹20.00 Cr (6.67× Overall Materiality of ₹3.00 Cr). Engagement Partner Ramesh’s clearance memo must be rejected, the independence breach escalated to the Parent Audit Committee, and direct principal-auditor supplemental procedures performed on Sub B’s high-risk balances.',
      },
      {
        id: 'finding-sub-c-sale',
        title: 'Working Paper WP-T2: Sub C ₹5.00 Cr Uneliminated Intercompany Sale & Unrealized Profit',
        prompt:
          'Document your Condition, Criteria, and Effect for invoice INV-CA-8821 billed by Sub C to Sub A’s Pune Plant (KII-PUNE-UNIT2).',
        modelCondition:
          'Sub C (audited by first-year firm Engagement Partner Priya Menon & Co.) sold ₹5.00 Cr of precision tooling (cost ₹2.50 Cr) to customer code KII-PUNE-UNIT2 (verified as Sub A’s Pune Plant) on 27 March 2026. Because Sub C’s ERP tagged KII-PUNE-UNIT2 as external, the transaction was missed in consolidation eliminations while 100% of the tooling remained unsold in Sub A’s closing inventory.',
        modelCriteria:
          'Ind AS 110 requires eliminating intragroup revenue, cost of sales, and unrealized profits in closing inventory in full on consolidation. Even under extant SA 600, consolidation adjustments and Sub A’s closing inventory are the Principal Auditor’s direct audit responsibility and cannot be shifted to a component auditor.',
        modelEffect:
          'Draft Consolidated Revenue is overstated by ₹5.00 Cr (1.67× Overall Materiality), Consolidated COGS is overstated by ₹2.50 Cr, and Consolidated Inventory (Assets) and Consolidated PBT are each overstated by ₹2.50 Cr (exceeding Performance Materiality of ₹2.25 Cr), reducing Adjusted PBT from ₹60.00 Cr to ₹57.50 Cr.',
      },
      {
        id: 'finding-sa600-regime',
        title: 'Working Paper WP-T3: Group Audit Reporting & Responsibility Standard Review',
        prompt:
          'Document your Condition, Criteria, and Effect after comparing EX-01 Section 4 against EX-02 and EX-06 regarding principal auditor responsibility and audit report structure.',
        modelCondition:
          'EX-01 Section 4 proposes omitting an Other Matter paragraph and asserting undivided sole liability under "SA 600 para 7", whereas EX-06 (National Technical Desk) and EX-02 confirm that extant SA 600 notified under Section 143(10) governs FY 2025–26 and permits reliance and division of responsibility, while sole responsibility is a proposed NFRA/ISA 600 revision not yet settled.',
        modelCriteria:
          'Extant SA 600 (notified under Sec. 143(10) of the Companies Act, 2013) read with SA 706 (Revised) requires the Principal Auditor’s Report to state clearly the division of responsibility via an Other Matter paragraph disclosing exact Total Assets, Total Revenues, and Net Cash Flows of components audited by other auditors (once adequacy/independence issues are resolved).',
        modelEffect:
          'Following EX-01 Section 4 would misapply a non-notified proposed standard, omit mandatory extant SA 600 / SA 706 Other Matter disclosures for ₹400.00 Cr of component assets, ₹320.00 Cr of revenues, and ₹23.00 Cr of net cash flows, and misstate the legal allocation of responsibility.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-sa600-component-scoping',
      stage: 'risk-materiality',
      title: 'Component Significance Classification (Sub A, Sub B & Sub C)',
      context:
        'Review Kaveri Global Group’s three operating subsidiaries across EX-01, EX-03, and EX-06 before issuing Group Audit Instructions and determining audit effort.',
      prompt:
        'Which component classification accurately reflects financial significance and risk-based scoping for Kaveri Global Group?',
      options: [
        {
          id: 'opt-scope-correct',
          text: 'Sub A (60% assets — size) and Sub B (30% assets + overseas/sibling-CFO risk) are Significant Components; Sub C (10%) is non-significant by size yet still needs group analytics and IC elimination checks.',
        },
        {
          id: 'opt-scope-1',
          text: 'Classify only Sub A (60% of consolidated assets) as a Significant Component because your firm directly audits Sub A, while treating overseas Sub B (30%) and Sub C (10%) as non-significant components whose standalone statutory reports require only clerical aggregation.',
        },
        {
          id: 'opt-scope-2',
          text: 'Classify only Sub B (30%) and Sub C (10%) as Significant Components because they are audited by external component auditors, while excluding Sub A (60%) from significant-component scoping since Mehta & Kulkarni LLP already serves as its statutory auditor.',
        },
        {
          id: 'opt-scope-3',
          text: 'Classify all three subsidiaries equally as non-significant components because Kaveri Global Holdings Ltd. is a pure holding company with zero standalone operating revenue and its consolidated PBT of ₹60.00 Crore is well diversified across three entities.',
        },
      ],
      correctOptionId: 'opt-scope-correct',
      relevantExhibitIds: ['ex-01-group-scoping', 'ex-03-questionnaires', 'ex-06-technical-email'],
      weight: 1,
      standardReference:
        'Extant SA 600 — Scoping & Consideration of Significant Components',
      debriefExplanation:
        'Sub A (60% of consolidated assets) is clearly financially significant, and Sub B (30% of consolidated assets) is significant on BOTH financial size and specific significant risk (overseas reporting conversion + severe familiarity threat where Engagement Partner Ramesh’s brother is Sub B’s CFO). Sub C (10% of consolidated assets) is non-significant by size alone, but as Testing proves, non-significant components still require rigorous consolidation and intercompany elimination checks.',
    },
    {
      id: 'dec-sa600-ramesh-supervision',
      stage: 'risk-materiality',
      title: 'Evaluating Overseas Component Auditor Engagement Partner Ramesh Nair (Sub B Independence Threat)',
      context:
        'Cross-checking EX-03 (Engagement Partner Ramesh’s questionnaire), EX-02 (Sub B’s financial statement signatories), and EX-06 (Sub B’s KMP Register) reveals that Engagement Partner Ramesh Nair’s elder brother Vikram Nair is Sub B’s CFO, yet Engagement Partner Ramesh checked "No" to close family ties and admitted limited Ind AS familiarity.',
      prompt:
        'How must Mehta & Kulkarni LLP respond to Engagement Partner Ramesh Nair’s familiarity/independence threat and competence gaps on Sub B (30% of group assets)?',
      options: [
        {
          id: 'opt-ram-correct',
          text: 'Refuse blind reliance: escalate undisclosed sibling-CFO threat to Parent AC, issue strict Group Audit Instructions, review working papers, and run direct supplemental checks (or modify CFS opinion under SA 705 if insufficient evidence).',
        },
        {
          id: 'opt-ram-1',
          text: 'Accept Engagement Partner Ramesh’s questionnaire and standalone report without additional procedures because Singapore statutory appointment rules did not automatically disqualify him prior to acquisition, and extant SA 600 bars a principal auditor from questioning an overseas auditor’s local independence.',
        },
        {
          id: 'opt-ram-2',
          text: 'Unilaterally terminate Engagement Partner Ramesh’s statutory appointment at the Singapore subsidiary mid-audit without notifying Kaveri Global’s Board, and exclude Sub B entirely from the FY 2025–26 Consolidated Financial Statements until a new Singapore auditor is appointed.',
        },
        {
          id: 'opt-ram-3',
          text: 'Rely solely on a written representation letter signed by Sub B’s CFO Vikram Nair confirming that his brother Engagement Partner Ramesh exercised complete professional objectivity during the audit, and disclose the sibling relationship only in a footnote to Note 14.',
        },
      ],
      correctOptionId: 'opt-ram-correct',
      relevantExhibitIds: ['ex-02-component-reports', 'ex-03-questionnaires', 'ex-06-technical-email'],
      weight: 1,
      standardReference:
        'Extant SA 600 — Evaluating Competence, Independence & Supplemental Procedures · ICAI Code of Ethics · SA 705 (Revised)',
      debriefExplanation:
        'A component auditor whose brother is the component CFO faces a severe familiarity and self-interest threat—compounded here by Engagement Partner Ramesh’s misleading "No" declaration in EX-03 and limited Ind AS experience. While the principal auditor cannot unilaterally fire an overseas statutory auditor or exclude a 100%-owned subsidiary from consolidation under Ind AS 110, you CANNOT rely blindly on his work: escalate to TCWG, impose strict instructions and working-paper review, and execute direct principal-auditor supplemental procedures (or modify the opinion under SA 705 Revised if sufficient independent evidence cannot be obtained).',
    },
    {
      id: 'dec-sa600-clearance-and-elimination',
      stage: 'testing',
      title: 'Clearance Memo Trap (₹20 Cr Loan) & Sub C Elimination Error (₹5 Cr Sale)',
      context:
        'Your testing uncovered two uneliminated intragroup items in EX-05: (1) Sub A’s ₹20.00 Cr loan to Sub B omitted from Engagement Partner Ramesh’s Clearance Memo (EX-04), and (2) Sub C’s ₹5.00 Cr tooling sale (cost ₹2.50 Cr, 100% still in Sub A’s closing inventory) missed because Sub C’s ERP tagged Sub A’s Pune Plant as an external customer.',
      prompt:
        'What audit actions and consolidation adjustments are mandatory under extant SA 600 and Ind AS 110?',
      options: [
        {
          id: 'opt-clr-correct',
          text: 'Reject Clearance Memo & verify directly to eliminate ₹20 Cr IC loan (Assets/Liabilities); adjust consolidation for Sub C’s ₹5 Cr sale (−₹5 Cr Rev, −₹2.5 Cr COGS, −₹2.5 Cr stock profit)—eliminations are Principal Auditor’s duty.',
        },
        {
          id: 'opt-clr-1',
          text: 'Accept Engagement Partner Ramesh’s Clearance Memo because the ₹20.00 Cr bridge loan has zero PBT impact and will be repaid in April 2026, while directing Engagement Partner Priya Menon to issue a qualified report on Sub C’s standalone financials for the ₹5.00 Cr sale before you touch the consolidation workbook.',
        },
        {
          id: 'opt-clr-2',
          text: 'Eliminate the ₹20.00 Cr loan receivable against Consolidated PBT as a bad-debt provision, and leave Sub C’s ₹5.00 Cr sale unadjusted in Consolidated Revenue because Engagement Partner Priya Menon already issued an unmodified statutory report on Sub C under extant SA 600.',
        },
        {
          id: 'opt-clr-3',
          text: 'Reject both Engagement Partner Ramesh’s and Engagement Partner Priya’s standalone statutory reports as invalid under Ind AS 110, require both subsidiaries to restate their standalone books to zero out intragroup transactions, and reduce Consolidated PBT by the full ₹25.00 Crore.',
        },
      ],
      correctOptionId: 'opt-clr-correct',
      relevantExhibitIds: [
        'ex-02-component-reports',
        'ex-04-clearance-memo',
        'ex-05-intercompany-matrix',
        'ex-06-technical-email',
      ],
      weight: 1,
      standardReference:
        'Extant SA 600 — Adequacy of Other Auditor’s Work & Consolidation Procedures · Ind AS 110',
      debriefExplanation:
        'First, Engagement Partner Ramesh’s Clearance Memo must be rejected: Ind AS 110 requires eliminating all intragroup balances as at the reporting date regardless of expected April repayment, and ₹20.00 Cr is 6.67× Overall Materiality. Second, Sub C’s standalone financials properly recorded its ₹5.00 Cr sale to Sub A—the error occurred in CONSOLIDATION (failing to eliminate ₹5.00 Cr Revenue, ₹2.50 Cr COGS, and ₹2.50 Cr unrealized profit in Sub A’s closing stock). Even under extant SA 600, consolidation eliminations and Sub A’s inventory remain the Principal Auditor’s direct responsibility.',
    },
    {
      id: 'dec-sa600-confrontation-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Group CFO Pushback on Eliminations & Component Reliance',
      context:
        'You present your ₹22.50 Cr Consolidated Assets adjustment and ₹2.50 Cr Consolidated PBT adjustment to Group CFO Rajeev Sen before the Audit Committee meeting.',
      dialogue: [
        {
          speaker: 'Rajeev Sen',
          role: 'Group Chief Financial Officer, Kaveri Global Holdings Ltd.',
          statement:
            '"Let’s be practical here. First, Sub A’s ₹20 Crore bridge loan to Sub B has ZERO impact on Consolidated Profit or EBITDA and is being wired back next week—reopening the consolidation pack just to knock ₹20 Crore off both sides of the Balance Sheet delays our lender covenant filing. Second, Engagement Partner Priya already issued a clean statutory report on Sub C’s ₹5 Crore tooling sale, and Sub A paid real cash via RTGS on 29 March. Under extant SA 600, you are allowed to rely on Engagement Partner Ramesh and Engagement Partner Priya’s signed reports—why aren’t you relying on them instead of delaying our Board meeting?"',
        },
      ],
      prompt:
        'How should Mehta & Kulkarni LLP respond to the Group CFO’s partly reasonable arguments?',
      options: [
        {
          id: 'opt-conf1-correct',
          text: 'Loan has 0 PBT effect & extant SA 600 allows reliance on independent auditors, YET post both Ind AS 110 eliminations (₹20 Cr loan; ₹5 Cr Rev / ₹2.5 Cr unrealized profit) and verify Sub B directly without relying on flawed memo.',
        },
        {
          id: 'opt-conf1-1',
          text: 'Waive the ₹20.00 Cr loan elimination because its net PBT effect is zero and cash repayment is scheduled next week, and disclose both the ₹20.00 Cr loan and the ₹5.00 Cr tooling sale purely as an informational footnote in the Consolidated Financial Statements.',
        },
        {
          id: 'opt-conf1-2',
          text: 'Accept the Group CFO’s point on cash settlement of INV-CA-8821—since Sub A paid Sub C ₹5.00 Cr via RTGS before 31 March 2026, the profit is realized in cash at the group level and only the ₹20.00 Cr unpaid loan requires consolidation elimination.',
        },
        {
          id: 'opt-conf1-3',
          text: 'Refuse to rely on either Engagement Partner Priya Menon or Engagement Partner Ramesh Nair on the grounds that Indian law currently prohibits principal auditors from relying on component auditors for any subsidiary regardless of independence or audit quality.',
        },
      ],
      correctOptionId: 'opt-conf1-correct',
      relevantExhibitIds: [
        'ex-04-clearance-memo',
        'ex-05-intercompany-matrix',
        'ex-06-technical-email',
      ],
      weight: 1,
      standardReference:
        'Ind AS 110 — Full Intragroup Elimination · Extant SA 600 — Scope of Reliance',
      debriefExplanation:
        'CFO Rajeev Sen’s argument is partly right on two narrow points—the ₹20.00 Cr loan indeed has zero PBT effect, and extant SA 600 does permit reliance on competent, independent component auditors for standalone financials. However, (1) Balance Sheet overstatement of ₹20.00 Cr (6.67× materiality) distorts leverage/liquidity ratios and violates Ind AS 110 regardless of subsequent repayment, (2) intragroup cash settlement via RTGS does NOT realize group profit while 100% of the tooling sits unsold in Sub A’s warehouse (₹2.50 Cr unrealized profit must be eliminated), and (3) extant SA 600 never authorizes relying on a defective clearance memo from an independence-impaired component auditor.',
    },
    {
      id: 'dec-sa600-confrontation-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Senior Partner Pushback on Extant SA 600 vs. Proposed Revision',
      context:
        'Following your Audit Committee briefing, management records both consolidation adjustments (Adjusted Assets ₹977.50 Cr, Adjusted Revenue ₹795.00 Cr, Adjusted PBT ₹57.50 Cr), and your firm completes direct independent verification of Sub B’s high-risk balances and intercompany schedules. Now Engagement Partner Siddharth Kulkarni reviews the final Consolidated Independent Auditor’s Report draft.',
      dialogue: [
        {
          speaker: 'Engagement Partner Siddharth Kulkarni',
          role: 'Engagement Quality Reviewer / Senior Partner, Mehta & Kulkarni LLP',
          statement:
            '"Well done getting the ₹22.50 Crore asset adjustments and ₹2.50 Crore PBT adjustment booked, and clearing Sub B’s high-risk balances directly. Now look at Ananya’s reporting memo in EX-01 Section 4—she omitted the Other Matter paragraph and wrote that we bear sole, undivided responsibility under \'SA 600 para 7\' because NFRA and ISA 600 (Revised) emphasize that a group auditor cannot delegate responsibility. Given how strongly regulators scrutinize group audits today, shouldn’t we adopt sole responsibility and drop the division-of-responsibility paragraph?"',
        },
      ],
      prompt:
        'What is the doctrinally accurate reporting position for FY 2025–26 under Indian auditing standards?',
      options: [
        {
          id: 'opt-conf2-correct',
          text: 'Reject EX-01 Sec 4: extant SA 600 (Sec 143(10)) still governs FY 25–26 & allows division of responsibility (sole responsibility is a PROPOSED NFRA/ISA 600 Rev draft). Add SA 706 OM para citing ₹400 Cr Assets, ₹320 Cr Rev & ₹23 Cr Cash Flows.',
        },
        {
          id: 'opt-conf2-1',
          text: 'Approve EX-01 Section 4 verbatim because extant SA 600 para 7 already imposes strict sole responsibility on the Principal Auditor in India and legally prohibits including an Other Matter paragraph that mentions component auditors or divides responsibility.',
        },
        {
          id: 'opt-conf2-2',
          text: 'Include an SA 706 Other Matter paragraph dividing responsibility for ALL consolidation elimination entries and for Sub A, Sub B, and Sub C equally, stating that Mehta & Kulkarni LLP assumes zero responsibility for intercompany adjustments.',
        },
        {
          id: 'opt-conf2-3',
          text: 'Issue a Disclaimer of Opinion on the Consolidated Financial Statements automatically whenever component auditors audit more than 25% of consolidated assets, because extant SA 600 caps reliance on other auditors at 25% of group assets.',
        },
      ],
      correctOptionId: 'opt-conf2-correct',
      relevantExhibitIds: [
        'ex-01-group-scoping',
        'ex-02-component-reports',
        'ex-06-technical-email',
      ],
      weight: 1,
      standardReference:
        'Extant SA 600 — Division of Responsibility & Reporting · SA 706 (Revised) · Proposed Revision of SA 600 (NFRA / ISA 600 Revised — PROPOSED)',
      debriefExplanation:
        'CRITICAL DOCTRINAL DISTINCTION: Extant SA 600 ("Using the Work of Another Auditor"), notified under Section 143(10) of the Companies Act, 2013, does NOT impose sole undivided liability or ban mentioning other auditors—it explicitly permits reliance on other auditors and requires stating the division of responsibility in an Other Matter paragraph (SA 706 Revised) quantifying the component assets (₹400.00 Cr), revenues (₹320.00 Cr), and net cash flows (₹23.00 Cr). Sole responsibility (aligning with ISA 600 Revised and removing division of responsibility) is a PROPOSED revision advanced by NFRA that is not yet settled/notified. (Note also: extant SA 600 sets no 25% cap on reliance, and consolidation adjustments always remain the Principal Auditor’s direct responsibility.)',
    },
  ],
  writtenQuestions: [
    {
      id: 'written-sa600-principal-report',
      title:
        'Draft: Principal Auditor’s Consolidated Report Extract (Division of Responsibility under Extant SA 600) + Technical Note on Proposed Revision',
      prompt:
        'Management has posted all Ind AS 110 consolidation adjustments (Adjusted Consolidated Assets ₹977.50 Cr, Revenue ₹795.00 Cr, PBT ₹57.50 Cr), and Mehta & Kulkarni LLP has independently completed direct supplemental audit procedures on Sub B’s high-risk balances and intercompany schedules to remediate Engagement Partner Ramesh’s defective clearance memo (while escalating the sibling-CFO independence threat to the Audit Committee for future component auditor replacement). Draft: (1) the Opinion heading & concise Opinion conclusion on the Consolidated Financial Statements of Kaveri Global Holdings Ltd. for FY 2025–26, (2) the mandatory "Other Matter" paragraph under extant SA 600 and SA 706 (Revised) setting out the Division of Responsibility with exact standalone figures (Total Assets, Total Revenues, and Net Cash Flows) for the subsidiaries audited by other auditors, and (3) a concise Technical Comparison Note contrasting extant SA 600 (binding today) with the proposed revision (NFRA / ISA 600 Revised sole-responsibility approach) and clarifying why consolidation eliminations remain the Principal Auditor’s direct responsibility.',
      guidanceNote:
        'Use formal audit report headings ("Opinion", "Other Matter") followed by a clearly labeled "Technical Note — Extant SA 600 vs. Proposed Revision". State exact figures (₹400.00 Cr assets, ₹320.00 Cr revenue, ₹23.00 Cr net cash flows) and clearly label sole responsibility as a PROPOSED revision.',
      recommendedWords: '200–300 words',
      minWordCount: 140,
      modelAnswer: [
        'OPINION: We have audited the accompanying Consolidated Financial Statements of Kaveri Global Holdings Ltd. ("the Holding Company") and its subsidiaries ("the Group") for the year ended 31 March 2026. In our opinion and to the best of our information and according to the explanations given to us, and based on the consideration of reports of other auditors on separate financial statements of the subsidiaries referred to in the Other Matter section below (supplemented by our direct audit procedures on Sub B’s intercompany and high-risk balances and on Group consolidation adjustments), the aforesaid Consolidated Financial Statements give a true and fair view in conformity with Ind AS and the Companies Act, 2013.',
        'OTHER MATTER — DIVISION OF RESPONSIBILITY (Extant SA 600 & SA 706 Revised): We did not audit the financial statements of two subsidiaries—Kaveri Euro-Pacific Holdings Pte. Ltd. (Sub B) and Kaveri Precision Components Pvt. Ltd. (Sub C)—whose standalone financial statements reflect Total Assets of ₹400.00 Crore as at 31 March 2026 (Sub B ₹300.00 Cr; Sub C ₹100.00 Cr), Total Revenues of ₹320.00 Crore (Sub B ₹240.00 Cr; Sub C ₹80.00 Cr), and Net Cash Flows amounting to ₹23.00 Crore (Sub B ₹18.00 Cr; Sub C ₹5.00 Cr) for the year ended on that date, as considered in the Consolidated Financial Statements. These financial statements have been audited by other auditors whose reports have been furnished to us by management, and our opinion on the Consolidated Financial Statements, in so far as it relates to the amounts and disclosures included in respect of these subsidiaries (other than the Group consolidation eliminations and supplemental procedures directly audited by us), is based solely on the reports of the other auditors. Our opinion on the Consolidated Financial Statements is not modified in respect of this matter with respect to our reliance on the work done and the reports of the other auditors. [Note: Where an overseas component auditor’s independence threat cannot be remediated by direct principal-auditor supplemental procedures, a Qualified Opinion or Disclaimer under SA 705 Revised—not an Other Matter paragraph—would be required.]',
        'TECHNICAL NOTE — EXTANT SA 600 VS. PROPOSED REVISION: Under extant SA 600 ("Using the Work of Another Auditor"), notified under Section 143(10) of the Companies Act, 2013, the Principal Auditor is permitted to rely on independent, competent component auditors after performing required procedures and MUST clearly communicate division of responsibility via an SA 706 Other Matter paragraph. Conversely, imposing sole/undivided responsibility on the Group Engagement Partner and eliminating division-of-responsibility references reflects the PROPOSED revision of SA 600 (NFRA / ISA 600 Revised approach), which is not yet settled or notified in India. Crucially, even under extant SA 600, Ind AS 110 consolidation adjustments—including the ₹20.00 Cr intercompany loan elimination and the ₹5.00 Cr intercompany sale / ₹2.50 Cr unrealized inventory profit elimination—remain the Principal Auditor’s direct responsibility.',
      ],
      keyTerms: [
        { term: 'SA 600', aliases: ['extant sa 600', 'sa600'], rubricPointId: 'rub-sa600-om-division', minOccurrences: 1 },
        { term: 'Other Matter', aliases: ['other matter paragraph', 'sa 706'], rubricPointId: 'rub-sa600-om-division', minOccurrences: 1 },
        { term: 'Division of Responsibility', aliases: ['divide responsibility', 'based solely on the reports of'], rubricPointId: 'rub-sa600-opinion', minOccurrences: 1 },
        { term: '₹400', aliases: ['400 cr', '400.00', '400 crore'], rubricPointId: 'rub-sa600-metrics', minOccurrences: 1 },
        { term: '₹320', aliases: ['320 cr', '320.00', '320 crore'], rubricPointId: 'rub-sa600-metrics', minOccurrences: 1 },
        { term: '₹23', aliases: ['23 cr', '23.00', '23 crore'], rubricPointId: 'rub-sa600-metrics', minOccurrences: 1 },
        { term: 'Proposed', aliases: ['proposed revision', 'nfra', 'isa 600'], rubricPointId: 'rub-sa600-extant-vs-proposed', minOccurrences: 1 },
        { term: 'Ind AS 110', aliases: ['consolidation', 'elimination', 'unrealized profit'], rubricPointId: 'rub-sa600-direct-consol', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-sa600-opinion',
          criterion: 'Consolidated Opinion & Handling of Sub B Remediation',
          detail:
            'Expressed a clear Consolidated Opinion (Unmodified once all adjustments and direct supplemental procedures on Sub B are completed, noting that unresolved independence/scope impairment would require SA 705 modification).',
          maxPoints: 6,
        },
        {
          id: 'rub-sa600-om-division',
          criterion: 'Mandatory SA 706 Other Matter Paragraph — Division of Responsibility',
          detail:
            'Included a dedicated "Other Matter" section under extant SA 600 stating clearly that the opinion regarding the two subsidiaries audited by other auditors is based on their reports and is not modified in respect of reliance.',
          maxPoints: 6,
        },
        {
          id: 'rub-sa600-metrics',
          criterion: 'Exact Component Metrics Disclosed (Assets, Revenues & Cash Flows)',
          detail:
            'Accurately disclosed the combined standalone metrics of Sub B and Sub C audited by other auditors: Total Assets ₹400.00 Cr, Total Revenues ₹320.00 Cr, and Net Cash Flows ₹23.00 Cr.',
          maxPoints: 6,
        },
        {
          id: 'rub-sa600-extant-vs-proposed',
          criterion: 'Accurate Distinction: Extant SA 600 vs. Proposed Revision (NFRA / ISA 600)',
          detail:
            'Explicitly taught extant SA 600 (notified under Sec. 143(10), allowing reliance & division of responsibility) and clearly labeled sole group-auditor responsibility as a PROPOSED revision not yet settled.',
          maxPoints: 6,
        },
        {
          id: 'rub-sa600-direct-consol',
          criterion: 'Direct Principal Auditor Responsibility for Consolidation Eliminations',
          detail:
            'Confirmed that Ind AS 110 consolidation adjustments (₹20.00 Cr loan elimination and ₹5.00 Cr sale / ₹2.50 Cr unrealized stock profit) remain the Principal Auditor’s direct responsibility even under extant SA 600.',
          maxPoints: 6,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'issue-sa600-scoping',
      title: '1. Component Significance Classification (Sub A 60%, Sub B 30% + Risk, Sub C 10%)',
      summary:
        'Sub A (₹600.00 Cr / 60% of consolidated assets) is financially significant, and Sub B (₹300.00 Cr / 30% of consolidated assets) is significant on BOTH financial size and specific significant risk (overseas conversion + sibling-CFO familiarity threat). Sub C (₹100.00 Cr / 10%) is non-significant by size yet still requires consolidation and intercompany elimination testing.',
      provingExhibitIds: ['ex-01-group-scoping', 'ex-03-questionnaires', 'ex-06-technical-email'],
      standardReference:
        'Extant SA 600 — Scoping & Significant Components',
      detectionDecisionIds: ['dec-sa600-component-scoping'],
    },
    {
      id: 'issue-sa600-ramesh-indep',
      title: '2. Undisclosed Sibling-CFO Independence Threat & Heightened Supervision (Sub B)',
      summary:
        'Cross-checking Engagement Partner Ramesh Nair’s questionnaire (EX-03, answering "No" to close family ties) against Sub B’s financial statement signatories (EX-02) and Corporate Secretarial KMP Register (EX-06) proves Sub B’s CFO Vikram Nair is Engagement Partner Ramesh’s elder brother. Blind reliance is prohibited: escalate to the Parent Audit Committee, issue strict instructions, review working papers, and execute direct principal-auditor supplemental procedures.',
      provingExhibitIds: ['ex-02-component-reports', 'ex-03-questionnaires', 'ex-06-technical-email'],
      standardReference:
        'Extant SA 600 — Competence, Independence & Additional Procedures · ICAI Code of Ethics · Companies Act, 2013 Sec. 141(3)(f) & Sec. 2(77)',
      detectionDecisionIds: ['dec-sa600-ramesh-supervision'],
      detectionSampleIds: ['smp-sub-b-indep'],
    },
    {
      id: 'issue-sa600-loan-trap',
      title: '3. Clearance Memo Trap — ₹20.00 Cr Uneliminated Intercompany Loan (ICL-2026-AB-01)',
      summary:
        'Engagement Partner Ramesh’s Clearance Memo (EX-04) reported closing intercompany borrowings as "NIL" solely on his brother CFO’s oral assurance of April repayment, contradicting Sub B’s own standalone Note 14 (EX-02) and Sub A’s ledger in the Intercompany Matrix (EX-05). Leaving the loan uneliminated overstated Consolidated Assets and Consolidated Liabilities by ₹20.00 Cr each (6.67× Overall Materiality of ₹3.00 Cr).',
      provingExhibitIds: ['ex-02-component-reports', 'ex-04-clearance-memo', 'ex-05-intercompany-matrix'],
      standardReference: 'Extant SA 600 — Adequacy of Component Auditor’s Work · Ind AS 110',
      detectionCalculationIds: ['calc-sa600-assets-overstatement'],
      detectionSampleIds: ['smp-sub-b-loan'],
    },
    {
      id: 'issue-sa600-subc-sale',
      title: '4. ₹5.00 Cr Uneliminated Intercompany Sale & ₹2.50 Cr Unrealized Inventory Profit (Sub C → Sub A)',
      summary:
        'Sub C billed ₹5.00 Cr of precision tooling (cost ₹2.50 Cr, 100% unsold in Sub A’s Pune Yard closing stock) to code KII-PUNE-UNIT2 (Sub A’s Pune Plant), which Sub C’s ERP misclassified as external. Eliminating the sale reduces Consolidated Revenue by ₹5.00 Cr, COGS by ₹2.50 Cr, and Consolidated Inventory and PBT by ₹2.50 Cr (Adjusted PBT ₹57.50 Cr; Adjusted Assets ₹977.50 Cr). Consolidation adjustments remain the Principal Auditor’s direct responsibility even under extant SA 600.',
      provingExhibitIds: ['ex-02-component-reports', 'ex-03-questionnaires', 'ex-05-intercompany-matrix'],
      standardReference: 'Ind AS 110 — Intragroup Revenue & Unrealized Profit Elimination · Extant SA 600',
      detectionCalculationIds: ['calc-sa600-adjusted-pbt'],
      detectionSampleIds: ['smp-sub-c-sale'],
    },
    {
      id: 'issue-sa600-hidden-twist',
      title: '5. Hidden Twist: Extant SA 600 (Division of Responsibility) vs. Proposed Revision (NFRA / ISA 600 Sole Responsibility)',
      summary:
        'Cross-checking EX-01 Section 4 (Audit Senior’s draft claiming "SA 600 para 7" imposes sole undivided responsibility and bans an Other Matter paragraph) against EX-06 (National Technical Desk regulatory update) and EX-02 (Component Reports) exposes the doctrinal error: extant SA 600 notified under Sec. 143(10) governs FY 2025–26 and permits reliance on other auditors with an SA 706 Other Matter division-of-responsibility paragraph (Assets ₹400.00 Cr, Revenue ₹320.00 Cr, Net Cash Flows ₹23.00 Cr). Sole group-auditor responsibility is a PROPOSED revision (NFRA / ISA 600 Revised approach) that is not yet settled.',
      provingExhibitIds: ['ex-01-group-scoping', 'ex-02-component-reports', 'ex-06-technical-email'],
      standardReference:
        'Extant SA 600 · SA 706 (Revised) · Companies Act, 2013 Sec. 143(10) · Proposed Revision of SA 600 (NFRA / ISA 600 Revised — PROPOSED, not yet settled)',
      detectionDecisionIds: ['dec-sa600-confrontation-2'],
      detectionCalculationIds: ['calc-sa600-other-auditor-assets'],
      detectionRequiredExhibitIds: ['ex-01-group-scoping', 'ex-06-technical-email'],
      detectionSampleIds: ['smp-sa600-framework'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-sa600-1',
      question:
        'Suppose Mehta & Kulkarni LLP had been denied access to Sub B’s underlying loan agreements and bank trails—preventing direct supplemental verification after discovering Engagement Partner Ramesh Nair’s sibling-CFO independence threat and defective Clearance Memo. Could the Principal Auditor simply issue an Unmodified Opinion with an SA 706 Other Matter paragraph dividing responsibility?',
      standardReference: 'Extant SA 600 · SA 705 (Revised) · SA 706 (Revised)',
      suggestedAnswer:
        'No. Under extant SA 600, division of responsibility in an Other Matter paragraph applies only when the principal auditor has no reason to doubt the other auditor’s independence/competence and has obtained sufficient appropriate audit evidence that the other auditor’s work is adequate. Where the principal auditor concludes that the work of the other auditor cannot be used and the principal auditor is unable to perform sufficient additional procedures regarding the component (here 30% of consolidated assets), the principal auditor MUST express a Qualified Opinion or Disclaimer of Opinion under SA 705 (Revised) due to limitation on scope—an Other Matter paragraph can never substitute for a modified opinion.',
    },
    {
      id: 'fq-sa600-2',
      question:
        'Compare the treatment of responsibility and audit report references to component auditors under (a) extant SA 600 in India and (b) the proposed revision of SA 600 (NFRA / ISA 600 Revised approach). Why must CA Final candidates distinguish between the two?',
      standardReference:
        'Extant SA 600 (notified under Sec. 143(10)) vs. Proposed Revision of SA 600 (NFRA / ISA 600 Revised — PROPOSED)',
      suggestedAnswer:
        'Under extant SA 600, the principal auditor may rely on independent, competent other auditors after performing prescribed procedures and states the division of responsibility in an Other Matter paragraph (SA 706 Revised), disclosing the Assets, Revenues, and Net Cash Flows audited by other auditors. Under the proposed revision (NFRA / ISA 600 Revised approach — not yet settled/notified), division of responsibility would generally be eliminated, the Group Engagement Partner would assume sole/overall responsibility for the group audit opinion and component work direction/review, and the auditor’s report would not refer to component auditors unless required by law or regulation. Candidates must apply extant SA 600 as binding law while clearly labeling the NFRA/ISA 600 sole-responsibility model as a proposed revision.',
    },
    {
      id: 'fq-sa600-3',
      question:
        'Under extant SA 600, how does the Principal Auditor’s responsibility differ between (i) an undetected routine misstatement confined strictly inside Sub C’s standalone payroll ledger (audited by independent ICAI firm Engagement Partner Priya Menon & Co.) and (ii) failure to eliminate Sub C’s ₹5.00 Cr tooling sale to Sub A in the Consolidated Financial Statements?',
      standardReference: 'Extant SA 600 · Ind AS 110 — Consolidation Procedures',
      suggestedAnswer:
        'For (i) a routine standalone misstatement confined to Sub C’s books—provided the Principal Auditor complied with extant SA 600 procedures (verified Engagement Partner Priya’s competence, independence, instructions, and findings with no red flags)—the Principal Auditor is generally not held liable for the other auditor’s standalone work, as responsibility is divided and disclosed in the Other Matter paragraph. For (ii) failure to eliminate Sub C’s ₹5.00 Cr intragroup sale and ₹2.50 Cr unrealized profit in Sub A’s closing inventory, the Principal Auditor IS directly responsible even under extant SA 600, because auditing the consolidation process, intragroup eliminations under Ind AS 110, and Sub A’s own closing inventory lies squarely within the Principal Auditor’s direct audit scope.',
    },
  ],
};
