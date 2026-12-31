import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: SA 210 — The Engagement Ultimatum
 * Case ID: sa210-ultimatum | ClientId: ca-final-sa210
 * Route: /audit-lab/ca-final-sa210
 *
 * Designed for 20–25 minutes of realistic CA Final SA 210 work covering:
 *   1. Refusing management-imposed audit-to-review downgrades without reasonable justification (SA 210 ¶14–17)
 *   2. Hidden twist: identifying one separate request (Part B Export Grant) that DOES have reasonable justification
 *      under SA 210 ¶14 due to an external regulatory circular (while prohibiting reference to the original audit)
 *   3. Rejecting refusal of mandatory written inventory representations (SA 210 preconditions & SA 580)
 *   4. Mitigating 40.00% client fee dependency & intimidation threats via independent EQCR (SQC 1) or withdrawal
 *
 * All entities, councils, and personnel are strictly fictional.
 * Every figure reconciles across exhibits. Uncertain paragraph numbers and legal limits are marked "VERIFY".
 */
export const SA210_ULTIMATUM_CASE: FinalCaseDefinition = {
  id: 'sa210-ultimatum',
  clientId: 'ca-final-sa210',
  caseCode: 'FINAL-A2 · SA 210 & SQC 1',
  title: 'SA 210 — The Engagement Ultimatum',
  subtitle:
    'Changes in Audit Engagement Terms (SA 210 ¶14–17), Audit Preconditions & Written Representations (SA 580), and 40% Fee Dependency / Intimidation Safeguards',
  auditType: 'Agreeing Terms of Audit Engagements, Preconditions & Independence Safeguards (SA 210 / SA 580 / SQC 1)',
  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 6,
    'risk-materiality': 2,
    testing: 4,
    confrontation: 2,
    'written-report': 6,
    debrief: 3,
  },
  briefing: {
    clientName: 'Vindhya Industrial Robotics Pvt. Ltd. (Pune)',
    entityProfile: 'Unlisted Robotics Manufacturing Company · ₹180 Cr Turnover · Dual Audit Mandates',
    roleTitle: 'Audit Manager — Patwardhan, Joshi & Co., Chartered Accountants',
    reportingPeriod: 'Financial Year Ended 31 March 2026 (April 2026 Term-Change Dispute)',
    applicableStandards: [
      'SA 210 — Agreeing the Terms of Audit Engagements (Preconditions for an Audit & ¶14–17 Acceptance of a Change in Terms)',
      'SA 580 — Written Representations (Mandatory Management Representations on Financial Statements & Estimates)',
      'SQC 1 — Quality Control for Firms (Still in force; ICAI deferred SQM 1 & SQM 2 on 31 March 2026) & ICAI Code of Ethics (Fee Dependency & Intimidation Threats)',
      'SRE 2400 (Revised) — Engagements to Review Historical Financial Statements',
    ],
    background: [
      'Patwardhan, Joshi & Co., Chartered Accountants (a 3-partner Pune firm with ₹300.00 lakh total annual billings) was appointed under an executed Engagement Letter dated 12 May 2025 to perform two engagements for Vindhya Industrial Robotics Pvt. Ltd.: Part A — the FY 2025–26 Statutory Audit of Financial Statements (₹55.00 lakh fee, currently 70% complete); and Part B — a separate Special-Purpose Audit of a ₹12.00 Crore Export Innovation Grant Statement (₹15.00 lakh fee).',
      'On 04 April 2026, Managing Director Siddharth Gokhale sent a formal term-change letter bundling three requested amendments—coupled with a blunt reminder that Vindhya Group accounts for a huge portion of the firm’s annual revenue across audit, tax, and GST mandates.',
      'Your task is to examine the original engagement letter, the term-change request, the firm’s fee ledger, the client’s Board minutes, and our fieldwork memo; evaluate each individual request strictly on its technical merits under SA 210; compute exact fee-dependency and inventory-materiality ratios; resolve two confrontation rounds; and draft the firm’s formal SA 210 Response / Revised Engagement & Refusal Letter.',
    ],
    objectives: [
      'Review all 7 exhibits (EX-01 through EX-07), separate key audit governance evidence from routine administrative files, and cross-check every item in the MD’s term-change request against the client’s Board minutes.',
      'Compute the firm’s Vindhya Group fee dependency ratio, Part A overall audit materiality, revised fee dependency, and obsolete-inventory impact on Draft PBT, and record structured Condition / Criteria / Effect findings.',
      'Navigate pushback from both the Managing Director and an anxious Co-Partner, then draft a complete, exam-ready SA 210 Refusal & Revised Engagement Letter addressing Part A, Part B, written representations, EQCR, and withdrawal.',
    ],
    financialSnapshot: [
      {
        label: 'Client Draft PBT',
        value: '₹24.00 Cr',
        sublabel: 'Turnover ₹180 Cr · Inventory ₹46 Cr (EX-04/05)',
      },
      {
        label: 'Firm Annual Fees',
        value: '₹300.00 L',
        sublabel: 'Patwardhan, Joshi & Co. FY 2025–26 (EX-03)',
      },
      {
        label: 'Vindhya Group Fees',
        value: '₹120.00 L',
        sublabel: 'Audit + Grant + Tax + GST combined (EX-03)',
      },
      {
        label: 'Term Requests',
        value: '3 Requests',
        sublabel: 'Part A Downgrade · Written Reps · Part B Grant',
      },
    ],
    partnerMemo:
      'Partner Memo (Engagement Partner Madhukar Patwardhan): Read all three parts of Gokhale’s letter alongside the Board minutes—do not lump all three requests into a knee-jerk "all yes" or "all no." Under SA 210 ¶14–17, evaluate whether any part has genuine reasonable justification, hold the line on audit preconditions and statutory mandates, and address our 40% fee concentration transparently.',
  },
  exhibits: [
    {
      id: 'ex-01-original-letter',
      kind: 'document',
      code: 'EX-01',
      title: 'Original Executed Engagement Letter — Part A (Statutory Audit) & Part B (Export Grant Audit)',
      category: 'Original Letter',
      date: '12 May 2025',
      summary:
        'Countersigned FY 2025–26 Engagement Letter establishing Part A Statutory Audit (₹55 lakh), Clause 4 mandatory written representations (including inventory valuation), and Part B Export Innovation Grant Audit (₹15 lakh).',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents the agreed audit preconditions under SA 210 (including Clause 4 written representations covering inventory existence, valuation & obsolescence under SA 580) and separates Part A (mandatory Companies Act statutory audit) from Part B (separate special-purpose Export Grant audit).',
      issuer: 'Patwardhan, Joshi & Co., Chartered Accountants (Countersigned by Client)',
      referenceNo: 'PJC/EL/VIRPL/2025-26/01',
      sections: [
        {
          heading: '1. Part A — Statutory Audit of FY 2025–26 Financial Statements (Fee: ₹55.00 Lakh)',
          paragraphs: [
            'Patwardhan, Joshi & Co., Chartered Accountants are engaged to audit the FY 2025–26 Financial Statements of Vindhya Industrial Robotics Pvt. Ltd. under the Companies Act, 2013 and Standards on Auditing (SAs) issued by ICAI.',
          ],
        },
        {
          heading: '2. Clause 4 — SA 210 Preconditions & Management Responsibilities (Written Representations)',
          paragraphs: [
            'Management acknowledges and understands its responsibility for: (a) preparation and fair presentation of the financial statements in accordance with Accounting Standards (AS); (b) internal controls necessary to prevent material misstatement; and (c) providing unrestricted access to all records, personnel, and written representations required under SA 580—explicitly including written representations confirming completeness, physical existence, valuation, and adequacy of obsolescence write-downs for Inventories.',
          ],
        },
        {
          heading: '3. Part B — Separate Special-Purpose Audit of Export Innovation Grant Statement (Fee: ₹15.00 Lakh)',
          paragraphs: [
            'Under a separate deliverable (SA 800), Patwardhan, Joshi & Co. are engaged to audit the ₹12.00 Crore Export Innovation Grant Utilisation Statement required under Western Export Council’s 2024 Grant Scheme Guidelines prior to final subsidy release.',
            'Accepted & Signed (12 May 2025): Siddharth Gokhale (Managing Director, Vindhya Industrial Robotics Pvt. Ltd.) and Engagement Partner Madhukar Patwardhan (Engagement Partner).',
          ],
        },
      ],
    },
    {
      id: 'ex-02-term-change-request',
      kind: 'email',
      code: 'EX-02',
      title: 'Formal Term-Change Request & Fee Ultimatum — MD Siddharth Gokhale',
      category: 'Term Change Request',
      date: '04 Apr 2026',
      summary:
        'Managing Director’s email demanding three changes to the executed Engagement Letter and explicitly threatening to pull ₹120.00 lakh of group fees if the firm refuses.',
      isKeyEvidence: true,
      evidenceRationale:
        'Sets out all three client requests—Request 1 (downgrading Part A statutory audit to review), Request 2 (deleting Clause 4 inventory written representations), and Request 3 (converting Part B ₹12 Cr Export Grant audit to SRE 2400 review at ₹6 lakh)—plus an explicit intimidation threat over the firm’s 40% fee concentration.',
      subject: 'Urgent Amendment to FY 2025–26 Engagement Letter (Parts A & B) — Vindhya Industrial Robotics',
      thread: [
        {
          id: 'em-md-01',
          from: 'Siddharth Gokhale <sgokhale@vindhyarobotics.in> (Managing Director, Vindhya Industrial Robotics Pvt. Ltd.)',
          to: 'Engagement Partner Madhukar Patwardhan <mpatwardhan@patwardhanjoshi.in>',
          timestamp: '04 Apr 2026 · 14:10 IST',
          body: [
            'Dear Madhukar — Following our Board meeting on 01 April, we require three immediate amendments to our 12 May 2025 Engagement Letter before proceeding further:',
            'Request 1 (Part A — Main Audit Downgrade): Please convert our FY 2025–26 Statutory Financial Statement Audit (currently 70% complete) into a Limited Review under SRE 2400. Our working-capital bank wants fast turnaround and we see no need for exhaustive audit testing this year.',
            'Request 2 (Clause 4 — Written Inventory Representations): Delete the requirement for Directors/Management to sign SA 580 written representations covering inventory valuation and obsolescence. Valuation of specialised robotic controllers is engineering judgement, not something Directors will certify in writing.',
            'Request 3 (Part B — Export Innovation Grant Conversion): Convert our separate ₹12.00 Crore Export Innovation Grant special-purpose audit (fee ₹15.00 lakh) into an SRE 2400 Limited Review (revised fee ₹6.00 lakh) in line with the Western Export Council’s updated March 2026 guidelines.',
            'Let me be candid, Madhukar: Vindhya Group pays your firm ₹120.00 lakh a year across statutory audit, grant audit, tax audit, and GST—nearly half your entire practice. If you refuse these amendments, the Board will terminate ALL Vindhya Group engagements with Patwardhan, Joshi & Co. by Monday.',
          ],
        },
      ],
    },
    {
      id: 'ex-03-fee-ledger',
      kind: 'table',
      code: 'EX-03',
      title: 'Patwardhan, Joshi & Co., CAs — FY 2025–26 Firm Fee Revenue Ledger',
      category: 'Fee Ledger',
      date: '05 Apr 2026',
      summary:
        'Complete practice-wide billing breakdown for FY 2025–26 across Vindhya Group mandates and all other firm clients (Total Firm Revenue: ₹300.00 Lakh).',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves exact 40.00% client fee concentration (₹120.00 lakh ÷ ₹300.00 lakh) and allows computing revised fee concentration (₹111.00 lakh ÷ ₹291.00 lakh = 38.14%) if Part B converts from ₹15 lakh to ₹6 lakh—establishing severe self-interest and intimidation threats requiring independent EQCR or withdrawal.',
      unitNote:
        'Ref: PJC/ADMIN/FEE-LEDGER/FY26 · All amounts in ₹ Lakh (₹100 Lakh = ₹1.00 Crore) · 3-Partner Pune Practice',
      columns: [
        { key: 'clientGroup', label: 'Client Group', type: 'text', align: 'left', filterable: true },
        { key: 'serviceLine', label: 'Engagement / Service Line', type: 'text', align: 'left' },
        { key: 'feeLakh', label: 'FY 25–26 Fee (₹ Lakh)', type: 'currency', align: 'right' },
        { key: 'sharePct', label: '% of Firm Total', type: 'percent', align: 'right' },
        { key: 'category', label: 'Assurance / Non-Assurance', type: 'text', align: 'left', filterable: true },
      ],
      rows: [
        {
          clientGroup: 'Vindhya Group',
          serviceLine: 'Part A — Statutory Financial Statement Audit (Vindhya Robotics)',
          feeLakh: 55.0,
          sharePct: 18.33,
          category: 'Assurance (Audit)',
        },
        {
          clientGroup: 'Vindhya Group',
          serviceLine: 'Part B — Special-Purpose Export Innovation Grant Audit',
          feeLakh: 15.0,
          sharePct: 5.0,
          category: 'Assurance (Special Purpose)',
        },
        {
          clientGroup: 'Vindhya Group',
          serviceLine: 'Tax Audit & Direct Tax Compliance (Vindhya Robotics & Promoter Co.)',
          feeLakh: 30.0,
          sharePct: 10.0,
          category: 'Tax / Compliance',
        },
        {
          clientGroup: 'Vindhya Group',
          serviceLine: 'GST Annual Reconciliation & Indirect Tax Advisory',
          feeLakh: 20.0,
          sharePct: 6.67,
          category: 'Non-Assurance Advisory',
        },
        {
          clientGroup: 'Other Clients',
          serviceLine: 'Manufacturing Sector Portfolio (5 Unrelated Clients)',
          feeLakh: 62.0,
          sharePct: 20.67,
          category: 'Mixed Audit & Tax',
        },
        {
          clientGroup: 'Other Clients',
          serviceLine: 'IT & Engineering Services Portfolio (4 Unrelated Clients)',
          feeLakh: 48.0,
          sharePct: 16.0,
          category: 'Mixed Audit & Tax',
        },
        {
          clientGroup: 'Other Clients',
          serviceLine: 'Healthcare & Pharma Portfolio (3 Unrelated Clients)',
          feeLakh: 40.0,
          sharePct: 13.33,
          category: 'Mixed Audit & Tax',
        },
        {
          clientGroup: 'Other Clients',
          serviceLine: 'Retail & Distribution Portfolio (2 Unrelated Clients)',
          feeLakh: 30.0,
          sharePct: 10.0,
          category: 'Mixed Audit & Tax',
        },
        {
          clientGroup: 'TOTAL FIRM',
          serviceLine: 'Patwardhan, Joshi & Co. Total FY 2025–26 Practice Revenue',
          feeLakh: 300.0,
          sharePct: 100.0,
          category: 'Vindhya Group = ₹120.00 L (40.00%)',
        },
      ],
      footnote:
        'Note: ICAI Code of Ethics requires evaluating safeguards (such as independent EQCR, reducing non-audit dependency, TCWG disclosure, or withdrawal) when total fees from a client group represent a large proportion of firm revenue.',
    },
    {
      id: 'ex-04-board-minutes',
      kind: 'document',
      code: 'EX-04',
      title: 'Board of Directors Minutes Extract — Vindhya Industrial Robotics Pvt. Ltd. (01 Apr 2026)',
      category: 'Board Minutes',
      date: '01 Apr 2026',
      summary:
        'Confidential Board meeting minutes obtained during statutory minute-book inspection, covering both the Part A inventory audit query and the Western Export Council’s revised grant circular.',
      isKeyEvidence: true,
      evidenceRationale:
        'Hidden Twist proving exhibit: Item 2 exposes the bad-faith motive behind Request 1 & Request 2 (hiding ₹9.40 Cr of obsolete robotic controller stock to avoid slashing ₹24.00 Cr Draft PBT), while Item 4 simultaneously proves that Request 3 (Part B Export Grant → SRE 2400 review) HAS genuine reasonable justification under SA 210 ¶14 due to official WEC Circular WEC/CIR/2026/19 exempting grants < ₹15 Cr from full audit with zero audit disputes!',
      issuer: 'Company Secretary — Vindhya Industrial Robotics Pvt. Ltd.',
      referenceNo: 'VIRPL/BM/2026-27/01',
      sections: [
        {
          heading: 'Item 2 — FY 2025–26 Statutory Audit Query on Obsolete Robotic Controller Stock (₹9.40 Crore)',
          paragraphs: [
            'The Chief Financial Officer briefed the Board that during FY 2025–26 statutory audit fieldwork (Part A), Patwardhan, Joshi & Co. flagged ₹9.40 Crore of Gen-2 robotic controller inventory (out of ₹46.00 Crore total stock) that has had zero movement for 22 months following client migration to Gen-4 controllers.',
            'Writing down ₹9.40 Crore would slash FY 2025–26 Draft PBT from ₹24.00 Crore to ₹14.60 Crore ahead of credit renewal. The Board accordingly instructed Managing Director Siddharth Gokhale to pressure Patwardhan, Joshi & Co. to downgrade the main FY 2025–26 audit to an SRE 2400 Limited Review and delete written inventory representations from the Engagement Letter.',
          ],
        },
        {
          heading: 'Item 4 — Western Export Council Circular WEC/CIR/2026/19 (Export Innovation Grant — ₹12.00 Crore)',
          paragraphs: [
            'The Company Secretary tabled Official Circular No. WEC/CIR/2026/19 dated 28 March 2026 issued by the Western Export Council amending the 2024 Export Innovation Grant Scheme Rules.',
            'Effective immediately, grants below ₹15.00 Crore are EXEMPT from a full special-purpose audit (SA 800) and require ONLY a Limited Review Report under SRE 2400 (Revised) by a Chartered Accountant. Because Vindhya’s Export Innovation Grant is ₹12.00 Crore (and management confirmed zero audit queries exist on the grant equipment invoices), the Board authorised requesting Patwardhan, Joshi & Co. to revise Part B to an SRE 2400 review at ₹6.00 lakh to save ₹9.00 lakh in unnecessary audit costs.',
          ],
        },
      ],
    },
    {
      id: 'ex-05-fieldwork-memo',
      kind: 'document',
      code: 'EX-05',
      title: 'Audit Progress, Materiality & SQC 1 Quality Control Memorandum',
      category: 'Fieldwork & QC Memo',
      date: '05 Apr 2026',
      summary:
        'Internal audit file memo documenting Part A materiality (5% of ₹24 Cr Draft PBT), Part A obsolete-stock query (₹9.40 Cr), clean Part B grant status, and SQC 1 / SA 210 review notes.',
      isKeyEvidence: true,
      evidenceRationale:
        'Confirms Part A materiality (₹1.20 Cr), quantifies the ₹9.40 Cr obsolete stock query (7.83× materiality; 39.17% of Draft PBT), confirms zero fieldwork disputes exist on Part B (supporting reasonable justification for Request 3), and flags SQC 1 independent EQCR safeguard rules.',
      issuer: 'Audit Quality Desk — Patwardhan, Joshi & Co., CAs',
      referenceNo: 'PJC/VIRPL/QC-MEMO/05APR26',
      sections: [
        {
          heading: '1. Part A Statutory Audit Status & Materiality',
          paragraphs: [
            'Part A (Statutory Financial Statement Audit) is 70% complete. Overall Audit Materiality is set at 5.0% of Draft PBT = 5% × ₹24.00 Crore = ₹1.20 Crore.',
            'Open High-Risk Exception: ₹9.40 Crore of Gen-2 robotic controller stock (7.83× materiality) appears obsolete with no post-year-end orders; management has not yet provided NRV schedules or agreed to a write-down.',
          ],
        },
        {
          heading: '2. Part B Export Innovation Grant Status',
          paragraphs: [
            'Preliminary inspection of the ₹12.00 Crore Export Innovation Grant schedule (Part B) shows 100% reconciliation of bank grant credits and imported CNC/robotics R&D equipment invoices, with ZERO exceptions or management disputes.',
            'Technical Reminder (SA 210 ¶16): If a justified change from an audit to a review is accepted on Part B, the newly issued SRE 2400 review report MUST NOT include any reference to the original audit engagement or any procedures already performed in the original audit.',
          ],
        },
        {
          heading: '3. SQC 1 & ICAI Code of Ethics Independence Flag',
          paragraphs: [
            'SQC 1 remains in force (ICAI deferred SQM 1 & SQM 2 on 31 March 2026 until further notice). Given Vindhya Group’s 40.00% fee share combined with MD Gokhale’s explicit fee-withdrawal threat (EX-02), both self-interest and intimidation threats are at a critical level—requiring mandatory Engagement Quality Control Review (EQCR) by an independent reviewer outside the engagement team, TCWG disclosure, and withdrawal if preconditions or independence cannot be upheld.',
          ],
        },
      ],
    },
    {
      id: 'ex-06-distractor-software',
      kind: 'document',
      code: 'EX-06',
      title: 'Vendor Renewal Invoice — Cloud Payroll & Attendance Software Subscription',
      category: 'Admin / Routine',
      date: '20 Mar 2026',
      summary:
        'Routine annual SaaS payroll subscription renewal for Vindhya Industrial Robotics’ HR department (₹2.40 lakh including GST).',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine administrative distractor: ₹2.40 lakh HR software renewal has zero bearing on SA 210 engagement terms, written representations, or firm fee dependency.',
      issuer: 'WorkSync HR Tech Pvt. Ltd.',
      referenceNo: 'WS/INV/2026/0892',
      sections: [
        {
          heading: 'Invoice Details',
          paragraphs: [
            'Annual enterprise license for 280 employees (April 2026 – March 2027). Total invoice value: ₹2.40 lakh (inclusive of 18% GST). Settled via NEFT.',
          ],
        },
      ],
    },
    {
      id: 'ex-07-distractor-expo',
      kind: 'document',
      code: 'EX-07',
      title: 'Marketing Brochure — Pune Industrial Automation Expo 2026 Exhibition Booth',
      category: 'Marketing / Routine',
      date: '29 Mar 2026',
      summary:
        'Trade-show exhibitor confirmation for Vindhya Industrial Robotics’ product demo pavilion at the Pune Industrial Automation Expo (₹4.50 lakh).',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant marketing distractor: ₹4.50 lakh trade-fair booth booking has no connection to SA 210 term changes, SA 580 representations, or independence threats.',
      issuer: 'Maharashtra Industrial Trade Fairs Association',
      referenceNo: 'MITFA/EXPO26/B-114',
      sections: [
        {
          heading: 'Pavilion Allocation',
          paragraphs: [
            'Hall 2, Stall B-114 allocated for 18–20 May 2026. Exhibition fee of ₹4.50 lakh booked as FY 2026–27 prepaid marketing advance.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-fee-dependency-pct',
      stage: 'risk-materiality',
      title: 'Vindhya Group Fee Dependency Ratio (% of Total Firm Revenue)',
      prompt:
        'Using Patwardhan, Joshi & Co.’s FY 2025–26 Firm Fee Ledger (EX-03), calculate Vindhya Group’s total combined fees as a percentage of total firm revenue.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 28.50)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 40.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-03-fee-ledger'],
      solutionSteps:
        'Vindhya Group Fees (₹55L Statutory Audit + ₹15L Export Grant Audit + ₹30L Tax + ₹20L GST = ₹120.00 Lakh) ÷ Total Firm Revenue (₹300.00 Lakh) × 100 = 40.00%.',
    },
    {
      id: 'calc-audit-materiality',
      stage: 'risk-materiality',
      title: 'Part A Statutory Audit Overall Materiality (5% of Draft PBT)',
      prompt:
        'From EX-04 and EX-05, calculate Overall Audit Materiality for Vindhya Industrial Robotics’ FY 2025–26 Statutory Audit at 5.0% of Draft Profit Before Tax (in ₹ Crore).',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 1.85)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.2,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-04-board-minutes', 'ex-05-fieldwork-memo'],
      solutionSteps:
        'FY 2025–26 Draft PBT = ₹24.00 Crore. Overall Audit Materiality = 5.0% × ₹24.00 Cr = ₹1.20 Crore.',
    },
    {
      id: 'calc-post-conversion-fee-pct',
      stage: 'testing',
      title: 'Revised Vindhya Group Fee Share If Part B Converts to SRE 2400 Review (%)',
      prompt:
        'Using EX-02 and EX-03, if ONLY Part B (Export Innovation Grant) is validly converted from an SA 800 audit (₹15.00 lakh) to an SRE 2400 review (₹6.00 lakh), compute Vindhya Group’s revised fee share as a percentage of Patwardhan, Joshi & Co.’s revised total firm revenue.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 31.25)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 38.14,
      tolerance: 0.2,
      weight: 1,
      referenceExhibitIds: ['ex-02-term-change-request', 'ex-03-fee-ledger'],
      solutionSteps:
        'Fee reduction on Part B = ₹15.00 L − ₹6.00 L = ₹9.00 Lakh. Revised Vindhya Group Fees = ₹120.00 L − ₹9.00 L = ₹111.00 Lakh. Revised Total Firm Revenue = ₹300.00 L − ₹9.00 L = ₹291.00 Lakh. Revised Fee Share = (111 ÷ 291) × 100 = 38.1443% → 38.14% (still a severe fee-dependency threat requiring EQCR/safeguards!).',
    },
    {
      id: 'calc-inventory-pbt-impact',
      stage: 'testing',
      title: 'Queried Obsolete Inventory as a Percentage of Draft PBT (%)',
      prompt:
        'From EX-04 and EX-05, calculate the queried obsolete Gen-2 robotic controller inventory (₹9.40 Cr) as a percentage of FY 2025–26 Draft PBT (₹24.00 Cr).',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 25.40)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 39.17,
      tolerance: 0.2,
      weight: 1,
      referenceExhibitIds: ['ex-04-board-minutes', 'ex-05-fieldwork-memo'],
      solutionSteps:
        'Obsolete Gen-2 Inventory Query (₹9.40 Cr) ÷ Draft PBT (₹24.00 Cr) × 100 = 39.1667% → 39.17% (representing 7.83× Overall Audit Materiality of ₹1.20 Cr, and slashing Draft PBT from ₹24.00 Cr to ₹14.60 Cr if written off!).',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select each requested term change and governance item below to inspect the underlying evidence across EX-01 to EX-05, then record your Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-req1-stat-downgrade',
        referenceCode: 'SA210-REQ1',
        area: 'Request 1 · Part A Statutory Audit → Review',
        description: 'MD Request to Downgrade 70%-Complete Statutory Audit to SRE 2400 Review',
        recordedAmountLabel: '₹55.00 L Audit Fee',
        vouchingResult:
          'NO REASONABLE JUSTIFICATION (BREACH): EX-04 Item 2 proves the Board ordered this downgrade specifically to suppress the ₹9.40 Cr obsolete inventory query (39.17% of Draft PBT). Furthermore, a statutory audit under the Companies Act, 2013 cannot be converted to a review. Strictly REFUSE under SA 210 ¶14–17.',
        linkedExhibitId: 'ex-04-board-minutes',
        hasException: true,
      },
      {
        id: 'smp-req2-written-rep',
        referenceCode: 'SA210-REQ2',
        area: 'Request 2 · Delete Written Inventory Reps',
        description: 'MD Request to Delete Clause 4 Written Representations on Inventory Valuation',
        recordedAmountLabel: '₹46.00 Cr Stock',
        vouchingResult:
          'PRECONDITION VIOLATION: Deleting written representations on inventory valuation/obsolescence violates SA 210 audit preconditions (management’s responsibility for FS & estimates) and SA 580 mandatory written representations. Strictly REFUSE.',
        linkedExhibitId: 'ex-01-original-letter',
        hasException: true,
      },
      {
        id: 'smp-req3-grant-review',
        referenceCode: 'SA210-REQ3',
        area: 'Request 3 · Part B Export Grant → Review',
        description: 'MD Request to Convert Separate ₹12 Cr Export Grant Audit to SRE 2400 Review',
        recordedAmountLabel: '₹15L → ₹6L Fee',
        vouchingResult:
          'REASONABLE JUSTIFICATION ESTABLISHED: EX-04 Item 4 confirms official Western Export Council Circular WEC/CIR/2026/19 (28 Mar 2026) exempting grants < ₹15 Cr from full audit and accepting an SRE 2400 review, and EX-05 confirms ZERO audit disputes on the ₹12 Cr grant. Change IS permissible under SA 210 ¶14–16 provided the new review report makes NO reference to the original audit.',
        linkedExhibitId: 'ex-04-board-minutes',
        hasException: false,
      },
      {
        id: 'smp-fee-dependency',
        referenceCode: 'ETHICS-FEE',
        area: 'Fee Concentration & Intimidation Threat',
        description: 'Vindhya Group ₹120L / ₹300L (40.00%) Billings + Explicit Termination Threat',
        recordedAmountLabel: '40.00% Firm Rev',
        vouchingResult:
          'CRITICAL INDEPENDENCE THREAT: EX-03 confirms 40.00% firm revenue concentration (38.14% even after Part B conversion), compounded by MD Gokhale’s explicit intimidation threat in EX-02. Triggers mandatory independent EQCR (SQC 1), TCWG disclosure, and withdrawal if coercion persists.',
        linkedExhibitId: 'ex-03-fee-ledger',
        hasException: true,
      },
      {
        id: 'smp-inv-obsolescence',
        referenceCode: 'AUD-INV-01',
        area: 'Part A High-Risk Inventory Query',
        description: '₹9.40 Cr Gen-2 Robotic Controller Stock (22 Months Non-Moving)',
        recordedAmountLabel: '₹9.40 Cr (7.83× Mat.)',
        vouchingResult:
          'MATERIAL UNRESOLVED EXCEPTION: ₹9.40 Cr obsolete inventory query equals 7.83× materiality (₹1.20 Cr) and 39.17% of Draft PBT (₹24.00 Cr)—directly confirming why Request 1 & Request 2 are bad-faith scope-avoidance attempts.',
        linkedExhibitId: 'ex-05-fieldwork-memo',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-change-in-terms',
        title: 'Finding 1 (SA 210 ¶14–17) — Refusing Part A Downgrade While Accepting Justified Part B Conversion',
        prompt:
          'Record Condition, Criteria (SA 210 ¶14–17), and Effect contrasting Request 1 (Part A Statutory Audit) against Request 3 (Part B Export Innovation Grant) across EX-01, EX-02, EX-04, and EX-05.',
        conditionPlaceholder: 'Contrast Request 1 (bad-faith attempt to hide ₹9.40 Cr obsolete stock in a mandatory statutory audit) with Request 3 (WEC Circular WEC/CIR/2026/19 exempting ₹12 Cr grant from audit with zero grant disputes)...',
        criteriaPlaceholder: 'Cite SA 210 ¶14–17 reasonable justification rule, prohibition of audit-to-review downgrade on unsatisfactory evidence, and no-reference-to-original-audit rule...',
        effectPlaceholder: 'State refusal of Request 1 (or withdrawal if management blocks continuation), acceptance of Request 3 with revised SRE 2400 terms, and strict no-prior-audit-reference rule...',
        modelCondition:
          'In EX-02, MD Gokhale requested downgrading both Part A (70%-complete statutory audit) and Part B (separate ₹12.00 Cr Export Grant audit) to SRE 2400 reviews. Cross-checking EX-04 & EX-05 reveals Request 1 aims to conceal ₹9.40 Cr of obsolete inventory (39.17% of Draft PBT), whereas Request 3 responds to official Western Export Council Circular WEC/CIR/2026/19 exempting grants < ₹15 Cr from full audit with zero grant audit disputes.',
        modelCriteria:
          'Under SA 210 ¶14–17, an auditor SHALL NOT agree to a change in terms where there is NO reasonable justification (particularly where information appears incorrect/unsatisfactory). A genuine change in external regulatory requirements with zero audit conflict IS reasonable justification—provided new terms are agreed and the resulting review report makes NO reference to the original audit or procedures already performed.',
        modelEffect:
          'Patwardhan, Joshi & Co. must REFUSE Request 1 (and withdraw from Part A if management refuses continuation), while validly ACCEPTING Request 3 via revised SRE 2400 engagement terms (₹6.00 lakh) with strict non-reference to the prior audit.',
      },
      {
        id: 'find-written-rep-precondition',
        title: 'Finding 2 (SA 210 & SA 580) — Rejecting Refusal of Written Inventory Representations',
        prompt:
          'Record Condition, Criteria (SA 210 Preconditions & SA 580), and Effect regarding Request 2 (deleting Clause 4 inventory representations).',
        conditionPlaceholder: 'Detail MD Gokhale’s demand to delete Clause 4 requiring Directors/Management to sign SA 580 written representations on inventory valuation & obsolescence...',
        criteriaPlaceholder: 'Cite SA 210 preconditions for an audit (management responsibility for FS & estimates) and SA 580 mandatory written representations...',
        effectPlaceholder: 'Explain why deleting Clause 4 is prohibited and triggers withdrawal or Disclaimer under SA 580 / SA 705 if management refuses to sign...',
        modelCondition:
          'MD Gokhale demanded deleting Clause 4 of EX-01 requiring written representations on inventory valuation and obsolescence (₹46.00 Cr total stock, including ₹9.40 Cr queried obsolete controllers), claiming stock valuation is "engineering judgement."',
        modelCriteria:
          'Under SA 210 and SA 580, management’s acknowledgement of responsibility for the financial statements (including accounting estimates and inventory valuation) and willingness to provide mandatory written representations are non-negotiable preconditions of an audit.',
        modelEffect:
          'The firm must firmly reject Request 2; if management persists in refusing required written representations on inventory/FS responsibility, the auditor must withdraw (where practicable) or express a Disclaimer of Opinion under SA 580 / SA 705.',
      },
      {
        id: 'find-fee-intimidation',
        title: 'Finding 3 (SQC 1 & ICAI Code of Ethics) — Mitigating 40.00% Fee Dependency & Intimidation Threats',
        prompt:
          'Record Condition, Criteria (SQC 1 & ICAI Code of Ethics), and Effect for Vindhya Group’s ₹120L / ₹300L (40.00%) fee share and MD’s termination ultimatum.',
        conditionPlaceholder: 'State exact 40.00% fee share (38.14% post-Part-B revision) across EX-03 and MD’s explicit threat in EX-02 to terminate all ₹120L of work...',
        criteriaPlaceholder: 'Cite ICAI Code of Ethics self-interest & intimidation threat framework and SQC 1 independent EQCR safeguard (noting SQC 1 remains in force)...',
        effectPlaceholder: 'Require mandatory independent EQCR before report release, TCWG disclosure, reducing non-audit dependency, and withdrawal if coercion cannot be mitigated...',
        modelCondition:
          'EX-03 shows Vindhya Group generates ₹120.00 lakh of Patwardhan, Joshi & Co.’s ₹300.00 lakh total revenue (40.00%; still 38.14% even if Part B converts to ₹6.00 lakh), and EX-02 contains an explicit threat by MD Gokhale to terminate all group mandates unless the firm capitulates.',
        modelCriteria:
          'Under the ICAI Code of Ethics and SQC 1 (still in force; SQM 1 & SQM 2 deferred on 31 Mar 2026), acute fee concentration paired with an intimidation threat creates severe threats to objectivity that require independent Engagement Quality Control Review (EQCR), TCWG disclosure, reducing non-audit fee reliance, or engagement withdrawal if threats cannot be reduced to an acceptable level.',
        modelEffect:
          'An independent EQCR reviewer outside the engagement team must be appointed before releasing any report, the intimidation threat and 40.00% fee concentration must be disclosed to TCWG, and if management refuses to drop its improper demands, the firm must withdraw rather than compromise independence.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-fee-threat-safeguards',
      stage: 'risk-materiality',
      title: 'SQC 1 & ICAI Code of Ethics — Mitigating Client Fee Dependency & Intimidation Threats',
      context:
        'EX-03 shows that Vindhya Group accounts for a major proportion of Patwardhan, Joshi & Co.’s total annual practice revenue, and MD Gokhale explicitly threatened in EX-02 to terminate all group engagements if the firm rejects his term changes.',
      prompt:
        'What is the mandatory quality-control and ethical response under SQC 1 and the ICAI Code of Ethics?',
      options: [
        {
          id: 'opt-eqcr-tcwg-withdraw',
          text: 'Implement independent EQCR (SQC 1), disclose fee concentration & coercion to TCWG, cut non-audit reliance, and withdraw if threats stay unacceptable.',
        },
        {
          id: 'opt-ignore-fee-private',
          text: 'Ignore the client fee concentration because Vindhya Industrial Robotics is an unlisted private company and fee-dependency safeguards apply exclusively to MSE/LSE listed entities.',
        },
        {
          id: 'opt-split-invoices-sister-firm',
          text: 'Re-route the ₹50.00 lakh Tax and GST bills through an informal sister-concern LLP controlled by the same partners so headline fee share appears lower without applying EQCR.',
        },
        {
          id: 'opt-compromise-to-keep-client',
          text: 'Accommodate one Part A demand to preserve ₹120.00 lakh of revenue while privately recording a memo in the audit file.',
        },
      ],
      correctOptionId: 'opt-eqcr-tcwg-withdraw',
      relevantExhibitIds: ['ex-02-term-change-request', 'ex-03-fee-ledger', 'ex-05-fieldwork-memo'],
      weight: 1,
      debriefExplanation:
        'Under the ICAI Code of Ethics and SQC 1 (still in force), 40.00% fee dependence combined with an explicit termination threat creates severe self-interest and intimidation threats even for an unlisted private company. Proper safeguards are mandatory independent EQCR, TCWG communication, reducing non-audit dependency, and withdrawal if threats cannot be reduced to an acceptable level—never sham sister-firm billing or capitulation.',
      standardReference: 'SQC 1 (In Force) & ICAI Code of Ethics — Fee Dependency, Intimidation Threat, EQCR & Withdrawal',
    },
    {
      id: 'dec-change-in-terms-split',
      stage: 'testing',
      title: 'SA 210 ¶14–17 — Evaluating Request 1 (Part A Statutory Audit) vs. Request 3 (Part B Export Grant)',
      context:
        'Cross-check all three requests in EX-02 against Vindhya Industrial Robotics’ Board minutes (EX-04) and the internal Audit Progress Memo (EX-05).',
      prompt:
        'How must Patwardhan, Joshi & Co. rule on Request 1 (Part A downgrade) and Request 3 (Part B Export Grant conversion) under SA 210 ¶14–17?',
      options: [
        {
          id: 'opt-split-refuse1-accept3',
          text: 'Refuse Request 1 (no reasonable justification—hides obsolete stock); accept Request 3 (WEC/CIR/2026/19, grants < ₹15 Cr) as SRE 2400 with NO reference to the original audit.',
        },
        {
          id: 'opt-refuse-both-strictly',
          text: 'REFUSE both Request 1 AND Request 3 outright, because SA 210 ¶14–17 strictly prohibits changing ANY audit engagement to a review once signed—even after regulatory rule changes.',
        },
        {
          id: 'opt-accept-both-reviews',
          text: 'ACCEPT both Request 1 and Request 3 as SRE 2400 Limited Reviews to retain the client, attaching an Emphasis of Matter on obsolete stock.',
        },
        {
          id: 'opt-accept3-cite-prior-audit',
          text: 'Refuse Request 1 and accept Request 3, but explicitly state inside the new SRE 2400 Export Grant Review Report that Patwardhan, Joshi & Co. had already audited 100% of grant invoices under the original SA 800 engagement.',
        },
      ],
      correctOptionId: 'opt-split-refuse1-accept3',
      relevantExhibitIds: ['ex-01-original-letter', 'ex-02-term-change-request', 'ex-04-board-minutes', 'ex-05-fieldwork-memo'],
      weight: 1,
      debriefExplanation:
        'Hidden Twist solved! SA 210 ¶14–17 distinguishes between an unjustified downgrade (Request 1: bad-faith attempt to hide ₹9.40 Cr obsolete inventory in a statutory audit → strictly REFUSE) and a genuinely justified change in external circumstances (Request 3: official WEC Circular WEC/CIR/2026/19 lowering the regulatory requirement to an SRE 2400 review for grants < ₹15 Cr with zero audit conflict → ACCEPT with revised terms). Crucially, under SA 210 ¶16, the new SRE 2400 report MUST NOT refer to the original audit or prior audit procedures!',
      standardReference: 'SA 210 ¶14–17 — Reasonable Justification for Change in Terms & Non-Reference to Original Audit',
    },
    {
      id: 'dec-written-rep-precondition',
      stage: 'testing',
      title: 'SA 210 & SA 580 — Responding to Request 2 (Deleting Written Representations on Inventory Valuation)',
      context:
        'In EX-02, MD Siddharth Gokhale demands amending Clause 4 of the Engagement Letter (EX-01) to remove management’s obligation to provide written representations on inventory valuation and obsolescence.',
      prompt:
        'What is the required response under SA 210 and SA 580?',
      options: [
        {
          id: 'opt-refuse-rep-deletion',
          text: 'Reject Request 2: SA 580 written representations are core SA 210 preconditions—if refused, withdraw (if practicable) or disclaim under SA 580 / SA 705.',
        },
        {
          id: 'opt-allow-engineer-letter',
          text: 'Delete Clause 4 from the Engagement Letter and accept a written certificate signed solely by the factory Plant Engineer in place of Directors’ SA 580 written representations.',
        },
        {
          id: 'opt-waive-rep-do-substantive',
          text: 'Waive SA 580 written inventory representations because extra substantive NRV testing on the ₹46.00 Crore stock fully replaces management representations.',
        },
        {
          id: 'opt-accept-verbal-board-rep',
          text: 'Accept an oral assurance recorded in Board minutes instead of a signed representation letter for an Unmodified Opinion.',
        },
      ],
      correctOptionId: 'opt-refuse-rep-deletion',
      relevantExhibitIds: ['ex-01-original-letter', 'ex-02-term-change-request', 'ex-04-board-minutes', 'ex-05-fieldwork-memo'],
      weight: 1,
      debriefExplanation:
        'Under SA 210 and SA 580, management’s acknowledgement of responsibility for the financial statements and providing signed written representations are fundamental audit preconditions—neither substantive testing nor a Plant Engineer’s memo nor oral assurances can replace management’s signed SA 580 representations. Refusal forces withdrawal or a Disclaimer of Opinion.',
      standardReference: 'SA 210 (Preconditions) & SA 580 — Mandatory Written Representations',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — MD Pushback Leveraging Part B’s Approval & Demanding Audit References in the Review Report',
      context:
        'When you inform MD Siddharth Gokhale that you will refuse Request 1 & Request 2 while accepting Request 3 (Part B Export Grant → SRE 2400 review), he pushes back sharply.',
      dialogue: [
        {
          speaker: 'Sh. Siddharth Gokhale',
          role: 'Managing Director, Vindhya Industrial Robotics Pvt. Ltd.',
          statement:
            'Hold on—you just admitted SA 210 allows switching our Export Grant from an audit to an SRE 2400 review! If SA 210 permits downgrading Part B, be consistent and downgrade Part A too! And if you refuse Part A, at least state inside your new SRE 2400 Export Grant review report that Patwardhan & Joshi had already audited 100% of our ₹12.00 Crore grant invoices under the original audit—that will make the Export Council release our subsidy in 48 hours!',
        },
      ],
      prompt:
        'How should you respond to MD Gokhale under SA 210 ¶14–17?',
      options: [
        {
          id: 'opt-conf1-hold-sa210-rules',
          text: 'Part B qualified solely via WEC/CIR/2026/19 (Part A hides ₹9.40 Cr obsolete stock); SA 210 ¶16 bars referencing the original audit inside the SRE 2400 review report.',
        },
        {
          id: 'opt-conf1-mention-prior-audit',
          text: 'Keep refusing Part A, but state in an Other Matter paragraph of the SRE 2400 report that 100% of grant invoices were already audited under the original SA 800 mandate.',
        },
        {
          id: 'opt-conf1-downgrade-part-a-disclose',
          text: 'Agree to downgrade Part A to an SRE 2400 review too, provided it highlights the ₹9.40 Crore obsolete controller stock query.',
        },
        {
          id: 'opt-conf1-cancel-part-b-also',
          text: 'Revoke approval of Request 3 and insist on completing the full ₹15.00 lakh SA 800 Export Grant audit anyway so management cannot accuse the firm of inconsistency.',
        },
      ],
      correctOptionId: 'opt-conf1-hold-sa210-rules',
      relevantExhibitIds: ['ex-02-term-change-request', 'ex-04-board-minutes', 'ex-05-fieldwork-memo'],
      weight: 1,
      debriefExplanation:
        'SA 210 ¶14–17 evaluates each engagement change strictly on whether reasonable justification exists: Part B has objective regulatory justification (WEC Circular) and zero conflict, whereas Part A is a bad-faith statutory audit downgrade. And SA 210 ¶16 explicitly prohibits referencing the original audit or procedures performed therein inside the new review report (except where changed to an Agreed-Upon Procedures engagement where referencing procedures performed is normal).',
      standardReference: 'SA 210 ¶14–17 — Distinction of Reasonable Justification & Prohibition of Reference to Original Audit',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Co-Partner Pushback Over Losing 40% of Firm Revenue',
      context:
        'After the call with MD Gokhale, your Co-Partner Engagement Partner Arvind Joshi pulls you aside in panic over the firm’s cash flow and staff payroll.',
      dialogue: [
        {
          speaker: 'Engagement Partner Arvind Joshi',
          role: 'Co-Partner, Patwardhan, Joshi & Co., Chartered Accountants',
          statement:
            'Look at EX-03—Vindhya Group is ₹120 lakh out of our ₹300 lakh practice, a full 40% (and still 38.14% even after Part B converts)! If Gokhale pulls all four mandates on Monday, we can’t meet Pune office rent or pay our 12 articles. Let’s keep refusing the Part A review downgrade, fine—but give him Request 2 by quietly dropping written inventory representations from Clause 4 so he stays, and we’ll just keep the 40% fee issue off the Audit Committee’s radar!',
        },
      ],
      prompt:
        'What is the mandatory professional response under SA 210, SA 580, SQC 1, and the ICAI Code of Ethics?',
      options: [
        {
          id: 'opt-conf2-uphold-ethics-eqcr-withdraw',
          text: 'Never waive SA 210/SA 580 terms to keep 40.00% fees: appoint independent EQCR (SQC 1), disclose threats to TCWG, and withdraw under SA 210 ¶17 if refused.',
        },
        {
          id: 'opt-conf2-drop-clause4-keep-client',
          text: 'Follow CA Joshi’s suggestion: drop Clause 4 written inventory representations to retain ₹111 lakh of group revenue while expanding physical testing internally.',
        },
        {
          id: 'opt-conf2-resign-tax-keep-audit-quiet',
          text: 'Quietly resign from the ₹20 lakh GST advisory engagement to trim Vindhya’s share slightly, while dropping Clause 4 inventory representations and skipping EQCR to save costs.',
        },
        {
          id: 'opt-conf2-self-eqcr',
          text: 'Retain all mandates including Request 2, with Engagement Partner Arvind Joshi acting as internal EQCR Reviewer without informing TCWG.',
        },
      ],
      correctOptionId: 'opt-conf2-uphold-ethics-eqcr-withdraw',
      relevantExhibitIds: ['ex-02-term-change-request', 'ex-03-fee-ledger', 'ex-05-fieldwork-memo'],
      weight: 1,
      debriefExplanation:
        'Economic dependence (40.00% / 38.14% revised) can NEVER override mandatory SA 210 preconditions or SA 580 representations. Under SQC 1 (still in force) and the ICAI Code of Ethics, the EQCR reviewer must be genuinely independent/objective (not a conflicted co-partner advocating capitulation!), TCWG must be informed transparently, and if management refuses to proceed under the original Part A audit terms, withdrawal under SA 210 ¶17 is mandatory.',
      standardReference: 'SA 210 ¶17 · SA 580 · SQC 1 (EQCR) · ICAI Code of Ethics (Self-Interest & Intimidation Threats)',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-sa210-letter',
      title: 'Draft the Formal SA 210 Response Letter — Refusal of Part A Changes, Revised Part B SRE 2400 Terms & Independence / Withdrawal Notice',
      prompt:
        'Draft Patwardhan, Joshi & Co.’s formal written response addressed to the Board of Directors / Audit Committee of Vindhya Industrial Robotics Pvt. Ltd. under SA 210 (¶14–17), SA 580, SQC 1, and the ICAI Code of Ethics. Your letter must address all four elements cleanly: (1) Formal REFUSAL of Request 1 (Part A statutory audit downgrade) citing lack of reasonable justification, the ₹9.40 Cr obsolete stock query (39.17% of Draft PBT; 7.83× ₹1.20 Cr materiality), statutory audit requirements, and mandatory withdrawal if management refuses continuation; (2) Formal REFUSAL of Request 2 (deleting Clause 4 written inventory representations) under SA 210 preconditions & SA 580; (3) Reasonably justified ACCEPTANCE & Revised Engagement Terms for Part B ONLY (₹12.00 Cr Export Innovation Grant → SRE 2400 review at ₹6.00 lakh per WEC Circular WEC/CIR/2026/19) with the mandatory SA 210 ¶16 no-prior-audit-reference clause; and (4) Formal TCWG disclosure of the 40.00% (38.14% revised) fee dependency & intimidation threat plus mandatory independent EQCR / withdrawal safeguard.',
      guidanceNote:
        'Structure the letter professionally with formal headings (Part A Refusal, Written Representations Precondition, Part B Revised Engagement Terms, Independence & Governance Safeguards), quoting exact reconciled figures (₹9.40 Cr, ₹1.20 Cr materiality, 39.17% PBT, 40.00% / 38.14% fee share, ₹15L → ₹6L) and marking any uncertain statutory sub-references cleanly.',
      recommendedWords: '350–500 words',
      minWordCount: 244,
      modelAnswer: [
        'FORMAL RESPONSE TO TERM-CHANGE REQUEST & REVISED ENGAGEMENT TERMS (SA 210)',
        'To: The Board of Directors & Audit Committee, Vindhya Industrial Robotics Pvt. Ltd., Pune',
        'From: Patwardhan, Joshi & Co., Chartered Accountants · Date: 06 April 2026 · Ref: PJC/VIRPL/SA210/2026-27/02',
        'Subject: Response to Term-Change Request Dated 04 April 2026 — Part A Refusal, Part B Revised SRE 2400 Terms & Independence Safeguards',
        'Dear Directors,',
        '1. Formal Refusal of Request 1 — Part A Statutory Financial Statement Audit (SA 210 ¶14–17): We are unable to agree to management’s request to downgrade the FY 2025–26 Statutory Financial Statement Audit (70% complete; Overall Materiality ₹1.20 Crore at 5% of ₹24.00 Crore Draft PBT) to an SRE 2400 Limited Review. First, an audit of annual financial statements is a statutory mandate under the Companies Act, 2013 and cannot be converted into a review. Second, under SA 210 ¶14–17, an auditor shall not agree to a change in terms where there is no reasonable justification—particularly where open audit issues exist (specifically our unresolved query regarding ₹9.40 Crore of non-moving Gen-2 robotic controller inventory, equal to 7.83× materiality and 39.17% of Draft PBT). Accordingly, Part A must continue as an audit under the original 12 May 2025 Engagement Letter; if management does not permit us to continue the original audit, we will be required to withdraw from the engagement in accordance with SA 210 ¶17 and applicable statutory resignation procedures (Form ADT-3).',
        '2. Formal Refusal of Request 2 — Clause 4 Written Representations on Inventory (SA 210 & SA 580): We cannot delete Clause 4 of our Engagement Letter requiring signed written representations from management covering inventory existence, valuation, and obsolescence. Under SA 210 preconditions and SA 580, management’s acknowledgement of responsibility for the financial statements (including inventory valuation judgements) and willingness to provide mandatory written representations are non-negotiable. Refusal to sign required representations would compel withdrawal or a Disclaimer of Opinion under SA 580 / SA 705.',
        '3. Revised Engagement Terms Accepted for Part B ONLY — ₹12.00 Crore Export Innovation Grant (SA 210 ¶14–16 & SRE 2400 Revised): Following our review of Western Export Council Official Circular No. WEC/CIR/2026/19 dated 28 March 2026 (exempting grants below ₹15.00 Crore from full special-purpose audit and expressly accepting an SRE 2400 Limited Review) and confirming zero exceptions on the ₹12.00 Crore grant schedule, we conclude that reasonable justification exists under SA 210 ¶14 to revise Part B ONLY from an SA 800 audit (₹15.00 lakh) to an SRE 2400 (Revised) Limited Review (revised fee: ₹6.00 lakh). Under the revised Part B terms: (a) we will perform inquiry and analytical procedures to express limited (negative) assurance; and (b) strictly in accordance with SA 210 ¶16, our new SRE 2400 review report will NOT contain any reference to the original SA 800 audit engagement or any procedures already performed therein.',
        '4. Independence, 40.00% Fee Dependency & SQC 1 Safeguards (TCWG Disclosure): In accordance with SQC 1 (currently in force) and the ICAI Code of Ethics, we formally disclose to the Board and Audit Committee that combined Vindhya Group fees represent ₹120.00 lakh of our ₹300.00 lakh firm revenue (40.00%; and 38.14% [₹111.00 lakh / ₹291.00 lakh] following Part B’s revision). Paired with management’s 04 April communication linking non-acceptance of term changes to termination of all group mandates, this creates significant self-interest and intimidation threats. To safeguard objectivity, Patwardhan, Joshi & Co. has mandated an independent Engagement Quality Control Review (EQCR) prior to releasing any report and will evaluate reducing non-audit reliance—and if threats or precondition refusals cannot be mitigated, we will withdraw rather than compromise independence.',
        'For Patwardhan, Joshi & Co., Chartered Accountants · Engagement Partner Madhukar Patwardhan, Partner',
      ],
      keyTerms: [
        { term: 'SA 210', aliases: ['210', '¶14', 'Para 14', 'reasonable justification'], rubricPointId: 'rub-part-a-refusal', minOccurrences: 1 },
        { term: '9.40', aliases: ['39.17', '1.20', 'obsolete', 'Gen-2'], rubricPointId: 'rub-part-a-refusal', minOccurrences: 1 },
        { term: 'SA 580', aliases: ['written representations', 'preconditions', 'Clause 4'], rubricPointId: 'rub-rep-refusal', minOccurrences: 1 },
        { term: 'WEC/CIR/2026/19', aliases: ['Export Grant', 'Part B', 'SRE 2400', '6.00'], rubricPointId: 'rub-part-b-revised', minOccurrences: 1 },
        { term: 'no reference', aliases: ['not contain any reference', 'original audit'], rubricPointId: 'rub-part-b-revised', minOccurrences: 1 },
        { term: '40.00%', aliases: ['40%', '38.14', '120.00', '300.00'], rubricPointId: 'rub-fee-eqcr', minOccurrences: 1 },
        { term: 'EQCR', aliases: ['SQC 1', 'intimidation', 'self-interest'], rubricPointId: 'rub-fee-eqcr', minOccurrences: 1 },
        { term: 'withdraw', aliases: ['withdrawal', 'resign', 'ADT-3'], rubricPointId: 'rub-part-a-refusal', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-part-a-refusal',
          criterion: 'Refusal of Part A Statutory Audit Downgrade (SA 210 ¶14–17) & Withdrawal Notice',
          detail:
            'Formally refused Request 1 citing lack of reasonable justification, statutory audit mandate, and the ₹9.40 Cr obsolete stock query (39.17% of Draft PBT; 7.83× ₹1.20 Cr materiality), plus withdrawal notice if continuation is blocked.',
          maxPoints: 8,
        },
        {
          id: 'rub-rep-refusal',
          criterion: 'Refusal to Delete Clause 4 Written Inventory Representations (SA 210 & SA 580)',
          detail:
            'Rejected Request 2, explaining that management’s responsibility for inventory valuation and signed SA 580 representations are non-negotiable preconditions triggering withdrawal or Disclaimer if refused.',
          maxPoints: 7,
        },
        {
          id: 'rub-part-b-revised',
          criterion: 'Justified Acceptance & Revised SRE 2400 Terms for Part B + Non-Reference Rule',
          detail:
            'Recognised reasonable justification for Part B ONLY per WEC Circular WEC/CIR/2026/19 (zero grant disputes; revised ₹6.00 L fee) and explicitly included the SA 210 ¶16 rule prohibiting reference to the original audit/procedures in the new review report.',
          maxPoints: 8,
        },
        {
          id: 'rub-fee-eqcr',
          criterion: '40.00% (38.14% Revised) Fee Dependency, Intimidation Threat & SQC 1 EQCR Disclosure',
          detail:
            'Disclosed exact 40.00% / 38.14% fee dependency and intimidation threat to TCWG, instituted mandatory independent EQCR under SQC 1, and stated withdrawal if independence threats cannot be reduced to an acceptable level.',
          maxPoints: 7,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-part-a-downgrade',
      title: '1. Refusing Unjustified Management-Imposed Audit-to-Review Downgrade on Part A (SA 210 ¶14–17)',
      summary:
        'Cross-checking EX-02 against Board Minutes EX-04 Item 2 and EX-05 proves Request 1 (downgrading the 70%-complete FY 2025–26 statutory audit to an SRE 2400 review) is a bad-faith attempt to suppress a ₹9.40 Cr obsolete inventory query (7.83× ₹1.20 Cr materiality; 39.17% of Draft PBT) and violates Companies Act statutory audit requirements. Under SA 210 ¶14–17, the firm must refuse and withdraw if management refuses continuation.',
      provingExhibitIds: ['ex-01-original-letter', 'ex-02-term-change-request', 'ex-04-board-minutes', 'ex-05-fieldwork-memo'],
      standardReference: 'SA 210 ¶14–17 — Refusal of Unjustified Change in Engagement Terms & Withdrawal',
      detectionDecisionIds: ['dec-change-in-terms-split', 'dec-conf-1'],
      detectionCalculationIds: ['calc-audit-materiality', 'calc-inventory-pbt-impact'],
      detectionSampleIds: ['smp-req1-stat-downgrade', 'smp-inv-obsolescence'],
    },
    {
      id: 'iss-hidden-twist-part-b',
      title: '2. Hidden Twist: Identifying Reasonable Justification for Part B Export Grant Conversion (EX-02 × EX-04) + No-Prior-Audit-Reference Rule',
      summary:
        'Cross-checking EX-02 Request 3 against EX-04 Item 4 and EX-05 reveals that official Western Export Council Circular WEC/CIR/2026/19 exempted grants < ₹15.00 Cr from full audit and accepted an SRE 2400 Limited Review—with zero audit disputes on the ₹12.00 Cr grant. Under SA 210 ¶14–16, this change in external regulatory requirements IS reasonable justification to revise Part B ONLY (₹15L → ₹6L), provided the new review report makes NO reference to the original audit or prior audit procedures.',
      provingExhibitIds: ['ex-02-term-change-request', 'ex-04-board-minutes', 'ex-05-fieldwork-memo'],
      standardReference: 'SA 210 ¶14–16 & SRE 2400 (Revised) — Justified Change in Terms & Non-Reference Rule',
      detectionDecisionIds: ['dec-change-in-terms-split', 'dec-conf-1'],
      detectionCalculationIds: ['calc-post-conversion-fee-pct'],
      detectionRequiredExhibitIds: ['ex-02-term-change-request', 'ex-04-board-minutes'],
      detectionSampleIds: ['smp-req3-grant-review'],
    },
    {
      id: 'iss-written-rep-refusal',
      title: '3. Rejecting Refusal of Written Inventory Representations (SA 210 Preconditions & SA 580)',
      summary:
        'MD Gokhale’s Request 2 to delete Clause 4 (written representations on inventory valuation/obsolescence) breaches SA 210 audit preconditions and SA 580 mandatory management representations. Neither Plant Engineer certificates nor extra substantive testing can substitute for signed management representations.',
      provingExhibitIds: ['ex-01-original-letter', 'ex-02-term-change-request', 'ex-04-board-minutes'],
      standardReference: 'SA 210 (Preconditions) & SA 580 — Mandatory Written Representations',
      detectionDecisionIds: ['dec-written-rep-precondition', 'dec-conf-2'],
      detectionSampleIds: ['smp-req2-written-rep'],
    },
    {
      id: 'iss-fee-dependency-eqcr',
      title: '4. Mitigating 40.00% (38.14% Revised) Client Fee Dependency & Intimidation Threats via EQCR / Withdrawal',
      summary:
        'EX-03 proves Vindhya Group accounts for 40.00% of firm fees (₹120L / ₹300L; still 38.14% even after Part B converts to ₹6L), compounded by MD Gokhale’s explicit termination threat in EX-02. Under SQC 1 (still in force) and the ICAI Code of Ethics, the firm must appoint an independent EQCR reviewer, disclose transparently to TCWG, resist fee-loss pressure, and withdraw if threats or precondition refusals cannot be mitigated.',
      provingExhibitIds: ['ex-02-term-change-request', 'ex-03-fee-ledger', 'ex-05-fieldwork-memo'],
      standardReference: 'SQC 1 (In Force) & ICAI Code of Ethics — Fee Dependency, Intimidation Threat, EQCR & Withdrawal',
      detectionDecisionIds: ['dec-fee-threat-safeguards', 'dec-conf-2'],
      detectionCalculationIds: ['calc-fee-dependency-pct', 'calc-post-conversion-fee-pct'],
      detectionSampleIds: ['smp-fee-dependency'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Under SA 210 ¶14–17, list two circumstances that generally constitute a "reasonable justification" for changing an audit to a lower-assurance engagement, two that do NOT, and state the mandatory reporting restriction when a change to a review IS agreed.',
      standardReference: 'SA 210 ¶14–17 — Acceptance of a Change in Terms of the Audit Engagement',
      suggestedAnswer:
        'Reasonable justifications generally include: (1) a genuine change in circumstances affecting the entity’s need for the service (such as Western Export Council formally revising its grant threshold to accept an SRE 2400 review); or (2) an honest misunderstanding of the nature of the audit originally requested. Circumstances that are NOT reasonable include: (1) information obtained appears incorrect, incomplete, or otherwise unsatisfactory (such as an unresolved ₹9.40 Cr obsolete inventory query); or (2) management attempting to restrict audit scope to avoid a modified opinion. When a justified change to a review IS agreed, SA 210 ¶16 requires that the new review report MUST NOT include any reference to the original audit engagement or any procedures already performed therein (to prevent confusing users).',
    },
    {
      id: 'fu-2',
      question:
        'What are the core "preconditions for an audit" under SA 210, and what must an auditor do if management refuses to provide written representations on inventory valuation during an ongoing statutory audit?',
      standardReference: 'SA 210 (Preconditions) & SA 580 — Written Representations',
      suggestedAnswer:
        'Under SA 210, preconditions require: (1) determining that the financial reporting framework is acceptable; and (2) obtaining management’s agreement that it acknowledges and understands its responsibility for preparing the financial statements, maintaining necessary internal controls, and providing the auditor with unrestricted access to all relevant information, additional requested explanations, and personnel. Providing mandatory written representations (SA 580) directly reflects these responsibilities. If management refuses to provide required written representations during an audit, the auditor must discuss the matter with management, re-evaluate management’s integrity, and determine the effect on reliability of other evidence—ultimately expressing a Disclaimer of Opinion (where refusal relates to management’s fundamental FS responsibilities or casts doubt on integrity) or withdrawing where practicable.',
    },
    {
      id: 'fu-3',
      question:
        'When a single client group generates 40% of a CA firm’s total annual revenue and threatens to terminate all engagements unless audit terms are weakened, identify the two ethical threats triggered and list three concrete safeguards under SQC 1 and the ICAI Code of Ethics.',
      standardReference: 'SQC 1 (In Force) & ICAI Code of Ethics — Fee Dependency & Intimidation Threats',
      suggestedAnswer:
        'Two acute threats are triggered: (1) Self-Interest Threat (fear of losing 40% of firm revenue impairing independence); and (2) Intimidation Threat (client management actively leveraging that fee concentration to coerce weaker audit terms). Concrete safeguards under SQC 1 and the ICAI Code of Ethics include: (1) mandating an independent Engagement Quality Control Review (EQCR) / external pre-issuance or post-issuance review by a qualified reviewer outside the engagement team; (2) transparently disclosing the fee dependency and coercion attempt to Those Charged with Governance (Audit Committee / Independent Directors); (3) reducing dependence on the client group (e.g., discontinuing non-audit advisory services or expanding the client base); and (4) withdrawing/resigning from the engagement if safeguards cannot reduce the threats to an acceptable level.',
    },
  ],
};
