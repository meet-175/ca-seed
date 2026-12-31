import type { FinalCaseDefinition } from './types';

/**
 * Reference CA Final plain-data case exercising every engine capability:
 * - Documents, Emails, and Sortable/Filterable Ledger Tables
 * - Tolerance-checked Materiality & Misstatement Calculations
 * - Shuffled 4-option Decisions requiring supporting Exhibit citations
 * - Self-Assessed Written Audit Report Memorandum with Key-Term detection
 */
export const VINDHYA_CUTOFF_SAMPLE_CASE: FinalCaseDefinition = {
  id: 'ca-final-vindhya-cutoff-sample',
  clientId: 'ca-final-sa500',
  caseCode: 'FINAL-ENG · SA 320 · SA 500 · SA 705',
  title: 'Vindhya MedTech Ltd. — Year-End Revenue & Cut-Off Audit',
  subtitle: 'Full-Scope CA Final Statutory Audit Case Simulation',
  auditType: 'CA Final Statutory Audit (SA 315, SA 320, SA 500, SA 705)',
  briefing: {
    clientName: 'Vindhya MedTech Ltd.',
    entityProfile: 'Listed Medical Devices Manufacturer (Ind AS · Schedule III)',
    roleTitle: 'Engagement Manager — Statutory Audit',
    reportingPeriod: 'Financial Year Ended 31 March 2026',
    applicableStandards: [
      'SA 315 (Identifying & Assessing RoMM)',
      'SA 320 (Materiality in Planning & Performing an Audit)',
      'SA 450 (Evaluation of Misstatements)',
      'SA 500 & SA 505 (Audit Evidence & Confirmations)',
      'SA 705 (Modifications to the Opinion)',
      'Ind AS 115 (Revenue from Contracts with Customers)',
    ],
    background: [
      'Vindhya MedTech Ltd. manufactures diagnostic imaging consoles sold to hospital chains across India under standard FOB Destination terms, where control transfers only upon delivery and hospital installation sign-off.',
      'Management faces an EBITDA-linked bank loan covenant requiring Profit Before Tax (PBT) of at least ₹60.00 Crore for FY 2025–26. Preliminary draft financials report PBT of ₹64.00 Crore on total revenue of ₹420.00 Crore.',
      'During finalization week, your team gathered warehouse dispatch logs, internal emails, customer confirmations, and credit-note registers. Examine the exhibit room, determine materiality and aggregate misstatements, test cut-off assertions, confront management, and draft your reporting conclusion.',
    ],
    objectives: [
      'Inspect all documents, emails, and ledgers in the Exhibit Room and flag material audit evidence while separating routine distractors.',
      'Calculate overall materiality, performance materiality, and the net pre-tax misstatement arising from premature revenue recognition.',
      'Evaluate risk, substantive testing, and management confrontation decisions supported by specific exhibits.',
      'Draft a formal audit reporting memorandum under SA 705 and Ind AS 115, then complete the structured self-assessment.',
    ],
    financialSnapshot: [
      { label: 'Draft Revenue', value: '₹420.00 Cr', sublabel: 'Up 18.4% YoY' },
      { label: 'Draft Profit Before Tax', value: '₹64.00 Cr', sublabel: 'Bank covenant ≥ ₹60.00 Cr' },
      { label: 'Gross Profit Margin', value: '35.0%', sublabel: 'Standard console margin' },
      { label: 'Trade Receivables', value: '₹118.40 Cr', sublabel: 'DSO increased from 76 to 103 days' },
    ],
    partnerMemo:
      'Engagement Partner Note: Do not accept verbal assurances on March 30–31 billings. Cross-check dispatch dates against transporter proof of delivery and post-year-end credit notes before deciding whether the misstatement is material or pervasive.',
  },
  exhibits: [
    {
      id: 'ex-policy',
      kind: 'document',
      code: 'EX-01',
      title: 'Revenue Recognition Policy & Loan Covenant Extract',
      category: 'Accounting Policy',
      date: '15 Feb 2026',
      issuer: 'Vindhya MedTech Ltd. — Corporate Accounting Manual & Meridian Bank Facility Letter',
      referenceNo: 'VMT/FIN/2025-26/POL-115',
      summary:
        'States Ind AS 115 revenue transfer criteria (FOB Destination + installation sign-off) and the ₹60.00 Cr PBT bank covenant.',
      isKeyEvidence: true,
      evidenceRationale:
        'Key evidence establishing the contractual performance obligation under Ind AS 115 (delivery & installation) and management’s incentive to overstate PBT above ₹60.00 Cr.',
      sections: [
        {
          heading: '1. Revenue Recognition Policy (Note 2.4 — Ind AS 115)',
          paragraphs: [
            'Revenue from sale of diagnostic imaging consoles is recognised at a point in time when control transfers to the hospital customer. Under all standard institutional supply contracts (FOB Destination), control transfers strictly upon physical delivery at the customer’s hospital site and signed installation acceptance.',
            'Bill-and-hold arrangements are recognised prior to delivery only where all four Ind AS 115 paragraph B81 criteria are met, including a substantive written customer request and legal transfer of control without right of unilateral return.',
          ],
        },
        {
          heading: '2. Consortium Term Loan Covenant (Clause 14.2)',
          paragraphs: [
            'The borrower shall maintain audited Profit Before Tax (PBT) of not less than ₹60.00 Crore for FY 2025–26. Breach of this financial covenant triggers an immediate 150 bps interest step-up and lender right to recall ₹85.00 Crore of working-capital facilities.',
          ],
        },
      ],
      footerNote: 'Benchmarked audit planning note: Firm policy sets overall materiality for listed profit-oriented entities at 5% of PBT and performance materiality at 75% of overall materiality.',
    },
    {
      id: 'ex-cfo-email',
      kind: 'email',
      code: 'EX-02',
      title: 'Email Thread: Q4 Billing Push & Hold-at-Warehouse Instruction',
      category: 'Internal Communication',
      date: '29 Mar 2026',
      subject: 'RE: FY26 Target Closure — Dispatch Scheduling for Inv #8841 to #8844',
      summary:
        'CFO directs Logistics Head to raise invoices on 30–31 March for four hospital consignments while holding units in the factory bay until April.',
      isKeyEvidence: true,
      evidenceRationale:
        'Direct documentary evidence of management override and intentional cut-off manipulation to clear the ₹60.00 Cr covenant threshold.',
      thread: [
        {
          id: 'msg-1',
          from: 'Rajeev Menon <r.menon@vindhyamedtech.in> (VP Logistics)',
          to: 'Ananya Deshpande <cfo@vindhyamedtech.in> (CFO)',
          timestamp: '29 Mar 2026 · 16:42 IST',
          body: [
            'Ananya, regarding the four consoles ordered by Apollo Regional, Fortis South, Narayana Care, and KIMS Hyderabad: the hospital bays are not ready for delivery until 6–12 April. Our transporter cannot book dispatch before 4 April.',
            'Should we defer invoicing to Q1 FY27 as usual under FOB Destination?',
          ],
        },
        {
          id: 'msg-2',
          from: 'Ananya Deshpande <cfo@vindhyamedtech.in> (CFO)',
          to: 'Rajeev Menon <r.menon@vindhyamedtech.in> (VP Logistics)',
          cc: 'Vikram Joshi <controller@vindhyamedtech.in>',
          timestamp: '29 Mar 2026 · 17:15 IST',
          body: [
            'No—we cannot miss the ₹60 Cr PBT covenant on 31 March. Instruct ERP billing to generate invoices #8841 through #8844 on 30–31 March and tag the dispatch status as "Customer Hold".',
            'Keep the units parked in Bay 4 until April dispatch. Do not mention the bay delay to the external audit team unless specifically asked.',
          ],
          attachmentLabel: 'March_Closing_Billing_Tracker.xlsx',
        },
      ],
    },
    {
      id: 'ex-cutoff-ledger',
      kind: 'table',
      code: 'EX-03',
      title: 'Year-End Sales Cut-Off Register (25 March – 05 April 2026)',
      category: 'Substantive Ledger',
      date: '08 Apr 2026',
      summary:
        'Invoice-level sales register cross-referenced with transporter proof of delivery (POD), gross margin, and shipping terms.',
      isKeyEvidence: true,
      evidenceRationale:
        'Primary quantitative schedule isolating exactly which invoices were recorded in FY 2025–26 despite post-year-end physical delivery under FOB Destination terms.',
      unitNote: 'Amounts in ₹ Crore · Standard Console Gross Margin = 35% (COGS = 65%)',
      columns: [
        { key: 'invoiceNo', label: 'Invoice #', type: 'text', align: 'left' },
        { key: 'customer', label: 'Hospital Customer', type: 'text', align: 'left' },
        { key: 'invoiceDate', label: 'Invoice Date', type: 'date', align: 'left' },
        { key: 'podDate', label: 'Actual POD Date', type: 'date', align: 'left' },
        { key: 'terms', label: 'Delivery Terms', type: 'text', align: 'left', filterable: true },
        { key: 'revenueCr', label: 'Revenue (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'cogsCr', label: 'COGS (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Audit Observation', type: 'text', align: 'left', filterable: true },
      ],
      rows: [
        {
          invoiceNo: 'INV-8838',
          customer: 'Manipal Diagnostics',
          invoiceDate: '2026-03-26',
          podDate: '2026-03-28',
          terms: 'FOB Destination',
          revenueCr: 4.5,
          cogsCr: 2.93,
          status: 'Delivered Pre-Year-End',
        },
        {
          invoiceNo: 'INV-8839',
          customer: 'Max Healthcare North',
          invoiceDate: '2026-03-28',
          podDate: '2026-03-30',
          terms: 'FOB Destination',
          revenueCr: 3.8,
          cogsCr: 2.47,
          status: 'Delivered Pre-Year-End',
        },
        {
          invoiceNo: 'INV-8840',
          customer: 'Medanta Imaging Hub',
          invoiceDate: '2026-03-29',
          podDate: '2026-03-31',
          terms: 'FOB Destination',
          revenueCr: 5.2,
          cogsCr: 3.38,
          status: 'Delivered Pre-Year-End',
        },
        {
          invoiceNo: 'INV-8841',
          customer: 'Apollo Regional',
          invoiceDate: '2026-03-30',
          podDate: '2026-04-06',
          terms: 'FOB Destination',
          revenueCr: 5.0,
          cogsCr: 3.25,
          status: 'Held in Bay 4 on 31 Mar',
        },
        {
          invoiceNo: 'INV-8842',
          customer: 'Fortis South',
          invoiceDate: '2026-03-30',
          podDate: '2026-04-08',
          terms: 'FOB Destination',
          revenueCr: 4.0,
          cogsCr: 2.6,
          status: 'Held in Bay 4 on 31 Mar',
        },
        {
          invoiceNo: 'INV-8843',
          customer: 'Narayana Care',
          invoiceDate: '2026-03-31',
          podDate: '2026-04-10',
          terms: 'FOB Destination',
          revenueCr: 6.0,
          cogsCr: 3.9,
          status: 'Held in Bay 4 on 31 Mar',
        },
        {
          invoiceNo: 'INV-8844',
          customer: 'KIMS Hyderabad',
          invoiceDate: '2026-03-31',
          podDate: '2026-04-12',
          terms: 'FOB Destination',
          revenueCr: 5.0,
          cogsCr: 3.25,
          status: 'Held in Bay 4 on 31 Mar',
        },
        {
          invoiceNo: 'INV-8845',
          customer: 'Aster Clinical Labs',
          invoiceDate: '2026-04-02',
          podDate: '2026-04-05',
          terms: 'FOB Destination',
          revenueCr: 4.1,
          cogsCr: 2.67,
          status: 'Recorded in FY27',
        },
      ],
      footnote:
        'Total premature revenue across INV-8841 to INV-8844 equals ₹20.00 Cr with corresponding COGS of ₹13.00 Cr (gross profit impact = ₹7.00 Cr).',
    },
    {
      id: 'ex-confirmations',
      kind: 'document',
      code: 'EX-04',
      title: 'SA 505 External Customer Confirmation Replies (Apollo & Narayana)',
      category: 'External Confirmation',
      date: '14 Apr 2026',
      issuer: 'Independent Direct Confirmations Received by Engagement Team',
      referenceNo: 'CONF/FY26/AR-04',
      summary:
        'Both Apollo Regional and Narayana Care confirm they never requested a bill-and-hold arrangement and did not assume risk or ownership on 31 March.',
      isKeyEvidence: true,
      evidenceRationale:
        'Independent third-party SA 505 evidence disproving management’s bill-and-hold claim under Ind AS 115 para B81.',
      sections: [
        {
          heading: 'Apollo Regional Hospital — CFO Confirmation (INV-8841 · ₹5.00 Cr)',
          paragraphs: [
            'We confirm zero balance payable against Invoice #8841 as at 31 March 2026. The imaging console was delivered and installed on 6 April 2026. We did not sign any bill-and-hold request and retained full right to cancel until site handover.',
          ],
        },
        {
          heading: 'Narayana Care Hospitals — Finance Controller Confirmation (INV-8843 · ₹6.00 Cr)',
          paragraphs: [
            'Invoice #8843 was received only on 10 April 2026 along with the physical unit. Under our purchase order, title and risk pass exclusively upon installation sign-off. No goods were held on our behalf as of 31 March 2026.',
          ],
        },
      ],
    },
    {
      id: 'ex-csr-brochure',
      kind: 'document',
      code: 'EX-05',
      title: 'FY 2025–26 CSR Mobile Clinic Activity Summary',
      category: 'Corporate Communications',
      date: '20 Mar 2026',
      issuer: 'Vindhya MedTech CSR Committee',
      referenceNo: 'VMT/CSR/2026/09',
      summary:
        'Routine summary of mandatory Section 135 CSR expenditure (₹1.12 Cr spent vs ₹1.10 Cr statutory obligation) on rural eye-screening vans.',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: CSR expenditure fully complied with Section 135 and has no bearing on year-end revenue cut-off or loan covenant misstatements.',
      sections: [
        {
          heading: 'CSR Utilization Summary',
          paragraphs: [
            'For FY 2025–26, Vindhya MedTech Ltd. was required to spend ₹1.10 Crore under Section 135 of the Companies Act, 2013. Actual audited disbursements to the implementing trust totalled ₹1.12 Crore across three rural screening camps, leaving zero unspent CSR liability.',
          ],
        },
      ],
    },
    {
      id: 'ex-canteen-email',
      kind: 'email',
      code: 'EX-06',
      title: 'Email: Factory Canteen Vendor Renewal for FY 2026–27',
      category: 'Administration',
      date: '27 Mar 2026',
      subject: 'Approved: Annual Cafeteria Catering Rate Revision (+4%)',
      summary:
        'Routine HR/Admin approval of a 4% inflation adjustment on the ₹0.18 Cr annual staff cafeteria contract starting 1 April 2026.',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: Immaterial prospective administrative contract for FY 2026–27 unrelated to FY 2025–26 financial statement assertions.',
      thread: [
        {
          id: 'msg-c1',
          from: 'Suresh Kulkarni <admin@vindhyamedtech.in>',
          to: 'Meera Nair <hr@vindhyamedtech.in>',
          timestamp: '27 Mar 2026 · 11:05 IST',
          body: [
            'The Plant Committee has approved renewing Annapurna Catering Services for FY 2026–27 at ₹18.72 Lakhs per annum (a 4% revision effective 1 April 2026). All March 2026 invoices have been settled in full.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-overall-materiality',
      stage: 'risk-materiality',
      title: 'Overall Materiality (SA 320)',
      prompt:
        'Compute Overall Materiality using the firm’s planning benchmark of 5% of draft Profit Before Tax (₹64.00 Crore).',
      formatHint: 'Enter numeric value in ₹ Crore (e.g., 3.20)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 3.2,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-policy'],
      solutionSteps:
        'Draft PBT = ₹64.00 Cr. Firm benchmark for listed profit-oriented entities = 5% of PBT → 0.05 × 64.00 = ₹3.20 Crore.',
    },
    {
      id: 'calc-performance-materiality',
      stage: 'risk-materiality',
      title: 'Performance Materiality (SA 320)',
      prompt:
        'Compute Performance Materiality at 75% of Overall Materiality to reduce aggregation risk to an appropriately low level.',
      formatHint: 'Enter numeric value in ₹ Crore (e.g., 2.40)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 2.4,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-policy'],
      solutionSteps:
        'Performance Materiality = 75% × Overall Materiality (₹3.20 Cr) = ₹2.40 Crore.',
    },
    {
      id: 'calc-premature-revenue',
      stage: 'testing',
      title: 'Aggregate Premature Revenue Overstatement',
      prompt:
        'From the Year-End Sales Cut-Off Register (EX-03), sum the total FY 2025–26 revenue prematurely recorded for consoles still held in Bay 4 on 31 March 2026.',
      formatHint: 'Enter numeric value in ₹ Crore (e.g., 20.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 20.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-cutoff-ledger', 'ex-cfo-email'],
      solutionSteps:
        'Premature invoices delivered in April 2026: INV-8841 (₹5.00 Cr) + INV-8842 (₹4.00 Cr) + INV-8843 (₹6.00 Cr) + INV-8844 (₹5.00 Cr) = ₹20.00 Crore.',
    },
    {
      id: 'calc-pbt-impact',
      stage: 'testing',
      title: 'Net Overstatement of Profit Before Tax (PBT)',
      prompt:
        'Calculate the net overstatement of FY 2025–26 PBT after reversing both the premature revenue and its associated COGS (35% gross margin).',
      formatHint: 'Enter numeric value in ₹ Crore (e.g., 7.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 7.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-cutoff-ledger', 'ex-policy'],
      solutionSteps:
        'Premature Revenue (₹20.00 Cr) minus Associated COGS (₹13.00 Cr) = ₹7.00 Crore overstatement of PBT. Adjusted PBT drops from ₹64.00 Cr to ₹57.00 Cr—breaching the ₹60.00 Cr bank covenant.',
    },
  ],
  decisions: [
    {
      id: 'dec-risk-assertion',
      stage: 'risk-materiality',
      title: 'Significant Risk & Fraud Presumption (SA 240 & SA 315)',
      context:
        'Draft PBT stands at ₹64.00 Cr against a ₹60.00 Cr bank loan covenant, while Days Sales Outstanding spiked from 76 to 103 days in Q4.',
      prompt:
        'Which risk assessment conclusion best complies with SA 240 and SA 315 during audit planning?',
      options: [
        {
          id: 'opt-risk-1',
          text: 'Treat year-end revenue cut-off and occurrence as a significant fraud risk driven by the ₹60 Cr PBT covenant and require substantive cut-off testing over late-March invoices.',
        },
        {
          id: 'opt-risk-2',
          text: 'Rebut the SA 240 presumption of fraud in revenue recognition because hospital customers are regulated entities and rely primarily on analytical review of quarterly gross margins.',
        },
        {
          id: 'opt-risk-3',
          text: 'Assess inherent risk as low-to-moderate because overall revenue grew consistently across quarters and limit substantive testing strictly to credit notes issued during March.',
        },
        {
          id: 'opt-risk-4',
          text: 'Focus audit effort exclusively on the ₹1.10 Cr Section 135 CSR compliance obligation because statutory non-compliance carries greater reputational exposure than receivables ageing.',
        },
      ],
      correctOptionId: 'opt-risk-1',
      relevantExhibitIds: ['ex-policy', 'ex-cfo-email'],
      weight: 1,
      standardReference: 'SA 240 ¶26 & SA 315 ¶27–28',
      debriefExplanation:
        'Under SA 240 ¶26, revenue recognition carries a presumed risk of fraud—intensified here by the ₹60.00 Cr bank covenant (EX-01) and CFO hold instructions (EX-02). Rebutting the presumption or relying solely on analytical procedures violates SA 240 and SA 330.',
    },
    {
      id: 'dec-testing-billhold',
      stage: 'testing',
      title: 'Evaluating Management’s Bill-and-Hold Defense (Ind AS 115)',
      context:
        'Invoices #8841–#8844 (₹20.00 Cr) were billed on 30–31 March while units remained in Factory Bay 4 until 6–12 April. Management claims they qualify as bill-and-hold sales.',
      prompt:
        'Based on the substantive testing evidence collected, how should the audit team evaluate these four transactions?',
      options: [
        {
          id: 'opt-test-1',
          text: 'Reject bill-and-hold recognition under Ind AS 115 para B81 because customers never requested holding the units, retained cancellation rights, and control passed only upon April delivery.',
        },
        {
          id: 'opt-test-2',
          text: 'Accept revenue recognition on 31 March because the consoles were already manufactured, segregated in Bay 4, and subsequently delivered without customer returns in April.',
        },
        {
          id: 'opt-test-3',
          text: 'Recognise 50% of the ₹20.00 Cr billing in FY 2025–26 under percentage-of-completion milestones and defer the remaining 50% until hospital installation sign-off is obtained.',
        },
        {
          id: 'opt-test-4',
          text: 'Waive adjustment of the ₹20.00 Cr invoices as a harmless timing difference because both revenue and COGS reverse automatically in the first quarter of FY 2026–27.',
        },
      ],
      correctOptionId: 'opt-test-1',
      relevantExhibitIds: ['ex-cutoff-ledger', 'ex-confirmations', 'ex-policy'],
      weight: 1,
      standardReference: 'Ind AS 115 ¶31, ¶38 & ¶B81 · SA 505',
      debriefExplanation:
        'Ind AS 115 ¶B81 requires a substantive customer-initiated bill-and-hold request plus transfer of control. Both EX-03 (POD dates in April) and EX-04 (direct hospital confirmations denying any bill-and-hold request) prove control did not transfer by 31 March.',
    },
    {
      id: 'dec-confrontation-opinion',
      stage: 'confrontation',
      title: 'Audit Opinion & Governance Escalation (SA 705 & SA 240)',
      context:
        'You present the ₹20.00 Cr revenue / ₹7.00 Cr PBT misstatement to the CFO and Audit Committee Chairperson. Reversing the entries reduces PBT to ₹57.00 Cr, breaching the Meridian Bank ₹60.00 Cr covenant.',
      dialogue: [
        {
          speaker: 'Ananya Deshpande',
          role: 'Chief Financial Officer',
          statement:
            '"If we reverse INV-8841 to #8844, our PBT falls to ₹57 Crore and Meridian Bank can recall ₹85 Crore of working capital. These consoles are already delivered in April—just add an Emphasis of Matter paragraph and give us a clean opinion."',
        },
        {
          speaker: 'R. Subramanian',
          role: 'Audit Committee Chairperson',
          statement:
            '"Management refuses to pass the ₹20 Crore revenue reversal entry before tomorrow’s Board adoption. Advise us on the exact audit opinion required under the Standards on Auditing."',
        },
      ],
      prompt:
        'Given management’s refusal to correct a ₹7.00 Cr PBT misstatement (vs ₹3.20 Cr materiality) affecting revenue, receivables, COGS, inventory, PBT, and loan covenant classification, what is the appropriate audit response?',
      options: [
        {
          id: 'opt-conf-1',
          text: 'Modify the audit opinion under SA 705 (Qualified or Adverse depending on pervasiveness of covenant reclassification), refuse an Emphasis of Matter substitute, and escalate management override to TCWG under SA 240.',
        },
        {
          id: 'opt-conf-2',
          text: 'Issue an Unmodified Opinion accompanied by an SA 706 Emphasis of Matter paragraph disclosing the ₹20.00 Cr April cut-off timing difference and the resulting bank covenant sensitivity.',
        },
        {
          id: 'opt-conf-3',
          text: 'Issue a Disclaimer of Opinion under SA 705 because management’s refusal to pass an adjusting entry constitutes a complete inability to obtain sufficient appropriate audit evidence.',
        },
        {
          id: 'opt-conf-4',
          text: 'Accept a signed SA 580 Written Representation from the CFO confirming that the four consoles were delivered in April and clear the misstatement without modifying the audit report.',
        },
      ],
      correctOptionId: 'opt-conf-1',
      relevantExhibitIds: ['ex-cfo-email', 'ex-policy', 'ex-cutoff-ledger', 'ex-confirmations'],
      weight: 1,
      standardReference: 'SA 705 ¶6–8, SA 706 ¶8 & SA 240 ¶40–42',
      debriefExplanation:
        'An Emphasis of Matter paragraph (SA 706) can never substitute for a modified opinion when financial statements are materially misstated, nor can SA 580 written representations cure a known misstatement. Because the auditor has sufficient evidence of a material misstatement (₹7.00 Cr PBT > ₹3.20 Cr materiality) plus intentional override (EX-02), SA 705 requires a Qualified or Adverse opinion (not a Disclaimer) and formal SA 240 escalation to TCWG.',
    },
  ],
  writtenQuestions: [
    {
      id: 'written-basis-modification',
      title: 'Draft: Basis for Qualified / Adverse Opinion & TCWG Escalation Note',
      prompt:
        'Draft a concise CA Final audit memorandum for the Engagement Partner covering: (1) the nature and quantified financial impact of the Ind AS 115 cut-off misstatement, (2) why SA 706 Emphasis of Matter and SA 580 representations are unacceptable, (3) the required SA 705 modification and bank covenant disclosure impact, and (4) mandatory governance/fraud escalation under SA 240.',
      guidanceNote:
        'Cite exact financial amounts (₹20.00 Cr revenue, ₹7.00 Cr PBT, ₹3.20 Cr materiality, ₹57.00 Cr adjusted PBT vs ₹60.00 Cr covenant) and relevant Standards on Auditing.',
      recommendedWords: '140–240 words',
      modelAnswer: [
        '1. Nature & Quantified Misstatement (Ind AS 115 & SA 450): Vindhya MedTech Ltd. prematurely recognised ₹20.00 Crore of revenue (INV-8841 to INV-8844) on 30–31 March 2026 under FOB Destination contracts where control and physical delivery occurred only between 6–12 April 2026. External customer confirmations (SA 505) confirm no Ind AS 115 para B81 bill-and-hold criteria were satisfied. Reversing ₹20.00 Crore revenue and ₹13.00 Crore COGS reduces Profit Before Tax by ₹7.00 Crore—more than double overall materiality of ₹3.20 Crore.',
        '2. Bank Covenant & Pervasiveness Impact: Adjusted PBT falls from ₹64.00 Crore to ₹57.00 Crore, breaching the ₹60.00 Crore Meridian Bank loan covenant and requiring reclassification/disclosure of ₹85.00 Crore callable debt (Ind AS 1) alongside Going Concern evaluation (SA 570).',
        '3. SA 705 Opinion & Rejection of Substitutes: Management’s proposal to issue an Unmodified Opinion with an SA 706 Emphasis of Matter paragraph or rely on SA 580 written representations is strictly prohibited because a known material misstatement remains uncorrected. A Qualified Opinion (or Adverse Opinion if covenant breach and non-disclosure render the impact pervasive across revenue, inventory, receivables, PBT, and current liabilities) must be issued under SA 705 with full quantification in the Basis for Opinion section.',
        '4. Fraud & Governance Escalation (SA 240): The CFO’s email (EX-02) directing premature billing and concealment constitutes intentional management override of controls. This must be formally communicated to Those Charged With Governance (Audit Committee) under SA 240 and evaluated for Section 143(12) fraud reporting obligations.',
      ],
      keyTerms: [
        { term: 'Ind AS 115', aliases: ['ind as 115', 'ind-as 115'] },
        { term: 'SA 705', aliases: ['sa 705', 'sa705'] },
        { term: '₹20', aliases: ['20 cr', '20.00', '20 crore'] },
        { term: '₹7', aliases: ['7 cr', '7.00', '7 crore'] },
        { term: 'Emphasis of Matter', aliases: ['sa 706', 'eom'] },
        { term: 'SA 240', aliases: ['sa 240', 'management override', 'fraud'] },
        { term: 'covenant', aliases: ['60 crore', '60 cr', '57 crore', '57 cr'] },
      ],
      rubric: [
        {
          id: 'rubric-indas115',
          criterion: 'Ind AS 115 Cut-Off & Bill-and-Hold Rejection',
          detail: 'Explained why FOB Destination / April POD and lack of Ind AS 115 para B81 customer request invalidate March recognition.',
          maxPoints: 6,
        },
        {
          id: 'rubric-quantification',
          criterion: 'Accurate Financial Quantification vs. Materiality',
          detail: 'Quantified ₹20.00 Cr revenue overstatement, ₹7.00 Cr net PBT impact, and compared against ₹3.20 Cr overall materiality.',
          maxPoints: 6,
        },
        {
          id: 'rubric-covenant',
          criterion: 'Bank Covenant Breach & Reclassification Impact',
          detail: 'Identified that adjusted PBT (₹57.00 Cr) breaches the ₹60.00 Cr Meridian Bank covenant, impacting debt classification / going concern.',
          maxPoints: 6,
        },
        {
          id: 'rubric-sa705',
          criterion: 'SA 705 Modification & Rejection of SA 706 / SA 580',
          detail: 'Required Qualified/Adverse Opinion under SA 705 and explicitly rejected using Emphasis of Matter (SA 706) or written representations.',
          maxPoints: 6,
        },
        {
          id: 'rubric-sa240',
          criterion: 'SA 240 Management Override & TCWG Escalation',
          detail: 'Addressed CFO intentional override/concealment, formal escalation to Audit Committee (TCWG), and Section 143(12) consideration.',
          maxPoints: 6,
        },
      ],
    },
  ],
};
